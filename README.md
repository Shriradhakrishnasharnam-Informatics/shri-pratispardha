# Shri Pratispardha | श्री प्रतिस्पर्धा

**100% Offline-First, Trilingual All-India Competitive Examination Preparation & Scholarly Aspirants Hub (PWA)**

- **Live Application:** <https://shriradhakrishnasharnam-informatics.github.io/shri-pratispardha/>
- **Source Code:** <https://github.com/Shriradhakrishnasharnam-Informatics/shri-pratispardha>
- **License:** [GNU AGPLv3 (or later)](./LICENSE) — see [`NOTICE.md`](./NOTICE.md) and [`CLA.md`](https://github.com/Shriradhakrishnasharnam-Informatics/.github/blob/main/CLA.md)

---

## Overview

**Shri Pratispardha** is an open-source, 100% offline-first Progressive Web App (PWA) designed for Indian competitive examination aspirants. It runs completely client-side with zero ads, zero trackers, zero login walls, and full local persistence in IndexedDB (`SRK_Pratispardha_DB`).

Every UI label, tab, exam/subject filter, timer, tooltip, date, weekday, toast, **and every single built-in question, all 4 answer options, and every detailed explanation** supports **three languages** via a 1-tap top-bar switcher:
- **हिन्दी (`hi`)** — Standard UPSC / UPPSC / BPSC exam-grade Hindi terminology
- **English (`en`)**
- **संस्कृतम् (`sa`)** — Classical Sanskrit in grammatically accurate Devanagari

---

## Key Features

1. **Full Trilingual Question & Explanation Engine (`hi` / `en` / `sa`) + Bilingual Exam Mode**
   - All **60 built-in starter questions**, their options, topics, exams, subjects, and detailed explanations use native trilingual `{ "en", "hi", "sa" }` objects.
   - Switching languages updates the **live active question, options, and explanation instantaneously** without losing quiz progress, marked items, or timer state.
   - **Real-Exam Bilingual Split View (`Bilingual Mode / द्विभाषी मोड`):** Read side-by-side (`hi + en`, `sa + en`, or `sa + hi`) just like official UPSC, State PSC, UGC-NET, and Assistant Professor exam booklets.

2. **Curated Aspirants’ Resources Hub (`संसाधन केन्द्रम्`)**
   - **Official Government & Current Affairs Hub (PIB India):** Direct high-trust access to [PIB All Press Releases](https://www.pib.gov.in/allRel.aspx?reg=3&lang=1) and [PIB Official E-Booklets](https://www.pib.gov.in/ViewAllEbooklet.aspx?reg=3&lang=1), complete with bookmarking and an offline **Quick Study Notes / PIB Bookmark Drawer** saved directly to IndexedDB.
   - **100% Self-Hosted Classical Sanskrit Library (`संस्कृतसाहित्यम्`):** Complete offline catalog of **64 canonical works across 8 divisions** — इतिहासौ महाकाव्यानि च, खण्डकाव्यानि, कथा-चम्पू-गद्य-प्रभृतीनि, नाटकानि, सङ्ग्रहाः, पुराणानि, लक्षणग्रन्थाः, and साधनानि — featuring:
     * **1-Minute Rotating Subhashitam Banner (`सुभाषितम्`):** 32 bundled public-domain classical Sanskrit Subhashitams with accurate Hindi meanings (`हिन्दी अर्थ`), smooth fade transitions, and Previous / Pause / Next controls.
     * **Local JSON Book Uploads & Built-In Offline Devanagari Reader:** Tap any book card to upload your own `.json` file into IndexedDB (`sanskritBooks`), or use the bulk **Import Sanskrit Sahitya JSON** button. Uploaded texts open directly inside the built-in offline reader with font-size (`A−` / `A+`), line-spacing, Light / Dark / Grayscale modes, section jump, and verse search.
   - **Official Exam Portals & Syllabi:** Direct links to UPSC, NTA UGC-NET, BPSC, UPPSC, SSC, NCERT Free Textbooks, and SWAYAM.
   - **Expandable Aspirants’ Vault (`My Saved Resources`):** Bookmark built-in resources or tap **`+ Add Custom Study Resource`** to store personal PDFs, syllabus URLs, and study links offline with `.json` Export/Import.

3. **Universal Multi-Exam & Multi-Subject Mock Engine**
   - **Exams:** UPSC, State PSC (UPPSC/BPSC/MPPSC/RPSC/UKPSC), Assistant Professor / UGC-NET / SET (Sanskrit, Hindi, English, Science, Social Science, Psychology, Mathematics, Paper 1), SSC, Railways (RRB), Banking (IBPS/SBI/RBI), Teaching & Other (CTET/STET/TRE/IIT-JEE), plus **any custom subject** via JSON import.
   - **Practice Mode & Exam Simulation Mode:** Countdown timer, configurable negative marking (`0`, `-0.25`, `-0.33`, `-0.50`), grayscale-safe Question Palette (`Not Visited`, `Answered`, `Marked for Review`, `Answered & Marked`), and section jump.
   - **Aaj Ka Abhyas (Daily 10-Q Drill)** with consecutive-day streak tracking, **Mistake Bank & Bookmarks**, and **Shareable `1080×640` Scorecard PNG**.

4. **Shri Form-Setu (100% Offline Photo & Signature Resizer)**
   Client-side HTML5 `<canvas>` image processing with binary-search JPEG compression and 1-tap presets for UPSC/EPFO, State PSC (BPSC/UPPSC), SSC/RRB/NTA/UGC-NET, IBPS/SBI Banking (Photo, Signature, Left Thumb, Handwritten Declaration), and Custom dimensions/KB.

5. **Exam Countdown Radar, Syllabus Checklist & Formula Notes Vault**
   Live days-remaining cards, persistent trilingual topic checkboxes, and a searchable offline mnemonics/formulas vault.

6. **Shri Sarvam Embedded Sync & Full Backup**
   - Strictly relative paths (`./`) for GitHub Pages subpath compatibility and versioned Service Worker (`shri-pratispardha-v3.0.0`).
   - Supports `postMessage` language/theme sync when embedded inside **Shri Sarvam** (`#miniapp-stage`).
   - 1-tap **Export / Import Full JSON Backup** covering all IndexedDB stores (`questions`, `packs`, `history`, `bookmarks`, `mistakes`, `notes`, `countdowns`, `syllabus`, `savedResources`, `customResources`, `sanskritBooks`, `meta`).

---

## Native Trilingual Question Pack JSON Schema

```json
{
  "packName": "Sample Trilingual Multi-Subject Pack",
  "questions": [
    {
      "id": "custom-sa-101",
      "exam": { "en": "Assistant Professor / UGC-NET / SET", "hi": "असिस्टेंट प्रोफ़ेसर / UGC-NET / SET", "sa": "सहायकाचार्यः / UGC-NET / SET" },
      "subject": { "en": "Sanskrit", "hi": "संस्कृतम्", "sa": "संस्कृतम्" },
      "topic": { "en": "Maheshvara Sutras", "hi": "माहेश्वर सूत्र", "sa": "माहेश्वरसूत्रविमर्शः" },
      "difficulty": "easy",
      "question": {
        "en": "How many Maheshvara Sutras are there in total in Paninian Sanskrit grammar?",
        "hi": "पाणिनीय संस्कृत व्याकरण में कुल कितने माहेश्वर सूत्र हैं?",
        "sa": "पाणिनीय-संस्कृतव्याकरणे माहेश्वरसूत्रेषु कुलम् कति सूत्राणि सन्ति?"
      },
      "options": {
        "en": ["Twelve (12)", "Fourteen (14)", "Sixteen (16)", "Eighteen (18)"],
        "hi": ["बारह (12)", "चौदह (14)", "सोलह (16)", "अठारह (18)"],
        "sa": ["द्वादश (१२)", "चतुर्दश (१४)", "षोडश (१६)", "अष्टादश (१८)"]
      },
      "correctIndex": 1,
      "explanation": {
        "en": "There are 14 Maheshvara Sutras (from अइउण् to हल्).",
        "hi": "भगवान शिव के डमरूनाद से उद्भूत कुल 14 माहेश्वर सूत्र हैं।",
        "sa": "भगवतः शिवस्य डमरूनादात् उद्भूतानि चतुर्दश (१४) माहेश्वरसूत्राणि सन्ति।"
      }
    }
  ]
}
```
Legacy single-language packs using `answerIndex` continue to work seamlessly for backward compatibility.

---

## Local Development

```bash
git clone https://github.com/Shriradhakrishnasharnam-Informatics/shri-pratispardha.git
cd shri-pratispardha
python3 -m http.server 8000
```

---

## Legal, Licensing & Contributions

- **License:** [GNU Affero General Public License v3.0 (GNU AGPLv3)](./LICENSE) (or later)
- **Trademark & Commercial Dual-Licensing Notice:** [`NOTICE.md`](./NOTICE.md) (and [`NOTICE`](./NOTICE))
- **Contributor License Agreement:** [`CLA.md`](https://github.com/Shriradhakrishnasharnam-Informatics/.github/blob/main/CLA.md)

---

### Attribution

- A Shriradhakrishnasharnam Informatics Initiative
- श्रीराधाकृष्णशरणम् इन्फॉर्मेटिक्स का एक उपक्रम
- श्रीराधाकृष्णशरणम् इन्फॉर्मेटिक्स इत्यस्य उपक्रमः
- Source Code (GNU AGPLv3): <https://github.com/Shriradhakrishnasharnam-Informatics/shri-pratispardha>
