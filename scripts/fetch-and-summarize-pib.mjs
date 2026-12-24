/*
 * Shriradhakrishnasharnam Informatics — Shri Software Ecosystem
 * Copyright (C) 2026 B. R. Shriradhakrishnasharnam / Shriradhakrishnasharnam Informatics
 *
 * SPDX-License-Identifier: AGPL-3.0-or-later
 * See LICENSE for full AGPLv3 terms and NOTICE for trademark & commercial licensing.
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';

const DATA_DIR = path.resolve(process.cwd(), 'data');
const DAILY_FILE = path.join(DATA_DIR, 'pib-daily.json');
const WEEKLY_FILE = path.join(DATA_DIR, 'pib-weekly.json');
const MONTHLY_FILE = path.join(DATA_DIR, 'pib-monthly.json');

const PIB_EN_RSS = 'https://www.pib.gov.in/RssMain.aspx?ModId=6&Lang=1&Regid=3';
const PIB_HI_RSS = 'https://www.pib.gov.in/RssMain.aspx?ModId=6&Lang=2&Regid=3';
const PIB_EBOOKLETS_URL = 'https://www.pib.gov.in/ViewAllEbooklet.aspx?reg=3&lang=1';

const GEMINI_API_KEY = (process.env.GEMINI_API_KEY || '').trim();
const GEMINI_MODEL = (process.env.GEMINI_MODEL || 'gemini-2.0-flash').trim();
const FORCE_WEEKLY = process.env.FORCE_WEEKLY === 'true';
const FORCE_MONTHLY = process.env.FORCE_MONTHLY === 'true';
const MAX_NEW_ITEMS = 12;
const ROLLING_DAYS = 14;

function decodeXmlEntities(str) {
  return String(str || '')
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function parseRssItems(xml) {
  const items = [];
  const itemMatches = xml.match(/<item\b[\s\S]*?<\/item>/gi) || [];
  for (const block of itemMatches) {
    const title = decodeXmlEntities((block.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || '');
    const link = decodeXmlEntities((block.match(/<link\b[^>]*>([\s\S]*?)<\/link>/i) || [])[1] || '');
    const desc = decodeXmlEntities((block.match(/<description\b[^>]*>([\s\S]*?)<\/description>/i) || [])[1] || '');
    const pubDateRaw = decodeXmlEntities((block.match(/<pubDate\b[^>]*>([\s\S]*?)<\/pubDate>/i) || [])[1] || '');
    if (!title) continue;
    let dateIso = new Date().toISOString().slice(0, 10);
    if (pubDateRaw) {
      const parsed = new Date(pubDateRaw);
      if (!Number.isNaN(parsed.getTime())) dateIso = parsed.toISOString().slice(0, 10);
    }
    const id = 'pib-' + crypto.createHash('sha1').update(`${link || title}`).digest('hex').slice(0, 12);
    items.push({ id, title, link, desc, date: dateIso });
  }
  return items;
}

function parseEbookletsHtml(html) {
  const out = [];
  const seen = new Set();
  const linkRe = /<a\b[^>]*href=["']([^"']*(?:ebooklet|pdf)[^"']*)["'][^>]*>([\s\S]*?)<\/a>/gi;
  let m;
  while ((m = linkRe.exec(html)) !== null && out.length < 10) {
    let href = m[1].trim();
    const label = decodeXmlEntities(m[2]);
    if (!label || label.length < 6) continue;
    if (href.startsWith('/')) href = `https://www.pib.gov.in${href}`;
    else if (!/^https?:\/\//i.test(href)) href = `https://www.pib.gov.in/${href}`;
    if (seen.has(href)) continue;
    seen.add(href);
    out.push({
      id: 'eb-' + crypto.createHash('sha1').update(href).digest('hex').slice(0, 8),
      year: String(new Date().getUTCFullYear()),
      category: { en: 'PIB E-Booklet', hi: 'PIB ई-पुस्तिका', sa: 'PIB ई-पुस्तिका' },
      title: { en: label, hi: label, sa: label },
      desc: {
        en: 'Official thematic booklet published by Press Information Bureau, Government of India.',
        hi: 'पत्र सूचना कार्यालय (PIB), भारत सरकार द्वारा प्रकाशित आधिकारिक विषयगत पुस्तिका।',
        sa: 'पत्र-सूचना-कार्यालयेन प्रकाशिता आधिकारिक-पुस्तिका।'
      },
      url: href
    });
  }
  return out;
}

function heuristicClassify(item, hiTitle) {
  const text = `${item.title} ${item.desc}`.toLowerCase();
  let cat = { en: 'Governance', hi: 'शासन', sa: 'शासनम्' };
  let ministry = { en: 'Government of India', hi: 'भारत सरकार', sa: 'भारतशासनम्' };
  let tags = ['upsc_cse', 'state_psc', 'general'];
  let priority = 'medium';

  if (/finance|rbi|gst|budget|inflation|gdp|bank|epfo|economy|msme|export/.test(text)) {
    cat = { en: 'Economy', hi: 'अर्थव्यवस्था', sa: 'अर्थव्यवस्था' };
    ministry = { en: 'Ministry of Finance', hi: 'वित्त मंत्रालय', sa: 'वित्त-मन्त्रालयः' };
    tags = ['upsc_cse', 'state_psc', 'epfo_banking_ssc', 'general'];
    priority = 'high';
  } else if (/sanskrit|culture|heritage|manuscript|temple|art|museum|classical/.test(text)) {
    cat = { en: 'Culture & Sanskrit', hi: 'संस्कृति एवं संस्कृत', sa: 'संस्कृतिः संस्कृतं च' };
    ministry = { en: 'Ministry of Culture', hi: 'संस्कृति मंत्रालय', sa: 'संस्कृति-मन्त्रालयः' };
    tags = ['upsc_cse', 'state_psc', 'ugc_net', 'teaching', 'general'];
    priority = 'high';
  } else if (/education|nep|university|ugc|school|ncert|swayam|teacher|student/.test(text)) {
    cat = { en: 'Schemes', hi: 'सरकारी योजनाएँ', sa: 'शासकीय-योजनाः' };
    ministry = { en: 'Ministry of Education', hi: 'शिक्षा मंत्रालय', sa: 'शिक्षा-मन्त्रालयः' };
    tags = ['ugc_net', 'teaching', 'state_psc', 'upsc_cse'];
  } else if (/climate|forest|wetland|ramsar|environment|solar|renewable|biodiversity/.test(text)) {
    cat = { en: 'Environment', hi: 'पर्यावरण', sa: 'पर्यावरणम्' };
    ministry = { en: 'MoEFCC', hi: 'पर्यावरण मंत्रालय', sa: 'पर्यावरण-मन्त्रालयः' };
    tags = ['upsc_cse', 'state_psc', 'ugc_net', 'general'];
  } else if (/isro|space|ai\b|quantum|science|technology|drdo|satellite|semiconductor/.test(text)) {
    cat = { en: 'Science & Tech', hi: 'विज्ञान एवं प्रौद्योगिकी', sa: 'विज्ञानं तन्त्रज्ञानं च' };
    ministry = { en: 'Ministry of Science & Tech', hi: 'विज्ञान एवं प्रौद्योगिकी मंत्रालय', sa: 'विज्ञान-मन्त्रालयः' };
    tags = ['upsc_cse', 'state_psc', 'epfo_banking_ssc', 'general'];
    priority = 'high';
  } else if (/cabinet|parliament|bill|act|supreme court|constitution|election|polity/.test(text)) {
    cat = { en: 'Polity', hi: 'राजव्यवस्था', sa: 'राजव्यवस्था' };
    ministry = { en: 'Union Cabinet / GoI', hi: 'केंद्रीय मंत्रिमंडल / भारत सरकार', sa: 'केन्द्रीय-मन्त्रिमण्डलम्' };
    tags = ['upsc_cse', 'state_psc', 'general'];
    priority = 'high';
  }

  const shortDesc = item.desc ? item.desc.slice(0, 220) : item.title;
  return {
    id: item.id,
    date: item.date,
    priority,
    url: item.link || 'https://www.pib.gov.in/allRel.aspx?reg=3&lang=1',
    ministry,
    category: cat,
    examTags: tags,
    title: {
      en: item.title,
      hi: hiTitle || item.title,
      sa: hiTitle || item.title
    },
    examAngle: {
      en: `Relevant official update under ${cat.en} for Prelims facts and Mains contextual value.`,
      hi: `${cat.hi} के अंतर्गत प्रारंभिक तथ्यों व मुख्य परीक्षा संदर्भ हेतु महत्वपूर्ण आधिकारिक अपडेट।`,
      sa: `${cat.sa} अन्तर्गतं प्रारम्भिक-तथ्येभ्यः मुख्यपरीक्षा-सन्दर्भाय च महत्त्वपूर्णः आधिकारिक-विषयः।`
    },
    summaryBullets: {
      en: [
        `Headline: ${item.title}`,
        `Key Detail: ${shortDesc}`,
        `Source Note: Read full official release on PIB portal for complete figures and dates.`
      ],
      hi: [
        `मुख्य समाचार: ${hiTitle || item.title}`,
        `मुख्य विवरण: ${shortDesc}`,
        `स्रोत टिप्पणी: पूर्ण आँकड़ों व तिथियों हेतु मूल PIB विज्ञप्ति देखें।`
      ],
      sa: [
        `मुख्य-वार्ता: ${hiTitle || item.title}`,
        `विवरणम्: ${shortDesc}`,
        `स्रोत-टिप्पणी: पूर्ण-तथ्येभ्यः मूल-PIB-विज्ञप्तिं पश्यतु।`
      ]
    },
    mcqs: []
  };
}

async function summarizeWithGemini(items) {
  if (!GEMINI_API_KEY || items.length === 0) return null;

  const prompt = `You are an expert Indian competitive exam editor (UPSC CSE, State PSC, UGC NET, EPFO/Banking, Teaching).
Convert the following PIB India press releases into a STRICT JSON array (no markdown fences) matching this exact schema for each item:
{
  "id": "same id from input",
  "priority": "high" | "medium",
  "ministry": { "en": "...", "hi": "...", "sa": "..." },
  "category": { "en": "Polity|Economy|Science & Tech|Environment|Culture & Sanskrit|International Relations|Schemes", "hi": "...", "sa": "..." },
  "examTags": subset of ["upsc_cse","state_psc","ugc_net","epfo_banking_ssc","teaching","general"],
  "title": { "en": "...", "hi": "...", "sa": "..." },
  "examAngle": { "en": "1 crisp sentence", "hi": "...", "sa": "..." },
  "summaryBullets": {
    "en": ["Prelims fact...", "Key numbers/committee...", "Mains GS angle..."],
    "hi": ["...", "...", "..."],
    "sa": ["...", "...", "..."]
  },
  "mcqs": [
    {
      "question": { "en": "...", "hi": "...", "sa": "..." },
      "options": { "en": ["A","B","C","D"], "hi": ["A","B","C","D"], "sa": ["A","B","C","D"] },
      "answerIndex": 0,
      "explanation": { "en": "...", "hi": "...", "sa": "..." }
    }
  ]
}
Keep Sanskrit (sa) grammatically clean Devanagari. Generate 2 accurate MCQs per item.

Input releases:
${JSON.stringify(items.map((x) => ({ id: x.id, date: x.date, title: x.title, desc: x.desc.slice(0, 500) })))}`;

  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(GEMINI_MODEL)}:generateContent?key=${encodeURIComponent(GEMINI_API_KEY)}`;
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.25,
        responseMimeType: 'application/json'
      }
    })
  });
  if (!res.ok) {
    throw new Error(`Gemini API HTTP ${res.status}`);
  }
  const data = await res.json();
  const rawText = data.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('').trim();
  if (!rawText) throw new Error('Gemini returned empty text');
  const cleaned = rawText.replace(/^```json\s*/i, '').replace(/```$/i, '').trim();
  return JSON.parse(cleaned);
}

async function readJsonSafe(fp, fallback) {
  try {
    return JSON.parse(await fs.readFile(fp, 'utf-8'));
  } catch {
    return fallback;
  }
}

async function fetchTextSafe(url) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 18000);
  try {
    const res = await fetch(url, {
      signal: ctrl.signal,
      headers: { 'User-Agent': 'ShriPratispardha-PIB-Digest/1.0 (+https://github.com/Shriradhakrishnasharnam-Informatics/shri-pratispardha)' }
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.text();
  } finally {
    clearTimeout(timer);
  }
}

function buildWeeklyFromDaily(dailyItems) {
  const byCat = new Map();
  for (const it of dailyItems.slice(0, 25)) {
    const key = it.category?.en || 'Governance';
    if (!byCat.has(key)) byCat.set(key, { subject: it.category || { en: key, hi: key, sa: key }, items: [] });
    byCat.get(key).items.push({
      examTags: it.examTags || ['upsc_cse', 'general'],
      ministry: it.ministry,
      title: it.title,
      summary: {
        en: (it.summaryBullets?.en || []).join(' '),
        hi: (it.summaryBullets?.hi || []).join(' '),
        sa: (it.summaryBullets?.sa || []).join(' ')
      }
    });
  }
  const now = new Date();
  const weekAgo = new Date(now.getTime() - 6 * 86400000);
  const fmt = (d) => d.toISOString().slice(0, 10);
  return {
    schemaVersion: 1,
    updatedAt: now.toISOString(),
    weekRange: `${fmt(weekAgo)} – ${fmt(now)}`,
    title: {
      en: 'Weekly Policy & Exam Roundup',
      hi: 'साप्ताहिक नीति एवं परीक्षा संकलन',
      sa: 'साप्ताहिक-नीति-परीक्षा-सङ्कलनम्'
    },
    groups: Array.from(byCat.values())
  };
}

function buildMonthlyFromDaily(dailyItems) {
  const byCat = new Map();
  for (const it of dailyItems) {
    const key = it.category?.en || 'Governance';
    if (!byCat.has(key)) byCat.set(key, { heading: it.category || { en: key, hi: key, sa: key }, highlights: [] });
    byCat.get(key).highlights.push({
      label: it.title,
      detail: {
        en: it.examAngle?.en || (it.summaryBullets?.en || [])[0] || '',
        hi: it.examAngle?.hi || (it.summaryBullets?.hi || [])[0] || '',
        sa: it.examAngle?.sa || (it.summaryBullets?.sa || [])[0] || ''
      }
    });
  }
  const now = new Date();
  return {
    schemaVersion: 1,
    updatedAt: now.toISOString(),
    monthLabel: now.toLocaleString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' }),
    title: {
      en: 'Monthly PIB Revision Compendium',
      hi: 'मासिक PIB पुनरावृत्ति संकलन',
      sa: 'मासिक-PIB पुनरावृत्ति-सङ्कलनम्'
    },
    sections: Array.from(byCat.values())
  };
}

async function main() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const existingDaily = await readJsonSafe(DAILY_FILE, {
    schemaVersion: 1,
    updatedAt: new Date().toISOString(),
    summarizedWithAI: false,
    items: [],
    ebooklets: []
  });

  let enItems = [];
  let hiItems = [];
  let ebooklets = existingDaily.ebooklets || [];

  try {
    const enXml = await fetchTextSafe(PIB_EN_RSS);
    enItems = parseRssItems(enXml);
    console.log(`Fetched ${enItems.length} English PIB RSS items.`);
  } catch (err) {
    console.warn('Could not fetch English PIB RSS:', err.message);
  }

  try {
    const hiXml = await fetchTextSafe(PIB_HI_RSS);
    hiItems = parseRssItems(hiXml);
    console.log(`Fetched ${hiItems.length} Hindi PIB RSS items.`);
  } catch (err) {
    console.warn('Could not fetch Hindi PIB RSS:', err.message);
  }

  try {
    const ebHtml = await fetchTextSafe(PIB_EBOOKLETS_URL);
    const parsedEb = parseEbookletsHtml(ebHtml);
    if (parsedEb.length > 0) ebooklets = parsedEb;
    console.log(`Parsed ${parsedEb.length} PIB E-Booklet links.`);
  } catch (err) {
    console.warn('Could not fetch PIB E-Booklets page:', err.message);
  }

  if (enItems.length === 0) {
    console.log('No live English RSS items fetched; keeping existing seeded/cached data cleanly.');
    return;
  }

  const existingIds = new Set((existingDaily.items || []).map((it) => it.id));
  const freshRaw = enItems.filter((it) => !existingIds.has(it.id)).slice(0, MAX_NEW_ITEMS);
  console.log(`Fresh items to process: ${freshRaw.length}`);

  let aiSummarized = false;
  let processed = [];

  if (freshRaw.length > 0) {
    if (GEMINI_API_KEY) {
      try {
        const aiArr = await summarizeWithGemini(freshRaw);
        if (Array.isArray(aiArr) && aiArr.length > 0) {
          const byId = new Map(aiArr.map((x) => [x.id, x]));
          processed = freshRaw.map((raw, idx) => {
            const ai = byId.get(raw.id);
            if (!ai) return heuristicClassify(raw, hiItems[idx]?.title);
            return {
              id: raw.id,
              date: raw.date,
              priority: ai.priority === 'high' ? 'high' : 'medium',
              url: raw.link || 'https://www.pib.gov.in/allRel.aspx?reg=3&lang=1',
              ministry: ai.ministry,
              category: ai.category,
              examTags: Array.isArray(ai.examTags) && ai.examTags.length ? ai.examTags : ['upsc_cse', 'general'],
              title: ai.title,
              examAngle: ai.examAngle,
              summaryBullets: ai.summaryBullets,
              mcqs: Array.isArray(ai.mcqs) ? ai.mcqs : []
            };
          });
          aiSummarized = true;
          console.log(`AI-summarized ${processed.length} items using ${GEMINI_MODEL}.`);
        }
      } catch (err) {
        console.warn('Gemini summarization failed, using graceful RSS fallback:', err.message);
      }
    } else {
      console.log('GEMINI_API_KEY not configured; using graceful RSS classification fallback.');
    }

    if (processed.length === 0) {
      processed = freshRaw.map((raw, idx) => heuristicClassify(raw, hiItems[idx]?.title));
    }
  }

  const cutoff = new Date(Date.now() - ROLLING_DAYS * 86400000).toISOString().slice(0, 10);
  const merged = [...processed, ...(existingDaily.items || [])]
    .filter((it) => !it.date || it.date >= cutoff || String(it.id).startsWith('pib-seed-'))
    .slice(0, 80);

  const nextDaily = {
    schemaVersion: 1,
    updatedAt: new Date().toISOString(),
    summarizedWithAI: aiSummarized || existingDaily.summarizedWithAI || false,
    source: 'Press Information Bureau (PIB), Government of India',
    items: merged,
    ebooklets
  };

  await fs.writeFile(DAILY_FILE, JSON.stringify(nextDaily, null, 2) + '\n', 'utf-8');
  console.log(`Wrote ${DAILY_FILE} (${merged.length} items).`);

  const now = new Date();
  const isSunday = now.getUTCDay() === 0;
  const isFirst = now.getUTCDate() === 1;

  if (isSunday || FORCE_WEEKLY || !(await readJsonSafe(WEEKLY_FILE, null))) {
    const weekly = buildWeeklyFromDaily(merged);
    await fs.writeFile(WEEKLY_FILE, JSON.stringify(weekly, null, 2) + '\n', 'utf-8');
    console.log(`Updated ${WEEKLY_FILE}.`);
  }

  if (isFirst || FORCE_MONTHLY || !(await readJsonSafe(MONTHLY_FILE, null))) {
    const monthly = buildMonthlyFromDaily(merged);
    await fs.writeFile(MONTHLY_FILE, JSON.stringify(monthly, null, 2) + '\n', 'utf-8');
    console.log(`Updated ${MONTHLY_FILE}.`);
  }
}

main().catch((err) => {
  console.error('PIB digest job error:', err);
  process.exit(1);
});
