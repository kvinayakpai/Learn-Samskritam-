/* data/lesson_12.js — Lesson 12: वानरक्रीडा (Book pp. 36–39, PDF pp. 40–43)
 * Monkeys at play + the classic Pañcatantra fable of the shivering monkey and the well-meaning
 * sparrow-hen (Sūcīmukhī). Covers Yaṇ Sandhi, Adverbs (क्रियाविशेषणम्), Always-plural nouns
 * (वर्षाः, आपः, दाराः), the past-habitual स्म idiom, Lyabanta gerunds, and Amarakośa synonyms.
 */
(function () {
  'use strict';
  window.PRATHAMADARSA_LESSONS = window.PRATHAMADARSA_LESSONS || {};

  window.PRATHAMADARSA_LESSONS[12] = {
    id: 12,
    bookPages: '36–39',
    pdfPages: '40–43',
    kind: 'prose',
    illustration: 'assets/lesson_12.png',
    illustrationCaption: {
      en: 'Six monkeys climbing, swinging, and playing in the branches of a tall fruiting tree (Book p. 37)',
      dev: 'वृक्षशाखासु क्रीडन्तः प्लवमानाश्च वानराः (पृष्ठम् ३७)',
      hi: 'वृक्ष की शाखाओं पर क्रीडा करते और कूदते वानर (पृष्ठ ३७)',
      kn: 'ಮರದ ಕೊಂಬೆಗಳ ಮೇಲೆ ಆಟವಾಡುತ್ತಿರುವ ವಾನರರು (ಪುಟ ೩೭)',
    },
    title: {
      dev: 'वानरक्रीडा',
      iast: 'Vānarakrīḍā',
      en: 'The Play of Monkeys',
      hi: 'वानर-क्रीडा',
      kn: 'ವಾನರಕ್ರೀಡೆ',
    },
    summary: {
      en: 'Opens with an observation of monkeys leaping from tree to tree, then narrates the beloved Pañcatantra fable of the cold-shivering monkey who smashes a compassionate sparrow\'s nest for giving unsolicited advice. Introduces Yaṇ Sandhi, Adverbs (क्रियाविशेषणम्), always-plural nouns (वर्षाः, आपः, दाराः), present + स्म as habitual past, Perfect & Aorist past verbs (आससाद, प्राह, अभ्यधात्), and Amarakośa synonyms for Monkey & Married Couple.',
      dev: 'वृक्षेषु क्रीडतां वानराणां स्वभाववर्णनं तथा प्रसिद्धा पञ्चतन्त्रकथा — शैत्येन कम्पमानस्य मर्कटस्य चटकायाश्च संवादः । अत्र यण्सन्धिः, क्रियाविशेषणम्, नित्यबहुवचनान्ताः शब्दाः (वर्षाः, आपः, दाराः), स्म-प्रयोगः, ल्यबन्तानि च शिक्ष्यन्ते ।',
      hi: 'वृक्षों पर क्रीडा करते वानरों का वर्णन तथा पञ्चतन्त्र की प्रसिद्ध कथा — सर्दी से काँपते वानर और दयालु गौरैया (सूचीमुखी) की कहानी । यण् संधि, क्रियाविशेषण, नित्य बहुवचन शब्द और «स्म» का प्रयोग ।',
      kn: 'ಮರಗಳ ಮೇಲೆ ಆಡುವ ಮಂಗಗಳ ಸ್ವಭಾವ ಮತ್ತು ಪಂಚತಂತ್ರದ ಪ್ರಸಿದ್ಧ ಕಥೆ — ಚಳಿಯಿಂದ ನಡುಗುತ್ತಿದ್ದ ಮಂಗ ಮತ್ತು ಗುಬ್ಬಚ್ಚಿಯ ಸಂವಾದ. ಯಣ್ ಸಂಧಿ, ಕ್ರಿಯಾವಿಶೇಷಣ, ನಿತ್ಯ ಬಹುವಚನ ಪದಗಳು ಮತ್ತು «ಸ್ಮ» ಪ್ರಯೋಗವನ್ನು ಕಲಿಸುತ್ತದೆ.',
    },
    sentences: [
      {
        key: '12.1',
        para: 1,
        dev: 'अस्मिन् वृक्षे केचिद्वानराः क्रीडन्ति । ते वृक्षाद्वृक्षं विटपाद्विटपं च प्लवन्ते । वानराः प्रायेण नरैस्तुल्यरूपाः ।',
        iast: 'asmin vṛkṣe kecid vānarāḥ krīḍanti | te vṛkṣād vṛkṣaṁ viṭapād viṭapaṁ ca plavante | vānarāḥ prāyeṇa narais tulyarūpāḥ |',
        padaccheda: { dev: 'अस्मिन् वृक्षे केचित् वानराः क्रीडन्ति ते वृक्षात् वृक्षम् विटपात् विटपम् च प्लवन्ते वानराः प्रायेण नरैः तुल्यरूपाः', iast: 'asmin vṛkṣe kecit vānarāḥ krīḍanti te vṛkṣāt vṛkṣam viṭapāt viṭapam ca plavante vānarāḥ prāyeṇa naraiḥ tulyarūpāḥ' },
        anvaya: { dev: 'अस्मिन् वृक्षे केचित् वानराः क्रीडन्ति । ते वृक्षात् वृक्षं विटपात् विटपं च प्लवन्ते । वानराः प्रायेण नरैः तुल्यरूपाः [भवन्ति] ।', iast: 'asmin vṛkṣe kecit vānarāḥ krīḍanti | te vṛkṣāt vṛkṣaṁ viṭapāt viṭapaṁ ca plavante | vānarāḥ prāyeṇa naraiḥ tulyarūpāḥ [bhavanti] |' },
        literal_meaning: {
          en: 'On this tree some monkeys are playing. They leap from tree to tree and from branch to branch. Monkeys are mostly similar in form to human beings.',
          dev: 'एतस्मिन् तरौ केचन मर्कटाः खेलन्ति । ते एकस्मात् वृक्षात् अन्यं वृक्षं, शाखायाः शाखां च उत्प्लवन्ते । वानराः प्रायशः मनुष्यैः सदृशाकाराः भवन्ति ।',
          hi: 'इस वृक्ष पर कुछ वानर खेल रहे हैं । वे एक पेड़ से दूसरे पेड़ पर और एक डाल से दूसरी डाल पर कूदते हैं । वानर प्रायः मनुष्यों के समान रूप वाले होते हैं ।',
          kn: 'ಈ ಮರದಲ್ಲಿ ಕೆಲವು ವಾನರರು ಆಟವಾಡುತ್ತಿದ್ದಾರೆ. ಅವು ಒಂದು ಮರದಿಂದ ಇನ್ನೊಂದು ಮರಕ್ಕೂ, ಒಂದು ಕೊಂಬೆಯಿಂದ ಇನ್ನೊಂದು ಕೊಂಬೆಗೂ ಹಾರುತ್ತವೆ. ವಾನರರು ಹೆಚ್ಚಾಗಿ ಮನುಷ್ಯರನ್ನು ಹೋಲುವ ಆಕಾರವುಳ್ಳವರಾಗಿರುತ್ತಾರೆ.',
        },
        words: [
          { dev: 'अस्मिन्', iast: 'asmin', category: 'subanta', stem_or_dhatu: { en: 'इदम् (pron.) — this', kn: 'ಇದಮ್ (ಸರ್ವ.) — ಈ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'सप्तमी (7th · Loc)', vacana: 'एकवचनम् (Sg)', artha: { en: 'in / on this', dev: 'एतस्मिन्', hi: 'इस (पर)', kn: 'ಈ' }, context: { en: 'Locative Sg of इदम् agreeing with वृक्षे.', kn: 'ವೃಕ್ಷೇ ಪದದ ಸಪ್ತಮಿ ಏಕವಚನ ವಿಶೇಷಣ.' } },
          { dev: 'केचित्', iast: 'kecit', category: 'subanta', stem_or_dhatu: { en: 'किम् + चित् — some (pl.)', kn: 'ಕಿಮ್ + ಚಿತ್ — ಕೆಲವು' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'बहुवचनम् (Pl)', artha: { en: 'some', dev: 'केचन', hi: 'कुछ', kn: 'ಕೆಲವು' }, context: { en: 'Indefinite pronoun Masc Nom Pl; त् + व् → द्व् (केचिद्वानराः).', kn: 'ಕೇ + ಚಿತ್ = ಕೇಚಿತ್ (ಪುಂ. ಪ್ರಥಮಾ ಬಹುವಚನ).' } },
          { dev: 'वृक्षात्', iast: 'vṛkṣāt', category: 'subanta', stem_or_dhatu: { en: 'वृक्ष (m.) — tree', kn: 'ವೃಕ್ಷ (ಪುಂ.) — ಮರ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'पञ्चमी (5th · Abl)', vacana: 'एकवचनम् (Sg)', karaka: { en: 'Apādāna (From one tree to another)', kn: 'ಅಪಾದಾನ' }, artha: { en: 'from tree (to tree)', dev: 'तरोः', hi: 'पेड़ से', kn: 'ಮರದಿಂದ' }, context: { en: 'Idiom: Ablative + Accusative of same noun = "from X to X".', kn: 'ಪಂಚಮಿ + ದ್ವಿತೀಯಾ: ವೃಕ್ಷಾತ್ ವೃಕ್ಷಮ್ = ಮರದಿಂದ ಮರಕ್ಕೆ.' } },
          { dev: 'विटपात्', iast: 'viṭapāt', category: 'subanta', stem_or_dhatu: { en: 'विटप (m.) — branch / bough', kn: 'ವಿಟಪ (ಪುಂ.) — ಕೊಂಬೆ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'पञ्चमी (5th · Abl)', vacana: 'एकवचनम् (Sg)', artha: { en: 'from branch (to branch)', dev: 'शाखायाः', hi: 'डाल से', kn: 'ಕೊಂಬೆಯಿಂದ' }, context: { en: 'विटपात् + विटपम् = विटपाद्विटपम् (Jaśtva त् → द्).', kn: 'ವಿಟಪಾತ್ + ವಿಟಪಮ್ = ವಿಟಪಾದ್ವಿಟಪಮ್ (ಜಶ್ತ್ವ ಸಂಧಿ).' } },
          { dev: 'प्लवन्ते', iast: 'plavante', category: 'tinganta', stem_or_dhatu: { en: 'प्लु (1A) — to leap / jump / float', kn: 'ಪ್ಲು (೧ಆ) — ಹಾರು / ಜಿಗಿ' }, gana: { en: '1st (Bhvādi)', kn: '೧ನೇ (ಭ್ವಾದಿ)' }, lakara: { en: 'लट् (Present)', kn: 'ಲಟ್ (ವರ್ತಮಾನಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'बहुवचनम् (Pl)', pada: 'आत्मनेपदम् (Ātmanepada)', prayoga: 'कर्तरि (Active)', artha: { en: 'leap / jump', dev: 'उत्प्लवन्ते', hi: 'कूदते हैं', kn: 'ಹಾರುತ್ತವೆ' }, context: { en: 'Notice why monkeys are called प्लवङ्ग / प्लवग in the Amarakośa synonyms!', kn: 'ಪ್ಲು ಧಾತುವಿನಿಂದಲೇ ಮಂಗಕ್ಕೆ ಪ್ಲವಂಗ / ಪ್ಲವಗ ಎಂಬ ಹೆಸರು!' } },
          { dev: 'नरैः', iast: 'naraiḥ', category: 'subanta', stem_or_dhatu: { en: 'नर (m.) — human being / man', kn: 'ನರ (ಪುಂ.) — ಮನುಷ್ಯ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'तृतीया (3rd · Inst)', vacana: 'बहुवचनम् (Pl)', karaka: { en: 'Tulyayoge Tṛtīyā (with तुल्य)', kn: 'ತುಲ್ಯ ಯೋಗದಲ್ಲಿ ತೃತೀಯಾ' }, artha: { en: 'to human beings', dev: 'मनुष्यैः', hi: 'मनुष्यों के (समान)', kn: 'ಮನುಷ್ಯರಿಗೆ' }, context: { en: 'तुल्य ("similar") governs 3rd (or 6th) case (Pāṇ. 2.3.72).', kn: 'ತುಲ್ಯ ಶಬ್ದದ ಯೋಗದಲ್ಲಿ ತೃತೀಯಾ ವಿಭಕ್ತಿ.' } },
          { dev: 'तुल्यरूपाः', iast: 'tulyarūpāḥ', category: 'subanta', stem_or_dhatu: { en: 'तुल्यरूप (a.) — similar in form', kn: 'ತುಲ್ಯರೂಪ (ವಿ.) — ಸಮಾನ ರೂಪವುಳ್ಳ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'बहुवचनम् (Pl)', samasa_ref: 'तुल्यरूपाः', artha: { en: 'similar in appearance', dev: 'सदृशाकाराः', hi: 'समान रूप वाले', kn: 'ಸಮಾನ ಆಕಾರವುಳ್ಳವರು' }, context: { en: 'Bahuvrīhi agreeing with वानराः.', kn: 'ಬಹುವ್ರೀಹಿ ಸಮಾಸ.' } },
        ],
        sandhis: [
          { joined_dev: 'वृक्षाद्वृक्षम्', joined_iast: 'vṛkṣād vṛkṣam', split_dev: 'वृक्षात् + वृक्षम्', split_iast: 'vṛkṣāt + vṛkṣam', group: 'व्यञ्जनसन्धिः (Consonant)', type: { en: 'Jaśtva Sandhi (त् + व् → द्व्)', kn: 'ಜಶ್ತ್ವ ವ್ಯಂಜನ ಸಂಧಿ' }, sutra: { en: 'झलां जशोऽन्ते (8.2.39)', kn: 'ಝಲಾಂ ಜಶೋಽಂತೇ' }, rule: { en: 'त् before voiced semivowel व् voices to द्.', kn: 'ಮೃದು ವ್ಯಂಜನ ವ್ ಮುಂದೆ ತ್ ದ್ ಆಗುತ್ತದೆ.' } },
          { joined_dev: 'नरैस्तुल्यरूपाः', joined_iast: 'narais tulyarūpāḥ', split_dev: 'नरैः + तुल्यरूपाः', split_iast: 'naraiḥ + tulyarūpāḥ', group: 'विसर्गसन्धिः (Visarga)', type: { en: 'Visarga Satva (ः + त् → स्त्)', kn: 'ವಿಸರ್ಗ ಸತ್ವ ಸಂಧಿ' }, sutra: { en: 'विसर्जनीयस्य सः (8.3.34)', kn: 'ವिसರ್ಜನೀಯಸ್ಯ ಸಃ' }, rule: { en: 'Visarga before unvoiced dental त् becomes स्.', kn: 'ತ್ ಮುಂದೆ ವಿಸರ್ಗ ಸ್ ಆಗುತ್ತದೆ.' } },
        ],
        samasas: [
          { compound_dev: 'तुल्यरूपाः', compound_iast: 'tulyarūpāḥ', vigraha_dev: 'तुल्यं रूपं येषां ते', vigraha_iast: 'tulyaṁ rūpaṁ yeṣāṁ te', type: { en: 'Bahuvrīhi', kn: 'ಬಹುವ್ರೀಹಿ ಸಮಾಸ' }, meaning: { en: 'having a similar form', kn: 'ಸಮಾನ ರೂಪವುಳ್ಳವರು' } },
        ],
        highlights: [
          { en: 'Elegant Sanskrit idiom for "from X to X": Ablative + Accusative — वृक्षाद्वृक्षं विटपाद्विटपम्!', kn: 'ಸುಂದರ ಸಂಸ್ಕೃತ ಪ್ರಯೋಗ: ವೃಕ್ಷಾದ್ವೃಕ್ಷಂ ವಿಟಪಾದ್ವಿಟಪಮ್ (ಮರದಿಂದ ಮರಕ್ಕೆ, ಕೊಂಬೆಯಿಂದ ಕೊಂಬೆಗೆ)!' },
        ],
      },
      {
        key: '12.2',
        para: 1,
        dev: 'अथापि नरा इव गृहाणि खगा इव नीडानि वा कर्तुं न ते शक्नुवन्ति । सर्वदैव ते वृक्षेषु निवसन्ति । कन्दैः फलैश्चोदरं पूरयन्ति । वानराः स्वभावात् एव चपलाः कोपनाश्च ।',
        iast: 'athāpi narā iva gṛhāṇi khagā iva nīḍāni vā kartuṁ na te śaknuvanti | sarvadaiva te vṛkṣeṣu nivasanti | kandaiḥ phalaiś codaraṁ pūrayanti | vānarāḥ svabhāvāt eva capalāḥ kopanāś ca |',
        padaccheda: { dev: 'अथापि नराः इव गृहाणि खगाः इव नीडानि वा कर्तुम् न ते शक्नुवन्ति सर्वदा एव ते वृक्षेषु निवसन्ति कन्दैः फलैः च उदरम् पूरयन्ति वानराः स्वभावात् एव चपलाः कोपनाः च', iast: 'athāpi narāḥ iva gṛhāṇi khagāḥ iva nīḍāni vā kartum na te śaknuvanti sarvadā eva te vṛkṣeṣu nivasanti kandaiḥ phalaiḥ ca udaram pūrayanti vānarāḥ svabhāvāt eva capalāḥ kopanāḥ ca' },
        anvaya: { dev: 'अथापि ते नराः इव गृहाणि, खगाः इव नीडानि वा कर्तुं न शक्नुवन्ति । ते सर्वदा एव वृक्षेषु निवसन्ति । कन्दैः फलैः च उदरं पूरयन्ति । वानराः स्वभावात् एव चपलाः कोपनाः च [भवन्ति] ।', iast: 'athāpi te narāḥ iva gṛhāṇi, khagāḥ iva nīḍāni vā kartuṁ na śaknuvanti | te sarvadā eva vṛkṣeṣu nivasanti | kandaiḥ phalaiḥ ca udaraṁ pūrayanti | vānarāḥ svabhāvāt eva capalāḥ kopanāḥ ca [bhavanti] |' },
        literal_meaning: {
          en: 'Even so, they cannot build houses like humans or nests like birds. They always live in trees. They fill their bellies with bulbous roots and fruits. Monkeys are by very nature fickle and hot-tempered.',
          dev: 'तथापि ते मनुष्याः इव गेहानि, पक्षिणः इव कुलायान् वा निर्मातुं न समर्थाः । ते नित्यं तरुषु वसन्ति । मूलैः फलैश्च जठरं पोषयन्ति । मर्कटाः प्रकृत्या एव चञ्चलाः क्रोधशीलाश्च भवन्ति ।',
          hi: 'फिर भी वे मनुष्यों के समान घर या पक्षियों के समान घोंसले नहीं बना सकते । वे सदा ही वृक्षों पर रहते हैं । कन्दमूल और फलों से पेट भरते हैं । वानर स्वभाव से ही चंचल और क्रोधी होते हैं ।',
          kn: 'ಆದರೂ ಅವು ಮನುಷ್ಯರಂತೆ ಮನೆಗಳನ್ನಾಗಲೀ, ಪಕ್ಷಿಗಳಂತೆ ಗೂಡುಗಳನ್ನಾಗಲೀ ಕಟ್ಟಲು ಶಕ್ತವಾಗಿಲ್ಲ. ಅವು ಯಾವಾಗಲೂ ಮರಗಳಲ್ಲಿಯೇ ವಾಸಿಸುತ್ತವೆ. ಗೆಡ್ಡೆ-ಗೆಣಸುಗಳಿಂದಲೂ ಹಣ್ಣುಗಳಿಂದಲೂ ಹೊಟ್ಟೆ ತುಂಬಿಸಿಕೊಳ್ಳುತ್ತವೆ. ವಾನರರು ಸ್ವಭಾವದಿಂದಲೇ ಚಂಚಲರೂ ಕೋಪಿಷ್ಠರೂ ಆಗಿರುತ್ತಾರೆ.',
        },
        words: [
          { dev: 'खगाः', iast: 'khagāḥ', category: 'subanta', stem_or_dhatu: { en: 'खग (m.) — bird (sky-goer)', kn: 'ಖಗ (ಪುಂ.) — ಪಕ್ಷಿ (ಆಕಾಶದಲ್ಲಿ ಹಾರುವವನು)' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'बहुवचनम् (Pl)', samasa_ref: 'खगाः', artha: { en: 'birds', dev: 'पक्षिणः', hi: 'पक्षी', kn: 'ಪಕ್ಷಿಗಳು' }, context: { en: 'Upapada Tatpuruṣa: खे गच्छति इति खगः (sky-mover).', kn: 'ಉಪಪದ ತತ್ಪುರುಷ: ಖೇ ಗಚ್ಛತಿ ಇತಿ ಖಗಃ.' } },
          { dev: 'नीडानि', iast: 'nīḍāni', category: 'subanta', stem_or_dhatu: { en: 'नीड (n./m.) — nest', kn: 'ನೀಡ (ನಪುಂ.) — ಗೂಡು' }, linga: 'नपुंसकलिङ्गम् (Neut)', vibhakti: 'द्वितीया (2nd · Acc)', vacana: 'बहुवचनम् (Pl)', artha: { en: 'nests', dev: 'कुलायान्', hi: 'घोंसले', kn: 'ಗೂಡುಗಳನ್ನು' }, context: { en: 'Direct object of कर्तुम् (compare synonym कुलाय in 12.4!).', kn: 'ಕರ್ತುಮ್ ಕ್ರಿಯೆಯ ಕರ್ಮಪದ (೧೨.೪ ರಲ್ಲಿ ಕುಲಾಯ ಪರ್ಯಾಯ ನೋಡಿ).' } },
          { dev: 'कर्तुम्', iast: 'kartum', category: 'avyaya', subcategory: { en: 'Infinitive (Tumun)', kn: 'ತುಮುನ್ನಂತ ಅವ್ಯಯ' }, stem_or_dhatu: { en: 'कृ + तुमुन् — to make / build', kn: 'ಕೃ + ತುಮುನ್ — ಮಾಡಲು / ಕಟ್ಟಲು' }, pratyaya: { en: 'तुमुन्', kn: 'ತುಮುನ್' }, artha: { en: 'to make / build', dev: 'निर्मातुम्', hi: 'बनाने में', kn: 'ಕಟ್ಟಲು' }, context: { en: 'Infinitive complement of शक्नुवन्ति ("are able to").', kn: 'ಶಕ್ನುವಂತಿ ಕ್ರಿಯೆಗೆ ತುಮುನ್ನಂತ.' } },
          { dev: 'शक्नुवन्ति', iast: 'śaknuvanti', category: 'tinganta', stem_or_dhatu: { en: 'शक् (5P) — to be able', kn: 'ಶಕ್ (೫ಪ) — ಶಕ್ತನಾಗು' }, gana: { en: '5th (Svādi)', kn: '೫ನೇ (ಸ್ವಾದಿ)' }, lakara: { en: 'लट् (Present)', kn: 'ಲಟ್ (ವರ್ತಮಾನಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'बहुवचनम् (Pl)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'they can / are able', dev: 'समर्थाः भवन्ति', hi: 'सकते हैं', kn: 'ಶಕ್ತರಾಗುತ್ತಾರೆ' }, context: { en: '5th conjugation (-नु): शक्नोति, शक्नुतः, शक्नुवन्ति.', kn: 'ಸ್ವಾದಿ ಗಣ: ಶಕ್ನೋತಿ, ಶಕ್ನುತಃ, ಶಕ್ನುವಂತಿ.' } },
          { dev: 'कन्दैः', iast: 'kandaiḥ', category: 'subanta', stem_or_dhatu: { en: 'कन्द (m./n.) — bulbous root / tuber', kn: 'ಕಂದ (ಪುಂ./ನಪುಂ.) — ಗೆಡ್ಡೆ-ಗೆಣಸು' }, linga: 'नपुंसकलिङ्गम् (Neut)', vibhakti: 'तृतीया (3rd · Inst)', vacana: 'बहुवचनम् (Pl)', karaka: { en: 'Karaṇa (With roots and fruits)', kn: 'ಕರಣ' }, artha: { en: 'with bulbous roots', dev: 'मूलैः', hi: 'कंदमूलों से', kn: 'ಗೆಡ್ಡೆಗಳಿಂದ' }, context: { en: 'Instrumental plural.', kn: 'ತೃತೀಯಾ ಬಹುವಚನ.' } },
          { dev: 'पूरयन्ति', iast: 'pūrayanti', category: 'tinganta', stem_or_dhatu: { en: 'पूर् (10U) — to fill', kn: 'ಪೂರ್ (೧೦ಉ) — ತುಂಬಿಸು' }, gana: { en: '10th (Curādi)', kn: '೧೦ನೇ (ಚುರಾದಿ)' }, lakara: { en: 'लट् (Present)', kn: 'ಲಟ್ (ವರ್ತಮಾನಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'बहुवचनम् (Pl)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'they fill', dev: 'भरन्ति', hi: 'भरते हैं', kn: 'ತುಂಬಿಸಿಕೊಳ್ಳುತ್ತಾರೆ' }, context: { en: '10th-class verb taking object उदरम् and instrument कन्दैः फलैः.', kn: 'ಚುರಾದಿ ಗಣದ ಕ್ರಿಯಾಪದ.' } },
          { dev: 'चपलाः', iast: 'capalāḥ', category: 'subanta', stem_or_dhatu: { en: 'चपल (a.) — fickle / restless', kn: 'ಚಪಲ (ವಿ.) — ಚಂಚಲ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'बहुवचनम् (Pl)', artha: { en: 'fickle / restless', dev: 'चञ्चलाः', hi: 'चंचल', kn: 'ಚಂಚಲರು' }, context: { en: 'Predicate adjective of वानराः.', kn: 'ವಾನರಾಃ ಪದದ ವಿಶೇಷಣ.' } },
          { dev: 'कोपनाः', iast: 'kopanāḥ', category: 'subanta', stem_or_dhatu: { en: 'कोपन (a.) ← कुप् + युच् — passionate / quick to anger', kn: 'ಕೋಪನ (ವಿ.) — ಕೋಪಿಷ್ಠ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'बहुवचनम् (Pl)', pratyaya: { en: 'युच् (habitual disposition)', kn: 'ಯುಚ್' }, artha: { en: 'quick to anger / irritable', dev: 'क्रोधशीलाः', hi: 'क्रोधी', kn: 'ಕೋಪಿಷ್ಠರು' }, context: { en: 'Derived with युच् (Pāṇ. 3.2.151 क्रुधमण्डार्थेभ्यश्च): habitually prone to anger.', kn: 'ಕುಪ್ + ಯುಚ್ → ಕೋಪನ (ಕೋಪಶೀಲ).' } },
        ],
        sandhis: [
          { joined_dev: 'सर्वदैव', joined_iast: 'sarvadaiva', split_dev: 'सर्वदा + एव', split_iast: 'sarvadā + eva', group: 'स्वरसन्धिः (Vowel)', type: { en: 'Vṛddhi Sandhi (आ + ए → ऐ)', kn: 'ವೃದ್ಧಿ ಸಂಧಿ' }, sutra: { en: 'वृद्धिरेचि (6.1.88)', kn: 'ವೃದ್ಧಿರೇಚಿ' }, rule: { en: 'आ + ए → ऐ.', kn: 'ಆ + ಏ → ಐ.' } },
          { joined_dev: 'फलैश्चोदरम्', joined_iast: 'phalaiś codaram', split_dev: 'फलैः + च + उदरम्', split_iast: 'phalaiḥ + ca + udaram', group: 'विसर्गसन्धिः (Visarga)', type: { en: 'Visarga Ścutva (ः + च् → श्च्) + Guṇa (अ + उ → ओ)', kn: 'ವಿಸರ್ಗ ಶ್ಚುತ್ವ + ಗುಣ ಸಂಧಿ' }, sutra: { en: 'विसर्जनीयस्य सः + स्तोः श्चुना श्चुः + आद्गुणः', kn: 'ವಿಸರ್ಜನೀಯಸ್ಯ ಸಃ + ಆದ್ಗುಣಃ' }, rule: { en: 'Featured in Lesson 12 Exercise 5(3)!', kn: 'ಪಾಠ ೧೨ ಅಭ್ಯಾಸ ೫(೩) ರಲ್ಲಿ ಕೇಳಲಾದ ಪದವಿಭಾಗ!' } },
        ],
        samasas: [
          { compound_dev: 'खगाः', compound_iast: 'khagāḥ', vigraha_dev: 'खे गच्छन्ति इति', vigraha_iast: 'khe gacchanti iti', type: { en: 'Upapada Tatpuruṣa', kn: 'ಉಪಪದ ತತ್ಪುರುಷ' }, meaning: { en: 'birds (sky-goers)', kn: 'ಪಕ್ಷಿಗಳು (ಆಕಾಶಚಾರಿಗಳು)' } },
        ],
        highlights: [
          { en: 'Exercise 5(3) checkpoint: फलैश्चोदरम् splits cleanly into three words — फलैः + च + उदरम्!', kn: 'ಅಭ್ಯಾಸ ೫(೩) ಪದವಿಭಾಗ: ಫಲೈಶ್ಚೋದರಮ್ = ಫಲೈಃ + ಚ + ಉದರಮ್!' },
        ],
      },
      {
        key: '12.3',
        para: 2,
        dev: 'काचित् कथा श्रूयते यथा—एकदा वर्षासु कश्चिद्वानरः शैत्येन बाधितो दन्तवीणां वादयन् कस्यचन शमीतरोर्मूलमाससाद ।',
        iast: 'kācit kathā śrūyate yathā—ekadā varṣāsu kaścid vānaraḥ śaityena bādhito dantavīṇāṁ vādayan kasyacana śamītaror mūlam āsasāda |',
        padaccheda: { dev: 'काचित् कथा श्रूयते यथा एकदा वर्षासु कश्चित् वानरः शैत्येन बाधितः दन्तवीणाम् वादयन् कस्यचन शमीतरोः मूलम् आससाद', iast: 'kācit kathā śrūyate yathā ekadā varṣāsu kaścit vānaraḥ śaityena bādhitaḥ dantavīṇām vādayan kasyacana śamītaroḥ mūlam āsasāda' },
        anvaya: { dev: 'काचित् कथा श्रूयते यथा — एकदा वर्षासु शैत्येन बाधितः कश्चित् वानरः दन्तवीणां वादयन् कस्यचन शमीतरोः मूलम् आससाद ।', iast: 'kācit kathā śrūyate yathā — ekadā varṣāsu śaityena bādhitaḥ kaścit vānaraḥ dantavīṇāṁ vādayan kasyacana śamītaroḥ mūlam āsasāda |' },
        literal_meaning: {
          en: 'A certain story is heard as follows: Once during the rainy season, a certain monkey, afflicted by the cold and playing the "lute of chattering teeth", came to the foot of a certain Śamī tree.',
          dev: 'एका कथा श्रूयते — एकदा वर्षाकाले शीतेन पीडितः कश्चन मर्कटः दन्तघर्षणं कुर्वन् कस्यचित् शमीवृक्षस्य अधोभागं प्राप ।',
          hi: 'एक कथा सुनी जाती है — एक बार वर्षा ऋतु में ठंड से सताया हुआ कोई वानर «दंत-वीणा» बजाता हुआ (दाँत किटकिटाता हुआ) किसी शमी वृक्ष की जड़ के पास आ पहुँचा ।',
          kn: 'ಒಂದು ಕಥೆ ಕೇಳಿಬರುತ್ತದೆ — ಒಮ್ಮೆ ಮಳೆಗಾಲದಲ್ಲಿ ಚಳಿಯಿಂದ ಪೀಡಿತನಾದ ಒಂದು ಮಂಗವು ಹಲ್ಲು ಕಡಿಯುತ್ತಾ (ದಂತವೀಣೆ ನುಡಿಸುತ್ತಾ) ಒಂದು ಶಮೀ ಮರದ ಬುಡಕ್ಕೆ ಬಂದು ಸೇರಿತು.',
        },
        words: [
          { dev: 'श्रूयते', iast: 'śrūyate', category: 'tinganta', stem_or_dhatu: { en: 'श्रु (5P) — to hear', kn: 'ಶ್ರು (೫ಪ) — ಕೇಳು' }, gana: { en: '5th (Svādi) · Karmaṇi', kn: '೫ನೇ (ಸ್ವಾದಿ) · ಕರ್ಮಣಿ' }, lakara: { en: 'लट् (Present)', kn: 'ಲಟ್ (ವರ್ತಮಾನಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'एकवचनम् (Sg)', pada: 'आत्मनेपदम् (Ātmanepada)', prayoga: 'कर्मणि (Passive)', pratyaya: { en: 'यक् + ते (उ → ऊ)', kn: 'ಯಕ್ + ತೇ' }, artha: { en: 'is heard / is told', dev: 'आकर्ण्यते', hi: 'सुनी जाती है', kn: 'ಕೇಳಿಬರುತ್ತದೆ' }, context: { en: 'Note vowel lengthening before passive यक्: श्रु → श्रूयते!', kn: 'ಕರ್ಮಣಿ ಯಕ್ ಮುಂದೆ ಹ್ರಸ್ವ ಉ ದೀರ್ಘವಾಗುತ್ತದೆ: ಶ್ರು → ಶ್ರೂಯತೇ!' } },
          { dev: 'वर्षासु', iast: 'varṣāsu', category: 'subanta', stem_or_dhatu: { en: 'वर्षा (f. always pl.) — rainy season', kn: 'ವರ್ಷಾ (ಸ್ತ್ರೀ. ನಿತ್ಯ ಬಹು.) — ಮಳೆಗಾಲ' }, linga: 'स्त्रीलिङ्गम् (Fem)', vibhakti: 'सप्तमी (7th · Loc)', vacana: 'बहुवचनम् (Pl)', artha: { en: 'during the rainy season', dev: 'वर्षाकाले', hi: 'वर्षा ऋतु में', kn: 'ಮಳೆಗಾಲದಲ್ಲಿ' }, context: { en: 'Highlighted in Lesson 12 Grammar Note (4): नित्यं स्त्रीलिङ्ग-बहुवचनान्तः!', kn: 'ಪಾಠ ೧೨ ವ್ಯಾಕರಣ (೪): ವರ್ಷಾಃ ನಿತ್ಯ ಸ್ತ್ರೀಲಿಂಗ ಬಹುವಚನ!' } },
          { dev: 'शैत्येन', iast: 'śaityena', category: 'subanta', stem_or_dhatu: { en: 'शैत्य (n.) ← शीत + ष्यञ् — coldness', kn: 'ಶೈತ್ಯ (ನಪುಂ.) — ಚಳಿ' }, linga: 'नपुंसकलिङ्गम् (Neut)', vibhakti: 'तृतीया (3rd · Inst)', vacana: 'एकवचनम् (Sg)', pratyaya: { en: 'ष्यञ् (abstract noun)', kn: 'ಷ್ಯಞ್ (ಭಾವಾರ್ಥಕ ತದ್ಧಿತ)' }, artha: { en: 'by the cold', dev: 'शीतेन', hi: 'ठंड से', kn: 'ಚಳಿಯಿಂದ' }, context: { en: 'शीत (cold) + ष्यञ् = शैत्यम् (coldness).', kn: 'ಶೀತ + ಷ್ಯಞ್ = ಶೈತ್ಯಮ್.' } },
          { dev: 'दन्तवीणाम्', iast: 'dantavīṇām', category: 'subanta', stem_or_dhatu: { en: 'दन्तवीणा (f.) — "tooth-lute" (chattering of teeth)', kn: 'ದಂತವೀಣಾ (ಸ್ತ್ರೀ.) — ಹಲ್ಲು ಕಡಿಯುವಿಕೆ' }, linga: 'स्त्रीलिङ्गम् (Fem)', vibhakti: 'द्वितीया (2nd · Acc)', vacana: 'एकवचनम् (Sg)', samasa_ref: 'दन्तवीणाम्', artha: { en: 'chattering of the teeth (lit. tooth-vīṇā)', dev: 'दन्तघर्षणध्वनिम्', hi: 'दाँतों की किटकिटाहट (दंतवीणा)', kn: 'ದಂತವೀಣೆಯನ್ನು (ಹಲ್ಲು ಕಡಿಯುವುದನ್ನು)' }, context: { en: 'Humorous Sanskrit metaphor (Rūpaka Samāsa): chattering teeth likened to strumming a vīṇā!', kn: 'ಹಾಸ್ಯಮಯ ರೂಪಕ ಸಮಾಸ: ಚಳಿಯಿಂದ ಹಲ್ಲು ಕಡಿಯುವುದನ್ನು ವೀಣೆ ನುಡಿಸುವುದಕ್ಕೆ ಹೋಲಿಸಲಾಗಿದೆ!' } },
          { dev: 'वादयन्', iast: 'vādayan', category: 'subanta', subcategory: { en: 'Causal Present Participle (Ṇic + Śatṛ)', kn: 'ಣಿಜಂತ ಶತೃ ಪ್ರತ್ಯಯಾಂತ' }, stem_or_dhatu: { en: 'वद् + णिच् + शतृ — playing (an instrument)', kn: 'ವದ್ + ಣಿಚ್ + ಶತೃ — ನುಡಿಸುತ್ತಾ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', pratyaya: { en: 'णिच् + शतृ', kn: 'ಣಿಚ್ + ಶತೃ' }, artha: { en: 'playing (making sound)', dev: 'ध्वनयन्', hi: 'बजाता हुआ', kn: 'ನುಡಿಸುತ್ತಾ' }, context: { en: 'Present participle agreeing with वानरः.', kn: 'ವಾನರಃ ಕರ್ತೃವಿನ ವಿಶೇಷಣ.' } },
          { dev: 'शमीतरोः', iast: 'śamītaroḥ', category: 'subanta', stem_or_dhatu: { en: 'शमीतरु (m.) — Śamī tree', kn: 'ಶಮೀತರು (ಪುಂ.) — ಬನ್ನಿ / ಶಮೀ ಮರ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'षष्ठी (6th · Gen)', vacana: 'एकवचनम् (Sg)', samasa_ref: 'शमीतरोः', artha: { en: 'of a Śamī tree', dev: 'शमीवृक्षस्य', hi: 'शमी वृक्ष की', kn: 'ಶಮೀ (ಬನ್ನಿ) ಮರದ' }, context: { en: 'u-stem Masc Gen Sg (तरु → तरोः); Visarga-repha before मूलम् → शमीतरोर्मूलम्.', kn: 'ಉಕಾರಾಂತ ಪುಂಲಿಂಗ ಷಷ್ಠೀ ಏಕವಚನ + ವಿಸರ್ಗರೇಫ.' } },
          { dev: 'आससाद', iast: 'āsasāda', category: 'tinganta', upasarga: 'आ', stem_or_dhatu: { en: 'सद् (1P) — to reach / approach', kn: 'ಸದ್ (೧ಪ) — ತಲುಪು / ಸೇರು' }, gana: { en: '1st (Bhvādi)', kn: '೧ನೇ (ಭ್ವಾದಿ)' }, lakara: { en: 'लिट् (Perfect Past)', kn: 'ಲಿಟ್ (ಪರೋಕ್ಷ ಭೂತಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'एकवचनम् (Sg)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'reached / arrived at', dev: 'प्राप / अगच्छत्', hi: 'आ पहुँचा', kn: 'ಬಂದು ಸೇರಿತು' }, context: { en: 'Reduplicated Perfect (Liṭ) of आ + सद् (ससाद).', kn: 'ಆ + ಸದ್ ಧಾತುವಿನ ಲಿಟ್ ಭೂತಕಾಲ.' } },
        ],
        sandhis: [
          { joined_dev: 'शमीतरोर्मूलम्', joined_iast: 'śamītaror mūlam', split_dev: 'शमीतरोः + मूलम्', split_iast: 'śamītaroḥ + mūlam', group: 'विसर्गसन्धिः (Visarga)', type: { en: 'Visarga-repha (ओः + म् → ओर्म्)', kn: 'ವಿಸರ್ಗರೇಫ ಸಂಧಿ' }, sutra: { en: 'ससजुषो रुः (8.2.66)', kn: 'ಸಸಜುಷೋ ರುಃ' }, rule: { en: 'Visarga after ओ before voiced म् becomes र्.', kn: 'ಓಕಾರದ ನಂತರದ ವಿಸರ್ಗವು ಮ್ ಮುಂದೆ ರ್ ಆಗುತ್ತದೆ.' } },
        ],
        samasas: [
          { compound_dev: 'दन्तवीणाम्', compound_iast: 'dantavīṇām', vigraha_dev: 'दन्ताः एव वीणा, ताम्', vigraha_iast: 'dantāḥ eva vīṇā, tām', type: { en: 'Rūpaka Karmadhāraya', kn: 'ರೂಪಕ ಕರ್ಮಧಾರಯ' }, meaning: { en: 'the vīṇā of chattering teeth', kn: 'ಹಲ್ಲುಗಳೆಂಬ ವೀಣೆಯನ್ನು' } },
          { compound_dev: 'शमीतरोः', compound_iast: 'śamītaroḥ', vigraha_dev: 'शमी इति तरुः, तस्य', vigraha_iast: 'śamī iti taruḥ, tasya', type: { en: 'Sambhāvanāpūrvapada Karmadhāraya', kn: 'ಕರ್ಮಧಾರಯ ಸಮಾಸ' }, meaning: { en: 'of the Śamī tree', kn: 'ಶಮೀ ಮರದ' } },
        ],
        highlights: [
          { en: 'Unforgettable poetic wit: दन्तवीणां वादयन् — "playing his tooth-vīṇā" (teeth chattering in the cold)!', kn: 'ರಸವತ್ತಾದ ಪ್ರಯೋಗ: ದಂತವೀಣಾಂ ವಾದಯನ್ (ಚಳಿಯಿಂದ ಹಲ್ಲು ಕಡಿಯುತ್ತಾ)!' },
        ],
      },
      {
        key: '12.4',
        para: 2,
        dev: 'तस्मिन् वृक्षे कुलायं कृत्वा चटकदम्पती निवसतः स्म । तयोः चटका शैत्येन कम्पमानं वानरमवलोक्य करुणया प्राह—',
        iast: 'tasmin vṛkṣe kulāyaṁ kṛtvā caṭakadampatī nivasataḥ sma | tayoḥ caṭakā śaityena kampamānaṁ vānaram avalokya karuṇayā prāha—',
        padaccheda: { dev: 'तस्मिन् वृक्षे कुलायम् कृत्वा चटकदम्पती निवसतः स्म तयोः चटका शैत्येन कम्पमानम् वानरम् अवलोक्य करुणया प्राह', iast: 'tasmin vṛkṣe kulāyam kṛtvā caṭakadampatī nivasataḥ sma tayoḥ caṭakā śaityena kampamānam vānaram avalokya karuṇayā prāha' },
        anvaya: { dev: 'तस्मिन् वृक्षे कुलायं कृत्वा चटकदम्पती निवसतः स्म । तयोः चटका शैत्येन कम्पमानं वानरम् अवलोक्य करुणया प्राह —', iast: 'tasmin vṛkṣe kulāyaṁ kṛtvā caṭakadampatī nivasataḥ sma | tayoḥ caṭakā śaityena kampamānaṁ vānaram avalokya karuṇayā prāha —' },
        literal_meaning: {
          en: 'Having built a nest in that tree, a sparrow couple used to live there. Between the two of them, the female sparrow, seeing the monkey shivering with cold, spoke out of compassion:',
          dev: 'तस्मिन् तरौ नीडं निर्माय चटकदम्पती वसतः स्म । तयोः मध्ये चटका शीतेन वेपमानं मर्कटं दृष्ट्वा दयया अवदत् —',
          hi: 'उस वृक्ष पर घोंसला बनाकर गौरैया का एक जोड़ा रहता था । उनमें से मादा गौरैया ने ठंड से काँपते हुए वानर को देखकर करुणा से कहा —',
          kn: 'ಆ ಮರದಲ್ಲಿ ಗೂಡು ಕಟ್ಟಿಕೊಂಡು ಒಂದು ಗುಬ್ಬಚ್ಚಿ ದಂಪತಿಗಳು ವಾಸಿಸುತ್ತಿದ್ದರು. ಅವರಿಬ್ಬರಲ್ಲಿ ಹೆಣ್ಣು ಗುಬ್ಬಚ್ಚಿಯು ಚಳಿಯಿಂದ ನಡುಗುತ್ತಿದ್ದ ಮಂಗವನ್ನು ನೋಡಿ ಕರುಣೆಯಿಂದ ಹೀಗೆಂದಿತು —',
        },
        words: [
          { dev: 'कुलायम्', iast: 'kulāyam', category: 'subanta', stem_or_dhatu: { en: 'कुलाय (m./n.) — bird\'s nest', kn: 'ಕುಲಾಯ (ಪುಂ.) — ಹಕ್ಕಿಯ ಗೂಡು' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'द्वितीया (2nd · Acc)', vacana: 'एकवचनम् (Sg)', artha: { en: 'nest', dev: 'नीडम्', hi: 'घोंसला', kn: 'ಗೂಡನ್ನು' }, context: { en: 'Synonym of नीडम्.', kn: 'ನೀಡಮ್ ಪದದ ಪರ್ಯಾಯ.' } },
          { dev: 'चटकदम्पती', iast: 'caṭakadampatī', category: 'subanta', stem_or_dhatu: { en: 'चटकदम्पती (m. du.) — sparrow couple', kn: 'ಚಟಕದಂಪತೀ (ಪುಂ. ದ್ವಿ.) — ಗುಬ್ಬಚ್ಚಿ ದಂಪತಿಗಳು' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'द्विवचनम् (Du)', samasa_ref: 'चटकदम्पती', karaka: { en: 'Kartṛ (Dual Subject of निवसतः स्म)', kn: 'ಕರ್ತೃ (ದ್ವಿವಚನ)' }, artha: { en: 'sparrow husband and wife', dev: 'चटकश्च चटका च', hi: 'गौरैया दम्पति', kn: 'ಗುಬ್ಬಚ್ಚಿ ದಂಪತಿಗಳು' }, context: { en: 'दम्पती is always Dual (see Amarakośa synonyms: दम्पती जम्पती जायापती भार्यापती)!', kn: 'ದಂಪತೀ ನಿತ್ಯ ದ್ವಿವಚನ ಶಬ್ದ.' } },
          { dev: 'निवसतः', iast: 'nivasataḥ', category: 'tinganta', upasarga: 'नि', stem_or_dhatu: { en: 'वस् (1P) — to dwell / live', kn: 'ವಸ್ (೧ಪ) — ವಾಸಿಸು' }, gana: { en: '1st (Bhvādi)', kn: '೧ನೇ (ಭ್ವಾದಿ)' }, lakara: { en: 'लट् + स्म (Habitual Past)', kn: 'ಲಟ್ + ಸ್ಮ (ಭೂತಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'द्विवचनम् (Du)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'used to dwell (two)', dev: 'न्यवसताम्', hi: '(दोनों) रहते थे', kn: '(ಇಬ್ಬರೂ) ವಾಸಿಸುತ್ತಿದ್ದರು' }, context: { en: 'Featured in Exercise 5(1): Present tense (लट्) + indeclinable स्म shifts the meaning to Past tense (लट् स्मे 3.2.118)!', kn: 'ಅಭ್ಯಾಸ ೫(೧): ಲಟ್ + ಸ್ಮ = ಭೂತಕಾಲಾರ್ಥ («ವಾಸಿಸುತ್ತಿದ್ದರು»)!' } },
          { dev: 'स्म', iast: 'sma', category: 'avyaya', artha: { en: '(past-tense marker with present verb)', dev: '(भूतकालद्योतकम् अव्ययम्)', hi: '(था / थे — भूतकाल द्योतक)', kn: '(ಭೂತಕಾಲ ಸೂಚಕ ಅವ್ಯಯ)' }, context: { en: 'Pāṇini 3.2.118 लट् स्मे: converts present tense verb to past.', kn: 'ಪಾಣಿನಿ ೩.೨.೧೧೮ ಲಟ್ ಸ್ಮೇ.' } },
          { dev: 'कम्पमानम्', iast: 'kampamānam', category: 'subanta', subcategory: { en: 'Present Ātmanepada Participle (Śānac)', kn: 'ಆತ್ಮನೇಪದಿ ವರ್ತಮಾನ ಕೃದಂತ (ಶಾನಚ್)' }, stem_or_dhatu: { en: 'कम्प् + शानच् — shivering / trembling', kn: 'ಕಂಪ್ + ಶಾನಚ್ — ನಡುಗುತ್ತಿರುವ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'द्वितीया (2nd · Acc)', vacana: 'एकवचनम् (Sg)', pratyaya: { en: 'शानच् (-मान)', kn: 'ಶಾನಚ್' }, artha: { en: 'shivering / trembling', dev: 'वेपमानम्', hi: 'काँपते हुए', kn: 'ನಡುಗುತ್ತಿದ್ದ' }, context: { en: 'Agrees with वानरम् (Masc Acc Sg). Compare शतृ (वादयन्) vs शानच् (कम्पमानम्)!', kn: 'ಶತೃ (ವಾದಯನ್) ↔ ಶಾನಚ್ (ಕಂಪಮಾನಮ್) ಹೋಲಿಸಿ!' } },
          { dev: 'अवलोक्य', iast: 'avalokya', category: 'avyaya', subcategory: { en: 'Lyabanta Gerund', kn: 'ಲ್ಯಬಂತ ಅವ್ಯಯ' }, upasarga: 'अव', stem_or_dhatu: { en: 'लोक् + ल्यप् — having seen', kn: 'ಲೋಕ್ + ಲ್ಯಪ್ — ನೋಡಿ' }, pratyaya: { en: 'ल्यप्', kn: 'ಲ್ಯಪ್' }, artha: { en: 'having seen / beholding', dev: 'दृष्ट्वा', hi: 'देखकर', kn: 'ನೋಡಿ' }, context: { en: '1st of 3 Lyabantas asked in Exercise 5(2): अवलोक्य, आकर्ण्य, आरुह्य!', kn: 'ಅಭ್ಯಾಸ ೫(೨) ರ ೩ ಲ್ಯಬಂತಗಳಲ್ಲಿ ಮೊದಲನೆಯದು: ಅವಲೋಕ್ಯ!' } },
          { dev: 'प्राह', iast: 'prāha', category: 'tinganta', upasarga: 'प्र', stem_or_dhatu: { en: 'ब्रू (आह · 2P) — to say / speak', kn: 'ಬ್ರೂ (ಆಹ · ೨ಪ) — ಹೇಳು' }, gana: { en: '2nd (Adādi)', kn: '೨ನೇ (ಅದಾದಿ)' }, lakara: { en: 'लिट् (Perfect Past)', kn: 'ಲಿಟ್ (ಪರೋಕ್ಷ ಭೂತಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'एकवचनम् (Sg)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'said / spoke', dev: 'अब्रवीत्', hi: 'बोली / कहा', kn: 'ಹೇಳಿತು' }, context: { en: 'प्र + आह = प्राह (Savarṇa-dīrgha).', kn: 'ಪ್ರ + ಆಹ = ಪ್ರಾಹ.' } },
        ],
        sandhis: [
          { joined_dev: 'प्राह', joined_iast: 'prāha', split_dev: 'प्र + आह', split_iast: 'pra + āha', group: 'स्वरसन्धिः (Vowel)', type: { en: 'Savarṇa-dīrgha Sandhi (अ + आ → आ)', kn: 'ಸವರ್ಣದೀರ್ಘ ಸಂಧಿ' }, sutra: { en: 'अकः सवर्णे दीर्घः (6.1.101)', kn: 'ಅಕಃ ಸವರ್ಣೇ ದೀರ್ಘಃ' }, rule: { en: 'अ + आ → आ.', kn: 'ಅ + ಆ → ಆ.' } },
        ],
        samasas: [
          { compound_dev: 'चटकदम्पती', compound_iast: 'caṭakadampatī', vigraha_dev: 'चटकयोः दम्पती (चटकश्च चटका च)', vigraha_iast: 'caṭakayoḥ dampatī', type: { en: 'Karmadhāraya / Dvandva', kn: 'ಕರ್ಮಧಾರಯ / ದ್ವಂದ್ವ' }, meaning: { en: 'the sparrow husband and wife', kn: 'ಗುಬ್ಬಚ್ಚಿ ದಂಪತಿಗಳು' } },
        ],
        highlights: [
          { en: 'Grammar Exercise 5(1) spotlight: निवसतः स्म — adding स्म after a Present-tense verb turns it into Past tense ("used to live")!', kn: 'ಅಭ್ಯಾಸ ೫(೧) ವಿಶೇಷ: ನಿವಸತಃ ಸ್ಮ — ಲಟ್ ಲಕಾರದ ಮುಂದೆ «ಸ್ಮ» ಸೇರಿದಾಗ ಭೂತಕಾಲವಾಗುತ್ತದೆ!' },
        ],
      },
      {
        key: '12.5',
        para: 2,
        isVerse: true,
        speaker: { dev: 'चटका', iast: 'Caṭakā (The Sparrow-hen)' },
        chandas: { dev: 'अनुष्टुप्', iast: 'Anuṣṭup', syllables: { en: '8 × 4 = 32 syllables', kn: '೮ × ೪ = ೩೨ ಅಕ್ಷರಗಳು' } },
        dev: '“नीडं कुर्मो वयं चापि चञ्चुमात्राहृतैस्तृणैः ।\nपाणिपादादिसंयुक्ता यूयं किमिति सीदथ ?” इति ।',
        iast: '“nīḍaṁ kurmo vayaṁ cāpi cañcumātrāhṛtais tṛṇaiḥ |\npāṇipādādisaṁyuktā yūyaṁ kim iti sīdatha?” iti |',
        padaccheda: { dev: 'नीडम् कुर्मः वयम् च अपि चञ्चुमात्राहृतैः तृणैः पाणिपादादिसंयुक्ताः यूयम् किम् इति सीदथ इति', iast: 'nīḍam kurmaḥ vayam ca api cañcumātrāhṛtaiḥ tṛṇaiḥ pāṇipādādisaṁyuktāḥ yūyam kim iti sīdatha iti' },
        anvaya: { dev: '“वयं च अपि चञ्चुमात्राहृतैः तृणैः नीडं कुर्मः । पाणिपादादिसंयुक्ताः यूयं किम् इति सीदथ ?” इति ।', iast: '“vayaṁ ca api cañcumātrāhṛtaiḥ tṛṇaiḥ nīḍaṁ kurmaḥ | pāṇipādādisaṁyuktāḥ yūyaṁ kim iti sīdatha?” iti |' },
        literal_meaning: {
          en: '"Even we build a nest with blades of grass fetched solely with our beaks! Endowed with hands, feet, and the rest, why do you sit suffering like this?"',
          dev: '«वयमपि केवलं चञ्च्वा आनीतैः तृणैः कुलायं रचयामः । हस्तपादादिभिः युक्ताः यूयं किमर्थं दुःखम् अनुभवथ?» इति ।',
          hi: '«हम तो केवल चोंच से लाए गए तिनकों से भी घोंसला बना लेते हैं । हाथ-पैर आदि से युक्त होकर भी आप क्यों कष्ट भोग रहे हैं?»',
          kn: '«ನಾವಂತೂ ಕೇವಲ ಕೊಕ್ಕಿನಿಂದ ತಂದ ಹುಲ್ಲುಕಡ್ಡಿಗಳಿಂದಲೇ ಗೂಡು ಕಟ್ಟಿಕೊಳ್ಳುತ್ತೇವೆ. ಕೈಕಾಲು ಮುಂತಾದ ಅಂಗಗಳಿಂದ ಕೂಡಿದ ನೀವೇಕೆ ಹೀಗೆ ಸಂಕಟಪಡುತ್ತಿದ್ದೀರಿ?»',
        },
        words: [
          { dev: 'कुर्मः', iast: 'kurmaḥ', category: 'tinganta', stem_or_dhatu: { en: 'कृ (8U) — to make / build', kn: 'ಕೃ (೮ಉ) — ಮಾಡು / ಕಟ್ಟು' }, gana: { en: '8th (Tanādi)', kn: '೮ನೇ (ತನಾದಿ)' }, lakara: { en: 'लट् (Present)', kn: 'ಲಟ್ (ವರ್ತಮಾನಕಾಲ)' }, purusha: 'उत्तमपुरुषः (1st)', vacana: 'बहुवचनम् (Pl)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'we make / build', dev: 'रचयामः', hi: 'बनाते हैं', kn: 'ಮಾಡುತ್ತೇವೆ / ಕಟ್ಟುತ್ತೇವೆ' }, context: { en: '1st person plural matching वयम्; अः + व् → ओ (कुर्मो वयम्).', kn: 'ವಯಮ್ ಕರ್ತೃವಿಗೆ ಉತ್ತಮ ಪುರುಷ ಬಹುವಚನ.' } },
          { dev: 'चञ्चुमात्राहृतैः', iast: 'cañcumātrāhṛtaiḥ', category: 'subanta', stem_or_dhatu: { en: 'चञ्चुमात्राहृत (a.) — fetched by beak alone', kn: 'ಚಂಚುಮಾತ್ರಾಹೃತ (ವಿ.) — ಕೇವಲ ಕೊಕ್ಕಿನಿಂದ ತಂದ' }, linga: 'नपुंसकलिङ्गम् (Neut)', vibhakti: 'तृतीया (3rd · Inst)', vacana: 'बहुवचनम् (Pl)', samasa_ref: 'चञ्चुमात्राहृतैः', artha: { en: 'fetched by beak alone', dev: 'केवलचञ्च्वा आनीतैः', hi: 'केवल चोंच से लाए गए', kn: 'ಕೇವಲ ಕೊಕ್ಕಿನಿಂದ ತಂದ' }, context: { en: 'Agrees with तृणैः (Neut Inst Pl).', kn: 'ತೃಣೈಃ ಪದದ ವಿಶೇಷಣ.' } },
          { dev: 'तृणैः', iast: 'tṛṇaiḥ', category: 'subanta', stem_or_dhatu: { en: 'तृण (n.) — blade of grass / straw', kn: 'ತೃಣ (ನಪುಂ.) — ಹುಲ್ಲುಕಡ್ಡಿ' }, linga: 'नपुंसकलिङ्गम् (Neut)', vibhakti: 'तृतीया (3rd · Inst)', vacana: 'बहुवचनम् (Pl)', karaka: { en: 'Karaṇa (Material: with straws)', kn: 'ಕರಣ' }, artha: { en: 'with straws / blades of grass', dev: 'तृणैः', hi: 'तिनकों से', kn: 'ಹುಲ್ಲುಕಡ್ಡಿಗಳಿಂದ' }, context: { en: 'Instrumental plural.', kn: 'ತೃತೀಯಾ ಬಹುವಚನ.' } },
          { dev: 'पाणिपादादिसंयुक्ताः', iast: 'pāṇipādādisaṁyuktāḥ', category: 'subanta', stem_or_dhatu: { en: 'पाणिपादादिसंयुक्त (a.) — endowed with hands, feet, etc.', kn: 'ಪಾಣಿಪಾದಾದಿಸಂಯುಕ್ತ (ವಿ.) — ಕೈಕಾಲು ಮುಂತಾದವುಗಳಿಂದ ಕೂಡಿದ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'बहुवचनम् (Pl)', samasa_ref: 'पाणिपादादिसंयुक्ताः', artha: { en: 'endowed with hands, feet, etc.', dev: 'हस्तपादादिभिः युक्ताः', hi: 'हाथ-पैर आदि से युक्त', kn: 'ಕೈಕಾಲು ಮುಂತಾದವುಗಳಿಂದ ಕೂಡಿದವರು' }, context: { en: 'Samāhāra Dvandva पाणिपादम् inside a Bahuvrīhi + Tṛtīyā Tatpuruṣa.', kn: 'ಪಾಣಿಪಾದಾದಿ ಸಂಯುಕ್ತಃ — ಬಹುಪದ ಸಮಾಸ.' } },
          { dev: 'यूयम्', iast: 'yūyam', category: 'subanta', stem_or_dhatu: { en: 'युष्मद् (pron.) — you (plural)', kn: 'ಯುಷ್ಮದ್ (ಸರ್ವ.) — ನೀವು' }, linga: 'त्रिलिङ्गम् (All)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'बहुवचनम् (Pl)', artha: { en: 'you (all)', dev: 'यूयम्', hi: 'आप सब / तुम सब', kn: 'ನೀವು' }, context: { en: 'Pairs with वयम् (we) in line 1!', kn: 'ಮೊದಲ ಸಾಲಿನ ವಯಮ್ ↔ ಎರಡನೆಯ ಸಾಲಿನ ಯೂಯಮ್!' } },
          { dev: 'सीदथ', iast: 'sīdatha', category: 'tinganta', stem_or_dhatu: { en: 'सद् (1P · सीद्) — to suffer / droop / sink', kn: 'ಸದ್ (೧ಪ · ಸೀದ್) — ಸಂಕಟಪಡು / ಕುಗ್ಗು' }, gana: { en: '1st (Bhvādi)', kn: '೧ನೇ (ಭ್ವಾದಿ)' }, lakara: { en: 'लट् (Present)', kn: 'ಲಟ್ (ವರ್ತಮಾನಕಾಲ)' }, purusha: 'मध्यमपुरुषः (2nd)', vacana: 'बहुवचनम् (Pl)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'do you suffer / languish', dev: 'दुःखम् अनुभवथ', hi: 'कष्ट भोग रहे हो', kn: 'ಸಂಕಟಪಡುತ್ತಿದ್ದೀರಿ' }, context: { en: '2nd person plural agreeing with यूयम् (root सद् replaces with सीद् in present stem).', kn: 'ಯೂಯಮ್ ಕರ್ತೃವಿಗೆ ಮಧ್ಯಮ ಪುರುಷ ಬಹುವಚನ.' } },
        ],
        sandhis: [
          { joined_dev: 'चापि', joined_iast: 'cāpi', split_dev: 'च + अपि', split_iast: 'ca + api', group: 'स्वरसन्धिः (Vowel)', type: { en: 'Savarṇa-dīrgha Sandhi', kn: 'ಸವರ್ಣದೀರ್ಘ ಸಂಧಿ' }, sutra: { en: 'अकः सवर्णे दीर्घः (6.1.101)', kn: 'ಅಕಃ ಸವರ್ಣೇ ದೀರ್ಘಃ' }, rule: { en: 'अ + अ → आ.', kn: 'ಅ + ಅ → ಆ.' } },
          { joined_dev: 'चञ्चुमात्राहृतैस्तृणैः', joined_iast: 'cañcumātrāhṛtais tṛṇaiḥ', split_dev: 'चञ्चुमात्राहृतैः + तृणैः', split_iast: 'cañcumātrāhṛtaiḥ + tṛṇaiḥ', group: 'विसर्गसन्धिः (Visarga)', type: { en: 'Visarga Satva (ः + त् → स्त्)', kn: 'ವಿಸರ್ಗ ಸತ್ವ ಸಂಧಿ' }, sutra: { en: 'विसर्जनीयस्य सः (8.3.34)', kn: 'ವಿಸರ್ಜನೀಯಸ್ಯ ಸಃ' }, rule: { en: 'ः before त् becomes स्.', kn: 'ತ್ ಮುಂದೆ ವಿಸರ್ಗ ಸ್ ಆಗುತ್ತದೆ.' } },
        ],
        samasas: [
          { compound_dev: 'चञ्चुमात्राहृतैः', compound_iast: 'cañcumātrāhṛtaiḥ', vigraha_dev: 'चञ्चुः एव चञ्चुमात्रम्; तेन आहृतानि, तैः', vigraha_iast: 'cañcuḥ eva cañcumātram; tena āhṛtāni, taiḥ', type: { en: 'Tṛtīyā Tatpuruṣa', kn: 'ತೃತೀಯಾ ತತ್ಪುರುಷ' }, meaning: { en: 'with (straws) brought by the beak alone', kn: 'ಕೇವಲ ಕೊಕ್ಕಿನಿಂದ ತಂದ' } },
          { compound_dev: 'पाणिपादादिसंयुक्ताः', compound_iast: 'pāṇipādādisaṁyuktāḥ', vigraha_dev: 'पाणयश्च पादाश्च पाणिपादम्; तदादिः येषां तैः संयुक्ताः', vigraha_iast: 'pāṇayaśca pādāśca pāṇipādam; tadādiḥ yeṣāṁ taiḥ saṁyuktāḥ', type: { en: 'Tṛtīyā Tatpuruṣa (with Samāhāra Dvandva)', kn: 'ತೃತೀಯಾ ತತ್ಪುರುಷ (ಸಮಾಹಾರ ದ್ವಂದ್ವ ಗರ್ಭಿತ)' }, meaning: { en: 'endowed with hands, feet, etc.', kn: 'ಕೈಕಾಲು ಮುಂತಾದ ಅಂಗಗಳಿಂದ ಕೂಡಿದವರು' } },
        ],
        highlights: [
          { en: 'Famous Pañcatantra śloka contrasting वयं कुर्मः (1st Pl) vs यूयं किमिति सीदथ (2nd Pl)!', kn: 'ಪ್ರಸಿದ್ಧ ಪಂಚತಂತ್ರ ಶ್ಲೋಕ: ವಯಂ ಕುರ್ಮಃ (ಉತ್ತಮ ಪುರುಷ ಬಹು.) ↔ ಯೂಯಂ ಕಿಮಿತಿ ಸೀದಥ (ಮಧ್ಯಮ ಪುರುಷ ಬಹು.)!' },
        ],
      },
      {
        key: '12.6',
        para: 2,
        dev: 'तदाकर्ण्य वानरस्तामाह—‘दुष्टे ! अलं जल्पनेन ; तूष्णीमास्स्व’—इति । सा तु करुणाविष्टा पुनः पुनस्तदेव वचनमभ्यधात् ॥',
        iast: 'tad ākarṇya vānaras tām āha—‘duṣṭe! alaṁ jalpanena; tūṣṇīm āssva’—iti | sā tu karuṇāviṣṭā punaḥ punas tad eva vacanam abhyadhāt ||',
        padaccheda: { dev: 'तत् आकर्ण्य वानरः ताम् आह दुष्टे अलम् जल्पनेन तूष्णीम् आस्स्व इति सा तु करुणाविष्टा पुनः पुनः तत् एव वचनम् अभ्यधात्', iast: 'tat ākarṇya vānaraḥ tām āha duṣṭe alam jalpanena tūṣṇīm āssva iti sā tu karuṇāviṣṭā punaḥ punaḥ tat eva vacanam abhyadhāt' },
        anvaya: { dev: 'तत् आकर्ण्य वानरः ताम् आह — ‘दुष्टे! जल्पनेन अलम्; तूष्णीम् आस्स्व’ इति । सा तु करुणाविष्टा पुनः पुनः तत् एव वचनम् अभ्यधात् ।', iast: 'tat ākarṇya vānaraḥ tām āha — ‘duṣṭe! jalpanena alam; tūṣṇīm āssva’ iti | sā tu karuṇāviṣṭā punaḥ punaḥ tat eva vacanam abhyadhāt |' },
        literal_meaning: {
          en: 'Hearing that, the monkey said to her: "Wicked creature! Enough of your prattling; keep quiet!" But she, overcome with pity, repeated the very same words again and again.',
          dev: 'तच्छ्रुत्वा मर्कटः ताम् अब्रवीत् — «दुष्टे! प्रलापेन अलम्; मौनम् आलम्बस्व» इति । सा चटका तु दयाविष्टा वारं वारं तदेव वाक्यम् अवदत् ।',
          hi: 'यह सुनकर वानर ने उससे कहा — «दुष्टा! बकवास बंद करो; चुपचाप बैठी रहो!» किंतु करुणा से भरी उस गौरैया ने बार-बार वही बात दोहराई ।',
          kn: 'ಅದನ್ನು ಕೇಳಿ ವಾನರನು ಅವಳಿಗೆ ಹೇಳಿತು — «ದುಷ್ಟೇ! ಹರಟೆ ಸಾಕು; ಸುಮ್ಮನಿರು!» ಆದರೆ ಕರುಣೆಯಿಂದ ತುಂಬಿದ ಅವಳು ಮತ್ತೆ ಮತ್ತೆ ಅದೇ ಮಾತನ್ನು ಹೇಳಿದಳು.',
        },
        words: [
          { dev: 'आकर्ण्य', iast: 'ākarṇya', category: 'avyaya', subcategory: { en: 'Lyabanta Gerund', kn: 'ಲ್ಯಬಂತ ಅವ್ಯಯ' }, upasarga: 'आ', stem_or_dhatu: { en: 'कर्ण् + ल्यप् — having heard', kn: 'ಕರ್ಣ್ + ಲ್ಯಪ್ — ಕೇಳಿ' }, pratyaya: { en: 'ल्यप्', kn: 'ಲ್ಯಪ್' }, artha: { en: 'having heard', dev: 'श्रुत्वा', hi: 'सुनकर', kn: 'ಕೇಳಿ' }, context: { en: '2nd of 3 Lyabantas in Exercise 5(2) (अवलोक्य, आकर्ण्य, आरुह्य)!', kn: 'ಅಭ್ಯಾಸ ೫(೨) ರ ಎರಡನೆಯ ಲ್ಯಬಂತ: ಆಕರ್ಣ್ಯ!' } },
          { dev: 'दुष्टे', iast: 'duṣṭe', category: 'subanta', stem_or_dhatu: { en: 'दुष्टा (f.) — wicked one', kn: 'ದುಷ್ಟಾ (ಸ್ತ್ರೀ.) — ದುಷ್ಟಳು' }, linga: 'स्त्रीलिङ्गम् (Fem)', vibhakti: 'सम्बोधनम् (Voc)', vacana: 'एकवचनम् (Sg)', artha: { en: 'O wicked one!', dev: 'हे दुष्टे!', hi: 'अरी दुष्टा!', kn: 'ಎಲೇ ದುಷ್ಟೇ!' }, context: { en: 'Feminine ā-stem vocative ends in -ए (लता → लते, दुष्टा → दुष्टे).', kn: 'ಆಕಾರಾಂತ ಸ್ತ್ರೀಲಿಂಗ ಸಂಬೋಧನೆ: ದುಷ್ಟಾ → ದುಷ್ಟೇ.' } },
          { dev: 'अलम्', iast: 'alam', category: 'avyaya', artha: { en: 'enough of! / stop!', dev: 'निवर्तस्व / पर्याप्तम्', hi: 'बस करो / पर्याप्त', kn: 'ಸಾಕು!' }, context: { en: 'In the sense of prohibition ("enough of"), अलम् governs 3rd case (जल्पनेन)!', kn: 'ನಿಷೇಧಾರ್ಥದಲ್ಲಿ ಅಲಮ್ ಅವ್ಯಯವು ತೃತೀಯಾ ವಿಭಕ್ತಿಯನ್ನು ಅಪೇಕ್ಷಿಸುತ್ತದೆ (ಜಲ್ಪನೇನ)!' } },
          { dev: 'जल्पनेन', iast: 'jalpanena', category: 'subanta', stem_or_dhatu: { en: 'जल्पन (n.) ← जल्प् + ल्युट् — prattling', kn: 'ಜಲ್ಪನ (ನಪುಂ.) — ಹರಟೆ / ಬಡಬಡಿಕೆ' }, linga: 'नपुंसकलिङ्गम् (Neut)', vibhakti: 'तृतीया (3rd · Inst)', vacana: 'एकवचनम् (Sg)', karaka: { en: 'Alamyoge Tṛtīyā (prohibition with अलम्)', kn: 'ಅಲಮ್ ಯೋಗದಲ್ಲಿ ತೃತೀಯಾ' }, artha: { en: 'with prattling', dev: 'प्रलापेन', hi: 'बकवास से', kn: 'ಹರಟೆಯಿಂದ' }, context: { en: 'Governed by अलम् ("enough of chatter").', kn: 'ಅಲಮ್ ಜಲ್ಪನೇನ = ಹರಟೆ ಸಾಕು.' } },
          { dev: 'आस्स्व', iast: 'āssva', category: 'tinganta', stem_or_dhatu: { en: 'आस् (2A) — to sit / remain', kn: 'ಆಸ್ (೨ಆ) — ಇರು / ಕುಳಿತುಕೊ' }, gana: { en: '2nd (Adādi)', kn: '೨ನೇ (ಅದಾದಿ)' }, lakara: { en: 'लोट् (Imperative)', kn: 'ಲೋಟ್ (ಆಜ್ಞಾರ್ಥಕ)' }, purusha: 'मध्यमपुरुषः (2nd)', vacana: 'एकवचनम् (Sg)', pada: 'आत्मनेपदम् (Ātmanepada)', prayoga: 'कर्तरि (Active)', artha: { en: 'remain! / keep!', dev: 'तिष्ठ', hi: 'बैठी रहो / रहो', kn: 'ಇರು!' }, context: { en: '2nd Sg Ātmanepada imperative of आस्; तूष्णीम् आस्स्व = "keep quiet!"', kn: 'ತೂಷ್ಣೀಮ್ ಆಸ್ಸ್ವ = ಸುಮ್ಮನಿರು!' } },
          { dev: 'करुणाविष्टा', iast: 'karuṇāviṣṭā', category: 'subanta', stem_or_dhatu: { en: 'करुणाविष्ट (a.) — filled with pity', kn: 'ಕರುಣಾವಿಷ್ಟ (ವಿ.) — ಕರುಣೆಯಿಂದ ತುಂಬಿದ' }, linga: 'स्त्रीलिङ्गम् (Fem)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', samasa_ref: 'करुणाविष्टा', artha: { en: 'overcome with compassion', dev: 'दयापूर्णा', hi: 'करुणा से भरी', kn: 'ಕರುಣೆಯಿಂದ ತುಂಬಿದವಳು' }, context: { en: 'करुणा + आविष्टा (Savarṇa-dīrgha आ + आ → आ).', kn: 'ಕರುಣಾ + ಆವಿಷ್ಟಾ (ಸವರ್ಣದೀರ್ಘ).' } },
          { dev: 'अभ्यधात्', iast: 'abhyadhāt', category: 'tinganta', upasarga: 'अभि', stem_or_dhatu: { en: 'धा (3U) — to speak / utter', kn: 'ಧಾ (೩ಉ) — ಹೇಳು' }, gana: { en: '3rd (Juhotyādi)', kn: '೩ನೇ (ಜುಹೋತ್ಯಾದಿ)' }, lakara: { en: 'लुङ् (Aorist Past)', kn: 'ಲುಙ್ (ಸಾಮಾನ್ಯ ಭೂತಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'एकवचनम् (Sg)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'spoke / uttered', dev: 'अवदत्', hi: 'कहा / बोली', kn: 'ಹೇಳಿದಳು' }, context: { en: 'अभि + अधात् = अभ्यधात् (Yaṇ Sandhi इ + अ → य — featured in Lesson 12!).', kn: 'ಅಭಿ + ಅಧಾತ್ = ಅಭ್ಯಧಾತ್ (ಯಣ್ ಸಂಧಿ — ಪಾಠ ೧೨ ರ ಮುಖ್ಯ ನಿಯಮ!).' } },
        ],
        sandhis: [
          { joined_dev: 'वानरस्तामाह', joined_iast: 'vānaras tām āha', split_dev: 'वानरः + ताम् + आह', split_iast: 'vānaraḥ + tām + āha', group: 'विसर्गसन्धिः (Visarga)', type: { en: 'Visarga Satva (ः + त् → स्त्)', kn: 'ವಿಸರ್ಗ ಸತ್ವ ಸಂಧಿ' }, sutra: { en: 'विसर्जनीयस्य सः (8.3.34)', kn: 'ವಿಸರ್ಜನೀಯಸ್ಯ ಸಃ' }, rule: { en: 'Featured in Exercise 5(3): वानरः + ताम् + आह.', kn: 'ಅಭ್ಯಾಸ ೫(೩) ರ ಪದವಿಭಾಗ: ವಾನರಃ + ತಾಮ್ + ಆಹ.' } },
          { joined_dev: 'अभ्यधात्', joined_iast: 'abhyadhāt', split_dev: 'अभि + अधात्', split_iast: 'abhi + adhāt', group: 'स्वरसन्धिः (Vowel)', type: { en: 'Yaṇ Sandhi (इ + अ → य)', kn: 'ಯಣ್ ಸ್ವರಸಂಧಿ' }, sutra: { en: 'इको यणचि (6.1.77)', kn: 'ಇಕೋ ಯಣಚಿ (೬.೧.೭೭)' }, rule: { en: 'Featured in Lesson 12 Grammar Note (2): इ before dissimilar vowel becomes य्.', kn: 'ಪಾಠ ೧೨ ವ್ಯಾಕರಣ (೨): ಅಸವರ್ಣ ಸ್ವರದ ಮುಂದೆ ಇ ಯ್ ಆಗುತ್ತದೆ.' } },
        ],
        samasas: [
          { compound_dev: 'करुणाविष्टा', compound_iast: 'karuṇāviṣṭā', vigraha_dev: 'करुणया आविष्टा', vigraha_iast: 'karuṇayā āviṣṭā', type: { en: 'Tṛtīyā Tatpuruṣa', kn: 'ತೃತೀಯಾ ತತ್ಪುರುಷ' }, meaning: { en: 'filled with compassion', kn: 'ಕರುಣೆಯಿಂದ ಆವಿಷ್ಟಳಾದವಳು' } },
        ],
        highlights: [
          { en: 'Key idiom: अलम् + Instrumental (अलं जल्पनेन = "Enough of chattering!") — essential for everyday Sanskrit!', kn: 'ಮುಖ್ಯ ಪ್ರಯೋಗ: ಅಲಮ್ + ತೃತೀಯಾ (ಅಲಂ ಜಲ್ಪನೇನ = ಹರಟೆ ಸಾಕು!).' },
        ],
      },
      {
        key: '12.7',
        para: 3,
        dev: 'तेन कुपितो मर्कटः—‘सूचीमुखि ! दुराचारे ! किं प्रलपसि’ इति वदन् शमीवृक्षमारुह्य तस्याः कुलायं शतधा भङ्क्त्वा क्षितावपातयत् ॥',
        iast: 'tena kupito markaṭaḥ—‘sūcīmukhi! durācāre! kiṁ pralapasi’ iti vadan śamīvṛkṣam āruhya tasyāḥ kulāyaṁ śatadhā bhaṅktvā kṣitāv apātayat ||',
        padaccheda: { dev: 'तेन कुपितः मर्कटः सूचीमुखि दुराचारे किम् प्रलपसि इति वदन् शमीवृक्षम् आरुह्य तस्याः कुलायम् शतधा भङ्क्त्वा क्षितौ अपातयत्', iast: 'tena kupitaḥ markaṭaḥ sūcīmukhi durācāre kim pralapasi iti vadan śamīvṛkṣam āruhya tasyāḥ kulāyam śatadhā bhaṅktvā kṣitau apātayat' },
        anvaya: { dev: 'तेन कुपितः मर्कटः — ‘सूचीमुखि! दुराचारे! किं प्रलपसि?’ इति वदन् शमीवृक्षम् आरुह्य तस्याः कुलायं शतधा भङ्क्त्वा क्षितौ अपातयत् ।', iast: 'tena kupitaḥ markaṭaḥ — ‘sūcīmukhi! durācāre! kiṁ pralapasi?’ iti vadan śamīvṛkṣam āruhya tasyāḥ kulāyaṁ śatadhā bhaṅktvā kṣitau apātayat |' },
        literal_meaning: {
          en: 'Enraged by that, the monkey cried, "O needle-beaked wretch! O wicked one! Why do you keep prattling?"—and climbing up the Śamī tree, he smashed her nest into a hundred pieces and flung it to the ground.',
          dev: 'तेन क्रुद्धः वानरः «हे सूचीमुखि! दुष्टे! किमर्थं व्यर्थं जल्पसि?» इति ब्रुवन् शमीतरुम् आरुह्य तस्याः नीडं शतखण्डशः विदार्य भूमौ अपातयत् ।',
          hi: 'इससे क्रोधित होकर बंदर ने «अरी सुई-जैसी चोंच वाली दुराचारिणी! क्या बकवास कर रही है?» ऐसा कहते हुए शमी के पेड़ पर चढ़कर उसका घोंसला सौ टुकड़ों में तोड़कर ज़मीन पर गिरा दिया ।',
          kn: 'ಅದರಿಂದ ಕೋಪಗೊಂಡ ಮಂಗವು «ಎಲೇ ಸೂಜಿಮುಖಿಯೇ! ದುರಾಚಾರಿಯೇ! ಏನು ಬಡಬಡಿಸುತ್ತಿರುವೆ?» ಎನ್ನುತ್ತಾ ಶಮೀ ಮರವನ್ನು ಹತ್ತಿ, ಅವಳ ಗೂಡನ್ನು ನೂರು ಚೂರುಗಳಾಗಿ ಮುರಿದು ನೆಲಕ್ಕೆ ಎಸೆಯಿತು.',
        },
        words: [
          { dev: 'सूचीमुखि', iast: 'sūcīmukhi', category: 'subanta', stem_or_dhatu: { en: 'सूचीमुखी (f.) — needle-beaked / needle-faced', kn: 'ಸೂಚೀಮುಖೀ (ಸ್ತ್ರೀ.) — ಸೂಜಿಮುಖಿ' }, linga: 'स्त्रीलिङ्गम् (Fem)', vibhakti: 'सम्बोधनम् (Voc)', vacana: 'एकवचनम् (Sg)', samasa_ref: 'सूचीमुखि', artha: { en: 'O needle-beaked one!', dev: 'हे सूचीसदृशमुखि!', hi: 'अरी सुई-जैसे मुख वाली!', kn: 'ಎಲೇ ಸೂಜಿಮುಖಿಯೇ!' }, context: { en: 'Feminine ī-stem vocative shortens ई → इ (नदी → नदि, सूचीमुखी → सूचीमुखि)!', kn: 'ಈಕಾರಾಂತ ಸ್ತ್ರೀಲಿಂಗ ಸಂಬೋಧನೆಯಲ್ಲಿ ಹ್ರಸ್ವ ಇಕಾರ: ಸೂಚೀಮುಖೀ → ಸೂಚೀಮುಖಿ!' } },
          { dev: 'प्रलपसि', iast: 'pralapasi', category: 'tinganta', upasarga: 'प्र', stem_or_dhatu: { en: 'लप् (1P) — to prattle / talk nonsense', kn: 'ಲಪ್ (೧ಪ) — ಬಡಬಡಿಸು' }, gana: { en: '1st (Bhvādi)', kn: '೧ನೇ (ಭ್ವಾದಿ)' }, lakara: { en: 'लट् (Present)', kn: 'ಲಟ್ (ವರ್ತಮಾನಕಾಲ)' }, purusha: 'मध्यमपुरुषः (2nd)', vacana: 'एकवचनम् (Sg)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'do you prattle', dev: 'व्यर्थं वदसि', hi: 'बकवास करती हो', kn: 'ಬಡಬಡಿಸುತ್ತಿರುವೆ' }, context: { en: '2nd Sg Present.', kn: 'ಮಧ್ಯಮ ಪುರುಷ ಏಕವಚನ.' } },
          { dev: 'आरुह्य', iast: 'āruhya', category: 'avyaya', subcategory: { en: 'Lyabanta Gerund', kn: 'ಲ್ಯಬಂತ ಅವ್ಯಯ' }, upasarga: 'आ', stem_or_dhatu: { en: 'रुह् + ल्यप् — having climbed', kn: 'ರುಹ್ + ಲ್ಯಪ್ — ಹತ್ತಿ' }, pratyaya: { en: 'ल्यप्', kn: 'ಲ್ಯಪ್' }, artha: { en: 'having climbed', dev: 'आरोहणं कृत्वा', hi: 'चढ़कर', kn: 'ಹತ್ತಿ' }, context: { en: '3rd of 3 Lyabantas in Exercise 5(2): अवलोक्य, आकर्ण्य, आरुह्य!', kn: 'ಅಭ್ಯಾಸ ೫(೨) ರ ಮೂರನೆಯ ಲ್ಯಬಂತ: ಆರುಹ್ಯ!' } },
          { dev: 'शतधा', iast: 'śatadhā', category: 'avyaya', pratyaya: { en: 'धा (manifold / in X pieces)', kn: 'ಧಾ (ವಿಭಾಗಾರ್ಥಕ)' }, artha: { en: 'into a hundred pieces', dev: 'शतखण्डशः', hi: 'सौ टुकड़ों में', kn: 'ನೂರು ಚೂರುಗಳಾಗಿ' }, context: { en: 'Numeral + धा suffix (एकधा, द्विधा, शतधा = "in a hundred ways/pieces").', kn: 'ಸಂಖ್ಯಾ + ಧಾ ಪ್ರತ್ಯಯ (ಶತಧಾ = ನೂರು ಭಾಗಗಳಾಗಿ).' } },
          { dev: 'भङ्क्त्वा', iast: 'bhaṅktvā', category: 'avyaya', subcategory: { en: 'Ktvānta Gerund', kn: 'ಕ್ತ್ವಾಂತ ಅವ್ಯಯ' }, stem_or_dhatu: { en: 'भञ्ज् + क्त्वा — having broken / smashed', kn: 'ಭಂಜ್ + ಕ್ತ್ವಾ — ಮುರಿದು' }, pratyaya: { en: 'क्त्वा', kn: 'ಕ್ತ್ವಾ' }, artha: { en: 'having broken / smashed', dev: 'चूर्णयित्वा', hi: 'तोड़कर', kn: 'ಮುರಿದು' }, context: { en: 'Notice both forms exist: भक्त्वा (losing nasal) and भङ्क्त्वा (printed here).', kn: 'ಭಂಜ್ + ಕ್ತ್ವಾ = ಭಂಕ್ತ್ವಾ.' } },
          { dev: 'क्षितौ', iast: 'kṣitau', category: 'subanta', stem_or_dhatu: { en: 'क्षिति (f.) — earth / ground', kn: 'ಕ್ಷಿತಿ (ಸ್ತ್ರೀ.) — ಭೂಮಿ / ನೆಲ' }, linga: 'स्त्रीलिङ्गम् (Fem)', vibhakti: 'सप्तमी (7th · Loc)', vacana: 'एकवचनम् (Sg)', artha: { en: 'onto the ground', dev: 'भूमौ', hi: 'ज़मीन पर', kn: 'ನೆಲದ ಮೇಲೆ' }, context: { en: 'i-stem Loc Sg (मति → मतौ, क्षिति → क्षितौ); क्षितौ + अपातयत् = क्षितावपातयत् (Exercise 5(3)!).', kn: 'ಕ್ಷಿತೌ + ಅಪಾತಯತ್ = ಕ್ಷಿತಾವಪಾತಯತ್ (ಅಯವಾಯಾವ ಸಂಧಿ — ಅಭ್ಯಾಸ ೫(೩)!).' } },
          { dev: 'अपातयत्', iast: 'apātayat', category: 'tinganta', stem_or_dhatu: { en: 'पत् + णिच् — to throw down / fell', kn: 'ಪತ್ + ಣಿಚ್ — ಬೀಳಿಸು / ಎಸೆ' }, gana: { en: '1st + णिच् (Causal)', kn: '೧ನೇ + ಣಿಚ್' }, lakara: { en: 'लङ् (Past Imperfect)', kn: 'ಲಙ್ (ಭೂತಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'एकवचनम् (Sg)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'threw down / cast down', dev: 'अधः अक्षिपत्', hi: 'गिरा दिया', kn: 'ಕೆಳಗೆ ಎಸೆಯಿತು' }, context: { en: 'Causal past of पत् (to fall → to cause to fall).', kn: 'ಪತ್ ಧಾತುವಿನ ಣಿಜಂತ ಭೂತಕಾಲ.' } },
        ],
        sandhis: [
          { joined_dev: 'क्षितावपातयत्', joined_iast: 'kṣitāv apātayat', split_dev: 'क्षितौ + अपातयत्', split_iast: 'kṣitau + apātayat', group: 'स्वरसन्धिः (Vowel)', type: { en: 'Ayavāyāva Sandhi (औ + अ → आव् + अ)', kn: 'ಅಯವಾಯಾವ (ಅಯಾದಿ) ಸಂಧಿ' }, sutra: { en: 'एचोऽयवायावः (6.1.78)', kn: 'ಏಚೋಽಯವಾಯಾವಃ' }, rule: { en: 'Featured in Exercise 5(3): final औ before vowel अ becomes आव्.', kn: 'ಅಭ್ಯಾಸ ೫(೩): ಸ್ವರದ ಮುಂದೆ ಔ ಆವ್ ಆಗುತ್ತದೆ.' } },
        ],
        samasas: [
          { compound_dev: 'सूचीमुखि', compound_iast: 'sūcīmukhi', vigraha_dev: 'सूची इव मुखं यस्याः सा (सम्बोधने)', vigraha_iast: 'sūcī iva mukhaṁ yasyāḥ sā', type: { en: 'Upamāna Bahuvrīhi', kn: 'ಉಪಮಾನ ಬಹುವ್ರೀಹಿ' }, meaning: { en: 'needle-faced (pointed-beaked) one', kn: 'ಸೂಜಿಯಂತಹ ಮುಖವುಳ್ಳವಳೇ' } },
          { compound_dev: 'दुराचारे', compound_iast: 'durācāre', vigraha_dev: 'दुष्टः आचारः यस्याः सा (सम्बोधने)', vigraha_iast: 'duṣṭaḥ ācāraḥ yasyāḥ sā', type: { en: 'Bahuvrīhi', kn: 'ಬಹುವ್ರೀಹಿ ಸಮಾಸ' }, meaning: { en: 'O ill-behaved one!', kn: 'ದುರಾಚಾರಿಯೇ!' } },
        ],
        highlights: [
          { en: 'Exercise 5(3) checkpoint: क्षितावपातयत् = क्षितौ + अपातयत् (previewing Ayavāyāva Sandhi taught in Lesson 14)!', kn: 'ಅಭ್ಯಾಸ ೫(೩): ಕ್ಷಿತಾವಪಾತಯತ್ = ಕ್ಷಿತೌ + ಅಪಾತಯತ್!' },
        ],
      },
    ],
    questions: [
      { q: '१. अस्मिन् वृक्षे वानराः किं कुर्वन्ति ?', a: 'अस्मिन् वृक्षे वानराः क्रीडन्ति, वृक्षाद्वृक्षं विटपाद्विटपं च प्लवन्ते ।', en: 'What are the monkeys doing on this tree? — Playing and leaping from tree to tree and branch to branch.' },
      { q: '२. ते कुत्र निवसन्ति ?', a: 'ते सर्वदैव वृक्षेषु निवसन्ति ।', en: 'Where do they live? — They always live in trees.' },
      { q: '३. कैश्चोदरं पूरयन्ति ?', a: 'ते कन्दैः फलैश्चोदरं पूरयन्ति ।', en: 'With what do they fill their bellies? — With bulbous roots and fruits.' },
      { q: '४. मर्कटाः कीदृशाः ?', a: 'मर्कटाः स्वभावात् एव चपलाः कोपनाश्च ।', en: 'What are monkeys like? — Fickle and hot-tempered by nature.' },
      { q: '५. वानरः कथं शमीतरोः मूलमाससाद ?', a: 'वानरः शैत्येन बाधितो दन्तवीणां वादयन् शमीतरोः मूलमाससाद ।', en: 'How did the monkey reach the Śamī tree? — Afflicted by cold, teeth chattering like a vīṇā.' },
      { q: '६. तस्मिन् वृक्षे कौ निवसतः स्म ?', a: 'तस्मिन् वृक्षे कुलायं कृत्वा चटकदम्पती निवसतः स्म ।', en: 'Who two lived in that tree? — A sparrow couple who had built a nest there.' },
      { q: '७. वानरमवलोक्य का किं प्राह ?', a: 'चटका प्राह — «नीडं कुर्मो वयं चापि चञ्चुमात्राहृतैस्तृणैः । पाणिपादादिसंयुक्ता यूयं किमिति सीदथ?» इति ।', en: 'Who spoke upon seeing the monkey and what did she say? — The sparrow-hen asked why creatures with hands and feet sit shivering when birds build nests with beaks alone.' },
      { q: '८. वानरस्तां किमाह ?', a: 'वानरस्तामाह — «दुष्टे! अलं जल्पनेन; तूष्णीमास्स्व» इति ।', en: 'What did the monkey tell her? — "Wicked one! Enough prattling; keep quiet!"' },
      { q: '९. सा किमकार्षीत् ?', a: 'सा तु करुणाविष्टा पुनः पुनस्तदेव वचनमभ्यधात् ।', en: 'What did she do? — Filled with pity, she repeated the same words again and again.' },
      { q: '१०. तेन कुपितो वानरः किमकरोत् ?', a: 'तेन कुपितो वानरः शमीवृक्षमारुह्य तस्याः कुलायं शतधा भङ्क्त्वा क्षितावपातयत् ।', en: 'What did the angry monkey do? — He climbed the Śamī tree, smashed her nest into a hundred pieces, and threw it to the ground.' },
    ],
    grammarNotes: [
      {
        title: { en: '2) Yaṇ Sandhi (यण् सन्धिः)', dev: '२) यण् सन्धिः', hi: '२) यण् संधि', kn: '೨) ಯಣ್ ಸಂಧಿ' },
        explanation: {
          en: 'Before a dissimilar vowel, इ/ई changes to य्, उ/ऊ changes to व्, and ऋ/ॠ changes to र् (इको यणचि 6.1.77).',
          dev: 'असवर्णे स्वरे परे «इ» कारस्य «य्» कारः, «उ» कारस्य «व्» कारः, «ऋ» कारस्य «रेफः» (र्) च भवन्ति —',
          hi: 'असवर्ण स्वर के आने पर इ/ई का «य्», उ/ऊ का «व्» और ऋ का «र्» हो जाता है —',
          kn: 'ಅಸವರ್ಣ ಸ್ವರದ ಮುಂದೆ ಇ/ಈ → ಯ್, ಉ/ಊ → ವ್, ಋ → ರ್ ಆಗುತ್ತದೆ —',
        },
        examples: [
          { left: 'लघु + आहारः', right: 'लघ्वाहारः' },
          { left: 'इति + आह', right: 'इत्याह' },
          { left: 'मातृ + आशीः', right: 'मात्राशीः' },
        ],
      },
      {
        title: { en: '3) Kriyāviśeṣaṇam — Adverb (क्रियाविशेषणम्)', dev: '३) क्रियाविशेषणम् (Adverb)', hi: '३) क्रियाविशेषण', kn: '೩) ಕ್ರಿಯಾವಿಶೇಷಣ (Adverb)' },
        explanation: {
          en: 'An adverb (क्रियाविशेषणम्) is indeclinable (usually neuter singular accusative in form) and modifies the verb.',
          dev: 'क्रियाविशेषणम् अव्ययरूपं (प्रायः नपुंसकैकवचनरूपं) भूत्वा क्रियां विशिनष्टि —',
          hi: 'क्रियाविशेषण अव्यय होता है और क्रिया की विशेषता बताता है —',
          kn: 'ಕ್ರಿಯಾವಿಶೇಷಣವು ಅವ್ಯಯವಾಗಿದ್ದು ಕ್ರಿಯೆಯ ರೀತಿಯನ್ನು ತಿಳಿಸುತ್ತದೆ —',
        },
        examples: [
          { left: '१) कोकिलः वसन्ते मधुरं गायति ।', right: 'मधुरम् (sweetly — modifies गायति)' },
          { left: '२) अश्वाः शीघ्रतरं धावन्ति ।', right: 'शीघ्रतरम् (faster — modifies धावन्ति)' },
          { left: '३) स मनुजः परं प्रहृष्टः अभवत् ।', right: 'परम् (exceedingly — modifies प्रहृष्टः)' },
          { left: '४) गुरुः कुपितश्छात्रं तीव्रमताडयत् ।', right: 'तीव्रम् (severely — modifies अताडयत्)' },
        ],
      },
      {
        title: { en: '4) Special Always-Plural Nouns (विशेषशब्दाः)', dev: '४) विशेषशब्दाः (नित्यबहुवचनान्ताः)', hi: '४) विशेष शब्द (नित्य बहुवचन)', kn: '೪) ವಿಶೇಷ ಶಬ್ದಗಳು (ನಿತ್ಯ ಬಹುವಚನ)' },
        explanation: {
          en: 'Some Sanskrit nouns exist only in the plural regardless of meaning: वर्षाः (rainy season) & आपः (water) are always Feminine Plural; दाराः (wife) is always Masculine Plural!',
          dev: 'वर्षाः (Rainy Season), आपः (water) = नित्यं स्त्रीलिङ्ग-बहुवचनान्तौ ; दाराः (a wife) = नित्यं पुंलिङ्ग-बहुवचनान्तः ॥',
          hi: 'वर्षाः (वर्षा ऋतु) तथा आपः (जल) सदैव स्त्रीलिंग बहुवचन में, और दाराः (पत्नी) सदैव पुल्लिंग बहुवचन में प्रयुक्त होते हैं ।',
          kn: 'ವರ್ಷಾಃ (ಮಳೆಗಾಲ) ಮತ್ತು ಆಪಃ (ನೀರು) ನಿತ್ಯ ಸ್ತ್ರೀಲಿಂಗ ಬಹುವಚನ; ದಾರಾಃ (ಪತ್ನಿ) ನಿತ್ಯ ಪುಂಲಿಂಗ ಬಹುವಚನ!',
        },
        examples: [
          { left: 'वर्षाः (Rainy Season)', right: 'नित्यं स्त्रीलिङ्ग-बहुवचनान्तः (वर्षासु)' },
          { left: 'आपः (Water)', right: 'नित्यं स्त्रीलिङ्ग-बहुवचनान्तः (इमाः आपः)' },
          { left: 'दाराः (Wife)', right: 'नित्यं पुंलिङ्ग-बहुवचनान्तः (मे दाराः)' },
        ],
      },
      {
        title: { en: '5) Grammar Questions & Word-Splits (व्याकरणे प्रश्नाः)', dev: '५) व्याकरणे प्रश्नाः', hi: '५) व्याकरण प्रश्न और पद-विभाग', kn: '೫) ವ್ಯಾಕರಣ ಪ್ರಶ್ನೆಗಳು ಮತ್ತು ಪದವಿಭಾಗ' },
        explanation: {
          en: 'Solved answers to all three grammar questions on Book p. 39:',
          dev: 'पुस्तकस्य ३९ तमे पृष्ठे दत्तानां व्याकरणप्रश्नानाम् उत्तराणि —',
          hi: 'पृष्ठ ३९ के व्याकरण प्रश्नों के उत्तर —',
          kn: 'ಪುಟ ೩೯ ರ ವ್ಯಾಕರಣ ಪ್ರಶ್ನೆಗಳಿಗೆ ಉತ್ತರಗಳು —',
        },
        examples: [
          { left: '१) निवसतः स्म — अत्र व्याकरणविशेषः कः ?', right: 'लट् + स्म = भूतकालार्थः (लट् स्मे 3.2.118: "used to dwell")' },
          { left: '२) अस्मिन् पाठे ल्यबन्तानि अव्ययानि कानि ?', right: 'अवलोक्य (अव+लोक्+ल्यप्), आकर्ण्य (आ+कर्ण्+ल्यप्), आरुह्य (आ+रुह्+ल्यप्)' },
          { left: '३.१) क्षितावपातयत्', right: 'क्षितौ + अपातयत् (अयवायाव सन्धिः)' },
          { left: '३.२) फलैश्चोदरम्', right: 'फलैः + च + उदरम् (विसर्गश्चुत्व + गुणसन्धिः)' },
          { left: '३.३) वानरस्तामाह', right: 'वानरः + ताम् + आह (विसर्गसत्वसन्धिः)' },
        ],
      },
    ],
    synonyms: [
      {
        head: 'वानरः (१० · Monkey)',
        en: '10 Synonyms of Monkey (Amarakośa)',
        verse: 'कपिप्लवङ्ग प्लवग शाखामृगवलीमुखाः ।\nमर्कटो वानरः कीशो वनौकाश्च प्लवङ्गमः ॥',
        list: ['कपिः', 'प्लवङ्गः', 'प्लवगः', 'शाखामृगः', 'वलीमुखः', 'मर्कटः', 'वानरः', 'कीशः', 'वनौकाः', 'प्लवङ्गमः'],
      },
      {
        head: 'दम्पती (४ · Married Couple)',
        en: '4 Synonyms of Husband & Wife (always Dual)',
        verse: 'दम्पती जम्पती जायापती भार्यापती च तौ ।',
        list: ['दम्पती', 'जम्पती', 'जायापती', 'भार्यापती'],
      },
    ],
    glossary: [
      { dev: 'खग', pos: 'm.', en: 'bird', hi: 'पक्षी', kn: 'ಪಕ್ಷಿ' },
      { dev: 'विटप', pos: 'm.', en: 'a branch, bough', hi: 'डाल, शाखा', kn: 'ಕೊಂಬೆ' },
      { dev: 'कन्दानि', pos: 'n.', en: 'bulbous roots', hi: 'कंदमूल', kn: 'ಗೆಡ್ಡೆ-ಗೆಣಸು' },
      { dev: 'चपल', pos: 'a. m.', en: 'fickle', hi: 'चंचल', kn: 'ಚಂಚಲ' },
      { dev: 'कोपन', pos: 'a. m.', en: 'passionate, quick to anger', hi: 'क्रोधी', kn: 'ಕೋಪಿಷ್ಠ' },
      { dev: 'वर्षाः', pos: 'f. pl.', en: 'rainy season (always plural)', hi: 'वर्षा ऋतु (नित्य बहुवचन)', kn: 'ಮಳೆಗಾಲ (ನಿತ್ಯ ಬಹುವಚನ)' },
      { dev: 'शैत्यम्', pos: 'n.', en: 'cold', hi: 'ठंड, शीत', kn: 'ಚಳಿ' },
      { dev: 'दन्तवीणा', pos: 'f.', en: 'chattering of the teeth', hi: 'दाँतों की किटकिटाहट', kn: 'ಹಲ್ಲು ಕಡಿಯುವಿಕೆ' },
      { dev: 'चटक', pos: 'm.', en: 'a sparrow', hi: 'गौरैया', kn: 'ಗುಬ್ಬಚ್ಚಿ' },
      { dev: 'जल्पनम्', pos: 'n.', en: 'prattling', hi: 'बकवास, प्रलाप', kn: 'ಹರಟೆ' },
      { dev: 'तूष्णीम् आस्स्व', pos: 'in. + A.', en: 'keep quiet', hi: 'चुप रहो', kn: 'ಸುಮ್ಮನಿರು' },
      { dev: 'सूचीमुखी', pos: 'f.', en: 'needle-faced', hi: 'सुई-जैसे मुख वाली', kn: 'ಸೂಜಿಮುಖಿ' },
      { dev: 'कुलाय', pos: 'm.', en: 'a nest of a bird', hi: 'पक्षी का घोंसला', kn: 'ಹಕ್ಕಿಯ ಗೂಡು' },
      { dev: 'शतधा', pos: 'in.', en: 'into a hundred pieces', hi: 'सौ टुकड़ों में', kn: 'ನೂರು ಚೂರುಗಳಾಗಿ' },
      { dev: 'क्षिति', pos: 'f.', en: 'the earth, ground', hi: 'पृथ्वी, भूमि', kn: 'ಭೂಮಿ, ನೆಲ' },
    ],
  };
})();
