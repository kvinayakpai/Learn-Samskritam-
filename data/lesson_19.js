/* data/lesson_19.js — Lesson 19: दश मूढाः (Book pp. 57–59, PDF pp. 61–63)
 * The famous Advaita-Vedānta & folklore parable of the Ten Fools who swam across a river
 * and kept counting only nine because each forgot to count himself — resolved by a laughing sage.
 * Grammar: Jaśtva Sandhi (झलां जशोऽन्ते), Upasarga meaning shifts of √स्था,
 * Amarakośa synonyms for मूढः (6), वेगः (6), तीरम् (5), and glossary.
 */
(function () {
  'use strict';
  window.PRATHAMADARSA_LESSONS = window.PRATHAMADARSA_LESSONS || {};

  window.PRATHAMADARSA_LESSONS[19] = {
    id: 19,
    bookPages: '57–59',
    pdfPages: '61–63',
    kind: 'prose',
    illustration: 'assets/lesson_19.png',
    illustrationCaption: {
      en: 'The ten bewildered fools standing on the river-bank while the sage points out that each forgot to count himself (Book p. 57)',
      dev: 'नदीतीरे व्याकुलीभूतान् दश मूढान् प्रति हसन् ऋषिः व्यामोहकारणं दर्शयति (पृष्ठम् ५७)',
      hi: 'नदी के तट पर व्याकुल दस मूर्खों को ऋषि हँसते हुए समझाते हुए कि वे स्वयं को गिनना भूल गए (पृष्ठ ५७)',
      kn: 'ನದಿತೀರದಲ್ಲಿ ಗೊಂದಲಗೊಂಡ ಹತ್ತು ಮೂಢರಿಗೆ ಋಷಿಯು ಪ್ರತಿಯೊಬ್ಬರೂ ತಮ್ಮನ್ನು ತಾವೇ ಎಣಿಸಲು ಮರೆತಿದ್ದನ್ನು ತೋರಿಸುತ್ತಿರುವುದು (ಪುಟ ೫೭)',
    },
    title: {
      dev: 'दश मूढाः',
      iast: 'Daśa Mūḍhāḥ',
      en: 'The Ten Fools',
      hi: 'दस मूर्ख (दश मूढाः)',
      kn: 'ಹತ್ತು ಮೂಢರು (ದಶ ಮೂಢಾಃ)',
    },
    summary: {
      en: 'The immortal Indian parable of the ten fools (daśa mūḍhāḥ): after swimming across a deep river, each counts the others and weeps that the tenth has drowned — until a nearby sage laughs and reveals they are "anātmajñāḥ" (ignorant of the Self!). Covers Periphrastic Perfect (गणयामास), Aorist (समजनि), Liṭ verbs (चकार, जहास, प्रययुः), Desiderative participle (जिज्ञासमानः), Jaśtva Sandhi, and Upasargas with √स्था.',
      dev: 'प्रसिद्धा «दश मूढाः» कथा — अगाधां नदीं तीर्त्वा सर्वे स्वमात्मानम् अगणयन्तः दशमः निमग्नः इति व्याकुलीभवन्ति; तदा ऋषिः «अनात्मज्ञा यूयम्» इति तेषां व्यामोहं निरस्यति । अत्र आम्-प्रत्ययान्तलिट् (गणयामास), लुङ् (समजनि), सन्नन्त-शानच् (जिज्ञासमानः), जश्त्वसन्धिः, स्था-धातौ उपसर्गयोगादर्थभेदश्च शिक्ष्यन्ते ।',
      hi: 'प्रसिद्ध «दस मूर्ख» की कथा — नदी पार करने के बाद हर कोई स्वयं को छोड़कर केवल नौ गिनता है और दसवें के डूबने का शोक करता है; पास के ऋषि हँसकर उनका भ्रम दूर करते हैं । आमन्त लिट्, लुङ्, सन्नन्त शानच्, जश्त्व संधि और «स्था» धातु के उपसर्गजन्य अर्थभेद ।',
      kn: 'ಪ್ರಸಿದ್ಧ «ಹತ್ತು ಮೂಢರು» ಕಥೆ — ನದಿ ದಾಟಿದ ಮೇಲೆ ಪ್ರತಿಯೊಬ್ಬರೂ ತಮ್ಮನ್ನು ಬಿಟ್ಟು ಒಂಬತ್ತನ್ನೇ ಎಣಿಸಿ ದುಃಖಿಸುತ್ತಾರೆ; ಹತ್ತಿರದ ಋಷಿಯು «ನೀವು ಆತ್ಮಜ್ಞಾನವಿಲ್ಲದವರು» ಎಂದು ಅವರ ಭ್ರಮೆಯನ್ನು ಕಳೆಯುತ್ತಾನೆ. ಆಮ್-ಲಿಟ್, ಲುಙ್, ಸನ್ನಂತ ಶಾನಚ್, ಜಶ್ತ್ವ ಸಂಧಿ ಮತ್ತು «ಸ್ಥಾ» ಧಾತುವಿನ ಉಪಸರ್ಗ ಅರ್ಥಭೇದಗಳನ್ನು ಕಲಿಸುತ್ತದೆ.',
    },
    sentences: [
      {
        key: '19.1',
        para: 1,
        dev: 'मूढानां चेष्टितानि प्रायेण विनोदावहानि । यथा हि—एकदा दश मूढाः देशाटनाय प्रस्थिताः । किञ्चिद्दूरं गतानां तेषामुपस्थिता काचिदगाधा नदी । बाहुभ्यां तरन्तस्ते कथमपि नदीं तीर्त्वा पारं गताः ॥',
        iast: 'mūḍhānāṁ ceṣṭitāni prāyeṇa vinodāvahāni | yathā hi—ekadā daśa mūḍhāḥ deśāṭanāya prasthitāḥ | kiñciddūraṁ gatānāṁ teṣām upasthitā kācid agādhā nadī | bāhubhyāṁ tarantas te katham api nadīṁ tīrtvā pāraṁ gatāḥ ||',
        padaccheda: {
          dev: 'मूढानाम् चेष्टितानि प्रायेण विनोदावहानि यथा हि एकदा दश मूढाः देशाटनाय प्रस्थिताः किञ्चिद्दूरम् गतानाम् तेषाम् उपस्थिता काचित् अगाधा नदी बाहुभ्याम् तरन्तः ते कथमपि नदीम् तीर्त्वा पारम् गताः',
          iast: 'mūḍhānām ceṣṭitāni prāyeṇa vinodāvahāni yathā hi ekadā daśa mūḍhāḥ deśāṭanāya prasthitāḥ kiñciddūram gatānām teṣām upasthitā kācit agādhā nadī bāhubhyām tarantaḥ te katham api nadīm tīrtvā pāram gatāḥ',
        },
        anvaya: {
          dev: 'मूढानां चेष्टितानि प्रायेण विनोदावहानि [भवन्ति] । यथा हि — एकदा दश मूढाः देशाटनाय प्रस्थिताः । किञ्चिद्दूरं गतानां तेषां काचित् अगाधा नदी उपस्थिता । ते बाहुभ्यां तरन्तः कथमपि नदीं तीर्त्वा पारं गताः ।',
          iast: 'mūḍhānāṁ ceṣṭitāni prāyeṇa vinodāvahāni [bhavanti] | yathā hi — ekadā daśa mūḍhāḥ deśāṭanāya prasthitāḥ | kiñciddūraṁ gatānāṁ teṣāṁ kācit agādhā nadī upasthitā | te bāhubhyāṁ tarantaḥ katham api nadīṁ tīrtvā pāraṁ gatāḥ |',
        },
        literal_meaning: {
          en: 'The antics of fools are usually a source of amusement. For instance — once ten fools set out to tour the country. When they had gone a short distance, a certain unfathomably deep river lay before them. Swimming with their arms, they somehow crossed the river and reached the opposite bank.',
          dev: 'मूर्खाणां कृत्यानि सामान्यतः हास्यकराणि भवन्ति । उदाहरणार्थम् — एकस्मिन् दिने दश मूर्खाः देशपर्यटनाय निर्गताः । स्वल्पं दूरं प्राप्तानां तेषां पुरतः काचन गभीरा सरित् आगता । हस्तद्वयेन प्लवमानाः ते येनकेनप्रकारेण नदीम् उत्तीर्य परतीरं प्राप्ताः ।',
          hi: 'मूर्खों की हरकतें प्रायः मनोरंजन करने वाली होती हैं । जैसे — एक बार दस मूर्ख देशाटन (भ्रमण) के लिए निकले । कुछ दूर जाने पर उनके सामने एक अथाह नदी आ गई । अपनी भुजाओं से तैरते हुए वे किसी प्रकार नदी पार कर उस पार जा पहुँचे ।',
          kn: 'ಮೂಢರ ಚೇಷ್ಟೆಗಳು ಸಾಮಾನ್ಯವಾಗಿ ವಿನೋದವನ್ನು ತರುತ್ತವೆ. ಉದಾಹರಣೆಗೆ — ಒಮ್ಮೆ ಹತ್ತು ಮೂಢರು ದೇಶಸಂಚಾರಕ್ಕೆ ಹೊರಟರು. ಸ್ವಲ್ಪ ದೂರ ಹೋದಾಗ ಅವರಿಗೆ ಒಂದು ಅಗಾಧವಾದ ನದಿಯು ಎದುರಾಯಿತು. ತೋಳುಗಳಿಂದ ಈಜುತ್ತಾ ಅವರು ಹೇಗೋ ನದಿಯನ್ನು ದಾಟಿ ಆಚೆ ದಡವನ್ನು ಸೇರಿದರು.',
        },
        words: [
          { dev: 'विनोदावहानि', iast: 'vinodāvahāni', category: 'subanta', stem_or_dhatu: { en: 'विनोदावह (a.) — bringing amusement / funny', kn: 'ವಿನೋದಾವಹ (ವಿ.) — ವಿನೋದ ತರುವ' }, linga: 'नपुंसकलिङ्गम् (Neut)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'बहुवचनम् (Pl)', samasa_ref: 'विनोदावहानि', artha: { en: 'amusing / bringing mirth', dev: 'हास्यजनकानि', hi: 'मनोरंजक', kn: 'ವಿನೋದವನ್ನು ತರುವಂತಹವು' }, context: { en: 'Agrees with neuter plural चेष्टितानि ("actions/antics").', kn: 'ಚೇಷ್ಟಿತಾನಿ ನಪುಂಸಕಲಿಂಗ ಬಹುವಚನಕ್ಕೆ ಹೊಂದುವ ವಿಶೇಷಣ.' } },
          { dev: 'देशाटनाय', iast: 'deśāṭanāya', category: 'subanta', stem_or_dhatu: { en: 'देशाटन (n.) — touring / travelling the country', kn: 'ದೇಶಾಟನ (ನಪುಂ.) — ದೇಶಸಂಚಾರ' }, linga: 'नपुंसकलिङ्गम् (Neut)', vibhakti: 'चतुर्थी (4th · Dat)', vacana: 'एकवचनम् (Sg)', samasa_ref: 'देशाटनाय', karaka: { en: 'Tādarthya Caturthī (Dative of purpose)', kn: 'ತಾದರ್ಥ್ಯ ಚತುರ್ಥಿ' }, artha: { en: 'for touring the country', dev: 'देशभ्रमणाय', hi: 'देशाटन के लिए', kn: 'ದೇಶಸಂಚಾರಕ್ಕಾಗಿ' }, context: { en: 'देश + अटन = देशाटन (Savarṇa-dīrgha).', kn: 'ದೇಶ + ಅಟನ = ದೇಶಾಟನ.' } },
          { dev: 'प्रस्थिताः', iast: 'prasthitāḥ', category: 'subanta', subcategory: { en: 'Past Participle (Kta)', kn: 'ಭೂತಕೃದಂತ (ಕ್ತ)' }, upasarga: 'प्र', stem_or_dhatu: { en: 'स्था + क्त — set out / departed', kn: 'ಪ್ರ + ಸ್ಥಾ + ಕ್ತ — ಹೊರಟರು' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'बहुवचनम् (Pl)', pratyaya: { en: 'क्त', kn: 'ಕ್ತ' }, artha: { en: 'set out / departed', dev: 'निर्गताः', hi: 'प्रस्थान किए / निकले', kn: 'ಹೊರಟರು' }, context: { en: 'Intransitive √स्था with प्र takes active past meaning in क्त.', kn: 'ಪ್ರ + ಸ್ಥಾ ಅಕರ್ಮಕವಾದ್ದರಿಂದ ಕರ್ತರಿ ಭೂತಕಾಲ.' } },
          { dev: 'किञ्चिद्दूरम्', iast: 'kiñciddūram', category: 'subanta', stem_or_dhatu: { en: 'किञ्चित् + दूर (n.) — a little distance', kn: 'ಕಿಂಚಿತ್ + ದೂರ — ಸ್ವಲ್ಪ ದೂರ' }, linga: 'नपुंसकलिङ्गम् (Neut)', vibhakti: 'द्वितीया (2nd · Acc)', vacana: 'एकवचनम् (Sg)', artha: { en: 'a short distance', dev: 'स्वल्पं दूरम्', hi: 'कुछ दूर', kn: 'ಸ್ವಲ್ಪ ದೂರ' }, context: { en: 'Featured in Lesson 19 Grammar Note (2) for Jaśtva Sandhi: किञ्चित् + दूरम् = किञ्चिद्दूरम्!', kn: 'ಪಾಠ ೧೯ ವ್ಯಾಕರಣ (೨) ಜಶ್ತ್ವ ಸಂಧಿಯ ಉದಾಹರಣೆ: ಕಿಂಚಿತ್ + ದೂರಮ್ = ಕಿಂಚಿದ್ದೂರಮ್!' } },
          { dev: 'बाहुभ्याम्', iast: 'bāhubhyām', category: 'subanta', stem_or_dhatu: { en: 'बाहु (m.) — arm', kn: 'ಬಾಹು (ಪುಂ.) — ತೋಳು' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'तृतीया (3rd · Inst)', vacana: 'द्विवचनम् (Du)', karaka: { en: 'Karaṇa (Instrument — Dual)', kn: 'ಕರಣ (ದ್ವಿವಚನ)' }, artha: { en: 'with their two arms', dev: 'भुजाभ्याम्', hi: 'दोनों भुजाओं से', kn: 'ಎರಡು ತೋಳುಗಳಿಂದ' }, context: { en: 'Instrumental dual of u-stem बाहु.', kn: 'ಉಕಾರಾಂತ ತೃತೀಯಾ ದ್ವಿವಚನ.' } },
          { dev: 'तरन्तः', iast: 'tarantaḥ', category: 'subanta', subcategory: { en: 'Present Participle (Śatṛ)', kn: 'ವರ್ತಮಾನ ಕೃದಂತ (ಶತೃ)' }, stem_or_dhatu: { en: 'तॄ (1P) + शतृ — swimming / crossing', kn: 'ತೄ + ಶತೃ — ಈಜುತ್ತಾ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'बहुवचनम् (Pl)', pratyaya: { en: 'शतृ', kn: 'ಶತೃ' }, artha: { en: 'swimming', dev: 'प्लवमानाः', hi: 'तैरते हुए', kn: 'ಈಜುತ್ತಾ' }, context: { en: 'Compare present participle तरन्तः ("while swimming") with gerund तीर्त्वा ("having crossed") from the same root √तॄ right next to it!', kn: 'ಒಂದೇ √ತೄ ಧಾತುವಿನ ಶತೃ «ತರಂತಃ» ಮತ್ತು ಕ್ತ್ವಾ «ತೀರ್ತ್ವಾ» ಒಟ್ಟಿಗೇ ಇವೆ!' } },
          { dev: 'तीर्त्वा', iast: 'tīrtvā', category: 'avyaya', subcategory: { en: 'Ktvānta Gerund', kn: 'ಕ್ತ್ವಾಂತ ಅವ್ಯಯ' }, stem_or_dhatu: { en: 'तॄ + क्त्वा — having crossed', kn: 'ತೄ + ಕ್ತ್ವಾ — ದಾಟಿ' }, pratyaya: { en: 'क्त्वा', kn: 'ಕ್ತ್ವಾ' }, artha: { en: 'having crossed', dev: 'उत्तीर्य', hi: 'पार करके', kn: 'ದಾಟಿ' }, context: { en: 'Long ॠ becomes ईर् before consonant suffixes (तॄ + क्त्वा → तीर्त्वा).', kn: 'ೄ → ಈರ್ (ತೄ + ಕ್ತ್ವಾ = ತೀರ್ತ್ವಾ).' } },
          { dev: 'पारम्', iast: 'pāram', category: 'subanta', stem_or_dhatu: { en: 'पार (n./m.) — opposite bank', kn: 'ಪಾರ (ನಪುಂ.) — ಆಚೆಯ ದಡ' }, linga: 'नपुंसकलिङ्गम् (Neut)', vibhakti: 'द्वितीया (2nd · Acc)', vacana: 'एकवचनम् (Sg)', karaka: { en: 'Karma (Destination of गताः)', kn: 'ಕರ್ಮ' }, artha: { en: 'to the opposite bank', dev: 'परतीरम्', hi: 'उस पार / दूसरे तट पर', kn: 'ಆಚೆ ದಡಕ್ಕೆ' }, context: { en: 'Glossaried at end of lesson: पारम् n. opposite bank of a river.', kn: 'ಶಬ್ದಕೋಶದಲ್ಲಿ: ನದಿಯ ಆಚೆ ದಡ.' } },
        ],
        sandhis: [
          { joined_dev: 'किञ्चिद्दूरम्', joined_iast: 'kiñciddūram', split_dev: 'किञ्चित् + दूरम्', split_iast: 'kiñcit + dūram', group: 'व्यञ्जनसन्धिः (Consonant)', type: { en: 'Jaśtva Sandhi (त् + द् → द्द्)', kn: 'ಜಶ್ತ್ವ ವ್ಯಂಜನ ಸಂಧಿ' }, sutra: { en: 'झलां जशोऽन्ते (8.2.39)', kn: 'ಝಲಾಂ ಜಶೋಽಂತೇ (೮.೨.೩೯)' }, rule: { en: 'Featured in Lesson 19 Grammar Note (2): final voiceless stop त् voices to 3rd letter द् before voiced द्.', kn: 'ಪಾಠ ೧೯ ವ್ಯಾಕರಣ (೨): ತ್ ಮುಂದೆ ದ್ ಬಂದಾಗ ತ್ → ದ್ ಆಗುತ್ತದೆ.' } },
          { joined_dev: 'काचिदगाधा', joined_iast: 'kācid agādhā', split_dev: 'काचित् + अगाधा', split_iast: 'kācit + agādhā', group: 'व्यञ्जनसन्धिः (Consonant)', type: { en: 'Jaśtva Sandhi (त् + अ → द)', kn: 'ಜಶ್ತ್ವ ಸಂಧಿ' }, sutra: { en: 'झलां जशोऽन्ते (8.2.39)', kn: 'ಝಲಾಂ ಜಶೋಽಂತೇ' }, rule: { en: 'त् voices to द् before vowel अ.', kn: 'ಸ್ವರದ ಮುಂದೆ ತ್ ದ್ ಆಗುತ್ತದೆ.' } },
        ],
        samasas: [
          { compound_dev: 'देशाटनाय', compound_iast: 'deśāṭanāya', vigraha_dev: 'देशेषु अटनम्, तस्मै', vigraha_iast: 'deśeṣu aṭanam, tasmai', type: { en: 'Saptamī Tatpuruṣa', kn: 'ಸಪ್ತಮೀ ತತ್ಪುರುಷ' }, meaning: { en: 'for travelling through lands', kn: 'ದೇಶಸಂಚಾರಕ್ಕಾಗಿ' } },
          { compound_dev: 'विनोदावहानि', compound_iast: 'vinodāvahāni', vigraha_dev: 'विनोदम् आवहन्ति इति', vigraha_iast: 'vinodam āvahanti iti', type: { en: 'Upapada Tatpuruṣa', kn: 'ಉಪಪದ ತತ್ಪುರುಷ' }, meaning: { en: 'bringing amusement', kn: 'ವಿನೋದವನ್ನು ತರುವಂತಹವು' } },
        ],
        highlights: [
          { en: 'Spot both forms of root √तॄ side-by-side: तरन्तः ("swimming", Śatṛ) and तीर्त्वा ("having crossed", Ktvā)!', kn: 'ಒಂದೇ √ತೄ ಧಾತುವಿನ ಎರಡು ಕೃದಂತಗಳು: «ತರಂತಃ» (ಈಜುತ್ತಾ) ಮತ್ತು «ತೀರ್ತ್ವಾ» (ದಾಟಿ)!' },
        ],
      },
      {
        key: '19.2',
        para: 2,
        dev: 'आसीत् तेषां मध्ये कश्चन वृद्धः । स ‘किं सर्वे तीरमनुप्राप्ताः ?’ इति जिज्ञासमानस्तान् एकैकशो गणयामास । परं नवैव परिगणितास्तेन ।',
        iast: 'āsīt teṣāṁ madhye kaścana vṛddhaḥ | sa \'kiṁ sarve tīram anuprāptāḥ?\' iti jijñāsamānas tān ekaikaśo gaṇayāmāsa | paraṁ navaiva parigaṇitās tena |',
        padaccheda: {
          dev: 'आसीत् तेषाम् मध्ये कश्चन वृद्धः सः किम् सर्वे तीरम् अनुप्राप्ताः इति जिज्ञासमानः तान् एकैकशः गणयामास परम् नव एव परिगणिताः तेन',
          iast: 'āsīt teṣām madhye kaścana vṛddhaḥ saḥ kim sarve tīram anuprāptāḥ iti jijñāsamānaḥ tān ekaikaśaḥ gaṇayāmāsa param nava eva parigaṇitāḥ tena',
        },
        anvaya: {
          dev: 'तेषां मध्ये कश्चन वृद्धः आसीत् । सः «किं सर्वे तीरम् अनुप्राप्ताः ?» इति जिज्ञासमानः तान् एकैकशः गणयामास । परं तेन नव एव परिगणिताः ।',
          iast: 'teṣāṁ madhye kaścana vṛddhaḥ āsīt | saḥ "kiṁ sarve tīram anuprāptāḥ?" iti jijñāsamānaḥ tān ekaikaśaḥ gaṇayāmāsa | paraṁ tena nava eva parigaṇitāḥ |',
        },
        literal_meaning: {
          en: 'Among them was a certain elderly man. Wishing to know "Have all reached the shore?", he counted them one by one. However, only nine were counted by him!',
          dev: 'तेषां मध्ये कश्चित् वयोवृद्धः आसीत् । «किं सर्वे अपि कूलं प्राप्ताः ?» इति ज्ञातुम् इच्छन् सः तान् एकैकं कृत्वा अगणयत् । किन्तु तेन नव एव गणिताः ।',
          hi: 'उनमें से एक वृद्ध पुरुष था । «क्या सभी किनारे पहुँच गए?» यह जानने की इच्छा से उसने उन्हें एक-एक करके गिना । परंतु उससे केवल नौ ही गिने गए ।',
          kn: 'ಅವರಲ್ಲಿ ಒಬ್ಬ ವೃದ್ಧನಿದ್ದನು. «ಎಲ್ಲರೂ ದಡ ಸೇರಿದ್ದಾರೆಯೇ?» ಎಂದು ತಿಳಿಯಬಯಸಿ ಅವನು ಅವರನ್ನು ಒಬ್ಬೊಬ್ಬರಾಗಿ ಎಣಿಸಿದನು. ಆದರೆ ಅವನಿಂದ ಕೇವಲ ಒಂಬತ್ತು ಜನರು ಮಾತ್ರ ಎಣಿಸಲ್ಪಟ್ಟರು!',
        },
        words: [
          { dev: 'जिज्ञासमानः', iast: 'jijñāsamānaḥ', category: 'subanta', subcategory: { en: 'Desiderative Present Participle (San + Śānac)', kn: 'ಸನ್ನಂತ ಶಾನಚ್ ಕೃದಂತ' }, stem_or_dhatu: { en: 'ज्ञा + सन् + शानच् — wishing to know', kn: 'ಜ್ಞಾ + ಸನ್ + ಶಾನಚ್ — ತಿಳಿಯಬಯಸುತ್ತಾ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', pratyaya: { en: 'सन् (desiderative) + शानच्', kn: 'ಸನ್ + ಶಾನಚ್' }, artha: { en: 'wishing to know / curious', dev: 'ज्ञातुम् इच्छन्', hi: 'जानने की इच्छा करता हुआ', kn: 'ತಿಳಿಯಬಯಸುತ್ತಾ' }, context: { en: 'ज्ञा + सन् = जिज्ञासते (Ātmanepada) → जिज्ञासमानः!', kn: 'ಜ್ಞಾ + ಸನ್ = ಜಿಜ್ಞಾಸತೇ → ಜಿಜ್ಞಾಸಮಾನಃ!' } },
          { dev: 'एकैकशः', iast: 'ekaikaśaḥ', category: 'avyaya', pratyaya: { en: 'शस् (distributive adverb suffix)', kn: 'ಶಸ್ ಪ್ರತ್ಯಯ' }, artha: { en: 'one by one', dev: 'एकैकं कृत्वा', hi: 'एक-एक करके', kn: 'ಒಬ್ಬೊಬ್ಬರಾಗಿ' }, context: { en: 'एक + एक = एकैक (Vṛddhi Sandhi) + शस् = एकैकशः. Glossaried at end of lesson!', kn: 'ಏಕ + ಏಕ + ಶಸ್ = ಏಕೈಕಶಃ.' } },
          { dev: 'गणयामास', iast: 'gaṇayāmāsa', category: 'tinganta', stem_or_dhatu: { en: 'गण् (10U) — to count', kn: 'ಗಣ್ (೧೦ಉ) — ಎಣಿಸು' }, gana: { en: '10th (Curādi)', kn: '೧೦ನೇ (ಚುರಾದಿ)' }, lakara: { en: 'लिट् (Periphrastic Perfect · आम् + आस)', kn: 'ಆಮಂತ ಲಿಟ್ (ಪರೋಕ್ಷ ಭೂತಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'एकवचनम् (Sg)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'counted', dev: 'अगणयत्', hi: 'गिना', kn: 'ಎಣಿಸಿದನು' }, context: { en: '10th-class verbs form Periphrastic Perfect by adding आम् + आस/चकार/बभूव (गण् → गणयामास)!', kn: 'ಚುರಾದಿ ಗಣದ ಧಾತುಗಳು ಆಮ್ + ಆಸ ಸೇರಿಸಿ ಲಿಟ್ ರೂಪ ಪಡೆಯುತ್ತವೆ (ಗಣಯಾಮಾಸ)!' } },
          { dev: 'नव', iast: 'nava', category: 'subanta', stem_or_dhatu: { en: 'नवन् — nine', kn: 'ನವನ್ — ಒಂಬತ್ತು' }, linga: 'त्रिलिङ्गम् (All)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'बहुवचनम् (Pl)', artha: { en: 'nine', dev: 'नव (सङ्ख्या)', hi: 'नौ', kn: 'ಒಂಬತ್ತು' }, context: { en: 'नव + एव = नवैव (Vṛddhi Sandhi).', kn: 'ನವ + ಏವ = ನವೈವ (ವೃದ್ಧಿ ಸಂಧಿ).' } },
          { dev: 'परिगणिताः', iast: 'parigaṇitāḥ', category: 'subanta', subcategory: { en: 'Past Passive Participle (Kta)', kn: 'ಕರ್ಮಣಿ ಭೂತಕೃದಂತ (ಕ್ತ)' }, upasarga: 'परि', stem_or_dhatu: { en: 'गण् + क्त — counted / reckoned', kn: 'ಪರಿ + ಗಣ್ + ಕ್ತ — ಎಣಿಸಲ್ಪಟ್ಟರು' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'बहुवचनम् (Pl)', pratyaya: { en: 'क्त', kn: 'ಕ್ತ' }, artha: { en: 'were counted', dev: 'गणिताः', hi: 'गिने गए', kn: 'ಎಣಿಸಲ್ಪಟ್ಟರು' }, context: { en: 'Passive with agent तेन ("by him").', kn: 'ತೇನ ಕರ್ತೃವಿನೊಡನೆ ಕರ್ಮಣಿ ಪ್ರಯೋಗ.' } },
        ],
        sandhis: [
          { joined_dev: 'नवैव', joined_iast: 'navaiva', split_dev: 'नव + एव', split_iast: 'nava + eva', group: 'स्वरसन्धिः (Vowel)', type: { en: 'Vṛddhi Sandhi (अ + ए → ऐ)', kn: 'ವೃದ್ಧಿ ಸ್ವರಸಂಧಿ' }, sutra: { en: 'वृद्धिरेचि (6.1.88)', kn: 'ವೃದ್ಧಿರೇಚಿ' }, rule: { en: 'अ + ए → ऐ.', kn: 'ಅ + ಏ → ಐ.' } },
          { joined_dev: 'परिगणितास्तेन', joined_iast: 'parigaṇitās tena', split_dev: 'परिगणिताः + तेन', split_iast: 'parigaṇitāḥ + tena', group: 'विसर्गसन्धिः (Visarga)', type: { en: 'Visarga Satva (ः + त् → स्त्)', kn: 'ವಿಸರ್ಗ ಸತ್ವ ಸಂಧಿ' }, sutra: { en: 'विसर्जनीयस्य सः (8.3.34)', kn: 'ವಿಸರ್ಜನೀಯಸ್ಯ ಸಃ' }, rule: { en: 'Visarga before त् becomes स्.', kn: 'ತ್ ಮುಂದೆ ವಿಸರ್ಗ ಸ್ ಆಗುತ್ತದೆ.' } },
        ],
        samasas: [],
        highlights: [
          { en: 'Two advanced verbal gems in one line: desiderative participle जिज्ञासमानः ("wishing to know") + periphrastic perfect गणयामास ("counted")!', kn: 'ಒಂದೇ ಸಾಲಿನಲ್ಲಿ ಎರಡು ವಿಶೇಷ ರೂಪಗಳು: ಸನ್ನಂತ «ಜಿಜ್ಞಾಸಮಾನಃ» ಮತ್ತು ಆಮಂತ ಲಿಟ್ «ಗಣಯಾಮಾಸ»!' },
        ],
      },
      {
        key: '19.3',
        para: 2,
        speaker: { dev: 'वृद्धः मूढः', iast: 'Vṛddhaḥ Mūḍhaḥ (The Old Fool)' },
        dev: 'ततः स आक्रोशत्—‘अहो ! वयं दश प्रस्थिताः । इदानीं नवैव स्मः । नूनमस्माकमेको नद्यां निमग्नः । गवेषयत तम्’ इति ।',
        iast: 'tataḥ sa ākrośat—\'aho! vayaṁ daśa prasthitāḥ | idānīṁ navaiva smaḥ | nūnam asmākam eko nadyāṁ nimagnaḥ | gaveṣayata tam\' iti |',
        padaccheda: {
          dev: 'ततः सः आक्रोशत् अहो वयम् दश प्रस्थिताः इदानीम् नव एव स्मः नूनम् अस्माकम् एकः नद्याम् निमग्नः गवेषयत तम् इति',
          iast: 'tataḥ saḥ ākrośat aho vayam daśa prasthitāḥ idānīm nava eva smaḥ nūnam asmākam ekaḥ nadyām nimagnaḥ gaveṣayata tam iti',
        },
        anvaya: {
          dev: 'ततः सः आक्रोशत् — «अहो ! वयं दश प्रस्थिताः । इदानीं नव एव स्मः । नूनम् अस्माकम् एकः नद्यां निमग्नः । तं गवेषयत !» इति ।',
          iast: 'tataḥ saḥ ākrośat — "aho! vayaṁ daśa prasthitāḥ | idānīṁ nava eva smaḥ | nūnam asmākam ekaḥ nadyāṁ nimagnaḥ | taṁ gaveṣayata!" iti |',
        },
        literal_meaning: {
          en: 'Then he cried out: "Alas! Ten of us set out. Now we are only nine! Surely one of us has drowned in the river! Search for him!"',
          dev: 'तदनन्तरं सः उच्चैः आरटत् — «कष्टम्! वयं दश जनाः निर्गताः । अधुना केवलं नव स्मः । निश्चयेन अस्मासु एकः जले मग्नः । तम् अन्विष्यत !» इति ।',
          hi: 'तब वह चिल्ला उठा — «हाय! हम दस लोग चले थे । अब केवल नौ ही हैं । निश्चय ही हममें से एक नदी में डूब गया है । उसे ढूँढ़ो!»',
          kn: 'ಆಗ ಅವನು ಕೂಗಿಕೊಂಡನು — «ಅಯ್ಯೋ! ನಾವು ಹತ್ತು ಜನ ಹೊರಟೆವು. ಈಗ ಕೇವಲ ಒಂಬತ್ತು ಜನ ಮಾತ್ರ ಇದ್ದೇವೆ. ಖಂಡಿತ ನಮ್ಮಲ್ಲಿ ಒಬ್ಬನು ನದಿಯಲ್ಲಿ ಮುಳುಗಿದ್ದಾನೆ. ಅವನನ್ನು ಹುಡುಕಿ!»',
        },
        words: [
          { dev: 'आक्रोशत्', iast: 'ākrośat', category: 'tinganta', upasarga: 'आ', stem_or_dhatu: { en: 'क्रुश् (1P) — to cry out / wail', kn: 'ಆ + ಕ್ರುಶ್ (೧ಪ) — ಕೂಗಿಕೊ' }, gana: { en: '1st (Bhvādi)', kn: '೧ನೇ (ಭ್ವಾದಿ)' }, lakara: { en: 'लङ् (Past Imperfect)', kn: 'ಲಙ್ (ಭೂತಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'एकवचनम् (Sg)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'cried out / wailed', dev: 'उच्चैः अरौत्', hi: 'चिल्ला उठा', kn: 'ಕೂಗಿಕೊಂಡನು' }, context: { en: 'आ + अ + क्रोशत् = आक्रोशत् (Savarṇa-dīrgha).', kn: 'ಆ + ಅ + ಕ್ರೋಶತ್ = ಆಕ್ರೋಶತ್.' } },
          { dev: 'स्मः', iast: 'smaḥ', category: 'tinganta', stem_or_dhatu: { en: 'अस् (2P) — to be', kn: 'ಅಸ್ (೨ಪ) — ಇರು' }, gana: { en: '2nd (Adādi)', kn: '೨ನೇ (ಅದಾದಿ)' }, lakara: { en: 'लट् (Present)', kn: 'ಲಟ್ (ವರ್ತಮಾನಕಾಲ)' }, purusha: 'उत्तमपुरुषः (1st)', vacana: 'बहुवचनम् (Pl)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'we are', dev: 'भवामः', hi: 'हम हैं', kn: 'ನಾವಿದ್ದೇವೆ' }, context: { en: 'अस्मि (I am), स्वः (we two are), स्मः (we are).', kn: 'ಅಸ್ಮಿ, ಸ್ವಃ, ಸ್ಮಃ.' } },
          { dev: 'नूनम्', iast: 'nūnam', category: 'avyaya', artha: { en: 'surely / certainly', dev: 'निश्चयेन', hi: 'निश्चय ही', kn: 'ಖಂಡಿತವಾಗಿ' }, context: { en: 'Indeclinable of certainty.', kn: 'ನಿಶ್ಚಯಾರ್ಥಕ ಅವ್ಯಯ.' } },
          { dev: 'नद्याम्', iast: 'nadyām', category: 'subanta', stem_or_dhatu: { en: 'नदी (f.) — river', kn: 'ನದೀ (ಸ್ತ್ರೀ.) — ನದಿ' }, linga: 'स्त्रीलिङ्गम् (Fem)', vibhakti: 'सप्तमी (7th · Loc)', vacana: 'एकवचनम् (Sg)', artha: { en: 'in the river', dev: 'सरिति', hi: 'नदी में', kn: 'ನದಿಯಲ್ಲಿ' }, context: { en: 'Feminine ī-stem locative singular (नदी → नद्याम्).', kn: 'ಈಕಾರಾಂತ ಸ್ತ್ರೀಲಿಂಗ ಸಪ್ತಮಿ ಏಕವಚನ.' } },
          { dev: 'निमग्नः', iast: 'nimagnaḥ', category: 'subanta', subcategory: { en: 'Past Participle (Kta)', kn: 'ಭೂತಕೃದಂತ (ಕ್ತ)' }, upasarga: 'नि', stem_or_dhatu: { en: 'मस्ज् + क्त — sunk / drowned', kn: 'ನಿ + ಮಸ್ಜ್ + ಕ್ತ — ಮುಳುಗಿದನು' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', pratyaya: { en: 'क्त (नत्व: मस्ज् → मग्न)', kn: 'ಕ್ತ' }, artha: { en: 'has drowned / sunk', dev: 'जले पतितः', hi: 'डूब गया है', kn: 'ಮುಳುಗಿದ್ದಾನೆ' }, context: { en: 'मस्ज् drops स् and takes न for क्त → मग्न.', kn: 'ಮಸ್ಜ್ + ಕ್ತ = ಮಗ್ನ.' } },
          { dev: 'गवेषयत', iast: 'gaveṣayata', category: 'tinganta', stem_or_dhatu: { en: 'गवेष् (10U) — to search for (orig. seek cows!)', kn: 'ಗವೇಷ್ (೧೦ಉ) — ಹುಡುಕು' }, gana: { en: '10th (Curādi)', kn: '೧೦ನೇ (ಚುರಾದಿ)' }, lakara: { en: 'लोट् (Imperative)', kn: 'ಲೋಟ್ (ಆಜ್ಞಾರ್ಥಕ)' }, purusha: 'मध्यमपुरुषः (2nd)', vacana: 'बहुवचनम् (Pl)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'search! (you all)', dev: 'अन्विष्यत', hi: 'खोजो / ढूँढ़ो', kn: 'ಹುಡುಕಿರಿ' }, context: { en: '2nd person plural imperative! Fun etymology: गो + इष् ("to search for lost cows") → गवेषणा ("research/search")!', kn: 'ಮಧ್ಯಮ ಪುರುಷ ಬಹುವಚನ ಲೋಟ್. ಗೋ + ಇಷ್ → ಗವೇಷಯತ!' } },
        ],
        sandhis: [
          { joined_dev: 'एको नद्याम्', joined_iast: 'eko nadyām', split_dev: 'एकः + नद्याम्', split_iast: 'ekaḥ + nadyām', group: 'विसर्गसन्धिः (Visarga)', type: { en: 'Visarga Utva (अः + न् → ओ न्)', kn: 'ವಿಸರ್ಗ ಉತ್ವ ಸಂಧಿ' }, sutra: { en: 'हशि च (6.1.114)', kn: 'ಹಶಿ ಚ' }, rule: { en: 'अः before voiced consonant न् becomes ओ.', kn: 'ನ್ ಮುಂದೆ ಅಃ ಓ ಆಗುತ್ತದೆ.' } },
        ],
        samasas: [],
        highlights: [
          { en: 'Etymology delight: गवेषयत literally meant "go look for lost cattle" (गो + इष्) and became the standard Sanskrit word for "search / research"!', kn: 'ಶಬ್ದವ್ಯುತ್ಪತ್ತಿ: «ಗವೇಷಯತ» (ಗೋ + ಇಷ್) ಎಂದರೆ ಹುಡುಕಿರಿ!' },
        ],
      },
      {
        key: '19.4',
        para: 2,
        dev: 'ततस्तेषामेकैकोऽपि गणनां चकार । परं नवैव दृश्यन्ते । ततस्तेषां व्याकुलीभूतानां महान् कोलाहलः समजनि ।',
        iast: 'tatas teṣām ekaiko\'pi gaṇanāṁ cakāra | paraṁ navaiva dṛśyante | tatas teṣāṁ vyākulībhūtānāṁ mahān kolāhalaḥ samajani |',
        padaccheda: {
          dev: 'ततः तेषाम् एकैकः अपि गणनाम् चकार परम् नव एव दृश्यन्ते ततः तेषाम् व्याकुलीभूतानाम् महान् कोलाहलः समजनि',
          iast: 'tataḥ teṣām ekaikaḥ api gaṇanām cakāra param nava eva dṛśyante tataḥ teṣām vyākulībhūtānām mahān kolāhalaḥ samajani',
        },
        anvaya: {
          dev: 'ततः तेषाम् एकैकः अपि गणनां चकार । परं नव एव दृश्यन्ते । ततः व्याकुलीभूतानां तेषां महान् कोलाहलः समजनि ।',
          iast: 'tataḥ teṣām ekaikaḥ api gaṇanāṁ cakāra | paraṁ nava eva dṛśyante | tataḥ vyākulībhūtānāṁ teṣāṁ mahān kolāhalaḥ samajani |',
        },
        literal_meaning: {
          en: 'Then every single one of them did the counting too. Still, only nine appear! Then a great uproar broke out among those bewildered fools.',
          dev: 'तदनन्तरं तेषु प्रत्येकं जनः सङ्ख्याम् अगणयत् । तथापि नव एव अवलोक्यन्ते । ततः अत्यन्तं खिन्नानां तेषां महाशब्दः उत्पन्नः ।',
          hi: 'तब उनमें से हर एक ने गिनती की । परंतु नौ ही दिखाई देते हैं । तब व्याकुल हुए उन सबका भारी कोलाहल (शोरगुल) मच गया ।',
          kn: 'ಆಗ ಅವರಲ್ಲಿ ಪ್ರತಿಯೊಬ್ಬರೂ ಎಣಿಸಿದರು. ಆದರೂ ಒಂಬತ್ತು ಜನರೇ ಕಾಣುತ್ತಾರೆ! ಆಗ ಗೊಂದಲಗೊಂಡ ಅವರಿಂದ ದೊಡ್ಡ ಕೋಲಾಹಲವುಂಟಾಯಿತು.',
        },
        words: [
          { dev: 'एकैकः', iast: 'ekaikaḥ', category: 'subanta', stem_or_dhatu: { en: 'एकैक (pron.) — every single one / each one', kn: 'ಏಕೈಕ — ಪ್ರತಿಯೊಬ್ಬ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', artha: { en: 'each and every one', dev: 'प्रत्येकः', hi: 'हर एक', kn: 'ಪ್ರತಿಯೊಬ್ಬನೂ' }, context: { en: 'एक + एकः = एकैकः (Vṛddhi Sandhi).', kn: 'ಏಕ + ಏಕಃ = ಏಕೈಕಃ (ವೃದ್ಧಿ ಸಂಧಿ).' } },
          { dev: 'चकार', iast: 'cakāra', category: 'tinganta', stem_or_dhatu: { en: 'कृ (8U) — to do / perform', kn: 'ಕೃ (೮ಉ) — ಮಾಡು' }, gana: { en: '8th (Tanādi)', kn: '೮ನೇ (ತನಾದಿ)' }, lakara: { en: 'लिट् (Perfect Past)', kn: 'ಲಿಟ್ (ಪರೋಕ್ಷ ಭೂತಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'एकवचनम् (Sg)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'did / performed', dev: 'अकरोत्', hi: 'किया', kn: 'ಮಾಡಿದನು' }, context: { en: 'गणनां चकार = counted.', kn: 'ಗಣನಾಂ ಚಕಾರ = ಎಣಿಸಿದನು.' } },
          { dev: 'दृश्यन्ते', iast: 'dṛśyante', category: 'tinganta', stem_or_dhatu: { en: 'दृश् (1P) + यक् — to be seen / appear', kn: 'ದೃಶ್ + ಯಕ್ — ಕಾಣಿಸುತ್ತಾರೆ' }, gana: { en: '1st Passive', kn: 'ಕರ್ಮಣಿ' }, lakara: { en: 'लट् (Present Passive)', kn: 'ಲಟ್ (ಕರ್ಮಣಿ ವರ್ತಮಾನ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'बहुवचनम् (Pl)', pada: 'आत्मनेपदम् (Ātmanepada)', prayoga: 'कर्मणि (Passive)', artha: { en: 'are seen / appear', dev: 'अवलोक्यन्ते', hi: 'दिखाई देते हैं', kn: 'ಕಾಣಿಸುತ್ತಾರೆ' }, context: { en: 'Passive plural matching नव ("nine").', kn: 'ನವ (ಬಹುವಚನ) ಕರ್ಮಕ್ಕೆ ಕರ್ಮಣಿ ಬಹುವಚನ.' } },
          { dev: 'व्याकुलीभूतानाम्', iast: 'vyākulībhūtānām', category: 'subanta', subcategory: { en: 'Cvi Formation + Kta', kn: 'ಚ್ವಿ ಪ್ರತ್ಯಯ + ಕ್ತ' }, stem_or_dhatu: { en: 'व्याकुल + च्वि (ई) + भू + क्त — become perplexed', kn: 'ವ್ಯಾಕುಲ + ಚ್ವಿ + ಭೂ + ಕ್ತ — ಗೊಂದಲಗೊಂಡ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'षष्ठी (6th · Gen)', vacana: 'बहुवचनम् (Pl)', pratyaya: { en: 'च्वि (becoming what one was not) + क्त', kn: 'ಚ್ವಿ + ಕ್ತ' }, artha: { en: 'of those who had grown perplexed', dev: 'पर्याकुलानां जातानाम्', hi: 'व्याकुल हुए (उनका)', kn: 'ಗೊಂದಲಗೊಂಡ (ಅವರ)' }, context: { en: 'Classic Cvi suffix (अभूततद्भावे च्वि): व्याकुल → व्याकुलीभूत ("turned bewildered").', kn: 'ಚ್ವಿ ಪ್ರತ್ಯಯ: ವ್ಯಾಕುಲ → ವ್ಯಾಕುಲೀಭೂತ.' } },
          { dev: 'कोलाहलः', iast: 'kolāhalaḥ', category: 'subanta', stem_or_dhatu: { en: 'कोलाहल (m.) — loud confused noise / uproar', kn: 'ಕೋಲಾಹಲ (ಪುಂ.) — ಗದ್ದಲ / ಕೋಲಾಹಲ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', artha: { en: 'uproar / loud confused noise', dev: 'महाशब्दः', hi: 'कोलाहल / शोरगुल', kn: 'ಕೋಲಾಹಲ / ಗದ್ದಲ' }, context: { en: 'Glossaried at end of lesson: कोलाहल m. a loud and confused noise.', kn: 'ಶಬ್ದಕೋಶದಲ್ಲಿ: ದೊಡ್ಡ ಗದ್ದಲ.' } },
          { dev: 'समजनि', iast: 'samajani', category: 'tinganta', upasarga: 'सम्', stem_or_dhatu: { en: 'जन् (4A) — to arise / be born', kn: 'ಸಮ್ + ಜನ್ — ಉಂಟಾಯಿತು' }, gana: { en: '4th (Divādi)', kn: '೪ನೇ (ದಿವಾದಿ)' }, lakara: { en: 'लुङ् (Aorist Past · चिण्)', kn: 'ಲುಙ್ (ಸಾಮಾನ್ಯ ಭೂತಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'एकवचनम् (Sg)', pada: 'आत्मनेपदम् (Ātmanepada)', prayoga: 'कर्तरि (Active)', artha: { en: 'arose / broke out', dev: 'उत्पन्नः अभवत्', hi: 'उत्पन्न हुआ / मच गया', kn: 'ಉಂಟಾಯಿತು' }, context: { en: 'Elegant classical Ciṇ-aorist of सम् + जन् (जनि → समजनि)!', kn: 'ಸಮ್ + ಜನ್ ಧಾತುವಿನ ಪ್ರಸಿದ್ಧ ಲುಙ್ (ಚಿಣ್) ರೂಪ «ಸಮಜನಿ»!' } },
        ],
        sandhis: [
          { joined_dev: 'एकैकोऽपि', joined_iast: 'ekaiko\'pi', split_dev: 'एक + एकः + अपि', split_iast: 'eka + ekaḥ + api', group: 'स्वरसन्धिः (Vowel)', type: { en: 'Vṛddhi (अ + ए → ऐ) + Utva + Pūrvarūpa (अः + अ → ओऽ)', kn: 'ವೃದ್ಧಿ + ಉತ್ವ + ಪೂರ್ವರೂಪ' }, sutra: { en: 'वृद्धिरेचि + अतो रोरप्लुतादप्लुते + एङः पदान्तादति', kn: 'ವೃದ್ಧಿರೇಚಿ + ಪೂರ್ವರೂಪ' }, rule: { en: 'एक + एकः = एकैकः; एकैकः + अपि = एकैकोऽपि.', kn: 'ಏಕ + ಏಕಃ + ಅಪಿ = ಏಕೈಕೋಽಪಿ.' } },
        ],
        samasas: [],
        highlights: [
          { en: 'Spot the Cvi formation व्याकुलीभूतानाम् ("grown perplexed") and elegant Aorist समजनि ("arose")!', kn: 'ಚ್ವಿ ಪ್ರತ್ಯಯ «ವ್ಯಾಕುಲೀಭೂತಾನಾಮ್» ಮತ್ತು ಲುಙ್ ಭೂತಕಾಲ «ಸಮಜನಿ» ಗಮನಿಸಿ!' },
        ],
      },
      {
        key: '19.5',
        para: 3,
        dev: 'तत्रैव नातिदूरे कस्यचिदृषेः आश्रमोऽवर्तत । तत्र वसन् ऋषिः तेषां विचेष्टितमवलोक्य उच्चैर्जहास । तस्य हासशब्दं श्रुत्वा मूढास्तरसा समुपसृत्य हासकारणमपृच्छन् ।',
        iast: 'tatraiva nātidūre kasyacid ṛṣeḥ āśramo\'vartata | tatra vasan ṛṣiḥ teṣāṁ viceṣṭitam avalokya uccair jahāsa | tasya hāsaśabdaṁ śrutvā mūḍhās tarasā samupasṛtya hāsakāraṇam apṛcchan |',
        padaccheda: {
          dev: 'तत्र एव न अतिदूरे कस्यचित् ऋषेः आश्रमः अवर्तत तत्र वसन् ऋषिः तेषाम् विचेष्टितम् अवलोक्य उच्चैः जहास तस्य हासशब्दम् श्रुत्वा मूढाः तरसा समुपसृत्य हासकारणम् अपृच्छन्',
          iast: 'tatra eva na atidūre kasyacit ṛṣeḥ āśramaḥ avartata tatra vasan ṛṣiḥ teṣām viceṣṭitam avalokya uccaiḥ jahāsa tasya hāsaśabdam śrutvā mūḍhāḥ tarasā samupasṛtya hāsakāraṇam apṛcchan',
        },
        anvaya: {
          dev: 'तत्र एव नातिदूरे कस्यचित् ऋषेः आश्रमः अवर्तत । तत्र वसन् ऋषिः तेषां विचेष्टितम् अवलोक्य उच्चैः जहास । तस्य हासशब्दं श्रुत्वा मूढाः तरसा समुपसृत्य हासकारणम् अपृच्छन् ।',
          iast: 'tatra eva nātidūre kasyacit ṛṣeḥ āśramaḥ avartata | tatra vasan ṛṣiḥ teṣāṁ viceṣṭitam avalokya uccaiḥ jahāsa | tasya hāsaśabdaṁ śrutvā mūḍhāḥ tarasā samupasṛtya hāsakāraṇam apṛcchan |',
        },
        literal_meaning: {
          en: 'Right there, not far away, stood the hermitage of a certain sage. Residing there, the sage observed their antics and laughed aloud. Hearing the sound of his laughter, the fools rushed swiftly up to him and asked the reason for his laughter.',
          dev: 'तत्रैव समीपे कस्यचन मुनेः आश्रमः आसीत् । तत्र निवसन् मुनिः तेषां मूढचेष्टां दृष्ट्वा उच्चस्वरेण अहसत् । तस्य हासध्वनिम् आकर्ण्य मूर्खाः वेगेन समीपं गत्वा हसनस्य हेतुम् अपृच्छन् ।',
          hi: 'वहीं थोड़ी ही दूर पर किसी ऋषि का आश्रम था । वहाँ रहते हुए ऋषि ने उनकी हरकतें देखकर ज़ोर से ठहाका लगाया । उनकी हँसी की आवाज़ सुनकर मूर्ख तेज़ी से पास जाकर हँसने का कारण पूछने लगे ।',
          kn: 'ಅಲ್ಲೇ ಬಹಳ ದೂರವಲ್ಲದ ಕಡೆ ಒಬ್ಬ ಋಷಿಯ ಆಶ್ರಮವಿತ್ತು. ಅಲ್ಲಿ ವಾಸಿಸುತ್ತಿದ್ದ ಋಷಿಯು ಅವರ ಚೇಷ್ಟೆಗಳನ್ನು ನೋಡಿ ಗಟ್ಟಿಯಾಗಿ ನಕ್ಕನು. ಅವನ ನಗುವಿನ ಶಬ್ದವನ್ನು ಕೇಳಿ ಮೂಢರು ವೇಗವಾಗಿ ಹತ್ತಿರ ಬಂದು ನಗುವಿಗೆ ಕಾರಣವೇನೆಂದು ಕೇಳಿದರು.',
        },
        words: [
          { dev: 'ऋषेः', iast: 'ṛṣeḥ', category: 'subanta', stem_or_dhatu: { en: 'ऋषि (m.) — sage / seer', kn: 'ಋಷಿ (ಪುಂ.) — ಋಷಿ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'षष्ठी (6th · Gen)', vacana: 'एकवचनम् (Sg)', artha: { en: 'of a sage', dev: 'मुनेः', hi: 'ऋषि का', kn: 'ಋಷಿಯ' }, context: { en: 'कस्यचित् + ऋषेः = कस्यचिदृषेः (Jaśtva: त् + ऋ → दृ).', kn: 'ಕಸ್ಯಚಿತ್ + ಋಷೇಃ = ಕಸ್ಯಚಿದೃಷೇಃ (ಜಶ್ತ್ವ ಸಂಧಿ).' } },
          { dev: 'अवर्तत', iast: 'avartata', category: 'tinganta', stem_or_dhatu: { en: 'वृत् (1A) — to exist / be situated', kn: 'ವೃತ್ (೧ಆ) — ಇರು' }, gana: { en: '1st (Bhvādi)', kn: '೧ನೇ (ಭ್ವಾದಿ)' }, lakara: { en: 'लङ् (Past Imperfect)', kn: 'ಲಙ್ (ಭೂತಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'एकवचनम् (Sg)', pada: 'आत्मनेपदम् (Ātmanepada)', prayoga: 'कर्तरि (Active)', artha: { en: 'was situated / existed', dev: 'आसीत्', hi: 'था / स्थित था', kn: 'ಇತ್ತು' }, context: { en: 'आश्रमः + अवर्तत = आश्रमोऽवर्तत (Utva + Pūrvarūpa).', kn: 'ಆಶ್ರಮಃ + ಅವರ್ತತ = ಆಶ್ರಮೋಽವರ್ತತ.' } },
          { dev: 'वसन्', iast: 'vasan', category: 'subanta', subcategory: { en: 'Present Participle (Śatṛ)', kn: 'ವರ್ತಮಾನ ಕೃದಂತ (ಶತೃ)' }, stem_or_dhatu: { en: 'वस् (1P) + शतृ — dwelling / residing', kn: 'ವಸ್ + ಶತೃ — ವಾಸಿಸುತ್ತಿರುವ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', pratyaya: { en: 'शतृ', kn: 'ಶತೃ' }, artha: { en: 'dwelling / residing', dev: 'निवसन्', hi: 'रहते हुए', kn: 'ವಾಸಿಸುತ್ತಿದ್ದ' }, context: { en: 'Modifies ऋषिः.', kn: 'ಋಷಿಃ ಪದದ ವಿಶೇಷಣ.' } },
          { dev: 'जहास', iast: 'jahāsa', category: 'tinganta', stem_or_dhatu: { en: 'हस् (1P) — to laugh', kn: 'ಹಸ್ (೧ಪ) — ನಗು' }, gana: { en: '1st (Bhvādi)', kn: '೧ನೇ (ಭ್ವಾದಿ)' }, lakara: { en: 'लिट् (Perfect Past)', kn: 'ಲಿಟ್ (ಪರೋಕ್ಷ ಭೂತಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'एकवचनम् (Sg)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'laughed', dev: 'अहसत्', hi: 'हँसे', kn: 'ನಕ್ಕನು' }, context: { en: 'उच्चैः + जहास = उच्चैर्जहास (Visarga-repha after ऐ before voiced ज्)!', kn: 'ಉಚ್ಚೈಃ + ಜಹಾಸ = ಉಚ್ಚೈರ್ಜಹಾಸ (ವಿಸರ್ಗರೇಫ).' } },
          { dev: 'तरसा', iast: 'tarasā', category: 'subanta', stem_or_dhatu: { en: 'तरस् (n.) — speed / swiftness', kn: 'ತರಸ್ (ನಪುಂ.) — ವೇಗ' }, linga: 'नपुंसकलिङ्गम् (Neut)', vibhakti: 'तृतीया (3rd · Inst)', vacana: 'एकवचनम् (Sg)', artha: { en: 'swiftly / quickly', dev: 'वेगेन', hi: 'तेज़ी से / शीघ्रता से', kn: 'ವೇಗವಾಗಿ' }, context: { en: 'Neuter s-stem instrumental used adverbially! Listed in the Amarakośa synonyms for वेगः at the end of this lesson!', kn: 'ಪಾಠದ ಕೊನೆಯಲ್ಲಿ «ವೇಗಃ» ಪರ್ಯಾಯಪದಗಳಲ್ಲಿ «ತರಸ್» ಇದೆ!' } },
          { dev: 'समुपसृत्य', iast: 'samupasṛtya', category: 'avyaya', upasarga: 'सम् + उप', stem_or_dhatu: { en: 'सृ + ल्यप् — having approached closely', kn: 'ಸಮ್ + ಉಪ + ಸೃ + ಲ್ಯಪ್ — ಹತ್ತಿರ ಬಂದು' }, pratyaya: { en: 'ल्यप् (with तुक् augment त्)', kn: 'ಲ್ಯಪ್ (ತುಕ್)' }, artha: { en: 'having approached', dev: 'समीपं गत्वा', hi: 'पास पहुँचकर', kn: 'ಹತ್ತಿರ ಬಂದು' }, context: { en: 'Two combined upasargas (सम् + उप) + √सृ + तुक् + ल्यप्.', kn: 'ಎರಡು ಉಪಸರ್ಗಗಳ ಸಂಯೋಗ: ಸಮ್ + ಉಪ + ಸೃ + ಲ್ಯಪ್.' } },
          { dev: 'अपृच्छन्', iast: 'apṛcchan', category: 'tinganta', stem_or_dhatu: { en: 'प्रच्छ् (6P) — to ask', kn: 'ಪ್ರಚ್ಛ್ (೬ಪ) — ಕೇಳು' }, gana: { en: '6th (Tudādi)', kn: '೬ನೇ (ತುದಾದಿ)' }, lakara: { en: 'लङ् (Past Imperfect)', kn: 'ಲಙ್ (ಭೂತಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'बहुवचनम् (Pl)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'asked (plural)', dev: 'पृष्टवन्तः', hi: 'पूछा', kn: 'ಕೇಳಿದರು' }, context: { en: '3rd Pl past tense agreeing with मूढाः.', kn: 'ಮೂಢಾಃ ಕರ್ತೃವಿಗೆ ಬಹುವಚನ ಭೂತಕಾಲ.' } },
        ],
        sandhis: [
          { joined_dev: 'कस्यचिदृषेः', joined_iast: 'kasyacid ṛṣeḥ', split_dev: 'कस्यचित् + ऋषेः', split_iast: 'kasyacit + ṛṣeḥ', group: 'व्यञ्जनसन्धिः (Consonant)', type: { en: 'Jaśtva Sandhi (त् + ऋ → दृ)', kn: 'ಜಶ್ತ್ವ ಸಂಧಿ' }, sutra: { en: 'झलां जशोऽन्ते (8.2.39)', kn: 'ಝಲಾಂ ಜಶೋಽಂತೇ' }, rule: { en: 'Final त् voices to द् before vowel ऋ.', kn: 'ಋಕಾರದ ಮುಂದೆ ತ್ ದ್ ಆಗುತ್ತದೆ.' } },
          { joined_dev: 'उच्चैर्जहास', joined_iast: 'uccair jahāsa', split_dev: 'उच्चैः + जहास', split_iast: 'uccaiḥ + jahāsa', group: 'विसर्गसन्धिः (Visarga)', type: { en: 'Visarga-repha (ऐः + ज् → ऐर्ज्)', kn: 'ವಿಸರ್ಗರೇಫ ಸಂಧಿ' }, sutra: { en: 'ससजुषो रुः (8.2.66)', kn: 'ಸಸಜುಷೋ ರುಃ' }, rule: { en: 'Visarga after ऐ before voiced ज् becomes र्.', kn: 'ಐಕಾರದ ನಂತರದ ವಿಸರ್ಗ ಜ್ ಮುಂದೆ ರ್ ಆಗುತ್ತದೆ.' } },
        ],
        samasas: [
          { compound_dev: 'हासशब्दम्', compound_iast: 'hāsaśabdam', vigraha_dev: 'हासस्य शब्दः, तम्', vigraha_iast: 'hāsasya śabdaḥ, tam', type: { en: 'Ṣaṣṭhī Tatpuruṣa', kn: 'ಷಷ್ಠೀ ತತ್ಪುರುಷ' }, meaning: { en: 'the sound of laughter', kn: 'ನಗುವಿನ ಶಬ್ದವನ್ನು' } },
          { compound_dev: 'हासकारणम्', compound_iast: 'hāsakāraṇam', vigraha_dev: 'हासस्य कारणम्', vigraha_iast: 'hāsasya kāraṇam', type: { en: 'Ṣaṣṭhī Tatpuruṣa', kn: 'ಷಷ್ಠೀ ತತ್ಪುರುಷ' }, meaning: { en: 'the cause of laughter', kn: 'ನಗುವಿನ ಕಾರಣವನ್ನು' } },
        ],
        highlights: [
          { en: 'तरसा ("with speed") comes from तरस् — one of the 6 Amarakośa synonyms of वेगः taught in this very lesson!', kn: '«ತರಸಾ» («ವೇಗವಾಗಿ») ಪದವು ಈ ಪಾಠದ «ವೇಗಃ» ಅಮರಕೋಶ ಪರ್ಯಾಯಗಳಲ್ಲಿ ಒಂದಾದ «ತರಸ್» ನಿಂದ ಬಂದಿದೆ!' },
        ],
      },
      {
        key: '19.6',
        para: 3,
        speaker: { dev: 'ऋषिः', iast: 'Ṛṣiḥ (The Sage)' },
        dev: 'ऋषिराह—‘अहो ! अनात्मज्ञा यूयम् । युष्माकमेकैकोऽपि नात्मानमगणयत् तेनायं व्यामोहः सञ्जातः’ इति ।',
        iast: 'ṛṣir āha—\'aho! anātmajñā yūyam | yuṣmākam ekaiko\'pi nātmānam agaṇayat tenāyaṁ vyāmohaḥ sañjātaḥ\' iti |',
        padaccheda: {
          dev: 'ऋषिः आह अहो अनात्मज्ञाः यूयम् युष्माकम् एकैकः अपि न आत्मानम् अगणयत् तेन अयम् व्यामोहः सञ्जातः इति',
          iast: 'ṛṣiḥ āha aho anātmajñāḥ yūyam yuṣmākam ekaikaḥ api na ātmānam agaṇayat tena ayam vyāmohaḥ sañjātaḥ iti',
        },
        anvaya: {
          dev: 'ऋषिः आह — «अहो ! यूयम् अनात्मज्ञाः [स्थ] । युष्माकम् एकैकः अपि आत्मानं न अगणयत्; तेन अयं व्यामोहः सञ्जातः» इति ।',
          iast: 'ṛṣiḥ āha — "aho! yūyam anātmajñāḥ [stha] | yuṣmākam ekaikaḥ api ātmānaṁ na agaṇayat; tena ayaṁ vyāmohaḥ sañjātaḥ" iti |',
        },
        literal_meaning: {
          en: 'The sage replied: "Oh! You are ignorant of yourselves (anātmajñāḥ)! Not a single one of you counted himself; that is how this bewilderment arose!"',
          dev: 'मुनिः अवदत् — «अहो! यूयं स्वयमेव आत्मानं न जानीथ । युष्मासु एकः अपि स्वमात्मानं न अगणयत्, तेन कारणेन अयं भ्रमः उत्पन्नः» इति ।',
          hi: 'ऋषि ने कहा — «अहो! तुम सब अनात्मज्ञ (स्वयं को न जानने वाले) हो । तुममें से किसी एक ने भी अपने आप को नहीं गिना, इसी से यह भ्रम (व्यामोह) उत्पन्न हुआ है ।»',
          kn: 'ಋಷಿಯು ಹೇಳಿದನು — «ಅಹೋ! ನೀವು ನಿಮ್ಮನ್ನೇ ಅರಿಯದವರು (ಅನಾತ್ಮಜ್ಞರು)! ನಿಮ್ಮಲ್ಲಿ ಒಬ್ಬರೂ ತಮ್ಮನ್ನು ತಾವೇ ಎಣಿಸಿಕೊಳ್ಳಲಿಲ್ಲ; ಅದರಿಂದಲೇ ಈ ಗೊಂದಲ ಉಂಟಾಗಿದೆ!»',
        },
        words: [
          { dev: 'अनात्मज्ञाः', iast: 'anātmajñāḥ', category: 'subanta', stem_or_dhatu: { en: 'अनात्मज्ञ (a.) — not knowing oneself (double entendre!)', kn: 'ಅನಾತ್ಮಜ್ಞ (ವಿ.) — ತನ್ನನ್ನು ಅರಿಯದವನು' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'बहुवचनम् (Pl)', samasa_ref: 'अनात्मज्ञाः', artha: { en: 'those who do not know themselves', dev: 'आत्मानम् अजानन्तः', hi: 'स्वयं को न जानने वाले', kn: 'ತಮ್ಮನ್ನು ತಾವೇ ಅರಿಯದವರು' }, context: { en: 'Brilliant Vedāntic pun: both "failing to count oneself" AND "lacking Self-knowledge (आत्मज्ञानम्)"!', kn: 'ವೇದಾಂತದ ಅದ್ಭುತ ಶ್ಲೇಷೆ: ತಮ್ಮನ್ನು ಎಣಿಸದವರು ಮತ್ತು ಆತ್ಮಜ್ಞಾನ ಇಲ್ಲದವರು!' } },
          { dev: 'यूयम्', iast: 'yūyam', category: 'subanta', stem_or_dhatu: { en: 'युष्मद् — you (plural)', kn: 'ಯುಷ್ಮದ್ — ನೀವು' }, linga: 'त्रिलिङ्गम् (All)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'बहुवचनम् (Pl)', artha: { en: 'you (all)', dev: 'यूयम्', hi: 'तुम सब', kn: 'ನೀವು' }, context: { en: 'Nominative plural of युष्मद् (त्वम्, युवाम्, यूयम्).', kn: 'ಯುಷ್ಮದ್ ಪ್ರಥಮಾ ಬಹುವಚನ.' } },
          { dev: 'आत्मानम्', iast: 'ātmānam', category: 'subanta', stem_or_dhatu: { en: 'आत्मन् (m.) — self / oneself', kn: 'ಆತ್ಮನ್ (ಪುಂ.) — ತನ್ನನ್ನು ತಾನು' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'द्वितीया (2nd · Acc)', vacana: 'एकवचनम् (Sg)', karaka: { en: 'Karma (Reflexive object of अगणयत्)', kn: 'ಕರ್ಮ' }, artha: { en: 'himself / oneself', dev: 'स्वम्', hi: 'अपने आप को', kn: 'ತನ್ನನ್ನು ತಾನು' }, context: { en: 'अन्-stem masculine accusative singular (आत्मा → आत्मानम्).', kn: 'ಅನ್-ಅಂತ ಪುಂಲಿಂಗ ದ್ವಿತೀಯಾ ಏಕವಚನ.' } },
          { dev: 'अगणयत्', iast: 'agaṇayat', category: 'tinganta', stem_or_dhatu: { en: 'गण् (10U) — to count', kn: 'ಗಣ್ (೧೦ಉ) — ಎಣಿಸು' }, gana: { en: '10th (Curādi)', kn: '೧೦ನೇ (ಚುರಾದಿ)' }, lakara: { en: 'लङ् (Past Imperfect)', kn: 'ಲಙ್ (ಭೂತಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'एकवचनम् (Sg)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'counted', dev: 'गणयामास', hi: 'गिना', kn: 'ಎಣಿಸಿದನು' }, context: { en: 'Compare Laṅ अगणयत् here with Periphrastic Liṭ गणयामास in 19.2!', kn: 'ಲಙ್ «ಅಗಣಯತ್» ಮತ್ತು ಲಿಟ್ «ಗಣಯಾಮಾಸ» (೧೯.೨) ಹೋಲಿಸಿ!' } },
          { dev: 'व्यामोहः', iast: 'vyāmohaḥ', category: 'subanta', upasarga: 'वि + आ', stem_or_dhatu: { en: 'व्यामोह (m.) — perplexity / delusion', kn: 'ವ್ಯಾಮೋಹ (ಪುಂ.) — ಗೊಂದಲ / ಭ್ರಮೆ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', artha: { en: 'perplexity / delusion', dev: 'भ्रमः', hi: 'भ्रम / व्यामोह', kn: 'ಗೊಂದಲ / ಭ್ರಮೆ' }, context: { en: 'वि + आ + मुह् + घञ्. Glossaried at end of lesson!', kn: 'ವಿ + ಆ + ಮುಹ್ → ವ್ಯಾಮೋಹ.' } },
          { dev: 'सञ्जातः', iast: 'sañjātaḥ', category: 'subanta', subcategory: { en: 'Past Participle (Kta)', kn: 'ಭೂತಕೃದಂತ (ಕ್ತ)' }, upasarga: 'सम्', stem_or_dhatu: { en: 'जन् + क्त — arose / came about', kn: 'ಸಮ್ + ಜನ್ + ಕ್ತ — ಉಂಟಾಯಿತು' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', pratyaya: { en: 'क्त', kn: 'ಕ್ತ' }, artha: { en: 'has arisen / happened', dev: 'उत्पन्नः', hi: 'उत्पन्न हुआ', kn: 'ಉಂಟಾಯಿತು' }, context: { en: 'सम् + जातः = सञ्जातः (Parasavarṇa before palatal ज्).', kn: 'ಸಮ್ + ಜಾತಃ = ಸಂಜಾತಃ.' } },
        ],
        sandhis: [
          { joined_dev: 'ऋषिराह', joined_iast: 'ṛṣir āha', split_dev: 'ऋषिः + आह', split_iast: 'ṛṣiḥ + āha', group: 'विसर्गसन्धिः (Visarga)', type: { en: 'Visarga-repha (इः + आ → इरा)', kn: 'ವಿಸರ್ಗರೇಫ ಸಂಧಿ' }, sutra: { en: 'ससजुषो रुः (8.2.66)', kn: 'ಸಸಜುಷೋ ರುಃ' }, rule: { en: 'Visarga after इ before vowel आ becomes र्.', kn: 'ಇಕಾರದ ನಂತರದ ವಿಸರ್ಗ ಆ ಮುಂದೆ ರ್ ಆಗುತ್ತದೆ.' } },
          { joined_dev: 'नात्मानम्', joined_iast: 'nātmānam', split_dev: 'न + आत्मानम्', split_iast: 'na + ātmānam', group: 'स्वरसन्धिः (Vowel)', type: { en: 'Savarṇa-dīrgha Sandhi (अ + आ → आ)', kn: 'ಸವರ್ಣದೀರ್ಘ ಸಂಧಿ' }, sutra: { en: 'अकः सवर्णे दीर्घः (6.1.101)', kn: 'ಅಕಃ ಸವರ್ಣೇ ದೀರ್ಘಃ' }, rule: { en: 'अ + आ → आ.', kn: 'ಅ + ಆ → ಆ.' } },
        ],
        samasas: [
          { compound_dev: 'अनात्मज्ञाः', compound_iast: 'anātmajñāḥ', vigraha_dev: 'आत्मानं जानन्ति इति आत्मज्ञाः; न आत्मज्ञाः इति अनात्मज्ञाः', vigraha_iast: 'ātmānaṁ jānanti iti ātmajñāḥ; na ātmajñāḥ', type: { en: 'Nañ-Tatpuruṣa (over Upapada Tatpuruṣa)', kn: 'ನಞ್-ತತ್ಪುರುಷ (ಉಪಪದ ಗರ್ಭಿತ)' }, meaning: { en: 'those who do not know themselves', kn: 'ತಮ್ಮನ್ನು ತಾವೇ ಅರಿಯದವರು' } },
        ],
        highlights: [
          { en: 'The philosophical punchline of the whole story: «अहो ! अनात्मज्ञा यूयम् !» — a double-meaning pun on forgetting oneself in counting and in Vedānta!', kn: 'ಕಥೆಯ ಹೃದಯಭಾಗ: «ಅಹೋ! ಅನಾತ್ಮಜ್ಞಾ ಯೂಯಮ್!» — ವೇದಾಂತದ ದಶಮ-ನ್ಯಾಯ!' },
        ],
      },
      {
        key: '19.7',
        para: 4,
        dev: 'तदाकर्ण्य ते मूढाः सलज्जमधोमुखाः प्रययुः ।',
        iast: 'tad ākarṇya te mūḍhāḥ salajjam adhomukhāḥ prayayuḥ |',
        padaccheda: {
          dev: 'तत् आकर्ण्य ते मूढाः सलज्जम् अधोमुखाः प्रययुः',
          iast: 'tat ākarṇya te mūḍhāḥ salajjam adhomukhāḥ prayayuḥ',
        },
        anvaya: {
          dev: 'तत् आकर्ण्य ते मूढाः सलज्जम् अधोमुखाः प्रययुः ।',
          iast: 'tat ākarṇya te mūḍhāḥ salajjam adhomukhāḥ prayayuḥ |',
        },
        literal_meaning: {
          en: 'Hearing that, those fools departed in embarrassment with downcast faces.',
          dev: 'तद् वचनं श्रुत्वा ते मूर्खाः लज्जया सह अवनतवदनाः प्रस्थिताः ।',
          hi: 'वह सुनकर वे मूर्ख लज्जित होकर सिर झुकाए चल दिए ।',
          kn: 'ಅದನ್ನು ಕೇಳಿ ಆ ಮೂಢರು ನಾಚಿಕೆಯಿಂದ ತಲೆತಗ್ಗಿಸಿ ಹೊರಟುಹೋದರು.',
        },
        words: [
          { dev: 'आकर्ण्य', iast: 'ākarṇya', category: 'avyaya', upasarga: 'आ', stem_or_dhatu: { en: 'कर्ण् (10U) + ल्यप् — having heard', kn: 'ಆ + ಕರ್ಣ್ + ಲ್ಯಪ್ — ಕೇಳಿ' }, pratyaya: { en: 'ल्यप्', kn: 'ಲ್ಯಪ್' }, artha: { en: 'having heard', dev: 'श्रुत्वा', hi: 'सुनकर', kn: 'ಕೇಳಿ' }, context: { en: 'तत् + आकर्ण्य = तदाकर्ण्य (Jaśtva Sandhi: त् + आ → दा).', kn: 'ತತ್ + ಆಕರ್ಣ್ಯ = ತದಾಕರ್ಣ್ಯ (ಜಶ್ತ್ವ ಸಂಧಿ).' } },
          { dev: 'सलज्जम्', iast: 'salajjam', category: 'avyaya', samasa_ref: 'सलज्जम्', artha: { en: 'bashfully / with embarrassment', dev: 'लज्जया सहितम्', hi: 'लज्जापूर्वक', kn: 'ನಾಚಿಕೆಯಿಂದ' }, context: { en: 'Adverbial compound (लज्जया सहितं यथा स्यात् तथा).', kn: 'ಕ್ರಿಯಾವಿಶೇಷಣ (ಲಜ್ಜೆಯೊಡನೆ).' } },
          { dev: 'अधोमुखाः', iast: 'adhomukhāḥ', category: 'subanta', stem_or_dhatu: { en: 'अधोमुख (a.) — with downcast faces', kn: 'ಅಧೋಮುಖ (ವಿ.) — ತಲೆತಗ್ಗಿಸಿದ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'बहुवचनम् (Pl)', samasa_ref: 'अधोमुखाः', artha: { en: 'with heads hung down / downcast', dev: 'अवनतवदनाः', hi: 'नीचे मुँह किए हुए', kn: 'ತಲೆತಗ್ಗಿಸಿದವರಾಗಿ' }, context: { en: 'Bahuvrīhi: अधः मुखं येषां ते (अधस् + मुख → अधोमुख).', kn: 'ಬಹುವ್ರೀಹಿ ಸಮಾಸ.' } },
          { dev: 'प्रययुः', iast: 'prayayuḥ', category: 'tinganta', upasarga: 'प्र', stem_or_dhatu: { en: 'या (2P) — to go forth / depart', kn: 'ಪ್ರ + ಯಾ (೨ಪ) — ಹೊರಟುಹೋಗು' }, gana: { en: '2nd (Adādi)', kn: '೨ನೇ (ಅದಾದಿ)' }, lakara: { en: 'लिट् (Perfect Past)', kn: 'ಲಿಟ್ (ಪರೋಕ್ಷ ಭೂತಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'बहुवचनम् (Pl)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'went away / departed', dev: 'प्रस्थिताः / अगच्छन्', hi: 'चल दिए', kn: 'ಹೊರಟುಹೋದರು' }, context: { en: 'Liṭ of या: ययौ (sg), ययतुः (du), ययुः (pl) → प्रययुः.', kn: 'ಯಾ ಧಾತುವಿನ ಲಿಟ್ ಬಹುವಚನ (ಯಯೌ → ಯಯುಃ).' } },
        ],
        sandhis: [
          { joined_dev: 'तदाकर्ण्य', joined_iast: 'tad ākarṇya', split_dev: 'तत् + आकर्ण्य', split_iast: 'tat + ākarṇya', group: 'व्यञ्जनसन्धिः (Consonant)', type: { en: 'Jaśtva Sandhi (त् + आ → दा)', kn: 'ಜಶ್ತ್ವ ಸಂಧಿ' }, sutra: { en: 'झलां जशोऽन्ते (8.2.39)', kn: 'ಝಲಾಂ ಜಶೋಽಂತೇ' }, rule: { en: 'Word-final त् voices to द् before vowel आ.', kn: 'ಆಕಾರದ ಮುಂದೆ ತ್ ದ್ ಆಗುತ್ತದೆ.' } },
        ],
        samasas: [
          { compound_dev: 'अधोमुखाः', compound_iast: 'adhomukhāḥ', vigraha_dev: 'अधः मुखं येषां ते', vigraha_iast: 'adhaḥ mukhaṁ yeṣāṁ te', type: { en: 'Bahuvrīhi (Possessive)', kn: 'ಬಹುವ್ರೀಹಿ ಸಮಾಸ' }, meaning: { en: 'with downcast faces', kn: 'ತಲೆತಗ್ಗಿಸಿದವರು' } },
          { compound_dev: 'सलज्जम्', compound_iast: 'salajjam', vigraha_dev: 'लज्जया सहितम् (क्रियाविशेषणम्)', vigraha_iast: 'lajjayā sahitam', type: { en: 'Avyayībhāva / Sahabahuvrīhi (adv.)', kn: 'ಅವ್ಯಯೀಭಾವ / ಸಹಬಹುವ್ರೀಹಿ' }, meaning: { en: 'shamefacedly / with embarrassment', kn: 'ನಾಚಿಕೆಯಿಂದ' } },
        ],
        highlights: [
          { en: 'Crisp closing sentence packing Jaśtva (तदाकर्ण्य), Bahuvrīhi (अधोमुखाः), and Liṭ plural (प्रययुः)!', kn: 'ಸಂಕ್ಷಿಪ್ತ ಸಮಾರೋಪ ವಾಕ್ಯ: ಜಶ್ತ್ವ (ತದಾಕರ್ಣ್ಯ), ಬಹುವ್ರೀಹಿ (ಅಧೋಮುಖಾಃ), ಲಿಟ್ (ಪ್ರಯಯುಃ)!' },
        ],
      },
    ],
    questions: [
      { q: '१. दश मूढाः कुत्र प्रस्थिताः ?', a: 'दश मूढाः देशाटनाय प्रस्थिताः ।', en: 'Where did the ten fools set out? — They set out to tour the country.' },
      { q: '२. कथं नदीमतरन् ?', a: 'ते बाहुभ्यां तरन्तः कथमपि नदीमतरन् ।', en: 'How did they cross the river? — Swimming with their arms, they somehow got across.' },
      { q: '३. तेषां व्याकुलीभावस्य को हेतुः ?', a: 'तेषामेकैकोऽपि आत्मानं न अगणयत्, अतः नवैव दृश्यन्ते, दशमः नद्यां निमग्नः इति भ्रमः तेषां व्याकुलीभावस्य हेतुः ।', en: 'What caused their perplexity? — Each forgot to count himself, so only nine appeared and they thought the tenth had drowned.' },
      { q: '४. ऋषिः कुत उच्चैर्जहास ?', a: 'आश्रमे वसन् ऋषिः तेषां मूढानां विचेष्टितम् अवलोक्य उच्चैर्जहास ।', en: 'Why did the sage laugh aloud? — Upon observing the foolish antics of the ten men.' },
      { q: '५. स तान् किमाह ?', a: '«अहो ! अनात्मज्ञा यूयम् । युष्माकमेकैकोऽपि नात्मानमगणयत् तेनायं व्यामोहः सञ्जातः» इति स तानाह ।', en: 'What did he say to them? — "You are ignorant of yourselves! None of you counted himself; hence this confusion arose."' },
      { q: '६. मूढाः कथं ययुः ?', a: 'तदाकर्ण्य मूढाः सलज्जम् अधोमुखाः प्रययुः ।', en: 'How did the fools leave? — Bashfully, with downcast faces.' },
    ],
    grammarNotes: [
      {
        title: { en: '2) Jaśtva Sandhi (जश्त्व सन्धिः · झलां जशोऽन्ते)', dev: '२) जश्त्व सन्धिः (जश् = ज, ब, ग, ड, द वर्णाः)', hi: '२) जश्त्व संधि (पदांत प्रथम वर्ण का तृतीय वर्ण होना)', kn: '೨) ಜಶ್ತ್ವ ಸಂಧಿ (ಪದಾಂತ ಪ್ರಥಮಾಕ್ಷರವು ತೃತೀಯಾಕ್ಷರವಾಗುವುದು)' },
        explanation: {
          en: 'When a word-final consonant of the 1st/2nd series (क्, च्, ट्, त्, प्) is followed by a vowel or a voiced consonant, it softens to its own class\'s 3rd (voiced unaspirated) consonant — a «जश्» letter (ग्, ज्, ड्, द्, ब्) (Pāṇini 8.2.39).',
          dev: 'पदान्ते स्थितानां झल्-वर्णानां (क्, ट्, त्, प् इत्यादीनां) स्वरे मृदुव्यञ्जने वा परे स्ववर्गस्य तृतीयः वर्णः (जश् = ज, ब, ग, ड, द) भवति —',
          hi: 'पदांत क्, च्, ट्, त्, प् के बाद स्वर या मृदु व्यंजन आने पर वे अपने ही वर्ग के तीसरे वर्ण (ग्, ज्, ड्, द्, ब्) में बदल जाते हैं —',
          kn: 'ಪದಾಂತ ಕ್, ಚ್, ಟ್, ತ್, ಪ್ ನಂತರ ಸ್ವರ ಅಥವಾ ಮೃದು ವ್ಯಂಜನ ಬಂದಾಗ ಅವು ತಮ್ಮದೇ ವರ್ಗದ ಮೂರನೇ ಅಕ್ಷರ (ಗ್, ಜ್, ಡ್, ದ್, ಬ್) ಆಗುತ್ತವೆ —',
        },
        examples: [
          { left: 'वाक् + रसः (क् → ग्)', right: 'वाग्रसः (essence/flavour of speech)' },
          { left: 'सम्राट् + भरति (ट् → ड्)', right: 'सम्राड्भरति (the emperor supports)' },
          { left: 'किञ्चित् + दूरम् (त् → द्)', right: 'किञ्चिद्दूरम् (a little distance)' },
          { left: 'अप् + धारा (प् → ब्)', right: 'अब्धारा (stream of water)' },
        ],
      },
      {
        title: { en: '3) Upasarga-Induced Meaning Shifts of √स्था (तिष्ठति)', dev: '३) उपसर्गयोगादर्थभेदः — स्था (तिष्ठति)', hi: '३) उपसर्ग योग से «स्था» धातु के अर्थ-भेद', kn: '೩) ಉಪಸರ್ಗಯೋಗದಿಂದ «ಸ್ಥಾ» ಧಾತುವಿನ ಅರ್ಥಭೇದ' },
        explanation: {
          en: 'Root «स्था» (तिष्ठति — "to stand") not only changes meaning with Upasargas, it also switches to Ātmanepada with several prefixes (Pāṇini 1.3.22 समवप्रविभ्यः स्थः):',
          dev: '‘स्था’ (तिष्ठति) धातौ उपसर्गयोगात् अर्थभेदः पदभेदश्च (आत्मनेपदम् अपि) जायते —',
          hi: '«स्था» (तिष्ठति — ठहरना) धातु के साथ विभिन्न उपसर्ग जुड़ने पर अर्थ व पद (आत्मनेपद) बदलते हैं —',
          kn: '«ಸ್ಥಾ» (ತಿಷ್ಠತಿ) ಧಾತುವಿಗೆ ಉಪಸರ್ಗಗಳು ಸೇರಿದಾಗ ಅರ್ಥ ಮತ್ತು ಪದ (ಆತ್ಮನೇಪದ) ಹೇಗೆ ಬದಲಾಗುತ್ತದೆ ನೋಡಿ —',
        },
        examples: [
          { left: 'अनु + तिष्ठति', right: 'अनुतिष्ठति (performs / practices)' },
          { left: 'अधि + तिष्ठते', right: 'अधितिष्ठते (presides / sets / stands upon)' },
          { left: 'उप + तिष्ठति / उपतिष्ठते', right: 'उपतिष्ठति / उपतिष्ठते (approaches / worships)' },
          { left: 'सम् + तिष्ठते', right: 'सन्तिष्ठते (ends / abides well)' },
        ],
      },
    ],
    synonyms: [
      { head: 'मूढः (६ · Fool)', en: '6 Synonyms of Fool (Amarakośa)', verse: 'अज्ञे मूढयथाजातमूर्खवैधेयबालिशाः ।', list: ['अज्ञः', 'मूढः', 'यथाजातः', 'मूर्खः', 'वैधेयः', 'बालिशः'] },
      { head: 'वेगः (६ · Speed)', en: '6 Synonyms of Speed (Amarakośa)', verse: 'जवो वेगस्तथा रंहस्तरसी तु रयः स्यदः ।', list: ['जवः', 'वेगः', 'रंहः', 'तरः', 'रयः', 'स्यदः'] },
      { head: 'तीरम् (५ · Bank/Shore)', en: '5 Synonyms of River-Bank (Amarakośa)', verse: 'कूलं रोधश्च तीरं च प्रतीरं च तटं त्रिषु ॥', list: ['कूलम्', 'रोधः', 'तीरम्', 'प्रतीरम्', 'तटम् (तटः/तटी)'] },
    ],
    glossary: [
      { dev: 'पारम्', pos: 'n.', en: 'opposite bank of a river', hi: 'नदी का दूसरा किनारा', kn: 'ನದಿಯ ಆಚೆ ದಡ' },
      { dev: 'एकैकशः', pos: 'in.', en: 'one by one', hi: 'एक-एक करके', kn: 'ಒಬ್ಬೊಬ್ಬರಾಗಿ' },
      { dev: 'एकैक', pos: 'm.', en: 'every one', hi: 'हर एक, प्रत्येक', kn: 'ಪ್ರತಿಯೊಬ್ಬ' },
      { dev: 'व्याकुलीभूत', pos: 'm. a.', en: 'perplexed', hi: 'व्याकुल हुआ', kn: 'ಗೊಂದಲಗೊಂಡ' },
      { dev: 'कोलाहल', pos: 'm.', en: 'a loud and confused noise', hi: 'शोरगुल, कोलाहल', kn: 'ಗದ್ದಲ, ಕೋಲಾಹಲ' },
      { dev: 'अनात्मज्ञ', pos: 'a. m.', en: 'one who does not know himself', hi: 'स्वयं को न जानने वाला', kn: 'ತನ್ನನ್ನು ತಾನು ಅರಿಯದವನು' },
      { dev: 'व्यामोह', pos: 'm.', en: 'perplexity, delusion', hi: 'भ्रम, व्यामोह', kn: 'ಗೊಂದಲ, ಭ್ರಮೆ' },
      { dev: 'स्रज्', pos: 'f.', en: 'a garland', hi: 'माला', kn: 'ಹೂಮಾಲೆ' },
      { dev: 'सम्राज्', pos: 'm.', en: 'a paramount sovereign', hi: 'सम्राट्, चक्रवर्ती', kn: 'ಸಾಮ್ರಾಟ, ಚಕ್ರವರ್ತಿ' },
    ],
  };
})();
