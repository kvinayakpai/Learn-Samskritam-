/* data/syllabus.js — Complete 35-Lesson Syllabus, Thematic Units & Appendix Grammar Tables
 * Source: Saṁskṛta Prathamādarśa (Reader I) by Vidyāsāgara K. L. V. Sastri (R. S. Vadhyar & Sons, 2001)
 */
(function () {
  'use strict';

  window.PRATHAMADARSA_META = {
    title: {
      en: 'Saṁskṛta Prathamādarśa · Vyākaraṇa',
      dev: 'संस्कृतप्रथमादर्शः · व्याकरणकोशः',
      hi: 'संस्कृतप्रथमादर्शः · व्याकरण दर्शिका',
      kn: 'ಸಂಸ್ಕೃತಪ್ರಥಮಾದರ್ಶಃ · ವ್ಯಾಕರಣ ಕೋಶ',
    },
    subtitle: {
      en: 'Reader I · Vidyāsāgara K. L. V. Sastri (2001) · Interactive Pāṇinian Grammar & Reader',
      dev: 'प्रथमः पाठपुस्तकः · विद्यासागरः के. एल्. वि. शास्त्री (२००१) · सव्याकरण-पाठमाला',
      hi: 'प्रथम रीडर · विद्यासागर के. एल. वी. शास्त्री (२००१) · संवादात्मक पाणिनीय व्याकरण',
      kn: 'ಮೊದಲನೆಯ ಪಾಠಪುಸ್ತಕ · ವಿದ್ಯಾಸಾಗರ ಕೆ. ಎಲ್. ವಿ. ಶಾಸ್ತ್ರಿ (೨೦೦೧) · ಪಾಣಿನೀಯ ವ್ಯಾಕರಣ ಮತ್ತು ಪಾಠಮಾಲೆ',
    },
    motto: {
      dev: 'विद्यया विन्दते अमृतम्',
      iast: 'vidyayā vindate amṛtam',
      en: 'Through true knowledge one attains immortality (Kena Upaniṣad 2.4)',
      hi: 'विद्या से अमृतत्व (अमरता) की प्राप्ति होती है (केनोपनिषद् २.४)',
      kn: 'ವಿದ್ಯೆಯಿಂದ ಅಮೃತತ್ವವನ್ನು ಪಡೆಯುತ್ತಾನೆ (ಕೇನೋಪನಿಷತ್ ೨.೪)',
    },
    sourcePdf: 'Samskrita_Prathamadarsa_-_KLV_Sastri_2001-8mhxh9.pdf',
    totalLessons: 35,
  };

  window.PRATHAMADARSA_UNITS = [
    {
      id: 'unit1',
      color: '#8b1e1a',
      title: {
        en: 'Unit I · Foundations: Nature, Effort & Rāmāyaṇa Verse',
        dev: 'प्रथमः विभागः · आधारपाठाः (१–५)',
        hi: 'भाग १ · आधारभूत पाठ: प्रकृति, उद्यम और रामायण (१–५)',
        kn: 'ವಿಭಾಗ ೧ · ಮೂಲಭೂತ ಪಾಠಗಳು: ಪ್ರಕೃತಿ, ಉದ್ಯಮ ಮತ್ತು ರಾಮಾಯಣ (೧–೫)',
      },
      gloss: {
        en: 'Lessons 1–5 · Visarga Sandhi, Causals (Ṇijanta), Passive & Active Voice',
        dev: 'पाठाः १–५ · विसर्गसन्धिः, णिजन्ताः, कर्मणि-कर्तरि प्रयोगौ',
        hi: 'पाठ १–५ · विसर्ग संधि, णिजन्त, कर्मवाच्य और कर्तृवाच्य',
        kn: 'ಪಾಠಗಳು ೧–೫ · ವಿಸರ್ಗಸಂಧಿ, ಣಿಜಂತ, ಕರ್ಮಣಿ ಮತ್ತು ಕರ್ತರಿ ಪ್ರಯೋಗಗಳು',
      },
      lessons: [1, 2, 3, 4, 5],
    },
    {
      id: 'unit2',
      color: '#a83f1a',
      title: {
        en: 'Unit II · Fables, Animals & Nature Lyrics',
        dev: 'द्वितीयः विभागः · पशुपक्षिकथाः काव्यं च (६–१५)',
        hi: 'भाग २ · पशुपक्षी कथाएँ और प्रकृति काव्य (६–१५)',
        kn: 'ವಿಭಾಗ ೨ · ಪ್ರಾಣಿ-ಪಕ್ಷಿ ಕಥೆಗಳು ಮತ್ತು ಪ್ರಕೃತಿ ಕಾವ್ಯ (೬–೧೫)',
      },
      gloss: {
        en: 'Lessons 6–15 · Horse, Jackal, Tiger, Cuckoo, Monkey, Peacock & Riddles',
        dev: 'पाठाः ६–१५ · अश्वः, शृगालः, कोकिलः, मयूरः, प्रश्नोत्तरमाला च',
        hi: 'पाठ ६–१५ · अश्व, शृगाल, कोकिल, मयूर और प्रश्नोत्तरमाला',
        kn: 'ಪಾಠಗಳು ೬–೧೫ · ಅಶ್ವ, ಶೃಗಾಲ, ಕೋಗಿಲೆ, ನವಿಲು ಮತ್ತು ಪ್ರಶ್ನೋತ್ತರಮಾಲೆ',
      },
      lessons: [6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
    },
    {
      id: 'unit3',
      color: '#3f7a4a',
      title: {
        en: 'Unit III · Wit, Dialogues & Everyday Wisdom',
        dev: 'तृतीयः विभागः · संभाषणानि नीतिकथाश्च (१६–२५)',
        hi: 'भाग ३ · संवाद, चतुराई और नीतिकथाएँ (१६–२५)',
        kn: 'ವಿಭಾಗ ೩ · ಸಂಭಾಷಣೆಗಳು ಮತ್ತು ನೀತಿಕಥೆಗಳು (೧೬–೨೫)',
      },
      gloss: {
        en: 'Lessons 16–25 · Ten Fools, Mother-Son Dialogue, Jarāsandha & Moonrise',
        dev: 'पाठाः १६–२५ · दश मूढाः, मातापुत्रसंभाषणम्, जरासन्धः, चन्द्रोदयः',
        hi: 'पाठ १६–२५ · दस मूर्ख, माता-पुत्र संवाद, जरासंध और चंद्रोदय',
        kn: 'ಪಾಠಗಳು ೧೬–೨೫ · ದಶ ಮೂಢರು, ತಾಯಿ-ಮಗ ಸಂಭಾಷಣೆ, ಜರಾಸಂಧ ಮತ್ತು ಚಂದ್ರೋದಯ',
      },
      lessons: [16, 17, 18, 19, 20, 21, 22, 23, 24, 25],
    },
    {
      id: 'unit4',
      color: '#2f6e7a',
      title: {
        en: 'Unit IV · Classics, Epics & Nītimālā Verses',
        dev: 'चतुर्थः विभागः · महाकवि-इतिहास-नीतिमालाः (२६–३५)',
        hi: 'भाग ४ · महाकवि कालिदास, रामायण और नीतिमाला (२६–३५)',
        kn: 'ವಿಭಾಗ ೪ · ಮಹಾಕವಿ ಕಾಳಿದಾಸ, ರಾಮಾಯಣ ಮತ್ತು ನೀತಿಮಾಲೆ (೨೬–೩೫)',
      },
      gloss: {
        en: 'Lessons 26–35 · Kālidāsa, Sītā-Vivāha, Pañcatantra, Lakṣmaṇa & Nītimālā',
        dev: 'पाठाः २६–३५ · कालिदासः, सीताविवाहः, काकोलूकीयम्, नीतिमाला च',
        hi: 'पाठ २६–३५ · कालिदास, सीताविवाह, काकोलूकीयम् और नीतिमाला',
        kn: 'ಪಾಠಗಳು ೨೬–೩೫ · ಕಾಳಿದಾಸ, ಸೀತಾವಿವಾಹ, ಕಾಕೋಲೂಕೀಯ ಮತ್ತು ನೀತಿಮಾಲೆ',
      },
      lessons: [26, 27, 28, 29, 30, 31, 32, 33, 34, 35],
    },
  ];

  window.PRATHAMADARSA_SYLLABUS = [
    { id: 1,  bookPage: 1,   pdfPage: 5,   kind: 'prose', dev: 'सूर्यः प्रत्यक्षदेवता', iast: 'Sūryaḥ Pratyakṣadevatā',
      en: 'The Sun: The Visible Deity', hi: 'सूर्य: प्रत्यक्ष देवता', kn: 'ಸೂರ್ಯನು ಪ್ರತ್ಯಕ್ಷದೇವತೆ',
      grammarFocus: { en: 'Visarga-lopa Sandhi · Ṇijanta (Causals) · Present Tense', dev: 'विसर्गलोपसन्धिः · णिजन्ताः · लट्लकारः', hi: 'विसर्ग लोप संधि · णिजन्त (प्रेरणार्थक) · वर्तमानकाल', kn: 'ವಿಸರ್ಗಲೋಪ ಸಂಧಿ · ಣಿಜಂತ (ಪ್ರೇರಣಾರ್ಥಕ) · ವರ್ತಮಾನಕಾಲ' } },
    { id: 2,  bookPage: 5,   pdfPage: 9,   kind: 'prose', dev: 'उद्यमः कार्यसाधकः', iast: 'Udyamaḥ Kāryasādhakaḥ',
      en: 'Effort Leads to the Goal', hi: 'उद्यम ही कार्य का साधक है', kn: 'ಉದ್ಯಮವೇ ಕಾರ್ಯಸಾಧಕ',
      grammarFocus: { en: 'Avagraha (Akāra-lopa) & Utva Sandhi · Past (Laṅ) & Imperative (Loṭ)', dev: 'अकारलोप-उत्वसन्धयः · लङ्-लोट्-लकाराः', hi: 'अवग्रह (अकार लोप) व उत्व संधि · भूतकाल व आज्ञार्थक', kn: 'ಅಕಾರಲೋಪ (ಅವಗ್ರಹ) ಮತ್ತು ಉತ್ವ ಸಂಧಿ · ಭೂತಕಾಲ ಮತ್ತು ಆಜ್ಞಾರ್ಥಕ' } },
    { id: 3,  bookPage: 8,   pdfPage: 12,  kind: 'prose', dev: 'गोदोहः', iast: 'Godohaḥ',
      en: 'Milking the Cow', hi: 'गोदोहन', kn: 'ಗೋದೋಹನ',
      grammarFocus: { en: 'Ākārāt-para Visarga-lopa · Passive Voice (Karmaṇi य) · Ktvā Gerunds', dev: 'आकारात् परं विसर्गलोपः · कर्मणि प्रयोगः (य-प्रत्ययः)', hi: 'आकार के बाद विसर्ग लोप · कर्मवाच्य (य प्रत्यय)', kn: 'ಆಕಾರದ ನಂತರದ ವಿಸರ್ಗಲೋಪ · ಕರ್ಮಣಿ ಪ್ರಯೋಗ (ಯ ಪ್ರತ್ಯಯ)' } },
    { id: 4,  bookPage: 11,  pdfPage: 15,  kind: 'prose', dev: 'स्वयङ्कृतोऽनर्थः', iast: 'Svayaṅkṛto\'narthaḥ',
      en: 'Self-Inflicted Misfortune', hi: 'स्वयं किया हुआ अनर्थ', kn: 'ತಾನೇ ತಂದುಕೊಂಡ ಅನರ್ಥ',
      grammarFocus: { en: 'Visarga Utva (अः → ओ) · Tumun Infinitives · Lyap Gerunds', dev: 'विसर्ग-उत्वसन्धिः (अः → ओ) · तुमुन्-ल्यप्-प्रत्ययाः', hi: 'विसर्ग उत्व संधि · तुमुन् और ल्यप् प्रत्यय', kn: 'ವಿಸರ್ಗ ಉತ್ವ ಸಂಧಿ · ತುಮುನ್ ಮತ್ತು ಲ್ಯಪ್ ಪ್ರತ್ಯಯಗಳು' } },
    { id: 5,  bookPage: 14,  pdfPage: 18,  kind: 'verse', dev: 'श्रीरामपट्टाभिषेकः (पद्यपाठः)', iast: 'Śrīrāmapaṭṭābhiṣekaḥ (Verse)',
      en: 'Coronation of Śrī Rāma (Verse)', hi: 'श्रीरामपट्टाभिषेक (पद्यपाठ)', kn: 'ಶ್ರೀರಾಮಪಟ್ಟಾಭಿಷೇಕ (ಪದ್ಯಪಾಠ)',
      grammarFocus: { en: 'Visarga-repha (ः → र्) · Active Voice (Kartari) · Anuṣṭup Verse & Liṭ', dev: 'विसर्गरेफसन्धिः · कर्तरि प्रयोगः · अनुष्टुप्छन्दः लिट्लकारश्च', hi: 'विसर्ग-रेफ संधि · कर्तृवाच्य · अनुष्टुप् छंद व परोक्ष भूतकाल', kn: 'ವಿಸರ್ಗರೇಫ ಸಂಧಿ · ಕರ್ತರಿ ಪ್ರಯೋಗ · ಅನುಷ್ಟುಪ್ ಛಂದಸ್ಸು ಮತ್ತು ಲಿಟ್' } },
    { id: 6,  bookPage: 18,  pdfPage: 22,  kind: 'prose', dev: 'अश्वः', iast: 'Aśvaḥ', en: 'The Horse', hi: 'अश्व (घोड़ा)', kn: 'ಕುದುರೆ (ಅಶ್ವ)' },
    { id: 7,  bookPage: 21,  pdfPage: 25,  kind: 'prose', dev: 'शृगालस्य कौशलम्', iast: 'Śṛgālasya Kauśalam', en: 'The Cleverness of the Jackal', hi: 'सियार की चतुराई', kn: 'ನರಿಯ ಜಾಣ್ಮೆ' },
    { id: 8,  bookPage: 24,  pdfPage: 28,  kind: 'prose', dev: 'व्याघ्रचित्रकौ', iast: 'Vyāghracitrakau', en: 'The Tiger and the Leopard', hi: 'बाघ और चीता', kn: 'ಹುಲಿ ಮತ್ತು ಚಿರತೆ' },
    { id: 9,  bookPage: 27,  pdfPage: 31,  kind: 'prose', dev: 'अश्वसारङ्गयोः कथा', iast: 'Aśvasāraṅgayoḥ Kathā', en: 'Story of the Horse and the Deer', hi: 'घोड़े और हिरण की कथा', kn: 'ಕುದುರೆ ಮತ್ತು ಜಿಂಕೆಯ ಕಥೆ' },
    { id: 10, bookPage: 30,  pdfPage: 34,  kind: 'verse', dev: 'कोकिलः (पद्यपाठः)', iast: 'Kokilaḥ (Verse)', en: 'The Cuckoo (Verse)', hi: 'कोकिल (पद्यपाठ)', kn: 'ಕೋಗಿಲೆ (ಪದ್ಯಪಾಠ)' },
    { id: 11, bookPage: 33,  pdfPage: 37,  kind: 'prose', dev: 'कूपः', iast: 'Kūpaḥ', en: 'The Well', hi: 'कुआँ', kn: 'ಬಾವಿ (ಕೂಪ)' },
    { id: 12, bookPage: 36,  pdfPage: 40,  kind: 'prose', dev: 'वानरक्रीडा', iast: 'Vānarakrīḍā', en: 'The Monkeys\' Play', hi: 'वानर क्रीड़ा', kn: 'ಕೋತಿಗಳ ಆಟ' },
    { id: 13, bookPage: 40,  pdfPage: 44,  kind: 'prose', dev: 'मयूरः', iast: 'Mayūraḥ', en: 'The Peacock', hi: 'मयूर (मोर)', kn: 'ನವಿಲು (ಮಯೂರ)' },
    { id: 14, bookPage: 43,  pdfPage: 47,  kind: 'prose', dev: 'मृगाणां पक्षिणां च समयः', iast: 'Mṛgāṇāṁ Pakṣiṇāṁ ca Samayaḥ', en: 'The Pact of Beasts and Birds', hi: 'पशुओं और पक्षियों का समझौता', kn: 'ಪ್ರಾಣಿ-ಪಕ್ಷಿಗಳ ಒಪ್ಪಂದ' },
    { id: 15, bookPage: 46,  pdfPage: 50,  kind: 'verse', dev: 'प्रश्नोत्तरमाला (पद्यपाठः)', iast: 'Praśnottaramālā (Verse)', en: 'Garland of Questions & Answers (Verse)', hi: 'प्रश्नोत्तरमाला (पद्यपाठ)', kn: 'ಪ್ರಶ್ನೋತ್ತರಮಾಲೆ (ಪದ್ಯಪಾಠ)' },
    { id: 16, bookPage: 48,  pdfPage: 52,  kind: 'prose', dev: 'शुकः', iast: 'Śukaḥ', en: 'The Parrot', hi: 'शुक (तोता)', kn: 'ಗಿಳಿ (ಶುಕ)' },
    { id: 17, bookPage: 51,  pdfPage: 55,  kind: 'prose', dev: 'उलूखलं मर्दलश्च', iast: 'Ulūkhalaṁ Mardalaśca', en: 'The Mortar and the Drum', hi: 'ओखली और मृदंग', kn: 'ಒರಳು ಮತ್ತು ಮದ್ದಳೆ' },
    { id: 18, bookPage: 54,  pdfPage: 58,  kind: 'prose', dev: 'गजः', iast: 'Gajaḥ', en: 'The Elephant', hi: 'गज (हाथी)', kn: 'ಆನೆ (ಗಜ)' },
    { id: 19, bookPage: 57,  pdfPage: 61,  kind: 'prose', dev: 'दश मूढाः', iast: 'Daśa Mūḍhāḥ', en: 'The Ten Fools', hi: 'दस मूर्ख', kn: 'ಹತ್ತು ಮೂಢರು' },
    { id: 20, bookPage: 60,  pdfPage: 64,  kind: 'verse', dev: 'कुक्कुटो रत्नं च (पद्यपाठः)', iast: 'Kukkuṭo Ratnaṁ ca (Verse)', en: 'The Rooster and the Gem (Verse)', hi: 'मुर्गा और रत्न (पद्यपाठ)', kn: 'ಕೋಳಿ ಮತ್ತು ರತ್ನ (ಪದ್ಯಪಾಠ)' },
    { id: 21, bookPage: 62,  pdfPage: 66,  kind: 'dialogue', dev: 'मातापुत्रयोः संभाषणम्', iast: 'Mātāputrayoḥ Saṁbhāṣaṇam', en: 'Dialogue of Mother and Son', hi: 'माता और पुत्र का संवाद', kn: 'ತಾಯಿ ಮತ್ತು ಮಗನ ಸಂಭಾಷಣೆ' },
    { id: 22, bookPage: 66,  pdfPage: 70,  kind: 'prose', dev: 'चोरो बालकः', iast: 'Coro Bālakaḥ', en: 'The Boy Thief', hi: 'चोर बालक', kn: 'ಕಳ್ಳ ಹುಡುಗ' },
    { id: 23, bookPage: 70,  pdfPage: 74,  kind: 'prose', dev: 'मूर्खस्योपकारो न कर्तव्यः', iast: 'Mūrkhasyopakāro na Kartavyaḥ', en: 'Do Not Oblige a Fool', hi: 'मूर्ख का उपकार नहीं करना चाहिए', kn: 'ಮೂರ್ಖನಿಗೆ ಉಪಕಾರ ಮಾಡಬಾರದು' },
    { id: 24, bookPage: 73,  pdfPage: 77,  kind: 'prose', dev: 'जरासन्धः', iast: 'Jarāsandhaḥ', en: 'Jarāsandha', hi: 'जरासंध', kn: 'ಜರಾಸಂಧ' },
    { id: 25, bookPage: 77,  pdfPage: 81,  kind: 'verse', dev: 'चन्द्रोदयः (पद्यपाठः)', iast: 'Candrodayaḥ (Verse)', en: 'Moonrise (Verse)', hi: 'चंद्रोदय (पद्यपाठ)', kn: 'ಚಂದ್ರೋದಯ (ಪದ್ಯಪಾಠ)' },
    { id: 26, bookPage: 79,  pdfPage: 83,  kind: 'dialogue', dev: 'पितापुत्रयोः संभाषणम्', iast: 'Pitāputrayoḥ Saṁbhāṣaṇam', en: 'Dialogue of Father and Son', hi: 'पिता और पुत्र का संवाद', kn: 'ತಂದೆ ಮತ್ತು ಮಗನ ಸಂಭಾಷಣೆ' },
    { id: 27, bookPage: 83,  pdfPage: 87,  kind: 'prose', dev: 'महाकविः श्रीकालिदासः', iast: 'Mahākaviḥ Śrīkālidāsaḥ', en: 'The Great Poet Śrī Kālidāsa', hi: 'महाकवि श्रीकालिदास', kn: 'ಮಹಾಕವಿ ಶ್ರೀಕಾಳಿದಾಸ' },
    { id: 28, bookPage: 87,  pdfPage: 91,  kind: 'prose', dev: 'सीताविवाहः', iast: 'Sītāvivāhaḥ', en: 'The Marriage of Sītā', hi: 'सीताविवाह', kn: 'ಸೀತಾವಿವಾಹ' },
    { id: 29, bookPage: 90,  pdfPage: 94,  kind: 'prose', dev: 'विरक्तः महर्षिः', iast: 'Viraktaḥ Maharṣiḥ', en: 'The Detached Great Sage', hi: 'विरक्त महर्षि', kn: 'ವಿರಕ್ತ ಮಹರ್ಷಿ' },
    { id: 30, bookPage: 93,  pdfPage: 97,  kind: 'verse', dev: 'चित्रश्लोकाः (पद्यपाठः)', iast: 'Citraślokāḥ (Verse)', en: 'Clever Pictorial Verses (Verse)', hi: 'चित्रश्लोक (पद्यपाठ)', kn: 'ಚಿತ್ರಶ್ಲೋಕಗಳು (ಪದ್ಯಪಾಠ)' },
    { id: 31, bookPage: 96,  pdfPage: 100, kind: 'prose', dev: 'काकोलूकीयम्', iast: 'Kākolūkīyam', en: 'The Crows and the Owls (Pañcatantra)', hi: 'काकोलूकीयम् (कौवे और उल्लू)', kn: 'ಕಾಕೋಲೂಕೀಯ (ಪಂಚತಂತ್ರ)' },
    { id: 32, bookPage: 100, pdfPage: 104, kind: 'prose', dev: 'फलानि', iast: 'Phalāni', en: 'Fruits', hi: 'फल', kn: 'ಹಣ್ಣುಗಳು' },
    { id: 33, bookPage: 103, pdfPage: 107, kind: 'prose', dev: 'लक्ष्मणस्य प्रस्थानम्', iast: 'Lakṣmaṇasya Prasthānam', en: 'The Departure of Lakṣmaṇa', hi: 'लक्ष्मण का प्रस्थान', kn: 'ಲಕ್ಷ್ಮಣನ ಪ್ರಸ್ಥಾನ' },
    { id: 34, bookPage: 106, pdfPage: 110, kind: 'prose', dev: 'भूमिः', iast: 'Bhūmiḥ', en: 'The Earth', hi: 'भूमि (पृथ्वी)', kn: 'ಭೂಮಿ' },
    { id: 35, bookPage: 111, pdfPage: 115, kind: 'verse', dev: 'नीतिमाला (१–३ भागः · पद्यपाठः)', iast: 'Nītimālā (Parts 1–3 · Verse)', en: 'Garland of Ethics (Parts 1–3 · Verse)', hi: 'नीतिमाला (भाग १–३ · पद्यपाठ)', kn: 'ನೀತಿಮಾಲೆ (ಭಾಗ ೧–೩ · ಪದ್ಯಪಾಠ)' },
  ];

  /* Section 37: Appendix (Book pp. 119–122) — Grammar Reference Tables & Exercises */
  window.PRATHAMADARSA_APPENDIX = {
    abbreviations: [
      { code: 'N.', dev: 'विशेष्यम्', en: 'Noun', hi: 'संज्ञा (विशेष्य)', kn: 'ನಾಮಪದ (ವಿಶೇಷ್ಯ)' },
      { code: 'a.', dev: 'विशेषणम्', en: 'Adjective (all 3 genders)', hi: 'विशेषण (तीनों लिंगों में)', kn: 'ವಿಶೇಷಣ (ಮೂರು ಲಿಂಗಗಳಲ್ಲಿ)' },
      { code: 'm.', dev: 'पुंलिङ्गम्', en: 'Masculine', hi: 'पुल्लिंग', kn: 'ಪುಂಲಿಂಗ' },
      { code: 'f.', dev: 'स्त्रीलिङ्गम्', en: 'Feminine', hi: 'स्त्रीलिंग', kn: 'ಸ್ತ್ರೀಲಿಂಗ' },
      { code: 'n.', dev: 'नपुंसकलिङ्गम्', en: 'Neuter', hi: 'नपुंसकलिंग', kn: 'ನಪುಂಸಕಲಿಂಗ' },
      { code: 'P.', dev: 'परस्मैपदी', en: 'Parasmaipada verb', hi: 'परस्मैपदी क्रिया', kn: 'ಪರಸ್ಮೈಪದಿ ಕ್ರಿಯಾಪದ' },
      { code: 'A.', dev: 'आत्मनेपदी', en: 'Ātmanepada verb', hi: 'आत्मनेपदी क्रिया', kn: 'ಆತ್ಮನೇಪದಿ ಕ್ರಿಯಾಪದ' },
      { code: 'U.', dev: 'उभयपदी', en: 'Ubhayapada verb', hi: 'उभयपदी क्रिया', kn: 'ಉಭಯಪದಿ ಕ್ರಿಯಾಪದ' },
      { code: 'in.', dev: 'अव्ययम्', en: 'Indeclinable', hi: 'अव्यय', kn: 'ಅವ್ಯಯ' },
    ],
    adjNounAgreement: {
      rule: {
        en: 'All Adjectives must agree with their Noun in Gender (Liṅga), Case (Vibhakti), and Number (Vacana). Neuter Nom/Acc: सुगुणं मित्रम्; remaining cases like Masculine.',
        dev: 'विशेषणं विशेष्यस्य लिङ्गं विभक्तिं वचनं च अनुसरति । नपुंसकलिङ्गे तु प्रथमाद्वितीयाविभक्त्योः «सुगुणं मित्रम्» इति, शेषं पुंलिङ्गवत् ॥',
        hi: 'संस्कृत में विशेषण सदैव विशेष्य के लिंग, विभक्ति और वचन का अनुसरण करता है । नपुंसकलिंग में प्रथमा-द्वितीया में «सुगुणं मित्रम्», शेष पुल्लिंगवत् ।',
        kn: 'ವಿಶೇಷಣವು ಯಾವಾಗಲೂ ವಿಶೇಷ್ಯದ ಲಿಂಗ, ವಿಭಕ್ತಿ ಮತ್ತು ವಚನವನ್ನು ಅನುಸರಿಸುತ್ತದೆ. ನಪುಂಸಕಲಿಂಗದಲ್ಲಿ ಪ್ರಥಮಾ-ದ್ವಿತೀಯಾದಲ್ಲಿ «ಸುಗುಣಂ ಮಿತ್ರಮ್», ಉಳಿದವು ಪುಂಲಿಂಗದಂತೆ.',
      },
      rows: [
        { vib: 'प्रथमा (1st)',   mAdj: 'सुगुणः',   mNoun: 'बालः',   fAdj: 'सुगुणा',    fNoun: 'बाला' },
        { vib: 'सम्बोधनम् (Voc)', mAdj: 'हे सुगुण', mNoun: 'बाल',    fAdj: 'हे सुगुणे', fNoun: 'बाले' },
        { vib: 'द्वितीया (2nd)',  mAdj: 'सुगुणम्',  mNoun: 'बालम्',  fAdj: 'सुगुणाम्',  fNoun: 'बालाम्' },
        { vib: 'तृतीया (3rd)',   mAdj: 'सुगुणेन',  mNoun: 'बालेन',  fAdj: 'सुगुणया',   fNoun: 'बालया' },
        { vib: 'चतुर्थी (4th)',  mAdj: 'सुगुणाय',  mNoun: 'बालाय',  fAdj: 'सुगुणायै',  fNoun: 'बालायै' },
        { vib: 'पञ्चमी (5th)',   mAdj: 'सुगुणात्', mNoun: 'बालात्', fAdj: 'सुगुणायाः', fNoun: 'बालायाः' },
        { vib: 'षष्ठी (6th)',    mAdj: 'सुगुणस्य', mNoun: 'बालस्य', fAdj: 'सुगुणायाः', fNoun: 'बालायाः' },
        { vib: 'सप्तमी (7th)',   mAdj: 'सुगुणे',   mNoun: 'बाले',   fAdj: 'सुगुणायाम्', fNoun: 'बालायाम्' },
      ],
    },
    pronounVerbAgreement: {
      note: {
        en: '1. Verbs must be in Second Person (Madhyama) whenever युष्मद् (त्वम्/युवाम्/यूयम्) is part of the subject (e.g., त्वं रामः च अवन्देथाम्). 2. Verbs must be in First Person (Uttama) whenever अस्मद् (अहम्/आवाम्/वयम्) is part of the subject (e.g., अहं गोपालश्च अवन्दावहि).',
        dev: '१. युष्मच्छब्दे कर्तरि मध्यमपुरुषः (यथा — त्वं रामः च पितरम् अवन्देथाम्) । २. अस्मच्छब्दे कर्तरि उत्तमपुरुषः (यथा — अहं गोपालश्च पितरम् अवन्दावहि) ॥',
        hi: '१. कर्ता में «त्वम्» (युष्मद्) होने पर क्रिया मध्यम पुरुष में होती है । २. कर्ता में «अहम्» (अस्मद्) होने पर क्रिया उत्तम पुरुष में होती है ।',
        kn: '೧. ಕರ್ತೃವಿನಲ್ಲಿ «ತ್ವಮ್» (ಯುಷ್ಮದ್) ಇದ್ದರೆ ಕ್ರಿಯಾಪದ ಮಧ್ಯಮ ಪುರುಷದಲ್ಲಿರುತ್ತದೆ. ೨. ಕರ್ತೃವಿನಲ್ಲಿ «ಅಹಮ್» (ಅಸ್ಮದ್) ಇದ್ದರೆ ಕ್ರಿಯಾಪದ ಉತ್ತಮ ಪುರುಷದಲ್ಲಿರುತ್ತದೆ.',
      },
      pastRows: [
        { pur: 'प्रथम (3rd)',  sg: 'सः पाठम् अपठत्',   du: 'तौ पाठम् अपठताम्',   pl: 'ते पाठम् अपठन्' },
        { pur: 'मध्यम (2nd)', sg: 'त्वं पाठम् अपठः',  du: 'युवां पाठम् अपठतम्', pl: 'यूयं पाठम् अपठत' },
        { pur: 'उत्तम (1st)',  sg: 'अहं पाठम् अपठम्',  du: 'आवां पाठम् अपठाव',   pl: 'वयं पाठम् अपठाम' },
      ],
      impRows: [
        { pur: 'प्रथम (3rd)',  sg: 'सः पाठं पठतु',    du: 'तौ पाठं पठताम्',    pl: 'ते पाठं पठन्तु' },
        { pur: 'मध्यम (2nd)', sg: 'त्वं पाठं पठ',     du: 'युवां पाठं पठतम्',   pl: 'यूयं पाठं पठत' },
        { pur: 'उत्तम (1st)',  sg: 'अहं पाठं पठानि',   du: 'आवां पाठं पठाव',     pl: 'वयं पाठं पठाम' },
      ],
    },
    passiveTable: [
      { dhatu: '(अनु) भू*', meaning: { en: 'to experience', dev: 'अनुभवति', hi: 'अनुभव करना', kn: 'ಅನುಭವಿಸು' }, lat: 'अनुभूयते', lang: 'अन्वभूयत', lrt: 'अनुभविष्यते' },
      { dhatu: '(अनु) स्था*', meaning: { en: 'to perform/practise', dev: 'अनुतिष्ठति', hi: 'अनुष्ठान करना', kn: 'ಅನುಷ್ಠಿಸು' }, lat: 'अनुष्ठीयते', lang: 'अन्वष्ठीयत', lrt: 'अनुष्ठास्यते' },
      { dhatu: 'पठ्', meaning: { en: 'to read / study', dev: 'पठति', hi: 'पढ़ना', kn: 'ಓದು' }, lat: 'पठ्यते', lang: 'अपठ्यत', lrt: 'पठिष्यते' },
      { dhatu: 'गम्', meaning: { en: 'to go', dev: 'गच्छति', hi: 'जाना', kn: 'ಹೋಗು' }, lat: 'गम्यते', lang: 'अगम्यत', lrt: 'गमिष्यते' },
      { dhatu: 'दृश्', meaning: { en: 'to see', dev: 'पश्यति', hi: 'देखना', kn: 'ನೋಡು' }, lat: 'दृश्यते', lang: 'अदृश्यत', lrt: 'द्रक्ष्यते' },
      { dhatu: 'पा', meaning: { en: 'to drink', dev: 'पिबति', hi: 'पीना', kn: 'ಕುಡಿ' }, lat: 'पीयते', lang: 'अपीयत', lrt: 'पास्यते' },
      { dhatu: 'कृ', meaning: { en: 'to do / make', dev: 'करोति', hi: 'करना', kn: 'ಮಾಡು' }, lat: 'क्रियते', lang: 'अक्रियत', lrt: 'करिष्यते' },
      { dhatu: 'लभ्', meaning: { en: 'to obtain', dev: 'लभते', hi: 'पाना', kn: 'ಪಡೆ' }, lat: 'लभ्यते', lang: 'अलभ्यत', lrt: 'लप्स्यते' },
      { dhatu: 'वन्द्', meaning: { en: 'to salute / bow', dev: 'वन्दते', hi: 'वन्दना करना', kn: 'ನಮಸ್ಕರಿಸು' }, lat: 'वन्द्यते', lang: 'अवन्द्यत', lrt: 'वन्दिष्यते' },
      { dhatu: 'नी', meaning: { en: 'to lead / carry', dev: 'नयति', hi: 'ले जाना', kn: 'ಕೊಂಡೊಯ್ಯು' }, lat: 'नीयते', lang: 'अनीयत', lrt: 'नेष्यते' },
    ],
    passiveParticiples: {
      rule: {
        en: 'Present and Future Passive Participles are formed by adding मान (māna) to the passive base: पठ्य + मानः = पठ्यमानः (being read); पठिष्य + माणः = पठिष्यमाणः (about to be read).',
        dev: 'कर्मणि वर्तमान-भविष्यत्-कृदन्ताः «मान»-प्रत्यययोगेन सिध्यन्ति — पठ्य + मानः = पठ्यमानः; पठिष्य + माणः = पठिष्यमाणः ।',
        hi: 'कर्मवाच्य वर्तमान और भविष्यत् कृदन्त «मान» जोड़कर बनते हैं — पठ्य + मानः = पठ्यमानः; पठिष्य + माणः = पठिष्यमाणः ।',
        kn: 'ಕರ್ಮಣಿ ವರ್ತಮಾನ-ಭವಿಷ್ಯತ್ ಕೃದಂತಗಳು «ಮಾನ» ಪ್ರತ್ಯಯ ಸೇರಿಸಿ ಆಗುತ್ತವೆ — ಪಠ್ಯ + ಮಾನಃ = ಪಠ್ಯಮಾನಃ; ಪಠಿಷ್ಯ + ಮಾಣಃ = ಪಠಿಷ್ಯಮಾಣಃ.',
      },
    },
    exercises: [
      {
        section: { en: 'I. Correct the following sentences giving reasons', dev: '१. सकारणं संशोधयत', hi: '१. कारण सहित शुद्ध कीजिए', kn: '೧. ಕಾರಣ ಸಹಿತ ತಿದ್ದುಪಡಿ ಮಾಡಿ' },
        items: [
          { q: 'अहं रामः च उषसि प्रबुध्य पाठान् पठतः ।', a: 'अहं रामः च उषसि प्रबुध्य पाठान् पठावः ।', why: { en: 'With अहम् (1st person) + रामः (2 subjects), verb must be 1st person dual (उत्तमपुरुष-द्विवचनम्): पठावः.', dev: 'अस्मच्छब्दे कर्तरि द्विवचने उत्तमपुरुषः — पठावः ।', hi: '«अहम्» होने के कारण क्रिया उत्तम पुरुष द्विवचन «पठावः» होगी ।', kn: '«ಅಹಮ್» ಇರುವುದರಿಂದ ಕ್ರಿಯಾಪದ ಉತ್ತಮ ಪುರುಷ ದ್ವಿವಚನ «ಪಠಾವಃ» ಆಗಬೇಕು.' } },
          { q: 'युवां गुरुः च मद्रपुरीम् अगच्छन् ।', a: 'युवां गुरुः च मद्रपुरीम् अगच्छत ।', why: { en: 'With युवाम् (2nd person, 2) + गुरुः (1) = 3 subjects → 2nd person plural (मध्यमपुरुष-बहुवचनम्): अगच्छत.', dev: 'युष्मच्छब्दे कर्तरि बहुवचने मध्यमपुरुषः — अगच्छत ।', hi: '«युवाम्» + «गुरुः» (३ व्यक्ति) होने से मध्यम पुरुष बहुवचन «अगच्छत» होगा ।', kn: '«ಯುವಾಮ್» + «ಗುರುಃ» (೩ ಜನ) ಇರುವುದರಿಂದ ಮಧ್ಯಮ ಪುರುಷ ಬಹುವಚನ «ಅಗಚ್ಛತ» ಆಗಬೇಕು.' } },
          { q: 'कश्चित् ग्रामे एका वणिक् अवर्तत् ।', a: 'कस्मिंश्चित् ग्रामे एकः वणिक् अवर्तत ।', why: { en: 'ग्रामे (7th locative) needs कस्मिंश्चित्; वणिक् is masculine (एकः); वृत् is Ātmanepada (अवर्तत).', dev: 'ग्रामे सप्तम्यन्तम् अतः कस्मिंश्चित्; वणिक् पुंलिङ्गम् अतः एकः; वृत् आत्मनेपदी अतः अवर्तत ।', hi: '«ग्रामे» (सप्तमी) के साथ «कस्मिंश्चित्», «वणिक्» पुल्लिंग अतः «एकः», «वृत्» आत्मनेपदी अतः «अवर्तत» ।', kn: '«ಗ್ರಾಮೇ» ಸಪ್ತಮಿ ಆದ್ದರಿಂದ «ಕಸ್ಮಿಂಶ್ಚಿತ್», «ವಣಿಕ್» ಪುಂಲಿಂಗ ಆದ್ದರಿಂದ «ಏಕಃ», «ವೃತ್» ಆತ್ಮನೇಪದಿ ಆದ್ದರಿಂದ «ಅವರ್ತತ».' } },
          { q: 'धीमान् बालं गुरुः अपृच्छत् ।', a: 'धीमन्तं बालं गुरुः अपृच्छत् ।', why: { en: 'Adjective must agree with object बालम् (2nd Acc Sg) → धीमन्तम्.', dev: 'विशेषणस्य विशेष्यसमानविभक्तित्वात् द्वितीयायां धीमन्तम् ।', hi: 'कर्म «बालम्» (द्वितीया) के अनुसार विशेषण «धीमन्तम्» होगा ।', kn: 'ಕರ್ಮಪದ «ಬಾಲಮ್» ದ್ವಿತೀಯಾದಲ್ಲಿ ಇರುವುದರಿಂದ ವಿಶೇಷಣ «ಧೀಮಂತಮ್» ಆಗಬೇಕು.' } },
          { q: 'कश्चित् नारी बालेन सह तिष्ठति ।', a: 'काचित् नारी बालेन सह तिष्ठति ।', why: { en: 'नारी is feminine nominative singular → feminine pronoun काचित्.', dev: 'नारी स्त्रीलिङ्गम् अतः विशेषणं काचित् ।', hi: '«नारी» स्त्रीलिंग है, अतः «काचित्» होगा ।', kn: '«ನಾರೀ» ಸ್ತ್ರೀಲಿಂಗ ಆದ್ದರಿಂದ «ಕಾಚಿತ್» ಆಗಬೇಕು.' } },
        ],
      },
      {
        section: { en: 'II. Join the following words stating the kind of Sandhi', dev: '२. सन्धेः नामोल्लेखपूर्वकं योजयत', hi: '२. संधि का नाम बताते हुए जोड़िए', kn: '೨. ಸಂಧಿಯ ಹೆಸರು ತಿಳಿಸಿ ಸೇರಿಸಿ' },
        items: [
          { q: 'भूमौ + अपतत्', a: 'भूमावपतत् (अयादि-सन्धिः · औ → आव्)', why: { en: 'Ayādi Svara Sandhi: औ before a vowel becomes आव् (Pāṇ. 6.1.78).', dev: 'एचोऽयवायावः — औ + अ = आव् ।', hi: 'अयादि स्वर संधि: औ + अ = आव् ।', kn: 'ಅಯಾದಿ ಸ್ವರಸಂಧಿ: ಔ + ಅ = ಆವ್.' } },
          { q: 'तस्मै + अयच्छत्', a: 'तस्माययच्छत् / तस्मा अयच्छत् (अयादि-सन्धिः · ऐ → आय्)', why: { en: 'Ayādi Svara Sandhi: ऐ before a vowel becomes आय् (optional य्-lopa: तस्मा अयच्छत्).', dev: 'एचोऽयवायावः — ऐ → आय् (लोपः शाकल्यस्य) ।', hi: 'अयादि स्वर संधि: ऐ + अ = आय् ।', kn: 'ಅಯಾದಿ ಸ್ವರಸಂಧಿ: ಐ + ಅ = ಆಯ್.' } },
          { q: 'शिष्यः + अनमत्', a: 'शिष्योऽनमत् (विसर्ग-उत्व + पूर्वरूप-सन्धिः)', why: { en: 'अः + अ → ओ + ऽ (Visarga Utva followed by Avagraha / Pūrvarūpa).', dev: 'अतो रोरप्लुतादप्लुते + एङः पदान्तादति — अः + अ = ओऽ ।', hi: 'विसर्ग उत्व एवं अवग्रह संधि: अः + अ = ओऽ ।', kn: 'ವಿಸರ್ಗ ಉತ್ವ ಮತ್ತು ಪೂರ್ವರೂಪ (ಅವಗ್ರಹ) ಸಂಧಿ: ಅಃ + ಅ = ಓಽ.' } },
          { q: 'बालाः + तत्र', a: 'बालास्तत्र (विसर्ग-सत्व-सन्धिः)', why: { en: 'Visarga before त् becomes स् (विसर्जनीयस्य सः).', dev: 'विसर्जनीयस्य सः — तकारात् पूर्वं विसर्गस्य सकारः ।', hi: 'विसर्ग सत्व संधि: त् से पहले विसर्ग का स् ।', kn: 'ವಿಸರ್ಗ ಸತ್ವ ಸಂಧಿ: ತ್ ಹಿಂದಿನ ವಿಸರ್ಗವು ಸ್ ಆಗುತ್ತದೆ.' } },
          { q: 'इति + एवम्', a: 'इत्येवम् (यण्-सन्धिः · इ → य्)', why: { en: 'Yaṇ Svara Sandhi: इ before dissimilar vowel ए becomes य् (इको यणचि).', dev: 'इको यणचि — इ + ए = ये ।', hi: 'यण् स्वर संधि: इ + ए = ये ।', kn: 'ಯಣ್ ಸ್ವರಸಂಧಿ: ಇ + ಏ = ಯೇ.' } },
          { q: 'इति + इव', a: 'इतीव (सवर्णदीर्घ-सन्धिः · इ + इ → ई)', why: { en: 'Savarṇa-dīrgha Sandhi: इ + इ merges into long ई (अकः सवर्णे दीर्घः).', dev: 'अकः सवर्णे दीर्घः — इ + इ = ई ।', hi: 'सवर्ण दीर्घ संधि: इ + इ = ई ।', kn: 'ಸವರ್ಣದೀರ್ಘ ಸಂಧಿ: ಇ + ಇ = ಈ.' } },
          { q: 'सः + तत्र', a: 'स तत्र (एतत्तदोः सुलोपः · विसर्गलोपः)', why: { en: 'Visarga of सः/एषः drops before any consonant (एतत्तदोः सुलोपः).', dev: 'एतत्तदोः सुलोपः — व्यञ्जने परे सः इत्यस्य विसर्गलोपः ।', hi: 'सः/एषः के बाद व्यंजन आने पर विसर्ग का लोप ।', kn: 'ಸಃ/ಏಷಃ ನಂತರ ವ್ಯಂಜನ ಬಂದಾಗ ವಿಸರ್ಗ ಲೋಪವಾಗುತ್ತದೆ.' } },
          { q: 'सः + अवदत्', a: 'सोऽवदत् (विसर्ग-उत्व + पूर्वरूप-सन्धिः)', why: { en: 'अः + अ → ओऽ (Utva + Avagraha).', dev: 'विसर्ग-उत्वम् ततः पूर्वरूपम् — सोऽवदत् ।', hi: 'विसर्ग उत्व और पूर्वरूप (अवग्रह) संधि ।', kn: 'ವಿಸರ್ಗ ಉತ್ವ ಮತ್ತು ಪೂರ್ವರೂಪ ಸಂಧಿ.' } },
          { q: 'गुरुः + आगच्छति', a: 'गुरुरागच्छति (विसर्ग-रेफ-सन्धिः)', why: { en: 'Visarga after उ before vowel becomes र् (Visarga-repha): गुरुरागच्छति.', dev: 'ससजुषो रुः — उकारात् परस्य विसर्गस्य रेफः (गुरुरागच्छति) ।', hi: 'विसर्ग रेफ संधि: उः + आ = उरा (गुरुरागच्छति) ।', kn: 'ವಿಸರ್ಗರೇಫ ಸಂಧಿ: ಉಃ + ಆ = ಉರಾ (ಗುರುರಾಗಚ್ಛತಿ).' } },
          { q: 'कश्चित् + बालः', a: 'कश्चिद्बालः (जश्त्व-व्यञ्जन-सन्धिः · त् → द्)', why: { en: 'Jaśtva Consonant Sandhi: त् before voiced ब् becomes द् (झलां जशोऽन्ते).', dev: 'झलां जशोऽन्ते — बकारे परे तकारस्य दकारः ।', hi: 'जश्त्व व्यंजन संधि: त् + ब् = द्ब् ।', kn: 'ಜಶ್ತ್ವ ವ್ಯಂಜನ ಸಂಧಿ: ತ್ + ಬ್ = ದ್ಬ್.' } },
        ],
      },
    ],
  };
})();
