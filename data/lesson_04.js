/* data/lesson_04.js — Lesson 4: स्वयङ्कृतोऽनर्थः (Book pp. 11–13, PDF pp. 15–17) */
(function () {
  'use strict';
  window.PRATHAMADARSA_LESSONS = window.PRATHAMADARSA_LESSONS || {};

  window.PRATHAMADARSA_LESSONS[4] = {
    id: 4,
    bookPages: '11–13',
    pdfPages: '15–17',
    kind: 'prose',
    illustration: 'assets/lesson_04.png',
    illustrationCaption: {
      en: 'The woodcutter felling forest trees with the tamarind handle the trees themselves gave him (Book p. 11)',
      dev: 'वृक्षदत्तेन चिञ्चालगुडेन वृक्षान् छिन्दन् काष्ठच्छित् (पृष्ठम् ११)',
      hi: 'वृक्षों द्वारा दिए गए हत्थे से उन्हीं को काटता लकड़हारा (पृष्ठ ११)',
      kn: 'ಮರಗಳೇ ಕೊಟ್ಟ ಹಿಡಿಯಿಂದ ಮರಗಳನ್ನೇ ಕಡಿಯುತ್ತಿರುವ ಕಟ್ಟಿಗೆ ಕಡಿಯುವವನು (ಪುಟ ೧೧)',
    },
    title: {
      dev: 'स्वयङ्कृतोऽनर्थः',
      iast: 'Svayaṅkṛto\'narthaḥ',
      en: 'Self-Inflicted Misfortune',
      hi: 'स्वयं किया हुआ अनर्थ',
      kn: 'ತಾನೇ ತಂದುಕೊಂಡ ಅನರ್ಥ',
    },
    summary: {
      en: 'Aesop-style fable in crisp Sanskrit: out of pity, forest trees give a woodcutter a tamarind stick for his axe-handle, only to be felled by it — prompting the wise mango tree to point out their self-inflicted folly. Teaches Visarga Utva Sandhi (अः → ओ), Tumun infinitives, Lyap gerunds, and Ṇijanta practice.',
      dev: 'काष्ठविक्रेत्रे कुठारनालं दत्वा स्वयमेव अनर्थम् आनीतवतां वृक्षाणां कथा । अत्र विसर्ग-उत्वसन्धिः (अः → ओ), तुमुन्-ल्यप्-प्रत्ययाः, अव्ययप्रयोगः णिजन्ताभ्यासश्च शिक्ष्यन्ते ।',
      hi: 'लकड़हारे को दयावश कुल्हाड़ी का हत्था देने वाले पेड़ों की शिक्षाप्रद कथा — जब आम का वृक्ष कहता है कि यह अनर्थ हमने स्वयं किया है । विसर्ग उत्व संधि, तुमुन् व णिजन्त अभ्यास ।',
      kn: 'ಕರುಣೆಯಿಂದ ಕಟ್ಟಿಗೆ ಕಡಿಯುವವನಿಗೆ ಕೊಡಲಿ ಹಿಡಿ ಕೊಟ್ಟ ಮರಗಳ ನೀತಿಕಥೆ — ಮಾವಿನ ಮರವು «ಇದು ನಾವೇ ತಂದುಕೊಂಡ ಅನರ್ಥ» ಎಂದು ಹೇಳುತ್ತದೆ. ವಿಸರ್ಗ ಉತ್ವ ಸಂಧಿ, ತುಮುನ್ ಮತ್ತು ಣಿಜಂತ ಅಭ್ಯಾಸ.',
    },
    sentences: [
      {
        key: '4.1',
        para: 1,
        dev: 'जातु काष्ठविक्रेता कश्चित् काष्ठार्थं वनमगच्छत् । तत्र स क्वचिदासीनः परितो विलोक्य विलपितुमारभत ।',
        iast: 'jātu kāṣṭhavikretā kaścit kāṣṭhārthaṁ vanam agacchat | tatra sa kvacid āsīnaḥ parito vilokya vilapitum ārabhata |',
        padaccheda: { dev: 'जातु काष्ठविक्रेता कश्चित् काष्ठार्थम् वनम् अगच्छत् तत्र सः क्वचित् आसीनः परितः विलोक्य विलपितुम् आरभत', iast: 'jātu kāṣṭhavikretā kaścit kāṣṭhārtham vanam agacchat tatra saḥ kvacit āsīnaḥ paritaḥ vilokya vilapitum ārabhata' },
        anvaya: { dev: 'जातु कश्चित् काष्ठविक्रेता काष्ठार्थं वनम् अगच्छत् । तत्र सः क्वचित् आसीनः परितः विलोक्य विलपितुम् आरभत ।', iast: 'jātu kaścit kāṣṭhavikretā kāṣṭhārthaṁ vanam agacchat | tatra saḥ kvacit āsīnaḥ paritaḥ vilokya vilapitum ārabhata |' },
        literal_meaning: {
          en: 'Once a certain wood-seller went to the forest for wood. Sitting somewhere there and looking all around, he began to weep.',
          dev: 'एकदा कश्चन काष्ठविक्रेता काष्ठसङ्ग्रहणाय अरण्यम् अगच्छत् । तत्र सः कुत्रचित् उपविष्टः सर्वतः दृष्ट्वा रोदितुम् उपचक्रमे ।',
          hi: 'एक बार कोई लकड़ी बेचने वाला लकड़ी के लिए जंगल गया । वहाँ कहीं बैठकर चारों ओर देखते हुए वह विलाप करने लगा ।',
          kn: 'ಒಮ್ಮೆ ಒಬ್ಬ ಕಟ್ಟಿಗೆ ಮಾರುವವನು ಕಟ್ಟಿಗೆಗಾಗಿ ಕಾಡಿಗೆ ಹೋದನು. ಅಲ್ಲಿ ಎಲ್ಲೋ ಕುಳಿತು ಸುತ್ತಲೂ ನೋಡಿ ಅಳಲು ಪ್ರಾರಂಭಿಸಿದನು.',
        },
        words: [
          { dev: 'जातु', iast: 'jātu', category: 'avyaya', artha: { en: 'once / on one occasion', dev: 'एकदा', hi: 'एक बार', kn: 'ಒಮ್ಮೆ' }, context: { en: 'Indeclinable featured in Lesson 4 Exercise 3.', kn: 'ಪಾಠ ೪ ಅಭ್ಯಾಸ ೩ ರಲ್ಲಿನ ಅವ್ಯಯ.' } },
          { dev: 'काष्ठविक्रेता', iast: 'kāṣṭhavikretā', category: 'subanta', stem_or_dhatu: { en: 'काष्ठविक्रेतृ (m.) — wood-seller', kn: 'ಕಾಷ್ಠವಿಕ್ರೇತೃ (ಪುಂ.) — ಕಟ್ಟಿಗೆ ಮಾರುವವನು' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', samasa_ref: 'काष्ठविक्रेता', pratyaya: { en: 'तृच् (agent noun: विक्रेतृ)', kn: 'ತೃಚ್ (ಕರ್ತೃವಾಚಕ)' }, artha: { en: 'wood-seller', dev: 'काष्ठानां विक्रेता', hi: 'लकड़ी बेचने वाला', kn: 'ಕಟ್ಟಿಗೆ ಮಾರುವವನು' }, context: { en: 'ऋ-stem agent noun (विक्रेता, विक्रेतारौ, विक्रेतारः).', kn: 'ಋಕಾರಾಂತ ವಿಕ್ರೇತೃ ಶಬ್ದದ ಪ್ರಥಮಾ ಏಕವಚನ.' } },
          { dev: 'काष्ठार्थम्', iast: 'kāṣṭhārtham', category: 'avyaya', samasa_ref: 'काष्ठार्थम्', artha: { en: 'for wood', dev: 'काष्ठाय', hi: 'लकड़ी के लिए', kn: 'ಕಟ್ಟಿಗೆಗಾಗಿ' }, context: { en: '-अर्थम् compound used adverbially for purpose.', kn: 'ಪ್ರಯೋಜನ ಸೂಚಕ -ಅರ್ಥಮ್ ಸಮಾಸ.' } },
          { dev: 'आसीनः', iast: 'āsīnaḥ', category: 'subanta', stem_or_dhatu: { en: 'आस् + शानच् (आसीन) — sitting', kn: 'ಆಸ್ + ಶಾನಚ್ — ಕುಳಿತವನು' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', pratyaya: { en: 'शानच् (irregular ईन for आस्)', kn: 'ಶಾನಚ್ (ಈನ ಆದೇಶ)' }, artha: { en: 'sitting / seated', dev: 'उपविष्टः', hi: 'बैठा हुआ', kn: 'ಕುಳಿತವನಾಗಿ' }, context: { en: 'Special Pāṇinian form आसीनः (आस ईनः, 7.2.83) — also in BG 2.54!', kn: 'ಆಸ್ ಧಾತುವಿನ ವಿಶೇಷ ಶಾನಚ್ ರೂಪ ಆಸೀನಃ (ಭ.ಗೀ. ೨.೫೪ ರಲ್ಲೂ ಇದೆ!).' } },
          { dev: 'विलोक्य', iast: 'vilokya', category: 'avyaya', upasarga: 'वि', stem_or_dhatu: { en: 'लोक् + ल्यप् — having looked', kn: 'ಲೋಕ್ + ಲ್ಯಪ್ — ನೋಡಿ' }, pratyaya: { en: 'ल्यप्', kn: 'ಲ್ಯಪ್' }, artha: { en: 'having looked around', dev: 'दृष्ट्वा', hi: 'देखकर', kn: 'ನೋಡಿ' }, context: { en: 'Lyabanta gerund.', kn: 'ಲ್ಯಬಂತ ಅವ್ಯಯ.' } },
          { dev: 'विलपितुम्', iast: 'vilapitum', category: 'avyaya', subcategory: { en: 'Infinitive (Tumun)', kn: 'ತುಮುನ್ನಂತ ಅವ್ಯಯ' }, upasarga: 'वि', stem_or_dhatu: { en: 'लप् + तुमुन् — to weep / lament', kn: 'ಲಪ್ + ತುಮುನ್ — ಅಳಲು' }, pratyaya: { en: 'तुमुन् (-तुम् "to...")', kn: 'ತುಮುನ್' }, artha: { en: 'to weep / lament', dev: 'रोदितुम्', hi: 'विलाप करने (रोने)', kn: 'ಅಳಲು' }, context: { en: 'Infinitive governed by आरभत ("began to...").', kn: 'ಆರಭತ («ಪ್ರಾರಂಭಿಸಿದನು») ಕ್ರಿಯೆಯೊಂದಿಗೆ ತುಮುನ್ನಂತ.' } },
          { dev: 'आरभत', iast: 'ārabhata', category: 'tinganta', upasarga: 'आ', stem_or_dhatu: { en: 'रभ् (1A) — to begin', kn: 'ರಭ್ (೧ಆ) — ಪ್ರಾರಂಭಿಸು' }, gana: { en: '1st (Bhvādi)', kn: '೧ನೇ (ಭ್ವಾದಿ)' }, lakara: { en: 'लङ् (Past Imperfect)', kn: 'ಲಙ್ (ಭೂತಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'एकवचनम् (Sg)', pada: 'आत्मनेपदम् (Ātmanepada)', prayoga: 'कर्तरि (Active)', artha: { en: 'began', dev: 'प्रारभत', hi: 'आरंभ किया / लगा', kn: 'ಪ್ರಾರಂಭಿಸಿದನು' }, context: { en: 'आ + अ + रभत → आरभत (आ + अ coalesces to आ).', kn: 'ಆ + ಅ + ರಭತ → ಆರಭತ.' } },
        ],
        sandhis: [
          { joined_dev: 'परितो विलोक्य', joined_iast: 'parito vilokya', split_dev: 'परितः + विलोक्य', split_iast: 'paritaḥ + vilokya', group: 'विसर्गसन्धिः (Visarga)', type: { en: 'Visarga Utva (अः → ओ before voiced व्)', kn: 'ವಿಸರ್ಗ ಉತ್ವ ಸಂಧಿ' }, sutra: { en: 'हशि च (6.1.114)', kn: 'ಹಶಿ ಚ (೬.೧.೧೧೪)' }, rule: { en: 'Featured in Lesson 4 Grammar Note (2): अः before voiced consonant becomes ओ.', kn: 'ಪಾಠ ೪ ವ್ಯಾಕರಣ (೨): ಮೃದು ವ್ಯಂಜನದ ಮುಂದೆ ಅಃ ಓ ಆಗುತ್ತದೆ.' } },
        ],
        samasas: [
          { compound_dev: 'काष्ठविक्रेता', compound_iast: 'kāṣṭhavikretā', vigraha_dev: 'काष्ठानां विक्रेता', vigraha_iast: 'kāṣṭhānāṁ vikretā', type: { en: 'Ṣaṣṭhī Tatpuruṣa', kn: 'ಷಷ್ಠೀ ತತ್ಪುರುಷ' }, meaning: { en: 'seller of wood', kn: 'ಕಟ್ಟಿಗೆಯನ್ನು ಮಾರುವವನು' } },
        ],
        highlights: [
          { en: 'Tumun + आरभत ("began to..."): विलपितुम् आरभत (4.1) & रोदितुम् आरभन्त (4.4)!', kn: 'ತುಮುನ್ + ಆರಭತ («ಮಾಡಲು ಪ್ರಾರಂಭಿಸಿದನು»): ವಿಲಪಿತುಮ್ ಆರಭತ, ರೋದಿತುಮ್ ಆರಭಂತ!' },
        ],
      },
      {
        key: '4.2',
        para: 1,
        dev: 'तं विलपन्तं वीक्ष्य तस्मिन् वने स्थितास्तरवः करुणया तमपृच्छन्— \'किं निमित्तं विलपसि ?\'—इति । सोऽवदत्— \'मम कुठारस्य नालं नास्ति । तेनाहं कर्म कर्तुमशक्तोऽस्मि । अतो भोज्यालाभात् विलपामि\'—इति ॥',
        iast: 'taṁ vilapantaṁ vīkṣya tasmin vane sthitās taravaḥ karuṇayā tam apṛcchan— \'kiṁ nimittaṁ vilapasi?\'—iti | so\'vadat— \'mama kuṭhārasya nālaṁ nāsti | tenāhaṁ karma kartum aśakto\'smi | ato bhojyālābhāt vilapāmi\'—iti ||',
        padaccheda: { dev: 'तम् विलपन्तम् वीक्ष्य तस्मिन् वने स्थिताः तरवः करुणया तम् अपृच्छन् किम् निमित्तम् विलपसि इति सः अवदत् मम कुठारस्य नालम् न अस्ति तेन अहम् कर्म कर्तुम् अशक्तः अस्मि अतः भोज्यालाभात् विलपामि इति', iast: 'tam vilapantam vīkṣya tasmin vane sthitāḥ taravaḥ karuṇayā tam apṛcchan kim nimittam vilapasi iti saḥ avadat mama kuṭhārasya nālam na asti tena aham karma kartum aśaktaḥ asmi ataḥ bhojyālābhāt vilapāmi iti' },
        anvaya: { dev: 'विलपन्तं तं वीक्ष्य तस्मिन् वने स्थिताः तरवः करुणया तम् अपृच्छन् — "किं निमित्तं विलपसि?" इति । सः अवदत् — "मम कुठारस्य नालं न अस्ति । तेन अहं कर्म कर्तुम् अशक्तः अस्मि । अतः भोज्यालाभात् विलपामि" इति ।', iast: 'vilapantaṁ taṁ vīkṣya tasmin vane sthitāḥ taravaḥ karuṇayā tam apṛcchan — "kiṁ nimittaṁ vilapasi?" iti | saḥ avadat — "mama kuṭhārasya nālaṁ na asti | tena ahaṁ karma kartum aśaktaḥ asmi | ataḥ bhojyālābhāt vilapāmi" iti |' },
        literal_meaning: {
          en: 'Seeing him weeping, the trees standing in that forest asked him with compassion: "For what reason are you weeping?" He replied: "My axe has no handle. Because of that I am unable to do my work. Hence, for lack of food, I am weeping."',
          dev: 'रोदन्तं तं दृष्ट्वा तस्मिन् अरण्ये स्थिताः वृक्षाः दयया तम् अपृच्छन् — «कस्मात् कारणात् रोदिषि?» इति । सः प्रत्यवदत् — «मम परशोः दण्डः न अस्ति । तेन अहं कार्यं कर्तुम् असमर्थः अस्मि । अतः अन्नाभावात् रोदिमि» इति ।',
          hi: 'उसे रोता देखकर उस वन के वृक्षों ने दया से पूछा — «किस कारण से रो रहे हो?» उसने कहा — «मेरी कुल्हाड़ी में हत्था नहीं है । इसलिए मैं काम करने में असमर्थ हूँ । अतः भोजन न मिलने के कारण रो रहा हूँ ।»',
          kn: 'ಅಳುತ್ತಿರುವ ಅವನನ್ನು ನೋಡಿ ಆ ಕಾಡಿನಲ್ಲಿದ್ದ ಮರಗಳು ಕರುಣೆಯಿಂದ ಅವನನ್ನು ಕೇಳಿದವು — «ಯಾವ ಕಾರಣಕ್ಕೆ ಅಳುತ್ತಿದ್ದೀಯೆ?» ಅವನು ಹೇಳಿದನು — «ನನ್ನ ಕೊಡಲಿಗೆ ಹಿಡಿ ಇಲ್ಲ. ಅದರಿಂದ ನಾನು ಕೆಲಸ ಮಾಡಲು ಅಶಕ್ತನಾಗಿದ್ದೇನೆ. ಆದ್ದರಿಂದ ಊಟ ಸಿಗದ ಕಾರಣ ಅಳುತ್ತಿದ್ದೇನೆ.»',
        },
        words: [
          { dev: 'वीक्ष्य', iast: 'vīkṣya', category: 'avyaya', upasarga: 'वि', stem_or_dhatu: { en: 'ईक्ष् + ल्यप् — having seen', kn: 'ಈಕ್ಷ್ + ಲ್ಯಪ್ — ನೋಡಿ' }, pratyaya: { en: 'ल्यप्', kn: 'ಲ್ಯಪ್' }, artha: { en: 'having seen', dev: 'दृष्ट्वा', hi: 'देखकर', kn: 'ನೋಡಿ' }, context: { en: 'वि + ईक्ष् = वीक्ष् (Savarṇa-dīrgha इ + ई = ई).', kn: 'ವಿ + ಈಕ್ಷ್ = ವೀಕ್ಷ್.' } },
          { dev: 'तरवः', iast: 'taravaḥ', category: 'subanta', stem_or_dhatu: { en: 'तरु (m.) — tree', kn: 'ತರು (ಪುಂ.) — ಮರ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'बहुवचनम् (Pl)', karaka: { en: 'Kartṛ (Subject of अपृच्छन्)', kn: 'ಕರ್ತೃ' }, artha: { en: 'trees', dev: 'वृक्षाः', hi: 'वृक्ष / पेड़', kn: 'ಮರಗಳು' }, context: { en: 'u-stem masculine nominative plural like गुरुः → गुरवः.', kn: 'ಗುರುಃ → ಗುರವಃ ಎಂಬಂತೆ ಉಕಾರಾಂತ ಪುಂಲಿಂಗ ಬಹುವಚನ.' } },
          { dev: 'अपृच्छन्', iast: 'apṛcchan', category: 'tinganta', stem_or_dhatu: { en: 'प्रच्छ् (6P) — to ask', kn: 'ಪ್ರಚ್ಛ್ (೬ಪ) — ಕೇಳು' }, gana: { en: '6th (Tudādi)', kn: '೬ನೇ (ತುದಾದಿ)' }, lakara: { en: 'लङ् (Past Imperfect)', kn: 'ಲಙ್ (ಭೂತಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'बहुवचनम् (Pl)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'asked (plural)', dev: 'पृष्टवन्तः', hi: 'पूछा', kn: 'ಕೇಳಿದವು' }, context: { en: '3rd plural past matching तरवः.', kn: 'ತರವಃ ಬಹುವಚನಕ್ಕೆ ಹೊಂದುವ ಭೂತಕಾಲ.' } },
          { dev: 'विलपसि', iast: 'vilapasi', category: 'tinganta', upasarga: 'वि', stem_or_dhatu: { en: 'लप् (1P) — to weep', kn: 'ಲಪ್ (೧ಪ) — ಅಳು' }, gana: { en: '1st (Bhvādi)', kn: '೧ನೇ (ಭ್ವಾದಿ)' }, lakara: { en: 'लट् (Present)', kn: 'ಲಟ್ (ವರ್ತಮಾನಕಾಲ)' }, purusha: 'मध्यमपुरुषः (2nd)', vacana: 'एकवचनम् (Sg)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'you weep', dev: 'रोदिषि', hi: 'रो रहे हो', kn: 'ಅಳುತ್ತಿದ್ದೀಯೆ' }, context: { en: '2nd person singular (you) vs. विलपामि (1st person singular, I) right below!', kn: 'ವಿಲಪಸಿ (ಮಧ್ಯಮ: ನೀನು) ↔ ವಿಲಪಾಮಿ (ಉತ್ತಮ: ನಾನು)!' } },
          { dev: 'कर्तुम्', iast: 'kartum', category: 'avyaya', stem_or_dhatu: { en: 'कृ + तुमुन् — to do', kn: 'ಕೃ + ತುಮುನ್ — ಮಾಡಲು' }, pratyaya: { en: 'तुमुन्', kn: 'ತುಮುನ್' }, artha: { en: 'to do', dev: 'विधातुम्', hi: 'करने में', kn: 'ಮಾಡಲು' }, context: { en: 'Infinitive complement of अशक्तः ("unable to do").', kn: 'ಅಶಕ್ತಃ ಪದದೊಡನೆ ತುಮುನ್ನಂತ.' } },
          { dev: 'अस्मि', iast: 'asmi', category: 'tinganta', stem_or_dhatu: { en: 'अस् (2P) — to be', kn: 'ಅಸ್ (೨ಪ) — ಇರು' }, gana: { en: '2nd (Adādi)', kn: '೨ನೇ (ಅದಾದಿ)' }, lakara: { en: 'लट् (Present)', kn: 'ಲಟ್ (ವರ್ತಮಾನಕಾಲ)' }, purusha: 'उत्तमपुरुषः (1st)', vacana: 'एकवचनम् (Sg)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'I am', dev: 'भवामि', hi: 'हूँ', kn: 'ಇದ್ದೇನೆ' }, context: { en: 'अस्मि, स्वः, स्मः (1st person of अस्).', kn: 'ಅಸ್ ಧಾತುವಿನ ಉತ್ತಮ ಪುರುಷ ಏಕವಚನ.' } },
          { dev: 'भोज्यालाभात्', iast: 'bhojyālābhāt', category: 'subanta', stem_or_dhatu: { en: 'भोज्यालाभ (m.) — lack of food', kn: 'ಭೋಜ್ಯಾಲಾಭ (ಪುಂ.) — ಊಟ ಸಿಗದಿರುವಿಕೆ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'पञ्चमी (5th · Abl)', vacana: 'एकवचनम् (Sg)', samasa_ref: 'भोज्यालाभात्', karaka: { en: 'Hetu Pañcamī (Reason: due to lack of food)', kn: 'ಹೇತು ಪಂಚಮಿ' }, artha: { en: 'due to lack of food', dev: 'भोज्यस्य अलाभात्', hi: 'भोजन न मिलने से', kn: 'ಊಟ ಸಿಗದ ಕಾರಣದಿಂದ' }, context: { en: 'भोज्य + अलाभ (Nañ-tatpuruṣa + Ṣaṣṭhī-tatpuruṣa).', kn: 'ಭೋಜ್ಯಸ್ಯ ಅಲಾಭಃ, ತಸ್ಮಾತ್.' } },
          { dev: 'विलपामि', iast: 'vilapāmi', category: 'tinganta', upasarga: 'वि', stem_or_dhatu: { en: 'लप् (1P) — to weep', kn: 'ಲಪ್ (೧ಪ) — ಅಳು' }, gana: { en: '1st (Bhvādi)', kn: '೧ನೇ (ಭ್ವಾದಿ)' }, lakara: { en: 'लट् (Present)', kn: 'ಲಟ್ (ವರ್ತಮಾನಕಾಲ)' }, purusha: 'उत्तमपुरुषः (1st)', vacana: 'एकवचनम् (Sg)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'I weep', dev: 'रोदिमि', hi: 'रो रहा हूँ', kn: 'ಅಳುತ್ತಿದ್ದೇನೆ' }, context: { en: '1st person singular present tense.', kn: 'ಉತ್ತಮ ಪುರುಷ ಏಕವಚನ.' } },
        ],
        sandhis: [
          { joined_dev: 'अशक्तोऽस्मि', joined_iast: 'aśakto\'smi', split_dev: 'अशक्तः + अस्मि', split_iast: 'aśaktaḥ + asmi', group: 'विसर्गसन्धिः (Visarga)', type: { en: 'Visarga Utva + Avagraha', kn: 'ವಿಸರ್ಗ ಉತ್ವ + ಅವಗ್ರಹ' }, sutra: { en: 'अतो रोरप्लुतादप्लुते + एङः पदान्तादति', kn: 'ಅತೋ ರೋರಪ್ಲುತಾದಪ್ಲುತೇ + ಏಙಃ ಪದಾಂತಾದತಿ' }, rule: { en: 'अः + अ → ओऽ.', kn: 'ಅಃ + ಅ → ಓಽ.' } },
          { joined_dev: 'अतो भोज्यालाभात्', joined_iast: 'ato bhojyālābhāt', split_dev: 'अतः + भोज्यालाभात्', split_iast: 'ataḥ + bhojyālābhāt', group: 'विसर्गसन्धिः (Visarga)', type: { en: 'Visarga Utva (अः → ओ before भ्)', kn: 'ವಿಸರ್ಗ ಉತ್ವ ಸಂಧಿ' }, sutra: { en: 'हशि च (6.1.114)', kn: 'ಹಶಿ ಚ' }, rule: { en: 'अतः + भ् → अतो भ्.', kn: 'ಅತಃ + ಭ್ → ಅತೋ ಭ್.' } },
        ],
        samasas: [
          { compound_dev: 'भोज्यालाभात्', compound_iast: 'bhojyālābhāt', vigraha_dev: 'न लाभः = अलाभः; भोज्यस्य अलाभः, तस्मात्', vigraha_iast: 'na lābhaḥ = alābhaḥ; bhojyasya alābhaḥ, tasmāt', type: { en: 'Ṣaṣṭhī Tatpuruṣa (with inner Nañ)', kn: 'ಷಷ್ಠೀ ತತ್ಪುರುಷ (ಒಳಗೆ ನಞ್)' }, meaning: { en: 'from the non-obtaining of food', kn: 'ಆಹಾರ ದೊರೆಯದಿರುವಿಕೆಯಿಂದ' } },
        ],
        highlights: [
          { en: 'Clean person-contrast in dialogue: विलपसि (2nd Sg: "are you weeping?") → विलपामि (1st Sg: "I am weeping").', kn: 'ಸಂಭಾಷಣೆಯಲ್ಲಿ ಪುರುಷ ವ್ಯತ್ಯಾಸ: ವಿಲಪಸಿ (ನೀನು) → ವಿಲಪಾಮಿ (ನಾನು).' },
        ],
      },
      {
        key: '4.3',
        para: 2,
        dev: 'ततः सर्वे तरवः समेत्य तस्मै कृपया एकं चिञ्चालगुडं ददुः । काष्ठच्छित् तं कुठारे संयोज्य तस्मिन् वने स्थितान् कतिचित् वृक्षान् अच्छिनत् ॥',
        iast: 'tataḥ sarve taravaḥ sametya tasmai kṛpayā ekaṁ ciñcālaguḍaṁ daduḥ | kāṣṭhacchit taṁ kuṭhāre saṁyojya tasmin vane sthitān katicit vṛkṣān acchinat ||',
        padaccheda: { dev: 'ततः सर्वे तरवः समेत्य तस्मै कृपया एकम् चिञ्चालगुडम् ददुः काष्ठच्छित् तम् कुठारे संयोज्य तस्मिन् वने स्थितान् कतिचित् वृक्षान् अच्छिनत्', iast: 'tataḥ sarve taravaḥ sametya tasmai kṛpayā ekam ciñcālaguḍam daduḥ kāṣṭhacchit tam kuṭhāre saṁyojya tasmin vane sthitān katicit vṛkṣān acchinat' },
        anvaya: { dev: 'ततः सर्वे तरवः समेत्य तस्मै कृपया एकं चिञ्चालगुडं ददुः । काष्ठच्छित् तं कुठारे संयोज्य तस्मिन् वने स्थितान् कतिचित् वृक्षान् अच्छिनत् ।', iast: 'tataḥ sarve taravaḥ sametya tasmai kṛpayā ekaṁ ciñcālaguḍaṁ daduḥ | kāṣṭhacchit taṁ kuṭhāre saṁyojya tasmin vane sthitān katicit vṛkṣān acchinat |' },
        literal_meaning: {
          en: 'Then all the trees came together and out of pity gave him a tamarind stick. Fitting it into his axe, the woodcutter cut down several trees standing in that forest.',
          dev: 'तदनन्तरं सर्वे वृक्षाः मिलित्वा तस्मै दयया एकं चिञ्चादण्डं प्रायच्छन् । काष्ठच्छेदकः तं परशौ योजयित्वा तस्मिन् अरण्ये स्थितान् कांश्चन वृक्षान् अकर्तयत् ।',
          hi: 'तब सब वृक्षों ने मिलकर दयावश उसे इमली की एक लकड़ी दे दी । लकड़हारे ने उसे कुल्हाड़ी में जोड़कर उस वन के कई पेड़ काट डाले ।',
          kn: 'ಆಗ ಎಲ್ಲ ಮರಗಳೂ ಸೇರಿ ಕರುಣೆಯಿಂದ ಅವನಿಗೆ ಒಂದು ಹುಣಸೆ ಮರದ ಕೋಲನ್ನು ಕೊಟ್ಟವು. ಕಟ್ಟಿಗೆ ಕಡಿಯುವವನು ಅದನ್ನು ಕೊಡಲಿಗೆ ಜೋಡಿಸಿ ಆ ಕಾಡಿನಲ್ಲಿದ್ದ ಕೆಲವು ಮರಗಳನ್ನು ಕಡಿದುಹಾಕಿದನು.',
        },
        words: [
          { dev: 'समेत्य', iast: 'sametya', category: 'avyaya', upasarga: 'सम् + आ', stem_or_dhatu: { en: 'इ + ल्यप् — having assembled / come together', kn: 'ಇ + ಲ್ಯಪ್ — ಒಟ್ಟುಗೂಡಿ' }, pratyaya: { en: 'ल्यप् (तुक् आगम → एत्य)', kn: 'ಲ್ಯಪ್' }, artha: { en: 'having assembled', dev: 'मिलित्वा', hi: 'मिलकर', kn: 'ಒಟ್ಟುಗೂಡಿ' }, context: { en: 'सम् + आ + इ + ल्यप् = समेत्य.', kn: 'ಸಮ್ + ಆ + ಇ + ಲ್ಯಪ್ = ಸಮೇತ್ಯ.' } },
          { dev: 'तस्मै', iast: 'tasmai', category: 'subanta', stem_or_dhatu: { en: 'तद् (m.) — to him', kn: 'ತದ್ (ಪುಂ.) — ಅವನಿಗೆ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'चतुर्थी (4th · Dat)', vacana: 'एकवचनम् (Sg)', karaka: { en: 'Sampradāna (Recipient of ददुः)', kn: 'ಸಂಪ್ರದಾನ (ಕೊಡುವ ಕ್ರಿಯೆಗೆ ಚತುರ್ಥಿ)' }, artha: { en: 'to him', dev: 'काष्ठविक्रेत्रे', hi: 'उसे', kn: 'ಅವನಿಗೆ' }, context: { en: 'Verb दा ("to give") always takes the recipient in 4th (Dative) case.', kn: 'ದಾ (ಕೊಡು) ಧಾತುವಿನ ಯೋಗದಲ್ಲಿ ಪಡೆಯುವವನಿಗೆ ಚತುರ್ಥಿ.' } },
          { dev: 'ददुः', iast: 'daduḥ', category: 'tinganta', stem_or_dhatu: { en: 'दा (3U) — to give', kn: 'ದಾ (೩ಉ) — ಕೊಡು' }, gana: { en: '3rd (Juhotyādi)', kn: '೩ನೇ (ಜುಹೋತ್ಯಾದಿ)' }, lakara: { en: 'लिट् (Perfect Past)', kn: 'ಲಿಟ್ (ಪರೋಕ್ಷ ಭೂತಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'बहुवचनम् (Pl)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'gave (plural)', dev: 'अयच्छन्', hi: 'दिया', kn: 'ಕೊಟ್ಟವು' }, context: { en: 'ददौ (he gave), ददतुः (two gave), ददुः (they gave).', kn: 'ದದೌ, ದದತುಃ, ದದುಃ.' } },
          { dev: 'काष्ठच्छित्', iast: 'kāṣṭhacchit', category: 'subanta', stem_or_dhatu: { en: 'काष्ठच्छिद् (m.) — woodcutter', kn: 'ಕಾಷ್ಠಚ್ಛಿದ್ (ಪುಂ.) — ಕಟ್ಟಿಗೆ ಕಡಿಯುವವನು' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', samasa_ref: 'काष्ठच्छित्', artha: { en: 'woodcutter', dev: 'काष्ठच्छेदकः', hi: 'लकड़हारा', kn: 'ಕಟ್ಟಿಗೆ ಕಡಿಯುವವನು' }, context: { en: 'Upapada compound with क्विप् suffix: काष्ठं छिनत्ति इति.', kn: 'ಕಾಷ್ಠಂ ಛಿನತ್ತಿ ಇತಿ ಕಾಷ್ಠಚ್ಛಿದ್.' } },
          { dev: 'अच्छिनत्', iast: 'acchinat', category: 'tinganta', stem_or_dhatu: { en: 'छिद् (7U) — to cut', kn: 'ಛಿದ್ (೭ಉ) — ಕಡಿ' }, gana: { en: '7th (Rudhādi)', kn: '೭ನೇ (ರುಧಾದಿ)' }, lakara: { en: 'लङ् (Past Imperfect)', kn: 'ಲಙ್ (ಭೂತಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'एकवचनम् (Sg)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'cut down', dev: 'अकर्तयत्', hi: 'काट डाला', kn: 'ಕಡಿದನು' }, context: { en: '7th class inserts -न- infix (छिनत्ति → अच्छिनत्); ch doubles after short अ.', kn: 'ರುಧಾದಿ ಗಣದ ಧಾತು: ಛಿನತ್ತಿ → ಅಚ್ಛಿನತ್.' } },
        ],
        sandhis: [
          { joined_dev: 'कृपयैकम्', joined_iast: 'kṛpayaikam', split_dev: 'कृपया + एकम्', split_iast: 'kṛpayā + ekam', group: 'स्वरसन्धिः (Vowel)', type: { en: 'Vṛddhi Sandhi (आ + ए → ऐ)', kn: 'ವೃದ್ಧಿ ಸ್ವರಸಂಧಿ' }, sutra: { en: 'वृद्धिरेचि (6.1.88)', kn: 'ವೃದ್ಧಿರೇಚಿ (೬.೧.೮೮)' }, rule: { en: 'अ/आ + ए/ऐ merges into Vṛddhi ऐ.', kn: 'ಅ/ಆ + ಏ/ಐ ಸೇರಿ ಐ ಆಗುತ್ತದೆ.' } },
        ],
        samasas: [
          { compound_dev: 'चिञ्चालगुडम्', compound_iast: 'ciñcālaguḍam', vigraha_dev: 'चिञ्चायाः लगुडः, तम्', vigraha_iast: 'ciñcāyāḥ laguḍaḥ, tam', type: { en: 'Ṣaṣṭhī Tatpuruṣa', kn: 'ಷಷ್ಠೀ ತತ್ಪುರುಷ' }, meaning: { en: 'a stick of the tamarind tree', kn: 'ಹುಣಸೆ ಮರದ ಕೋಲನ್ನು' } },
          { compound_dev: 'काष्ठच्छित्', compound_iast: 'kāṣṭhacchit', vigraha_dev: 'काष्ठं छिनत्ति इति', vigraha_iast: 'kāṣṭhaṁ chinatti iti', type: { en: 'Upapada Tatpuruṣa', kn: 'ಉಪಪದ ತತ್ಪುರುಷ' }, meaning: { en: 'wood-cutter', kn: 'ಕಟ್ಟಿಗೆ ಕಡಿಯುವವನು' } },
        ],
        highlights: [
          { en: 'Dative with दा: तस्मै ददुः ("gave to him").', kn: 'ದಾ ಧಾತುವಿನೊಡನೆ ಚತುರ್ಥಿ ವಿಭಕ್ತಿ: ತಸ್ಮೈ ದದುಃ («ಅವನಿಗೆ ಕೊಟ್ಟವು»).' },
        ],
      },
      {
        key: '4.4',
        para: 3,
        dev: 'तदा अन्ये वृक्षा रोदितुमारभन्त । तदवलोक्य सहकारवृक्षस्तान् प्राह— \'भो ! बालिशाः ! किमिति विलपथ ? नायं तस्य दोषः । स्वयं कृत एवायमनर्थोऽस्माभिः नालस्य दानेन\'—इति ।',
        iast: 'tadā anye vṛkṣā roditum ārabhanta | tad avalokya sahakāravṛkṣas tān prāha— \'bho! bāliśāḥ! kim iti vilapatha? nāyaṁ tasya doṣaḥ | svayaṁ kṛta evāyam anartho\'smābhiḥ nālasya dānena\'—iti |',
        padaccheda: { dev: 'तदा अन्ये वृक्षाः रोदितुम् आरभन्त तत् अवलोक्य सहकारवृक्षः तान् प्राह भोः बालिशाः किम् इति विलपथ न अयम् तस्य दोषः स्वयम् कृतः एव अयम् अनर्थः अस्माभिः नालस्य दानेन इति', iast: 'tadā anye vṛkṣāḥ roditum ārabhanta tat avalokya sahakāravṛkṣaḥ tān prāha bhoḥ bāliśāḥ kim iti vilapatha na ayam tasya doṣaḥ svayam kṛtaḥ eva ayam anarthaḥ asmābhiḥ nālasya dānena iti' },
        anvaya: { dev: 'तदा अन्ये वृक्षाः रोदितुम् आरभन्त । तत् अवलोक्य सहकारवृक्षः तान् प्राह — "भो बालिशाः! किम् इति विलपथ? अयं तस्य दोषः न [अस्ति] । अयं अनर्थः नालस्य दानेन अस्माभिः स्वयं कृतः एव" इति ।', iast: 'tadā anye vṛkṣāḥ roditum ārabhanta | tat avalokya sahakāravṛkṣaḥ tān prāha — "bho bāliśāḥ! kim iti vilapatha? ayaṁ tasya doṣaḥ na [asti] | ayaṁ anarthaḥ nālasya dānena asmābhiḥ svayaṁ kṛtaḥ eva" iti |' },
        literal_meaning: {
          en: 'Then the other trees began to cry. Seeing that, a mango tree spoke to them: "O foolish ones! Why do you weep? This is not his fault. This calamity was brought on by ourselves alone by giving him the handle!"',
          dev: 'तदा इतरे वृक्षाः विलपितुम् आरभन्त । तत् दृष्ट्वा आम्रवृक्षः तान् अब्रवीत् — «भो मूर्खाः! किमर्थं रोदिथ? एषः तस्य अपराधः न । दण्डप्रदानेन अस्माभिः एव स्वयम् अयं विपदर्थो निर्मितः» इति ।',
          hi: 'तब अन्य पेड़ रोने लगे । यह देखकर आम के वृक्ष ने उनसे कहा — «अरे मूर्खो! क्यों विलाप करते हो? यह उसका दोष नहीं है । हत्था देकर यह अनर्थ तो हमने स्वयं ही किया है ।»',
          kn: 'ಆಗ ಉಳಿದ ಮರಗಳು ಅಳಲು ಪ್ರಾರಂಭಿಸಿದವು. ಅದನ್ನು ನೋಡಿ ಮಾವಿನ ಮರವು ಅವುಗಳಿಗೆ ಹೇಳಿತು — «ಎಲೈ ಮೂರ್ಖರೇ! ಏಕೆ ಅಳುತ್ತೀರಿ? ಇದು ಅವನ ತಪ್ಪಲ್ಲ. ಹಿಡಿಯನ್ನು ಕೊಟ್ಟಿದ್ದರಿಂದ ಈ ಅನರ್ಥವನ್ನು ನಾವೇ ಸ್ವಯಂ ತಂದುಕೊಂಡಿದ್ದೇವೆ!»',
        },
        words: [
          { dev: 'रोदितुम्', iast: 'roditum', category: 'avyaya', stem_or_dhatu: { en: 'रुद् + तुमुन् — to cry / weep', kn: 'ರುದ್ + ತುಮುನ್ — ಅಳಲು' }, pratyaya: { en: 'तुमुन्', kn: 'ತುಮುನ್' }, artha: { en: 'to cry / weep', dev: 'विलपितुम्', hi: 'रोने', kn: 'ಅಳಲು' }, context: { en: 'Infinitive with आरभन्त (plural of आरभत).', kn: 'ತುಮುನ್ನಂತ ಅವ್ಯಯ.' } },
          { dev: 'प्राह', iast: 'prāha', category: 'tinganta', upasarga: 'प्र', stem_or_dhatu: { en: 'ब्रू (आह् · 2U) — to speak / declare', kn: 'ಬ್ರೂ (ಆಹ್) — ಹೇಳಿತು' }, gana: { en: '2nd (Adādi)', kn: '೨ನೇ (ಅದಾದಿ)' }, lakara: { en: 'लिट् (Perfect)', kn: 'ಲಿಟ್ (ಭೂತಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'एकवचनम् (Sg)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'spoke / declared', dev: 'अवदत्', hi: 'कहा', kn: 'ಹೇಳಿತು' }, context: { en: 'प्र + आह = प्राह.', kn: 'ಪ್ರ + ಆಹ = ಪ್ರಾಹ.' } },
          { dev: 'विलपथ', iast: 'vilapatha', category: 'tinganta', upasarga: 'वि', stem_or_dhatu: { en: 'लप् (1P) — to weep', kn: 'ಲಪ್ (೧ಪ) — ಅಳು' }, gana: { en: '1st (Bhvādi)', kn: '೧ನೇ (ಭ್ವಾದಿ)' }, lakara: { en: 'लट् (Present)', kn: 'ಲಟ್ (ವರ್ತಮಾನಕಾಲ)' }, purusha: 'मध्यमपुरुषः (2nd)', vacana: 'बहुवचनम् (Pl)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'you all weep', dev: 'रोदिथ', hi: 'तुम सब रोते हो', kn: 'ನೀವೆಲ್ಲರೂ ಅಳುತ್ತೀರಿ' }, context: { en: '2nd person plural (यूयम्) addressing all the foolish trees (बालिशाः)!', kn: 'ಮಧ್ಯಮ ಪುರುಷ ಬಹುವಚನ — ಬಾಲಿಶಾಃ (ನೀವೆಲ್ಲರೂ)!' } },
          { dev: 'अस्माभिः', iast: 'asmābhiḥ', category: 'subanta', stem_or_dhatu: { en: 'अस्मद् — we', kn: 'ಅಸ್ಮದ್ — ನಾವು' }, linga: 'त्रिलिङ्गम् (All)', vibhakti: 'तृतीया (3rd · Inst)', vacana: 'बहुवचनम् (Pl)', karaka: { en: 'Anukta-kartṛ of passive कृतः', kn: 'ಕೃತಃ ಪದದ ಅನುಕ್ತ ಕರ್ತೃ' }, artha: { en: 'by us', dev: 'अस्माभिः', hi: 'हमारे द्वारा', kn: 'ನಮ್ಮಿಂದ' }, context: { en: 'Instrumental plural of अस्मद्.', kn: 'ಅಸ್ಮದ್ ಶಬ್ದದ ತೃತೀಯಾ ಬಹುವಚನ.' } },
        ],
        sandhis: [
          { joined_dev: 'एवायमनर्थोऽस्माभिः', joined_iast: 'evāyam anartho\'smābhiḥ', split_dev: 'एव + अयम् + अनर्थः + अस्माभिः', split_iast: 'eva + ayam + anarthaḥ + asmābhiḥ', group: 'स्वरसन्धिः (Vowel)', type: { en: 'Savarṇa-dīrgha + Visarga Utva + Avagraha', kn: 'ಸವರ್ಣದೀರ್ಘ + ವಿಸರ್ಗ ಉತ್ವ + ಅವಗ್ರಹ' }, sutra: { en: 'अकः सवर्णे दीर्घः + अतो रोरप्लुतादप्लुते + एङः पदान्तादति', kn: 'ಅಕಃ ಸವರ್ಣೇ ದೀರ್ಘಃ + ವಿಸರ್ಗ ಉತ್ವ + ಅವಗ್ರಹ' }, rule: { en: 'एव + अयम् = एवायम्; अनर्थः + अस्माभिः = अनर्थोऽस्माभिः.', kn: 'ಏವ + ಅಯಮ್ = ಏವಾಯಮ್; ಅನರ್ಥಃ + ಅಸ್ಮಾಭಿಃ = ಅನರ್ಥೋಽಸ್ಮಾಭಿಃ.' } },
        ],
        samasas: [
          { compound_dev: 'सहकारवृक्षः', compound_iast: 'sahakāravṛkṣaḥ', vigraha_dev: 'सहकारः एव वृक्षः', vigraha_iast: 'sahakāraḥ eva vṛkṣaḥ', type: { en: 'Karmadhāraya', kn: 'ಕರ್ಮಧಾರಯ' }, meaning: { en: 'fragrant mango tree', kn: 'ಮಾವಿನ ಮರ' } },
        ],
        highlights: [
          { en: 'Master all 3 forms of वि + लप् in this single lesson: विलपसि (you sg.), विलपामि (I), विलपथ (you pl.)!', kn: 'ಒಂದೇ ಪಾಠದಲ್ಲಿ ವಿ + ಲಪ್ ಧಾತುವಿನ ಮೂರು ರೂಪಗಳು: ವಿಲಪಸಿ (ನೀನು), ವಿಲಪಾಮಿ (ನಾನು), ವಿಲಪಥ (ನೀವು)!' },
        ],
      },
    ],
    questions: [
      { q: '१. काष्ठविक्रेता किमर्थं कुत्र अगच्छत् ?', a: 'काष्ठविक्रेता काष्ठार्थं वनम् अगच्छत् ।', en: 'Why and where did the wood-seller go? — For wood, to the forest.' },
      { q: '२. तत्र किं कर्तुमारभत ?', a: 'तत्र स परितो विलोक्य विलपितुम् आरभत ।', en: 'What did he begin to do there? — He began to weep.' },
      { q: '३. के तं करुणया किमपृच्छन् ?', a: 'तस्मिन् वने स्थिताः तरवः तं करुणया «किं निमित्तं विलपसि?» इति अपृच्छन् ।', en: 'Who asked him what with pity? — The forest trees asked why he was weeping.' },
      { q: '४. काष्ठच्छित् किं प्रत्यवदत् ?', a: '«मम कुठारस्य नालं नास्ति, तेन कर्म कर्तुम् अशक्तोऽस्मि, अतो भोज्यालाभात् विलपामि» इति प्रत्यवदत् ।', en: 'What did he reply? — My axe has no handle, so I cannot work or earn food.' },
      { q: '५. तस्मै ते किं ददुः ?', a: 'तस्मै ते कृपया एकं चिञ्चालगुडं ददुः ।', en: 'What did they give him? — A tamarind-wood stick.' },
      { q: '६. काष्ठच्छित् किमकरोत् ?', a: 'स तं कुठारे संयोज्य कतिचित् वृक्षान् अच्छिनत् ।', en: 'What did the woodcutter do? — Fitted it to his axe and felled several trees.' },
      { q: '७. तदा अन्ये वृक्षाः किमकुर्वन् ?', a: 'तदा अन्ये वृक्षाः रोदितुम् आरभन्त ।', en: 'What did the other trees do? — They began to cry.' },
      { q: '८. सहकारवृक्षस्तान् किं प्राह ?', a: '«भो बालिशाः! नायं तस्य दोषः । स्वयं कृत एवायमनर्थोऽस्माभिः नालस्य दानेन» इति प्राह ।', en: 'What did the mango tree say? — Not his fault; we caused this calamity ourselves by giving the handle.' },
    ],
    grammarNotes: [
      {
        title: { en: '2) Visarga Utva Sandhi (अः → ओ before voiced consonants)', dev: '२) विसर्ग-उत्वसन्धिः («अः» इत्यस्य ओकारः)', hi: '२) विसर्ग उत्व संधि (अः → ओ)', kn: '೨) ವಿಸರ್ಗ ಉತ್ವ ಸಂಧಿ (ಅಃ → ಓ)' },
        explanation: {
          en: 'When final अः is followed by a voiced consonant (हश् — ग घ ङ, ज झ ञ, ड ढ ण, द ध न, ब भ म, य र ल व ह), अः changes into ओ.',
          dev: 'मृदुव्यञ्जने (हश्-वर्णे) परे «अः» इत्यस्य «ओ» भवति ।',
          hi: 'मृदु व्यंजन (ग, ज, द, न, ब, म, य, र, ल, व, ह आदि) के पहले «अः» का «ओ» हो जाता है ।',
          kn: 'ಮೃದು ವ್ಯಂಜನದ ಮುಂದೆ «ಅಃ» ಎಂಬುದು «ಓ» ಆಗುತ್ತದೆ.',
        },
        examples: [
          { left: 'इतः + गच्छति', right: 'इतो गच्छति' },
          { left: 'स्वतः + जायते', right: 'स्वतो जायते' },
          { left: 'बुधः + रमते', right: 'बुधो रमते' },
          { left: 'शिष्यः + नमति', right: 'शिष्यो नमति' },
        ],
      },
      {
        title: { en: '4) Fill in the blanks with Ṇijanta (Causal) forms', dev: '४) णिजन्तरूपैः वाक्यानि पूरयत', hi: '४) णिजन्त रूपों से वाक्य पूर्ण करें', kn: '೪) ಣಿಜಂತ ರೂಪಗಳಿಂದ ವಾಕ್ಯ ಪೂರ್ಣಗೊಳಿಸಿ' },
        explanation: {
          en: 'Form the 3rd-person singular causal present verb from each root:',
          dev: 'दत्तानां धातूनां णिजन्त-लट्-रूपाणि —',
          hi: 'दी गई धातुओं के णिजन्त रूप भरें —',
          kn: 'ಕೊಟ್ಟಿರುವ ಧಾತುಗಳ ಣಿಜಂತ ರೂಪಗಳು —',
        },
        examples: [
          { left: '१) उपाध्यायः शिष्यान् (पठ्)', right: 'पाठयति (teaches)' },
          { left: '२) सूर्यः स्वभासा जगत् (प्रकाश्)', right: 'प्रकाशयति (illuminates)' },
          { left: '३) गुरुः सन्मार्गं (दृश्)', right: 'दर्शयति (shows)' },
          { left: '४) वायुः पादपान् (चल्)', right: 'चालयति (shakes / moves)' },
        ],
      },
    ],
    synonyms: [
      { head: 'वृक्षाः (१३ · Tree)', en: '13 Synonyms of Tree (Amarakośa)', verse: 'वृक्षो महीरुहः शाखी विटपी पादपस्तरुः ।\nअनोकहः कुटः सालः पलाशी द्रुद्रुमागमाः ॥', list: ['वृक्षः', 'महीरुहः', 'शाखी', 'विटपी', 'पादपः', 'तरुः', 'अनोकहः', 'कुटः', 'सालः', 'पलाशी', 'द्रुः', 'द्रुमः', 'अगमः'] },
      { head: 'सहकारः (५ · Mango Tree)', en: '5 Synonyms of Mango Tree', verse: 'आम्रश्चूतो रसालोऽसौ सहकारोऽतिसौरभः ॥', list: ['आम्रः', 'चूतः', 'रसालः', 'सहकारः', 'अतिसौरभः'] },
    ],
    glossary: [
      { dev: 'जातु', pos: 'in.', en: 'once', hi: 'एक बार', kn: 'ಒಮ್ಮೆ' },
      { dev: 'काष्ठविक्रेतृ', pos: 'm.', en: 'a wood seller', hi: 'लकड़ी बेचने वाला', kn: 'ಕಟ್ಟಿಗೆ ಮಾರುವವನು' },
      { dev: 'काष्ठार्थम्', pos: 'in.', en: 'for wood', hi: 'लकड़ी के लिए', kn: 'ಕಟ್ಟಿಗೆಗಾಗಿ' },
      { dev: 'आसीन', pos: 'a. m.', en: 'sitting', hi: 'बैठा हुआ', kn: 'ಕುಳಿತ' },
      { dev: 'परितः', pos: 'in.', en: 'all round', hi: 'चारों ओर', kn: 'ಸುತ್ತಲೂ' },
      { dev: 'विलपितुम्', pos: 'in.', en: 'to weep', hi: 'रोने के लिए', kn: 'ಅಳಲು' },
      { dev: 'कुठार', pos: 'm.', en: 'an axe', hi: 'कुल्हाड़ी', kn: 'ಕೊಡಲಿ' },
      { dev: 'नाल', pos: 'n.', en: 'handle', hi: 'हत्था / डंडा', kn: 'ಹಿಡಿ' },
      { dev: 'भोज्य', pos: 'n.', en: 'food', hi: 'भोजन', kn: 'ಆಹಾರ' },
      { dev: 'चिञ्चालगुड', pos: 'm.', en: 'a stick of the tamarind tree', hi: 'इमली की लकड़ी', kn: 'ಹುಣಸೆ ಮರದ ಕೋಲು' },
      { dev: 'काष्ठच्छिद्', pos: 'm.', en: 'wood cutter', hi: 'लकड़हारा', kn: 'ಕಟ್ಟಿಗೆ ಕಡಿಯುವವನು' },
      { dev: 'अच्छिनत्', pos: 'P.', en: 'cut', hi: 'काटा', kn: 'ಕಡಿದನು' },
      { dev: 'सहकारवृक्ष', pos: 'm.', en: 'a mango tree', hi: 'आम का पेड़', kn: 'ಮಾವಿನ ಮರ' },
      { dev: 'पादप', pos: 'm.', en: 'tree', hi: 'वृक्ष', kn: 'ಮರ' },
      { dev: 'बालिश', pos: 'm.', en: 'foolish', hi: 'मूर्ख', kn: 'ಮೂರ್ಖ' },
    ],
  };
})();
