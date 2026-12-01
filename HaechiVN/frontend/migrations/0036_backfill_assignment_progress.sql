-- Backfill class assignment progress for cards that were already studied outside the
-- assignment session. FSRS card states are shared per (user, deck, card), so a card
-- reviewed in the review tab or from the deck tree never increased class progress.
-- Those assignments could stay below total_cards forever and keep every later lesson
-- locked because requires_assignment_id points at an "unfinished" assignment.
--
-- Keep the per-review lookup in functions/api/_assignmentProgress.ts cheap.
CREATE INDEX IF NOT EXISTS idx_class_assignments_deck_name ON class_assignments(deck_name);

-- Assignments created before total_cards was added may still have 0.
UPDATE class_assignments
SET total_cards = json_array_length(deck_json)
WHERE total_cards = 0 AND deck_json <> '[]';

INSERT OR IGNORE INTO class_assignment_card_progress (assignment_id, user_id, card_id, correct, reviewed_at)
SELECT a.id, cm.user_id, cs.card_id,
       COALESCE((
         SELECT CASE WHEN rl.rating > 1 THEN 1 ELSE 0 END
         FROM review_logs rl
         WHERE rl.user_id = cm.user_id AND rl.deck_id = a.deck_name AND rl.card_id = cs.card_id
         ORDER BY datetime(rl.review_time) DESC
         LIMIT 1
       ), 0),
       COALESCE(cs.updated_at, cs.last_review || ' 00:00:00', CURRENT_TIMESTAMP)
FROM class_assignments a
JOIN classroom_members cm
  ON cm.class_id = a.class_id AND cm.status = 'approved' AND cm.role = 'student'
JOIN card_states cs
  ON cs.user_id = cm.user_id AND cs.deck_id = a.deck_name AND cs.reps > 0 AND cs.card_id > 0
WHERE a.total_cards > 0
  AND (
    a.assigned_user_ids IS NULL
    OR EXISTS (
      SELECT 1 FROM json_each(a.assigned_user_ids) u
      WHERE u.value = cm.user_id
    )
  )
  AND EXISTS (
    SELECT 1 FROM json_each(a.deck_json) j
    WHERE CAST(json_extract(j.value, '$.id') AS INTEGER) = cs.card_id
  );

-- Students who studied the deck without ever opening the assignment had no
-- assignment_progress row at all; create it so locks and teacher views see the work.
INSERT INTO assignment_progress (assignment_id, user_id, xp_earned, reviewed_cards, total_cards, correct_cards, last_studied_at, completed_at)
SELECT cp.assignment_id, cp.user_id, 0, COUNT(*), a.total_cards,
       COALESCE(SUM(cp.correct), 0), MAX(cp.reviewed_at),
       CASE WHEN COUNT(*) >= a.total_cards AND a.total_cards > 0 THEN CURRENT_TIMESTAMP ELSE NULL END
FROM class_assignment_card_progress cp
JOIN class_assignments a ON a.id = cp.assignment_id
WHERE NOT EXISTS (
  SELECT 1 FROM assignment_progress p
  WHERE p.assignment_id = cp.assignment_id AND p.user_id = cp.user_id
)
GROUP BY cp.assignment_id, cp.user_id, a.total_cards;

-- Recompute cached counters and complete assignments whose cards are all studied.
UPDATE assignment_progress
SET reviewed_cards = (
      SELECT COUNT(*) FROM class_assignment_card_progress cp
      WHERE cp.assignment_id = assignment_progress.assignment_id AND cp.user_id = assignment_progress.user_id
    ),
    correct_cards = (
      SELECT COALESCE(SUM(cp.correct), 0) FROM class_assignment_card_progress cp
      WHERE cp.assignment_id = assignment_progress.assignment_id AND cp.user_id = assignment_progress.user_id
    ),
    last_studied_at = (
      SELECT MAX(cp.reviewed_at) FROM class_assignment_card_progress cp
      WHERE cp.assignment_id = assignment_progress.assignment_id AND cp.user_id = assignment_progress.user_id
    ),
    completed_at = CASE
      WHEN (
        SELECT COUNT(*) FROM class_assignment_card_progress cp
        WHERE cp.assignment_id = assignment_progress.assignment_id AND cp.user_id = assignment_progress.user_id
      ) >= total_cards AND total_cards > 0
      THEN COALESCE(completed_at, CURRENT_TIMESTAMP)
      ELSE completed_at
    END
WHERE completed_at IS NULL;
