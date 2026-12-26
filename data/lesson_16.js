/* data/lesson_16.js — Lesson 16: शुकः (Book pp. 48–50, PDF pp. 52–54)
 * Dialogue between a caged young parrot and his grieving mother perched outside, followed by
 * notes on how parrots are tamed, taught to speak and chant Vedic mantras, and their plumage.
 * Grammar: Pūrvarūpa Sandhi (combine exercise), the 20 Sanskrit Upasargas & multi-prefix verbs,
 * Amarakośa synonyms for लता (creeper), and full glossary.
 */
(function () {
  'use strict';
  window.PRATHAMADARSA_LESSONS = window.PRATHAMADARSA_LESSONS || {};

  window.PRATHAMADARSA_LESSONS[16] = {
    id: 16,
    bookPages: '48–50',
    pdfPages: '52–54',
    kind: 'prose',
    illustration: 'assets/lesson_16.png',
    illustrationCaption: {
      en: 'A young parrot captive inside a hanging cage conversing with his mother perched on a branch outside (Book p. 48)',
      dev: 'पञ्जरे बद्धः शुकः बहिः शाखायां स्थितया स्वमात्रा शुक्या सह भाषते (पृष्ठम् ४८)',
      hi: 'पिंजरे में बंद तोता बाहर डाल पर बैठी अपनी माता शुकी से बात करता हुआ (पृष्ठ ४८)',
      kn: 'ಪಂಜರದಲ್ಲಿ ಬಂಧಿತನಾದ ಗಿಳಿಮರಿ ಹೊರಗೆ ಕೊಂಬೆಯ ಮೇಲೆ ಕುಳಿತ ತನ್ನ ತಾಯಿ ಗಿಳಿಯೊಂದಿಗೆ ಮಾತನಾಡುತ್ತಿರುವುದು (ಪುಟ ೪೮)',
    },
    title: {
      dev: 'शुकः',
      iast: 'Śukaḥ',
      en: 'The Parrot',
      hi: 'तोता (शुक)',
      kn: 'ಗಿಳಿ (ಶುಕಃ)',
    },
    summary: {
      en: 'A poignant dialogue between a young parrot trapped in a cage and his weeping mother perched on a branch outside — teaching the value of heeding a mother\'s counsel — followed by an account of why parrots are prized for speech, Vedic chanting, and vivid plumage. Covers Vidhiliṅ (potential), Kṛtya gerundives (निर्गन्तव्यम्, अनुल्लङ्घनीयम्, नेयः), Sati Saptamī (एवं गते त्वयि), Future tense (Lṛṭ), Pūrvarūpa Sandhi, and the 20 Upasargas.',
      dev: 'पञ्जरे बद्धस्य शुकशाबकस्य तस्य मातुः शुक्याश्च करुणः संवादः, मातुर्वाक्यपालनस्य महत्त्वं, शुकानां भाषणचातुर्यं रमणीयरूपं च । अत्र विधिलिङ्, कृत्यप्रत्ययाः (तव्यत्, अनीयर्, यत्), सति सप्तमी, लृट्लकारः, पूर्वरूपसन्धिः, विंशतिः उपसर्गाश्च शिक्ष्यन्ते ।',
      hi: 'पिंजरे में बंद शुकशावक और बाहर डाल पर बैठी उसकी माता शुकी का मार्मिक संवाद — माता की आज्ञा मानने की शिक्षा — तथा तोतों के बोलने, वेदमंत्र पढ़ने और सुंदर रूप का वर्णन । विधिलिङ्, कृत्य प्रत्यय, सति सप्तमी, भविष्यत्काल, पूर्वरूप संधि और २० उपसर्गों का अभ्यास ।',
      kn: 'ಪಂಜರದಲ್ಲಿ ಬಂಧಿತನಾದ ಗಿಳಿಮರಿ ಮತ್ತು ಹೊರಗೆ ಕೊಂಬೆಯ ಮೇಲಿರುವ ತಾಯಿ ಗಿಳಿಯ ಹೃದಯಸ್ಪರ್ಶಿ ಸಂವಾದ — ತಾಯಿಯ ಮಾತನ್ನು ಕೇಳುವ ಮಹತ್ವ — ಹಾಗೂ ಗಿಳಿಗಳ ಮಾತುಗಾರಿಕೆ ಮತ್ತು ಸೌಂದರ್ಯದ ವರ್ಣನೆ. ವಿಧಿಲಿಙ್, ಕೃತ್ಯ ಪ್ರತ್ಯಯಗಳು, ಸತಿ ಸಪ್ತಮಿ, ಭವಿಷ್ಯತ್ಕಾಲ, ಪೂರ್ವರೂಪ ಸಂಧಿ ಮತ್ತು ೨೦ ಉಪಸರ್ಗಗಳನ್ನು ಕಲಿಸುತ್ತದೆ.',
    },
    sentences: [
      {
        key: '16.1',
        para: 1,
        dev: 'अत्रैकः शुकः पञ्जरे बद्धस्तिष्ठति । पञ्जरात् बहिः शाखायां स्थिता शुकी तस्य माता ।',
        iast: 'atraikaḥ śukaḥ pañjare baddhas tiṣṭhati | pañjarāt bahiḥ śākhāyāṁ sthitā śukī tasya mātā |',
        padaccheda: {
          dev: 'अत्र एकः शुकः पञ्जरे बद्धः तिष्ठति पञ्जरात् बहिः शाखायाम् स्थिता शुकी तस्य माता',
          iast: 'atra ekaḥ śukaḥ pañjare baddhaḥ tiṣṭhati pañjarāt bahiḥ śākhāyām sthitā śukī tasya mātā',
        },
        anvaya: {
          dev: 'अत्र एकः शुकः पञ्जरे बद्धः तिष्ठति । पञ्जरात् बहिः शाखायां स्थिता शुकी तस्य माता [अस्ति] ।',
          iast: 'atra ekaḥ śukaḥ pañjare baddhaḥ tiṣṭhati | pañjarāt bahiḥ śākhāyāṁ sthitā śukī tasya mātā [asti] |',
        },
        literal_meaning: {
          en: 'Here a parrot remains confined in a cage. The female parrot perched on the branch outside the cage is his mother.',
          dev: 'अत्र एकः शुकः पञ्जरमध्ये निबद्धः वर्तते । पञ्जरात् बहिः वृक्षशाखायाम् उपविष्टा शुकी तस्य जननी अस्ति ।',
          hi: 'यहाँ एक तोता पिंजरे में बंद है । पिंजरे के बाहर डाल पर बैठी हुई शुकी (मादा तोता) उसकी माता है ।',
          kn: 'ಇಲ್ಲಿ ಒಂದು ಗಿಳಿಯು ಪಂಜರದಲ್ಲಿ ಬಂಧಿತವಾಗಿ ಕುಳಿತಿದೆ. ಪಂಜರದಿಂದ ಹೊರಗೆ ಕೊಂಬೆಯ ಮೇಲೆ ಕುಳಿತಿರುವ ಹೆಣ್ಣು ಗಿಳಿಯು ಅದರ ತಾಯಿ.',
        },
        words: [
          { dev: 'अत्र', iast: 'atra', category: 'avyaya', artha: { en: 'here (in this picture)', dev: 'अस्मिन् स्थाने', hi: 'यहाँ', kn: 'ಇಲ್ಲಿ' }, context: { en: 'Joins with एकः → अत्रैकः by Vṛddhi Sandhi (अ + ए → ऐ).', kn: 'ಏಕಃ ಜೊತೆ ವೃದ್ಧಿ ಸಂಧಿಯಿಂದ ಅತ್ರೈಕಃ.' } },
          { dev: 'शुकः', iast: 'śukaḥ', category: 'subanta', stem_or_dhatu: { en: 'शुक (m.) — parrot', kn: 'ಶುಕ (ಪುಂ.) — ಗಿಳಿ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', karaka: { en: 'Kartṛ (Subject of तिष्ठति)', kn: 'ಕರ್ತೃ' }, artha: { en: 'parrot', dev: 'कीरः / शुकः', hi: 'तोता', kn: 'ಗಿಳಿಯು' }, context: { en: 'Compare masculine शुकः with feminine शुकी (ङीष् suffix) in the next sentence.', kn: 'ಪುಂಲಿಂಗ ಶುಕಃ ಮತ್ತು ಸ್ತ್ರೀಲಿಂಗ ಶುಕೀ (ಙೀಷ್ ಪ್ರತ್ಯಯ) ಗಮನಿಸಿ.' } },
          { dev: 'पञ्जरे', iast: 'pañjare', category: 'subanta', stem_or_dhatu: { en: 'पञ्जर (m./n.) — cage', kn: 'ಪಂಜರ (ಪುಂ./ನಪುಂ.) — ಪಂಜರ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'सप्तमी (7th · Loc)', vacana: 'एकवचनम् (Sg)', karaka: { en: 'Adhikaraṇa (Location: inside the cage)', kn: 'ಅಧಿಕರಣ' }, artha: { en: 'in a cage', dev: 'पञ्जरमध्ये', hi: 'पिंजरे में', kn: 'ಪಂಜರದಲ್ಲಿ' }, context: { en: 'Locative singular showing confinement.', kn: 'ಸ್ಥಳಾಧಿಕರಣ ಸಪ್ತಮಿ.' } },
          { dev: 'बद्धः', iast: 'baddhaḥ', category: 'subanta', subcategory: { en: 'Past Passive Participle (Kta)', kn: 'ಭೂತಕೃದಂತ (ಕ್ತ)' }, stem_or_dhatu: { en: 'बन्ध् + क्त — bound / caged / captive', kn: 'ಬಂಧ್ + ಕ್ತ — ಬಂಧಿತನಾದ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', pratyaya: { en: 'क्त', kn: 'ಕ್ತ' }, artha: { en: 'bound / caged', dev: 'निबद्धः', hi: 'बंद / बँधा हुआ', kn: 'ಬಂಧಿತನಾದ' }, context: { en: 'Visarga becomes स् before त्: बद्धः + तिष्ठति = बद्धस्तिष्ठति.', kn: 'ತ್ ಮುಂದೆ ವಿಸರ್ಗ ಸ್ ಆಗುತ್ತದೆ: ಬದ್ಧಸ್ತಿಷ್ಠತಿ.' } },
          { dev: 'तिष्ठति', iast: 'tiṣṭhati', category: 'tinganta', stem_or_dhatu: { en: 'स्था (1P) — to stand / remain', kn: 'ಸ್ಥಾ (೧ಪ) — ನಿಲ್ಲು / ಇರು' }, gana: { en: '1st (Bhvādi)', kn: '೧ನೇ (ಭ್ವಾದಿ)' }, lakara: { en: 'लट् (Present)', kn: 'ಲಟ್ (ವರ್ತಮಾನಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'एकवचनम् (Sg)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'stands / remains', dev: 'वर्तते', hi: 'रहता है / बैठा है', kn: 'ಇದೆ / ನಿಂತಿದೆ' }, context: { en: 'Root स्था substitutes तिष्ठ in special tenses (पाघ्राध्मास्थाम्ना… 7.3.78).', kn: 'ಸ್ಥಾ ಧಾತುವಿಗೆ ತಿಷ್ಠ ಆದೇಶ.' } },
          { dev: 'पञ्जरात्', iast: 'pañjarāt', category: 'subanta', stem_or_dhatu: { en: 'पञ्जर (m./n.) — cage', kn: 'ಪಂಜರ — ಪಂಜರ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'पञ्चमी (5th · Abl)', vacana: 'एकवचनम् (Sg)', karaka: { en: 'Upapada Pañcamī governed by बहिः ("outside")', kn: 'ಬಹಿಃ ಅವ್ಯಯದ ಯೋಗದಲ್ಲಿ ಪಂಚಮಿ' }, artha: { en: 'from/outside the cage', dev: 'पञ्जरात्', hi: 'पिंजरे से', kn: 'ಪಂಜರದಿಂದ' }, context: { en: 'Indeclinable बहिः ("outside") always governs 5th case (पञ्चमी).', kn: 'ಬಹಿಃ («ಹೊರಗೆ») ಅವ್ಯಯವು ಸದಾ ಪಂಚಮಿ ವಿಭಕ್ತಿಯನ್ನು ಅಪೇಕ್ಷಿಸುತ್ತದೆ.' } },
          { dev: 'बहिः', iast: 'bahiḥ', category: 'avyaya', artha: { en: 'outside', dev: 'बाह्ये', hi: 'बाहर', kn: 'ಹೊರಗೆ' }, context: { en: 'Governs ablative पञ्जरात्.', kn: 'ಪಂಜರಾತ್ ಪಂಚಮಿಯೊಡನೆ.' } },
          { dev: 'शाखायाम्', iast: 'śākhāyām', category: 'subanta', stem_or_dhatu: { en: 'शाखा (f.) — branch', kn: 'ಶಾಖಾ (ಸ್ತ್ರೀ.) — ಕೊಂಬೆ' }, linga: 'स्त्रीलिङ्गम् (Fem)', vibhakti: 'सप्तमी (7th · Loc)', vacana: 'एकवचनम् (Sg)', artha: { en: 'on a branch', dev: 'वृक्षशाखायाम्', hi: 'डाल पर', kn: 'ಕೊಂಬೆಯ ಮೇಲೆ' }, context: { en: 'Feminine ā-stem locative singular.', kn: 'ಆಕಾರಾಂತ ಸ್ತ್ರೀಲಿಂಗ ಸಪ್ತಮಿ.' } },
          { dev: 'शुकी', iast: 'śukī', category: 'subanta', stem_or_dhatu: { en: 'शुकी (f.) ← शुक + ङीष् — female parrot', kn: 'ಶುಕೀ (ಸ್ತ್ರೀ.) — ಹೆಣ್ಣು ಗಿಳಿ' }, linga: 'स्त्रीलिङ्गम् (Fem)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', pratyaya: { en: 'ङीष् (feminine जाति suffix)', kn: 'ಙೀಷ್ (ಸ್ತ್ರೀಪ್ರತ್ಯಯ)' }, artha: { en: 'female parrot', dev: 'शुकस्त्री', hi: 'मादा तोता / शुकी', kn: 'ಹೆಣ್ಣು ಗಿಳಿ' }, context: { en: 'Feminine counterpart of शुकः, qualified by स्थिता.', kn: 'ಶುಕಃ ಪದದ ಸ್ತ್ರೀಲಿಂಗ ರೂಪ.' } },
          { dev: 'माता', iast: 'mātā', category: 'subanta', stem_or_dhatu: { en: 'मातृ (f.) — mother', kn: 'ಮಾತೃ (ಸ್ತ್ರೀ.) — ತಾಯಿ' }, linga: 'स्त्रीलिङ्गम् (Fem)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', artha: { en: 'mother', dev: 'जननी', hi: 'माता', kn: 'ತಾಯಿ' }, context: { en: 'ṛ-stem feminine nominative singular (मातृ → माता).', kn: 'ಋಕಾರಾಂತ ಸ್ತ್ರೀಲಿಂಗ ಪ್ರಥಮಾ ಏಕವಚನ.' } },
        ],
        sandhis: [
          { joined_dev: 'अत्रैकः', joined_iast: 'atraikaḥ', split_dev: 'अत्र + एकः', split_iast: 'atra + ekaḥ', group: 'स्वरसन्धिः (Vowel)', type: { en: 'Vṛddhi Sandhi (अ + ए → ऐ)', kn: 'ವೃದ್ಧಿ ಸ್ವರಸಂಧಿ' }, sutra: { en: 'वृद्धिरेचि (6.1.88)', kn: 'ವೃದ್ಧಿರೇಚಿ (೬.೧.೮೮)' }, rule: { en: 'अ/आ followed by ए/ऐ becomes ऐ.', kn: 'ಅ/ಆ ಮುಂದೆ ಏ/ಐ ಬಂದಾಗ ಐ ಆಗುತ್ತದೆ.' } },
          { joined_dev: 'बद्धस्तिष्ठति', joined_iast: 'baddhas tiṣṭhati', split_dev: 'बद्धः + तिष्ठति', split_iast: 'baddhaḥ + tiṣṭhati', group: 'विसर्गसन्धिः (Visarga)', type: { en: 'Visarga Satva (ः + त् → स्त्)', kn: 'ವಿಸರ್ಗ ಸತ್ವ ಸಂಧಿ' }, sutra: { en: 'विसर्जनीयस्य सः (8.3.34)', kn: 'ವಿಸರ್ಜನೀಯಸ್ಯ ಸಃ (೮.೩.೩೪)' }, rule: { en: 'Visarga before dental त् becomes dental स्.', kn: 'ತ್ ಮುಂದೆ ವಿಸರ್ಗವು ಸ್ ಆಗುತ್ತದೆ.' } },
        ],
        samasas: [],
        highlights: [
          { en: 'Upapada rule: बहिः ("outside") governs the 5th Case (Ablative) → पञ्जरात् बहिः.', kn: 'ಉಪಪದ ವಿಭಕ್ತಿ: «ಬಹಿಃ» («ಹೊರಗೆ») ಪಂಚಮಿ ವಿಭಕ್ತಿಯನ್ನು ಅಪೇಕ್ಷಿಸುತ್ತದೆ → ಪಂಜರಾತ್ ಬಹಿಃ.' },
        ],
      },
      {
        key: '16.2',
        para: 1,
        dev: 'सा स्वशाबकं बद्धमवलोक्याश्रु मुञ्चन्ती तेन सह भाषते । सा तं किं वदतीति किं जानासि ? सा तं वदति—',
        iast: 'sā svaśābakaṁ baddham avalokyāśru muñcantī tena saha bhāṣate | sā taṁ kiṁ vadatīti kiṁ jānāsi? sā taṁ vadati—',
        padaccheda: {
          dev: 'सा स्वशाबकम् बद्धम् अवलोक्य अश्रु मुञ्चन्ती तेन सह भाषते सा तम् किम् वदति इति किम् जानासि सा तम् वदति',
          iast: 'sā svaśābakam baddham avalokya aśru muñcantī tena saha bhāṣate sā tam kim vadati iti kim jānāsi sā tam vadati',
        },
        anvaya: {
          dev: 'सा बद्धं स्वशाबकम् अवलोक्य अश्रु मुञ्चन्ती तेन सह भाषते । सा तं किं वदति इति किं जानासि ? सा तं वदति —',
          iast: 'sā baddhaṁ svaśābakam avalokya aśru muñcantī tena saha bhāṣate | sā taṁ kiṁ vadati iti kiṁ jānāsi? sā taṁ vadati —',
        },
        literal_meaning: {
          en: 'Seeing her own young one captive, shedding tears, she speaks with him. Do you know what she says to him? She tells him—',
          dev: 'सा निबद्धं स्वपुत्रं दृष्ट्वा अश्रूणि स्रावयन्ती तेन सह संलपति । सा तं किं ब्रवीति इति किं त्वम् अवगच्छसि ? सा तं वदति —',
          hi: 'वह अपने बच्चे को बंद देखकर आँसू बहाती हुई उससे बात करती है । क्या तुम जानते हो वह उससे क्या कहती है? वह उससे कहती है —',
          kn: 'ಅವಳು ಬಂಧಿತನಾದ ತನ್ನ ಮರಿಯನ್ನು ನೋಡಿ ಕಣ್ಣೀರು ಸುರಿಸುತ್ತಾ ಅವನೊಂದಿಗೆ ಮಾತನಾಡುತ್ತಾಳೆ. ಅವಳು ಅವನಿಗೆ ಏನು ಹೇಳುತ್ತಾಳೆಂದು ನಿನಗೆ ಗೊತ್ತೇ? ಅವಳು ಅವನಿಗೆ ಹೇಳುತ್ತಾಳೆ —',
        },
        words: [
          { dev: 'स्वशाबकम्', iast: 'svaśābakam', category: 'subanta', stem_or_dhatu: { en: 'स्वशाबक (m.) — one\'s own young one / chick', kn: 'ಸ್ವಶಾಬಕ (ಪುಂ.) — ತನ್ನ ಮರಿ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'द्वितीया (2nd · Acc)', vacana: 'एकवचनम् (Sg)', samasa_ref: 'स्वशाबकम्', karaka: { en: 'Karma (Object of अवलोक्य)', kn: 'ಕರ್ಮ' }, artha: { en: 'her own young one', dev: 'स्वस्य शिशुम्', hi: 'अपने बच्चे को', kn: 'ತನ್ನ ಮರಿಯನ್ನು' }, context: { en: 'Ṣaṣṭhī Tatpuruṣa: स्वस्य शाबकः, तम्.', kn: 'ಷಷ್ಠೀ ತತ್ಪುರುಷ ಸಮಾಸ.' } },
          { dev: 'अवलोक्य', iast: 'avalokya', category: 'avyaya', subcategory: { en: 'Lyabanta Gerund', kn: 'ಲ್ಯಬಂತ ಅವ್ಯಯ' }, upasarga: 'अव', stem_or_dhatu: { en: 'लोक् + ल्यप् — having beheld / seen', kn: 'ಲೋಕ್ + ಲ್ಯಪ್ — ನೋಡಿ' }, pratyaya: { en: 'ल्यप्', kn: 'ಲ್ಯಪ್' }, artha: { en: 'having seen / beholding', dev: 'दृष्ट्वा', hi: 'देखकर', kn: 'ನೋಡಿ' }, context: { en: 'Because root लोक् has prefix अव, ल्यप् is used instead of क्त्वा. Joins with अश्रु → अवलोक्याश्रु.', kn: 'ಅವ ಉಪಸರ್ಗ ಇರುವುದರಿಂದ ಲ್ಯಪ್.' } },
          { dev: 'अश्रु', iast: 'aśru', category: 'subanta', stem_or_dhatu: { en: 'अश्रु (n.) — tear', kn: 'ಅಶ್ರು (ನಪುಂ.) — ಕಣ್ಣೀರು' }, linga: 'नपुंसकलिङ्गम् (Neut)', vibhakti: 'द्वितीया (2nd · Acc)', vacana: 'एकवचनम् (Sg)', karaka: { en: 'Karma (Object of मुञ्चन्ती)', kn: 'ಕರ್ಮ' }, artha: { en: 'tears (collective sg.)', dev: 'नयनजलम्', hi: 'आँसू', kn: 'ಕಣ್ಣೀರನ್ನು' }, context: { en: 'Neuter u-stem accusative singular.', kn: 'ಉಕಾರಾಂತ ನಪುಂಸಕಲಿಂಗ ದ್ವಿತೀಯಾ ಏಕವಚನ.' } },
          { dev: 'मुञ्चन्ती', iast: 'muñcantī', category: 'subanta', subcategory: { en: 'Feminine Present Participle (Śatṛ + ङीप्)', kn: 'ಸ್ತ್ರೀಲಿಂಗ ವರ್ತಮಾನ ಕೃದಂತ (ಶತೃ)' }, stem_or_dhatu: { en: 'मुच् (6U) + शतृ + ङीप् — shedding / releasing', kn: 'ಮುಚ್ + ಶತೃ + ಙೀಪ್ — ಸುರಿಸುತ್ತಾ' }, linga: 'स्त्रीलिङ्गम् (Fem)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', pratyaya: { en: 'शतृ + ङीप्', kn: 'ಶತೃ + ಙೀಪ್' }, artha: { en: 'shedding (tears)', dev: 'स्रावयन्ती', hi: 'बहाती हुई', kn: 'ಸುರಿಸುತ್ತಾ' }, context: { en: '6th-class root मुच् takes nasal infix नुम् (मुञ्च्) before शतृ + feminine ङीप्.', kn: 'ತುತಾದಿ ಗಣದ ಮುಚ್ ಧಾತುವಿಗೆ ಶತೃ + ಙೀಪ್ = ಮುಂಚಂತೀ.' } },
          { dev: 'तेन', iast: 'tena', category: 'subanta', stem_or_dhatu: { en: 'तद् — that / him', kn: 'ತದ್ — ಅವನು' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'तृतीया (3rd · Inst)', vacana: 'एकवचनम् (Sg)', karaka: { en: 'Sahārthe Tṛtīyā (with सह)', kn: 'ಸಹಯೋಗೇ ತೃತೀಯಾ' }, artha: { en: 'with him', dev: 'तेन शुकेन', hi: 'उसके साथ', kn: 'ಅವನೊಂದಿಗೆ' }, context: { en: 'सह ("with") governs 3rd Case (सहयुक्तेऽप्रधाने 2.3.19).', kn: 'ಸಹ ಅವ್ಯಯದ ಯೋಗದಲ್ಲಿ ತೃತೀಯಾ ವಿಭಕ್ತಿ.' } },
          { dev: 'भाषते', iast: 'bhāṣate', category: 'tinganta', stem_or_dhatu: { en: 'भाष् (1A) — to speak / converse', kn: 'ಭಾಷ್ (೧ಆ) — ಮಾತನಾಡು' }, gana: { en: '1st (Bhvādi)', kn: '೧ನೇ (ಭ್ವಾದಿ)' }, lakara: { en: 'लट् (Present)', kn: 'ಲಟ್ (ವರ್ತಮಾನಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'एकवचनम् (Sg)', pada: 'आत्मनेपदम् (Ātmanepada)', prayoga: 'कर्तरि (Active)', artha: { en: 'speaks / converses', dev: 'वदति', hi: 'बात करती है', kn: 'ಮಾತನಾಡುತ್ತಾಳೆ' }, context: { en: 'Ātmanepada present tense.', kn: 'ಆತ್ಮನೇಪದಿ ವರ್ತಮಾನಕಾಲ.' } },
          { dev: 'जानासि', iast: 'jānāsi', category: 'tinganta', stem_or_dhatu: { en: 'ज्ञा (9U) — to know', kn: 'ಜ್ಞಾ (೯ಉ) — ತಿಳಿ' }, gana: { en: '9th (Kryādi)', kn: '೯ನೇ (ಕ್ರ್ಯಾದಿ)' }, lakara: { en: 'लट् (Present)', kn: 'ಲಟ್ (ವರ್ತಮಾನಕಾಲ)' }, purusha: 'मध्यमपुरुषः (2nd)', vacana: 'एकवचनम् (Sg)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'do you know?', dev: 'अवगच्छसि', hi: 'जानते हो', kn: 'ನಿನಗೆ ಗೊತ್ತೇ' }, context: { en: '9th-class root ज्ञा replaces ज्ञ with जा + ना (जानाति, जानासि, जानामि).', kn: 'ಕ್ರ್ಯಾದಿ ಗಣದ ಜ್ಞಾ ಧಾತುವಿನ ಮಧ್ಯಮ ಪುರುಷ ಏಕವಚನ.' } },
        ],
        sandhis: [
          { joined_dev: 'अवलोक्याश्रु', joined_iast: 'avalokyāśru', split_dev: 'अवलोक्य + अश्रु', split_iast: 'avalokya + aśru', group: 'स्वरसन्धिः (Vowel)', type: { en: 'Savarṇa-dīrgha Sandhi (अ + अ → आ)', kn: 'ಸವರ್ಣದೀರ್ಘ ಸಂಧಿ' }, sutra: { en: 'अकः सवर्णे दीर्घः (6.1.101)', kn: 'ಅಕಃ ಸವರ್ಣೇ ದೀರ್ಘಃ' }, rule: { en: 'Final अ of अवलोक्य merges with initial अ of अश्रु into आ.', kn: 'ಅ + ಅ → ಆ.' } },
          { joined_dev: 'वदतीति', joined_iast: 'vadatīti', split_dev: 'वदति + इति', split_iast: 'vadati + iti', group: 'स्वरसन्धिः (Vowel)', type: { en: 'Savarṇa-dīrgha Sandhi (इ + इ → ई)', kn: 'ಸವರ್ಣದೀರ್ಘ ಸಂಧಿ' }, sutra: { en: 'अकः सवर्णे दीर्घः (6.1.101)', kn: 'ಅಕಃ ಸವರ್ಣೇ ದೀರ್ಘಃ' }, rule: { en: 'Short इ + short इ → long ई.', kn: 'ಇ + ಇ → ಈ.' } },
        ],
        samasas: [
          { compound_dev: 'स्वशाबकम्', compound_iast: 'svaśābakam', vigraha_dev: 'स्वस्य शाबकः, तम्', vigraha_iast: 'svasya śābakaḥ, tam', type: { en: 'Ṣaṣṭhī Tatpuruṣa', kn: 'ಷಷ್ಠೀ ತತ್ಪುರುಷ' }, meaning: { en: 'her own young one', kn: 'ತನ್ನ ಮರಿಯನ್ನು' } },
        ],
        highlights: [
          { en: 'Notice the feminine present participle मुञ्चन्ती ("while shedding") agreeing with सा ("she")!', kn: 'ಸ್ತ್ರೀಲಿಂಗ ಶತೃ ಪ್ರತ್ಯಯ «ಮುಂಚಂತೀ» («ಸುರಿಸುತ್ತಾ») «ಸಾ» ಕರ್ತೃವಿಗೆ ಹೊಂದಿದೆ!' },
        ],
      },
      {
        key: '16.3',
        para: 2,
        speaker: { dev: 'शुकी (माता)', iast: 'Śukī (The Mother Parrot)' },
        dev: '‘वत्स ! उक्तं खलु मया न त्वया कोटरान्निर्गन्तव्यम्, कोऽपि त्वां गृह्णीयात् —इति । मम वाक्यमनादृत्य क्रीडितुं कुसुमलतां गतस्त्वम् । यथा मया कथितं तथैव संवृत्तम्’ —इति ।',
        iast: '\'vatsa! uktaṁ khalu mayā na tvayā koṭarān nirgantavyam, ko\'pi tvāṁ gṛhṇīyāt —iti | mama vākyam anādṛtya krīḍituṁ kusumalatāṁ gatas tvam | yathā mayā kathitaṁ tathaiva saṁvṛttam\' —iti |',
        padaccheda: {
          dev: 'वत्स उक्तम् खलु मया न त्वया कोटरात् निर्गन्तव्यम् कः अपि त्वाम् गृह्णीयात् इति मम वाक्यम् अनादृत्य क्रीडितुम् कुसुमलताम् गतः त्वम् यथा मया कथितम् तथा एव संवृत्तम् इति',
          iast: 'vatsa uktam khalu mayā na tvayā koṭarāt nirgantavyam kaḥ api tvām gṛhṇīyāt iti mama vākyam anādṛtya krīḍitum kusumalatām gataḥ tvam yathā mayā kathitam tathā eva saṁvṛttam iti',
        },
        anvaya: {
          dev: '«वत्स ! "त्वया कोटरात् न निर्गन्तव्यम्, कः अपि त्वां गृह्णीयात्" इति मया खलु उक्तम् । त्वं मम वाक्यम् अनादृत्य क्रीडितुं कुसुमलतां गतः [असि] । यथा मया कथितं, तथा एव संवृत्तम्» इति ।',
          iast: '"vatsa! \'tvayā koṭarāt na nirgantavyam, kaḥ api tvāṁ gṛhṇīyāt\' iti mayā khalu uktam | tvaṁ mama vākyam anādṛtya krīḍituṁ kusumalatāṁ gataḥ [asi] | yathā mayā kathitaṁ, tathā eva saṁvṛttam" iti |',
        },
        literal_meaning: {
          en: '"Dear child! Surely I told you: \'You must not go out of the tree-hollow, lest someone catch you.\' Disregarding my words, you went to the flowering creeper to play. Just as I foretold, so indeed has it happened!"',
          dev: '«हे पुत्र! मया पूर्वमेव उक्तं यत् त्वया वृक्षकोटरात् बहिः न गन्तव्यम्, कश्चन त्वां बध्नीयात् इति । मम उपदेशम् अवगणय्य क्रीडार्थं पुष्पलतां गतवान् त्वम् । यादृशं मया प्रोक्तं तादृशमेव जातम्» इति ।',
          hi: '«बेटा! मैंने तो तुमसे कहा था कि तुम्हें पेड़ के कोटर से बाहर नहीं निकलना चाहिए, कोई तुम्हें पकड़ लेगा । मेरी बात की अवहेलना कर तुम खेलने के लिए फूलों की लता पर चले गए । जैसा मैंने कहा था, ठीक वैसा ही हुआ ।»',
          kn: '«ಮಗೂ! ನೀನು ಮರದ ಪೊಟರೆಯಿಂದ ಹೊರಗೆ ಹೋಗಬಾರದು, ಯಾರಾದರೂ ನಿನ್ನನ್ನು ಹಿಡಿಯಬಹುದು ಎಂದು ನಾನು ನಿನಗೆ ಹೇಳಿದ್ದೆನಲ್ಲವೇ! ನನ್ನ ಮಾತನ್ನು ಅಲಕ್ಷಿಸಿ ಆಟವಾಡಲು ಹೂಬಳ್ಳಿಯ ಬಳಿ ನೀನು ಹೋದೆ. ನಾನು ಹೇಳಿದಂತೆಯೇ ಆಯಿತು!»',
        },
        words: [
          { dev: 'वत्स', iast: 'vatsa', category: 'subanta', stem_or_dhatu: { en: 'वत्स (m.) — dear child / darling', kn: 'ವತ್ಸ (ಪುಂ.) — ಮಗು / ಕಂದ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'सम्बोधनम् (Voc)', vacana: 'एकवचनम् (Sg)', artha: { en: 'O dear child!', dev: 'हे पुत्र!', hi: 'बेटा!', kn: 'ಮಗೂ!' }, context: { en: 'Affectionate vocative used by parents and elders.', kn: 'ಪ್ರೀತಿಯ ಸಂಬೋಧನೆ.' } },
          { dev: 'उक्तम्', iast: 'uktam', category: 'subanta', subcategory: { en: 'Past Passive Participle (Kta)', kn: 'ಭೂತಕೃದಂತ (ಕ್ತ)' }, stem_or_dhatu: { en: 'वच् + क्त — spoken / told', kn: 'ವಚ್ + ಕ್ತ — ಹೇಳಲ್ಪಟ್ಟಿತು' }, linga: 'नपुंसकलिङ्गम् (Neut)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', pratyaya: { en: 'क्त (with samprasāraṇa व → उ)', kn: 'ಕ್ತ (ಸಂಪ್ರಸಾರಣ ವ → ಉ)' }, artha: { en: 'was told / said', dev: 'कथितम्', hi: 'कहा गया था', kn: 'ಹೇಳಲ್ಪಟ್ಟಿತು' }, context: { en: 'Passive construction with agent मया in 3rd case.', kn: 'ಮಯಾ (ತೃತೀಯಾ) ಕರ್ತೃವಿನೊಂದಿಗೆ ಕರ್ಮಣಿ ಪ್ರಯೋಗ.' } },
          { dev: 'कोटरात्', iast: 'koṭarāt', category: 'subanta', stem_or_dhatu: { en: 'कोटर (n.) — hollow of a tree', kn: 'ಕೋಟರ (ನಪುಂ.) — ಮರದ ಪೊಟರೆ' }, linga: 'नपुंसकलिङ्गम् (Neut)', vibhakti: 'पञ्चमी (5th · Abl)', vacana: 'एकवचनम् (Sg)', karaka: { en: 'Apādāna (point of departure)', kn: 'ಅಪಾದಾನ (ಹೊರಡುವ ಸ್ಥಳ)' }, artha: { en: 'from the tree-hollow', dev: 'वृक्षविवरात्', hi: 'कोटर से', kn: 'ಪೊಟರೆಯಿಂದ' }, context: { en: 'त् before nasal न् becomes न्: कोटरात् + निर्गन्तव्यम् = कोटरान्निर्गन्तव्यम्.', kn: 'ನ್ ಮುಂದೆ ತ್ ನ್ ಆಗುತ್ತದೆ (ಅನುನಾಸಿಕ ಸಂಧಿ).' } },
          { dev: 'निर्गन्तव्यम्', iast: 'nirgantavyam', category: 'subanta', subcategory: { en: 'Gerundive / Potential Participle (Tavyat)', kn: 'ಕೃತ್ಯ ಪ್ರತ್ಯಯ (ತವ್ಯತ್)' }, upasarga: 'निर्', stem_or_dhatu: { en: 'गम् + तव्यत् — should go out', kn: 'ಗಮ್ + ತವ್ಯತ್ — ಹೊರಗೆ ಹೋಗಬೇಕು' }, linga: 'नपुंसकलिङ्गम् (Neut)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', pratyaya: { en: 'तव्यत् (duty / obligation)', kn: 'ತವ್ಯತ್ (ವಿಧ್ಯರ್ಥ)' }, artha: { en: 'must be gone out (with न: must not go out)', dev: 'बहिर्गमनं कर्तव्यम्', hi: 'बाहर निकलना चाहिए', kn: 'ಹೊರಹೋಗಬೇಕು (ನ ಜೊತೆ: ಹೋಗಬಾರದು)' }, context: { en: 'Impersonal Bhāve passive (नपुंसकलिङ्ग एकवचन) with agent त्वया in 3rd case.', kn: 'ತ್ವಯಾ (ತೃತೀಯಾ) ಕರ್ತೃವಿನೊಡನೆ ಭಾವೇ ಪ್ರಯೋಗ.' } },
          { dev: 'गृह्णीयात्', iast: 'gṛhṇīyāt', category: 'tinganta', stem_or_dhatu: { en: 'ग्रह् (9U) — to seize / catch', kn: 'ಗ್ರಹ್ (೯ಉ) — ಹಿಡಿ' }, gana: { en: '9th (Kryādi)', kn: '೯ನೇ (ಕ್ರ್ಯಾದಿ)' }, lakara: { en: 'विधिलिङ् (Potential / Optative)', kn: 'ವಿಧಿಲಿಙ್ (ಸಂಭಾವ್ಯಾರ್ಥಕ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'एकवचनम् (Sg)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'might catch / seize', dev: 'बध्नीयात्', hi: 'पकड़ लेगा / पकड़ सकता है', kn: 'ಹಿಡಿಯಬಹುದು' }, context: { en: '9th-class optative of ग्रह् (samprasāraṇa र → ऋ + णी + यात्). Expresses warning/possibility.', kn: 'ಗ್ರಹ್ ಧಾತುವಿನ ವಿಧಿಲಿಙ್ ಏಕವಚನ (ಸಂಭಾವನೆ/ಎಚ್ಚರಿಕೆ).' } },
          { dev: 'अनादृत्य', iast: 'anādṛtya', category: 'avyaya', subcategory: { en: 'Negative Lyabanta Gerund', kn: 'ನಞ್-ಲ್ಯಬಂತ ಅವ್ಯಯ' }, upasarga: 'नञ् (अन्) + आ', stem_or_dhatu: { en: 'दृ + ल्यप् — having disregarded', kn: 'ದೃ + ಲ್ಯಪ್ — ಅಲಕ್ಷಿಸಿ' }, pratyaya: { en: 'ल्यप् (with तुक् augment त्)', kn: 'ಲ್ಯಪ್ (ತುಕ್ ಆಗಮ)' }, artha: { en: 'disregarding / ignoring', dev: 'अवगणय्य', hi: 'अवहेलना करके', kn: 'ಅಲಕ್ಷಿಸಿ' }, context: { en: 'अन् + आ + दृ + ल्यप् = अनादृत्य ("not heeding").', kn: 'ಅನ್ + ಆ + ದೃ + ಲ್ಯಪ್ = ಅನಾದೃತ್ಯ.' } },
          { dev: 'क्रीडितुम्', iast: 'krīḍitum', category: 'avyaya', subcategory: { en: 'Infinitive (Tumun)', kn: 'ತುಮುನ್ನಂತ ಅವ್ಯಯ' }, stem_or_dhatu: { en: 'क्रीड् + तुमुन् — to play', kn: 'ಕ್ರೀಡ್ + ತುಮುನ್ — ಆಟವಾಡಲು' }, pratyaya: { en: 'तुमुन्', kn: 'ತುಮುನ್' }, artha: { en: 'to play', dev: 'क्रीडार्थम्', hi: 'खेलने के लिए', kn: 'ಆಟವಾಡಲು' }, context: { en: 'Infinitive of purpose with गतः.', kn: 'ಉದ್ದೇಶಾರ್ಥಕ ತುಮುನ್ನಂತ.' } },
          { dev: 'कुसुमलताम्', iast: 'kusumalatām', category: 'subanta', stem_or_dhatu: { en: 'कुसुमलता (f.) — flowering creeper', kn: 'ಕುಸುಮಲತಾ (ಸ್ತ್ರೀ.) — ಹೂಬಳ್ಳಿ' }, linga: 'स्त्रीलिङ्गम् (Fem)', vibhakti: 'द्वितीया (2nd · Acc)', vacana: 'एकवचनम् (Sg)', samasa_ref: 'कुसुमलताम्', karaka: { en: 'Karma (Destination of गतः)', kn: 'ಕರ್ಮ (ಗಮ್ಯಸ್ಥಾನ)' }, artha: { en: 'to the flowering creeper', dev: 'पुष्पवल्लीम्', hi: 'फूलों की लता पर', kn: 'ಹೂಬಳ್ಳಿಯ ಬಳಿಗೆ' }, context: { en: 'See Amarakośa synonyms for लता at the end of this lesson!', kn: 'ಈ ಪಾಠದ ಅಂತ್ಯದಲ್ಲಿ «ಲತಾ» ಪರ್ಯಾಯಪದಗಳನ್ನು ನೋಡಿ!' } },
          { dev: 'संवृत्तम्', iast: 'saṁvṛttam', category: 'subanta', subcategory: { en: 'Past Participle (Kta)', kn: 'ಭೂತಕೃದಂತ (ಕ್ತ)' }, upasarga: 'सम्', stem_or_dhatu: { en: 'वृत् + क्त — happened / came to pass', kn: 'ವೃತ್ + ಕ್ತ — ಸಂಭವಿಸಿತು' }, linga: 'नपुंसकलिङ्गम् (Neut)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', pratyaya: { en: 'क्त', kn: 'ಕ್ತ' }, artha: { en: 'has happened / come to pass', dev: 'जातम्', hi: 'घटित हुआ', kn: 'ಸಂಭವಿಸಿತು' }, context: { en: 'सम् + वृत्तम् (anusvāra before व्).', kn: 'ಸಮ್ + ವೃತ್ತಮ್ = ಸಂವೃತ್ತಮ್.' } },
        ],
        sandhis: [
          { joined_dev: 'कोटरान्निर्गन्तव्यम्', joined_iast: 'koṭarān nirgantavyam', split_dev: 'कोटरात् + निर्गन्तव्यम्', split_iast: 'koṭarāt + nirgantavyam', group: 'व्यञ्जनसन्धिः (Consonant)', type: { en: 'Anunāsika Sandhi (त् + न् → न्न्)', kn: 'ಅನುನಾಸಿಕ ಸಂಧಿ' }, sutra: { en: 'यरोऽनुनासिकेऽनुनासिको वा (8.4.45)', kn: 'ಯರೋಽನುನಾಸಿಕೇಽನುನಾಸಿಕೋ ವಾ' }, rule: { en: 'Final त् assimilates to nasal न् before initial न्.', kn: 'ನ್ ಮುಂದೆ ತ್ ಅನುನಾಸಿಕ ನ್ ಆಗುತ್ತದೆ.' } },
          { joined_dev: 'कोऽपि', joined_iast: 'ko\'pi', split_dev: 'कः + अपि', split_iast: 'kaḥ + api', group: 'विसर्गसन्धिः (Visarga)', type: { en: 'Visarga Utva + Pūrvarūpa (अः + अ → ओऽ)', kn: 'ವಿಸರ್ಗ ಉತ್ವ + ಪೂರ್ವರೂಪ' }, sutra: { en: 'अतो रोरप्लुतादप्लुते (6.1.113) + एङः पदान्तादति (6.1.109)', kn: 'ಅತೋ ರೋರಪ್ಲುತಾದಪ್ಲುತೇ + ಏಙಃ ಪದಾಂತಾದತಿ' }, rule: { en: 'कः + अपि → को + अपि → कोऽपि.', kn: 'ಕಃ + ಅಪಿ → ಕೋಽಪಿ.' } },
          { joined_dev: 'तथैव', joined_iast: 'tathaiva', split_dev: 'तथा + एव', split_iast: 'tathā + eva', group: 'स्वरसन्धिः (Vowel)', type: { en: 'Vṛddhi Sandhi (आ + ए → ऐ)', kn: 'ವೃದ್ಧಿ ಸ್ವರಸಂಧಿ' }, sutra: { en: 'वृद्धिरेचि (6.1.88)', kn: 'ವೃದ್ಧಿರೇಚಿ' }, rule: { en: 'आ + ए → ऐ.', kn: 'ಆ + ಏ → ಐ.' } },
        ],
        samasas: [
          { compound_dev: 'कुसुमलताम्', compound_iast: 'kusumalatām', vigraha_dev: 'कुसुमानां लता (कुसुमयुक्ता लता), ताम्', vigraha_iast: 'kusumānāṁ latā, tām', type: { en: 'Ṣaṣṭhī Tatpuruṣa / Madhyamapadalopi', kn: 'ಷಷ್ಠೀ ತತ್ಪುರುಷ' }, meaning: { en: 'to the flowering creeper', kn: 'ಹೂಬಳ್ಳಿಗೆ' } },
        ],
        highlights: [
          { en: 'Model prohibition using Bhāve (impersonal) Tavyat: न त्वया कोटरात् निर्गन्तव्यम् ("You must not leave the hollow") + potential warning गृह्णीयात् ("might catch").', kn: 'ತವ್ಯತ್ ನಿಷೇಧ ಪ್ರಯೋಗ: «ನ ತ್ವಯಾ ಕೋಟರಾತ್ ನಿರ್ಗಂತವ್ಯಮ್» + ವಿಧಿಲಿಙ್ «ಗೃಹ್ಣೀಯಾತ್».' },
        ],
      },
      {
        key: '16.4',
        para: 3,
        speaker: { dev: 'शुकः (पुत्रः)', iast: 'Śukaḥ (The Young Parrot)' },
        dev: 'शुकस्तामाह—‘अम्ब ! मातुर्वाक्यम् अनुल्लङ्घनीयमिति जानाम्येव । अथापि क्रीडासक्तेन मया चापल्यात् तन्नालोचितम्’ ।',
        iast: 'śukas tām āha—\'amba! mātur vākyam anullaṅghanīyam iti jānāmyeva | athāpi krīḍāsaktena mayā cāpalyāt tan nālocitam\' |',
        padaccheda: {
          dev: 'शुकः ताम् आह अम्ब मातुः वाक्यम् अनुल्लङ्घनीयम् इति जानामि एव अथापि क्रीडासक्तेन मया चापल्यात् तत् न आलोचितम्',
          iast: 'śukaḥ tām āha amba mātuḥ vākyam anullaṅghanīyam iti jānāmi eva athāpi krīḍāsaktena mayā cāpalyāt tat na ālocitam',
        },
        anvaya: {
          dev: 'शुकः ताम् आह — «अम्ब ! मातुः वाक्यम् अनुल्लङ्घनीयम् इति [अहं] जानामि एव । अथापि क्रीडासक्तेन मया चापल्यात् तत् न आलोचितम्» ।',
          iast: 'śukaḥ tām āha — "amba! mātuḥ vākyam anullaṅghanīyam iti [ahaṁ] jānāmi eva | athāpi krīḍāsaktena mayā cāpalyāt tat na ālocitam" |',
        },
        literal_meaning: {
          en: 'The parrot replied to her: "Mother! I know very well that a mother\'s word must never be transgressed. Even so, absorbed in play, out of childish impulsiveness I did not think of it."',
          dev: 'शुकः तां मातरम् अवदत् — «हे जननि! मातुः आज्ञा न उल्लङ्घनीया इति अहं जानामि एव । तथापि क्रीडामग्नेन मया चञ्चलतया तत् न विचारितम्» ।',
          hi: 'तोते ने उससे कहा — «माँ! मैं अच्छी तरह जानता हूँ कि माता की आज्ञा का उल्लंघन नहीं करना चाहिए । फिर भी खेल में मग्न होने से चंचलतावश मैंने उस पर ध्यान नहीं दिया ।»',
          kn: 'ಗಿಳಿಯು ಅವಳಿಗೆ ಹೇಳಿತು — «ಅಮ್ಮಾ! ತಾಯಿಯ ಮಾತನ್ನು ಮೀರಬಾರದು ಎಂದು ನನಗೆ ಚೆನ್ನಾಗಿ ಗೊತ್ತಿದೆ. ಆದರೂ ಆಟದಲ್ಲಿ ತೊಡಗಿದ್ದ ನಾನು ಚಪಲತೆಯಿಂದ ಅದನ್ನು ಯೋಚಿಸಲಿಲ್ಲ.»',
        },
        words: [
          { dev: 'आह', iast: 'āha', category: 'tinganta', stem_or_dhatu: { en: 'ब्रू (2U) — to say (defective Liṭ)', kn: 'ಬ್ರೂ (೨ಉ) — ಹೇಳು (ಲಿಟ್)' }, gana: { en: '2nd (Adādi)', kn: '೨ನೇ (ಅದಾದಿ)' }, lakara: { en: 'लिट् (Perfect — used as Present/Past)', kn: 'ಲಿಟ್ (ಪರೋಕ್ಷ ಭೂತಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'एकवचनम् (Sg)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'said / replied', dev: 'अवदत्', hi: 'बोला / कहा', kn: 'ಹೇಳಿತು' }, context: { en: 'Irregular Liṭ of ब्रू: आह (sg), आहतुः (du), आहुः (pl) (ब्रुवः पञ्चानामादित आहो ब्रुवः 3.4.84).', kn: 'ಬ್ರೂ ಧಾತುವಿನ ಪ್ರಸಿದ್ಧ ಲಿಟ್ ರೂಪ (ಆಹ, ಆಹತುಃ, ಆಹುಃ).' } },
          { dev: 'अम्ब', iast: 'amba', category: 'subanta', stem_or_dhatu: { en: 'अम्बा (f.) — mother', kn: 'ಅಂಬಾ (ಸ್ತ್ರೀ.) — ಅಮ್ಮ' }, linga: 'स्त्रीलिङ्गम् (Fem)', vibhakti: 'सम्बोधनम् (Voc)', vacana: 'एकवचनम् (Sg)', artha: { en: 'O Mother!', dev: 'हे मातः!', hi: 'माँ!', kn: 'ಅಮ್ಮಾ!' }, context: { en: 'Special vocative rule (अम्बार्थनद्योर्ह्रस्वः 7.3.107): अम्बा → अम्ब (short अ instead of ए)!', kn: 'ವಿಶೇಷ ಸಂಬೋಧನಾ ನಿಯಮ: ಅಂಬಾ → ಅಂಬ (ಅಂಬೇ ಅಲ್ಲ!).' } },
          { dev: 'मातुः', iast: 'mātuḥ', category: 'subanta', stem_or_dhatu: { en: 'मातृ (f.) — mother', kn: 'ಮಾತೃ (ಸ್ತ್ರೀ.) — ತಾಯಿ' }, linga: 'स्त्रीलिङ्गम् (Fem)', vibhakti: 'षष्ठी (6th · Gen)', vacana: 'एकवचनम् (Sg)', artha: { en: 'of a mother', dev: 'जनन्याः', hi: 'माता का', kn: 'ತಾಯಿಯ' }, context: { en: 'ṛ-stem genitive singular (मातुः). Visarga-repha before व् → मातुर्वाक्यम्.', kn: 'ಋಕಾರಾಂತ ಷಷ್ಠೀ ಏಕವಚನ. ವಿಸರ್ಗರೇಫದಿಂದ ಮಾತುರ್ವಾಕ್ಯಮ್.' } },
          { dev: 'अनुल्लङ्घनीयम्', iast: 'anullaṅghanīyam', category: 'subanta', subcategory: { en: 'Negative Gerundive (Anīyar)', kn: 'ನಞ್-ಅನೀಯರ್ ಕೃತ್ಯ' }, upasarga: 'नञ् (अन्) + उद्', stem_or_dhatu: { en: 'लङ्घ् + अनीयर् — not to be transgressed', kn: 'ಲಂಘ್ + ಅನೀಯರ್ — ಮೀರಬಾರದ' }, linga: 'नपुंसकलिङ्गम् (Neut)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', pratyaya: { en: 'अनीयर् (obligation/worthiness)', kn: 'ಅನೀಯರ್' }, samasa_ref: 'अनुल्लङ्घनीयम्', artha: { en: 'inviolable / not to be disobeyed', dev: 'न उल्लङ्घनीयम्', hi: 'अनुल्लंघनीय / न टालने योग्य', kn: 'ಮೀರಬಾರದ' }, context: { en: 'Nañ-Tatpuruṣa agreeing with neuter वाक्यम्. Notice उद् + लङ्घ् → उल्लङ्घ् (Latva Sandhi)!', kn: 'ನಞ್-ತತ್ಪುರುಷ; ಉದ್ + ಲಂಘ್ = ಉಲ್ಲಂಘ್ (ಲತ್ವ ಸಂಧಿ).' } },
          { dev: 'जानामि', iast: 'jānāmi', category: 'tinganta', stem_or_dhatu: { en: 'ज्ञा (9U) — to know', kn: 'ಜ್ಞಾ (೯ಉ) — ತಿಳಿ' }, gana: { en: '9th (Kryādi)', kn: '೯ನೇ (ಕ್ರ್ಯಾದಿ)' }, lakara: { en: 'लट् (Present)', kn: 'ಲಟ್ (ವರ್ತಮಾನಕಾಲ)' }, purusha: 'उत्तमपुरुषः (1st)', vacana: 'एकवचनम् (Sg)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'I know', dev: 'अवगच्छामि', hi: 'जानता हूँ', kn: 'ನನಗೆ ಗೊತ್ತಿದೆ' }, context: { en: 'Joins with एव → जानाम्येव by Yaṇ Sandhi (इ + ए → ये).', kn: 'ಏವ ಜೊತೆ ಯಣ್ ಸಂಧಿಯಿಂದ ಜಾನಾಮ್ಯೇವ.' } },
          { dev: 'क्रीडासक्तेन', iast: 'krīḍāsaktena', category: 'subanta', stem_or_dhatu: { en: 'क्रीडासक्त (a.) — absorbed in play', kn: 'ಕ್ರೀಡಾಸಕ್ತ (ವಿ.) — ಆಟದಲ್ಲಿ ಮಗ್ನನಾದ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'तृतीया (3rd · Inst)', vacana: 'एकवचनम् (Sg)', samasa_ref: 'क्रीडासक्तेन', artha: { en: 'by (me) absorbed in play', dev: 'क्रीडायां लग्नेन', hi: 'खेल में मग्न (मेरे द्वारा)', kn: 'ಆಟದಲ್ಲಿ ತೊಡಗಿದ್ದ (ನನ್ನಿಂದ)' }, context: { en: 'Agrees in 3rd Sg with agent मया.', kn: 'ಮಯಾ ಪದದ ತೃತೀಯಾ ವಿಶೇಷಣ.' } },
          { dev: 'चापल्यात्', iast: 'cāpalyāt', category: 'subanta', stem_or_dhatu: { en: 'चापल्य (n.) ← चपल + ष्यञ् — restlessness / rashness', kn: 'ಚಾಪಲ್ಯ (ನಪುಂ.) — ಚಪಲತೆ / ಚಂಚಲತೆ' }, linga: 'नपुंसकलिङ्गम् (Neut)', vibhakti: 'पञ्चमी (5th · Abl)', vacana: 'एकवचनम् (Sg)', pratyaya: { en: 'ष्यञ् (abstract noun Taddhita)', kn: 'ಷ್ಯಞ್ (ಭಾವಾರ್ಥಕ ತದ್ಧಿತ)' }, karaka: { en: 'Hetu Pañcamī (Ablative of Cause)', kn: 'ಹೇತು ಪಂಚಮಿ' }, artha: { en: 'out of impulsiveness / thoughtlessness', dev: 'चाञ्चल्यात्', hi: 'चंचलता के कारण', kn: 'ಚಪಲತೆಯಿಂದ' }, context: { en: '5th case denoting cause (हेतौ).', kn: 'ಕಾರಣಾರ್ಥಕ ಪಂಚಮಿ.' } },
          { dev: 'आलोचितम्', iast: 'ālocitam', category: 'subanta', subcategory: { en: 'Past Passive Participle (Kta)', kn: 'ಭೂತಕೃದಂತ (ಕ್ತ)' }, upasarga: 'आ', stem_or_dhatu: { en: 'लोच् + णिच् + क्त — reflected upon / thought of', kn: 'ಲೋಚ್ + ಣಿಚ್ + ಕ್ತ — ಯೋಚಿಸಲ್ಪಟ್ಟಿತು' }, linga: 'नपुंसकलिङ्गम् (Neut)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', pratyaya: { en: 'क्त', kn: 'ಕ್ತ' }, artha: { en: 'was thought of / considered', dev: 'विचारितम्', hi: 'विचारा गया / ध्यान दिया गया', kn: 'ಯೋಚಿಸಲ್ಪಟ್ಟಿತು' }, context: { en: 'तत् + न + आलोचितम् = तन्नालोचितम् (Anunāsika + Savarṇa-dīrgha).', kn: 'ತತ್ + ನ + ಆಲೋಚಿತಮ್ = ತನ್ನಾಲೋಚಿತಮ್.' } },
        ],
        sandhis: [
          { joined_dev: 'मातुर्वाक्यम्', joined_iast: 'mātur vākyam', split_dev: 'मातुः + वाक्यम्', split_iast: 'mātuḥ + vākyam', group: 'विसर्गसन्धिः (Visarga)', type: { en: 'Visarga-repha (उः + व् → उर्व्)', kn: 'ವಿಸರ್ಗರೇಫ ಸಂಧಿ' }, sutra: { en: 'ससजुषो रुः (8.2.66)', kn: 'ಸಸಜುಷೋ ರುಃ' }, rule: { en: 'Visarga after उ before voiced व् turns into र्.', kn: 'ಉಕಾರದ ನಂತರದ ವಿಸರ್ಗ ವ್ ಮುಂದೆ ರ್ ಆಗುತ್ತದೆ.' } },
          { joined_dev: 'जानाम्येव', joined_iast: 'jānāmyeva', split_dev: 'जानामि + एव', split_iast: 'jānāmi + eva', group: 'स्वरसन्धिः (Vowel)', type: { en: 'Yaṇ Sandhi (इ + ए → ये)', kn: 'ಯಣ್ ಸ್ವರಸಂಧಿ' }, sutra: { en: 'इको यणचि (6.1.77)', kn: 'ಇಕೋ ಯಣಚಿ' }, rule: { en: 'इ before dissimilar vowel ए becomes य्.', kn: 'ಇ ಮುಂದೆ ಏ ಬಂದಾಗ ಯ್ ಆಗುತ್ತದೆ.' } },
          { joined_dev: 'तन्नालोचितम्', joined_iast: 'tan nālocitam', split_dev: 'तत् + न + आलोचितम्', split_iast: 'tat + na + ālocitam', group: 'व्यञ्जनसन्धिः (Consonant)', type: { en: 'Anunāsika (त् + न् → न्न्) + Savarṇa-dīrgha (अ + आ → आ)', kn: 'ಅನುನಾಸಿಕ + ಸವರ್ಣದೀರ್ಘ ಸಂಧಿ' }, sutra: { en: 'यरोऽनुनासिकेऽनुनासिको वा (8.4.45) + अकः सवर्णे दीर्घः (6.1.101)', kn: 'ಯರೋಽನುನಾಸಿಕೇ + ಅಕಃ ಸವರ್ಣೇ ದೀರ್ಘಃ' }, rule: { en: 'तत् + न = तन्न; तन्न + आलोचितम् = तन्नालोचितम्.', kn: 'ತತ್ + ನ + ಆಲೋಚಿತಮ್ = ತನ್ನಾಲೋಚಿತಮ್.' } },
        ],
        samasas: [
          { compound_dev: 'अनुल्लङ्घनीयम्', compound_iast: 'anullaṅghanīyam', vigraha_dev: 'न उल्लङ्घनीयम्', vigraha_iast: 'na ullaṅghanīyam', type: { en: 'Nañ-Tatpuruṣa', kn: 'ನಞ್-ತತ್ಪುರುಷ' }, meaning: { en: 'not to be transgressed', kn: 'ಮೀರಬಾರದ' } },
          { compound_dev: 'क्रीडासक्तेन', compound_iast: 'krīḍāsaktena', vigraha_dev: 'क्रीडायाम् आसक्तः, तेन', vigraha_iast: 'krīḍāyām āsaktaḥ, tena', type: { en: 'Saptamī Tatpuruṣa', kn: 'ಸಪ್ತಮೀ ತತ್ಪುರುಷ' }, meaning: { en: 'by one engrossed in play', kn: 'ಆಟದಲ್ಲಿ ಆಸಕ್ತನಾದವನಿಂದ' } },
        ],
        highlights: [
          { en: 'Special vocative अम्ब (not अम्बे!) by Pāṇini 7.3.107, and passive confession मया चापल्यात् तन्नालोचितम्.', kn: 'ವಿಶೇಷ ಸಂಬೋಧನೆ «ಅಂಬ» (ಪಾಣಿನಿ ೭.೩.೧೦೭) ಮತ್ತು ಕರ್ಮಣಿ ಪ್ರಯೋಗ «ಮಯಾ ... ತನ್ನಾಲೋಚಿತಮ್».' },
        ],
      },
      {
        key: '16.5',
        para: 3,
        dev: 'सा प्राह—‘जात ! एवं गते त्वयि कथं त्वदेकपुत्रया मया आयुश्शेषो नेयः ?’ सोऽपृच्छत्—‘किमेवं वदसि ? किं मम मुक्तिरेव न स्यादस्मात् पञ्जरात् ?’',
        iast: 'sā prāha—\'jāta! evaṁ gate tvayi kathaṁ tvadekaputrayā mayā āyuśśeṣo neyaḥ?\' so\'pṛcchat—\'kim evaṁ vadasi? kiṁ mama muktir eva na syād asmāt pañjarāt?\'',
        padaccheda: {
          dev: 'सा प्राह जात एवम् गते त्वयि कथम् त्वदेकपुत्रया मया आयुःशेषः नेयः सः अपृच्छत् किम् एवम् वदसि किम् मम मुक्तिः एव न स्यात् अस्मात् पञ्जरात्',
          iast: 'sā prāha jāta evam gate tvayi katham tvadekaputrayā mayā āyuḥśeṣaḥ neyaḥ saḥ apṛcchat kim evam vadasi kim mama muktiḥ eva na syāt asmāt pañjarāt',
        },
        anvaya: {
          dev: 'सा प्राह — «जात ! त्वयि एवं गते [सति] त्वदेकपुत्रया मया आयुःशेषः कथं नेयः ?» सः अपृच्छत् — «किम् एवं वदसि ? किम् अस्मात् पञ्जरात् मम मुक्तिः एव न स्यात् ?»',
          iast: 'sā prāha — "jāta! tvayi evaṁ gate [sati] tvadekaputrayā mayā āyuḥśeṣaḥ kathaṁ neyaḥ?" saḥ apṛcchat — "kim evaṁ vadasi? kim asmāt pañjarāt mama muktiḥ eva na syāt?"',
        },
        literal_meaning: {
          en: 'She exclaimed: "My son! With you reduced to this plight, how can I, who have you as my sole child, pass the remainder of my life?" He asked: "Why do you speak thus? Could there be no release at all for me from this cage?"',
          dev: 'सा अवदत् — «हे पुत्र! त्वयि ईदृशीं दशां प्राप्ते सति, त्वामेव एकमात्रं पुत्रं धारयन्त्या मया अवशिष्टम् आयुः कथं यापनीयम् ?» सः अपृच्छत् — «किमर्थम् एवं ब्रवीषि ? किम् अस्मात् पञ्जरात् मम मोचनमेव न भवेत् ?»',
          hi: 'वह बोली — «बेटा! तुम्हारी ऐसी दशा हो जाने पर, तुम्हारे ही एकमात्र पुत्र वाली मैं अपना शेष जीवन कैसे बिताऊँ?» उसने पूछा — «ऐसा क्यों कहती हो? क्या इस पिंजरे से मेरी मुक्ति ही न हो सकेगी?»',
          kn: 'ಅವಳು ಹೇಳಿದಳು — «ಕಂದಾ! ನೀನು ಹೀಗೆ ಸಿಲುಕಿಕೊಂಡಿರಲು, ನಿನ್ನನ್ನೇ ಒಬ್ಬನೇ ಮಗನಾಗಿ ಹೊಂದಿರುವ ನಾನು ಉಳಿದ ಆಯುಷ್ಯವನ್ನು ಹೇಗೆ ಕಳೆಯಲಿ?» ಅವನು ಕೇಳಿದನು — «ಏಕೆ ಹೀಗೆ ಹೇಳುತ್ತೀಯೆ? ಈ ಪಂಜರದಿಂದ ನನಗೆ ಬಿಡುಗಡೆಯೇ ಆಗಲಾರದೇ?»',
        },
        words: [
          { dev: 'प्राह', iast: 'prāha', category: 'tinganta', upasarga: 'प्र', stem_or_dhatu: { en: 'ब्रू (2U) — to speak forth', kn: 'ಬ್ರೂ (೨ಉ) — ಹೇಳು' }, gana: { en: '2nd (Adādi)', kn: '೨ನೇ (ಅದಾದಿ)' }, lakara: { en: 'लिट् (Perfect)', kn: 'ಲಿಟ್ (ಪರೋಕ್ಷ ಭೂತಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'एकवचनम् (Sg)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'spoke forth / exclaimed', dev: 'अवदत्', hi: 'बोली', kn: 'ಹೇಳಿದಳು' }, context: { en: 'प्र + आह = प्राह (Savarṇa-dīrgha Sandhi).', kn: 'ಪ್ರ + ಆಹ = ಪ್ರಾಹ.' } },
          { dev: 'जात', iast: 'jāta', category: 'subanta', stem_or_dhatu: { en: 'जात (m.) ← जन् + क्त — son / born one', kn: 'ಜಾತ (ಪುಂ.) — ಮಗನೇ / ಕಂದಾ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'सम्बोधनम् (Voc)', vacana: 'एकवचनम् (Sg)', artha: { en: 'O my son! / dear child!', dev: 'हे पुत्र!', hi: 'बेटा!', kn: 'ಕಂದಾ!' }, context: { en: 'Affectionate vocative (synonym of वत्स).', kn: 'ಪ್ರೀತಿಯ ಸಂಬೋಧನೆ.' } },
          { dev: 'त्वयि', iast: 'tvayi', category: 'subanta', stem_or_dhatu: { en: 'युष्मद् — you', kn: 'ಯುಷ್ಮದ್ — ನೀನು' }, linga: 'त्रिलिङ्गम् (All)', vibhakti: 'सप्तमी (7th · Loc)', vacana: 'एकवचनम् (Sg)', karaka: { en: 'Sati Saptamī (Locative Absolute with गते)', kn: 'ಸತಿ ಸಪ್ತಮಿ' }, artha: { en: 'when you (have come to this state)', dev: 'त्वयि सति', hi: 'तुम्हारे (ऐसी दशा में जाने पर)', kn: 'ನೀನು ಹೀಗಿರಲು' }, context: { en: 'एवं गते त्वयि = classic Sati Saptamī ("you having come to such a pass").', kn: 'ಏವಂ ಗತೇ ತ್ವಯಿ = ಸತಿ ಸಪ್ತಮಿ ಪ್ರಯೋಗ.' } },
          { dev: 'त्वदेकपुत्रया', iast: 'tvadekaputrayā', category: 'subanta', stem_or_dhatu: { en: 'त्वदेकपुत्रा (f.) — having you as her sole son', kn: 'ತ್ವದೇಕಪುತ್ರಾ (ಸ್ತ್ರೀ.) — ನಿನ್ನನ್ನೇ ಒಬ್ಬ ಮಗನಾಗಿ ಉಳ್ಳವಳು' }, linga: 'स्त्रीलिङ्गम् (Fem)', vibhakti: 'तृतीया (3rd · Inst)', vacana: 'एकवचनम् (Sg)', samasa_ref: 'त्वदेकपुत्रया', artha: { en: 'by (me) whose only son is you', dev: 'त्वमेव एकः पुत्रः यस्याः तया', hi: 'तुम्हारे एकमात्र पुत्र वाली (मुझसे)', kn: 'ನಿನ್ನನ್ನೇ ಒಬ್ಬನೇ ಮಗನಾಗಿ ಉಳ್ಳ (ನನ್ನಿಂದ)' }, context: { en: 'Beautiful Bahuvrīhi compound in 3rd Sg agreeing with मया!', kn: 'ಮಯಾ ಪದಕ್ಕೆ ಹೊಂದುವ ಸುಂದರ ಬಹುವ್ರೀಹಿ ಸಮಾಸ!' } },
          { dev: 'आयुश्शेषः', iast: 'āyuśśeṣaḥ', category: 'subanta', stem_or_dhatu: { en: 'आयुःशेष (m.) — remainder of life', kn: 'ಆಯುಃಶೇಷ (ಪುಂ.) — ಉಳಿದ ಆಯುಷ್ಯ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', samasa_ref: 'आयुश्शेषः', karaka: { en: 'Ukta-karma (Subject of passive gerundive नेयः)', kn: 'ಉಕ್ತ ಕರ್ಮ' }, artha: { en: 'the remainder of life', dev: 'अवशिष्टम् आयुः', hi: 'शेष जीवन', kn: 'ಉಳಿದ ಆಯುಷ್ಯವು' }, context: { en: 'आयुः + शेषः = आयुश्शेषः (Visarga before श् becomes श्).', kn: 'ಆಯುಃ + ಶೇಷಃ = ಆಯುಶ್ಶೇಷಃ.' } },
          { dev: 'नेयः', iast: 'neyaḥ', category: 'subanta', subcategory: { en: 'Gerundive (Yat)', kn: 'ಕೃತ್ಯ ಪ್ರತ್ಯಯ (ಯತ್)' }, stem_or_dhatu: { en: 'नी + यत् — to be spent / passed', kn: 'ನೀ + ಯತ್ — ಕಳೆಯಬೇಕಾದ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', pratyaya: { en: 'यत् (अचो यत् 3.1.97)', kn: 'ಯತ್ (ಕೃತ್ಯ)' }, artha: { en: 'is to be passed / spent', dev: 'यापनीयः', hi: 'बिताया जाए', kn: 'ಕಳೆಯಲ್ಪಡಬೇಕು' }, context: { en: 'Third Kṛtya suffix in the lesson! Compare निर्गन्तव्यम् (तव्यत्), अनुल्लङ्घनीयम् (अनीयर्), नेयः (यत्).', kn: 'ಈ ಪಾಠದಲ್ಲಿ ಮೂರು ಕೃತ್ಯ ಪ್ರತ್ಯಯಗಳು: ತವ್ಯತ್, ಅನೀಯರ್, ಯತ್!' } },
          { dev: 'अपृच्छत्', iast: 'apṛcchat', category: 'tinganta', stem_or_dhatu: { en: 'प्रच्छ् (6P) — to ask', kn: 'ಪ್ರಚ್ಛ್ (೬ಪ) — ಕೇಳು' }, gana: { en: '6th (Tudādi)', kn: '೬ನೇ (ತುದಾದಿ)' }, lakara: { en: 'लङ् (Past Imperfect)', kn: 'ಲಙ್ (ಭೂತಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'एकवचनम् (Sg)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'asked', dev: 'पृष्टवान्', hi: 'पूछा', kn: 'ಕೇಳಿದನು' }, context: { en: 'सः + अपृच्छत् = सोऽपृच्छत् (Utva + Pūrvarūpa Sandhi).', kn: 'ಸಃ + ಅಪೃಚ್ಛತ್ = ಸೋಽಪೃಚ್ಛತ್.' } },
          { dev: 'मुक्तिः', iast: 'muktiḥ', category: 'subanta', stem_or_dhatu: { en: 'मुक्ति (f.) ← मुच् + क्तिन् — release / freedom', kn: 'ಮುಕ್ತಿ (ಸ್ತ್ರೀ.) — ಬಿಡುಗಡೆ' }, linga: 'स्त्रीलिङ्गम् (Fem)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', pratyaya: { en: 'क्तिन् (abstract feminine noun)', kn: 'ಕ್ತಿನ್' }, artha: { en: 'release / letting off', dev: 'मोचनम्', hi: 'मुक्ति / छुटकारा', kn: 'ಬಿಡುಗಡೆ' }, context: { en: 'Visarga-repha before एव → मुक्तिरेव.', kn: 'ಏವ ಮುಂದೆ ವಿಸರ್ಗರೇಫ: ಮುಕ್ತಿರೇವ.' } },
          { dev: 'स्यात्', iast: 'syāt', category: 'tinganta', stem_or_dhatu: { en: 'अस् (2P) — to be', kn: 'ಅಸ್ (೨ಪ) — ಇರು / ಆಗು' }, gana: { en: '2nd (Adādi)', kn: '೨ನೇ (ಅದಾದಿ)' }, lakara: { en: 'विधिलिङ् (Potential / Optative)', kn: 'ವಿಧಿಲಿಙ್ (ಸಂಭಾವ್ಯಾರ್ಥಕ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'एकवचनम् (Sg)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'could there be / would be', dev: 'भवेत्', hi: 'हो सकेगी / होगी', kn: 'ಆಗುವುದೇ / ಇರುವುದೇ' }, context: { en: 'त् before vowel अ voices to द्: स्यात् + अस्मात् = स्यादस्मात् (Jaśtva Sandhi).', kn: 'ಅಸ್ಮಾತ್ ಮುಂದೆ ಜಶ್ತ್ವ ಸಂಧಿ: ಸ್ಯಾದಸ್ಮಾತ್.' } },
        ],
        sandhis: [
          { joined_dev: 'सोऽपृच्छत्', joined_iast: 'so\'pṛcchat', split_dev: 'सः + अपृच्छत्', split_iast: 'saḥ + apṛcchat', group: 'विसर्गसन्धिः (Visarga)', type: { en: 'Visarga Utva + Pūrvarūpa (अः + अ → ओऽ)', kn: 'ವಿಸರ್ಗ ಉತ್ವ + ಪೂರ್ವರೂಪ' }, sutra: { en: 'अतो रोरप्लुतादप्लुते (6.1.113) + एङः पदान्तादति (6.1.109)', kn: 'ಅತೋ ರೋರಪ್ಲುತಾದಪ್ಲುತೇ + ಏಙಃ ಪದಾಂತಾದತಿ' }, rule: { en: 'सः + अपृच्छत् → सो + अपृच्छत् → सोऽपृच्छत्.', kn: 'ಸಃ + ಅಪೃಚ್ಛತ್ → ಸೋಽಪೃಚ್ಛತ್.' } },
          { joined_dev: 'मुक्तिरेव', joined_iast: 'muktir eva', split_dev: 'मुक्तिः + एव', split_iast: 'muktiḥ + eva', group: 'विसर्गसन्धिः (Visarga)', type: { en: 'Visarga-repha (इः + ए → इरे)', kn: 'ವಿಸರ್ಗರೇಫ ಸಂಧಿ' }, sutra: { en: 'ससजुषो रुः (8.2.66)', kn: 'ಸಸಜುಷೋ ರುಃ' }, rule: { en: 'Visarga after इ before vowel ए becomes र्.', kn: 'ಇಕಾರದ ನಂತರದ ವಿಸರ್ಗವು ಏ ಮುಂದೆ ರ್ ಆಗುತ್ತದೆ.' } },
          { joined_dev: 'स्यादस्मात्', joined_iast: 'syād asmāt', split_dev: 'स्यात् + अस्मात्', split_iast: 'syāt + asmāt', group: 'व्यञ्जनसन्धिः (Consonant)', type: { en: 'Jaśtva Sandhi (त् + अ → द् + अ)', kn: 'ಜಶ್ತ್ವ ವ್ಯಂಜನ ಸಂಧಿ' }, sutra: { en: 'झलां जशोऽन्ते (8.2.39)', kn: 'ಝಲಾಂ ಜಶೋಽಂತೇ' }, rule: { en: 'Word-final त् voices to द् before vowel अ.', kn: 'ಪದಾಂತ ತ್ ಸ್ವರದ ಮುಂದೆ ದ್ ಆಗುತ್ತದೆ.' } },
        ],
        samasas: [
          { compound_dev: 'त्वदेकपुत्रया', compound_iast: 'tvadekaputrayā', vigraha_dev: 'त्वमेव एकः पुत्रः यस्याः सा, तया', vigraha_iast: 'tvam eva ekaḥ putraḥ yasyāḥ sā, tayā', type: { en: 'Bahuvrīhi (Possessive)', kn: 'ಬಹುವ್ರೀಹಿ ಸಮಾಸ' }, meaning: { en: 'by one whose sole son is you', kn: 'ನಿನ್ನನ್ನೇ ಒಬ್ಬನೇ ಮಗನಾಗಿ ಹೊಂದಿರುವವಳಿಂದ' } },
          { compound_dev: 'आयुश्शेषः', compound_iast: 'āyuśśeṣaḥ', vigraha_dev: 'आयुषः शेषः', vigraha_iast: 'āyuṣaḥ śeṣaḥ', type: { en: 'Ṣaṣṭhī Tatpuruṣa', kn: 'ಷಷ್ಠೀ ತತ್ಪುರುಷ' }, meaning: { en: 'the remaining span of life', kn: 'ಉಳಿದ ಆಯುಷ್ಯ' } },
        ],
        highlights: [
          { en: 'All 3 classic Kṛtya gerundives appear in Lesson 16: निर्गन्तव्यम् (तव्यत्), अनुल्लङ्घनीयम् (अनीयर्), and नेयः (यत्)!', kn: 'ಪಾಠ ೧೬ರಲ್ಲಿ ಮೂರೂ ಕೃತ್ಯ ಪ್ರತ್ಯಯಗಳು: ನಿರ್ಗಂತವ್ಯಮ್ (ತವ್ಯತ್), ಅನುಲ್ಲಂಘನೀಯಮ್ (ಅನೀಯರ್), ನೇಯಃ (ಯತ್)!' },
        ],
      },
      {
        key: '16.6',
        para: 3,
        speaker: { dev: 'शुकी (माता)', iast: 'Śukī (The Mother Parrot)' },
        dev: 'सा कथयति—“दृढतराः पञ्जरस्य शलाका निबिडतराश्च । यथा त्वं न पलायेथास्तथा गृहस्वामी जागरूको भविष्यति । कथं ते मुक्तिर्भविष्यति ?” ॥',
        iast: 'sā kathayati—"dṛḍhatarāḥ pañjarasya śalākā nibiḍatarāś ca | yathā tvaṁ na palāyethās tathā gṛhasvāmī jāgarūko bhaviṣyati | kathaṁ te muktir bhaviṣyati?" ||',
        padaccheda: {
          dev: 'सा कथयति दृढतराः पञ्जरस्य शलाकाः निबिडतराः च यथा त्वम् न पलायेथाः तथा गृहस्वामी जागरूकः भविष्यति कथम् ते मुक्तिः भविष्यति',
          iast: 'sā kathayati dṛḍhatarāḥ pañjarasya śalākāḥ nibiḍatarāḥ ca yathā tvam na palāyethāḥ tathā gṛhasvāmī jāgarūkaḥ bhaviṣyati katham te muktiḥ bhaviṣyati',
        },
        anvaya: {
          dev: 'सा कथयति — «पञ्जरस्य शलाकाः दृढतराः निबिडतराः च [सन्ति] । यथा त्वं न पलायेथाः तथा गृहस्वामी जागरूकः भविष्यति । ते मुक्तिः कथं भविष्यति ?»',
          iast: 'sā kathayati — "pañjarasya śalākāḥ dṛḍhatarāḥ nibiḍatarāḥ ca [santi] | yathā tvaṁ na palāyethāḥ tathā gṛhasvāmī jāgarūkaḥ bhaviṣyati | te muktiḥ kathaṁ bhaviṣyati?"',
        },
        literal_meaning: {
          en: 'She replies: "The bars of the cage are very strong and very closely spaced. The householder will stay ever watchful so that you cannot escape. How will you ever be freed?"',
          dev: 'सा वदति — «पञ्जरस्य शलाकाः अतिशयेन दृढाः अतिशयेन घनाश्च सन्ति । येन प्रकारेण त्वं न अपसरेः तथा गृहपतिः सावधानः भविष्यति । तव मोचनं कथं संभविष्यति ?»',
          hi: 'वह कहती है — «पिंजरे की सलाखें अत्यंत मज़बूत और बहुत घनी हैं । तुम भाग न सको, इसके लिए घर का स्वामी सदा चौकन्ना रहेगा । भला तुम्हारी मुक्ति कैसे होगी?»',
          kn: 'ಅವಳು ಹೇಳುತ್ತಾಳೆ — «ಪಂಜರದ ಸರಳುಗಳು ಬಹಳ ಗಟ್ಟಿಯಾಗಿವೆ ಮತ್ತು ಬಹಳ ಒತ್ತೊತ್ತಾಗಿವೆ. ನೀನು ತಪ್ಪಿಸಿಕೊಂಡು ಹೋಗದಂತೆ ಮನೆಯ ಯಜಮಾನನು ಎಚ್ಚರದಿಂದಿರುತ್ತಾನೆ. ನಿನಗೆ ಬಿಡುಗಡೆ ಹೇಗೆ ಸಿಕ್ಕೀತು?»',
        },
        words: [
          { dev: 'दृढतराः', iast: 'dṛḍhatarāḥ', category: 'subanta', stem_or_dhatu: { en: 'दृढतर (a.) ← दृढ + तरप् — very strong / stronger', kn: 'ದೃಢತರ (ವಿ.) — ಬಹಳ ಗಟ್ಟಿಯಾದ' }, linga: 'स्त्रीलिङ्गम् (Fem)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'बहुवचनम् (Pl)', pratyaya: { en: 'तरप् (comparative / intensive)', kn: 'ತರಪ್' }, artha: { en: 'very strong / sturdier', dev: 'अतिदृढाः', hi: 'अत्यंत मज़बूत', kn: 'ಬಹಳ ಗಟ್ಟಿಯಾದ' }, context: { en: 'Feminine plural agreeing with शलाकाः.', kn: 'ಶಲಾಕಾಃ (ಸ್ತ್ರೀ. ಬಹು.) ವಿಶೇಷಣ.' } },
          { dev: 'शलाकाः', iast: 'śalākāḥ', category: 'subanta', stem_or_dhatu: { en: 'शलाका (f.) — bar of a cage / rod', kn: 'ಶಲಾಕಾ (ಸ್ತ್ರೀ.) — ಪಂಜರದ ಸರಳು' }, linga: 'स्त्रीलिङ्गम् (Fem)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'बहुवचनम् (Pl)', artha: { en: 'bars of the cage', dev: 'पञ्जरदण्डाः', hi: 'सलाखें', kn: 'ಸರಳುಗಳು' }, context: { en: 'Visarga drops before voiced न्: शलाकाः + निबिडतराः = शलाका निबिडतराः.', kn: 'ನ್ ಮುಂದೆ ಆಕಾರಾಂತ ವಿಸರ್ಗ ಲೋಪ.' } },
          { dev: 'निबिडतराः', iast: 'nibiḍatarāḥ', category: 'subanta', stem_or_dhatu: { en: 'निबिडतर (a.) ← निबिड + तरप् — very dense / closely set', kn: 'ನಿಬಿಡತರ (ವಿ.) — ಬಹಳ ಒತ್ತಾದ' }, linga: 'स्त्रीलिङ्गम् (Fem)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'बहुवचनम् (Pl)', pratyaya: { en: 'तरप्', kn: 'ತರಪ್' }, artha: { en: 'very dense / tightly spaced', dev: 'अतिघनाः', hi: 'बहुत घनी / पास-पास', kn: 'ಬಹಳ ಒತ್ತೊತ್ತಾದ' }, context: { en: 'With च → निबिडतराश्च (Visarga Ścutva).', kn: 'ಚ ಮುಂದೆ ವಿಸರ್ಗ ಶ್ಚುತ್ವ: ನಿಬಿಡತರಾಶ್ಚ.' } },
          { dev: 'पलायेथाः', iast: 'palāyethāḥ', category: 'tinganta', upasarga: 'परा (→ पला)', stem_or_dhatu: { en: 'अय् (1A) — to flee / escape', kn: 'ಪರಾ + ಅಯ್ (೧ಆ) — ಓಡಿಹೋಗು / ತಪ್ಪಿಸಿಕೊ' }, gana: { en: '1st (Bhvādi)', kn: '೧ನೇ (ಭ್ವಾದಿ)' }, lakara: { en: 'विधिलिङ् (Potential / Optative)', kn: 'ವಿಧಿಲಿಙ್ (ಸಂಭಾವ್ಯಾರ್ಥಕ)' }, purusha: 'मध्यमपुरुषः (2nd)', vacana: 'एकवचनम् (Sg)', pada: 'आत्मनेपदम् (Ātmanepada)', prayoga: 'कर्तरि (Active)', artha: { en: 'you might escape / flee', dev: 'अपसरेः', hi: 'तुम भाग सको', kn: 'ನೀನು ತಪ್ಪಿಸಿಕೊಳ್ಳುವೆ' }, context: { en: 'परा + अय् → पलाय् (र् → ल् by उपसर्गस्यायतौ 8.2.19). 2nd Sg Ātmanepada Vidhiliṅ (-ईथाः).', kn: 'ಪರಾ + ಅಯ್ → ಪಲಾಯ್. ಆತ್ಮನೇಪದಿ ವಿಧಿಲಿಙ್ ಮಧ್ಯಮ ಪುರುಷ ಏಕವಚನ.' } },
          { dev: 'गृहस्वामी', iast: 'gṛhasvāmī', category: 'subanta', stem_or_dhatu: { en: 'गृहस्वामिन् (m.) — master of the house', kn: 'ಗೃಹಸ್ವಾಮಿನ್ (ಪುಂ.) — ಮನೆಯ ಯಜಮಾನ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', samasa_ref: 'गृहस्वामी', karaka: { en: 'Kartṛ (Subject of भविष्यति)', kn: 'ಕರ್ತೃ' }, artha: { en: 'householder / master of the house', dev: 'गृहपतिः', hi: 'घर का स्वामी', kn: 'ಮನೆಯ ಯಜಮಾನನು' }, context: { en: 'इन्-stem masculine nominative singular (स्वामिन् → स्वामी).', kn: 'ಇನ್-ಅಂತ ಪುಂಲಿಂಗ ಪ್ರಥಮಾ ಏಕವಚನ.' } },
          { dev: 'जागरूकः', iast: 'jāgarūkaḥ', category: 'subanta', stem_or_dhatu: { en: 'जागरूक (a.) ← जागृ + ऊक — wakeful / vigilant', kn: 'ಜಾಗರೂಕ (ವಿ.) — ಎಚ್ಚರದಿಂದಿರುವ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', pratyaya: { en: 'ऊक (habitual action)', kn: 'ಊಕ' }, artha: { en: 'wakeful / watchful / careful', dev: 'सावधानः', hi: 'चौकन्ना / सावधान', kn: 'ಎಚ್ಚರದಿಂದಿರುವ' }, context: { en: 'Glossaried at end of lesson: जागरूक a. m. wakeful, i.e., careful.', kn: 'ಪಾಠದ ಶಬ್ದಕೋಶದಲ್ಲಿ: ಎಚ್ಚರದಿಂದಿರುವ.' } },
          { dev: 'भविष्यति', iast: 'bhaviṣyati', category: 'tinganta', stem_or_dhatu: { en: 'भू (1P) — to be / become', kn: 'ಭೂ (೧ಪ) — ಆಗು / ಇರು' }, gana: { en: '1st (Bhvādi)', kn: '೧ನೇ (ಭ್ವಾದಿ)' }, lakara: { en: 'लृट् (Future)', kn: 'ಲೃಟ್ (ಭವಿಷ್ಯತ್ಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'एकवचनम् (Sg)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'will be / will happen', dev: 'भविष्यति', hi: 'रहेगा / होगी', kn: 'ಇರುತ್ತಾನೆ / ಆಗುವುದು' }, context: { en: 'Simple future (Lṛṭ) of भू.', kn: 'ಭೂ ಧಾತುವಿನ ಭವಿಷ್ಯತ್ಕಾಲ.' } },
          { dev: 'ते', iast: 'te', category: 'subanta', stem_or_dhatu: { en: 'युष्मद् — your (enclitic 6th Sg)', kn: 'ಯುಷ್ಮದ್ — ನಿನ್ನ (ತವ)' }, linga: 'त्रिलिङ्गम् (All)', vibhakti: 'षष्ठी (6th · Gen)', vacana: 'एकवचनम् (Sg)', artha: { en: 'your / of you', dev: 'तव', hi: 'तुम्हारी', kn: 'ನಿನಗೆ / ನಿನ್ನ' }, context: { en: 'Short enclitic alternate of तव (6th Sg) / तुभ्यम् (4th Sg).', kn: 'ತವ ಪದದ ಸಂಕ್ಷಿಪ್ತ ರೂಪ «ತೇ».' } },
        ],
        sandhis: [
          { joined_dev: 'निबिडतराश्च', joined_iast: 'nibiḍatarāś ca', split_dev: 'निबिडतराः + च', split_iast: 'nibiḍatarāḥ + ca', group: 'विसर्गसन्धिः (Visarga)', type: { en: 'Visarga Satva + Ścutva (ः + च् → श्च्)', kn: 'ವಿಸರ್ಗ ಶ್ಚುತ್ವ ಸಂಧಿ' }, sutra: { en: 'विसर्जनीयस्य सः + स्तोः श्चुना श्चुः', kn: 'ವಿಸರ್ಜನೀಯಸ್ಯ ಸಃ + ಸ್ತೋಃ ಶ್ಚುನಾ ಶ್ಚುಃ' }, rule: { en: 'Visarga before palatal च् becomes श्.', kn: 'ಚ್ ಮುಂದೆ ವಿಸರ್ಗ ಶ್ ಆಗುತ್ತದೆ.' } },
          { joined_dev: 'मुक्तिर्भविष्यति', joined_iast: 'muktir bhaviṣyati', split_dev: 'मुक्तिः + भविष्यति', split_iast: 'muktiḥ + bhaviṣyati', group: 'विसर्गसन्धिः (Visarga)', type: { en: 'Visarga-repha (इः + भ् → इर्भ्)', kn: 'ವಿಸರ್ಗರೇಫ ಸಂಧಿ' }, sutra: { en: 'ससजुषो रुः (8.2.66)', kn: 'ಸಸಜುಷೋ ರುಃ' }, rule: { en: 'Visarga after इ before voiced भ् becomes र्.', kn: 'ಇಕಾರದ ನಂತರದ ವಿಸರ್ಗ ಭ್ ಮುಂದೆ ರ್ ಆಗುತ್ತದೆ.' } },
        ],
        samasas: [
          { compound_dev: 'गृहस्वामी', compound_iast: 'gṛhasvāmī', vigraha_dev: 'गृहस्य स्वामी', vigraha_iast: 'gṛhasya svāmī', type: { en: 'Ṣaṣṭhī Tatpuruṣa', kn: 'ಷಷ್ಠೀ ತತ್ಪುರುಷ' }, meaning: { en: 'master of the house', kn: 'ಮನೆಯ ಯಜಮಾನ' } },
        ],
        highlights: [
          { en: 'Rare Ātmanepada Vidhiliṅ 2nd Sg: पलायेथाः ("lest you escape") from परा + अय् (note र् → ल् change!).', kn: 'ಆತ್ಮನೇಪದಿ ವಿಧಿಲಿಙ್ ಮಧ್ಯಮ ಪುರುಷ: «ಪಲಾಯೇಥಾಃ» (ಪರಾ + ಅಯ್).' },
        ],
      },
      {
        key: '16.7',
        para: 4,
        dev: 'अत्रान्तरे गृहस्वामी फलहस्तः समागतः । शुकी पलायिता । गृहस्वामी शुकमिमं फलेन रुचिरेणान्नेन च पोषयिष्यति । भाषणं च तं शिक्षयिष्यति । शिक्ष्यमाणाः शुका मनुष्या इव व्यक्तां वाचमुदीरयन्ति । वेदमन्त्रानपि ते पठन्ति । अयमेव शुकानां बन्धने हेतुः ॥',
        iast: 'atrāntare gṛhasvāmī phalahastaḥ samāgataḥ | śukī palāyitā | gṛhasvāmī śukam imaṁ phalena rucireṇānnena ca poṣayiṣyati | bhāṣaṇaṁ ca taṁ śikṣayiṣyati | śikṣyamāṇāḥ śukā manuṣyā iva vyaktāṁ vācam udīrayanti | vedamantrān api te paṭhanti | ayam eva śukānāṁ bandhane hetuḥ ||',
        padaccheda: {
          dev: 'अत्रान्तरे गृहस्वामी फलहस्तः समागतः शुकी पलायिता गृहस्वामी शुकम् इमम् फलेन रुचिरेण अन्नेन च पोषयिष्यति भाषणम् च तम् शिक्षयिष्यति शिक्ष्यमाणाः शुकाः मनुष्याः इव व्यक्ताम् वाचम् उदीरयन्ति वेदमन्त्रान् अपि ते पठन्ति अयम् एव शुकानाम् बन्धने हेतुः',
          iast: 'atrāntare gṛhasvāmī phalahastaḥ samāgataḥ śukī palāyitā gṛhasvāmī śukam imam phalena rucireṇa annena ca poṣayiṣyati bhāṣaṇam ca tam śikṣayiṣyati śikṣyamāṇāḥ śukāḥ manuṣyāḥ iva vyaktām vācam udīrayanti vedamantrān api te paṭhanti ayam eva śukānām bandhane hetuḥ',
        },
        anvaya: {
          dev: 'अत्रान्तरे फलहस्तः गृहस्वामी समागतः । शुकी पलायिता । गृहस्वामी इमं शुकं फलेन रुचिरेण अन्नेन च पोषयिष्यति, तं भाषणं च शिक्षयिष्यति । शिक्ष्यमाणाः शुकाः मनुष्याः इव व्यक्तां वाचम् उदीरयन्ति । ते वेदमन्त्रान् अपि पठन्ति । अयम् एव शुकानां बन्धने हेतुः [अस्ति] ।',
          iast: 'atrāntare phalahastaḥ gṛhasvāmī samāgataḥ | śukī palāyitā | gṛhasvāmī imaṁ śukaṁ phalena rucireṇa annena ca poṣayiṣyati, taṁ bhāṣaṇaṁ ca śikṣayiṣyati | śikṣyamāṇāḥ śukāḥ manuṣyāḥ iva vyaktāṁ vācam udīrayanti | te vedamantrān api paṭhanti | ayam eva śukānāṁ bandhane hetuḥ [asti] |',
        },
        literal_meaning: {
          en: 'Meanwhile, the householder arrived with fruit in his hand. The mother parrot flew away. The householder will nourish this parrot with fruit and tasty food, and will teach him speech. When trained, parrots utter articulate speech just like humans. They even recite Vedic mantras! This very gift is the reason parrots are kept in captivity.',
          dev: 'एतस्मिन् समये हस्ते फलं गृहीत्वा गृहपतिः आगतः । शुकी उड्डीय गता । गृहस्वामी एनं शुकं फलैः स्वादुना भोजनेन च वर्धयिष्यति, तं वाक्प्रयोगं च पाठयिष्यति । उपदिश्यमानाः शुकाः मानवाः इव स्पष्टां वाणीं वदन्ति । ते वेदमन्त्रानपि उच्चारयन्ति । एतदेव शुकानां पञ्जरबन्धने कारणम् ।',
          hi: 'इसी बीच घर का स्वामी हाथ में फल लिए आ पहुँचा । शुकी उड़ गई । गृहस्वामी इस तोते को फल और स्वादिष्ट अन्न से पालेगा, और उसे बोलना सिखाएगा । सिखाए जाने पर तोते मनुष्यों के समान स्पष्ट वाणी बोलते हैं । वे वेदमंत्र भी पढ़ते हैं । यही तोतों के बंधन (पिंजरे में रखे जाने) का कारण है ।',
          kn: 'ಇಷ್ಟರಲ್ಲಿ ಮನೆಯ ಯಜಮಾನನು ಕೈಯಲ್ಲಿ ಹಣ್ಣನ್ನು ಹಿಡಿದು ಬಂದನು. ತಾಯಿ ಗಿಳಿಯು ಹಾರಿಹೋಯಿತು. ಯಜಮಾನನು ಈ ಗಿಳಿಯನ್ನು ಹಣ್ಣು ಮತ್ತು ರುಚಿಕರವಾದ ಆಹಾರದಿಂದ ಸಾಕುತ್ತಾನೆ, ಹಾಗೂ ಅದಕ್ಕೆ ಮಾತನ್ನು ಕಲಿಸುತ್ತಾನೆ. ತರಬೇತಿ ಪಡೆದ ಗಿಳಿಗಳು ಮನುಷ್ಯರಂತೆಯೇ ಸ್ಪಷ್ಟವಾದ ಮಾತನ್ನು ನುಡಿಯುತ್ತವೆ. ಅವು ವೇದಮಂತ್ರಗಳನ್ನೂ ಪಠಿಸುತ್ತವೆ. ಇದೇ ಗಿಳಿಗಳನ್ನು ಪಂಜರದಲ್ಲಿ ಬಂಧಿಸಲು ಕಾರಣವಾಗಿದೆ.',
        },
        words: [
          { dev: 'अत्रान्तरे', iast: 'atrāntare', category: 'avyaya', artha: { en: 'meanwhile / in the meantime', dev: 'एतस्मिन् समये', hi: 'इसी बीच', kn: 'ಇಷ್ಟರಲ್ಲಿ' }, context: { en: 'अत्र + अन्तरे (Savarṇa-dīrgha) — idiomatic narrative connector.', kn: 'ಅತ್ರ + ಅಂತರೇ (ಸವರ್ಣದೀರ್ಘ).' } },
          { dev: 'फलहस्तः', iast: 'phalahastaḥ', category: 'subanta', stem_or_dhatu: { en: 'फलहस्त (a.) — having fruit in hand', kn: 'ಫಲಹಸ್ತ (ವಿ.) — ಕೈಯಲ್ಲಿ ಹಣ್ಣು ಹಿಡಿದ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', samasa_ref: 'फलहस्तः', artha: { en: 'with fruit in hand', dev: 'फलं हस्ते यस्य सः', hi: 'हाथ में फल लिए हुए', kn: 'ಕೈಯಲ್ಲಿ ಹಣ್ಣು ಹಿಡಿದು' }, context: { en: 'Vyadhikaraṇa Bahuvrīhi: फलं हस्ते यस्य सः.', kn: 'ವ್ಯಧಿಕರಣ ಬಹುವ್ರೀಹಿ: ಫಲಂ ಹಸ್ತೇ ಯಸ್ಯ ಸಃ.' } },
          { dev: 'समागतः', iast: 'samāgataḥ', category: 'subanta', subcategory: { en: 'Past Participle (Kta)', kn: 'ಭೂತಕೃದಂತ (ಕ್ತ)' }, upasarga: 'सम् + आ', stem_or_dhatu: { en: 'गम् + क्त — arrived', kn: 'ಗಮ್ + ಕ್ತ — ಬಂದನು' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', pratyaya: { en: 'क्त', kn: 'ಕ್ತ' }, artha: { en: 'arrived / came up', dev: 'प्राप्तः', hi: 'आ गया', kn: 'ಬಂದನು' }, context: { en: 'Two combined upasargas: सम् + आ + गम् (illustrating Grammar Note 3!).', kn: 'ಎರಡು ಉಪಸರ್ಗಗಳ ಸಂಯೋಗ: ಸಮ್ + ಆ + ಗಮ್!' } },
          { dev: 'पोषयिष्यति', iast: 'poṣayiṣyati', category: 'tinganta', stem_or_dhatu: { en: 'पुष् + णिच् — to nourish / feed', kn: 'ಪುಷ್ + ಣಿಚ್ — ಪೋಷಿಸು / ಸಾಕು' }, gana: { en: '1st/4th + णिच् (Causal)', kn: 'ಣಿಜಂತ' }, lakara: { en: 'लृट् (Future)', kn: 'ಲೃಟ್ (ಭವಿಷ್ಯತ್ಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'एकवचनम् (Sg)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'will nourish / rear', dev: 'पालयिष्यति', hi: 'पालेगा / पोषण करेगा', kn: 'ಸಾಕುತ್ತಾನೆ / ಪೋಷಿಸುತ್ತಾನೆ' }, context: { en: 'Causal future (पुष् + णिच् + स्यति).', kn: 'ಣಿಜಂತ ಭವಿಷ್ಯತ್ಕಾಲ.' } },
          { dev: 'शिक्षयिष्यति', iast: 'śikṣayiṣyati', category: 'tinganta', stem_or_dhatu: { en: 'शिक्ष् + णिच् — to teach / train', kn: 'ಶಿಕ್ಷ್ + ಣಿಚ್ — ಕಲಿಸು' }, gana: { en: '1st + णिच् (Causal)', kn: 'ಣಿಜಂತ' }, lakara: { en: 'लृट् (Future)', kn: 'ಲೃಟ್ (ಭವಿಷ್ಯತ್ಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'एकवचनम् (Sg)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'will teach', dev: 'पाठयिष्यति', hi: 'सिखाएगा', kn: 'ಕಲಿಸುತ್ತಾನೆ' }, context: { en: 'Double-object causal verb: governs both तम् ("him") and भाषणम् ("speech") in 2nd case!', kn: 'ದ್ವಿಕರ್ಮಕ ಣಿಜಂತ: ತಮ್ ಮತ್ತು ಭಾಷಣಮ್ ಎರಡೂ ದ್ವಿತೀಯಾ ವಿಭಕ್ತಿಯಲ್ಲಿವೆ!' } },
          { dev: 'शिक्ष्यमाणाः', iast: 'śikṣyamāṇāḥ', category: 'subanta', subcategory: { en: 'Present Passive Participle (Śānac)', kn: 'ಕರ್ಮಣಿ ವರ್ತಮಾನ ಕೃದಂತ (ಶಾನಚ್)' }, stem_or_dhatu: { en: 'शिक्ष् + णिच् + यक् + शानच् — being taught', kn: 'ಶಿಕ್ಷ್ + ಯಕ್ + ಶಾನಚ್ — ಕಲಿಸಲ್ಪಡುತ್ತಿರುವ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'बहुवचनम् (Pl)', pratyaya: { en: 'यक् + शानच्', kn: 'ಯಕ್ + ಶಾನಚ್' }, artha: { en: 'being trained / taught', dev: 'पाठ्यमानाः', hi: 'सिखाए जाने पर', kn: 'ತರಬೇತಿ ಪಡೆಯುತ್ತಿರುವ' }, context: { en: 'Passive present participle modifying शुकाः.', kn: 'ಶುಕಾಃ ಪದದ ಕರ್ಮಣಿ ವರ್ತಮಾನ ಕೃದಂತ.' } },
          { dev: 'वाचम्', iast: 'vācam', category: 'subanta', stem_or_dhatu: { en: 'वाच् (f.) — speech / voice', kn: 'ವಾಚ್ (ಸ್ತ್ರೀ.) — ಮಾತು / ವಾಣಿ' }, linga: 'स्त्रीलिङ्गम् (Fem)', vibhakti: 'द्वितीया (2nd · Acc)', vacana: 'एकवचनम् (Sg)', karaka: { en: 'Karma (Object of उदीरयन्ति)', kn: 'ಕರ್ಮ' }, artha: { en: 'speech / words', dev: 'वाणीम्', hi: 'वाणी को', kn: 'ಮಾತನ್ನು' }, context: { en: 'Consonant-stem feminine accusative singular (वाक् → वाचम्).', kn: 'ಚಕಾರಾಂತ ಸ್ತ್ರೀಲಿಂಗ ದ್ವಿತೀಯಾ ಏಕವಚನ.' } },
          { dev: 'उदीरयन्ति', iast: 'udīrayanti', category: 'tinganta', upasarga: 'उद्', stem_or_dhatu: { en: 'ईर् (10P / causal) — to utter / speak forth', kn: 'ಈರ್ — ನುಡಿ / ಉಚ್ಚರಿಸು' }, gana: { en: '10th (Curādi)', kn: '೧೦ನೇ (ಚುರಾದಿ)' }, lakara: { en: 'लट् (Present)', kn: 'ಲಟ್ (ವರ್ತಮಾನಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'बहुवचनम् (Pl)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'utter / speak forth', dev: 'उच्चारयन्ति', hi: 'उच्चारण करते हैं / बोलते हैं', kn: 'ನುಡಿಯುತ್ತವೆ' }, context: { en: 'उद् + ईरयन्ति = उदीरयन्ति.', kn: 'ಉದ್ + ಈರಯಂತಿ = ಉದೀರಯಂತಿ.' } },
          { dev: 'हेतुः', iast: 'hetuḥ', category: 'subanta', stem_or_dhatu: { en: 'हेतु (m.) — cause / reason', kn: 'ಹೇತು (ಪುಂ.) — ಕಾರಣ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', artha: { en: 'reason / cause', dev: 'कारणम्', hi: 'कारण', kn: 'ಕಾರಣವು' }, context: { en: 'u-stem masculine nominative singular.', kn: 'ಉಕಾರಾಂತ ಪುಂಲಿಂಗ ಪ್ರಥಮಾ.' } },
        ],
        sandhis: [
          { joined_dev: 'रुचिरेणान्नेन', joined_iast: 'rucireṇānnena', split_dev: 'रुचिरेण + अन्नेन', split_iast: 'rucireṇa + annena', group: 'स्वरसन्धिः (Vowel)', type: { en: 'Savarṇa-dīrgha Sandhi (अ + अ → आ)', kn: 'ಸವರ್ಣದೀರ್ಘ ಸಂಧಿ' }, sutra: { en: 'अकः सवर्णे दीर्घः (6.1.101)', kn: 'ಅಕಃ ಸವರ್ಣೇ ದೀರ್ಘಃ' }, rule: { en: 'अ + अ → आ.', kn: 'ಅ + ಅ → ಆ.' } },
          { joined_dev: 'शुका मनुष्या इव', joined_iast: 'śukā manuṣyā iva', split_dev: 'शुकाः + मनुष्याः + इव', split_iast: 'śukāḥ + manuṣyāḥ + iva', group: 'विसर्गसन्धिः (Visarga)', type: { en: 'Visarga-lopa (आः before voiced/vowel drops ः)', kn: 'ವಿಸರ್ಗಲೋಪ ಸಂಧಿ' }, sutra: { en: 'भोभगोअघोअपूर्वस्य योऽशि (8.3.17) + हलि सर्वेषाम् / लोपः शाकल्यस्य', kn: 'ಲೋಪಃ ಶಾಕಲ್ಯಸ್ಯ / ಹಲಿ ಸರ್ವೇಷಾಮ್' }, rule: { en: 'Visarga after आ drops before voiced म् and vowel इ.', kn: 'ಆಕಾರದ ನಂತರದ ವಿಸರ್ಗವು ಮೃದು ವ್ಯಂಜನ ಮತ್ತು ಸ್ವರದ ಮುಂದೆ ಲೋಪವಾಗುತ್ತದೆ.' } },
        ],
        samasas: [
          { compound_dev: 'फलहस्तः', compound_iast: 'phalahastaḥ', vigraha_dev: 'फलं हस्ते यस्य सः', vigraha_iast: 'phalaṁ haste yasya saḥ', type: { en: 'Bahuvrīhi (Possessive)', kn: 'ಬಹುವ್ರೀಹಿ ಸಮಾಸ' }, meaning: { en: 'holding fruit in hand', kn: 'ಕೈಯಲ್ಲಿ ಹಣ್ಣು ಹಿಡಿದವನು' } },
          { compound_dev: 'वेदमन्त्रान्', compound_iast: 'vedamantrān', vigraha_dev: 'वेदानां मन्त्राः, तान्', vigraha_iast: 'vedānāṁ mantrāḥ, tān', type: { en: 'Ṣaṣṭhī Tatpuruṣa', kn: 'ಷಷ್ಠೀ ತತ್ಪುರುಷ' }, meaning: { en: 'Vedic mantras', kn: 'ವೇದಮಂತ್ರಗಳನ್ನು' } },
        ],
        highlights: [
          { en: 'Double-prefix verb समागतः (सम् + आ + गम्) directly foreshadows Grammar Note (3) on combining multiple Upasargas!', kn: 'ಎರಡು ಉಪಸರ್ಗಗಳ ಪ್ರಯೋಗ «ಸಮಾಗತಃ» (ಸಮ್ + ಆ + ಗಮ್) — ವ್ಯಾಕರಣ ಟಿಪ್ಪಣಿ (೩) ನೋಡಿ!' },
        ],
      },
      {
        key: '16.8',
        para: 5,
        dev: 'शुकानां रूपमपि रमणीयम् । तेषां पक्षौ हरितौ, चञ्च्वश्चरणाश्च लोहिताः । केचन शुकाश्चित्रवर्णाः । तेऽतीव रमणीयाः ॥',
        iast: 'śukānāṁ rūpam api ramaṇīyam | teṣāṁ pakṣau haritau, cañcvaś caraṇāś ca lohitāḥ | kecana śukāś citravarṇāḥ | te\'tīva ramaṇīyāḥ ||',
        padaccheda: {
          dev: 'शुकानाम् रूपम् अपि रमणीयम् तेषाम् पक्षौ हरितौ चञ्च्वः चरणाः च लोहिताः केचन शुकाः चित्रवर्णाः ते अतीव रमणीयाः',
          iast: 'śukānām rūpam api ramaṇīyam teṣām pakṣau haritau cañcvaḥ caraṇāḥ ca lohitāḥ kecana śukāḥ citravarṇāḥ te atīva ramaṇīyāḥ',
        },
        anvaya: {
          dev: 'शुकानां रूपम् अपि रमणीयम् [अस्ति] । तेषां पक्षौ हरितौ [स्तः], चञ्च्वः चरणाः च लोहिताः [सन्ति] । केचन शुकाः चित्रवर्णाः [सन्ति] । ते अतीव रमणीयाः [सन्ति] ।',
          iast: 'śukānāṁ rūpam api ramaṇīyam [asti] | teṣāṁ pakṣau haritau [staḥ], cañcvaḥ caraṇāḥ ca lohitāḥ [santi] | kecana śukāḥ citravarṇāḥ [santi] | te atīva ramaṇīyāḥ [santi] |',
        },
        literal_meaning: {
          en: 'The appearance of parrots too is lovely. Their two wings are green, and their beaks and feet are red. Some parrots are multi-coloured. They are exceedingly beautiful.',
          dev: 'शुकानाम् आकृतिः अपि सुन्दरी अस्ति । तेषां द्वौ पक्षौ हरितवर्णौ, चञ्च्वः पादाश्च रक्तवर्णाः भवन्ति । केचित् शुकाः नानावर्णाः सन्ति । ते अत्यन्तं सुन्दराः भवन्ति ।',
          hi: 'तोतों का रूप भी अत्यंत सुंदर होता है । उनके दोनों पंख हरे, तथा चोंच और पैर लाल होते हैं । कुछ तोते रंग-बिरंगे होते हैं । वे अत्यंत रमणीय होते हैं ।',
          kn: 'ಗಿಳಿಗಳ ರೂಪವೂ ರಮಣೀಯವಾಗಿದೆ. ಅವುಗಳ ಎರಡು ರೆಕ್ಕೆಗಳು ಹಸಿರಾಗಿವೆ, ಕೊಕ್ಕು ಮತ್ತು ಕಾಲುಗಳು ಕೆಂಪಾಗಿವೆ. ಕೆಲವು ಗಿಳಿಗಳು ಬಣ್ಣಬಣ್ಣದವಾಗಿವೆ. ಅವು ಅತ್ಯಂತ ಸುಂದರವಾಗಿವೆ.',
        },
        words: [
          { dev: 'रमणीयम्', iast: 'ramaṇīyam', category: 'subanta', stem_or_dhatu: { en: 'रमणीय (a.) ← रम् + अनीयर् — delightful / lovely', kn: 'ರಮಣೀಯ (ವಿ.) — ಸುಂದರವಾದ' }, linga: 'नपुंसकलिङ्गम् (Neut)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', pratyaya: { en: 'अनीयर् (with णत्व after र्)', kn: 'ಅನೀಯರ್ (ಣತ್ವ)' }, artha: { en: 'lovely / charming', dev: 'सुन्दरम्', hi: 'रमणीय / सुंदर', kn: 'ಸುಂದರವಾದ' }, context: { en: 'Agrees with neuter रूपम्; compare masculine plural रमणीयाः at the end of the paragraph!', kn: 'ನಪುಂಸಕಲಿಂಗ ರೂಪಮ್‌ಗೆ ರಮಣೀಯಮ್; ಪುಂಲಿಂಗ ಬಹುವಚನ ತೇ‌ಗೆ ರಮಣೀಯಾಃ!' } },
          { dev: 'पक्षौ', iast: 'pakṣau', category: 'subanta', stem_or_dhatu: { en: 'पक्ष (m.) — wing', kn: 'ಪಕ್ಷ (ಪುಂ.) — ರೆಕ್ಕೆ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'द्विवचनम् (Du)', artha: { en: 'two wings', dev: 'पत्त्रद्वयम्', hi: 'दोनों पंख', kn: 'ಎರಡು ರೆಕ್ಕೆಗಳು' }, context: { en: 'Dual number (पक्षौ हरितौ) because each bird has a pair of wings.', kn: 'ಪ್ರತಿಯೊಂದು ಪಕ್ಷಿಗೂ ಎರಡು ರೆಕ್ಕೆಗಳಿರುವುದರಿಂದ ದ್ವಿವಚನ (ಪಕ್ಷೌ ಹರಿತೌ).' } },
          { dev: 'हरितौ', iast: 'haritau', category: 'subanta', stem_or_dhatu: { en: 'हरित (a.) — green', kn: 'ಹರಿತ (ವಿ.) — ಹಸಿರು' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'द्विवचनम् (Du)', artha: { en: 'green (dual)', dev: 'हरितवर्णौ', hi: 'हरे (दोनों)', kn: 'ಹಸಿರಾದ (ಎರಡು)' }, context: { en: 'Dual adjective matching पक्षौ.', kn: 'ಪಕ್ಷೌ ದ್ವಿವಚನಕ್ಕೆ ಹೊಂದುವ ವಿಶೇಷಣ.' } },
          { dev: 'चञ्च्वः', iast: 'cañcvaḥ', category: 'subanta', stem_or_dhatu: { en: 'चञ्चु (f.) — beak', kn: 'ಚಂಚು (ಸ್ತ್ರೀ.) — ಕೊಕ್ಕು' }, linga: 'स्त्रीलिङ्गम् (Fem)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'बहुवचनम् (Pl)', artha: { en: 'beaks', dev: 'चञ्च्वः', hi: 'चोंचें', kn: 'ಕೊಕ್ಕುಗಳು' }, context: { en: 'Feminine u-stem (like धेनु → धेन्वः / धेनवः; चञ्चु → चञ्च्वः). With चरणाः → चञ्च्वश्चरणाः.', kn: 'ಉಕಾರಾಂತ ಸ್ತ್ರೀಲಿಂಗ ಬಹುವಚನ (ಚಂಚು → ಚಂಚ್ವಃ).' } },
          { dev: 'लोहिताः', iast: 'lohitāḥ', category: 'subanta', stem_or_dhatu: { en: 'लोहित (a.) — red / crimson', kn: 'ಲೋಹಿತ (ವಿ.) — ಕೆಂಪು' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'बहुवचनम् (Pl)', artha: { en: 'red / crimson', dev: 'रक्ताः', hi: 'लाल', kn: 'ಕೆಂಪಾದ' }, context: { en: 'Masculine plural predominates when qualifying mixed feminine (चञ्च्वः) + masculine (चरणाः) nouns.', kn: 'ಸ್ತ್ರೀ+ಪುಂಲಿಂಗ ಸೇರಿರುವಾಗ ಪುಂಲಿಂಗ ಬಹುವಚನ (ಲೋಹಿತಾಃ).' } },
          { dev: 'चित्रवर्णाः', iast: 'citravarṇāḥ', category: 'subanta', stem_or_dhatu: { en: 'चित्रवर्ण (a.) — multi-coloured / variegated', kn: 'ಚಿತ್ರವರ್ಣ (ವಿ.) — ಬಣ್ಣಬಣ್ಣದ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'बहुवचनम् (Pl)', samasa_ref: 'चित्रवर्णाः', artha: { en: 'multi-coloured / variegated', dev: 'नानावर्णाः', hi: 'रंग-बिरंगे', kn: 'ಬಣ್ಣಬಣ್ಣದ' }, context: { en: 'Bahuvrīhi: चित्रः वर्णः येषां ते.', kn: 'ಬಹುವ್ರೀಹಿ ಸಮಾಸ.' } },
          { dev: 'अतीव', iast: 'atīva', category: 'avyaya', artha: { en: 'exceedingly / very', dev: 'अत्यन्तम्', hi: 'अत्यंत', kn: 'ಅತ್ಯಂತ' }, context: { en: 'अति + इव = अतीव. Joins with ते → तेऽतीव by Pūrvarūpa Sandhi (Lesson 16 exercise!).', kn: 'ಅತಿ + ಇವ = ಅತೀವ. ತೇ + ಅತೀವ = ತೇಽತೀವ (ಪೂರ್ವರೂಪ ಸಂಧಿ!).' } },
        ],
        sandhis: [
          { joined_dev: 'चञ्च्वश्चरणाश्च', joined_iast: 'cañcvaś caraṇāś ca', split_dev: 'चञ्च्वः + चरणाः + च', split_iast: 'cañcvaḥ + caraṇāḥ + ca', group: 'विसर्गसन्धिः (Visarga)', type: { en: 'Visarga Satva + Ścutva (ः + च् → श्च्)', kn: 'ವಿಸರ್ಗ ಶ್ಚುತ್ವ ಸಂಧಿ' }, sutra: { en: 'विसर्जनीयस्य सः + स्तोः श्चुना श्चुः', kn: 'ವಿಸರ್ಜನೀಯಸ್ಯ ಸಃ + ಸ್ತೋಃ ಶ್ಚುನಾ ಶ್ಚುಃ' }, rule: { en: 'Visarga before च् becomes श् in both junctions.', kn: 'ಚ್ ಮುಂದೆ ವಿಸರ್ಗ ಶ್ ಆಗುತ್ತದೆ.' } },
          { joined_dev: 'तेऽतीव', joined_iast: 'te\'tīva', split_dev: 'ते + अतीव', split_iast: 'te + atīva', group: 'स्वरसन्धिः (Vowel)', type: { en: 'Pūrvarūpa Sandhi (ए + अ → एऽ)', kn: 'ಪೂರ್ವರೂಪ (ಅವಗ್ರಹ) ಸಂಧಿ' }, sutra: { en: 'एङः पदान्तादति (6.1.109)', kn: 'ಏಙಃ ಪದಾಂತಾದತಿ (೬.೧.೧೦೯)' }, rule: { en: 'Featured in Lesson 16 Grammar Note (2): initial अ after word-final ए/ओ merges into it with avagraha ऽ.', kn: 'ಪಾಠ ೧೬ ವ್ಯಾಕರಣ (೨): ಪದಾಂತ ಏ/ಓ ನಂತರದ ಅಕಾರ ಲೋಪವಾಗಿ ಅವಗ್ರಹ ಬರುತ್ತದೆ.' } },
        ],
        samasas: [
          { compound_dev: 'चित्रवर्णाः', compound_iast: 'citravarṇāḥ', vigraha_dev: 'चित्रः वर्णः येषां ते', vigraha_iast: 'citraḥ varṇaḥ yeṣāṁ te', type: { en: 'Bahuvrīhi (Possessive)', kn: 'ಬಹುವ್ರೀಹಿ ಸಮಾಸ' }, meaning: { en: 'those of variegated colours', kn: 'ಬಣ್ಣಬಣ್ಣದವುಗಳು' } },
        ],
        highlights: [
          { en: 'All 3 numbers in one crisp paragraph: Singular (रूपं रमणीयम्), Dual (पक्षौ हरितौ), and Plural (शुकाः चित्रवर्णाः)!', kn: 'ಒಂದೇ ಪ್ಯಾರಾದಲ್ಲಿ ಮೂರೂ ವಚನಗಳು: ಏಕವಚನ (ರೂಪಂ ರಮಣೀಯಮ್), ದ್ವಿವಚನ (ಪಕ್ಷೌ ಹರಿತೌ), ಬಹುವಚನ (ಶುಕಾಃ ಚಿತ್ರವರ್ಣಾಃ)!' },
        ],
      },
    ],
    questions: [
      { q: '१. शुकस्य माता कुत्र स्थिता ?', a: 'शुकस्य माता पञ्जरात् बहिः शाखायां स्थिता ।', en: 'Where is the parrot\'s mother perched? — On a branch outside the cage.' },
      { q: '२. सा पञ्जरस्थं शुकं किं वदति ?', a: '«वत्स ! उक्तं खलु मया न त्वया कोटरान्निर्गन्तव्यम्, कोऽपि त्वां गृह्णीयात् इति । मम वाक्यमनादृत्य क्रीडितुं कुसुमलतां गतस्त्वम् । यथा मया कथितं तथैव संवृत्तम्» इति सा तं वदति ।', en: 'What does she say to the caged parrot? — That she had warned him not to leave the tree-hollow, yet he ignored her and was caught.' },
      { q: '३. शुकः तां किमाह ?', a: '«अम्ब ! मातुर्वाक्यम् अनुल्लङ्घनीयमिति जानाम्येव । अथापि क्रीडासक्तेन मया चापल्यात् तन्नालोचितम्» इति शुकः तामाह ।', en: 'What does the parrot reply? — That he knows a mother\'s word must never be broken, yet out of playful rashness he failed to heed it.' },
      { q: '४. शुकस्य पञ्जरात् मुक्तिः कुतो न भवेत् ?', a: 'पञ्जरस्य शलाकाः दृढतराः निबिडतराश्च सन्ति, गृहस्वामी च जागरूकः भविष्यति — अतः शुकस्य पञ्जरात् मुक्तिः न भवेत् ।', en: 'Why might the parrot not be freed? — Because the cage bars are very strong and close-set, and the householder will stay watchful.' },
      { q: '५. कुत्रान्तरे गृहस्वामी समागतः ?', a: 'शुकस्य तस्य मातुश्च संवादान्तरे गृहस्वामी फलहस्तः समागतः ।', en: 'In the midst of what did the householder arrive? — In the middle of the conversation between the parrot and his mother, carrying fruit.' },
      { q: '६. गृहस्वामी किं करिष्यति ?', a: 'गृहस्वामी शुकं फलेन रुचिरेणान्नेन च पोषयिष्यति, भाषणं च तं शिक्षयिष्यति ।', en: 'What will the householder do? — He will feed the parrot fruit and tasty food, and teach him to speak.' },
      { q: '७. कः शुकानां बन्धने हेतुः ?', a: 'शिक्ष्यमाणाः शुकाः मनुष्या इव व्यक्तां वाचमुदीरयन्ति वेदमन्त्रानपि पठन्ति — अयमेव शुकानां बन्धने हेतुः ।', en: 'What is the reason parrots are caged? — When taught, they speak clearly like humans and even recite Vedic mantras.' },
      { q: '८. केऽतीव रमणीयाः शुकाः ?', a: 'चित्रवर्णाः शुकाः अतीव रमणीयाः ।', en: 'Which parrots are exceedingly lovely? — The multi-coloured parrots.' },
      { q: '९. अनया कथया कः उपदेशः गृह्यते ?', a: 'मातुः पित्रोश्च हितवाक्यं सर्वदा पालनीयम्, कदापि न उल्लङ्घनीयम् — इति उपदेशः अनया कथया गृह्यते ।', en: 'What moral is learnt from this story? — One must always obey the wise counsel of one\'s mother and elders and never disregard it.' },
    ],
    grammarNotes: [
      {
        title: { en: '2) सन्धत्त (Combine — Pūrvarūpa / Avagraha Sandhi)', dev: '२) सन्धत्त — पूर्वरूपसन्धिः (एङः पदान्तादति)', hi: '२) संधि करें — पूर्वरूप (अवग्रह) संधि', kn: '೨) ಸಂಧಿಸಿರಿ — ಪೂರ್ವರೂಪ (ಅವಗ್ರಹ) ಸಂಧಿ' },
        explanation: {
          en: 'Combine the following words using Pūrvarūpa Sandhi (Pāṇini 6.1.109): when a word ending in ए or ओ is followed by short अ, the अ merges into the preceding vowel and is marked with an avagraha (ऽ).',
          dev: 'पदान्ते ए/ओ-कारात् परस्य ह्रस्वाकारस्य पूर्वरूपं (अवग्रहः ऽ) भवति —',
          hi: 'पदांत ए या ओ के बाद ह्रस्व अ आने पर अ का लोप होकर अवग्रह (ऽ) चिह्न लगता है —',
          kn: 'ಪದಾಂತ ಏ ಅಥವಾ ಓ ನಂತರ ಹ್ರಸ್ವ ಅ ಬಂದಾಗ ಅಕಾರವು ಪೂರ್ವರೂಪವಾಗಿ ಅವಗ್ರಹ (ಽ) ಬರುತ್ತದೆ —',
        },
        examples: [
          { left: 'वने + अवसत्', right: 'वनेऽवसत्', gloss: { en: 'dwelt in the forest', dev: 'वने न्यवसत्', hi: 'वन में रहता था', kn: 'ಕಾಡಿನಲ್ಲಿ ವಾಸಿಸುತ್ತಿದ್ದನು' } },
          { left: 'हरे + अव', right: 'हरेऽव', gloss: { en: 'O Hari, protect!', dev: 'हे हरे, रक्ष !', hi: 'हे हरि, रक्षा करो!', kn: 'ಹೇ ಹರಿಯೇ, ರಕ್ಷಿಸು!' } },
          { left: 'गुरो + अध्यापय', right: 'गुरोऽध्यापय', gloss: { en: 'O Guru, teach!', dev: 'हे गुरो, पाठय !', hi: 'हे गुरु, पढ़ाइए!', kn: 'ಹೇ ಗುರುವೇ, ಕಲಿಸಿರಿ!' } },
          { left: 'ते + अवदन्', right: 'तेऽवदन्', gloss: { en: 'they spoke', dev: 'ते उक्तवन्तः', hi: 'वे बोले', kn: 'ಅವರು ಹೇಳಿದರು' } },
          { left: 'ते + अतीव', right: 'तेऽतीव', gloss: { en: 'they are exceedingly (Lesson 16.8)', dev: 'ते अत्यन्तम् (पाठः १६.८)', hi: 'वे अत्यंत (पाठ १६.८)', kn: 'ಅವು ಅತ್ಯಂತ (ಪಾಠ ೧೬.೮)' } },
          { left: 'कः + अपि', right: 'कोऽपि', gloss: { en: 'someone — Visarga Utva + Pūrvarūpa (Lesson 16.3)', dev: 'कश्चित् — उत्व + पूर्वरूपम् (पाठः १६.३)', hi: 'कोई — विसर्ग उत्व + पूर्वरूप (पाठ १६.३)', kn: 'ಯಾರಾದರೂ — ವಿಸರ್ಗ ಉತ್ವ + ಪೂರ್ವರೂಪ (ಪಾಠ ೧೬.೩)' } },
        ],
      },
      {
        title: { en: '3) The 22 Upasargas (Verb Prefixes) & Multi-Prefix Combinations', dev: '३) द्वाविंशतिः उपसर्गाः (धातुभिः सह प्रयोगः)', hi: '३) २२ उपसर्ग एवं संयुक्त उपसर्ग प्रयोग', kn: '೩) ೨೨ ಉಪಸರ್ಗಗಳು ಮತ್ತು ಸಂಯುಕ್ತ ಉಪಸರ್ಗಗಳು' },
        explanation: {
          en: 'The 22 Pāṇinian Upasargas (Prādayaḥ) prefixed to verbal roots are: प्र, परा, अप, सम्, अनु, अव, निस्, निर्, दुस्, दुर्, वि, आ, नि, अधि, अपि, अति, सु, उत्, अभि, प्रति, परि, उप (K. L. V. Sastri groups निस्-निर् and दुस्-दुर् as 20). Two or more Upasargas can also stack together before a single root!',
          dev: 'धातुभ्यः पूर्वं प्रयुज्यमानाः २२ उपसर्गाः (प्रादयः) — प्र, परा, अप, सम्, अनु, अव, निस्, निर्, दुस्, दुर्, वि, आ, नि, अधि, अपि, अति, सु, उत्, अभि, प्रति, परि, उप । द्वौ बहवो वा उपसर्गाः मिलित्वा अपि प्रयुज्यन्ते ।',
          hi: 'धातुओं से पूर्व प्रयुक्त होने वाले २२ पाणिनीय उपसर्ग: प्र, परा, अप, सम्, अनु, अव, निस्, निर्, दुस्, दुर्, वि, आ, नि, अधि, अपि, अति, सु, उत्, अभि, प्रति, परि, उप । दो या अधिक उपसर्ग एक साथ भी जुड़ सकते हैं ।',
          kn: 'ಧಾತುಗಳ ಹಿಂದೆ ಸೇರುವ ೨೨ ಪಾಣಿನೀಯ ಉಪಸರ್ಗಗಳು: ಪ್ರ, ಪರಾ, ಅಪ, ಸಮ್, ಅನು, ಅವ, ನಿಸ್, ನಿರ್, ದುಸ್, ದುರ್, ವಿ, ಆ, ನಿ, ಅಧಿ, ಅಪಿ, ಅತಿ, ಸು, ಉತ್, ಅಭಿ, ಪ್ರತಿ, ಪರಿ, ಉಪ. ಎರಡು ಅಥವಾ ಹೆಚ್ಚು ಉಪಸರ್ಗಗಳು ಒಟ್ಟಿಗೂ ಸೇರಬಹುದು.',
        },
        examples: [
          { left: 'वि + अप + दिश्', leftNote: { en: '2 upasargas', dev: '२ उपसर्गौ', hi: '२ उपसर्ग', kn: '೨ ಉಪಸರ್ಗಗಳು' }, right: 'व्यपदिशति', gloss: { en: 'names / designates', dev: 'नाम्ना निर्दिशति', hi: 'नाम देता है / बतलाता है', kn: 'ಹೆಸರಿಸುತ್ತಾನೆ / ಸೂಚಿಸುತ್ತಾನೆ' } },
          { left: 'सम् + अभि + आ + वर्तते', leftNote: { en: '3 upasargas', dev: '३ उपसर्गाः', hi: '३ उपसर्ग', kn: '೩ ಉಪಸರ್ಗಗಳು' }, right: 'समभ्यावर्तते', gloss: { en: 'returns / turns fully toward', dev: 'सम्यक् प्रत्यागच्छति', hi: 'पूरी तरह लौटता है', kn: 'ಸಂಪೂರ್ಣವಾಗಿ ಹಿಂದಿರುಗುತ್ತದೆ' } },
          { left: 'सम् + आ + गतः', leftNote: { en: 'Lesson 16.7 · 2 upasargas', dev: 'पाठः १६.७ · २ उपसर्गौ', hi: 'पाठ १६.७ · २ उपसर्ग', kn: 'ಪಾಠ ೧೬.೭ · ೨ ಉಪಸರ್ಗಗಳು' }, right: 'समागतः', gloss: { en: 'arrived', dev: 'सम्यक् आगतः', hi: 'आ पहुँचा', kn: 'ಬಂದು ಸೇರಿದನು' } },
          { left: 'निर् + गन्तव्यम्', leftNote: { en: 'Lesson 16.3 · 1 upasarga', dev: 'पाठः १६.३ · १ उपसर्गः', hi: 'पाठ १६.३ · १ उपसर्ग', kn: 'ಪಾಠ ೧೬.೩ · ೧ ಉಪಸರ್ಗ' }, right: 'निर्गन्तव्यम्', gloss: { en: 'should go out', dev: 'बहिः गन्तव्यम्', hi: 'बाहर निकलना चाहिए', kn: 'ಹೊರಹೋಗಬೇಕು' } },
          { left: 'परा + अयेथाः', leftNote: { en: 'Lesson 16.6 · परा → पला', dev: 'पाठः १६.६ · परा → पला', hi: 'पाठ १६.६ · परा → पला', kn: 'ಪಾಠ ೧೬.೬ · ಪರಾ → ಪಲಾ' }, right: 'पलायेथाः', gloss: { en: 'you should flee', dev: 'अपाद्रेः / पलायनं कुर्याः', hi: 'भाग जाओ', kn: 'ಓಡಿಹೋಗಬೇಕು' } },
        ],
      },
    ],
    synonyms: [
      { head: 'लता (५ · Creeper)', en: '5 Synonyms of Creeper (Amarakośa)', verse: 'लता प्रतानिनी वीरुत् वल्ली तु व्रततिर्लता ॥', list: ['लता', 'प्रतानिनी', 'वीरुत्', 'वल्ली', 'व्रततिः'] },
    ],
    glossary: [
      { dev: 'कोटर', pos: 'n.', en: 'hollow of a tree', hi: 'पेड़ का कोटर', kn: 'ಮರದ ಪೊಟರೆ' },
      { dev: 'मुक्ति', pos: 'f.', en: 'letting off, release', hi: 'मुक्ति, छुटकारा', kn: 'ಬಿಡುಗಡೆ' },
      { dev: 'शलाका', pos: 'f.', en: 'bar of a cage', hi: 'पिंजरे की सलाख', kn: 'ಪಂಜರದ ಸರಳು' },
      { dev: 'निबिड', pos: 'a.', en: 'dense, thick', hi: 'घना, सघन', kn: 'ಒತ್ತಾದ, ದಟ್ಟವಾದ' },
      { dev: 'जागरूक', pos: 'a. m.', en: 'wakeful, i.e., careful', hi: 'चौकन्ना, सावधान', kn: 'ಎಚ್ಚರದಿಂದಿರುವ' },
      { dev: 'पक्ष', pos: 'm.', en: 'wing', hi: 'पंख', kn: 'ರೆಕ್ಕೆ' },
    ],
  };
})();
