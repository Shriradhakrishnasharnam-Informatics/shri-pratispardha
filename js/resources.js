/*
 * Shriradhakrishnasharnam Informatics — Shri Software Ecosystem
 * Copyright (C) 2026 B. R. Shriradhakrishnasharnam / Shriradhakrishnasharnam Informatics
 *
 * SPDX-License-Identifier: AGPL-3.0-or-later
 * See LICENSE for full AGPLv3 terms and NOTICE for trademark & commercial licensing.
 */

window.SRK_RESOURCES = (() => {
  const READER_FONT_KEY = 'srk_reader_font_pct';
  const READER_SPACE_KEY = 'srk_reader_spacing';
  const READER_MODE_KEY = 'srk_reader_mode';
  const SUBHASHITAM_INTERVAL_MS = 60000; // 1 minute

  let lang = 'hi';
  let activeSubTab = 'pib';
  let activeSanskritCat = 'ALL';
  let sanskritQuery = '';
  let savedSet = new Set();
  let customList = [];
  let bookMap = new Map();
  let activeDrawerItem = null;

  // Subhashitam rotator state
  let subIndex = 0;
  let subPaused = false;
  let subTimer = null;

  // Local upload / reader state
  let uploadTargetBook = null;
  let readerBookId = null;
  let readerChapterIdx = -1; // -1 = all chapters
  let readerSearch = '';
  let readerFontPct = 105;
  let readerSpacing = '1.85';
  let readerMode = 'auto'; // 'auto' | 'light' | 'dark' | 'grayscale'

  const ICONS = {
    scroll: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 21h12a2 2 0 0 0 2-2v-2H10v2a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v3h4"/><path d="M19 17V5a2 2 0 0 0-2-2H4"/></svg>',
    leaf: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>',
    quill: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"/><line x1="16" y1="8" x2="2" y2="22"/><line x1="17.5" y1="15" x2="9" y2="15"/></svg>',
    mask: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>',
    lotus: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3c2.5 3.5 4 6.5 4 9a4 4 0 0 1-8 0c0-2.5 1.5-5.5 4-9Z"/><path d="M12 16c-3.5 0-6.5-2-8-5 2.5-.5 5 .5 6.5 2.5"/><path d="M12 16c3.5 0 6.5-2 8-5-2.5-.5-5 .5-6.5 2.5"/></svg>',
    lamp: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2c1.8 2.4 2.5 4 2.5 5.5a2.5 2.5 0 0 1-5 0C9.5 6 10.2 4.4 12 2Z"/><path d="M5 14h14l-2 5H7l-2-5Z"/><path d="M3 14c2 0 4-1 5-2h8c1 1 3 2 5 2"/></svg>',
    scale: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    compass: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>'
  };

  function t(key, vars) {
    return window.SRK_I18N.t(lang, key, vars);
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  function isSafeUrl(raw) {
    try {
      const u = new URL(raw);
      return u.protocol === 'https:' || u.protocol === 'http:';
    } catch (_) {
      return false;
    }
  }

  function resolve(val) {
    return window.SRK_I18N.resolveField(val, lang);
  }

  function catLabel(catKey) {
    const map = {
      pib: 'customResCatPib',
      sanskrit: 'customResCatSanskrit',
      portal: 'customResCatPortal',
      other: 'customResCatOther'
    };
    return t(map[catKey] || 'customResCatOther');
  }

  async function refreshState() {
    const [saved, custom, books] = await Promise.all([
      window.SRK_DB.getAll('savedResources'),
      window.SRK_DB.getAll('customResources'),
      window.SRK_DB.getAll('sanskritBooks')
    ]);
    savedSet = new Set(saved.map((it) => it.id));
    customList = custom.sort((a, b) => new Date(b.addedAt || 0) - new Date(a.addedAt || 0));
    bookMap = new Map(books.map((b) => [b.id, b]));
  }

  function lookupBuiltInById(id) {
    const D = window.SRK_RESOURCES_DATA;
    const pib = D.pibResources.find((x) => x.id === id);
    if (pib) return { id: pib.id, title: resolve(pib.title), url: pib.url, desc: resolve(pib.desc), cat: 'pib', source: resolve(pib.source) };
    const portal = D.examPortals.find((x) => x.id === id);
    if (portal) return { id: portal.id, title: resolve(portal.title), url: portal.url, desc: resolve(portal.desc), cat: 'portal' };
    const sk = D.sanskritWorks.find((x) => x.id === id);
    if (sk) return { id: sk.id, title: `${sk.title} — ${sk.author}`, isLocalBook: true, bookId: sk.id, desc: resolve(sk.desc), cat: 'sanskrit' };
    return null;
  }

  async function toggleSaveResource(id, meta) {
    if (savedSet.has(id)) {
      await window.SRK_DB.remove('savedResources', id);
      savedSet.delete(id);
      window.SRK_APP.toast(t('resRemoved'));
    } else {
      await window.SRK_DB.put('savedResources', {
        id,
        savedAt: new Date().toISOString(),
        cat: meta?.cat || 'other'
      });
      savedSet.add(id);
      window.SRK_APP.toast(t('resBookmarked'), 'ok');
    }
    renderAll();
  }

  // ==================== 1-MINUTE ROTATING SUBHASHITAM BANNER ====================
  function renderSubhashitam(animate) {
    const list = window.SRK_RESOURCES_DATA.subhashitams || [];
    if (list.length === 0) return;
    subIndex = ((subIndex % list.length) + list.length) % list.length;
    const item = list[subIndex];

    const bodyEl = document.getElementById('subhashitamBody');
    const shlokaEl = document.getElementById('subhashitamShloka');
    const hindiEl = document.getElementById('subhashitamHindi');
    const srcEl = document.getElementById('subhashitamSource');
    const countEl = document.getElementById('subhashitamCounter');
    const pauseBtn = document.getElementById('subPauseBtn');

    if (!shlokaEl || !hindiEl) return;

    const applyContent = () => {
      shlokaEl.textContent = item.shloka;
      hindiEl.textContent = item.hindi;
      if (srcEl) srcEl.textContent = item.source ? `— ${item.source}` : '';
      if (countEl) countEl.textContent = `${subIndex + 1} / ${list.length}`;
    };

    if (animate && bodyEl) {
      bodyEl.classList.add('is-fading');
      setTimeout(() => {
        applyContent();
        bodyEl.classList.remove('is-fading');
      }, 220);
    } else {
      applyContent();
    }

    if (pauseBtn) {
      pauseBtn.textContent = subPaused ? '▶' : '⏸';
      pauseBtn.setAttribute('aria-pressed', String(subPaused));
      pauseBtn.setAttribute('title', subPaused ? t('subResumeTitle') : t('subPauseTitle'));
      pauseBtn.setAttribute('aria-label', subPaused ? t('subResumeTitle') : t('subPauseTitle'));
    }
  }

  function startSubhashitamTimer() {
    if (subTimer) {
      clearInterval(subTimer);
      subTimer = null;
    }
    subTimer = setInterval(() => {
      if (subPaused) return;
      subIndex++;
      renderSubhashitam(true);
    }, SUBHASHITAM_INTERVAL_MS);
  }

  function stepSubhashitam(delta) {
    subIndex += delta;
    renderSubhashitam(true);
    startSubhashitamTimer();
  }

  // ==================== LOCAL BOOK JSON NORMALIZER & IMPORTER ====================
  function normalizeVerse(v, idx) {
    if (typeof v === 'string') {
      return { num: String(idx + 1), text: v.trim(), meaning: '', padachheda: '', commentary: '' };
    }
    if (!v || typeof v !== 'object') return null;
    const text = v.shloka || v.text || v.verse || v.sanskrit || v.sa || v.content || v.body || '';
    if (!String(text).trim()) return null;
    return {
      num: v.number !== undefined ? String(v.number) : (v.id !== undefined ? String(v.id) : String(idx + 1)),
      text: String(text).trim(),
      meaning: String(v.hindi || v.meaning || v.translation || v.hi || v.arth || v.en || '').trim(),
      padachheda: String(v.padachheda || v.anvaya || '').trim(),
      commentary: String(v.commentary || v.teeka || v.notes || '').trim()
    };
  }

  function normalizeBookPayload(raw, fallbackWork) {
    const baseTitle = (fallbackWork && fallbackWork.title) || (raw && (raw.title || raw.name)) || 'Sanskrit Grantha';
    const baseAuthor = (fallbackWork && fallbackWork.author) || (raw && raw.author) || '';
    const chapters = [];

    if (Array.isArray(raw)) {
      const verses = raw.map(normalizeVerse).filter(Boolean);
      if (verses.length > 0) {
        chapters.push({ title: '', verses });
      }
    } else if (raw && typeof raw === 'object') {
      if (Array.isArray(raw.chapters) && raw.chapters.length > 0) {
        raw.chapters.forEach((ch, cIdx) => {
          const chTitle = ch.title || ch.name || `${t('readerChapterWord')} ${cIdx + 1}`;
          const list = Array.isArray(ch.verses) ? ch.verses : (Array.isArray(ch.shlokas) ? ch.shlokas : (Array.isArray(ch.content) ? ch.content : []));
          const verses = list.map(normalizeVerse).filter(Boolean);
          if (verses.length > 0) {
            chapters.push({ title: String(chTitle), verses });
          } else if (typeof ch.text === 'string' && ch.text.trim()) {
            chapters.push({ title: String(chTitle), verses: [{ num: '1', text: ch.text.trim(), meaning: String(ch.hindi || ch.meaning || '').trim(), padachheda: '', commentary: '' }] });
          }
        });
      } else if (Array.isArray(raw.verses) || Array.isArray(raw.shlokas) || Array.isArray(raw.entries) || Array.isArray(raw.data)) {
        const list = raw.verses || raw.shlokas || raw.entries || raw.data;
        const verses = list.map(normalizeVerse).filter(Boolean);
        if (verses.length > 0) {
          chapters.push({ title: '', verses });
        }
      } else if (typeof raw.text === 'string' && raw.text.trim()) {
        chapters.push({
          title: '',
          verses: [{ num: '1', text: raw.text.trim(), meaning: String(raw.hindi || raw.meaning || '').trim(), padachheda: '', commentary: '' }]
        });
      } else {
        // Check nested object map: { "अध्याय 1": [ ... ] } or { "1": { "1": "..." } }
        Object.keys(raw).forEach((k) => {
          if (['id', 'bookId', 'title', 'name', 'author', 'cat', 'meta'].includes(k)) return;
          const val = raw[k];
          if (Array.isArray(val)) {
            const verses = val.map(normalizeVerse).filter(Boolean);
            if (verses.length > 0) chapters.push({ title: k, verses });
          } else if (val && typeof val === 'object') {
            const verses = Object.keys(val).map((vk, idx) => {
              const vv = val[vk];
              if (typeof vv === 'string') return { num: vk, text: vv, meaning: '', padachheda: '', commentary: '' };
              return normalizeVerse(vv, idx);
            }).filter(Boolean);
            if (verses.length > 0) chapters.push({ title: k, verses });
          }
        });
      }
    }

    const totalVerses = chapters.reduce((acc, ch) => acc + ch.verses.length, 0);
    if (totalVerses === 0) {
      throw new Error('EMPTY_BOOK_JSON');
    }

    return {
      title: String(baseTitle),
      author: String(baseAuthor),
      chapters,
      totalVerses,
      uploadedAt: new Date().toISOString()
    };
  }

  function matchCatalogWork(obj, filename) {
    const works = window.SRK_RESOURCES_DATA.sanskritWorks;
    if (obj && typeof obj === 'object') {
      const id = obj.bookId || obj.id;
      if (id) {
        const byId = works.find((w) => w.id === id);
        if (byId) return byId;
      }
      const titleStr = String(obj.title || obj.name || '').trim().toLowerCase();
      if (titleStr) {
        const byTitle = works.find((w) => w.title.toLowerCase() === titleStr || w.alias.toLowerCase().includes(titleStr));
        if (byTitle) return byTitle;
      }
    }
    if (filename) {
      const clean = filename.replace(/\.json$/i, '').toLowerCase();
      const byFile = works.find((w) =>
        clean.includes(w.id.toLowerCase()) ||
        clean.includes(w.title.toLowerCase()) ||
        w.alias.toLowerCase().split(/\s+/).some((tok) => tok.length >= 5 && clean.includes(tok))
      );
      if (byFile) return byFile;
    }
    return null;
  }

  async function saveSingleBookJson(work, rawPayload) {
    const normalized = normalizeBookPayload(rawPayload, work);
    const rec = {
      id: work.id,
      ...normalized
    };
    await window.SRK_DB.put('sanskritBooks', rec);
    bookMap.set(work.id, rec);
    return rec;
  }

  async function handleBulkBookImport(parsed, filename) {
    let imported = 0;
    const works = window.SRK_RESOURCES_DATA.sanskritWorks;

    if (parsed && typeof parsed === 'object' && Array.isArray(parsed.books)) {
      for (const entry of parsed.books) {
        const match = matchCatalogWork(entry, '');
        if (match) {
          await saveSingleBookJson(match, entry);
          imported++;
        }
      }
      return imported;
    }

    // Check if it's an object keyed directly by bookId (e.g. { "sk-ep-09": { ... } })
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      const idMatches = Object.keys(parsed).filter((k) => works.some((w) => w.id === k));
      if (idMatches.length > 0) {
        for (const k of idMatches) {
          const match = works.find((w) => w.id === k);
          await saveSingleBookJson(match, parsed[k]);
          imported++;
        }
        return imported;
      }
    }

    // Otherwise try matching a single book JSON to the catalog
    const singleMatch = matchCatalogWork(parsed, filename);
    if (singleMatch) {
      await saveSingleBookJson(singleMatch, parsed);
      return 1;
    }

    throw new Error('BOOK_NOT_MATCHED');
  }

  function downloadSampleBookJson(work) {
    const sampleTitle = work ? work.title : 'रघुवंशम्';
    const sampleAuthor = work ? work.author : 'कालिदासः';
    const sampleId = work ? work.id : 'sk-ep-09';
    const sample = {
      bookId: sampleId,
      title: sampleTitle,
      author: sampleAuthor,
      chapters: [
        {
          title: 'प्रथमः सर्गः (नमूना)',
          verses: [
            {
              number: '1',
              shloka: 'वागर्थाविव सम्पृक्तौ वागर्थप्रतिपत्तये।\nजगतः पितरौ वन्दे पार्वतीपरमेश्वरौ॥',
              padachheda: 'वागर्थौ इव सम्पृक्तौ वागर्थ-प्रतिपत्तये जगतः पितरौ वन्दे पार्वती-परमेश्वरौ।',
              hindi: 'शब्द और अर्थ की तरह सदा एक-दूसरे से जुड़े हुए जगत् के माता-पिता पार्वती और परमेश्वर (शिव) की मैं शब्द और अर्थ के सम्यक् ज्ञान की प्राप्ति के लिए वंदना करता हूँ।'
            }
          ]
        }
      ]
    };
    downloadJson(sample, `${sampleId}-sample.json`);
  }

  // ==================== UPLOAD PROMPT MODAL ====================
  function openBookUploadModal(work) {
    uploadTargetBook = work;
    const modal = document.getElementById('bookUploadModal');
    document.getElementById('bookUploadTitle').textContent = t('uploadBookModalTitle', { book: work.title });
    document.getElementById('bookUploadSubtitle').textContent = `${work.title} — ${work.author}`;
    const existing = bookMap.get(work.id);
    const statusEl = document.getElementById('bookUploadExistingInfo');
    if (existing) {
      statusEl.style.display = 'block';
      statusEl.textContent = t('bookAlreadyLoaded', { count: existing.totalVerses, chapters: existing.chapters.length });
    } else {
      statusEl.style.display = 'none';
    }
    modal.classList.add('open');
  }

  function closeBookUploadModal() {
    uploadTargetBook = null;
    document.getElementById('bookUploadModal').classList.remove('open');
  }

  // ==================== BUILT-IN OFFLINE DEVANAGARI READER ====================
  function applyReaderPrefs() {
    const content = document.getElementById('bookReaderOverlay');
    const body = document.getElementById('readerContentArea');
    const fontLabel = document.getElementById('readerFontPctLabel');
    const spaceSel = document.getElementById('readerSpacingSelect');
    const modeSel = document.getElementById('readerModeSelect');
    if (!content || !body) return;

    content.setAttribute('data-reader-mode', readerMode);
    body.style.fontSize = `${readerFontPct}%`;
    body.style.lineHeight = readerSpacing;
    if (fontLabel) fontLabel.textContent = `${readerFontPct}%`;
    if (spaceSel) spaceSel.value = readerSpacing;
    if (modeSel) modeSel.value = readerMode;
  }

  function renderReaderContent() {
    const book = bookMap.get(readerBookId);
    const container = document.getElementById('readerContentArea');
    const chapSel = document.getElementById('readerChapterSelect');
    const metaEl = document.getElementById('readerBookMeta');
    if (!book || !container) return;

    document.getElementById('readerBookTitle').textContent = book.title;
    if (metaEl) {
      metaEl.textContent = `${book.author ? book.author + ' · ' : ''}${t('bookLoadedBadge', { count: book.totalVerses })}`;
    }

    if (chapSel) {
      chapSel.innerHTML = '';
      const allOpt = document.createElement('option');
      allOpt.value = '-1';
      allOpt.textContent = t('readerAllChapters');
      chapSel.appendChild(allOpt);
      book.chapters.forEach((ch, idx) => {
        const opt = document.createElement('option');
        opt.value = String(idx);
        opt.textContent = ch.title || `${t('readerChapterWord')} ${idx + 1}`;
        chapSel.appendChild(opt);
      });
      chapSel.value = String(readerChapterIdx);
      chapSel.style.display = book.chapters.length > 1 ? 'inline-block' : 'none';
    }

    const q = readerSearch.trim().toLowerCase();
    container.innerHTML = '';
    let shown = 0;

    book.chapters.forEach((ch, idx) => {
      if (readerChapterIdx >= 0 && idx !== readerChapterIdx) return;
      const matchedVerses = ch.verses.filter((v) => {
        if (!q) return true;
        return [v.num, v.text, v.meaning, v.padachheda, v.commentary].join(' ').toLowerCase().includes(q);
      });
      if (matchedVerses.length === 0) return;

      if (ch.title) {
        const h = document.createElement('h3');
        h.className = 'reader-chapter-title serif';
        h.textContent = ch.title;
        container.appendChild(h);
      }

      matchedVerses.forEach((v) => {
        shown++;
        const card = document.createElement('div');
        card.className = 'reader-verse';
        card.innerHTML = `
          <div class="reader-verse-num">${esc(v.num)}</div>
          <div class="reader-verse-body">
            <div class="reader-shloka serif">${esc(v.text)}</div>
            ${v.padachheda ? `<div class="reader-padachheda"><strong>${esc(t('readerPadachheda'))}:</strong> ${esc(v.padachheda)}</div>` : ''}
            ${v.meaning ? `<div class="reader-meaning"><strong>${esc(t('readerMeaning'))}:</strong> ${esc(v.meaning)}</div>` : ''}
            ${v.commentary ? `<div class="reader-commentary">${esc(v.commentary)}</div>` : ''}
          </div>
        `;
        container.appendChild(card);
      });
    });

    if (shown === 0) {
      container.innerHTML = `<div class="empty-state"><h3>${esc(t('sanskritNoMatch'))}</h3></div>`;
    }
  }

  function openBookReader(workId) {
    const book = bookMap.get(workId);
    if (!book) {
      const work = window.SRK_RESOURCES_DATA.sanskritWorks.find((w) => w.id === workId);
      if (work) openBookUploadModal(work);
      return;
    }
    readerBookId = workId;
    readerChapterIdx = -1;
    readerSearch = '';
    const searchEl = document.getElementById('readerSearchInput');
    if (searchEl) searchEl.value = '';
    applyReaderPrefs();
    renderReaderContent();
    document.getElementById('bookReaderOverlay').classList.add('open');
  }

  function closeBookReader() {
    document.getElementById('bookReaderOverlay').classList.remove('open');
    readerBookId = null;
  }

  // ==================== PIB DRAWER ====================
  function openQuickNoteDrawer(item) {
    activeDrawerItem = item;
    const drawer = document.getElementById('pibNoteDrawer');
    const titleEl = document.getElementById('pibDrawerItemTitle');
    const textEl = document.getElementById('pibDrawerTextarea');
    if (!drawer) return;
    titleEl.textContent = item ? resolve(item.title) : t('pibDrawerTitle');
    textEl.value = '';
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    textEl.focus();
  }

  function closeQuickNoteDrawer() {
    const drawer = document.getElementById('pibNoteDrawer');
    if (!drawer) return;
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    activeDrawerItem = null;
  }

  // ==================== SECTION RENDERERS ====================
  function renderPibSection() {
    const container = document.getElementById('resPibGrid');
    if (!container) return;
    const items = window.SRK_RESOURCES_DATA.pibResources;
    container.innerHTML = '';

    items.forEach((item) => {
      const isSaved = savedSet.has(item.id);
      const card = document.createElement('article');
      card.className = 'card res-pib-card stack-sm';
      card.innerHTML = `
        <div class="row-between">
          <span class="badge badge-accent">★ ${esc(resolve(item.badge))}</span>
          <div class="row">
            ${item.tags.map((tg) => `<span class="badge">${esc(tg)}</span>`).join('')}
          </div>
        </div>
        <h3 class="res-card-title">${esc(resolve(item.title))}</h3>
        <div class="res-card-source">${esc(resolve(item.source))}</div>
        <p class="res-card-desc">${esc(resolve(item.desc))}</p>
        <div class="row" style="margin-top:auto;padding-top:0.4rem;">
          <a href="${esc(item.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">↗ ${esc(t('openSourceBtn'))}</a>
          <button type="button" class="btn btn-sm res-save-btn ${isSaved ? 'btn-secondary' : ''}">${isSaved ? `★ ${esc(t('savedResourceBtn'))}` : `☆ ${esc(t('saveResourceBtn'))}`}</button>
          <button type="button" class="btn btn-sm btn-ghost res-note-btn">✎ ${esc(t('quickNoteDrawerBtn'))}</button>
        </div>
      `;
      card.querySelector('.res-save-btn').addEventListener('click', () => toggleSaveResource(item.id, { cat: 'pib' }));
      card.querySelector('.res-note-btn').addEventListener('click', () => openQuickNoteDrawer(item));
      container.appendChild(card);
    });
  }

  function renderSanskritChips() {
    const bar = document.getElementById('sanskritCatChips');
    if (!bar) return;
    const cats = window.SRK_RESOURCES_DATA.sanskritCategories;
    bar.innerHTML = '';

    const allBtn = document.createElement('button');
    allBtn.type = 'button';
    allBtn.className = `chip${activeSanskritCat === 'ALL' ? ' active' : ''}`;
    allBtn.textContent = t('sanskritAllCats');
    allBtn.addEventListener('click', () => {
      activeSanskritCat = 'ALL';
      renderSanskritChips();
      renderSanskritDirectory();
    });
    bar.appendChild(allBtn);

    cats.forEach((cat) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `chip${activeSanskritCat === cat.id ? ' active' : ''}`;
      btn.textContent = resolve(cat.title);
      btn.addEventListener('click', () => {
        activeSanskritCat = cat.id;
        renderSanskritChips();
        renderSanskritDirectory();
      });
      bar.appendChild(btn);
    });
  }

  function renderSanskritDirectory() {
    const container = document.getElementById('sanskritDirectoryContainer');
    const countEl = document.getElementById('sanskritMatchCount');
    const loadedBadge = document.getElementById('sanskritLoadedBadge');
    if (!container) return;

    const D = window.SRK_RESOURCES_DATA;
    const q = sanskritQuery.trim().toLowerCase();

    const filtered = D.sanskritWorks.filter((w) => {
      if (activeSanskritCat !== 'ALL' && w.cat !== activeSanskritCat) return false;
      if (!q) return true;
      const hay = [w.title, w.author, w.alias, w.desc.en, w.desc.hi, w.desc.sa].join(' ').toLowerCase();
      return hay.includes(q);
    });

    if (countEl) countEl.textContent = t('sanskritCountLabel', { count: filtered.length });
    if (loadedBadge) loadedBadge.textContent = t('sanskritLoadedCount', { count: bookMap.size, total: D.sanskritWorks.length });

    container.innerHTML = '';
    if (filtered.length === 0) {
      container.innerHTML = `<div class="empty-state"><h3>${esc(t('sanskritNoMatch'))}</h3></div>`;
      return;
    }

    const catsToShow = D.sanskritCategories.filter((c) => activeSanskritCat === 'ALL' || c.id === activeSanskritCat);
    catsToShow.forEach((cat) => {
      const works = filtered.filter((w) => w.cat === cat.id);
      if (works.length === 0) return;

      const section = document.createElement('div');
      section.className = 'sanskrit-division stack-sm';

      const heading = document.createElement('div');
      heading.className = 'sanskrit-division-head';
      const iconSvg = ICONS[cat.icon] || ICONS.quill;
      heading.innerHTML = `
        <div class="row">
          <span class="sanskrit-div-icon">${iconSvg}</span>
          <h3 class="serif">${esc(cat.title.sa)}</h3>
          ${lang !== 'sa' ? `<span class="sanskrit-div-sub">· ${esc(resolve(cat.title))}</span>` : ''}
        </div>
        <span class="badge">${works.length}</span>
      `;
      section.appendChild(heading);

      const grid = document.createElement('div');
      grid.className = 'sanskrit-grid';

      works.forEach((w) => {
        const isSaved = savedSet.has(w.id);
        const loadedBook = bookMap.get(w.id);
        const isLoaded = Boolean(loadedBook);

        const card = document.createElement('article');
        card.className = `sanskrit-card${isLoaded ? ' is-loaded' : ''}`;
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');
        card.setAttribute('aria-label', isLoaded ? `${w.title} — ${t('readOfflineBtn')}` : w.title);

        card.innerHTML = `
          <div class="sanskrit-card-top">
            <span class="sanskrit-card-title serif">${esc(w.title)}</span>
            <div class="sanskrit-card-author">
              <span>${esc(w.author)}</span>
              <span class="sanskrit-emblem" aria-hidden="true">${iconSvg}</span>
            </div>
          </div>
          <p class="sanskrit-card-desc">${esc(resolve(w.desc))}</p>
          <div class="sanskrit-card-actions">
            ${isLoaded
              ? `<span class="badge badge-ok">✓ ${esc(t('bookLoadedBadge', { count: loadedBook.totalVerses }))}</span>`
              : `<span></span>`}
            <div class="row" style="gap:0.3rem;">
              ${isLoaded
                ? `<button type="button" class="btn btn-sm btn-primary sk-open-btn">${esc(t('readOfflineBtn'))}</button>`
                : ''}
              <button type="button" class="btn btn-sm btn-ghost sk-save-btn" aria-label="${esc(t('saveResourceBtn'))}">
                ${isSaved ? '★' : '☆'}
              </button>
            </div>
          </div>
        `;

        const handleOpen = () => {
          if (isLoaded) {
            openBookReader(w.id);
          } else {
            const msg = lang === 'hi'
              ? 'इस पुस्तक की सामग्री जोड़ने हेतु सेटिंग्स → पुस्तक JSON प्रबंधक खोलें।'
              : (lang === 'sa'
                ? 'अस्य ग्रन्थस्य सामग्रीं योजयितुं विन्यासः → पुस्तक-JSON-प्रबन्धकम् उद्घाटयतु।'
                : 'Open Settings → Book Content JSON Manager to import content for this book.');
            window.SRK_APP.toast(msg, 'info');
          }
        };

        card.addEventListener('click', (e) => {
          if (e.target.closest('.sk-save-btn')) return;
          handleOpen();
        });
        card.addEventListener('keydown', (e) => {
          if ((e.key === 'Enter' || e.key === ' ') && !e.target.closest('button')) {
            e.preventDefault();
            handleOpen();
          }
        });
        const openBtn = card.querySelector('.sk-open-btn');
        if (openBtn) {
          openBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            handleOpen();
          });
        }
        card.querySelector('.sk-save-btn').addEventListener('click', (e) => {
          e.stopPropagation();
          toggleSaveResource(w.id, { cat: 'sanskrit' });
        });

        grid.appendChild(card);
      });

      section.appendChild(grid);
      container.appendChild(section);
    });
  }

  function renderPortalsSection() {
    const container = document.getElementById('resPortalsGrid');
    if (!container) return;
    container.innerHTML = '';

    window.SRK_RESOURCES_DATA.examPortals.forEach((p) => {
      const isSaved = savedSet.has(p.id);
      const card = document.createElement('article');
      card.className = 'card res-portal-card stack-sm';
      card.innerHTML = `
        <div class="row-between">
          <strong class="res-card-title" style="font-size:1.02rem;">${esc(resolve(p.title))}</strong>
          <div class="row">
            ${p.tags.map((tg) => `<span class="badge badge-info">${esc(tg)}</span>`).join('')}
          </div>
        </div>
        <p class="res-card-desc">${esc(resolve(p.desc))}</p>
        <div class="row" style="margin-top:auto;">
          <a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-primary">↗ ${esc(t('openSourceBtn'))}</a>
          <button type="button" class="btn btn-sm pt-save-btn ${isSaved ? 'btn-secondary' : ''}">${isSaved ? `★ ${esc(t('savedResourceBtn'))}` : `☆ ${esc(t('saveResourceBtn'))}`}</button>
        </div>
      `;
      card.querySelector('.pt-save-btn').addEventListener('click', () => toggleSaveResource(p.id, { cat: 'portal' }));
      container.appendChild(card);
    });
  }

  function renderSavedSection() {
    const container = document.getElementById('resSavedGrid');
    if (!container) return;
    container.innerHTML = '';

    const combined = [];
    savedSet.forEach((id) => {
      const bi = lookupBuiltInById(id);
      if (bi) combined.push({ ...bi, isCustom: false });
    });
    customList.forEach((c) => {
      combined.push({ ...c, isCustom: true });
    });

    if (combined.length === 0) {
      container.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <h3>${esc(t('noSavedResTitle'))}</h3>
          <p>${esc(t('noSavedResDesc'))}</p>
        </div>
      `;
      return;
    }

    combined.forEach((item) => {
      const card = document.createElement('article');
      card.className = 'card stack-sm';
      const isBookLoaded = item.isLocalBook && bookMap.has(item.bookId);
      const actionHtml = item.isLocalBook
        ? (isBookLoaded ? `<button type="button" class="btn btn-sm btn-primary rs-open-local-btn">${esc(t('readOfflineBtn'))}</button>` : '')
        : `<a href="${esc(isSafeUrl(item.url) ? item.url : '#')}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-primary">↗ ${esc(t('openSourceBtn'))}</a>`;

      card.innerHTML = `
        <div class="row-between">
          <div class="row">
            <span class="badge badge-info">${esc(catLabel(item.cat))}</span>
            ${item.isCustom ? `<span class="badge badge-accent">${esc(t('customBadge'))}</span>` : ''}
            ${isBookLoaded ? `<span class="badge badge-ok">${esc(t('bookLoadedBadge', { count: bookMap.get(item.bookId).totalVerses }))}</span>` : ''}
          </div>
          <button type="button" class="btn btn-sm btn-danger rs-del-btn">${esc(t('deleteBtn'))}</button>
        </div>
        <h3 class="res-card-title" style="font-size:1.02rem;">${esc(item.title)}</h3>
        ${item.desc ? `<p class="res-card-desc">${esc(item.desc)}</p>` : ''}
        <div class="row" style="margin-top:auto;">${actionHtml}</div>
      `;
      const localBtn = card.querySelector('.rs-open-local-btn');
      if (localBtn) {
        localBtn.addEventListener('click', () => openBookReader(item.bookId));
      }
      card.querySelector('.rs-del-btn').addEventListener('click', async () => {
        if (item.isCustom) {
          await window.SRK_DB.remove('customResources', item.id);
          customList = customList.filter((x) => x.id !== item.id);
        } else {
          await window.SRK_DB.remove('savedResources', item.id);
          savedSet.delete(item.id);
        }
        window.SRK_APP.toast(t('toastDeleted'));
        renderAll();
      });
      container.appendChild(card);
    });
  }

  function switchSubTab(name) {
    activeSubTab = name;
    ['pib', 'sanskrit', 'portals', 'saved'].forEach((k) => {
      const btn = document.getElementById(`resTabBtn-${k}`);
      const panel = document.getElementById(`resPanel-${k}`);
      if (btn) btn.classList.toggle('active', k === name);
      if (panel) panel.style.display = k === name ? 'block' : 'none';
    });
  }

  function openCustomModal() {
    document.getElementById('customResModal').classList.add('open');
    document.getElementById('customResTitleInput').focus();
  }

  function closeCustomModal() {
    document.getElementById('customResModal').classList.remove('open');
    document.getElementById('customResForm').reset();
  }

  function downloadJson(obj, filename) {
    const blob = new Blob([JSON.stringify(obj, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  async function renderAll() {
    await refreshState();
    renderPibSection();
    renderSubhashitam(false);
    renderSanskritChips();
    renderSanskritDirectory();
    renderPortalsSection();
    renderSavedSection();
    const savedBadge = document.getElementById('resSavedCountBadge');
    if (savedBadge) savedBadge.textContent = String(savedSet.size + customList.length);
  }

  function init(initialLang) {
    lang = initialLang;
    try {
      const savedFont = Number(localStorage.getItem(READER_FONT_KEY));
      if (savedFont >= 80 && savedFont <= 180) readerFontPct = savedFont;
      const savedSpace = localStorage.getItem(READER_SPACE_KEY);
      if (['1.5', '1.85', '2.25'].includes(savedSpace)) readerSpacing = savedSpace;
      const savedMode = localStorage.getItem(READER_MODE_KEY);
      if (['auto', 'light', 'dark', 'grayscale'].includes(savedMode)) readerMode = savedMode;
    } catch (_) {}

    ['pib', 'sanskrit', 'portals', 'saved'].forEach((k) => {
      const btn = document.getElementById(`resTabBtn-${k}`);
      if (btn) btn.addEventListener('click', () => switchSubTab(k));
    });

    // Subhashitam controls (1-minute auto rotation)
    document.getElementById('subPrevBtn').addEventListener('click', () => stepSubhashitam(-1));
    document.getElementById('subNextBtn').addEventListener('click', () => stepSubhashitam(1));
    document.getElementById('subPauseBtn').addEventListener('click', () => {
      subPaused = !subPaused;
      renderSubhashitam(false);
    });
    renderSubhashitam(false);
    startSubhashitamTimer();

    // Sanskrit library live search
    const skSearch = document.getElementById('sanskritSearchInput');
    if (skSearch) {
      skSearch.addEventListener('input', (e) => {
        sanskritQuery = e.target.value;
        renderSanskritDirectory();
      });
    }

    // Manage Book Content JSON in Settings
    const openMgrBtn = document.getElementById('sanskritOpenSettingsMgrBtn');
    if (openMgrBtn) {
      openMgrBtn.addEventListener('click', () => {
        window.SRK_APP.switchTab('settings');
        document.getElementById('cfgBookJsonCard')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }

    // Legacy Bulk Sanskrit Sahitya JSON Importer (kept guarded if present)
    const bulkInput = document.getElementById('sanskritBulkFileInput');
    const bulkBtn = document.getElementById('sanskritBulkImportBtn');
    if (bulkBtn && bulkInput) bulkBtn.addEventListener('click', () => bulkInput.click());
    if (bulkInput) bulkInput.addEventListener('change', async (e) => {
      const files = Array.from(e.target.files || []);
      e.target.value = '';
      if (files.length === 0) return;
      let totalImported = 0;
      let failed = 0;
      for (const file of files) {
        try {
          const parsed = JSON.parse(await file.text());
          const count = await handleBulkBookImport(parsed, file.name);
          totalImported += count;
        } catch (err) {
          console.error(err);
          failed++;
        }
      }
      if (totalImported > 0) {
        window.SRK_APP.toast(t('bulkImportSuccess', { count: totalImported }), 'ok');
        await renderAll();
      } else if (failed > 0) {
        window.SRK_APP.toast(t('bookImportError'), 'bad');
      }
    });

    // Single Book Upload Modal
    const singleInput = document.getElementById('bookUploadFileInput');
    document.getElementById('bookUploadChooseBtn').addEventListener('click', () => singleInput.click());
    document.getElementById('bookUploadSampleBtn').addEventListener('click', () => downloadSampleBookJson(uploadTargetBook));
    document.getElementById('bookUploadCloseBtn').addEventListener('click', closeBookUploadModal);
    document.getElementById('bookUploadCancelBtn').addEventListener('click', closeBookUploadModal);
    document.getElementById('bookUploadModal').addEventListener('click', (e) => {
      if (e.target.id === 'bookUploadModal') closeBookUploadModal();
    });
    singleInput.addEventListener('change', async (e) => {
      const file = e.target.files && e.target.files[0];
      e.target.value = '';
      if (!file || !uploadTargetBook) return;
      try {
        const parsed = JSON.parse(await file.text());
        const saved = await saveSingleBookJson(uploadTargetBook, parsed);
        const bookId = uploadTargetBook.id;
        closeBookUploadModal();
        window.SRK_APP.toast(t('bookUploadSuccess', { title: saved.title, count: saved.totalVerses }), 'ok');
        await renderAll();
        openBookReader(bookId);
      } catch (err) {
        console.error(err);
        window.SRK_APP.toast(t('bookImportError'), 'bad');
      }
    });

    // Built-in Offline Reader Controls
    document.getElementById('readerCloseBtn').addEventListener('click', closeBookReader);
    document.getElementById('readerFontDecBtn').addEventListener('click', () => {
      readerFontPct = Math.max(80, readerFontPct - 10);
      try { localStorage.setItem(READER_FONT_KEY, String(readerFontPct)); } catch (_) {}
      applyReaderPrefs();
    });
    document.getElementById('readerFontIncBtn').addEventListener('click', () => {
      readerFontPct = Math.min(180, readerFontPct + 10);
      try { localStorage.setItem(READER_FONT_KEY, String(readerFontPct)); } catch (_) {}
      applyReaderPrefs();
    });
    document.getElementById('readerSpacingSelect').addEventListener('change', (e) => {
      readerSpacing = e.target.value;
      try { localStorage.setItem(READER_SPACE_KEY, readerSpacing); } catch (_) {}
      applyReaderPrefs();
    });
    document.getElementById('readerModeSelect').addEventListener('change', (e) => {
      readerMode = e.target.value;
      try { localStorage.setItem(READER_MODE_KEY, readerMode); } catch (_) {}
      applyReaderPrefs();
    });
    document.getElementById('readerChapterSelect').addEventListener('change', (e) => {
      readerChapterIdx = Number(e.target.value);
      renderReaderContent();
    });
    document.getElementById('readerSearchInput').addEventListener('input', (e) => {
      readerSearch = e.target.value;
      renderReaderContent();
    });
    document.getElementById('readerReplaceBtn').addEventListener('click', () => {
      const work = window.SRK_RESOURCES_DATA.sanskritWorks.find((w) => w.id === readerBookId);
      closeBookReader();
      if (work) openBookUploadModal(work);
    });
    document.getElementById('readerDeleteBtn').addEventListener('click', async () => {
      if (!readerBookId || !window.confirm(t('readerDeleteConfirm'))) return;
      await window.SRK_DB.remove('sanskritBooks', readerBookId);
      bookMap.delete(readerBookId);
      closeBookReader();
      window.SRK_APP.toast(t('toastDeleted'));
      await renderAll();
    });

    // PIB Quick Study Notes drawer
    document.getElementById('pibDrawerCloseBtn').addEventListener('click', closeQuickNoteDrawer);
    document.getElementById('pibNoteDrawer').addEventListener('click', (e) => {
      if (e.target.id === 'pibNoteDrawer') closeQuickNoteDrawer();
    });
    document.getElementById('pibDrawerSaveBtn').addEventListener('click', async () => {
      const body = document.getElementById('pibDrawerTextarea').value.trim();
      if (!body) {
        window.SRK_APP.toast(t('toastValidation'), 'warn');
        return;
      }
      const title = activeDrawerItem ? `PIB: ${resolve(activeDrawerItem.title)}` : 'PIB Current Affairs Note';
      const now = new Date().toISOString();
      await window.SRK_DB.put('notes', {
        id: `note-${Date.now()}`,
        title,
        body: activeDrawerItem ? `${body}\n\nSource: ${activeDrawerItem.url}` : body,
        exam: 'UPSC',
        subject: 'General Studies',
        createdAt: now,
        updatedAt: now
      });
      closeQuickNoteDrawer();
      window.SRK_APP.toast(t('toastSaved'), 'ok');
      window.SRK_APP.refreshMetrics();
      if (window.SRK_TOOLS && window.SRK_TOOLS.refreshAll) {
        window.SRK_TOOLS.refreshAll();
      }
    });

    // Add Custom Resource Modal
    document.querySelectorAll('.open-custom-res-btn').forEach((btn) => {
      btn.addEventListener('click', openCustomModal);
    });
    document.getElementById('customResCloseBtn').addEventListener('click', closeCustomModal);
    document.getElementById('customResCancelBtn').addEventListener('click', closeCustomModal);
    document.getElementById('customResModal').addEventListener('click', (e) => {
      if (e.target.id === 'customResModal') closeCustomModal();
    });

    document.getElementById('customResForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const title = document.getElementById('customResTitleInput').value.trim();
      const url = document.getElementById('customResUrlInput').value.trim();
      const cat = document.getElementById('customResCatSelect').value;
      const desc = document.getElementById('customResDescInput').value.trim();
      if (!title || !url) {
        window.SRK_APP.toast(t('toastValidation'), 'warn');
        return;
      }
      if (!isSafeUrl(url)) {
        window.SRK_APP.toast(t('resInvalidUrl'), 'warn');
        return;
      }
      await window.SRK_DB.put('customResources', {
        id: `cres-${Date.now()}`,
        title, url, cat, desc,
        addedAt: new Date().toISOString()
      });
      closeCustomModal();
      window.SRK_APP.toast(t('resAdded'), 'ok');
      await renderAll();
      switchSubTab('saved');
    });

    // Export / Import Custom Resources JSON
    document.getElementById('exportResBtn').addEventListener('click', async () => {
      await refreshState();
      downloadJson({
        app: 'Shri Pratispardha Resources',
        exportedAt: new Date().toISOString(),
        savedIds: Array.from(savedSet),
        customResources: customList
      }, `shri-pratispardha-resources-${window.SRK_DB.todayKey()}.json`);
      window.SRK_APP.toast(t('resExported'), 'ok');
    });

    const resImpInput = document.getElementById('importResFileInput');
    document.getElementById('importResBtn').addEventListener('click', () => resImpInput.click());
    resImpInput.addEventListener('change', async (e) => {
      const file = e.target.files && e.target.files[0];
      e.target.value = '';
      if (!file) return;
      try {
        const parsed = JSON.parse(await file.text());
        let added = 0;
        if (Array.isArray(parsed.savedIds)) {
          for (const id of parsed.savedIds) {
            await window.SRK_DB.put('savedResources', { id: String(id), savedAt: new Date().toISOString() });
          }
        }
        const items = Array.isArray(parsed) ? parsed : (Array.isArray(parsed.customResources) ? parsed.customResources : []);
        for (const it of items) {
          if (!it || !it.title || !it.url || !isSafeUrl(it.url)) continue;
          await window.SRK_DB.put('customResources', {
            id: it.id ? String(it.id) : `cres-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            title: String(it.title).trim(),
            url: String(it.url).trim(),
            cat: it.cat || 'other',
            desc: it.desc ? String(it.desc).trim() : '',
            addedAt: it.addedAt || new Date().toISOString()
          });
          added++;
        }
        window.SRK_APP.toast(t('resImported', { added }), 'ok');
        await renderAll();
      } catch (err) {
        console.error(err);
        window.SRK_APP.toast(t('resInvalid'), 'bad');
      }
    });

    renderAll();
  }

  function setLanguage(newLang) {
    lang = newLang;
    renderAll();
    if (readerBookId) renderReaderContent();
  }

  return { init, setLanguage, renderAll, switchSubTab, stepSubhashitam, normalizeBookPayload, matchCatalogWork, openBookReader };
})();
