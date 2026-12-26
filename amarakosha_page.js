/* amarakosha_page.js — Dedicated Amarakośa Page (All 87 Groups Across 35 Lessons)
 * + Interactive Pūrvarūpa (ऽ) Sandhi Explorer & 22 Upasargas Across Lessons 1–35
 * Embedded on Lesson 16, Learn Steps 5–6, and the standalone Amarakośa tab/page.
 * 100% quad-lingual (EN / DEV / HI / KN) with zero external URLs for offline standalone mode.
 */
(function () {
  'use strict';

  /* ===================== SHARED HELPERS ===================== */
  function T(obj) {
    if (!obj) return '';
    if (typeof obj === 'string') return state.lang === 'kn' ? devToKn(obj) : obj;
    const lang = state.lang;
    if (lang === 'kn') return obj.kn || (obj.dev ? devToKn(obj.dev) : obj.en) || '';
    if (lang === 'dev') return obj.dev || obj.hi || obj.en || '';
    if (lang === 'hi') return obj.hi || obj.dev || obj.en || '';
    return obj.en || obj.dev || '';
  }

  function skt(dev) {
    return state.lang === 'kn' ? devToKn(dev) : dev;
  }

  function fmtL(lid) {
    return T({
      en: `Lesson ${lid}`,
      dev: `पाठः ${fmtNum(lid)}`,
      hi: `पाठ ${fmtNum(lid)}`,
      kn: `ಪಾಠ ${fmtNum(lid)}`,
    });
  }

  function fmtShortRef(key) {
    if (state.lang === 'kn') return 'ಪಾಠ ' + fmtNum(key);
    if (state.lang === 'dev' || state.lang === 'hi') return 'पाठ ' + fmtNum(key);
    return 'L' + key;
  }

  /* Strip English parentheticals from sy.head in dev/hi/kn so zero Latin leaks occur */
  function cleanSynHead(sy) {
    const raw = String((sy && sy.head) || '');
    if (state.lang === 'en') {
      return sy.en ? `${raw} · ${sy.en}` : raw;
    }
    let s = raw
      .replace(/\(\s*Amarakośa\s*\)/gi, '')
      .replace(/·\s*[A-Za-z][^)]*/g, '')
      .replace(/\(\s*[A-Za-z][^)]*\)/g, '')
      .replace(/[A-Za-z]+/g, '')
      .replace(/\(\s*\)/g, '')
      .replace(/\s+([)॥।])/g, '$1')
      .replace(/\(\s+/g, '(')
      .replace(/\s{2,}/g, ' ')
      .trim();
    return fmtNum(skt(s));
  }
  window.cleanAmarakosaHead = cleanSynHead;

  /* Strip English parentheticals from synonym list items in dev/hi/kn while keeping localized gender tags */
  function cleanSynItem(raw) {
    const str = String(raw || '').replace(/^\*+/, '').trim();
    if (state.lang === 'en') return str;
    const posMap = {
      'f.':     { dev: 'स्त्री.', hi: 'स्त्री.', kn: 'ಸ್ತ್ರೀ.' },
      'm.':     { dev: 'पुं.', hi: 'पुं.', kn: 'ಪುಂ.' },
      'n.':     { dev: 'नपुं.', hi: 'नपुं.', kn: 'ನಪುಂ.' },
      'm./n.':  { dev: 'पुं./नपुं.', hi: 'पुं./नपुं.', kn: 'ಪುಂ./ನಪುಂ.' },
      'f. pl.': { dev: 'स्त्री. बहु.', hi: 'स्त्री. बहु.', kn: 'ಸ್ತ್ರೀ. ಬಹು.' },
    };
    const out = str.replace(/\(([^)]*[A-Za-z][^)]*)\)/g, (_, inner) => {
      const k = inner.trim().toLowerCase();
      return posMap[k] ? `(${T(posMap[k])})` : '';
    }).replace(/[A-Za-z]+/g, '').replace(/\s{2,}/g, ' ').trim();
    return fmtNum(skt(out));
  }
  window.cleanAmarakosaItem = cleanSynItem;

  function totalLessonCount() {
    return Object.keys(window.PRATHAMADARSA_LESSONS || {}).length || 35;
  }

  function focusLessonId() {
    return (typeof state !== 'undefined' && state.book === 'baladarsa') ? 18 : 16;
  }

  window.resetBookCaches = function () {
    _purvaCache = null;
    _upCache = null;
    _akCache = null;
    akState.cat = 'all';
    akState.lessonFilter = 0;
    akState.onlyUsed = false;
    akState.q = '';
    akState.openChipKey = '';
  };

  /* ===================== 1. PŪRVARŪPA SANDHI ACROSS LESSONS ===================== */
  const purvaState = {
    tab: 'direct', // 'direct' | 'utva' | 'contrast'
  };

  window.setPurvaTab = function (tab) {
    purvaState.tab = tab;
    if (typeof renderActiveView === 'function') renderActiveView();
  };

  let _purvaCache = null;
  function getPurvarupaData() {
    if (_purvaCache) return _purvaCache;
    const direct = [];
    const utva = [];
    const ayadi = [];
    const L = window.PRATHAMADARSA_LESSONS || {};
    const ids = Object.keys(L).map(Number).sort((a, b) => a - b);
    const focusId = focusLessonId();

    ids.forEach(lid => {
      const lesson = L[lid];
      (lesson.sentences || []).forEach(s => {
        (s.sandhis || []).forEach(sn => {
          const jd = sn.joined_dev || sn.joined || '';
          const sp = sn.split_dev || sn.split || '';
          const tpEn = (sn.type && sn.type.en) || '';
          const suEn = (sn.sutra && sn.sutra.en) || (sn.rule && sn.rule.en) || '';
          const item = {
            lid,
            key: s.key,
            joined: jd,
            split: sp,
            sutra: sn.sutra || sn.rule,
            type: sn.type,
            rule: sn.rule,
          };

          if (jd.includes('ऽ') || /pūrvarūpa|purvarupa|avagraha/i.test(tpEn)) {
            const isDirectEO = /[ेो]\s*\+\s*अ/.test(sp);
            const isVisargaA = /ः\s*\+\s*अ/.test(sp);
            if (isDirectEO && !isVisargaA) {
              direct.push(item);
            } else if (isVisargaA) {
              utva.push(item);
            } else if (sp.includes('ः')) {
              utva.push(item);
            } else {
              direct.push(item);
            }
          }

          if (
            /ayādi|ayadi|अयादि|एचोऽयवायावः/i.test(tpEn + ' ' + suEn) ||
            /[ैौ]\s*\+\s*[अआइईउऊऋएऐओऔ]/.test(sp)
          ) {
            if (!ayadi.some(a => a.key === s.key && a.joined === jd)) {
              ayadi.push(item);
            }
          }
        });
      });
    });

    const sortFocusFirst = (a, b) => {
      const aF = a.lid === focusId ? 0 : 1;
      const bF = b.lid === focusId ? 0 : 1;
      if (aF !== bF) return aF - bF;
      return a.lid - b.lid;
    };
    direct.sort(sortFocusFirst);
    utva.sort(sortFocusFirst);

    _purvaCache = { direct, utva, ayadi };
    return _purvaCache;
  }

  window.buildLesson16PurvarupaHtml = function (ctx) {
    const data = getPurvarupaData();
    const totalAvagraha = data.direct.length + data.utva.length;
    const nLes = totalLessonCount();
    const focusId = focusLessonId();
    const tab = purvaState.tab;

    const tabs = [
      {
        id: 'direct',
        label: {
          en: `1) Direct ए/ओ + अ → एऽ/ओऽ (${data.direct.length})`,
          dev: `१) साक्षात् ए/ओ + अ → एऽ/ओऽ (${fmtNum(data.direct.length)})`,
          hi: `१) प्रत्यक्ष ए/ओ + अ → एऽ/ओऽ (${fmtNum(data.direct.length)})`,
          kn: `೧) ನೇರ ಏ/ಓ + ಅ → ಏಽ/ಓಽ (${fmtNum(data.direct.length)})`,
        },
      },
      {
        id: 'utva',
        label: {
          en: `2) Visarga Chain अः + अ → ओऽ (${data.utva.length})`,
          dev: `२) विसर्ग-उत्व + पूर्वरूपम् अः + अ → ओऽ (${fmtNum(data.utva.length)})`,
          hi: `२) विसर्ग उत्व + पूर्वरूप अः + अ → ओऽ (${fmtNum(data.utva.length)})`,
          kn: `೨) ವಿಸರ್ಗ ಉತ್ವ + ಪೂರ್ವರೂಪ ಅಃ + ಅ → ಓಽ (${fmtNum(data.utva.length)})`,
        },
      },
      {
        id: 'contrast',
        label: {
          en: `3) Pūrvarūpa vs. Ayādi (${data.ayadi.length})`,
          dev: `३) पूर्वरूपम् बनाम् अयादिः (${fmtNum(data.ayadi.length)})`,
          hi: `३) पूर्वरूप बनाम अयादि संधि (${fmtNum(data.ayadi.length)})`,
          kn: `೩) ಪೂರ್ವರೂಪ ಮತ್ತು ಅಯಾದಿ ವ್ಯತ್ಯಾಸ (${fmtNum(data.ayadi.length)})`,
        },
      },
    ];

    let panelHtml = '';
    if (tab === 'direct') {
      panelHtml = `
        <div class="lr-purva-rule">
          <strong>${escapeHtml(T({
            en: 'Rule — Pāṇini 6.1.109 (एङः पदान्तादति):',
            dev: 'सूत्रम् — एङः पदान्तादति (६.१.१०९):',
            hi: 'सूत्र — एङः पदान्तादति (६.१.१०९):',
            kn: 'ಸೂತ್ರ — ಏಙಃ ಪದಾಂತಾದತಿ (೬.೧.೧೦೯):',
          }))}</strong>
          <span>${escapeHtml(T({
            en: 'When a completed word (pada) ends in ए (e) or ओ (o) and the next word starts with short अ (a), the अ merges completely into the preceding vowel (pūrva-rūpa = "takes the prior form"). The silent avagraha sign (ऽ) merely reminds the reader that an अ stood there.',
            dev: 'पदान्तात् ए-कारात् ओ-कारात् वा परः ह्रस्वः अकारः पूर्ववर्णे लीयते (पूर्वरूपम् एकादेशः) । अवग्रहचिह्नं (ऽ) लुप्तस्य अकारस्य स्मरणार्थं लिख्यते, न तु पृथक् उच्चार्यते ।',
            hi: 'जब किसी पूर्ण शब्द (पद) के अंत में ए या ओ हो और अगले शब्द के आरंभ में ह्रस्व अ आए, तो अ पहले वाले ए/ओ में मिल जाता है। अवग्रह चिह्न (ऽ) केवल लुप्त अ की याद दिलाता है — इसे अलग से नहीं बोला जाता।',
            kn: 'ಒಂದು ಪೂರ್ಣ ಪದದ ಕೊನೆಯಲ್ಲಿ ಏ ಅಥವಾ ಓ ಇದ್ದು, ಮುಂದಿನ ಪದವು ಹ್ರಸ್ವ ಅಕಾರದಿಂದ ಆರಂಭವಾದರೆ, ಆ ಅಕಾರವು ಹಿಂದಿನ ಸ್ವರದಲ್ಲಿಯೇ ಲೀನವಾಗುತ್ತದೆ (ಪೂರ್ವರೂಪ ಏಕಾದೇಶ). ಅವಗ್ರಹ ಚಿಹ್ನೆ (ಽ) ಅಲ್ಲಿ ಅಕಾರವಿತ್ತು ಎಂದು ತೋರಿಸುವ ಮೌನ ಗುರುತು ಮಾತ್ರ.',
          }))}</span>
        </div>
        <div class="lr-purva-grid">
          ${data.direct.map(it => `<button type="button" class="lr-purva-item${it.lid === 16 ? ' is-l16' : ''}" onclick="openLearnSentence('${it.key}', -1)">
            <div class="lr-purva-eq">
              <span class="lr-purva-sp">${escapeHtml(skt(it.split))}</span>
              <span class="lr-arrow">→</span>
              <strong class="lr-purva-jd">${escapeHtml(skt(it.joined))}</strong>
            </div>
            <div class="lr-purva-meta">
              <span class="lr-purva-ref">${escapeHtml(fmtShortRef(it.key))}${it.lid === 16 ? ' ★' : ''}</span>
              <span class="lr-purva-go">${escapeHtml(T({ en: 'Inspect →', dev: 'पश्यतु →', hi: 'देखें →', kn: 'ನೋಡಿ →' }))}</span>
            </div>
          </button>`).join('')}
        </div>`;
    } else if (tab === 'utva') {
      panelHtml = `
        <div class="lr-purva-rule">
          <strong>${escapeHtml(T({
            en: '3-Step Visarga Chain (6.1.113 + 6.1.87 + 6.1.109):',
            dev: 'त्रिसोपानक्रमः — अतो रोरप्लुतादप्लुते (६.१.११३) + आद्गुणः (६.१.८७) + एङः पदान्तादति (६.१.१०९):',
            hi: '३-चरणीय विसर्ग श्रृंखला (६.१.११३ + ६.१.८७ + ६.१.१०९):',
            kn: '೩-ಹಂತದ ವಿಸರ್ಗ ಸರಪಳಿ (೬.೧.೧೧೩ + ೬.೧.೮೭ + ೬.೧.೧೦೯):',
          }))}</strong>
          <div class="lr-purva-chain">
            <span>${escapeHtml(skt('कः + अपि'))}</span>
            <span class="lr-arrow">→</span>
            <span>${escapeHtml(skt('कउ + अपि'))} <small>(${escapeHtml(T({ en: 'Utva', dev: 'उत्वम्', hi: 'उत्व', kn: 'ಉತ್ವ' }))})</small></span>
            <span class="lr-arrow">→</span>
            <span>${escapeHtml(skt('को + अपि'))} <small>(${escapeHtml(T({ en: 'Guṇa', dev: 'गुणः', hi: 'गुण', kn: 'ಗುಣ' }))})</small></span>
            <span class="lr-arrow">→</span>
            <strong>${escapeHtml(skt('कोऽपि'))} <small>(${escapeHtml(T({ en: 'Pūrvarūpa', dev: 'पूर्वरूपम्', hi: 'पूर्वरूप', kn: 'ಪೂರ್ವರೂಪ' }))})</small></strong>
          </div>
          <span>${escapeHtml(T({
            en: 'This explains Lesson 16\'s own कोऽपि (16.3) and सोऽपृच्छत् (16.5), plus 25 more occurrences across the book!',
            dev: 'एतेनैव क्रमेण षोडशपाठे «कोऽपि» (१६.३), «सोऽपृच्छत्» (१६.५) च सिद्ध्यतः, तथा सम्पूर्णपुस्तके अन्येऽपि प्रयोगाः !',
            hi: 'इसी ३-चरणीय नियम से पाठ १६ के «कोऽपि» (१६.३) और «सोऽपृच्छत्» (१६.५) तथा पूरी पुस्तक के सभी अः + अ उदाहरण बनते हैं।',
            kn: 'ಇದೇ ೩-ಹಂತದ ನಿಯಮದಿಂದ ಪಾಠ ೧೬ ರ «ಕೋಽಪಿ» (೧೬.೩), «ಸೋಽಪೃಚ್ಛತ್» (೧೬.೫) ಮತ್ತು ಇಡೀ ಪುಸ್ತಕದ ಉಳಿದ ಎಲ್ಲ ಅಃ + ಅ ಉದಾಹರಣೆಗಳೂ ಸಿದ್ಧವಾಗುತ್ತವೆ.',
          }))}</span>
        </div>
        <div class="lr-purva-grid">
          ${data.utva.map(it => `<button type="button" class="lr-purva-item${it.lid === 16 ? ' is-l16' : ''}" onclick="openLearnSentence('${it.key}', -1)">
            <div class="lr-purva-eq">
              <span class="lr-purva-sp">${escapeHtml(skt(it.split))}</span>
              <span class="lr-arrow">→</span>
              <strong class="lr-purva-jd">${escapeHtml(skt(it.joined))}</strong>
            </div>
            <div class="lr-purva-meta">
              <span class="lr-purva-ref">${escapeHtml(fmtShortRef(it.key))}${it.lid === 16 ? ' ★' : ''}</span>
              <span class="lr-purva-go">${escapeHtml(T({ en: 'Inspect →', dev: 'पश्यतु →', hi: 'देखें →', kn: 'ನೋಡಿ →' }))}</span>
            </div>
          </button>`).join('')}
        </div>`;
    } else {
      panelHtml = `
        <div class="lr-purva-rule">
          <strong>${escapeHtml(T({
            en: 'When does Pūrvarūpa NOT happen? — Contrast with Ayādi (एचोऽयवायावः 6.1.78):',
            dev: 'कदा पूर्वरूपं न भवति ? — अयादिसन्धिना सह तुलना (एचोऽयवायावः ६.१.७८):',
            hi: 'पूर्वरूप कब नहीं होता? — अयादि संधि (६.१.७८) से अंतर:',
            kn: 'ಪೂರ್ವರೂಪ ಯಾವಾಗ ಆಗುವುದಿಲ್ಲ? — ಅಯಾದಿ ಸಂಧಿಯೊಂದಿಗೆ ಹೋಲಿಕೆ (೬.೧.೭೮):',
          }))}</strong>
          <span>${escapeHtml(T({
            en: 'Pūrvarūpa (6.1.109) ONLY applies to word-final ए/ओ + short अ. If the first word ends in ऐ or औ (e.g. भूमौ, द्वौ, तस्मै, पादौ), OR if the next vowel is आ/इ/उ etc. (not short अ), Ayādi Sandhi fires instead: ए→अय्, ओ→अव्, ऐ→आय्, औ→आव्!',
            dev: 'केवलं पदान्तयोः ए/ओ-कारयोः परतः ह्रस्वाकारे सति एव पूर्वरूपम् (६.१.१०९) । ऐ/औ-कारान्ते वा अकारात् भिन्ने स्वरे परे अयादिसन्धिः (ऐ→आय्, औ→आव्) प्रवर्तते —',
            hi: 'पूर्वरूप केवल पदांत ए/ओ के बाद ह्रस्व अ आने पर होता है। यदि पहले शब्द के अंत में ऐ या औ हो (जैसे भूमौ, द्वौ, तस्मै, पादौ) या आगे अ के अलावा कोई और स्वर हो, तो अयादि संधि (ऐ→आय्, औ→आव्) होती है:',
            kn: 'ಪೂರ್ವರೂಪ ಸಂಧಿಯು ಪದಾಂತ ಏ/ಓ ಮುಂದೆ ಹ್ರಸ್ವ ಅ ಬಂದಾಗ ಮಾತ್ರ ನಡೆಯುತ್ತದೆ. ಮೊದಲ ಪದ ಐ ಅಥವಾ ಔ ಕಾರಾಂತವಾಗಿದ್ದರೆ (ಭೂಮೌ, ದ್ವೌ, ತಸ್ಮೈ, ಪಾದೌ) ಅಥವಾ ಮುಂದೆ ಅ ಬದಲು ಬೇರೆ ಸ್ವರವಿದ್ದರೆ ಅಯಾದಿ ಸಂಧಿ (ಐ→ಆಯ್, ಔ→ಆವ್) ಆಗುತ್ತದೆ:',
          }))}</span>
        </div>
        <div class="lr-purva-grid">
          ${data.ayadi.map(it => `<button type="button" class="lr-purva-item" onclick="openLearnSentence('${it.key}', -1)">
            <div class="lr-purva-eq">
              <span class="lr-purva-sp">${escapeHtml(skt(it.split))}</span>
              <span class="lr-arrow">→</span>
              <strong class="lr-purva-jd">${escapeHtml(skt(it.joined))}</strong>
            </div>
            <div class="lr-purva-meta">
              <span class="lr-purva-ref">${escapeHtml(fmtShortRef(it.key))}</span>
              <span class="lr-purva-go">${escapeHtml(T({ en: 'Ayādi · Inspect →', dev: 'अयादिः · पश्यतु →', hi: 'अयादि · देखें →', kn: 'ಅಯಾದಿ · ನೋಡಿ →' }))}</span>
            </div>
          </button>`).join('')}
        </div>`;
    }

    const learnLink = ctx === 'lesson16'
      ? `<div class="lr-sub-foot">
          <button type="button" class="lr-jump-btn" onclick="openLearnAtStep(6)">${escapeHtml(T({
            en: 'Open Full Sandhi & Pūrvarūpa Guide (Learn Step 6) →',
            dev: 'पूर्णं सन्धि-पूर्वरूप-शिक्षणं पश्यतु (सोपानम् ६) →',
            hi: 'संपूर्ण संधि व पूर्वरूप गाइड खोलें (चरण ६) →',
            kn: 'ಪೂರ್ಣ ಸಂಧಿ ಮತ್ತು ಪೂರ್ವರೂಪ ಮಾರ್ಗದರ್ಶಿ ತೆರೆಯಿರಿ (ಹಂತ ೬) →',
          }))}</button>
        </div>`
      : '';

    return `<div class="lr-purva-box">
      <div class="lr-purva-hd">
        <div>
          <div class="lr-purva-title">${termInlineBtn('purvarupa', T({
            en: `Pūrvarūpa (ऽ) Sandhi Deep Dive · All ${totalAvagraha} Uses Across ${nLes} Lessons`,
            dev: `पूर्वरूपसन्धि-विस्तारः (ऽ) · सर्वेषु ${fmtNum(nLes)} पाठेषु ${fmtNum(totalAvagraha)} प्रयोगाः`,
            hi: `पूर्वरूप (ऽ) संधि का पूरा विवरण · सभी ${fmtNum(nLes)} पाठों में ${fmtNum(totalAvagraha)} प्रयोग`,
            kn: `ಪೂರ್ವರೂಪ (ಽ) ಸಂಧಿ ಸಂಪೂರ್ಣ ವಿವರ · ಎಲ್ಲಾ ${fmtNum(nLes)} ಪಾಠಗಳಲ್ಲಿ ${fmtNum(totalAvagraha)} ಪ್ರಯೋಗಗಳು`,
          }))}</div>
          <div class="lr-purva-sub">${escapeHtml(T({
            en: 'Tap any tab below, then tap any example to open its full word-by-word breakdown in Grammar Lab.',
            dev: 'अधः विभागं चित्वा कमपि प्रयोगं स्पृष्ट्वा व्याकरणे पश्यतु ।',
            hi: 'नीचे किसी भी श्रेणी को चुनें और किसी भी उदाहरण पर क्लिक कर व्याकरण लैब में देखें।',
            kn: 'ಕೆಳಗಿನ ಯಾವುದೇ ವಿಭಾಗ ಆರಿಸಿ, ಯಾವುದೇ ಉದಾಹರಣೆಯನ್ನು ಒತ್ತಿ ವ್ಯಾಕರಣ ವಿಭಾಗದಲ್ಲಿ ನೋಡಿ.',
          }))}</div>
        </div>
      </div>
      <div class="lr-purva-tabs">
        ${tabs.map(t => `<button type="button" class="lr-purva-tab${t.id === tab ? ' active' : ''}" onclick="setPurvaTab('${t.id}')">${escapeHtml(T(t.label))}</button>`).join('')}
      </div>
      ${panelHtml}
      ${learnLink}
    </div>`;
  };

  /* ===================== 2. ALL 22 UPASARGAS ACROSS LESSONS ===================== */
  const UPASARGA_META = [
    { id: 'प्र',   gloss: { en: 'forth, forward, intensely', dev: 'प्रकर्षः, अग्रे', hi: 'आगे, अत्यधिक, आरंभ', kn: 'ಮುಂದೆ, ವಿಶೇಷವಾಗಿ, ಆರಂಭ' }, ex: 'प्र + बुध् → प्रबोधयति' },
    { id: 'परा',  gloss: { en: 'away, back, defeat (→ पला before अय्)', dev: 'पराभवः, विपरीतम् (पलायनम्)', hi: 'पीछे, विपरीत, पलायन', kn: 'ಹಿಂದೆ, ವಿರುದ್ಧ, ಪಲಾಯನ' }, ex: 'परा + अय् → पलायेथाः' },
    { id: 'अप',   gloss: { en: 'away, off, wrongly', dev: 'दूरीकरणम्, अपकारः', hi: 'दूर, विपरीत, हीनता', kn: 'ದೂರ, ವಿರುದ್ಧ, ತೆಗೆದುಹಾಕು' }, ex: 'अप + हृ → अपहरति' },
    { id: 'सम्',  gloss: { en: 'together, completely, well', dev: 'सम्यक्, एकत्रीकरणम्', hi: 'साथ, पूर्णतः, भली-भाँति', kn: 'ಒಟ್ಟಿಗೆ, ಸಂಪೂರ್ಣವಾಗಿ, ಚೆನ್ನಾಗಿ' }, ex: 'सम् + गम् → सङ्गच्छते' },
    { id: 'अनु',  gloss: { en: 'after, along, following', dev: 'पश्चात्, सदृशम्', hi: 'पीछे-पीछे, अनुसार', kn: 'ಹಿಂದೆಯೇ, ಅನುಸರಿಸಿ' }, ex: 'अनु + सृ → अनुसरति' },
    { id: 'अव',   gloss: { en: 'down, off, understanding', dev: 'अधः, निश्चयः', hi: 'नीचे, ओर, समझना', kn: 'ಕೆಳಗೆ, ಇಳಿಯುವುದು, ಅರಿವು' }, ex: 'अव + लोक् → अवलोक्य' },
    { id: 'निस्', gloss: { en: 'out, free from, certainty', dev: 'बहिः, निःशेषम्', hi: 'बाहर, रहित, निश्चय', kn: 'ಹೊರಗೆ, ರಹಿತ, ನಿಶ್ಚಯ' }, ex: 'निस् + चि → निश्चयम्' },
    { id: 'निर्', gloss: { en: 'out of, away, without', dev: 'निर्गमनम्, अभावः', hi: 'बाहर निकलना, बिना', kn: 'ಹೊರಬರುವುದು, ಇಲ್ಲದಿರುವುದು' }, ex: 'निर् + गम् → निर्गन्तव्यम्' },
    { id: 'दुस्', gloss: { en: 'bad, difficult, painful', dev: 'कठिनम्, निन्दितम्', hi: 'कठिन, बुरा, दुःखद', kn: 'ಕಷ್ಟಕರ, ಕೆಟ್ಟ, ದುಃಖಕರ' }, ex: 'दुस् + ख → दुःखहेतुः' },
    { id: 'दुर्', gloss: { en: 'hard, ill, badly', dev: 'दुःखम्, अशुभम्', hi: 'कठिन, बुरा', kn: 'ಕಠಿಣ, ಕೆಟ್ಟ' }, ex: 'दुर् + गम् → दुर्गमम्' },
    { id: 'वि',   gloss: { en: 'apart, distinct, specially', dev: 'विशेषः, विभागः', hi: 'अलग, विशेष रूप से', kn: 'ಬೇರೆ, ವಿಶೇಷವಾಗಿ' }, ex: 'वि + स्मृ → विस्मरति' },
    { id: 'आ',    gloss: { en: 'toward, back, up to (reverses गम्!)', dev: 'अभिमुखम्, मर्यादा (आगच्छति)', hi: 'ओर, तक, वापस (आना)', kn: 'ಕಡೆಗೆ, ಹಿಂದಕ್ಕೆ (ಬರುವುದು)' }, ex: 'आ + गम् → आगच्छति' },
    { id: 'नि',   gloss: { en: 'down, into, firmly inside', dev: 'नितराम्, अधः, अन्तः', hi: 'नीचे, भीतर, पूर्णतः', kn: 'ಕೆಳಗೆ, ಒಳಗೆ, ದೃಢವಾಗಿ' }, ex: 'नि + वस् → निवसति' },
    { id: 'अधि',  gloss: { en: 'over, upon, mastery', dev: 'उपरि, आधिपत्यम्', hi: 'ऊपर, श्रेष्ठ, अधिकार', kn: 'ಮೇಲೆ, ಅಧಿಪತ್ಯ, ಅಧಿಕಾರ' }, ex: 'अधि + स्था → अधितिष्ठति' },
    { id: 'अपि',  gloss: { en: 'close upon, covering (often drops अ → पि)', dev: 'आच्छादनम् (पिनद्धम्)', hi: 'ढकना, बाँधना (पिनद्ध)', kn: 'ಮುಚ್ಚುವುದು, ಕಟ್ಟುವುದು (ಪಿನದ್ಧ)' }, ex: 'अपि + नह् → पिनद्धम्' },
    { id: 'अति',  gloss: { en: 'beyond, excessively, across', dev: 'अतिशयः, अतिक्रमणम्', hi: 'अत्यधिक, पार जाना', kn: 'ಅತ್ಯಂತ, ಮೀರಿ ಹೋಗುವುದು' }, ex: 'अति + क्रम् → अतिक्रम्य' },
    { id: 'सु',   gloss: { en: 'well, good, easily', dev: 'शोभनम्, सम्यक्', hi: 'सुंदर, अच्छा, सुगम', kn: 'ಚೆನ್ನಾಗಿ, ಒಳ್ಳೆಯ, ಸುಲಭ' }, ex: 'सु + शिक्ष् → सुशिक्षिताः' },
    { id: 'उत्',  gloss: { en: 'up, upward, rising (उत्/उद्)', dev: 'ऊर्ध्वम्, उन्नतिः (उत्/उद्)', hi: 'ऊपर, उठना (उत्/उद्)', kn: 'ಮೇಲಕ್ಕೆ, ಏಳುವುದು (ಉತ್/ಉದ್)' }, ex: 'उद् + इ → उदयते' },
    { id: 'अभि',  gloss: { en: 'towards, facing, all around', dev: 'आभिमुख्यम्, सर्वतः', hi: 'सामने, ओर, चारों ओर', kn: 'ಅಭಿಮುಖವಾಗಿ, ಎದುರಿಗೆ' }, ex: 'अभि + गम् → अभिगम्य' },
    { id: 'प्रति', gloss: { en: 'back, toward, in return, each', dev: 'प्रत्युत्तरम्, प्रतिगमनम्', hi: 'वापस, ओर, प्रत्युत्तर', kn: 'ಹಿಂದಿರುಗಿ, ಪ್ರತಿಯಾಗಿ' }, ex: 'प्रति + वद् → प्रत्यवदत्' },
    { id: 'परि',  gloss: { en: 'around, fully, completely', dev: 'परितः, सर्वतः', hi: 'चारों ओर, पूर्णतः', kn: 'ಸುತ್ತಲೂ, ಪೂರ್ಣವಾಗಿ' }, ex: 'परि + भ्रम् → परिभ्रमति' },
    { id: 'उप',   gloss: { en: 'near, beside, approaching', dev: 'समीपे, उपगमः', hi: 'पास, समीप, सहायक', kn: 'ಹತ್ತಿರ, ಸಮೀಪಕ್ಕೆ' }, ex: 'उप + विश् → उपविशति' },
  ];

  const UPASARGA_SET = new Set(UPASARGA_META.map(u => u.id));

  const upState = {
    selected: 'प्र',
    showMulti: false,
  };

  window.setUpasargaPick = function (u) {
    upState.selected = u;
    upState.showMulti = false;
    if (typeof renderActiveView === 'function') renderActiveView();
  };
  window.toggleUpasargaMulti = function () {
    upState.showMulti = !upState.showMulti;
    if (typeof renderActiveView === 'function') renderActiveView();
  };

  let _upCache = null;
  function getUpasargaIndex() {
    if (_upCache) return _upCache;
    const byUp = {};
    UPASARGA_META.forEach(u => { byUp[u.id] = []; });
    const multiWords = [];
    let totalUses = 0;

    const L = window.PRATHAMADARSA_LESSONS || {};
    const ids = Object.keys(L).map(Number).sort((a, b) => a - b);
    const focusId = focusLessonId();

    const extractUpTokens = (srcStr, outArr) => {
      const cleaned = String(srcStr || '')
        .replace(/\(→[^)]*\)/g, '')
        .replace(/→\s*[^\s+]+/g, '')
        .replace(/नञ्\s*\([^)]*\)/g, '');
      const tokens = cleaned.split(/[+\-·,/]+/).map(x => x.trim()).filter(Boolean);
      tokens.forEach(tok => {
        let norm = tok.replace(/\s+/g, '');
        if (norm === 'उद्') norm = 'उत्';
        if (norm === 'सं') norm = 'सम्';
        if (UPASARGA_SET.has(norm) && !outArr.includes(norm)) {
          outArr.push(norm);
        }
      });
    };

    ids.forEach(lid => {
      const lesson = L[lid];
      (lesson.sentences || []).forEach(s => {
        (s.words || []).forEach((w, wIdx) => {
          const matchedHere = [];
          if (w.upasarga) {
            extractUpTokens(w.upasarga, matchedHere);
          } else {
            const sd = typeof w.stem_or_dhatu === 'string'
              ? w.stem_or_dhatu
              : ((w.stem_or_dhatu && (w.stem_or_dhatu.dev || w.stem_or_dhatu.en || '')) || '');
            if (sd.includes('+')) {
              const beforeDash = sd.split('—')[0].split('(')[0];
              const parts = beforeDash.split('+').map(x => x.trim()).filter(Boolean);
              // Every part except the final root/suffix can be an upasarga
              parts.slice(0, -1).forEach(p => extractUpTokens(p, matchedHere));
            }
            if (!matchedHere.length) {
              if (/^सु\s*\+/.test(sd) || /^(सुशिक्षित|सुरूप|सुशोभि|सुजिह्म|सुभाषित|सुबुद्धि)/.test(w.dev || '')) {
                matchedHere.push('सु');
              } else if (/^दुस्\s*\+/.test(sd) || /^(दुष्|दुस्|दुःख)/.test(w.dev || '')) {
                matchedHere.push('दुस्');
              } else if (/^(दुर्बुद्धि|दुर्जन|दुर्वृत्त|दुर्भिक्ष)/.test(w.dev || '')) {
                matchedHere.push('दुर्');
              }
            }
          }

          if (matchedHere.length) {
            totalUses++;
            const entry = {
              lid,
              key: s.key,
              wordIdx: wIdx,
              dev: w.dev,
              rawUp: w.upasarga || matchedHere.join(' + '),
              ups: matchedHere,
              artha: w.artha,
              stem: w.stem_or_dhatu,
            };
            matchedHere.forEach(u => {
              byUp[u].push(entry);
            });
            if (matchedHere.length >= 2) {
              multiWords.push(entry);
            }
          }
        });
      });
    });

    const sortFocusFirst = (a, b) => {
      const aF = a.lid === focusId ? 0 : 1;
      const bF = b.lid === focusId ? 0 : 1;
      if (aF !== bF) return aF - bF;
      return a.lid - b.lid;
    };
    Object.keys(byUp).forEach(u => byUp[u].sort(sortFocusFirst));
    multiWords.sort(sortFocusFirst);

    _upCache = { byUp, multiWords, totalUses };
    return _upCache;
  }

  window.buildLesson16UpasargaHtml = function (ctx) {
    const idx = getUpasargaIndex();
    const nLes = totalLessonCount();
    const focusId = focusLessonId();
    const sel = UPASARGA_SET.has(upState.selected) ? upState.selected : 'प्र';
    const meta = UPASARGA_META.find(u => u.id === sel) || UPASARGA_META[0];
    const uses = idx.byUp[sel] || [];
    const lessonList = Array.from(new Set(uses.map(u => u.lid))).sort((a, b) => a - b);

    const pillsHtml = UPASARGA_META.map(u => {
      const cnt = (idx.byUp[u.id] || []).length;
      const hasFocus = (idx.byUp[u.id] || []).some(x => x.lid === focusId);
      const isAct = !upState.showMulti && u.id === sel;
      return `<button type="button" class="lr-up-pill${isAct ? ' active' : ''}${cnt === 0 ? ' empty' : ''}${hasFocus ? ' has-l16' : ''}" onclick="setUpasargaPick('${u.id}')">
        <span class="lr-up-name">${escapeHtml(skt(u.id))}</span>
        <span class="lr-up-cnt">${escapeHtml(fmtNum(cnt))}</span>
      </button>`;
    }).join('');

    let detailHtml = '';
    if (upState.showMulti) {
      detailHtml = `
        <div class="lr-up-detail">
          <div class="lr-up-detail-hd">
            <strong>${escapeHtml(T({
              en: `Multi-Upasarga Stacked Verbs Across Lessons 1–${nLes} (${idx.multiWords.length} uses)`,
              dev: `द्वि-त्रि-उपसर्गयुक्तपदानि · सर्वेषु ${fmtNum(nLes)} पाठेषु (${fmtNum(idx.multiWords.length)} प्रयोगाः)`,
              hi: `एक से अधिक उपसर्गों के संयुक्त प्रयोग · पाठ १–${fmtNum(nLes)} (${fmtNum(idx.multiWords.length)} प्रयोग)`,
              kn: `ಎರಡು/ಹೆಚ್ಚು ಉಪಸರ್ಗಗಳ ಸಂಯುಕ್ತ ಪ್ರಯೋಗಗಳು · ಪಾಠ ೧–${fmtNum(nLes)} (${fmtNum(idx.multiWords.length)} ಪ್ರಯೋಗಗಳು)`,
            }))}</strong>
          </div>
          <div class="lr-up-cards">
            ${idx.multiWords.map(w => `<button type="button" class="lr-up-card${w.lid === focusId ? ' is-l16' : ''}" onclick="openLearnSentence('${w.key}', ${w.wordIdx})">
              <div class="lr-up-card-top">
                <strong class="lr-up-word">${escapeHtml(skt(w.dev))}</strong>
                <span class="lr-purva-ref">${escapeHtml(fmtShortRef(w.key))}${w.lid === focusId ? ' ★' : ''}</span>
              </div>
              <div class="lr-up-badge-row">${w.ups.map(p => `<span class="lr-up-mini">${escapeHtml(skt(p))}</span>`).join('<span class="lr-plus">+</span>')}</div>
              <div class="lr-up-artha">${escapeHtml(T(w.artha))}</div>
            </button>`).join('')}
          </div>
        </div>`;
    } else {
      const lesSummary = lessonList.length
        ? lessonList.map(n => fmtNum(n)).join(', ')
        : T({ en: '—', dev: '—', hi: '—', kn: '—' });
      detailHtml = `
        <div class="lr-up-detail">
          <div class="lr-up-detail-hd">
            <div>
              <span class="lr-up-big">${escapeHtml(skt(meta.id))}</span>
              <span class="lr-up-gloss">${escapeHtml(T(meta.gloss))}</span>
            </div>
            <span class="lr-up-ex-chip">${escapeHtml(skt(meta.ex))}</span>
          </div>
          <div class="lr-up-lessons-bar">
            <strong>${escapeHtml(T({
              en: `Used in ${lessonList.length} lessons (${uses.length} words):`,
              dev: `${fmtNum(lessonList.length)} पाठेषु प्रयुक्तः (${fmtNum(uses.length)} पदानि):`,
              hi: `${fmtNum(lessonList.length)} पाठों में प्रयोग (${fmtNum(uses.length)} शब्द):`,
              kn: `${fmtNum(lessonList.length)} ಪಾಠಗಳಲ್ಲಿ ಬಳಕೆ (${fmtNum(uses.length)} ಪದಗಳು):`,
            }))}</strong>
            <span>${escapeHtml(T({ en: 'Lessons ', dev: 'पाठाः ', hi: 'पाठ ', kn: 'ಪಾಠಗಳು ' }))}${escapeHtml(lesSummary)}</span>
          </div>
          <div class="lr-up-cards">
            ${uses.map(w => `<button type="button" class="lr-up-card${w.lid === focusId ? ' is-l16' : ''}" onclick="openLearnSentence('${w.key}', ${w.wordIdx})">
              <div class="lr-up-card-top">
                <strong class="lr-up-word">${escapeHtml(skt(w.dev))}</strong>
                <span class="lr-purva-ref">${escapeHtml(fmtShortRef(w.key))}${w.lid === focusId ? ' ★' : ''}</span>
              </div>
              ${w.ups.length > 1 ? `<div class="lr-up-badge-row">${w.ups.map(p => `<span class="lr-up-mini">${escapeHtml(skt(p))}</span>`).join('<span class="lr-plus">+</span>')}</div>` : ''}
              <div class="lr-up-artha">${escapeHtml(T(w.artha))}</div>
            </button>`).join('')}
          </div>
        </div>`;
    }

    const learnLink = ctx === 'lesson16'
      ? `<div class="lr-sub-foot">
          <button type="button" class="lr-jump-btn" onclick="openLearnAtStep(5)">${escapeHtml(T({
            en: 'Open Full 22 Upasargas Guide (Learn Step 5) →',
            dev: 'पूर्णं २२ उपसर्ग-शिक्षणं पश्यतु (सोपानम् ५) →',
            hi: 'सभी २२ उपसर्गों का पूरा गाइड खोलें (चरण ५) →',
            kn: 'ಎಲ್ಲಾ ೨೨ ಉಪಸರ್ಗಗಳ ಪೂರ್ಣ ಮಾರ್ಗದರ್ಶಿ ತೆರೆಯಿರಿ (ಹಂತ ೫) →',
          }))}</button>
        </div>`
      : '';

    return `<div class="lr-up-box">
      <div class="lr-purva-hd">
        <div>
          <div class="lr-purva-title">${termInlineBtn('upasarga', T({
            en: `22 Upasargas Across All ${nLes} Lessons · ${idx.totalUses} Real Uses`,
            dev: `द्वाविंशतिः उपसर्गाः (प्रादयः) · सर्वेषु ${fmtNum(nLes)} पाठेषु ${fmtNum(idx.totalUses)} प्रयोगाः`,
            hi: `सभी २२ उपसर्गों का पाठ १–${fmtNum(nLes)} में प्रयोग · ${fmtNum(idx.totalUses)} वास्तविक उदाहरण`,
            kn: `ಎಲ್ಲಾ ೨೨ ಉಪಸರ್ಗಗಳ ಪಾಠ ೧–${fmtNum(nLes)} ರ ಬಳಕೆ · ${fmtNum(idx.totalUses)} ನೈಜ ಉದಾಹರಣೆಗಳು`,
          }))}</div>
          <div class="lr-up-verse">${escapeHtml(skt('उपसर्गेण धात्वर्थो बलादन्यत्र नीयते । प्रहाराहारसंहारविहारपरिहारवत् ॥'))}</div>
        </div>
        <button type="button" class="lr-purva-tab${upState.showMulti ? ' active' : ''}" onclick="toggleUpasargaMulti()">${escapeHtml(T({
          en: `Stacked Multi-Upasargas (${idx.multiWords.length})`,
          dev: `संयुक्तोपसर्गाः (${fmtNum(idx.multiWords.length)})`,
          hi: `संयुक्त उपसर्ग (${fmtNum(idx.multiWords.length)})`,
          kn: `ಸಂಯುಕ್ತ ಉಪಸರ್ಗಗಳು (${fmtNum(idx.multiWords.length)})`,
        }))}</button>
      </div>
      <div class="lr-up-grid">${pillsHtml}</div>
      ${detailHtml}
      ${learnLink}
    </div>`;
  };

  /* ===================== 3. DEDICATED AMARAKOŚA PAGE (ALL GROUPS & USES) ===================== */
  const akState = {
    cat: 'all',          // 'all' | 'deities' | 'nature' | 'animals' | 'people' | 'mind' | 'qualities'
    lessonFilter: 0,     // 0 = all lessons, -1 = appendix, or 1..N
    onlyUsed: false,
    q: '',
    openChipKey: '',     // `${gid}::${synIdx}`
  };

  window.setAkCat = function (c) { akState.cat = c; renderAmarakoshaPage(); };
  window.setAkLesson = function (lid) { akState.lessonFilter = lid; renderAmarakoshaPage(); };
  window.toggleAkOnlyUsed = function () { akState.onlyUsed = !akState.onlyUsed; renderAmarakoshaPage(); };
  window.setAkQuery = function (val) { akState.q = val; renderAmarakoshaPage(); };
  window.toggleAkChip = function (chipKey) {
    akState.openChipKey = (akState.openChipKey === chipKey) ? '' : chipKey;
    renderAmarakoshaPage();
  };
  window.openAmarakoshaForLesson = function (lid) {
    akState.cat = 'all';
    akState.onlyUsed = false;
    akState.q = '';
    akState.lessonFilter = (typeof lid === 'number' && lid > 0) ? lid : 0;
    akState.openChipKey = '';
    setView('amarakosha');
  };

  function classifyGroup(sy) {
    const h = (sy.head || '') + ' ' + (sy.en || '');
    if (/गणेश|सुब्रह्मण्य|देवाः|ब्रह्मा|विष्णु|शिव|बुद्ध|इन्द्र|लक्ष्मी|पार्वती|सरस्वती|कुबेर|गौरी|दिशः|अष्टदिशः|Deity|Lord|Goddess/.test(h)) return 'deities';
    if (/गौ|अश्व|शृगाल|व्याघ्र|कोकिल|वानर|मयूर|शिखा|पिच्छ|कुक्कुट|गज|पक्ष|उलूक|प्राणी|भृङ्ग|Bee/.test(h)) return 'animals';
    if (/सूर्य|वृक्ष|सहकार|अयोध्या|जल|लता|रात्रि|तीर|चन्द्र|नक्षत्र|आश्रम|पनस|भूमि|घृत|पीयूष|विष|भाण्ड|उलूखल|औषध|धन/.test(h)) return 'nature';
    if (/माता|गोप|देह|दम्पती|आधोरण|मूढ|स्वसा|याचक|बाल|युवा|चोर|राजा|पुत्र|पिता|चक्रवर्ती|दूत|तापस|ऋषि|हस्त|वैद्य|आचार्य|गुरु|Teacher/.test(h)) return 'people';
    if (/पिपासा|स्वतन्त्र|परतन्त्र|बुभुक्षित|बुद्धि|कुतूहल|सन्तोष|कोप|सत्य|समस्या|विप्रलाप|शील|विघ्न|वैर|शोक|शान्ति|दान्ति|वियोग|भद्र|नर्तन/.test(h)) return 'mind';
    return 'qualities';
  }

  function cleanStem(dev) {
    let s = String(dev || '')
      .replace(/^\*+/, '')
      .replace(/\([^)]*\)/g, '')
      .replace(/[।॥,\s;:!?]/g, '')
      .trim();
    if (s.length >= 4 && (s.endsWith('म्') || s.endsWith('ः') || s.endsWith('ं'))) {
      s = s.slice(0, -1);
      if (s.endsWith('्')) s = s.slice(0, -1);
    }
    return s;
  }

  let _akCache = null;
  function getAmarakoshaIndex() {
    if (_akCache) return _akCache;
    const L = window.PRATHAMADARSA_LESSONS || {};
    const ids = Object.keys(L).map(Number).sort((a, b) => a - b);

    const allWords = [];
    ids.forEach(lid => {
      const lesson = L[lid];
      (lesson.sentences || []).forEach(s => {
        (s.words || []).forEach((w, wIdx) => {
          const sdRaw = (w.stem_or_dhatu && (w.stem_or_dhatu.en || w.stem_or_dhatu.dev || '')) || '';
          const sdFirst = sdRaw.split(/[\s(—←+]/)[0].trim();
          allWords.push({
            lid,
            key: s.key,
            wordIdx: wIdx,
            dev: w.dev || '',
            sdFirst,
            artha: w.artha,
          });
        });
      });
    });

    const groups = [];
    let totalSyns = 0;
    let attestedSyns = 0;
    let totalUses = 0;
    let gid = 0;

    const addGroup = (lid, lessonTitle, sy) => {
      const head = sy.head || (sy.concept && (sy.concept.dev || sy.concept.en)) || '';
      const en = sy.en || (sy.concept && sy.concept.en) || '';
      const verse = sy.verse || '';
      const rawList = Array.isArray(sy.list) ? sy.list : (Array.isArray(sy.words) ? sy.words.map(w => w.dev || w) : []);
      const normSy = { head, en, verse, list: rawList };
      const cat = classifyGroup(normSy);
      const items = rawList.map((rawW, sIdx) => {
        totalSyns++;
        const cleanW = String(rawW).replace(/^\*+/, '').trim();
        const stem = cleanStem(cleanW);
        const uses = [];
        const seen = new Set();

        if (stem.length >= 2) {
          allWords.forEach(aw => {
            const sk = `${aw.key}#${aw.wordIdx}`;
            if (seen.has(sk)) return;
            let hit = false;
            if (aw.dev === cleanW || aw.sdFirst === cleanW || (aw.sdFirst && aw.sdFirst === stem)) {
              hit = true;
            } else if (stem.length >= 3 && (aw.dev.startsWith(stem) || (aw.sdFirst && aw.sdFirst.startsWith(stem) && aw.sdFirst.length <= stem.length + 2))) {
              hit = true;
            }
            if (hit) {
              seen.add(sk);
              uses.push(aw);
            }
          });
        }

        if (uses.length) {
          attestedSyns++;
          totalUses += uses.length;
        }
        return { idx: sIdx, raw: cleanW, stem, uses };
      });

      const groupUses = items.reduce((acc, it) => acc + it.uses.length, 0);
      groups.push({
        gid: gid++,
        lid,
        lessonTitle,
        head,
        en,
        verse,
        cat,
        items,
        groupUses,
      });
    };

    ids.forEach(lid => {
      const lesson = L[lid];
      (lesson.synonyms || []).forEach(sy => addGroup(lid, lesson.title, sy));
    });

    // Also include Bālādarśa Part C Amarakośa ślokas (pp. 91–94) when present in active book's appendix!
    const apxSlokas = (window.PRATHAMADARSA_APPENDIX && window.PRATHAMADARSA_APPENDIX.amarakosaSlokas) || [];
    apxSlokas.forEach(sy => addGroup(0, { en: 'Part C · Amarakośa (pp. 91–94)', dev: 'अमरकोशपरिशिष्टम् (९१–९४)', hi: 'परिशिष्ट अमरकोश (पृ. ९१–९४)', kn: 'ಅಮರಕೋಶ ಅನುಬಂಧ (ಪು. ೯೧–೯೪)' }, sy));

    _akCache = { groups, totalSyns, attestedSyns, totalUses };
    return _akCache;
  }

  window.getAmarakoshaGroupCount = function () {
    return getAmarakoshaIndex().groups.length;
  };

  window.renderAmarakoshaPage = function () {
    const root = document.getElementById('view-amarakosha');
    if (!root) return;
    const data = getAmarakoshaIndex();
    const nLes = totalLessonCount();
    const nGrp = data.groups.length;
    const q = (akState.q || '').trim().toLowerCase();

    const presentCats = new Set(data.groups.map(g => g.cat));
    const AK_CATS = [
      { id: 'all',       en: `All ${nGrp} Groups`,  dev: `सर्वे ${fmtNum(nGrp)} वर्गाः`, hi: `सभी ${fmtNum(nGrp)} वर्ग`, kn: `ಎಲ್ಲಾ ${fmtNum(nGrp)} ವರ್ಗಗಳು` },
      { id: 'deities',   en: 'Deities & Directions', dev: 'देवाः दिशश्च',         hi: 'देवता व दिशाएँ',      kn: 'ದೇವತೆಗಳು ಮತ್ತು ದಿಕ್ಕುಗಳು' },
      { id: 'nature',    en: 'Nature & Cosmos',     dev: 'प्रकृतिः लोकश्च',      hi: 'प्रकृति व संसार',     kn: 'ಪ್ರಕೃತಿ ಮತ್ತು ಲೋಕ' },
      { id: 'animals',   en: 'Animals & Birds',     dev: 'पशवः पक्षिणश्च',      hi: 'पशु और पक्षी',       kn: 'ಪ್ರಾಣಿ ಮತ್ತು ಪಕ್ಷಿಗಳು' },
      { id: 'people',    en: 'People & Body',       dev: 'मनुष्याः शरीरं च',     hi: 'व्यक्ति व शरीर',      kn: 'ಜನರು ಮತ್ತು ಶರೀರ' },
      { id: 'mind',      en: 'Mind, Speech & Mood', dev: 'मनोभावाः वाक् च',     hi: 'मनोभाव व वाणी',      kn: 'ಮನೋಭಾವ ಮತ್ತು ವಾಕ್' },
      { id: 'qualities', en: 'Colors, Time & Misc', dev: 'वर्णाः कालश्च',       hi: 'रंग, समय व विविध',   kn: 'ಬಣ್ಣ, ಕಾಲ ಮತ್ತು ಇತರೆ' },
    ].filter(c => c.id === 'all' || presentCats.has(c.id));

    const filtered = data.groups.filter(g => {
      if (akState.cat !== 'all' && g.cat !== akState.cat) return false;
      if (akState.lessonFilter > 0 && g.lid !== akState.lessonFilter) return false;
      if (akState.lessonFilter === -1 && g.lid !== 0) return false;
      if (akState.onlyUsed && g.groupUses === 0) return false;
      if (q) {
        const hay = [
          g.head, g.en, g.verse,
          devToIast(g.head), devToIast(g.verse),
          devToKn(g.head), devToKn(g.verse),
          g.items.map(i => i.raw + ' ' + devToIast(i.raw) + ' ' + devToKn(i.raw)).join(' '),
        ].join(' ').toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const lessonOptions = Array.from(new Set(data.groups.filter(g => g.lid > 0).map(g => g.lid))).sort((a, b) => a - b);
    const hasApxSlokas = data.groups.some(g => g.lid === 0);

    const cardsHtml = filtered.map(g => {
      const visibleItems = akState.onlyUsed ? g.items.filter(it => it.uses.length > 0) : g.items;
      let openItem = null;
      const chipsHtml = visibleItems.map(it => {
        const cKey = `${g.gid}::${it.idx}`;
        const isOpen = akState.openChipKey === cKey;
        if (isOpen) openItem = it;
        const hasUses = it.uses.length > 0;
        if (hasUses) {
          return `<button type="button" class="ak-syn-chip attested${isOpen ? ' open' : ''}" onclick="toggleAkChip('${cKey}')">
            <span>${escapeHtml(cleanSynItem(it.raw))}</span>
            <span class="ak-syn-cnt">${escapeHtml(fmtNum(it.uses.length))}</span>
          </button>`;
        }
        return `<span class="ak-syn-chip">${escapeHtml(cleanSynItem(it.raw))}</span>`;
      }).join('');

      const drawerHtml = openItem ? `
        <div class="ak-use-drawer">
          <div class="ak-use-hd">
            <strong>${escapeHtml(cleanSynItem(openItem.raw))} — ${escapeHtml(T({
              en: `Used ${openItem.uses.length} time(s) across the book:`,
              dev: `पुस्तके ${fmtNum(openItem.uses.length)} वारं प्रयुक्तः:`,
              hi: `पुस्तक में ${fmtNum(openItem.uses.length)} बार प्रयुक्त:`,
              kn: `ಪುಸ್ತಕದಲ್ಲಿ ${fmtNum(openItem.uses.length)} ಬಾರಿ ಬಳಸಲಾಗಿದೆ:`,
            }))}</strong>
          </div>
          <div class="ak-use-pills">
            ${openItem.uses.map(u => `<button type="button" class="ak-use-pill" onclick="openLearnSentence('${u.key}', ${u.wordIdx})">
              <strong>${escapeHtml(skt(u.dev))}</strong>
              <span>· ${escapeHtml(T(u.artha))}</span>
              <em>${escapeHtml(fmtShortRef(u.key))} →</em>
            </button>`).join('')}
          </div>
        </div>` : '';

      const srcBtn = g.lid > 0
        ? `<button type="button" class="lr-ref-chip" onclick="setView('reader', ${g.lid})">${escapeHtml(fmtL(g.lid))} →</button>`
        : `<span class="lr-ref-chip" style="cursor:default">${escapeHtml(T({ en: 'Part C · pp. 91–94', dev: 'परिशिष्टम् ९१–९४', hi: 'परिशिष्ट ९१–९४', kn: 'ಅನುಬಂಧ ೯೧–೯೪' }))}</span>`;

      return `<article class="ak-card${g.lid === focusLessonId() ? ' is-l16' : ''}">
        <div class="ak-card-top">
          <div class="ak-card-head">${escapeHtml(cleanSynHead(g))}</div>
          <div class="ak-card-badges">
            ${g.groupUses > 0 ? `<span class="ak-used-badge">${escapeHtml(T({
              en: `${g.groupUses} uses in book`,
              dev: `पुस्तके ${fmtNum(g.groupUses)} प्रयोगाः`,
              hi: `पुस्तक में ${fmtNum(g.groupUses)} प्रयोग`,
              kn: `ಪುಸ್ತಕದಲ್ಲಿ ${fmtNum(g.groupUses)} ಬಳಕೆ`,
            }))}</span>` : ''}
            ${srcBtn}
          </div>
        </div>
        ${g.verse ? `<div class="ak-verse">${escapeHtml(skt(g.verse))}</div>` : ''}
        <div class="ak-chips">${chipsHtml}</div>
        ${drawerHtml}
      </article>`;
    }).join('');

    const backLesson = (typeof state !== 'undefined' && state.readerLesson) ? state.readerLesson : 1;

    root.innerHTML = `
      <div class="lr-hero ak-hero">
        <div>
          <div class="lr-hero-title">${escapeHtml(T({
            en: `Amarakośaḥ · All ${nGrp} Synonym Groups & Uses Across ${nLes} Lessons`,
            dev: `अमरकोशः · सर्वे ${fmtNum(nGrp)} पर्यायवर्गाः ${fmtNum(nLes)} पाठेषु प्रयोगाश्च`,
            hi: `अमरकोश · सभी ${fmtNum(nGrp)} पर्यायवाची वर्ग और ${fmtNum(nLes)} पाठों में प्रयोग`,
            kn: `ಅಮರಕೋಶ · ಎಲ್ಲಾ ${fmtNum(nGrp)} ಪರ್ಯಾಯಪದ ವರ್ಗಗಳು ಮತ್ತು ${fmtNum(nLes)} ಪಾಠಗಳಲ್ಲಿ ಬಳಕೆ`,
          }))}</div>
          <div class="lr-hero-sub">${escapeHtml(T({
            en: `Every Amarakośa śloka taught by K. L. V. Sastri across all ${nLes} lessons — with highlighted words showing where each synonym actually appears in the stories. Tap any highlighted synonym to jump straight into its sentence & grammar breakdown!`,
            dev: `के.एल्.वि.शास्त्रिमहोदयैः सर्वेषु ${fmtNum(nLes)} पाठेषु उद्धृताः अमरकोशश्लोकाः — पाठवाक्येषु प्रयुक्तानि पर्यायपदानि चिह्नितानि । कमपि चिह्नितं शब्दं स्पृष्ट्वा तस्य वाक्यप्रयोगं व्याकरणे पश्यतु !`,
            hi: `के. एल. वी. शास्त्री द्वारा सभी ${fmtNum(nLes)} पाठों में सिखाए गए सभी अमरकोश श्लोक — कहानी के वाक्यों में प्रयुक्त पर्यायवाची शब्द विशेष रंग में अंकित हैं। किसी भी अंकित शब्द पर क्लिक कर उसका वाक्य-प्रयोग देखें!`,
            kn: `ಕೆ. ಎಲ್. ವಿ. ಶಾಸ್ತ್ರಿಗಳು ಎಲ್ಲಾ ${fmtNum(nLes)} ಪಾಠಗಳಲ್ಲಿ ಕಲಿಸಿದ ಸಂಪೂರ್ಣ ಅಮರಕೋಶ ಶ್ಲೋಕಗಳು — ಕಥೆಯ ವಾಕ್ಯಗಳಲ್ಲಿ ಬಳಕೆಯಾದ ಪರ್ಯಾಯಪದಗಳನ್ನು ವಿಶೇಷ ಬಣ್ಣದಲ್ಲಿ ಗುರುತಿಸಲಾಗಿದೆ. ಯಾವುದೇ ಗುರುತಿಸಿದ ಪದವನ್ನು ಒತ್ತಿ ಅದರ ವಾಕ್ಯ-ಪ್ರಯೋಗ ಮತ್ತು ವ್ಯಾಕರಣವನ್ನು ನೇರವಾಗಿ ನೋಡಿ!`,
          }))}</div>
          <div class="hero-stats" style="margin-top:10px">
            <span class="stat-pill accent">${escapeHtml(fmtNum(nGrp))} ${escapeHtml(T({ en: 'Amarakośa Groups', dev: 'अमरकोशवर्गाः', hi: 'अमरकोश वर्ग', kn: 'ಅಮರಕೋಶ ವರ್ಗಗಳು' }))}</span>
            <span class="stat-pill">${escapeHtml(fmtNum(data.totalSyns))} ${escapeHtml(T({ en: 'Total Synonyms', dev: 'कुलपर्यायाः', hi: 'कुल पर्यायवाची', kn: 'ಒಟ್ಟು ಪರ್ಯಾಯಪದಗಳು' }))}</span>
            <span class="stat-pill">${escapeHtml(fmtNum(data.attestedSyns))} ${escapeHtml(T({ en: 'Used in Lessons', dev: 'पाठेषु प्रयुक्ताः', hi: 'पाठों में प्रयुक्त', kn: 'ಪಾಠಗಳಲ್ಲಿ ಬಳಕೆಯಾದವು' }))}</span>
            <span class="stat-pill">${escapeHtml(fmtNum(data.totalUses))} ${escapeHtml(T({ en: 'Sentence Uses', dev: 'वाक्यप्रयोगाः', hi: 'वाक्य-प्रयोग', kn: 'ವಾಕ್ಯ ಪ್ರಯೋಗಗಳು' }))}</span>
          </div>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:flex-start">
          <button type="button" class="lr-jump-btn" onclick="setView('reader', ${backLesson})">${escapeHtml(T({ en: `← Back to Lesson ${backLesson}`, dev: `← पाठः ${fmtNum(backLesson)} प्रति गच्छतु`, hi: `← पाठ ${fmtNum(backLesson)} पर जाएँ`, kn: `← ಪಾಠ ${fmtNum(backLesson)} ಕ್ಕೆ ಹಿಂತಿರುಗಿ` }))}</button>
          <button type="button" class="lr-jump-btn" onclick="openGrammarTerm('amarakosa', event)">? ${escapeHtml(T({ en: 'About Amarakośa', dev: 'अमरकोशपरिचयः', hi: 'अमरकोश परिचय', kn: 'ಅಮರಕೋಶ ಪರಿಚಯ' }))}</button>
        </div>
      </div>

      <div class="ak-controls">
        <input id="ak-search-input" class="ak-search" type="search" value="${escapeHtml(akState.q)}" oninput="setAkQuery(this.value)" placeholder="${escapeHtml(T({
          en: 'Search any synonym, Sanskrit word, or meaning (e.g. गणेश, लता, सूर्य, गज)…',
          dev: 'किमपि पर्यायपदम् अन्विष्यतु (उदा. गणेशः, लता, सूर्यः, गजः)…',
          hi: 'कोई भी पर्यायवाची या शब्द खोजें (जैसे गणेश, लता, सूर्य, गज)…',
          kn: 'ಯಾವುದೇ ಪರ್ಯಾಯಪದ ಹುಡುಕಿ (ಉದಾ. ಗಣೇಶ, ಲತಾ, ಸೂರ್ಯ, ಗಜ)…',
        }))}" />
        <select class="gr-filter-select" onchange="setAkLesson(parseInt(this.value,10))">
          <option value="0"${akState.lessonFilter === 0 ? ' selected' : ''}>${escapeHtml(T({ en: `All ${nLes} Lessons`, dev: `सर्वे ${fmtNum(nLes)} पाठाः`, hi: `सभी ${fmtNum(nLes)} पाठ`, kn: `ಎಲ್ಲಾ ${fmtNum(nLes)} ಪಾಠಗಳು` }))}</option>
          ${hasApxSlokas ? `<option value="-1"${akState.lessonFilter === -1 ? ' selected' : ''}>${escapeHtml(T({ en: 'Part C · Amarakośa (pp. 91–94)', dev: 'परिशिष्टम् (९१–९४)', hi: 'परिशिष्ट (९१–९४)', kn: 'ಅನುಬಂಧ (೯೧–೯೪)' }))}</option>` : ''}
          ${lessonOptions.map(lid => `<option value="${lid}"${akState.lessonFilter === lid ? ' selected' : ''}>${escapeHtml(fmtL(lid))}</option>`).join('')}
        </select>
        <button type="button" class="lr-purva-tab${akState.onlyUsed ? ' active' : ''}" onclick="toggleAkOnlyUsed()">${escapeHtml(T({
          en: '★ Book-Used Synonyms Only',
          dev: '★ पाठप्रयुक्त-पर्यायाः एव',
          hi: '★ केवल पाठ में प्रयुक्त शब्द',
          kn: '★ ಪಾಠದಲ್ಲಿ ಬಳಕೆಯಾದ ಪದಗಳು ಮಾತ್ರ',
        }))}</button>
      </div>

      <div class="ak-cat-bar">
        ${AK_CATS.map(c => `<button type="button" class="lr-purva-tab${akState.cat === c.id ? ' active' : ''}" onclick="setAkCat('${c.id}')">${escapeHtml(T(c))}</button>`).join('')}
        ${akState.lessonFilter !== 0 ? `<button type="button" class="lr-jump-btn" onclick="setAkLesson(0)">${escapeHtml(T({ en: `Show All ${nGrp} Groups`, dev: `सर्वान् ${fmtNum(nGrp)} वर्गान् दर्शयतु`, hi: `सभी ${fmtNum(nGrp)} वर्ग दिखाएँ`, kn: `ಎಲ್ಲಾ ${fmtNum(nGrp)} ವರ್ಗಗಳನ್ನು ತೋರಿಸಿ` }))}</button>` : ''}
      </div>

      <div class="ak-count-note">${escapeHtml(T({
        en: `Showing ${filtered.length} of ${nGrp} Amarakośa groups. Highlighted chips have live sentence occurrences — tap any one to inspect.`,
        dev: `${fmtNum(nGrp)} वर्गेषु ${fmtNum(filtered.length)} दर्शिताः । चिह्नितानि पदानि स्पृष्ट्वा वाक्यप्रयोगान् पश्यतु ।`,
        hi: `कुल ${fmtNum(nGrp)} वर्गों में से ${fmtNum(filtered.length)} प्रदर्शित । हाइलाइट किए शब्दों पर क्लिक कर वाक्य-प्रयोग देखें।`,
        kn: `ಒಟ್ಟು ${fmtNum(nGrp)} ವರ್ಗಗಳಲ್ಲಿ ${fmtNum(filtered.length)} ತೋರಿಸಲಾಗುತ್ತಿದೆ. ಗುರುತಿಸಿದ ಪದಗಳನ್ನು ಒತ್ತಿ ವಾಕ್ಯ-ಪ್ರಯೋಗ ನೋಡಿ.`,
      }))}</div>

      <div class="ak-grid">
        ${cardsHtml || `<div class="gr-info-card">${escapeHtml(T({ en: 'No matching Amarakośa entries found.', dev: 'न कोऽपि अमरकोशवर्गः प्राप्तः।', hi: 'कोई अमरकोश वर्ग नहीं मिला।', kn: 'ಯಾವುದೇ ಅಮರಕೋಶ ವರ್ಗ ಸಿಗಲಿಲ್ಲ.' }))}</div>`}
      </div>
    `;
  };
})();
