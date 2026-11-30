-- FSRS-7 opt-in for new cards. Existing rows stay NULL and keep scheduling on FSRS-6.
ALTER TABLE card_states ADD COLUMN stability_fast REAL;
ALTER TABLE card_states ADD COLUMN fsrs_model TEXT;
