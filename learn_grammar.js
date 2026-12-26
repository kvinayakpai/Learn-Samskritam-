/* learn_grammar.js — 7-Step Visual Sanskrit Grammar Guide for Saṁskṛta Prathamādarśa (K. L. V. Sastri)
 * Full quad-lingual support: EN (with Devanāgarī + IAST) · DEV · HI · KN
 */
(function () {
  'use strict';

  const learnState = {
    step: 1,          // 1..8, or 0 for "All Steps"
    pipelineStage: 0, // 0..3
    pipelineIdx: 0,   // 0 = 1.9 (Aditya-hrdaya), 1 = 5.1 (Srirama-pattabhiseka)
    activePadaIdx: 0, // interactive highlight in Step 2 (1.4)
    quizAnswers: {},
  };

  window.setLearnStep = function (step) {
    learnState.step = step;
    renderLearn();
    try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (_) { window.scrollTo(0, 0); }
  };
  window.openLearnAtStep = function (step) {
    learnState.step = step;
    setView('learn');
  };
  window.setLearnPipelineStage = function (stage) {
    learnState.pipelineStage = stage;
    renderLearn();
  };
  window.setLearnPipelineIdx = function (idx) {
    learnState.pipelineIdx = idx;
    renderLearn();
  };
  window.setLearnActivePada = function (idx) {
    learnState.activePadaIdx = idx;
    renderLearn();
  };
  window.answerLearnQuiz = function (qIdx, optIdx) {
    learnState.quizAnswers[qIdx] = optIdx;
    renderLearn();
  };
  window.resetLearnQuiz = function () {
    learnState.quizAnswers = {};
    renderLearn();
  };
  window.openLearnSentence = function (key, wordIdx) {
    if (window.PRATHAMADARSA_GRAMMAR && !window.PRATHAMADARSA_GRAMMAR[key]) {
      const lid = parseInt(String(key).split('.')[0], 10) || 1;
      const L = (window.PRATHAMADARSA_LESSONS && (window.PRATHAMADARSA_LESSONS[lid] || window.PRATHAMADARSA_LESSONS[1]));
      if (L && L.sentences && L.sentences.length) {
        key = L.sentences[0].key;
        wordIdx = -1;
      }
    }
    setView('grammar', key);
    if (typeof wordIdx === 'number' && wordIdx >= 0) {
      setTimeout(() => {
        if (typeof window.setGrammarKey === 'function') {
          window.setGrammarKey(key, wordIdx);
        }
      }, 60);
    }
  };

  function T(obj) {
    if (!obj) return '';
    const lang = state.lang;
    if (lang === 'kn') return obj.kn || obj.en || '';
    if (lang === 'dev') return obj.dev || obj.hi || obj.en || '';
    if (lang === 'hi') return obj.hi || obj.dev || obj.en || '';
    return obj.en || '';
  }

  function skt(dev, iast) {
    if (state.lang === 'kn') return devToKn(dev);
    if (state.lang === 'en' && iast) return `${dev} (${iast})`;
    return dev;
  }

  function sktMain(dev) {
    return state.lang === 'kn' ? devToKn(dev) : dev;
  }

  function hasKey(key) {
    return Boolean(window.PRATHAMADARSA_GRAMMAR && window.PRATHAMADARSA_GRAMMAR[key]);
  }

  function refBtn(key, wordIdx) {
    if (!hasKey(key)) return '';
    const ref = fmtSentenceRef(key);
    const lbl = T({
      en: `Inspect ${ref} →`,
      dev: `${ref} व्याकरणे पश्यतु →`,
      hi: `${ref} व्याकरण में देखें →`,
      kn: `${ref} ವ್ಯಾಕರಣದಲ್ಲಿ ನೋಡಿ →`,
    });
    const wArg = (typeof wordIdx === 'number') ? wordIdx : -1;
    return `<button type="button" class="lr-jump-btn" onclick="openLearnSentence('${key}', ${wArg})">${escapeHtml(lbl)}</button>`;
  }

  function refBadge(key) {
    if (!hasKey(key)) return `<span class="lr-ref-chip" style="opacity:.75;cursor:default">${escapeHtml(fmtSentenceRef(key))}</span>`;
    return `<span class="lr-ref-chip" onclick="openLearnSentence('${key}', -1)">${escapeHtml(fmtSentenceRef(key))}</span>`;
  }

  function getStepMeta() {
    const nLes = Object.keys(window.PRATHAMADARSA_LESSONS || {}).length || 35;
    return [
      { id: 1, en: '4-Step Reading Flow',     dev: '४-सोपान-पठनक्रमः',      hi: '४-चरणीय पठन क्रम',     kn: '೪-ಹಂತದ ಪಠಣ ಕ್ರಮ' },
      { id: 2, en: '3 Word Colors',           dev: '३ पदवर्गाः',            hi: '३ शब्द-वर्ग',          kn: '೩ ಪದವರ್ಗಗಳು' },
      { id: 3, en: '8 Vibhakti & Agreement',  dev: '८ विभक्तयः विशेषणं च',  hi: '८ विभक्तियाँ व मेल',   kn: '೮ ವಿಭಕ್ತಿ ಮತ್ತು ಹೊಂದಾಣಿಕೆ' },
      { id: 4, en: 'Verbs, Causals & Voices', dev: 'क्रिया·णिजन्त·वाच्यम्',  hi: 'क्रिया, णिजन्त व वाच्य', kn: 'ಕ್ರಿಯೆ, ಣಿಜಂತ ಮತ್ತು ವಾಚ್ಯ' },
      { id: 5, en: `22 Upasargas (L1–${nLes})`, dev: `२२ उपसर्गाः (१–${fmtNum(nLes)})`, hi: `२२ उपसर्ग (पाठ १–${fmtNum(nLes)})`, kn: `೨೨ ಉಪಸರ್ಗಗಳು (ಪಾಠ ೧–${fmtNum(nLes)})` },
      { id: 6, en: 'Sandhi & Pūrvarūpa (ऽ)',  dev: 'सन्धिः पूर्वरूपं च (ऽ)', hi: 'संधि व पूर्वरूप (ऽ)',  kn: 'ಸಂಧಿ ಮತ್ತು ಪೂರ್ವರೂಪ (ಽ)' },
      { id: 7, en: 'Samāsa Compounds',        dev: 'समास-वृक्षाः',          hi: 'समास के प्रकार',       kn: 'ಸಮಾಸ ವೃಕ್ಷಗಳು' },
      { id: 8, en: 'Grammar Quiz',            dev: 'अभ्यास-प्रश्नोत्तरी',    hi: 'अभ्यास प्रश्नोत्तरी',   kn: 'ಅಭ್ಯಾಸ ಪ್ರಶ್ನೋತ್ತರಿ' },
    ];
  }

  /* ===================== STEP 1: 4-STAGE PIPELINE ===================== */
  const PIPELINE_ITEMS = [
    {
      key: '1.9',
      label: {
        en: 'Lesson 1 · Āditya-hṛdaya Śloka (1.9)',
        dev: 'पाठः १ · आदित्यहृदयश्लोकः (१.९)',
        hi: 'पाठ १ · आदित्यहृदय श्लोक (१.९)',
        kn: 'ಪಾಠ ೧ · ಆದಿತ್ಯಹೃದಯ ಶ್ಲೋಕ (೧.೯)',
      },
      text: 'रश्मिमन्तं समुद्यन्तं देवासुरनमस्कृतम् ।\nपूजयस्व विवस्वन्तं भास्करं भुवनेश्वरम् ॥',
      iast: 'raśmimantaṁ samudyantaṁ devāsuranamaskṛtam | pūjayasva vivasvantaṁ bhāskaraṁ bhuvaneśvaram ||',
      padaccheda: [
        { dev: 'रश्मिमन्तम्', cat: 'subanta' },
        { dev: 'समुद्यन्तम्', cat: 'subanta' },
        { dev: 'देवासुरनमस्कृतम्', cat: 'subanta' },
        { dev: 'पूजयस्व', cat: 'tinganta' },
        { dev: 'विवस्वन्तम्', cat: 'subanta' },
        { dev: 'भास्करम्', cat: 'subanta' },
        { dev: 'भुवनेश्वरम्', cat: 'subanta' },
      ],
      anvayaBlocks: [
        { role: { en: 'Adjectives (2nd · Acc)', dev: 'विशेषणानि (द्वितीया)', hi: 'विशेषण (कर्म)', kn: 'ವಿಶೇಷಣಗಳು (ದ್ವಿತೀಯಾ)' }, dev: 'रश्मिमन्तं समुद्यन्तं देवासुरनमस्कृतम्', cat: 'subanta' },
        { role: { en: 'Epithets (2nd · Acc)', dev: 'नामानि (द्वितीया)', hi: 'विशेषण (कर्म)', kn: 'ನಾಮಗಳು (ದ್ವಿತೀಯಾ)' }, dev: 'भास्करं भुवनेश्वरम्', cat: 'subanta' },
        { role: { en: 'Main Object (Whom)', dev: 'मुख्यं कर्म (कम्)', hi: 'मुख्य कर्म (किसे)', kn: 'ಮುಖ್ಯ ಕರ್ಮ (ಯಾರನ್ನು)' }, dev: 'विवस्वन्तम्', cat: 'subanta' },
        { role: { en: 'Verb (Command · Loṭ)', dev: 'क्रिया (लोट् आज्ञा)', hi: 'क्रिया (आज्ञा)', kn: 'ಕ್ರಿಯೆ (ಲೋಟ್ ಆಜ್ಞೆ)' }, dev: 'पूजयस्व', cat: 'tinganta' },
      ],
      meaning: {
        en: 'Worship Vivasvān (the Sun) — radiant with rays, rising gloriously, saluted by gods and demons, maker of light, and Lord of the worlds!',
        dev: 'किरणयुक्तं, सम्यक् उदयन्तं, देवासुरवन्दितं, प्रकाशकरं, भुवनेश्वरं विवस्वन्तं सूर्यम् अर्चय !',
        hi: 'किरणों से युक्त, उदित होते हुए, देव-असुर नमस्कृत, प्रकाशकर और भुवनेश्वर भगवान् सूर्य की पूजा करो !',
        kn: 'ಕಿರಣಗಳಿಂದ ಕೂಡಿದ, ಉದಯಿಸುತ್ತಿರುವ, ದೇವಾಸುರನಮಸ್ಕೃತನಾದ, ಭಾಸ್ಕರನೂ ಭುವನೇಶ್ವರನೂ ಆದ ಸೂರ್ಯನನ್ನು ಪೂಜಿಸು!',
      },
    },
    {
      key: '5.1',
      label: {
        en: 'Lesson 5 · Śrī Rāma Paṭṭābhiṣeka (5.1)',
        dev: 'पाठः ५ · श्रीरामपट्टाभिषेकः (५.१)',
        hi: 'पाठ ५ · श्रीरामपट्टाभिषेक (५.१)',
        kn: 'ಪಾಠ ೫ · ಶ್ರೀರಾಮಪಟ್ಟಾಭಿಷೇಕ (೫.೧)',
      },
      text: 'अथायोध्यानिवसास्ते जनास्सर्वेऽपि तोषिताः ।\nअभिगम्याब्रुवन् रामं धन्या वयमिति द्रुतम् ॥',
      iast: 'athāyodhyānivāsās te janās sarve\'pi toṣitāḥ | abhigamyābruvan rāmaṁ dhanyā vayam iti drutam ||',
      padaccheda: [
        { dev: 'अथ', cat: 'avyaya' },
        { dev: 'अयोध्यानिवसाः', cat: 'subanta' },
        { dev: 'ते', cat: 'subanta' },
        { dev: 'जनाः', cat: 'subanta' },
        { dev: 'सर्वे', cat: 'subanta' },
        { dev: 'अपि', cat: 'avyaya' },
        { dev: 'तोषिताः', cat: 'subanta' },
        { dev: 'अभिगम्य', cat: 'avyaya' },
        { dev: 'अब्रुवन्', cat: 'tinganta' },
        { dev: 'रामम्', cat: 'subanta' },
        { dev: 'धन्याः', cat: 'subanta' },
        { dev: 'वयम्', cat: 'subanta' },
        { dev: 'इति', cat: 'avyaya' },
        { dev: 'द्रुतम्', cat: 'avyaya' },
      ],
      anvayaBlocks: [
        { role: { en: 'Opening (Avyaya)', dev: 'आरम्भः (अव्ययम्)', hi: 'आरंभ (अव्यय)', kn: 'ಆರಂಭ (ಅವ್ಯಯ)' }, dev: 'अथ', cat: 'avyaya' },
        { role: { en: 'Subject (1st · Who)', dev: 'कर्ता (प्रथमा)', hi: 'कर्ता (कौन)', kn: 'ಕರ್ತೃ (ಯಾರು)' }, dev: 'तोषिताः ते सर्वे अयोध्यानिवसाः जनाः', cat: 'subanta' },
        { role: { en: 'Prior Action (Lyap)', dev: 'पूर्वक्रिया (ल्यप्)', hi: 'पूर्वक्रिया', kn: 'ಪೂರ್ವಕ್ರಿಯೆ (ಲ್ಯಪ್)' }, dev: 'द्रुतं रामम् अभिगम्य', cat: 'avyaya' },
        { role: { en: 'Quote (Iti)', dev: 'कथनम् (इति)', hi: 'कथन', kn: 'ಮಾತು (ಇತಿ)' }, dev: '«वयं धन्याः» इति', cat: 'subanta' },
        { role: { en: 'Verb (Past · Laṅ)', dev: 'क्रिया (लङ् भूतकालः)', hi: 'क्रिया (भूतकाल)', kn: 'ಕ್ರಿಯೆ (ಭೂತಕಾಲ)' }, dev: 'अब्रुवन्', cat: 'tinganta' },
      ],
      meaning: {
        en: 'Then all those delighted citizens of Ayodhyā quickly approached Rāma and exclaimed: "We are blessed!"',
        dev: 'तदनन्तरं प्रसन्नाः ते सर्वे अयोध्यावासिनः शीघ्रं रामम् उपगम्य «वयं धन्याः» इति अवदन् ।',
        hi: 'तब प्रसन्न हुए समस्त अयोध्यावासी शीघ्र ही श्रीराम के पास जाकर बोले — «हम धन्य हैं!»',
        kn: 'ಆಗ ಸಂತುಷ್ಟರಾದ ಆ ಎಲ್ಲ ಅಯೋಧ್ಯಾನಿವಾಸಿಗಳೂ ಬೇಗನೆ ರಾಮನ ಬಳಿ ಬಂದು «ನಾವು ಧನ್ಯರು» ಎಂದು ಹೇಳಿದರು.',
      },
    },
  ];

  function renderStep1() {
    const pv = PIPELINE_ITEMS[learnState.pipelineIdx] || PIPELINE_ITEMS[0];
    const st = learnState.pipelineStage;
    const stages = [
      { n: 1, title: { en: 'Original Text', dev: 'मूलपाठः (संहिता)', hi: 'मूल पाठ (संधियुक्त)', kn: 'ಮೂಲ ಪಾಠ (ಸಂಹಿತೆ)' }, desc: { en: 'Words join smoothly by Sandhi rules.', dev: 'पदानि सन्धिना मिलितानि भवन्ति ।', hi: 'शब्द संधि के नियमों से जुड़े रहते हैं ।', kn: 'ಪದಗಳು ಸಂಧಿ ನಿಯಮದಿಂದ ಸೇರಿರುತ್ತವೆ.' } },
      { n: 2, title: { en: 'Padaccheda (Split)', dev: 'पदच्छेदः', hi: 'पदच्छेद (अलग शब्द)', kn: 'ಪದಚ್ಛೇದ (ಬಿಡಿಸಿದ ಪದ)' }, desc: { en: 'Separate each word & color by family.', dev: 'प्रत्येकं पदं पृथक्कृत्य वर्णविभागः ।', hi: 'संधि तोड़कर हर शब्द को रंग से पहचानें ।', kn: 'ಸಂಧಿ ಬಿಡಿಸಿ ಪದವರ್ಗ ಗುರುತಿಸುವುದು.' } },
      { n: 3, title: { en: 'Anvaya (Prose Order)', dev: 'अन्वयः (गद्यक्रमः)', hi: 'अन्वय (गद्य क्रम)', kn: 'ಅನ್ವಯ (ಗದ್ಯ ಕ್ರಮ)' }, desc: { en: 'Arrange into Subject → Object → Verb.', dev: 'कर्ता → कर्म → क्रिया इति क्रमः ।', hi: 'कर्ता → कर्म → क्रिया के क्रम में सजाएँ ।', kn: 'ಕರ್ತೃ → ಕರ್ಮ → ಕ್ರಿಯೆ ಕ್ರಮದಲ್ಲಿ ಜೋಡಣೆ.' } },
      { n: 4, title: { en: 'Meaning (Artha)', dev: 'अर्थः', hi: 'अर्थ (भावार्थ)', kn: 'ಅರ್ಥ' }, desc: { en: 'Read the clear meaning effortlessly!', dev: 'अर्थबोधः अनायासेन सिध्यति !', hi: 'अर्थ अपने-आप स्पष्ट हो जाता है !', kn: 'ಅರ್ಥ ಸುಲಭವಾಗಿ ಸ್ಪಷ್ಟವಾಗುತ್ತದೆ!' } },
    ];

    let stageContent = '';
    if (st === 0) {
      stageContent = `<div class="lr-stage-box">
        <div class="lr-verse-big">${escapeHtml(sktMain(pv.text))}</div>
        ${state.lang === 'en' ? `<div class="lr-iast">${escapeHtml(pv.iast)}</div>` : ''}
      </div>`;
    } else if (st === 1) {
      stageContent = `<div class="lr-stage-box"><div class="lr-chip-row">
        ${pv.padaccheda.map(p => `<span class="lr-word-pill ${p.cat}">${escapeHtml(sktMain(p.dev))}</span>`).join('')}
      </div></div>`;
    } else if (st === 2) {
      stageContent = `<div class="lr-stage-box"><div class="lr-anvaya-flow">
        ${pv.anvayaBlocks.map((b, i) => `
          <div class="lr-flow-node ${b.cat}">
            <div class="lr-flow-role">${escapeHtml(T(b.role))}</div>
            <div class="lr-flow-word">${escapeHtml(sktMain(b.dev))}</div>
          </div>${i < pv.anvayaBlocks.length - 1 ? '<span class="lr-arrow">→</span>' : ''}`).join('')}
      </div></div>`;
    } else {
      stageContent = `<div class="lr-stage-box"><div class="lr-meaning-box"><div class="lr-meaning-text">${escapeHtml(T(pv.meaning))}</div></div></div>`;
    }

    return `<section class="lr-card">
      <div class="lr-step-kicker">${escapeHtml(T({ en: 'STEP 1 OF 8 · READING METHOD', dev: 'सोपानम् १ / ८ · पठनविधिः', hi: 'चरण १ / ८ · पठन विधि', kn: 'ಹಂತ ೧ / ೮ · ಪಠಣ ಕ್ರಮ' }))}</div>
      <h2 class="lr-h2">${escapeHtml(T({ en: 'How to Read Any Sentence or Śloka in 4 Steps', dev: 'चतुर्भिः सोपानैः संस्कृतवाक्य-श्लोकपठनम्', hi: '४ आसान चरणों में संस्कृत वाक्य या श्लोक कैसे पढ़ें', kn: '೪ ಹಂತಗಳಲ್ಲಿ ಸಂಸ್ಕೃತ ವಾಕ್ಯ ಅಥವಾ ಶ್ಲೋಕ ಓದುವ ವಿಧಾನ' }))}</h2>
      <p class="lr-lead">${escapeHtml(T({ en: 'Every lesson in Saṁskṛta Prathamādarśa becomes transparent when you follow this 4-step rhythm. Tap each stage below:', dev: 'संस्कृतप्रथमादर्शस्य प्रत्येकं वाक्यं श्लोकं च एतेन चतुःसोपानक्रमेण सरलतया बोद्धुं शक्यते —', hi: 'संस्कृतप्रथमादर्श के हर पाठ को इन ४ चरणों से पढ़ना बेहद सरल है । नीचे हर चरण पर क्लिक करें:', kn: 'ಸಂಸ್ಕೃತಪ್ರಥಮಾದರ್ಶದ ಪ್ರತಿ ಪಾಠವನ್ನೂ ಈ ೪ ಹಂತಗಳಿಂದ ಸುಲಭವಾಗಿ ಅರ್ಥಮಾಡಿಕೊಳ್ಳಬಹುದು:' }))}</p>
      <div class="lr-verse-switch">
        ${PIPELINE_ITEMS.map((item, idx) => `<button type="button" class="lr-pill-btn${idx === learnState.pipelineIdx ? ' active' : ''}" onclick="setLearnPipelineIdx(${idx})">${escapeHtml(T(item.label))}</button>`).join('')}
        ${refBtn(pv.key, -1)}
      </div>
      <div class="lr-pipeline-bar">
        ${stages.map((s, idx) => `
          <button type="button" class="lr-pipe-step${idx === st ? ' active' : ''}" onclick="setLearnPipelineStage(${idx})">
            <span class="lr-pipe-num">${escapeHtml(fmtNum(s.n))}</span>
            <strong>${escapeHtml(T(s.title))}</strong>
            <small>${escapeHtml(T(s.desc))}</small>
          </button>`).join('')}
      </div>
      ${stageContent}
    </section>`;
  }

  /* ===================== STEP 2: 3 WORD COLORS ===================== */
  const SPOTLIGHT_1_4 = [
    { dev: 'सन्तः', cat: 'subanta', role: { en: 'Adjective (1st Pl) — good / virtuous', dev: 'विशेषणम् (प्रथमा बहु.) — सज्जनाः', hi: 'विशेषण (प्रथमा बहु.) — अच्छे', kn: 'ವಿಶೇಷಣ (ಪ್ರಥಮಾ ಬಹು.) — ಒಳ್ಳೆಯ' } },
    { dev: 'बालाः', cat: 'subanta', role: { en: 'Subject Noun (1st Pl) — children', dev: 'कर्ता (प्रथमा बहु.) — बालकाः', hi: 'कर्ता (प्रथमा बहु.) — बालक', kn: 'ಕರ್ತೃ (ಪ್ರಥಮಾ ಬಹು.) — ಮಕ್ಕಳು' } },
    { dev: 'सूर्योदयात्', cat: 'subanta', role: { en: 'Ablative (5th Sg) — before sunrise', dev: 'अपादानम् (पञ्चमी एक.) — सूर्योदयात्', hi: 'अपादान (पंचमी एक.) — सूर्योदय से', kn: 'ಅಪಾದಾನ (ಪಂಚಮಿ ಏ.) — ಸೂರ್ಯೋದಯಕ್ಕಿಂತ' } },
    { dev: 'पूर्वम्', cat: 'avyaya', role: { en: 'Indeclinable — before (never changes!)', dev: 'अव्ययम् — प्राक् (अविकारी)', hi: 'अव्यय — पहले (रूप नहीं बदलता)', kn: 'ಅವ್ಯಯ — ಮುಂಚೆ (ರೂಪ ಬದಲಾಗದು)' } },
    { dev: 'उषसि', cat: 'subanta', role: { en: 'Locative (7th Sg) — at dawn', dev: 'अधिकरणम् (सप्तमी एक.) — प्रभाते', hi: 'अधिकरण (सप्तमी एक.) — उषाकाल में', kn: 'ಅಧಿಕರಣ (ಸಪ್ತಮಿ ಏ.) — ಉಷಃಕಾಲದಲ್ಲಿ' } },
    { dev: 'प्रबुध्य', cat: 'avyaya', role: { en: 'Lyap Gerund — having woken up', dev: 'ल्यबन्तम् अव्ययम् — जागरित्वा', hi: 'ल्यबन्त अव्यय — जागकर', kn: 'ಲ್ಯಬಂತ ಅವ್ಯಯ — ಎಚ್ಚರಗೊಂಡು' } },
    { dev: 'स्वीयान्', cat: 'subanta', role: { en: 'Adjective (2nd Pl) — their own', dev: 'विशेषणम् (द्वितीया बहु.) — स्वकीयान्', hi: 'विशेषण (द्वितीया बहु.) — अपने', kn: 'ವಿಶೇಷಣ (ದ್ವಿತೀಯಾ ಬಹು.) — ತಮ್ಮ' } },
    { dev: 'पाठान्', cat: 'subanta', role: { en: 'Object Noun (2nd Pl) — lessons', dev: 'कर्म (द्वितीया बहु.) — पाठान्', hi: 'कर्म (द्वितीया बहु.) — पाठों को', kn: 'ಕರ್ಮ (ದ್ವಿತೀಯಾ ಬಹು.) — ಪಾಠಗಳನ್ನು' } },
    { dev: 'पठन्ति', cat: 'tinganta', role: { en: 'Finite Verb (Present 3rd Pl) — study / read', dev: 'तिङन्तम् (लट् प्र.पु. बहु.) — अधीयते', hi: 'क्रियापद (लट् प्र.पु. बहु.) — पढ़ते हैं', kn: 'ಕ್ರಿಯಾಪದ (ಲಟ್ ಪ್ರ.ಪು. ಬಹು.) — ಓದುತ್ತಾರೆ' } },
  ];

  function renderStep2() {
    const active = SPOTLIGHT_1_4[learnState.activePadaIdx] || SPOTLIGHT_1_4[0];
    return `<section class="lr-card">
      <div class="lr-step-kicker">${escapeHtml(T({ en: 'STEP 2 OF 8 · PADA-BHEDA', dev: 'सोपानम् २ / ८ · पदभेदाः', hi: 'चरण २ / ८ · शब्द-वर्ग', kn: 'ಹಂತ ೨ / ೮ · ಪದಭೇದಗಳು' }))}</div>
      <h2 class="lr-h2">${escapeHtml(T({ en: 'Every Sanskrit Word Belongs to 1 of 3 Color Families', dev: 'संस्कृते सर्वे शब्दाः त्रिषु वर्गेषु अन्तर्भवन्ति', hi: 'संस्कृत का हर शब्द इन ३ रंग-वर्गों में से एक है', kn: 'ಸಂಸ್ಕೃತದ ಪ್ರತಿ ಪದವೂ ಈ ೩ ವರ್ಗಗಳಲ್ಲಿ ಒಂದಾಗಿದೆ' }))}</h2>
      <div class="lr-grid-3">
        <div class="lr-family-card subanta">
          <div class="lr-fam-head"><span class="lr-fam-badge subanta gt-clickable" onclick="openGrammarTerm('subanta', event)">${escapeHtml(T({ en: '1. SUBANTA (Blue)', dev: '१. सुबन्तम्', hi: '१. सुबंत (नीला)', kn: '೧. ಸುಬಂತ (ನೀಲಿ)' }))}<span class="gt-qmark">?</span></span><span class="lr-fam-sub">${escapeHtml(T({ en: 'Nouns · Pronouns · Adjectives', dev: 'नाम · सर्वनाम · विशेषणम्', hi: 'संज्ञा · सर्वनाम · विशेषण', kn: 'ನಾಮ · ಸರ್ವನಾಮ · ವಿಶೇಷಣ' }))}</span></div>
          <p>${escapeHtml(T({ en: 'Changes endings for 8 cases (Vibhakti) and 3 numbers (Sg/Du/Pl).', dev: 'विभक्त्या वचनेन च रूपं परिवर्तते ।', hi: 'विभक्ति और वचन के अनुसार रूप बदलते हैं ।', kn: 'ವಿಭಕ್ತಿ ಮತ್ತು ವಚನಕ್ಕೆ ತಕ್ಕಂತೆ ರೂಪ ಬದಲಾಗುತ್ತದೆ.' }))}</p>
          <div class="lr-ex-list"><span>${escapeHtml(skt('सूर्यः, बालाः, गौः, रामम्', 'sūryaḥ, bālāḥ, gauḥ, rāmam'))}</span></div>
        </div>
        <div class="lr-family-card tinganta">
          <div class="lr-fam-head"><span class="lr-fam-badge tinganta gt-clickable" onclick="openGrammarTerm('tinganta', event)">${escapeHtml(T({ en: '2. TIṄANTA (Rust)', dev: '२. तिङन्तम्', hi: '२. तिङंत (गेरुआ)', kn: '೨. ತಿಙಂತ (ಕೆಂಪು)' }))}<span class="gt-qmark">?</span></span><span class="lr-fam-sub">${escapeHtml(T({ en: 'Finite Verbs (Action Engines)', dev: 'क्रियापदानि', hi: 'क्रियापद (काल, पुरुष, वचन)', kn: 'ಕ್ರಿಯಾಪದಗಳು' }))}</span></div>
          <p>${escapeHtml(T({ en: 'Carries Tense/Mood (Lakāra), Person (Puruṣa), Number, and Voice.', dev: 'लकारं, पुरुषं, वचनं, वाच्यं च बोधयति ।', hi: 'काल/लकार, पुरुष, वचन और वाच्य बताती है ।', kn: 'ಲಕಾರ, ಪುರುಷ, ವಚನ ಮತ್ತು ವಾಚ್ಯವನ್ನು ತಿಳಿಸುತ್ತದೆ.' }))}</p>
          <div class="lr-ex-list"><span>${escapeHtml(skt('उदयते, अनयत्, दोग्धि, रक्षतु', 'udayate, anayat, dogdhi, rakṣatu'))}</span></div>
        </div>
        <div class="lr-family-card avyaya">
          <div class="lr-fam-head"><span class="lr-fam-badge avyaya gt-clickable" onclick="openGrammarTerm('avyaya', event)">${escapeHtml(T({ en: '3. AVYAYA (Green)', dev: '३. अव्ययम्', hi: '३. अव्यय (हरा)', kn: '೩. ಅವ್ಯಯ (ಹಸಿರು)' }))}<span class="gt-qmark">?</span></span><span class="lr-fam-sub">${escapeHtml(T({ en: 'Indeclinables · Gerunds · Infinitives', dev: 'निपाताः · क्त्वा/ल्यप् · तुमुन्', hi: 'अविकारी · पूर्वक्रिया · तुमुन्', kn: 'ಅವಿಕಾರಿ · ಕ್ತ್ವಾ/ಲ್ಯಪ್ · ತುಮುನ್' }))}</span></div>
          <p>${escapeHtml(T({ en: 'Never changes! Learn it once and spot it everywhere.', dev: 'कदापि न विक्रियते — सर्वत्र समानम् ।', hi: 'कभी रूप नहीं बदलते — एक बार सीखें, हर जगह पहचानें ।', kn: 'ಎಂದಿಗೂ ಬದಲಾಗುವುದಿಲ್ಲ — ಒಮ್ಮೆ ಕಲಿತರೆ ಸಾಕು.' }))}</p>
          <div class="lr-ex-list"><span>${escapeHtml(skt('च, अपि, प्रबुध्य, श्रुत्वा, कर्तुम्', 'ca, api, prabudhya, śrutvā, kartum'))}</span></div>
        </div>
      </div>
      <div class="lr-lab-box">
        <div class="lr-lab-hd">
          <span>${escapeHtml(T({ en: 'Interactive Spotlight · Lesson 1 (1.4) — tap any word:', dev: 'अभ्यासः · पाठः १ (१.४) — पदं स्पृशतु:', hi: 'अभ्यास · पाठ १ (१.४) — किसी शब्द पर क्लिक करें:', kn: 'ಅಭ್ಯಾಸ · ಪಾಠ ೧ (೧.೪) — ಪದವನ್ನು ಒತ್ತಿ:' }))}</span>
          ${refBtn('1.4', learnState.activePadaIdx)}
        </div>
        <div class="lr-chip-row">
          ${SPOTLIGHT_1_4.map((w, i) => `<button type="button" class="lr-word-pill ${w.cat}${i === learnState.activePadaIdx ? ' selected' : ''}" onclick="setLearnActivePada(${i})">${escapeHtml(sktMain(w.dev))}</button>`).join('')}
        </div>
        <div class="lr-spot-detail ${active.cat}">
          <strong>${escapeHtml(sktMain(active.dev))}</strong> — <span>${escapeHtml(T(active.role))}</span>
        </div>
      </div>
    </section>`;
  }

  /* ===================== STEP 3: 8 VIBHAKTIS & AGREEMENT ===================== */
  function renderStep3() {
    const vibs = [
      { n: 1, tid: 'prathama', name: { en: 'प्रथमा · Subject (Who?)', dev: 'प्रथमा · कर्ता', hi: 'प्रथमा · कर्ता (कौन?)', kn: 'ಪ್ರಥಮಾ · ಕರ್ತೃ (ಯಾರು?)' }, ex: 'सूर्यः उदयते', gloss: { en: 'the Sun rises', dev: 'सूर्यः कर्ता', hi: 'सूर्य (कर्ता)', kn: 'ಸೂರ್ಯನು (ಕರ್ತೃ)' }, key: '1.1' },
      { n: 2, tid: 'dvitiya', name: { en: 'द्वितीया · Object (Whom/What?)', dev: 'द्वितीया · कर्म', hi: 'द्वितीया · कर्म (किसे?)', kn: 'ದ್ವಿತೀಯಾ · ಕರ್ಮ (ಯಾರನ್ನು?)' }, ex: 'गां पयो दोग्धि', gloss: { en: 'milks milk from the cow', dev: 'द्विकर्मकम्', hi: 'गाय से दूध (कर्म)', kn: 'ಹಸುವಿನಿಂದ ಹಾಲನ್ನು (ಕರ್ಮ)' }, key: '3.1' },
      { n: 3, tid: 'trtiya', name: { en: 'तृतीया · Instrument (By/With)', dev: 'तृतीया · करणम्', hi: 'तृतीया · करण (द्वारा/से)', kn: 'ತೃತೀಯಾ · ಕರಣ (ಯಾರಿಂದ)' }, ex: 'सूर्यस्य भासा', gloss: { en: 'by the light of the Sun', dev: 'करणम् (भासा)', hi: 'प्रकाश से (करण)', kn: 'ಬೆಳಕಿನಿಂದ (ಕರಣ)' }, key: '1.7' },
      { n: 4, tid: 'caturthi', name: { en: 'चतुर्थी · Recipient (To/For)', dev: 'चतुर्थी · सम्प्रदानम्', hi: 'चतुर्थी · संप्रदान (के लिए)', kn: 'ಚತುರ್ಥೀ · ಸಂಪ್ರದಾನ (ಗಾಗಿ)' }, ex: 'कोसलेन्द्राय मङ्गलम्', gloss: { en: 'auspiciousness to Śrī Rāma', dev: 'सम्प्रदानम्', hi: 'कोसलनरेश को', kn: 'ಕೋಸಲೇಂದ್ರನಿಗೆ' }, key: '5.8' },
      { n: 5, tid: 'pancami', name: { en: 'पञ्चमी · Source (From/Than)', dev: 'पञ्चमी · अपादानम्', hi: 'पंचमी · अपादान (से अलग)', kn: 'ಪಂಚಮೀ · ಅಪಾದಾನ (ಇಂದ)' }, ex: 'पङ्कात् निरगच्छत्', gloss: { en: 'came out from the mud', dev: 'अपादानम्', hi: 'कीचड़ से (अपादान)', kn: 'ಕೆಸರಿನಿಂದ (ಅಪಾದಾನ)' }, key: '2.5' },
      { n: 6, tid: 'sasthi', name: { en: 'षष्ठी · Relation (Of)', dev: 'षष्ठी · सम्बन्धः', hi: 'षष्ठी · संबंध (का/के/की)', kn: 'ಷಷ್ಠೀ · ಸಂಬಂಧ (ಯಾರ/ದ)' }, ex: 'शकटस्य चक्रम्', gloss: { en: 'wheel of the cart', dev: 'सम्बन्धः', hi: 'गाड़ी का पहिया', kn: 'ಬಂಡಿಯ ಚಕ್ರ' }, key: '2.2' },
      { n: 7, tid: 'saptami', name: { en: 'सप्तमी · Location (In/At)', dev: 'सप्तमी · अधिकरणम्', hi: 'सप्तमी · अधिकरण (में/पर)', kn: 'ಸಪ್ತಮೀ · ಅಧಿಕರಣ (ಒಳಗೆ)' }, ex: 'पूर्वस्यां दिशि', gloss: { en: 'in the eastern direction', dev: 'अधिकरणम्', hi: 'पूर्व दिशा में', kn: 'ಪೂರ್ವ ದಿಕ್ಕಿನಲ್ಲಿ' }, key: '1.1' },
      { n: 8, tid: 'sambodhana', name: { en: 'सम्बोधनम् · Calling (O!)', dev: 'सम्बोधनम् · आह्वानम्', hi: 'संबोधन · पुकार (हे!)', kn: 'ಸಂಬೋಧನೆ · ಕರೆ (ಎಲೈ!)' }, ex: 'भो मूढ!', gloss: { en: 'O fool!', dev: 'सम्बोधनम्', hi: 'अरे मूर्ख!', kn: 'ಎಲೈ ಮೂಢನೇ!' }, key: '2.4' },
    ];
    return `<section class="lr-card">
      <div class="lr-step-kicker">${escapeHtml(T({ en: 'STEP 3 OF 8 · 8 VIBHAKTIS + APPENDIX §1', dev: 'सोपानम् ३ / ८ · अष्ट विभक्तयः', hi: 'चरण ३ / ८ · ८ विभक्तियाँ और विशेषण-मेल', kn: 'ಹಂತ ೩ / ೮ · ೮ ವಿಭಕ್ತಿಗಳು ಮತ್ತು ವಿಶೇಷಣ ಹೊಂದಾಣಿಕೆ' }))}</div>
      <h2 class="lr-h2">${escapeHtml(T({ en: 'The 8 Vibhakti Roles (tap any case name to drill deeper)', dev: 'अष्ट विभक्तिपात्राणि (प्रथमादर्श-उदाहरणानि)', hi: 'संस्कृत की ८ विभक्तियाँ (किसी भी विभक्ति पर क्लिक कर विस्तार देखें)', kn: '೮ ವಿಭಕ್ತಿ ಪಾತ್ರಗಳು (ವಿವರ ನೋಡಲು ವಿಭಕ್ತಿ ಹೆಸರನ್ನು ಒತ್ತಿ)' }))}</h2>
      <div class="lr-grid-4">
        ${vibs.map(v => `<div class="lr-vib-card">
          <div class="lr-vib-top"><span class="lr-vib-num">${escapeHtml(fmtNum(v.n))}</span><button type="button" class="gt-inline" style="font-weight:700;text-align:left" onclick="openGrammarTerm('${v.tid}', event)"><span>${escapeHtml(T(v.name))}</span><span class="gt-qmark">?</span></button></div>
          <div class="lr-vib-word">${escapeHtml(sktMain(v.ex))}</div>
          <div class="lr-vib-gloss">${escapeHtml(T(v.gloss))}</div>
          <div class="lr-vib-foot">${refBadge(v.key)}</div>
        </div>`).join('')}
      </div>
      <div class="lr-callout" style="margin-top:14px">
        <strong>${escapeHtml(T({ en: 'Golden Rule from K. L. V. Sastri\'s Appendix (p. 119):', dev: 'परिशिष्टनियमः (पृष्ठम् ११९):', hi: 'परिशिष्ट का सुनहरा नियम (पृष्ठ ११९):', kn: 'ಅನುಬಂಧದ ಮೂಲ ನಿಯಮ (ಪುಟ ೧೧೯):' }))}</strong>
        ${escapeHtml(T(window.PRATHAMADARSA_APPENDIX.adjNounAgreement.rule))}
      </div>
    </section>`;
  }

  /* ===================== STEP 4: VERBS, CAUSALS & VOICES ===================== */
  function renderStep4() {
    const L_UP = { en: 'Upasarga', dev: 'उपसर्गः', hi: 'उपसर्ग', kn: 'ಉಪಸರ್ಗ' };
    const L_DH = { en: 'Dhātu', dev: 'धातुः', hi: 'धातु', kn: 'ಧಾತು' };
    const verbs = [
      { key: '1.3', pieces: [{ l: L_UP, tid: 'upasarga', v: 'प्र', c: 'b0' }, { l: L_DH, tid: 'dhatu', v: 'बुध्', c: 'b1' }, { l: { en: 'Causal (णिच्)', dev: 'णिच्-प्रत्ययः', hi: 'णिच् (प्रेरणार्थक)', kn: 'ಣಿಚ್ (ಪ್ರೇರಣಾರ್ಥಕ)' }, tid: 'nijanta', v: 'अय् (बोधय्)', c: 'b2' }, { l: { en: '3rd Sg', dev: 'प्र.पु. एक.', hi: 'प्र.पु. एक.', kn: 'ಪ್ರ.ಪು. ಏಕ.' }, tid: 'purusha', v: 'ति', c: 'b3' }], res: 'प्रबोधयति', resTid: 'nijanta', mean: { en: 'awakens (Ṇijanta causal)', dev: 'जागरयति (णिजन्तम्)', hi: 'जगाता है (णिजन्त)', kn: 'ಎಚ್ಚರಿಸುತ್ತಾನೆ (ಣಿಜಂತ)' } },
      { key: '2.5', pieces: [{ l: L_UP, tid: 'upasarga', v: 'निर्', c: 'b0' }, { l: { en: 'Past Augment', dev: 'अडागमः (लङ्)', hi: 'अट् आगम (लङ्)', kn: 'ಅಟ್ ಆಗಮ (ಲಙ್)' }, tid: 'lang', v: 'अ', c: 'b2' }, { l: L_DH, tid: 'dhatu', v: 'गम् → गच्छ्', c: 'b1' }, { l: { en: 'Past 3rd Sg', dev: 'लङ् प्र.पु. एक.', hi: 'लङ् प्र.पु. एक.', kn: 'ಲಙ್ ಪ್ರ.ಪು. ಏಕ.' }, tid: 'lang', v: 'त्', c: 'b3' }], res: 'निरगच्छत्', resTid: 'lang', mean: { en: 'came out (Laṅ past with prefix)', dev: 'बहिः आगतम् (लङ्)', hi: 'बाहर निकल आई (लङ्)', kn: 'ಹೊರಬಂದಿತು (ಲಙ್ ಭೂತಕಾಲ)' } },
      { key: '3.3', pieces: [{ l: L_DH, tid: 'dhatu', v: 'ग्रह् → गृह्', c: 'b1' }, { l: { en: 'Passive (यक्)', dev: 'यक् (कर्मणि)', hi: 'यक् (कर्मवाच्य)', kn: 'ಯಕ್ (ಕರ್ಮಣಿ)' }, tid: 'karmani', v: 'य', c: 'b2' }, { l: { en: 'Ātmanepada', dev: 'आत्मनेपदम्', hi: 'आत्मनेपद', kn: 'ಆತ್ಮನೇಪದ' }, tid: 'pada', v: 'ते', c: 'b3' }], res: 'गृह्यते', resTid: 'karmani', mean: { en: 'is obtained (Karmaṇi passive)', dev: 'लभ्यते (कर्मणि प्रयोगः)', hi: 'लिया जाता है (कर्मवाच्य)', kn: 'ತೆಗೆಯಲ್ಪಡುತ್ತದೆ (ಕರ್ಮಣಿ)' } },
      { key: '5.7', pieces: [{ l: L_DH, tid: 'dhatu', v: 'रक्ष्', c: 'b1' }, { l: { en: 'Gaṇa (1st)', dev: 'भ्वादिगणः', hi: 'भ्वादि गण (१)', kn: 'ಭ್ವಾದಿಗಣ (೧)' }, tid: 'gana', v: 'अ', c: 'b2' }, { l: { en: 'Imperative 3rd Sg', dev: 'लोट् प्र.पु. एक.', hi: 'लोट् प्र.पु. एक.', kn: 'ಲೋಟ್ ಪ್ರ.ಪು. ಏಕ.' }, tid: 'lot', v: 'तु', c: 'b3' }], res: 'रक्षतु', resTid: 'lot', mean: { en: 'may He protect! (Loṭ prayer)', dev: 'पालयतु (लोट् प्रार्थना)', hi: 'रक्षा करें! (लोट्)', kn: 'ರಕ್ಷಿಸಲಿ! (ಲೋಟ್ ಪ್ರಾರ್ಥನೆ)' } },
    ];
    return `<section class="lr-card">
      <div class="lr-step-kicker">${escapeHtml(T({ en: 'STEP 4 OF 8 · VERB ANATOMY, CAUSALS & PASSIVE', dev: 'सोपानम् ४ / ८ · क्रियापद-रचना', hi: 'चरण ४ / ८ · क्रियापद, णिजन्त व कर्मवाच्य', kn: 'ಹಂತ ೪ / ೮ · ಕ್ರಿಯಾಪದ, ಣಿಜಂತ ಮತ್ತು ಕರ್ಮಣಿ' }))}</div>
      <h2 class="lr-h2">${escapeHtml(T({ en: 'Build Any Sanskrit Verb Like Lego Blocks (tap any block to drill in)', dev: 'धातु-प्रत्यय-संयोजनेन क्रियापदरचना', hi: 'क्रियापद की रचना: उपसर्ग + धातु + प्रत्यय (अर्थ जानने के लिए क्लिक करें)', kn: 'ಕ್ರಿಯಾಪದ ರಚನೆ: ಉಪಸರ್ಗ + ಧಾತು + ಪ್ರತ್ಯಯ (ವಿವರಕ್ಕೆ ಬ್ಲಾಕ್ ಒತ್ತಿ)' }))}</h2>
      <div class="lr-verb-stack">
        ${verbs.map(v => `<div class="lr-verb-row">
          <div class="lr-verb-pieces">
            ${v.pieces.map((p, i) => `<div class="lr-lego ${p.c} gt-clickable" onclick="openGrammarTerm('${p.tid}', event)"><span class="lr-lego-lbl">${escapeHtml(T(p.l))} ?</span><strong>${escapeHtml(sktMain(p.v))}</strong></div>${i < v.pieces.length - 1 ? '<span class="lr-plus">+</span>' : ''}`).join('')}
            <span class="lr-arrow">=</span>
            <div class="lr-lego result gt-clickable" onclick="openGrammarTerm('${v.resTid}', event)"><span class="lr-lego-lbl">${escapeHtml(T(v.mean))}</span><strong>${escapeHtml(sktMain(v.res))}</strong></div>
          </div>
          <div class="lr-verb-act">${refBtn(v.key, -1)}</div>
        </div>`).join('')}
      </div>
      <div class="lr-callout">
        <strong>${escapeHtml(T({ en: 'Person Priority Rule (Appendix p. 120):', dev: 'पुरुषनियमः (परिशिष्टम् १२०):', hi: 'पुरुष-प्राथमिकता नियम (पृष्ठ १२०):', kn: 'ಪುರುಷ ನಿಯಮ (ಪುಟ ೧೨೦):' }))}</strong>
        ${escapeHtml(T(window.PRATHAMADARSA_APPENDIX.pronounVerbAgreement.note))}
      </div>
    </section>`;
  }

  /* ===================== STEP 5: 22 UPASARGAS ACROSS LESSONS 1–35 ===================== */
  function renderStep5() {
    const upWidget = (typeof window.buildLesson16UpasargaHtml === 'function')
      ? window.buildLesson16UpasargaHtml('learn')
      : '';
    return `<section class="lr-card">
      <div class="lr-step-kicker">${escapeHtml(T({ en: 'STEP 5 OF 8 · UPASARGAS ACROSS LESSONS 1–35', dev: 'सोपानम् ५ / ८ · द्वाविंशतिः उपसर्गाः (पाठः १–३५)', hi: 'चरण ५ / ८ · सभी २२ उपसर्गों का प्रयोग (पाठ १–३५)', kn: 'ಹಂತ ೫ / ೮ · ಎಲ್ಲಾ ೨೨ ಉಪಸರ್ಗಗಳ ಬಳಕೆ (ಪಾಠ ೧–೩೫)' }))}</div>
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">
        <h2 class="lr-h2" style="margin:0">${termInlineBtn('upasarga', T({ en: 'How the 22 Upasargas Transform Verbs Across All 35 Lessons', dev: 'सर्वेषु ३५ पाठेषु २२ उपसर्गाणां धातुभिः सह प्रयोगः', hi: 'सभी ३५ पाठों में २२ उपसर्गों से क्रिया के अर्थ कैसे बदलते हैं', kn: 'ಎಲ್ಲಾ ೩೫ ಪಾಠಗಳಲ್ಲಿ ೨೨ ಉಪಸರ್ಗಗಳು ಧಾತುಗಳ ಅರ್ಥವನ್ನು ಹೇಗೆ ಬದಲಿಸುತ್ತವೆ' }))}</h2>
        <button type="button" class="lr-jump-btn" onclick="setView('reader', 16)">${escapeHtml(T({ en: '← Back to Lesson 16', dev: '← पाठः १६ प्रति गच्छतु', hi: '← पाठ १६ पर जाएँ', kn: '← ಪಾಠ ೧೬ ಕ್ಕೆ ಹಿಂತಿರುಗಿ' }))}</button>
      </div>
      <p class="lr-lead">${escapeHtml(T({ en: 'Taught in Lesson 16 (The Parrot): tap any of the 22 Upasargas below — or view Stacked Multi-Upasargas — to inspect real uses across Lessons 1–35.', dev: 'पाठः १६ (शुकः) मध्ये पाठिताः २२ उपसर्गाः — अधः कमपि उपसर्गं स्पृष्ट्वा सर्वेषु पाठेषु तस्य प्रयोगान् पश्यतु ।', hi: 'पाठ १६ (शुकः) में सिखाए गए २२ उपसर्ग — नीचे किसी भी उपसर्ग पर क्लिक कर अलग-अलग पाठों में उसका वास्तविक प्रयोग देखें।', kn: 'ಪಾಠ ೧೬ (ಶುಕಃ) ರಲ್ಲಿ ಕಲಿಸುವ ೨೨ ಉಪಸರ್ಗಗಳು — ಕೆಳಗಿನ ಯಾವುದೇ ಉಪಸರ್ಗವನ್ನು ಒತ್ತಿ ಬೇರೆ ಬೇರೆ ಪಾಠಗಳಲ್ಲಿ ಅದರ ನೈಜ ಬಳಕೆಯನ್ನು ನೋಡಿ.' }))}</p>
      ${upWidget}
    </section>`;
  }

  /* ===================== STEP 6: SANDHI & PŪRVARŪPA (ऽ) ===================== */
  function renderStep6() {
    const cards = [
      { badge: { en: 'L1 · अः + non-अ → अ', dev: 'पा. १ · अः + अन्यस्वरः → अ', hi: 'पा. १ · अः + अन्य स्वर → अ', kn: 'ಪಾ. ೧ · ಅಃ + ಬೇರೆ ಸ್ವರ → ಅ' }, tid: 'visarga_lopa', eq: 'सूर्यः + उदयते = सूर्य उदयते', note: { en: 'Visarga-lopa before dissimilar vowel', dev: 'विसर्गलोपः', hi: 'विसर्ग लोप संधि', kn: 'ವಿಸರ್ಗ ಲೋಪ ಸಂಧಿ' }, key: '1.1' },
      { badge: { en: 'L2 & L16 · ए/ओ + अ → एऽ/ओऽ', dev: 'पा. २ व १६ · ए/ओ + अ → एऽ/ओऽ', hi: 'पा. २ व १६ · ए/ओ + अ → एऽ/ओऽ', kn: 'ಪಾ. ೨ & ೧೬ · ಏ/ಓ + ಅ → ಏಽ/ಓಽ' }, tid: 'purvarupa', eq: 'ते + अतीव = तेऽतीव', note: { en: 'Pūrvarūpa Sandhi (6.1.109)', dev: 'पूर्वरूपसन्धिः (६.१.१०९)', hi: 'पूर्वरूप (अवग्रह) संधि (६.१.१०९)', kn: 'ಪೂರ್ವರೂಪ (ಅವಗ್ರಹ) ಸಂಧಿ (೬.೧.೧೦೯)' }, key: '16.8' },
      { badge: { en: 'L2 & L16 · अः + अ → ओऽ', dev: 'पा. २ व १६ · अः + अ → ओऽ', hi: 'पा. २ व १६ · अः + अ → ओऽ', kn: 'ಪಾ. ೨ & ೧೬ · ಅಃ + ಅ → ಓಽ' }, tid: 'visarga_utva', eq: 'कः + अपि = कोऽपि', note: { en: 'Visarga Utva + Pūrvarūpa', dev: 'विसर्ग-उत्व + पूर्वरूपम्', hi: 'विसर्ग उत्व + अवग्रह', kn: 'ವಿಸರ್ಗ ಉತ್ವ + ಪೂರ್ವರೂಪ' }, key: '16.3' },
      { badge: { en: 'L3 · आः + voiced → आ', dev: 'पा. ३ · आः + मृदुवर्णः → आ', hi: 'पा. ३ · आः + घोष वर्ण → आ', kn: 'ಪಾ. ೩ · ಆಃ + ಮೃದುವರ್ಣ → ಆ' }, tid: 'visarga_lopa', eq: 'भारतीयाः + जनाः = भारतीया जनाः', note: { en: 'Ākārāt-para Visarga-lopa', dev: 'आकारात् परः विसर्गलोपः', hi: 'आ के बाद विसर्ग लोप', kn: 'ಆಕಾರದ ನಂತರ ವಿಸರ್ಗ ಲೋಪ' }, key: '3.4' },
      { badge: { en: 'L4 · अः + voiced → ओ', dev: 'पा. ४ · अः + मृदुव्यञ्जनम् → ओ', hi: 'पा. ४ · अः + घोष व्यंजन → ओ', kn: 'ಪಾ. ೪ · ಅಃ + ಮೃದುವ್ಯಂಜನ → ಓ' }, tid: 'visarga_utva', eq: 'इतः + गच्छति = इतो गच्छति', note: { en: 'Visarga Utva before soft consonant', dev: 'मृदुव्यञ्जने परे उत्वम्', hi: 'घोष व्यंजन से पहले उत्व', kn: 'ಮೃದುವ್ಯಂಜನದ ಮುಂದೆ ಉತ್ವ' }, key: '4.1' },
      { badge: { en: 'L5 · इ/उः + voiced → र्', dev: 'पा. ५ · इ/उः + मृदुवर्णः → र्', hi: 'पा. ५ · इ/उः + घोष वर्ण → र्', kn: 'ಪಾ. ೫ · ಇ/ಉಃ + ಮೃದುವರ್ಣ → ರ್' }, tid: 'visarga_repha', eq: 'प्रापुः + जनाः = प्रापुर्जनाः', note: { en: 'Visarga-repha (ः → र्)', dev: 'विसर्ग-रेफः (ः → र्)', hi: 'विसर्ग रेफ संधि (ः → र्)', kn: 'ವಿಸರ್ಗ ರೇಫ ಸಂಧಿ (ಃ → ರ್)' }, key: '5.2' },
      { badge: { en: 'Vowel · अ + उ → ओ', dev: 'स्वरः · अ + उ → ओ', hi: 'स्वर · अ + उ → ओ', kn: 'ಸ್ವರ · ಅ + ಉ → ಓ' }, tid: 'guna_sandhi', eq: 'सूर्य + उदयात् = सूर्योदयात्', note: { en: 'Guṇa Sandhi (आद्गुणः)', dev: 'गुणसन्धिः (आद्गुणः)', hi: 'गुण संधि (आद्गुणः)', kn: 'ಗುಣ ಸಂಧಿ (ಆದ್ಗುಣಃ)' }, key: '1.4' },
      { badge: { en: 'Vowel · इ + आ → या', dev: 'स्वरः · इ + आ → या', hi: 'स्वर · इ + आ → या', kn: 'ಸ್ವರ · ಇ + ಆ → ಯಾ' }, tid: 'yan_sandhi', eq: 'भाण्डानि + आरोप्य = भाण्डान्यारोप्य', note: { en: 'Yaṇ Sandhi (इको यणचि)', dev: 'यण्सन्धिः (इको यणचि)', hi: 'यण् संधि (इको यणचि)', kn: 'ಯಣ್ ಸಂಧಿ (ಇಕೋ ಯಣಚಿ)' }, key: '2.1' },
    ];
    const purvaWidget = (typeof window.buildLesson16PurvarupaHtml === 'function')
      ? window.buildLesson16PurvarupaHtml('learn')
      : '';
    return `<section class="lr-card">
      <div class="lr-step-kicker">${escapeHtml(T({ en: 'STEP 6 OF 8 · SANDHI & PŪRVARŪPA (ऽ) DEEP DIVE', dev: 'सोपानम् ६ / ८ · सन्धि-पूर्वरूप-सूत्राणि', hi: 'चरण ६ / ८ · संधि और पूर्वरूप (ऽ) विस्तार', kn: 'ಹಂತ ೬ / ೮ · ಸಂಧಿ ಮತ್ತು ಪೂರ್ವರೂಪ (ಽ) ವಿವರ' }))}</div>
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">
        <h2 class="lr-h2" style="margin:0">${termInlineBtn('purvarupa', T({ en: 'Core Visarga & Vowel Sandhis + Full Pūrvarūpa (ऽ) Guide', dev: 'प्रमुखाः सन्धयः तथा पूर्वरूपसन्धि-विस्तारः', hi: 'प्रमुख संधियाँ तथा पूर्वरूप (अवग्रह) संधि का संपूर्ण विवरण', kn: 'ಪ್ರಮುಖ ಸಂಧಿಗಳು ಮತ್ತು ಪೂರ್ವರೂಪ (ಅವಗ್ರಹ) ಸಂಧಿಯ ಸಂಪೂರ್ಣ ವಿವರ' }))}</h2>
        <button type="button" class="lr-jump-btn" onclick="setView('reader', 16)">${escapeHtml(T({ en: '← Back to Lesson 16', dev: '← पाठः १६ प्रति गच्छतु', hi: '← पाठ १६ पर जाएँ', kn: '← ಪಾಠ ೧೬ ಕ್ಕೆ ಹಿಂತಿರುಗಿ' }))}</button>
      </div>
      ${purvaWidget}
      <div class="lr-sandhi-grid" style="margin-top:14px">
        ${cards.map(c => `<div class="lr-sandhi-card">
          <span class="lr-formula-badge gt-clickable" onclick="openGrammarTerm('${c.tid}', event)">${escapeHtml(T(c.badge))}<span class="gt-qmark">?</span></span>
          <div class="lr-sandhi-eq"><strong>${escapeHtml(sktMain(c.eq))}</strong></div>
          <div class="lr-sandhi-foot"><span>${escapeHtml(T(c.note))}</span>${refBadge(c.key)}</div>
        </div>`).join('')}
      </div>
    </section>`;
  }

  /* ===================== STEP 7: SAMASA TREES ===================== */
  function renderStep7() {
    const groups = [
      {
        tid: 'tatpurusa',
        name: { en: 'Tatpuruṣa (2nd word is boss)', dev: 'तत्पुरुषः (उत्तरपदप्रधानः)', hi: 'तत्पुरुष (दूसरा शब्द प्रधान)', kn: 'ತತ್ಪುರುಷ (ಉತ್ತರಪದ ಪ್ರಧಾನ)' },
        ex: [
          { c: 'सूर्योदयः', v: 'सूर्यस्य उदयः', m: { en: 'rising of the sun', dev: 'सूर्यस्य उदयः', hi: 'सूर्य का उदय', kn: 'ಸೂರ್ಯನ ಉದಯ' }, key: '1.4' },
          { c: 'भुवनेश्वरम्', v: 'भुवनानाम् ईश्वरः, तम्', m: { en: 'Lord of the worlds', dev: 'भुवनानां प्रभुम्', hi: 'भुवनों के स्वामी को', kn: 'ಭುವನಗಳ ಒಡೆಯನನ್ನು' }, key: '1.9' },
          { c: 'चिञ्चालगुडम्', v: 'चिञ्चायाः लगुडः, तम्', m: { en: 'stick of tamarind tree', dev: 'चिञ्चावृक्षस्य दण्डम्', hi: 'इमली की लकड़ी को', kn: 'ಹುಣಸೆ ಮರದ ಕೋಲನ್ನು' }, key: '4.3' },
        ],
      },
      {
        tid: 'karmadharaya',
        name: { en: 'Karmadhāraya (Adjective + Noun)', dev: 'कर्मधारयः (विशेषण-विशेष्यम्)', hi: 'कर्मधारय (विशेषण + संज्ञा)', kn: 'ಕರ್ಮಧಾರಯ (ವಿಶೇಷಣ + ವಿಶೇಷ್ಯ)' },
        ex: [
          { c: 'प्रत्यक्षदेवता', v: 'प्रत्यक्षा च असौ देवता च', m: { en: 'the visible deity', dev: 'साक्षात् दृश्यमाना देवता', hi: 'प्रत्यक्ष देवता', kn: 'ಪ್ರತ್ಯಕ್ಷ ದೇವತೆ' }, key: '1.7' },
          { c: 'वामहस्तेन', v: 'वामः च असौ हस्तः, तेन', m: { en: 'with the left hand', dev: 'वामेन करेण', hi: 'बाएँ हाथ से', kn: 'ಎಡಗೈಯಿಂದ' }, key: '3.2' },
        ],
      },
      {
        tid: 'bahuvrihi',
        name: { en: 'Bahuvrīhi (Points to an outside owner)', dev: 'बहुव्रीहिः (अन्यपदप्रधानः)', hi: 'बहुव्रीहि (किसी तीसरे का बोध)', kn: 'ಬಹುವ್ರೀಹಿ (ಅನ್ಯಪದ ಪ್ರಧಾನ)' },
        ex: [
          { c: 'निर्विघ्ना', v: 'निर्गतानि विघ्नानि यस्याः सा', m: { en: 'obstacle-free (journey)', dev: 'विघ्नरहिता (यात्रा)', hi: 'विघ्नरहित (यात्रा)', kn: 'ವಿಘ್ನರಹಿತ (ಪ್ರಯಾಣ)' }, key: '2.5' },
          { c: 'चित्रवर्णाः', v: 'चित्रः वर्णः येषां ते', m: { en: 'multi-coloured (parrots · L16)', dev: 'नानावर्णाः (शुकाः · पा. १६)', hi: 'रंग-बिरंगे (तोते · पा. १६)', kn: 'ಬಣ್ಣಬಣ್ಣದ (ಗಿಳಿಗಳು · ಪಾ. ೧೬)' }, key: '16.8' },
        ],
      },
      {
        tid: 'dvandva',
        name: { en: 'Dvandva ("and") & Avyayībhāva (Indeclinable)', dev: 'द्वन्द्वः अव्ययीभावश्च', hi: 'द्वंद्व (और) तथा अव्ययीभाव', kn: 'ದ್ವಂದ್ವ ಮತ್ತು ಅವ್ಯಯೀಭಾವ' },
        ex: [
          { c: 'स्रग्गन्धाम्बरभूषणैः', v: 'स्रक् + गन्ध + अम्बर + भूषण', m: { en: 'garlands, scent, robes & jewels', dev: 'माला-गन्ध-वस्त्र-आभरणैः', hi: 'माला, गंध, वस्त्र व आभूषणों से', kn: 'ಮಾಲೆ, ಗಂಧ, ವಸ್ತ್ರ, ಆಭರಣಗಳಿಂದ' }, key: '5.4' },
          { c: 'प्रत्यहम्', v: 'अहनि अहनि इति', m: { en: 'every day (Avyayībhāva)', dev: 'प्रतिदिनम् (अव्ययीभावः)', hi: 'प्रतिदिन (अव्ययीभाव)', kn: 'ಪ್ರತಿದಿನ (ಅವ್ಯಯೀಭಾವ)' }, key: '3.1' },
        ],
      },
    ];
    return `<section class="lr-card">
      <div class="lr-step-kicker">${escapeHtml(T({ en: 'STEP 7 OF 8 · SAMĀSA COMPOUNDS', dev: 'सोपानम् ७ / ८ · समासपरिचयः', hi: 'चरण ७ / ८ · समास पहचानें', kn: 'ಹಂತ ೭ / ೮ · ಸಮಾಸ ಪರಿಚಯ' }))}</div>
      <h2 class="lr-h2">${escapeHtml(T({ en: 'Unpacking Sanskrit Compound Words (tap any Samāsa type to drill in)', dev: 'समासविग्रहस्य चत्वारः प्रमुखाः प्रकाराः', hi: 'समास-विग्रह के ४ प्रमुख प्रकार (विस्तार के लिए शीर्षक पर क्लिक करें)', kn: 'ಸಮಾಸ ವಿಗ್ರಹದ ೪ ಪ್ರಮುಖ ಪ್ರಕಾರಗಳು (ವಿವರಕ್ಕೆ ಶೀರ್ಷಿಕೆ ಒತ್ತಿ)' }))}</h2>
      <div class="lr-samasa-stack">
        ${groups.map(g => `<div class="lr-samasa-box">
          <div class="lr-samasa-hd"><button type="button" class="gt-inline" style="font-weight:700" onclick="openGrammarTerm('${g.tid}', event)"><span>${escapeHtml(T(g.name))}</span><span class="gt-qmark">?</span></button></div>
          <div class="lr-sam-ex-grid">
            ${g.ex.map(e => `<div class="lr-sam-ex">
              <div class="lr-sam-eq"><strong>${escapeHtml(sktMain(e.c))}</strong> <span class="lr-arrow">→</span> <span>${escapeHtml(sktMain(e.v))}</span></div>
              <div class="lr-sam-foot"><span>${escapeHtml(T(e.m))}</span>${refBadge(e.key)}</div>
            </div>`).join('')}
          </div>
        </div>`).join('')}
      </div>
    </section>`;
  }

  /* ===================== STEP 8: INTERACTIVE QUIZ ===================== */
  const QUIZ = [
    {
      q: { en: 'What happens when you join सूर्यः + उदयते (Lesson 1)?', dev: 'सूर्यः + उदयते इत्यस्य सन्धिः कः?', hi: 'सूर्यः + उदयते की सही संधि क्या होगी?', kn: 'ಸೂರ್ಯಃ + ಉದಯತೇ ಇದರ ಸರಿಯಾದ ಸಂಧಿ ಯಾವುದು?' },
      opts: ['सूर्योदयते', 'सूर्य उदयते', 'सूर्यरुदयते'],
      ans: 1,
      key: '1.1',
      fb: { en: 'Correct! Visarga-lopa drops the visarga after अ before a non-अ vowel: सूर्य उदयते.', dev: 'साधु! विसर्गलोपसन्धिना «सूर्य उदयते» इति रूपम् ।', hi: 'सही! विसर्ग लोप संधि से «सूर्य उदयते» बनता है ।', kn: 'ಸರಿ! ವಿಸರ್ಗಲೋಪ ಸಂಧಿಯಿಂದ «ಸೂರ್ಯ ಉದಯತೇ» ಆಗುತ್ತದೆ.' },
    },
    {
      q: { en: 'Which is the Ṇijanta (causal) of प्रबुध्यते ("wakes up")?', dev: '«प्रबुध्यते» इत्यस्य णिजन्तरूपं किम्?', hi: '«प्रबुध्यते» (जागता है) का णिजन्त (प्रेरणार्थक) रूप क्या है?', kn: '«ಪ್ರಬುಧ್ಯತೇ» ಎಂಬುದರ ಣಿಜಂತ (ಪ್ರೇರಣಾರ್ಥಕ) ರೂಪ ಯಾವುದು?' },
      opts: ['प्रबोधयति', 'प्रबुध्यति', 'प्रबोधिष्यति'],
      ans: 0,
      key: '1.3',
      fb: { en: 'Yes! प्रबुध्यते (wakes up) → प्रबोधयति (awakens someone).', dev: 'उत्तमम्! प्रबुध्यते → प्रबोधयति ।', hi: 'सही! प्रबुध्यते → प्रबोधयति (जगाता है) ।', kn: 'ಸರಿ! ಪ್ರಬುಧ್ಯತೇ → ಪ್ರಬೋಧಯತಿ (ಎಚ್ಚರಿಸುತ್ತಾನೆ).' },
    },
    {
      q: { en: 'Join ते + अतीव (Lesson 16 Pūrvarūpa Sandhi · 6.1.109):', dev: 'ते + अतीव इत्यस्य पूर्वरूपसन्धिः कः (पाठः १६)?', hi: 'ते + अतीव की पूर्वरूप संधि क्या होगी (पाठ १६)?', kn: 'ತೇ + ಅತೀವ ಇದರ ಪೂರ್ವರೂಪ ಸಂಧಿ ಯಾವುದು (ಪಾಠ ೧೬)?' },
      opts: ['तातीव', 'तेऽतीव', 'तयतीव'],
      ans: 1,
      key: '16.8',
      fb: { en: 'Exact! Word-final ए + short अ merges by एङः पदान्तादति (6.1.109) into तेऽतीव.', dev: 'साधु! एङः पदान्तादति इति सूत्रेण «तेऽतीव» इति पूर्वरूपम् ।', hi: 'बिल्कुल सही! पदांत ए के बाद ह्रस्व अ का पूर्वरूप होकर «तेऽतीव» बनता है।', kn: 'ಸರಿ! ಪದಾಂತ ಏಕಾರದ ನಂತರದ ಅಕಾರವು ಪೂರ್ವರೂಪವಾಗಿ «ತೇಽತೀವ» ಆಗುತ್ತದೆ.' },
    },
    {
      q: { en: 'Which two Upasargas combine in समागतः ("arrived", Lesson 16.7)?', dev: '«समागतः» (पाठः १६.७) अत्र कौ उपसर्गौ स्तः?', hi: '«समागतः» (पाठ १६.७) में कौन-से दो उपसर्ग जुड़े हैं?', kn: '«ಸಮಾಗತಃ» (ಪಾಠ ೧೬.೭) ಇದರಲ್ಲಿ ಯಾವ ಎರಡು ಉಪಸರ್ಗಗಳಿವೆ?' },
      opts: ['सम् + आ', 'स + मा', 'सु + आ'],
      ans: 0,
      key: '16.7',
      fb: { en: 'Right! सम् + आ + गतः = समागतः — a classic stacked 2-upasarga form taught in Lesson 16.', dev: 'साधु! सम् + आ + गतः = समागतः इति द्व्युपसर्गयुक्तं पदम् ।', hi: 'सही! सम् + आ + गतः = समागतः — पाठ १६ का संयुक्त उपसर्ग उदाहरण।', kn: 'ಸರಿ! ಸಮ್ + ಆ + ಗತಃ = ಸಮಾಗತಃ — ಪಾಠ ೧೬ ರ ಸಂಯುಕ್ತ ಉಪಸರ್ಗ ಉದಾಹರಣೆ.' },
    },
    {
      q: { en: 'What voice is गृह्यते in «दधि मथित्वा नवनीतं गृह्यते» (Lesson 3)?', dev: '«नवनीतं गृह्यते» अत्र कः प्रयोगः?', hi: '«नवनीतं गृह्यते» में कौन-सा वाच्य है?', kn: '«ನವನೀತಂ ಗೃಹ್ಯತೇ» ಇದರಲ್ಲಿ ಯಾವ ಪ್ರಯೋಗವಿದೆ?' },
      opts: [
        { en: 'कर्तरि (Active)', dev: 'कर्तरि प्रयोगः', hi: 'कर्तरि (कर्तृवाच्य)', kn: 'ಕರ್ತರಿ ಪ್ರಯೋಗ' },
        { en: 'कर्मणि (Passive · य-प्रत्ययः)', dev: 'कर्मणि प्रयोगः (यक्)', hi: 'कर्मणि (कर्मवाच्य · य-प्रत्यय)', kn: 'ಕರ್ಮಣಿ ಪ್ರಯೋಗ (ಯ-ಪ್ರತ್ಯಯ)' },
        { en: 'अव्ययम् (Indeclinable)', dev: 'अव्ययम्', hi: 'अव्यय', kn: 'ಅವ್ಯಯ' },
      ],
      ans: 1,
      key: '3.3',
      fb: { en: 'Right! The -य- marker + Ātmanepada ending (-ते) signals Karmaṇi (Passive): "butter is obtained".', dev: 'साधु! «य» प्रत्यययोगेन कर्मणि प्रयोगः ।', hi: 'सही! «य» प्रत्यय + आत्मनेपद (-ते) कर्मवाच्य की पहचान है ।', kn: 'ಸರಿ! «ಯ» ಪ್ರತ್ಯಯ + ಆತ್ಮನೇಪದ ಕರ್ಮಣಿ ಪ್ರಯೋಗದ ಗುರುತು.' },
    },
    {
      q: { en: 'Join गुरुः + आगच्छति (Lesson 5 Visarga-repha / Appendix p. 122):', dev: 'गुरुः + आगच्छति इत्यस्य सन्धिः कः?', hi: 'गुरुः + आगच्छति की सही संधि क्या है?', kn: 'ಗುರುಃ + ಆಗಚ್ಛತಿ ಇದರ ಸರಿಯಾದ ಸಂಧಿ ಯಾವುದು?' },
      opts: ['गुरो आगच्छति', 'गुरुरागच्छति', 'गुरु आगच्छति'],
      ans: 1,
      key: '5.2',
      fb: { en: 'Spot on! Visarga after उ before a vowel becomes र् (Visarga-repha): गुरुरागच्छति.', dev: 'साधु! उकारात् परस्य विसर्गस्य रेफः — गुरुरागच्छति ।', hi: 'सही! उ के बाद विसर्ग का «र्» होकर गुरुरागच्छति बनता है ।', kn: 'ಸರಿ! ಉಕಾರದ ನಂತರದ ವಿಸರ್ಗವು ರ್ ಆಗಿ ಗುರುರಾಗಚ್ಛತಿ ಆಗುತ್ತದೆ.' },
    },
    {
      q: { en: 'Correct the verb (Appendix p. 122): «अहं रामः च उषसि प्रबुध्य पाठान् ____ ।»', dev: 'परिशिष्टम् (१२२): «अहं रामः च ... पाठान् ____ ।»', hi: 'सही क्रिया चुनें (परिशिष्ट १२२): «अहं रामः च पाठान् ____ ।»', kn: 'ಸರಿಯಾದ ಕ್ರಿಯಾಪದ ಆರಿಸಿ (ಪುಟ ೧೨೨): «ಅಹಂ ರಾಮಃ ಚ ಪಾಠಾನ್ ____ ।»' },
      opts: ['पठतः', 'पठावः', 'पठन्ति'],
      ans: 1,
      key: '1.4',
      fb: { en: 'Bravo! Whenever अहम् (1st person) is in the subject with one other person (dual), use 1st person dual: पठावः!', dev: 'साधु! अस्मच्छब्दे कर्तरि द्विवचने उत्तमपुरुषः — पठावः ।', hi: 'शाबाश! «अहम्» + «रामः» (दो व्यक्ति) में उत्तम पुरुष द्विवचन «पठावः» होगा ।', kn: 'ಭಲೇ! «ಅಹಮ್» ಇರುವುದರಿಂದ ಉತ್ತಮ ಪುರುಷ ದ್ವಿವಚನ «ಪಠಾವಃ» ಸರಿಯಾದ ಉತ್ತರ.' },
    },
  ];

  function renderStep8() {
    const answered = Object.keys(learnState.quizAnswers).length;
    let right = 0;
    QUIZ.forEach((q, i) => { if (learnState.quizAnswers[i] === q.ans) right++; });
    return `<section class="lr-card">
      <div class="lr-step-kicker">${escapeHtml(T({ en: 'STEP 8 OF 8 · SELF-CHECK QUIZ', dev: 'सोपानम् ८ / ८ · स्वपरीक्षा', hi: 'चरण ८ / ८ · स्व-परीक्षा क्विज़', kn: 'ಹಂತ ೮ / ೮ · ಸ್ವ-ಪರೀಕ್ಷೆ' }))}</div>
      <h2 class="lr-h2">${escapeHtml(T({ en: 'Test Your Mastery of Saṁskṛta Prathamādarśa', dev: 'संस्कृतप्रथमादर्श-अभ्यासपरीक्षा', hi: 'संस्कृतप्रथमादर्श अभ्यास प्रश्नोत्तरी', kn: 'ಸಂಸ್ಕೃತಪ್ರಥಮಾದರ್ಶ ಅಭ್ಯಾಸ ಪರೀಕ್ಷೆ' }))}</h2>
      <div class="lr-quiz-bar">
        <span>${escapeHtml(T({ en: `Score: ${right} / ${QUIZ.length} (${answered} answered)`, dev: `अङ्काः: ${fmtNum(right)} / ${fmtNum(QUIZ.length)}`, hi: `स्कोर: ${fmtNum(right)} / ${fmtNum(QUIZ.length)}`, kn: `ಅಂಕಗಳು: ${fmtNum(right)} / ${fmtNum(QUIZ.length)}` }))}</span>
        ${answered ? `<button type="button" class="lr-jump-btn" onclick="resetLearnQuiz()">${escapeHtml(T({ en: 'Reset Quiz', dev: 'पुनरारम्भः', hi: 'फिर से शुरू करें', kn: 'ಮರುಪ್ರಾರಂಭಿಸಿ' }))}</button>` : ''}
      </div>
      <div class="lr-quiz-list">
        ${QUIZ.map((q, qi) => {
          const picked = learnState.quizAnswers[qi];
          const hasPicked = typeof picked === 'number';
          const isRight = picked === q.ans;
          return `<div class="lr-q-card">
            <div class="lr-q-head"><span>${escapeHtml(fmtNum(qi + 1))}.</span><span>${escapeHtml(T(q.q))}</span></div>
            <div class="lr-q-opts">
              ${q.opts.map((opt, oi) => {
                let cls = 'lr-opt-btn';
                if (hasPicked) {
                  if (oi === q.ans) cls += ' right';
                  else if (oi === picked) cls += ' wrong';
                }
                const optTxt = (typeof opt === 'object') ? T(opt) : sktMain(opt);
                return `<button type="button" class="${cls}" onclick="answerLearnQuiz(${qi}, ${oi})">${escapeHtml(optTxt)}</button>`;
              }).join('')}
            </div>
            ${hasPicked ? `<div class="lr-q-fb ${isRight ? 'right' : 'wrong'}"><span>${escapeHtml(T(q.fb))}</span>${refBtn(q.key, -1)}</div>` : ''}
          </div>`;
        }).join('')}
      </div>
    </section>`;
  }

  window.renderLearn = function () {
    const root = document.getElementById('view-learn');
    if (!root) return;
    const step = learnState.step;
    const renderers = [null, renderStep1, renderStep2, renderStep3, renderStep4, renderStep5, renderStep6, renderStep7, renderStep8];
    const bodyHtml = step === 0
      ? [1, 2, 3, 4, 5, 6, 7, 8].map(i => renderers[i]()).join('')
      : (renderers[step] ? renderers[step]() : renderStep1());

    const prevBtn = (step > 1)
      ? `<button type="button" class="lr-pill-btn" onclick="setLearnStep(${step - 1})">← ${escapeHtml(T({ en: 'Previous Step', dev: 'पूर्वसोपानम्', hi: 'पिछला चरण', kn: 'ಹಿಂದಿನ ಹಂತ' }))}</button>` : '';
    const nextBtn = (step >= 1 && step < 8)
      ? `<button type="button" class="lr-pill-btn lr-next-primary" onclick="setLearnStep(${step + 1})">${escapeHtml(T({ en: 'Next Step →', dev: 'अग्रिमसोपानम् →', hi: 'अगला चरण →', kn: 'ಮುಂದಿನ ಹಂತ →' }))}</button>` : '';

    const akCnt = (typeof window.getAmarakoshaGroupCount === 'function') ? window.getAmarakoshaGroupCount() : 87;
    const bookTitle = (window.PRATHAMADARSA_META && window.PRATHAMADARSA_META.title) || { en: 'Saṁskṛta Vyākaraṇa', dev: 'संस्कृतव्याकरणम्', hi: 'संस्कृत व्याकरण', kn: 'ಸಂಸ್ಕೃತ ವ್ಯಾಕರಣ' };
    const stepMeta = getStepMeta();

    root.innerHTML = `
      <div class="lr-hero">
        <div>
          <div class="lr-hero-title">${escapeHtml(T({ en: 'Learn Sanskrit Visually · ', dev: 'दृश्य-संस्कृतव्याकरणम् · ', hi: 'दृश्य संस्कृत व्याकरण · ', kn: 'ದೃಶ್ಯ ಸಂಸ್ಕೃತ ವ್ಯಾಕರಣ · ' }))}${escapeHtml(T(bookTitle))}</div>
          <div class="lr-hero-sub">${escapeHtml(T({ en: '8 interactive steps built directly from Vidyāsāgara K. L. V. Sastri\'s Sanskrit Readers (including 22 Upasargas & Pūrvarūpa Sandhi)', dev: 'विद्यासागर-के.एल्.वि.शास्त्रिविरचित-पाठपुस्तकानाम् अष्ट दृश्यसोपानानि', hi: 'विद्यासागर के. एल. वी. शास्त्री के रीडर पर आधारित ८ संवादात्मक चरण (२२ उपसर्ग व पूर्वरूप सहित)', kn: 'ವಿದ್ಯಾಸಾಗರ ಕೆ. ಎಲ್. ವಿ. ಶಾಸ್ತ್ರಿಗಳ ಪಾಠಪುಸ್ತಕ ಆಧಾರಿತ ೮ ಸಂವಾದಾತ್ಮಕ ಹಂತಗಳು (೨೨ ಉಪಸರ್ಗ ಮತ್ತು ಪೂರ್ವರೂಪ ಸಹಿತ)' }))}</div>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px">
          <button type="button" class="lr-jump-btn" onclick="setView('amarakosha')">${escapeHtml(T({ en: `Amarakośa (${akCnt} Groups) →`, dev: `अमरकोशः (${fmtNum(akCnt)} वर्गाः) →`, hi: `अमरकोश (${fmtNum(akCnt)} वर्ग) →`, kn: `ಅಮರಕೋಶ (${fmtNum(akCnt)} ವರ್ಗಗಳು) →` }))}</button>
          <button type="button" class="lr-jump-btn" onclick="openTermsDirectory(event)">? ${escapeHtml(T({ en: 'Grammar Terms (63)', dev: 'परिभाषाकोशः (६३)', hi: 'व्याकरण शब्द (६३)', kn: 'ವ್ಯಾಕರಣ ಪದಗಳು (೬೩)' }))}</button>
          <button type="button" class="lr-jump-btn" onclick="setView('grammar')">${escapeHtml(T({ en: 'Open Full Grammar Explorer →', dev: 'पूर्णं व्याकरणं पश्यतु →', hi: 'पूर्ण व्याकरण एक्सप्लोरर →', kn: 'ಪೂರ್ಣ ವ್ಯಾಕರಣ ವಿಭಾಗ ತೆರೆಯಿರಿ →' }))}</button>
        </div>
      </div>
      <div class="lr-stepper">
        ${stepMeta.map(m => `<button type="button" class="lr-step-pill${step === m.id ? ' active' : ''}" onclick="setLearnStep(${m.id})"><span class="lr-step-n">${escapeHtml(fmtNum(m.id))}</span>${escapeHtml(T(m))}</button>`).join('')}
        <button type="button" class="lr-step-pill${step === 0 ? ' active' : ''}" onclick="setLearnStep(0)">${escapeHtml(T({ en: 'All 8 Steps', dev: 'सर्वाणि ८ सोपानानि', hi: 'सभी ८ चरण', kn: 'ಎಲ್ಲಾ ೮ ಹಂತಗಳು' }))}</button>
      </div>
      ${bodyHtml}
      ${step > 0 ? `<div class="lr-foot-nav">${prevBtn}<span style="flex:1"></span>${nextBtn}</div>` : ''}
    `;
  };
})();
