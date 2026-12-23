/*
 * Shriradhakrishnasharnam Informatics — Shri Software Ecosystem
 * Copyright (C) 2026 B. R. Shriradhakrishnasharnam / Shriradhakrishnasharnam Informatics
 *
 * SPDX-License-Identifier: AGPL-3.0-or-later
 * See LICENSE for full AGPLv3 terms and NOTICE for trademark & commercial licensing.
 */

window.SRK_DB = (() => {
  const DB_NAME = 'SRK_Pratispardha_DB';
  const DB_VERSION = 3;
  let dbInstance = null;

  const STORES = [
    { name: 'questions', keyPath: 'id' },
    { name: 'packs', keyPath: 'id' },
    { name: 'history', keyPath: 'id' },
    { name: 'bookmarks', keyPath: 'questionId' },
    { name: 'mistakes', keyPath: 'questionId' },
    { name: 'notes', keyPath: 'id' },
    { name: 'countdowns', keyPath: 'id' },
    { name: 'syllabus', keyPath: 'id' },
    { name: 'savedResources', keyPath: 'id' },
    { name: 'customResources', keyPath: 'id' },
    { name: 'sanskritBooks', keyPath: 'id' },
    { name: 'meta', keyPath: 'key' }
  ];

  function open() {
    if (dbInstance) return Promise.resolve(dbInstance);
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = (event) => {
        const db = event.target.result;
        STORES.forEach((s) => {
          if (!db.objectStoreNames.contains(s.name)) {
            db.createObjectStore(s.name, { keyPath: s.keyPath });
          }
        });
      };
      req.onsuccess = () => {
        dbInstance = req.result;
        resolve(dbInstance);
      };
      req.onerror = () => reject(req.error);
    });
  }

  function tx(storeName, mode, fn) {
    return open().then((db) => new Promise((resolve, reject) => {
      const transaction = db.transaction(storeName, mode);
      const store = transaction.objectStore(storeName);
      let req;
      try {
        req = fn(store);
      } catch (err) {
        reject(err);
        return;
      }
      transaction.oncomplete = () => resolve(req && 'result' in req ? req.result : undefined);
      transaction.onerror = () => reject(transaction.error || (req && req.error));
      transaction.onabort = () => reject(transaction.error);
    }));
  }

  function getAll(storeName) {
    return tx(storeName, 'readonly', (s) => s.getAll()).then((res) => res || []);
  }

  function get(storeName, key) {
    return tx(storeName, 'readonly', (s) => s.get(key));
  }

  function put(storeName, value) {
    return tx(storeName, 'readwrite', (s) => s.put(value));
  }

  function remove(storeName, key) {
    return tx(storeName, 'readwrite', (s) => s.delete(key));
  }

  function clear(storeName) {
    return tx(storeName, 'readwrite', (s) => s.clear());
  }

  function canonicalKey(val, fallback) {
    if (val == null) return fallback || '';
    if (typeof val === 'string') return val.trim();
    if (typeof val === 'object') {
      return String(val.en || val.hi || val.sa || Object.values(val)[0] || fallback || '').trim();
    }
    return String(val).trim();
  }

  function normalizeQuestionText(q) {
    if (!q) return '';
    if (typeof q === 'string') return q.trim().toLowerCase().replace(/\s+/g, ' ');
    if (typeof q === 'object') {
      const first = q.en || q.hi || q.sa || Object.values(q)[0] || '';
      return String(first).trim().toLowerCase().replace(/\s+/g, ' ');
    }
    return String(q).trim().toLowerCase().replace(/\s+/g, ' ');
  }

  function todayKey() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function yesterdayKey() {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  async function seedIfNeeded() {
    await open();
    const seededMeta = await get('meta', 'starterSeededVersion');
    const currentSeedVer = 3; // v3: Native trilingual {en, hi, sa} starter bank upgrade (non-destructive)

    if (!seededMeta || seededMeta.value < currentSeedVer) {
      // Upgrade built-in starter questions in-place without touching custom packs or user progress
      for (const q of window.SRK_STARTER_QUESTIONS) {
        await put('questions', {
          ...q,
          packId: window.SRK_STARTER_PACK_ID
        });
      }

      await put('packs', {
        id: window.SRK_STARTER_PACK_ID,
        name: 'Built-in Starter Bank (Trilingual)',
        builtIn: true,
        importedAt: new Date().toISOString()
      });

      // Preserve existing user syllabus 'done' state while upgrading titles to trilingual
      const existingSyl = await getAll('syllabus');
      if (existingSyl.length === 0 && Array.isArray(window.SRK_STARTER_SYLLABUS)) {
        for (const item of window.SRK_STARTER_SYLLABUS) {
          await put('syllabus', item);
        }
      } else if (Array.isArray(window.SRK_STARTER_SYLLABUS)) {
        const byId = new Map(existingSyl.map((it) => [it.id, it]));
        for (const item of window.SRK_STARTER_SYLLABUS) {
          const prev = byId.get(item.id);
          if (prev) {
            await put('syllabus', {
              ...prev,
              title: item.title
            });
          } else {
            await put('syllabus', item);
          }
        }
      }

      await put('meta', { key: 'starterSeededVersion', value: currentSeedVer });
    }
  }

  async function getStats() {
    const rec = await get('meta', 'stats');
    return (rec && rec.value) || {
      streak: 0,
      lastPracticeDate: null,
      lastDailyDate: null,
      totalPracticed: 0
    };
  }

  async function recordPracticeActivity(questionCount, isDailyComplete) {
    const stats = await getStats();
    const today = todayKey();
    const yest = yesterdayKey();

    stats.totalPracticed = (stats.totalPracticed || 0) + Number(questionCount || 0);

    if (stats.lastPracticeDate === today) {
      // Streak already counted for today
    } else if (stats.lastPracticeDate === yest) {
      stats.streak = (stats.streak || 0) + 1;
      stats.lastPracticeDate = today;
    } else {
      stats.streak = 1;
      stats.lastPracticeDate = today;
    }

    if (isDailyComplete) {
      stats.lastDailyDate = today;
    }

    await put('meta', { key: 'stats', value: stats });
    return stats;
  }

  function validateQuestion(raw) {
    if (!raw || typeof raw !== 'object') return null;
    if (!raw.question || !raw.options) return null;

    let optionsValid = false;
    if (Array.isArray(raw.options) && raw.options.length >= 2) {
      optionsValid = true;
    } else if (typeof raw.options === 'object') {
      const vals = Object.values(raw.options);
      optionsValid = vals.length > 0 && vals.every((arr) => Array.isArray(arr) && arr.length >= 2);
    }
    if (!optionsValid) return null;

    const rawIdx = raw.correctIndex !== undefined ? raw.correctIndex : raw.answerIndex;
    const ansIdx = Number(rawIdx);
    if (!Number.isInteger(ansIdx) || ansIdx < 0) return null;

    const sampleOpts = Array.isArray(raw.options) ? raw.options : Object.values(raw.options)[0];
    if (ansIdx >= sampleOpts.length) return null;

    const id = raw.id ? String(raw.id).trim() : `q-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const examKey = canonicalKey(raw.examKey || raw.exam, 'General');
    const subjectKey = canonicalKey(raw.subjectKey || raw.subject, 'General Studies');
    const exam = (raw.exam && typeof raw.exam === 'object') ? raw.exam : examKey;
    const subject = (raw.subject && typeof raw.subject === 'object') ? raw.subject : subjectKey;
    const topic = raw.topic || '';
    const diff = ['easy', 'medium', 'hard'].includes(String(raw.difficulty || '').toLowerCase())
      ? String(raw.difficulty).toLowerCase()
      : 'medium';

    return {
      id,
      examKey,
      subjectKey,
      exam,
      subject,
      topic,
      difficulty: diff,
      lang: raw.lang || 'en',
      question: raw.question,
      options: raw.options,
      correctIndex: ansIdx,
      answerIndex: ansIdx,
      explanation: raw.explanation || ''
    };
  }

  async function importQuestionPack(payload, fallbackName) {
    let packName = fallbackName || `Imported Pack ${new Date().toLocaleDateString()}`;
    let items = [];

    if (Array.isArray(payload)) {
      items = payload;
    } else if (payload && typeof payload === 'object' && Array.isArray(payload.questions)) {
      if (payload.packName && String(payload.packName).trim()) {
        packName = String(payload.packName).trim();
      }
      items = payload.questions;
    } else {
      throw new Error('INVALID_PACK_FORMAT');
    }

    if (items.length === 0) {
      throw new Error('EMPTY_PACK');
    }

    const existing = await getAll('questions');
    const existingIds = new Set(existing.map((q) => q.id));
    const existingTexts = new Set(existing.map((q) => {
      const ek = q.examKey || canonicalKey(q.exam);
      const sk = q.subjectKey || canonicalKey(q.subject);
      return `${ek}::${sk}::${normalizeQuestionText(q.question)}`;
    }));

    const packId = `pack-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    let added = 0;
    let skipped = 0;
    let invalid = 0;

    for (const raw of items) {
      const clean = validateQuestion(raw);
      if (!clean) {
        invalid++;
        continue;
      }
      const sig = `${clean.examKey}::${clean.subjectKey}::${normalizeQuestionText(clean.question)}`;
      if (existingIds.has(clean.id) || existingTexts.has(sig)) {
        skipped++;
        continue;
      }
      existingIds.add(clean.id);
      existingTexts.add(sig);
      await put('questions', { ...clean, packId });
      added++;
    }

    if (added > 0) {
      await put('packs', {
        id: packId,
        name: packName,
        builtIn: false,
        importedAt: new Date().toISOString()
      });
    }

    return { added, skipped, invalid, packName, packId: added > 0 ? packId : null };
  }

  async function deletePack(packId) {
    if (!packId || packId === window.SRK_STARTER_PACK_ID) return;
    const allQ = await getAll('questions');
    for (const q of allQ) {
      if (q.packId === packId) {
        await remove('questions', q.id);
      }
    }
    await remove('packs', packId);
  }

  async function exportFullBackup() {
    return {
      app: 'Shri Pratispardha',
      dbName: DB_NAME,
      schemaVersion: 3,
      exportedAt: new Date().toISOString(),
      stores: {
        questions: await getAll('questions'),
        packs: await getAll('packs'),
        history: await getAll('history'),
        bookmarks: await getAll('bookmarks'),
        mistakes: await getAll('mistakes'),
        notes: await getAll('notes'),
        countdowns: await getAll('countdowns'),
        syllabus: await getAll('syllabus'),
        savedResources: await getAll('savedResources'),
        customResources: await getAll('customResources'),
        sanskritBooks: await getAll('sanskritBooks'),
        meta: await getAll('meta')
      }
    };
  }

  async function importFullBackup(backupObj) {
    if (!backupObj || typeof backupObj !== 'object' || !backupObj.stores || typeof backupObj.stores !== 'object') {
      throw new Error('INVALID_BACKUP');
    }
    const storeNames = ['questions', 'packs', 'history', 'bookmarks', 'mistakes', 'notes', 'countdowns', 'syllabus', 'savedResources', 'customResources', 'sanskritBooks', 'meta'];
    for (const name of storeNames) {
      if (Array.isArray(backupObj.stores[name])) {
        await clear(name);
        for (const item of backupObj.stores[name]) {
          await put(name, item);
        }
      }
    }
    await seedIfNeeded();
  }

  return {
    DB_NAME,
    open,
    getAll,
    get,
    put,
    remove,
    clear,
    canonicalKey,
    seedIfNeeded,
    todayKey,
    getStats,
    recordPracticeActivity,
    importQuestionPack,
    deletePack,
    exportFullBackup,
    importFullBackup
  };
})();
