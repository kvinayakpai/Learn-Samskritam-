/* data/lesson_13.js — Lesson 13: मयूरः (Book pp. 40–42, PDF pp. 44–46)
 * Picture-based descriptive essay on peacocks dancing in a royal garden, their ocelli-marked
 * plumage, fans & ornaments, monsoon dance, and harsh cry. Teaches Savarṇa-dīrgha Sandhi,
 * -वत् similitude derivations (काकस्वरवत्), Adjective Agreement drills, and Amarakośa synonyms.
 */
(function () {
  'use strict';
  window.PRATHAMADARSA_LESSONS = window.PRATHAMADARSA_LESSONS || {};

  window.PRATHAMADARSA_LESSONS[13] = {
    id: 13,
    bookPages: '40–42',
    pdfPages: '44–46',
    kind: 'prose',
    illustration: 'assets/lesson_13.png',
    illustrationCaption: {
      en: 'A peacock dancing with fanned plumage in a garden while another peacock and a peahen perch on the balustrade (Book p. 40)',
      dev: 'रमणीये उद्याने पिच्छानि विस्तृत्य नृत्यन् मयूरः प्राकारोपरि स्थितौ मयूरमयूर्यौ च (पृष्ठम् ४०)',
      hi: 'सुंदर उद्यान में पंख फैलाकर नाचता मोर तथा दीवार पर बैठे मोर और मोरनी (पृष्ठ ४०)',
      kn: 'ಸುಂದರ ಉದ್ಯಾನದಲ್ಲಿ ಗರಿಬಿಚ್ಚಿ ಕುಣಿಯುವ ನವಿಲು ಹಾಗೂ ಗೋಡೆಯ ಮೇಲೆ ಕುಳಿತ ನವಿಲು ಮತ್ತು ಹೆಣ್ಣು ನವಿಲು (ಪುಟ ೪೦)',
    },
    title: {
      dev: 'मयूरः',
      iast: 'Mayūraḥ',
      en: 'The Peacock',
      hi: 'मोर (मयूर)',
      kn: 'ನವಿಲು (ಮಯೂರ)',
    },
    summary: {
      en: 'A picturesque portrait of peacocks in a garden: one dancing with its crescent-spotted train fanned out like a flowering sapling, another perched with folded tail beside a peahen, and the charming contrast between the peacock\'s dazzling plumage and crow-like cry. Teaches Savarṇa-dīrgha Sandhi, the -वत् ("like") Taddhita suffix, Adjective-Noun agreement drills (including tricky आपः and महत्), and Amarakośa synonyms for Peacock, Crest, and Plumage.',
      dev: 'पुष्पोद्याने नृत्यतः मयूरस्य तस्य चित्रवर्णबर्हाणां केकारवस्य च सुन्दरं वर्णनम् । अत्र सवर्णदीर्घसन्धिः, वति-प्रत्ययः (काकस्वरवत्), विशेषणपूरणाभ्यासः, मयूरपर्यायाश्च शिक्ष्यन्ते ।',
      hi: 'उद्यान में पंख फैलाकर नाचते मयूर, उसके अर्धचंद्राकार पंखों और वर्षाकालीन नृत्य का मनोहारी वर्णन । सवर्णदीर्घ संधि, «वत्» प्रत्यय विग्रह, विशेषण अभ्यास तथा मयूर के ९ अमरकोश पर्याय ।',
      kn: 'ಉದ್ಯಾನದಲ್ಲಿ ಗರಿಬಿಚ್ಚಿ ಕುಣಿಯುವ ನವಿಲು, ಅದರ ಅರ್ಧಚಂದ್ರಾಕೃತಿಯ ಗರಿಗಳು ಮತ್ತು ಮಳೆಗಾಲದ ನೃತ್ಯದ ವರ್ಣನೆ. ಸವರ್ಣದೀರ್ಘ ಸಂಧಿ, «ವತ್» ಪ್ರತ್ಯಯ ವಿಗ್ರಹ, ವಿಶೇಷಣ ಅಭ್ಯಾಸ ಮತ್ತು ಮಯೂರ ಪರ್ಯಾಯಗಳನ್ನು ಕಲಿಸುತ್ತದೆ.',
    },
    sentences: [
      {
        key: '13.1',
        para: 1,
        dev: 'इदं किमपि रमणीयमुद्यानम् । अत्र द्वौ मयूरौ एका मयूरी तरवो लताः प्राकारश्च दृश्यन्ते ।',
        iast: 'idaṁ kim api ramaṇīyam udyānam | atra dvau mayūrau ekā mayūrī taravo latāḥ prākāraś ca dṛśyante |',
        padaccheda: { dev: 'इदम् किम् अपि रमणीयम् उद्यानम् अत्र द्वौ मयूरौ एका मयूरी तरवः लताः प्राकारः च दृश्यन्ते', iast: 'idam kim api ramaṇīyam udyānam atra dvau mayūrau ekā mayūrī taravaḥ latāḥ prākāraḥ ca dṛśyante' },
        anvaya: { dev: 'इदं किमपि रमणीयम् उद्यानम् [अस्ति] । अत्र द्वौ मयूरौ, एका मयूरी, तरवः, लताः, प्राकारः च दृश्यन्ते ।', iast: 'idaṁ kim api ramaṇīyam udyānam [asti] | atra dvau mayūrau, ekā mayūrī, taravaḥ, latāḥ, prākāraḥ ca dṛśyante |' },
        literal_meaning: {
          en: 'This is a wonderfully lovely garden. Here are seen two peacocks, one peahen, trees, creepers, and a compound wall.',
          dev: 'एतत् अत्यन्तं सुन्दरम् उपवनं वर्तते । अत्र द्वौ मयूरौ, एका मयूरी, वृक्षाः, वल्ल्यः, भित्तिश्च अवलोक्यन्ते ।',
          hi: 'यह कोई अत्यंत रमणीय उद्यान है । यहाँ दो मोर, एक मोरनी, पेड़, लताएँ और एक चहारदीवारी दिखाई देते हैं ।',
          kn: 'ಇದು ಒಂದು ಅತ್ಯಂತ ರಮಣೀಯವಾದ ಉದ್ಯಾನ. ಇಲ್ಲಿ ಎರಡು ಗಂಡು ನವಿಲುಗಳು, ಒಂದು ಹೆಣ್ಣು ನವಿಲು, ಮರಗಳು, ಬಳ್ಳಿಗಳು ಮತ್ತು ಪ್ರಾಕಾರದ ಗೋಡೆ ಕಾಣಿಸುತ್ತವೆ.',
        },
        words: [
          { dev: 'किमपि', iast: 'kim api', category: 'avyaya', artha: { en: 'indescribably / some wonderful', dev: 'अनिर्वचनीयम्', hi: 'अत्यंत / कोई अद्भुत', kn: 'ಅವರ್ಣನೀಯವಾದ / ಒಂದು' }, context: { en: 'किमपि before an adjective adds poetic nuance ("indescribably lovely").', kn: 'ವಿಶೇಷಣದ ಹಿಂದೆ ಕಿಮಪಿ ಸೇರಿದಾಗ ಅತಿಶಯ ಸೌಂದರ್ಯವನ್ನು ಸೂಚಿಸುತ್ತದೆ.' } },
          { dev: 'उद्यानम्', iast: 'udyānam', category: 'subanta', stem_or_dhatu: { en: 'उद्यान (n.) — garden / park', kn: 'ಉದ್ಯಾನ (ನಪುಂ.) — ಉದ್ಯಾನವನ / ತೋಟ' }, linga: 'नपुंसकलिङ्गम् (Neut)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', artha: { en: 'garden / park', dev: 'उपवनम्', hi: 'उद्यान / बाग', kn: 'ಉದ್ಯಾನ' }, context: { en: 'Neuter noun matching इदम् and रमणीयम्.', kn: 'ಇದಮ್, ರಮಣೀಯಮ್ ವಿಶೇಷಣಗಳಿಗೆ ವಿಶೇಷ್ಯ.' } },
          { dev: 'मयूरौ', iast: 'mayūrau', category: 'subanta', stem_or_dhatu: { en: 'मयूर (m.) — peacock', kn: 'ಮಯೂರ (ಪುಂ.) — ನವಿಲು' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'द्विवचनम् (Du)', artha: { en: 'two peacocks', dev: 'बर्हिणौ', hi: 'दो मोर', kn: 'ಎರಡು ನವಿಲುಗಳು' }, context: { en: 'Masculine dual with द्वौ.', kn: 'ಪುಂಲಿಂಗ ದ್ವಿವಚನ.' } },
          { dev: 'मयूरी', iast: 'mayūrī', category: 'subanta', stem_or_dhatu: { en: 'मयूरी (f.) ← मयूर + ङीष् — peahen', kn: 'ಮಯೂರೀ (ಸ್ತ್ರೀ.) — ಹೆಣ್ಣು ನವಿಲು' }, linga: 'स्त्रीलिङ्गम् (Fem)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', pratyaya: { en: 'ङीष् (feminine suffix)', kn: 'ಙೀಷ್ (ಸ್ತ್ರೀಪ್ರತ್ಯಯ)' }, artha: { en: 'peahen', dev: 'मयूरी', hi: 'मोरनी', kn: 'ಹೆಣ್ಣು ನವಿಲು' }, context: { en: 'Feminine ī-stem with एका (compare Gen Sg मयूर्याः in 13.2!).', kn: 'ಏಕಾ ವಿಶೇಷಣದೊಂದಿಗೆ ಸ್ತ್ರೀಲಿಂಗ ಪ್ರಥಮಾ ಏಕವಚನ.' } },
          { dev: 'तरवः', iast: 'taravaḥ', category: 'subanta', stem_or_dhatu: { en: 'तरु (m.) — tree', kn: 'ತರು (ಪುಂ.) — ಮರ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'बहुवचनम् (Pl)', artha: { en: 'trees', dev: 'वृक्षाः', hi: 'पेड़ / वृक्ष', kn: 'ಮರಗಳು' }, context: { en: 'u-stem Masc Nom Pl (गुरु → गुरवः, तरु → तरवः).', kn: 'ಉಕಾರಾಂತ ಪುಂಲಿಂಗ ಪ್ರಥಮಾ ಬಹುವಚನ.' } },
          { dev: 'प्राकारः', iast: 'prākāraḥ', category: 'subanta', stem_or_dhatu: { en: 'प्राकार (m.) — enclosure wall / parapet', kn: 'ಪ್ರಾಕಾರ (ಪುಂ.) — ಗೋಡೆ / ಪೌಳಿ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', artha: { en: 'wall / balustrade', dev: 'भित्तिः', hi: 'चहारदीवारी / दीवार', kn: 'ಪ್ರಾಕಾರ / ಗೋಡೆ' }, context: { en: 'प्राकारः + च = प्राकारश्च (Visarga Ścutva).', kn: 'ಪ್ರಾಕಾರಃ + ಚ = ಪ್ರಾಕಾರಶ್ಚ.' } },
          { dev: 'दृश्यन्ते', iast: 'dṛśyante', category: 'tinganta', stem_or_dhatu: { en: 'दृश् (1P) — to see', kn: 'ದೃಶ್ (೧ಪ) — ನೋಡು' }, gana: { en: '1st (Bhvādi) · Karmaṇi', kn: '೧ನೇ (ಭ್ವಾದಿ) · ಕರ್ಮಣಿ' }, lakara: { en: 'लट् (Present)', kn: 'ಲಟ್ (ವರ್ತಮಾನಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'बहुवचनम् (Pl)', pada: 'आत्मनेपदम् (Ātmanepada)', prayoga: 'कर्मणि (Passive)', artha: { en: 'are seen', dev: 'अवलोक्यन्ते', hi: 'दिखाई देते हैं', kn: 'ಕಾಣಿಸುತ್ತವೆ' }, context: { en: 'Plural passive verb summarizing all listed items.', kn: 'ಎಲ್ಲಾ ವಸ್ತುಗಳಿಗೂ ಬಹುವಚನ ಕರ್ಮಣಿ ಕ್ರಿಯೆ.' } },
        ],
        sandhis: [
          { joined_dev: 'प्राकारश्च', joined_iast: 'prākāraś ca', split_dev: 'प्राकारः + च', split_iast: 'prākāraḥ + ca', group: 'विसर्गसन्धिः (Visarga)', type: { en: 'Visarga Ścutva (ः + च् → श्च्)', kn: 'ವಿಸರ್ಗ ಶ್ಚುತ್ವ ಸಂಧಿ' }, sutra: { en: 'विसर्जनीयस्य सः + स्तोः श्चुना श्चुः', kn: 'ವಿಸರ್ಜನೀಯಸ್ಯ ಸಃ + ಸ್ತೋಃ ಶ್ಚುನಾ ಶ್ಚುಃ' }, rule: { en: 'ः before palatal च् becomes श्.', kn: 'ಚ್ ಮುಂದೆ ವಿಸರ್ಗ ಶ್ ಆಗುತ್ತದೆ.' } },
        ],
        samasas: [],
        highlights: [
          { en: 'Three genders in one breath: इदम् उद्यानम् (Neut), द्वौ मयूरौ (Masc), एका मयूरी (Fem)!', kn: 'ಒಂದೇ ವಾಕ್ಯದಲ್ಲಿ ಮೂರು ಲಿಂಗಗಳು: ಇದಂ ಉದ್ಯಾನಮ್ (ನಪುಂ.), ದ್ವೌ ಮಯೂರೌ (ಪುಂ.), ಏಕಾ ಮಯೂರೀ (ಸ್ತ್ರೀ.)!' },
        ],
      },
      {
        key: '13.2',
        para: 1,
        dev: 'एको मयूरः पिच्छानि विस्तृत्य नृत्यति । अपरः पिच्छानि संवृत्य प्राकारस्योपरि तिष्ठति । तेन सह मयूरी अपि तत्र तिष्ठति । मयूर्याः पिच्छभारो नास्ति । नापि सा रम्या ॥',
        iast: 'eko mayūraḥ picchāni vistṛtya nṛtyati | aparaḥ picchāni saṁvṛtya prākārasyopari tiṣṭhati | tena saha mayūrī api tatra tiṣṭhati | mayūryāḥ picchabhāro nāsti | nāpi sā ramyā ||',
        padaccheda: { dev: 'एकः मयूरः पिच्छानि विस्तृत्य नृत्यति अपरः पिच्छानि संवृत्य प्राकारस्य उपरि तिष्ठति तेन सह मयूरी अपि तत्र तिष्ठति मयूर्याः पिच्छभारः न अस्ति न अपि सा रम्या', iast: 'ekaḥ mayūraḥ picchāni vistṛtya nṛtyati aparaḥ picchāni saṁvṛtya prākārasya upari tiṣṭhati tena saha mayūrī api tatra tiṣṭhati mayūryāḥ picchabhāraḥ na asti na api sā ramyā' },
        anvaya: { dev: 'एकः मयूरः पिच्छानि विस्तृत्य नृत्यति । अपरः पिच्छानि संवृत्य प्राकारस्य उपरि तिष्ठति । तेन सह मयूरी अपि तत्र तिष्ठति । मयूर्याः पिच्छभारः न अस्ति । सा रम्या अपि न [अस्ति] ।', iast: 'ekaḥ mayūraḥ picchāni vistṛtya nṛtyati | aparaḥ picchāni saṁvṛtya prākārasya upari tiṣṭhati | tena saha mayūrī api tatra tiṣṭhati | mayūryāḥ picchabhāraḥ na asti | sā ramyā api na [asti] |' },
        literal_meaning: {
          en: 'One peacock is dancing, having spread out its tail-feathers. The other, having folded its tail-feathers, stands atop the garden wall. Together with him, the peahen also stands there. The peahen does not have a heavy plumage; nor is she as showy.',
          dev: 'एकः मयूरः स्वबर्हाणि प्रसार्य नृत्यं करोति । द्वितीयः पिच्छानि सङ्कोच्य भित्तौ उपविशति । तेन साकं मयूर्यपि तत्रैव तिष्ठति । मयूर्याः पिच्छसमूहः न विद्यते, न च सा तथा सुन्दरी ।',
          hi: 'एक मोर अपने पंख फैलाकर नाच रहा है । दूसरा पंख समेटकर दीवार के ऊपर बैठा है । उसके साथ मोरनी भी वहीं बैठी है । मोरनी के भारी पंख नहीं होते, न ही वह उतनी सुंदर होती है ।',
          kn: 'ಒಂದು ನವಿಲು ತನ್ನ ಗರಿಗಳನ್ನು ಬಿಚ್ಚಿ ಕುಣಿಯುತ್ತಿದೆ. ಇನ್ನೊಂದು ಗರಿಗಳನ್ನು ಮಡಚಿಕೊಂಡು ಗೋಡೆಯ ಮೇಲೆ ನಿಂತಿದೆ. ಅದರ ಜೊತೆಗೆ ಹೆಣ್ಣು ನವಿಲೂ ಅಲ್ಲಿಯೇ ನಿಂತಿದೆ. ಹೆಣ್ಣು ನವಿಲಿಗೆ ದಟ್ಟವಾದ ಗರಿಗಳ ಗುಚ್ಛವಿಲ್ಲ; ಅದು ಅಷ್ಟು ಸುಂದರವೂ ಅಲ್ಲ.',
        },
        words: [
          { dev: 'पिच्छानि', iast: 'picchāni', category: 'subanta', stem_or_dhatu: { en: 'पिच्छ (n.) — peacock tail-feather', kn: 'ಪಿಚ್ಛ (ನಪುಂ.) — ನವಿಲುಗರಿ' }, linga: 'नपुंसकलिङ्गम् (Neut)', vibhakti: 'द्वितीया (2nd · Acc)', vacana: 'बहुवचनम् (Pl)', artha: { en: 'tail-feathers', dev: 'बर्हाणि', hi: 'पंखों को', kn: 'ಗರಿಗಳನ್ನು' }, context: { en: 'Always neuter (see Amarakośa: पिच्छबर्हे नपुंसके).', kn: 'ಪಿಚ್ಛ ಮತ್ತು ಬರ್ಹ ನಿತ್ಯ ನಪುಂಸಕಲಿಂಗ.' } },
          { dev: 'विस्तृत्य', iast: 'vistṛtya', category: 'avyaya', subcategory: { en: 'Lyabanta Gerund', kn: 'ಲ್ಯಬಂತ ಅವ್ಯಯ' }, upasarga: 'वि', stem_or_dhatu: { en: 'स्तॄ + ल्यप् — having spread / expanded', kn: 'ಸ್ತೄ + ಲ್ಯಪ್ — ಹರಡಿ / ಬಿಚ್ಚಿ' }, pratyaya: { en: 'ल्यप् (with तुक् augment)', kn: 'ಲ್ಯಪ್' }, artha: { en: 'having spread out / expanded', dev: 'प्रसार्य', hi: 'फैलाकर', kn: 'ಬಿಚ್ಚಿ / ಹರಡಿ' }, context: { en: 'Perfect antonym pair right in this sentence: विस्तृत्य (spread out) ↔ संवृत्य (folded/closed)!', kn: 'ವಿರುದ್ಧಾರ್ಥಕ ಜೋಡಿ: ವಿಸ್ತೃತ್ಯ (ಬಿಚ್ಚಿ) ↔ ಸಂವೃತ್ಯ (ಮಡಚಿ)!' } },
          { dev: 'नृत्यति', iast: 'nṛtyati', category: 'tinganta', stem_or_dhatu: { en: 'नृत् (4P) — to dance', kn: 'ನೃತ್ (೪ಪ) — ಕುಣಿ / ನರ್ತಿಸು' }, gana: { en: '4th (Divādi)', kn: '೪ನೇ (ದಿವಾದಿ)' }, lakara: { en: 'लट् (Present)', kn: 'ಲಟ್ (ವರ್ತಮಾನಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'एकवचनम् (Sg)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'dances', dev: 'नर्तनं करोति', hi: 'नाचता है', kn: 'ಕುಣಿಯುತ್ತಿದೆ' }, context: { en: '4th conjugation (-य): नृत् + य + ति.', kn: 'ದಿವಾದಿ ಗಣ: ನೃತ್ + ಯ + ತಿ.' } },
          { dev: 'संवृत्य', iast: 'saṁvṛtya', category: 'avyaya', subcategory: { en: 'Lyabanta Gerund', kn: 'ಲ್ಯಬಂತ ಅವ್ಯಯ' }, upasarga: 'सम्', stem_or_dhatu: { en: 'वृ + ल्यप् — having closed / folded', kn: 'ವೃ + ಲ್ಯಪ್ — ಮುಚ್ಚಿ / ಮಡಚಿ' }, pratyaya: { en: 'ल्यप् (with तुक् augment)', kn: 'ಲ್ಯಪ್' }, artha: { en: 'having folded / closed', dev: 'सङ्कोच्य', hi: 'समेटकर', kn: 'ಮಡಚಿ' }, context: { en: 'Roots ending in short ऋ take त् (तुक्) before ल्यप्: संवृत्य.', kn: 'ಹ್ರಸ್ವ ಋಕಾರಾಂತ ಧಾತುವಿಗೆ ಲ್ಯಪ್ ಮುಂದೆ ತುಕ್ ಆಗಮ (ತ್).' } },
          { dev: 'तेन', iast: 'tena', category: 'subanta', stem_or_dhatu: { en: 'तद् (pron.) — he / that', kn: 'ತದ್ (ಸರ್ವ.) — ಅದು' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'तृतीया (3rd · Inst)', vacana: 'एकवचनम् (Sg)', karaka: { en: 'Sahayoge Tṛtīyā (with सह)', kn: 'ಸಹ ಯೋಗದಲ್ಲಿ ತೃತೀಯಾ' }, artha: { en: 'with him', dev: 'तेन मयूरेण', hi: 'उसके साथ', kn: 'ಅದರೊಡನೆ' }, context: { en: 'सह ("together with") always governs 3rd case (सहयुक्तेऽप्रधाने 2.3.19).', kn: 'ಸಹ ಅವ್ಯಯದ ಯೋಗದಲ್ಲಿ ತೃತೀಯಾ ವಿಭಕ್ತಿ.' } },
          { dev: 'मयूर्याः', iast: 'mayūryāḥ', category: 'subanta', stem_or_dhatu: { en: 'मयूरी (f.) — peahen', kn: 'ಮಯೂರೀ (ಸ್ತ್ರೀ.) — ಹೆಣ್ಣು ನವಿಲು' }, linga: 'स्त्रीलिङ्गम् (Fem)', vibhakti: 'षष्ठी (6th · Gen)', vacana: 'एकवचनम् (Sg)', artha: { en: 'of the peahen', dev: 'मयूर्याः', hi: 'मोरनी के', kn: 'ಹೆಣ್ಣು ನವಿಲಿಗೆ' }, context: { en: 'Feminine ī-stem Gen Sg (नदी → नद्याः, मयूरी → मयूर्याः).', kn: 'ಈಕಾರಾಂತ ಸ್ತ್ರೀಲಿಂಗ ಷಷ್ಠೀ ಏಕವಚನ.' } },
          { dev: 'पिच्छभारः', iast: 'picchabhāraḥ', category: 'subanta', stem_or_dhatu: { en: 'पिच्छभार (m.) — mass of tail-feathers', kn: 'ಪಿಚ್ಛಭಾರ (ಪುಂ.) — ಗರಿಗಳ ಗುಚ್ಛ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', samasa_ref: 'पिच्छभारः', artha: { en: 'heavy mass of plumage', dev: 'पिच्छसमूहः', hi: 'पंखों का भारी गुच्छा', kn: 'ದಟ್ಟವಾದ ಗರಿಗಳ ಗುಚ್ಛ' }, context: { en: 'भार here means "abundant mass / profusion" (like केशभार = thick tresses).', kn: 'ಭಾರ ಎಂದರೆ ಸಮೂಹ/ಗುಚ್ಛ (ಕೇಶಭಾರದಂತೆ).' } },
        ],
        sandhis: [
          { joined_dev: 'प्राकारस्योपरि', joined_iast: 'prākārasyopari', split_dev: 'प्राकारस्य + उपरि', split_iast: 'prākārasya + upari', group: 'स्वरसन्धिः (Vowel)', type: { en: 'Guṇa Sandhi (अ + उ → ओ)', kn: 'ಗುಣ ಸ್ವರಸಂಧಿ' }, sutra: { en: 'आद्गुणः (6.1.87)', kn: 'ಆದ್ಗುಣಃ' }, rule: { en: 'अ + उ → ओ.', kn: 'ಅ + ಉ → ಓ.' } },
          { joined_dev: 'नास्ति', joined_iast: 'nāsti', split_dev: 'न + अस्ति', split_iast: 'na + asti', group: 'स्वरसन्धिः (Vowel)', type: { en: 'Savarṇa-dīrgha Sandhi (अ + अ → आ)', kn: 'ಸವರ್ಣದೀರ್ಘ ಸಂಧಿ' }, sutra: { en: 'अकः सवर्णे दीर्घः (6.1.101)', kn: 'ಅಕಃ ಸವರ್ಣೇ ದೀರ್ಘಃ' }, rule: { en: 'Featured in Lesson 13 Grammar Note (2): Savarṇa-dīrgha.', kn: 'ಪಾಠ ೧೩ ವ್ಯಾಕರಣ (೨): ಸವರ್ಣದೀರ್ಘ ಸಂಧಿ.' } },
          { joined_dev: 'नापि', joined_iast: 'nāpi', split_dev: 'न + अपि', split_iast: 'na + api', group: 'स्वरसन्धिः (Vowel)', type: { en: 'Savarṇa-dīrgha Sandhi (अ + अ → आ)', kn: 'ಸವರ್ಣದೀರ್ಘ ಸಂಧಿ' }, sutra: { en: 'अकः सवर्णे दीर्घः (6.1.101)', kn: 'ಅಕಃ ಸವರ್ಣೇ ದೀರ್ಘಃ' }, rule: { en: 'अ + अ → आ.', kn: 'ಅ + ಅ → ಆ.' } },
        ],
        samasas: [
          { compound_dev: 'पिच्छभारः', compound_iast: 'picchabhāraḥ', vigraha_dev: 'पिच्छानां भारः (समूहः)', vigraha_iast: 'picchānāṁ bhāraḥ', type: { en: 'Ṣaṣṭhī Tatpuruṣa', kn: 'ಷಷ್ಠೀ ತತ್ಪುರುಷ' }, meaning: { en: 'profusion / mass of tail-feathers', kn: 'ಗರಿಗಳ ದಟ್ಟ ಗುಚ್ಛ' } },
        ],
        highlights: [
          { en: 'Crisp antonym Lyabantas: विस्तृत्य (having fanned out) vs संवृत्य (having folded shut)!', kn: 'ವಿರುದ್ಧಾರ್ಥಕ ಲ್ಯಬಂತಗಳು: ವಿಸ್ತೃತ್ಯ (ಬಿಚ್ಚಿ) ↔ ಸಂವೃತ್ಯ (ಮಡಚಿ)!' },
        ],
      },
      {
        key: '13.3',
        para: 2,
        dev: 'मयूराणां बर्हेषु चित्रवर्णा अर्धचन्द्राकृतयो विशेषकाः सन्ति । ते जनानां चक्षूंषि रमयन्ति । एतैः मयूराणां बर्हैः व्यजनानि क्रियन्ते । केचित् तानि भूषणत्वेन धरन्ति ॥',
        iast: 'mayūrāṇāṁ barheṣu citravarṇā ardhacandrākṛtayo viśeṣakāḥ santi | te janānāṁ cakṣūṁṣi ramayanti | etaiḥ mayūrāṇāṁ barhaiḥ vyajanāni kriyante | kecit tāni bhūṣaṇatvena dharanti ||',
        padaccheda: { dev: 'मयूराणाम् बर्हेषु चित्रवर्णाः अर्धचन्द्राकृतयः विशेषकाः सन्ति ते जनानाम् चक्षूंषि रमयन्ति एतैः मयूराणाम् बर्हैः व्यजनानि क्रियन्ते केचित् तानि भूषणत्वेन धरन्ति', iast: 'mayūrāṇām barheṣu citravarṇāḥ ardhacandrākṛtayaḥ viśeṣakāḥ santi te janānām cakṣūṁṣi ramayanti etaiḥ mayūrāṇām barhaiḥ vyajanāni kriyante kecit tāni bhūṣaṇatvena dharanti' },
        anvaya: { dev: 'मयूराणां बर्हेषु चित्रवर्णाः अर्धचन्द्राकृतयः विशेषकाः सन्ति । ते जनानां चक्षूंषि रमयन्ति । एतैः मयूराणां बर्हैः व्यजनानि क्रियन्ते । केचित् तानि भूषणत्वेन धरन्ति ।', iast: 'mayūrāṇāṁ barheṣu citravarṇāḥ ardhacandrākṛtayaḥ viśeṣakāḥ santi | te janānāṁ cakṣūṁṣi ramayanti | etaiḥ mayūrāṇāṁ barhaiḥ vyajanāni kriyante | kecit tāni bhūṣaṇatvena dharanti |' },
        literal_meaning: {
          en: 'On the tail-feathers of peacocks there are multi-coloured crescent-shaped markings (eye-spots). They delight people\'s eyes. Fans are made from these peacock feathers. Some people wear them as ornaments.',
          dev: 'मयूराणां पिच्छेषु नानावर्णाः अर्धचन्द्रसदृशाकाराः तिलकाः विद्यन्ते । ते प्रेक्षकाणां नेत्राणि आनन्दयन्ति । एभिः बर्हैः वीजनानि निर्मीयन्ते । केचन जनाः तानि आभरणरूपेण धारयन्ति ।',
          hi: 'मोरों के पंखों पर रंग-बिरंगे अर्धचंद्राकार चिह्न (चन्द्रिकाएँ) होते हैं । वे लोगों की आँखों को आनंदित करते हैं । इन मोर-पंखों से पंखे बनाए जाते हैं । कुछ लोग उन्हें आभूषण के रूप में धारण करते हैं ।',
          kn: 'ನವಿಲುಗಳ ಗರಿಗಳಲ್ಲಿ ಬಣ್ಣಬಣ್ಣದ ಅರ್ಧಚಂದ್ರಾಕೃತಿಯ ಕಣ್ಣುಗಳಂತಹ ಗುರುತುಗಳಿರುತ್ತವೆ. ಅವು ಜನರ ಕಣ್ಣುಗಳಿಗೆ ಆನಂದವನ್ನು ನೀಡುತ್ತವೆ. ಈ ನವಿಲುಗರಿಗಳಿಂದ ಬೀಸಣಿಗೆಗಳನ್ನು ಮಾಡುತ್ತಾರೆ. ಕೆಲವರು ಅವುಗಳನ್ನು ಆಭರಣವಾಗಿ ಧರಿಸುತ್ತಾರೆ.',
        },
        words: [
          { dev: 'बर्हेषु', iast: 'barheṣu', category: 'subanta', stem_or_dhatu: { en: 'बर्ह (n.) — peacock tail-feather', kn: 'ಬರ್ಹ (ನಪುಂ.) — ನವಿಲುಗರಿ' }, linga: 'नपुंसकलिङ्गम् (Neut)', vibhakti: 'सप्तमी (7th · Loc)', vacana: 'बहुवचनम् (Pl)', artha: { en: 'on the tail-feathers', dev: 'पिच्छेषु', hi: 'पंखों पर', kn: 'ಗರಿಗಳಲ್ಲಿ' }, context: { en: 'Synonym of पिच्छ; hence peacock = बर्हिन् / बर्हिण.', kn: 'ಬರ್ಹ ಇರುವುದರಿಂದಲೇ ನವಿಲಿಗೆ ಬರ್ಹಿ / ಬರ್ಹಿಣ ಎಂಬ ಹೆಸರು.' } },
          { dev: 'चित्रवर्णाः', iast: 'citravarṇāḥ', category: 'subanta', stem_or_dhatu: { en: 'चित्रवर्ण (a.) — variegated / multi-coloured', kn: 'ಚಿತ್ರವರ್ಣ (ವಿ.) — ಬಣ್ಣಬಣ್ಣದ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'बहुवचनम् (Pl)', samasa_ref: 'चित्रवर्णाः', artha: { en: 'multi-coloured', dev: 'नानावर्णाः', hi: 'रंग-बिरंगे', kn: 'ಬಣ್ಣಬಣ್ಣದ' }, context: { en: 'Visarga drops before vowel अ (चित्रवर्णा अर्धचन्द्राकृतयः)!', kn: 'ಆಃ ಮುಂದೆ ಸ್ವರ ಬಂದಾಗ ವಿಸರ್ಗ ಲೋಪವಾಗುತ್ತದೆ.' } },
          { dev: 'अर्धचन्द्राकृतयः', iast: 'ardhacandrākṛtayaḥ', category: 'subanta', stem_or_dhatu: { en: 'अर्धचन्द्राकृति (a.) — crescent-shaped', kn: 'ಅರ್ಧಚಂದ್ರಾಕೃತಿ (ವಿ.) — ಅರ್ಧಚಂದ್ರಾಕಾರದ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'बहुवचनम् (Pl)', samasa_ref: 'अर्धचन्द्राकृतयः', artha: { en: 'crescent-shaped', dev: 'अर्धचन्द्रसदृशाः', hi: 'अर्धचंद्राकार', kn: 'ಅರ್ಧಚಂದ್ರಾಕೃತಿಯ' }, context: { en: 'Bahuvrīhi agreeing in Masc Nom Pl with विशेषकाः.', kn: 'ವಿಶೇಷಕಾಃ ಪದಕ್ಕೆ ಹೊಂದುವ ಬಹುವ್ರೀಹಿ ವಿಶೇಷಣ.' } },
          { dev: 'चक्षूंषि', iast: 'cakṣūṁṣi', category: 'subanta', stem_or_dhatu: { en: 'चक्षुस् (n.) — eye', kn: 'ಚಕ್ಷುಸ್ (ನಪುಂ.) — ಕಣ್ಣು' }, linga: 'नपुंसकलिङ्गम् (Neut)', vibhakti: 'द्वितीया (2nd · Acc)', vacana: 'बहुवचनम् (Pl)', artha: { en: 'eyes', dev: 'नेत्राणि', hi: 'आँखों को', kn: 'ಕಣ್ಣುಗಳನ್ನು' }, context: { en: 'Neuter उस्-stem plural: चक्षुः, चक्षुषी, चक्षूंषि!', kn: 'ಉಸ್-ಅಂತ ನಪುಂಸಕಲಿಂಗ ಬಹುವಚನ: ಚಕ್ಷುಃ, ಚಕ್ಷುಷೀ, ಚಕ್ಷೂಂಷಿ!' } },
          { dev: 'रमयन्ति', iast: 'ramayanti', category: 'tinganta', stem_or_dhatu: { en: 'रम् + णिच् — to delight / please', kn: 'ರಮ್ + ಣಿಚ್ — ಆನಂದಿಸು / ರಂಜಿಸು' }, gana: { en: '1st + णिच् (Causal)', kn: '೧ನೇ + ಣಿಚ್' }, lakara: { en: 'लट् (Present)', kn: 'ಲಟ್ (ವರ್ತಮಾನಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'बहुवचनम् (Pl)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'delight / enchant', dev: 'आनन्दयन्ति', hi: 'आनंदित करते हैं', kn: 'ಆನಂದಗೊಳಿಸುತ್ತವೆ' }, context: { en: 'Causal of रम् (note short अ in रमयति, not *रामयति — मित् root!).', kn: 'ರಮ್ ಧಾತುವಿನ ಣಿಜಂತ (ಮಿತ್ ಧಾತುವಾದ್ದರಿಂದ ಹ್ರಸ್ವ ಅ: ರಮಯಂತಿ).' } },
          { dev: 'व्यजनानि', iast: 'vyajanāni', category: 'subanta', stem_or_dhatu: { en: 'व्यजन (n.) — fan', kn: 'ವ್ಯಜನ (ನಪುಂ.) — ಬೀಸಣಿಗೆ' }, linga: 'नपुंसकलिङ्गम् (Neut)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'बहुवचनम् (Pl)', karaka: { en: 'Ukta-karma (Passive Subject of क्रियन्ते)', kn: 'ಉಕ್ತಕರ್ಮ' }, artha: { en: 'fans', dev: 'वीजनानि', hi: 'पंखे', kn: 'ಬೀಸಣಿಗೆಗಳು' }, context: { en: 'Passive subject of क्रियन्ते.', kn: 'ಕ್ರಿಯಂತೇ ಕ್ರಿಯೆಯ ಉಕ್ತಕರ್ಮ.' } },
          { dev: 'क्रियन्ते', iast: 'kriyante', category: 'tinganta', stem_or_dhatu: { en: 'कृ (8U) — to make / do', kn: 'ಕೃ (೮ಉ) — ಮಾಡು' }, gana: { en: '8th (Tanādi) · Karmaṇi', kn: '೮ನೇ (ತನಾದಿ) · ಕರ್ಮಣಿ' }, lakara: { en: 'लट् (Present)', kn: 'ಲಟ್ (ವರ್ತಮಾನಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'बहुवचनम् (Pl)', pada: 'आत्मनेपदम् (Ātmanepada)', prayoga: 'कर्मणि (Passive)', pratyaya: { en: 'यक् + अन्ते (ऋ → रि)', kn: 'ಯಕ್ + ಅಂತೇ' }, artha: { en: 'are made', dev: 'निर्मोयन्ते', hi: 'बनाए जाते हैं', kn: 'ಮಾಡಲ್ಪಡುತ್ತವೆ' }, context: { en: 'Passive present plural of कृ (क्रियते, क्रियेते, क्रियन्ते).', kn: 'ಕೃ ಧಾತುವಿನ ಕರ್ಮಣಿ ಬಹುವಚನ.' } },
          { dev: 'भूषणत्वेन', iast: 'bhūṣaṇatvena', category: 'subanta', stem_or_dhatu: { en: 'भूषणत्व (n.) ← भूषण + त्व — character of an ornament', kn: 'ಭೂಷಣತ್ವ (ನಪುಂ.) — ಆಭರಣವಾಗಿ' }, linga: 'नपुंसकलिङ्गम् (Neut)', vibhakti: 'तृतीया (3rd · Inst)', vacana: 'एकवचनम् (Sg)', pratyaya: { en: 'त्व (abstract noun)', kn: 'ತ್ವ' }, artha: { en: 'as an ornament', dev: 'आभरणरूपेण', hi: 'आभूषण के रूप में', kn: 'ಆಭರಣವಾಗಿ' }, context: { en: 'Classic Sanskrit idiom: -त्वेन = "as / in the capacity of".', kn: 'ಭೂಷಣ + ತ್ವ + ಏನ = ಆಭರಣವಾಗಿ.' } },
        ],
        sandhis: [
          { joined_dev: 'चित्रवर्णा अर्धचन्द्राकृतयः', joined_iast: 'citravarṇā ardhacandrākṛtayaḥ', split_dev: 'चित्रवर्णाः + अर्धचन्द्राकृतयः', split_iast: 'citravarṇāḥ + ardhacandrākṛtayaḥ', group: 'विसर्गसन्धिः (Visarga)', type: { en: 'Visarga-lopa (आः + vowel → आ)', kn: 'ವಿಸರ್ಗ ಲೋಪ ಸಂಧಿ' }, sutra: { en: 'भोभगोअघोअपूर्वस्य योऽशि (8.3.17)', kn: 'ಭೋಭಗೋಅಘೋಅಪೂರ್ವಸ್ಯ ಯೋಽಶಿ' }, rule: { en: 'Visarga after आ drops before any vowel or voiced consonant.', kn: 'ಆಕಾರದ ನಂತರದ ವಿಸರ್ಗವು ಸ್ವರ/ಮೃದು ವ್ಯಂಜನದ ಮುಂದೆ ಲೋಪವಾಗುತ್ತದೆ.' } },
        ],
        samasas: [
          { compound_dev: 'चित्रवर्णाः', compound_iast: 'citravarṇāḥ', vigraha_dev: 'चित्राः वर्णाः येषां ते', vigraha_iast: 'citrāḥ varṇāḥ yeṣāṁ te', type: { en: 'Bahuvrīhi', kn: 'ಬಹುವ್ರೀಹಿ ಸಮಾಸ' }, meaning: { en: 'having variegated colours', kn: 'ಬಣ್ಣಬಣ್ಣದವುಗಳು' } },
          { compound_dev: 'अर्धचन्द्राकृतयः', compound_iast: 'ardhacandrākṛtayaḥ', vigraha_dev: 'अर्धचन्द्रस्य इव आकृतिः येषां ते', vigraha_iast: 'ardhacandrasya iva ākṛtiḥ yeṣāṁ te', type: { en: 'Upamāna Bahuvrīhi', kn: 'ಉಪಮಾನ ಬಹುವ್ರೀಹಿ' }, meaning: { en: 'shaped like a half-moon (crescent)', kn: 'ಅರ್ಧಚಂದ್ರಾಕೃತಿಯುಳ್ಳವುಗಳು' } },
        ],
        highlights: [
          { en: 'Rare & useful neuter plural: चक्षुस् → चक्षूंषि ("eyes") — note the lengthening उ → ऊ + anusvāra + ष!', kn: 'ವಿಶೇಷ ನಪುಂಸಕಲಿಂಗ ಬಹುವಚನ: ಚಕ್ಷುಸ್ → ಚಕ್ಷೂಂಷಿ (ಕಣ್ಣುಗಳು)!' },
        ],
      },
      {
        key: '13.4',
        para: 3,
        dev: 'मयूरा वर्षासु मेघस्य शब्दं श्रुत्वा प्रहृष्टाः नृत्यन्ति । बर्हाणि विस्तृत्य नृत्यन् मयूरः फुल्लकुसुमो बालवृक्ष इव विभाति ।',
        iast: 'mayūrā varṣāsu meghasya śabdaṁ śrutvā prahṛṣṭāḥ nṛtyanti | barhāṇi vistṛtya nṛtyan mayūraḥ phullakusumo bālavṛkṣa iva vibhāti |',
        padaccheda: { dev: 'मयूराः वर्षासु मेघस्य शब्दम् श्रुत्वा प्रहृष्टाः नृत्यन्ति बर्हाणि विस्तृत्य नृत्यन् मयूरः फुल्लकुसुमः बालवृक्षः इव विभाति', iast: 'mayūrāḥ varṣāsu meghasya śabdam śrutvā prahṛṣṭāḥ nṛtyanti barhāṇi vistṛtya nṛtyan mayūraḥ phullakusumaḥ bālavṛkṣaḥ iva vibhāti' },
        anvaya: { dev: 'मयूराः वर्षासु मेघस्य शब्दं श्रुत्वा प्रहृष्टाः नृत्यन्ति । बर्हाणि विस्तृत्य नृत्यन् मयूरः फुल्लकुसुमः बालवृक्षः इव विभाति ।', iast: 'mayūrāḥ varṣāsu meghasya śabdaṁ śrutvā prahṛṣṭāḥ nṛtyanti | barhāṇi vistṛtya nṛtyan mayūraḥ phullakusumaḥ bālavṛkṣaḥ iva vibhāti |' },
        literal_meaning: {
          en: 'In the rainy season, peacocks hear the thunder of the clouds and dance with great joy. Spreading out its plumes and dancing, a peacock shines like a young tree in full bloom.',
          dev: 'मयूराः वर्षाकाले मेघगर्जनम् आकर्ण्य अतिप्रसन्नाः सन्तः नृत्यं कुर्वन्ति । पिच्छानि प्रसार्य नृत्यन् मयूरः विकसितानि पुष्पाणि यस्य सः तरुणतरुः इव शोभते ।',
          hi: 'मोर वर्षा ऋतु में बादलों की गर्जना सुनकर अत्यंत प्रसन्न होकर नाचते हैं । पंख फैलाकर नाचता हुआ मोर खिले हुए फूलों वाले छोटे वृक्ष के समान सुशोभित होता है ।',
          kn: 'ನವಿಲುಗಳು ಮಳೆಗಾಲದಲ್ಲಿ ಮೋಡಗಳ ಗುಡುಗನ್ನು ಕೇಳಿ ಅತ್ಯಂತ ಹರ್ಷಿತವಾಗಿ ಕುಣಿಯುತ್ತವೆ. ಗರಿಗಳನ್ನು ಬಿಚ್ಚಿ ಕುಣಿಯುವ ನವಿಲು, ಹೂವುಗಳಿಂದ ಅರಳಿ ನಿಂತ ಚಿಕ್ಕ ಮರದಂತೆ ಶೋಭಿಸುತ್ತದೆ.',
        },
        words: [
          { dev: 'मेघस्य', iast: 'meghasya', category: 'subanta', stem_or_dhatu: { en: 'मेघ (m.) — rain-cloud', kn: 'ಮೇಘ (ಪುಂ.) — ಮೋಡ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'षष्ठी (6th · Gen)', vacana: 'एकवचनम् (Sg)', artha: { en: 'of the cloud', dev: 'घनस्य', hi: 'बादल का', kn: 'ಮೋಡದ' }, context: { en: 'Hence the poetic synonym मेघनादानुलासी ("one who dances to cloud-thunder")!', kn: 'ಇದರಿಂದಲೇ ನವಿಲಿಗೆ ಮೇಘನಾದಾನುಲಾಸೀ ಎಂಬ ಹೆಸರು!' } },
          { dev: 'प्रहृष्टाः', iast: 'prahṛṣṭāḥ', category: 'subanta', subcategory: { en: 'Past Participle (Kta)', kn: 'ಭೂತಕೃದಂತ (ಕ್ತ)' }, upasarga: 'प्र', stem_or_dhatu: { en: 'हृष् + क्त — overjoyed / thrilled', kn: 'ಹೃಷ್ + ಕ್ತ — ಅತ್ಯಂತ ಸಂತೋಷಗೊಂಡ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'बहुवचनम् (Pl)', pratyaya: { en: 'क्त', kn: 'ಕ್ತ' }, artha: { en: 'overjoyed / delighted', dev: 'अतिप्रसन्नाः', hi: 'अत्यंत प्रसन्न', kn: 'ಅತ್ಯಂತ ಹರ್ಷಿತರಾಗಿ' }, context: { en: 'Agrees with मयूराः.', kn: 'ಮಯೂರಾಃ ವಿಶೇಷಣ.' } },
          { dev: 'नृत्यन्', iast: 'nṛtyan', category: 'subanta', subcategory: { en: 'Present Participle (Śatṛ)', kn: 'ವರ್ತಮಾನ ಕೃದಂತ (ಶತೃ)' }, stem_or_dhatu: { en: 'नृत् + शतृ — dancing', kn: 'ನೃತ್ + ಶತೃ — ಕುಣಿಯುತ್ತಿರುವ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', pratyaya: { en: 'शतृ', kn: 'ಶತೃ' }, artha: { en: 'dancing', dev: 'नर्तनं कुर्वन्', hi: 'नाचता हुआ', kn: 'ಕುಣಿಯುತ್ತಿರುವ' }, context: { en: 'Qualifies मयूरः (Masc Nom Sg).', kn: 'ಮಯೂರಃ ಕರ್ತೃವಿನ ವಿಶೇಷಣ.' } },
          { dev: 'फुल्लकुसुमः', iast: 'phullakusumaḥ', category: 'subanta', stem_or_dhatu: { en: 'फुल्लकुसुम (a.) — having blossomed flowers', kn: 'ಫುಲ್ಲಕುಸುಮ (ವಿ.) — ಅರಳಿದ ಹೂವುಗಳುಳ್ಳ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', samasa_ref: 'फुल्लकुसुमः', artha: { en: 'in full bloom (with opened flowers)', dev: 'विकसितपुष्पः', hi: 'खिले हुए फूलों वाला', kn: 'ಅರಳಿದ ಹೂವುಗಳಿಂದ ಕೂಡಿದ' }, context: { en: 'Bahuvrīhi qualifying बालवृक्षः.', kn: 'ಬಾಲವೃಕ್ಷಃ ಪದದ ಬಹುವ್ರೀಹಿ ವಿಶೇಷಣ.' } },
          { dev: 'बालवृक्षः', iast: 'bālavṛkṣaḥ', category: 'subanta', stem_or_dhatu: { en: 'बालवृक्ष (m.) — young tree / sapling', kn: 'ಬಾಲವೃಕ್ಷ (ಪುಂ.) — ಎಳೆಯ ಮರ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', samasa_ref: 'बालवृक्षः', artha: { en: 'young tree', dev: 'तरुणतरुः', hi: 'छोटा वृक्ष', kn: 'ಚಿಕ್ಕ ಮರ' }, context: { en: 'Visarga drops before vowel इ (बालवृक्ष इव).', kn: 'ಇವ ಮುಂದೆ ಅಃ ವಿಸರ್ಗ ಲೋಪವಾಗುತ್ತದೆ (ಬಾಲವೃಕ್ಷ ಇವ).' } },
          { dev: 'विभाति', iast: 'vibhāti', category: 'tinganta', upasarga: 'वि', stem_or_dhatu: { en: 'भा (2P) — to shine / appear splendid', kn: 'ಭಾ (೨ಪ) — ಶೋಭಿಸು / ಹೊಳೆ' }, gana: { en: '2nd (Adādi)', kn: '೨ನೇ (ಅದಾದಿ)' }, lakara: { en: 'लट् (Present)', kn: 'ಲಟ್ (ವರ್ತಮಾನಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'एकवचनम् (Sg)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'shines / looks splendid', dev: 'शोभते', hi: 'सुशोभित होता है', kn: 'ಶೋಭಿಸುತ್ತದೆ' }, context: { en: '2nd-class verb (no thematic vowel): वि + भा + ति.', kn: 'ಅದಾದಿ ಗಣದ ಕ್ರಿಯೆ: ವಿ + ಭಾ + ತಿ.' } },
        ],
        sandhis: [
          { joined_dev: 'बालवृक्ष इव', joined_iast: 'bālavṛkṣa iva', split_dev: 'बालवृक्षः + इव', split_iast: 'bālavṛkṣaḥ + iva', group: 'विसर्गसन्धिः (Visarga)', type: { en: 'Visarga-lopa (अः + non-a vowel → अ)', kn: 'ವಿಸರ್ಗ ಲೋಪ ಸಂಧಿ' }, sutra: { en: 'भोभगोअघोअपूर्वस्य योऽशि + लोपः शाकल्यस्य', kn: 'ಲೋಪಃ ಶಾಕಲ್ಯಸ್ಯ' }, rule: { en: 'Visarga after अ before any vowel other than अ drops, leaving hiatus.', kn: 'ಅ ಬಿಟ್ಟು ಬೇರೆ ಸ್ವರದ ಮುಂದೆ ಅಃ ವಿಸರ್ಗ ಲೋಪವಾಗುತ್ತದೆ.' } },
        ],
        samasas: [
          { compound_dev: 'फुल्लकुसुमः', compound_iast: 'phullakusumaḥ', vigraha_dev: 'फुल्लानि कुसुमानि यस्य सः', vigraha_iast: 'phullāni kusumāni yasya saḥ', type: { en: 'Bahuvrīhi', kn: 'ಬಹುವ್ರೀಹಿ ಸಮಾಸ' }, meaning: { en: 'having opened blossoms (in full bloom)', kn: 'ಅರಳಿದ ಹೂವುಗಳುಳ್ಳ' } },
          { compound_dev: 'बालवृक्षः', compound_iast: 'bālavṛkṣaḥ', vigraha_dev: 'बालः च असौ वृक्षः च', vigraha_iast: 'bālaḥ ca asau vṛkṣaḥ ca', type: { en: 'Karmadhāraya', kn: 'ಕರ್ಮಧಾರಯ' }, meaning: { en: 'a young tree', kn: 'ಎಳೆಯ ಮರ' } },
        ],
        highlights: [
          { en: 'Poetic simile (उपमा): a dancing peacock compared to a young tree bursting with blossoms (फुल्लकुसुमो बालवृक्ष इव)!', kn: 'ಸುಂದರ ಉಪಮೆ: ಗರಿಬಿಚ್ಚಿ ಕುಣಿಯುವ ನವಿಲು ಹೂವುಗಳಿಂದ ಅರಳಿದ ಎಳೆಯ ಮರದಂತೆ ಶೋಭಿಸುತ್ತದೆ!' },
        ],
      },
      {
        key: '13.5',
        para: 3,
        dev: 'तस्य केकारवस्तु काकस्वरवत् परुषः । अथापि तस्य रूपमतीव मनोहरम् । अतो मयूरान् गृहीत्वा धनिनो जनाः पुष्पोद्यानेषु संरक्षन्ति ॥',
        iast: 'tasya kekāravas tu kākasvaravat paruṣaḥ | athāpi tasya rūpam atīva manoharam | ato mayūrān gṛhītvā dhanino janāḥ puṣpodyāneṣu saṁrakṣanti ||',
        padaccheda: { dev: 'तस्य केकारवः तु काकस्वरवत् परुषः अथापि तस्य रूपम् अतीव मनोहरम् अतः मयूरान् गृहीत्वा धनिनः जनाः पुष्पोद्यानेषु संरक्षन्ति', iast: 'tasya kekāravaḥ tu kākasvaravat paruṣaḥ athāpi tasya rūpam atīva manoharam ataḥ mayūrān gṛhītvā dhaninaḥ janāḥ puṣpodyāneṣu saṁrakṣanti' },
        anvaya: { dev: 'तस्य केकारवः तु काकस्वरवत् परुषः [अस्ति] । अथापि तस्य रूपम् अतीव मनोहरम् [अस्ति] । अतः धनिनः जनाः मयूरान् गृहीत्वा पुष्पोद्यानेषु संरक्षन्ति ।', iast: 'tasya kekāravaḥ tu kākasvaravat paruṣaḥ [asti] | athāpi tasya rūpam atīva manoharam [asti] | ataḥ dhaninaḥ janāḥ mayūrān gṛhītvā puṣpodyāneṣu saṁrakṣanti |' },
        literal_meaning: {
          en: 'Its cry (kekā-call), however, is harsh like the voice of a crow. Even so, its appearance is exceedingly charming. Therefore, wealthy people catch/keep peacocks and nurture them in their flower-gardens.',
          dev: 'तस्य केकाध्वनिः तु वायसस्वरः इव कठोरः । तथापि तस्य आकारः अत्यन्तं सुन्दरः । तस्मात् श्रीमन्तः जनाः मयूरान् आनीय स्वपुष्पवाटिकासु पालयन्ति ।',
          hi: 'उसकी केका-ध्वनि तो कौए के स्वर के समान कर्कश होती है । फिर भी उसका रूप अत्यंत मनोहारी होता है । इसलिए धनी लोग मोरों को लाकर अपने पुष्पोद्यानों में पालते हैं ।',
          kn: 'ಅದರ ಕೇಕಾರವ (ಕೂಗು) ಮಾತ್ರ ಕಾಗೆಯ ಧ್ವನಿಯಂತೆ ಕರ್ಕಶವಾಗಿರುತ್ತದೆ. ಆದರೂ ಅದರ ರೂಪ ಅತ್ಯಂತ ಮನೋಹರವಾಗಿದೆ. ಆದ್ದರಿಂದ ಶ್ರೀಮಂತರು ನವಿಲುಗಳನ್ನು ತಂದು ತಮ್ಮ ಹೂದೋಟಗಳಲ್ಲಿ ಸಾಕುತ್ತಾರೆ.',
        },
        words: [
          { dev: 'केकारवः', iast: 'kekāravaḥ', category: 'subanta', stem_or_dhatu: { en: 'केकारव (m.) — cry of a peacock', kn: 'ಕೇಕಾರವ (ಪುಂ.) — ನವಿಲಿನ ಕೂಗು' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', samasa_ref: 'केकारवः', artha: { en: 'peacock\'s cry', dev: 'मयूरध्वनिः', hi: 'मोर की आवाज़ (केका)', kn: 'ನವಿಲಿನ ಕೂಗು' }, context: { en: 'केका is the specific Sanskrit word for a peacock\'s call (hence peacock = केकी!).', kn: 'ಕೇಕಾ ಎಂದರೆ ನವಿಲಿನ ಕೂಗು (ಆದ್ದರಿಂದಲೇ ನವಿಲಿಗೆ ಕೇಕೀ ಎಂದು ಹೆಸರು!).' } },
          { dev: 'काकस्वरवत्', iast: 'kākasvaravat', category: 'avyaya', pratyaya: { en: 'वति (-वत् = इव "like")', kn: 'ವತಿ (-ವತ್ = ಇವ "ಹಾಗೆ")' }, artha: { en: 'like the voice of a crow', dev: 'काकस्वरः इव', hi: 'कौए के स्वर के समान', kn: 'ಕಾಗೆಯ ಧ್ವನಿಯಂತೆ' }, context: { en: 'Featured in Lesson 13 Grammar Note (4): काकस्वरः इव = काकस्वरवत्!', kn: 'ಪಾಠ ೧೩ ವ್ಯಾಕರಣ (೪): ಕಾಕಸ್ವರಃ ಇವ = ಕಾಕಸ್ವರವತ್!' } },
          { dev: 'परुषः', iast: 'paruṣaḥ', category: 'subanta', stem_or_dhatu: { en: 'परुष (a.) — harsh / rough', kn: 'ಪರುಷ (ವಿ.) — ಕರ್ಕಶ / ಕಠೋರ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', artha: { en: 'harsh / grating', dev: 'कठोरः / कर्कशः', hi: 'कर्कश / कठोर', kn: 'ಕರ್ಕಶವಾದ' }, context: { en: 'Agrees with Masc Sg केकारवः.', kn: 'ಕೇಕಾರವಃ ವಿಶೇಷಣ.' } },
          { dev: 'अतीव', iast: 'atīva', category: 'avyaya', artha: { en: 'exceedingly / very much', dev: 'अत्यन्तम्', hi: 'अत्यंत / बहुत', kn: 'ಅತ್ಯಂತ' }, context: { en: 'अति + इव = अतीव (Savarṇa-dīrgha इ + इ → ई — Lesson 13 Sandhi!).', kn: 'ಅತಿ + ಇವ = ಅತೀವ (ಸವರ್ಣದೀರ್ಘ ಸಂಧಿ!).' } },
          { dev: 'मनोहरम्', iast: 'manoharam', category: 'subanta', stem_or_dhatu: { en: 'मनोहर (a.) — captivating the mind', kn: 'ಮನೋಹರ (ವಿ.) — ಮನಸ್ಸನ್ನು ಸೆಳೆಯುವ' }, linga: 'नपुंसकलिङ्गम् (Neut)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', samasa_ref: 'मनोहरम्', artha: { en: 'captivating / enchanting', dev: 'अतिसुन्दरम्', hi: 'मनोहारी / सुंदर', kn: 'ಮನೋಹರವಾದ' }, context: { en: 'Upapada Tatpuruṣa: मनः हरति इति मनोहरम्.', kn: 'ಉಪಪದ ತತ್ಪುರುಷ: ಮನಃ ಹರತಿ ಇತಿ ಮನೋಹರಮ್.' } },
          { dev: 'गृहीत्वा', iast: 'gṛhītvā', category: 'avyaya', subcategory: { en: 'Ktvānta Gerund', kn: 'ಕ್ತ್ವಾಂತ ಅವ್ಯಯ' }, stem_or_dhatu: { en: 'ग्रह् + क्त्वा — having taken / kept', kn: 'ಗ್ರಹ್ + ಕ್ತ್ವಾ — ಹಿಡಿದು / ತಂದು' }, pratyaya: { en: 'क्त्वा (samprasāraṇa + दीर्घ ई)', kn: 'ಕ್ತ್ವಾ' }, artha: { en: 'having acquired / taken', dev: 'आदाय', hi: 'लेकर', kn: 'ತಂದು / ಹಿಡಿದು' }, context: { en: 'Note samprasāraṇa (र → ऋ) and long ई in ग्रह् + क्त्वा = गृहीत्वा (Pāṇ. 7.2.37)!', kn: 'ಗ್ರಹ್ + ಕ್ತ್ವಾ = ಗೃಹೀತ್ವಾ (ದೀರ್ಘ ಈಕಾರ!).' } },
          { dev: 'धनिनः', iast: 'dhaninaḥ', category: 'subanta', stem_or_dhatu: { en: 'धनिन् (a. m.) ← धन + इनि — wealthy', kn: 'ಧನಿನ್ (ವಿ. ಪುಂ.) — ಶ್ರೀಮಂತ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'बहुवचनम् (Pl)', pratyaya: { en: 'इनि (possessive Taddhita)', kn: 'ಇನಿ' }, artha: { en: 'wealthy / rich', dev: 'श्रीमन्तः', hi: 'धनी', kn: 'ಶ್ರೀಮಂತರಾದ' }, context: { en: 'इन-stem Masc Nom Pl (धनी, धनिनौ, धनिनः) agreeing with जनाः.', kn: 'ನಕಾರಾಂತ ಪುಂಲಿಂಗ ಬಹುವಚನ (ಧನೀ, ಧನಿನೌ, ಧನಿನಃ).' } },
          { dev: 'संरक्षन्ति', iast: 'saṁrakṣanti', category: 'tinganta', upasarga: 'सम्', stem_or_dhatu: { en: 'रक्ष् (1P) — to keep / protect / nurture', kn: 'ರಕ್ಷ್ (೧ಪ) — ಸಾಕು / ರಕ್ಷಿಸು' }, gana: { en: '1st (Bhvādi)', kn: '೧ನೇ (ಭ್ವಾದಿ)' }, lakara: { en: 'लट् (Present)', kn: 'ಲಟ್ (ವರ್ತಮಾನಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'बहुवचनम् (Pl)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'keep / nurture / protect', dev: 'पालयन्ति', hi: 'पालते हैं / रक्षा करते हैं', kn: 'ಸಾಕುತ್ತಾರೆ / ರಕ್ಷಿಸುತ್ತಾರೆ' }, context: { en: '3rd plural agreeing with धनिनो जनाः.', kn: 'ಧನಿನೋ ಜನಾಃ ಕರ್ತೃವಿಗೆ ಪ್ರಥಮ ಪುರುಷ ಬಹುವಚನ.' } },
        ],
        sandhis: [
          { joined_dev: 'अतीव', joined_iast: 'atīva', split_dev: 'अति + इव', split_iast: 'ati + iva', group: 'स्वरसन्धिः (Vowel)', type: { en: 'Savarṇa-dīrgha Sandhi (इ + इ → ई)', kn: 'ಸವರ್ಣದೀರ್ಘ ಸಂಧಿ' }, sutra: { en: 'अकः सवर्णे दीर्घः (6.1.101)', kn: 'ಅಕಃ ಸವರ್ಣೇ ದೀರ್ಘಃ' }, rule: { en: 'Featured in Lesson 13 Grammar Note (2): इ + इ → ई.', kn: 'ಪಾಠ ೧೩ ವ್ಯಾಕರಣ (೨): ಇ + ಇ → ಈ.' } },
          { joined_dev: 'पुष्पोद्यानेषु', joined_iast: 'puṣpodyāneṣu', split_dev: 'पुष्प + उद्यानेषु', split_iast: 'puṣpa + udyāneṣu', group: 'स्वरसन्धिः (Vowel)', type: { en: 'Guṇa Sandhi (अ + उ → ओ)', kn: 'ಗುಣ ಸ್ವರಸಂಧಿ' }, sutra: { en: 'आद्गुणः (6.1.87)', kn: 'ಆದ್ಗುಣಃ' }, rule: { en: 'अ + उ → ओ.', kn: 'ಅ + ಉ → ಓ.' } },
        ],
        samasas: [
          { compound_dev: 'केकारवः', compound_iast: 'kekāravaḥ', vigraha_dev: 'केकायाः रवः', vigraha_iast: 'kekāyāḥ ravaḥ', type: { en: 'Ṣaṣṭhī Tatpuruṣa', kn: 'ಷಷ್ಠೀ ತತ್ಪುರುಷ' }, meaning: { en: 'the cry of a peacock', kn: 'ನವಿಲಿನ ಕೂಗು' } },
          { compound_dev: 'मनोहरम्', compound_iast: 'manoharam', vigraha_dev: 'मनः हरति इति', vigraha_iast: 'manaḥ harati iti', type: { en: 'Upapada Tatpuruṣa', kn: 'ಉಪಪದ ತತ್ಪುರುಷ' }, meaning: { en: 'captivating the mind', kn: 'ಮನಸ್ಸನ್ನು ಸೆಳೆಯುವ' } },
          { compound_dev: 'पुष्पोद्यानेषु', compound_iast: 'puṣpodyāneṣu', vigraha_dev: 'पुष्पाणाम् उद्यानानि, तेषु', vigraha_iast: 'puṣpāṇām udyānāni, teṣu', type: { en: 'Ṣaṣṭhī Tatpuruṣa', kn: 'ಷಷ್ಠೀ ತತ್ಪುರುಷ' }, meaning: { en: 'in flower-gardens', kn: 'ಹೂದೋಟಗಳಲ್ಲಿ' } },
        ],
        highlights: [
          { en: 'Watch the -वत् suffix (Exercise 4): काकस्वरः इव = काकस्वरवत् ("like a crow\'s voice") — super concise and indeclinable!', kn: 'ಅಭ್ಯಾಸ ೪ ರ ವಿಶೇಷ: ಕಾಕಸ್ವರಃ ಇವ = ಕಾಕಸ್ವರವತ್!' },
        ],
      },
    ],
    questions: [
      { q: '१. इदं कीदृशमुद्यानम् ?', a: 'इदं किमपि रमणीयमुद्यानम् ।', en: 'What kind of garden is this? — A wonderfully lovely garden.' },
      { q: '२. तत्र के के वर्तन्ते ?', a: 'तत्र द्वौ मयूरौ एका मयूरी तरवो लताः प्राकारश्च वर्तन्ते ।', en: 'Who/what are there? — Two peacocks, one peahen, trees, creepers, and a wall.' },
      { q: '३. मयूरौ किं कुरुतः ?', a: 'एको मयूरः पिच्छानि विस्तृत्य नृत्यति; अपरः पिच्छानि संवृत्य प्राकारस्योपरि तिष्ठति ।', en: 'What are the two peacocks doing? — One dances with tail spread; the other perches on the wall with tail folded.' },
      { q: '४. प्राकारे कौ तिष्ठतः ?', a: 'प्राकारे अपरः मयूरः मयूरी च तिष्ठतः ।', en: 'Which two are standing on the wall? — The second peacock and the peahen.' },
      { q: '५. मयूराणां पिच्छैः कः उपयोगः ?', a: 'मयूराणां पिच्छैः व्यजनानि क्रियन्ते; केचित् तानि भूषणत्वेन धरन्ति ।', en: 'What is the use of peacock feathers? — Fans are made of them, and some wear them as ornaments.' },
      { q: '६. मयूराः कदा नृत्यन्ति ?', a: 'मयूराः वर्षासु मेघस्य शब्दं श्रुत्वा प्रहृष्टाः नृत्यन्ति ।', en: 'When do peacocks dance? — In the rainy season, upon hearing thunder.' },
      { q: '७. कः फुल्लकुसुमो बालवृक्ष इव विभाति ?', a: 'बर्हाणि विस्तृत्य नृत्यन् मयूरः फुल्लकुसुमो बालवृक्ष इव विभाति ।', en: 'Who shines like a flowering young tree? — The peacock dancing with its feathers spread.' },
      { q: '८. केकारवः कीदृशः ?', a: 'केकारवः काकस्वरवत् परुषः ।', en: 'What is the peacock\'s cry like? — Harsh like a crow\'s voice.' },
      { q: '९. कुतः जनाः मयूरान् गृह्णन्ति ?', a: 'मयूरस्य रूपम् अतीव मनोहरम्, अतः धनिनो जनाः मयूरान् गृहीत्वा पुष्पोद्यानेषु संरक्षन्ति ।', en: 'Why do people keep peacocks? — Because their appearance is exceedingly charming.' },
    ],
    grammarNotes: [
      {
        title: { en: '2–3) Savarṇa-dīrgha Sandhi & Practice (सवर्णदीर्घसन्धिः)', dev: '२–३) सवर्णदीर्घसन्धिः अभ्यासश्च', hi: '२–३) सवर्णदीर्घ संधि और अभ्यास', kn: '೨–೩) ಸವರ್ಣದೀರ್ಘ ಸಂಧಿ ಮತ್ತು ಅಭ್ಯಾಸ' },
        explanation: {
          en: 'When two homogeneous vowels (अ/आ + अ/आ, इ/ई + इ/ई, उ/ऊ + उ/ऊ, ऋ/ॠ + ऋ/ॠ) meet, both coalesce into a single long vowel of the same class (अकः सवर्णे दीर्घः 6.1.101).',
          dev: 'अत्र द्वयोः सवर्णयोः स्वरयोः स्थाने तत्सदृशः दीर्घः भवति — उदाहरणानि अभ्यासश्च:',
          hi: 'दो समान स्वरों (अ/आ, इ/ई, उ/ऊ, ऋ) के मिलने पर दोनों का एक दीर्घ स्वर हो जाता है —',
          kn: 'ಎರಡು ಸವರ್ಣ ಸ್ವರಗಳು ಸೇರಿದಾಗ ಅವೆರಡರ ಸ್ಥಾನದಲ್ಲಿ ಅದೇ ಜಾತಿಯ ದೀರ್ಘ ಸ್ವರ ಬರುತ್ತದೆ —',
        },
        examples: [
          { left: 'जगाम + असौ', right: 'जगामासौ (अ + अ → आ)' },
          { left: 'इति + ईरयति', right: 'इतीरयति (इ + ई → ई)' },
          { left: 'गुरु + उपदेशः', right: 'गुरूपदेशः (उ + उ → ऊ)' },
          { left: '१) अत्र + आसीत्', right: 'अत्रासीत् (अ + आ → आ)' },
          { left: '२) गच्छति + इव', right: 'गच्छतीव (इ + इ → ई)' },
          { left: '३) वधू + उद्वाहः', right: 'वधूद्वाहः (ऊ + उ → ऊ)' },
        ],
      },
      {
        title: { en: '4) Similitude Suffix -वत् Vigraha (विग्रहवाक्यम्)', dev: '४) विग्रहवाक्यम् (-वत् प्रत्ययः)', hi: '४) «वत्» प्रत्यय का विग्रहवाक्य', kn: '೪) «ವತ್» ಪ್ರತ್ಯಯದ ವಿಗ್ರಹವಾಕ್ಯ' },
        explanation: {
          en: 'The indeclinable Taddhita suffix -वत् (वति) means "like / resembling" (इव). Solve each given -वत् word back into its इव phrase:',
          dev: '«इव» अर्थे वति-प्रत्ययः (वत्) प्रयुज्यते — यथा काकस्वरः इव = काकस्वरवत् । अधोनिर्दिष्टानां विग्रहवाक्यानि:',
          hi: '«इव» (के समान) के अर्थ में «वत्» प्रत्यय जुड़ता है —',
          kn: '«ಇವ» (ಹಾಗೆ) ಎಂಬ ಅರ್ಥದಲ್ಲಿ «ವತ್» ಪ್ರತ್ಯಯ ಸೇರುತ್ತದೆ —',
        },
        examples: [
          { left: 'काकस्वरवत् (उदाहरणम्)', right: 'काकस्वरः इव (like a crow\'s voice)' },
          { left: 'खगवत्', right: 'खगः इव (like a bird)' },
          { left: 'तरुवत्', right: 'तरुः इव (like a tree)' },
          { left: 'हीरवत्', right: 'हीरः इव (like a diamond)' },
          { left: 'तद्वत्', right: 'तत् इव (like that / likewise)' },
        ],
      },
      {
        title: { en: '5) Fill in with Proper Adjective Forms (निर्दिष्टैः विशेषणशब्दैः पूरयत)', dev: '५) निर्दिष्टैः विशेषणशब्दैः वाक्यानि पूरयत', hi: '५) उचित विशेषण रूपों से वाक्य पूर्ण करें', kn: '೫) ಸೂಕ್ತ ವಿಶೇಷಣ ರೂಪಗಳಿಂದ ವಾಕ್ಯಗಳನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ' },
        explanation: {
          en: 'Decline each bracketed adjective to match its noun in Gender, Number, and Case:',
          dev: 'कोष्ठकस्थविशेषणानां विशेष्यानुगुणम् उचितं रूपं योजयत —',
          hi: 'कोष्ठक में दिए गए विशेषणों को संज्ञा के लिंग, वचन व विभक्ति के अनुसार भरें —',
          kn: 'ಆವರಣದಲ್ಲಿರುವ ವಿಶೇಷಣಗಳನ್ನು ವಿಶೇಷ್ಯದ ಲಿಂಗ-ವಚನ-ವಿಭಕ್ತಿಗಳಿಗೆ ತಕ್ಕಂತೆ ಬರೆಯಿರಿ —',
        },
        examples: [
          { left: '१) — (पानयोग्य) इमा आपः ।', right: 'पानयोग्याः इमा आपः । (आपः = Fem Nom Pl)' },
          { left: '२) केकारवः काकस्वरवत् — (कठोर) ।', right: 'केकारवः काकस्वरवत् कठोरः । (केकारवः = Masc Nom Sg)' },
          { left: '३) बर्हैः — (रमणीय) व्यजनानि क्रियन्ते ।', right: 'बर्हैः रमणीयानि व्यजनानि क्रियन्ते । (व्यजनानि = Neut Nom Pl)' },
          { left: '४) — (महत्) जनानां पन्थानमनुसर ।', right: 'महतां जनानां पन्थानमनुसर । (जनानाम् = Masc Gen Pl)' },
        ],
      },
    ],
    synonyms: [
      {
        head: 'मयूरः (९ · Peacock)',
        en: '9 Synonyms of Peacock (Amarakośa)',
        verse: 'मयूरो बर्हिणो बर्ही नीलकण्ठो भुजङ्गभुक् ।\nशिखावलः शिखी केकी मेघनादानुलास्यपि ॥',
        list: ['मयूरः', 'बर्हिणः', 'बर्ही', 'नीलकण्ठः', 'भुजङ्गभुक्', 'शिखावलः', 'शिखी', 'केकी', 'मेघनादानुलासी'],
      },
      {
        head: 'शिखा (३ · Crest/Tuft)',
        en: 'Synonyms of Crest / Peacock\'s Tuft',
        verse: 'शिखा चूडा शिखण्डस्तु ॥',
        list: ['शिखा', 'चूडा', 'शिखण्डः'],
      },
      {
        head: 'पिच्छम् (२ · Peacock Tail)',
        en: '2 Neuter Synonyms of Peacock Plumage',
        verse: 'पिच्छबर्हे नपुंसके ॥',
        list: ['पिच्छम् (n.)', 'बर्हम् (n.)'],
      },
    ],
    glossary: [
      { dev: 'उद्यान', pos: 'n.', en: 'a garden, park', hi: 'उद्यान, बाग', kn: 'ಉದ್ಯಾನ, ತೋಟ' },
      { dev: 'प्राकार', pos: 'm.', en: 'wall, enclosure', hi: 'दीवार, चहारदीवारी', kn: 'ಗೋಡೆ, ಪ್ರಾಕಾರ' },
      { dev: 'पिच्छम् / बर्हम्', pos: 'n.', en: 'tail of a peacock', hi: 'मोर की पूँछ / पंख', kn: 'ನವಿಲುಗರಿ / ಪುಚ್ಛ' },
      { dev: 'विस्तृत्य', pos: 'in.', en: 'having expanded / spread out', hi: 'फैलाकर', kn: 'ಬಿಚ್ಚಿ / ಹರಡಿ' },
      { dev: 'संवृत्य', pos: 'in.', en: 'having closed / folded', hi: 'समेटकर', kn: 'ಮಡಚಿ / ಮುಚ್ಚಿ' },
      { dev: 'व्यजन', pos: 'n.', en: 'fan', hi: 'पंखा', kn: 'ಬೀಸಣಿಗೆ' },
      { dev: 'फुल्ल', pos: 'a.', en: 'blown, opened, blossomed', hi: 'खिला हुआ', kn: 'ಅರಳಿದ' },
    ],
  };
})();
