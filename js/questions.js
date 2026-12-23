/*
 * Shriradhakrishnasharnam Informatics — Shri Software Ecosystem
 * Copyright (C) 2026 B. R. Shriradhakrishnasharnam / Shriradhakrishnasharnam Informatics
 *
 * SPDX-License-Identifier: AGPL-3.0-or-later
 * See LICENSE for full AGPLv3 terms and NOTICE for trademark & commercial licensing.
 */

window.SRK_EXAM_CATEGORIES = [
  'UPSC',
  'State PSC',
  'Assistant Professor / UGC-NET / SET',
  'SSC',
  'Railways (RRB)',
  'Banking',
  'Teaching & Other Exams'
];

window.SRK_EXAM_SUBJECTS = {
  'UPSC': ['General Studies', 'CSAT / Reasoning', 'Social Science', 'Science'],
  'State PSC': ['State GK', 'General Studies', 'Social Science', 'Science'],
  'Assistant Professor / UGC-NET / SET': [
    'Sanskrit',
    'Hindi',
    'English',
    'Science',
    'Social Science',
    'Psychology',
    'Mathematics',
    'Teaching & Research Aptitude'
  ],
  'SSC': ['Mathematics', 'CSAT / Reasoning', 'English', 'General Studies'],
  'Railways (RRB)': ['Science', 'Mathematics', 'General Studies', 'CSAT / Reasoning'],
  'Banking': ['Mathematics', 'CSAT / Reasoning', 'Banking & Financial Awareness', 'Computer Knowledge'],
  'Teaching & Other Exams': ['Child Development & Pedagogy', 'Science', 'Mathematics', 'General Studies']
};

window.SRK_STARTER_PACK_ID = '__starter__';

window.SRK_STARTER_QUESTIONS = [
  // ==================== UPSC (10) ====================
  {
    id: 'upsc-01',
    exam: 'UPSC',
    subject: 'General Studies',
    topic: 'Indian Polity',
    difficulty: 'medium',
    lang: 'en',
    question: {
      en: 'Under which Article of the Constitution of India is the Finance Commission constituted every five years by the President?',
      hi: 'भारत के संविधान के किस अनुच्छेद के अंतर्गत राष्ट्रपति द्वारा प्रत्येक पाँच वर्ष में वित्त आयोग का गठन किया जाता है?',
      sa: 'भारतीयसंविधानस्य कस्मिन् अनुच्छेदे राष्ट्रपतिना प्रतिपञ्चवर्षं वित्त-आयोगस्य गठनं क्रियते?'
    },
    options: {
      en: ['Article 263', 'Article 280', 'Article 312', 'Article 324'],
      hi: ['अनुच्छेद 263', 'अनुच्छेद 280', 'अनुच्छेद 312', 'अनुच्छेद 324'],
      sa: ['अनुच्छेदः २६३', 'अनुच्छेदः २८०', 'अनुच्छेदः ३१२', 'अनुच्छेदः ३२४']
    },
    answerIndex: 1,
    explanation: {
      en: 'Article 280 empowers the President of India to constitute a Finance Commission every fifth year (or earlier) to recommend the distribution of net tax proceeds between the Union and the States.',
      hi: 'अनुच्छेद 280 राष्ट्रपति को संघ और राज्यों के बीच करों के शुद्ध आगम के वितरण की संस्तुति हेतु प्रत्येक पाँचवें वर्ष वित्त आयोग गठित करने की शक्ति देता है।',
      sa: 'अनुच्छेदः २८० संघ-राज्ययोः मध्ये कर-विभाजनस्य संस्तुत्यर्थं प्रतिपञ्चवर्षं वित्त-आयोगस्य गठनस्य अधिकारं राष्ट्रपतये ददाति।'
    }
  },
  {
    id: 'upsc-02',
    exam: 'UPSC',
    subject: 'General Studies',
    topic: 'Modern History',
    difficulty: 'medium',
    lang: 'en',
    question: 'Which Act formally introduced the system of "Dyarchy" (dual government) in the provinces of British India?',
    options: ['Indian Councils Act, 1909', 'Government of India Act, 1919', 'Government of India Act, 1935', 'Indian Independence Act, 1947'],
    answerIndex: 1,
    explanation: 'The Government of India Act, 1919 (Montagu–Chelmsford Reforms) introduced Dyarchy in the provinces, dividing provincial subjects into "Transferred" and "Reserved" lists.'
  },
  {
    id: 'upsc-03',
    exam: 'UPSC',
    subject: 'General Studies',
    topic: 'Environment & Ecology',
    difficulty: 'easy',
    lang: 'en',
    question: 'The Ramsar Convention (1971) is an international treaty dedicated to the conservation and sustainable use of:',
    options: ['Coral reefs', 'Wetlands', 'Tropical rainforests', 'Migratory desert fauna'],
    answerIndex: 1,
    explanation: 'Signed in Ramsar, Iran in 1971, the Ramsar Convention provides a global framework for the conservation and wise use of wetlands and their resources.'
  },
  {
    id: 'upsc-04',
    exam: 'UPSC',
    subject: 'General Studies',
    topic: 'Indian Economy',
    difficulty: 'medium',
    lang: 'en',
    question: 'In macroeconomics, the Cash Reserve Ratio (CRR) refers to the share of a commercial bank’s Net Demand and Time Liabilities (NDTL) that must be kept:',
    options: ['As gold reserves in its own vault', 'In the form of cash exclusively with the Reserve Bank of India', 'As equity shares in public sector banks', 'With the Ministry of Finance'],
    answerIndex: 1,
    explanation: 'CRR is the mandatory percentage of NDTL that scheduled commercial banks must park as liquid cash balances with the RBI to control liquidity and inflation.'
  },
  {
    id: 'upsc-05',
    exam: 'UPSC',
    subject: 'General Studies',
    topic: 'Geography',
    difficulty: 'medium',
    lang: 'en',
    question: 'Which of the following Indian rivers flows westward through a rift valley between the Vindhya and Satpura ranges?',
    options: ['Mahanadi', 'Godavari', 'Narmada', 'Cauvery'],
    answerIndex: 2,
    explanation: 'The Narmada originates at Amarkantak Plateau and flows westward into the Arabian Sea through a structural rift valley between the Vindhya (north) and Satpura (south) ranges.'
  },
  {
    id: 'upsc-06',
    exam: 'UPSC',
    subject: 'General Studies',
    topic: 'EPFO / Labour Law',
    difficulty: 'hard',
    lang: 'en',
    question: 'Under the Employees’ Provident Funds and Miscellaneous Provisions Act, 1952, which authority administers the EPF, EPS, and EDLI schemes?',
    options: ['ESI Corporation', 'Central Board of Trustees (EPFO)', 'National Pension System Trust', 'Labour Welfare Commission'],
    answerIndex: 1,
    explanation: 'The Central Board of Trustees (CBT), a tripartite body chaired by the Union Minister of Labour and Employment, administers the EPF, EPS, and EDLI schemes through EPFO.'
  },
  {
    id: 'upsc-07',
    exam: 'UPSC',
    subject: 'General Studies',
    topic: 'CDS / Polity',
    difficulty: 'easy',
    lang: 'en',
    question: 'Which Constitutional Amendment Act added the words "Socialist", "Secular", and "Integrity" to the Preamble of the Constitution of India?',
    options: ['24th Amendment Act, 1971', '42nd Amendment Act, 1976', '44th Amendment Act, 1978', '52nd Amendment Act, 1985'],
    answerIndex: 1,
    explanation: 'The 42nd Constitutional Amendment Act, 1976 added the three words "Socialist", "Secular", and "Integrity" to the Preamble.'
  },
  {
    id: 'upsc-08',
    exam: 'UPSC',
    subject: 'General Studies',
    topic: 'Ancient History',
    difficulty: 'medium',
    lang: 'en',
    question: 'The famous rock-cut Kailasanatha Temple (Cave 16) at Ellora was built under the patronage of which Rashtrakuta ruler?',
    options: ['Dantidurga', 'Krishna I', 'Amoghavarsha I', 'Govinda III'],
    answerIndex: 1,
    explanation: 'Rashtrakuta king Krishna I (8th century CE) commissioned the monolithic rock-cut Kailasanatha Temple at Ellora, Maharashtra.'
  },
  {
    id: 'upsc-09',
    exam: 'UPSC',
    subject: 'CSAT / Reasoning',
    topic: 'Number System',
    difficulty: 'medium',
    lang: 'en',
    question: 'What is the unit digit of 7^105?',
    options: ['1', '3', '7', '9'],
    answerIndex: 2,
    explanation: 'The cyclicity of the unit digit of powers of 7 is 4 (7, 9, 3, 1). Since 105 = 4 × 26 + 1, the unit digit of 7^105 equals 7^1 = 7.'
  },
  {
    id: 'upsc-10',
    exam: 'UPSC',
    subject: 'CSAT / Reasoning',
    topic: 'Percentages',
    difficulty: 'easy',
    lang: 'en',
    question: 'If the price of a book is first increased by 20% and then decreased by 20%, what is the net percentage change in price?',
    options: ['0% (No change)', '4% decrease', '4% increase', '2% decrease'],
    answerIndex: 1,
    explanation: 'Net change = +20 - 20 + (20 × -20)/100 = -4%, i.e., a net decrease of 4%.'
  },

  // ==================== STATE PSC (8) ====================
  {
    id: 'psc-01',
    exam: 'State PSC',
    subject: 'State GK',
    topic: 'BPSC / Bihar History',
    difficulty: 'easy',
    lang: 'hi',
    question: {
      en: 'At which place did Mahatma Gandhi launch the Champaran Satyagraha in 1917, his first major civil disobedience campaign in India?',
      hi: 'महात्मा गांधी ने 1917 में भारत में अपना पहला प्रमुख सत्याग्रह ‘चंपारण सत्याग्रह’ किस राज्य में प्रारंभ किया था?',
      sa: 'महात्मा गान्धी १९१७ तमे वर्षे ‘चम्पारण-सत्याग्रहम्’ कस्मिन् राज्ये आरब्धवान्?'
    },
    options: {
      en: ['Gujarat', 'Bihar', 'Uttar Pradesh', 'Maharashtra'],
      hi: ['गुजरात', 'बिहार', 'उत्तर प्रदेश', 'महाराष्ट्र'],
      sa: ['गुजरातम्', 'बिहारः', 'उत्तरप्रदेशः', 'महाराष्ट्रम्']
    },
    answerIndex: 1,
    explanation: {
      en: 'On the invitation of Raj Kumar Shukla, Mahatma Gandhi arrived in Champaran (Bihar) in 1917 to address the grievances of indigo farmers under the tinkathia system.',
      hi: 'राजकुमार शुक्ल के निमंत्रण पर गांधीजी 1917 में तिनकठिया पद्धति के विरुद्ध नील किसानों के समर्थन में चंपारण (बिहार) पहुँचे थे।',
      sa: 'राजकुमारशुक्लस्य निमन्त्रणेन गान्धीमहोदयः १९१७ तमे वर्षे बिहारस्य चम्पारणे नीलकृषकाणां समर्थनार्थं गतवान्।'
    }
  },
  {
    id: 'psc-02',
    exam: 'State PSC',
    subject: 'State GK',
    topic: 'UPPSC / Uttar Pradesh GK',
    difficulty: 'easy',
    lang: 'hi',
    question: 'उत्तर प्रदेश राज्य का राजकीय पक्षी निम्नलिखित में से कौन-सा है?',
    options: ['मोर', 'सारस क्रेन', 'गौरैया', 'नीलकंठ'],
    answerIndex: 1,
    explanation: 'सारस क्रेन (Sarus Crane) उत्तर प्रदेश का राजकीय पक्षी है, बारहसिंगा राजकीय पशु और पलाश राजकीय पुष्प है।'
  },
  {
    id: 'psc-03',
    exam: 'State PSC',
    subject: 'State GK',
    topic: 'RPSC / Rajasthan Geography',
    difficulty: 'medium',
    lang: 'hi',
    question: 'अरावली पर्वत श्रृंखला की सर्वोच्च चोटी ‘गुरु शिखर’ राजस्थान के किस ज़िले में स्थित है?',
    options: ['उदयपुर', 'सिरोही (माउंट आबू)', 'अजमेर', 'अलवर'],
    answerIndex: 1,
    explanation: 'गुरु शिखर (ऊँचाई लगभग 1,722 मीटर) सिरोही ज़िले के माउंट आबू में स्थित है और यह अरावली पर्वतमाला की सबसे ऊँची चोटी है।'
  },
  {
    id: 'psc-04',
    exam: 'State PSC',
    subject: 'State GK',
    topic: 'MPPSC / Madhya Pradesh GK',
    difficulty: 'medium',
    lang: 'hi',
    question: 'विश्व प्रसिद्ध भीमबेटका शैल आश्रय (Rock Shelters) मध्य प्रदेश के किस ज़िले में स्थित हैं?',
    options: ['सागर', 'रायसेन', 'विदिशा', 'छतरपुर'],
    answerIndex: 1,
    explanation: 'भीमबेटका के प्रागैतिहासिक शैल आश्रय रायसेन ज़िले में स्थित हैं और ये यूनेस्को विश्व धरोहर स्थल हैं।'
  },
  {
    id: 'psc-05',
    exam: 'State PSC',
    subject: 'State GK',
    topic: 'UKPSC / Uttarakhand GK',
    difficulty: 'easy',
    lang: 'hi',
    question: 'भारत का पहला राष्ट्रीय उद्यान ‘जिम कॉर्बेट राष्ट्रीय उद्यान’ (पूर्व नाम: हैली नेशनल पार्क) किस वर्ष स्थापित किया गया था?',
    options: ['1928', '1936', '1947', '1954'],
    answerIndex: 1,
    explanation: 'जिम कॉर्बेट राष्ट्रीय उद्यान की स्थापना 1936 में हैली नेशनल पार्क के रूप में उत्तराखंड में की गई थी।'
  },
  {
    id: 'psc-06',
    exam: 'State PSC',
    subject: 'General Studies',
    topic: 'Indian Polity',
    difficulty: 'medium',
    lang: 'en',
    question: 'The Panchayati Raj system in India received constitutional status through which Amendment Act?',
    options: ['71st Amendment Act', '73rd Amendment Act', '74th Amendment Act', '86th Amendment Act'],
    answerIndex: 1,
    explanation: 'The 73rd Constitutional Amendment Act, 1992 added Part IX and the Eleventh Schedule to provide constitutional status to Panchayati Raj institutions.'
  },
  {
    id: 'psc-07',
    exam: 'State PSC',
    subject: 'General Studies',
    topic: 'Indian History',
    difficulty: 'medium',
    lang: 'en',
    question: 'Who among the following presided over the First Buddhist Council held at Rajagriha?',
    options: ['Sabbakami', 'Mahakasyapa', 'Moggaliputta Tissa', 'Vasumitra'],
    answerIndex: 1,
    explanation: 'The First Buddhist Council (around 483 BCE at Saptaparni Cave, Rajagriha) was presided over by Mahakasyapa under the patronage of King Ajatashatru.'
  },
  {
    id: 'psc-08',
    exam: 'State PSC',
    subject: 'State GK',
    topic: 'BPSC / Bihar Geography',
    difficulty: 'medium',
    lang: 'hi',
    question: 'निम्नलिखित में से कौन-सी नदी बिहार में गंगा से बाएँ (उत्तर) किनारे से नहीं मिलती?',
    options: ['कोसी', 'गंडक', 'सोन', 'घाघरा'],
    answerIndex: 2,
    explanation: 'सोन नदी दक्षिण (दाएँ) किनारे से पटना के समीप गंगा में मिलती है, जबकि घाघरा, गंडक और कोसी उत्तर (बाएँ) किनारे से मिलती हैं।'
  },

  // ==================== ASSISTANT PROFESSOR / UGC-NET / SET — SANSKRIT (3) ====================
  {
    id: 'net-sa-01',
    exam: 'Assistant Professor / UGC-NET / SET',
    subject: 'Sanskrit',
    topic: 'व्याकरणम् (पाणिनिः)',
    difficulty: 'easy',
    lang: 'sa',
    question: {
      sa: 'महर्षिपाणिनिविरचिते ‘अष्टाध्याय्यां’ आहत्य कति अध्यायाः कति च पादाः सन्ति?',
      hi: 'महर्षि पाणिनि विरचित ‘अष्टाध्यायी’ में कुल कितने अध्याय और कितने पाद हैं?',
      en: 'How many chapters (Adhyayas) and quarters (Padas) are there in Panini’s Ashtadhyayi?'
    },
    options: {
      sa: ['सप्त अध्यायाः २८ पादाः', 'अष्ट अध्यायाः ३२ पादाः', 'नव अध्यायाः ३६ पादाः', 'षट् अध्यायाः २४ पादाः'],
      hi: ['7 अध्याय, 28 पाद', '8 अध्याय, 32 पाद', '9 अध्याय, 36 पाद', '6 अध्याय, 24 पाद'],
      en: ['7 chapters, 28 padas', '8 chapters, 32 padas', '9 chapters, 36 padas', '6 chapters, 24 padas']
    },
    answerIndex: 1,
    explanation: {
      sa: 'अष्टाध्याय्याम् अष्ट अध्यायाः सन्ति। प्रत्येकस्मिन् अध्याये चत्वारः पादाः सन्ति; अतः आहत्य द्वात्रिंशत् (३२) पादाः सन्ति।',
      hi: 'अष्टाध्यायी में 8 अध्याय हैं और प्रत्येक अध्याय में 4 पाद हैं; अतः कुल 32 पाद हैं।',
      en: 'The Ashtadhyayi consists of 8 chapters (Adhyayas), each divided into 4 quarters (Padas), totaling 32 Padas.'
    }
  },
  {
    id: 'net-sa-02',
    exam: 'Assistant Professor / UGC-NET / SET',
    subject: 'Sanskrit',
    topic: 'काव्यशास्त्रम्',
    difficulty: 'medium',
    lang: 'sa',
    question: {
      sa: '‘वाक्यं रसात्मकं काव्यम्’ इति काव्यलक्षणं कस्य आचार्यस्य वर्तते?',
      hi: '“वाक्यं रसात्मकं काव्यम्” यह काव्य-लक्षण किस आचार्य का है?',
      en: 'Which classical Sanskrit poetician defined poetry as “Vakyam Rasatmakam Kavyam”?'
    },
    options: {
      sa: ['आचार्यमम्मटस्य', 'आचार्यविश्वनाथस्य', 'आचार्यभामहस्य', 'आचार्यदण्डिनः'],
      hi: ['आचार्य मम्मट', 'आचार्य विश्वनाथ', 'आचार्य भामह', 'आचार्य दण्डी'],
      en: ['Acharya Mammata', 'Acharya Vishwanatha', 'Acharya Bhamaha', 'Acharya Dandin']
    },
    answerIndex: 1,
    explanation: {
      sa: 'साहित्यदर्पणकारः आचार्यविश्वनाथः ‘वाक्यं रसात्मकं काव्यम्’ इति रसप्रधानं काव्यलक्षणं प्रदत्तवान्।',
      hi: '‘साहित्यदर्पण’ के रचयिता आचार्य विश्वनाथ ने रसप्रधान काव्यलक्षण “वाक्यं रसात्मकं काव्यम्” प्रस्तुत किया।',
      en: 'Acharya Vishwanatha, author of Sahityadarpana, defined poetry as a sentence whose soul is rasa (aesthetic essence).'
    }
  },
  {
    id: 'net-sa-03',
    exam: 'Assistant Professor / UGC-NET / SET',
    subject: 'Sanskrit',
    topic: 'वैदिक-साहित्यम्',
    difficulty: 'medium',
    lang: 'sa',
    question: {
      sa: 'ऋग्वेदे कति मण्डलानि सन्ति?',
      hi: 'ऋग्वेद में कुल कितने मण्डल हैं?',
      en: 'How many Mandalas (books) are there in the Rigveda Samhita?'
    },
    options: {
      sa: ['अष्ट मण्डलानि', 'दश मण्डलानि', 'द्वादश मण्डलानि', 'सप्त मण्डलानि'],
      hi: ['8 मण्डल', '10 मण्डल', '12 मण्डल', '7 मण्डल'],
      en: ['8 Mandalas', '10 Mandalas', '12 Mandalas', '7 Mandalas']
    },
    answerIndex: 1,
    explanation: {
      sa: 'ऋग्वेदसंहितायां दश मण्डलानि, १०२८ सूक्तानि (वालखिल्यसहितम्) सन्ति।',
      hi: 'ऋग्वेद संहिता में 10 मण्डल और 1028 सूक्त (वालखिल्य सहित) हैं।',
      en: 'The Rigveda Samhita is organized into 10 Mandalas containing 1,028 hymns (Suktas).'
    }
  },

  // ==================== ASSISTANT PROFESSOR / UGC-NET / SET — HINDI (3) ====================
  {
    id: 'net-hi-01',
    exam: 'Assistant Professor / UGC-NET / SET',
    subject: 'Hindi',
    topic: 'हिन्दी साहित्य का इतिहास',
    difficulty: 'easy',
    lang: 'hi',
    question: 'आचार्य रामचन्द्र शुक्ल ने हिन्दी साहित्य के प्रथम काल (संवत् 1050–1375) को क्या नाम दिया?',
    options: ['आदिकाल', 'वीरगाथा काल', 'सिद्ध-सामन्त काल', 'चारण काल'],
    answerIndex: 1,
    explanation: 'आचार्य रामचन्द्र शुक्ल ने अपने इतिहास ग्रंथ ‘हिन्दी साहित्य का इतिहास’ (1929) में संवत् 1050–1375 को ‘वीरगाथा काल’ कहा।'
  },
  {
    id: 'net-hi-02',
    exam: 'Assistant Professor / UGC-NET / SET',
    subject: 'Hindi',
    topic: 'काव्य एवं महाकाव्य',
    difficulty: 'medium',
    lang: 'hi',
    question: 'जयशंकर प्रसाद कृत महाकाव्य ‘कामायनी’ में कुल कितने सर्ग हैं?',
    options: ['बारह', 'पंद्रह', 'सत्रह', 'अठारह'],
    answerIndex: 1,
    explanation: '‘कामायनी’ (1935) में कुल 15 सर्ग हैं — चिंता से प्रारंभ होकर आनंद सर्ग पर समाप्त।'
  },
  {
    id: 'net-hi-03',
    exam: 'Assistant Professor / UGC-NET / SET',
    subject: 'Hindi',
    topic: 'हिन्दी व्याकरण एवं भाषाविज्ञान',
    difficulty: 'medium',
    lang: 'hi',
    question: '‘अष्टछाप’ के कवियों में सबसे प्रमुख और ‘वात्सल्य रस के सम्राट’ किसे माना जाता है?',
    options: ['नन्ददास', 'सूरदास', 'परमानन्ददास', 'कुम्भनदास'],
    answerIndex: 1,
    explanation: 'पुष्टिमार्ग की भक्ति परंपरा में अष्टछाप के प्रमुख कवि सूरदास को ‘वात्सल्य एवं शृंगार रस का सम्राट’ कहा जाता है।'
  },

  // ==================== ASSISTANT PROFESSOR / UGC-NET / SET — ENGLISH (3) ====================
  {
    id: 'net-en-01',
    exam: 'Assistant Professor / UGC-NET / SET',
    subject: 'English',
    topic: 'Literary Criticism',
    difficulty: 'medium',
    lang: 'en',
    question: 'Who coined the critical term "Objective Correlative" in his 1919 essay on Hamlet?',
    options: ['I. A. Richards', 'T. S. Eliot', 'F. R. Leavis', 'Cleanth Brooks'],
    answerIndex: 1,
    explanation: 'T. S. Eliot introduced "Objective Correlative" in his essay "Hamlet and His Problems" (1919) to describe a set of objects, situation, or chain of events formulaic for a particular emotion.'
  },
  {
    id: 'net-en-02',
    exam: 'Assistant Professor / UGC-NET / SET',
    subject: 'English',
    topic: 'Romantic Poetry',
    difficulty: 'easy',
    lang: 'en',
    question: 'The collection "Lyrical Ballads" (1798), which inaugurated the English Romantic Movement, was jointly published by:',
    options: ['Keats and Shelley', 'Wordsworth and Coleridge', 'Byron and Scott', 'Blake and Wordsworth'],
    answerIndex: 1,
    explanation: 'William Wordsworth and Samuel Taylor Coleridge jointly published Lyrical Ballads in 1798; Wordsworth later added the famous Preface in 1800.'
  },
  {
    id: 'net-en-03',
    exam: 'Assistant Professor / UGC-NET / SET',
    subject: 'English',
    topic: 'Grammar & Linguistics',
    difficulty: 'medium',
    lang: 'en',
    question: 'Identify the figure of speech in the line: "The pen is mightier than the sword."',
    options: ['Simile', 'Metonymy', 'Oxymoron', 'Apostrophe'],
    answerIndex: 1,
    explanation: 'Metonymy substitutes the name of a closely associated attribute or object ("pen" for writing/ideas, "sword" for warfare) for the concept itself.'
  },

  // ==================== ASSISTANT PROFESSOR / UGC-NET / SET — SCIENCE (3) ====================
  {
    id: 'net-sci-01',
    exam: 'Assistant Professor / UGC-NET / SET',
    subject: 'Science',
    topic: 'Physics',
    difficulty: 'medium',
    lang: 'en',
    question: 'According to Heisenberg’s Uncertainty Principle, which pair of canonically conjugate observables cannot both be measured simultaneously with arbitrary precision?',
    options: ['Mass and charge', 'Position and linear momentum', 'Velocity and wavelength of light in vacuum', 'Temperature and volume'],
    answerIndex: 1,
    explanation: 'Heisenberg’s Uncertainty Principle states that Δx · Δp ≥ ħ / 2, placing a fundamental quantum limit on simultaneously measuring position and momentum.'
  },
  {
    id: 'net-sci-02',
    exam: 'Assistant Professor / UGC-NET / SET',
    subject: 'Science',
    topic: 'Chemistry',
    difficulty: 'easy',
    lang: 'en',
    question: 'At 25 °C (298 K), what is the pH of a neutral aqueous solution?',
    options: ['0', '5.5', '7.0', '14.0'],
    answerIndex: 2,
    explanation: 'At 25 °C, Kw = 1.0 × 10⁻¹⁴, so [H⁺] = [OH⁻] = 1.0 × 10⁻⁷ M, giving pH = -log₁₀(10⁻⁷) = 7.0.'
  },
  {
    id: 'net-sci-03',
    exam: 'Assistant Professor / UGC-NET / SET',
    subject: 'Science',
    topic: 'Biology',
    difficulty: 'medium',
    lang: 'en',
    question: 'During cellular respiration, the Krebs cycle (citric acid cycle) takes place in which cellular compartment of eukaryotes?',
    options: ['Cytoplasm', 'Mitochondrial matrix', 'Rough endoplasmic reticulum', 'Nucleolus'],
    answerIndex: 1,
    explanation: 'In eukaryotic cells, pyruvate is oxidized and enters the Krebs cycle inside the mitochondrial matrix, producing NADH, FADH₂, and GTP/ATP.'
  },

  // ==================== ASSISTANT PROFESSOR / UGC-NET / SET — SOCIAL SCIENCE (3) ====================
  {
    id: 'net-ss-01',
    exam: 'Assistant Professor / UGC-NET / SET',
    subject: 'Social Science',
    topic: 'Sociology',
    difficulty: 'medium',
    lang: 'en',
    question: 'Who coined the term "Sanskritization" to explain upward social mobility among lower castes in India?',
    options: ['G. S. Ghurye', 'M. N. Srinivas', 'André Béteille', 'Yogendra Singh'],
    answerIndex: 1,
    explanation: 'M. N. Srinivas introduced "Sanskritization" in his 1952 study of the Coorgs of South India to describe the process by which a caste adopts the customs and rituals of higher castes.'
  },
  {
    id: 'net-ss-02',
    exam: 'Assistant Professor / UGC-NET / SET',
    subject: 'Social Science',
    topic: 'Economics',
    difficulty: 'medium',
    lang: 'en',
    question: 'In microeconomics, a "Giffen good" is characterized by which unusual property?',
    options: ['Zero income elasticity', 'An upward-sloping demand curve where quantity demanded rises as price rises', 'Infinite price elasticity of supply', 'Perfect substitutability with luxury goods'],
    answerIndex: 1,
    explanation: 'For a Giffen good (a strongly inferior staple), the negative income effect outweighs the substitution effect, causing demand to increase when price rises.'
  },
  {
    id: 'net-ss-03',
    exam: 'Assistant Professor / UGC-NET / SET',
    subject: 'Social Science',
    topic: 'Political Theory',
    difficulty: 'medium',
    lang: 'en',
    question: 'John Rawls’ famous thought experiment "The Veil of Ignorance" is developed in which seminal work?',
    options: ['On Liberty', 'A Theory of Justice', 'The Social Contract', 'Anarchy, State, and Utopia'],
    answerIndex: 1,
    explanation: 'In "A Theory of Justice" (1971), John Rawls uses the Veil of Ignorance in the Original Position to derive impartial principles of justice as fairness.'
  },

  // ==================== ASSISTANT PROFESSOR / UGC-NET / SET — PSYCHOLOGY (3) ====================
  {
    id: 'net-psy-01',
    exam: 'Assistant Professor / UGC-NET / SET',
    subject: 'Psychology',
    topic: 'Learning Theories',
    difficulty: 'easy',
    lang: 'en',
    question: 'Classical conditioning was systematically discovered and demonstrated using salivation in dogs by:',
    options: ['B. F. Skinner', 'Ivan Pavlov', 'Albert Bandura', 'Edward Thorndike'],
    answerIndex: 1,
    explanation: 'Russian physiologist Ivan Pavlov discovered classical conditioning while studying digestive reflexes in dogs, pairing a neutral bell stimulus with food.'
  },
  {
    id: 'net-psy-02',
    exam: 'Assistant Professor / UGC-NET / SET',
    subject: 'Psychology',
    topic: 'Motivation & Personality',
    difficulty: 'easy',
    lang: 'en',
    question: 'In Abraham Maslow’s original 5-level Hierarchy of Needs, which need sits at the very apex (top)?',
    options: ['Esteem needs', 'Safety needs', 'Self-actualization', 'Belongingness and love'],
    answerIndex: 2,
    explanation: 'Maslow’s hierarchy progresses from physiological → safety → love/belonging → esteem → self-actualization (realizing one’s full potential).'
  },
  {
    id: 'net-psy-03',
    exam: 'Assistant Professor / UGC-NET / SET',
    subject: 'Psychology',
    topic: 'Cognitive Development',
    difficulty: 'medium',
    lang: 'en',
    question: 'According to Jean Piaget, "object permanence" primarily develops during which stage of cognitive development?',
    options: ['Sensorimotor stage (0–2 years)', 'Preoperational stage (2–7 years)', 'Concrete operational stage (7–11 years)', 'Formal operational stage (11+ years)'],
    answerIndex: 0,
    explanation: 'Object permanence — the understanding that objects continue to exist even when out of sight — emerges during the sensorimotor stage (around 8–12 months).'
  },

  // ==================== ASSISTANT PROFESSOR / UGC-NET / SET — MATHEMATICS (3) ====================
  {
    id: 'net-math-01',
    exam: 'Assistant Professor / UGC-NET / SET',
    subject: 'Mathematics',
    topic: 'Linear Algebra',
    difficulty: 'medium',
    lang: 'en',
    question: 'For a 2×2 matrix A = [[3, 1], [0, 5]], what are its eigenvalues?',
    options: ['3 and 5', '0 and 8', '1 and 3', '3 and 15'],
    answerIndex: 0,
    explanation: 'A is an upper triangular matrix. The eigenvalues of any triangular matrix are simply its diagonal entries: 3 and 5.'
  },
  {
    id: 'net-math-02',
    exam: 'Assistant Professor / UGC-NET / SET',
    subject: 'Mathematics',
    topic: 'Calculus',
    difficulty: 'medium',
    lang: 'en',
    question: 'What is the value of the standard Gaussian integral ∫_{-∞}^{∞} e^{-x²} dx?',
    options: ['π', '√π', 'π / 2', '1 / √π'],
    answerIndex: 1,
    explanation: 'By squaring the integral and converting to polar coordinates, I² = ∫₀^{2π} ∫₀^{∞} r e^{-r²} dr dθ = π, so I = √π.'
  },
  {
    id: 'net-math-03',
    exam: 'Assistant Professor / UGC-NET / SET',
    subject: 'Mathematics',
    topic: 'Abstract Algebra',
    difficulty: 'hard',
    lang: 'en',
    question: 'According to Lagrange’s Theorem, if G is a finite group of order 12, which of the following CANNOT be the order of a subgroup H of G?',
    options: ['3', '4', '5', '6'],
    answerIndex: 2,
    explanation: 'Lagrange’s Theorem states that the order of any subgroup H must divide the order of the finite group G. Since 5 does not divide 12, no subgroup of order 5 can exist.'
  },

  // ==================== ASSISTANT PROFESSOR / UGC-NET / SET — PAPER 1 (3) ====================
  {
    id: 'net-p1-01',
    exam: 'Assistant Professor / UGC-NET / SET',
    subject: 'Teaching & Research Aptitude',
    topic: 'Research Aptitude',
    difficulty: 'medium',
    lang: 'en',
    question: 'In hypothesis testing, rejecting a TRUE null hypothesis (H₀) is known as:',
    options: ['Type I Error (α)', 'Type II Error (β)', 'Sampling Bias', 'Standard Error'],
    answerIndex: 0,
    explanation: 'A Type I Error (false positive, probability α) occurs when we reject a null hypothesis that is actually true. Failing to reject a false H₀ is a Type II Error (β).'
  },
  {
    id: 'net-p1-02',
    exam: 'Assistant Professor / UGC-NET / SET',
    subject: 'Teaching & Research Aptitude',
    topic: 'Teaching Aptitude',
    difficulty: 'easy',
    lang: 'en',
    question: 'Which level of teaching focuses on rote memorization and recall of facts without deep conceptual integration?',
    options: ['Memory level (Herbart)', 'Understanding level (Morrison)', 'Reflective level (Hunt)', 'Autonomous level'],
    answerIndex: 0,
    explanation: 'Herbart’s Memory Level is the lowest cognitive level of teaching, emphasizing factual recall and memorization. Understanding (Morrison) and Reflective (Hunt) build higher-order thinking.'
  },
  {
    id: 'net-p1-03',
    exam: 'Assistant Professor / UGC-NET / SET',
    subject: 'Teaching & Research Aptitude',
    topic: 'Higher Education & ICT',
    difficulty: 'easy',
    lang: 'en',
    question: 'SWAYAM, India’s national MOOC platform initiated by the Ministry of Education, is built around which four quadrants?',
    options: [
      'Video lecture, reading material, self-assessment tests, and online discussion forum',
      'Audio podcast, printed book, viva voce, and offline lab',
      'Email newsletter, PDF notes, MCQ quiz, and phone mentoring',
      'Live webinar, attendance sheet, seminar report, and thesis'
    ],
    answerIndex: 0,
    explanation: 'SWAYAM follows the four-quadrant approach: (1) Video lecture, (2) Specially prepared printable reading material, (3) Self-assessment tests/quizzes, and (4) Online discussion forum.'
  },

  // ==================== SSC (6) ====================
  {
    id: 'ssc-01',
    exam: 'SSC',
    subject: 'Mathematics',
    topic: 'Profit & Loss',
    difficulty: 'easy',
    lang: 'en',
    question: 'An article bought for ₹800 is sold for ₹920. What is the profit percentage?',
    options: ['12%', '15%', '16%', '18%'],
    answerIndex: 1,
    explanation: 'Profit = 920 − 800 = ₹120. Profit % = (120 / 800) × 100 = 15%.'
  },
  {
    id: 'ssc-02',
    exam: 'SSC',
    subject: 'Mathematics',
    topic: 'Time & Work',
    difficulty: 'medium',
    lang: 'en',
    question: 'A can complete a piece of work in 12 days and B can complete it in 18 days. Working together, in how many days will they finish the work?',
    options: ['6.5 days', '7.2 days', '8 days', '15 days'],
    answerIndex: 1,
    explanation: 'Combined 1-day work = 1/12 + 1/18 = 5/36. Total days = 36/5 = 7.2 days.'
  },
  {
    id: 'ssc-03',
    exam: 'SSC',
    subject: 'CSAT / Reasoning',
    topic: 'Number Series',
    difficulty: 'easy',
    lang: 'en',
    question: 'Find the next number in the series: 2, 6, 12, 20, 30, ?',
    options: ['38', '40', '42', '44'],
    answerIndex: 2,
    explanation: 'Differences increase by 2: +4, +6, +8, +10, +12. So 30 + 12 = 42. (Equivalently n(n+1): 6×7 = 42.)'
  },
  {
    id: 'ssc-04',
    exam: 'SSC',
    subject: 'English',
    topic: 'One-Word Substitution',
    difficulty: 'easy',
    lang: 'en',
    question: 'Choose the single word for "a person who speaks many languages":',
    options: ['Monolingual', 'Polyglot', 'Pedant', 'Philatelist'],
    answerIndex: 1,
    explanation: 'A polyglot is someone who knows and uses several languages. A philatelist collects postage stamps.'
  },
  {
    id: 'ssc-05',
    exam: 'SSC',
    subject: 'General Studies',
    topic: 'Indian Constitution',
    difficulty: 'easy',
    lang: 'en',
    question: 'Which Part of the Constitution of India deals with Fundamental Rights?',
    options: ['Part II', 'Part III', 'Part IV', 'Part IV-A'],
    answerIndex: 1,
    explanation: 'Part III (Articles 12–35) of the Constitution contains the Fundamental Rights of Indian citizens.'
  },
  {
    id: 'ssc-06',
    exam: 'SSC',
    subject: 'CSAT / Reasoning',
    topic: 'Clock / Angles',
    difficulty: 'medium',
    lang: 'en',
    question: 'What is the angle between the hour hand and the minute hand of a clock at 3:30?',
    options: ['60°', '75°', '90°', '105°'],
    answerIndex: 1,
    explanation: 'Angle = |30H − 5.5M| = |30(3) − 5.5(30)| = |90 − 165| = 75°.'
  },

  // ==================== RAILWAYS / RRB (4) ====================
  {
    id: 'rrb-01',
    exam: 'Railways (RRB)',
    subject: 'Science',
    topic: 'Physics — SI Units',
    difficulty: 'easy',
    lang: 'en',
    question: 'What is the SI unit of electrical resistance?',
    options: ['Ampere', 'Volt', 'Ohm', 'Watt'],
    answerIndex: 2,
    explanation: 'The SI unit of electrical resistance is the Ohm (Ω), defined as one volt per ampere.'
  },
  {
    id: 'rrb-02',
    exam: 'Railways (RRB)',
    subject: 'Science',
    topic: 'Chemistry',
    difficulty: 'easy',
    lang: 'en',
    question: 'What is the chemical formula of Baking Soda (Sodium Bicarbonate)?',
    options: ['Na₂CO₃', 'NaHCO₃', 'NaOH', 'NaCl'],
    answerIndex: 1,
    explanation: 'Baking soda is sodium bicarbonate (NaHCO₃). Washing soda is sodium carbonate decahydrate (Na₂CO₃·10H₂O).'
  },
  {
    id: 'rrb-03',
    exam: 'Railways (RRB)',
    subject: 'Mathematics',
    topic: 'Speed, Distance & Time',
    difficulty: 'easy',
    lang: 'en',
    question: 'A train travelling at 72 km/h crosses a pole in 15 seconds. What is the length of the train?',
    options: ['240 m', '280 m', '300 m', '360 m'],
    answerIndex: 2,
    explanation: 'Speed in m/s = 72 × (5/18) = 20 m/s. Length = Speed × Time = 20 × 15 = 300 m.'
  },
  {
    id: 'rrb-04',
    exam: 'Railways (RRB)',
    subject: 'General Studies',
    topic: 'Indian Railways History',
    difficulty: 'easy',
    lang: 'en',
    question: 'In which year did the first passenger train in India run between Bori Bunder (Bombay) and Thane?',
    options: ['1850', '1853', '1857', '1861'],
    answerIndex: 1,
    explanation: 'India’s first passenger train ran on 16 April 1853 from Bori Bunder to Thane, covering 34 km.'
  },

  // ==================== BANKING (4) ====================
  {
    id: 'bnk-01',
    exam: 'Banking',
    subject: 'Banking & Financial Awareness',
    topic: 'RBI & Monetary Policy',
    difficulty: 'easy',
    lang: 'en',
    question: 'What does the acronym "NEFT" stand for in Indian banking payment systems?',
    options: [
      'National Electronic Funds Transfer',
      'National Emergency Fund Transaction',
      'New Electronic Financial Terminal',
      'Networked Exchange of Funds & Trade'
    ],
    answerIndex: 0,
    explanation: 'NEFT stands for National Electronic Funds Transfer, an RBI-operated payment system enabling 24×7 interbank electronic transfers.'
  },
  {
    id: 'bnk-02',
    exam: 'Banking',
    subject: 'Banking & Financial Awareness',
    topic: 'Central Banking',
    difficulty: 'medium',
    lang: 'en',
    question: 'Which committee’s recommendation led to the establishment of the Reserve Bank of India (RBI) in 1935?',
    options: ['Narasimham Committee', 'Hilton Young Commission', 'Tendulkar Committee', 'Urjit Patel Committee'],
    answerIndex: 1,
    explanation: 'The Royal Commission on Indian Currency and Finance (Hilton Young Commission, 1926) recommended setting up a central bank, leading to the RBI Act, 1934.'
  },
  {
    id: 'bnk-03',
    exam: 'Banking',
    subject: 'Computer Knowledge',
    topic: 'Computer Fundamentals',
    difficulty: 'easy',
    lang: 'en',
    question: 'Which of the following is a volatile primary memory that loses its contents when power is switched off?',
    options: ['ROM', 'SSD', 'RAM', 'DVD'],
    answerIndex: 2,
    explanation: 'RAM (Random Access Memory) is volatile memory used for active data and program execution; it clears when power is turned off.'
  },
  {
    id: 'bnk-04',
    exam: 'Banking',
    subject: 'Mathematics',
    topic: 'Compound Interest',
    difficulty: 'medium',
    lang: 'en',
    question: 'What is the compound interest on ₹10,000 at 10% per annum for 2 years, compounded annually?',
    options: ['₹2,000', '₹2,100', '₹2,200', '₹2,050'],
    answerIndex: 1,
    explanation: 'Amount = 10000 × (1.1)² = ₹12,100. Compound Interest = 12,100 − 10,000 = ₹2,100.'
  },

  // ==================== TEACHING & OTHER EXAMS (4) ====================
  {
    id: 'tch-01',
    exam: 'Teaching & Other Exams',
    subject: 'Child Development & Pedagogy',
    topic: 'CTET / Vygotsky',
    difficulty: 'easy',
    lang: 'en',
    question: 'In Lev Vygotsky’s sociocultural theory, "ZPD" stands for:',
    options: [
      'Zone of Personal Discipline',
      'Zone of Proximal Development',
      'Zero Penalty Duration',
      'Zone of Primary Discovery'
    ],
    answerIndex: 1,
    explanation: 'ZPD (Zone of Proximal Development) is the gap between what a learner can accomplish independently and what they can achieve with guidance/scaffolding from a more knowledgeable other.'
  },
  {
    id: 'tch-02',
    exam: 'Teaching & Other Exams',
    subject: 'Child Development & Pedagogy',
    topic: 'NEP 2020',
    difficulty: 'easy',
    lang: 'en',
    question: 'Under India’s National Education Policy (NEP) 2020, the traditional 10+2 school structure is replaced by which curricular structure?',
    options: ['5+3+3+4', '4+4+4+2', '6+3+3+2', '5+4+3+2'],
    answerIndex: 0,
    explanation: 'NEP 2020 introduces the 5+3+3+4 design: Foundational (5), Preparatory (3), Middle (3), and Secondary (4) stages.'
  },
  {
    id: 'tch-03',
    exam: 'Teaching & Other Exams',
    subject: 'Science',
    topic: 'IIT-JEE Physics',
    difficulty: 'medium',
    lang: 'en',
    question: 'A projectile is launched from flat ground at speed u and angle θ. At what launch angle is the horizontal range maximized (neglecting air resistance)?',
    options: ['30°', '45°', '60°', '90°'],
    answerIndex: 1,
    explanation: 'Horizontal range R = (u² sin 2θ) / g. It reaches its maximum value when sin 2θ = 1, i.e., 2θ = 90° ⇒ θ = 45°.'
  },
  {
    id: 'tch-04',
    exam: 'Teaching & Other Exams',
    subject: 'Mathematics',
    topic: 'IIT-JEE Algebra',
    difficulty: 'medium',
    lang: 'en',
    question: 'If the roots of the quadratic equation ax² + bx + c = 0 (a ≠ 0) are real and equal, then the discriminant D = b² − 4ac must be:',
    options: ['Greater than 0', 'Equal to 0', 'Less than 0', 'Equal to 1'],
    answerIndex: 1,
    explanation: 'When D = b² − 4ac = 0, the quadratic formula yields a single repeated real root x = −b / (2a).'
  }
];

window.SRK_STARTER_SYLLABUS = [
  { id: 'syl-upsc-1', exam: 'UPSC', subject: 'General Studies', title: 'Indian Polity — Constitution, Fundamental Rights & DPSP', done: false },
  { id: 'syl-upsc-2', exam: 'UPSC', subject: 'General Studies', title: 'Modern History — 1857 Revolt to 1947 Independence', done: false },
  { id: 'syl-upsc-3', exam: 'UPSC', subject: 'General Studies', title: 'Environment — Biodiversity, Ramsar Sites & Climate Treaties', done: false },
  { id: 'syl-psc-1', exam: 'State PSC', subject: 'State GK', title: 'State-Specific History, Freedom Struggle & Cultural Heritage', done: false },
  { id: 'syl-psc-2', exam: 'State PSC', subject: 'State GK', title: 'State Geography, Rivers, Census & Economic Survey', done: false },
  { id: 'syl-net-1', exam: 'Assistant Professor / UGC-NET / SET', subject: 'Teaching & Research Aptitude', title: 'Paper 1 — Teaching Aptitude, Research Methods & ICT', done: false },
  { id: 'syl-net-2', exam: 'Assistant Professor / UGC-NET / SET', subject: 'Sanskrit', title: 'Sanskrit — Vyakarana, Veda, Kavya Shastra & Darshana', done: false },
  { id: 'syl-net-3', exam: 'Assistant Professor / UGC-NET / SET', subject: 'Hindi', title: 'Hindi — Adikal, Bhaktikal, Ritikal, Adhunik Kal & Alankar', done: false },
  { id: 'syl-ssc-1', exam: 'SSC', subject: 'Mathematics', title: 'Quant — Percentage, Profit/Loss, Time & Work, Trigonometry', done: false },
  { id: 'syl-rrb-1', exam: 'Railways (RRB)', subject: 'Science', title: 'General Science — NCERT Class 9–10 Physics, Chemistry & Biology', done: false },
  { id: 'syl-bnk-1', exam: 'Banking', subject: 'Banking & Financial Awareness', title: 'RBI Monetary Policy, Banking Terms & Digital Payment Systems', done: false },
  { id: 'syl-tch-1', exam: 'Teaching & Other Exams', subject: 'Child Development & Pedagogy', title: 'Piaget, Vygotsky, Kohlberg & NEP 2020 Highlights', done: false }
];

window.SRK_SAMPLE_PACK = {
  packName: 'Sample Multi-Subject Pack (Shri Pratispardha)',
  questions: [
    {
      id: 'sample-sa-101',
      exam: 'Assistant Professor / UGC-NET / SET',
      subject: 'Sanskrit',
      topic: 'प्रत्याहार-विमर्शः',
      difficulty: 'easy',
      lang: 'sa',
      question: 'माहेश्वरसूत्रेषु कुलम् कति सूत्राणि सन्ति?',
      options: ['द्वादश (१२)', 'चतुर्दश (१४)', 'षोडश (१६)', 'अष्टादश (१८)'],
      answerIndex: 1,
      explanation: 'भगवतः शिवस्य डमरूनादात् उद्भूतानि चतुर्दश (१४) माहेश्वरसूत्राणि (अइउण् तः हल् पर्यन्तम्) सन्ति।'
    },
    {
      id: 'sample-custom-102',
      exam: 'Assistant Professor / UGC-NET / SET',
      subject: 'Library Science',
      topic: 'Five Laws',
      difficulty: 'easy',
      lang: 'en',
      question: 'Who formulated the "Five Laws of Library Science"?',
      options: ['Melvil Dewey', 'S. R. Ranganathan', 'B. S. Kesavan', 'Charles Ammi Cutter'],
      answerIndex: 1,
      explanation: 'Dr. S. R. Ranganathan proposed the Five Laws of Library Science in 1931 ("Books are for use", etc.).'
    },
    {
      id: 'sample-upsc-103',
      exam: 'UPSC',
      subject: 'General Studies',
      topic: 'Indian Polity',
      difficulty: 'medium',
      lang: 'en',
      question: {
        en: 'Which writ is issued by a higher court to command a public official to perform a mandatory public duty?',
        hi: 'किसी लोक अधिकारी को उसके अनिवार्य कर्तव्य के पालन का आदेश देने के लिए उच्च न्यायालय द्वारा कौन-सी रिट जारी की जाती है?',
        sa: 'लोक-अधिकारिणं स्वकर्तव्यपालनाय आदिष्टुं उच्चन्यायालयेन का रिट् निर्गम्यते?'
      },
      options: {
        en: ['Habeas Corpus', 'Mandamus', 'Quo Warranto', 'Certiorari'],
        hi: ['बन्दी प्रत्यक्षीकरण', 'परमादेश (Mandamus)', 'अधिकार पृच्छा', 'उत्प्रेषण'],
        sa: ['बन्दीप्रत्यक्षीकरणम्', 'परमादेशः (Mandamus)', 'अधिकारपृच्छा', 'उत्प्रेषणम्']
      },
      answerIndex: 1,
      explanation: {
        en: 'Mandamus literally means "we command" and directs a public authority to discharge a legal duty it has refused or failed to perform.',
        hi: 'परमादेश का अर्थ है “हम आदेश देते हैं”; यह किसी सार्वजनिक अधिकारी को विधिक कर्तव्य पालन का निर्देश देती है।',
        sa: 'परमादेशः इत्यस्य अर्थः “वयम् आदिशामः”; इयं रिट् लोक-अधिकारिणं विधिकर्तव्यपालनाय आदिशति।'
      }
    }
  ]
};
