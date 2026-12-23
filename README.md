# Shri Pratispardha | श्री प्रतिस्पर्धा

**Offline-First All-India Competitive Examination Preparation & Aspirant Utility PWA**

- **Live Application:** <https://shriradhakrishnasharnam-informatics.github.io/shri-pratispardha/>
- **Source Code:** <https://github.com/Shriradhakrishnasharnam-Informatics/shri-pratispardha>
- **License:** [GNU AGPLv3 (or later)](./LICENSE) — see also [`NOTICE.md`](./NOTICE.md) and [`CLA.md`](https://github.com/Shriradhakrishnasharnam-Informatics/.github)

---

## Overview

**Shri Pratispardha** is an open-source, 100% offline-first Progressive Web App (PWA) designed for Indian competitive examination aspirants. It runs completely in the browser with zero ads, zero trackers, zero login walls, and full local persistence in IndexedDB (`SRK_Pratispardha_DB`).

The entire interface — including headings, tabs, buttons, exam filters, subject tags, timers, tooltips, dates, weekdays, toasts, and empty states — supports **three languages** via a 1-tap top-bar switcher:
- **हिन्दी (`hi`)**
- **English (`en`)**
- **संस्कृतम् (`sa`)** (Classical Sanskrit in grammatically accurate Devanagari)

---

## Key Features

1. **Universal Multi-Exam & Multi-Subject Selector**
   Two-level filtering by **Exam Category** and **Subject / Paper**:
   - **UPSC** (CSE Prelims GS/CSAT, EPFO APFC/EO, CDS/NDA)
   - **State PSC** (UPPSC, BPSC, MPPSC, RPSC, UKPSC — GS & State GK)
   - **Assistant Professor / UGC-NET / SET** — Sanskrit (`संस्कृतम्`), Hindi (`हिन्दी साहित्य`), English Literature & Grammar, Science (Physics, Chemistry, Biology), Social Science (History, Polity, Geography, Economics, Sociology), Psychology (`मनोविज्ञान`), Mathematics (`गणित`), Teaching & Research Aptitude (Paper 1), plus **any custom subject** added via JSON import
   - **SSC** (CGL, CHSL, MTS — Quant, Reasoning, English, General Awareness)
   - **Railways (RRB)** (NTPC, Group D, ALP — Science, Maths, GK, Reasoning)
   - **Banking** (IBPS PO/Clerk, SBI, RBI — Quantitative Aptitude, Reasoning, Banking/Financial Awareness, Computer Knowledge)
   - **Teaching & Other Exams** (CTET, STET, BTET, TRE, IIT-JEE)

2. **Full Offline Mock Test & Practice Engine**
   - **Practice Mode:** Instant answer verification with explanations, difficulty badges, and exam/subject tags.
   - **Exam Simulation Mode:** Countdown timer, configurable negative marking (`0`, `-0.25`, `-0.33`, `-0.50`), interactive Question Palette (`Not Visited`, `Answered`, `Marked for Review`, `Answered & Marked`), and section/subject jump.
   - **60+ Built-In Starter Questions:** Curated MCQs across every exam category and Assistant Professor subject with detailed explanations.
   - **Unlimited JSON Question Pack Importer:** Import `.json` packs into IndexedDB with automatic deduplication, pack counts by exam/subject, deletion, and a 1-tap sample pack download.

3. **Daily Rapid Drill, Mistake Bank & Formula Vault**
   - **Aaj Ka Abhyas (Daily 10-Question Drill):** Deterministic daily set with consecutive-day streak tracking.
   - **Mistake & Bookmark Revision Tab:** Automatically captures wrong answers and manual bookmarks for targeted re-drills.
   - **Quick Mnemonics / Formula Notes Vault:** Create, tag by exam/subject, search, edit, and delete personal short tricks and revision notes.

4. **Shri Form-Setu (100% Offline Exam Photo & Signature Resizer)**
   Client-side HTML5 `<canvas>` image processing with a clear privacy guarantee — **your photos never leave your device**:
   - **UPSC / EPFO** Photo & Signature (`350×350 px`, `20–300 KB`)
   - **State PSC (BPSC / UPPSC)** Photo (`200×230 px`, `20–50 KB`) & Signature (`140×60 px`, `10–20 KB`)
   - **SSC / Railway (RRB) / NTA / UGC-NET** Photo (`200×230 px`, `20–50 KB`) & Signature (`140×60 px`, `10–20 KB`)
   - **IBPS / SBI Banking** Photo (`200×230 px`, `20–50 KB`), Signature (`140×60 px`, `10–20 KB`), Left Thumb (`240×240 px`, `20–50 KB`), Handwritten Declaration (`800×400 px`, `50–100 KB`)
   - **Custom Mode** (custom width, height, max KB, JPG/PNG)
   - Binary-search JPEG compression loop with before/after dimensions & KB readout and 1-tap download.

5. **Exam Countdown Radar & Syllabus Checklist**
   Track upcoming exams with target scores, notes, live **Days Remaining** cards, and persistent topic-completion checkboxes.

6. **Shareable Scorecard PNG**
   Every completed test offers a 1-tap **Share Scorecard** button that renders a crisp PNG on `<canvas>` (with Exam, Subject, Score, Accuracy %, Time Taken, Streak, and portal branding) supporting the Web Share API and direct PNG download.

7. **Offline-First PWA & Full Backup**
   - Relative paths (`./`) for seamless GitHub Pages subpath hosting.
   - Versioned Service Worker (`sw.js`) and `manifest.json`.
   - 1-tap **Export / Import Full JSON Backup** covering custom question packs, notes, exam countdowns, syllabus progress, bookmarks, mistakes, streaks, and test history.
   - High-contrast **Light / Dark** themes legible in grayscale across smartphones and 12-inch tablets.

---

## Custom Question Pack JSON Schema

You can import either a JSON array of question objects or an object `{ "packName": "...", "questions": [ ... ] }`:

```json
{
  "packName": "UGC-NET Sanskrit Sample Pack",
  "questions": [
    {
      "id": "custom-sa-001",
      "exam": "Assistant Professor / UGC-NET / SET",
      "subject": "Sanskrit",
      "topic": "Vyakarana",
      "difficulty": "medium",
      "question": "पाणिनिविरचिते अष्टाध्याय्यां कति अध्यायाः सन्ति?",
      "options": ["षट्", "सप्त", "अष्ट", "नव"],
      "answerIndex": 2,
      "explanation": "अष्टाध्याय्यां अष्ट अध्यायाः सन्ति, प्रत्येकस्मिन् अध्याये चत्वारः पादाः सन्ति (कुलम् ३२ पादाः)।",
      "lang": "sa"
    }
  ]
}
```

Optional trilingual objects are also supported for `question`, `options`, and `explanation`:
```json
{
  "question": { "en": "...", "hi": "...", "sa": "..." },
  "options": { "en": ["A", "B", "C", "D"], "hi": ["क", "ख", "ग", "घ"], "sa": ["क", "ख", "ग", "घ"] },
  "explanation": { "en": "...", "hi": "...", "sa": "..." }
}
```

---

## Local Development

```bash
git clone https://github.com/Shriradhakrishnasharnam-Informatics/shri-pratispardha.git
cd shri-pratispardha
python3 -m http.server 8000
```

Open `http://localhost:8000/` in your browser. No build step, Node modules, or backend server is required.

---

## Legal, Licensing & Contributions

- **License:** [GNU Affero General Public License v3.0 (GNU AGPLv3)](./LICENSE) (or later)
- **Trademark & Commercial Dual-Licensing Notice:** [`NOTICE.md`](./NOTICE.md) (and [`NOTICE`](./NOTICE))
- **Contributor License Agreement:** [`CLA.md` in `Shriradhakrishnasharnam-Informatics/.github`](https://github.com/Shriradhakrishnasharnam-Informatics/.github)

---

### Attribution

- A Shriradhakrishnasharnam Informatics Initiative
- श्रीराधाकृष्णशरणम् इन्फॉर्मेटिक्स का एक उपक्रम
- श्रीराधाकृष्णशरणम् इन्फॉर्मेटिक्स इत्यस्य उपक्रमः
- Source Code (GNU AGPLv3): <https://github.com/Shriradhakrishnasharnam-Informatics/shri-pratispardha>
