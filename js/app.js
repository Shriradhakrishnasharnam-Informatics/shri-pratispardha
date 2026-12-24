/*
 * Shriradhakrishnasharnam Informatics — Shri Software Ecosystem
 * Copyright (C) 2026 B. R. Shriradhakrishnasharnam / Shriradhakrishnasharnam Informatics
 *
 * SPDX-License-Identifier: AGPL-3.0-or-later
 * See LICENSE for full AGPLv3 terms and NOTICE for trademark & commercial licensing.
 */

window.SRK_APP = (() => {
  const LANG_KEY = 'srk_pratispardha_lang';
  const THEME_KEY = 'srk_pratispardha_theme';

  let currentLang = 'hi';
  let currentTheme = 'light';
  let currentTab = 'home';

  function t(key, vars) {
    return window.SRK_I18N.t(currentLang, key, vars);
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  function toast(message, kind) {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    const el = document.createElement('div');
    el.className = `toast${kind ? ` ${kind}` : ''}`;
    el.setAttribute('role', 'status');
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.2s ease';
      setTimeout(() => el.remove(), 220);
    }, 3200);
  }

  function applyTheme(theme) {
    currentTheme = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', currentTheme);
    try { localStorage.setItem(THEME_KEY, currentTheme); } catch (_) {}

    const btn = document.getElementById('themeToggleBtn');
    const lbl = document.getElementById('themeToggleLabel');
    const icon = document.getElementById('themeToggleIcon');
    if (lbl) lbl.textContent = currentTheme === 'dark' ? t('themeToLight') : t('themeToDark');
    if (icon) icon.textContent = currentTheme === 'dark' ? '☀' : '☾';
    if (btn) btn.setAttribute('title', t('themeTooltip'));
  }

  function applyI18n() {
    document.documentElement.setAttribute('lang', currentLang);
    document.title = `${t('appTitle')} — ${t('appSub')}`;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      el.textContent = t(key);
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      el.setAttribute('placeholder', t(key));
    });

    document.querySelectorAll('[data-i18n-title]').forEach((el) => {
      const key = el.getAttribute('data-i18n-title');
      el.setAttribute('title', t(key));
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const active = btn.dataset.lang === currentLang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    const lbl = document.getElementById('themeToggleLabel');
    if (lbl) lbl.textContent = currentTheme === 'dark' ? t('themeToLight') : t('themeToDark');

    const dateEl = document.getElementById('heroTodayDate');
    if (dateEl) dateEl.textContent = window.SRK_I18N.formatLocalizedDate(new Date(), currentLang);

    updateOfflineBadge();
    renderExamStreams();
  }

  function setLanguage(newLang) {
    if (!['hi', 'en', 'sa'].includes(newLang)) return;
    currentLang = newLang;
    try { localStorage.setItem(LANG_KEY, currentLang); } catch (_) {}
    applyI18n();
    window.SRK_QUIZ.setLanguage(currentLang);
    window.SRK_FORMSETU.setLanguage(currentLang);
    window.SRK_TOOLS.setLanguage(currentLang);
    if (window.SRK_RESOURCES) window.SRK_RESOURCES.setLanguage(currentLang);
    if (window.SRK_SETTINGS) window.SRK_SETTINGS.setLanguage(currentLang);
    if (window.SRK_PIB_HUB) window.SRK_PIB_HUB.setLanguage(currentLang);
    renderHomeHistory();
    refreshMetrics();
  }

  function switchTab(tabName, silentScroll) {
    currentTab = tabName;
    document.querySelectorAll('.nav-tab').forEach((btn) => {
      const active = btn.dataset.tab === tabName;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    document.querySelectorAll('.view-section').forEach((sec) => {
      sec.classList.toggle('active', sec.id === `view-${tabName}`);
    });
    if (!silentScroll) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    if (tabName === 'data') {
      window.SRK_TOOLS.refreshAll();
    } else if (tabName === 'radar') {
      window.SRK_TOOLS.refreshAll();
    } else if (tabName === 'resources' && window.SRK_RESOURCES) {
      window.SRK_RESOURCES.renderAll();
      if (window.SRK_PIB_HUB) window.SRK_PIB_HUB.renderAll();
    } else if (tabName === 'settings' && window.SRK_SETTINGS) {
      window.SRK_SETTINGS.renderAll();
    } else if (tabName === 'home') {
      refreshMetrics();
      renderHomeHistory();
    }
  }

  function updateOfflineBadge() {
    const badge = document.getElementById('offlineBadge');
    if (!badge) return;
    const online = navigator.onLine !== false;
    badge.classList.toggle('is-offline', !online);
    badge.textContent = online ? `● ${t('offlineReady')}` : `○ ${t('offlineMode')}`;
  }

  async function refreshMetrics() {
    const [questions, stats, history, bookmarks, mistakes, countdowns, notes] = await Promise.all([
      window.SRK_DB.getAll('questions'),
      window.SRK_DB.getStats(),
      window.SRK_DB.getAll('history'),
      window.SRK_DB.getAll('bookmarks'),
      window.SRK_DB.getAll('mistakes'),
      window.SRK_DB.getAll('countdowns'),
      window.SRK_DB.getAll('notes')
    ]);

    const avgAcc = history.length
      ? Math.round(history.reduce((sum, h) => sum + (Number(h.accuracy) || 0), 0) / history.length)
      : 0;

    // Top bar compact stats
    document.getElementById('topStreakVal').textContent = `${stats.streak || 0}${t('daysShort')}`;
    document.getElementById('topSolvedVal').textContent = String(stats.totalPracticed || 0);

    // Home metric cards
    document.getElementById('mQuestions').textContent = String(questions.length);
    document.getElementById('mPracticed').textContent = String(stats.totalPracticed || 0);
    document.getElementById('mAccuracy').textContent = `${avgAcc}%`;
    document.getElementById('mStreak').textContent = `${stats.streak || 0} ${t('daysShort')}`;
    document.getElementById('mBookmarks').textContent = String(bookmarks.length);
    document.getElementById('mMistakes').textContent = String(mistakes.length);
    document.getElementById('mCountdowns').textContent = String(countdowns.length);
    document.getElementById('mNotes').textContent = String(notes.length);
  }

  async function renderExamStreams() {
    const grid = document.getElementById('homeExamGrid');
    if (!grid) return;
    const questions = await window.SRK_DB.getAll('questions');
    const counts = new Map();
    questions.forEach((q) => {
      const ek = q.examKey || window.SRK_DB.canonicalKey(q.exam, 'General');
      counts.set(ek, (counts.get(ek) || 0) + 1);
    });

    const exams = Array.from(new Set([...window.SRK_EXAM_CATEGORIES, ...counts.keys()]));
    grid.innerHTML = '';
    exams.forEach((examKey) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'card quick-action-card';
      card.style.textAlign = 'left';
      card.innerHTML = `
        <div class="row-between" style="width:100%;">
          <strong style="font-size:0.96rem;color:var(--ink);">${esc(window.SRK_I18N.examLabel(currentLang, examKey))}</strong>
          <span class="badge badge-accent">${counts.get(examKey) || 0}</span>
        </div>
        <div style="font-size:0.8rem;color:var(--ink-muted);">${esc((window.SRK_EXAM_SUBJECTS[examKey] || []).map((s) => window.SRK_I18N.subjectLabel(currentLang, s)).slice(0, 4).join(' · '))}</div>
      `;
      card.addEventListener('click', () => {
        switchTab('practice');
        const sel = document.getElementById('quizExamFilter');
        if (sel) {
          sel.value = examKey;
          sel.dispatchEvent(new Event('change'));
        }
      });
      grid.appendChild(card);
    });
  }

  async function renderHomeHistory() {
    const container = document.getElementById('homeHistoryContainer');
    if (!container) return;
    const history = (await window.SRK_DB.getAll('history'))
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 10);

    if (history.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <h3>${esc(t('noHistoryTitle'))}</h3>
          <p>${esc(t('noHistoryDesc'))}</p>
        </div>
      `;
      return;
    }

    const rows = history.map((h) => `
      <tr>
        <td>${esc(window.SRK_I18N.formatLocalizedDate(new Date(h.date), currentLang))}</td>
        <td>${esc(window.SRK_I18N.examLabel(currentLang, h.exam))}</td>
        <td>${esc(window.SRK_I18N.subjectLabel(currentLang, h.subject))}</td>
        <td><strong>${h.score} / ${h.total}</strong></td>
        <td><span class="badge ${h.accuracy >= 70 ? 'badge-ok' : (h.accuracy >= 45 ? 'badge-warn' : 'badge-bad')}">${h.accuracy}%</span></td>
        <td>${h.isDaily ? esc(t('navDaily')) : esc(h.mode === 'exam' ? t('modeExam') : t('modePractice'))}</td>
      </tr>
    `).join('');

    container.innerHTML = `
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>${esc(t('dateCol'))}</th>
              <th>${esc(t('filterExam'))}</th>
              <th>${esc(t('filterSubject'))}</th>
              <th>${esc(t('scoreLabel'))}</th>
              <th>${esc(t('accuracyLabel'))}</th>
              <th>${esc(t('filterMode'))}</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    `;
  }

  function registerServiceWorker() {
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
      navigator.serviceWorker.register('./sw.js').catch((err) => {
        console.warn('Service worker registration skipped:', err);
      });
    }
  }

  async function boot() {
    try {
      const savedLang = localStorage.getItem(LANG_KEY);
      if (savedLang && ['hi', 'en', 'sa'].includes(savedLang)) currentLang = savedLang;
      const savedTheme = localStorage.getItem(THEME_KEY);
      if (savedTheme === 'dark' || savedTheme === 'light') {
        currentTheme = savedTheme;
      } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        currentTheme = 'dark';
      }
    } catch (_) {}

    await window.SRK_DB.seedIfNeeded();

    applyTheme(currentTheme);
    applyI18n();

    // Wire language buttons
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
    });

    // Wire theme toggle
    document.getElementById('themeToggleBtn').addEventListener('click', () => {
      applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
    });

    // Wire navigation tabs
    document.querySelectorAll('.nav-tab').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    // Wire quick action buttons
    document.querySelectorAll('[data-goto]').forEach((el) => {
      el.addEventListener('click', () => switchTab(el.dataset.goto));
    });

    document.getElementById('heroDailyBtn').addEventListener('click', () => {
      switchTab('daily');
    });

    window.addEventListener('online', updateOfflineBadge);
    window.addEventListener('offline', updateOfflineBadge);

    if (window.self !== window.top) {
      document.documentElement.classList.add('embedded-stage');
    }

    // Listen for language & theme sync from parent Shri Sarvam (#miniapp-stage)
    window.addEventListener('message', (event) => {
      const msg = event.data;
      if (!msg || typeof msg !== 'object') return;
      const isValidOrigin =
        event.origin === window.location.origin ||
        event.origin === 'https://shriradhakrishnasharnam-informatics.github.io' ||
        event.origin === 'http://localhost' ||
        event.origin.startsWith('http://127.0.0.1') ||
        event.origin.startsWith('http://localhost:');
      if (!isValidOrigin) return;
      if (msg.lang && ['hi', 'en', 'sa'].includes(msg.lang) && msg.lang !== currentLang) {
        setLanguage(msg.lang);
      }
      if (msg.theme && (msg.theme === 'dark' || msg.theme === 'light') && msg.theme !== currentTheme) {
        applyTheme(msg.theme);
      }
    });

    window.SRK_QUIZ.init(currentLang);
    await window.SRK_QUIZ.refreshBank();
    window.SRK_FORMSETU.init(currentLang);
    window.SRK_TOOLS.init(currentLang);
    await window.SRK_TOOLS.refreshAll();
    if (window.SRK_RESOURCES) {
      window.SRK_RESOURCES.init(currentLang);
    }
    if (window.SRK_SETTINGS) {
      window.SRK_SETTINGS.init(currentLang);
    }
    if (window.SRK_PIB_HUB) {
      await window.SRK_PIB_HUB.init(currentLang);
    }

    await refreshMetrics();
    await renderHomeHistory();
    await renderExamStreams();

    registerServiceWorker();
  }

  document.addEventListener('DOMContentLoaded', () => {
    boot().catch((err) => {
      console.error('Shri Pratispardha boot error:', err);
      toast('Error initializing local database.', 'bad');
    });
  });

  return { toast, switchTab, setLanguage, refreshMetrics, renderHomeHistory, getCurrentLang: () => currentLang };
})();
