/*
 * Shriradhakrishnasharnam Informatics — Shri Software Ecosystem
 * Copyright (C) 2026 B. R. Shriradhakrishnasharnam / Shriradhakrishnasharnam Informatics
 *
 * SPDX-License-Identifier: AGPL-3.0-or-later
 * See LICENSE for full AGPLv3 terms and NOTICE for trademark & commercial licensing.
 */

window.SRK_TOOLS = (() => {
  let lang = 'hi';
  let radarSubTab = 'countdowns';
  let editingNoteId = null;

  function t(key, vars) {
    return window.SRK_I18N.t(lang, key, vars);
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  function populateTagSelects() {
    const exams = window.SRK_QUIZ.getExamList();
    const subjects = window.SRK_QUIZ.getSubjectList('ALL');

    const fill = (id, list, includeAll, labelFn) => {
      const el = document.getElementById(id);
      if (!el) return;
      const prev = el.value;
      el.innerHTML = '';
      if (includeAll) {
        const opt = document.createElement('option');
        opt.value = 'ALL';
        opt.textContent = labelFn('ALL');
        el.appendChild(opt);
      }
      list.forEach((v) => {
        const opt = document.createElement('option');
        opt.value = v;
        opt.textContent = labelFn(v);
        el.appendChild(opt);
      });
      if (prev && Array.from(el.options).some((o) => o.value === prev)) el.value = prev;
    };

    fill('sylExamFilter', exams, true, (v) => window.SRK_I18N.examLabel(lang, v));
    fill('sylAddExam', exams, false, (v) => window.SRK_I18N.examLabel(lang, v));
    fill('sylAddSubject', subjects, false, (v) => window.SRK_I18N.subjectLabel(lang, v));
    fill('noteExamInput', exams, false, (v) => window.SRK_I18N.examLabel(lang, v));
    fill('noteSubjectInput', subjects, false, (v) => window.SRK_I18N.subjectLabel(lang, v));
    fill('noteFilterExam', exams, true, (v) => window.SRK_I18N.examLabel(lang, v));
  }

  // ==================== COUNTDOWN RADAR ====================
  async function renderCountdowns() {
    const listEl = document.getElementById('countdownList');
    if (!listEl) return;
    const items = (await window.SRK_DB.getAll('countdowns'))
      .sort((a, b) => new Date(a.date) - new Date(b.date));

    listEl.innerHTML = '';
    if (items.length === 0) {
      listEl.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <h3>${esc(t('noCountdownsTitle'))}</h3>
          <p>${esc(t('noCountdownsDesc'))}</p>
        </div>
      `;
      return;
    }

    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);

    items.forEach((item) => {
      const target = new Date(`${item.date}T00:00:00`);
      const diffDays = Math.round((target - todayStart) / 86400000);
      let daysText = '';
      let cls = 'card countdown-card stack-sm';
      if (diffDays > 0) {
        daysText = `${diffDays} <span style="font-size:0.95rem;font-weight:600;color:var(--ink-secondary);">${esc(t('daysRemaining'))}</span>`;
        if (diffDays <= 14) cls += ' urgent';
      } else if (diffDays === 0) {
        daysText = `<span style="color:var(--bad);">${esc(t('todayWord'))}</span>`;
        cls += ' urgent';
      } else {
        daysText = `${Math.abs(diffDays)} <span style="font-size:0.95rem;font-weight:600;color:var(--ink-muted);">${esc(t('daysPast'))}</span>`;
        cls += ' past';
      }

      const card = document.createElement('div');
      card.className = cls;
      card.innerHTML = `
        <div class="row-between">
          <strong class="card-title" style="margin:0;">${esc(item.name)}</strong>
          <button type="button" class="btn btn-sm btn-danger cd-del-btn" data-id="${esc(item.id)}">${esc(t('deleteBtn'))}</button>
        </div>
        <div class="countdown-days">${daysText}</div>
        <div style="font-size:0.86rem;color:var(--ink-secondary);">
          ${esc(window.SRK_I18N.formatLocalizedDate(target, lang))}
          ${item.targetScore ? ` · <strong>${esc(item.targetScore)}</strong>` : ''}
        </div>
        ${item.notes ? `<div style="font-size:0.86rem;color:var(--ink-muted);">${esc(item.notes)}</div>` : ''}
      `;
      card.querySelector('.cd-del-btn').addEventListener('click', async () => {
        await window.SRK_DB.remove('countdowns', item.id);
        window.SRK_APP.toast(t('toastDeleted'));
        renderCountdowns();
        window.SRK_APP.refreshMetrics();
      });
      listEl.appendChild(card);
    });
  }

  // ==================== SYLLABUS CHECKLIST ====================
  async function renderSyllabus() {
    const listEl = document.getElementById('syllabusList');
    const progText = document.getElementById('syllabusProgressText');
    const progFill = document.getElementById('syllabusProgressFill');
    if (!listEl) return;

    const filter = document.getElementById('sylExamFilter')?.value || 'ALL';
    const allItems = await window.SRK_DB.getAll('syllabus');
    const filtered = filter === 'ALL' ? allItems : allItems.filter((it) => it.exam === filter);

    const totalDone = filtered.filter((it) => it.done).length;
    const pct = filtered.length ? Math.round((totalDone / filtered.length) * 100) : 0;
    progText.textContent = `${totalDone} ${t('completedOf')} ${filtered.length} (${pct}%)`;
    progFill.style.width = `${pct}%`;

    listEl.innerHTML = '';
    if (filtered.length === 0) {
      listEl.innerHTML = `
        <div class="empty-state">
          <h3>${esc(t('noSyllabusTitle'))}</h3>
          <p>${esc(t('noSyllabusDesc'))}</p>
        </div>
      `;
      return;
    }

    filtered.forEach((item) => {
      const row = document.createElement('div');
      row.className = `syllabus-item${item.done ? ' done' : ''}`;
      row.innerHTML = `
        <input type="checkbox" id="chk-${esc(item.id)}" ${item.done ? 'checked' : ''} />
        <label class="syllabus-label" for="chk-${esc(item.id)}">
          <div>${esc(window.SRK_I18N.resolveField(item.title, lang))}</div>
          <div class="row" style="margin-top:0.2rem;">
            <span class="badge badge-info">${esc(window.SRK_I18N.examLabel(lang, item.exam))}</span>
            <span class="badge">${esc(window.SRK_I18N.subjectLabel(lang, item.subject))}</span>
          </div>
        </label>
        <button type="button" class="btn btn-sm btn-ghost syl-del-btn" aria-label="${esc(t('deleteBtn'))}">✕</button>
      `;

      row.querySelector('input').addEventListener('change', async (e) => {
        item.done = e.target.checked;
        await window.SRK_DB.put('syllabus', item);
        renderSyllabus();
      });

      row.querySelector('.syl-del-btn').addEventListener('click', async () => {
        await window.SRK_DB.remove('syllabus', item.id);
        window.SRK_APP.toast(t('toastDeleted'));
        renderSyllabus();
      });

      listEl.appendChild(row);
    });
  }

  // ==================== NOTES / MNEMONICS VAULT ====================
  async function renderNotes() {
    const listEl = document.getElementById('notesList');
    if (!listEl) return;

    const query = (document.getElementById('noteSearchInput')?.value || '').trim().toLowerCase();
    const examFilter = document.getElementById('noteFilterExam')?.value || 'ALL';

    const items = (await window.SRK_DB.getAll('notes'))
      .sort((a, b) => new Date(b.updatedAt || b.createdAt) - new Date(a.updatedAt || a.createdAt))
      .filter((n) => {
        if (examFilter !== 'ALL' && n.exam !== examFilter) return false;
        if (!query) return true;
        return (
          (n.title || '').toLowerCase().includes(query) ||
          (n.body || '').toLowerCase().includes(query) ||
          (n.subject || '').toLowerCase().includes(query) ||
          (n.exam || '').toLowerCase().includes(query)
        );
      });

    listEl.innerHTML = '';
    if (items.length === 0) {
      listEl.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <h3>${esc(t('noNotesTitle'))}</h3>
          <p>${esc(t('noNotesDesc'))}</p>
        </div>
      `;
      return;
    }

    items.forEach((n) => {
      const card = document.createElement('div');
      card.className = 'card stack-sm';
      card.innerHTML = `
        <div class="row-between">
          <strong class="card-title" style="margin:0;">${esc(n.title)}</strong>
          <div class="row">
            <button type="button" class="btn btn-sm btn-ghost note-edit-btn">${esc(t('editBtn'))}</button>
            <button type="button" class="btn btn-sm btn-danger note-del-btn">${esc(t('deleteBtn'))}</button>
          </div>
        </div>
        <div class="row">
          <span class="badge badge-info">${esc(window.SRK_I18N.examLabel(lang, n.exam))}</span>
          <span class="badge">${esc(window.SRK_I18N.subjectLabel(lang, n.subject))}</span>
        </div>
        <div style="white-space:pre-wrap;font-size:0.93rem;color:var(--ink-secondary);">${esc(n.body)}</div>
      `;

      card.querySelector('.note-edit-btn').addEventListener('click', () => {
        editingNoteId = n.id;
        document.getElementById('noteTitleInput').value = n.title;
        document.getElementById('noteBodyInput').value = n.body;
        document.getElementById('noteExamInput').value = n.exam;
        document.getElementById('noteSubjectInput').value = n.subject;
        document.getElementById('noteSubmitBtn').textContent = t('updateNoteBtn');
        document.getElementById('noteCancelEditBtn').style.display = 'inline-flex';
        document.getElementById('noteTitleInput').focus();
      });

      card.querySelector('.note-del-btn').addEventListener('click', async () => {
        await window.SRK_DB.remove('notes', n.id);
        window.SRK_APP.toast(t('toastDeleted'));
        renderNotes();
        window.SRK_APP.refreshMetrics();
      });

      listEl.appendChild(card);
    });
  }

  function resetNoteForm() {
    editingNoteId = null;
    document.getElementById('noteTitleInput').value = '';
    document.getElementById('noteBodyInput').value = '';
    document.getElementById('noteSubmitBtn').textContent = t('addNoteBtn');
    document.getElementById('noteCancelEditBtn').style.display = 'none';
  }

  // ==================== QUESTION PACKS & BACKUP ====================
  async function renderPacksTable() {
    const tbody = document.getElementById('packsTableBody');
    if (!tbody) return;
    const packs = await window.SRK_DB.getAll('packs');
    const questions = await window.SRK_DB.getAll('questions');

    const byPack = new Map();
    questions.forEach((q) => {
      const pid = q.packId || window.SRK_STARTER_PACK_ID;
      if (!byPack.has(pid)) byPack.set(pid, []);
      byPack.get(pid).push(q);
    });

    tbody.innerHTML = '';
    packs.forEach((pack) => {
      const qs = byPack.get(pack.id) || [];
      const exams = Array.from(new Set(qs.map((q) => window.SRK_I18N.examLabel(lang, q.exam || q.examKey)))).join(', ') || '—';
      const subjects = Array.from(new Set(qs.map((q) => window.SRK_I18N.subjectLabel(lang, q.subject || q.subjectKey)))).join(', ') || '—';
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td><strong>${esc(pack.builtIn ? t('starterPackLabel') : pack.name)}</strong></td>
        <td>${esc(exams)}</td>
        <td>${esc(subjects)}</td>
        <td><strong>${qs.length}</strong></td>
        <td>
          ${pack.builtIn
            ? `<span class="badge">${esc(t('builtInTag'))}</span>`
            : `<button type="button" class="btn btn-sm btn-danger pack-del-btn" data-id="${esc(pack.id)}">${esc(t('deleteBtn'))}</button>`}
        </td>
      `;
      const delBtn = tr.querySelector('.pack-del-btn');
      if (delBtn) {
        delBtn.addEventListener('click', async () => {
          if (!window.confirm(t('deletePackConfirm'))) return;
          await window.SRK_DB.deletePack(pack.id);
          window.SRK_APP.toast(t('toastDeleted'));
          await window.SRK_QUIZ.refreshBank();
          populateTagSelects();
          await renderPacksTable();
          await window.SRK_APP.refreshMetrics();
        });
      }
      tbody.appendChild(tr);
    });

    const schemaEl = document.getElementById('sampleSchemaPreview');
    if (schemaEl) {
      schemaEl.textContent = JSON.stringify(window.SRK_SAMPLE_PACK, null, 2);
    }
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

  function switchRadarSubTab(name) {
    radarSubTab = name;
    document.getElementById('radarTabCountdowns').classList.toggle('active', name === 'countdowns');
    document.getElementById('radarTabSyllabus').classList.toggle('active', name === 'syllabus');
    document.getElementById('radarTabNotes').classList.toggle('active', name === 'notes');

    document.getElementById('radarPanelCountdowns').style.display = name === 'countdowns' ? 'block' : 'none';
    document.getElementById('radarPanelSyllabus').style.display = name === 'syllabus' ? 'block' : 'none';
    document.getElementById('radarPanelNotes').style.display = name === 'notes' ? 'block' : 'none';
  }

  function init(initialLang) {
    lang = initialLang;
    populateTagSelects();

    // Radar sub-tabs
    document.getElementById('radarTabCountdowns').addEventListener('click', () => switchRadarSubTab('countdowns'));
    document.getElementById('radarTabSyllabus').addEventListener('click', () => switchRadarSubTab('syllabus'));
    document.getElementById('radarTabNotes').addEventListener('click', () => switchRadarSubTab('notes'));

    // Add countdown
    document.getElementById('cdAddForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = document.getElementById('cdNameInput').value.trim();
      const date = document.getElementById('cdDateInput').value;
      const targetScore = document.getElementById('cdTargetInput').value.trim();
      const notes = document.getElementById('cdNotesInput').value.trim();
      if (!name || !date) {
        window.SRK_APP.toast(t('toastValidation'), 'warn');
        return;
      }
      await window.SRK_DB.put('countdowns', {
        id: `cd-${Date.now()}`,
        name, date, targetScore, notes
      });
      e.target.reset();
      window.SRK_APP.toast(t('toastSaved'), 'ok');
      renderCountdowns();
      window.SRK_APP.refreshMetrics();
    });

    // Syllabus filter & add
    document.getElementById('sylExamFilter').addEventListener('change', renderSyllabus);
    document.getElementById('sylAddForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const title = document.getElementById('sylAddTitle').value.trim();
      const exam = document.getElementById('sylAddExam').value;
      const subject = document.getElementById('sylAddSubject').value;
      if (!title) {
        window.SRK_APP.toast(t('toastValidation'), 'warn');
        return;
      }
      await window.SRK_DB.put('syllabus', {
        id: `syl-${Date.now()}`,
        exam, subject, title, done: false
      });
      document.getElementById('sylAddTitle').value = '';
      window.SRK_APP.toast(t('toastSaved'), 'ok');
      renderSyllabus();
    });

    // Notes vault
    document.getElementById('noteForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const title = document.getElementById('noteTitleInput').value.trim();
      const body = document.getElementById('noteBodyInput').value.trim();
      const exam = document.getElementById('noteExamInput').value;
      const subject = document.getElementById('noteSubjectInput').value;
      if (!title || !body) {
        window.SRK_APP.toast(t('toastValidation'), 'warn');
        return;
      }
      const now = new Date().toISOString();
      await window.SRK_DB.put('notes', {
        id: editingNoteId || `note-${Date.now()}`,
        title, body, exam, subject,
        createdAt: now, updatedAt: now
      });
      resetNoteForm();
      window.SRK_APP.toast(t('toastSaved'), 'ok');
      renderNotes();
      window.SRK_APP.refreshMetrics();
    });
    document.getElementById('noteCancelEditBtn').addEventListener('click', resetNoteForm);
    document.getElementById('noteSearchInput').addEventListener('input', renderNotes);
    document.getElementById('noteFilterExam').addEventListener('change', renderNotes);

    // JSON Question Pack Importer
    const packInput = document.getElementById('packFileInput');
    document.getElementById('uploadPackBtn').addEventListener('click', () => packInput.click());
    packInput.addEventListener('change', async (e) => {
      const file = e.target.files && e.target.files[0];
      e.target.value = '';
      if (!file) return;
      try {
        const text = await file.text();
        const parsed = JSON.parse(text);
        const res = await window.SRK_DB.importQuestionPack(parsed, file.name.replace(/\.json$/i, ''));
        window.SRK_APP.toast(t('importSuccess', { added: res.added, skipped: res.skipped }), 'ok');
        await window.SRK_QUIZ.refreshBank();
        populateTagSelects();
        await renderPacksTable();
        await window.SRK_APP.refreshMetrics();
      } catch (err) {
        console.error(err);
        window.SRK_APP.toast(t('importInvalid'), 'bad');
      }
    });

    document.getElementById('downloadSampleBtn').addEventListener('click', () => {
      downloadJson(window.SRK_SAMPLE_PACK, 'shri-pratispardha-sample-pack.json');
    });

    // Full JSON Backup Export / Import
    document.getElementById('exportBackupBtn').addEventListener('click', async () => {
      const backup = await window.SRK_DB.exportFullBackup();
      downloadJson(backup, `shri-pratispardha-backup-${window.SRK_DB.todayKey()}.json`);
      window.SRK_APP.toast(t('backupExported'), 'ok');
    });

    const backupInput = document.getElementById('backupFileInput');
    document.getElementById('importBackupBtn').addEventListener('click', () => backupInput.click());
    backupInput.addEventListener('change', async (e) => {
      const file = e.target.files && e.target.files[0];
      e.target.value = '';
      if (!file) return;
      try {
        const text = await file.text();
        const parsed = JSON.parse(text);
        await window.SRK_DB.importFullBackup(parsed);
        window.SRK_APP.toast(t('backupImported'), 'ok');
        await refreshAll();
        await window.SRK_QUIZ.refreshBank();
        await window.SRK_APP.refreshMetrics();
        await window.SRK_APP.renderHomeHistory();
      } catch (err) {
        console.error(err);
        window.SRK_APP.toast(t('backupInvalid'), 'bad');
      }
    });

    document.getElementById('clearHistoryBtn').addEventListener('click', async () => {
      if (!window.confirm(t('confirmClearHistory'))) return;
      await window.SRK_DB.clear('history');
      await window.SRK_DB.clear('mistakes');
      await window.SRK_DB.put('meta', {
        key: 'stats',
        value: { streak: 0, lastPracticeDate: null, lastDailyDate: null, totalPracticed: 0 }
      });
      await window.SRK_QUIZ.refreshBank();
      await window.SRK_APP.refreshMetrics();
      await window.SRK_APP.renderHomeHistory();
      window.SRK_APP.toast(t('toastResetDone'), 'ok');
    });
  }

  async function refreshAll() {
    populateTagSelects();
    await renderCountdowns();
    await renderSyllabus();
    await renderNotes();
    await renderPacksTable();
  }

  function setLanguage(newLang) {
    lang = newLang;
    resetNoteForm();
    refreshAll();
  }

  return { init, setLanguage, refreshAll, switchRadarSubTab };
})();
