/*
 * Shriradhakrishnasharnam Informatics — Shri Software Ecosystem
 * Copyright (C) 2026 B. R. Shriradhakrishnasharnam / Shriradhakrishnasharnam Informatics
 *
 * SPDX-License-Identifier: AGPL-3.0-or-later
 * See LICENSE for full AGPLv3 terms and NOTICE for trademark & commercial licensing.
 */

window.SRK_AI = (() => {
  const STORAGE_KEY = 'srk_pratispardha_ai_settings_v1';

  const PROVIDERS = [
    {
      id: 'pollinations',
      name: {
        en: 'Free Default AI (Pollinations.ai)',
        hi: 'निःशुल्क डिफ़ॉल्ट AI (Pollinations.ai)',
        sa: 'निःशुल्कं मूलभूतम् AI (Pollinations.ai)'
      },
      badge: {
        en: 'FREE · NO KEY',
        hi: 'निःशुल्क · बिना कुंजी',
        sa: 'निःशुल्कम् · कुञ्जीरहितम्'
      },
      needsKey: false,
      defaultBaseUrl: 'https://text.pollinations.ai/',
      defaultModel: 'openai',
      desc: {
        en: 'Built-in zero-cost community AI endpoint. No account or API key required. Falls back gracefully when offline or rate-limited.',
        hi: 'अंतर्निर्मित पूर्णतः निःशुल्क सामुदायिक AI सेवा। न खाता चाहिए न API कुंजी। ऑफ़लाइन या सीमा होने पर सुरक्षित संदेश दिखाता है।',
        sa: 'अन्तर्निहिता पूर्णतया निःशुल्का सामुदायिकी AI सेवा। खाता अथवा API कुञ्जी न आवश्यकी। संपर्कविहीनतायां सुरक्षिततया कार्यं करोति।'
      },
      guide: {
        en: [
          'This option is ready to use immediately — zero sign-up, zero cost, and zero API key required.',
          'All requests go directly from your browser to https://text.pollinations.ai/ (no Shriradhakrishnasharnam middleman server).',
          'Because it is a shared free service, it may occasionally be slow or rate-limited during peak hours. You can switch to a personal free-tier BYOK key (like Google Gemini or Groq) anytime.'
        ],
        hi: [
          'यह विकल्प तुरंत उपयोग के लिए तैयार है — कोई खाता, शुल्क या API कुंजी आवश्यक नहीं।',
          'सभी अनुरोध सीधे आपके ब्राउज़र से https://text.pollinations.ai/ पर भेजे जाते हैं (कोई मध्यस्थ सर्वर नहीं)।',
          'साझा निःशुल्क सेवा होने के कारण व्यस्त समय में गति धीमी हो सकती है। आप कभी भी अपनी निजी निःशुल्क API कुंजी (जैसे Google Gemini या Groq) पर स्विच कर सकते हैं।'
        ],
        sa: [
          'अयं विकल्पः सद्यः उपयोगाय सज्जः — न खाता, न शुल्कः, न च API कुञ्जी आवश्यकी।',
          'सर्वे अनुरोधाः साक्षात् भवतः ब्राउज़रतः https://text.pollinations.ai/ इति स्थलं गच्छन्ति (कोऽपि मध्यस्थः सर्वरः नास्ति)।',
          'सामुदायिक-निःशुल्कसेवात्वात् व्यस्तसमये कदाचित् विलम्बः भवितुम् अर्हति। भवान् कदापि स्वकीय-निजी-कुञ्जीं (यथा Google Gemini अथवा Groq) प्रयोक्तुं शक्नोति।'
        ]
      }
    },
    {
      id: 'gemini',
      name: {
        en: 'Google Gemini (BYOK)',
        hi: 'Google Gemini (अपनी कुंजी)',
        sa: 'Google Gemini (स्वकुञ्जी)'
      },
      badge: {
        en: 'FREE TIER AVAILABLE',
        hi: 'निःशुल्क स्तर उपलब्ध',
        sa: 'निःशुल्कः स्तरः उपलब्धः'
      },
      needsKey: true,
      defaultBaseUrl: 'https://generativelanguage.googleapis.com/v1beta',
      defaultModel: 'gemini-2.0-flash',
      keyPlaceholder: 'AIzaSy...',
      desc: {
        en: 'Fast, multilingual reasoning ideal for Hindi, English, and Sanskrit exam explanations.',
        hi: 'हिन्दी, अंग्रेज़ी और संस्कृत परीक्षा व्याख्याओं के लिए अत्यंत तीव्र एवं सटीक।',
        sa: 'हिन्दी-आङ्ग्ल-संस्कृत-परीक्षाव्याख्यानाय अतीव तीव्रं शुद्धं च।'
      },
      guide: {
        en: [
          'Open Google AI Studio: https://aistudio.google.com/app/apikey and sign in with your Google account.',
          'Click "Create API key" (free tier is available for personal study).',
          'Copy the key starting with "AIza..." and paste it into the API Key field below.',
          'Recommended model: gemini-2.0-flash (fast & generous free quota). Click "Save" and then "Test Connection".'
        ],
        hi: [
          'Google AI Studio (https://aistudio.google.com/app/apikey) खोलें और अपने Google खाते से साइन इन करें।',
          '"Create API key" पर क्लिक करें (व्यक्तिगत अध्ययन हेतु निःशुल्क स्तर उपलब्ध है)।',
          '"AIza..." से शुरू होने वाली कुंजी कॉपी करें और नीचे API कुंजी बॉक्स में पेस्ट करें।',
          'अनुशंसित मॉडल: gemini-2.0-flash। फिर "सहेजें" और "कनेक्शन जाँचें" पर क्लिक करें।'
        ],
        sa: [
          'Google AI Studio (https://aistudio.google.com/app/apikey) उद्घाट्य Google-खातेन प्रवेशं करोतु।',
          '"Create API key" नुदतु (वैयक्तिक-अध्ययनाय निःशुल्कः स्तरः उपलब्धः)।',
          '"AIza..." इति आरभ्यमाणां कुञ्जीम् अनुलिप्य अधः API कुञ्जी-कोष्ठे स्थापयतु।',
          'अनुशंसितं प्रतिरूपम्: gemini-2.0-flash। ततः "संरक्षतु" एवं "सम्पर्कं परीक्षताम्" नुदतु।'
        ]
      }
    },
    {
      id: 'openai',
      name: {
        en: 'OpenAI (ChatGPT BYOK)',
        hi: 'OpenAI (ChatGPT अपनी कुंजी)',
        sa: 'OpenAI (ChatGPT स्वकुञ्जी)'
      },
      badge: {
        en: 'BYOK',
        hi: 'अपनी कुंजी',
        sa: 'स्वकुञ्जी'
      },
      needsKey: true,
      defaultBaseUrl: 'https://api.openai.com/v1',
      defaultModel: 'gpt-4o-mini',
      keyPlaceholder: 'sk-...',
      desc: {
        en: 'Direct browser access to your personal OpenAI API account (e.g., gpt-4o-mini).',
        hi: 'आपके निजी OpenAI API खाते (जैसे gpt-4o-mini) से सीधा सुरक्षित संपर्क।',
        sa: 'भवतः निजी OpenAI API खातेन (यथा gpt-4o-mini) साक्षात् सुरक्षितः सम्पर्कः।'
      },
      guide: {
        en: [
          'Visit https://platform.openai.com/api-keys and sign in to your OpenAI developer account.',
          'Click "+ Create new secret key", give it a name (e.g. "Shri Pratispardha"), and copy it.',
          'Paste the "sk-..." key below. It stays strictly inside your local browser storage.',
          'Recommended economical model: gpt-4o-mini. Click "Save" then "Test Connection".'
        ],
        hi: [
          'https://platform.openai.com/api-keys पर जाएँ और अपने OpenAI डेवलपर खाते में साइन इन करें।',
          '"+ Create new secret key" पर क्लिक करें, नाम दें और कुंजी कॉपी करें।',
          '"sk-..." से शुरू होने वाली कुंजी नीचे पेस्ट करें। यह केवल आपके ब्राउज़र में स्थानीय रूप से सुरक्षित रहती है।',
          'किफ़ायती अनुशंसित मॉडल: gpt-4o-mini। "सहेजें" और "कनेक्शन जाँचें" दबाएँ।'
        ],
        sa: [
          'https://platform.openai.com/api-keys गत्वा स्वकीये OpenAI खाते प्रवेशं करोतु।',
          '"+ Create new secret key" नुत्वा नाम दत्वा कुञ्जीम् अनुलिपतु।',
          '"sk-..." कुञ्जीम् अधः स्थापयतु। इयं केवलं भवतः ब्राउज़रे स्थानीयतया सुरक्षिता तिष्ठति।',
          'अनुशंसितं प्रतिरूपम्: gpt-4o-mini। "संरक्षतु" तथा "सम्पर्कं परीक्षताम्" नुदतु।'
        ]
      }
    },
    {
      id: 'anthropic',
      name: {
        en: 'Anthropic (Claude BYOK)',
        hi: 'Anthropic (Claude अपनी कुंजी)',
        sa: 'Anthropic (Claude स्वकुञ्जी)'
      },
      badge: {
        en: 'BYOK',
        hi: 'अपनी कुंजी',
        sa: 'स्वकुञ्जी'
      },
      needsKey: true,
      defaultBaseUrl: 'https://api.anthropic.com/v1',
      defaultModel: 'claude-3-5-haiku-latest',
      keyPlaceholder: 'sk-ant-...',
      desc: {
        en: 'Uses Anthropic Messages API directly with browser CORS header support.',
        hi: 'ब्राउज़र CORS हेडर समर्थन के साथ सीधा Anthropic Messages API उपयोग।',
        sa: 'ब्राउज़र-CORS समर्थनयुक्तः साक्षात् Anthropic Messages API उपयोगः।'
      },
      guide: {
        en: [
          'Open https://console.anthropic.com/settings/keys and sign in.',
          'Click "Create Key", copy the key starting with "sk-ant-...".',
          'Paste the key below. Note: Browser calls send Anthropic\'s required direct-browser header.',
          'Recommended fast model: claude-3-5-haiku-latest. Click "Save" and "Test Connection".'
        ],
        hi: [
          'https://console.anthropic.com/settings/keys खोलें और साइन इन करें।',
          '"Create Key" दबाएँ और "sk-ant-..." से शुरू होने वाली कुंजी कॉपी करें।',
          'कुंजी को नीचे पेस्ट करें। यह सीधे आपके ब्राउज़र से Anthropic API से जुड़ती है।',
          'अनुशंसित तीव्र मॉडल: claude-3-5-haiku-latest। "सहेजें" व "कनेक्शन जाँचें" दबाएँ।'
        ],
        sa: [
          'https://console.anthropic.com/settings/keys उद्घाट्य प्रवेशं करोतु।',
          '"Create Key" नुत्वा "sk-ant-..." कुञ्जीम् अनुलिपतु।',
          'अधः कुञ्जीं स्थापयतु। इयं साक्षात् भवतः ब्राउज़रतः Anthropic API सह युज्यते।',
          'अनुशंसितं प्रतिरूपम्: claude-3-5-haiku-latest। "संरक्षतु" तथा "सम्पर्कं परीक्षताम्" नुदतु।'
        ]
      }
    },
    {
      id: 'meta',
      name: {
        en: 'Meta AI (Llama via Groq / Together / OpenRouter)',
        hi: 'Meta AI (Llama — Groq / Together / OpenRouter)',
        sa: 'Meta AI (Llama — Groq / Together / OpenRouter)'
      },
      badge: {
        en: 'FAST · FREE TIER',
        hi: 'तीव्र · निःशुल्क स्तर',
        sa: 'तीव्रम् · निःशुल्कस्तरः'
      },
      needsKey: true,
      defaultBaseUrl: 'https://api.groq.com/openai/v1',
      defaultModel: 'llama-3.3-70b-versatile',
      keyPlaceholder: 'gsk_... / tog_... / sk-or-...',
      presets: [
        { label: 'Groq (Free Tier)', baseUrl: 'https://api.groq.com/openai/v1', model: 'llama-3.3-70b-versatile' },
        { label: 'Together AI', baseUrl: 'https://api.together.xyz/v1', model: 'meta-llama/Llama-3.3-70B-Instruct-Turbo' },
        { label: 'OpenRouter (Free Llama)', baseUrl: 'https://openrouter.ai/api/v1', model: 'meta-llama/llama-3.3-70b-instruct:free' }
      ],
      desc: {
        en: 'Run open-weights Meta Llama models rapidly via Groq, Together AI, or OpenRouter.',
        hi: 'Groq, Together AI या OpenRouter के माध्यम से तेज़ Meta Llama मॉडल चलाएँ।',
        sa: 'Groq, Together AI अथवा OpenRouter द्वारा तीव्रान् Meta Llama प्रतिरूपान् चालयतु।'
      },
      guide: {
        en: [
          'Pick a quick preset below: Groq (free fast tier at https://console.groq.com/keys), Together AI (https://api.together.xyz/settings/api-keys), or OpenRouter (https://openrouter.ai/keys).',
          'Create an account on your chosen host and generate an API key.',
          'Paste your key below. Groq keys start with "gsk_..."; OpenRouter keys start with "sk-or-...".',
          'Click "Save" and then "Test Connection".'
        ],
        hi: [
          'नीचे से एक विकल्प चुनें: Groq (निःशुल्क तीव्र स्तर: https://console.groq.com/keys), Together AI या OpenRouter (https://openrouter.ai/keys)।',
          'चुने गए पोर्टल पर खाता बनाकर API कुंजी बनाएँ।',
          'कुंजी नीचे पेस्ट करें। Groq कुंजी "gsk_..." और OpenRouter कुंजी "sk-or-..." से शुरू होती है।',
          '"सहेजें" और "कनेक्शन जाँचें" पर क्लिक करें।'
        ],
        sa: [
          'अधः विकल्पं चिनुत: Groq (निःशुल्कस्तरः https://console.groq.com/keys), Together AI अथवा OpenRouter (https://openrouter.ai/keys)।',
          'चिते स्थले खातं निर्माय API कुञ्जीम् उत्पादयतु।',
          'कुञ्जीम् अधः स्थापयतु। Groq कुञ्जी "gsk_..." तथा OpenRouter कुञ्जी "sk-or-..." इति आरभ्यते।',
          '"संरक्षतु" तथा "सम्पर्कं परीक्षताम्" नुदतु।'
        ]
      }
    },
    {
      id: 'custom',
      name: {
        en: 'Custom AI (OpenAI-Compatible Endpoint)',
        hi: 'कस्टम AI (OpenAI-संगत एंडपॉइंट)',
        sa: 'स्वकीयम् AI (OpenAI-संगतं स्थानम्)'
      },
      badge: {
        en: 'LOCAL / CLOUD',
        hi: 'लोकल / क्लाउड',
        sa: 'स्थानीयम् / क्लाउड्'
      },
      needsKey: false,
      defaultBaseUrl: 'http://localhost:11434/v1',
      defaultModel: 'llama3.2',
      keyPlaceholder: 'Optional API key (leave blank for local Ollama)',
      desc: {
        en: 'Connect to Ollama, LM Studio, vLLM, DeepSeek, Mistral, or any OpenAI-compatible /chat/completions API.',
        hi: 'Ollama, LM Studio, vLLM, DeepSeek, Mistral या किसी भी OpenAI-संगत API से जुड़ें।',
        sa: 'Ollama, LM Studio, vLLM, DeepSeek, Mistral वा कस्मादपि OpenAI-संगतात् API तः युज्यताम्।'
      },
      guide: {
        en: [
          'Enter any OpenAI-compatible Base URL (e.g., https://api.deepseek.com/v1, https://api.mistral.ai/v1, or local http://localhost:11434/v1 for Ollama).',
          'Enter the exact Model ID supported by that endpoint (e.g., llama3.2, mistral-small-latest, deepseek-chat).',
          'Add your API key if required (leave blank for local Ollama / LM Studio with CORS enabled).',
          'Click "Save" and then "Test Connection".'
        ],
        hi: [
          'कोई भी OpenAI-संगत Base URL दर्ज करें (उदा. https://api.deepseek.com/v1 या लोकल Ollama हेतु http://localhost:11434/v1)।',
          'उस सेवा द्वारा समर्थित सही Model ID लिखें (उदा. llama3.2, mistral-small-latest)।',
          'आवश्यक हो तो API कुंजी भरें (लोकल Ollama हेतु खाली छोड़ सकते हैं)।',
          '"सहेजें" और "कनेक्शन जाँचें" दबाएँ।'
        ],
        sa: [
          'किमपि OpenAI-संगतं Base URL लिखतु (उदा. https://api.deepseek.com/v1 अथवा स्थानीय-Ollama कृते http://localhost:11434/v1)।',
          'समुचितं Model ID लिखतु (उदा. llama3.2, mistral-small-latest)।',
          'आवश्यकत्वे API कुञ्जीं पूरयतु (स्थानीय-Ollama कृते रिक्तं त्यक्तुं शक्यते)।',
          '"संरक्षतु" तथा "सम्पर्कं परीक्षताम्" नुदतु।'
        ]
      }
    }
  ];

  function defaultConfig() {
    const providerSettings = {};
    PROVIDERS.forEach((p) => {
      providerSettings[p.id] = {
        apiKey: '',
        baseUrl: p.defaultBaseUrl,
        model: p.defaultModel
      };
    });
    return {
      activeProvider: 'pollinations',
      providers: providerSettings
    };
  }

  function loadSettings() {
    const base = defaultConfig();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return base;
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        if (parsed.activeProvider && PROVIDERS.some((p) => p.id === parsed.activeProvider)) {
          base.activeProvider = parsed.activeProvider;
        }
        if (parsed.providers && typeof parsed.providers === 'object') {
          PROVIDERS.forEach((p) => {
            const saved = parsed.providers[p.id];
            if (saved && typeof saved === 'object') {
              base.providers[p.id] = {
                apiKey: typeof saved.apiKey === 'string' ? saved.apiKey.trim() : '',
                baseUrl: (typeof saved.baseUrl === 'string' && saved.baseUrl.trim()) ? saved.baseUrl.trim() : p.defaultBaseUrl,
                model: (typeof saved.model === 'string' && saved.model.trim()) ? saved.model.trim() : p.defaultModel
              };
            }
          });
        }
      }
    } catch (_) {}
    return base;
  }

  function saveSettings(cfg) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cfg));
    } catch (_) {}
  }

  function resetToFreeDefault() {
    const cfg = loadSettings();
    cfg.activeProvider = 'pollinations';
    saveSettings(cfg);
    return cfg;
  }

  function getActiveProviderInfo() {
    const cfg = loadSettings();
    const meta = PROVIDERS.find((p) => p.id === cfg.activeProvider) || PROVIDERS[0];
    return { meta, creds: cfg.providers[meta.id] || { apiKey: '', baseUrl: meta.defaultBaseUrl, model: meta.defaultModel } };
  }

  function normalizeBaseUrl(raw) {
    return String(raw || '').trim().replace(/\/+$/, '');
  }

  async function fetchWithTimeout(url, options, timeoutMs) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), timeoutMs || 22000);
    try {
      return await fetch(url, { ...options, signal: ctrl.signal });
    } finally {
      clearTimeout(timer);
    }
  }

  async function askAI(prompt, opts) {
    const options = opts || {};
    const cfg = loadSettings();
    const providerId = options.providerId || cfg.activeProvider;
    const meta = PROVIDERS.find((p) => p.id === providerId) || PROVIDERS[0];
    const creds = (options.creds) || cfg.providers[providerId] || {
      apiKey: '',
      baseUrl: meta.defaultBaseUrl,
      model: meta.defaultModel
    };
    const systemPrompt = options.systemPrompt || 'You are a concise, accurate competitive exam tutor (UPSC, State PSC, UGC NET). Answer cleanly in the language requested.';

    if (typeof navigator !== 'undefined' && navigator.onLine === false && !(creds.baseUrl || '').includes('localhost')) {
      throw new Error('OFFLINE');
    }

    const t0 = Date.now();

    if (providerId === 'pollinations') {
      const fullPrompt = `${systemPrompt}\n\n${prompt}`;
      const base = normalizeBaseUrl(creds.baseUrl || meta.defaultBaseUrl);
      const url = `${base}/${encodeURIComponent(fullPrompt)}?model=${encodeURIComponent(creds.model || 'openai')}`;
      const res = await fetchWithTimeout(url, { method: 'GET' }, 25000);
      if (!res.ok) {
        if (res.status === 429) throw new Error('RATE_LIMITED');
        throw new Error(`HTTP_${res.status}`);
      }
      const text = (await res.text()).trim();
      if (!text) throw new Error('EMPTY_RESPONSE');
      return { text, provider: meta.id, model: creds.model || 'openai', ms: Date.now() - t0 };
    }

    if (providerId === 'gemini') {
      if (!creds.apiKey) throw new Error('MISSING_KEY');
      const base = normalizeBaseUrl(creds.baseUrl || meta.defaultBaseUrl);
      const model = creds.model || meta.defaultModel;
      const url = `${base}/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(creds.apiKey)}`;
      const res = await fetchWithTimeout(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemPrompt }] },
          contents: [{ role: 'user', parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.35, maxOutputTokens: 700 }
        })
      }, 25000);
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error((data.error && data.error.message) || `HTTP_${res.status}`);
      const text = data.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('').trim();
      if (!text) throw new Error('EMPTY_RESPONSE');
      return { text, provider: meta.id, model, ms: Date.now() - t0 };
    }

    if (providerId === 'anthropic') {
      if (!creds.apiKey) throw new Error('MISSING_KEY');
      const base = normalizeBaseUrl(creds.baseUrl || meta.defaultBaseUrl);
      const model = creds.model || meta.defaultModel;
      const res = await fetchWithTimeout(`${base}/messages`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': creds.apiKey,
          'anthropic-version': '2023-06-01',
          'anthropic-dangerous-direct-browser-access': 'true'
        },
        body: JSON.stringify({
          model,
          max_tokens: 700,
          system: systemPrompt,
          messages: [{ role: 'user', content: prompt }]
        })
      }, 25000);
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error((data.error && data.error.message) || `HTTP_${res.status}`);
      const text = (data.content || []).map((b) => b.text || '').join('').trim();
      if (!text) throw new Error('EMPTY_RESPONSE');
      return { text, provider: meta.id, model, ms: Date.now() - t0 };
    }

    // OpenAI / Meta (Groq/Together/OpenRouter) / Custom (OpenAI-compatible)
    if (meta.needsKey && !creds.apiKey) throw new Error('MISSING_KEY');
    const base = normalizeBaseUrl(creds.baseUrl || meta.defaultBaseUrl);
    const model = creds.model || meta.defaultModel;
    const headers = { 'Content-Type': 'application/json' };
    if (creds.apiKey) headers.Authorization = `Bearer ${creds.apiKey}`;
    if (base.includes('openrouter.ai')) {
      headers['HTTP-Referer'] = window.location.href;
      headers['X-Title'] = 'Shri Pratispardha';
    }
    const res = await fetchWithTimeout(`${base}/chat/completions`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        model,
        temperature: 0.35,
        max_tokens: 700,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: prompt }
        ]
      })
    }, 25000);
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error((data.error && data.error.message) || `HTTP_${res.status}`);
    const text = data.choices?.[0]?.message?.content?.trim();
    if (!text) throw new Error('EMPTY_RESPONSE');
    return { text, provider: meta.id, model, ms: Date.now() - t0 };
  }

  async function testConnection(providerId, creds) {
    return askAI('Reply with strictly: OK', {
      providerId,
      creds,
      systemPrompt: 'Health check. Respond briefly with OK.'
    });
  }

  return {
    PROVIDERS,
    loadSettings,
    saveSettings,
    resetToFreeDefault,
    getActiveProviderInfo,
    askAI,
    testConnection
  };
})();
