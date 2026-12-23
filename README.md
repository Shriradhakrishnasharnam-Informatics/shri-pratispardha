# Shri Pratispardha | श्री प्रतिस्पर्धा

**Offline-First Competitive Examination Platform and Aspirant Utility Suite**

Live Application: https://shriradhakrishnasharnam-informatics.github.io/shri-pratispardha/  
License: MIT

## Executive Overview

Shri Pratispardha is an open-source, offline-first Progressive Web App engineered for candidates preparing for Indian competitive examinations, including UPSC, State PSC (BPSC, UPPSC), IIT-JEE, UGC-NET, and Assistant Professor recruitments. It eliminates network latency, paywalls, and advertisement clutter from daily revision while integrating practical application-form utilities.

## Core Capabilities

* **Offline Mock-Test Engine:** Configurable examination timers, negative-marking calculation, section-wise analytics, and instant review explanations stored locally.
* **Multi-Exam Syllabus Support:** Structured banks and revision trackers adaptable to UPSC, State PSC, IIT-JEE, and higher-education academic screenings.
* **Shri Form-Setu (Application Utility):** Client-side photograph, signature, and PDF resizer with exact pixel dimensions and kilobyte presets tailored to Indian government examination portals.
* **Performance Summary Export:** Local HTML5 Canvas scorecard generation for study-group sharing and personal progress archiving.
* **Trilingual Interface:** Seamless switching between Hindi, English, and Classical Sanskrit across all controls and navigation elements.

## Architecture and Privacy

* **Storage:** All test histories, bookmarks, and custom question sets are persisted in IndexedDB (`SRK_Pratispardha_DB`).
* **Offline Execution:** Full Service Worker caching ensures uninterrupted mock-test sessions without internet access.
* **Data Portability:** Single-action JSON backup and restore for personal study logs and custom question banks.

## Local Deployment

```bash
git clone [https://github.com/Shriradhakrishnasharnam-Informatics/shri-pratispardha.git](https://github.com/Shriradhakrishnasharnam-Informatics/shri-pratispardha.git)
cd shri-pratispardha
python3 -m http.server 8000
