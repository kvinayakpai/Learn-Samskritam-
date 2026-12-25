/* data/lesson_14.js — Lesson 14: मृगाणां पक्षिणां च समयः (Book pp. 43–45, PDF pp. 47–49)
 * Witty fable of a sly jackal who invents a "universal peace treaty among beasts and birds"
 * to lure a rooster down from a tree—until a tiger approaches and exposes his bluff!
 * Teaches Ayavāyāva Sandhi (with Śākalya's optional य्/व्-lopa), Vidhiliṅ, Mā-yoge Luṅ (मा गमः),
 * Sati Saptamī, directional indeclinables (अग्रतः, पृष्ठतः, परितः, उभयतः), and 5 meanings of समय.
 */
(function () {
  'use strict';
  window.PRATHAMADARSA_LESSONS = window.PRATHAMADARSA_LESSONS || {};

  window.PRATHAMADARSA_LESSONS[14] = {
    id: 14,
    bookPages: '43–45',
    pdfPages: '47–49',
    kind: 'prose',
    illustration: 'assets/lesson_14.png',
    illustrationCaption: {
      en: 'A rooster perched safely on a tree branch, a sly jackal below, and a tiger bounding out of the forest (Book p. 43)',
      dev: 'वृक्षशिखरे स्थितः कुक्कुटः, अधः स्थितो जम्बुकः, दूरतः आगच्छन् व्याघ्रश्च (पृष्ठम् ४३)',
      hi: 'वृक्ष की डाल पर बैठा मुर्गा, नीचे खड़ा सियार और जंगल से आता बाघ (पृष्ठ ४३)',
      kn: 'ಮರದ ಕೊಂಬೆಯ ಮೇಲೆ ಕುಳಿತ ಹುಂಜ, ಕೆಳಗಿರುವ ನರಿ ಮತ್ತು ಕಾಡಿನಿಂದ ಬರುತ್ತಿರುವ ಹುಲಿ (ಪುಟ ೪೩)',
    },
    title: {
      dev: 'मृगाणां पक्षिणां च समयः',
      iast: 'Mṛgāṇāṁ Pakṣiṇāṁ ca Samayaḥ',
      en: 'The Treaty of Beasts and Birds',
      hi: 'पशुओं और पक्षियों की संधि',
      kn: 'ಮೃಗಗಳ ಮತ್ತು ಪಕ್ಷಿಗಳ ಒಪ್ಪಂದ',
    },
    summary: {
      en: 'A sparkling moral fable: a hungry jackal tries to lure a clever rooster down from a tree by claiming that all beasts and birds have signed a universal peace treaty—only to bolt in terror the moment a tiger appears! Showcases five Sanskrit names for Jackal (जम्बुक, वञ्चक, गोमायु, क्रोष्टृ, शृगाल), Vidhiliṅ (Potential mood), Periphrastic Perfect (ईक्षाञ्चक्रे), Mā-yoge Luṅ (मा गमः), Ayavāyāva Sandhi, directional adverbs, and the 5 Amarakośa meanings of समय.',
      dev: 'चतुरस्य कुक्कुटस्य वञ्चकस्य जम्बुकस्य च विनोदमयी कथा — सर्वैः मृगैः पक्षिभिश्च स्नेहसमयः कृतः इति कपटं रचयन् शृगालः व्याघ्रागमनेन स्वयमेव भीतः पलायते । अत्र अयवायावसन्धिः, विधिलिङ्, सति सप्तमी, मा-योगे लुङ् (मा गमः), समयपदस्य पञ्चार्थाश्च शिक्ष्यन्ते ।',
      hi: 'चतुर मुर्गे और धूर्त सियार की रोचक कथा — पशु-पक्षियों की मैत्री-संधि का बहाना बनाने वाला सियार बाघ के आते ही स्वयं भाग खड़ा होता है । अयवायाव संधि, विधिलिङ्, «मा गमः», दिशासूचक अव्यय और «समय» के ५ अर्थ ।',
      kn: 'ಚತುರ ಹುಂಜ ಮತ್ತು ವಂಚಕ ನರಿಯ ಸ್ವಾರಸ್ಯಕರ ಕಥೆ — ಪ್ರಾಣಿಪಕ್ಷಿಗಳ ಸ್ನೇಹ ಒಪ್ಪಂದದ ಸುಳ್ಳು ಕಟ್ಟಿದ ನರಿಯು ಹುಲಿಯನ್ನು ಕಂಡೊಡನೆ ತಾನೇ ಓಡಿಹೋಗುತ್ತದೆ. ಅಯವಾಯಾವ ಸಂಧಿ, ವಿಧಿಲಿಙ್, «ಮಾ ಗಮಃ», ದಿಕ್ಸೂಚಕ ಅವ್ಯಯಗಳು ಮತ್ತು «ಸಮಯ»ದ ೫ ಅರ್ಥಗಳನ್ನು ಕಲಿಸುತ್ತದೆ.',
    },
    sentences: [
      {
        key: '14.1',
        para: 1,
        dev: 'कृषीवलः कश्चिदरण्यपरिसरभूमौ वसति स्म । जातु तस्य कुक्कुटः केदारे भक्ष्यमन्विष्यन्नास्त । जम्बुकः कश्चन बुभुक्षितः परिभ्रमंस्तमुद्देशमागतः । कुक्कुटस्तमवेक्ष्य समीपस्थस्य तरोः शिखरमारोहत् ।',
        iast: 'kṛṣīvalaḥ kaścid araṇyaparisarabhūmau vasati sma | jātu tasya kukkuṭaḥ kedāre bhakṣyam anviṣyann āsta | jambukaḥ kaścana bubhukṣitaḥ paribhramaṁs tam uddeśam āgataḥ | kukkuṭas tam avekṣya samīpasthasya taroḥ śikharam ārohat |',
        padaccheda: { dev: 'कृषीवलः कश्चित् अरण्यपरिसरभूमौ वसति स्म जातु तस्य कुक्कुटः केदारे भक्ष्यम् अन्विष्यन् आस्त जम्बुकः कश्चन बुभुक्षितः परिभ्रमन् तम् उद्देशम् आगतः कुक्कुटः तम् अवेक्ष्य समीपस्थस्य तरोः शिखरम् आरोहत्', iast: 'kṛṣīvalaḥ kaścit araṇyaparisarabhūmau vasati sma jātu tasya kukkuṭaḥ kedāre bhakṣyam anviṣyan āsta jambukaḥ kaścana bubhukṣitaḥ paribhraman tam uddeśam āgataḥ kukkuṭaḥ tam avekṣya samīpasthasya taroḥ śikharam ārohat' },
        anvaya: { dev: 'कश्चित् कृषीवलः अरण्यपरिसरभूमौ वसति स्म । जातु तस्य कुक्कुटः केदारे भक्ष्यम् अन्विष्यन् आस्त । बुभुक्षितः कश्चन जम्बुकः परिभ्रमन् तम् उद्देशम् आगतः । कुक्कुटः तम् अवेक्ष्य समीपस्थस्य तरोः शिखरम् आरोहत् ।', iast: 'kaścit kṛṣīvalaḥ araṇyaparisarabhūmau vasati sma | jātu tasya kukkuṭaḥ kedāre bhakṣyam anviṣyan āsta | bubhukṣitaḥ kaścana jambukaḥ paribhraman tam uddeśam āgataḥ | kukkuṭaḥ tam avekṣya samīpasthasya taroḥ śikharam ārohat |' },
        literal_meaning: {
          en: 'A certain farmer lived on land bordering a forest. Once his rooster was searching for food in a field. A certain hungry jackal, roaming about, arrived at that spot. Spotting him, the rooster flew up to the top of a nearby tree.',
          dev: 'कश्चन कृषकः वनसमीपभूमौ न्यवसत् । एकदा तस्य कुक्कुटः क्षेत्रे आहारम् अन्विष्यन् आसीत् । क्षुधितः कश्चित् शृगालः भ्रमन् तत् स्थानम् उपागतः । कुक्कुटः तं दृष्ट्वा निकटस्थस्य वृक्षस्य अग्रभागम् आरुरोह ।',
          hi: 'कोई किसान जंगल के पास की भूमि में रहता था । एक बार उसका मुर्गा खेत में दाना-भोजन खोज रहा था । कोई भूखा सियार घूमता हुआ उस स्थान पर आ पहुँचा । मुर्गा उसे देखकर पास के पेड़ की चोटी पर चढ़ गया ।',
          kn: 'ಒಬ್ಬ ರೈತನು ಕಾಡಿನ ಸಮೀಪದ ಭೂಮಿಯಲ್ಲಿ ವಾಸಿಸುತ್ತಿದ್ದನು. ಒಮ್ಮೆ ಅವನ ಹುಂಜವು ಗದ್ದೆಯಲ್ಲಿ ಆಹಾರವನ್ನು ಹುಡುಕುತ್ತಿತ್ತು. ಹಸಿದ ಒಂದು ನರಿಯು ಅಲೆಯುತ್ತಾ ಆ ಸ್ಥಳಕ್ಕೆ ಬಂತು. ಹುಂಜವು ಅದನ್ನು ನೋಡಿ ಹತ್ತಿರದ ಮರದ ತುದಿಯನ್ನು ಹತ್ತಿತು.',
        },
        words: [
          { dev: 'कृषीवलः', iast: 'kṛṣīvalaḥ', category: 'subanta', stem_or_dhatu: { en: 'कृषीवल (m.) ← कृषि + वलच् — farmer', kn: 'ಕೃಷೀವಲ (ಪುಂ.) — ರೈತ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', pratyaya: { en: 'वलच् (with lengthening इ → ई)', kn: 'ವಲಚ್ (ತದ್ಧಿತ)' }, artha: { en: 'farmer / cultivator', dev: 'कृषकः', hi: 'किसान', kn: 'ರೈತ' }, context: { en: 'Derived from कृषि + वलच् (Pāṇ. 5.2.112).', kn: 'ಕೃಷಿ + ವಲಚ್ → ಕೃಷೀವಲ.' } },
          { dev: 'कुक्कुटः', iast: 'kukkuṭaḥ', category: 'subanta', stem_or_dhatu: { en: 'कुक्कुट (m.) — rooster / cock', kn: 'ಕುಕ್ಕುಟ (ಪುಂ.) — ಕೋಳಿ / ಹುಂಜ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', artha: { en: 'rooster / cock', dev: 'ताम्रचूडः', hi: 'मुर्गा', kn: 'ಹುಂಜ / ಕೋಳಿ' }, context: { en: 'See Amarakośa synonyms: कृकवाकु, ताम्रचूड, कुक्कुट, चरणायुध!', kn: 'ಅಮರಕೋಶ ಪರ್ಯಾಯಗಳು: ಕೃಕವಾಕು, ತಾಮ್ರಚೂಡ, ಕುಕ್ಕುಟ, ಚರಣಾಯುಧ!' } },
          { dev: 'अन्विष्यन्', iast: 'anviṣyan', category: 'subanta', subcategory: { en: 'Present Participle (Śatṛ)', kn: 'ವರ್ತಮಾನ ಕೃದಂತ (ಶತೃ)' }, upasarga: 'अनु', stem_or_dhatu: { en: 'इष् (4P) + शतृ — searching for', kn: 'ಇಷ್ + ಶತೃ — ಹುಡುಕುತ್ತಾ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', pratyaya: { en: 'शतृ', kn: 'ಶತೃ' }, artha: { en: 'searching for', dev: 'मृगयमाणः', hi: 'खोजता हुआ', kn: 'ಹುಡುಕುತ್ತಾ' }, context: { en: 'अनु + इष्यन् = अन्विष्यन् (Yaṇ उ + इ → वि); doubles न् before आस्त (अन्विष्यन्नास्त)!', kn: 'ಅನು + ಇಷ್ಯನ್ = ಅನ್ವಿಷ್ಯನ್ (ಯಣ್ ಸಂಧಿ); ಆಸ್ತ ಮುಂದೆ ನಕಾರ ದ್ವಿತ್ವ.' } },
          { dev: 'आस्त', iast: 'āsta', category: 'tinganta', stem_or_dhatu: { en: 'आस् (2A) — to sit / remain', kn: 'ಆಸ್ (೨ಆ) — ಇರು' }, gana: { en: '2nd (Adādi)', kn: '೨ನೇ (ಅದಾದಿ)' }, lakara: { en: 'लङ् (Past Imperfect)', kn: 'ಲಙ್ (ಭೂತಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'एकवचनम् (Sg)', pada: 'आत्मनेपदम् (Ātmanepada)', prayoga: 'कर्तरि (Active)', artha: { en: 'was (continuously doing)', dev: 'अतिष्ठत् / आसीत्', hi: 'था (लगा हुआ था)', kn: 'ಇದ್ದಿತು' }, context: { en: 'With present participle अन्विष्यन्, denotes continuous past ("was searching")!', kn: 'ಶತೃ + ಆಸ್ತ = ನಿರಂತರ ಭೂತಕಾಲ («ಹುಡುಕುತ್ತಿತ್ತು»)!' } },
          { dev: 'जम्बुकः', iast: 'jambukaḥ', category: 'subanta', stem_or_dhatu: { en: 'जम्बुक (m.) — jackal', kn: 'ಜಂಬುಕ (ಪುಂ.) — ನರಿ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', artha: { en: 'jackal', dev: 'शृगालः', hi: 'सियार / गीदड़', kn: 'ನರಿ' }, context: { en: '1st of 5 jackal names in this story (जम्बुक, वञ्चक, गोमायु, क्रोष्टृ, शृगाल)!', kn: 'ಈ ಕಥೆಯಲ್ಲಿನ ೫ ನರಿ ಪರ್ಯಾಯಗಳಲ್ಲಿ ಮೊದಲನೆಯದು!' } },
          { dev: 'बुभुक्षितः', iast: 'bubhukṣitaḥ', category: 'subanta', subcategory: { en: 'Desiderative Participle (San + Kta)', kn: 'ಸನ್ನಂತ ಭೂತಕೃದಂತ' }, stem_or_dhatu: { en: 'भुज् + सन् + क्त — hungry (desiring to eat)', kn: 'ಭುಜ್ + ಸನ್ + ಕ್ತ — ಹಸಿದ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', pratyaya: { en: 'सन् (desiderative) + क्त', kn: 'ಸನ್ + ಕ್ತ' }, artha: { en: 'hungry', dev: 'क्षुधितः', hi: 'भूखा', kn: 'ಹಸಿದ' }, context: { en: 'Desiderative of भुज् ("to eat" → "desiring to eat").', kn: 'ಭುಜ್ ಧಾತುವಿನ ಸನ್ನಂತ ರೂಪ (ತಿನ್ನಲು ಬಯಸುವವನು = ಹಸಿದವನು).' } },
          { dev: 'अवेक्ष्य', iast: 'avekṣya', category: 'avyaya', subcategory: { en: 'Lyabanta Gerund', kn: 'ಲ್ಯಬಂತ ಅವ್ಯಯ' }, upasarga: 'अव', stem_or_dhatu: { en: 'ईक्ष् + ल्यप् — having noticed / seen', kn: 'ಈಕ್ಷ್ + ಲ್ಯಪ್ — ನೋಡಿ' }, pratyaya: { en: 'ल्यप्', kn: 'ಲ್ಯಪ್' }, artha: { en: 'having seen / spotted', dev: 'दृष्ट्वा', hi: 'देखकर', kn: 'ನೋಡಿ' }, context: { en: 'अव + ईक्ष् + ल्यप् = अवेक्ष्य (Guṇa अ + ई → ए).', kn: 'ಅವ + ಈಕ್ಷ್ + ಲ್ಯಪ್ = ಅವೇಕ್ಷ್ಯ.' } },
          { dev: 'आरोहत्', iast: 'ārohat', category: 'tinganta', upasarga: 'आ', stem_or_dhatu: { en: 'रुह् (1P) — to climb / ascend', kn: 'ರುಹ್ (೧ಪ) — ಹತ್ತು / ಏರು' }, gana: { en: '1st (Bhvādi)', kn: '೧ನೇ (ಭ್ವಾದಿ)' }, lakara: { en: 'लङ् (Past Imperfect)', kn: 'ಲಙ್ (ಭೂತಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'एकवचनम् (Sg)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'climbed / flew up onto', dev: 'आरुरोह', hi: 'चढ़ गया', kn: 'ಹತ್ತಿತು' }, context: { en: 'आ + अ + रोहत् = आरोहत् (Savarṇa-dīrgha आ + अ → आ).', kn: 'ಆ + ಅ + ರೋಹತ್ = ಆರೋಹತ್.' } },
        ],
        sandhis: [
          { joined_dev: 'अन्विष्यन्नास्त', joined_iast: 'anviṣyann āsta', split_dev: 'अन्विष्यन् + आस्त', split_iast: 'anviṣyan + āsta', group: 'व्यञ्जनसन्धिः (Consonant)', type: { en: 'Ṅamuḍāgama (short vowel + न् + vowel → न्न्)', kn: 'ಙಮುಡಾಗಮ ಸಂಧಿ' }, sutra: { en: 'ङमो ह्रस्वादचि ङमुण्नित्यम् (8.3.32)', kn: 'ಙಮೋ ಹ್ರಸ್ವಾದಚಿ ಙಮುಣ್ನಿತ್ಯಮ್' }, rule: { en: 'Final न् after short अ doubles before vowel आ.', kn: 'ಹ್ರಸ್ವ ಸ್ವರದ ನಂತರದ ನ್ ಸ್ವರದ ಮುಂದೆ ದ್ವಿತ್ವವಾಗುತ್ತದೆ.' } },
          { joined_dev: 'परिभ्रमंस्तम्', joined_iast: 'paribhramaṁs tam', split_dev: 'परिभ्रमन् + तम्', split_iast: 'paribhraman + tam', group: 'व्यञ्जनसन्धिः (Consonant)', type: { en: 'Nśchavya (न् + त् → ंस्त्)', kn: 'ನಶ್ಛವ್ಯ ಸಂಧಿ' }, sutra: { en: 'नश्छव्यप्रशान् (8.3.7)', kn: 'ನಶ್ಛವ್ಯಪ್ರಶಾನ್' }, rule: { en: 'Final न् before त् takes anusvāra + स्.', kn: 'ತ್ ಮುಂದೆ ನ್ ಅನುಸ್ವಾರ + ಸ್ ಆಗುತ್ತದೆ.' } },
        ],
        samasas: [
          { compound_dev: 'अरण्यपरिसरभूमौ', compound_iast: 'araṇyaparisarabhūmau', vigraha_dev: 'अरण्यस्य परिसरस्य भूमिः, तस्याम्', vigraha_iast: 'araṇyasya parisarasya bhūmiḥ, tasyām', type: { en: 'Ṣaṣṭhī Tatpuruṣa', kn: 'ಷಷ್ಠೀ ತತ್ಪುರುಷ' }, meaning: { en: 'on the land bordering the forest', kn: 'ಕಾಡಿನ ಸಮೀಪದ ಭೂಮಿಯಲ್ಲಿ' } },
          { compound_dev: 'समीपस्थस्य', compound_iast: 'samīpasthasya', vigraha_dev: 'समीपे तिष्ठति इति, तस्य', vigraha_iast: 'samīpe tiṣṭhati iti, tasya', type: { en: 'Upapada Tatpuruṣa', kn: 'ಉಪಪದ ತತ್ಪುರುಷ' }, meaning: { en: 'of the nearby (tree)', kn: 'ಹತ್ತಿರದ (ಮರದ)' } },
        ],
        highlights: [
          { en: 'Continuous past idiom: Present Participle + आस्त — भक्ष्यम् अन्विष्यन् आस्त ("was busily looking for food")!', kn: 'ನಿರಂತರ ಭೂತಕಾಲ ಪ್ರಯೋಗ: ಅನ್ವಿಷ್ಯನ್ ಆಸ್ತ (ಹುಡುಕುತ್ತಾ ಇದ್ದಿತು)!' },
        ],
      },
      {
        key: '14.2',
        para: 2,
        dev: 'वञ्चको भग्नाशस्तरोर्मूलमासाद्य कुक्कुटं प्रलोभयन्नाह—‘भद्र ! किमिति मां दृष्ट्वा वृक्षमारूढवानसि ? अद्य खलु, मृगैः पक्षिभिश्च सर्वैः सम्भूय समयः कृतः ।',
        iast: 'vañcako bhagnāśas taror mūlam āsādya kukkuṭaṁ pralobhayann āha—‘bhadra! kim iti māṁ dṛṣṭvā vṛkṣam ārūḍhavān asi? adya khalu, mṛgaiḥ pakṣibhiś ca sarvaiḥ sambhūya samayaḥ kṛtaḥ |',
        padaccheda: { dev: 'वञ्चकः भग्नाशः तरोः मूलम् आसाद्य कुक्कुटम् प्रलोभयन् आह भद्र किम् इति माम् दृष्ट्वा वृक्षम् आरूढवान् असि अद्य खलु मृगैः पक्षिभिः च सर्वैः सम्भूय समयः कृतः', iast: 'vañcakaḥ bhagnāśaḥ taroḥ mūlam āsādya kukkuṭam pralobhayan āha bhadra kim iti mām dṛṣṭvā vṛkṣam ārūḍhavān asi adya khalu mṛgaiḥ pakṣibhiḥ ca sarvaiḥ sambhūya samayaḥ kṛtaḥ' },
        anvaya: { dev: 'भग्नाशः वञ्चकः तरोः मूलम् आसाद्य कुक्कुटं प्रलोभयन् आह — ‘भद्र! मां दृष्ट्वा किम् इति वृक्षम् आरूढवान् असि? अद्य खलु सर्वैः मृगैः पक्षिभिः च सम्भूय समयः कृतः ।', iast: 'bhagnāśaḥ vañcakaḥ taroḥ mūlam āsādya kukkuṭaṁ pralobhayan āha — ‘bhadra! māṁ dṛṣṭvā kim iti vṛkṣam ārūḍhavān asi? adya khalu sarvaiḥ mṛgaiḥ pakṣibhiḥ ca sambhūya samayaḥ kṛtaḥ |' },
        literal_meaning: {
          en: 'Disappointed, the sly trickster approached the foot of the tree and, enticing the rooster, said: "Good friend! Why have you climbed the tree upon seeing me? Today indeed, all beasts and birds came together and made a treaty!',
          dev: 'हतमनोरथः शृगालः वृक्षस्य अधोभागं प्राप्य कुक्कुटम् आकर्षयन् अवदत् — «सखे! मां वीक्ष्य किमर्थं तरुम् आरूढः असि? अद्य निश्चयेन सर्वैः पशुभिः खगैश्च मिलित्वा संवित् कृता ।',
          hi: 'निराश हुआ धूर्त सियार पेड़ की जड़ के पास जाकर मुर्गे को ललचाते हुए बोला — «मित्र! मुझे देखकर तुम पेड़ पर क्यों चढ़ गए हो? आज ही तो सभी पशुओं और पक्षियों ने मिलकर एक समझौता (संधि) किया है ।',
          kn: 'ನಿರಾಶನಾದ ವಂಚಕ ನರಿಯು ಮರದ ಬುಡಕ್ಕೆ ಬಂದು ಹುಂಜವನ್ನು ಆಸೆಗೊಳಿಸುತ್ತಾ ಹೇಳಿತು — «ಮಿತ್ರನೇ! ನನ್ನನ್ನು ನೋಡಿ ನೀನೇಕೆ ಮರ ಹತ್ತಿರುವೆ? ಇಂದು ನಿಜವಾಗಿಯೂ ಎಲ್ಲ ಮೃಗಗಳೂ ಪಕ್ಷಿಗಳೂ ಸೇರಿ ಒಂದು ಒಪ್ಪಂದವನ್ನು ಮಾಡಿಕೊಂಡಿವೆ!',
        },
        words: [
          { dev: 'वञ्चकः', iast: 'vañcakaḥ', category: 'subanta', stem_or_dhatu: { en: 'वञ्चक (m.) — deceiver / jackal', kn: 'ವಂಚಕ (ಪುಂ.) — ವಂಚಕ / ನರಿ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', artha: { en: 'the trickster / jackal', dev: 'शृगालः / धूर्तः', hi: 'धूर्त / सियार', kn: 'ವಂಚಕ ನರಿ' }, context: { en: '2nd jackal epithet (वञ्चक is a standard Amarakośa synonym for jackal!).', kn: 'ನರಿಯ ೨ನೇ ಪರ್ಯಾಯ: ವಂಚಕ.' } },
          { dev: 'भग्नाशः', iast: 'bhagnāśaḥ', category: 'subanta', stem_or_dhatu: { en: 'भग्नाश (a.) — disappointed (hope-broken)', kn: 'ಭಗ್ನಾಶ (ವಿ.) — ನಿರಾಶನಾದ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', samasa_ref: 'भग्नाशः', artha: { en: 'disappointed', dev: 'निराशः', hi: 'निराश', kn: 'ನಿರಾಶನಾದ' }, context: { en: 'Bahuvrīhi: भग्ना आशा यस्य सः.', kn: 'ಭಗ್ನಾ ಆಶಾ ಯಸ್ಯ ಸಃ (ಬಹುವ್ರೀಹಿ).' } },
          { dev: 'प्रलोभयन्', iast: 'pralobhayan', category: 'subanta', subcategory: { en: 'Causal Present Participle (Ṇic + Śatṛ)', kn: 'ಣಿಜಂತ ಶತೃ ಪ್ರತ್ಯಯಾಂತ' }, upasarga: 'प्र', stem_or_dhatu: { en: 'लुभ् + णिच् + शतृ — enticing / luring', kn: 'ಲುಭ್ + ಣಿಚ್ + ಶತೃ — ಆಸೆಗೊಳಿಸುತ್ತಾ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', pratyaya: { en: 'णिच् + शतृ', kn: 'ಣಿಚ್ + ಶತೃ' }, artha: { en: 'enticing / seducing', dev: 'आकर्षयन्', hi: 'ललचाते हुए', kn: 'ಆಸೆಗೊಳಿಸುತ್ತಾ' }, context: { en: 'Doubles न् before आह (प्रलोभयन्नाह).', kn: 'ಆಹ ಮುಂದೆ ನಕಾರ ದ್ವಿತ್ವ (ಪ್ರಲೋಭಯನ್ನಾಹ).' } },
          { dev: 'आरूढवान्', iast: 'ārūḍhavān', category: 'subanta', subcategory: { en: 'Active Past Participle (Ktavatu)', kn: 'ಕರ್ತರಿ ಭೂತಕೃದಂತ (ಕ್ತವತು)' }, upasarga: 'आ', stem_or_dhatu: { en: 'रुह् + क्तवतु — climbed', kn: 'ರುಹ್ + ಕ್ತವತು — ಹತ್ತಿದ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', pratyaya: { en: 'क्तवतु', kn: 'ಕ್ತವತು' }, artha: { en: 'have climbed (with असि)', dev: 'आरूढः', hi: 'चढ़ गए हो', kn: 'ಹತ್ತಿರುವೆ' }, context: { en: 'Ktavatu + असि = Present Perfect ("Why have you climbed?").', kn: 'ಕ್ತವತು + ಅಸಿ = «ಏಕೆ ಹತ್ತಿರುವೆ?».' } },
          { dev: 'सम्भूय', iast: 'sambhūya', category: 'avyaya', subcategory: { en: 'Lyabanta Gerund', kn: 'ಲ್ಯಬಂತ ಅವ್ಯಯ' }, upasarga: 'सम्', stem_or_dhatu: { en: 'भू + ल्यप् — having gathered together', kn: 'ಭೂ + ಲ್ಯಪ್ — ಒಟ್ಟುಗೂಡಿ' }, pratyaya: { en: 'ल्यप्', kn: 'ಲ್ಯಪ್' }, artha: { en: 'having united / together', dev: 'मिलित्वा', hi: 'मिलकर', kn: 'ಒಟ್ಟುಗೂಡಿ' }, context: { en: 'सम् + भू + ल्यप् = सम्भूय.', kn: 'ಸಮ್ + ಭೂ + ಲ್ಯಪ್ = ಸಂಭೂಯ.' } },
          { dev: 'समयः', iast: 'samayaḥ', category: 'subanta', stem_or_dhatu: { en: 'समय (m.) — agreement / pact / treaty', kn: 'ಸಮಯ (ಪುಂ.) — ಒಪ್ಪಂದ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', artha: { en: 'agreement / treaty', dev: 'संवित् / सन्धिः', hi: 'संधि / समझौता', kn: 'ಒಪ್ಪಂದ' }, context: { en: 'See Lesson 14 Note (5) Nānārtha: समय has 5 meanings — oath, custom, time, doctrine, agreement!', kn: 'ಪಾಠ ೧೪ ನಾನಾರ್ಥ (೫): ಸಮಯ ಪದಕ್ಕೆ ೫ ಅರ್ಥಗಳಿವೆ — ಇಲ್ಲಿ «ಒಪ್ಪಂದ»!' } },
        ],
        sandhis: [
          { joined_dev: 'भग्नाशस्तरोर्मूलम्', joined_iast: 'bhagnāśas taror mūlam', split_dev: 'भग्नाशः + तरोः + मूलम्', split_iast: 'bhagnāśaḥ + taroḥ + mūlam', group: 'विसर्गसन्धिः (Visarga)', type: { en: 'Visarga Satva (ः + त् → स्त्) + Visarga-repha (ओः + म् → ओर्म्)', kn: 'ವಿಸರ್ಗ ಸತ್ವ + ವಿಸರ್ಗರೇಫ' }, sutra: { en: 'विसर्जनीयस्य सः + ससजुषो रुः', kn: 'ವिसರ್ಜನೀಯಸ್ಯ ಸಃ + ಸಸಜುಷೋ ರುಃ' }, rule: { en: 'Two different visarga sandhis side by side!', kn: 'ಒಂದೇ ಪದದಲ್ಲಿ ಎರಡು ವಿಸರ್ಗ ಸಂಧಿಗಳು!' } },
        ],
        samasas: [
          { compound_dev: 'भग्नाशः', compound_iast: 'bhagnāśaḥ', vigraha_dev: 'भग्ना आशा यस्य सः', vigraha_iast: 'bhagnā āśā yasya saḥ', type: { en: 'Bahuvrīhi', kn: 'ಬಹುವ್ರೀಹಿ ಸಮಾಸ' }, meaning: { en: 'one whose hope is broken (disappointed)', kn: 'ಆಸೆ ಭಂಗವಾದವನು (ನಿರಾಶ)' } },
        ],
        highlights: [
          { en: 'Notice समयः here means "agreement/pact" (संवित्) — NOT "time"! Look at Grammar Note (5) for all 5 meanings of समय!', kn: 'ಇಲ್ಲಿ ಸಮಯಃ ಎಂದರೆ «ಒಪ್ಪಂದ» (ಕಾಲವಲ್ಲ) — ವ್ಯಾಕರಣ (೫) ರಲ್ಲಿ ಸಮಯದ ೫ ಅರ್ಥಗಳನ್ನು ನೋಡಿ!' },
        ],
      },
      {
        key: '14.3',
        para: 2,
        dev: 'तत्रैव निर्णीतम् ‘न कोऽपि कस्मा अपीतः परं द्रुह्येत् । न कमपि पीडयेत् । किन्तु सर्वैः स्नेहेन वर्तितव्यम् । य एनं समयमुल्लङ्घते स तीव्रं दण्ड्येत’—इति ।',
        iast: 'tatraiva nirṇītam ‘na ko\'pi kasmā apītaḥ paraṁ druhyet | na kam api pīḍayet | kintu sarvaiḥ snehena vartitavyam | ya enaṁ samayam ullaṅghate sa tīvraṁ daṇḍyeta’—iti |',
        padaccheda: { dev: 'तत्र एव निर्णीतम् न कः अपि कस्मै अपि इतः परम् द्रुह्येत् न कम् अपि पीडयेत् किन्तु सर्वैः स्नेहेन वर्तितव्यम् यः एनम् समयम् उल्लङ्घते सः तीव्रम् दण्ड्येत इति', iast: 'tatra eva nirṇītam na kaḥ api kasmai api itaḥ param druhyet na kam api pīḍayet kintu sarvaiḥ snehena vartitavyam yaḥ enam samayam ullaṅghate saḥ tīvram daṇḍyeta iti' },
        anvaya: { dev: 'तत्र एव निर्णीतम् — ‘इतः परं कः अपि कस्मै अपि न द्रुह्येत् । कम् अपि न पीडयेत् । किन्तु सर्वैः स्नेहेन वर्तितव्यम् । यः एनं समयम् उल्लङ्घते, सः तीव्रं दण्ड्येत’ इति ।', iast: 'tatra eva nirṇītam — ‘itaḥ paraṁ kaḥ api kasmai api na druhyet | kam api na pīḍayet | kintu sarvaiḥ snehena vartitavyam | yaḥ enaṁ samayam ullaṅghate, saḥ tīvraṁ daṇḍyeta’ iti |' },
        literal_meaning: {
          en: 'Right there it was resolved: "Henceforth no one shall bear malice against anyone. No one shall harm anyone. Rather, all must behave with affection. Whoever violates this treaty shall be severely punished!"',
          dev: 'तत्रैव निश्चितम् — «अद्यप्रभृति कोऽपि कस्यापि अपकारं न कुर्यात्, कमपि न बाधेत, अपि तु सर्वैः मैत्र्या व्यवहर्तव्यम् । यः इमां संविदम् अतिक्रामति सः कठोरं दण्डनीयः» इति ।',
          hi: 'वहीं यह निश्चय किया गया कि «अब से कोई किसी से द्रोह न करे, न किसी को सताए, बल्कि सबको प्रेम से रहना चाहिए । जो इस समझौते का उल्लंघन करेगा उसे कठोर दंड दिया जाएगा ।»',
          kn: 'ಅಲ್ಲಿಯೇ ಹೀಗೆ ನಿರ್ಣಯಿಸಲಾಗಿದೆ — «ಇನ್ನು ಮುಂದೆ ಯಾರೂ ಯಾರಿಗೂ ದ್ರೋಹ ಬಗೆಯಬಾರದು, ಯಾರನ್ನೂ ಪೀಡಿಸಬಾರದು; ಎಲ್ಲರೂ ಸ್ನೇಹದಿಂದ ನಡೆದುಕೊಳ್ಳಬೇಕು. ಯಾರು ಈ ಒಪ್ಪಂದವನ್ನು ಮೀರುತ್ತಾರೋ ಅವರಿಗೆ ತೀವ್ರ ಶಿಕ್ಷೆಯಾಗಬೇಕು.»',
        },
        words: [
          { dev: 'निर्णीतम्', iast: 'nirṇītam', category: 'subanta', subcategory: { en: 'Past Passive Participle (Kta)', kn: 'ಭೂತಕೃದಂತ (ಕ್ತ)' }, upasarga: 'निर्', stem_or_dhatu: { en: 'नी + क्त — decided / resolved', kn: 'ನೀ + ಕ್ತ — ನಿರ್ಣಯಿಸಲ್ಪಟ್ಟಿದೆ' }, linga: 'नपुंसकलिङ्गम् (Neut)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', pratyaya: { en: 'क्त', kn: 'ಕ್ತ' }, artha: { en: 'was decided / resolved', dev: 'निश्चितम्', hi: 'निर्णय किया गया', kn: 'ನಿರ್ಣಯಿಸಲಾಗಿದೆ' }, context: { en: 'Impersonal passive: निर् + नी + क्त = निर्णीतम् (णत्व after र्).', kn: 'ನಿರ್ + ನೀ + ಕ್ತ = ನಿರ್ಣೀತಮ್ (ಣತ್ವ).' } },
          { dev: 'कस्मै', iast: 'kasmai', category: 'subanta', stem_or_dhatu: { en: 'किम् (pron.) — to / against anyone', kn: 'ಕಿಮ್ (ಸರ್ವ.) — ಯಾರಿಗೂ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'चतुर्थी (4th · Dat)', vacana: 'एकवचनम् (Sg)', karaka: { en: 'Dative with द्रुह् (क्रुधद्रुहेर्ष्यासूयार्थानां यं प्रति कोपः 1.4.37)', kn: 'ದ್ರುಹ್ ಧಾತುವಿನ ಯೋಗದಲ್ಲಿ ಚತುರ್ಥಿ' }, artha: { en: 'against anyone (with अपि)', dev: 'कस्मैचित्', hi: 'किसी से (भी)', kn: 'ಯಾರಿಗೂ' }, context: { en: 'कस्मै + अपि → कस्मा अपि (Lesson 14 Ayavāyāva Sandhi with optional य्-lopa!) + अपि + इतः = अपीतः!', kn: 'ಕಸ್ಮೈ + ಅಪಿ → ಕಸ್ಮಾ ಅಪಿ (ಪಾಠ ೧೪ ಅಯವಾಯಾವ ಸಂಧಿ + ಯಕಾರಲೋಪ!).' } },
          { dev: 'द्रुह्येत्', iast: 'druhyet', category: 'tinganta', stem_or_dhatu: { en: 'द्रुह् (4P) — to bear malice / injure', kn: 'ದ್ರುಹ್ (೪ಪ) — ದ್ರೋಹ ಬಗೆ' }, gana: { en: '4th (Divādi)', kn: '೪ನೇ (ದಿವಾದಿ)' }, lakara: { en: 'विधिलिङ् (Potential / Should)', kn: 'ವಿಧಿಲಿಙ್ (ವಿಧ್ಯರ್ಥಕ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'एकवचनम् (Sg)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'should bear malice / plot harm', dev: 'अपकारं कुर्यात्', hi: 'द्रोह करे', kn: 'ದ್ರೋಹ ಬಗೆಯಬೇಕು (ನ → ಬಗೆಯಬಾರದು)' }, context: { en: 'Governs 4th case (कस्मै) by Pāṇ. 1.4.37!', kn: 'ದ್ರುಹ್ ಧಾತು ಚತುರ್ಥಿ ವಿಭಕ್ತಿಯನ್ನು (ಕಸ್ಮೈ) ಅಪೇಕ್ಷಿಸುತ್ತದೆ!' } },
          { dev: 'पीडयेत्', iast: 'pīḍayet', category: 'tinganta', stem_or_dhatu: { en: 'पीड् (10U) — to harm / torment', kn: 'ಪೀಡ್ (೧೦ಉ) — ಪೀಡಿಸು' }, gana: { en: '10th (Curādi)', kn: '೧೦ನೇ (ಚುರಾದಿ)' }, lakara: { en: 'विधिलिङ् (Potential / Should)', kn: 'ವಿಧಿಲಿಙ್ (ವಿಧ್ಯರ್ಥಕ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'एकवचनम् (Sg)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'should torment / hurt', dev: 'बाधेत', hi: 'सताए / पीड़ा दे', kn: 'ಪೀಡಿಸಬೇಕು (ನ → ಪೀಡಿಸಬಾರದು)' }, context: { en: '3rd Sg Potential mood.', kn: 'ವಿಧಿಲಿಙ್ ಪ್ರಥಮ ಪುರುಷ ಏಕವಚನ.' } },
          { dev: 'वर्तितव्यम्', iast: 'vartitavyam', category: 'subanta', subcategory: { en: 'Kṛtya Gerundive (Tavya · Impersonal)', kn: 'ತವ್ಯತ್ ಕೃತ್ಯ (ಭಾವೇ ಪ್ರಯೋಗ)' }, stem_or_dhatu: { en: 'वृत् + तव्यत् — must behave / act', kn: 'ವೃತ್ + ತವ್ಯತ್ — ನಡೆದುಕೊಳ್ಳಬೇಕು' }, linga: 'नपुंसकलिङ्गम् (Neut)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', pratyaya: { en: 'तव्यत्', kn: 'ತವ್ಯತ್' }, artha: { en: 'ought to behave (all must behave)', dev: 'व्यवहर्तव्यम्', hi: 'व्यवहार करना चाहिए', kn: 'ನಡೆದುಕೊಳ್ಳಬೇಕು' }, context: { en: 'Intransitive gerundive in Bhāve (Neuter Sg) with agent in 3rd case (सर्वैः).', kn: 'ಭಾವೇ ಪ್ರಯೋಗದಲ್ಲಿ ತವ್ಯತ್ ಸದಾ ನಪುಂಸಕ ಏಕವಚನ; ಕರ್ತೃ ತೃತೀಯಾದಲ್ಲಿ (ಸರ್ವೈಃ).' } },
          { dev: 'उल्लङ्घते', iast: 'ullaṅghate', category: 'tinganta', upasarga: 'उद्', stem_or_dhatu: { en: 'लङ्घ् (1A) — to violate / transgress', kn: 'ಲಂಘ್ (೧ಆ) — ಉಲ್ಲಂಘಿಸು / ಮೀರು' }, gana: { en: '1st (Bhvādi)', kn: '೧ನೇ (ಭ್ವಾದಿ)' }, lakara: { en: 'लट् (Present)', kn: 'ಲಟ್ (ವರ್ತಮಾನಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'एकवचनम् (Sg)', pada: 'आत्मनेपदम् (Ātmanepada)', prayoga: 'कर्तरि (Active)', artha: { en: 'violates / breaks', dev: 'अतिक्रामति', hi: 'उल्लंघन करता है', kn: 'ಉಲ್ಲಂಘಿಸುತ್ತಾನೋ' }, context: { en: 'उद् + लङ्घते = उल्लङ्घते (Torli: त्/द् + ल् → ल्ल).', kn: 'ಉದ್ + ಲಂಘತೇ = ಉಲ್ಲಂಘತೇ (ತೋರ್ಲಿ ಸಂಧಿ).' } },
          { dev: 'दण्ड्येत', iast: 'daṇḍyeta', category: 'tinganta', stem_or_dhatu: { en: 'दण्ड् (10U) — to punish', kn: 'ದಂಡ್ (೧೦ಉ) — ಶಿಕ್ಷಿಸು' }, gana: { en: '10th (Curādi) · Karmaṇi', kn: '೧೦ನೇ (ಚುರಾದಿ) · ಕರ್ಮಣಿ' }, lakara: { en: 'विधिलिङ् (Potential Passive)', kn: 'ವಿಧಿಲಿಙ್ (ಕರ್ಮಣಿ ವಿಧ್ಯರ್ಥಕ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'एकवचनम् (Sg)', pada: 'आत्मनेपदम् (Ātmanepada)', prayoga: 'कर्मणि (Passive)', artha: { en: 'shall be punished', dev: 'दण्डनीयः भवेत्', hi: 'दंडित किया जाए', kn: 'ಶಿಕ್ಷಿಸಲ್ಪಡಬೇಕು' }, context: { en: 'Passive Vidhiliṅ (3rd Sg): दण्ड् + यक् + ईत = दण्ड्येत.', kn: 'ಕರ್ಮಣಿ ವಿಧಿಲಿಙ್ ಪ್ರಥಮ ಪುರುಷ ಏಕವಚನ.' } },
        ],
        sandhis: [
          { joined_dev: 'कस्मा अपीतः', joined_iast: 'kasmā apītaḥ', split_dev: 'कस्मै + अपि + इतः', split_iast: 'kasmai + api + itaḥ', group: 'स्वरसन्धिः (Vowel)', type: { en: 'Ayavāyāva with Śākalya य्-lopa (ऐ + अ → आ अ) + Savarṇa-dīrgha (इ + इ → ई)', kn: 'ಅಯವಾಯಾವ (ಯಕಾರಲೋಪ) + ಸವರ್ಣದೀರ್ಘ' }, sutra: { en: 'एचोऽयवायावः (6.1.78) + लोपः शाकल्यस्य (8.3.19)', kn: 'ಏಚೋಽಯವಾಯಾವಃ + ಲೋಪಃ ಶಾಕಲ್ಯಸ್ಯ' }, rule: { en: 'Directly illustrates Lesson 14 Grammar Note (2): कस्मै + अपि → कस्मायपि OR कस्मा अपि!', kn: 'ಪಾಠ ೧೪ ವ್ಯಾಕರಣ (೨) ರ ನೇರ ಉದಾಹರಣೆ: ಕಸ್ಮೈ + ಅಪಿ → ಕಸ್ಮಾ ಅಪಿ!' } },
          { joined_dev: 'उल्लङ्घते', joined_iast: 'ullaṅghate', split_dev: 'उद् + लङ्घते', split_iast: 'ud + laṅghate', group: 'व्यञ्जनसन्धिः (Consonant)', type: { en: 'Torli / Latva Sandhi (द् + ल् → ल्ल)', kn: 'ತೋರ್ಲಿ / ಲತ್ವ ಸಂಧಿ' }, sutra: { en: 'तोर्लि (8.4.60)', kn: 'ತೋರ್ಲಿ (೮.೪.೬೦)' }, rule: { en: 'Dental त्/द् before ल् assimilates into ल्.', kn: 'ಲ್ ಮುಂದೆ ತ್/ದ್ ಲ್ ಆಗುತ್ತದೆ.' } },
        ],
        samasas: [],
        highlights: [
          { en: 'Live example of Lesson 14\'s Ayavāyāva Sandhi: कस्मै + अपि + इतः → कस्मा अपीतः (notice य्-deletion)!', kn: 'ಪಾಠ ೧೪ ರ ಅಯವಾಯಾವ ಸಂಧಿಯ ನೇರ ಉದಾಹರಣೆ: ಕಸ್ಮೈ + ಅಪಿ + ಇತಃ → ಕಸ್ಮಾ ಅಪೀತಃ!' },
        ],
      },
      {
        key: '14.4',
        para: 2,
        dev: 'तेनाहं त्वां स्नेहेनालिङ्गितुं समागतः । कथं त्वं मत्तो बिभेषि ?”—इति । कुक्कुट आह—‘सखे ! सत्यमुक्तं भवता । परं त्वं बुभुक्षित इव दृश्यसे । अतः कथं वृक्षादवरोहेयम् !’—इति ॥',
        iast: 'tenāhaṁ tvāṁ snehenāliṅgituṁ samāgataḥ | kathaṁ tvaṁ matto bibheṣi?”—iti | kukkuṭa āha—‘sakhe! satyam uktaṁ bhavatā | paraṁ tvaṁ bubhukṣita iva dṛśyase | ataḥ kathaṁ vṛkṣād avaroheyam!’—iti ||',
        padaccheda: { dev: 'तेन अहम् त्वाम् स्नेहेन आलिङ्गितुम् समागतः कथम् त्वम् मत्तः बिभेषि इति कुक्कुटः आह सखे सत्यम् उक्तम् भवता परम् त्वम् बुभुक्षितः इव दृश्यसे अतः कथम् वृक्षात् अवरोहेयम् इति', iast: 'tena aham tvām snehena āliṅgitum samāgataḥ katham tvam mattaḥ bibheṣi iti kukkuṭaḥ āha sakhe satyam uktam bhavatā param tvam bubhukṣitaḥ iva dṛśyase ataḥ katham vṛkṣāt avaroheyam iti' },
        anvaya: { dev: 'तेन अहं त्वां स्नेहेन आलिङ्गितुं समागतः [अस्मि] । त्वं मत्तः कथं बिभेषि?” इति । कुक्कुटः आह — ‘सखे! भवता सत्यम् उक्तम् । परं त्वं बुभुक्षितः इव दृश्यसे । अतः वृक्षात् कथम् अवरोहेयम्!’ इति ।', iast: 'tena ahaṁ tvāṁ snehena āliṅgituṁ samāgataḥ [asmi] | tvaṁ mattaḥ kathaṁ bibheṣi?” iti | kukkuṭaḥ āha — ‘sakhe! bhavatā satyam uktam | paraṁ tvaṁ bubhukṣitaḥ iva dṛśyase | ataḥ vṛkṣāt katham avaroheyam!’ iti |' },
        literal_meaning: {
          en: '"Therefore I have come to embrace you affectionately. Why are you afraid of me?" The rooster replied: "Friend! You have spoken the truth. Yet you look quite hungry! So how could I come down from the tree?"',
          dev: '«अतः अहं त्वां प्रीत्या परिष्वक्तुम् आगतः अस्मि । त्वं मत्तः किमर्थं भीतः असि?» इति । कुक्कुटः अवदत् — «मित्र! त्वया यथार्थम् उक्तम् । किन्तु त्वं क्षुधितः इव प्रतिभासि । तस्मात् तरोः कथम् अवतरेयम्?» इति ।',
          hi: '«इसलिए मैं तुम्हें प्रेम से गले लगाने आया हूँ । तुम मुझसे क्यों डरते हो?» मुर्गे ने कहा — «मित्र! आपने सच कहा । परंतु तुम भूखे-से दिखाई देते हो । अतः मैं पेड़ से कैसे उतरूँ?»',
          kn: '«ಆದ್ದರಿಂದಲೇ ನಾನು ನಿನ್ನನ್ನು ಪ್ರೀತಿಯಿಂದ ಅಪ್ಪಿಕೊಳ್ಳಲು ಬಂದಿದ್ದೇನೆ. ನೀನೇಕೆ ನನಗೆ ಹೆದರುತ್ತೀಯೆ?» ಹುಂಜವು ಹೇಳಿತು — «ಗೆಳೆಯನೇ! ನೀವು ಹೇಳಿದ್ದು ನಿಜ. ಆದರೆ ನೀನು ಹಸಿದವನಂತೆ ಕಾಣುತ್ತೀಯೆ. ಆದ್ದರಿಂದ ಮರದಿಂದ ಹೇಗೆ ಇಳಿಯಲಿ?»',
        },
        words: [
          { dev: 'आलिङ्गितुम्', iast: 'āliṅgitum', category: 'avyaya', subcategory: { en: 'Infinitive (Tumun)', kn: 'ತುಮುನ್ನಂತ ಅವ್ಯಯ' }, upasarga: 'आ', stem_or_dhatu: { en: 'लिङ्ग् + तुमुन् — to embrace', kn: 'ಲಿಙ್ಗ್ + ತುಮುನ್ — ಅಪ್ಪಿಕೊಳ್ಳಲು' }, pratyaya: { en: 'तुमुन्', kn: 'ತುಮುನ್' }, artha: { en: 'to embrace', dev: 'परिष्वक्तुम्', hi: 'गले लगाने के लिए', kn: 'ಅಪ್ಪಿಕೊಳ್ಳಲು' }, context: { en: 'स्नेहेन + आलिङ्गितुम् = स्नेहेनालिङ्गितुम्.', kn: 'ಸ್ನೇಹೇನ + ಆಲಿಂಗಿತುಮ್ = ಸ್ನೇಹೇನಾಲಿಂಗಿತುಮ್.' } },
          { dev: 'मत्तः', iast: 'mattaḥ', category: 'subanta', stem_or_dhatu: { en: 'अस्मद् + तसिल् — from me', kn: 'ಅಸ್ಮದ್ + ತಸಿಲ್ — ನನ್ನಿಂದ' }, linga: 'त्रिलिङ्गम् (All)', vibhakti: 'पञ्चमी (5th · Abl)', vacana: 'एकवचनम् (Sg)', karaka: { en: 'Bhītrārthānāṁ Bhayahetuḥ (Ablative of source of fear: 1.4.25)', kn: 'ಭಯಹೇತು ಪಂಚಮಿ' }, artha: { en: 'of / from me', dev: 'मत्', hi: 'मुझसे', kn: 'ನನಗೆ / ನನ್ನಿಂದ' }, context: { en: 'भी ("to fear") ALWAYS takes 5th case (मत्तः / मत्) for the source of fear!', kn: 'ಭೀ (ಹೆದರು) ಧಾತುವಿನ ಯೋಗದಲ್ಲಿ ಪಂಚಮಿ ವಿಭಕ್ತಿ (ಮತ್ತಃ / ವ್ಯಾಘ್ರಾತ್)!' } },
          { dev: 'बिभेषि', iast: 'bibheṣi', category: 'tinganta', stem_or_dhatu: { en: 'भी (3P) — to fear', kn: 'ಭೀ (೩ಪ) — ಹೆದರು' }, gana: { en: '3rd (Juhotyādi)', kn: '೩ನೇ (ಜುಹೋತ್ಯಾದಿ)' }, lakara: { en: 'लट् (Present)', kn: 'ಲಟ್ (ವರ್ತಮಾನಕಾಲ)' }, purusha: 'मध्यमपुरुषः (2nd)', vacana: 'एकवचनम् (Sg)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'do you fear', dev: 'भयम् अनुभवसि', hi: 'डरते हो', kn: 'ಹೆದರುತ್ತೀಯೆ' }, context: { en: 'Reduplicated 3rd-class verb: बिभेति, बिभेषि, बिभेमि.', kn: 'ಜುಹೋತ್ಯಾದಿ ಗಣ: ಬಿಭೇತಿ, ಬಿಭೇಷಿ, ಬಿಭೇಮಿ.' } },
          { dev: 'सखे', iast: 'sakhe', category: 'subanta', stem_or_dhatu: { en: 'सखि (m.) — friend', kn: 'ಸಖಿ (ಪುಂ.) — ಗೆಳೆಯ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'सम्बोधनम् (Voc)', vacana: 'एकवचनम् (Sg)', artha: { en: 'O friend!', dev: 'हे मित्र!', hi: 'हे मित्र!', kn: 'ಗೆಳೆಯನೇ!' }, context: { en: 'Irregular i-stem: सखा (Nom), सखे (Voc).', kn: 'ಸಖಿ ಶಬ್ದದ ಸಂಬೋಧನಾ ಏಕವಚನ.' } },
          { dev: 'भवता', iast: 'bhavatā', category: 'subanta', stem_or_dhatu: { en: 'भवत् (honorific pron.) — you (sir)', kn: 'ಭವತ್ (ಗೌರವ ಸರ್ವ.) — ತಾವು / ನೀವು' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'तृतीया (3rd · Inst)', vacana: 'एकवचनम् (Sg)', karaka: { en: 'Anukta-kartṛ of उक्तम्', kn: 'ಉಕ್ತಮ್ ಪದದ ಕರ್ತೃ' }, artha: { en: 'by your honour / by you', dev: 'त्वया', hi: 'आपके द्वारा', kn: 'ತಮ್ಮಿಂದ / ನೀವು' }, context: { en: 'Polite ironic tone before dropping to informal त्वम् in the very next sentence!', kn: 'ಮೊದಲು ಗೌರವದ ಭವತಾ, ಮರುಕ್ಷಣದಲ್ಲೇ ವ್ಯಂಗ್ಯವಾಗಿ ತ್ವಮ್!' } },
          { dev: 'दृश्यसे', iast: 'dṛśyase', category: 'tinganta', stem_or_dhatu: { en: 'दृश् (1P) — to appear / be seen', kn: 'ದೃಶ್ (೧ಪ) — ಕಾಣು' }, gana: { en: '1st (Bhvādi) · Karmaṇi', kn: '೧ನೇ (ಭ್ವಾದಿ) · ಕರ್ಮಣಿ' }, lakara: { en: 'लट् (Present)', kn: 'ಲಟ್ (ವರ್ತಮಾನಕಾಲ)' }, purusha: 'मध्यमपुरुषः (2nd)', vacana: 'एकवचनम् (Sg)', pada: 'आत्मनेपदम् (Ātmanepada)', prayoga: 'कर्मणि (Passive)', artha: { en: 'you look / appear', dev: 'प्रतीयसे', hi: 'दिखाई देते हो', kn: 'ಕಾಣುತ್ತೀಯೆ' }, context: { en: '2nd Sg Passive of दृश् agreeing with त्वम्!', kn: 'ತ್ವಮ್ ಕರ್ತೃವಿಗೆ ಮಧ್ಯಮ ಪುರುಷ ಕರ್ಮಣಿ ರೂಪ.' } },
          { dev: 'अवरोहेयम्', iast: 'avaroheyam', category: 'tinganta', upasarga: 'अव', stem_or_dhatu: { en: 'रुह् (1P) — to descend', kn: 'ರುಹ್ (೧ಪ) — ಕೆಳಗಿಳಿ' }, gana: { en: '1st (Bhvādi)', kn: '೧ನೇ (ಭ್ವಾದಿ)' }, lakara: { en: 'विधिलिङ् (Potential)', kn: 'ವಿಧಿಲಿಙ್ (ಸಂಭಾವನಾರ್ಥಕ)' }, purusha: 'उत्तमपुरुषः (1st)', vacana: 'एकवचनम् (Sg)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'could I descend / should I come down', dev: 'अवतरेयम्', hi: 'मैं कैसे उतरूँ', kn: 'ನಾನು ಹೇಗೆ ಇಳಿಯಲಿ' }, context: { en: '1st Sg Potential mood (-एयम्) expressing polite hesitation.', kn: 'ಉತ್ತಮ ಪುರುಷ ವಿಧಿಲಿಙ್ ಏಕವಚನ (-ಏಯಮ್).' } },
        ],
        sandhis: [
          { joined_dev: 'वृक्षादवरोहेयम्', joined_iast: 'vṛkṣād avaroheyam', split_dev: 'वृक्षात् + अवरोहेयम्', split_iast: 'vṛkṣāt + avaroheyam', group: 'व्यञ्जनसन्धिः (Consonant)', type: { en: 'Jaśtva (त् + अ → द् + अ)', kn: 'ಜಶ್ತ್ವ ಸಂಧಿ' }, sutra: { en: 'झलां जशोऽन्ते (8.2.39)', kn: 'ಝಲಾಂ ಜಶೋಽಂತೇ' }, rule: { en: 'Final त् voices to द् before vowel अ.', kn: 'ಸ್ವರದ ಮುಂದೆ ತ್ ದ್ ಆಗುತ್ತದೆ.' } },
        ],
        samasas: [],
        highlights: [
          { en: 'Pāṇini 1.4.25 (भीत्रार्थानां भयहेतुः): the verb भी ("fear") always takes 5th case (मत्तः बिभेषि, व्याघ्रात् भीतः)!', kn: 'ಪಾಣಿನಿ ಸೂತ್ರ ೧.೪.೨೫: ಭೀ (ಹೆದರು) ಧಾತುವಿನ ಯೋಗದಲ್ಲಿ ಪಂಚಮಿ ವಿಭಕ್ತಿ (ಮತ್ತಃ ಬಿಭೇಷಿ, ವ್ಯಾಘ್ರಾದ್ಭೀತಃ)!' },
        ],
      },
      {
        key: '14.5',
        para: 3,
        dev: 'एवं वदत्येव तस्मिन् नातिदूरे व्याघ्रः कश्चित् समाययौ । कुक्कुटः शिरोधरामुन्नमय्य तमीक्षाञ्चक्रे । गोमायुस्तमपृच्छत्—‘भद्र ! किं सादरं वीक्षसे ?’',
        iast: 'evaṁ vadaty eva tasmin nātidūre vyāghraḥ kaścit samāyayau | kukkuṭaḥ śirodharām unnamayya tam īkṣāñcakre | gomāyus tam apṛcchat—‘bhadra! kiṁ sādaraṁ vīkṣase?’',
        padaccheda: { dev: 'एवम् वदति एव तस्मिन् न अतिदूरे व्याघ्रः कश्चित् समाययौ कुक्कुटः शिरोधराम् उन्नमय्य तम् ईक्षाञ्चक्रे गोमायुः तम् अपृच्छत् भद्र किम् सादरम् वीक्षसे', iast: 'evam vadati eva tasmin na atidūre vyāghraḥ kaścit samāyayau kukkuṭaḥ śirodharām unnamayya tam īkṣāñcakre gomāyuḥ tam apṛcchat bhadra kim sādaram vīkṣase' },
        anvaya: { dev: 'तस्मिन् एवं वदति एव, नातिदूरे कश्चित् व्याघ्रः समाययौ । कुक्कुटः शिरोधराम् उन्नमय्य तम् ईक्षाञ्चक्रे । गोमायुः तम् अपृच्छत् — ‘भद्र! सादरं किं वीक्षसे?’', iast: 'tasmin evaṁ vadati eva, nātidūre kaścit vyāghraḥ samāyayau | kukkuṭaḥ śirodharām unnamayya tam īkṣāñcakre | gomāyuḥ tam apṛcchat — ‘bhadra! sādaraṁ kiṁ vīkṣase?’' },
        literal_meaning: {
          en: 'Even as he was speaking thus, a certain tiger arrived not far away. Craning his neck, the rooster looked closely at it. The jackal asked him: "Good friend! What are you gazing at so eagerly?"',
          dev: 'तस्मिन् एवं भाषमाणे एव समीपे कश्चन शार्दूलः आजगाम । कुक्कुटः ग्रीवाम् ऊर्ध्वं कृत्वा तम् अपश्यत् । शृगालः तम् अपृच्छत् — «सखे! एकाग्रतया किं पश्यसि?»',
          hi: 'उसके ऐसा कहते ही पास ही कोई बाघ आ पहुँचा । मुर्गे ने गरदन उठाकर उसकी ओर देखा । सियार ने उससे पूछा — «मित्र! इतनी उत्सुकता से क्या देख रहे हो?»',
          kn: 'ಅವನು ಹೀಗೆ ಮಾತನಾಡುತ್ತಿರುವಾಗಲೇ ಬಹಳ ದೂರವಲ್ಲದ ಕಡೆ ಒಂದು ಹುಲಿ ಬಂತು. ಹುಂಜವು ಕುತ್ತಿಗೆಯನ್ನು ಎತ್ತಿ ಅದನ್ನು ದಿಟ್ಟಿಸಿ ನೋಡಿತು. ನರಿಯು ಅದನ್ನು ಕೇಳಿತು — «ಮಿತ್ರನೇ! ಅಷ್ಟು ಆಸಕ್ತಿಯಿಂದ ಏನನ್ನು ನೋಡುತ್ತಿರುವೆ?»',
        },
        words: [
          { dev: 'वदति', iast: 'vadati', category: 'subanta', subcategory: { en: 'Locative Absolute (Sati Saptamī · Śatṛ)', kn: 'ಸತಿ ಸಪ್ತಮಿ (ಶತೃ ಸಪ್ತಮಿ ಏಕವಚನ)' }, stem_or_dhatu: { en: 'वद् + शतृ — while speaking', kn: 'ವದ್ + ಶತೃ — ಮಾತನಾಡುತ್ತಿರುವಾಗ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'सप्तमी (7th · Loc)', vacana: 'एकवचनम् (Sg)', pratyaya: { en: 'शतृ (Loc Sg)', kn: 'ಶತೃ' }, artha: { en: 'while he was speaking', dev: 'भाषमाणे सति', hi: 'कहते ही (बोलते समय)', kn: 'ಹೇಳುತ್ತಿರುವಾಗಲೇ' }, context: { en: 'Not a finite verb! वदत् (Śatṛ) Loc Sg agreeing with तस्मिन् = "while he was speaking" (Yaṇ: वदति + एव = वदत्येव)!', kn: 'ಇದು ಕ್ರಿಯಾಪದವಲ್ಲ! ವದತ್ ಶತೃವಿನ ಸಪ್ತಮಿ ಏಕವಚನ (ಸತಿ ಸಪ್ತಮಿ: ತಸ್ಮಿನ್ ವದತಿ = ಅವನು ಹೇಳುತ್ತಿರುವಾಗ)!' } },
          { dev: 'समाययौ', iast: 'samāyayau', category: 'tinganta', upasarga: 'सम् + आ', stem_or_dhatu: { en: 'या (2P) — to come / arrive', kn: 'ಯಾ (೨ಪ) — ಬರು' }, gana: { en: '2nd (Adādi)', kn: '೨ನೇ (ಅದಾದಿ)' }, lakara: { en: 'लिट् (Perfect Past)', kn: 'ಲಿಟ್ (ಪರೋಕ್ಷ ಭೂತಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'एकवचनम् (Sg)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'came / arrived', dev: 'आगतवान्', hi: 'आ पहुँचा', kn: 'ಬಂದಿತು' }, context: { en: 'Perfect of आ-ending root या ends in -औ (ययौ).', kn: 'ಆಕಾರಾಂತ ಯಾ ಧಾತುವಿನ ಲಿಟ್: ಯಯೌ.' } },
          { dev: 'शिरोधराम्', iast: 'śirodharām', category: 'subanta', stem_or_dhatu: { en: 'शिरोधरा (f.) — neck (head-bearer)', kn: 'ಶಿರೋಧರಾ (ಸ್ತ್ರೀ.) — ಕುತ್ತಿಗೆ' }, linga: 'स्त्रीलिङ्गम् (Fem)', vibhakti: 'द्वितीया (2nd · Acc)', vacana: 'एकवचनम् (Sg)', samasa_ref: 'शिरोधराम्', artha: { en: 'neck', dev: 'ग्रीवाम्', hi: 'गरदन को', kn: 'ಕುತ್ತಿಗೆಯನ್ನು' }, context: { en: 'Literally "that which holds up the head" (शिरः धरति इति)!', kn: 'ಶಿರಃ ಧರತಿ ಇತಿ ಶಿರೋಧರಾ (ಕುತ್ತಿಗೆ)!' } },
          { dev: 'उन्नमय्य', iast: 'unnamayya', category: 'avyaya', subcategory: { en: 'Causal Lyabanta Gerund', kn: 'ಣಿಜಂತ ಲ್ಯಬಂತ ಅವ್ಯಯ' }, upasarga: 'उद्', stem_or_dhatu: { en: 'नम् + णिच् + ल्यप् — having raised / craned', kn: 'ನಮ್ + ಣಿಚ್ + ಲ್ಯಪ್ — ಮೇಲೆತ್ತಿ' }, pratyaya: { en: 'णिच् + ल्यप्', kn: 'ಣಿಚ್ + ಲ್ಯಪ್' }, artha: { en: 'having craned / raised up', dev: 'उत्थाप्य', hi: 'उठाकर', kn: 'ಮೇಲೆತ್ತಿ' }, context: { en: 'उद् + नमय्य = उन्नमय्य (Anunāsika द् + न् → न्न्).', kn: 'ಉದ್ + ನಮಯ್ಯ = ಉನ್ನಮಯ್ಯ.' } },
          { dev: 'ईक्षाञ्चक्रे', iast: 'īkṣāñcakre', category: 'tinganta', stem_or_dhatu: { en: 'ईक्ष् (1A) — to observe / look at', kn: 'ಈಕ್ಷ್ (೧ಆ) — ನೋಡು / ಗಮನಿಸು' }, gana: { en: '1st (Bhvādi)', kn: '೧ನೇ (ಭ್ವಾದಿ)' }, lakara: { en: 'लिट् (Periphrastic Perfect)', kn: 'ಲಿಟ್ (ಆम्-ಪ್ರತ್ಯಯಾಂತ ಲಿಟ್)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'एकवचनम् (Sg)', pada: 'आत्मनेपदम् (Ātmanepada)', prayoga: 'कर्तरि (Active)', pratyaya: { en: 'आम् + चक्रे', kn: 'ಆಮ್ + ಚಕ್ರೇ' }, artha: { en: 'watched / looked closely at', dev: 'अवलोकयामास', hi: 'ध्यान से देखा', kn: 'ದಿಟ್ಟಿಸಿ ನೋಡಿತು' }, context: { en: 'Classic Periphrastic Perfect (ईक्षाम् + चक्रे) — vowel-initial heavy roots take आम् + चक्रे (Pāṇ. 3.1.36)!', kn: 'ಗುರುಮತ್ ಆಜಾದಿ ಧಾತುಗಳಿಗೆ ಆಮ್ + ಚಕ್ರೇ ಲಿಟ್ (ಈಕ್ಷಾಂಚಕ್ರೇ)!' } },
          { dev: 'गोमायुः', iast: 'gomāyuḥ', category: 'subanta', stem_or_dhatu: { en: 'गोमायु (m.) — jackal', kn: 'ಗೋಮಾಯು (ಪುಂ.) — ನರಿ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', artha: { en: 'jackal', dev: 'शृगालः', hi: 'सियार', kn: 'ನರಿ' }, context: { en: '3rd of 5 jackal synonyms in this story!', kn: 'ಕಥೆಯಲ್ಲಿನ ೩ನೇ ನರಿ ಪರ್ಯಾಯ: ಗೋಮಾಯು!' } },
          { dev: 'वीक्षसे', iast: 'vīkṣase', category: 'tinganta', upasarga: 'वि', stem_or_dhatu: { en: 'ईक्ष् (1A) — to gaze at / look closely', kn: 'ಈಕ್ಷ್ (೧ಆ) — ನೋಡು' }, gana: { en: '1st (Bhvādi)', kn: '೧ನೇ (ಭ್ವಾದಿ)' }, lakara: { en: 'लट् (Present)', kn: 'ಲಟ್ (ವರ್ತಮಾನಕಾಲ)' }, purusha: 'मध्यमपुरुषः (2nd)', vacana: 'एकवचनम् (Sg)', pada: 'आत्मनेपदम् (Ātmanepada)', prayoga: 'कर्तरि (Active)', artha: { en: 'are you looking at', dev: 'पश्यसि', hi: 'देख रहे हो', kn: 'ನೋಡುತ್ತಿರುವೆ' }, context: { en: 'वि + ईक्षसे = वीक्षसे (Savarṇa-dīrgha इ + ई → ई).', kn: 'ವಿ + ಈಕ್ಷಸೇ = ವೀಕ್ಷಸೇ.' } },
        ],
        sandhis: [
          { joined_dev: 'वदत्येव', joined_iast: 'vadaty eva', split_dev: 'वदति + एव', split_iast: 'vadati + eva', group: 'स्वरसन्धिः (Vowel)', type: { en: 'Yaṇ Sandhi (इ + ए → ये)', kn: 'ಯಣ್ ಸ್ವರಸಂಧಿ' }, sutra: { en: 'इको यणचि (6.1.77)', kn: 'ಇಕೋ ಯಣಚಿ' }, rule: { en: 'इ before dissimilar vowel ए becomes य्.', kn: 'ಏ ಮುಂದೆ ಇ ಯ್ ಆಗುತ್ತದೆ.' } },
        ],
        samasas: [
          { compound_dev: 'शिरोधराम्', compound_iast: 'śirodharām', vigraha_dev: 'शिरः धरति इति, ताम्', vigraha_iast: 'śiraḥ dharati iti, tām', type: { en: 'Upapada Tatpuruṣa', kn: 'ಉಪಪದ ತತ್ಪುರುಷ' }, meaning: { en: 'the neck (lit. bearer of the head)', kn: 'ಕುತ್ತಿಗೆ (ತಲೆಯನ್ನು ಹೊರುವುದು)' } },
        ],
        highlights: [
          { en: 'Watch out for false-friend वदति here: तस्मिन् वदति is NOT "he speaks"—it is Locative Singular of वदत् ("while he was speaking")!', kn: 'ಎಚ್ಚರಿಕೆ! «ತಸ್ಮಿನ್ ವದತಿ» ಕ್ರಿಯಾಪದವಲ್ಲ — ಅದು ವದತ್ ಶತೃವಿನ ಸಪ್ತಮಿ ಏಕವಚನ («ಅವನು ಹೇಳುತ್ತಿರುವಾಗ»)!' },
        ],
      },
      {
        key: '14.6',
        para: 3,
        dev: 'कुक्कुट आह—‘सखे ! नातिदूरे व्याघ्र आगच्छति’ । क्रोष्टा भीतः—‘भद्र ! यद्येवं नमस्ते । समयान्तरे त्वां भूयो द्रक्ष्यामि’ इत्युक्त्वा प्रस्थितः ॥',
        iast: 'kukkuṭa āha—‘sakhe! nātidūre vyāghra āgacchati’ | kroṣṭā bhītaḥ—‘bhadra! yady evaṁ namas te | samayāntare tvāṁ bhūyo drakṣyāmi’ ity uktvā prasthitaḥ ||',
        padaccheda: { dev: 'कुक्कुटः आह सखे न अतिदूरे व्याघ्रः आगच्छति क्रोष्टा भीतः भद्र यदि एवम् नमः ते समयान्तरे त्वाम् भूयः द्रक्ष्यामि इति उक्त्वा प्रस्थितः', iast: 'kukkuṭaḥ āha sakhe na atidūre vyāghraḥ āgacchati kroṣṭā bhītaḥ bhadra yadi evam namaḥ te samayāntare tvām bhūyaḥ drakṣyāmi iti uktvā prasthitaḥ' },
        anvaya: { dev: 'कुक्कुटः आह — ‘सखे! नातिदूरे व्याघ्रः आगच्छति’ । भीतः क्रोष्टा — ‘भद्र! यदि एवं, ते नमः । समयान्तरे त्वां भूयः द्रक्ष्यामि’ इति उक्त्वा प्रस्थितः ।', iast: 'kukkuṭaḥ āha — ‘sakhe! nātidūre vyāghraḥ āgacchati’ | bhītaḥ kroṣṭā — ‘bhadra! yadi evaṁ, te namaḥ | samayāntare tvāṁ bhūyaḥ drakṣyāmi’ iti uktvā prasthitaḥ |' },
        literal_meaning: {
          en: 'The rooster said: "Friend! Not far away a tiger is coming!" Terrified, the jackal exclaimed: "Good sir! If so, goodbye to you! I shall see you again another time"—and saying so, he set off.',
          dev: 'कुक्कुटः अवदत् — «मित्र! समीप एव शार्दूलः आयाति» । भीतः शृगालः — «भद्र! यदि तथा तर्हि तुभ्यं नमः (गच्छामि) । कालान्तरे त्वां पुनः मिलिष्यामि» इति वदन् प्रयातः ।',
          hi: 'मुर्गे ने कहा — «मित्र! पास ही एक बाघ आ रहा है ।» डरा हुआ सियार बोला — «भद्र! यदि ऐसा है तो तुम्हें नमस्कार! फिर किसी दूसरे समय तुमसे मिलूँगा» — यह कहकर वह चल पड़ा ।',
          kn: 'ಹುಂಜವು ಹೇಳಿತು — «ಗೆಳೆಯನೇ! ಬಹಳ ಹತ್ತಿರದಲ್ಲೇ ಒಂದು ಹುಲಿ ಬರುತ್ತಿದೆ!» ಹೆದರಿದ ನರಿಯು — «ಮಿತ್ರನೇ! ಹಾಗಿದ್ದರೆ ನಿನಗೆ ನಮಸ್ಕಾರ! ಮತ್ತೊಂದು ಸಮಯದಲ್ಲಿ ನಿನ್ನನ್ನು ಪುನಃ ಕಾಣುತ್ತೇನೆ» ಎಂದು ಹೇಳಿ ಹೊರಟುಬಿಟ್ಟಿತು.',
        },
        words: [
          { dev: 'क्रोष्टा', iast: 'kroṣṭā', category: 'subanta', stem_or_dhatu: { en: 'क्रोष्टृ / क्रोष्टु (m.) — jackal (lit. howler)', kn: 'ಕ್ರೋಷ್ಟೃ (ಪುಂ.) — ನರಿ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', artha: { en: 'jackal', dev: 'शृगालः', hi: 'सियार', kn: 'ನರಿ' }, context: { en: '4th of 5 jackal synonyms (famous irregular Pāṇinian stem क्रोष्टु/क्रोष्टृ → Nom Sg क्रोष्टा)!', kn: '೪ನೇ ನರಿ ಪರ್ಯಾಯ: ಕ್ರೋಷ್ಟಾ (ಕೂಗುವವನು = ನರಿ)!' } },
          { dev: 'नमः', iast: 'namaḥ', category: 'avyaya', artha: { en: 'salutation / goodbye!', dev: 'प्रणामः', hi: 'नमस्कार (विदाई)', kn: 'ನಮಸ್ಕಾರ!' }, context: { en: 'नमः governs 4th case (ते = तुभ्यम्); नमः + ते = नमस्ते (Visarga Satva).', kn: 'ನಮಃ ಯೋಗದಲ್ಲಿ ಚತುರ್ಥಿ ವಿಭಕ್ತಿ (ತೇ = ತುಭ್ಯಮ್).' } },
          { dev: 'समयान्तरे', iast: 'samayāntare', category: 'subanta', stem_or_dhatu: { en: 'समयान्तर (n.) — another time', kn: 'ಸಮಯಾಂತರ (ನಪುಂ.) — ಮತ್ತೊಂದು ಸಮಯ' }, linga: 'नपुंसकलिङ्गम् (Neut)', vibhakti: 'सप्तमी (7th · Loc)', vacana: 'एकवचनम् (Sg)', samasa_ref: 'समयान्तरे', artha: { en: 'at another time', dev: 'अन्यस्मिन् काले', hi: 'दूसरे समय में', kn: 'ಮತ್ತೊಂದು ಸಮಯದಲ್ಲಿ' }, context: { en: 'Notice! Here समय means "time" (कालः), playing right off "treaty" (संवित्) in 14.2!', kn: 'ಇಲ್ಲಿ ಸಮಯ ಎಂದರೆ «ಕಾಲ» — ೧೪.೨ ರಲ್ಲಿ «ಒಪ್ಪಂದ»! ನಾನಾರ್ಥದ ಸೊಗಸು!' } },
          { dev: 'भूयः', iast: 'bhūyaḥ', category: 'avyaya', artha: { en: 'again', dev: 'पुनः', hi: 'फिर / पुनः', kn: 'ಮತ್ತೆ / ಪುನಃ' }, context: { en: 'Indeclinable adverb; अः + द् → ओ (भूयो द्रक्ष्यामि).', kn: 'ಮತ್ತೆ ಎಂಬ ಅವ್ಯಯ.' } },
          { dev: 'द्रक्ष्यामि', iast: 'drakṣyāmi', category: 'tinganta', stem_or_dhatu: { en: 'दृश् (1P) — to see', kn: 'ದೃಶ್ (೧ಪ) — ನೋಡು / ಕಾಣು' }, gana: { en: '1st (Bhvādi)', kn: '೧ನೇ (ಭ್ವಾದಿ)' }, lakara: { en: 'लृट् (Future)', kn: 'ಲೃಟ್ (ಭವಿಷ್ಯತ್ಕಾಲ)' }, purusha: 'उत्तमपुरुषः (1st)', vacana: 'एकवचनम् (Sg)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'I shall see', dev: 'अवलोकयिष्यामि', hi: 'देखूँगा / मिलूँगा', kn: 'ನೋಡುತ್ತೇನೆ / ಕಾಣುತ್ತೇನೆ' }, context: { en: 'Important irregular Future of दृश्: द्रक्ष्यति, द्रक्ष्यसि, द्रक्ष्यामि!', kn: 'ದೃಶ್ ಧಾತುವಿನ ಭವಿಷ್ಯತ್ಕಾಲ: ದ್ರಕ್ಷ್ಯತಿ, ದ್ರಕ್ಷ್ಯಾಮಿ!' } },
          { dev: 'प्रस्थितः', iast: 'prasthitaḥ', category: 'subanta', subcategory: { en: 'Past Participle (Kta)', kn: 'ಭೂತಕೃದಂತ (ಕ್ತ)' }, upasarga: 'प्र', stem_or_dhatu: { en: 'स्था + क्त — set out / departed', kn: 'ಸ್ಥಾ + ಕ್ತ — ಹೊರಟನು' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', pratyaya: { en: 'क्त (Active sense with motion root)', kn: 'ಕ್ತ' }, artha: { en: 'set out / started off', dev: 'प्रचलितः', hi: 'चल पड़ा', kn: 'ಹೊರಟನು' }, context: { en: 'Motion roots take क्त in an active sense (प्रस्थितः = "he departed").', kn: 'ಗತ್ಯರ್ಥಕ ಧಾತುಗಳಲ್ಲಿ ಕ್ತ ಕರ್ತರಿ ಅರ್ಥದಲ್ಲಿ ಬರುತ್ತದೆ.' } },
        ],
        sandhis: [
          { joined_dev: 'यद्येवम्', joined_iast: 'yady evam', split_dev: 'यदि + एवम्', split_iast: 'yadi + evam', group: 'स्वरसन्धिः (Vowel)', type: { en: 'Yaṇ Sandhi (इ + ए → ये)', kn: 'ಯಣ್ ಸ್ವರಸಂಧಿ' }, sutra: { en: 'इको यणचि (6.1.77)', kn: 'ಇಕೋ ಯಣಚಿ' }, rule: { en: 'इ before ए becomes य्.', kn: 'ಏ ಮುಂದೆ ಇ ಯ್ ಆಗುತ್ತದೆ.' } },
          { joined_dev: 'इत्युक्त्वा', joined_iast: 'ity uktvā', split_dev: 'इति + उक्त्वा', split_iast: 'iti + uktvā', group: 'स्वरसन्धिः (Vowel)', type: { en: 'Yaṇ Sandhi (इ + उ → यु)', kn: 'ಯಣ್ ಸ್ವರಸಂಧಿ' }, sutra: { en: 'इको यणचि (6.1.77)', kn: 'ಇಕೋ ಯಣಚಿ' }, rule: { en: 'इ before उ becomes य्.', kn: 'ಉ ಮುಂದೆ ಇ ಯ್ ಆಗುತ್ತದೆ.' } },
        ],
        samasas: [
          { compound_dev: 'समयान्तरे', compound_iast: 'samayāntare', vigraha_dev: 'अन्यः समयः = समयान्तरम्, तस्मिन्', vigraha_iast: 'anyaḥ samayaḥ, tasmin', type: { en: 'Nitya Samāsa', kn: 'ನಿತ್ಯ ಸಮಾಸ' }, meaning: { en: 'at another time', kn: 'ಮತ್ತೊಂದು ಸಮಯದಲ್ಲಿ' } },
        ],
        highlights: [
          { en: 'Clever pun on समय: first "treaty" (समयः कृतः), now "time" (समयान्तरे = "some other time")!', kn: '«ಸಮಯ» ಪದದ ಎರಡು ಅರ್ಥಗಳ ಸೊಗಸಾದ ಬಳಕೆ: ಮೊದಲು «ಒಪ್ಪಂದ», ಈಗ «ಕಾಲ» (ಸಮಯಾಂತರೇ)!' },
        ],
      },
      {
        key: '14.7',
        para: 4,
        dev: 'कुक्कुटस्तं सस्मितमाह—‘हंहो मा गमः । अहं तरोरवरोहामि । त्वं मां स्नेहेनालिङ्गिष्यसि । ‘सर्वैः स्नेहेन वर्तितव्यम्’ इति समये स्थिते किमिति त्वं व्याघ्राद्भीतः !’—इति । शृगालः ‘न खलु घातुकाः समयमनुवर्तिष्यन्ते !’ इति वदन् द्रुतं पलायितः ॥',
        iast: 'kukkuṭas taṁ sasmitam āha—‘haṁho mā gamaḥ | ahaṁ taror avarohāmi | tvaṁ māṁ snehenāliṅgiṣyasi | ‘sarvaiḥ snehena vartitavyam’ iti samaye sthite kim iti tvaṁ vyāghrād bhītaḥ!’—iti | śṛgālaḥ ‘na khalu ghātukāḥ samayam anuvartiṣyante!’ iti vadan drutaṁ palāyitaḥ ||',
        padaccheda: { dev: 'कुक्कुटः तम् सस्मितम् आह हंहो मा गमः अहम् तरोः अवरोहामि त्वम् माम् स्नेहेन आलिङ्गिष्यसि सर्वैः स्नेहेन वर्तितव्यम् इति समये स्थिते किम् इति त्वम् व्याघ्रात् भीतः इति शृगालः न खलु घातुकाः समयम् अनुवर्तिष्यन्ते इति वदन् द्रुतम् पलायितः', iast: 'kukkuṭaḥ tam sasmitam āha haṁho mā gamaḥ aham taroḥ avarohāmi tvam mām snehena āliṅgiṣyasi sarvaiḥ snehena vartitavyam iti samaye sthite kim iti tvam vyāghrāt bhītaḥ iti śṛgālaḥ na khalu ghātukāḥ samayam anuvartiṣyante iti vadan drutam palāyitaḥ' },
        anvaya: { dev: 'कुक्कुटः तं सस्मितम् आह — ‘हंहो! मा गमः । अहं तरोः अवरोहामि । त्वं मां स्नेहेन आलिङ्गिष्यसि । ‘सर्वैः स्नेहेन वर्तितव्यम्’ इति समये स्थिते त्वं व्याघ्रात् किम् इति भीतः!’ इति । शृगालः ‘घातुकाः समयं न खलु अनुवर्तिष्यन्ते!’ इति वदन् द्रुतं पलायितः ।', iast: 'kukkuṭaḥ taṁ sasmitam āha — ‘haṁho! mā gamaḥ | ahaṁ taroḥ avarohāmi | tvaṁ māṁ snehena āliṅgiṣyasi | ‘sarvaiḥ snehena vartitavyam’ iti samaye sthite tvaṁ vyāghrāt kim iti bhītaḥ!’ iti | śṛgālaḥ ‘ghātukāḥ samayaṁ na khalu anuvartiṣyante!’ iti vadan drutaṁ palāyitaḥ |' },
        literal_meaning: {
          en: 'The rooster said to him with a smile: "Hey, don\'t go! I\'m coming down from the tree! You\'re going to embrace me affectionately! When the treaty stands that \'all must act with love\', why are you scared of a tiger?" The jackal blurted out: "Cruel beasts certainly won\'t obey the treaty!"—and fled swiftly.',
          dev: 'कुक्कुटः तं मन्दहासेन अवदत् — «भोः! मा गच्छ । अहं वृक्षात् अवतरामि, त्वं मां प्रीत्या आलिङ्गिष्यसि । सर्वैः मैत्र्या वर्तितव्यम् इति संविदि स्थितायां त्वं किमर्थं व्याघ्रात् बिभेषि?» इति । शृगालः «हिंसकाः नूनं समयं न पालयिष्यन्ति!» इति ब्रुवन् शीघ्रं पलायितः ।',
          hi: 'मुर्गे ने मुस्कुराते हुए उससे कहा — «अरे, मत जाओ! मैं पेड़ से उतर रहा हूँ । तुम मुझे प्रेम से गले लगाओगे । जब «सबको प्रेम से रहना चाहिए» ऐसा समझौता है तो तुम बाघ से क्यों डर रहे हो?» सियार «हिंसक प्राणी भला समझौते का पालन थोड़े ही करेंगे!» यह कहता हुआ तेजी से भाग गया ।',
          kn: 'ಹುಂಜವು ನಗುತ್ತಾ ಅದಕ್ಕೆ ಹೇಳಿತು — «ಓಹೋ! ಹೋಗಬೇಡ! ನಾನು ಮರದಿಂದ ಇಳಿಯುತ್ತಿದ್ದೇನೆ. ನೀನು ನನ್ನನ್ನು ಪ್ರೀತಿಯಿಂದ ಅಪ್ಪಿಕೊಳ್ಳುವೆ. «ಎಲ್ಲರೂ ಸ್ನೇಹದಿಂದಿರಬೇಕು» ಎಂಬ ಒಪ್ಪಂದವಿರುವಾಗ ನೀನೇಕೆ ಹುಲಿಗೆ ಹೆದರುತ್ತೀಯೆ?» ನರಿಯು «ಕ್ರೂರ ಪ್ರಾಣಿಗಳು ಖಂಡಿತ ಒಪ್ಪಂದವನ್ನು ಪಾಲಿಸುವುದಿಲ್ಲ!» ಎಂದು ಹೇಳುತ್ತಾ ವೇಗವಾಗಿ ಓಡಿಹೋಯಿತು.',
        },
        words: [
          { dev: 'सस्मितम्', iast: 'sasmitam', category: 'avyaya', samasa_ref: 'सस्मितम्', artha: { en: 'with a smile / smilingly', dev: 'मन्दहासेन सह', hi: 'मुस्कुराते हुए', kn: 'ಮುಗುಳ್ನಗುತ್ತಾ' }, context: { en: 'Adverbial compound: स्मितेन सहितं यथा स्यात् तथा.', kn: 'ಕ್ರಿಯಾವಿಶೇಷಣ (ನಗುತ್ತಾ).' } },
          { dev: 'मा', iast: 'mā', category: 'avyaya', artha: { en: 'do not! (prohibitive)', dev: 'निषेधार्थकम् अव्ययम्', hi: 'मत (निषेध)', kn: 'ಬೇಡ (ನಿಷೇಧ)' }, context: { en: 'Classical prohibition uses मा + augmentless Aorist (मा गमः = "do not go", Pāṇ. 3.3.175 & 6.4.74)!', kn: 'ಪಾಣಿನಿ ೩.೩.೧೭೫: ಮಾ + ಅಡಾಗಮರಹಿತ ಲುಙ್ = ಮಾ ಗಮಃ («ಹೋಗಬೇಡ»)!' } },
          { dev: 'गमः', iast: 'gamaḥ', category: 'tinganta', stem_or_dhatu: { en: 'गम् (1P) — to go', kn: 'ಗಮ್ (೧ಪ) — ಹೋಗು' }, gana: { en: '1st (Bhvādi)', kn: '೧ನೇ (ಭ್ವಾದಿ)' }, lakara: { en: 'लुङ् (Injunctive / Mā-yoge Luṅ)', kn: 'ಲುಙ್ (ಮಾ-ಯೋಗದಲ್ಲಿ ಅಡಾಗಮರಹಿತ)' }, purusha: 'मध्यमपुरुषः (2nd)', vacana: 'एकवचनम् (Sg)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: '(do not) go!', dev: '(मा) गच्छ', hi: '(मत) जाओ', kn: '(ಹೋಗ)ಬೇಡ' }, context: { en: 'अगमः drops augment अ- after मा (न माङ्योगे 6.4.74) → मा गमः!', kn: 'ನ ಮಾಙ್ಯೋಗೇ (೬.೪.೭೪) — ಮಾ ಮುಂದೆ ಅಗಮಃ → ಗಮಃ!' } },
          { dev: 'आलिङ्गिष्यसि', iast: 'āliṅgiṣyasi', category: 'tinganta', upasarga: 'आ', stem_or_dhatu: { en: 'लिङ्ग् (1P) — to embrace', kn: 'ಲಿಙ್ಗ್ (೧ಪ) — ಅಪ್ಪಿಕೊ' }, gana: { en: '1st (Bhvādi)', kn: '೧ನೇ (ಭ್ವಾದಿ)' }, lakara: { en: 'लृट् (Future)', kn: 'ಲೃಟ್ (ಭವಿಷ್ಯತ್ಕಾಲ)' }, purusha: 'मध्यमपुरुषः (2nd)', vacana: 'एकवचनम् (Sg)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'you will embrace', dev: 'परिष्वक्ष्यसे', hi: 'गले लगाओगे', kn: 'ಅಪ್ಪಿಕೊಳ್ಳುವೆ' }, context: { en: '2nd Sg Future teasing the fleeing jackal!', kn: 'ಓಡುತ್ತಿರುವ ನರಿಯನ್ನು ಕೀಟಲೆ ಮಾಡುತ್ತಾ ಭವಿಷ್ಯತ್ಕಾಲ.' } },
          { dev: 'शृगालः', iast: 'śṛgālaḥ', category: 'subanta', stem_or_dhatu: { en: 'शृगाल (m.) — jackal', kn: 'ಶೃಗಾಲ (ಪುಂ.) — ನರಿ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', artha: { en: 'jackal', dev: 'जम्बुकः', hi: 'सियार', kn: 'ನರಿ' }, context: { en: '5th and final jackal synonym in the story (जम्बुक, वञ्चक, गोमायु, क्रोष्टा, शृगाल)!', kn: 'ಕಥೆಯಲ್ಲಿನ ೫ನೇ ನರಿ ಪರ್ಯಾಯ: ಶೃಗಾಲ!' } },
          { dev: 'घातुकाः', iast: 'ghātukāḥ', category: 'subanta', stem_or_dhatu: { en: 'घातुक (a. m.) ← हन् + उकञ् — murderous / cruel predators', kn: 'ಘಾತುಕ (ವಿ. ಪುಂ.) — ಕ್ರೂರ / ಹಿಂಸಕ ಪ್ರಾಣಿಗಳು' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'बहुवचनम् (Pl)', pratyaya: { en: 'उकञ् (habitual agent: Pāṇ. 3.2.154)', kn: 'ಉಕಞ್' }, artha: { en: 'cruel predators / killers', dev: 'हिंसकाः', hi: 'हिंसक प्राणी', kn: 'ಕ್ರೂರ ಪ್ರಾಣಿಗಳು' }, context: { en: 'हन् + उकञ् = घातुक ("one disposed to kill").', kn: 'ಹನ್ + ಉಕಞ್ = ಘಾತುಕ (ಕೊಲ್ಲುವ ಸ್ವಭಾವದವನು).' } },
          { dev: 'अनुवर्तिष्यन्ते', iast: 'anuvartiṣyante', category: 'tinganta', upasarga: 'अनु', stem_or_dhatu: { en: 'वृत् (1A) — to follow / abide by', kn: 'ವೃತ್ (೧ಆ) — ಅನುಸರಿಸು / ಪಾಲಿಸು' }, gana: { en: '1st (Bhvādi)', kn: '೧ನೇ (ಭ್ವಾದಿ)' }, lakara: { en: 'लृट् (Future)', kn: 'ಲೃಟ್ (ಭವಿಷ್ಯತ್ಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'बहुवचनम् (Pl)', pada: 'आत्मनेपदम् (Ātmanepada)', prayoga: 'कर्तरि (Active)', artha: { en: 'will follow / obey', dev: 'पालयिष्यन्ति', hi: 'पालन करेंगे', kn: 'ಪಾಲಿಸುತ್ತವೆ' }, context: { en: 'Ātmanepada future plural of अनु + वृत्.', kn: 'ಅನು + ವೃತ್ ಆತ್ಮನೇಪದ ಭವಿಷ್ಯತ್ಕಾಲ ಬಹುವಚನ.' } },
          { dev: 'पलायितः', iast: 'palāyitaḥ', category: 'subanta', subcategory: { en: 'Past Participle (Kta)', kn: 'ಭೂತಕೃದಂತ (ಕ್ತ)' }, upasarga: 'परा', stem_or_dhatu: { en: 'अय् + क्त (र् → ल्) — fled / ran away', kn: 'ಅಯ್ + ಕ್ತ — ಓಡಿಹೋಯಿತು' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', pratyaya: { en: 'क्त', kn: 'ಕ್ತ' }, artha: { en: 'fled / ran away', dev: 'अपसृतः', hi: 'भाग गया', kn: 'ಓಡಿಹೋಯಿತು' }, context: { en: 'परा + अय् → पलाय् (Pāṇ. 8.2.19 उपसर्गस्यायतौ र् → ल्).', kn: 'ಪರಾ + ಅಯ್ → ಪಲಾಯ್ (ರಕಾರಕ್ಕೆ ಲಕಾರ).' } },
        ],
        sandhis: [
          { joined_dev: 'व्याघ्राद्भीतः', joined_iast: 'vyāghrād bhītaḥ', split_dev: 'व्याघ्रात् + भीतः', split_iast: 'vyāghrāt + bhītaḥ', group: 'व्यञ्जनसन्धिः (Consonant)', type: { en: 'Jaśtva (त् + भ् → द्भ्)', kn: 'ಜಶ್ತ್ವ ಸಂಧಿ' }, sutra: { en: 'झलां जशोऽन्ते (8.2.39)', kn: 'ಝಲಾಂ ಜಶೋಽಂತೇ' }, rule: { en: 'त् before voiced भ् becomes द्.', kn: 'ಭ್ ಮುಂದೆ ತ್ ದ್ ಆಗುತ್ತದೆ.' } },
        ],
        samasas: [
          { compound_dev: 'सस्मितम्', compound_iast: 'sasmitam', vigraha_dev: 'स्मितेन सहितं यथा स्यात् तथा', vigraha_iast: 'smitena sahitaṁ yathā syāt tathā', type: { en: 'Avyayībhāva / Adverbial Bahuvrīhi', kn: 'ಕ್ರಿಯಾವಿಶೇಷಣ ಸಮಾಸ' }, meaning: { en: 'with a smile', kn: 'ಮುಗುಳ್ನಗುತ್ತಾ' } },
        ],
        highlights: [
          { en: 'Masterful Pāṇinian gem: मा गमः ("Do not go!") — augmentless Aorist after prohibitive मा (Pāṇ. 3.3.175 & 6.4.74)!', kn: 'ಪಾಣಿನೀಯ ರತ್ನ: ಮಾ ಗಮಃ («ಹೋಗಬೇಡ!») — ಮಾ ಯೋಗದಲ್ಲಿ ಅಡಾಗಮರಹಿತ ಲುಙ್!' },
        ],
      },
    ],
    questions: [
      { q: '१. कुक्कुटः किन्निमित्तं तरोः शिखरमारोहत् ?', a: 'बुभुक्षितं जम्बुकम् अवेक्ष्य कुक्कुटः आत्मरक्षणाय तरोः शिखरमारोहत् ।', en: 'Why did the rooster climb to the treetop? — Upon seeing the hungry jackal, to save himself.' },
      { q: '२. मृगैः पक्षिभिश्च सम्भूय कः समयः कृतः ?', a: '«न कोऽपि कस्मा अपीतः परं द्रुह्येत्, न कमपि पीडयेत्, किन्तु सर्वैः स्नेहेन वर्तितव्यम्; य एनं समयमुल्लङ्घते स तीव्रं दण्ड्येत» इति समयः कृतः (इति जम्बुकोऽवदत्) ।', en: 'What treaty was supposedly made by beasts and birds? — None shall harm anyone, all must live in love, and violators shall be severely punished.' },
      { q: '३. व्याघ्रः कदा कुत्र समाययौ ?', a: 'कुक्कुटे एवं वदत्येव नातिदूरे कश्चित् व्याघ्रः समाययौ ।', en: 'When and where did the tiger arrive? — Right while the rooster was speaking, not far away.' },
      { q: '४. कुक्कुटः सस्मितं किम् आह ?', a: '«हंहो मा गमः । अहं तरोरवरोहामि । त्वं मां स्नेहेनालिङ्गिष्यसि । ‘सर्वैः स्नेहेन वर्तितव्यम्’ इति समये स्थिते किमिति त्वं व्याघ्राद्भीतः!» इति सस्मितम् आह ।', en: 'What did the rooster say with a smile? — "Don\'t go! I\'m coming down for your hug! Why fear a tiger when there\'s a peace treaty?"' },
      { q: '५. किं वदन् जम्बुकः द्रुतं पलायितः ?', a: '«न खलु घातुकाः समयमनुवर्तिष्यन्ते!» इति वदन् जम्बुकः द्रुतं पलायितः ।', en: 'Saying what did the jackal flee swiftly? — "Predators surely won\'t obey the treaty!"' },
      { q: '६. जम्बुकस्य पर्यायान् वदत ॥', a: 'जम्बुकः, वञ्चकः, गोमायुः, क्रोष्टा (क्रोष्टुः), शृगालः, फेरवः, फेरुः, शिवः (शिवा) — एते जम्बुकस्य पर्यायाः (अस्मिन्नेव पाठे पञ्च प्रयुक्ताः!) ।', en: 'Give synonyms of Jackal — जम्बुकः, वञ्चकः, गोमायुः, क्रोष्टा, शृगालः (all 5 appear right inside this story!).' },
    ],
    grammarNotes: [
      {
        title: { en: '2) Ayavāyāva Sandhi (अयवायाव सन्धिः · एचोऽयवायावः)', dev: '२) अयवायाव सन्धिः', hi: '२) अयवायाव (अयादि) संधि', kn: '೨) ಅಯವಾಯಾವ (ಅಯಾದಿ) ಸಂಧಿ' },
        explanation: {
          en: 'Before a following vowel, ए, ओ, ऐ, औ become अय्, अव्, आय्, आव् respectively (Pāṇ. 6.1.78). At the end of a word, the final य् or व् may optionally be dropped (लोपः शाकल्यस्य 8.3.19), leaving two valid forms!',
          dev: 'स्वरे परे «ए, ओ, ऐ, औ» एषां क्रमात् «अय्, अव्, आय्, आव्» आदेशाः भवन्ति; पदान्ते यकारवकारयोः लोपः विकल्पेन भवति —',
          hi: 'स्वर के पहले «ए, ओ, ऐ, औ» के क्रमशः «अय्, अव्, आय्, आव्» हो जाते हैं; पदान्त य्/व् का विकल्प से लोप भी होता है —',
          kn: 'ಸ್ವರದ ಮುಂದೆ ಏ, ಓ, ಐ, ಔ ಗಳಿಗೆ ಕ್ರಮವಾಗಿ ಅಯ್, ಅವ್, ಆಯ್, ಆವ್ ಆದೇಶಗಳಾಗುತ್ತವೆ; ಪದಾಂತದ ಯ್/ವ್ ವಿಕಲ್ಪವಾಗಿ ಲೋಪವಾಗಬಹುದು —',
        },
        examples: [
          { left: 'एते + आगताः', right: 'एतयागताः / एत आगताः' },
          { left: 'शम्भो + एहि', right: 'शम्भवेहि / शम्भ एहि' },
          { left: 'तस्मै + आह', right: 'तस्मायाह / तस्मा आह' },
          { left: 'मघौ + इह', right: 'मघाविह / मघा इह' },
        ],
      },
      {
        title: { en: '3) Fill in with Directional Indeclinables (अग्रतः, पृष्ठतः, परितः, उभयतः)', dev: '३) अग्रतः, पृष्ठतः, परितः, उभयतः — वाक्यानि पूरयत', hi: '३) दिशासूचक अव्ययों से वाक्य पूर्ण करें', kn: '೩) ದಿಕ್ಸೂಚಕ ಅವ್ಯಯಗಳಿಂದ ವಾಕ್ಯಗಳನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ' },
        explanation: {
          en: 'Complete each sentence with the fitting spatial adverb: अग्रतः (in front), पृष्ठतः (from behind), परितः (all around), उभयतः (from both sides):',
          dev: 'एतैः अव्ययैः यथायोगं वाक्यानि पूरयत —',
          hi: 'उपयुक्त अव्यय भरकर वाक्य पूर्ण करें —',
          kn: 'ಸೂಕ್ತವಾದ ಅವ್ಯಯಗಳನ್ನು ತುಂಬಿಸಿ ವಾಕ್ಯಗಳನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ —',
        },
        examples: [
          { left: '१) व्याघ्रः — आगत्य गोपालं व्यापादयत् ।', right: 'पृष्ठतः (from behind)' },
          { left: '२) वृषभः शकटस्य — युगे बध्यते ।', right: 'अग्रतः (in front of)' },
          { left: '३) क्रीडाकाले बालैः रज्जुः — आकृष्यते ।', right: 'उभयतः (from both sides)' },
          { left: '४) अस्माकं पाठशालायां — प्राकारो वर्तते ॥', right: 'परितः (all around)' },
        ],
      },
      {
        title: { en: '5) Nānārtha — 5 Meanings of समय (नानार्थाः)', dev: '५) नानार्थाः — «समय» पदस्य ५ अर्थाः', hi: '५) नानार्थ — «समय» के ५ अर्थ', kn: '೫) ನಾನಾರ್ಥ — «ಸಮಯ» ಪದದ ೫ ಅರ್ಥಗಳು' },
        explanation: {
          en: 'Amarakośa verse: समयाः शपथाचारकालसिद्धान्तसंविदः ॥ The single Sanskrit word समय carries 5 distinct classical meanings:',
          dev: 'समयाः शपथाचारकालसिद्धान्तसंविदः ॥ इति अमरकोशानुसारं समयशब्दस्य पञ्च अर्थाः —',
          hi: 'अमरकोश के अनुसार «समय» शब्द के ५ अर्थ हैं —',
          kn: 'ಅಮರಕೋಶದ ಪ್ರಕಾರ «ಸಮಯ» ಪದಕ್ಕೆ ೫ ಅರ್ಥಗಳಿವೆ —',
        },
        examples: [
          { left: '१. शपथः', right: 'Oath / solemn vow' },
          { left: '२. आचारः', right: 'Established custom / practice' },
          { left: '३. कालः', right: 'Time (as in समयान्तरे — 14.6!)' },
          { left: '४. सिद्धान्तः', right: 'Philosophical tenet / doctrine' },
          { left: '५. संवित्', right: 'Agreement / treaty (as in समयः कृतः — 14.2!)' },
        ],
      },
    ],
    synonyms: [
      {
        head: 'कुक्कुटः (४ · Rooster)',
        en: '4 Synonyms of Rooster (Amarakośa)',
        verse: 'कृकवाकुस्ताम्रचूडः कुक्कुटश्चरणायुधः ।',
        list: ['कृकवाकुः', 'ताम्रचूडः', 'कुक्कुटः', 'चरणायुधः'],
      },
      {
        head: 'बुभुक्षितः (४ · Hungry)',
        en: '4 Synonyms of Hungry (Amarakośa)',
        verse: 'बुभुक्षितः स्यात् क्षुधितो जिघत्सुरशनायितः ॥',
        list: ['बुभुक्षितः', 'क्षुधितः', 'जिघत्सुः', 'अशनायितः'],
      },
      {
        head: 'समय (५ नानार्थाः · Polysemy)',
        en: '5 Meanings of Samaya (Amarakośa)',
        verse: 'समयाः शपथाचारकालसिद्धान्तसंविदः ॥',
        list: ['शपथः (oath)', 'आचारः (custom)', 'कालः (time)', 'सिद्धान्तः (tenet)', 'संवित् (treaty)'],
      },
    ],
    glossary: [
      { dev: 'समय', pos: 'm.', en: 'an agreement, treaty (also time, oath, custom, tenet)', hi: 'समझौता, संधि', kn: 'ಒಪ್ಪಂದ, ಸಮಯ' },
      { dev: 'परिसर', pos: 'm.', en: 'vicinity, neighbourhood', hi: 'आसपास का क्षेत्र, परिसर', kn: 'ಪರಿಸರ, ಸಮೀಪ ಪ್ರದೇಶ' },
      { dev: 'उद्देश', pos: 'm.', en: 'a spot, place', hi: 'स्थान, प्रदेश', kn: 'ಸ್ಥಳ, ಪ್ರದೇಶ' },
      { dev: 'भग्नाश', pos: 'a. m.', en: 'disappointed', hi: 'निराश', kn: 'ನಿರಾಶನಾದ' },
      { dev: 'प्रलोभयत्', pos: 'a. m.', en: 'seducing, enticing', hi: 'ललचाता हुआ', kn: 'ಆಸೆಗೊಳಿಸುವ' },
      { dev: 'द्रुह्येत्', pos: 'P.', en: 'should bear hatred / harm', hi: 'द्रोह करे', kn: 'ದ್ರೋಹ ಬಗೆಯಬೇಕು' },
      { dev: 'शिरोधरा', pos: 'f.', en: 'neck', hi: 'गरदन', kn: 'ಕುತ್ತಿಗೆ' },
      { dev: 'समयान्तर', pos: 'n.', en: 'another time', hi: 'दूसरा समय', kn: 'ಮತ್ತೊಂದು ಸಮಯ' },
      { dev: 'द्रुतम्', pos: 'in.', en: 'swiftly', hi: 'तेजी से, शीघ्र', kn: 'ವೇಗವಾಗಿ' },
    ],
  };
})();
