# Xuất bộ câu mẫu ngữ pháp Seoul Plus 1A/1B từ Anki (Your Anki Connector, cổng 8766, chỉ đọc) ra public/data/seoul-grammar-*.json
# và danh sách file audio (scripts/out/seoul-grammar-audio-*.txt) để tải lên R2 tại books/seoul-plus-grammar/audio/.
# Chạy: python3 scripts/export-seoul-grammar.py public/data
import json, re, os, sys, html, urllib.request

def anki(action, **params):
    req = urllib.request.Request("http://127.0.0.1:8766", json.dumps({"action": action, "version": 6, "params": params}).encode())
    data = json.load(urllib.request.urlopen(req, timeout=60))
    if data.get("error"): raise SystemExit(f"{action}: {data['error']}")
    return data["result"]

def fetch(book):
    query = f'"deck:서울대 한국어 플러스::{book} - Ngữ pháp"'
    notes = anki("notesInfo", notes=anki("findNotes", query=query))
    cards = anki("cardsInfo", cards=anki("findCards", query=query))
    return notes, cards

MEDIA = anki("getMediaDirPath")
OUT = sys.argv[1]
def plain(s): return html.unescape(re.sub(r"<[^>]+>", "", re.sub(r"<br\s*/?>", "\n", s or ""))).strip()
report = {}
for book in ["1A", "1B"]:
    notes, cards = fetch(book)
    deck_of = {}
    for c in cards: deck_of.setdefault(c["note"], c["deckName"])
    title = f"서울대 한국어 플러스 {book} · Ngữ pháp"
    out, missing, audio = [], [], []
    for n in notes:
        f = {k: v["value"] for k, v in n["fields"].items()}
        sub = deck_of[n["noteId"]].split("::")[-1]
        m = re.search(r"\[sound:([^\]]+)\]", f["Audio"])
        url = ""
        if m:
            fn = m.group(1)
            if os.path.exists(os.path.join(MEDIA, fn)): url = f"/books/seoul-plus-grammar/audio/{fn}"; audio.append(fn)
            else: missing.append(fn)
        out.append({
            "id": n["noteId"], "noteId": n["noteId"], "deckName": title, "subdeck": sub,
            "frontHtml": f["Câu"], "backHtml": f["Dịch"], "frontText": plain(f["Câu"]), "backText": plain(f["Dịch"]),
            "fields": [], "tags": ["Seoul Plus", book, sub, "Ngữ pháp"],
            "koreanText": plain(f["Câu"]), "vietnameseMeaning": plain(f["Dịch"]), "exampleSentence": "",
            "audioUrls": [url] if url else [], "imageUrls": [], "mediaRefs": [],
            "dueDate": 0, "interval": 0, "reps": 0, "lapses": 0, "state": "new",
            "sentence": {"sid": f["ID"], "html": f["Câu"], "translationHtml": f["Dịch"], "analysisHtml": f["PhânTích"],
                         "grammar": plain(f["NgữPháp"]), "bookHtml": f["GiảiThíchSách"], "source": plain(f["Nguồn"]),
                         "typing": f["Gõ"].strip() != "" and "<b>" in f["Câu"]},
        })
    out.sort(key=lambda c: c["sentence"]["sid"])
    data = {"id": f"seoul-grammar-{book.lower()}", "title": title, "topik": "TOPIK 1",
            "description": f"Câu mẫu ngữ pháp Seoul Korean Plus {book}, chia theo 8 bài. Mỗi câu có audio, dịch, phân tích và giải thích ngữ pháp trong sách; thẻ Gõ điền phần ngữ pháp.",
            "cards": out}
    json.dump(data, open(os.path.join(OUT, f"seoul-grammar-{book.lower()}.json"), "w"), ensure_ascii=False, separators=(",", ":"))
    os.makedirs("scripts/out", exist_ok=True)
    open(f"scripts/out/seoul-grammar-audio-{book.lower()}.txt", "w").write("\n".join(audio))
    report[book] = {"cards": len(out), "subdecks": sorted({c["subdeck"] for c in out}), "audio": len(audio), "missingAudio": missing, "typing": sum(c["sentence"]["typing"] for c in out)}
print(json.dumps(report, ensure_ascii=False, indent=1))
