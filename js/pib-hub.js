/*
 * Shriradhakrishnasharnam Informatics — Shri Software Ecosystem
 * Copyright (C) 2026 B. R. Shriradhakrishnasharnam / Shriradhakrishnasharnam Informatics
 *
 * SPDX-License-Identifier: AGPL-3.0-or-later
 * See LICENSE for full AGPLv3 terms and NOTICE for trademark & commercial licensing.
 */

window.SRK_PIB_HUB = (() => {
  let lang = 'hi';
  let activeSubTab = 'daily';
  let filterMode = 'profile'; // 'profile' | 'all'
  let categoryFilter = 'ALL';
  let dailyData = null;
  let weeklyData = null;
  let monthlyData = null;
  let loading = false;

  // Quick Quiz state
  let quizActive = false;
  let quizItems = [];
  let quizIdx = 0;
  let quizAnswers = [];

  const TXT = {
    en: {
      hubTitle: 'PIB Intelligence & AI Exam Digest Hub',
      hubSub: 'Read official Press Information Bureau releases, AI exam takeaways, weekly/monthly compendiums, and practice MCQs directly inside the app — 100% offline-cached.',
      tabDaily: 'Daily Digest',
      tabWeekly: 'Weekly Roundup',
      tabMonthly: 'Monthly Compendium',
      tabEbooklets: 'E-Booklets & Quiz',
      modeProfile: 'My Exam Profile',
      modeAll: 'All Exams',
      editProfile: 'Edit Profile',
      allCats: 'All Subjects',
      updatedPrefix: 'Updated:',
      modeAi: 'AI Digest Active',
      modeRss: 'RSS Feed Mode',
      priorityHigh: 'HIGH PRIORITY',
      priorityMedium: 'MEDIUM',
      whyMatters: 'Why it matters for',
      summaryLabel: 'Exam-Perspective Summary',
      saveNoteBtn: 'Save to Notes',
      askAiBtn: 'Ask AI to Explain',
      aiThinking: 'Asking configured AI…',
      aiOffline: 'You are offline. Showing cached offline summary only.',
      aiError: 'AI explanation unavailable right now:',
      readOriginal: 'Read Original on PIB ↗',
      noMatches: 'No releases match your current exam profile/subject filter. Switch to “All Exams” to browse everything.',
      printPdfBtn: 'Print / Save as PDF',
      monthlyPrintHint: 'Formatted cleanly for A4 print and PDF export in Light or Grayscale mode.',
      ebookletsHeading: 'Official PIB E-Booklets',
      openEbooklet: 'Open E-Booklet ↗',
      quizBannerTitle: "Today's PIB Quick Quiz",
      quizBannerDesc: 'Practice auto-generated trilingual MCQs from the latest PIB releases with instant explanations.',
      startQuizBtn: 'Start Quick Quiz',
      quizQuestionsCount: '{count} Trilingual MCQs',
      quizNext: 'Next Question',
      quizFinish: 'View Score',
      quizRestart: 'Retake Quiz',
      quizClose: 'Back to E-Booklets',
      quizScoreTitle: 'PIB Quick Quiz Result',
      quizExplain: 'Explanation',
      noQuizMcqs: 'No MCQs available yet. Check back after the daily digest updates.',
      loadError: 'Could not load cached PIB digest files. Check your connection once to seed offline cache.'
    },
    hi: {
      hubTitle: 'PIB इंटेलिजेंस एवं AI परीक्षा सार हब',
      hubSub: 'आधिकारिक पत्र सूचना कार्यालय (PIB) विज्ञप्तियाँ, AI परीक्षा निष्कर्ष, साप्ताहिक/मासिक संकलन और अभ्यास प्रश्न सीधे ऐप में पढ़ें — 100% ऑफ़लाइन-कैश्ड।',
      tabDaily: 'दैनिक सार',
      tabWeekly: 'साप्ताहिक संकलन',
      tabMonthly: 'मासिक संकलन',
      tabEbooklets: 'ई-पुस्तिकाएँ एवं क्विज़',
      modeProfile: 'मेरा परीक्षा प्रोफ़ाइल',
      modeAll: 'सभी परीक्षाएँ',
      editProfile: 'प्रोफ़ाइल बदलें',
      allCats: 'सभी विषय',
      updatedPrefix: 'अद्यतन:',
      modeAi: 'AI सार सक्रिय',
      modeRss: 'RSS फ़ीड मोड',
      priorityHigh: 'अति महत्वपूर्ण',
      priorityMedium: 'मध्यम',
      whyMatters: 'यह क्यों महत्वपूर्ण है:',
      summaryLabel: 'परीक्षा-दृष्टिकोण से मुख्य बिंदु',
      saveNoteBtn: 'नोट्स में सहेजें',
      askAiBtn: 'AI से सरल व्याख्या पूछें',
      aiThinking: 'AI से व्याख्या प्राप्त की जा रही है…',
      aiOffline: 'आप ऑफ़लाइन हैं। केवल कैश्ड सार दिखाया जा रहा है।',
      aiError: 'AI व्याख्या अभी उपलब्ध नहीं है:',
      readOriginal: 'मूल PIB विज्ञप्ति पढ़ें ↗',
      noMatches: 'आपके वर्तमान परीक्षा प्रोफ़ाइल/विषय से कोई विज्ञप्ति मेल नहीं खाई। सब कुछ देखने के लिए “सभी परीक्षाएँ” चुनें।',
      printPdfBtn: 'प्रिंट / PDF सहेजें',
      monthlyPrintHint: 'प्रकाश एवं ग्रेस्केल मोड में A4 प्रिंट और PDF निर्यात हेतु स्पष्ट रूप से तैयार।',
      ebookletsHeading: 'आधिकारिक PIB ई-पुस्तिकाएँ',
      openEbooklet: 'ई-पुस्तिका खोलें ↗',
      quizBannerTitle: 'आज का PIB त्वरित क्विज़',
      quizBannerDesc: 'नवीनतम PIB विज्ञप्तियों से बने त्रिभाषी MCQs का त्वरित व्याख्या सहित अभ्यास करें।',
      startQuizBtn: 'त्वरित क्विज़ शुरू करें',
      quizQuestionsCount: '{count} त्रिभाषी MCQ',
      quizNext: 'अगला प्रश्न',
      quizFinish: 'परिणाम देखें',
      quizRestart: 'पुनः अभ्यास करें',
      quizClose: 'ई-पुस्तिकाओं पर लौटें',
      quizScoreTitle: 'PIB त्वरित क्विज़ परिणाम',
      quizExplain: 'व्याख्या',
      noQuizMcqs: 'अभी कोई MCQ उपलब्ध नहीं हैं। दैनिक सार अपडेट होने पर पुनः जाँचें।',
      loadError: 'कैश्ड PIB सार लोड नहीं हो सका। ऑफ़लाइन कैश बनाने हेतु एक बार ऑनलाइन होकर पुनः खोलें।'
    },
    sa: {
      hubTitle: 'PIB प्रज्ञा-केन्द्रम् तथा AI परीक्षा-सारः',
      hubSub: 'आधिकारिक-पत्र-सूचना-कार्यालयस्य (PIB) विज्ञप्तयः, AI परीक्षा-निष्कर्षाः, साप्ताहिक-मासिक-सङ्कलनानि अभ्यास-प्रश्नाश्च साक्षात् अनुप्रयोगे पठतु — १००% संपर्कविहीनतया संरक्षितम्।',
      tabDaily: 'दैनिक-सारः',
      tabWeekly: 'साप्ताहिक-सङ्कलनम्',
      tabMonthly: 'मासिक-सङ्कलनम्',
      tabEbooklets: 'ई-पुस्तिकाः प्रश्नोत्तरी च',
      modeProfile: 'मम परीक्षा-परिचयः',
      modeAll: 'सर्वाः परीक्षाः',
      editProfile: 'परिचयं परिवर्तयतु',
      allCats: 'सर्वे विषयाः',
      updatedPrefix: 'अद्यतनीकृतम्:',
      modeAi: 'AI सारः सक्रियः',
      modeRss: 'RSS विधिः',
      priorityHigh: 'अति-महत्त्वपूर्णम्',
      priorityMedium: 'मध्यमम्',
      whyMatters: 'एतत् किमर्थं महत्त्वपूर्णम्:',
      summaryLabel: 'परीक्षा-दृष्ट्या मुख्य-बिन्दवः',
      saveNoteBtn: 'टिप्पणीषु संरक्षतु',
      askAiBtn: 'AI द्वारा व्याख्यां पृच्छतु',
      aiThinking: 'AI तः व्याख्या आनीयते…',
      aiOffline: 'भवान् संपर्कविहीनः अस्ति। केवलं संरक्षितः सारः दर्श्यते।',
      aiError: 'AI व्याख्या संप्रति न उपलभ्यते:',
      readOriginal: 'मूलां PIB विज्ञप्तिं पठतु ↗',
      noMatches: 'भवतः परीक्षा-परिचयेन सह न कापि विज्ञप्तिः मिलति। सर्वं द्रष्टुं “सर्वाः परीक्षाः” चिनुत।',
      printPdfBtn: 'मुद्रयतु / PDF संरक्षतु',
      monthlyPrintHint: 'शुक्ल-धूसर-विधौ A4 मुद्रणाय PDF निर्यातय च सुसज्जितम्।',
      ebookletsHeading: 'आधिकारिक-PIB ई-पुस्तिकाः',
      openEbooklet: 'ई-पुस्तिकाम् उद्घाटयतु ↗',
      quizBannerTitle: 'अद्यतनः PIB त्वरित-प्रश्नमञ्चः',
      quizBannerDesc: 'नवीनतम-PIB-विज्ञप्तिभ्यः निर्मितान् त्रिभाषी-प्रश्नान् सव्याख्यम् अभ्यस्यतु।',
      startQuizBtn: 'प्रश्नोत्तरीं प्रारभताम्',
      quizQuestionsCount: '{count} त्रिभाषी-प्रश्नाः',
      quizNext: 'अग्रिमः प्रश्नः',
      quizFinish: 'परिणामं पश्यतु',
      quizRestart: 'पुनः अभ्यस्यतु',
      quizClose: 'ई-पुस्तिकासु प्रत्यागच्छतु',
      quizScoreTitle: 'PIB त्वरित-प्रश्नोत्तरी-फलम्',
      quizExplain: 'व्याख्या',
      noQuizMcqs: 'अद्यापि न कोऽपि प्रश्नः उपलब्धः। दैनिक-साराद्यतने पुनः परीक्षताम्।',
      loadError: 'संरक्षितः PIB सारः लोडितुं न शक्यः। ऑफ़लाइन-कैशार्थम् एकवारम् ऑनलाइन आगच्छतु।'
    }
  };

  function tr(key, vars) {
    const d = TXT[lang] || TXT.en;
    let s = d[key] || TXT.en[key] || key;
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

  function pick(val) {
    if (!val) return '';
    if (typeof val === 'string') return val;
    return val[lang] || val.en || val.hi || val.sa || '';
  }

  function pickArr(val) {
    if (!val) return [];
    if (Array.isArray(val)) return val;
    return val[lang] || val.en || val.hi || val.sa || [];
  }

  function isSafeUrl(raw) {
    try {
      const u = new URL(raw);
      return u.protocol === 'https:' || u.protocol === 'http:';
    } catch (_) {
      return false;
    }
  }

  function getActiveProfiles() {
    if (window.SRK_SETTINGS && window.SRK_SETTINGS.getExamProfile) {
      return window.SRK_SETTINGS.getExamProfile();
    }
    return ['upsc_cse', 'general'];
  }

  function matchesProfile(item) {
    if (filterMode === 'all') return true;
    const profiles = getActiveProfiles();
    const tags = Array.isArray(item.examTags) ? item.examTags : [];
    if (tags.length === 0) return true;
    return tags.some((t) => profiles.includes(t));
  }

  function matchedProfileLabels(item) {
    const profiles = getActiveProfiles();
    const tags = (Array.isArray(item.examTags) ? item.examTags : []).filter((t) => profiles.includes(t));
    const list = tags.length > 0 ? tags : (item.examTags || []);
    return list.map((id) => window.SRK_SETTINGS ? window.SRK_SETTINGS.getExamProfileLabel(id).split('(')[0].trim() : id);
  }

  async function loadFeeds() {
    if (loading) return;
    loading = true;
    try {
      const [dRes, wRes, mRes] = await Promise.allSettled([
        fetch('./data/pib-daily.json', { cache: 'no-cache' }),
        fetch('./data/pib-weekly.json', { cache: 'no-cache' }),
        fetch('./data/pib-monthly.json', { cache: 'no-cache' })
      ]);
      if (dRes.status === 'fulfilled' && dRes.value.ok) dailyData = await dRes.value.json();
      if (wRes.status === 'fulfilled' && wRes.value.ok) weeklyData = await wRes.value.json();
      if (mRes.status === 'fulfilled' && mRes.value.ok) monthlyData = await mRes.value.json();
    } catch (err) {
      console.warn('PIB feed fetch failed:', err);
    } finally {
      loading = false;
    }
  }

  function formatDate(iso) {
    if (!iso) return '';
    try {
      return window.SRK_I18N.formatLocalizedDate(new Date(iso), lang);
    } catch (_) {
      return String(iso).slice(0, 10);
    }
  }

  function renderControls() {
    const host = document.getElementById('pibHubControls');
    if (!host) return;
    const profiles = getActiveProfiles();
    const cats = ['ALL'];
    if (dailyData && Array.isArray(dailyData.items)) {
      dailyData.items.forEach((it) => {
        const c = (it.category && (it.category.en || it.category)) || '';
        if (c && !cats.includes(c)) cats.push(c);
      });
    }

    const updated = dailyData && dailyData.updatedAt ? formatDate(dailyData.updatedAt) : '';
    const isAi = dailyData && dailyData.summarizedWithAI;

    host.innerHTML = `
      <div class="card pib-hub-header stack-sm">
        <div class="row-between">
          <div>
            <h3 style="margin:0;font-size:1.22rem;">${esc(tr('hubTitle'))}</h3>
            <p class="card-subtitle" style="margin-top:0.2rem;">${esc(tr('hubSub'))}</p>
          </div>
          <div class="row">
            ${updated ? `<span class="badge">${esc(tr('updatedPrefix'))} ${esc(updated)}</span>` : ''}
            <span class="badge ${isAi ? 'badge-ok' : 'badge-info'}">${esc(isAi ? tr('modeAi') : tr('modeRss'))}</span>
          </div>
        </div>

        <div class="row-between pib-filter-row">
          <div class="row" style="gap:0.4rem;">
            <button type="button" class="chip ${filterMode === 'profile' ? 'active' : ''}" id="pibModeProfileBtn">🎯 ${esc(tr('modeProfile'))}</button>
            <button type="button" class="chip ${filterMode === 'all' ? 'active' : ''}" id="pibModeAllBtn">${esc(tr('modeAll'))}</button>
            <button type="button" class="btn btn-sm btn-ghost" id="pibEditProfileBtn">⚙ ${esc(tr('editProfile'))}</button>
          </div>
          <div class="row" style="gap:0.35rem;flex-wrap:wrap;">
            ${profiles.map((pid) => `<span class="badge badge-accent">${esc(window.SRK_SETTINGS ? window.SRK_SETTINGS.getExamProfileLabel(pid).split('(')[0].trim() : pid)}</span>`).join('')}
          </div>
        </div>

        <div class="subtab-bar pib-subtabs" role="tablist">
          <button type="button" class="chip ${activeSubTab === 'daily' ? 'active' : ''}" data-pib-tab="daily">${esc(tr('tabDaily'))}</button>
          <button type="button" class="chip ${activeSubTab === 'weekly' ? 'active' : ''}" data-pib-tab="weekly">${esc(tr('tabWeekly'))}</button>
          <button type="button" class="chip ${activeSubTab === 'monthly' ? 'active' : ''}" data-pib-tab="monthly">${esc(tr('tabMonthly'))}</button>
          <button type="button" class="chip ${activeSubTab === 'ebooklets' ? 'active' : ''}" data-pib-tab="ebooklets">${esc(tr('tabEbooklets'))}</button>
        </div>

        ${activeSubTab === 'daily' ? `
          <div class="chip-row">
            ${cats.map((c) => `<button type="button" class="chip chip-sm ${categoryFilter === c ? 'active' : ''}" data-pib-cat="${esc(c)}">${esc(c === 'ALL' ? tr('allCats') : c)}</button>`).join('')}
          </div>
        ` : ''}
      </div>
    `;

    host.querySelector('#pibModeProfileBtn')?.addEventListener('click', () => {
      filterMode = 'profile';
      renderAll();
    });
    host.querySelector('#pibModeAllBtn')?.addEventListener('click', () => {
      filterMode = 'all';
      renderAll();
    });
    host.querySelector('#pibEditProfileBtn')?.addEventListener('click', () => {
      window.SRK_APP.switchTab('settings');
      document.getElementById('cfgExamProfileCard')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    host.querySelectorAll('[data-pib-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeSubTab = btn.dataset.pibTab;
        quizActive = false;
        renderAll();
      });
    });
    host.querySelectorAll('[data-pib-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        categoryFilter = btn.dataset.pibCat;
        renderAll();
      });
    });
  }

  function renderDaily(body) {
    if (!dailyData || !Array.isArray(dailyData.items)) {
      body.innerHTML = `<div class="empty-state"><p>${esc(tr('loadError'))}</p></div>`;
      return;
    }

    const filtered = dailyData.items
      .filter((it) => {
        if (!matchesProfile(it)) return false;
        if (categoryFilter !== 'ALL') {
          const catEn = (it.category && (it.category.en || it.category)) || '';
          if (catEn !== categoryFilter) return false;
        }
        return true;
      })
      .sort((a, b) => {
        const pa = a.priority === 'high' ? 0 : 1;
        const pb = b.priority === 'high' ? 0 : 1;
        if (pa !== pb) return pa - pb;
        return new Date(b.date || 0) - new Date(a.date || 0);
      });

    if (filtered.length === 0) {
      body.innerHTML = `<div class="empty-state"><p>${esc(tr('noMatches'))}</p></div>`;
      return;
    }

    const list = document.createElement('div');
    list.className = 'stack-md';

    filtered.forEach((item) => {
      const bullets = pickArr(item.summaryBullets);
      const profileLbls = matchedProfileLabels(item);
      const card = document.createElement('article');
      card.className = `card pib-digest-card stack-sm${item.priority === 'high' ? ' is-high' : ''}`;
      card.innerHTML = `
        <div class="row-between">
          <div class="row" style="gap:0.4rem;">
            <span class="badge ${item.priority === 'high' ? 'badge-accent' : 'badge-info'}">${esc(item.priority === 'high' ? tr('priorityHigh') : tr('priorityMedium'))}</span>
            <span class="badge">${esc(pick(item.ministry))}</span>
            <span class="badge badge-ok">${esc(pick(item.category))}</span>
          </div>
          <span style="font-size:0.8rem;color:var(--ink-muted);">${esc(formatDate(item.date))}</span>
        </div>

        <h4 class="pib-digest-title serif">${esc(pick(item.title))}</h4>

        <div class="pib-why-box">
          <strong>${esc(tr('whyMatters'))} ${esc(profileLbls.join(' · '))}</strong>
          <span>${esc(pick(item.examAngle))}</span>
        </div>

        <div>
          <div class="pib-summary-label">${esc(tr('summaryLabel'))}</div>
          <ul class="pib-bullets">
            ${bullets.map((b) => `<li>${esc(b)}</li>`).join('')}
          </ul>
        </div>

        <div class="pib-ai-reply" style="display:none;"></div>

        <div class="row-between" style="border-top:1px solid var(--border);padding-top:0.55rem;gap:0.5rem;">
          <div class="row" style="gap:0.4rem;">
            <button type="button" class="btn btn-sm btn-primary pib-ai-btn">✨ ${esc(tr('askAiBtn'))}</button>
            <button type="button" class="btn btn-sm pib-save-note-btn">✎ ${esc(tr('saveNoteBtn'))}</button>
          </div>
          ${item.url && isSafeUrl(item.url) ? `<a href="${esc(item.url)}" target="_blank" rel="noopener noreferrer" class="pib-orig-link">${esc(tr('readOriginal'))}</a>` : ''}
        </div>
      `;

      card.querySelector('.pib-save-note-btn').addEventListener('click', async () => {
        const now = new Date().toISOString();
        await window.SRK_DB.put('notes', {
          id: `note-pib-${Date.now()}`,
          title: `PIB: ${pick(item.title)}`,
          body: `${pick(item.ministry)} (${formatDate(item.date)})\n\n${bullets.map((b) => `• ${b}`).join('\n')}\n\n${item.url ? `Source: ${item.url}` : ''}`,
          exam: 'UPSC',
          subject: pick(item.category) || 'General Studies',
          createdAt: now,
          updatedAt: now
        });
        window.SRK_APP.toast(window.SRK_I18N.t(lang, 'toastSaved'), 'ok');
        window.SRK_APP.refreshMetrics();
        if (window.SRK_TOOLS && window.SRK_TOOLS.refreshAll) window.SRK_TOOLS.refreshAll();
      });

      card.querySelector('.pib-ai-btn').addEventListener('click', async () => {
        const replyEl = card.querySelector('.pib-ai-reply');
        replyEl.style.display = 'block';
        replyEl.className = 'pib-ai-reply status-banner info';
        replyEl.textContent = tr('aiThinking');
        try {
          const langName = lang === 'hi' ? 'Hindi' : (lang === 'sa' ? 'Classical Sanskrit (simple Devanagari)' : 'English');
          const prompt = `Explain this Indian PIB news item concisely for competitive exams (${profileLbls.join(', ')}) in ${langName}:\n\nTitle: ${pick(item.title)}\nMinistry: ${pick(item.ministry)}\nKey points: ${bullets.join(' | ')}\n\nGive: (1) 2-line background context, (2) Likely Prelims trap/fact, (3) 1-line Mains/Interview takeaway.`;
          const res = await window.SRK_AI.askAI(prompt);
          replyEl.className = 'pib-ai-reply pib-ai-box';
          replyEl.innerHTML = `<div class="pib-ai-meta">✨ ${esc(res.provider)} · ${esc(res.model)} · ${res.ms} ms</div><div class="pib-ai-text">${esc(res.text)}</div>`;
        } catch (err) {
          const m = String(err && err.message || err);
          replyEl.className = 'pib-ai-reply status-banner warn';
          replyEl.textContent = m === 'OFFLINE' ? tr('aiOffline') : `${tr('aiError')} ${m}`;
        }
      });

      list.appendChild(card);
    });

    body.innerHTML = '';
    body.appendChild(list);
  }

  function renderWeekly(body) {
    if (!weeklyData || !Array.isArray(weeklyData.groups)) {
      body.innerHTML = `<div class="empty-state"><p>${esc(tr('loadError'))}</p></div>`;
      return;
    }

    const wrap = document.createElement('div');
    wrap.className = 'stack-md';
    wrap.innerHTML = `
      <div class="row-between">
        <strong style="font-size:1.05rem;">${esc(pick(weeklyData.title))}</strong>
        <span class="badge badge-info">${esc(weeklyData.weekRange || '')}</span>
      </div>
    `;

    weeklyData.groups.forEach((grp) => {
      const items = (grp.items || []).filter(matchesProfile);
      if (items.length === 0) return;
      const card = document.createElement('div');
      card.className = 'card stack-sm';
      card.innerHTML = `
        <div class="row-between">
          <h4 style="margin:0;font-size:1.02rem;color:var(--accent);">${esc(pick(grp.subject))}</h4>
          <span class="badge">${items.length}</span>
        </div>
        <div class="stack-sm">
          ${items.map((it) => `
            <div class="pib-weekly-item">
              <div class="row-between">
                <strong>${esc(pick(it.title))}</strong>
                <span class="badge">${esc(pick(it.ministry))}</span>
              </div>
              <p style="margin:0.25rem 0 0;font-size:0.9rem;color:var(--ink-secondary);">${esc(pick(it.summary))}</p>
            </div>
          `).join('')}
        </div>
      `;
      wrap.appendChild(card);
    });

    body.innerHTML = '';
    body.appendChild(wrap);
  }

  function renderMonthly(body) {
    if (!monthlyData || !Array.isArray(monthlyData.sections)) {
      body.innerHTML = `<div class="empty-state"><p>${esc(tr('loadError'))}</p></div>`;
      return;
    }

    const wrap = document.createElement('div');
    wrap.className = 'stack-md pib-monthly-printable';
    wrap.innerHTML = `
      <div class="card row-between pib-no-print">
        <div>
          <strong style="font-size:1.08rem;">${esc(pick(monthlyData.title))}</strong>
          <div style="font-size:0.84rem;color:var(--ink-muted);">${esc(tr('monthlyPrintHint'))}</div>
        </div>
        <button type="button" class="btn btn-primary btn-sm" id="pibPrintMonthlyBtn">🖨 ${esc(tr('printPdfBtn'))}</button>
      </div>
      <div class="card stack-md">
        <div style="border-bottom:2px solid var(--accent);padding-bottom:0.6rem;">
          <h3 class="serif" style="margin:0;">${esc(pick(monthlyData.title))}</h3>
          <div style="font-size:0.86rem;color:var(--ink-muted);">${esc(monthlyData.monthLabel || '')} · ${esc(window.SRK_I18N.t(lang, 'footerAttribution'))}</div>
        </div>
        ${monthlyData.sections.map((sec) => `
          <div class="stack-sm">
            <h4 style="margin:0;font-size:1rem;color:var(--accent);">${esc(pick(sec.heading))}</h4>
            <ul class="pib-bullets">
              ${(sec.highlights || []).map((h) => `<li><strong>${esc(pick(h.label))}:</strong> ${esc(pick(h.detail))}</li>`).join('')}
            </ul>
          </div>
        `).join('')}
      </div>
    `;

    wrap.querySelector('#pibPrintMonthlyBtn')?.addEventListener('click', () => window.print());
    body.innerHTML = '';
    body.appendChild(wrap);
  }

  function collectMcqs() {
    const out = [];
    if (dailyData && Array.isArray(dailyData.items)) {
      dailyData.items.forEach((it) => {
        if (filterMode === 'profile' && !matchesProfile(it)) return;
        if (Array.isArray(it.mcqs)) {
          it.mcqs.forEach((q) => out.push({ ...q, sourceTitle: pick(it.title) }));
        }
      });
    }
    if (out.length === 0 && dailyData && Array.isArray(dailyData.items)) {
      dailyData.items.forEach((it) => {
        if (Array.isArray(it.mcqs)) {
          it.mcqs.forEach((q) => out.push({ ...q, sourceTitle: pick(it.title) }));
        }
      });
    }
    return out;
  }

  function renderEbookletsOrQuiz(body) {
    if (quizActive) {
      renderQuickQuiz(body);
      return;
    }

    const mcqs = collectMcqs();
    const ebooklets = (dailyData && Array.isArray(dailyData.ebooklets)) ? dailyData.ebooklets : [];

    body.innerHTML = `
      <div class="stack-md">
        <div class="card pib-quiz-cta row-between">
          <div>
            <h4 style="margin:0;font-size:1.1rem;">📝 ${esc(tr('quizBannerTitle'))}</h4>
            <p class="card-subtitle" style="margin-top:0.2rem;">${esc(tr('quizBannerDesc'))}</p>
          </div>
          <div class="row">
            <span class="badge badge-accent">${esc(tr('quizQuestionsCount', { count: mcqs.length }))}</span>
            <button type="button" class="btn btn-primary" id="pibLaunchQuizBtn" ${mcqs.length === 0 ? 'disabled' : ''}>${esc(tr('startQuizBtn'))}</button>
          </div>
        </div>

        <div>
          <h4 style="margin:0 0 0.6rem;font-size:1.05rem;">${esc(tr('ebookletsHeading'))}</h4>
          <div class="grid-2">
            ${ebooklets.map((eb) => `
              <article class="card stack-sm">
                <div class="row-between">
                  <span class="badge badge-info">${esc(pick(eb.category))}</span>
                  <span style="font-size:0.78rem;color:var(--ink-muted);">${esc(eb.year || '')}</span>
                </div>
                <strong style="font-size:0.98rem;">${esc(pick(eb.title))}</strong>
                <p class="card-subtitle" style="margin:0;">${esc(pick(eb.desc))}</p>
                ${eb.url && isSafeUrl(eb.url) ? `<div style="margin-top:auto;"><a href="${esc(eb.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm">${esc(tr('openEbooklet'))}</a></div>` : ''}
              </article>
            `).join('')}
          </div>
        </div>
      </div>
    `;

    body.querySelector('#pibLaunchQuizBtn')?.addEventListener('click', () => {
      quizItems = collectMcqs();
      if (quizItems.length === 0) {
        window.SRK_APP.toast(tr('noQuizMcqs'), 'warn');
        return;
      }
      quizIdx = 0;
      quizAnswers = new Array(quizItems.length).fill(null);
      quizActive = true;
      renderEbookletsOrQuiz(body);
    });
  }

  function renderQuickQuiz(body) {
    if (quizIdx >= quizItems.length) {
      const correct = quizItems.reduce((sum, q, i) => sum + (quizAnswers[i] === q.answerIndex ? 1 : 0), 0);
      const pct = Math.round((correct / quizItems.length) * 100);
      body.innerHTML = `
        <div class="card stack-md">
          <div class="row-between">
            <h4 style="margin:0;font-size:1.15rem;">${esc(tr('quizScoreTitle'))}</h4>
            <button type="button" class="btn btn-sm btn-ghost" id="pibQuizCloseBtn">${esc(tr('quizClose'))}</button>
          </div>
          <div class="score-big">${correct} / ${quizItems.length} (${pct}%)</div>
          <div class="row">
            <button type="button" class="btn btn-primary" id="pibQuizRestartBtn">${esc(tr('quizRestart'))}</button>
          </div>
        </div>
      `;
      body.querySelector('#pibQuizCloseBtn').addEventListener('click', () => { quizActive = false; renderEbookletsOrQuiz(body); });
      body.querySelector('#pibQuizRestartBtn').addEventListener('click', () => {
        quizIdx = 0;
        quizAnswers = new Array(quizItems.length).fill(null);
        renderQuickQuiz(body);
      });
      return;
    }

    const q = quizItems[quizIdx];
    const opts = pickArr(q.options);
    const chosen = quizAnswers[quizIdx];
    const answered = chosen !== null;

    body.innerHTML = `
      <div class="card stack-md">
        <div class="row-between">
          <span class="badge badge-accent">${quizIdx + 1} / ${quizItems.length}</span>
          <button type="button" class="btn btn-sm btn-ghost" id="pibQuizCloseBtn">${esc(tr('quizClose'))}</button>
        </div>
        ${q.sourceTitle ? `<div style="font-size:0.8rem;color:var(--ink-muted);">${esc(q.sourceTitle)}</div>` : ''}
        <div class="question-text">${esc(pick(q.question))}</div>
        <div class="options-list">
          ${opts.map((opt, idx) => {
            let cls = 'option-btn';
            if (answered) {
              if (idx === q.answerIndex) cls += ' is-correct';
              else if (idx === chosen) cls += ' is-wrong';
            }
            return `<button type="button" class="${cls}" data-opt="${idx}" ${answered ? 'disabled' : ''}>
              <span class="option-letter">${String.fromCharCode(65 + idx)}</span>
              <span>${esc(opt)}</span>
            </button>`;
          }).join('')}
        </div>
        ${answered ? `
          <div class="explanation-box">
            <strong>${esc(tr('quizExplain'))}</strong>
            <div>${esc(pick(q.explanation))}</div>
          </div>
          <div class="row">
            <button type="button" class="btn btn-primary" id="pibQuizNextBtn">${esc(quizIdx + 1 === quizItems.length ? tr('quizFinish') : tr('quizNext'))}</button>
          </div>
        ` : ''}
      </div>
    `;

    body.querySelector('#pibQuizCloseBtn').addEventListener('click', () => { quizActive = false; renderEbookletsOrQuiz(body); });
    body.querySelectorAll('[data-opt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        quizAnswers[quizIdx] = Number(btn.dataset.opt);
        renderQuickQuiz(body);
      });
    });
    body.querySelector('#pibQuizNextBtn')?.addEventListener('click', () => {
      quizIdx++;
      renderQuickQuiz(body);
    });
  }

  function renderAll() {
    renderControls();
    const body = document.getElementById('pibHubBody');
    if (!body) return;
    if (activeSubTab === 'daily') renderDaily(body);
    else if (activeSubTab === 'weekly') renderWeekly(body);
    else if (activeSubTab === 'monthly') renderMonthly(body);
    else renderEbookletsOrQuiz(body);
  }

  async function init(initialLang) {
    lang = initialLang || 'hi';
    window.addEventListener('srk-exam-profile-changed', () => renderAll());
    await loadFeeds();
    renderAll();
  }

  function setLanguage(newLang) {
    lang = newLang;
    renderAll();
  }

  return { init, setLanguage, renderAll, loadFeeds };
})();
