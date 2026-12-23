/*
 * Shriradhakrishnasharnam Informatics — Shri Software Ecosystem
 * Copyright (C) 2026 B. R. Shriradhakrishnasharnam / Shriradhakrishnasharnam Informatics
 *
 * SPDX-License-Identifier: AGPL-3.0-or-later
 * See LICENSE for full AGPLv3 terms and NOTICE for trademark & commercial licensing.
 */

window.SRK_RESOURCES = (() => {
  let lang = 'hi';
  let activeSubTab = 'pib';
  let activeSanskritCat = 'ALL';
  let sanskritQuery = '';
  let savedSet = new Set();
  let customList = [];
  let activeDrawerItem = null;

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
    const [saved, custom] = await Promise.all([
      window.SRK_DB.getAll('savedResources'),
      window.SRK_DB.getAll('customResources')
    ]);
    savedSet = new Set(saved.map((it) => it.id));
    customList = custom.sort((a, b) => new Date(b.addedAt || 0) - new Date(a.addedAt || 0));
  }

  function lookupBuiltInById(id) {
    const D = window.SRK_RESOURCES_DATA;
    const pib = D.pibResources.find((x) => x.id === id);
    if (pib) return { id: pib.id, title: resolve(pib.title), url: pib.url, desc: resolve(pib.desc), cat: 'pib', source: resolve(pib.source) };
    const portal = D.examPortals.find((x) => x.id === id);
    if (portal) return { id: portal.id, title: resolve(portal.title), url: portal.url, desc: resolve(portal.desc), cat: 'portal' };
    const sk = D.sanskritWorks.find((x) => x.id === id);
    if (sk) return { id: sk.id, title: `${sk.title} — ${sk.author}`, url: sk.url, desc: resolve(sk.desc), cat: 'sanskrit' };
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
    if (!container) return;

    const D = window.SRK_RESOURCES_DATA;
    const q = sanskritQuery.trim().toLowerCase();

    const filtered = D.sanskritWorks.filter((w) => {
      if (activeSanskritCat !== 'ALL' && w.cat !== activeSanskritCat) return false;
      if (!q) return true;
      const hay = [
        w.title,
        w.author,
        w.alias,
        w.desc.en,
        w.desc.hi,
        w.desc.sa
      ].join(' ').toLowerCase();
      return hay.includes(q);
    });

    if (countEl) {
      countEl.textContent = t('sanskritCountLabel', { count: filtered.length });
    }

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
        const card = document.createElement('article');
        card.className = 'sanskrit-card';
        card.innerHTML = `
          <div class="sanskrit-card-top">
            <a href="${esc(w.url)}" target="_blank" rel="noopener noreferrer" class="sanskrit-card-title serif">${esc(w.title)}</a>
            <div class="sanskrit-card-author">
              <span>${esc(w.author)}</span>
              <span class="sanskrit-emblem" aria-hidden="true">${iconSvg}</span>
            </div>
          </div>
          <p class="sanskrit-card-desc">${esc(resolve(w.desc))}</p>
          <div class="sanskrit-card-actions">
            <a href="${esc(w.url)}" target="_blank" rel="noopener noreferrer" class="sanskrit-link">↗ SanskritSahitya.com</a>
            <button type="button" class="btn btn-sm btn-ghost sk-save-btn" aria-label="${esc(t('saveResourceBtn'))}">
              ${isSaved ? `★ ${esc(t('savedResourceBtn'))}` : `☆ ${esc(t('saveResourceBtn'))}`}
            </button>
          </div>
        `;
        card.querySelector('.sk-save-btn').addEventListener('click', () => toggleSaveResource(w.id, { cat: 'sanskrit' }));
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
      const safeHref = isSafeUrl(item.url) ? item.url : '#';
      card.innerHTML = `
        <div class="row-between">
          <div class="row">
            <span class="badge badge-info">${esc(catLabel(item.cat))}</span>
            ${item.isCustom ? `<span class="badge badge-accent">${esc(t('customBadge'))}</span>` : ''}
          </div>
          <button type="button" class="btn btn-sm btn-danger rs-del-btn">${esc(t('deleteBtn'))}</button>
        </div>
        <h3 class="res-card-title" style="font-size:1.02rem;">${esc(item.title)}</h3>
        ${item.desc ? `<p class="res-card-desc">${esc(item.desc)}</p>` : ''}
        <div class="row" style="margin-top:auto;">
          <a href="${esc(safeHref)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-primary">↗ ${esc(t('openSourceBtn'))}</a>
        </div>
      `;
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
    renderSanskritChips();
    renderSanskritDirectory();
    renderPortalsSection();
    renderSavedSection();
    const savedBadge = document.getElementById('resSavedCountBadge');
    if (savedBadge) {
      savedBadge.textContent = String(savedSet.size + customList.length);
    }
  }

  function init(initialLang) {
    lang = initialLang;

    ['pib', 'sanskrit', 'portals', 'saved'].forEach((k) => {
      const btn = document.getElementById(`resTabBtn-${k}`);
      if (btn) btn.addEventListener('click', () => switchSubTab(k));
    });

    const skSearch = document.getElementById('sanskritSearchInput');
    if (skSearch) {
      skSearch.addEventListener('input', (e) => {
        sanskritQuery = e.target.value;
        renderSanskritDirectory();
      });
    }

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
  }

  return { init, setLanguage, renderAll, switchSubTab };
})();
