/*
 * Shriradhakrishnasharnam Informatics — Shri Software Ecosystem
 * Copyright (C) 2026 B. R. Shriradhakrishnasharnam / Shriradhakrishnasharnam Informatics
 *
 * SPDX-License-Identifier: AGPL-3.0-or-later
 * See LICENSE for full AGPLv3 terms and NOTICE for trademark & commercial licensing.
 */

window.SRK_QUIZ = (() => {
  const BILINGUAL_KEY = 'srk_pratispardha_bilingual';
  const BILINGUAL_PAIR_KEY = 'srk_pratispardha_bilingual_pair';

  let lang = 'hi';
  let bilingualEnabled = false;
  let secondaryLang = 'en';
  let allQuestions = [];
  let bookmarkSet = new Set();
  let mistakeMap = new Map();
  let session = null;
  let timerId = null;
  let lastResult = null;
  let lastScorecardBlob = null;
  let lastScorecardUrl = '';
  let revisionTab = 'mistakes';

  function t(key, vars) {
    return window.SRK_I18N.t(lang, key, vars);
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  function getExamKey(q) {
    return q.examKey || window.SRK_DB.canonicalKey(q.exam, 'General');
  }

  function getSubjectKey(q) {
    return q.subjectKey || window.SRK_DB.canonicalKey(q.subject, 'General Studies');
  }

  function getCorrectIdx(q) {
    return q.correctIndex !== undefined ? q.correctIndex : q.answerIndex;
  }

  function resolveExamLabel(qOrKey) {
    if (qOrKey && typeof qOrKey === 'object') {
      if (qOrKey.exam && typeof qOrKey.exam === 'object') {
        return window.SRK_I18N.examLabel(lang, qOrKey.exam);
      }
      return window.SRK_I18N.examLabel(lang, getExamKey(qOrKey));
    }
    return window.SRK_I18N.examLabel(lang, qOrKey);
  }

  function resolveSubjectLabel(qOrKey) {
    if (qOrKey && typeof qOrKey === 'object') {
      if (qOrKey.subject && typeof qOrKey.subject === 'object') {
        return window.SRK_I18N.subjectLabel(lang, qOrKey.subject);
      }
      return window.SRK_I18N.subjectLabel(lang, getSubjectKey(qOrKey));
    }
    return window.SRK_I18N.subjectLabel(lang, qOrKey);
  }

  function getEffectiveSecondaryLang() {
    if (secondaryLang && secondaryLang !== lang && ['en', 'hi', 'sa'].includes(secondaryLang)) {
      return secondaryLang;
    }
    return lang === 'en' ? 'hi' : 'en';
  }

  function hasDifferentSecondary(primaryVal, secondaryVal) {
    const p = String(primaryVal == null ? '' : primaryVal).trim();
    const s = String(secondaryVal == null ? '' : secondaryVal).trim();
    return Boolean(s) && p !== s;
  }

  function renderBilingualTextBlock(field, primaryLang, secLang, extraCls) {
    const pText = window.SRK_I18N.resolveField(field, primaryLang);
    if (!bilingualEnabled) {
      return `<div class="${extraCls || ''}">${esc(pText)}</div>`;
    }
    const sText = window.SRK_I18N.resolveField(field, secLang);
    if (!hasDifferentSecondary(pText, sText)) {
      return `<div class="${extraCls || ''}">${esc(pText)}</div>`;
    }
    const pBadge = window.SRK_I18N.langNames[primaryLang] || primaryLang;
    const sBadge = window.SRK_I18N.langNames[secLang] || secLang;
    return `
      <div class="bilingual-split ${extraCls || ''}">
        <div class="bi-col">
          <span class="bi-lang-tag">${esc(pBadge)}</span>
          <div>${esc(pText)}</div>
        </div>
        <div class="bi-col bi-col-secondary">
          <span class="bi-lang-tag">${esc(sBadge)}</span>
          <div>${esc(sText)}</div>
        </div>
      </div>
    `;
  }

  function syncBilingualControlsUI() {
    const btn = document.getElementById('quizBilingualBtn');
    const sel = document.getElementById('quizSecondaryLang');
    const effSec = getEffectiveSecondaryLang();
    if (btn) {
      btn.classList.toggle('active', bilingualEnabled);
      btn.setAttribute('aria-pressed', String(bilingualEnabled));
      btn.textContent = bilingualEnabled ? `⇄ ${t('bilingualOn')}` : `⇄ ${t('bilingualLabel')}`;
    }
    if (sel) {
      sel.value = effSec;
      sel.style.display = bilingualEnabled ? 'inline-block' : 'none';
      Array.from(sel.options).forEach((opt) => {
        opt.disabled = opt.value === lang;
      });
    }
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const hrs = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const r = s % 60;
    if (hrs > 0) {
      return `${String(hrs).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
    }
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  function getExamList() {
    const set = new Set(window.SRK_EXAM_CATEGORIES);
    allQuestions.forEach((q) => {
      const k = getExamKey(q);
      if (k) set.add(k);
    });
    return Array.from(set);
  }

  function getSubjectList(examFilter) {
    const set = new Set();
    if (!examFilter || examFilter === 'ALL') {
      Object.values(window.SRK_EXAM_SUBJECTS).forEach((arr) => arr.forEach((s) => set.add(s)));
      allQuestions.forEach((q) => {
        const sk = getSubjectKey(q);
        if (sk) set.add(sk);
      });
    } else {
      (window.SRK_EXAM_SUBJECTS[examFilter] || []).forEach((s) => set.add(s));
      allQuestions.forEach((q) => {
        if (getExamKey(q) === examFilter) {
          const sk = getSubjectKey(q);
          if (sk) set.add(sk);
        }
      });
    }
    return Array.from(set);
  }

  function populateSelect(el, items, includeAll, labelFn, preserveValue) {
    if (!el) return;
    const prev = preserveValue !== undefined ? preserveValue : el.value;
    el.innerHTML = '';
    if (includeAll) {
      const opt = document.createElement('option');
      opt.value = 'ALL';
      opt.textContent = labelFn('ALL');
      el.appendChild(opt);
    }
    items.forEach((item) => {
      const opt = document.createElement('option');
      opt.value = item;
      opt.textContent = labelFn(item);
      el.appendChild(opt);
    });
    if (prev && Array.from(el.options).some((o) => o.value === prev)) {
      el.value = prev;
    }
  }

  async function refreshBank() {
    allQuestions = await window.SRK_DB.getAll('questions');
    const bks = await window.SRK_DB.getAll('bookmarks');
    bookmarkSet = new Set(bks.map((b) => b.questionId));
    const mst = await window.SRK_DB.getAll('mistakes');
    mistakeMap = new Map(mst.map((m) => [m.questionId, m]));

    populateExamAndSubjectFilters();
    updateMatchingCount();
    renderDailyCard();
    renderRevisionList();
  }

  function populateExamAndSubjectFilters() {
    const exams = getExamList();
    const pExam = document.getElementById('quizExamFilter');
    const pSubj = document.getElementById('quizSubjectFilter');
    const dExam = document.getElementById('dailyExamFilter');
    const rSubj = document.getElementById('revSubjectFilter');

    populateSelect(pExam, exams, true, (v) => window.SRK_I18N.examLabel(lang, v));
    populateSelect(dExam, exams, true, (v) => window.SRK_I18N.examLabel(lang, v));

    const currentExam = pExam ? pExam.value : 'ALL';
    populateSelect(pSubj, getSubjectList(currentExam), true, (v) => window.SRK_I18N.subjectLabel(lang, v));
    populateSelect(rSubj, getSubjectList('ALL'), true, (v) => window.SRK_I18N.subjectLabel(lang, v));
  }

  function getFilteredQuestions() {
    const exam = document.getElementById('quizExamFilter').value;
    const subj = document.getElementById('quizSubjectFilter').value;
    const diff = document.getElementById('quizDiffFilter').value;

    return allQuestions.filter((q) => {
      if (exam !== 'ALL' && getExamKey(q) !== exam) return false;
      if (subj !== 'ALL' && getSubjectKey(q) !== subj) return false;
      if (diff !== 'ALL' && q.difficulty !== diff) return false;
      return true;
    });
  }

  function updateMatchingCount() {
    const countEl = document.getElementById('quizMatchCount');
    const startBtn = document.getElementById('quizStartBtn');
    if (!countEl || !startBtn) return;
    const matches = getFilteredQuestions();
    countEl.textContent = `${t('matchingLabel')} ${matches.length}`;
    startBtn.disabled = matches.length === 0;
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function hashSeed(str) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function mulberry32(a) {
    return function () {
      let tVal = (a += 0x6D2B79F5);
      tVal = Math.imul(tVal ^ (tVal >>> 15), tVal | 1);
      tVal ^= tVal + Math.imul(tVal ^ (tVal >>> 7), tVal | 61);
      return ((tVal ^ (tVal >>> 14)) >>> 0) / 4294967296;
    };
  }

  function buildDeterministicDaily(pool, count) {
    const seedStr = `${window.SRK_DB.todayKey()}|${document.getElementById('dailyExamFilter')?.value || 'ALL'}`;
    const rand = mulberry32(hashSeed(seedStr));
    const arr = pool.slice().sort((a, b) => String(a.id).localeCompare(String(b.id)));
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr.slice(0, Math.min(count, arr.length));
  }

  function stopTimer() {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
  }

  function startSession({ questions, mode, negMark, durationMin, examLabelKey, subjectLabelKey, isDaily }) {
    if (!questions || questions.length === 0) {
      window.SRK_APP.toast(t('noMatchTitle'), 'warn');
      return;
    }

    stopTimer();
    session = {
      id: `sess-${Date.now()}`,
      mode,
      negMark: Number(negMark) || 0,
      isDaily: Boolean(isDaily),
      examLabelKey: examLabelKey || 'ALL',
      subjectLabelKey: subjectLabelKey || 'ALL',
      questions,
      index: 0,
      responses: {},
      startedAt: Date.now(),
      durationSec: mode === 'exam' ? Math.max(60, Number(durationMin || 15) * 60) : 0,
      elapsedSec: 0,
      remainingSec: mode === 'exam' ? Math.max(60, Number(durationMin || 15) * 60) : 0,
      sectionFilter: 'ALL'
    };

    session.responses[questions[0].id] = { choice: null, visited: true, marked: false, checked: false };

    document.getElementById('practiceSetupPanel').style.display = 'none';
    document.getElementById('practiceResultPanel').style.display = 'none';
    document.getElementById('practiceActivePanel').style.display = 'block';

    window.SRK_APP.switchTab('practice', true);
    syncBilingualControlsUI();
    populateSectionJump();
    renderActiveQuestion();
    renderPalette();
    startTimerLoop();
  }

  function startTimerLoop() {
    const timerBox = document.getElementById('quizTimerBox');
    const timerLabel = document.getElementById('quizTimerLabel');
    const timerValue = document.getElementById('quizTimerValue');

    const updateTimerUI = () => {
      if (!session) return;
      if (session.mode === 'exam') {
        timerLabel.textContent = t('timeLeft');
        timerValue.textContent = formatTime(session.remainingSec);
        timerBox.classList.toggle('urgent', session.remainingSec <= 60);
      } else {
        timerLabel.textContent = t('timeElapsed');
        timerValue.textContent = formatTime(session.elapsedSec);
        timerBox.classList.remove('urgent');
      }
    };

    updateTimerUI();
    timerId = setInterval(() => {
      if (!session) {
        stopTimer();
        return;
      }
      session.elapsedSec = Math.floor((Date.now() - session.startedAt) / 1000);
      if (session.mode === 'exam') {
        session.remainingSec = Math.max(0, session.durationSec - session.elapsedSec);
        if (session.remainingSec <= 0) {
          updateTimerUI();
          finishSession(true);
          return;
        }
      }
      updateTimerUI();
    }, 1000);
  }

  function populateSectionJump() {
    const sel = document.getElementById('quizSectionJump');
    if (!sel || !session) return;
    const subjects = Array.from(new Set(session.questions.map((q) => getSubjectKey(q))));
    sel.innerHTML = '';
    const allOpt = document.createElement('option');
    allOpt.value = 'ALL';
    allOpt.textContent = t('allSections');
    sel.appendChild(allOpt);
    subjects.forEach((s) => {
      const opt = document.createElement('option');
      opt.value = s;
      opt.textContent = window.SRK_I18N.subjectLabel(lang, s);
      sel.appendChild(opt);
    });
    sel.value = session.sectionFilter || 'ALL';
  }

  function ensureResp(qId) {
    if (!session.responses[qId]) {
      session.responses[qId] = { choice: null, visited: false, marked: false, checked: false };
    }
    return session.responses[qId];
  }

  function goToIndex(idx) {
    if (!session) return;
    if (idx < 0 || idx >= session.questions.length) return;
    session.index = idx;
    const q = session.questions[idx];
    const r = ensureResp(q.id);
    r.visited = true;
    renderActiveQuestion();
    renderPalette();
  }

  function getPaletteClass(q, idx) {
    const r = session.responses[q.id];
    const classes = ['pal-btn'];
    if (idx === session.index) classes.push('current');
    if (!r || !r.visited) return classes.join(' ');
    const hasAns = r.choice !== null && r.choice !== undefined;
    if (hasAns && r.marked) classes.push('answered-marked');
    else if (r.marked) classes.push('marked');
    else if (hasAns) classes.push('answered');
    return classes.join(' ');
  }

  function renderPalette() {
    if (!session) return;
    const grid = document.getElementById('quizPaletteGrid');
    grid.innerHTML = '';
    session.questions.forEach((q, idx) => {
      if (session.sectionFilter !== 'ALL' && getSubjectKey(q) !== session.sectionFilter) return;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = getPaletteClass(q, idx);
      btn.textContent = String(idx + 1);
      btn.setAttribute('aria-label', `${t('questionWord')} ${idx + 1}`);
      btn.addEventListener('click', () => goToIndex(idx));
      grid.appendChild(btn);
    });

    const answeredCount = session.questions.filter((q) => {
      const r = session.responses[q.id];
      return r && r.choice !== null && r.choice !== undefined;
    }).length;
    const pct = session.questions.length ? Math.round((answeredCount / session.questions.length) * 100) : 0;
    document.getElementById('quizProgressFill').style.width = `${pct}%`;
    document.getElementById('quizProgressText').textContent = `${answeredCount} / ${session.questions.length} ${t('legAnswered')}`;
  }

  function renderActiveQuestion() {
    if (!session) return;
    const q = session.questions[session.index];
    const r = ensureResp(q.id);
    r.visited = true;

    const secLang = getEffectiveSecondaryLang();
    const opts = window.SRK_I18N.resolveField(q.options, lang);
    const secOpts = bilingualEnabled ? window.SRK_I18N.resolveField(q.options, secLang) : [];
    const topicText = window.SRK_I18N.resolveField(q.topic, lang);
    const ansIdx = getCorrectIdx(q);

    document.getElementById('quizCounter').textContent = `${t('questionWord')} ${session.index + 1} ${t('ofWord')} ${session.questions.length}`;
    document.getElementById('quizModeBadge').textContent = session.mode === 'exam' ? t('modeExam') : t('modePractice');

    const tagsEl = document.getElementById('quizQuestionTags');
    tagsEl.innerHTML = `
      <span class="badge badge-info">${esc(resolveExamLabel(q))}</span>
      <span class="badge">${esc(resolveSubjectLabel(q))}</span>
      ${topicText ? `<span class="badge">${esc(topicText)}</span>` : ''}
      <span class="badge badge-warn">${esc(window.SRK_I18N.difficultyLabel(lang, q.difficulty || 'medium'))}</span>
      ${session.negMark > 0 ? `<span class="badge badge-bad">-${session.negMark}</span>` : ''}
    `;

    document.getElementById('quizQuestionText').innerHTML = renderBilingualTextBlock(q.question, lang, secLang, '');

    const bkBtn = document.getElementById('quizBookmarkBtn');
    const isBk = bookmarkSet.has(q.id);
    bkBtn.textContent = isBk ? `★ ${t('bookmarkRemove')}` : `☆ ${t('bookmarkAdd')}`;
    bkBtn.classList.toggle('btn-secondary', isBk);

    const markBtn = document.getElementById('quizMarkBtn');
    markBtn.textContent = r.marked ? t('unmarkReview') : t('markReview');
    markBtn.classList.toggle('btn-secondary', r.marked);

    const optsList = document.getElementById('quizOptionsList');
    optsList.innerHTML = '';
    const letters = ['A', 'B', 'C', 'D', 'E', 'F'];

    opts.forEach((optText, optIdx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-btn';

      const isSelected = r.choice === optIdx;
      const showReveal = session.mode === 'practice' && r.checked;

      if (showReveal) {
        if (optIdx === ansIdx) btn.classList.add('correct');
        else if (isSelected && optIdx !== ansIdx) btn.classList.add('wrong');
      } else if (isSelected) {
        btn.classList.add('selected');
      }

      const secOptText = secOpts[optIdx];
      const showDualOpt = bilingualEnabled && hasDifferentSecondary(optText, secOptText);
      const optInner = showDualOpt
        ? `<div class="opt-bilingual"><span>${esc(optText)}</span><span class="opt-sec-text">${esc(secOptText)}</span></div>`
        : `<span>${esc(optText)}</span>`;

      btn.innerHTML = `<span class="option-key">${letters[optIdx] || (optIdx + 1)}</span>${optInner}`;
      btn.addEventListener('click', () => {
        if (session.mode === 'practice' && r.checked) return;
        r.choice = optIdx;
        if (session.mode === 'practice') {
          r.checked = true;
          handleImmediatePracticeLog(q, optIdx);
        }
        renderActiveQuestion();
        renderPalette();
      });
      optsList.appendChild(btn);
    });

    const expBox = document.getElementById('quizExplanationBox');
    if (session.mode === 'practice' && r.checked) {
      const ok = r.choice === ansIdx;
      expBox.style.display = 'block';
      expBox.innerHTML = `
        <strong>${ok ? `✓ ${t('correctTag')}` : `✗ ${t('wrongTag')}`} — ${t('explanationTitle')}</strong>
        ${renderBilingualTextBlock(q.explanation || '—', lang, secLang, '')}
      `;
    } else {
      expBox.style.display = 'none';
    }

    document.getElementById('quizPrevBtn').disabled = session.index === 0;
    const isLast = session.index === session.questions.length - 1;
    document.getElementById('quizNextBtn').textContent = isLast ? t('submitTestBtn') : (session.mode === 'exam' ? t('saveNextBtn') : t('nextBtn'));
    document.getElementById('quizClearBtn').disabled = r.choice === null || r.choice === undefined || (session.mode === 'practice' && r.checked);
  }

  async function handleImmediatePracticeLog(q, optIdx) {
    if (optIdx !== getCorrectIdx(q)) {
      const nextCount = ((mistakeMap.get(q.id)?.wrongCount) || 0) + 1;
      const entry = {
        questionId: q.id,
        exam: getExamKey(q),
        subject: getSubjectKey(q),
        wrongCount: nextCount,
        lastWrongAt: new Date().toISOString()
      };
      await window.SRK_DB.put('mistakes', entry);
      mistakeMap.set(q.id, entry);
    }
  }

  async function toggleBookmark(qId) {
    if (bookmarkSet.has(qId)) {
      await window.SRK_DB.remove('bookmarks', qId);
      bookmarkSet.delete(qId);
      window.SRK_APP.toast(t('toastUnbookmarked'));
    } else {
      await window.SRK_DB.put('bookmarks', { questionId: qId, addedAt: new Date().toISOString() });
      bookmarkSet.add(qId);
      window.SRK_APP.toast(t('toastBookmarked'), 'ok');
    }
    if (session) renderActiveQuestion();
    renderRevisionList();
    window.SRK_APP.refreshMetrics();
  }

  async function finishSession(autoSubmitted) {
    if (!session) return;
    if (!autoSubmitted && !window.confirm(t('confirmSubmit'))) return;

    stopTimer();
    const endedAt = Date.now();
    const timeTakenSec = Math.max(1, Math.floor((endedAt - session.startedAt) / 1000));

    let correct = 0;
    let wrong = 0;
    let skipped = 0;
    const wrongQuestions = [];

    for (const q of session.questions) {
      const r = session.responses[q.id];
      const choice = r ? r.choice : null;
      const ansIdx = getCorrectIdx(q);
      if (choice === null || choice === undefined) {
        skipped++;
      } else if (choice === ansIdx) {
        correct++;
      } else {
        wrong++;
        wrongQuestions.push(q);
        await window.SRK_DB.put('mistakes', {
          questionId: q.id,
          exam: getExamKey(q),
          subject: getSubjectKey(q),
          wrongCount: ((mistakeMap.get(q.id)?.wrongCount) || 0) + 1,
          lastWrongAt: new Date().toISOString()
        });
      }
    }

    const total = session.questions.length;
    const penalty = Number((wrong * session.negMark).toFixed(2));
    const score = Number((correct - penalty).toFixed(2));
    const attempted = correct + wrong;
    const accuracy = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;

    const stats = await window.SRK_DB.recordPracticeActivity(attempted || total, session.isDaily);

    const record = {
      id: `hist-${Date.now()}`,
      date: new Date().toISOString(),
      mode: session.mode,
      isDaily: session.isDaily,
      exam: session.examLabelKey,
      subject: session.subjectLabelKey,
      total,
      correct,
      wrong,
      skipped,
      negMark: session.negMark,
      penalty,
      score,
      accuracy,
      timeTakenSec,
      streak: stats.streak
    };

    await window.SRK_DB.put('history', record);

    lastResult = {
      record,
      questions: session.questions,
      responses: session.responses,
      wrongQuestions
    };
    session = null;

    await refreshBank();
    await window.SRK_APP.refreshMetrics();
    await window.SRK_APP.renderHomeHistory();

    renderResultPanel();
    if (record.isDaily) {
      window.SRK_APP.toast(t('dailyDoneMessage'), 'ok');
    }
  }

  function renderResultPanel() {
    if (!lastResult) return;
    const { record, questions, responses, wrongQuestions } = lastResult;
    const secLang = getEffectiveSecondaryLang();

    document.getElementById('practiceSetupPanel').style.display = 'none';
    document.getElementById('practiceActivePanel').style.display = 'none';
    document.getElementById('practiceResultPanel').style.display = 'block';

    document.getElementById('resScoreBig').textContent = `${record.score} / ${record.total}`;
    document.getElementById('resMetaTags').innerHTML = `
      <span class="badge badge-info">${esc(window.SRK_I18N.examLabel(lang, record.exam))}</span>
      <span class="badge">${esc(window.SRK_I18N.subjectLabel(lang, record.subject))}</span>
      <span class="badge badge-ok">${t('accuracyLabel')}: ${record.accuracy}%</span>
      <span class="badge">${t('timeElapsed')}: ${formatTime(record.timeTakenSec)}</span>
    `;

    document.getElementById('resCorrect').textContent = String(record.correct);
    document.getElementById('resWrong').textContent = String(record.wrong);
    document.getElementById('resSkipped').textContent = String(record.skipped);
    document.getElementById('resPenalty').textContent = record.penalty > 0 ? `-${record.penalty}` : '0';

    document.getElementById('resRetakeWrongBtn').disabled = wrongQuestions.length === 0;

    renderScorecardCanvas(record);

    const reviewEl = document.getElementById('resReviewList');
    reviewEl.innerHTML = '';
    const letters = ['A', 'B', 'C', 'D', 'E', 'F'];

    questions.forEach((q, idx) => {
      const r = responses[q.id];
      const choice = r ? r.choice : null;
      const ansIdx = getCorrectIdx(q);
      const isOk = choice === ansIdx;
      const isSkip = choice === null || choice === undefined;

      const card = document.createElement('div');
      card.className = 'card stack-sm';
      const opts = window.SRK_I18N.resolveField(q.options, lang);

      const statusBadge = isSkip
        ? `<span class="badge">${t('skippedTag')}</span>`
        : isOk
          ? `<span class="badge badge-ok">✓ ${t('correctTag')}</span>`
          : `<span class="badge badge-bad">✗ ${t('wrongTag')}</span>`;

      card.innerHTML = `
        <div class="row-between">
          <div class="row">
            <strong>#${idx + 1}</strong>
            ${statusBadge}
            <span class="badge">${esc(resolveSubjectLabel(q))}</span>
          </div>
          <button type="button" class="btn btn-sm btn-ghost rev-bk-btn" data-qid="${esc(q.id)}">
            ${bookmarkSet.has(q.id) ? `★ ${t('bookmarkRemove')}` : `☆ ${t('bookmarkAdd')}`}
          </button>
        </div>
        <div class="question-text" style="font-size:0.98rem;">${renderBilingualTextBlock(q.question, lang, secLang, '')}</div>
        <div style="font-size:0.9rem;color:var(--ink-secondary);">
          ${!isSkip ? `<div><strong>${esc(t('yourAnswerLabel'))}:</strong> ${letters[choice] || (choice + 1)}. ${esc(opts[choice] || '')}</div>` : ''}
          <div><strong>${t('correctTag')}:</strong> ${letters[ansIdx] || (ansIdx + 1)}. ${esc(opts[ansIdx] || '')}</div>
        </div>
        ${q.explanation ? `<div class="explanation-box"><strong>${t('explanationTitle')}</strong>${renderBilingualTextBlock(q.explanation, lang, secLang, '')}</div>` : ''}
      `;
      card.querySelector('.rev-bk-btn').addEventListener('click', () => {
        toggleBookmark(q.id).then(() => renderResultPanel());
      });
      reviewEl.appendChild(card);
    });
  }

  function renderScorecardCanvas(record) {
    const canvas = document.getElementById('scorecardCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = 1080;
    const H = 640;
    canvas.width = W;
    canvas.height = H;

    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, '#FFF8EF');
    grad.addColorStop(1, '#F3E8D8');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = '#B8360D';
    ctx.lineWidth = 10;
    ctx.strokeRect(20, 20, W - 40, H - 40);

    ctx.strokeStyle = '#D4A017';
    ctx.lineWidth = 2;
    ctx.strokeRect(34, 34, W - 68, H - 68);

    ctx.fillStyle = '#B8360D';
    ctx.fillRect(46, 46, W - 92, 108);

    ctx.fillStyle = '#FFD54F';
    roundRect(ctx, 72, 66, 68, 68, 16);
    ctx.fill();
    ctx.fillStyle = '#880E4F';
    ctx.font = 'bold 34px "Noto Serif Devanagari", Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('श्री', 106, 101);

    ctx.textAlign = 'left';
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 40px "Noto Serif Devanagari", Georgia, serif';
    ctx.fillText('Shri Pratispardha | श्री प्रतिस्पर्धा', 162, 92);

    ctx.font = '21px "Noto Sans Devanagari", system-ui, sans-serif';
    ctx.fillStyle = '#FFF0D1';
    ctx.fillText(window.SRK_I18N.formatLocalizedDate(new Date(record.date), lang), 162, 128);

    ctx.fillStyle = '#1A1614';
    ctx.font = 'bold 28px "Noto Sans Devanagari", system-ui, sans-serif';
    const examTitle = window.SRK_I18N.examLabel(lang, record.exam);
    const subjTitle = window.SRK_I18N.subjectLabel(lang, record.subject);
    ctx.fillText(`${examTitle}`, 72, 202);

    ctx.fillStyle = '#4A3F38';
    ctx.font = '24px "Noto Sans Devanagari", system-ui, sans-serif';
    ctx.fillText(`${subjTitle}  •  ${record.isDaily ? t('navDaily') : (record.mode === 'exam' ? t('modeExam') : t('modePractice'))}`, 72, 240);

    const tiles = [
      { label: t('scoreLabel'), val: `${record.score} / ${record.total}`, bg: '#FFFFFF', fg: '#B8360D' },
      { label: t('accuracyLabel'), val: `${record.accuracy}%`, bg: '#E6F4EA', fg: '#175C2B' },
      { label: t('timeElapsed'), val: formatTime(record.timeTakenSec), bg: '#E8F0F8', fg: '#1E4B7A' },
      { label: t('metricStreak'), val: `${record.streak} ${t('daysShort')}`, bg: '#FFF4E0', fg: '#8A4F00' }
    ];

    const tileW = 220;
    const tileH = 148;
    const gap = 22;
    const startX = 72;
    const startY = 285;

    tiles.forEach((tile, i) => {
      const x = startX + i * (tileW + gap);
      ctx.fillStyle = tile.bg;
      roundRect(ctx, x, startY, tileW, tileH, 16);
      ctx.fill();
      ctx.strokeStyle = '#C7BAA9';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.fillStyle = '#4A3F38';
      ctx.font = 'bold 20px "Noto Sans Devanagari", system-ui, sans-serif';
      ctx.fillText(tile.label, x + tileW / 2, startY + 42);

      ctx.fillStyle = tile.fg;
      ctx.font = 'bold 38px "Noto Serif Devanagari", Georgia, serif';
      ctx.fillText(tile.val, x + tileW / 2, startY + 98);
    });

    ctx.textAlign = 'center';
    ctx.fillStyle = '#1A1614';
    ctx.font = 'bold 23px "Noto Sans Devanagari", system-ui, sans-serif';
    ctx.fillText(
      `✓ ${t('correctLabel')}: ${record.correct}     |     ✗ ${t('wrongLabel')}: ${record.wrong}     |     ○ ${t('unattemptedLabel')}: ${record.skipped}     |     ${t('penaltyLabel')}: ${record.penalty > 0 ? '-' + record.penalty : '0'}`,
      W / 2,
      488
    );

    ctx.strokeStyle = '#C7BAA9';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(72, 526);
    ctx.lineTo(W - 72, 526);
    ctx.stroke();

    ctx.fillStyle = '#880E4F';
    ctx.font = 'bold 24px "Noto Serif Devanagari", Georgia, serif';
    ctx.fillText('Shri Pratispardha • Shriradhakrishnasharnam Informatics', W / 2, 558);

    ctx.fillStyle = '#4A3F38';
    ctx.font = '19px ui-monospace, Menlo, monospace';
    ctx.fillText('https://shriradhakrishnasharnam-informatics.github.io/shri-pratispardha/', W / 2, 592);

    canvas.toBlob((blob) => {
      if (!blob) return;
      lastScorecardBlob = blob;
      if (lastScorecardUrl) URL.revokeObjectURL(lastScorecardUrl);
      lastScorecardUrl = URL.createObjectURL(blob);
    }, 'image/png');
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function downloadScorecard() {
    if (!lastScorecardBlob) return;
    const a = document.createElement('a');
    a.href = lastScorecardUrl;
    a.download = `shri-pratispardha-scorecard-${Date.now()}.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  async function shareScorecard() {
    if (!lastScorecardBlob) return;
    const file = new File([lastScorecardBlob], 'shri-pratispardha-scorecard.png', { type: 'image/png' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try {
        await navigator.share({
          title: 'Shri Pratispardha Scorecard',
          text: `Shri Pratispardha • Shriradhakrishnasharnam Informatics — https://shriradhakrishnasharnam-informatics.github.io/shri-pratispardha/`,
          files: [file]
        });
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }
    downloadScorecard();
    window.SRK_APP.toast(t('shareNotSupported'), 'warn');
  }

  async function renderDailyCard() {
    const statusBadge = document.getElementById('dailyStatusBadge');
    const dateEl = document.getElementById('dailyDateSeed');
    const streakEl = document.getElementById('dailyStreakCount');
    const startBtn = document.getElementById('dailyStartBtn');
    if (!statusBadge) return;

    const stats = await window.SRK_DB.getStats();
    const today = window.SRK_DB.todayKey();
    const doneToday = stats.lastDailyDate === today;

    statusBadge.className = `badge ${doneToday ? 'badge-ok' : 'badge-warn'}`;
    statusBadge.textContent = doneToday ? `✓ ${t('dailyCompletedBadge')}` : t('dailyPendingBadge');
    dateEl.textContent = `${t('dailyStatusText')} ${window.SRK_I18N.formatLocalizedDate(new Date(), lang)}`;
    streakEl.textContent = `${t('dailyStreakInfo')} ${stats.streak || 0} ${t('daysShort')}`;
    startBtn.textContent = doneToday ? t('dailyRestartBtn') : t('dailyStartBtn');
  }

  function renderRevisionList() {
    const container = document.getElementById('revListContainer');
    const drillBtn = document.getElementById('revDrillBtn');
    const subjFilter = document.getElementById('revSubjectFilter')?.value || 'ALL';
    if (!container) return;

    const qById = new Map(allQuestions.map((q) => [q.id, q]));
    let items = [];

    if (revisionTab === 'mistakes') {
      items = Array.from(mistakeMap.keys()).map((id) => qById.get(id)).filter(Boolean);
    } else {
      items = Array.from(bookmarkSet).map((id) => qById.get(id)).filter(Boolean);
    }

    if (subjFilter !== 'ALL') {
      items = items.filter((q) => getSubjectKey(q) === subjFilter);
    }

    drillBtn.disabled = items.length === 0;
    container.innerHTML = '';

    if (items.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <h3>${esc(revisionTab === 'mistakes' ? t('noMistakesTitle') : t('noBookmarksTitle'))}</h3>
          <p>${esc(revisionTab === 'mistakes' ? t('noMistakesDesc') : t('noBookmarksDesc'))}</p>
        </div>
      `;
      return;
    }

    const letters = ['A', 'B', 'C', 'D', 'E', 'F'];
    const secLang = getEffectiveSecondaryLang();
    items.forEach((q) => {
      const card = document.createElement('div');
      card.className = 'card stack-sm';
      const opts = window.SRK_I18N.resolveField(q.options, lang);
      const ansIdx = getCorrectIdx(q);
      const mInfo = mistakeMap.get(q.id);

      card.innerHTML = `
        <div class="row-between">
          <div class="row">
            <span class="badge badge-info">${esc(resolveExamLabel(q))}</span>
            <span class="badge">${esc(resolveSubjectLabel(q))}</span>
            ${revisionTab === 'mistakes' && mInfo ? `<span class="badge badge-bad">×${mInfo.wrongCount || 1}</span>` : ''}
          </div>
          <div class="row">
            <button type="button" class="btn btn-sm rev-action-btn" data-qid="${esc(q.id)}">
              ${esc(revisionTab === 'mistakes' ? t('clearMistakeBtn') : t('removeBookmarkBtn'))}
            </button>
          </div>
        </div>
        <div class="question-text" style="font-size:0.98rem;">${renderBilingualTextBlock(q.question, lang, secLang, '')}</div>
        <div style="font-size:0.9rem;"><strong>${t('correctTag')}:</strong> ${letters[ansIdx] || ''}. ${esc(opts[ansIdx] || '')}</div>
        ${q.explanation ? `<div class="explanation-box"><strong>${t('explanationTitle')}</strong>${renderBilingualTextBlock(q.explanation, lang, secLang, '')}</div>` : ''}
      `;

      card.querySelector('.rev-action-btn').addEventListener('click', async () => {
        if (revisionTab === 'mistakes') {
          await window.SRK_DB.remove('mistakes', q.id);
          mistakeMap.delete(q.id);
        } else {
          await window.SRK_DB.remove('bookmarks', q.id);
          bookmarkSet.delete(q.id);
        }
        window.SRK_APP.toast(t('toastDeleted'));
        renderRevisionList();
        window.SRK_APP.refreshMetrics();
      });

      container.appendChild(card);
    });
  }

  function startDailyDrill() {
    const exam = document.getElementById('dailyExamFilter')?.value || 'ALL';
    const pool = exam === 'ALL' ? allQuestions : allQuestions.filter((q) => getExamKey(q) === exam);
    const dailySet = buildDeterministicDaily(pool.length ? pool : allQuestions, 10);
    startSession({
      questions: dailySet,
      mode: 'practice',
      negMark: 0,
      durationMin: 15,
      examLabelKey: exam,
      subjectLabelKey: 'ALL',
      isDaily: true
    });
  }

  function init(initialLang) {
    lang = initialLang;
    try {
      bilingualEnabled = localStorage.getItem(BILINGUAL_KEY) === '1';
      const savedPair = localStorage.getItem(BILINGUAL_PAIR_KEY);
      if (savedPair && ['en', 'hi', 'sa'].includes(savedPair)) secondaryLang = savedPair;
    } catch (_) {}

    const biBtn = document.getElementById('quizBilingualBtn');
    const biSel = document.getElementById('quizSecondaryLang');
    const setupBiChk = document.getElementById('quizSetupBilingualChk');

    const toggleBilingual = (nextState) => {
      bilingualEnabled = typeof nextState === 'boolean' ? nextState : !bilingualEnabled;
      try { localStorage.setItem(BILINGUAL_KEY, bilingualEnabled ? '1' : '0'); } catch (_) {}
      if (setupBiChk) setupBiChk.checked = bilingualEnabled;
      syncBilingualControlsUI();
      if (session) renderActiveQuestion();
      else if (lastResult && document.getElementById('practiceResultPanel').style.display !== 'none') renderResultPanel();
      renderRevisionList();
    };

    if (biBtn) biBtn.addEventListener('click', () => toggleBilingual());
    if (setupBiChk) {
      setupBiChk.checked = bilingualEnabled;
      setupBiChk.addEventListener('change', (e) => toggleBilingual(e.target.checked));
    }
    if (biSel) {
      biSel.addEventListener('change', (e) => {
        secondaryLang = e.target.value;
        try { localStorage.setItem(BILINGUAL_PAIR_KEY, secondaryLang); } catch (_) {}
        if (session) renderActiveQuestion();
        else if (lastResult && document.getElementById('practiceResultPanel').style.display !== 'none') renderResultPanel();
        renderRevisionList();
      });
    }
    syncBilingualControlsUI();

    document.getElementById('quizExamFilter').addEventListener('change', () => {
      const ex = document.getElementById('quizExamFilter').value;
      populateSelect(document.getElementById('quizSubjectFilter'), getSubjectList(ex), true, (v) => window.SRK_I18N.subjectLabel(lang, v), 'ALL');
      updateMatchingCount();
    });
    document.getElementById('quizSubjectFilter').addEventListener('change', updateMatchingCount);
    document.getElementById('quizDiffFilter').addEventListener('change', updateMatchingCount);
    document.getElementById('quizModeSelect').addEventListener('change', (e) => {
      const isExam = e.target.value === 'exam';
      document.getElementById('quizDurationWrap').style.opacity = isExam ? '1' : '0.55';
    });

    document.getElementById('quizStartBtn').addEventListener('click', () => {
      const pool = getFilteredQuestions();
      const shuffle = document.getElementById('quizShuffleChk').checked;
      const count = Math.max(1, Number(document.getElementById('quizCountSelect').value) || 10);
      const selected = (shuffle ? shuffleArray(pool) : pool).slice(0, Math.min(count, pool.length));
      startSession({
        questions: selected,
        mode: document.getElementById('quizModeSelect').value,
        negMark: Number(document.getElementById('quizNegSelect').value) || 0,
        durationMin: Number(document.getElementById('quizDurationInput').value) || 15,
        examLabelKey: document.getElementById('quizExamFilter').value,
        subjectLabelKey: document.getElementById('quizSubjectFilter').value,
        isDaily: false
      });
    });

    document.getElementById('quizPrevBtn').addEventListener('click', () => {
      if (session && session.index > 0) goToIndex(session.index - 1);
    });
    document.getElementById('quizNextBtn').addEventListener('click', () => {
      if (!session) return;
      if (session.index < session.questions.length - 1) goToIndex(session.index + 1);
      else finishSession(false);
    });
    document.getElementById('quizMarkBtn').addEventListener('click', () => {
      if (!session) return;
      const q = session.questions[session.index];
      const r = ensureResp(q.id);
      r.marked = !r.marked;
      renderActiveQuestion();
      renderPalette();
    });
    document.getElementById('quizClearBtn').addEventListener('click', () => {
      if (!session) return;
      const q = session.questions[session.index];
      const r = ensureResp(q.id);
      if (session.mode === 'practice' && r.checked) return;
      r.choice = null;
      renderActiveQuestion();
      renderPalette();
    });
    document.getElementById('quizBookmarkBtn').addEventListener('click', () => {
      if (!session) return;
      toggleBookmark(session.questions[session.index].id);
    });
    document.getElementById('quizSubmitBtn').addEventListener('click', () => finishSession(false));
    document.getElementById('quizExitBtn').addEventListener('click', () => {
      if (!window.confirm(t('confirmExit'))) return;
      stopTimer();
      session = null;
      document.getElementById('practiceActivePanel').style.display = 'none';
      document.getElementById('practiceResultPanel').style.display = 'none';
      document.getElementById('practiceSetupPanel').style.display = 'block';
    });
    document.getElementById('quizSectionJump').addEventListener('change', (e) => {
      if (!session) return;
      session.sectionFilter = e.target.value;
      if (session.sectionFilter !== 'ALL') {
        const firstIdx = session.questions.findIndex((q) => getSubjectKey(q) === session.sectionFilter);
        if (firstIdx >= 0) goToIndex(firstIdx);
        else renderPalette();
      } else {
        renderPalette();
      }
    });

    document.getElementById('resShareBtn').addEventListener('click', shareScorecard);
    document.getElementById('resDownloadBtn').addEventListener('click', downloadScorecard);
    document.getElementById('resRetakeWrongBtn').addEventListener('click', () => {
      if (!lastResult || lastResult.wrongQuestions.length === 0) return;
      startSession({
        questions: shuffleArray(lastResult.wrongQuestions),
        mode: 'practice',
        negMark: 0,
        durationMin: 15,
        examLabelKey: lastResult.record.exam,
        subjectLabelKey: lastResult.record.subject,
        isDaily: false
      });
    });
    document.getElementById('resNewBtn').addEventListener('click', () => {
      document.getElementById('practiceResultPanel').style.display = 'none';
      document.getElementById('practiceActivePanel').style.display = 'none';
      document.getElementById('practiceSetupPanel').style.display = 'block';
    });

    document.getElementById('dailyStartBtn').addEventListener('click', startDailyDrill);

    document.getElementById('revTabMistakes').addEventListener('click', () => {
      revisionTab = 'mistakes';
      document.getElementById('revTabMistakes').classList.add('active');
      document.getElementById('revTabBookmarks').classList.remove('active');
      renderRevisionList();
    });
    document.getElementById('revTabBookmarks').addEventListener('click', () => {
      revisionTab = 'bookmarks';
      document.getElementById('revTabBookmarks').classList.add('active');
      document.getElementById('revTabMistakes').classList.remove('active');
      renderRevisionList();
    });
    document.getElementById('revSubjectFilter').addEventListener('change', renderRevisionList);
    document.getElementById('revDrillBtn').addEventListener('click', () => {
      const qById = new Map(allQuestions.map((q) => [q.id, q]));
      const subjFilter = document.getElementById('revSubjectFilter').value;
      const source = revisionTab === 'mistakes' ? Array.from(mistakeMap.keys()) : Array.from(bookmarkSet);
      const list = source.map((id) => qById.get(id)).filter((q) => q && (subjFilter === 'ALL' || getSubjectKey(q) === subjFilter));
      startSession({
        questions: shuffleArray(list),
        mode: 'practice',
        negMark: 0,
        durationMin: 15,
        examLabelKey: 'ALL',
        subjectLabelKey: subjFilter,
        isDaily: false
      });
    });
  }

  function setLanguage(newLang) {
    lang = newLang;
    syncBilingualControlsUI();
    populateExamAndSubjectFilters();
    updateMatchingCount();
    renderDailyCard();
    renderRevisionList();
    if (session) {
      const timerLabel = document.getElementById('quizTimerLabel');
      if (timerLabel) {
        timerLabel.textContent = session.mode === 'exam' ? t('timeLeft') : t('timeElapsed');
      }
      populateSectionJump();
      renderActiveQuestion();
      renderPalette();
    } else if (lastResult && document.getElementById('practiceResultPanel').style.display !== 'none') {
      renderResultPanel();
    }
  }

  return { init, setLanguage, refreshBank, startDailyDrill, getExamList, getSubjectList, getExamKey, getSubjectKey };
})();
