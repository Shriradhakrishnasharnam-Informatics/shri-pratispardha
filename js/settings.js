/*
 * Shriradhakrishnasharnam Informatics — Shri Software Ecosystem
 * Copyright (C) 2026 B. R. Shriradhakrishnasharnam / Shriradhakrishnasharnam Informatics
 *
 * SPDX-License-Identifier: AGPL-3.0-or-later
 * See LICENSE for full AGPLv3 terms and NOTICE for trademark & commercial licensing.
 */

window.SRK_SETTINGS = (() => {
  const EXAM_PROFILE_KEY = 'srk_pratispardha_exam_profile_v1';

  const EXAM_PROFILES = [
    {
      id: 'upsc_cse',
      label: { en: 'UPSC CSE (IAS / IPS)', hi: 'UPSC CSE (IAS / IPS)', sa: 'UPSC CSE (IAS / IPS)' },
      desc: {
        en: 'Prelims facts, Mains GS I–IV, policies, committees & IR.',
        hi: 'प्रारंभिक तथ्य, मुख्य GS I–IV, नीतियाँ, समितियाँ व अंतरराष्ट्रीय संबंध।',
        sa: 'प्रारम्भिक-तथ्यानि, मुख्य-GS I–IV, नीतयः, समितयः, अन्ताराष्ट्रिय-सम्बन्धाश्च।'
      }
    },
    {
      id: 'state_psc',
      label: { en: 'State PSC (UPPSC / BPSC / PCS)', hi: 'राज्य PSC (UPPSC / BPSC / PCS)', sa: 'राज्य-PSC (UPPSC / BPSC / PCS)' },
      desc: {
        en: 'State welfare schemes, indices, commissions & governance.',
        hi: 'राज्य कल्याण योजनाएँ, सूचकांक, आयोग व शासन।',
        sa: 'राज्य-कल्याणयोजनाः, सूचकाङ्काः, आयोगाः शासनं च।'
      }
    },
    {
      id: 'ugc_net',
      label: { en: 'UGC NET / Assistant Professor', hi: 'UGC NET / असिस्टेंट प्रोफ़ेसर', sa: 'UGC NET / सहायक-आचार्यः' },
      desc: {
        en: 'Higher education, NEP, research, Sanskrit/culture & environment.',
        hi: 'उच्च शिक्षा, NEP, शोध, संस्कृत/संस्कृति व पर्यावरण।',
        sa: 'उच्चशिक्षा, NEP, शोधः, संस्कृत-संस्कृतिः पर्यावरणं च।'
      }
    },
    {
      id: 'epfo_banking_ssc',
      label: { en: 'UPSC EPFO / Banking / SSC', hi: 'UPSC EPFO / बैंकिंग / SSC', sa: 'UPSC EPFO / बैंकिंग / SSC' },
      desc: {
        en: 'Economy, RBI, labour codes, financial inclusion & appointments.',
        hi: 'अर्थव्यवस्था, RBI, श्रम संहिता, वित्तीय समावेशन व नियुक्तियाँ।',
        sa: 'अर्थव्यवस्था, RBI, श्रम-संहिता, वित्तीय-समावेशनं नियुक्तयश्च।'
      }
    },
    {
      id: 'teaching',
      label: { en: 'Teaching (BPSC TRE / STET / TET)', hi: 'शिक्षण (BPSC TRE / STET / TET)', sa: 'शिक्षणम् (BPSC TRE / STET / TET)' },
      desc: {
        en: 'Education initiatives, pedagogy, school schemes & culture.',
        hi: 'शिक्षा पहल, शिक्षाशास्त्र, विद्यालयी योजनाएँ व संस्कृति।',
        sa: 'शिक्षा-प्रकल्पाः, शिक्षणशास्त्रं, विद्यालय-योजनाः संस्कृतिश्च।'
      }
    },
    {
      id: 'general',
      label: { en: 'General Current Affairs', hi: 'सामान्य समसामयिकी', sa: 'सामान्य-समसामयिकी' },
      desc: {
        en: 'Essential national highlights, science milestones & awards.',
        hi: 'प्रमुख राष्ट्रीय समाचार, विज्ञान उपलब्धियाँ व पुरस्कार।',
        sa: 'प्रमुख-राष्ट्रीयवार्ताः, विज्ञान-उपलब्धयः पुरस्काराश्च।'
      }
    }
  ];

  const SAMPLE_BOOK_SCHEMA = {
    bookId: 'sk-ep-09',
    title: 'रघुवंशम्',
    author: 'कालिदासः',
    chapters: [
      {
        title: 'प्रथमः सर्गः',
        verses: [
          {
            number: '1',
            shloka: 'वागर्थाविव सम्पृक्तौ वागर्थप्रतिपत्तये।\nजगतः पितरौ वन्दे पार्वतीपरमेश्वरौ॥',
            padachheda: 'वागर्थौ इव सम्पृक्तौ वागर्थ-प्रतिपत्तये जगतः पितरौ वन्दे पार्वती-परमेश्वरौ।',
            hindi: 'शब्द और अर्थ की तरह सदा संयुक्त जगत् के माता-पिता पार्वती और परमेश्वर की मैं सम्यक् ज्ञान की प्राप्ति के लिए वंदना करता हूँ।'
          }
        ]
      }
    ]
  };

  let lang = 'hi';
  let selectedProfiles = ['upsc_cse', 'general'];
  let selectedProviderId = 'pollinations';
  let aiConfig = null;
  let lastBookImportStatus = null;

  const TXT = {
    en: {
      settingsTitle: 'Settings & Managers',
      settingsDesc: 'Configure your target exams, centralized Book Content JSON library, and AI Assistant providers (100% local privacy).',
      profileTitle: 'My Exam Profile',
      profileDesc: 'Select one or more target exams. The PIB Intelligence Hub automatically prioritizes and highlights matching news, schemes, and AI takeaways.',
      profileSaved: 'Exam profile saved.',
      profileAtLeastOne: 'Keep at least one exam profile active.',
      bookMgrTitle: 'Book Content JSON Manager',
      bookMgrDesc: 'Upload local .json files for any classical Sanskrit work centrally. Entries are validated, deduplicated, and stored privately in IndexedDB so book cards stay clean.',
      bookTargetLabel: 'Target Book',
      bookAutoDetect: 'Auto-detect from JSON (bookId / title / filename)',
      bookUploadBtn: 'Choose & Import .json File',
      bookSampleBtn: 'Download Sample JSON',
      bookPreviewTitle: 'Sample JSON Schema Preview',
      bookLoadedHeading: 'Currently Loaded Offline Books',
      bookColTitle: 'Book Title',
      bookColVerses: 'Verses',
      bookColChapters: 'Chapters',
      bookColAction: 'Action',
      bookNoneLoaded: 'No book JSON files imported yet. Select a book above or use Auto-detect to import one.',
      bookOpenBtn: 'Read',
      bookRemoveBtn: 'Remove',
      bookRemoveConfirm: 'Remove this imported book content from local IndexedDB?',
      bookStatusOk: 'Imported {added} new entries into “{title}” ({skipped} duplicates skipped, total {total} entries stored).',
      bookStatusBulk: 'Imported {books} book(s) — {added} new entries added, {skipped} duplicates skipped.',
      bookStatusErr: 'Could not import JSON. Verify valid JSON format and bookId/title or choose a target book manually.',
      bookStatusNotMatched: 'Auto-detect could not match a book. Please select the target book from the dropdown above and re-upload.',
      aiTitle: 'AI Assistant & API Settings',
      aiDesc: 'Use the built-in zero-cost default AI immediately, or bring your own API key (BYOK). Keys stay strictly in your browser localStorage — never sent to any middleman server.',
      aiActiveBadge: 'ACTIVE',
      aiKeyLabel: 'API Key (stored locally only)',
      aiShow: 'Show',
      aiHide: 'Hide',
      aiBaseUrlLabel: 'API Base URL',
      aiModelLabel: 'Model ID',
      aiPresetsLabel: 'Quick Presets:',
      aiSaveBtn: 'Save AI Settings',
      aiTestBtn: 'Test Connection',
      aiResetBtn: 'Reset to Free Default',
      aiGuideTitle: 'Step-by-Step Setup Guide',
      aiSavedToast: 'AI settings saved locally.',
      aiResetToast: 'Switched back to Free Default AI (Pollinations.ai).',
      aiTesting: 'Testing connection…',
      aiTestOk: 'Connection successful ({ms} ms) via {model}.',
      aiTestOffline: 'You appear to be offline. AI features work once online (or with local Ollama).',
      aiTestMissingKey: 'Please enter an API key before testing this provider.',
      aiTestRateLimit: 'Free endpoint is temporarily busy (rate-limited). Try again shortly or add a free Gemini/Groq BYOK key.',
      aiTestFail: 'Connection failed: {err}',
      aiPrivacyNote: 'Privacy: API keys are stored only in this browser’s localStorage and sent directly to the chosen AI provider.'
    },
    hi: {
      settingsTitle: 'सेटिंग्स एवं प्रबंधक',
      settingsDesc: 'अपना परीक्षा प्रोफ़ाइल, केंद्रीकृत पुस्तक JSON पुस्तकालय और AI सहायक प्रदाता कॉन्फ़िगर करें (100% स्थानीय गोपनीयता)।',
      profileTitle: 'मेरा परीक्षा प्रोफ़ाइल',
      profileDesc: 'एक या अधिक लक्षित परीक्षाएँ चुनें। PIB इंटेलिजेंस हब स्वतः उन्हीं समाचारों, योजनाओं और AI निष्कर्षों को प्राथमिकता देगा।',
      profileSaved: 'परीक्षा प्रोफ़ाइल सहेजा गया।',
      profileAtLeastOne: 'कम से कम एक परीक्षा प्रोफ़ाइल सक्रिय रखें।',
      bookMgrTitle: 'पुस्तक JSON अपलोड प्रबंधक',
      bookMgrDesc: 'किसी भी संस्कृत ग्रंथ की स्थानीय .json फ़ाइल यहाँ एक जगह से अपलोड करें। सामग्री सत्यापित और डीडुप्लीकेट होकर सीधे IndexedDB में सहेजी जाती है जिससे पुस्तक कार्ड स्वच्छ रहते हैं।',
      bookTargetLabel: 'लक्षित पुस्तक',
      bookAutoDetect: 'JSON से स्वतः पहचानें (bookId / शीर्षक / फ़ाइल नाम)',
      bookUploadBtn: '.json फ़ाइल चुनें एवं आयात करें',
      bookSampleBtn: 'नमूना JSON डाउनलोड करें',
      bookPreviewTitle: 'नमूना JSON संरचना पूर्वावलोकन',
      bookLoadedHeading: 'वर्तमान में लोड की गई ऑफ़लाइन पुस्तकें',
      bookColTitle: 'पुस्तक नाम',
      bookColVerses: 'श्लोक / प्रविष्टियाँ',
      bookColChapters: 'अध्याय',
      bookColAction: 'क्रिया',
      bookNoneLoaded: 'अभी तक कोई पुस्तक JSON आयात नहीं हुई है। ऊपर पुस्तक चुनें या स्वतः पहचानें उपयोग करें।',
      bookOpenBtn: 'पढ़ें',
      bookRemoveBtn: 'हटाएँ',
      bookRemoveConfirm: 'क्या आप इस आयातित पुस्तक सामग्री को स्थानीय IndexedDB से हटाना चाहते हैं?',
      bookStatusOk: '“{title}” में {added} नई प्रविष्टियाँ आयात हुईं ({skipped} डुप्लिकेट छोड़े गए, कुल {total} सहेजी गईं)।',
      bookStatusBulk: '{books} पुस्तक(ें) आयात हुईं — {added} नई प्रविष्टियाँ जोड़ी गईं, {skipped} डुप्लिकेट छोड़े गए।',
      bookStatusErr: 'JSON आयात नहीं हो सका। कृपया सही JSON प्रारूप जाँचें या ऊपर लक्षित पुस्तक चुनें।',
      bookStatusNotMatched: 'स्वतः पहचान में पुस्तक मेल नहीं खाई। कृपया ऊपर ड्रॉपडाउन से लक्षित पुस्तक चुनकर पुनः अपलोड करें।',
      aiTitle: 'AI सहायक एवं API सेटिंग्स',
      aiDesc: 'अंतर्निर्मित निःशुल्क डिफ़ॉल्ट AI तुरंत उपयोग करें या अपनी स्वयं की API कुंजी (BYOK) जोड़ें। कुंजियाँ केवल आपके ब्राउज़र के localStorage में सुरक्षित रहती हैं।',
      aiActiveBadge: 'सक्रिय',
      aiKeyLabel: 'API कुंजी (केवल स्थानीय संग्रहण)',
      aiShow: 'दिखाएँ',
      aiHide: 'छिपाएँ',
      aiBaseUrlLabel: 'API बेस URL',
      aiModelLabel: 'मॉडल ID',
      aiPresetsLabel: 'त्वरित विकल्प:',
      aiSaveBtn: 'AI सेटिंग्स सहेजें',
      aiTestBtn: 'कनेक्शन जाँचें',
      aiResetBtn: 'निःशुल्क डिफ़ॉल्ट पर रीसेट करें',
      aiGuideTitle: 'सरल चरण-दर-चरण सेटअप मार्गदर्शिका',
      aiSavedToast: 'AI सेटिंग्स स्थानीय रूप से सहेजी गईं।',
      aiResetToast: 'निःशुल्क डिफ़ॉल्ट AI (Pollinations.ai) सक्रिय किया गया।',
      aiTesting: 'कनेक्शन जाँचा जा रहा है…',
      aiTestOk: 'कनेक्शन सफल ({ms} ms) — मॉडल: {model}।',
      aiTestOffline: 'आप ऑफ़लाइन प्रतीत होते हैं। ऑनलाइन होने पर (या लोकल Ollama के साथ) AI कार्य करेगा।',
      aiTestMissingKey: 'कनेक्शन जाँचने से पहले कृपया API कुंजी दर्ज करें।',
      aiTestRateLimit: 'निःशुल्क सेवा अभी व्यस्त है। कुछ क्षण बाद पुनः प्रयास करें या निःशुल्क Gemini/Groq कुंजी जोड़ें।',
      aiTestFail: 'कनेक्शन विफल: {err}',
      aiPrivacyNote: 'गोपनीयता: API कुंजियाँ केवल इस ब्राउज़र के localStorage में रहती हैं और सीधे आपके चुने हुए AI प्रदाता को भेजी जाती हैं।'
    },
    sa: {
      settingsTitle: 'विन्यासः प्रबन्धकाश्च',
      settingsDesc: 'स्वकीयं परीक्षा-परिचयं, केन्द्रीकृतं पुस्तक-JSON-पुस्तकालयं तथा AI-सहायक-प्रदातॄन् विन्यसतु (१००% स्थानीय-गोपनीयता)।',
      profileTitle: 'मम परीक्षा-परिचयः',
      profileDesc: 'एकाम् अधिकां वा लक्षितपरीक्षां चिनुत। PIB प्रज्ञा-केन्द्रं स्वतः तादृश-समाचारान्, योजनाः AI-निष्कर्षांश्च प्राथमिकतया दर्शयति।',
      profileSaved: 'परीक्षा-परिचयः संरक्षितः।',
      profileAtLeastOne: 'न्यूनतमम् एकः परीक्षा-परिचयः सक्रियः भवेत्।',
      bookMgrTitle: 'पुस्तक-JSON आरोपण-प्रबन्धकः',
      bookMgrDesc: 'कस्यापि संस्कृतग्रन्थस्य स्थानीयां .json संचिकाम् अत्रैकस्मात् स्थानात् आरोपयतु। प्रविष्टयः सत्यापिताः द्विरुक्तरहिताश्च IndexedDB मध्ये रक्ष्यन्ते।',
      bookTargetLabel: 'लक्षित-पुस्तकम्',
      bookAutoDetect: 'JSON तः स्वतः अभिज्ञायताम् (bookId / शीर्षकम् / संचिकानाम)',
      bookUploadBtn: '.json संचिकां चिनुत आनयत च',
      bookSampleBtn: 'आदर्श-JSON अवातरतु',
      bookPreviewTitle: 'आदर्श-JSON प्रारूप-पूर्वावलोकनम्',
      bookLoadedHeading: 'संप्रति लोडितानि संपर्कविहीन-पुस्तकानि',
      bookColTitle: 'पुस्तकनाम',
      bookColVerses: 'श्लोकाः / प्रविष्टयः',
      bookColChapters: 'अध्यायाः',
      bookColAction: 'क्रिया',
      bookNoneLoaded: 'अद्यावधि किमपि पुस्तक-JSON न आनीतम्। उपरि पुस्तकं चिनुत अथवा स्वतः-अभिज्ञानं प्रयुङ्क्ष्व।',
      bookOpenBtn: 'पठतु',
      bookRemoveBtn: 'अपनयतु',
      bookRemoveConfirm: 'किम् इमां पुस्तकसामग्रीं स्थानीय-IndexedDB तः अपनेतुम् इच्छति?',
      bookStatusOk: '“{title}” इत्यत्र {added} नूतनाः प्रविष्टयः आनीताः ({skipped} द्विरुक्ताः त्यक्ताः, कुलम् {total} संरक्षिताः)।',
      bookStatusBulk: '{books} पुस्तकम्/पुस्तकानि आनीतानि — {added} नूतनाः प्रविष्टयः, {skipped} द्विरुक्ताः त्यक्ताः।',
      bookStatusErr: 'JSON आनेतुं न शक्यम्। शुद्धं JSON प्रारूपं परीक्षताम् अथवा लक्षित-पुस्तकं स्वयं चिनुत।',
      bookStatusNotMatched: 'स्वतः-अभिज्ञानेन पुस्तकं न मिलितम्। कृपया उपरि सूच्याः पुस्तकं चित्वा पुनः आरोपयतु।',
      aiTitle: 'AI सहायकः API विन्यासश्च',
      aiDesc: 'अन्तर्निहितं निःशुल्कं मूलभूतम् AI सद्यः प्रयुङ्क्ष्व अथवा स्वकीयां API कुञ्जीं (BYOK) योजयतु। कुञ्जी केवलं ब्राउज़रस्य localStorage मध्ये सुरक्षिता तिष्ठति।',
      aiActiveBadge: 'सक्रियम्',
      aiKeyLabel: 'API कुञ्जी (केवलं स्थानीय-संरक्षणम्)',
      aiShow: 'दर्शयतु',
      aiHide: 'गोपयतु',
      aiBaseUrlLabel: 'API मूल-URL',
      aiModelLabel: 'प्रतिरूप-ID (Model)',
      aiPresetsLabel: 'त्वरित-विकल्पाः:',
      aiSaveBtn: 'AI विन्यासः संरक्ष्यताम्',
      aiTestBtn: 'सम्पर्कं परीक्षताम्',
      aiResetBtn: 'निःशुल्के मूलभूते पुनःस्थापयतु',
      aiGuideTitle: 'सरल-क्रमबद्ध-विन्यास-मार्गदर्शिका',
      aiSavedToast: 'AI विन्यासः स्थानीयतया संरक्षितः।',
      aiResetToast: 'निःशुल्कं मूलभूतम् AI (Pollinations.ai) सक्रियं कृतम्।',
      aiTesting: 'सम्पर्कः परीक्ष्यते…',
      aiTestOk: 'सम्पर्कः सफलः ({ms} ms) — प्रतिरूपम्: {model}।',
      aiTestOffline: 'भवान् संपर्कविहीनः अस्ति। ऑनलाइन स्थितौ (अथवा स्थानीय-Ollama सह) AI कार्यं करिष्यति।',
      aiTestMissingKey: 'परीक्षणात् पूर्वं कृपया API कुञ्जीं लिखतु।',
      aiTestRateLimit: 'निःशुल्कसेवा संप्रति व्यस्ता अस्ति। किञ्चित्कालानन्तरं प्रयतताम् अथवा Gemini/Groq कुञ्जीं योजयतु।',
      aiTestFail: 'सम्पर्कः विफलः: {err}',
      aiPrivacyNote: 'गोपनीयता: API कुञ्जी केवलम् अस्य ब्राउज़रस्य localStorage मध्ये तिष्ठति, साक्षात् च चितं प्रदातारं गच्छति।'
    }
  };

  function tr(key, vars) {
    const dict = TXT[lang] || TXT.en;
    let s = dict[key] || TXT.en[key] || key;
    if (vars) {
      Object.keys(vars).forEach((k) => {
        s = s.replace(new RegExp(`\\{${k}\\}`, 'g'), String(vars[k]));
      });
    }
    return s;
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  function resolve(obj) {
    if (!obj) return '';
    if (typeof obj === 'string') return obj;
    return obj[lang] || obj.en || obj.hi || obj.sa || '';
  }

  function loadExamProfile() {
    try {
      const raw = localStorage.getItem(EXAM_PROFILE_KEY);
      if (raw) {
        const arr = JSON.parse(raw);
        if (Array.isArray(arr) && arr.length > 0) {
          const valid = arr.filter((id) => EXAM_PROFILES.some((p) => p.id === id));
          if (valid.length > 0) {
            selectedProfiles = valid;
            return selectedProfiles;
          }
        }
      }
    } catch (_) {}
    selectedProfiles = ['upsc_cse', 'general'];
    return selectedProfiles;
  }

  async function saveExamProfile(list) {
    const clean = list.filter((id) => EXAM_PROFILES.some((p) => p.id === id));
    if (clean.length === 0) {
      window.SRK_APP.toast(tr('profileAtLeastOne'), 'warn');
      return false;
    }
    selectedProfiles = clean;
    try { localStorage.setItem(EXAM_PROFILE_KEY, JSON.stringify(clean)); } catch (_) {}
    try { await window.SRK_DB.put('meta', { key: 'examProfile', value: clean }); } catch (_) {}
    window.dispatchEvent(new CustomEvent('srk-exam-profile-changed', { detail: clean }));
    updateHeaderProfilePill();
    return true;
  }

  function getExamProfile() {
    return selectedProfiles.slice();
  }

  function getExamProfileLabel(id) {
    const p = EXAM_PROFILES.find((x) => x.id === id);
    return p ? resolve(p.label) : id;
  }

  function updateHeaderProfilePill() {
    const pill = document.getElementById('topExamProfileLabel');
    if (!pill) return;
    if (selectedProfiles.length === 1) {
      pill.textContent = getExamProfileLabel(selectedProfiles[0]).split('(')[0].trim();
    } else {
      const prefix = lang === 'hi' ? 'परीक्षाएँ' : (lang === 'sa' ? 'परीक्षाः' : 'Exams');
      pill.textContent = `${prefix}: ${selectedProfiles.length}`;
    }
  }

  // ==================== BOOK CONTENT DEDUP & IMPORT ====================
  function verseSig(v) {
    return String(v.text || '').trim().toLowerCase().replace(/\s+/g, ' ');
  }

  async function mergeBookContent(work, rawPayload) {
    if (!window.SRK_RESOURCES || !window.SRK_RESOURCES.normalizeBookPayload) {
      throw new Error('RESOURCES_NOT_READY');
    }
    const incoming = window.SRK_RESOURCES.normalizeBookPayload(rawPayload, work);
    const existing = await window.SRK_DB.get('sanskritBooks', work.id);

    if (!existing) {
      // Deduplicate within the incoming payload itself
      const seen = new Set();
      let added = 0;
      let skipped = 0;
      const chapters = incoming.chapters.map((ch) => {
        const verses = [];
        ch.verses.forEach((v) => {
          const sig = verseSig(v);
          if (!sig || seen.has(sig)) {
            skipped++;
            return;
          }
          seen.add(sig);
          verses.push(v);
          added++;
        });
        return { title: ch.title, verses };
      }).filter((ch) => ch.verses.length > 0);

      const rec = {
        id: work.id,
        title: incoming.title || work.title,
        author: incoming.author || work.author,
        chapters,
        totalVerses: added,
        uploadedAt: new Date().toISOString()
      };
      await window.SRK_DB.put('sanskritBooks', rec);
      return { title: rec.title, added, skipped, total: added };
    }

    // Merge into existing book while deduplicating
    const seen = new Set();
    existing.chapters.forEach((ch) => ch.verses.forEach((v) => seen.add(verseSig(v))));
    const mergedChapters = existing.chapters.map((ch) => ({ title: ch.title, verses: ch.verses.slice() }));
    let added = 0;
    let skipped = 0;

    incoming.chapters.forEach((ch) => {
      const targetCh = mergedChapters.find((c) => c.title === ch.title);
      const newVerses = [];
      ch.verses.forEach((v) => {
        const sig = verseSig(v);
        if (!sig || seen.has(sig)) {
          skipped++;
          return;
        }
        seen.add(sig);
        newVerses.push(v);
        added++;
      });
      if (newVerses.length > 0) {
        if (targetCh) targetCh.verses.push(...newVerses);
        else mergedChapters.push({ title: ch.title, verses: newVerses });
      }
    });

    const total = mergedChapters.reduce((sum, ch) => sum + ch.verses.length, 0);
    const updated = {
      ...existing,
      chapters: mergedChapters,
      totalVerses: total,
      uploadedAt: new Date().toISOString()
    };
    await window.SRK_DB.put('sanskritBooks', updated);
    return { title: updated.title, added, skipped, total };
  }

  async function renderLoadedBooksTable() {
    const tbody = document.getElementById('cfgBooksTableBody');
    if (!tbody) return;
    const books = await window.SRK_DB.getAll('sanskritBooks');
    if (books.length === 0) {
      tbody.innerHTML = `<tr><td colspan="4" style="color:var(--ink-muted);text-align:center;padding:1rem;">${esc(tr('bookNoneLoaded'))}</td></tr>`;
      return;
    }
    tbody.innerHTML = books.map((b) => `
      <tr>
        <td><strong>${esc(b.title)}</strong>${b.author ? `<div style="font-size:0.78rem;color:var(--ink-muted);">${esc(b.author)}</div>` : ''}</td>
        <td><span class="badge badge-ok">${b.totalVerses || 0}</span></td>
        <td>${(b.chapters && b.chapters.length) || 0}</td>
        <td>
          <div class="row" style="gap:0.35rem;">
            <button type="button" class="btn btn-sm btn-primary cfg-book-read-btn" data-id="${esc(b.id)}">${esc(tr('bookOpenBtn'))}</button>
            <button type="button" class="btn btn-sm btn-danger cfg-book-del-btn" data-id="${esc(b.id)}">${esc(tr('bookRemoveBtn'))}</button>
          </div>
        </td>
      </tr>
    `).join('');

    tbody.querySelectorAll('.cfg-book-read-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (window.SRK_RESOURCES && window.SRK_RESOURCES.openBookReader) {
          window.SRK_APP.switchTab('resources');
          window.SRK_RESOURCES.switchSubTab('sanskrit');
          window.SRK_RESOURCES.openBookReader(btn.dataset.id);
        }
      });
    });

    tbody.querySelectorAll('.cfg-book-del-btn').forEach((btn) => {
      btn.addEventListener('click', async () => {
        if (!window.confirm(tr('bookRemoveConfirm'))) return;
        await window.SRK_DB.remove('sanskritBooks', btn.dataset.id);
        if (window.SRK_RESOURCES) await window.SRK_RESOURCES.renderAll();
        await renderLoadedBooksTable();
        window.SRK_APP.toast(window.SRK_I18N.t(lang, 'toastDeleted'));
      });
    });
  }

  function renderProfilePanel() {
    const grid = document.getElementById('cfgExamProfileGrid');
    if (!grid) return;
    grid.innerHTML = '';
    EXAM_PROFILES.forEach((p) => {
      const active = selectedProfiles.includes(p.id);
      const card = document.createElement('label');
      card.className = `profile-chip-card${active ? ' active' : ''}`;
      card.innerHTML = `
        <input type="checkbox" value="${esc(p.id)}" ${active ? 'checked' : ''} />
        <div>
          <div class="profile-chip-title">${esc(resolve(p.label))}</div>
          <div class="profile-chip-desc">${esc(resolve(p.desc))}</div>
        </div>
      `;
      card.querySelector('input').addEventListener('change', async (e) => {
        const next = new Set(selectedProfiles);
        if (e.target.checked) next.add(p.id);
        else next.delete(p.id);
        const ok = await saveExamProfile(Array.from(next));
        if (!ok) {
          e.target.checked = true;
          return;
        }
        card.classList.toggle('active', e.target.checked);
        window.SRK_APP.toast(tr('profileSaved'), 'ok');
      });
      grid.appendChild(card);
    });
  }

  function renderBookTargetSelect() {
    const sel = document.getElementById('cfgBookTargetSelect');
    if (!sel) return;
    const prev = sel.value || 'auto';
    const works = (window.SRK_RESOURCES_DATA && window.SRK_RESOURCES_DATA.sanskritWorks) || [];
    sel.innerHTML = `<option value="auto">${esc(tr('bookAutoDetect'))}</option>` +
      works.map((w) => `<option value="${esc(w.id)}">${esc(w.title)} — ${esc(w.author)} (${esc(w.id)})</option>`).join('');
    sel.value = Array.from(sel.options).some((o) => o.value === prev) ? prev : 'auto';
  }

  function renderBookImportStatus() {
    const box = document.getElementById('cfgBookImportStatus');
    if (!box) return;
    if (!lastBookImportStatus) {
      box.style.display = 'none';
      return;
    }
    box.style.display = 'block';
    box.className = `status-banner ${lastBookImportStatus.kind}`;
    box.textContent = lastBookImportStatus.text;
  }

  function renderAISettingsPanel() {
    if (!aiConfig) aiConfig = window.SRK_AI.loadSettings();
    const listEl = document.getElementById('cfgAiProviderList');
    const editorEl = document.getElementById('cfgAiProviderEditor');
    if (!listEl || !editorEl) return;

    listEl.innerHTML = '';
    window.SRK_AI.PROVIDERS.forEach((p) => {
      const isSelected = p.id === selectedProviderId;
      const isActive = p.id === aiConfig.activeProvider;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `ai-provider-card${isSelected ? ' selected' : ''}${isActive ? ' is-active' : ''}`;
      btn.innerHTML = `
        <div class="row-between" style="width:100%;gap:0.4rem;">
          <strong class="ai-provider-name">${esc(resolve(p.name))}</strong>
          ${isActive ? `<span class="badge badge-ok">● ${esc(tr('aiActiveBadge'))}</span>` : `<span class="badge">${esc(resolve(p.badge))}</span>`}
        </div>
        <div class="ai-provider-desc">${esc(resolve(p.desc))}</div>
      `;
      btn.addEventListener('click', () => {
        selectedProviderId = p.id;
        renderAISettingsPanel();
      });
      listEl.appendChild(btn);
    });

    const pMeta = window.SRK_AI.PROVIDERS.find((p) => p.id === selectedProviderId) || window.SRK_AI.PROVIDERS[0];
    const creds = aiConfig.providers[pMeta.id] || {
      apiKey: '',
      baseUrl: pMeta.defaultBaseUrl,
      model: pMeta.defaultModel
    };
    const steps = (pMeta.guide && (pMeta.guide[lang] || pMeta.guide.en)) || [];
    const presetsHtml = Array.isArray(pMeta.presets)
      ? `<div class="row" style="gap:0.4rem;flex-wrap:wrap;">
           <span style="font-size:0.82rem;font-weight:600;color:var(--ink-muted);">${esc(tr('aiPresetsLabel'))}</span>
           ${pMeta.presets.map((pr, idx) => `<button type="button" class="chip ai-preset-btn" data-idx="${idx}">${esc(pr.label)}</button>`).join('')}
         </div>`
      : '';

    editorEl.innerHTML = `
      <div class="row-between">
        <div>
          <h4 style="margin:0;font-size:1.05rem;">${esc(resolve(pMeta.name))}</h4>
          <p class="card-subtitle" style="margin-top:0.2rem;">${esc(resolve(pMeta.desc))}</p>
        </div>
        <span class="badge ${aiConfig.activeProvider === pMeta.id ? 'badge-ok' : 'badge-info'}">${aiConfig.activeProvider === pMeta.id ? `● ${esc(tr('aiActiveBadge'))}` : esc(resolve(pMeta.badge))}</span>
      </div>

      ${presetsHtml}

      ${pMeta.id !== 'pollinations' ? `
        <div class="field">
          <label for="cfgAiKeyInput">${esc(tr('aiKeyLabel'))}</label>
          <div class="row" style="flex-wrap:nowrap;">
            <input id="cfgAiKeyInput" type="password" class="input" autocomplete="off" spellcheck="false"
              placeholder="${esc(pMeta.keyPlaceholder || '')}" value="${esc(creds.apiKey || '')}" style="flex:1;" />
            <button type="button" class="btn btn-sm" id="cfgAiToggleKeyBtn">${esc(tr('aiShow'))}</button>
          </div>
        </div>
        <div class="grid-2">
          <div class="field">
            <label for="cfgAiBaseUrlInput">${esc(tr('aiBaseUrlLabel'))}</label>
            <input id="cfgAiBaseUrlInput" type="url" class="input" value="${esc(creds.baseUrl || pMeta.defaultBaseUrl)}" />
          </div>
          <div class="field">
            <label for="cfgAiModelInput">${esc(tr('aiModelLabel'))}</label>
            <input id="cfgAiModelInput" type="text" class="input" value="${esc(creds.model || pMeta.defaultModel)}" />
          </div>
        </div>
      ` : ''}

      <div class="row" style="margin-top:0.3rem;">
        <button type="button" class="btn btn-primary" id="cfgAiSaveBtn">${esc(tr('aiSaveBtn'))}</button>
        <button type="button" class="btn" id="cfgAiTestBtn">${esc(tr('aiTestBtn'))}</button>
        <button type="button" class="btn btn-ghost" id="cfgAiResetBtn">${esc(tr('aiResetBtn'))}</button>
      </div>

      <div id="cfgAiTestStatus" class="status-banner" style="display:none;"></div>

      <details class="ai-guide-details" ${pMeta.id === 'pollinations' ? '' : 'open'}>
        <summary>${esc(tr('aiGuideTitle'))} — ${esc(resolve(pMeta.name))}</summary>
        <ol class="ai-guide-list">
          ${steps.map((st) => `<li>${esc(st)}</li>`).join('')}
        </ol>
      </details>

      <p style="font-size:0.78rem;color:var(--ink-muted);margin:0;">🔒 ${esc(tr('aiPrivacyNote'))}</p>
    `;

    // Wire key toggle
    const toggleBtn = editorEl.querySelector('#cfgAiToggleKeyBtn');
    const keyInput = editorEl.querySelector('#cfgAiKeyInput');
    if (toggleBtn && keyInput) {
      toggleBtn.addEventListener('click', () => {
        const show = keyInput.type === 'password';
        keyInput.type = show ? 'text' : 'password';
        toggleBtn.textContent = show ? tr('aiHide') : tr('aiShow');
      });
    }

    // Wire Meta quick presets
    editorEl.querySelectorAll('.ai-preset-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pr = pMeta.presets[Number(btn.dataset.idx)];
        if (!pr) return;
        const bu = editorEl.querySelector('#cfgAiBaseUrlInput');
        const mo = editorEl.querySelector('#cfgAiModelInput');
        if (bu) bu.value = pr.baseUrl;
        if (mo) mo.value = pr.model;
      });
    });

    const readDraftCreds = () => ({
      apiKey: keyInput ? keyInput.value.trim() : '',
      baseUrl: (editorEl.querySelector('#cfgAiBaseUrlInput')?.value || pMeta.defaultBaseUrl).trim(),
      model: (editorEl.querySelector('#cfgAiModelInput')?.value || pMeta.defaultModel).trim()
    });

    editorEl.querySelector('#cfgAiSaveBtn').addEventListener('click', () => {
      aiConfig.activeProvider = pMeta.id;
      aiConfig.providers[pMeta.id] = readDraftCreds();
      window.SRK_AI.saveSettings(aiConfig);
      window.SRK_APP.toast(tr('aiSavedToast'), 'ok');
      renderAISettingsPanel();
    });

    editorEl.querySelector('#cfgAiResetBtn').addEventListener('click', () => {
      aiConfig = window.SRK_AI.resetToFreeDefault();
      selectedProviderId = 'pollinations';
      window.SRK_APP.toast(tr('aiResetToast'), 'ok');
      renderAISettingsPanel();
    });

    editorEl.querySelector('#cfgAiTestBtn').addEventListener('click', async () => {
      const statusBox = editorEl.querySelector('#cfgAiTestStatus');
      const draft = readDraftCreds();
      if (pMeta.needsKey && !draft.apiKey) {
        statusBox.style.display = 'block';
        statusBox.className = 'status-banner warn';
        statusBox.textContent = tr('aiTestMissingKey');
        return;
      }
      statusBox.style.display = 'block';
      statusBox.className = 'status-banner info';
      statusBox.textContent = tr('aiTesting');
      try {
        const res = await window.SRK_AI.testConnection(pMeta.id, draft);
        statusBox.className = 'status-banner ok';
        statusBox.textContent = `✓ ${tr('aiTestOk', { ms: res.ms, model: res.model })}`;
      } catch (err) {
        const msg = String(err && err.message || err);
        statusBox.className = 'status-banner bad';
        if (msg === 'OFFLINE') statusBox.textContent = tr('aiTestOffline');
        else if (msg === 'MISSING_KEY') statusBox.textContent = tr('aiTestMissingKey');
        else if (msg === 'RATE_LIMITED') statusBox.textContent = tr('aiTestRateLimit');
        else statusBox.textContent = tr('aiTestFail', { err: msg });
      }
    });
  }

  function applyTexts() {
    document.querySelectorAll('[data-cfg-i18n]').forEach((el) => {
      el.textContent = tr(el.getAttribute('data-cfg-i18n'));
    });
    const prev = document.getElementById('cfgBookSamplePreview');
    if (prev) prev.textContent = JSON.stringify(SAMPLE_BOOK_SCHEMA, null, 2);
  }

  async function renderAll() {
    applyTexts();
    updateHeaderProfilePill();
    renderProfilePanel();
    renderBookTargetSelect();
    renderBookImportStatus();
    await renderLoadedBooksTable();
    renderAISettingsPanel();
  }

  function init(initialLang) {
    lang = initialLang || 'hi';
    loadExamProfile();
    aiConfig = window.SRK_AI.loadSettings();
    selectedProviderId = aiConfig.activeProvider || 'pollinations';

    // Wire Book Content JSON Manager controls
    const fileInput = document.getElementById('cfgBookJsonInput');
    const uploadBtn = document.getElementById('cfgBookJsonUploadBtn');
    const sampleBtn = document.getElementById('cfgBookSampleBtn');

    if (uploadBtn && fileInput) {
      uploadBtn.addEventListener('click', () => fileInput.click());
      fileInput.addEventListener('change', async (e) => {
        const file = e.target.files && e.target.files[0];
        e.target.value = '';
        if (!file) return;
        const targetVal = document.getElementById('cfgBookTargetSelect')?.value || 'auto';
        const works = (window.SRK_RESOURCES_DATA && window.SRK_RESOURCES_DATA.sanskritWorks) || [];

        try {
          const parsed = JSON.parse(await file.text());

          if (targetVal !== 'auto') {
            const work = works.find((w) => w.id === targetVal);
            if (!work) throw new Error('BOOK_NOT_MATCHED');
            const res = await mergeBookContent(work, parsed);
            lastBookImportStatus = {
              kind: 'ok',
              text: tr('bookStatusOk', { title: res.title, added: res.added, skipped: res.skipped, total: res.total })
            };
          } else {
            // Auto-detect single, array of books, or map keyed by bookId
            let booksCount = 0;
            let totalAdded = 0;
            let totalSkipped = 0;
            let lastTitle = '';
            let lastTotal = 0;

            if (parsed && typeof parsed === 'object' && Array.isArray(parsed.books)) {
              for (const entry of parsed.books) {
                const match = window.SRK_RESOURCES.matchCatalogWork(entry, '');
                if (match) {
                  const res = await mergeBookContent(match, entry);
                  booksCount++; totalAdded += res.added; totalSkipped += res.skipped;
                  lastTitle = res.title; lastTotal = res.total;
                }
              }
            } else if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
              const idKeys = Object.keys(parsed).filter((k) => works.some((w) => w.id === k));
              if (idKeys.length > 0) {
                for (const k of idKeys) {
                  const match = works.find((w) => w.id === k);
                  const res = await mergeBookContent(match, parsed[k]);
                  booksCount++; totalAdded += res.added; totalSkipped += res.skipped;
                  lastTitle = res.title; lastTotal = res.total;
                }
              } else {
                const match = window.SRK_RESOURCES.matchCatalogWork(parsed, file.name);
                if (!match) throw new Error('BOOK_NOT_MATCHED');
                const res = await mergeBookContent(match, parsed);
                booksCount = 1; totalAdded = res.added; totalSkipped = res.skipped;
                lastTitle = res.title; lastTotal = res.total;
              }
            } else {
              const match = window.SRK_RESOURCES.matchCatalogWork(parsed, file.name);
              if (!match) throw new Error('BOOK_NOT_MATCHED');
              const res = await mergeBookContent(match, parsed);
              booksCount = 1; totalAdded = res.added; totalSkipped = res.skipped;
              lastTitle = res.title; lastTotal = res.total;
            }

            if (booksCount === 0) throw new Error('BOOK_NOT_MATCHED');
            lastBookImportStatus = {
              kind: 'ok',
              text: booksCount === 1
                ? tr('bookStatusOk', { title: lastTitle, added: totalAdded, skipped: totalSkipped, total: lastTotal })
                : tr('bookStatusBulk', { books: booksCount, added: totalAdded, skipped: totalSkipped })
            };
          }

          window.SRK_APP.toast(lastBookImportStatus.text, 'ok');
          if (window.SRK_RESOURCES) await window.SRK_RESOURCES.renderAll();
          renderBookImportStatus();
          await renderLoadedBooksTable();
        } catch (err) {
          console.error(err);
          const isMatchErr = err && err.message === 'BOOK_NOT_MATCHED';
          lastBookImportStatus = {
            kind: 'bad',
            text: isMatchErr ? tr('bookStatusNotMatched') : tr('bookStatusErr')
          };
          renderBookImportStatus();
          window.SRK_APP.toast(lastBookImportStatus.text, 'bad');
        }
      });
    }

    if (sampleBtn) {
      sampleBtn.addEventListener('click', () => {
        const blob = new Blob([JSON.stringify(SAMPLE_BOOK_SCHEMA, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'shri-pratispardha-book-sample.json';
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      });
    }

    // Header exam profile quick pill -> Settings
    const pill = document.getElementById('topExamProfileBtn');
    if (pill) {
      pill.addEventListener('click', () => {
        window.SRK_APP.switchTab('settings');
        const sec = document.getElementById('cfgExamProfileCard');
        if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }

    // Also hydrate from IndexedDB if stored there
    window.SRK_DB.get('meta', 'examProfile').then((rec) => {
      if (rec && Array.isArray(rec.value) && rec.value.length > 0) {
        selectedProfiles = rec.value;
        try { localStorage.setItem(EXAM_PROFILE_KEY, JSON.stringify(selectedProfiles)); } catch (_) {}
        updateHeaderProfilePill();
        renderProfilePanel();
        window.dispatchEvent(new CustomEvent('srk-exam-profile-changed', { detail: selectedProfiles }));
      }
    }).catch(() => {});

    renderAll();
  }

  function setLanguage(newLang) {
    lang = newLang;
    renderAll();
  }

  return {
    EXAM_PROFILES,
    init,
    setLanguage,
    renderAll,
    getExamProfile,
    getExamProfileLabel,
    saveExamProfile
  };
})();
