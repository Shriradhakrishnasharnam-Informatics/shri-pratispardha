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

(() => {
  const EX = {
    'UPSC': { en: 'UPSC', hi: 'संघ लोक सेवा आयोग (UPSC)', sa: 'संघ-लोकसेवा-आयोगः (UPSC)' },
    'State PSC': { en: 'State PSC', hi: 'राज्य लोक सेवा आयोग (State PSC)', sa: 'राज्य-लोकसेवा-आयोगः (State PSC)' },
    'Assistant Professor / UGC-NET / SET': { en: 'Assistant Professor / UGC-NET / SET', hi: 'असिस्टेंट प्रोफ़ेसर / UGC-NET / SET', sa: 'सहायकाचार्यः / UGC-NET / SET' },
    'SSC': { en: 'SSC', hi: 'कर्मचारी चयन आयोग (SSC)', sa: 'कर्मचारी-चयन-आयोगः (SSC)' },
    'Railways (RRB)': { en: 'Railways (RRB)', hi: 'रेलवे भर्ती बोर्ड (RRB)', sa: 'रेलवे-भर्ती-मण्डलम् (RRB)' },
    'Banking': { en: 'Banking', hi: 'बैंकिंग (IBPS / SBI / RBI)', sa: 'बैंकिंग-परीक्षाः (IBPS / SBI / RBI)' },
    'Teaching & Other Exams': { en: 'Teaching & Other Exams', hi: 'शिक्षण एवं अन्य परीक्षाएँ (CTET / JEE)', sa: 'शिक्षणम् अन्याः च परीक्षाः (CTET / JEE)' }
  };

  const SB = {
    'General Studies': { en: 'General Studies', hi: 'सामान्य अध्ययन', sa: 'सामान्य-अध्ययनम्' },
    'CSAT / Reasoning': { en: 'CSAT / Reasoning', hi: 'CSAT / तर्कशक्ति', sa: 'तर्कशक्तिः (CSAT)' },
    'State GK': { en: 'State GK', hi: 'राज्य सामान्य ज्ञान', sa: 'राज्य-सामान्यज्ञानम्' },
    'Sanskrit': { en: 'Sanskrit', hi: 'संस्कृतम्', sa: 'संस्कृतम्' },
    'Hindi': { en: 'Hindi', hi: 'हिन्दी साहित्य', sa: 'हिन्दी-साहित्यम्' },
    'English': { en: 'English', hi: 'अंग्रेज़ी साहित्य एवं व्याकरण', sa: 'आङ्ग्लभाषा साहित्यं व्याकरणं च' },
    'Science': { en: 'Science', hi: 'विज्ञान', sa: 'विज्ञानम्' },
    'Social Science': { en: 'Social Science', hi: 'सामाजिक विज्ञान', sa: 'सामाजिक-विज्ञानम्' },
    'Psychology': { en: 'Psychology', hi: 'मनोविज्ञान', sa: 'मनोविज्ञानम्' },
    'Mathematics': { en: 'Mathematics', hi: 'गणित', sa: 'गणितम्' },
    'Teaching & Research Aptitude': { en: 'Teaching & Research Aptitude', hi: 'शिक्षण एवं शोध अभिवृत्ति (पेपर 1)', sa: 'शिक्षण-शोध-अभिवृत्तिः (प्रथमपत्रम्)' },
    'Banking & Financial Awareness': { en: 'Banking & Financial Awareness', hi: 'बैंकिंग एवं वित्तीय जागरूकता', sa: 'बैंकिंग-वित्तीय-जागरूकता' },
    'Computer Knowledge': { en: 'Computer Knowledge', hi: 'कंप्यूटर ज्ञान', sa: 'संगणक-ज्ञानम्' },
    'Child Development & Pedagogy': { en: 'Child Development & Pedagogy', hi: 'बाल विकास एवं शिक्षाशास्त्र', sa: 'बालविकासः शिक्षाशास्त्रं च' }
  };

  const q = (id, examKey, subjKey, topic, difficulty, question, options, correctIndex, explanation) => ({
    id,
    examKey,
    subjectKey: subjKey,
    exam: { ...EX[examKey] },
    subject: { ...SB[subjKey] },
    topic,
    difficulty,
    question,
    options,
    correctIndex,
    answerIndex: correctIndex,
    explanation
  });

  window.SRK_STARTER_QUESTIONS = [
    // ==================== UPSC (10) ====================
    q(
      'upsc-01', 'UPSC', 'General Studies',
      { en: 'Indian Polity', hi: 'भारतीय राजव्यवस्था', sa: 'भारतीय-राजव्यवस्था' },
      'medium',
      {
        en: 'Under which Article of the Constitution of India is the Finance Commission constituted every five years by the President?',
        hi: 'भारत के संविधान के किस अनुच्छेद के अंतर्गत राष्ट्रपति द्वारा प्रत्येक पाँच वर्ष में वित्त आयोग का गठन किया जाता है?',
        sa: 'भारतीयसंविधानस्य कस्मिन् अनुच्छेदे राष्ट्रपतिना प्रतिपञ्चवर्षं वित्त-आयोगस्य गठनं क्रियते?'
      },
      {
        en: ['Article 263', 'Article 280', 'Article 312', 'Article 324'],
        hi: ['अनुच्छेद 263', 'अनुच्छेद 280', 'अनुच्छेद 312', 'अनुच्छेद 324'],
        sa: ['अनुच्छेदः २६३', 'अनुच्छेदः २८०', 'अनुच्छेदः ३१२', 'अनुच्छेदः ३२४']
      },
      1,
      {
        en: 'Article 280 empowers the President of India to constitute a Finance Commission every fifth year (or earlier) to recommend the distribution of net tax proceeds between the Union and the States.',
        hi: 'अनुच्छेद 280 राष्ट्रपति को संघ और राज्यों के बीच करों के शुद्ध आगम के वितरण की संस्तुति हेतु प्रत्येक पाँचवें वर्ष (या उससे पूर्व) वित्त आयोग गठित करने की शक्ति देता है।',
        sa: 'अनुच्छेदः २८० संघ-राज्ययोः मध्ये शुद्ध-कर-आगमस्य विभाजन-संस्तुत्यर्थं प्रतिपञ्चवर्षं वित्त-आयोगस्य गठनस्य अधिकारं राष्ट्रपतये ददाति।'
      }
    ),
    q(
      'upsc-02', 'UPSC', 'General Studies',
      { en: 'Modern History', hi: 'आधुनिक भारत का इतिहास', sa: 'आधुनिकः भारतीय-इतिहासः' },
      'medium',
      {
        en: 'Which Act formally introduced the system of "Dyarchy" (dual government) in the provinces of British India?',
        hi: 'ब्रिटिश भारत के प्रांतों में ‘द्वैध शासन’ (Dyarchy) प्रणाली औपचारिक रूप से किस अधिनियम द्वारा लागू की गई थी?',
        sa: 'ब्रिटिश-भारतस्य प्रान्तेषु ‘द्वैधशासन-प्रणाली’ औपचारिकरूपेण केन अधिनियमेन प्रवर्तिता?'
      },
      {
        en: ['Indian Councils Act, 1909', 'Government of India Act, 1919', 'Government of India Act, 1935', 'Indian Independence Act, 1947'],
        hi: ['भारतीय परिषद अधिनियम, 1909', 'भारत शासन अधिनियम, 1919', 'भारत शासन अधिनियम, 1935', 'भारतीय स्वतंत्रता अधिनियम, 1947'],
        sa: ['भारतीय-परिषद्-अधिनियमः, १९०९', 'भारत-शासन-अधिनियमः, १९१९', 'भारत-शासन-अधिनियमः, १९३५', 'भारतीय-स्वातन्त्र्य-अधिनियमः, १९४७']
      },
      1,
      {
        en: 'The Government of India Act, 1919 (Montagu–Chelmsford Reforms) introduced Dyarchy in the provinces, dividing provincial subjects into "Transferred" and "Reserved" lists.',
        hi: 'भारत शासन अधिनियम, 1919 (मोंटेग्यू-चेम्सफोर्ड सुधार) ने प्रांतों में द्वैध शासन लागू किया, जिसके अंतर्गत प्रांतीय विषयों को ‘हस्तांतरित’ और ‘आरक्षित’ दो भागों में बाँटा गया।',
        sa: 'भारत-शासन-अधिनियमेन १९१९ (मोंटेग्यू-चेम्सफोर्ड-सुधारैः) प्रान्तेषु द्वैधशासनं प्रवर्तितम्, येन प्रान्तीयविषयाः ‘हस्तान्तरिताः’ ‘आरक्षिताः’ इति द्विधा विभक्ताः।'
      }
    ),
    q(
      'upsc-03', 'UPSC', 'General Studies',
      { en: 'Environment & Ecology', hi: 'पर्यावरण एवं पारिस्थितिकी', sa: 'पर्यावरणं पारिस्थितिकी च' },
      'easy',
      {
        en: 'The Ramsar Convention (1971) is an international treaty dedicated to the conservation and sustainable use of:',
        hi: 'रामसर अभिसमय (1971) निम्नलिखित में से किसके संरक्षण और सतत उपयोग को समर्पित अंतरराष्ट्रीय संधि है?',
        sa: 'रामसर-अभिसमयः (१९७१) कस्य संरक्षणाय सतत-उपयोगाय च समर्पिता अन्तर्राष्ट्रीय-सन्धिः अस्ति?'
      },
      {
        en: ['Coral reefs', 'Wetlands', 'Tropical rainforests', 'Migratory desert fauna'],
        hi: ['प्रवाल भित्तियाँ', 'आर्द्रभूमियाँ', 'उष्णकटिबंधीय वर्षावन', 'प्रवासी मरुस्थलीय जीव'],
        sa: ['प्रवाल-भित्तयः', 'आर्द्रभूमयः', 'उष्णकटिबन्धीय-वर्षावनानि', 'प्रवासि-मरुस्थलीय-जीवाः']
      },
      1,
      {
        en: 'Signed in Ramsar, Iran in 1971, the Ramsar Convention provides a global framework for the conservation and wise use of wetlands and their resources.',
        hi: '1971 में ईरान के रामसर नगर में हस्ताक्षरित यह अभिसमय आर्द्रभूमियों और उनके संसाधनों के संरक्षण एवं विवेकपूर्ण उपयोग हेतु वैश्विक रूपरेखा प्रदान करता है।',
        sa: '१९७१ तमे वर्षे ईरानदेशस्य रामसरनगरे हस्ताक्षरितः अयं संधिः आर्द्रभूमीनां तत्संसाधनानां च संरक्षणाय विवेकपूर्णोपयोगाय च वैश्विकं रूपरेखां प्रददाति।'
      }
    ),
    q(
      'upsc-04', 'UPSC', 'General Studies',
      { en: 'Indian Economy', hi: 'भारतीय अर्थव्यवस्था', sa: 'भारतीय-अर्थव्यवस्था' },
      'medium',
      {
        en: 'In macroeconomics, the Cash Reserve Ratio (CRR) refers to the share of a commercial bank’s Net Demand and Time Liabilities (NDTL) that must be kept:',
        hi: 'समष्टि अर्थशास्त्र में नकद आरक्षित अनुपात (CRR) वाणिज्यिक बैंकों की शुद्ध माँग एवं सावधि देयताओं (NDTL) का वह भाग है जिसे अनिवार्य रूप से रखा जाता है:',
        sa: 'समष्टि-अर्थशास्त्रे नकद-आरक्षित-अनुपातः (CRR) वाणिज्यिकबैंकस्य शुद्ध-देयतायाः (NDTL) सः अंशः यः अनिवार्यतया स्थाप्यते:'
      },
      {
        en: [
          'As gold reserves in its own vault',
          'In the form of cash exclusively with the Reserve Bank of India',
          'As equity shares in public sector banks',
          'With the Ministry of Finance'
        ],
        hi: [
          'अपनी तिजोरी में स्वर्ण भंडार के रूप में',
          'नकद के रूप में केवल भारतीय रिज़र्व बैंक के पास',
          'सार्वजनिक क्षेत्र के बैंकों के शेयरों के रूप में',
          'वित्त मंत्रालय के पास'
        ],
        sa: [
          'स्वकोषे सुवर्ण-भण्डाररूपेण',
          'नकदरूपेण केवलं भारतीय-रिज़र्व-बैंक-समीपे',
          'सार्वजनिक-बैंकानाम् अंशरूपेण',
          'वित्त-मन्त्रालयस्य समीपे'
        ]
      },
      1,
      {
        en: 'CRR is the mandatory percentage of NDTL that scheduled commercial banks must park as liquid cash balances with the RBI to control liquidity and inflation.',
        hi: 'CRR अनुसूचित वाणिज्यिक बैंकों के लिए NDTL का वह अनिवार्य प्रतिशत है जिसे तरलता और मुद्रास्फीति को नियंत्रित करने हेतु RBI के पास नकद रूप में जमा रखना होता है।',
        sa: 'CRR तरलतायाः मुद्रास्फीतेः च नियन्त्रणाय अनुसूचित-वाणिज्यिक-बैंकैः भारतीय-रिज़र्व-बैंक-समीपे नकदरूपेण रक्षितव्यः अनिवार्यः प्रतिशतः अस्ति।'
      }
    ),
    q(
      'upsc-05', 'UPSC', 'General Studies',
      { en: 'Indian Geography', hi: 'भारत का भूगोल', sa: 'भारतस्य भूगोलः' },
      'medium',
      {
        en: 'Which of the following Indian rivers flows westward through a rift valley between the Vindhya and Satpura ranges?',
        hi: 'निम्नलिखित में से कौन-सी भारतीय नदी विंध्य और सतपुड़ा पर्वत श्रेणियों के मध्य भ्रंश घाटी से होकर पश्चिम की ओर बहती है?',
        sa: 'निम्नलिखितेषु का भारतीयनदी विन्ध्य-सतपुडा-पर्वतश्रेण्योः मध्ये भ्रंशघाट्याः माध्यमेन पश्चिमदिशि प्रवहति?'
      },
      {
        en: ['Mahanadi', 'Godavari', 'Narmada', 'Cauvery'],
        hi: ['महानदी', 'गोदावरी', 'नर्मदा', 'कावेरी'],
        sa: ['महानदी', 'गोदावरी', 'नर्मदा', 'कावेरी']
      },
      2,
      {
        en: 'The Narmada originates at Amarkantak Plateau and flows westward into the Arabian Sea through a structural rift valley between the Vindhya (north) and Satpura (south) ranges.',
        hi: 'नर्मदा नदी अमरकंटक पठार से निकलकर उत्तर में विंध्य और दक्षिण में सतपुड़ा पर्वत श्रेणियों के बीच स्थित भ्रंश घाटी से होते हुए पश्चिम की ओर अरब सागर में गिरती है।',
        sa: 'नर्मदा नदी अमरकण्टक-पठारात् उद्भूय उत्तरतः विन्ध्यस्य दक्षिणतः सतपुडायाः च मध्ये स्थितया भ्रंशघाट्या पश्चिमदिशि अरबसागरे पतति।'
      }
    ),
    q(
      'upsc-06', 'UPSC', 'General Studies',
      { en: 'EPFO & Labour Law', hi: 'EPFO एवं श्रम विधि', sa: 'EPFO श्रमविधिश्च' },
      'hard',
      {
        en: 'Under the Employees’ Provident Funds and Miscellaneous Provisions Act, 1952, which authority administers the EPF, EPS, and EDLI schemes?',
        hi: 'कर्मचारी भविष्य निधि एवं प्रकीर्ण उपबंध अधिनियम, 1952 के अंतर्गत EPF, EPS और EDLI योजनाओं का प्रशासन कौन-सा प्राधिकरण करता है?',
        sa: 'कर्मचारि-भविष्यनिधि-अधिनियमः, १९५२ अन्तर्गतं EPF, EPS तथा EDLI योजनानां प्रशासनं कः प्राधिकरणः करोति?'
      },
      {
        en: ['ESI Corporation', 'Central Board of Trustees (EPFO)', 'National Pension System Trust', 'Labour Welfare Commission'],
        hi: ['कर्मचारी राज्य बीमा निगम (ESIC)', 'केंद्रीय न्यासी बोर्ड (EPFO)', 'राष्ट्रीय पेंशन प्रणाली न्यास', 'श्रम कल्याण आयोग'],
        sa: ['कर्मचारि-राज्य-बीमा-निगमः (ESIC)', 'केन्द्रीय-न्यासि-मण्डलम् (EPFO)', 'राष्ट्रिय-निवृत्तिवेतन-न्यासः', 'श्रम-कल्याण-आयोगः']
      },
      1,
      {
        en: 'The Central Board of Trustees (CBT), a tripartite body chaired by the Union Minister of Labour and Employment, administers the EPF, EPS, and EDLI schemes through EPFO.',
        hi: 'केंद्रीय श्रम एवं रोजगार मंत्री की अध्यक्षता वाला त्रिपक्षीय केंद्रीय न्यासी बोर्ड (CBT) EPFO के माध्यम से EPF, EPS और EDLI योजनाओं का संचालन करता है।',
        sa: 'केन्द्रीय-श्रम-रोजगार-मन्त्रिणः अध्यक्षतायां स्थितं त्रिपक्षीयं केन्द्रीय-न्यासि-मण्डलम् (CBT) EPFO माध्यमेन एतासां योजनानां संचालनम् अकरोत्।'
      }
    ),
    q(
      'upsc-07', 'UPSC', 'General Studies',
      { en: 'CDS / Constitutional Amendments', hi: 'CDS / संविधान संशोधन', sa: 'CDS / संविधान-संशोधनानि' },
      'easy',
      {
        en: 'Which Constitutional Amendment Act added the words "Socialist", "Secular", and "Integrity" to the Preamble of the Constitution of India?',
        hi: 'किस संविधान संशोधन अधिनियम द्वारा भारतीय संविधान की प्रस्तावना में ‘समाजवादी’, ‘पंथनिरपेक्ष’ और ‘अखंडता’ शब्द जोड़े गए?',
        sa: 'केन संविधान-संशोधन-अधिनियमेन भारतीयसंविधानस्य उद्देशिकायां ‘समाजवादी’, ‘पन्थनिरपेक्षः’ तथा ‘अखण्डता’ इति शब्दाः संयोजिताः?'
      },
      {
        en: ['24th Amendment Act, 1971', '42nd Amendment Act, 1976', '44th Amendment Act, 1978', '52nd Amendment Act, 1985'],
        hi: ['24वाँ संशोधन अधिनियम, 1971', '42वाँ संशोधन अधिनियम, 1976', '44वाँ संशोधन अधिनियम, 1978', '52वाँ संशोधन अधिनियम, 1985'],
        sa: ['चतुर्विंशतितमम् संशोधनम्, १९७१', 'द्विचत्वारिंशत्तमम् संशोधनम्, १९७६', 'चतुश्चत्वारिंशत्तमम् संशोधनम्, १९७८', 'द्विपञ्चाशत्तमम् संशोधनम्, १९८५']
      },
      1,
      {
        en: 'The 42nd Constitutional Amendment Act, 1976 added the three words "Socialist", "Secular", and "Integrity" to the Preamble.',
        hi: '42वें संविधान संशोधन अधिनियम, 1976 द्वारा प्रस्तावना में ‘समाजवादी’, ‘पंथनिरपेक्ष’ और ‘अखंडता’ — ये तीन शब्द जोड़े गए थे।',
        sa: '१९७६ तमस्य द्विचत्वारिंशत्तमस्य संविधानसंशोधनस्य माध्यमेन उद्देशिकायां ‘समाजवादी’, ‘पन्थनिरपेक्षः’, ‘अखण्डता’ इति त्रयः शब्दाः योजिताः।'
      }
    ),
    q(
      'upsc-08', 'UPSC', 'General Studies',
      { en: 'Ancient History', hi: 'प्राचीन भारत का इतिहास', sa: 'प्राचीनः भारतीय-इतिहासः' },
      'medium',
      {
        en: 'The famous rock-cut Kailasanatha Temple (Cave 16) at Ellora was built under the patronage of which Rashtrakuta ruler?',
        hi: 'एलोरा का प्रसिद्ध शैलकृत कैलाशनाथ मंदिर (गुफा संख्या 16) किस राष्ट्रकूट शासक के संरक्षण में निर्मित हुआ था?',
        sa: 'एलोरास्थितं प्रसिद्धं शैलकृतं कैलासनाथमन्दिरं (गुहा १६) कस्य राष्ट्रकूटशासकस्य संरक्षणे निर्मितम्?'
      },
      {
        en: ['Dantidurga', 'Krishna I', 'Amoghavarsha I', 'Govinda III'],
        hi: ['दंतिदुर्ग', 'कृष्ण प्रथम', 'अमोघवर्ष प्रथम', 'गोविंद तृतीय'],
        sa: ['दन्तिदुर्गः', 'कृष्णः प्रथमः', 'अमोघवर्षः प्रथमः', 'गोविन्दः तृतीयः']
      },
      1,
      {
        en: 'Rashtrakuta king Krishna I (8th century CE) commissioned the monolithic rock-cut Kailasanatha Temple at Ellora, Maharashtra.',
        hi: 'राष्ट्रकूट शासक कृष्ण प्रथम (आठवीं शताब्दी ई.) ने महाराष्ट्र के एलोरा में एकाश्मक शैलकृत कैलाशनाथ मंदिर का निर्माण करवाया था।',
        sa: 'राष्ट्रकूटराजा कृष्णः प्रथमः (अष्टमशताब्दी ई.) महाराष्ट्राख्ये एलोराप्रदेशे एकाश्मकं कैलासनाथमन्दिरं निर्मापितवान्।'
      }
    ),
    q(
      'upsc-09', 'UPSC', 'CSAT / Reasoning',
      { en: 'Number System', hi: 'संख्या पद्धति', sa: 'संख्या-पद्धतिः' },
      'medium',
      {
        en: 'What is the unit digit of 7^105?',
        hi: '7 की घात 105 (7¹⁰⁵) का इकाई अंक क्या है?',
        sa: '७¹⁰⁵ इत्यस्य एकक-अङ्कः (Unit Digit) कः भविष्यति?'
      },
      {
        en: ['1', '3', '7', '9'],
        hi: ['1', '3', '7', '9'],
        sa: ['१', '३', '७', '९']
      },
      2,
      {
        en: 'The cyclicity of the unit digit of powers of 7 is 4 (7, 9, 3, 1). Since 105 = 4 × 26 + 1, the unit digit of 7^105 equals 7^1 = 7.',
        hi: '7 की घातों के इकाई अंक की चक्रीयता 4 है (7, 9, 3, 1)। चूँकि 105 = 4 × 26 + 1, इसलिए 7¹⁰⁵ का इकाई अंक 7¹ = 7 होगा।',
        sa: '७ इत्यस्य घातानाम् एकक-अङ्कस्य चक्रीयता ४ अस्ति (७, ९, ३, १)। यतः १०५ = ४ × २६ + १, अतः ७¹⁰⁵ इत्यस्य एकक-अङ्कः ७¹ = ७ भवति।'
      }
    ),
    q(
      'upsc-10', 'UPSC', 'CSAT / Reasoning',
      { en: 'Percentages', hi: 'प्रतिशतता', sa: 'प्रतिशतता' },
      'easy',
      {
        en: 'If the price of a book is first increased by 20% and then decreased by 20%, what is the net percentage change in price?',
        hi: 'यदि किसी पुस्तक का मूल्य पहले 20% बढ़ाया जाए और फिर 20% घटाया जाए, तो मूल्य में शुद्ध प्रतिशत परिवर्तन क्या होगा?',
        sa: 'यदि कस्याश्चित् पुस्तकस्य मूल्यं पूर्वं २०% वर्ध्यते, ततः २०% न्यूनीक्रियते, तर्हि मूल्ये शुद्ध-प्रतिशत-परिवर्तनं किं भविष्यति?'
      },
      {
        en: ['0% (No change)', '4% decrease', '4% increase', '2% decrease'],
        hi: ['0% (कोई परिवर्तन नहीं)', '4% की कमी', '4% की वृद्धि', '2% की कमी'],
        sa: ['०% (परिवर्तनं नास्ति)', '४% न्यूनता', '४% वृद्धिः', '२% न्यूनता']
      },
      1,
      {
        en: 'Net change = +20 − 20 + (20 × −20)/100 = −4%, i.e., a net decrease of 4%.',
        hi: 'शुद्ध परिवर्तन = +20 − 20 + (20 × −20)/100 = −4%, अर्थात् मूल्य में 4% की शुद्ध कमी।',
        sa: 'शुद्ध-परिवर्तनम् = +२० − २० + (२० × −२०)/१०० = −४%, अर्थात् ४% न्यूनता भवति।'
      }
    ),

    // ==================== STATE PSC (8) ====================
    q(
      'psc-01', 'State PSC', 'State GK',
      { en: 'BPSC / Bihar History', hi: 'BPSC / बिहार का इतिहास', sa: 'BPSC / बिहारस्य इतिहासः' },
      'easy',
      {
        en: 'At which place did Mahatma Gandhi launch the Champaran Satyagraha in 1917, his first major civil disobedience campaign in India?',
        hi: 'महात्मा गांधी ने 1917 में भारत में अपना पहला प्रमुख सत्याग्रह ‘चंपारण सत्याग्रह’ किस राज्य में प्रारंभ किया था?',
        sa: 'महात्मा गान्धी १९१७ तमे वर्षे ‘चम्पारण-सत्याग्रहम्’ कस्मिन् राज्ये आरब्धवान्?'
      },
      {
        en: ['Gujarat', 'Bihar', 'Uttar Pradesh', 'Maharashtra'],
        hi: ['गुजरात', 'बिहार', 'उत्तर प्रदेश', 'महाराष्ट्र'],
        sa: ['गुजरातम्', 'बिहारः', 'उत्तरप्रदेशः', 'महाराष्ट्रम्']
      },
      1,
      {
        en: 'On the invitation of Raj Kumar Shukla, Mahatma Gandhi arrived in Champaran (Bihar) in 1917 to address the grievances of indigo farmers under the tinkathia system.',
        hi: 'राजकुमार शुक्ल के निमंत्रण पर गांधीजी 1917 में तिनकठिया पद्धति के विरुद्ध नील किसानों के समर्थन में चंपारण (बिहार) पहुँचे थे।',
        sa: 'राजकुमारशुक्लस्य निमन्त्रणेन गान्धीमहोदयः १९१७ तमे वर्षे तिनकठिया-पद्धतेः विरुद्धं नीलकृषकाणां समर्थनार्थं बिहारस्य चम्पारणे गतवान्।'
      }
    ),
    q(
      'psc-02', 'State PSC', 'State GK',
      { en: 'UPPSC / Uttar Pradesh GK', hi: 'UPPSC / उत्तर प्रदेश सामान्य ज्ञान', sa: 'UPPSC / उत्तरप्रदेश-सामान्यज्ञानम्' },
      'easy',
      {
        en: 'Which of the following is the State Bird of Uttar Pradesh?',
        hi: 'उत्तर प्रदेश राज्य का राजकीय पक्षी निम्नलिखित में से कौन-सा है?',
        sa: 'निम्नलिखितेषु उत्तरप्रदेशराज्यस्य राजकीयः पक्षी कः अस्ति?'
      },
      {
        en: ['Peacock', 'Sarus Crane', 'House Sparrow', 'Indian Roller'],
        hi: ['मोर', 'सारस क्रेन', 'गौरैया', 'नीलकंठ'],
        sa: ['मयूरः', 'सारस-क्रौञ्चः (Sarus Crane)', 'चटकः', 'नीलकण्ठः']
      },
      1,
      {
        en: 'The Sarus Crane is the State Bird of Uttar Pradesh; the Barasingha (swamp deer) is its State Animal and Palash (flame of the forest) is its State Flower.',
        hi: 'सारस क्रेन उत्तर प्रदेश का राजकीय पक्षी है; बारहसिंगा राजकीय पशु और पलाश राजकीय पुष्प है।',
        sa: 'सारस-क्रौञ्चः उत्तरप्रदेशस्य राजकीयः पक्षी अस्ति; बारहसिंगा राजकीयः पशुः पलाशश्च राजकीय-पुष्पम् अस्ति।'
      }
    ),
    q(
      'psc-03', 'State PSC', 'State GK',
      { en: 'RPSC / Rajasthan Geography', hi: 'RPSC / राजस्थान का भूगोल', sa: 'RPSC / राजस्थानस्य भूगोलः' },
      'medium',
      {
        en: 'In which district of Rajasthan is Guru Shikhar, the highest peak of the Aravalli Range, located?',
        hi: 'अरावली पर्वत श्रृंखला की सर्वोच्च चोटी ‘गुरु शिखर’ राजस्थान के किस ज़िले में स्थित है?',
        sa: 'अरावली-पर्वतश्रेण्याः सर्वोच्चं शिखरं ‘गुरुशिखरम्’ राजस्थानस्य कस्मिन् मण्डले स्थितम् अस्ति?'
      },
      {
        en: ['Udaipur', 'Sirohi (Mount Abu)', 'Ajmer', 'Alwar'],
        hi: ['उदयपुर', 'सिरोही (माउंट आबू)', 'अजमेर', 'अलवर'],
        sa: ['उदयपुरम्', 'सिरोही (आबूपर्वतः)', 'अजमेरम्', 'अलवरम्']
      },
      1,
      {
        en: 'Guru Shikhar (~1,722 m elevation) is located in Mount Abu, Sirohi district, and is the highest point in the Aravalli Range.',
        hi: 'गुरु शिखर (ऊँचाई लगभग 1,722 मीटर) सिरोही ज़िले के माउंट आबू में स्थित है और यह अरावली पर्वतमाला की सबसे ऊँची चोटी है।',
        sa: 'गुरुशिखरं (प्रायः १,७२२ मीटर् उच्चम्) सिरोहीमण्डलस्य आबूपर्वते स्थितम्, एतत् अरावली-पर्वतमालायाः सर्वोच्चं शिखरम् अस्ति।'
      }
    ),
    q(
      'psc-04', 'State PSC', 'State GK',
      { en: 'MPPSC / Madhya Pradesh GK', hi: 'MPPSC / मध्य प्रदेश सामान्य ज्ञान', sa: 'MPPSC / मध्यप्रदेश-सामान्यज्ञानम्' },
      'medium',
      {
        en: 'The world-famous Bhimbetka Rock Shelters are located in which district of Madhya Pradesh?',
        hi: 'विश्व प्रसिद्ध भीमबेटका शैल आश्रय (Rock Shelters) मध्य प्रदेश के किस ज़िले में स्थित हैं?',
        sa: 'विश्वप्रसिद्धानि भीमबेटका-शैलाश्रयाणि मध्यप्रदेशस्य कस्मिन् मण्डले स्थितानि सन्ति?'
      },
      {
        en: ['Sagar', 'Raisen', 'Vidisha', 'Chhatarpur'],
        hi: ['सागर', 'रायसेन', 'विदिशा', 'छतरपुर'],
        sa: ['सागरः', 'रायसेनः', 'विदिशा', 'छतरपुरम्']
      },
      1,
      {
        en: 'The prehistoric Bhimbetka Rock Shelters lie in Raisen district of Madhya Pradesh and are designated a UNESCO World Heritage Site.',
        hi: 'भीमबेटका के प्रागैतिहासिक शैल आश्रय रायसेन ज़िले में स्थित हैं और ये यूनेस्को विश्व धरोहर स्थल घोषित हैं।',
        sa: 'भीमबेटकायाः प्रागैतिहासिकानि शैलाश्रयाणि रायसेनमण्डले स्थितानि, एतानि यूनेस्को-विश्वधरोहरस्थलानि सन्ति।'
      }
    ),
    q(
      'psc-05', 'State PSC', 'State GK',
      { en: 'UKPSC / Uttarakhand GK', hi: 'UKPSC / उत्तराखंड सामान्य ज्ञान', sa: 'UKPSC / उत्तराखण्ड-सामान्यज्ञानम्' },
      'easy',
      {
        en: 'In which year was India’s first national park, Jim Corbett National Park (formerly Hailey National Park), established?',
        hi: 'भारत का पहला राष्ट्रीय उद्यान ‘जिम कॉर्बेट राष्ट्रीय उद्यान’ (पूर्व नाम: हैली नेशनल पार्क) किस वर्ष स्थापित किया गया था?',
        sa: 'भारतस्य प्रथमं राष्ट्रीय-उद्यानं ‘जिम-कॉर्बेट् राष्ट्रीय-उद्यानम्’ (पूर्वनाम: हैली-नेशनल-पार्कः) कस्मिन् वर्षे स्थापितम्?'
      },
      {
        en: ['1928', '1936', '1947', '1954'],
        hi: ['1928', '1936', '1947', '1954'],
        sa: ['१९२८', '१९३६', '१९४७', '१९५४']
      },
      1,
      {
        en: 'Jim Corbett National Park was established in 1936 in Uttarakhand as Hailey National Park to protect the endangered Bengal tiger.',
        hi: 'जिम कॉर्बेट राष्ट्रीय उद्यान की स्थापना 1936 में हैली नेशनल पार्क के रूप में उत्तराखंड में की गई थी।',
        sa: 'जिम-कॉर्बेट् राष्ट्रीय-उद्यानं १९३६ तमे वर्षे उत्तराखण्डराज्ये हैली-नेशनल-पार्करूपेण स्थापितम्।'
      }
    ),
    q(
      'psc-06', 'State PSC', 'General Studies',
      { en: 'Indian Polity', hi: 'भारतीय राजव्यवस्था', sa: 'भारतीय-राजव्यवस्था' },
      'medium',
      {
        en: 'The Panchayati Raj system in India received constitutional status through which Amendment Act?',
        hi: 'भारत में पंचायती राज व्यवस्था को संवैधानिक दर्जा किस संविधान संशोधन अधिनियम द्वारा प्रदान किया गया?',
        sa: 'भारते पञ्चायतीराज-व्यवस्थायै संवैधानिकः स्तरः केन संविधान-संशोधनेन प्रदत्तः?'
      },
      {
        en: ['71st Amendment Act', '73rd Amendment Act', '74th Amendment Act', '86th Amendment Act'],
        hi: ['71वाँ संशोधन अधिनियम', '73वाँ संशोधन अधिनियम', '74वाँ संशोधन अधिनियम', '86वाँ संशोधन अधिनियम'],
        sa: ['एकसप्ततितमम् संशोधनम्', 'त्रिसप्ततितमम् संशोधनम्', 'चतुःसप्ततितमम् संशोधनम्', 'षडशीतितमम् संशोधनम्']
      },
      1,
      {
        en: 'The 73rd Constitutional Amendment Act, 1992 added Part IX and the Eleventh Schedule to provide constitutional status to Panchayati Raj institutions.',
        hi: '73वें संविधान संशोधन अधिनियम, 1992 ने भाग IX और 11वीं अनुसूची जोड़कर पंचायती राज संस्थाओं को संवैधानिक मान्यता दी।',
        sa: '१९९२ तमस्य त्रिसप्ततितमस्य संविधानसंशोधनेन नवमः भागः एकादशी अनुसूची च संयुज्य पञ्चायतीराज-संस्थाभ्यः संवैधानिक-मान्यता प्रदत्ता।'
      }
    ),
    q(
      'psc-07', 'State PSC', 'General Studies',
      { en: 'Ancient History', hi: 'प्राचीन भारत का इतिहास', sa: 'प्राचीनः भारतीय-इतिहासः' },
      'medium',
      {
        en: 'Who among the following presided over the First Buddhist Council held at Rajagriha?',
        hi: 'राजगृह में आयोजित प्रथम बौद्ध संगीति की अध्यक्षता निम्नलिखित में से किसने की थी?',
        sa: 'राजगृहे आयोजितायाः प्रथम-बौद्धसङ्गीतेः अध्यक्षता निम्नलिखितेषु केन कृता?'
      },
      {
        en: ['Sabbakami', 'Mahakasyapa', 'Moggaliputta Tissa', 'Vasumitra'],
        hi: ['सब्बकामी', 'महाकश्यप', 'मोग्गलिपुत्त तिस्स', 'वसुमित्र'],
        sa: ['सब्बकामी', 'महाकश्यपः', 'मोग्गलिपुत्त-तिस्सः', 'वसुमित्रः']
      },
      1,
      {
        en: 'The First Buddhist Council (around 483 BCE at Saptaparni Cave, Rajagriha) was presided over by Mahakasyapa under the patronage of King Ajatashatru.',
        hi: 'लगभग 483 ई.पू. में राजगृह की सप्तपर्णी गुफा में राजा अजातशत्रु के संरक्षण में हुई प्रथम बौद्ध संगीति की अध्यक्षता महाकश्यप ने की थी।',
        sa: 'प्रायः ४८३ ई.पू. राजगृहस्य सप्तपर्णीगुहायां राज्ञः अजातशत्रोः संरक्षणे आयोजितायाः प्रथमबौद्धसङ्गीतेः अध्यक्षः महाकश्यपः आसीत्।'
      }
    ),
    q(
      'psc-08', 'State PSC', 'State GK',
      { en: 'BPSC / Bihar Geography', hi: 'BPSC / बिहार का भूगोल', sa: 'BPSC / बिहारस्य भूगोलः' },
      'medium',
      {
        en: 'Which of the following rivers does NOT join the Ganga from its left (northern) bank in Bihar?',
        hi: 'निम्नलिखित में से कौन-सी नदी बिहार में गंगा से बाएँ (उत्तर) किनारे से नहीं मिलती?',
        sa: 'निम्नलिखितेषु का नदी बिहारराज्ये गङ्गायाः वामतटेन (उत्तरतटेन) न मिलति?'
      },
      {
        en: ['Kosi', 'Gandak', 'Son', 'Ghaghara'],
        hi: ['कोसी', 'गंडक', 'सोन', 'घाघरा'],
        sa: ['कोसी', 'गण्डकी', 'शोणनदी (सोन)', 'घाघरा']
      },
      2,
      {
        en: 'The Son river joins the Ganga from its right (southern) bank near Patna, whereas the Ghaghara, Gandak, and Kosi join from the left (northern) bank.',
        hi: 'सोन नदी दक्षिण (दाएँ) किनारे से पटना के समीप गंगा में मिलती है, जबकि घाघरा, गंडक और कोसी उत्तर (बाएँ) किनारे से मिलती हैं।',
        sa: 'शोणनदी पाटलिपुत्रसमीपे दक्षिणतटेन (दक्षिणभागात्) गङ्गायां मिलति, यद्यपि घाघरा-गण्डकी-कोसीनद्यः उत्तरतटेन (वामतटेन) मिलन्ति।'
      }
    ),

    // ==================== ASSISTANT PROFESSOR / UGC-NET / SET — SANSKRIT (3) ====================
    q(
      'net-sa-01', 'Assistant Professor / UGC-NET / SET', 'Sanskrit',
      { en: 'Vyakarana (Panini)', hi: 'व्याकरण (पाणिनि)', sa: 'व्याकरणम् (पाणिनिः)' },
      'easy',
      {
        en: 'How many chapters (Adhyayas) and quarters (Padas) are there in Panini’s Ashtadhyayi?',
        hi: 'महर्षि पाणिनि विरचित ‘अष्टाध्यायी’ में कुल कितने अध्याय और कितने पाद हैं?',
        sa: 'महर्षिपाणिनिविरचिते ‘अष्टाध्याय्यां’ आहत्य कति अध्यायाः कति च पादाः सन्ति?'
      },
      {
        en: ['7 chapters, 28 padas', '8 chapters, 32 padas', '9 chapters, 36 padas', '6 chapters, 24 padas'],
        hi: ['7 अध्याय, 28 पाद', '8 अध्याय, 32 पाद', '9 अध्याय, 36 पाद', '6 अध्याय, 24 पाद'],
        sa: ['सप्त अध्यायाः २८ पादाः', 'अष्ट अध्यायाः ३२ पादाः', 'नव अध्यायाः ३६ पादाः', 'षट् अध्यायाः २४ पादाः']
      },
      1,
      {
        en: 'The Ashtadhyayi consists of 8 chapters (Adhyayas), each divided into 4 quarters (Padas), totaling 32 Padas.',
        hi: 'अष्टाध्यायी में 8 अध्याय हैं और प्रत्येक अध्याय में 4 पाद हैं; अतः कुल 32 पाद हैं।',
        sa: 'अष्टाध्याय्याम् अष्ट अध्यायाः सन्ति। प्रत्येकस्मिन् अध्याये चत्वारः पादाः सन्ति; अतः आहत्य द्वात्रिंशत् (३२) पादाः सन्ति।'
      }
    ),
    q(
      'net-sa-02', 'Assistant Professor / UGC-NET / SET', 'Sanskrit',
      { en: 'Kavyashastra (Poetics)', hi: 'काव्यशास्त्र', sa: 'काव्यशास्त्रम्' },
      'medium',
      {
        en: 'Which classical Sanskrit poetician defined poetry as “Vakyam Rasatmakam Kavyam”?',
        hi: '“वाक्यं रसात्मकं काव्यम्” यह काव्य-लक्षण किस आचार्य का है?',
        sa: '‘वाक्यं रसात्मकं काव्यम्’ इति काव्यलक्षणं कस्य आचार्यस्य वर्तते?'
      },
      {
        en: ['Acharya Mammata', 'Acharya Vishwanatha', 'Acharya Bhamaha', 'Acharya Dandin'],
        hi: ['आचार्य मम्मट', 'आचार्य विश्वनाथ', 'आचार्य भामह', 'आचार्य दण्डी'],
        sa: ['आचार्यमम्मटस्य', 'आचार्यविश्वनाथस्य', 'आचार्यभामहस्य', 'आचार्यदण्डिनः']
      },
      1,
      {
        en: 'Acharya Vishwanatha, author of Sahityadarpana, defined poetry as a sentence whose soul is rasa (aesthetic essence).',
        hi: '‘साहित्यदर्पण’ के रचयिता आचार्य विश्वनाथ ने रसप्रधान काव्यलक्षण “वाक्यं रसात्मकं काव्यम्” प्रस्तुत किया।',
        sa: 'साहित्यदर्पणकारः आचार्यविश्वनाथः ‘वाक्यं रसात्मकं काव्यम्’ इति रसप्रधानं काव्यलक्षणं प्रदत्तवान्।'
      }
    ),
    q(
      'net-sa-03', 'Assistant Professor / UGC-NET / SET', 'Sanskrit',
      { en: 'Vedic Literature', hi: 'वैदिक साहित्य', sa: 'वैदिक-साहित्यम्' },
      'medium',
      {
        en: 'How many Mandalas (books) are there in the Rigveda Samhita?',
        hi: 'ऋग्वेद संहिता में कुल कितने मण्डल हैं?',
        sa: 'ऋग्वेदसंहितायां कति मण्डलानि सन्ति?'
      },
      {
        en: ['8 Mandalas', '10 Mandalas', '12 Mandalas', '7 Mandalas'],
        hi: ['8 मण्डल', '10 मण्डल', '12 मण्डल', '7 मण्डल'],
        sa: ['अष्ट मण्डलानि', 'दश मण्डलानि', 'द्वादश मण्डलानि', 'सप्त मण्डलानि']
      },
      1,
      {
        en: 'The Rigveda Samhita is organized into 10 Mandalas containing 1,028 hymns (Suktas), including the 11 Valakhilya hymns.',
        hi: 'ऋग्वेद संहिता में 10 मण्डल और 1028 सूक्त (11 वालखिल्य सूक्तों सहित) हैं।',
        sa: 'ऋग्वेदसंहितायां दश मण्डलानि १०२८ सूक्तानि (एकादश-वालखिल्यसूक्तैः सहितम्) सन्ति।'
      }
    ),

    // ==================== ASSISTANT PROFESSOR / UGC-NET / SET — HINDI (3) ====================
    q(
      'net-hi-01', 'Assistant Professor / UGC-NET / SET', 'Hindi',
      { en: 'History of Hindi Literature', hi: 'हिन्दी साहित्य का इतिहास', sa: 'हिन्दी-साहित्यस्य इतिहासः' },
      'easy',
      {
        en: 'What name did Acharya Ramchandra Shukla give to the earliest period of Hindi literature (Samvat 1050–1375)?',
        hi: 'आचार्य रामचन्द्र शुक्ल ने हिन्दी साहित्य के प्रथम काल (संवत् 1050–1375) को क्या नाम दिया?',
        sa: 'आचार्यरामचन्द्रशुक्लः हिन्दीसाहित्यस्य प्रथमकालं (संवत् १०५०–१३७५) किं नाम प्रदत्तवान्?'
      },
      {
        en: ['Adikal', 'Veergatha Kal', 'Siddha-Samanta Kal', 'Charan Kal'],
        hi: ['आदिकाल', 'वीरगाथा काल', 'सिद्ध-सामन्त काल', 'चारण काल'],
        sa: ['आदिकालः', 'वीरगाथाकालः', 'सिद्ध-सामन्तकालः', 'चारणकालः']
      },
      1,
      {
        en: 'In his landmark "Hindi Sahitya ka Itihas" (1929), Acharya Ramchandra Shukla termed Samvat 1050–1375 "Veergatha Kal" (Age of Heroic Ballads).',
        hi: 'आचार्य रामचन्द्र शुक्ल ने अपने इतिहास ग्रंथ ‘हिन्दी साहित्य का इतिहास’ (1929) में संवत् 1050–1375 को ‘वीरगाथा काल’ नाम दिया।',
        sa: 'आचार्यरामचन्द्रशुक्लः स्वग्रन्थे ‘हिन्दी साहित्य का इतिहास’ (१९२९) संवत् १०५०–१३७५ अवधिं ‘वीरगाथाकालः’ इति अभिहितवान्।'
      }
    ),
    q(
      'net-hi-02', 'Assistant Professor / UGC-NET / SET', 'Hindi',
      { en: 'Hindi Epics', hi: 'महाकाव्य परंपरा', sa: 'हिन्दी-महाकाव्यानि' },
      'medium',
      {
        en: 'How many cantos (Sargas) are there in Jaishankar Prasad’s celebrated Hindi epic "Kamayani"?',
        hi: 'जयशंकर प्रसाद कृत महाकाव्य ‘कामायनी’ में कुल कितने सर्ग हैं?',
        sa: 'जयशङ्करप्रसादविरचिते ‘कामायनी’ महाकाव्ये आहत्य कति सर्गाः सन्ति?'
      },
      {
        en: ['Twelve', 'Fifteen', 'Seventeen', 'Eighteen'],
        hi: ['बारह', 'पंद्रह', 'सत्रह', 'अठारह'],
        sa: ['द्वादश', 'पञ्चदश', 'सप्तदश', 'अष्टादश']
      },
      1,
      {
        en: 'Kamayani (1935) contains 15 Sargas, opening with "Chinta" (Anxiety) and culminating in "Ananda" (Bliss).',
        hi: '‘कामायनी’ (1935) में कुल 15 सर्ग हैं — यह ‘चिंता’ सर्ग से प्रारंभ होकर ‘आनंद’ सर्ग पर पूर्ण होती है।',
        sa: '‘कामायनी’ (१९३५) महाकाव्ये पञ्चदश सर्गाः सन्ति — ‘चिन्ता’ सर्गात् आरभ्य ‘आनन्द’ सर्गे समाप्यते।'
      }
    ),
    q(
      'net-hi-03', 'Assistant Professor / UGC-NET / SET', 'Hindi',
      { en: 'Bhakti Period / Ashtachhap', hi: 'भक्तिकाल एवं अष्टछाप', sa: 'भक्तिकालः अष्टछापश्च' },
      'medium',
      {
        en: 'Who among the Ashtachhap poets is celebrated as the "Emperor of Vatsalya Rasa" (filial devotion poetry)?',
        hi: '‘अष्टछाप’ के कवियों में सबसे प्रमुख और ‘वात्सल्य रस के सम्राट’ किसे माना जाता है?',
        sa: '‘अष्टछाप’ कविषु प्रमुखः ‘वात्सल्यरस-सम्राट्’ च कः मन्यते?'
      },
      {
        en: ['Nandadas', 'Surdas', 'Paramanandadas', 'Kumbhandas'],
        hi: ['नन्ददास', 'सूरदास', 'परमानन्ददास', 'कुम्भनदास'],
        sa: ['नन्ददासः', 'सूरदासः', 'परमानन्ददासः', 'कुम्भनदासः']
      },
      1,
      {
        en: 'Within the Pushtimarg devotional tradition, Surdas is hailed as the supreme poet of Vatsalya (parental love) and Sringara rasas.',
        hi: 'पुष्टिमार्ग की भक्ति परंपरा में अष्टछाप के प्रमुख कवि सूरदास को ‘वात्सल्य एवं शृंगार रस का सम्राट’ कहा जाता है।',
        sa: 'पुष्टिमार्ग-भक्तिपरम्परायाम् अष्टछापस्य प्रमुखः कविः सूरदासः ‘वात्सल्य-शृङ्गाररसयोः सम्राट्’ इति कीर्त्यते।'
      }
    ),

    // ==================== ASSISTANT PROFESSOR / UGC-NET / SET — ENGLISH (3) ====================
    q(
      'net-en-01', 'Assistant Professor / UGC-NET / SET', 'English',
      { en: 'Literary Criticism', hi: 'साहित्यिक आलोचना', sa: 'साहित्य-समीक्षा' },
      'medium',
      {
        en: 'Who coined the critical term "Objective Correlative" in his 1919 essay on Hamlet?',
        hi: 'हैमलेट पर अपने 1919 के निबंध में ‘ऑब्जेक्टिव कोरिलेटिव’ (वस्तुनिष्ठ समीकरण) शब्द किसने गढ़ा?',
        sa: '१९१९ तमे वर्षे ‘हैमलेट्’ निबन्धे ‘ऑब्जेक्टिव् कोरिलेटिव्’ (वस्तुनिष्ठ-समीकरणम्) इति समीक्षापदं केन निर्मितम्?'
      },
      {
        en: ['I. A. Richards', 'T. S. Eliot', 'F. R. Leavis', 'Cleanth Brooks'],
        hi: ['आई. ए. रिचर्ड्स', 'टी. एस. इलियट', 'एफ़. आर. लीविस', 'क्लींथ ब्रूक्स'],
        sa: ['आई. ए. रिचर्ड्सः', 'टी. एस. इलियटः', 'एफ़. आर. लीविसः', 'क्लींथ् ब्रूक्सः']
      },
      1,
      {
        en: 'T. S. Eliot introduced "Objective Correlative" in "Hamlet and His Problems" (1919) to denote a set of objects, situation, or chain of events evoking a specific emotion.',
        hi: 'टी. एस. इलियट ने अपने निबंध “हैमलेट एंड हिज़ प्रॉब्लम्स” (1919) में किसी विशिष्ट भाव की अभिव्यक्ति हेतु वस्तुओं/स्थितियों के समीकरण को यह नाम दिया।',
        sa: 'टी. एस. इलियटमहोदयः स्वनिबन्धे विशिष्टभावनायाः अभिव्यक्तये वस्तु-परिस्थितिसमूहं सूचयितुम् इदं पदं प्रदत्तवान्।'
      }
    ),
    q(
      'net-en-02', 'Assistant Professor / UGC-NET / SET', 'English',
      { en: 'Romantic Poetry', hi: 'रोमांटिक काव्य', sa: 'रोमांटिक्-काव्यम्' },
      'easy',
      {
        en: 'The collection "Lyrical Ballads" (1798), which inaugurated the English Romantic Movement, was jointly published by:',
        hi: 'अंग्रेज़ी रोमांटिक आंदोलन का शुभारंभ करने वाला काव्य-संग्रह ‘लिरिकल बैलेड्स’ (1798) किन दो कवियों द्वारा संयुक्त रूप से प्रकाशित किया गया?',
        sa: 'आङ्ग्ल-रोमांटिक्-आन्दोलनस्य आरम्भकं ‘लिरिकल् बैलेड्स’ (१७९८) काव्यसङ्ग्रहं कौ कविद्वयं मिलित्वा प्रकाशितवन्तौ?'
      },
      {
        en: ['Keats and Shelley', 'Wordsworth and Coleridge', 'Byron and Scott', 'Blake and Wordsworth'],
        hi: ['कीट्स एवं शेली', 'वर्ड्सवर्थ एवं कॉलरिज', 'बायरन एवं स्कॉट', 'ब्लेक एवं वर्ड्सवर्थ'],
        sa: ['कीट्सः शेली च', 'वर्ड्सवर्थः कॉलरिजश्च', 'बायरनः स्कॉटश्च', 'ब्लेकः वर्ड्सवर्थश्च']
      },
      1,
      {
        en: 'William Wordsworth and Samuel Taylor Coleridge jointly published Lyrical Ballads in 1798; Wordsworth added the celebrated Preface in 1800.',
        hi: 'विलियम वर्ड्सवर्थ और सैमुअल टेलर कॉलरिज ने 1798 में संयुक्त रूप से ‘लिरिकल बैलेड्स’ प्रकाशित किया; 1800 में वर्ड्सवर्थ ने इसकी प्रसिद्ध भूमिका जोड़ी।',
        sa: 'विलियम्-वर्ड्सवर्थः सैमुअल्-टेलर्-कॉलरिजश्च १७९८ तमे वर्षे मिलित्वा ‘लिरिकल् बैलेड्स’ प्रकाशितवन्तौ।'
      }
    ),
    q(
      'net-en-03', 'Assistant Professor / UGC-NET / SET', 'English',
      { en: 'Figures of Speech', hi: 'अलंकार एवं भाषाविज्ञान', sa: 'आङ्ग्ल-अलंकाराः' },
      'medium',
      {
        en: 'Identify the figure of speech in the line: "The pen is mightier than the sword."',
        hi: 'इस अंग्रेज़ी वाक्य में प्रयुक्त अलंकार पहचानें: "The pen is mightier than the sword." (कलम तलवार से अधिक शक्तिशाली है।)',
        sa: 'अस्मिन् आङ्ग्लवाक्ये प्रयुक्तम् अलङ्कारं चिनुत: "The pen is mightier than the sword." (लेखनी असितः बलवत्तरा अस्ति।)'
      },
      {
        en: ['Simile', 'Metonymy', 'Oxymoron', 'Apostrophe'],
        hi: ['उपमा (Simile)', 'लक्षणा / मेटोनिमी (Metonymy)', 'विरोधाभास (Oxymoron)', 'संबोधन (Apostrophe)'],
        sa: ['उपमा (Simile)', 'लक्षणा / लाक्षणिकप्रयोगः (Metonymy)', 'विरोधाभासः (Oxymoron)', 'सम्बोधनम् (Apostrophe)']
      },
      1,
      {
        en: 'Metonymy substitutes the name of a closely associated object ("pen" for writing/ideas, "sword" for warfare) for the concept itself.',
        hi: 'मेटोनिमी (लक्षणा) में किसी भाव या संस्था के स्थान पर उससे संबद्ध वस्तु का प्रयोग होता है — यहाँ ‘कलम’ लेखन/विचार का और ‘तलवार’ युद्धशक्ति का प्रतीक है।',
        sa: 'लक्षणायां (Metonymy) कस्यचित् विचारस्य स्थाने तत्सम्बद्धं वस्तु प्रयुज्यते — अत्र ‘लेखनी’ लेखनस्य ‘असिः’ च युद्धशक्तेः प्रतीकौ स्तः।'
      }
    ),

    // ==================== ASSISTANT PROFESSOR / UGC-NET / SET — SCIENCE (3) ====================
    q(
      'net-sci-01', 'Assistant Professor / UGC-NET / SET', 'Science',
      { en: 'Quantum Physics', hi: 'क्वांटम भौतिकी', sa: 'क्वाण्टम्-भौतिकविज्ञानम्' },
      'medium',
      {
        en: 'According to Heisenberg’s Uncertainty Principle, which pair of canonically conjugate observables cannot both be measured simultaneously with arbitrary precision?',
        hi: 'हाइजेनबर्ग के अनिश्चितता सिद्धांत के अनुसार किन दो संयुग्मी राशियों को एक साथ पूर्ण यथार्थता से नहीं मापा जा सकता?',
        sa: 'हाइजेनबर्गस्य अनिश्चितता-सिद्धान्तानुसारं के द्वे राशी युगपत् पूर्ण-शुद्धतया मापयितुं न शक्येते?'
      },
      {
        en: [
          'Mass and charge',
          'Position and linear momentum',
          'Velocity and wavelength of light in vacuum',
          'Temperature and volume'
        ],
        hi: [
          'द्रव्यमान एवं आवेश',
          'स्थिति एवं रैखिक संवेग',
          'निर्वात में प्रकाश का वेग एवं तरंगदैर्ध्य',
          'तापमान एवं आयतन'
        ],
        sa: [
          'द्रव्यमानम् आवेशश्च',
          'स्थितिः रैखिक-संवेगश्च',
          'निर्वाते प्रकाशस्य वेगः तरङ्गदैर्ध्यं च',
          'तापमानम् आयतनं च'
        ]
      },
      1,
      {
        en: 'Heisenberg’s Uncertainty Principle states that Δx · Δp ≥ ħ / 2, placing a fundamental quantum limit on simultaneously measuring position and momentum.',
        hi: 'हाइजेनबर्ग के सिद्धांत (Δx · Δp ≥ ħ/2) के अनुसार किसी कण की स्थिति और संवेग दोनों को एक ही क्षण में पूर्ण सटीकता से मापना असंभव है।',
        sa: 'हाइजेनबर्ग-सिद्धान्तानुसारं (Δx · Δp ≥ ħ/२) कस्यचित् कणस्य स्थितिः संवेगश्च युगपत् यथार्थतया मापयितुम् असम्भवम् अस्ति।'
      }
    ),
    q(
      'net-sci-02', 'Assistant Professor / UGC-NET / SET', 'Science',
      { en: 'Physical Chemistry', hi: 'भौतिक रसायन', sa: 'भौतिक-रसायनशास्त्रम्' },
      'easy',
      {
        en: 'At 25 °C (298 K), what is the pH of a neutral aqueous solution?',
        hi: '25 °C (298 K) तापमान पर किसी उदासीन जलीय विलयन का pH मान कितना होता है?',
        sa: '२५ °C (२९८ K) तापमाने उदासीन-जलीय-विलयनस्य pH मानं किं भवति?'
      },
      {
        en: ['0', '5.5', '7.0', '14.0'],
        hi: ['0', '5.5', '7.0', '14.0'],
        sa: ['०', '५.५', '७.०', '१४.०']
      },
      2,
      {
        en: 'At 25 °C, Kw = 1.0 × 10⁻¹⁴, so [H⁺] = [OH⁻] = 1.0 × 10⁻⁷ M, giving pH = −log₁₀(10⁻⁷) = 7.0.',
        hi: '25 °C पर जल का आयनिक गुणनफल Kw = 1.0 × 10⁻¹⁴ होता है; उदासीन विलयन में [H⁺] = 10⁻⁷ M होने से pH = 7.0 आता है।',
        sa: '२५ °C तापमाने Kw = १.० × १०⁻¹⁴ भवति, अतः उदासीन-विलयने [H⁺] = १०⁻⁷ M इति कारणेन pH = ७.० भवति।'
      }
    ),
    q(
      'net-sci-03', 'Assistant Professor / UGC-NET / SET', 'Science',
      { en: 'Cell Biology', hi: 'कोशिका जीवविज्ञान', sa: 'कोशिका-जीवविज्ञानम्' },
      'medium',
      {
        en: 'During cellular respiration, the Krebs cycle (citric acid cycle) takes place in which cellular compartment of eukaryotes?',
        hi: 'कोशिकीय श्वसन के दौरान यूकैरियोटिक कोशिकाओं में क्रेब्स चक्र (साइट्रिक अम्ल चक्र) किस कोशिकांग में संपन्न होता है?',
        sa: 'कोशिकीय-श्वसनकाले यूकैरियोटिक्-कोशिकायां क्रेब्स-चक्रं (साइट्रिक्-अम्ल-चक्रम्) कुत्र सम्पद्यते?'
      },
      {
        en: ['Cytoplasm', 'Mitochondrial matrix', 'Rough endoplasmic reticulum', 'Nucleolus'],
        hi: ['कोशिकाद्रव्य (Cytoplasm)', 'माइटोकॉन्ड्रियल मैट्रिक्स', 'खुरदरी अंतर्द्रव्यी जालिका', 'केंद्रिका (Nucleolus)'],
        sa: ['कोशिकाद्रव्ये (Cytoplasm)', 'माइटोकॉण्ड्रियल-मैट्रिक्समध्ये', 'अन्तर्द्रव्यीय-जालिकायाम्', 'केन्द्रिकायाम्']
      },
      1,
      {
        en: 'In eukaryotic cells, pyruvate is oxidized and enters the Krebs cycle inside the mitochondrial matrix, producing NADH, FADH₂, and GTP/ATP.',
        hi: 'यूकैरियोटिक कोशिकाओं में पाइरूवेट के ऑक्सीकरण के बाद क्रेब्स चक्र माइटोकॉन्ड्रिया के मैट्रिक्स में होता है, जिससे NADH, FADH₂ और ATP बनते हैं।',
        sa: 'यूकैरियोटिक्-कोशिकासु पाइरूवेट-ऑक्सीकरणानन्तरं क्रेब्सचक्रं माइटोकॉण्ड्रिया-मैट्रिक्समध्ये सम्पद्यते।'
      }
    ),

    // ==================== ASSISTANT PROFESSOR / UGC-NET / SET — SOCIAL SCIENCE (3) ====================
    q(
      'net-ss-01', 'Assistant Professor / UGC-NET / SET', 'Social Science',
      { en: 'Sociology', hi: 'समाजशास्त्र', sa: 'समाजशास्त्रम्' },
      'medium',
      {
        en: 'Who coined the term "Sanskritization" to explain upward social mobility among lower castes in India?',
        hi: 'भारत में निम्न जातियों की ऊर्ध्व सामाजिक गतिशीलता समझाने के लिए ‘संस्कृतीकरण’ (Sanskritization) अवधारणा किसने प्रतिपादित की?',
        sa: 'भारते सामाजिक-ऊर्ध्वगतिं व्याख्यातुं ‘संस्कृतीकरणम्’ इति संकल्‍पना केन प्रतिपादिता?'
      },
      {
        en: ['G. S. Ghurye', 'M. N. Srinivas', 'André Béteille', 'Yogendra Singh'],
        hi: ['जी. एस. घुर्ये', 'एम. एन. श्रीनिवास', 'आंद्रे बेताई', 'योगेंद्र सिंह'],
        sa: ['जी. एस. घुर्ये', 'एम. एन. श्रीनिवासः', 'आन्द्रे बेताई', 'योगेन्द्रसिंहः']
      },
      1,
      {
        en: 'M. N. Srinivas introduced "Sanskritization" in his 1952 study of the Coorgs of South India to describe how lower castes adopt higher-caste customs and rituals.',
        hi: 'एम. एन. श्रीनिवास ने 1952 में दक्षिण भारत के कुर्ग समुदाय के अध्ययन में ‘संस्कृतीकरण’ शब्द प्रस्तुत किया था।',
        sa: 'एम. एन. श्रीनिवासः १९५२ तमे वर्षे दक्षिणभारतस्य कुर्गसमुदायस्य अध्ययने ‘संस्कृतीकरणम्’ इति पदं प्रस्तुतवान्।'
      }
    ),
    q(
      'net-ss-02', 'Assistant Professor / UGC-NET / SET', 'Social Science',
      { en: 'Microeconomics', hi: 'व्यष्टि अर्थशास्त्र', sa: 'व्यष्टि-अर्थशास्त्रम्' },
      'medium',
      {
        en: 'In microeconomics, a "Giffen good" is characterized by which unusual property?',
        hi: 'व्यष्टि अर्थशास्त्र में ‘गिफ़ेन वस्तु’ (Giffen good) की मुख्य विशिष्टता क्या है?',
        sa: 'व्यष्टि-अर्थशास्त्रे ‘गिफ़ेन्-वस्तुनः’ (Giffen Good) असामान्यं लक्षणं किम् अस्ति?'
      },
      {
        en: [
          'Zero income elasticity',
          'An upward-sloping demand curve where quantity demanded rises as price rises',
          'Infinite price elasticity of supply',
          'Perfect substitutability with luxury goods'
        ],
        hi: [
          'शून्य आय लोच',
          'ऊपर की ओर बढ़ता माँग वक्र, जहाँ कीमत बढ़ने पर माँग बढ़ती है',
          'पूर्ति की अनंत कीमत लोच',
          'विलासिता वस्तुओं से पूर्ण प्रतिस्थापनीयता'
        ],
        sa: [
          'शून्य-आय-लोचः',
          'ऊर्ध्वगामी माँगवक्रः, यत्र मूल्यवृद्ध्या सह माँग अपि वर्धते',
          'पूर्तेः अनन्त-मूल्यलोचः',
          'विलासितावस्तुभिः सह पूर्णप्रतिस्थापनम्'
        ]
      },
      1,
      {
        en: 'For a Giffen good (a strongly inferior staple), the negative income effect outweighs the substitution effect, causing demand to rise when price rises.',
        hi: 'गिफ़ेन वस्तु में ऋणात्मक आय प्रभाव, प्रतिस्थापन प्रभाव से अधिक प्रबल हो जाता है, जिससे मूल्य बढ़ने पर भी उसकी माँग बढ़ जाती है।',
        sa: 'गिफ़ेन्-वस्तुषु ऋणात्मकः आयप्रभावः प्रतिस्थापनप्रभावात् प्रबलतरः भवति, अतः मूल्यवृद्धौ अपि तासां माँग वर्धते।'
      }
    ),
    q(
      'net-ss-03', 'Assistant Professor / UGC-NET / SET', 'Social Science',
      { en: 'Political Theory', hi: 'राजनीतिक सिद्धांत', sa: 'राजनीतिक-सिद्धान्तः' },
      'medium',
      {
        en: 'John Rawls’ famous thought experiment "The Veil of Ignorance" is developed in which seminal work?',
        hi: 'जॉन रॉल्स का प्रसिद्ध विचार-प्रयोग ‘अज्ञानता का आवरण’ (Veil of Ignorance) उनकी किस प्रमुख कृति में प्रस्तुत है?',
        sa: 'जॉन्-रॉल्समहोदयस्य प्रसिद्धः विचारप्रयोगः ‘अज्ञानतायाः आवरणम्’ (Veil of Ignorance) कस्मिन् ग्रन्थे प्रतिपादितः?'
      },
      {
        en: ['On Liberty', 'A Theory of Justice', 'The Social Contract', 'Anarchy, State, and Utopia'],
        hi: ['ऑन लिबर्टी', 'ए थ्योरी ऑफ़ जस्टिस (न्याय का सिद्धांत)', 'द सोशल कॉन्ट्रैक्ट', 'एनार्की, स्टेट एंड यूटोपिया'],
        sa: ['ऑन् लिबर्टी', 'ए थ्योरी ऑफ़ जस्टिस् (न्यायसिद्धान्तः)', 'द सोशल कॉन्ट्रैक्ट्', 'एनार्की स्टेट् एण्ड् यूटोपिया']
      },
      1,
      {
        en: 'In "A Theory of Justice" (1971), John Rawls uses the Veil of Ignorance in the Original Position to derive impartial principles of justice as fairness.',
        hi: '1971 में प्रकाशित “ए थ्योरी ऑफ़ जस्टिस” में रॉल्स ने निष्पक्ष न्याय के सिद्धांत प्रतिपादित करने हेतु ‘अज्ञानता के आवरण’ का उपयोग किया।',
        sa: '१९७१ तमे वर्षे प्रकाशिते ‘ए थ्योरी ऑफ़ जस्टिस्’ ग्रन्थे रॉल्सः निष्पक्षन्यायसिद्धान्तान् प्राप्तुम् अज्ञानता-आवरणस्य उपयोगं कृतवान्।'
      }
    ),

    // ==================== ASSISTANT PROFESSOR / UGC-NET / SET — PSYCHOLOGY (3) ====================
    q(
      'net-psy-01', 'Assistant Professor / UGC-NET / SET', 'Psychology',
      { en: 'Learning Theories', hi: 'अधिगम सिद्धांत', sa: 'अधिगम-सिद्धान्ताः' },
      'easy',
      {
        en: 'Classical conditioning was systematically discovered and demonstrated using salivation in dogs by:',
        hi: 'कुत्तों में लार स्राव प्रयोग द्वारा ‘शास्त्रीय अनुबंधन’ (Classical Conditioning) की व्यवस्थित खोज किसने की?',
        sa: 'श्वान-लालास्राव-प्रयोगेण ‘शास्त्रीय-अनुबन्धनस्य’ (Classical Conditioning) अन्वेषणं केन कृतम्?'
      },
      {
        en: ['B. F. Skinner', 'Ivan Pavlov', 'Albert Bandura', 'Edward Thorndike'],
        hi: ['बी. एफ़. स्किनर', 'इवान पावलोव', 'अल्बर्ट बंडूरा', 'एडवर्ड थार्नडाइक'],
        sa: ['बी. एफ़. स्किनरः', 'इवान् पावलोवः', 'अल्बर्ट् बण्डूरा', 'एडवर्ड् थॉर्नडाइकः']
      },
      1,
      {
        en: 'Russian physiologist Ivan Pavlov discovered classical conditioning while studying digestive reflexes in dogs, pairing a neutral bell stimulus with food.',
        hi: 'रूसी शरीर-क्रिया विज्ञानी इवान पावलोव ने कुत्तों के पाचन प्रतिवर्त का अध्ययन करते हुए घंटी और भोजन के युग्मन से शास्त्रीय अनुबंधन खोजा।',
        sa: 'रूसदेशीयः वैज्ञानिकः इवान् पावलोवः घण्टानादं भोजनेन सह संयोज्य शास्त्रीय-अनुबन्धनस्य आविष्कारं कृतवान्।'
      }
    ),
    q(
      'net-psy-02', 'Assistant Professor / UGC-NET / SET', 'Psychology',
      { en: 'Motivation & Personality', hi: 'अभिप्रेरणा एवं व्यक्तित्व', sa: 'अभिप्रेरणा व्यक्तित्वं च' },
      'easy',
      {
        en: 'In Abraham Maslow’s original 5-level Hierarchy of Needs, which need sits at the very apex (top)?',
        hi: 'अब्राहम मैस्लो के मूल 5-स्तरीय आवश्यकता पदानुक्रम में सबसे शीर्ष पर कौन-सी आवश्यकता होती है?',
        sa: 'अब्राहम्-मैस्लोमहोदयस्य पञ्चस्तरीय-आवश्यकता-सोपानक्रमे सर्वोच्चशिखरे का आवश्यकता अस्ति?'
      },
      {
        en: ['Esteem needs', 'Safety needs', 'Self-actualization', 'Belongingness and love'],
        hi: ['सम्मान की आवश्यकताएँ', 'सुरक्षा की आवश्यकताएँ', 'आत्म-सिद्धि (Self-actualization)', 'स्नेह एवं अपनत्व'],
        sa: ['सम्मान-आवश्यकता', 'सुरक्षा-आवश्यकता', 'आत्मसिद्धिः (Self-actualization)', 'स्नेहः सम्बन्धश्च']
      },
      2,
      {
        en: 'Maslow’s hierarchy progresses from physiological → safety → love/belonging → esteem → self-actualization (realizing one’s full potential).',
        hi: 'मैस्लो का क्रम: शारीरिक → सुरक्षा → प्रेम/अपनत्व → सम्मान → आत्म-सिद्धि (अपनी पूर्ण क्षमता की प्राप्ति)।',
        sa: 'मैस्लो-क्रमः: शारीरिकी → सुरक्षा → स्नेहः → सम्मानः → आत्मसिद्धिः (स्वपूर्णक्षमतायाः साक्षात्कारः)।'
      }
    ),
    q(
      'net-psy-03', 'Assistant Professor / UGC-NET / SET', 'Psychology',
      { en: 'Cognitive Development', hi: 'संज्ञानात्मक विकास', sa: 'संज्ञानात्मक-विकासः' },
      'medium',
      {
        en: 'According to Jean Piaget, "object permanence" primarily develops during which stage of cognitive development?',
        hi: 'जीन पियाजे के अनुसार ‘वस्तु स्थायित्व’ (Object Permanence) संज्ञानात्मक विकास की किस अवस्था में विकसित होता है?',
        sa: 'जीन्-पियाजेमतेन ‘वस्तु-स्थायित्वम्’ संज्ञानात्मक-विकासस्य कस्याम् अवस्थायां विकसति?'
      },
      {
        en: [
          'Sensorimotor stage (0–2 years)',
          'Preoperational stage (2–7 years)',
          'Concrete operational stage (7–11 years)',
          'Formal operational stage (11+ years)'
        ],
        hi: [
          'संवेदी-गामक अवस्था (0–2 वर्ष)',
          'पूर्व-संक्रियात्मक अवस्था (2–7 वर्ष)',
          'मूर्त संक्रियात्मक अवस्था (7–11 वर्ष)',
          'औपचारिक संक्रियात्मक अवस्था (11+ वर्ष)'
        ],
        sa: [
          'संवेदि-गामक-अवस्था (०–२ वर्षाणि)',
          'पूर्व-संक्रियात्मक-अवस्था (२–७ वर्षाणि)',
          'मूर्त-संक्रियात्मक-अवस्था (७–११ वर्षाणि)',
          'औपचारिक-संक्रियात्मक-अवस्था (११+ वर्षाणि)'
        ]
      },
      0,
      {
        en: 'Object permanence — the understanding that objects continue to exist even when out of sight — emerges during the sensorimotor stage (around 8–12 months).',
        hi: 'वस्तु स्थायित्व — यह समझ कि कोई वस्तु दिखाई न देने पर भी अस्तित्व में रहती है — संवेदी-गामक अवस्था (लगभग 8–12 माह) में विकसित होती है।',
        sa: 'दृष्टिगोचरे नसति अपि वस्तुनः अस्तित्वं भवति इति बोधः संवेदि-गामक-अवस्थायाम् (८–१२ मासेषु) जायते।'
      }
    ),

    // ==================== ASSISTANT PROFESSOR / UGC-NET / SET — MATHEMATICS (3) ====================
    q(
      'net-math-01', 'Assistant Professor / UGC-NET / SET', 'Mathematics',
      { en: 'Linear Algebra', hi: 'रैखिक बीजगणित', sa: 'रैखिक-बीजगणितम्' },
      'medium',
      {
        en: 'For a 2×2 matrix A = [[3, 1], [0, 5]], what are its eigenvalues?',
        hi: '2×2 आव्यूह (Matrix) A = [[3, 1], [0, 5]] के आइगेन मान (Eigenvalues) क्या हैं?',
        sa: '२×२ आव्यूहस्य A = [[३, १], [०, ५]] आइगेन्-मानानि (Eigenvalues) कानि सन्ति?'
      },
      {
        en: ['3 and 5', '0 and 8', '1 and 3', '3 and 15'],
        hi: ['3 और 5', '0 और 8', '1 और 3', '3 और 15'],
        sa: ['३ तथा ५', '० तथा ८', '१ तथा ३', '३ तथा १५']
      },
      0,
      {
        en: 'A is an upper triangular matrix. The eigenvalues of any triangular matrix are simply its diagonal entries: 3 and 5.',
        hi: 'A एक उपरि त्रिभुजाकार आव्यूह है; किसी भी त्रिभुजाकार आव्यूह के आइगेन मान उसके मुख्य विकर्ण के अवयव होते हैं — अतः 3 और 5।',
        sa: 'A उपरि-त्रिभुजाकारः आव्यूहः अस्ति। त्रिभुजाकार-आव्यूहस्य आइगेन्-मानानि तस्य मुख्यविकर्ण-अवयवाः (३ तथा ५) एव भवन्ति।'
      }
    ),
    q(
      'net-math-02', 'Assistant Professor / UGC-NET / SET', 'Mathematics',
      { en: 'Calculus', hi: 'कलन (Calculus)', sa: 'कलनशास्त्रम्' },
      'medium',
      {
        en: 'What is the value of the standard Gaussian integral ∫_{-∞}^{∞} e^{-x²} dx?',
        hi: 'मानक गाउसियन समाकल ∫_{-∞}^{∞} e^{-x²} dx का मान क्या होता है?',
        sa: 'मानक-गाउसियन्-समाकलस्य ∫_{-∞}^{∞} e^{-x²} dx मानं किं भवति?'
      },
      {
        en: ['π', '√π', 'π / 2', '1 / √π'],
        hi: ['π', '√π', 'π / 2', '1 / √π'],
        sa: ['π', '√π', 'π / २', '१ / √π']
      },
      1,
      {
        en: 'By squaring the integral and converting to polar coordinates, I² = ∫₀^{2π} ∫₀^{∞} r e^{-r²} dr dθ = π, so I = √π.',
        hi: 'समाकल का वर्ग करके ध्रुवीय निर्देशांकों में बदलने पर I² = π प्राप्त होता है, अतः I = √π।',
        sa: 'समाकलस्य वर्गं कृत्वा ध्रुवीयनिर्देशाङ्केषु परिवर्तने I² = π प्राप्यते, अतः I = √π।'
      }
    ),
    q(
      'net-math-03', 'Assistant Professor / UGC-NET / SET', 'Mathematics',
      { en: 'Abstract Algebra', hi: 'अमूर्त बीजगणित', sa: 'अमूर्त-बीजगणितम्' },
      'hard',
      {
        en: 'According to Lagrange’s Theorem, if G is a finite group of order 12, which of the following CANNOT be the order of a subgroup H of G?',
        hi: 'लैग्रेंज प्रमेय के अनुसार यदि G कोटि 12 का परिमित समूह है, तो निम्नलिखित में से कौन-सी संख्या उसके उपसमूह H की कोटि नहीं हो सकती?',
        sa: 'लैग्रेंज-प्रमेयानुसारं यदि G १२-कोटेः परिमितसमूहः अस्ति, तर्हि का संख्या तस्य उपसमूहस्य H कोटिः भवितुं न अर्हति?'
      },
      {
        en: ['3', '4', '5', '6'],
        hi: ['3', '4', '5', '6'],
        sa: ['३', '४', '५', '६']
      },
      2,
      {
        en: 'Lagrange’s Theorem states that the order of any subgroup H must divide the order of the finite group G. Since 5 does not divide 12, no subgroup of order 5 can exist.',
        hi: 'लैग्रेंज प्रमेय के अनुसार प्रत्येक उपसमूह की कोटि, मूल समूह की कोटि को पूर्णतः विभाजित करती है। चूँकि 5 संख्या 12 को विभाजित नहीं करती, इसलिए कोटि 5 का उपसमूह संभव नहीं।',
        sa: 'लैग्रेंज-प्रमेयानुसारम् उपसमूहस्य कोटिः समूहकोटिं विभजति। यतः ५ संख्या १२ न विभजति, अतः ५-कोटेः उपसमूहः असम्भवः।'
      }
    ),

    // ==================== ASSISTANT PROFESSOR / UGC-NET / SET — PAPER 1 (3) ====================
    q(
      'net-p1-01', 'Assistant Professor / UGC-NET / SET', 'Teaching & Research Aptitude',
      { en: 'Research Aptitude', hi: 'शोध अभिवृत्ति', sa: 'शोध-अभिवृत्तिः' },
      'medium',
      {
        en: 'In hypothesis testing, rejecting a TRUE null hypothesis (H₀) is known as:',
        hi: 'परिकल्पना परीक्षण में किसी सत्य शून्य परिकल्पना (H₀) को अस्वीकार करना क्या कहलाता है?',
        sa: 'परिकल्पना-परीक्षणे सत्यां शून्यपरिकल्पनां (H₀) अस्वीकर्तुं किं कथ्यते?'
      },
      {
        en: ['Type I Error (α)', 'Type II Error (β)', 'Sampling Bias', 'Standard Error'],
        hi: ['प्रकार-I त्रुटि (α)', 'प्रकार-II त्रुटि (β)', 'प्रतिचयन पूर्वाग्रह', 'मानक त्रुटि'],
        sa: ['प्रथम-प्रकार-त्रुटिः (α)', 'द्वितीय-प्रकार-त्रुटिः (β)', 'प्रतिचयन-पूर्वाग्रहः', 'मानक-त्रुटिः']
      },
      0,
      {
        en: 'A Type I Error (false positive, probability α) occurs when we reject a null hypothesis that is actually true. Failing to reject a false H₀ is a Type II Error (β).',
        hi: 'सत्य शून्य परिकल्पना (H₀) को अस्वीकार करना प्रकार-I त्रुटि (α) कहलाता है, जबकि असत्य H₀ को स्वीकार कर लेना प्रकार-II त्रुटि (β) कहलाता है।',
        sa: 'सत्यायाः शून्यपरिकल्पनायाः अस्वीकरणं प्रथमप्रकार-त्रुटिः (α) इति, असत्यायाः अस्वीकरण-अभावश्च द्वितीयप्रकार-त्रुटिः (β) इति कथ्यते।'
      }
    ),
    q(
      'net-p1-02', 'Assistant Professor / UGC-NET / SET', 'Teaching & Research Aptitude',
      { en: 'Teaching Aptitude', hi: 'शिक्षण अभिवृत्ति', sa: 'शिक्षण-अभिवृत्तिः' },
      'easy',
      {
        en: 'Which level of teaching focuses on rote memorization and recall of facts without deep conceptual integration?',
        hi: 'शिक्षण का कौन-सा स्तर गहन अवधारणात्मक एकीकरण के बिना तथ्यों को रटने और स्मरण करने पर केंद्रित है?',
        sa: 'शिक्षणस्य कः स्तरः केवलं तथ्यानां स्मरणे कण्ठस्थीकरणे च केन्द्रितः अस्ति?'
      },
      {
        en: ['Memory level (Herbart)', 'Understanding level (Morrison)', 'Reflective level (Hunt)', 'Autonomous level'],
        hi: ['स्मृति स्तर (हर्बर्ट)', 'अवबोध स्तर (मॉरिसन)', 'चिंतन स्तर (हंट)', 'स्वायत्त स्तर'],
        sa: ['स्मृति-स्तरः (हर्बर्टः)', 'अवबोध-स्तरः (मॉरिसनः)', 'चिन्तन-स्तरः (हण्टः)', 'स्वायत्त-स्तरः']
      },
      0,
      {
        en: 'Herbart’s Memory Level is the lowest cognitive level of teaching, emphasizing factual recall and memorization. Understanding (Morrison) and Reflective (Hunt) build higher-order thinking.',
        hi: 'हर्बर्ट का स्मृति स्तर शिक्षण का प्राथमिक संज्ञानात्मक स्तर है जो तथ्यों के स्मरण पर बल देता है। मॉरिसन (अवबोध) और हंट (चिंतन) उच्चतर स्तर हैं।',
        sa: 'हर्बर्टस्य स्मृतिस्तरः शिक्षणस्य प्रारंभिकः संज्ञानात्मकः स्तरः अस्ति यः तथ्यानां स्मरणे बलं ददाति।'
      }
    ),
    q(
      'net-p1-03', 'Assistant Professor / UGC-NET / SET', 'Teaching & Research Aptitude',
      { en: 'Higher Education & ICT', hi: 'उच्च शिक्षा एवं ICT', sa: 'उच्चशिक्षा ICT च' },
      'easy',
      {
        en: 'SWAYAM, India’s national MOOC platform initiated by the Ministry of Education, is built around which four quadrants?',
        hi: 'शिक्षा मंत्रालय द्वारा प्रारंभ किया गया राष्ट्रीय MOOC मंच ‘स्वयं’ (SWAYAM) किन चार चतुर्थांशों (Quadrants) पर आधारित है?',
        sa: 'शिक्षामन्त्रालयेन आरब्धः राष्ट्रियः MOOC मञ्चः ‘स्वयम्’ (SWAYAM) केषु चतुर्षु चतुर्थांशेषु आधारितः अस्ति?'
      },
      {
        en: [
          'Video lecture, reading material, self-assessment tests, and online discussion forum',
          'Audio podcast, printed book, viva voce, and offline lab',
          'Email newsletter, PDF notes, MCQ quiz, and phone mentoring',
          'Live webinar, attendance sheet, seminar report, and thesis'
        ],
        hi: [
          'वीडियो व्याख्यान, पठन सामग्री, स्व-मूल्यांकन परीक्षण एवं ऑनलाइन चर्चा मंच',
          'ऑडियो पॉडकास्ट, मुद्रित पुस्तक, मौखिक परीक्षा एवं ऑफ़लाइन प्रयोगशाला',
          'ईमेल न्यूज़लेटर, PDF नोट्स, MCQ प्रश्नोत्तरी एवं फ़ोन मार्गदर्शन',
          'लाइव वेबिनार, उपस्थिति पत्रक, सेमिनार रिपोर्ट एवं शोध प्रबंध'
        ],
        sa: [
          'वीडियो-व्याख्यानम्, पठनसामग्री, स्वमूल्याङ्कन-परीक्षा तथा ऑनलाइन-चर्चामञ्चः',
          'ऑडियो-प्रसारणम्, मुद्रितपुस्तकम्, मौखिकी परीक्षा तथा प्रयोगशाला',
          'ईमेल-पत्रिका, PDF टिप्पण्यः, प्रश्नोत्तरी तथा दूरभाष-मार्गदर्शनम्',
          'सजीव-वेबिनार्, उपस्थितिपत्रं, संगोष्ठी-प्रतिवेदनं शोधप्रबन्धश्च'
        ]
      },
      0,
      {
        en: 'SWAYAM follows the four-quadrant approach: (1) Video lecture, (2) Specially prepared printable reading material, (3) Self-assessment tests/quizzes, and (4) Online discussion forum.',
        hi: 'स्वयं (SWAYAM) चार चतुर्थांशों का अनुसरण करता है: वीडियो व्याख्यान, मुद्रण योग्य पठन सामग्री, स्व-मूल्यांकन परीक्षण और ऑनलाइन चर्चा मंच।',
        sa: '‘स्वयम्’ मञ्चः चतुर्थांशचतुष्टयं अनुसरति — वीडियोव्याख्यानं, पठनसामग्री, स्वमूल्याङ्कनपरीक्षा ऑनलाइन-चर्चामञ्चश्च।'
      }
    ),

    // ==================== SSC (6) ====================
    q(
      'ssc-01', 'SSC', 'Mathematics',
      { en: 'Profit & Loss', hi: 'लाभ एवं हानि', sa: 'लाभः हानिश्च' },
      'easy',
      {
        en: 'An article bought for ₹800 is sold for ₹920. What is the profit percentage?',
        hi: '₹800 में खरीदी गई एक वस्तु ₹920 में बेची गई। लाभ प्रतिशत कितना है?',
        sa: '₹८०० मूल्येन क्रीतं वस्तु ₹९२० मूल्येन विक्रीतम्। लाभ-प्रतिशतं किम् अस्ति?'
      },
      {
        en: ['12%', '15%', '16%', '18%'],
        hi: ['12%', '15%', '16%', '18%'],
        sa: ['१२%', '१५%', '१६%', '१८%']
      },
      1,
      {
        en: 'Profit = 920 − 800 = ₹120. Profit % = (120 / 800) × 100 = 15%.',
        hi: 'लाभ = 920 − 800 = ₹120। लाभ % = (120 / 800) × 100 = 15%।',
        sa: 'लाभः = ९२० − ८०० = ₹१२०। लाभ-प्रतिशतम् = (१२० / ८००) × १०० = १५%।'
      }
    ),
    q(
      'ssc-02', 'SSC', 'Mathematics',
      { en: 'Time & Work', hi: 'समय एवं कार्य', sa: 'समयः कार्यं च' },
      'medium',
      {
        en: 'A can complete a piece of work in 12 days and B can complete it in 18 days. Working together, in how many days will they finish the work?',
        hi: 'A किसी कार्य को 12 दिन में और B उसे 18 दिन में पूरा कर सकता है। दोनों मिलकर कार्य कितने दिन में समाप्त करेंगे?',
        sa: 'A एकं कार्यं १२ दिनेषु B च तत् १८ दिनेषु समापयितुं शक्नोति। तौ मिलित्वा कति दिनेषु कार्यं समापयिष्यतः?'
      },
      {
        en: ['6.5 days', '7.2 days', '8 days', '15 days'],
        hi: ['6.5 दिन', '7.2 दिन', '8 दिन', '15 दिन'],
        sa: ['६.५ दिनानि', '७.२ दिनानि', '८ दिनानि', '१५ दिनानि']
      },
      1,
      {
        en: 'Combined 1-day work = 1/12 + 1/18 = 5/36. Total days = 36/5 = 7.2 days.',
        hi: 'संयुक्त एक दिन का कार्य = 1/12 + 1/18 = 5/36। अतः कुल दिन = 36/5 = 7.2 दिन।',
        sa: 'उभयोः एकदिवसकार्यम् = १/१२ + १/१८ = ५/३६। अतः कुलदिनानि = ३६/५ = ७.२ दिनानि।'
      }
    ),
    q(
      'ssc-03', 'SSC', 'CSAT / Reasoning',
      { en: 'Number Series', hi: 'संख्या श्रृंखला', sa: 'संख्या-श्रृङ्खला' },
      'easy',
      {
        en: 'Find the next number in the series: 2, 6, 12, 20, 30, ?',
        hi: 'श्रृंखला में अगली संख्या ज्ञात कीजिए: 2, 6, 12, 20, 30, ?',
        sa: 'श्रृङ्खलायां अग्रिमां संख्यां चिनुत: २, ६, १२, २०, ३०, ?'
      },
      {
        en: ['38', '40', '42', '44'],
        hi: ['38', '40', '42', '44'],
        sa: ['३८', '४०', '४२', '४४']
      },
      2,
      {
        en: 'Differences increase by 2: +4, +6, +8, +10, +12. So 30 + 12 = 42. (Equivalently n(n+1): 6×7 = 42.)',
        hi: 'अंतर क्रमशः +4, +6, +8, +10, +12 है। अतः 30 + 12 = 42। (या n(n+1) सूत्र से 6×7 = 42।)',
        sa: 'अन्तरः क्रमशः +४, +६, +८, +१०, +१२ अस्ति। अतः ३० + १२ = ४२ (अथवा n(n+१) = ६×७ = ४२)।'
      }
    ),
    q(
      'ssc-04', 'SSC', 'English',
      { en: 'One-Word Substitution', hi: 'अनेक शब्दों के लिए एक शब्द', sa: 'एकपदी-चयनम्' },
      'easy',
      {
        en: 'Choose the single word for "a person who speaks many languages":',
        hi: '“अनेक भाषाएँ बोलने वाला व्यक्ति” के लिए अंग्रेज़ी एक-शब्द चुनिए:',
        sa: '“बह्वीः भाषाः भाषमाणः जनः” इत्यस्य कृते आङ्ग्ल-एकपदं चिनुत:'
      },
      {
        en: ['Monolingual', 'Polyglot', 'Pedant', 'Philatelist'],
        hi: ['Monolingual (एकभाषी)', 'Polyglot (बहुभाषी)', 'Pedant (पंडिताऊ)', 'Philatelist (डाक-टिकट संग्राहक)'],
        sa: ['Monolingual (एकभाषी)', 'Polyglot (बहुभाषी)', 'Pedant (शुष्कपण्डितः)', 'Philatelist (मुद्राटिकट-संग्राहकः)']
      },
      1,
      {
        en: 'A polyglot is someone who knows and uses several languages. A philatelist collects postage stamps.',
        hi: 'Polyglot का अर्थ अनेक भाषाएँ जानने और बोलने वाला व्यक्ति होता है, जबकि Philatelist डाक-टिकट संग्राहक को कहते हैं।',
        sa: '‘Polyglot’ इत्यस्य अर्थः बहुभाषाविद् जनः भवति; ‘Philatelist’ डाकमुद्रा-संग्राहकः कथ्यते।'
      }
    ),
    q(
      'ssc-05', 'SSC', 'General Studies',
      { en: 'Indian Constitution', hi: 'भारतीय संविधान', sa: 'भारतीय-संविधानम्' },
      'easy',
      {
        en: 'Which Part of the Constitution of India deals with Fundamental Rights?',
        hi: 'भारतीय संविधान का कौन-सा भाग ‘मौलिक अधिकारों’ से संबंधित है?',
        sa: 'भारतीयसंविधानस्य कः भागः मौलिकाधिकारैः सह सम्बद्धः अस्ति?'
      },
      {
        en: ['Part II', 'Part III', 'Part IV', 'Part IV-A'],
        hi: ['भाग II', 'भाग III', 'भाग IV', 'भाग IV-A'],
        sa: ['भागः २', 'भागः ३', 'भागः ४', 'भागः ४-क']
      },
      1,
      {
        en: 'Part III (Articles 12–35) of the Constitution contains the Fundamental Rights of Indian citizens.',
        hi: 'संविधान के भाग III (अनुच्छेद 12–35) में भारतीय नागरिकों के मौलिक अधिकार वर्णित हैं।',
        sa: 'संविधानस्य तृतीये भागे (अनुच्छेदः १२–३५) नागरिकाणां मौलिकाधिकाराः वर्णिताः सन्ति।'
      }
    ),
    q(
      'ssc-06', 'SSC', 'CSAT / Reasoning',
      { en: 'Clock Angles', hi: 'घड़ी एवं कोण', sa: 'घटिका-कोणाः' },
      'medium',
      {
        en: 'What is the angle between the hour hand and the minute hand of a clock at 3:30?',
        hi: '3:30 बजे किसी घड़ी की घंटे और मिनट की सुइयों के बीच का कोण कितना होगा?',
        sa: '३:३० वादने घटिकायाः होरा-निमेष-सूच्योः मध्ये कः कोणः भविष्यति?'
      },
      {
        en: ['60°', '75°', '90°', '105°'],
        hi: ['60°', '75°', '90°', '105°'],
        sa: ['६०°', '७५°', '९०°', '१०५°']
      },
      1,
      {
        en: 'Angle = |30H − 5.5M| = |30(3) − 5.5(30)| = |90 − 165| = 75°.',
        hi: 'सूत्र: कोण = |30H − 5.5M| = |30(3) − 5.5(30)| = |90 − 165| = 75°।',
        sa: 'सूत्रम्: कोणः = |३०H − ५.५M| = |३०(३) − ५.५(३०)| = |९० − १६५| = ७५°।'
      }
    ),

    // ==================== RAILWAYS / RRB (4) ====================
    q(
      'rrb-01', 'Railways (RRB)', 'Science',
      { en: 'Physics — SI Units', hi: 'भौतिकी — SI मात्रक', sa: 'भौतिकी — SI मात्रकानि' },
      'easy',
      {
        en: 'What is the SI unit of electrical resistance?',
        hi: 'विद्युत प्रतिरोध का SI मात्रक क्या है?',
        sa: 'विद्युत्-प्रतिरोधस्य SI मात्रकं किम् अस्ति?'
      },
      {
        en: ['Ampere', 'Volt', 'Ohm', 'Watt'],
        hi: ['एम्पियर', 'वोल्ट', 'ओम (Ohm)', 'वाट'],
        sa: ['एम्पियरः', 'वोल्टः', 'ओम् (Ω)', 'वाटः']
      },
      2,
      {
        en: 'The SI unit of electrical resistance is the Ohm (Ω), defined as one volt per ampere.',
        hi: 'विद्युत प्रतिरोध का SI मात्रक ओम (Ω) है, जिसे एक वोल्ट प्रति एम्पियर के रूप में परिभाषित किया जाता है।',
        sa: 'विद्युत्-प्रतिरोधस्य SI मात्रकम् ओम् (Ω) अस्ति (१ वोल्ट् / एम्पियर)।'
      }
    ),
    q(
      'rrb-02', 'Railways (RRB)', 'Science',
      { en: 'Chemistry', hi: 'रसायन विज्ञान', sa: 'रसायनशास्त्रम्' },
      'easy',
      {
        en: 'What is the chemical formula of Baking Soda (Sodium Bicarbonate)?',
        hi: 'बेकिंग सोडा (सोडियम बाइकार्बोनेट) का रासायनिक सूत्र क्या है?',
        sa: 'पाक-सोडा (सोडियम् बाइकार्बोनेट्) इत्यस्य रासायनिकं सूत्रं किम्?'
      },
      {
        en: ['Na₂CO₃', 'NaHCO₃', 'NaOH', 'NaCl'],
        hi: ['Na₂CO₃', 'NaHCO₃', 'NaOH', 'NaCl'],
        sa: ['Na₂CO₃', 'NaHCO₃', 'NaOH', 'NaCl']
      },
      1,
      {
        en: 'Baking soda is sodium bicarbonate (NaHCO₃). Washing soda is sodium carbonate decahydrate (Na₂CO₃·10H₂O).',
        hi: 'बेकिंग सोडा सोडियम बाइकार्बोनेट (NaHCO₃) है, जबकि धावन सोडा Na₂CO₃·10H₂O है।',
        sa: 'पाक-सोडा सोडियम् बाइकार्बोनेट् (NaHCO₃) अस्ति; धावन-सोडा Na₂CO₃·१०H₂O अस्ति।'
      }
    ),
    q(
      'rrb-03', 'Railways (RRB)', 'Mathematics',
      { en: 'Speed, Distance & Time', hi: 'चाल, दूरी एवं समय', sa: 'वेगः दूरी समयश्च' },
      'easy',
      {
        en: 'A train travelling at 72 km/h crosses a pole in 15 seconds. What is the length of the train?',
        hi: '72 किमी/घंटा की चाल से चलती हुई एक रेलगाड़ी किसी खंभे को 15 सेकंड में पार करती है। रेलगाड़ी की लंबाई क्या है?',
        sa: '७२ कि.मी./घण्टा वेगेन गच्छन्ती रेलगाडी एकं स्तम्भं १५ निमेषांशेषु (सेकण्ड्) अतिक्रामति। रेलगाड्याः दैर्घ्यं किम्?'
      },
      {
        en: ['240 m', '280 m', '300 m', '360 m'],
        hi: ['240 मीटर', '280 मीटर', '300 मीटर', '360 मीटर'],
        sa: ['२४० मी.', '२८० मी.', '३०० मी.', '३६० मी.']
      },
      2,
      {
        en: 'Speed in m/s = 72 × (5/18) = 20 m/s. Length = Speed × Time = 20 × 15 = 300 m.',
        hi: 'चाल (मी/से) = 72 × (5/18) = 20 मी/से। अतः रेलगाड़ी की लंबाई = 20 × 15 = 300 मीटर।',
        sa: 'वेगः (मी./से.) = ७२ × (५/१८) = २० मी./से.। दैर्घ्यम् = वेगः × समयः = २० × १५ = ३०० मी.।'
      }
    ),
    q(
      'rrb-04', 'Railways (RRB)', 'General Studies',
      { en: 'Indian Railways History', hi: 'भारतीय रेलवे का इतिहास', sa: 'भारतीय-रेलवे-इतिहासः' },
      'easy',
      {
        en: 'In which year did the first passenger train in India run between Bori Bunder (Bombay) and Thane?',
        hi: 'भारत की पहली यात्री रेलगाड़ी बोरी बंदर (बंबई) और ठाणे के बीच किस वर्ष चली थी?',
        sa: 'भारते प्रथमा यात्रि-रेलगाडी बोरीबन्दर-ठाणेयोः मध्ये कस्मिन् वर्षे प्रचलितवती?'
      },
      {
        en: ['1850', '1853', '1857', '1861'],
        hi: ['1850', '1853', '1857', '1861'],
        sa: ['१८५०', '१८५३', '१८५७', '१८६१']
      },
      1,
      {
        en: 'India’s first passenger train ran on 16 April 1853 from Bori Bunder to Thane, covering 34 km.',
        hi: 'भारत की पहली यात्री ट्रेन 16 अप्रैल 1853 को बोरी बंदर से ठाणे के बीच 34 किमी दूरी तक चली थी।',
        sa: '१६ अप्रैल १८५३ दिनाङ्के भारते प्रथमा यात्रिरेलगाडी बोरीबन्दरात् ठाणेपर्यन्तं ३४ कि.मी. मार्गं चलितवती।'
      }
    ),

    // ==================== BANKING (4) ====================
    q(
      'bnk-01', 'Banking', 'Banking & Financial Awareness',
      { en: 'Payment Systems', hi: 'भुगतान प्रणालियाँ', sa: 'भुगतान-प्रणाल्यः' },
      'easy',
      {
        en: 'What does the acronym "NEFT" stand for in Indian banking payment systems?',
        hi: 'भारतीय बैंकिंग भुगतान प्रणाली में संक्षिप्त शब्द “NEFT” का पूर्ण रूप क्या है?',
        sa: 'भारतीय-बैंकिंग-भुगतानप्रणाल्यां “NEFT” इत्यस्य पूर्णरूपं किम् अस्ति?'
      },
      {
        en: [
          'National Electronic Funds Transfer',
          'National Emergency Fund Transaction',
          'New Electronic Financial Terminal',
          'Networked Exchange of Funds & Trade'
        ],
        hi: [
          'राष्ट्रीय इलेक्ट्रॉनिक निधि अंतरण (National Electronic Funds Transfer)',
          'राष्ट्रीय आपातकालीन निधि लेनदेन',
          'नया इलेक्ट्रॉनिक वित्तीय टर्मिनल',
          'निधि एवं व्यापार का नेटवर्क्ड विनिमय'
        ],
        sa: [
          'राष्ट्रिय-इलेक्ट्रॉनिक्-निधि-अन्तरणम् (National Electronic Funds Transfer)',
          'राष्ट्रिय-आपत्कालीन-निधि-व्यवहारः',
          'नूतन-इलेक्ट्रॉनिक्-वित्तीय-टर्मिनलः',
          'निधि-व्यापार-विनिमयः'
        ]
      },
      0,
      {
        en: 'NEFT stands for National Electronic Funds Transfer, an RBI-operated payment system enabling 24×7 interbank electronic transfers.',
        hi: 'NEFT (National Electronic Funds Transfer) भारतीय रिज़र्व बैंक द्वारा संचालित 24×7 अंतर-बैंक इलेक्ट्रॉनिक निधि अंतरण प्रणाली है।',
        sa: 'NEFT भारतीय-रिज़र्व-बैंकेन संचालिता अहर्निशं (२४×७) अन्तर-बैंक इलेक्ट्रॉनिक्-निधि-अन्तरण-प्रणाली अस्ति।'
      }
    ),
    q(
      'bnk-02', 'Banking', 'Banking & Financial Awareness',
      { en: 'Central Banking', hi: 'केंद्रीय बैंकिंग', sa: 'केन्द्रीय-बैंकिंगम्' },
      'medium',
      {
        en: 'Which committee’s recommendation led to the establishment of the Reserve Bank of India (RBI) in 1935?',
        hi: 'किस आयोग/समिति की संस्तुति पर 1935 में भारतीय रिज़र्व बैंक (RBI) की स्थापना की गई थी?',
        sa: 'कस्याः समितेः संस्तुत्या १९३५ तमे वर्षे भारतीय-रिज़र्व-बैंकस्य (RBI) स्थापना अभवत्?'
      },
      {
        en: ['Narasimham Committee', 'Hilton Young Commission', 'Tendulkar Committee', 'Urjit Patel Committee'],
        hi: ['नरसिम्हम समिति', 'हिल्टन यंग आयोग', 'तेंदुलकर समिति', 'उर्जित पटेल समिति'],
        sa: ['नरसिम्हम-समितिः', 'हिल्टन्-यङ्ग्-आयोगः', 'तेन्दुलकर-समितिः', 'उर्जित-पटेल-समितिः']
      },
      1,
      {
        en: 'The Royal Commission on Indian Currency and Finance (Hilton Young Commission, 1926) recommended setting up a central bank, leading to the RBI Act, 1934.',
        hi: 'हिल्टन यंग आयोग (1926) की सिफ़ारिश पर RBI अधिनियम, 1934 पारित हुआ और 1 अप्रैल 1935 को भारतीय रिज़र्व बैंक की स्थापना हुई।',
        sa: 'हिल्टन्-यङ्ग्-आयोगस्य (१९२६) संस्तुत्या १९३४ तमस्य RBI अधिनियमस्य माध्यमेन १९३५ तमे वर्षे भारतीय-रिज़र्व-बैंकः स्थापितः।'
      }
    ),
    q(
      'bnk-03', 'Banking', 'Computer Knowledge',
      { en: 'Computer Fundamentals', hi: 'कंप्यूटर मूलभूत ज्ञान', sa: 'संगणक-मूलज्ञानम्' },
      'easy',
      {
        en: 'Which of the following is a volatile primary memory that loses its contents when power is switched off?',
        hi: 'निम्नलिखित में से कौन-सी अस्थायी (Volatile) प्राथमिक मेमोरी है जो बिजली बंद होने पर अपना डेटा खो देती है?',
        sa: 'निम्नलिखितेषु का अस्थिरा (Volatile) प्राथमिकी स्मृतिः अस्ति या विद्युत्-विच्छेदे दत्तं नश्यति?'
      },
      {
        en: ['ROM', 'SSD', 'RAM', 'DVD'],
        hi: ['ROM', 'SSD', 'RAM', 'DVD'],
        sa: ['ROM', 'SSD', 'RAM', 'DVD']
      },
      2,
      {
        en: 'RAM (Random Access Memory) is volatile memory used for active data and program execution; it clears when power is turned off.',
        hi: 'RAM (रैंडम एक्सेस मेमोरी) एक अस्थायी (वोलेटाइल) मेमोरी है; बिजली बंद होते ही इसमें संग्रहीत सक्रिय डेटा समाप्त हो जाता है।',
        sa: 'RAM (रैण्डम्-एक्सेस्-मेमोरी) अस्थिरा स्मृतिः अस्ति; विद्युत्-विच्छेदे एतस्यां स्थितं सक्रियदत्तं लुप्तं भवति।'
      }
    ),
    q(
      'bnk-04', 'Banking', 'Mathematics',
      { en: 'Compound Interest', hi: 'चक्रवृद्धि ब्याज', sa: 'चक्रवृद्धि-व्याजम्' },
      'medium',
      {
        en: 'What is the compound interest on ₹10,000 at 10% per annum for 2 years, compounded annually?',
        hi: '₹10,000 पर 10% वार्षिक दर से 2 वर्ष का वार्षिक संयोजित चक्रवृद्धि ब्याज कितना होगा?',
        sa: '₹१०,००० मूलधने १०% वार्षिकदरेण २ वर्षयोः चक्रवृद्धि-व्याजं किं भविष्यति?'
      },
      {
        en: ['₹2,000', '₹2,100', '₹2,200', '₹2,050'],
        hi: ['₹2,000', '₹2,100', '₹2,200', '₹2,050'],
        sa: ['₹२,०००', '₹२,१००', '₹२,२००', '₹२,०५०']
      },
      1,
      {
        en: 'Amount = 10000 × (1.1)² = ₹12,100. Compound Interest = 12,100 − 10,000 = ₹2,100.',
        hi: 'मिश्रधन = 10000 × (1.1)² = ₹12,100। चक्रवृद्धि ब्याज = 12,100 − 10,000 = ₹2,100।',
        sa: 'मिश्रधनम् = १०००० × (१.१)² = ₹१२,१००। चक्रवृद्धि-व्याजम् = १२,१०० − १०,००० = ₹२,१००।'
      }
    ),

    // ==================== TEACHING & OTHER EXAMS (4) ====================
    q(
      'tch-01', 'Teaching & Other Exams', 'Child Development & Pedagogy',
      { en: 'CTET / Vygotsky', hi: 'CTET / वाइगोत्सकी', sa: 'CTET / वाइगोत्सकी' },
      'easy',
      {
        en: 'In Lev Vygotsky’s sociocultural theory, "ZPD" stands for:',
        hi: 'लेव वाइगोत्सकी के सामाजिक-सांस्कृतिक सिद्धांत में “ZPD” का पूर्ण रूप क्या है?',
        sa: 'लेव्-वाइगोत्सकीमहोदयस्य सामाजिक-सांस्कृतिक-सिद्धान्ते “ZPD” इत्यस्य अर्थः कः?'
      },
      {
        en: [
          'Zone of Personal Discipline',
          'Zone of Proximal Development',
          'Zero Penalty Duration',
          'Zone of Primary Discovery'
        ],
        hi: [
          'व्यक्तिगत अनुशासन क्षेत्र',
          'समीपस्थ विकास क्षेत्र (Zone of Proximal Development)',
          'शून्य दंड अवधि',
          'प्राथमिक अन्वेषण क्षेत्र'
        ],
        sa: [
          'वैयक्तिक-अनुशासन-क्षेत्रम्',
          'समीपस्थ-विकास-क्षेत्रम् (Zone of Proximal Development)',
          'शून्य-दण्ड-अवधिः',
          'प्राथमिक-अन्वेषण-क्षेत्रम्'
        ]
      },
      1,
      {
        en: 'ZPD (Zone of Proximal Development) is the gap between what a learner can accomplish independently and what they can achieve with guidance/scaffolding.',
        hi: 'ZPD वह अंतर है जो विद्यार्थी बिना सहायता कर सकता है और जो वह अधिक जानकार व्यक्ति के मार्गदर्शन (पाड़ / Scaffolding) से प्राप्त कर सकता है।',
        sa: 'यत् छात्रः स्वयमेव कर्तुं शक्नोति यच्च मार्गदर्शनेन साधयितुं शक्नोति, तयोः मध्यवर्ति क्षेत्रं ZPD इति कथ्यते।'
      }
    ),
    q(
      'tch-02', 'Teaching & Other Exams', 'Child Development & Pedagogy',
      { en: 'NEP 2020', hi: 'राष्ट्रीय शिक्षा नीति 2020', sa: 'राष्ट्रिय-शिक्षानीतिः २०२०' },
      'easy',
      {
        en: 'Under India’s National Education Policy (NEP) 2020, the traditional 10+2 school structure is replaced by which curricular structure?',
        hi: 'राष्ट्रीय शिक्षा नीति (NEP) 2020 के अंतर्गत पारंपरिक 10+2 स्कूली संरचना को किस नई पाठ्यक्रम संरचना से प्रतिस्थापित किया गया है?',
        sa: 'राष्ट्रिय-शिक्षानीतिः २०२० अन्तर्गतं पारम्परिकं १०+२ विद्यालय-संरचनं कया नवीन-संरचनया परिवर्तितम्?'
      },
      {
        en: ['5+3+3+4', '4+4+4+2', '6+3+3+2', '5+4+3+2'],
        hi: ['5+3+3+4', '4+4+4+2', '6+3+3+2', '5+4+3+2'],
        sa: ['५+३+३+४', '४+४+४+२', '६+३+३+२', '५+४+३+२']
      },
      0,
      {
        en: 'NEP 2020 introduces the 5+3+3+4 design: Foundational (5), Preparatory (3), Middle (3), and Secondary (4) stages.',
        hi: 'NEP 2020 में 5+3+3+4 संरचना है: बुनियादी (5), प्रारंभिक (3), मध्य (3) और माध्यमिक (4) चरण।',
        sa: 'NEP २०२० मध्ये ५+३+३+४ संरचना निर्धारिता — आधारभूतः (५), प्रारम्भिकः (३), मध्यमः (३), माध्यमिकश्च (४) चरणः।'
      }
    ),
    q(
      'tch-03', 'Teaching & Other Exams', 'Science',
      { en: 'IIT-JEE Physics', hi: 'IIT-JEE भौतिकी', sa: 'IIT-JEE भौतिकविज्ञानम्' },
      'medium',
      {
        en: 'A projectile is launched from flat ground at speed u and angle θ. At what launch angle is the horizontal range maximized (neglecting air resistance)?',
        hi: 'वायु प्रतिरोध नगण्य मानने पर, समतल भूमि से u वेग से प्रक्षेपित प्रक्षेप्य का क्षैतिज परास (Range) किस कोण θ पर अधिकतम होता है?',
        sa: 'वायुप्रतिरोधं विना समतलभूमेः u वेगेन प्रक्षिप्तस्य प्रक्षेप्यस्य क्षैतिज-परासः (Range) कस्मिन् कोणे अधिकतमः भवति?'
      },
      {
        en: ['30°', '45°', '60°', '90°'],
        hi: ['30°', '45°', '60°', '90°'],
        sa: ['३०°', '४५°', '६०°', '९०°']
      },
      1,
      {
        en: 'Horizontal range R = (u² sin 2θ) / g. It reaches its maximum value when sin 2θ = 1, i.e., 2θ = 90° ⇒ θ = 45°.',
        hi: 'क्षैतिज परास R = (u² sin 2θ) / g। यह तब अधिकतम होगा जब sin 2θ = 1 हो, अर्थात् 2θ = 90° ⇒ θ = 45°।',
        sa: 'क्षैतिज-परासः R = (u² sin २θ) / g। यदा sin २θ = १ (अर्थात् २θ = ९०° ⇒ θ = ४५°) तदा परासः अधिकतमः भवति।'
      }
    ),
    q(
      'tch-04', 'Teaching & Other Exams', 'Mathematics',
      { en: 'IIT-JEE Algebra', hi: 'IIT-JEE बीजगणित', sa: 'IIT-JEE बीजगणितम्' },
      'medium',
      {
        en: 'If the roots of the quadratic equation ax² + bx + c = 0 (a ≠ 0) are real and equal, then the discriminant D = b² − 4ac must be:',
        hi: 'यदि द्विघात समीकरण ax² + bx + c = 0 (a ≠ 0) के मूल वास्तविक और समान हों, तो विविक्तकर D = b² − 4ac का मान क्या होगा?',
        sa: 'यदि द्विघात-समीकरणस्य ax² + bx + c = ० (a ≠ ०) मूलानि वास्तविकाणि समानानि च स्युः, तर्हि विविक्तकरः D = b² − ४ac किं भविष्यति?'
      },
      {
        en: ['Greater than 0', 'Equal to 0', 'Less than 0', 'Equal to 1'],
        hi: ['0 से बड़ा', '0 के बराबर', '0 से छोटा', '1 के बराबर'],
        sa: ['शून्यात् अधिकः', 'शून्यस्य समानः', 'शून्यात् न्यूनः', 'एकस्य समानः']
      },
      1,
      {
        en: 'When D = b² − 4ac = 0, the quadratic formula yields a single repeated real root x = −b / (2a).',
        hi: 'जब D = b² − 4ac = 0 होता है, तो द्विघात सूत्र से दो समान वास्तविक मूल x = −b / (2a) प्राप्त होते हैं।',
        sa: 'यदा D = b² − ४ac = ० भवति, तदा द्विघातसूत्रात् द्वे समाने वास्तविकमूले x = −b / (२a) प्राप्येते।'
      }
    )
  ];
})();

window.SRK_STARTER_SYLLABUS = [
  { id: 'syl-upsc-1', exam: 'UPSC', subject: 'General Studies', title: { en: 'Indian Polity — Constitution, Fundamental Rights & DPSP', hi: 'भारतीय राजव्यवस्था — संविधान, मौलिक अधिकार एवं नीति निदेशक तत्व', sa: 'भारतीय-राजव्यवस्था — संविधानं मौलिकाधिकाराः नीतिनिदेशक-तत्त्वानि च' }, done: false },
  { id: 'syl-upsc-2', exam: 'UPSC', subject: 'General Studies', title: { en: 'Modern History — 1857 Revolt to 1947 Independence', hi: 'आधुनिक इतिहास — 1857 क्रांति से 1947 स्वतंत्रता तक', sa: 'आधुनिक-इतिहासः — १८५७ क्रान्तेः १९४७ स्वातन्त्र्यपर्यन्तम्' }, done: false },
  { id: 'syl-upsc-3', exam: 'UPSC', subject: 'General Studies', title: { en: 'Environment — Biodiversity, Ramsar Sites & Climate Treaties', hi: 'पर्यावरण — जैव विविधता, रामसर स्थल एवं जलवायु संधियाँ', sa: 'पर्यावरणम् — जैवविविधता, रामसरस्थलानि जलवायु-सन्धयश्च' }, done: false },
  { id: 'syl-psc-1', exam: 'State PSC', subject: 'State GK', title: { en: 'State-Specific History, Freedom Struggle & Cultural Heritage', hi: 'राज्य-विशेष इतिहास, स्वतंत्रता संग्राम एवं सांस्कृतिक विरासत', sa: 'राज्य-इतिहासः, स्वातन्त्र्य-संग्रामः सांस्कृतिक-विरासतश्च' }, done: false },
  { id: 'syl-psc-2', exam: 'State PSC', subject: 'State GK', title: { en: 'State Geography, Rivers, Census & Economic Survey', hi: 'राज्य भूगोल, नदियाँ, जनगणना एवं आर्थिक सर्वेक्षण', sa: 'राज्य-भूगोलः, नद्यः, जनगणना आर्थिक-सर्वेक्षणं च' }, done: false },
  { id: 'syl-net-1', exam: 'Assistant Professor / UGC-NET / SET', subject: 'Teaching & Research Aptitude', title: { en: 'Paper 1 — Teaching Aptitude, Research Methods & ICT', hi: 'पेपर 1 — शिक्षण अभिवृत्ति, शोध पद्धति एवं ICT', sa: 'प्रथमपत्रम् — शिक्षण-अभिवृत्तिः, शोधपद्धतिः ICT च' }, done: false },
  { id: 'syl-net-2', exam: 'Assistant Professor / UGC-NET / SET', subject: 'Sanskrit', title: { en: 'Sanskrit — Vyakarana, Veda, Kavya Shastra & Darshana', hi: 'संस्कृत — व्याकरण, वेद, काव्यशास्त्र एवं दर्शन', sa: 'संस्कृतम् — व्याकरणं, वेदाः, काव्यशास्त्रं दर्शनं च' }, done: false },
  { id: 'syl-net-3', exam: 'Assistant Professor / UGC-NET / SET', subject: 'Hindi', title: { en: 'Hindi — Adikal, Bhaktikal, Ritikal, Adhunik Kal & Alankar', hi: 'हिन्दी — आदिकाल, भक्तिकाल, रीतिकाल, आधुनिक काल एवं अलंकार', sa: 'हिन्दी — आदिकालः, भक्तिकालः, रीतिकालः, आधुनिककालः अलङ्काराश्च' }, done: false },
  { id: 'syl-ssc-1', exam: 'SSC', subject: 'Mathematics', title: { en: 'Quant — Percentage, Profit/Loss, Time & Work, Trigonometry', hi: 'गणित — प्रतिशत, लाभ/हानि, समय एवं कार्य, त्रिकोणमिति', sa: 'गणितम् — प्रतिशतता, लाभ-हानिः, समय-कार्यं त्रिकोणमितिश्च' }, done: false },
  { id: 'syl-rrb-1', exam: 'Railways (RRB)', subject: 'Science', title: { en: 'General Science — NCERT Class 9–10 Physics, Chemistry & Biology', hi: 'सामान्य विज्ञान — NCERT कक्षा 9–10 भौतिकी, रसायन एवं जीवविज्ञान', sa: 'सामान्यविज्ञानम् — NCERT कक्षा ९–१० भौतिकं रसायनं जीवश्च' }, done: false },
  { id: 'syl-bnk-1', exam: 'Banking', subject: 'Banking & Financial Awareness', title: { en: 'RBI Monetary Policy, Banking Terms & Digital Payment Systems', hi: 'RBI मौद्रिक नीति, बैंकिंग शब्दावली एवं डिजिटल भुगतान प्रणाली', sa: 'RBI मौद्रिकनीतिः, बैंकिंग-शब्दावली डिजिटल-भुगतानप्रणाली च' }, done: false },
  { id: 'syl-tch-1', exam: 'Teaching & Other Exams', subject: 'Child Development & Pedagogy', title: { en: 'Piaget, Vygotsky, Kohlberg & NEP 2020 Highlights', hi: 'पियाजे, वाइगोत्सकी, कोलबर्ग एवं NEP 2020 मुख्य बिंदु', sa: 'पियाजे-वाइगोत्सकी-कोलबर्ग-सिद्धान्ताः NEP २०२० च' }, done: false }
];

window.SRK_SAMPLE_PACK = {
  packName: 'Sample Trilingual Multi-Subject Pack (Shri Pratispardha)',
  questions: [
    {
      id: 'sample-sa-101',
      exam: { en: 'Assistant Professor / UGC-NET / SET', hi: 'असिस्टेंट प्रोफ़ेसर / UGC-NET / SET', sa: 'सहायकाचार्यः / UGC-NET / SET' },
      subject: { en: 'Sanskrit', hi: 'संस्कृतम्', sa: 'संस्कृतम्' },
      topic: { en: 'Pratyahara & Maheshvara Sutras', hi: 'प्रत्याहार एवं माहेश्वर सूत्र', sa: 'प्रत्याहार-विमर्शः' },
      difficulty: 'easy',
      question: {
        en: 'How many Maheshvara Sutras are there in total in Paninian Sanskrit grammar?',
        hi: 'पाणिनीय संस्कृत व्याकरण में कुल कितने माहेश्वर सूत्र हैं?',
        sa: 'पाणिनीय-संस्कृतव्याकरणे माहेश्वरसूत्रेषु कुलम् कति सूत्राणि सन्ति?'
      },
      options: {
        en: ['Twelve (12)', 'Fourteen (14)', 'Sixteen (16)', 'Eighteen (18)'],
        hi: ['बारह (12)', 'चौदह (14)', 'सोलह (16)', 'अठारह (18)'],
        sa: ['द्वादश (१२)', 'चतुर्दश (१४)', 'षोडश (१६)', 'अष्टादश (१८)']
      },
      correctIndex: 1,
      explanation: {
        en: 'There are 14 Maheshvara Sutras (from अइउण् to हल्), from which 42 Pratyaharas are formed.',
        hi: 'भगवान शिव के डमरूनाद से उद्भूत कुल 14 माहेश्वर सूत्र (अइउण् से हल् पर्यन्त) हैं, जिनसे प्रत्याहार बनाए जाते हैं।',
        sa: 'भगवतः शिवस्य डमरूनादात् उद्भूतानि चतुर्दश (१४) माहेश्वरसूत्राणि (अइउण् तः हल् पर्यन्तम्) सन्ति।'
      }
    },
    {
      id: 'sample-custom-102',
      exam: { en: 'Assistant Professor / UGC-NET / SET', hi: 'असिस्टेंट प्रोफ़ेसर / UGC-NET / SET', sa: 'सहायकाचार्यः / UGC-NET / SET' },
      subject: { en: 'Library Science', hi: 'पुस्तकालय विज्ञान', sa: 'पुस्तकालय-विज्ञानम्' },
      topic: { en: 'Five Laws of Library Science', hi: 'पुस्तकालय विज्ञान के पाँच सूत्र', sa: 'पुस्तकालयविज्ञानस्य पञ्चसूत्राणि' },
      difficulty: 'easy',
      question: {
        en: 'Who formulated the "Five Laws of Library Science"?',
        hi: '‘पुस्तकालय विज्ञान के पाँच सूत्र’ किसने प्रतिपादित किए?',
        sa: '‘पुस्तकालयविज्ञानस्य पञ्चसूत्राणि’ केन प्रतिपादितानि?'
      },
      options: {
        en: ['Melvil Dewey', 'S. R. Ranganathan', 'B. S. Kesavan', 'Charles Ammi Cutter'],
        hi: ['मेल्विल डेवी', 'डॉ. एस. आर. रंगनाथन', 'बी. एस. केसवन', 'चार्ल्स एम्मी कटर'],
        sa: ['मेल्विल्-डेवी', 'डॉ. एस्. आर्. रङ्गनाथनः', 'बी. एस्. केशवनः', 'चार्ल्स्-एम्मी-कटरः']
      },
      correctIndex: 1,
      explanation: {
        en: 'Dr. S. R. Ranganathan proposed the Five Laws of Library Science in 1931 ("Books are for use", etc.).',
        hi: 'डॉ. एस. आर. रंगनाथन ने 1931 में पुस्तकालय विज्ञान के पाँच मूलभूत सूत्र प्रस्तुत किए थे।',
        sa: 'डॉ. एस्. आर्. रङ्गनाथनः १९३१ तमे वर्षे पुस्तकालयविज्ञानस्य पञ्चमूलसूत्राणि प्रस्तुतवान्।'
      }
    },
    {
      id: 'sample-upsc-103',
      exam: { en: 'UPSC', hi: 'संघ लोक सेवा आयोग (UPSC)', sa: 'संघ-लोकसेवा-आयोगः (UPSC)' },
      subject: { en: 'General Studies', hi: 'सामान्य अध्ययन', sa: 'सामान्य-अध्ययनम्' },
      topic: { en: 'Constitutional Writs', hi: 'संवैधानिक रिट', sa: 'संवैधानिक-रिट्-प्रकारः' },
      difficulty: 'medium',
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
      correctIndex: 1,
      explanation: {
        en: 'Mandamus literally means "we command" and directs a public authority to discharge a legal duty it has refused or failed to perform.',
        hi: 'परमादेश का अर्थ है “हम आदेश देते हैं”; यह किसी सार्वजनिक अधिकारी को विधिक कर्तव्य पालन का निर्देश देती है।',
        sa: 'परमादेशः इत्यस्य अर्थः “वयम् आदिशामः”; इयं रिट् लोक-अधिकारिणं विधिकर्तव्यपालनाय आदिशति।'
      }
    }
  ]
};
