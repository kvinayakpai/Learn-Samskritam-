/* data/lesson_03.js — Lesson 3: गोदोहः (Book pp. 8–10, PDF pp. 12–14) */
(function () {
  'use strict';
  window.PRATHAMADARSA_LESSONS = window.PRATHAMADARSA_LESSONS || {};

  window.PRATHAMADARSA_LESSONS[3] = {
    id: 3,
    bookPages: '8–10',
    pdfPages: '12–14',
    kind: 'prose',
    illustration: 'assets/lesson_03.png',
    illustrationCaption: {
      en: 'Milking the cow with calf nearby and a mother waiting with her child (Book p. 8)',
      dev: 'गोदोहः — वत्सः, गोपालः, बालकेन सह स्थिता नारी च (पृष्ठम् ८)',
      hi: 'गोदोहन का दृश्य — बछड़ा, ग्वाला और बालक के साथ खड़ी स्त्री (पृष्ठ ८)',
      kn: 'ಗೋದೋಹನದ ದೃಶ್ಯ — ಕರು, ಗೋಪಾಲಕ ಮತ್ತು ಮಗುವಿನೊಂದಿಗೆ ನಿಂತಿರುವ ತಾಯಿ (ಪುಟ ೮)',
    },
    title: {
      dev: 'गोदोहः',
      iast: 'Godohaḥ',
      en: 'Milking the Cow',
      hi: 'गोदोहन',
      kn: 'ಗೋದೋಹನ',
    },
    summary: {
      en: 'Depicts daily pastoral life — milking the cow, the transformation of milk into curd, butter, and ghee, and the reverence for Go-mātā from the Mahābhārata. Introduces double-object verbs (दोग्धि), Passive Voice (कर्मणि य-प्रत्ययः: गृह्यते, उपयुज्यन्ते), and Ākārāt-para Visarga-lopa Sandhi.',
      dev: 'गोदोहनं, गोक्षीरस्य दधिनवनीतघृतपरिणामं, महाभारतवचनं च वर्णयन् अयं तृतीयः पाठः द्विकर्मकधातुं (दुह्), कर्मणि प्रयोगं (य-प्रत्ययः), आकारात् परं विसर्गलोपं च शिक्षयति ।',
      hi: 'गोदोहन, दूध से दही-मक्खन-घी बनने की प्रक्रिया और महाभारत में गोमाता की महिमा । द्विकर्मक क्रिया (दोग्धि), कर्मवाच्य (य प्रत्यय) और आकारांत विसर्ग लोप का अभ्यास ।',
      kn: 'ಗೋದೋಹನ, ಹಾಲಿನಿಂದ ಮೊಸರು-ಬೆಣ್ಣೆ-ತುಪ್ಪ ಆಗುವ ಬಗೆ ಮತ್ತು ಮಹಾಭಾರತದ ಗೋಮಹಿಮೆ. ದ್ವಿಕರ್ಮಕ ಕ್ರಿಯಾಪದ (ದೋಗ್ಧಿ), ಕರ್ಮಣಿ ಪ್ರಯೋಗ ಮತ್ತು ಆಕಾರದ ನಂತರದ ವಿಸರ್ಗಲೋಪವನ್ನು ಕಲಿಸುತ್ತದೆ.',
    },
    sentences: [
      {
        key: '3.1',
        para: 1,
        dev: 'इह गोपालः गां पयो दोग्धि । इयं पीवरा गौः । अस्य गोपालस्य तनयः प्रत्यहं प्रभाते दोहात् परमिमं गां प्रचारभूमिं नयति सायं च प्रत्यानयति ।',
        iast: 'iha gopālaḥ gāṁ payo dogdhi | iyaṁ pīvarā gauḥ | asya gopālasya tanayaḥ pratyahaṁ prabhāte dohāt param imāṁ gāṁ pracārabhūmiṁ nayati sāyaṁ ca pratyānayati |',
        padaccheda: { dev: 'इह गोपालः गाम् पयः दोग्धि इयम् पीवरा गौः अस्य गोपालस्य तनयः प्रत्यहम् प्रभाते दोहात् परम् इमाम् गाम् प्रचारभूमिम् नयति सायम् च प्रत्यानयति', iast: 'iha gopālaḥ gām payaḥ dogdhi iyam pīvarā gauḥ asya gopālasya tanayaḥ pratyaham prabhāte dohāt param imām gām pracārabhūmim nayati sāyam ca pratyānayati' },
        anvaya: { dev: 'इह गोपालः गां पयः दोग्धि । इयं पीवरा गौः [अस्ति] । अस्य गोपालस्य तनयः प्रत्यहं प्रभाते दोहात् परम् इमां गां प्रचारभूमिं नयति सायं च प्रत्यानयति ।', iast: 'iha gopālaḥ gāṁ payaḥ dogdhi | iyaṁ pīvarā gauḥ [asti] | asya gopālasya tanayaḥ pratyahaṁ prabhāte dohāt param imāṁ gāṁ pracārabhūmiṁ nayati sāyaṁ ca pratyānayati |' },
        literal_meaning: {
          en: 'Here the cowherd milks milk from the cow. This is a well-nourished cow. Every morning after milking, this cowherd\'s son leads this cow to the pasture and brings her back in the evening.',
          dev: 'अत्र गोपः गाम् (गोः सकाशात्) दुग्धं दोग्धि । एषा पुष्टा धेनुः । अस्य गोपस्य पुत्रः प्रतिदिनं प्रातः दोहनात् अनन्तरम् एतां धेनुं गोचारणभूमिं नयति सायंकाले च पुनः आनयति ।',
          hi: 'यहाँ ग्वाला गाय से दूध दुहता है । यह हृष्ट-पुष्ट गाय है । इस ग्वाले का पुत्र प्रतिदिन प्रातः दोहन के बाद इस गाय को चारागाह ले जाता है और शाम को वापस ले आता है ।',
          kn: 'ಇಲ್ಲಿ ಗೋಪಾಲನು ಹಸುವಿನಿಂದ ಹಾಲನ್ನು ಕರೆಯುತ್ತಾನೆ. ಇದು ಪುಷ್ಟವಾದ ಹಸು. ಈ ಗೋಪಾಲನ ಮಗನು ಪ್ರತಿದಿನ ಬೆಳಗ್ಗೆ ಹಾಲು ಕರೆದ ನಂತರ ಈ ಹಸುವನ್ನು ಮೇಯುವ ಭೂಮಿಗೆ ಕೊಂಡೊಯ್ದು ಸಂಜೆ ಹಿಂದಿರುಗಿ ಕರೆತರುತ್ತಾನೆ.',
        },
        words: [
          { dev: 'गोपालः', iast: 'gopālaḥ', category: 'subanta', stem_or_dhatu: { en: 'गोपाल (m.) — cowherd / milkman', kn: 'ಗೋಪಾಲ (ಪುಂ.) — ಗೋಪಾಲಕ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', samasa_ref: 'गोपालः', karaka: { en: 'Kartṛ (Subject)', kn: 'ಕರ್ತೃ' }, artha: { en: 'cowherd / milkman', dev: 'गोपः', hi: 'ग्वाला', kn: 'ಗೋಪಾಲಕನು' }, context: { en: 'गाः पालयति इति गोपालः (Upapada Tatpuruṣa).', kn: 'ಗಾಃ ಪಾಲಯತಿ ಇತಿ ಗೋಪಾಲಃ.' } },
          { dev: 'गाम्', iast: 'gām', category: 'subanta', stem_or_dhatu: { en: 'गो (f.) — cow', kn: 'ಗೋ (ಸ್ತ್ರೀ.) — ಹಸು' }, linga: 'स्त्रीलिङ्गम् (Fem)', vibhakti: 'द्वितीया (2nd · Acc)', vacana: 'एकवचनम् (Sg)', karaka: { en: 'Gauṇa-karma (Secondary Object of दोग्धि)', kn: 'ಗೌಣ ಕರ್ಮ (ದ್ವಿಕರ್ಮಕ)' }, artha: { en: 'the cow (from the cow)', dev: 'धेनुम्', hi: 'गाय से', kn: 'ಹಸುವಿನಿಂದ' }, context: { en: 'Famous Pāṇinian double-accusative rule (अकथितं च): दुह् takes TWO accusatives — गां पयो दोग्धि!', kn: 'ಪ್ರಸಿದ್ಧ ಪಾಣಿನೀಯ ದ್ವಿಕರ್ಮಕ ಉದಾಹರಣೆ: ಗಾಂ ಪಯೋ ದೋಗ್ಧಿ!' } },
          { dev: 'पयः', iast: 'payaḥ', category: 'subanta', stem_or_dhatu: { en: 'पयस् (n.) — milk', kn: 'ಪಯಸ್ (ನಪುಂ.) — ಹಾಲು' }, linga: 'नपुंसकलिङ्गम् (Neut)', vibhakti: 'द्वितीया (2nd · Acc)', vacana: 'एकवचनम् (Sg)', karaka: { en: 'Pradhāna-karma (Primary Object of दोग्धि)', kn: 'ಪ್ರಧಾನ ಕರ್ಮ' }, artha: { en: 'milk', dev: 'दुग्धम्', hi: 'दूध', kn: 'ಹಾಲನ್ನು' }, context: { en: 's-stem neuter (पयः, पयसी, पयांसि).', kn: 'ಸಕಾರಾಂತ ನಪುಂಸಕಲಿಂಗ.' } },
          { dev: 'दोग्धि', iast: 'dogdhi', category: 'tinganta', stem_or_dhatu: { en: 'दुह् (2U) — to milk', kn: 'ದುಹ್ (೨ಉ) — ಕರೆ' }, gana: { en: '2nd (Adādi)', kn: '೨ನೇ (ಅದಾದಿ)' }, lakara: { en: 'लट् (Present)', kn: 'ಲಟ್ (ವರ್ತಮಾನಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'एकवचनम् (Sg)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'milks', dev: 'दोहनं करोति', hi: 'दुहता है', kn: 'ಕರೆಯುತ್ತಾನೆ' }, context: { en: 'Classic 2nd-class verb: दुह् + ति → दोग्धि (its passive is दुह्यते, Lesson 3 Ex. 3!).', kn: 'ಅದಾದಿ ಗಣದ ಪ್ರಸಿದ್ಧ ಧಾತು: ದುಹ್ + ತಿ → ದೋಗ್ಧಿ (ಕರ್ಮಣಿ: ದುಹ್ಯತೇ!).' } },
          { dev: 'प्रत्यहम्', iast: 'pratyaham', category: 'avyaya', samasa_ref: 'प्रत्यहम्', artha: { en: 'every day / daily', dev: 'प्रतिदिनम्', hi: 'प्रतिदिन', kn: 'ಪ್ರತಿದಿನ' }, context: { en: 'Avyayībhāva compound: अहनि अहनि = प्रत्यहम्.', kn: 'ಅವ್ಯಯೀಭಾವ ಸಮಾಸ: ಅಹನಿ ಅಹನಿ.' } },
          { dev: 'नयति', iast: 'nayati', category: 'tinganta', stem_or_dhatu: { en: 'नी (1P) — to lead', kn: 'ನೀ (೧ಪ) — ಕೊಂಡೊಯ್ಯು' }, gana: { en: '1st (Bhvādi)', kn: '೧ನೇ (ಭ್ವಾದಿ)' }, lakara: { en: 'लट् (Present)', kn: 'ಲಟ್ (ವರ್ತಮಾನಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'एकवचनम् (Sg)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'leads / takes', dev: 'प्रापयति', hi: 'ले जाता है', kn: 'ಕೊಂಡೊಯ್ಯುತ್ತಾನೆ' }, context: { en: 'Note contrast with प्रत्यानयति (प्रति + आ + नी = brings back)!', kn: 'ನಯತಿ (ಕೊಂಡೊಯ್ಯುತ್ತಾನೆ) ↔ ಪ್ರತ್ಯಾನಯತಿ (ಹಿಂದೆ ಕರೆತರುತ್ತಾನೆ)!' } },
          { dev: 'प्रत्यानयति', iast: 'pratyānayati', category: 'tinganta', upasarga: 'प्रति + आ', stem_or_dhatu: { en: 'नी (1P) — to bring back', kn: 'ನೀ (೧ಪ) — ಹಿಂದಿರುಗಿ ಕರೆತರು' }, gana: { en: '1st (Bhvādi)', kn: '೧ನೇ (ಭ್ವಾದಿ)' }, lakara: { en: 'लट् (Present)', kn: 'ಲಟ್ (ವರ್ತಮಾನಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'एकवचनम् (Sg)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'brings back', dev: 'पुनः आनयति', hi: 'वापस लाता है', kn: 'ಹಿಂದಿರುಗಿ ಕರೆತರುತ್ತಾನೆ' }, context: { en: 'Two prefixes stacked: प्रति (back) + आ (toward) + नी (lead).', kn: 'ಎರಡು ಉಪಸರ್ಗಗಳ ಜೋಡಣೆ: ಪ್ರತಿ + ಆ + ನೀ.' } },
        ],
        sandhis: [
          { joined_dev: 'पयो दोग्धि', joined_iast: 'payo dogdhi', split_dev: 'पयः + दोग्धि', split_iast: 'payaḥ + dogdhi', group: 'विसर्गसन्धिः (Visarga)', type: { en: 'Visarga Utva (अः + voiced द् → ओ)', kn: 'ವಿಸರ್ಗ ಉತ್ವ ಸಂಧಿ' }, sutra: { en: 'हशि च (6.1.114)', kn: 'ಹಶಿ ಚ' }, rule: { en: 'पयः + दोग्धि = पयो दोग्धि.', kn: 'ಪಯಃ + ದೋಗ್ಧಿ = ಪಯೋ ದೋಗ್ಧಿ.' } },
          { joined_dev: 'परमिमाम्', joined_iast: 'param imām', split_dev: 'परम् + इमाम्', split_iast: 'param + imām', group: 'व्यञ्जनसन्धिः (Consonant)', type: { en: 'Varṇa-sammelana (म् + vowel joins directly)', kn: 'ವರ್ಣಸಮ್ಮೇಳನ' }, sutra: { en: 'मोऽनुस्वारः does NOT apply before vowels', kn: 'ಸ್ವರದ ಮುಂದೆ ಮ್ ಅನುಸ್ವಾರವಾಗುವುದಿಲ್ಲ' }, rule: { en: 'Featured in Lesson 3 Exercise (4): final म् combines directly with a following vowel.', kn: 'ಪಾಠ ೩ ಅಭ್ಯಾಸ (೪): ಸ್ವರದ ಮುಂದೆ ಪದಾಂತ ಮ್ ನೇರವಾಗಿ ಸೇರುತ್ತದೆ.' } },
        ],
        samasas: [
          { compound_dev: 'प्रत्यहम्', compound_iast: 'pratyaham', vigraha_dev: 'अहनि अहनि इति', vigraha_iast: 'ahani ahani iti', type: { en: 'Avyayībhāva (Indeclinable)', kn: 'ಅವ್ಯಯೀಭಾವ ಸಮಾಸ' }, meaning: { en: 'day by day / every day', kn: 'ಪ್ರತಿದಿನ' } },
          { compound_dev: 'प्रचारभूमिम्', compound_iast: 'pracārabhūmim', vigraha_dev: 'प्रचारस्य भूमिः, ताम्', vigraha_iast: 'pracārasya bhūmiḥ, tām', type: { en: 'Ṣaṣṭhī Tatpuruṣa', kn: 'ಷಷ್ಠೀ ತತ್ಪುರುಷ' }, meaning: { en: 'grazing ground / pasture', kn: 'ಮೇಯುವ ಭೂಮಿ' } },
        ],
        highlights: [
          { en: 'गां पयो दोग्धि is the single most famous example of a Dvikarmaka (double-accusative) verb in Pāṇinian grammar!', kn: '«ಗಾಂ ಪಯೋ ದೋಗ್ಧಿ» ಪಾಣಿನೀಯ ವ್ಯಾಕರಣದಲ್ಲಿ ದ್ವಿಕರ್ಮಕ ಧಾತುವಿನ ಅತ್ಯಂತ ಪ್ರಸಿದ್ಧ ಉದಾಹರಣೆ!' },
        ],
      },
      {
        key: '3.2',
        para: 2,
        dev: 'गोः समीपे तिष्ठति वत्सः । स प्रथमं गोः पयः किञ्चित् पिबति । अनन्तरं गोपो दोहनं करोति । स गोः पार्श्वे भूमावुपविश्य वामहस्तेन पात्रं गृहीत्वा दक्षिणहस्तेन दुग्धं दोग्धि । धेनोः क्षीरं मधुरं पथ्यं पुष्टिकरं च ॥',
        iast: 'goḥ samīpe tiṣṭhati vatsaḥ | sa prathamaṁ goḥ payaḥ kiñcit pibati | anantaraṁ gopo dohanaṁ karoti | sa goḥ pārśve bhūmāv upaviśya vāmahastena pātraṁ gṛhītvā dakṣiṇahastena dugdhaṁ dogdhi | dhenoḥ kṣīraṁ madhuraṁ pathyaṁ puṣṭikaraṁ ca ||',
        padaccheda: { dev: 'गोः समीपे तिष्ठति वत्सः सः प्रथमम् गोः पयः किञ्चित् पिबति अनन्तरम् गोपः दोहनम् करोति सः गोः पार्श्वे भूमौ उपविश्य वामहस्तेन पात्रम् गृहीत्वा दक्षिणहस्तेन दुग्धम् दोग्धि धेनोः क्षीरम् मधुरम् पथ्यम् पुष्टिकरम् च', iast: 'goḥ samīpe tiṣṭhati vatsaḥ saḥ prathamam goḥ payaḥ kiñcit pibati anantaram gopaḥ dohanam karoti saḥ goḥ pārśve bhūmau upaviśya vāmahastena pātram gṛhītvā dakṣiṇahastena dugdham dogdhi dhenoḥ kṣīram madhuram pathyam puṣṭikaram ca' },
        anvaya: { dev: 'वत्सः गोः समीपे तिष्ठति । सः प्रथमं गोः किञ्चित् पयः पिबति । अनन्तरं गोपः दोहनं करोति । सः गोः पार्श्वे भूमौ उपविश्य वामहस्तेन पात्रं गृहीत्वा दक्षिणहस्तेन दुग्धं दोग्धि । धेनोः क्षीरं मधुरं पथ्यं पुष्टिकरं च [भवति] ।', iast: 'vatsaḥ goḥ samīpe tiṣṭhati | saḥ prathamaṁ goḥ kiñcit payaḥ pibati | anantaraṁ gopaḥ dohanaṁ karoti | saḥ goḥ pārśve bhūmau upaviśya vāmahastena pātraṁ gṛhītvā dakṣiṇahastena dugdhaṁ dogdhi | dhenoḥ kṣīraṁ madhuraṁ pathyaṁ puṣṭikaraṁ ca [bhavati] |' },
        literal_meaning: {
          en: 'Near the cow stands the calf. First it drinks a little of the cow\'s milk. Afterwards the cowherd milks her. Sitting on the ground beside the cow, holding the vessel with his left hand, he milks the milk with his right hand. Cow\'s milk is sweet, wholesome, and nourishing.',
          dev: 'वत्सः धेनोः निकटे तिष्ठति । सः आदौ किञ्चित् क्षीरं पिबति । ततः गोपः दोहनं करोति । सः धेनोः पार्श्वे भूमौ उपविश्य सव्यहस्तेन पात्रं धृत्वा दक्षिणहस्तेन दुग्धं दोग्धि । गोक्षीरं स्वादु, हितकरं, पोषकं च भवति ।',
          hi: 'गाय के पास बछड़ा खड़ा है । वह पहले गाय का थोड़ा दूध पीता है । उसके बाद ग्वाला दोहन करता है । वह गाय के पास भूमि पर बैठकर, बाएँ हाथ से बर्तन पकड़कर, दाएँ हाथ से दूध दुहता है । गाय का दूध मीठा, पथ्य (हितकारी) और पौष्टिक होता है ।',
          kn: 'ಹಸುವಿನ ಹತ್ತಿರ ಕರು ನಿಂತಿದೆ. ಅದು ಮೊದಲು ಹಸುವಿನ ಸ್ವಲ್ಪ ಹಾಲನ್ನು ಕುಡಿಯುತ್ತದೆ. ನಂತರ ಗೋಪಾಲನು ಹಾಲು ಕರೆಯುತ್ತಾನೆ. ಅವನು ಹಸುವಿನ ಪಕ್ಕದಲ್ಲಿ ನೆಲದ ಮೇಲೆ ಕುಳಿತು, ಎಡಗೈಯಿಂದ ಪಾತ್ರೆಯನ್ನು ಹಿಡಿದು ಬಲಗೈಯಿಂದ ಹಾಲು ಕರೆಯುತ್ತಾನೆ. ಹಸುವಿನ ಹಾಲು ಸಿಹಿಯಾಗಿಯೂ ಪಥ್ಯವಾಗಿಯೂ ಪುಷ್ಟಿಕರವೂ ಆಗಿದೆ.',
        },
        words: [
          { dev: 'गोः', iast: 'goḥ', category: 'subanta', stem_or_dhatu: { en: 'गो (f.) — cow', kn: 'ಗೋ (ಸ್ತ್ರೀ.) — ಹಸು' }, linga: 'स्त्रीलिङ्गम् (Fem)', vibhakti: 'षष्ठी (6th · Gen)', vacana: 'एकवचनम् (Sg)', artha: { en: 'of the cow', dev: 'धेनोः', hi: 'गाय के', kn: 'ಹಸುವಿನ' }, context: { en: 'Genitive singular of गो (गौः, गावौ, गावः; षष्ठी: गोः).', kn: 'ಗೋ ಶಬ್ದದ ಷಷ್ಠೀ ಏಕವಚನ.' } },
          { dev: 'तिष्ठति', iast: 'tiṣṭhati', category: 'tinganta', stem_or_dhatu: { en: 'स्था (1P) — to stand', kn: 'ಸ್ಥಾ (೧ಪ) — ನಿಲ್ಲು' }, gana: { en: '1st (Bhvādi)', kn: '೧ನೇ (ಭ್ವಾದಿ)' }, lakara: { en: 'लट् (Present)', kn: 'ಲಟ್ (ವರ್ತಮಾನಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'एकवचनम् (Sg)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'stands', dev: 'स्थितोऽस्ति', hi: 'खड़ा है', kn: 'ನಿಂತಿದೆ' }, context: { en: 'स्था substitutes तिष्ठ् in present system.', kn: 'ಸ್ಥಾ ಧಾತುವಿಗೆ ತಿಷ್ಠ್ ಆದೇಶ.' } },
          { dev: 'पिबति', iast: 'pibati', category: 'tinganta', stem_or_dhatu: { en: 'पा (1P) — to drink', kn: 'ಪಾ (೧ಪ) — ಕುಡಿ' }, gana: { en: '1st (Bhvādi)', kn: '೧ನೇ (ಭ್ವಾದಿ)' }, lakara: { en: 'लट् (Present)', kn: 'ಲಟ್ (ವರ್ತಮಾನಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'एकवचनम् (Sg)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'drinks', dev: 'पानं करोति', hi: 'पीता है', kn: 'ಕುಡಿಯುತ್ತದೆ' }, context: { en: 'पा substitutes पिब् in active present, but keeps पा/पी in passive (पीयते) and causal (पाययति)!', kn: 'ಪಾ ಧಾತುವಿಗೆ ಪಿಬ್ ಆದೇಶ (ಆದರೆ ಕರ್ಮಣಿ: ಪೀಯತೇ, ಣಿಜಂತ: ಪಾಯಯತಿ!).' } },
          { dev: 'उपविश्य', iast: 'upaviśya', category: 'avyaya', upasarga: 'उप', stem_or_dhatu: { en: 'विश् + ल्यप् — having sat down', kn: 'ವಿಶ್ + ಲ್ಯಪ್ — ಕುಳಿತು' }, pratyaya: { en: 'ल्यप्', kn: 'ಲ್ಯಪ್' }, artha: { en: 'having sat down', dev: 'आसीनः सन्', hi: 'बैठकर', kn: 'ಕುಳಿತು' }, context: { en: 'Lyabanta gerund chained with गृहीत्वा.', kn: 'ಲ್ಯಬಂತ ಅವ್ಯಯ.' } },
          { dev: 'गृहीत्वा', iast: 'gṛhītvā', category: 'avyaya', stem_or_dhatu: { en: 'ग्रह् + क्त्वा — having held / taken', kn: 'ಗ್ರಹ್ + ಕ್ತ್ವಾ — ಹಿಡಿದು' }, pratyaya: { en: 'क्त्वा (samprasāraṇa ग्र → गृ)', kn: 'ಕ್ತ್ವಾ (ಸಂಪ್ರಸಾರಣ)' }, artha: { en: 'having held', dev: 'धृत्वा', hi: 'पकड़कर', kn: 'ಹಿಡಿದು' }, context: { en: 'Notice the pair: उपविश्य (with prefix → ल्यप्) + गृहीत्वा (no prefix → क्त्वा)!', kn: 'ಉಪವಿಶ್ಯ (ಉಪಸರ್ಗ → ಲ್ಯಪ್) ಮತ್ತು ಗೃಹೀತ್ವಾ (ಉಪಸರ್ಗ ಇಲ್ಲ → ಕ್ತ್ವಾ)!' } },
          { dev: 'वामहस्तेन', iast: 'vāmahastena', category: 'subanta', stem_or_dhatu: { en: 'वामहस्त (m.) — left hand', kn: 'ವಾಮಹಸ್ತ (ಪುಂ.) — ಎಡಗೈ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'तृतीया (3rd · Inst)', vacana: 'एकवचनम् (Sg)', samasa_ref: 'वामहस्तेन', karaka: { en: 'Karaṇa (Instrument: with left hand)', kn: 'ಕರಣ' }, artha: { en: 'with the left hand', dev: 'सव्यहस्तेन', hi: 'बाएँ हाथ से', kn: 'ಎಡಗೈಯಿಂದ' }, context: { en: 'Karmadhāraya compound.', kn: 'ಕರ್ಮಧಾರಯ ಸಮಾಸ.' } },
          { dev: 'दक्षिणहस्तेन', iast: 'dakṣiṇahastena', category: 'subanta', stem_or_dhatu: { en: 'दक्षिणहस्त (m.) — right hand', kn: 'ದಕ್ಷಿಣಹಸ್ತ (ಪುಂ.) — ಬಲಗೈ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'तृतीया (3rd · Inst)', vacana: 'एकवचनम् (Sg)', samasa_ref: 'दक्षिणहस्तेन', karaka: { en: 'Karaṇa (Instrument: with right hand)', kn: 'ಕರಣ' }, artha: { en: 'with the right hand', dev: 'दक्षिणकरेण', hi: 'दाएँ हाथ से', kn: 'ಬಲಗೈಯಿಂದ' }, context: { en: 'Instrumental of means.', kn: 'ಕರಣ ತೃತೀಯಾ.' } },
        ],
        sandhis: [
          { joined_dev: 'भूमावुपविश्य', joined_iast: 'bhūmāv upaviśya', split_dev: 'भूमौ + उपविश्य', split_iast: 'bhūmau + upaviśya', group: 'स्वरसन्धिः (Vowel)', type: { en: 'Ayādi Sandhi (औ + उ → आवु)', kn: 'ಅಯಾದಿ ಸ್ವರಸಂಧಿ' }, sutra: { en: 'एचोऽयवायावः (6.1.78)', kn: 'ಏಚೋಽಯವಾಯಾವಃ' }, rule: { en: 'औ before any vowel becomes आव्.', kn: 'ಸ್ವರದ ಮುಂದೆ ಔ ಆವ್ ಆಗುತ್ತದೆ.' } },
        ],
        samasas: [
          { compound_dev: 'वामहस्तेन', compound_iast: 'vāmahastena', vigraha_dev: 'वामः च असौ हस्तः, तेन', vigraha_iast: 'vāmaḥ ca asau hastaḥ, tena', type: { en: 'Karmadhāraya', kn: 'ಕರ್ಮಧಾರಯ ಸಮಾಸ' }, meaning: { en: 'with the left hand', kn: 'ಎಡಗೈಯಿಂದ' } },
          { compound_dev: 'पुष्टिकरम्', compound_iast: 'puṣṭikaram', vigraha_dev: 'पुष्टिं करोति इति', vigraha_iast: 'puṣṭiṁ karoti iti', type: { en: 'Upapada Tatpuruṣa', kn: 'ಉಪಪದ ತತ್ಪುರುಷ' }, meaning: { en: 'nourishing (causing strength)', kn: 'ಪುಷ್ಟಿಯನ್ನುಂಟುಮಾಡುವ' } },
        ],
        highlights: [
          { en: 'Great gerund contrast in one sentence: उपविश्य (Lyap, has prefix उप) + गृहीत्वा (Ktvā, no prefix)!', kn: 'ಒಂದೇ ವಾಕ್ಯದಲ್ಲಿ ಲ್ಯಪ್ (ಉಪವಿಶ್ಯ) ಮತ್ತು ಕ್ತ್ವಾ (ಗೃಹೀತ್ವಾ) ಪ್ರಯೋಗ!' },
        ],
      },
      {
        key: '3.3',
        para: 4,
        dev: 'क्षीरं तक्रेण मिश्रितं दधि भवति । दधि मथित्वा नवनीतं गृह्यते । तप्तं नवनीतं घृतं सम्पद्यते । तानि भोजनाय उपयुज्यन्ते । तानि विना भोजनं न रसकरं भवति । अत एवाहुः— \'विना गोरसं को रसो भोजनानाम्\' इति ॥',
        iast: 'kṣīraṁ takreṇa miśritaṁ dadhi bhavati | dadhi mathitvā navanītaṁ gṛhyate | taptaṁ navanītaṁ ghṛtaṁ sampadyate | tāni bhojanāya upayujyante | tāni vinā bhojanaṁ na rasakaraṁ bhavati | ata evāhuḥ— \'vinā gorasaṁ ko raso bhojanānām\' iti ||',
        padaccheda: { dev: 'क्षीरम् तक्रेण मिश्रितम् दधि भवति दधि मथित्वा नवनीतम् गृह्यते तप्तम् नवनीतम् घृतम् सम्पद्यते तानि भोजनाय उपयुज्यन्ते तानि विना भोजनम् न रसकरम् भवति अतः एव आहुः विना गोरसम् कः रसः भोजनानाम् इति', iast: 'kṣīram takreṇa miśritam dadhi bhavati dadhi mathitvā navanītam gṛhyate taptam navanītam ghṛtam sampadyate tāni bhojanāya upayujyante tāni vinā bhojanam na rasakaram bhavati ataḥ eva āhuḥ vinā gorasam kaḥ rasaḥ bhojanānām iti' },
        anvaya: { dev: 'तक्रेण मिश्रितं क्षीरं दधि भवति । दधि मथित्वा नवनीतं गृह्यते । तप्तं नवनीतं घृतं सम्पद्यते । तानि भोजनाय उपयुज्यन्ते । तानि विना भोजनं रसकरं न भवति । अतः एव आहुः — "गोरसं विना भोजनानां कः रसः?" इति ।', iast: 'takreṇa miśritaṁ kṣīraṁ dadhi bhavati | dadhi mathitvā navanītaṁ gṛhyate | taptaṁ navanītaṁ ghṛtaṁ sampadyate | tāni bhojanāya upayujyante | tāni vinā bhojanaṁ rasakaraṁ na bhavati | ataḥ eva āhuḥ — "gorasaṁ vinā bhojanānāṁ kaḥ rasaḥ?" iti |' },
        literal_meaning: {
          en: 'Milk mixed with buttermilk becomes curd. Having churned curd, fresh butter is obtained. Heated butter turns into ghee. They are used for meals. Without them a meal is not tasty. Hence it is said: "Without dairy (gorasa), what taste is there in meals?"',
          dev: 'तक्रयुक्तं क्षीरं दधि जायते । दधि मथित्वा नवनीतं लभ्यते । अग्नौ तप्तं नवनीतं घृतं भवति । एतानि पञ्च भोजनाय उपयुज्यन्ते । एतानि विना भोजनं स्वादु न भवति । अतः एव कथितम् — «गोरसं विना भोजनस्य कः स्वादः?» इति ।',
          hi: 'छाछ (जामन) मिलाया हुआ दूध दही बन जाता है । दही मथकर मक्खन निकाला जाता है । गरम किया हुआ मक्खन घी बन जाता है । ये भोजन के लिए प्रयुक्त होते हैं । इनके बिना भोजन स्वादिष्ट नहीं होता । इसलिए कहा है — «गोरस के बिना भोजन का क्या स्वाद?»',
          kn: 'ಮಜ್ಜಿಗೆಯೊಂದಿಗೆ ಬೆರೆಸಿದ ಹಾಲು ಮೊಸರಾಗುತ್ತದೆ. ಮೊಸರನ್ನು ಕಡೆದು ಬೆಣ್ಣೆಯನ್ನು ತೆಗೆಯಲಾಗುತ್ತದೆ. ಕಾಯಿಸಿದ ಬೆಣ್ಣೆ ತುಪ್ಪವಾಗುತ್ತದೆ. ಅವು ಊಟಕ್ಕೆ ಉಪಯೋಗಿಸಲ್ಪಡುತ್ತವೆ. ಅವುಗಳಿಲ್ಲದೆ ಊಟ ರುಚಿಕರವಾಗುವುದಿಲ್ಲ. ಆದ್ದರಿಂದಲೇ ಹೇಳುತ್ತಾರೆ — «ಗೋರಸವಿಲ್ಲದೆ ಭೋಜನಗಳಿಗೆ ಯಾವ ರುಚಿ?»',
        },
        words: [
          { dev: 'मथित्वा', iast: 'mathitvā', category: 'avyaya', stem_or_dhatu: { en: 'मथ् + क्त्वा — having churned', kn: 'ಮಥ್ + ಕ್ತ್ವಾ — ಕಡೆದು' }, pratyaya: { en: 'क्त्वा', kn: 'ಕ್ತ್ವಾ' }, artha: { en: 'having churned', dev: 'विलोड्य', hi: 'मथकर', kn: 'ಕಡೆದು' }, context: { en: 'Indeclinable gerund.', kn: 'ಕ್ತ್ವಾಂತ ಅವ್ಯಯ.' } },
          { dev: 'गृह्यते', iast: 'gṛhyate', category: 'tinganta', subcategory: { en: 'Passive Voice Verb (Karmaṇi)', kn: 'ಕರ್ಮಣಿ ಪ್ರಯೋಗ ಕ್ರಿಯಾಪದ' }, stem_or_dhatu: { en: 'ग्रह् (9U) + यक् — is taken / obtained', kn: 'ಗ್ರಹ್ + ಯಕ್ — ಪಡೆಯಲ್ಪಡುತ್ತದೆ' }, gana: { en: '9th (Kryādi · Passive)', kn: '೯ನೇ (ಕ್ರ್ಯಾದಿ · ಕರ್ಮಣಿ)' }, lakara: { en: 'लट् (Present)', kn: 'ಲಟ್ (ವರ್ತಮಾನಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'एकवचनम् (Sg)', pada: 'आत्मनेपदम् (Ātmanepada)', prayoga: 'कर्मणि (Passive)', pratyaya: { en: 'यक् + ते (Passive marker य)', kn: 'ಯಕ್ + ತೇ (ಕರ್ಮಣಿ ಯ-ಪ್ರತ್ಯಯ)' }, artha: { en: 'is taken / obtained', dev: 'लभ्यते', hi: 'लिया जाता है', kn: 'ತೆಗೆಯಲ್ಪಡುತ್ತದೆ' }, context: { en: 'Featured Lesson 3 Grammar Point (3): Passive adds -य- + Ātmanepada endings (ग्रह् → गृह् + य + ते = गृह्यते)!', kn: 'ಪಾಠ ೩ ವ್ಯಾಕರಣ (೩): ಧಾತುವಿಗೆ «ಯ» ಪ್ರತ್ಯಯ + ಆತ್ಮನೇಪದ ಸೇರಿಸಿ ಕರ್ಮಣಿ ರೂಪವಾಗುತ್ತದೆ!' } },
          { dev: 'उपयुज्यन्ते', iast: 'upayujyante', category: 'tinganta', subcategory: { en: 'Passive Voice Verb (Plural)', kn: 'ಕರ್ಮಣಿ ಬಹುವಚನ ಕ್ರಿಯಾಪದ' }, upasarga: 'उप', stem_or_dhatu: { en: 'युज् (7U) + यक् — are used', kn: 'ಯುಜ್ + ಯಕ್ — ಉಪಯೋಗಿಸಲ್ಪಡುತ್ತವೆ' }, gana: { en: '7th (Rudhādi · Passive)', kn: '೭ನೇ (ರುಧಾದಿ · ಕರ್ಮಣಿ)' }, lakara: { en: 'लट् (Present)', kn: 'ಲಟ್ (ವರ್ತಮಾನಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'बहुवचनम् (Pl)', pada: 'आत्मनेपदम् (Ātmanepada)', prayoga: 'कर्मणि (Passive)', pratyaya: { en: 'यक् + अन्ते (Passive 3rd Pl)', kn: 'ಯಕ್ + ಅಂತೇ' }, artha: { en: 'are used', dev: 'प्रयुज्यन्ते', hi: 'उपयोग किए जाते हैं', kn: 'ಉಪಯೋಗಿಸಲ್ಪಡುತ್ತವೆ' }, context: { en: 'Agrees in plural with neuter subject तानि (the five dairy items).', kn: 'ತಾನಿ (ಬಹುವಚನ) ಕರ್ಮಕ್ಕೆ ಹೊಂದುವ ಕರ್ಮಣಿ ಬಹುವಚನ.' } },
          { dev: 'भोजनाय', iast: 'bhojanāya', category: 'subanta', stem_or_dhatu: { en: 'भोजन (n.) — meal / food', kn: 'ಭೋಜನ (ನಪುಂ.) — ಊಟ' }, linga: 'नपुंसकलिङ्गम् (Neut)', vibhakti: 'चतुर्थी (4th · Dat)', vacana: 'एकवचनम् (Sg)', karaka: { en: 'Tādarthya Caturthī (Purpose: for meals)', kn: 'ತಾದರ್ಥ್ಯ ಚತುರ್ಥಿ (ಊಟಕ್ಕಾಗಿ)' }, artha: { en: 'for meals / food', dev: 'भोजनार्थम्', hi: 'भोजन के लिए', kn: 'ಊಟಕ್ಕಾಗಿ' }, context: { en: 'Dative of purpose.', kn: 'ಪ್ರಯೋಜನ ಸೂಚಕ ಚತುರ್ಥಿ.' } },
          { dev: 'विना', iast: 'vinā', category: 'avyaya', artha: { en: 'without', dev: 'अन्तरेण', hi: 'बिना', kn: 'ಇಲ್ಲದೆ' }, context: { en: 'विना governs 2nd, 3rd, or 5th case (here 2nd: तानि विना, गोरसं विना).', kn: 'ವಿನಾ ಪದವು ದ್ವಿತೀಯಾ/ತೃತೀಯಾ/ಪಂಚಮಿ ವಿಭಕ್ತಿಯನ್ನು ಅಪೇಕ್ಷಿಸುತ್ತದೆ.' } },
          { dev: 'आहुः', iast: 'āhuḥ', category: 'tinganta', stem_or_dhatu: { en: 'ब्रू (आह् · 2U) — to say', kn: 'ಬ್ರೂ (ಆಹ್) — ಹೇಳು' }, gana: { en: '2nd (Adādi · defective Liṭ)', kn: '೨ನೇ (ಅದಾದಿ)' }, lakara: { en: 'लिट् (used as Present)', kn: 'ಲಿಟ್ (ವರ್ತಮಾನಾರ್ಥ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'बहुवचनम् (Pl)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'they say / it is said', dev: 'वदन्ति', hi: 'कहते हैं', kn: 'ಹೇಳುತ್ತಾರೆ' }, context: { en: 'आह (he says), आहतुः (two say), आहुः (they say).', kn: 'ಆಹ, ಆಹತುಃ, ಆಹುಃ.' } },
        ],
        sandhis: [
          { joined_dev: 'अत एवाहुः', joined_iast: 'ata evāhuḥ', split_dev: 'अतः + एव + आहुः', split_iast: 'ataḥ + eva + āhuḥ', group: 'विसर्गसन्धिः (Visarga)', type: { en: 'Visarga-lopa + Savarṇa-dīrgha', kn: 'ವಿಸರ್ಗಲೋಪ + ಸವರ್ಣದೀರ್ಘ' }, sutra: { en: 'लोपः शाकल्यस्य + अकः सवर्णे दीर्घः', kn: 'ಲೋಪಃ ಶಾಕಲ್ಯಸ್ಯ + ಅಕಃ ಸವರ್ಣೇ ದೀರ್ಘಃ' }, rule: { en: 'अतः + एव = अत एव; एव + आहुः = एवाहुः.', kn: 'ಅತಃ + ಏವ = ಅತ ಏವ; ಏವ + ಆಹುಃ = ಏವಾಹುಃ.' } },
        ],
        samasas: [
          { compound_dev: 'गोरसम्', compound_iast: 'gorasam', vigraha_dev: 'गोः रसः, तम्', vigraha_iast: 'goḥ rasaḥ, tam', type: { en: 'Ṣaṣṭhī Tatpuruṣa', kn: 'ಷಷ್ಠೀ ತತ್ಪುರುಷ' }, meaning: { en: 'essence of the cow (milk & dairy)', kn: 'ಗೋವಿನ ರಸ (ಹಾಲು-ಮೊಸರು-ತುಪ್ಪ)' } },
        ],
        highlights: [
          { en: 'Passive Voice (कर्मणि प्रयोगः) introduced here: root + य + Ātmanepada ending → गृह्यते, उपयुज्यन्ते, दुह्यते!', kn: 'ಕರ್ಮಣಿ ಪ್ರಯೋಗದ ಪರಿಚಯ: ಧಾತು + ಯ + ಆತ್ಮನೇಪದ → ಗೃಹ್ಯತೇ, ಉಪಯುಜ್ಯಂತೇ, ದುಹ್ಯತೇ!' },
        ],
      },
      {
        key: '3.4',
        para: 5,
        isVerse: true,
        speaker: { dev: 'श्रीमन्महाभारते', iast: 'Śrīmanmahābhārate' },
        dev: 'गां मातरमिव पूजयन्ति भारतीया जनाः । उक्तं च श्रीमन्महाभारते—\n\'मातरः सर्वभूतानां गावः सर्वसुखप्रदाः\' — इति ॥',
        iast: 'gāṁ mātaram iva pūjayanti bhāratīyā janāḥ | uktaṁ ca śrīmanmahābhārate—\n\'mātaraḥ sarvabhūtānāṁ gāvaḥ sarvasukhapradāḥ\' — iti ||',
        padaccheda: { dev: 'गाम् मातरम् इव पूजयन्ति भारतीयाः जनाः उक्तम् च श्रीमन्महाभारते मातरः सर्वभूतानाम् गावः सर्वसुखप्रदाः इति', iast: 'gām mātaram iva pūjayanti bhāratīyāḥ janāḥ uktam ca śrīmanmahābhārate mātaraḥ sarvabhūtānām gāvaḥ sarvasukhapradāḥ iti' },
        anvaya: { dev: 'भारतीयाः जनाः गां मातरम् इव पूजयन्ति । श्रीमन्महाभारते च उक्तम् — "गावः सर्वभूतानां मातरः सर्वसुखप्रदाः [सन्ति]" इति ।', iast: 'bhāratīyāḥ janāḥ gāṁ mātaram iva pūjayanti | śrīmanmahābhārate ca uktam — "gāvaḥ sarvabhūtānāṁ mātaraḥ sarvasukhapradāḥ [santi]" iti |' },
        literal_meaning: {
          en: 'The people of India revere the cow like a mother. And it is said in the glorious Mahābhārata: "Cows are the mothers of all living beings and the bestowers of every happiness."',
          dev: 'भारतवासिनः धेनुं जननीम् इव अर्चयन्ति । महाभारते च कथितम् — «धेनवः समस्तप्राणिनां मातरः सर्वसुखदायिन्यः च» इति ।',
          hi: 'भारतीय लोग गाय को माता के समान पूजते हैं । श्रीमन्महाभारत में भी कहा गया है — «गायें समस्त प्राणियों की माता और सर्वसुखदायिनी हैं ।»',
          kn: 'ಭಾರತೀಯ ಜನರು ಹಸುವನ್ನು ತಾಯಿಯಂತೆ ಪೂಜಿಸುತ್ತಾರೆ. ಶ್ರೀಮನ್ಮಹಾಭಾರತದಲ್ಲೂ ಹೇಳಲಾಗಿದೆ — «ಹಸುಗಳು ಸಕಲ ಪ್ರಾಣಿಗಳ ತಾಯಂದಿರು ಮತ್ತು ಸಕಲ ಸುಖದಾಯಕರು.»',
        },
        words: [
          { dev: 'मातरम्', iast: 'mātaram', category: 'subanta', stem_or_dhatu: { en: 'मातृ (f.) — mother', kn: 'ಮಾತೃ (ಸ್ತ್ರೀ.) — ತಾಯಿ' }, linga: 'स्त्रीलिङ्गम् (Fem)', vibhakti: 'द्वितीया (2nd · Acc)', vacana: 'एकवचनम् (Sg)', artha: { en: 'mother', dev: 'जननीम्', hi: 'माता को', kn: 'ತಾಯಿಯನ್ನು' }, context: { en: 'ऋ-stem feminine accusative singular (माता, मातरौ, मातरः / मातरम्).', kn: 'ಋಕಾರಾಂತ ಮಾತೃ ಶಬ್ದದ ದ್ವಿತೀಯಾ ಏಕವಚನ.' } },
          { dev: 'भारतीयाः', iast: 'bhāratīyāḥ', category: 'subanta', stem_or_dhatu: { en: 'भारतीय (a. m.) — Indian', kn: 'ಭಾರತೀಯ (ವಿ. ಪುಂ.) — ಭಾರತೀಯ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'बहुवचनम् (Pl)', artha: { en: 'Indian', dev: 'भारतवासिनः', hi: 'भारतीय', kn: 'ಭಾರತೀಯ' }, context: { en: 'Drops visarga before voiced ज् (भारतीया जनाः) — Lesson 3 Sandhi rule!', kn: 'ಆಕಾರದ ನಂತರದ ವಿಸರ್ಗವು ಜ್ ಮುಂದೆ ಲೋಪವಾಗುತ್ತದೆ (ಭಾರತೀಯಾ ಜನಾಃ)!' } },
          { dev: 'गावः', iast: 'gāvaḥ', category: 'subanta', stem_or_dhatu: { en: 'गो (f.) — cow', kn: 'ಗೋ (ಸ್ತ್ರೀ.) — ಹಸು' }, linga: 'स्त्रीलिङ्गम् (Fem)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'बहुवचनम् (Pl)', artha: { en: 'cows', dev: 'धेनवः', hi: 'गायें', kn: 'ಹಸುಗಳು' }, context: { en: 'Nominative plural of गो (गौः, गावौ, गावः).', kn: 'ಗೋ ಶಬ್ದದ ಪ್ರಥಮಾ ಬಹುವಚನ.' } },
          { dev: 'मातरः', iast: 'mātaraḥ', category: 'subanta', stem_or_dhatu: { en: 'मातृ (f.) — mother', kn: 'ಮಾತೃ (ಸ್ತ್ರೀ.) — ತಾಯಿ' }, linga: 'स्त्रीलिङ्गम् (Fem)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'बहुवचनम् (Pl)', artha: { en: 'mothers', dev: 'जनन्यः', hi: 'माताएँ', kn: 'ತಾಯಂದಿರು' }, context: { en: 'Nominative plural of मातृ.', kn: 'ಮಾತೃ ಶಬ್ದದ ಪ್ರಥಮಾ ಬಹುವಚನ.' } },
          { dev: 'सर्वसुखप्रदाः', iast: 'sarvasukhapradāḥ', category: 'subanta', stem_or_dhatu: { en: 'सर्वसुखप्रदा (f.)', kn: 'ಸರ್ವಸುಖಪ್ರದಾ (ಸ್ತ್ರೀ.)' }, linga: 'स्त्रीलिङ्गम् (Fem)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'बहुवचनम् (Pl)', samasa_ref: 'सर्वसुखप्रदाः', artha: { en: 'bestowers of all happiness', dev: 'सर्वसुखदायिन्यः', hi: 'सर्वसुख देने वाली', kn: 'ಸಕಲ ಸುಖ ನೀಡುವವರು' }, context: { en: 'Upapada Tatpuruṣa: सर्वसुखं प्रददति इति.', kn: 'ಸರ್ವಸುಖಂ ಪ್ರದದತಿ ಇತಿ (ಉಪಪದ ತತ್ಪುರುಷ).' } },
        ],
        sandhis: [
          { joined_dev: 'भारतीया जनाः', joined_iast: 'bhāratīyā janāḥ', split_dev: 'भारतीयाः + जनाः', split_iast: 'bhāratīyāḥ + janāḥ', group: 'विसर्गसन्धिः (Visarga)', type: { en: 'Ākārāt-para Visarga-lopa (आः + voiced → आ)', kn: 'ಆಕಾರದ ನಂತರದ ವಿಸರ್ಗಲೋಪ' }, sutra: { en: 'भोभगोअघोअपूर्वस्य योऽशि + हलि सर्वेषाम् (8.3.22)', kn: 'ಹಲಿ ಸರ್ವೇಷಾಮ್ (೮.೩.೨೨)' }, rule: { en: 'Featured in Lesson 3 Grammar Note (2): visarga after long आ always drops before any vowel or voiced consonant.', kn: 'ದೀರ್ಘ ಆಕಾರದ ನಂತರದ ವಿಸರ್ಗವು ಸ್ವರ ಅಥವಾ ಮೃದು ವ್ಯಂಜನದ ಮುಂದೆ ಸದಾ ಲೋಪವಾಗುತ್ತದೆ.' } },
        ],
        samasas: [
          { compound_dev: 'सर्वभूतानाम्', compound_iast: 'sarvabhūtānām', vigraha_dev: 'सर्वाणि च तानि भूतानि, तेषाम्', vigraha_iast: 'sarvāṇi ca tāni bhūtāni, teṣām', type: { en: 'Karmadhāraya', kn: 'ಕರ್ಮಧಾರಯ' }, meaning: { en: 'of all living beings', kn: 'ಸಕಲ ಪ್ರಾಣಿಗಳ' } },
          { compound_dev: 'सर्वसुखप्रदाः', compound_iast: 'sarvasukhapradāḥ', vigraha_dev: 'सर्वाणि सुखानि प्रददति इति', vigraha_iast: 'sarvāṇi sukhāni pradadati iti', type: { en: 'Upapada Tatpuruṣa', kn: 'ಉಪಪದ ತತ್ಪುರುಷ' }, meaning: { en: 'bestowers of every happiness', kn: 'ಎಲ್ಲಾ ಸುಖಗಳನ್ನು ಕೊಡುವವರು' } },
        ],
        highlights: [
          { en: 'Ākārāt-para Visarga-lopa: भारतीयाः + जनाः = भारतीया जनाः (never *भारतीयाो!).', kn: 'ಆಕಾರಾಂತ ವಿಸರ್ಗಲೋಪ: ಭಾರತೀಯಾಃ + ಜನಾಃ = ಭಾರತೀಯಾ ಜನಾಃ.' },
        ],
      },
    ],
    questions: [
      { q: '१. गोपालः किं करोति ?', a: 'गोपालः गां पयो दोग्धि ।', en: 'What does the cowherd do? — He milks the cow.' },
      { q: '२. गावः किं किं भक्षयन्ति ?', a: 'गावः पलालं धान्यमन्नं पिण्याकं बालतृणं च भक्षयन्ति ।', en: 'What do cows eat? — Hay, grain/cooked food, oil-cake, and tender grass.' },
      { q: '३. कस्मिन् तासां महती प्रीतिः ?', a: 'बालतृणे तासां महती प्रीतिः ।', en: 'What are they most fond of? — Tender young grass.' },
      { q: '४. गोपालः कथं दुग्धं दोग्धि ?', a: 'स गोः पार्श्वे भूमावुपविश्य वामहस्तेन पात्रं गृहीत्वा दक्षिणहस्तेन दुग्धं दोग्धि ।', en: 'How does he milk? — Sitting beside the cow, holding the pot in the left hand, milking with the right.' },
      { q: '५. गोः क्षीरं कीदृशम् ?', a: 'गोः क्षीरं मधुरं पथ्यं पुष्टिकरं च ।', en: 'How is cow\'s milk? — Sweet, wholesome, and nourishing.' },
      { q: '६. केन स बालः बुद्धिमान् अरोगश्च वर्तते ?', a: 'गोः पयसा स बालः बुद्धिमान् अरोगश्च वर्तते ।', en: 'By what is the child intelligent and healthy? — By cow\'s milk.' },
      { q: '७. दधि नवनीतं घृतं च कथं सम्पद्यन्ते ?', a: 'क्षीरं तक्रेण मिश्रितं दधि भवति; दधि मथित्वा नवनीतं गृह्यते; तप्तं नवनीतं घृतं सम्पद्यते ।', en: 'How are curd, butter, and ghee made? — Milk + buttermilk → curd; churned curd → butter; heated butter → ghee.' },
      { q: '८. मनुष्याणाम् अत्यन्तमुपयुक्तानि वस्तूनि कानि ?', a: 'क्षीरं दधि तक्रं नवनीतं घृतं च ।', en: 'Which five items are most useful to humans? — Milk, curd, buttermilk, butter, and ghee.' },
      { q: '९. गां कामिव पूजयन्ति भारतीया जनाः ? तत्र कारणं किम् ?', a: 'गां मातरमिव पूजयन्ति, यतः गावः सर्वभूतानां मातरः सर्वसुखप्रदाश्च ।', en: 'Like whom do Indians revere the cow, and why? — Like a mother, because cows bestow every happiness.' },
    ],
    grammarNotes: [
      {
        title: { en: '2) Ākārāt-para Visarga-lopa Sandhi', dev: '२) आकारात् परं विसर्गलोपसन्धिः', hi: '२) आकार के बाद विसर्ग लोप संधि', kn: '೨) ಆಕಾರದ ನಂತರದ ವಿಸರ್ಗಲೋಪ ಸಂಧಿ' },
        explanation: {
          en: 'When a word ends in long आः and is followed by any vowel or voiced consonant, the visarga drops completely.',
          dev: 'आकारात् परस्य विसर्गस्य स्वरे मृदुव्यञ्जने वा परे लोपः भवति ।',
          hi: 'आकार (आः) के बाद स्वर या मृदु व्यंजन आने पर विसर्ग का लोप हो जाता है ।',
          kn: 'ದೀರ್ಘ ಆಕಾರದ ನಂತರದ ವಿಸರ್ಗವು ಸ್ವರ ಅಥವಾ ಮೃದು ವ್ಯಂಜನದ ಮುಂದೆ ಲೋಪವಾಗುತ್ತದೆ.',
        },
        examples: [
          { left: 'अजाः + अटन्ति', right: 'अजा अटन्ति' },
          { left: 'नराः + इमे', right: 'नरा इमे' },
          { left: 'जनाः + यान्ति', right: 'जना यान्ति' },
          { left: 'वृक्षाः + एते', right: 'वृक्षा एते' },
        ],
      },
      {
        title: { en: '3) Karmaṇi Prayoga — Passive Voice (य-प्रत्ययः)', dev: '३) कर्मणि प्रयोगः (य-प्रत्ययः)', hi: '३) कर्मवाच्य निर्माण (य प्रत्यय)', kn: '೩) ಕರ್ಮಣಿ ಪ್ರಯೋಗ (ಯ-ಪ್ರತ್ಯಯ)' },
        explanation: {
          en: 'Adding -य- + Ātmanepada endings to a root produces the Passive form: दुह् + य + ते = दुह्यते. Exercise: form sentences with दुह्, नी, कृ in Passive Present (लट्):',
          dev: 'धातुभिः सह «य» प्रत्यययोगेन कर्मणि रूपं निष्पद्यते — दुह् + य + ते = दुह्यते ।',
          hi: 'धातुओं के साथ «य» प्रत्यय जोड़ने से कर्मवाच्य बनता है — दुह् + य + ते = दुह्यते ।',
          kn: 'ಧಾತುಗಳಿಗೆ «ಯ» ಪ್ರತ್ಯಯ ಸೇರಿಸಿ ಕರ್ಮಣಿ ರೂಪವಾಗುತ್ತದೆ — ದುಹ್ + ಯ + ತೇ = ದುಹ್ಯತೇ.',
        },
        examples: [
          { left: 'दुह् (to milk)', right: 'दुह्यते — गोपालेन गौः पयो दुह्यते' },
          { left: 'नी (to lead)', right: 'नीयते — तनयेन गौः प्रचारभूमिं नीयते' },
          { left: 'कृ (to do)', right: 'क्रियते — गोपेन दोहनं क्रियते' },
        ],
      },
      {
        title: { en: '4) Joining final म् with a following vowel', dev: '४) मकारस्य स्वरेण संयोगः', hi: '४) पदान्त «म्» का स्वर से मिलान', kn: '೪) ಪದಾಂತ ಮ್ ಮತ್ತು ಸ್ವರದ ಜೋಡಣೆ' },
        explanation: {
          en: 'Before a vowel, final म् does NOT become anusvāra (ं); it merges directly with the vowel:',
          dev: 'स्वरे परे मकारः अनुस्वारो न भवति, अपि तु स्वरेण मिलति —',
          hi: 'स्वर के पहले «म्» अनुस्वार नहीं बनता, बल्कि सीधे स्वर से जुड़ जाता है —',
          kn: 'ಸ್ವರದ ಮುಂದೆ «ಮ್» ಅನುಸ್ವಾರವಾಗದೆ ನೇರವಾಗಿ ಸ್ವರದೊಡನೆ ಸೇರುತ್ತದೆ —',
        },
        examples: [
          { left: 'परम् + इमम्', right: 'परमिमम्' },
          { left: 'धान्यम् + अन्नम्', right: 'धान्यमन्नम्' },
          { left: 'दुग्धम् + एव', right: 'दुग्धमेव' },
          { left: 'रसकरम् + आहुः', right: 'रसकरमाहुः' },
        ],
      },
    ],
    synonyms: [
      { head: 'गौः (६ · Cow)', en: '6 Synonyms of Cow (Amarakośa)', verse: 'सौरभेयी धेनुरुस्रा गौरघ्न्या शृङ्गिणी च सा ।', list: ['सौरभेयी', 'धेनुः', 'उस्रा', 'गौः', 'अघ्न्या', 'शृङ्गिणी'] },
      { head: 'गोपः (६ · Cowherd)', en: '6 Synonyms of Cowherd', verse: 'गोपे गोपालगोसङ्ख्यगोधुगाभीरबल्लवाः ।', list: ['गोपः', 'गोपालः', 'गोसङ्ख्यः', 'गोधुक्', 'आभीरः', 'बल्लवः'] },
      { head: 'घृतम् (४ · Ghee)', en: '4 Synonyms of Ghee', verse: 'घृतमाज्यं हविः सर्पिः ॥', list: ['घृतम्', 'आज्यम्', 'हविः', 'सर्पिः'] },
    ],
    glossary: [
      { dev: 'दोह', pos: 'm.', en: 'milking', hi: 'दोहन', kn: 'ಹಾಲು ಕರೆಯುವುದು' },
      { dev: 'गोपाल', pos: 'm.', en: 'a milkman, cowherd', hi: 'ग्वाला', kn: 'ಗೋಪಾಲಕ' },
      { dev: 'दोग्धि', pos: 'P.', en: 'milks', hi: 'दुहता है', kn: 'ಕರೆಯುತ್ತಾನೆ' },
      { dev: 'पलाल', pos: 'n.', en: 'hay, straw', hi: 'पुआल, सूखी घास', kn: 'ಒಣಹುಲ್ಲು' },
      { dev: 'बालतृण', pos: 'n.', en: 'tender grass', hi: 'कोमल घास', kn: 'ಎಳೆಯ ಹುಲ್ಲು' },
      { dev: 'पार्श्व', pos: 'n.', en: 'side', hi: 'बगल, पास', kn: 'ಪಕ್ಕ' },
      { dev: 'दुग्ध', pos: 'n.', en: 'milk', hi: 'दूध', kn: 'ಹಾಲು' },
      { dev: 'पथ्य', pos: 'a. n.', en: 'wholesome, agreeing with diet', hi: 'पथ्य, हितकारी', kn: 'ಪಥ್ಯ, ಹಿತಕರ' },
      { dev: 'पुष्टिकर', pos: 'a. n.', en: 'nourishing', hi: 'पौष्टिक', kn: 'ಪುಷ್ಟಿಕರ' },
      { dev: 'तक्र', pos: 'n.', en: 'buttermilk', hi: 'मट्ठा, छाछ', kn: 'ಮಜ್ಜಿಗೆ' },
      { dev: 'दधि', pos: 'n.', en: 'curd', hi: 'दही', kn: 'ಮೊಸರು' },
      { dev: 'मथित्वा', pos: 'in.', en: 'having churned', hi: 'मथकर', kn: 'ಕಡೆದು' },
      { dev: 'नवनीत', pos: 'n.', en: 'fresh butter', hi: 'ताजा मक्खन', kn: 'ಬೆಣ್ಣೆ' },
      { dev: 'भारतीय', pos: 'm.', en: 'Indian', hi: 'भारतीय', kn: 'ಭಾರತೀಯ' },
      { dev: 'सर्वभूत', pos: 'n.', en: 'all living beings', hi: 'सभी प्राणी', kn: 'ಸಕಲ ಪ್ರಾಣಿಗಳು' },
      { dev: 'वत्स', pos: 'm.', en: 'calf', hi: 'बछड़ा', kn: 'ಕರು' },
    ],
  };
})();
