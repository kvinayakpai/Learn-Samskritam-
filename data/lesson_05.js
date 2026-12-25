/* data/lesson_05.js — Lesson 5: श्रीरामपट्टाभिषेकः (पद्यपाठः) (Book pp. 14–17, PDF pp. 18–21)
 * 9 Anuṣṭup ślokas excerpted from Śrī-Rāmodanta + Maṅgala-śloka + Characters + Visarga-repha + Active Voice.
 */
(function () {
  'use strict';
  window.PRATHAMADARSA_LESSONS = window.PRATHAMADARSA_LESSONS || {};

  window.PRATHAMADARSA_LESSONS[5] = {
    id: 5,
    bookPages: '14–17',
    pdfPages: '18–21',
    kind: 'verse',
    illustration: 'assets/lesson_05.png',
    illustrationCaption: {
      en: 'Śrī Sītā-Lakṣmaṇa-Bharata-Śatrughna-Hanūmat-sameta Śrī Rāmacandra Paṭṭābhiṣeka (Book p. 14)',
      dev: 'श्रीसीता-लक्ष्मण-भरत-शत्रुघ्न-हनूमत्समेत-श्रीरामचन्द्रस्वामी (पृष्ठम् १४)',
      hi: 'श्रीसीता-लक्ष्मण-भरत-शत्रुघ्न-हनूमत्समेत श्रीरामचंद्र पट्टाभिषेक (पृष्ठ १४)',
      kn: 'ಶ್ರೀಸೀತಾ-ಲಕ್ಷ್ಮಣ-ಭರತ-ಶತ್ರುಘ್ನ-ಹನೂಮತ್ಸಮೇತ ಶ್ರೀರಾಮಪಟ್ಟಾಭಿಷೇಕ (ಪುಟ ೧೪)',
    },
    title: {
      dev: 'श्रीरामपट्टाभिषेकः (पद्यपाठः)',
      iast: 'Śrīrāmapaṭṭābhiṣekaḥ',
      en: 'Coronation of Śrī Rāma (Verse)',
      hi: 'श्रीरामपट्टाभिषेक (पद्यपाठ)',
      kn: 'ಶ್ರೀರಾಮಪಟ್ಟಾಭಿಷೇಕ (ಪದ್ಯಪಾಠ)',
    },
    summary: {
      en: 'The book\'s first verse lesson (Padyapāṭha): 9 melodious Anuṣṭup ślokas from Śrī-Rāmodanta celebrating Śrī Rāma\'s coronation in Ayodhyā, followed by the beloved Maṅgala-śloka. Introduces poetic Anvaya (prose order), Perfect tense (Liṭ: प्रापुः, चक्रुः, लेभे, विरराज, रेजुः, ररक्ष), Visarga-repha Sandhi (ः → र्), and Active Voice (Kartari Prayoga).',
      dev: 'पुस्तकस्य प्रथमः पद्यपाठः — श्रीरामोदन्तात् उद्धृताः नव अनुष्टुप्श्लोकाः मङ्गलश्लोकश्च । अत्र श्लोकान्वयः, लिट्लकारः (प्रापुः, चक्रुः, लेभे, विरराज, रेजुः, ररक्ष), विसर्गरेफसन्धिः, कर्तरि प्रयोगश्च शिक्ष्यन्ते ।',
      hi: 'पुस्तक का प्रथम पद्यपाठ — श्रीरामोदन्त से उद्धृत ९ अनुष्टुप् श्लोक और मंगलश्लोक । श्लोकान्वय, परोक्ष भूतकाल (लिट्), विसर्ग-रेफ संधि और कर्तृवाच्य का अभ्यास ।',
      kn: 'ಪುಸ್ತಕದ ಮೊದಲ ಪದ್ಯಪಾಠ — ಶ್ರೀರಾಮೋದಂತದಿಂದ ಆಯ್ದ ೯ ಅನುಷ್ಟುಪ್ ಶ್ಲೋಕಗಳು ಮತ್ತು ಮಂಗಳಶ್ಲೋಕ. ಶ್ಲೋಕಾನ್ವಯ, ಲಿಟ್ ಲಕಾರ, ವಿಸರ್ಗರೇಫ ಸಂಧಿ ಮತ್ತು ಕರ್ತರಿ ಪ್ರಯೋಗವನ್ನು ಕಲಿಸುತ್ತದೆ.',
    },
    characters: [
      { name: 'श्रीराम', en: 'The Lord of Ayodhyā and the Hero of the mighty Epic Rāmāyaṇa.', hi: 'अयोध्या के स्वामी और महाकाव्य रामायण के नायक ।', kn: 'ಅಯೋಧ್ಯೆಯ ಅಧಿಪತಿ ಮತ್ತು ಮಹಾಕಾವ್ಯ ರಾಮಾಯಣದ ನಾಯಕ.' },
      { name: 'सीता', en: 'The Ideal wife of Śrī Rāma and the Heroine of Rāmāyaṇa.', hi: 'श्रीराम की आदर्श पत्नी और रामायण की नायिका ।', kn: 'ಶ್ರೀರಾಮನ ಆದರ್ಶ ಪತ್ನಿ ಮತ್ತು ರಾಮಾಯಣದ ನಾಯಕಿ.' },
      { name: 'लक्ष्मण, भरत, शत्रुघ्न', en: 'The three Ideal younger brothers of Śrī Rāma.', hi: 'श्रीराम के तीन आदर्श अनुज ।', kn: 'ಶ್ರೀರಾಮನ ಮೂವರು ಆದರ್ಶ ತಮ್ಮಂದಿರು.' },
      { name: 'हनूमान्', en: 'The Ideal Śrī-Rāma-bhakta and the Minister of Sugrīva.', hi: 'आदर्श श्रीरामभक्त और सुग्रीव के मंत्री ।', kn: 'ಆದರ್ಶ ಶ್ರೀರಾಮಭಕ್ತ ಮತ್ತು ಸುಗ್ರೀವನ ಮಂತ್ರಿ.' },
      { name: 'सुग्रीव', en: 'The Monkey King of Kiṣkindhā and the friend of Śrī Rāma.', hi: 'किष्किंधा के वानरराज और श्रीराम के मित्र ।', kn: 'ಕಿಷ್ಕಿಂಧೆಯ ವಾನರರಾಜ ಮತ್ತು ಶ್ರೀರಾಮನ ಮಿತ್ರ.' },
      { name: 'वसिष्ठ', en: 'The Celebrated Sage and the family Priest of Śrī Rāma.', hi: 'प्रसिद्ध महर्षि और श्रीराम के कुलगुरु ।', kn: 'ಪ್ರಸಿದ್ಧ ಮಹರ್ಷಿ ಮತ್ತು ಶ್ರೀರಾಮನ ಕುಲಗುರು.' },
      { name: 'रावण', en: 'The Rākṣasa King of Laṅkā and the foe of Śrī Rāma.', hi: 'लंका का राक्षसराज और श्रीराम का शत्रु ।', kn: 'ಲಂಕೆಯ ರಾಕ್ಷಸರಾಜ ಮತ್ತು ಶ್ರೀರಾಮನ ಶತ್ರು.' },
    ],
    sentences: [
      {
        key: '5.1',
        para: 1,
        isVerse: true,
        chandas: { dev: 'अनुष्टुप्', iast: 'Anuṣṭup', syllables: { en: '8 × 4 = 32 syllables', kn: '೮ × ೪ = ೩೨ ಅಕ್ಷರಗಳು' } },
        dev: 'अथायोध्यानिवसास्ते जनास्सर्वेऽपि तोषिताः ।\nअभिगम्याब्रुवन् रामं धन्या वयमिति द्रुतम् ॥ १',
        iast: 'athāyodhyānivāsās te janās sarve\'pi toṣitāḥ |\nabhigamyābruvan rāmaṁ dhanyā vayam iti drutam || 1',
        padaccheda: { dev: 'अथ अयोध्यानिवसाः ते जनाः सर्वे अपि तोषिताः अभिगम्य अब्रुवन् रामम् धन्याः वयम् इति द्रुतम्', iast: 'atha ayodhyānivāsāḥ te janāḥ sarve api toṣitāḥ abhigamya abruvan rāmam dhanyāḥ vayam iti drutam' },
        anvaya: { dev: 'अथ तोषिताः ते सर्वे अपि अयोध्यानिवसाः जनाः द्रुतं रामम् अभिगम्य "वयं धन्याः [स्मः]" इति अब्रुवन् ।', iast: 'atha toṣitāḥ te sarve api ayodhyānivāsāḥ janāḥ drutaṁ rāmam abhigamya "vayaṁ dhanyāḥ [smaḥ]" iti abruvan |' },
        literal_meaning: {
          en: 'Then all those delighted residents of Ayodhyā quickly approached Rāma and exclaimed: "We are truly blessed!"',
          dev: 'तदनन्तरं प्रसन्नाः ते सर्वे अयोध्यावासिनः जनाः शीघ्रं रामं प्राप्य «वयं कृतार्थाः» इति अवदन् ।',
          hi: 'तब प्रसन्न हुए वे समस्त अयोध्यावासी शीघ्र ही श्रीराम के पास जाकर बोले — «हम धन्य हो गए!»',
          kn: 'ಆಗ ಸಂತುಷ್ಟರಾದ ಆ ಎಲ್ಲ ಅಯೋಧ್ಯಾನಿವಾಸಿಗಳೂ ಬೇಗನೆ ಶ್ರೀರಾಮನ ಬಳಿ ಬಂದು «ನಾವು ಧನ್ಯರು!» ಎಂದು ಹೇಳಿದರು.',
        },
        words: [
          { dev: 'अयोध्यानिवसाः', iast: 'ayodhyānivāsāḥ', category: 'subanta', stem_or_dhatu: { en: 'अयोध्यानिवस (m.) — resident of Ayodhyā', kn: 'ಅಯೋಧ್ಯಾನಿವಾಸ (ಪುಂ.) — ಅಯೋಧ್ಯೆಯ ನಿವಾಸಿ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'बहुवचनम् (Pl)', samasa_ref: 'अयोध्यानिवसाः', artha: { en: 'residents of Ayodhyā', dev: 'अयोध्यावासिनः', hi: 'अयोध्यावासी', kn: 'ಅಯೋಧ್ಯೆಯ ನಿವಾಸಿಗಳು' }, context: { en: 'Bahuvrīhi: अयोध्यायां निवासः येषां ते (also printed अयोध्यानिवसाः / अयोध्यानिवासाः).', kn: 'ಅಯೋಧ್ಯಾಯಾಂ ನಿವಾಸಃ ಯೇಷಾಂ ತೇ (ಬಹುವ್ರೀಹಿ).' } },
          { dev: 'तोषिताः', iast: 'toṣitāḥ', category: 'subanta', stem_or_dhatu: { en: 'तुष् + णिच् + क्त — delighted', kn: 'ತುಷ್ + ಣಿಚ್ + ಕ್ತ — ಸಂತುಷ್ಟರಾದ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'बहुवचनम् (Pl)', pratyaya: { en: 'णिच् + क्त', kn: 'ಣಿಚ್ + ಕ್ತ' }, artha: { en: 'delighted / gladdened', dev: 'प्रसन्नाः', hi: 'प्रसन्न हुए', kn: 'ಸಂತುಷ್ಟರಾದ' }, context: { en: 'Agrees with जनाः (Masc Nom Pl).', kn: 'ಜನಾಃ ಪದದ ವಿಶೇಷಣ.' } },
          { dev: 'अभिगम्य', iast: 'abhigamya', category: 'avyaya', upasarga: 'अभि', stem_or_dhatu: { en: 'गम् + ल्यप् — having approached', kn: 'ಗಮ್ + ಲ್ಯಪ್ — ಸಮೀಪಿಸಿ' }, pratyaya: { en: 'ल्यप्', kn: 'ಲ್ಯಪ್' }, artha: { en: 'having approached', dev: 'समीपं गत्वा', hi: 'पास जाकर', kn: 'ಹತ್ತಿರ ಬಂದು' }, context: { en: 'Lyabanta gerund governing accusative रामम्.', kn: 'ರಾಮಮ್ ಕರ್ಮಪದದೊಡನೆ ಲ್ಯಬಂತ.' } },
          { dev: 'अब्रुवन्', iast: 'abruvan', category: 'tinganta', stem_or_dhatu: { en: 'ब्रू (2U) — to speak / say', kn: 'ಬ್ರೂ (೨ಉ) — ಹೇಳು' }, gana: { en: '2nd (Adādi)', kn: '೨ನೇ (ಅದಾದಿ)' }, lakara: { en: 'लङ् (Past Imperfect)', kn: 'ಲಙ್ (ಭೂತಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'बहुवचनम् (Pl)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'spoke / said', dev: 'अवदन्', hi: 'बोले', kn: 'ಹೇಳಿದರು' }, context: { en: 'Past plural of ब्रू (अब्रवीत्, अब्रूताम्, अब्रुवन्).', kn: 'ಬ್ರೂ ಧಾತುವಿನ ಲಙ್ ಬಹುವಚನ.' } },
          { dev: 'वयम्', iast: 'vayam', category: 'subanta', stem_or_dhatu: { en: 'अस्मद् — we', kn: 'ಅಸ್ಮದ್ — ನಾವು' }, linga: 'त्रिलिङ्गम् (All)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'बहुवचनम् (Pl)', artha: { en: 'we', dev: 'वयम्', hi: 'हम', kn: 'ನಾವು' }, context: { en: 'Nominative plural of अस्मद्.', kn: 'ಅಸ್ಮದ್ ಪ್ರಥಮಾ ಬಹುವಚನ.' } },
        ],
        sandhis: [
          { joined_dev: 'अभिगम्याब्रुवन्', joined_iast: 'abhigamyābruvan', split_dev: 'अभिगम्य + अब्रुवन्', split_iast: 'abhigamya + abruvan', group: 'स्वरसन्धिः (Vowel)', type: { en: 'Savarṇa-dīrgha Sandhi (अ + अ → आ)', kn: 'ಸವರ್ಣದೀರ್ಘ ಸಂಧಿ' }, sutra: { en: 'अकः सवर्णे दीर्घः (6.1.101)', kn: 'ಅಕಃ ಸವರ್ಣೇ ದೀರ್ಘಃ' }, rule: { en: 'अ + अ → आ.', kn: 'ಅ + ಅ → ಆ.' } },
          { joined_dev: 'सर्वेऽपि', joined_iast: 'sarve\'pi', split_dev: 'सर्वे + अपि', split_iast: 'sarve + api', group: 'स्वरसन्धिः (Vowel)', type: { en: 'Pūrvarūpa (Avagraha)', kn: 'ಪೂರ್ವರೂಪ (ಅವಗ್ರಹ)' }, sutra: { en: 'एङः पदान्तादति (6.1.109)', kn: 'ಏಙಃ ಪದಾಂತಾದತಿ' }, rule: { en: 'ए + अ → एऽ.', kn: 'ಏ + ಅ → ಏಽ.' } },
        ],
        samasas: [
          { compound_dev: 'अयोध्यानिवसाः', compound_iast: 'ayodhyānivāsāḥ', vigraha_dev: 'अयोध्यायां निवासः येषां ते', vigraha_iast: 'ayodhyāyāṁ nivāsaḥ yeṣāṁ te', type: { en: 'Bahuvrīhi (Possessive)', kn: 'ಬಹುವ್ರೀಹಿ ಸಮಾಸ' }, meaning: { en: 'those whose abode is Ayodhyā', kn: 'ಅಯೋಧ್ಯೆಯಲ್ಲಿ ವಾಸವಿರುವವರು' } },
        ],
        highlights: [
          { en: 'First verse of Padyapāṭha: notice how Anvaya rearranges poetic meter into crisp Subject → Object → Verb order!', kn: 'ಮೊದಲ ಪದ್ಯಪಾಠ ಶ್ಲೋಕ: ಅನ್ವಯವು ಛಂದಸ್ಸಿನ ಪದಗಳನ್ನು ಕರ್ತೃ → ಕರ್ಮ → ಕ್ರಿಯೆ ಕ್ರಮದಲ್ಲಿ ಜೋಡಿಸುತ್ತದೆ.' },
        ],
      },
      {
        key: '5.2',
        para: 1,
        isVerse: true,
        chandas: { dev: 'अनुष्टुप्', iast: 'Anuṣṭup', syllables: { en: '8 × 4 = 32 syllables', kn: '೮ × ೪ = ೩೨ ಅಕ್ಷರಗಳು' } },
        dev: 'चातकास्तु घनान् दृष्ट्वा मयूराश्च यथा शिशून् ।\nआसाद्य मातरस्तोषं तथा प्रापुर्जना भुवि ॥ २',
        iast: 'cātakās tu ghanān dṛṣṭvā mayūrāś ca yathā śiśūn |\nāsādya mātaras toṣaṁ tathā prāpur janā bhuvi || 2',
        padaccheda: { dev: 'चातकाः तु घनान् दृष्ट्वा मयूराः च यथा शिशून् आसाद्य मातरः तोषम् तथा प्रापुः जनाः भुवि', iast: 'cātakāḥ tu ghanān dṛṣṭvā mayūrāḥ ca yathā śiśūn āsādya mātaraḥ toṣam tathā prāpuḥ janāḥ bhuvi' },
        anvaya: { dev: 'यथा चातकाः मयूराः च घनान् दृष्ट्वा, मातरः तु शिशून् आसाद्य तोषं [प्रापुः], तथा भुवि जनाः तोषं प्रापुः ।', iast: 'yathā cātakāḥ mayūrāḥ ca ghanān dṛṣṭvā, mātaraḥ tu śiśūn āsādya toṣaṁ [prāpuḥ], tathā bhuvi janāḥ toṣaṁ prāpuḥ |' },
        literal_meaning: {
          en: 'Just as cātaka birds and peacocks rejoice upon seeing rain-clouds, and mothers upon embracing their children, so did the people on earth attain joy.',
          dev: 'यथा चातकाः मयूराश्च मेघान् दृष्ट्वा, मातरश्च स्वपुत्रान् प्राप्य आनन्दं लभन्ते, तथैव पृथिव्यां जनाः सन्तोषम् अलभन्त ।',
          hi: 'जैसे चातक और मोर बादलों को देखकर तथा माताएँ अपने शिशुओं को पाकर संतोष पाती हैं, वैसे ही पृथ्वी पर लोगों ने आनंद पाया ।',
          kn: 'ಚಾತಕ ಪಕ್ಷಿಗಳೂ ನವಿಲುಗಳೂ ಮೋಡಗಳನ್ನು ನೋಡಿ, ತಾಯಂದಿರು ತಮ್ಮ ಮಕ್ಕಳನ್ನು ಪಡೆದು ಹೇಗೆ ಸಂತೋಷಪಡುತ್ತಾರೋ, ಹಾಗೆಯೇ ಭೂಮಿಯ ಮೇಲಿನ ಜನರು ಸಂತೋಷಪಟ್ಟರು.',
        },
        words: [
          { dev: 'दृष्ट्वा', iast: 'dṛṣṭvā', category: 'avyaya', stem_or_dhatu: { en: 'दृश् + क्त्वा — having seen', kn: 'ದೃಶ್ + ಕ್ತ್ವಾ — ನೋಡಿ' }, pratyaya: { en: 'क्त्वा', kn: 'ಕ್ತ್ವಾ' }, artha: { en: 'having seen', dev: 'विलोक्य', hi: 'देखकर', kn: 'ನೋಡಿ' }, context: { en: 'No prefix → क्त्वा (compare आसाद्य right next to it!).', kn: 'ಉಪಸರ್ಗ ಇಲ್ಲ → ಕ್ತ್ವಾ.' } },
          { dev: 'आसाद्य', iast: 'āsādya', category: 'avyaya', upasarga: 'आ', stem_or_dhatu: { en: 'सद् + णिच् + ल्यप् — having obtained / met', kn: 'ಸದ್ + ಣಿಚ್ + ಲ್ಯಪ್ — ಪಡೆದು' }, pratyaya: { en: 'ल्यप्', kn: 'ಲ್ಯಪ್' }, artha: { en: 'having attained / embraced', dev: 'प्राप्य', hi: 'पाकर', kn: 'ಪಡೆದು' }, context: { en: 'Has prefix आ → ल्यप्.', kn: 'ಆ ಉಪಸರ್ಗ ಇರುವುದರಿಂದ ಲ್ಯಪ್.' } },
          { dev: 'प्रापुः', iast: 'prāpuḥ', category: 'tinganta', upasarga: 'प्र', stem_or_dhatu: { en: 'आप् (5P) — to attain / obtain', kn: 'ಆಪ್ (೫ಪ) — ಪಡೆ' }, gana: { en: '5th (Svādi)', kn: '೫ನೇ (ಸ್ವಾದಿ)' }, lakara: { en: 'लिट् (Perfect Past)', kn: 'ಲಿಟ್ (ಪರೋಕ್ಷ ಭೂತಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'बहुवचनम् (Pl)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'attained / obtained', dev: 'अलभन्त', hi: 'प्राप्त किया', kn: 'ಪಡೆದರು' }, context: { en: 'प्र + आपुः = प्रापुः. Visarga after उ becomes र् before ज् → प्रापुर्जनाः (Lesson 5 Sandhi rule!).', kn: 'ಪ್ರ + ಆಪುಃ = ಪ್ರಾಪುಃ. ವಿಸರ್ಗರೇಫ ಸಂಧಿ: ಪ್ರಾಪುಃ + ಜನಾಃ = ಪ್ರಾಪುರ್ಜನಾಃ!' } },
          { dev: 'भुवि', iast: 'bhuvi', category: 'subanta', stem_or_dhatu: { en: 'भू (f.) — earth', kn: 'ಭೂ (ಸ್ತ್ರೀ.) — ಭೂಮಿ' }, linga: 'स्त्रीलिङ्गम् (Fem)', vibhakti: 'सप्तमी (7th · Loc)', vacana: 'एकवचनम् (Sg)', artha: { en: 'on the earth', dev: 'पृथिव्याम्', hi: 'पृथ्वी पर', kn: 'ಭೂಮಿಯಲ್ಲಿ' }, context: { en: 'Monosyllabic ऊ-stem feminine locative singular (भूः → भुवि).', kn: 'ಭೂ ಶಬ್ದದ ಸಪ್ತಮಿ ಏಕವಚನ.' } },
        ],
        sandhis: [
          { joined_dev: 'प्रापुर्जनाः', joined_iast: 'prāpur janāḥ', split_dev: 'प्रापुः + जनाः', split_iast: 'prāpuḥ + janāḥ', group: 'विसर्गसन्धिः (Visarga)', type: { en: 'Visarga-repha (ः → र् after non-a vowel)', kn: 'ವಿಸರ್ಗರೇಫ ಸಂಧಿ' }, sutra: { en: 'ससजुषो रुः (8.2.66)', kn: 'ಸಸಜುಷೋ ರುಃ' }, rule: { en: 'Featured in Lesson 5 Grammar Note (2): visarga after any vowel other than अ/आ becomes र् before voiced sounds.', kn: 'ಪಾಠ ೫ ವ್ಯಾಕರಣ (೨): ಅ/ಆ ಬಿಟ್ಟು ಬೇರೆ ಸ್ವರದ ನಂತರದ ವಿಸರ್ಗವು ಮೃದು ಧ್ವನಿಯ ಮುಂದೆ ರ್ ಆಗುತ್ತದೆ.' } },
        ],
        samasas: [],
        highlights: [
          { en: 'Poetic simile (उपमा) with यथा … तथा ("just as … so") + Visarga-repha प्रापुर्जनाः!', kn: 'ಯಥಾ ... ತಥಾ ಉಪಮಾಲಂಕಾರ ಮತ್ತು ವಿಸರ್ಗರೇಫ ಸಂಧಿ (ಪ್ರಾಪುರ್ಜನಾಃ)!' },
        ],
      },
      {
        key: '5.3',
        para: 1,
        isVerse: true,
        chandas: { dev: 'अनुष्टुप्', iast: 'Anuṣṭup', syllables: { en: '8 × 4 = 32 syllables', kn: '೮ × ೪ = ೩೨ ಅಕ್ಷರಗಳು' } },
        dev: 'अथाभिषेकं रामस्य वसिष्ठाद्याः मुदाऽन्विताः ।\nसहिता मन्त्रिभिश्चक्रुः वसवो वासवं यथा ॥ ३',
        iast: 'athābhiṣekaṁ rāmasya vasiṣṭhādyāḥ mudā\'nvitāḥ |\nsahitā mantribhiś cakruḥ vasavo vāsavaṁ yathā || 3',
        padaccheda: { dev: 'अथ अभिषेकम् रामस्य वसिष्ठाद्याः मुदा अन्विताः सहिताः मन्त्रिभिः चक्रुः वसवः वासवम् यथा', iast: 'atha abhiṣekam rāmasya vasiṣṭhādyāḥ mudā anvitāḥ sahitāḥ mantribhiḥ cakruḥ vasavaḥ vāsavam yathā' },
        anvaya: { dev: 'अथ मुदा अन्विताः वसिष्ठाद्याः मन्त्रिभिः सहिताः रामस्य अभिषेकं चक्रुः, यथा वसवः वासवम् [अभ्यषिञ्चन्] ।', iast: 'atha mudā anvitāḥ vasiṣṭhādyāḥ mantribhiḥ sahitāḥ rāmasya abhiṣekaṁ cakruḥ, yathā vasavaḥ vāsavam [abhyaṣiñcan] |' },
        literal_meaning: {
          en: 'Then Sage Vasiṣṭha and the other sages, filled with joy and joined by the ministers, performed Rāma\'s coronation, just as the Vasus crowned Indra (Vāsava).',
          dev: 'ततः हर्षयुक्ताः वसिष्ठप्रमुखाः मुनयः अमात्यैः सहिताः रामस्य पट्टाभिषेकम् अकुर्वन्, यथा वसवः इन्द्रम् अभ्यषिञ्चन् ।',
          hi: 'तब आनंद से भरे वसिष्ठ आदि ऋषियों ने मंत्रियों के साथ मिलकर श्रीराम का अभिषेक किया, जैसे वसुओं ने इंद्र (वासव) का अभिषेक किया था ।',
          kn: 'ನಂತರ ಸಂತೋಷದಿಂದ ಕೂಡಿದ ವಸಿಷ್ಠಾದಿ ಮಹರ್ಷಿಗಳು ಮಂತ್ರಿಗಳೊಡನೆ ಸೇರಿ, ವಸುಗಳು ಇಂದ್ರನಿಗೆ ಮಾಡಿದಂತೆ ಶ್ರೀರಾಮನ ಪಟ್ಟಾಭಿಷೇಕವನ್ನು ನೆರವೇರಿಸಿದರು.',
        },
        words: [
          { dev: 'मुदा', iast: 'mudā', category: 'subanta', stem_or_dhatu: { en: 'मुद् (f.) — joy / delight', kn: 'ಮುದ್ (ಸ್ತ್ರೀ.) — ಆನಂದ' }, linga: 'स्त्रीलिङ्गम् (Fem)', vibhakti: 'तृतीया (3rd · Inst)', vacana: 'एकवचनम् (Sg)', artha: { en: 'with joy', dev: 'आनन्देन', hi: 'आनंद से', kn: 'ಸಂತೋಷದಿಂದ' }, context: { en: 'Consonant-stem feminine instrumental singular (मुद् → मुदा).', kn: 'ದಕಾರಾಂತ ಸ್ತ್ರೀಲಿಂಗ ತೃತೀಯಾ ಏಕವಚನ.' } },
          { dev: 'मन्त्रिभिः', iast: 'mantribhiḥ', category: 'subanta', stem_or_dhatu: { en: 'मन्त्रिन् (m.) — minister', kn: 'ಮಂತ್ರಿನ್ (ಪುಂ.) — ಮಂತ್ರಿ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'तृतीया (3rd · Inst)', vacana: 'बहुवचनम् (Pl)', karaka: { en: 'Sahārthe Tṛtīyā (with सहित)', kn: 'ಸಹಿತ ಯೋಗದಲ್ಲಿ ತೃತೀಯಾ' }, artha: { en: 'with the ministers', dev: 'अमात्यैः', hi: 'मंत्रियों के साथ', kn: 'ಮಂತ್ರಿಗಳೊಡನೆ' }, context: { en: 'सहित ("accompanied by") governs 3rd case.', kn: 'ಸಹಿತ ಪದವು ತೃತೀಯಾ ವಿಭಕ್ತಿಯನ್ನು ಅಪೇಕ್ಷಿಸುತ್ತದೆ.' } },
          { dev: 'चक्रुः', iast: 'cakruḥ', category: 'tinganta', stem_or_dhatu: { en: 'कृ (8U) — to do / perform', kn: 'ಕೃ (೮ಉ) — ಮಾಡು' }, gana: { en: '8th (Tanādi)', kn: '೮ನೇ (ತನಾದಿ)' }, lakara: { en: 'लिट् (Perfect Past)', kn: 'ಲಿಟ್ (ಪರೋಕ್ಷ ಭೂತಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'बहुवचनम् (Pl)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'performed (plural)', dev: 'अकुर्वन्', hi: 'किया', kn: 'ಮಾಡಿದರು' }, context: { en: 'चकार (sg), चक्रतुः (du), चक्रुः (pl).', kn: 'ಚಕಾರ, ಚಕ್ರತುಃ, ಚಕ್ರುಃ.' } },
        ],
        sandhis: [
          { joined_dev: 'मन्त्रिभिश्चक्रुः', joined_iast: 'mantribhiś cakruḥ', split_dev: 'मन्त्रिभिः + चक्रुः', split_iast: 'mantribhiḥ + cakruḥ', group: 'विसर्गसन्धिः (Visarga)', type: { en: 'Visarga Satva + Ścutva (ः → श् before च्)', kn: 'ವಿಸರ್ಗ ಸತ್ವ + ಶ್ಚುತ್ವ' }, sutra: { en: 'विसर्जनीयस्य सः + स्तोः श्चुना श्चुः', kn: 'ವಿಸರ್ಜನೀಯಸ್ಯ ಸಃ + ಸ್ತೋಃ ಶ್ಚುನಾ ಶ್ಚುಃ' }, rule: { en: 'ः before च् becomes श्.', kn: 'ಚ್ ಮುಂದೆ ವಿಸರ್ಗ ಶ್ ಆಗುತ್ತದೆ.' } },
        ],
        samasas: [
          { compound_dev: 'वसिष्ठाद्याः', compound_iast: 'vasiṣṭhādyāḥ', vigraha_dev: 'वसिष्ठः आद्यः येषां ते', vigraha_iast: 'vasiṣṭhaḥ ādyaḥ yeṣāṁ te', type: { en: 'Bahuvrīhi', kn: 'ಬಹುವ್ರೀಹಿ ಸಮಾಸ' }, meaning: { en: 'those led by Vasiṣṭha (Vasiṣṭha and other sages)', kn: 'ವಸಿಷ್ಠರೇ ಮೊದಲಾದವರು' } },
        ],
        highlights: [
          { en: 'Wordplay (अनुप्रास): वसवो वासवं यथा ("as the Vasus crowned Vāsava/Indra").', kn: 'ಸುಂದರ ಅನುಪ್ರಾಸ: «ವಸವೋ ವಾಸವಂ ಯಥಾ».' },
        ],
      },
      {
        key: '5.4',
        para: 1,
        isVerse: true,
        chandas: { dev: 'अनुष्टुप्', iast: 'Anuṣṭup', syllables: { en: '8 × 4 = 32 syllables', kn: '೮ × ೪ = ೩೨ ಅಕ್ಷರಗಳು' } },
        dev: 'अभिषेकोत्सवे सर्वे सुग्रीवाद्याः कपीश्वराः ।\nयथार्हं पूजिताश्चासन् स्रग्गन्धाम्बरभूषणैः ॥ ४',
        iast: 'abhiṣekotsave sarve sugrīvādyāḥ kapīśvarāḥ |\nyathārhaṁ pūjitāś cāsan sraggandhāmbarabhūṣaṇaiḥ || 4',
        padaccheda: { dev: 'अभिषेकोत्सवे सर्वे सुग्रीवाद्याः कपीश्वराः यथार्हम् पूजिताः च आसन् स्रग्गन्धाम्बरभूषणैः', iast: 'abhiṣekotsave sarve sugrīvādyāḥ kapīśvarāḥ yathārham pūjitāḥ ca āsan sraggandhāmbarabhūṣaṇaiḥ' },
        anvaya: { dev: 'अभिषेकोत्सवे सुग्रीवाद्याः सर्वे कपीश्वराः स्रग्गन्धाम्बरभूषणैः यथार्हं पूजिताः च आसन् ।', iast: 'abhiṣekotsave sugrīvādyāḥ sarve kapīśvarāḥ sraggandhāmbarabhūṣaṇaiḥ yathārhaṁ pūjitāḥ ca āsan |' },
        literal_meaning: {
          en: 'At the coronation festival, all the monkey chiefs headed by Sugrīva were duly honoured according to their status with garlands, fragrances, robes, and ornaments.',
          dev: 'पट्टाभिषेकोत्सवे सुग्रीवप्रमुखाः सर्वे वानरनायकाः माल्य-चन्दन-वस्त्र-आभरणैः यथायोग्यं सम्मानिताः अभवन् ।',
          hi: 'अभिषेकोत्सव में सुग्रीव आदि सभी वानर-प्रमुख माला, सुगंधित चंदन, वस्त्र और आभूषणों से यथायोग्य पूजित हुए ।',
          kn: 'ಪಟ್ಟಾಭಿಷೇಕದ ಉತ್ಸವದಲ್ಲಿ ಸುಗ್ರೀವಾದಿ ಎಲ್ಲ ವಾನರ ನಾಯಕರೂ ಹೂಮಾಲೆ, ಗಂಧ, ವಸ್ತ್ರ, ಆಭರಣಗಳಿಂದ ಯಥಾಯೋಗ್ಯವಾಗಿ ಸನ್ಮಾನಿತರಾದರು.',
        },
        words: [
          { dev: 'कपीश्वराः', iast: 'kapīśvarāḥ', category: 'subanta', stem_or_dhatu: { en: 'कपीश्वर (m.) — monkey-chief', kn: 'ಕಪೀಶ್ವರ (ಪುಂ.) — ವಾನರನಾಯಕ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'बहुवचनम् (Pl)', samasa_ref: 'कपीश्वराः', artha: { en: 'monkey chiefs', dev: 'वानरनायकाः', hi: 'वानर प्रमुख', kn: 'ವಾನರ ನಾಯಕರು' }, context: { en: 'कपि + ईश्वर = कपीश्वर (Savarṇa-dīrgha इ + ई = ई).', kn: 'ಕಪಿ + ಈಶ್ವರ = ಕಪೀಶ್ವರ.' } },
          { dev: 'यथार्हम्', iast: 'yathārham', category: 'avyaya', samasa_ref: 'यथार्हम्', artha: { en: 'according to their merit/status', dev: 'योग्यतानुसारम्', hi: 'यथायोग्य', kn: 'ಯೋಗ್ಯತೆಗೆ ತಕ್ಕಂತೆ' }, context: { en: 'Avyayībhāva compound: अर्हम् अनतिक्रम्य.', kn: 'ಅವ್ಯಯೀಭಾವ ಸಮಾಸ.' } },
          { dev: 'आसन्', iast: 'āsan', category: 'tinganta', stem_or_dhatu: { en: 'अस् (2P) — to be', kn: 'ಅಸ್ (೨ಪ) — ಇರು' }, gana: { en: '2nd (Adādi)', kn: '೨ನೇ (ಅದಾದಿ)' }, lakara: { en: 'लङ् (Past Imperfect)', kn: 'ಲಙ್ (ಭೂತಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'बहुवचनम् (Pl)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'were', dev: 'अभवन्', hi: 'थे', kn: 'ಆದರು / ಇದ್ದರು' }, context: { en: 'आसीत् (was), आस्ताम् (two were), आसन् (were).', kn: 'ಆಸೀತ್, ಆಸ್ತಾಮ್, ಆಸನ್.' } },
          { dev: 'स्रग्गन्धाम्बरभूषणैः', iast: 'sraggandhāmbarabhūṣaṇaiḥ', category: 'subanta', stem_or_dhatu: { en: 'स्रग्गन्धाम्बरभूषण (n.)', kn: 'ಸ್ರಗ್ಗಂಧಾಂಬರಭೂಷಣ (ನಪುಂ.)' }, linga: 'नपुंसकलिङ्गम् (Neut)', vibhakti: 'तृतीया (3rd · Inst)', vacana: 'बहुवचनम् (Pl)', samasa_ref: 'स्रग्गन्धाम्बरभूषणैः', artha: { en: 'with garlands, sandal-scent, garments, and ornaments', dev: 'माल्य-गन्ध-वस्त्र-आभरणैः', hi: 'माला, सुगंध, वस्त्र और आभूषणों से', kn: 'ಮಾಲೆ, ಗಂಧ, ವಸ್ತ್ರ ಮತ್ತು ಆಭರಣಗಳಿಂದ' }, context: { en: '4-member Itaretara Dvandva compound!', kn: 'ನಾಲ್ಕು ಪದಗಳ ಇತರೇತರ ದ್ವಂದ್ವ ಸಮಾಸ!' } },
        ],
        sandhis: [
          { joined_dev: 'अभिषेकोत्सवे', joined_iast: 'abhiṣekotsave', split_dev: 'अभिषेक + उत्सवे', split_iast: 'abhiṣeka + utsave', group: 'स्वरसन्धिः (Vowel)', type: { en: 'Guṇa Sandhi (अ + उ → ओ)', kn: 'ಗುಣ ಸ್ವರಸಂಧಿ' }, sutra: { en: 'आद्गुणः (6.1.87)', kn: 'ಆದ್ಗುಣಃ' }, rule: { en: 'अ + उ → ओ.', kn: 'ಅ + ಉ → ಓ.' } },
        ],
        samasas: [
          { compound_dev: 'स्रग्गन्धाम्बरभूषणैः', compound_iast: 'sraggandhāmbarabhūṣaṇaiḥ', vigraha_dev: 'स्रक् च गन्धश्च अम्बरं च भूषणं च, तैः', vigraha_iast: 'srak ca gandhaśca ambaraṁ ca bhūṣaṇaṁ ca, taiḥ', type: { en: 'Itaretara Dvandva (4-way)', kn: 'ಇತರೇತರ ದ್ವಂದ್ವ ಸಮಾಸ' }, meaning: { en: 'with garlands, scent, robes, and ornaments', kn: 'ಮಾಲೆ, ಗಂಧ, ವಸ್ತ್ರ, ಆಭರಣಗಳಿಂದ' } },
          { compound_dev: 'यथार्हम्', compound_iast: 'yathārham', vigraha_dev: 'अर्हम् अनतिक्रम्य', vigraha_iast: 'arham anatikramya', type: { en: 'Avyayībhāva', kn: 'ಅವ್ಯಯೀಭಾವ ಸಮಾಸ' }, meaning: { en: 'according to status/merit', kn: 'ಯಥಾಯೋಗ್ಯವಾಗಿ' } },
        ],
        highlights: [
          { en: 'Unpack the 4-item Dvandva: स्रक् (garland) + गन्ध (scent) + अम्बर (cloth) + भूषण (ornament)!', kn: 'ನಾಲ್ಕು ಪದಗಳ ದ್ವಂದ್ವ ಸಮಾಸ: ಸ್ರಕ್ + ಗಂಧ + ಅಂಬರ + ಭೂಷಣ!' },
        ],
      },
      {
        key: '5.5',
        para: 1,
        isVerse: true,
        chandas: { dev: 'अनुष्टुप्', iast: 'Anuṣṭup', syllables: { en: '8 × 4 = 32 syllables', kn: '೮ × ೪ = ೩೨ ಅಕ್ಷರಗಳು' } },
        dev: 'विशिष्य मुक्ताहारेण सीतया हनुमान् मुदम् ।\nपूजितश्च तथा लेभे यथा सीतावलोकने ॥ ५',
        iast: 'viśiṣya muktāhāreṇa sītayā hanumān mudam |\npūjitaś ca tathā lebhe yathā sītāvalokane || 5',
        padaccheda: { dev: 'विशिष्य मुक्ताहारेण सीतया हनुमान् मुदम् पूजितः च तथा लेभे यथा सीतावलोकने', iast: 'viśiṣya muktāhāreṇa sītayā hanumān mudam pūjitaḥ ca tathā lebhe yathā sītāvalokane' },
        anvaya: { dev: 'विशिष्य सीतया मुक्ताहारेण पूजितः हनुमान् च तथा मुदं लेभे, यथा सीतावलोकने [लेभे] ।', iast: 'viśiṣya sītayā muktāhāreṇa pūjitaḥ hanumān ca tathā mudaṁ lebhe, yathā sītāvalokane [lebhe] |' },
        literal_meaning: {
          en: 'Specially honoured by Sītā with a pearl necklace, Hanumān felt as great a joy as he had felt on first beholding Sītā (in Laṅkā).',
          dev: 'विशेषतः सीतया मुक्तामालया सम्मानितः हनुमान् तादृशम् आनन्दम् अलभत, यादृशं लङ्कायां सीतादर्शने अलभत ।',
          hi: 'विशेष रूप से सीताजी द्वारा मोतियों के हार से सम्मानित हनुमानजी को वैसा ही आनंद मिला, जैसा लंका में सीताजी के दर्शन पर मिला था ।',
          kn: 'ವಿಶೇಷವಾಗಿ ಸೀತಾದೇವಿಯಿಂದ ಮುತ್ತಿನ ಹಾರದೊಂದಿಗೆ ಸನ್ಮಾನಿತನಾದ ಹನುಮಂತನು, ಲಂಕೆಯಲ್ಲಿ ಸೀತಾದರ್ಶನವಾದಾಗ ಅನುಭವಿಸಿದಷ್ಟೇ ಆನಂದವನ್ನು ಪಡೆದನು.',
        },
        words: [
          { dev: 'सीतया', iast: 'sītayā', category: 'subanta', stem_or_dhatu: { en: 'सीता (f.) — Sītā', kn: 'ಸೀತಾ (ಸ್ತ್ರೀ.) — ಸೀತಾದೇವಿ' }, linga: 'स्त्रीलिङ्गम् (Fem)', vibhakti: 'तृतीया (3rd · Inst)', vacana: 'एकवचनम् (Sg)', karaka: { en: 'Anukta-kartṛ of पूजितः', kn: 'ಪೂಜಿತಃ ಪದದ ಕರ್ತೃ' }, artha: { en: 'by Sītā', dev: 'सीतया', hi: 'सीताजी के द्वारा', kn: 'ಸೀತಾದೇವಿಯಿಂದ' }, context: { en: 'Feminine ā-stem instrumental singular.', kn: 'ಆಕಾರಾಂತ ಸ್ತ್ರೀಲಿಂಗ ತೃತೀಯಾ.' } },
          { dev: 'हनुमान्', iast: 'hanumān', category: 'subanta', stem_or_dhatu: { en: 'हनुमत् (m.) — Hanumān', kn: 'ಹನುಮತ್ (ಪುಂ.) — ಹನುಮಂತ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', karaka: { en: 'Kartṛ (Subject of लेभे)', kn: 'ಕರ್ತೃ' }, artha: { en: 'Hanumān', dev: 'आञ्जनेयः', hi: 'हनुमानजी', kn: 'ಹನುಮಂತನು' }, context: { en: 'मत्-stem nominative singular (like श्रीमान्, भगवान्).', kn: 'ಮತ್-ಪ್ರತ್ಯಯಾಂತ ಪ್ರಥಮಾ ಏಕವಚನ.' } },
          { dev: 'लेभे', iast: 'lebhe', category: 'tinganta', stem_or_dhatu: { en: 'लभ् (1A) — to obtain / feel', kn: 'ಲಭ್ (೧ಆ) — ಪಡೆ' }, gana: { en: '1st (Bhvādi)', kn: '೧ನೇ (ಭ್ವಾದಿ)' }, lakara: { en: 'लिट् (Perfect Past)', kn: 'ಲಿಟ್ (ಪರೋಕ್ಷ ಭೂತಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'एकवचनम् (Sg)', pada: 'आत्मनेपदम् (Ātmanepada)', prayoga: 'कर्तरि (Active)', artha: { en: 'obtained / experienced', dev: 'अलभत', hi: 'पाया', kn: 'ಪಡೆದನು' }, context: { en: 'Ātmanepada Perfect (Liṭ) of लभ् (लेभे, लेभाते, लेभिरे).', kn: 'ಲಭ್ ಧಾತುವಿನ ಆತ್ಮನೇಪದ ಲಿಟ್ ರೂಪ.' } },
        ],
        sandhis: [
          { joined_dev: 'सीतावलोकने', joined_iast: 'sītāvalokane', split_dev: 'सीता + अवलोकने', split_iast: 'sītā + avalokane', group: 'स्वरसन्धिः (Vowel)', type: { en: 'Savarṇa-dīrgha Sandhi (आ + अ → आ)', kn: 'ಸವರ್ಣದೀರ್ಘ ಸಂಧಿ' }, sutra: { en: 'अकः सवर्णे दीर्घः (6.1.101)', kn: 'ಅಕಃ ಸವರ್ಣೇ ದೀರ್ಘಃ' }, rule: { en: 'आ + अ → आ.', kn: 'ಆ + ಅ → ಆ.' } },
        ],
        samasas: [
          { compound_dev: 'मुक्ताहारेण', compound_iast: 'muktāhāreṇa', vigraha_dev: 'मुक्तानां हारः, तेन', vigraha_iast: 'muktānāṁ hāraḥ, tena', type: { en: 'Ṣaṣṭhī Tatpuruṣa', kn: 'ಷಷ್ಠೀ ತತ್ಪುರುಷ' }, meaning: { en: 'with a necklace of pearls', kn: 'ಮುತ್ತಿನ ಹಾರದಿಂದ' } },
          { compound_dev: 'सीतावलोकने', compound_iast: 'sītāvalokane', vigraha_dev: 'सीतायाः अवलोकनम्, तस्मिन्', vigraha_iast: 'sītāyāḥ avalokanam, tasmin', type: { en: 'Ṣaṣṭhī Tatpuruṣa', kn: 'ಷಷ್ಠೀ ತತ್ಪುರುಷ' }, meaning: { en: 'upon beholding Sītā', kn: 'ಸೀತಾದೇವಿಯ ದರ್ಶನದಲ್ಲಿ' } },
        ],
        highlights: [
          { en: 'Ātmanepada Liṭ verb लेभे (from लभ्): shows the characteristic ए-vowel shift (लभ् → लेभे).', kn: 'ಆತ್ಮನೇಪದಿ ಲಿಟ್ ರೂಪ ಲೇಭೇ (ಲಭ್ ಧಾತುವಿನಿಂದ).' },
        ],
      },
      {
        key: '5.6',
        para: 1,
        isVerse: true,
        chandas: { dev: 'अनुष्टुप्', iast: 'Anuṣṭup', syllables: { en: '8 × 4 = 32 syllables', kn: '೮ × ೪ = ೩೨ ಅಕ್ಷರಗಳು' } },
        dev: 'पितुः सिंहासनं प्राप्य भ्रातृभिः सहितोऽनघः ।\nविरराज तथा रामो यथा विष्णुस्त्रिविष्टपे ॥ ६\nलक्ष्मणानुमते रामो यौवराज्यं तु दत्तवान् ।\nभरतायाप्रमेयाय प्राणात् प्रियतराय सः ॥ ७',
        iast: 'pituḥ siṁhāsanaṁ prāpya bhrātṛbhiḥ sahito\'naghaḥ |\nvirarāja tathā rāmo yathā viṣṇus triviṣṭape || 6\nlakṣmaṇānumate rāmo yauvarājyaṁ tu dattavān |\nbharatāyāprameyāya prāṇāt priyatarāya saḥ || 7',
        padaccheda: { dev: 'पितुः सिंहासनम् प्राप्य भ्रातृभिः सहितः अनघः विरराज तथा रामः यथा विष्णुः त्रिविष्टपे लक्ष्मणानुमते रामः यौवराज्यम् तु दत्तवान् भरताय अप्रमेयाय प्राणात् प्रियतराय सः', iast: 'pituḥ siṁhāsanam prāpya bhrātṛbhiḥ sahitaḥ anaghaḥ virarāja tathā rāmaḥ yathā viṣṇuḥ triviṣṭape lakṣmaṇānumate rāmaḥ yauvarājyam tu dattavān bharatāya aprameyāya prāṇāt priyatarāya saḥ' },
        anvaya: { dev: 'अनघः रामः पितुः सिंहासनं प्राप्य भ्रातृभिः सहितः तथा विरराज, यथा विष्णुः त्रिविष्टपे [विराजते] । सः रामः लक्ष्मणानुमते प्राणात् प्रियतराय अप्रमेयाय भरताय तु यौवराज्यं दत्तवान् ।', iast: 'anaghaḥ rāmaḥ pituḥ siṁhāsanaṁ prāpya bhrātṛbhiḥ sahitaḥ tathā virarāja, yathā viṣṇuḥ triviṣṭape [virājate] | saḥ rāmaḥ lakṣmaṇānumate prāṇāt priyatarāya aprameyāya bharatāya tu yauvarājyaṁ dattavān |' },
        literal_meaning: {
          en: 'Ascending his father\'s throne together with his brothers, the sinless Rāma shone resplendently just like Viṣṇu in heaven. With Lakṣmaṇa\'s consent, Rāma bestowed the office of Crown Prince upon the noble Bharata, dearer to him than life itself.',
          dev: 'निष्पापः रामः पितुः सिंहासनम् आरुह्य भ्रातृभिः सह स्वर्गे विष्णुः इव व्यराजत । सः रामः लक्ष्मणस्य अनुमत्या प्राणेभ्यः अपि प्रियतराय महात्मने भरताय यौवराज्यं प्रायच्छत् ।',
          hi: 'पिता का सिंहासन प्राप्त कर भाइयों सहित निष्पाप श्रीराम वैसे ही सुशोभित हुए जैसे स्वर्ग में भगवान् विष्णु । लक्ष्मण की सहमति से श्रीराम ने प्राणों से भी अधिक प्रिय, अप्रमेय भरत को युवराज-पद प्रदान किया ।',
          kn: 'ತಂದೆಯ ಸಿಂಹಾಸನವನ್ನೇರಿ ಸಹೋದರರೊಡನೆ ಕೂಡಿದ ಪಾಪರಹಿತ ಶ್ರೀರಾಮನು ಸ್ವರ್ಗದಲ್ಲಿರುವ ವಿಷ್ಣುವಿನಂತೆ ಶೋಭಿಸಿದನು. ಲಕ್ಷ್ಮಣನ ಸಮ್ಮತಿಯೊಂದಿಗೆ, ಪ್ರಾಣಕ್ಕಿಂತಲೂ ಪ್ರಿಯನಾದ ಭರತನಿಗೆ ಶ್ರೀರಾಮನು ಯುವರಾಜಪದವಿಯನ್ನು ನೀಡಿದನು.',
        },
        words: [
          { dev: 'अनघः', iast: 'anaghaḥ', category: 'subanta', stem_or_dhatu: { en: 'अनघ (a. m.) — sinless / faultless', kn: 'ಅನಘ (ವಿ. ಪುಂ.) — ಪಾಪರಹಿತ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', samasa_ref: 'अनघः', artha: { en: 'faultless / sinless', dev: 'निष्पापः', hi: 'निष्पाप', kn: 'ದೋಷರಹಿತನಾದ' }, context: { en: 'Nañ-Bahuvrīhi: न अघं (पापं) यस्य सः.', kn: 'ಅಘ (ಪಾಪ) ಇಲ್ಲದವನು.' } },
          { dev: 'विरराज', iast: 'virarāja', category: 'tinganta', upasarga: 'वि', stem_or_dhatu: { en: 'राज् (1U) — to shine', kn: 'ರಾಜ್ (೧ಉ) — ಶೋಭಿಸು' }, gana: { en: '1st (Bhvādi)', kn: '೧ನೇ (ಭ್ವಾದಿ)' }, lakara: { en: 'लिट् (Perfect Past)', kn: 'ಲಿಟ್ (ಪರೋಕ್ಷ ಭೂತಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'एकवचनम् (Sg)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'shone resplendently', dev: 'अशोभत', hi: 'सुशोभित हुए', kn: 'ಶೋಭಿಸಿದನು' }, context: { en: 'Compare singular विरराज (5.6) with plural रेजुः (5.7)!', kn: 'ಏಕವಚನ ವಿರರಾಜ ↔ ಬಹುವಚನ ರೇಜುಃ (೫.೭)!' } },
          { dev: 'दत्तवान्', iast: 'dattavān', category: 'subanta', subcategory: { en: 'Active Past Participle (Ktavatu)', kn: 'ಕರ್ತರಿ ಭೂತಕೃದಂತ (ಕ್ತವತು)' }, stem_or_dhatu: { en: 'दा + क्तवतु — gave / bestowed', kn: 'ದಾ + ಕ್ತವತು — ಕೊಟ್ಟನು' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', pratyaya: { en: 'क्तवतु (-वत् active past)', kn: 'ಕ್ತವತು' }, artha: { en: 'gave / bestowed', dev: 'अददात्', hi: 'प्रदान किया', kn: 'ನೀಡಿದನು' }, context: { en: 'Acts as finite active past verb agreeing with रामः.', kn: 'ರಾಮಃ ಕರ್ತೃವಿಗೆ ಹೊಂದುವ ಕರ್ತರಿ ಭೂತಕೃದಂತ.' } },
          { dev: 'प्राणात्', iast: 'prāṇāt', category: 'subanta', stem_or_dhatu: { en: 'प्राण (m.) — life / breath', kn: 'ಪ್ರಾಣ (ಪುಂ.) — ಪ್ರಾಣ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'पञ्चमी (5th · Abl)', vacana: 'एकवचनम् (Sg)', karaka: { en: 'Ablative of Comparison with -तर (प्रियतर)', kn: 'ತರಪ್ ಹೋಲಿಕೆಯಲ್ಲಿ ಪಂಚಮಿ' }, artha: { en: 'than life', dev: 'प्राणेभ्यः', hi: 'प्राणों से (भी)', kn: 'ಪ್ರಾಣಕ್ಕಿಂತ' }, context: { en: 'Comparative adjectives (-तर) govern 5th case: प्राणात् प्रियतराय ("dearer than life").', kn: 'ತರಪ್ (-ತರ) ಪ್ರತ್ಯಯದ ಯೋಗದಲ್ಲಿ ಪಂಚಮಿ ವಿಭಕ್ತಿ.' } },
          { dev: 'भरताय', iast: 'bharatāya', category: 'subanta', stem_or_dhatu: { en: 'भरत (m.) — Bharata', kn: 'ಭರತ (ಪುಂ.) — ಭರತ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'चतुर्थी (4th · Dat)', vacana: 'एकवचनम् (Sg)', karaka: { en: 'Sampradāna (Recipient of दत्तवान्)', kn: 'ಸಂಪ್ರದಾನ' }, artha: { en: 'to Bharata', dev: 'भरताय', hi: 'भरत को', kn: 'ಭರತನಿಗೆ' }, context: { en: 'All 3 words agree in 4th Sg: भरताय अप्रमेयाय प्रियतराय.', kn: 'ಮೂರೂ ಪದಗಳೂ ಚತುರ್ಥಿ ಏಕವಚನ: ಭರತಾಯ ಅಪ್ರಮೇಯಾಯ ಪ್ರಿಯತರಾಯ.' } },
        ],
        sandhis: [
          { joined_dev: 'भरतायाप्रमेयाय', joined_iast: 'bharatāyāprameyāya', split_dev: 'भरताय + अप्रमेयाय', split_iast: 'bharatāya + aprameyāya', group: 'स्वरसन्धिः (Vowel)', type: { en: 'Savarṇa-dīrgha Sandhi', kn: 'ಸವರ್ಣದೀರ್ಘ ಸಂಧಿ' }, sutra: { en: 'अकः सवर्णे दीर्घः (6.1.101)', kn: 'ಅಕಃ ಸವರ್ಣೇ ದೀರ್ಘಃ' }, rule: { en: 'अ + अ → आ.', kn: 'ಅ + ಅ → ಆ.' } },
        ],
        samasas: [
          { compound_dev: 'सिंहासनम्', compound_iast: 'siṁhāsanam', vigraha_dev: 'सिंहचिह्नितम् आसनम्', vigraha_iast: 'siṁhacihnitam āsanam', type: { en: 'Madhyamapadalopi Karmadhāraya', kn: 'ಮಧ್ಯಮಪದಲೋಪಿ ಕರ್ಮಧಾರಯ' }, meaning: { en: 'lion-throne', kn: 'ಸಿಂಹಾಸನ' } },
        ],
        highlights: [
          { en: 'Comparative degree rule: -तर (प्रियतर = dearer) takes the standard of comparison in 5th case (प्राणात् प्रियतराय)!', kn: 'ತಾರತಮ್ಯ ನಿಯಮ: -ತರ (ಪ್ರಿಯತರ) ಪದದ ಯೋಗದಲ್ಲಿ ಪಂಚಮಿ ವಿಭಕ್ತಿ (ಪ್ರಾಣಾತ್ ಪ್ರಿಯತರಾಯ)!' },
        ],
      },
      {
        key: '5.7',
        para: 1,
        isVerse: true,
        chandas: { dev: 'अनुष्टुप्', iast: 'Anuṣṭup', syllables: { en: '8 × 4 = 32 syllables', kn: '೮ × ೪ = ೩೨ ಅಕ್ಷರಗಳು' } },
        dev: 'चत्वारस्ते महात्मानः सभार्या रघुसत्तमाः ।\nखे सतारो यथा चन्द्रः तथा रेजुः स्वपत्तने ॥ ८\nयस्तु दाशरथिर्भूत्वा रणे हत्वा च रावणम् ।\nररक्ष लोकान् वैकुण्ठः स मां रक्षतु चिन्मयः ॥ ९',
        iast: 'catvāras te mahātmānaḥ sabhāryā raghusattamāḥ |\nkhe satāro yathā candraḥ tathā rejuḥ svapattane || 8\nyas tu dāśarathir bhūtvā raṇe hatvā ca rāvaṇam |\nrarakṣa lokān vaikuṇṭhaḥ sa māṁ rakṣatu cinmayaḥ || 9',
        padaccheda: { dev: 'चत्वारः ते महात्मानः सभार्याः रघुसत्तमाः खे सतारः यथा चन्द्रः तथा रेजुः स्वपत्तने यः तु दाशरथिः भूत्वा रणे हत्वा च रावणम् ररक्ष लोकान् वैकुण्ठः सः माम् रक्षतु चिन्मयः', iast: 'catvāraḥ te mahātmānaḥ sabhāryāḥ raghusattamāḥ khe satāraḥ yathā candraḥ tathā rejuḥ svapattane yaḥ tu dāśarathiḥ bhūtvā raṇe hatvā ca rāvaṇam rarakṣa lokān vaikuṇṭhaḥ saḥ mām rakṣatu cinmayaḥ' },
        anvaya: { dev: 'सभार्याः ते चत्वारः महात्मानः रघुसत्तमाः स्वपत्तने तथा रेजुः, यथा खे सतारः चन्द्रः [राजते] । यः वैकुण्ठः तु दाशरथिः भूत्वा रणे रावणं च हत्वा लोकान् ररक्ष, सः चिन्मयः मां रक्षतु ।', iast: 'sabhāryāḥ te catvāraḥ mahātmānaḥ raghusattamāḥ svapattane tathā rejuḥ, yathā khe satāraḥ candraḥ [rājate] | yaḥ vaikuṇṭhaḥ tu dāśarathiḥ bhūtvā raṇe rāvaṇaṁ ca hatvā lokān rarakṣa, saḥ cinmayaḥ māṁ rakṣatu |' },
        literal_meaning: {
          en: 'Those four noble scions of Raghu, together with their wives, shone in their own city just as the moon with the stars shines in the sky. May that Supreme Lord of pure consciousness, who took birth as Daśaratha\'s son, slew Rāvaṇa in battle, and protected the worlds, protect me!',
          dev: 'पत्नीसहिताः ते चत्वारः महात्मानः रघुश्रेष्ठाः स्वकीयपुर्याम् आकाशे नक्षत्रयुक्तः चन्द्रः इव अशोभन्त । यः श्रीविष्णुः दशरथपुत्रः भूत्वा युद्धे रावणं निहत्य लोकान् अपालयत्, सः ज्ञानस्वरूपः मां पातु ।',
          hi: 'वे चारों महात्मा रघुकुल-श्रेष्ठ अपनी पत्नियों सहित अपने नगर में वैसे ही शोभायमान हुए जैसे आकाश में तारों के साथ चंद्रमा । जिन वैकुण्ठनाथ ने दशरथ-पुत्र बनकर युद्ध में रावण का वध कर लोकों की रक्षा की, वे चिन्मय प्रभु मेरी रक्षा करें ।',
          kn: 'ಪತ್ನಿಯರೊಡನೆ ಕೂಡಿದ ಆ ನಾಲ್ವರು ಮಹಾತ್ಮ ರಘುಶ್ರೇಷ್ಠರು, ಆಕಾಶದಲ್ಲಿ ನಕ್ಷತ್ರಗಳೊಡನೆ ಚಂದ್ರನು ಶೋಭಿಸುವಂತೆ ತಮ್ಮ ನಗರದಲ್ಲಿ ಶೋಭಿಸಿದರು. ದಶರಥಪುತ್ರನಾಗಿ ಅವತರಿಸಿ ರಣರಂಗದಲ್ಲಿ ರಾವಣನನ್ನು ಸಂಹರಿಸಿ ಲೋಕಗಳನ್ನು ರಕ್ಷಿಸಿದ ಆ ಚಿನ್ಮಯ ವೈಕುಂಠನಾಥನು ನನ್ನನ್ನು ರಕ್ಷಿಸಲಿ!',
        },
        words: [
          { dev: 'रेजुः', iast: 'rejuḥ', category: 'tinganta', stem_or_dhatu: { en: 'राज् (1U) — to shine', kn: 'ರಾಜ್ (೧ಉ) — ಶೋಭಿಸು' }, gana: { en: '1st (Bhvādi)', kn: '೧ನೇ (ಭ್ವಾದಿ)' }, lakara: { en: 'लिट् (Perfect Past)', kn: 'ಲಿಟ್ (ಪರೋಕ್ಷ ಭೂತಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'बहुवचनम् (Pl)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'shone (plural)', dev: 'अशोभन्त', hi: 'सुशोभित हुए', kn: 'ಶೋಭಿಸಿದರು' }, context: { en: 'Plural Perfect of राज् (रराज / रेजतुः / रेजुः).', kn: 'ರಾಜ್ ಧಾತುವಿನ ಲಿಟ್ ಬಹುವಚನ.' } },
          { dev: 'दाशरथिः', iast: 'dāśarathiḥ', category: 'subanta', stem_or_dhatu: { en: 'दाशरथि (m.) ← दशरथ + इञ् — son of Daśaratha', kn: 'ದಾಶರಥಿ (ಪುಂ.) — ದಶರಥನ ಪುತ್ರ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', pratyaya: { en: 'इञ् (patronymic Taddhita)', kn: 'ಇಞ್ (ಅಪತ್ಯಾರ್ಥಕ ತದ್ಧಿತ)' }, artha: { en: 'son of Daśaratha (Śrī Rāma)', dev: 'दशरथस्य अपत्यं पुमान्', hi: 'दशरथ-पुत्र श्रीराम', kn: 'ದಶರಥಪುತ್ರ ಶ್ರೀರಾಮ' }, context: { en: 'Visarga-repha before भूत्वा → दाशरथिर्भूत्वा!', kn: 'ಭೂತ್ವಾ ಮುಂದೆ ವಿಸರ್ಗರೇಫ: ದಾಶರಥಿರ್ಭೂತ್ವಾ!' } },
          { dev: 'हत्वा', iast: 'hatvā', category: 'avyaya', stem_or_dhatu: { en: 'हन् + क्त्वा — having slain', kn: 'ಹನ್ + ಕ್ತ್ವಾ — ಸಂಹರಿಸಿ' }, pratyaya: { en: 'क्त्वा', kn: 'ಕ್ತ್ವಾ' }, artha: { en: 'having slain', dev: 'निहत्य', hi: 'वध करके', kn: 'ಸಂಹರಿಸಿ' }, context: { en: 'Ktvānta of हन्.', kn: 'ಹನ್ ಧಾತುವಿನ ಕ್ತ್ವಾಂತ.' } },
          { dev: 'ररक्ष', iast: 'rarakṣa', category: 'tinganta', stem_or_dhatu: { en: 'रक्ष् (1P) — to protect', kn: 'ರಕ್ಷ್ (೧ಪ) — ರಕ್ಷಿಸು' }, gana: { en: '1st (Bhvādi)', kn: '೧ನೇ (ಭ್ವಾದಿ)' }, lakara: { en: 'लिट् (Perfect Past)', kn: 'ಲಿಟ್ (ಪರೋಕ್ಷ ಭೂತಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'एकवचनम् (Sg)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'protected', dev: 'अपालयत्', hi: 'रक्षा की', kn: 'ರಕ್ಷಿಸಿದನು' }, context: { en: 'Compare Perfect ररक्ष ("protected") with Benediction/Imperative रक्षतु ("may He protect") in the very same line!', kn: 'ಒಂದೇ ಸಾಲಿನಲ್ಲಿ ಲಿಟ್ (ರರಕ್ಷ — ರಕ್ಷಿಸಿದನು) ಮತ್ತು ಲೋಟ್ (ರಕ್ಷತು — ರಕ್ಷಿಸಲಿ)!' } },
          { dev: 'रक्षतु', iast: 'rakṣatu', category: 'tinganta', stem_or_dhatu: { en: 'रक्ष् (1P) — to protect', kn: 'ರಕ್ಷ್ (೧ಪ) — ರಕ್ಷಿಸು' }, gana: { en: '1st (Bhvādi)', kn: '೧ನೇ (ಭ್ವಾದಿ)' }, lakara: { en: 'लोट् (Imperative / Prayer)', kn: 'ಲೋಟ್ (ಪ್ರಾರ್ಥನಾರ್ಥಕ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'एकवचनम् (Sg)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'may He protect!', dev: 'पालयतु', hi: 'रक्षा करें!', kn: 'ರಕ್ಷಿಸಲಿ!' }, context: { en: '3rd person imperative expressing prayer/blessing.', kn: 'ಪ್ರಾರ್ಥನಾರ್ಥಕ ಲೋಟ್ ಪ್ರಥಮ ಪುರುಷ ಏಕವಚನ.' } },
        ],
        sandhis: [
          { joined_dev: 'दाशरथिर्भूत्वा', joined_iast: 'dāśarathir bhūtvā', split_dev: 'दाशरथिः + भूत्वा', split_iast: 'dāśarathiḥ + bhūtvā', group: 'विसर्गसन्धिः (Visarga)', type: { en: 'Visarga-repha (इः + भ् → इर्भ्)', kn: 'ವಿಸರ್ಗರೇಫ ಸಂಧಿ' }, sutra: { en: 'ससजुषो रुः (8.2.66)', kn: 'ಸಸಜುಷೋ ರುಃ' }, rule: { en: 'Visarga after इ before voiced भ् becomes र्.', kn: 'ಇಕಾರದ ನಂತರದ ವಿಸರ್ಗವು ಭ್ ಮುಂದೆ ರ್ ಆಗುತ್ತದೆ.' } },
        ],
        samasas: [
          { compound_dev: 'सभार्याः', compound_iast: 'sabhāryāḥ', vigraha_dev: 'भार्याभिः सह वर्तन्ते इति', vigraha_iast: 'bhāryābhiḥ saha vartante iti', type: { en: 'Sahabahuvrīhi', kn: 'ಸಹಬಹುವ್ರೀಹಿ ಸಮಾಸ' }, meaning: { en: 'accompanied by their wives', kn: 'ಪತ್ನಿಯರೊಡನೆ ಕೂಡಿದವರು' } },
          { compound_dev: 'चिन्मयः', compound_iast: 'cinmayaḥ', vigraha_dev: 'चित्-प्रचुरः (चित् + मयट्)', vigraha_iast: 'cit-pracuraḥ (cit + mayaṭ)', type: { en: 'Taddhita (मयट्)', kn: 'ಮಯಟ್ ತದ್ಧಿತ' }, meaning: { en: 'consisting purely of consciousness', kn: 'ಚೈತನ್ಯಮಯನಾದ' } },
        ],
        highlights: [
          { en: 'Relative-correlative prayer frame: यः … ररक्ष (who protected) → सः मां रक्षतु (may He protect me)!', kn: 'ಯಃ ... ರರಕ್ಷ → ಸಃ ಮಾಂ ರಕ್ಷತು (ಯಾರು ರಕ್ಷಿಸಿದನೋ ಅವನು ನನ್ನನ್ನು ರಕ್ಷಿಸಲಿ)!' },
        ],
      },
      {
        key: '5.8',
        para: 2,
        isVerse: true,
        speaker: { dev: 'मङ्गलश्लोकः', iast: 'Maṅgalaślokaḥ (Auspicious Benediction)' },
        chandas: { dev: 'अनुष्टुप्', iast: 'Anuṣṭup', syllables: { en: '8 × 4 = 32 syllables', kn: '೮ × ೪ = ೩೨ ಅಕ್ಷರಗಳು' } },
        dev: 'मङ्गलं कोसलेन्द्राय महनीयगुणाब्धये ।\nचक्रवर्तितनूजाय सार्वभौमाय मङ्गलम् ॥',
        iast: 'maṅgalaṁ kosalendrāya mahanīyaguṇābdhaye |\ncakravartitanūjāya sārvabhaumāya maṅgalam ||',
        padaccheda: { dev: 'मङ्गलम् कोसलेन्द्राय महनीयगुणाब्धये चक्रवर्तितनूजाय सार्वभौमाय मङ्गलम्', iast: 'maṅgalam kosalendrāya mahanīyaguṇābdhaye cakravartitanūjāya sārvabhaumāya maṅgalam' },
        anvaya: { dev: 'कोसलेन्द्राय महनीयगुणाब्धये चक्रवर्तितनूजाय सार्वभौमाय [श्रीरामाय] मङ्गलं [भवतु] ! मङ्गलम् !', iast: 'kosalendrāya mahanīyaguṇābdhaye cakravartitanūjāya sārvabhaumāya [śrīrāmāya] maṅgalaṁ [bhavatu] ! maṅgalam !' },
        literal_meaning: {
          en: 'Auspiciousness to the Lord of Kosala, the ocean of exalted virtues, the son of Emperor Daśaratha, the sovereign of the entire earth — auspiciousness be unto Him!',
          dev: 'कोसलदेशाधिपतये, पूजनीयगुणसमुद्राय, दशरथचक्रवर्तिपुत्राय, सर्वभूम्यधीशाय श्रीरामाय शुभं भवतु !',
          hi: 'कोसलनरेश, महान गुणों के सागर, चक्रवर्ती दशरथ के पुत्र और सार्वभौम सम्राट् श्रीराम का मंगल हो, मंगल हो !',
          kn: 'ಕೋಸಲದೇಶದ ಅಧಿಪತಿಗೆ, ಮಹನೀಯ ಗುಣಗಳ ಸಮುದ್ರನಿಗೆ, ಚಕ್ರವರ್ತಿ ದಶರಥನ ಪುತ್ರನಿಗೆ, ಸಾರ್ವಭೌಮನಾದ ಶ್ರೀರಾಮನಿಗೆ ಮಂಗಳವಾಗಲಿ!',
        },
        words: [
          { dev: 'मङ्गलम्', iast: 'maṅgalam', category: 'subanta', stem_or_dhatu: { en: 'मङ्गल (n.) — auspiciousness', kn: 'ಮಂಗಳ (ನಪುಂ.) — ಶುಭ / ಮಂಗಳ' }, linga: 'नपुंसकलिङ्गम् (Neut)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', artha: { en: 'auspiciousness / benediction', dev: 'शुभम्', hi: 'मंगल / कल्याण', kn: 'ಮಂಗಳವು' }, context: { en: 'Benediction governing 4th (Dative) case for all 4 epithets!', kn: 'ಮಂಗಳಮ್ ಶಬ್ದದ ಯೋಗದಲ್ಲಿ ಎಲ್ಲಾ ನಾಲ್ಕು ವಿಶೇಷಣಗಳೂ ಚತುರ್ಥಿ ವಿಭಕ್ತಿಯಲ್ಲಿವೆ!' } },
          { dev: 'कोसलेन्द्राय', iast: 'kosalendrāya', category: 'subanta', stem_or_dhatu: { en: 'कोसलेन्द्र (m.) — Lord of Kosala', kn: 'ಕೋಸಲೇಂದ್ರ (ಪುಂ.) — ಕೋಸಲರಾಜ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'चतुर्थी (4th · Dat)', vacana: 'एकवचनम् (Sg)', samasa_ref: 'कोसलेन्द्राय', artha: { en: 'to the Lord of Kosala', dev: 'कोसलदेशाधिपतये', hi: 'कोसलनरेश को', kn: 'ಕೋಸಲೇಂದ್ರನಿಗೆ' }, context: { en: 'Dative singular of a-stem.', kn: 'ಅಕಾರಾಂತ ಚತುರ್ಥಿ ಏಕವಚನ.' } },
          { dev: 'महनीयगुणाब्धये', iast: 'mahanīyaguṇābdhaye', category: 'subanta', stem_or_dhatu: { en: 'महनीयगुणाब्धि (m.) — ocean of noble virtues', kn: 'ಮಹನೀಯಗುಣಾಬ್ಧಿ (ಪುಂ.) — ಗುಣಸಾಗರ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'चतुर्थी (4th · Dat)', vacana: 'एकवचनम् (Sg)', samasa_ref: 'महनीयगुणाब्धये', artha: { en: 'to the ocean of exalted virtues', dev: 'पूजनीयगुणसागराय', hi: 'महान गुणों के सागर को', kn: 'ಮಹನೀಯ ಗುಣಗಳ ಸಮುದ್ರನಿಗೆ' }, context: { en: 'i-stem masculine dative singular (अब्धि → अब्धये, like हरि → हरये)!', kn: 'ಇಕಾರಾಂತ ಪುಂಲಿಂಗ ಚತುರ್ಥಿ (ಹರಿ → ಹರಯೇ ಎಂಬಂತೆ ಅಬ್ಧಿ → ಅಬ್ಧಯೇ)!' } },
          { dev: 'चक्रवर्तितनूजाय', iast: 'cakravartitanūjāya', category: 'subanta', stem_or_dhatu: { en: 'चक्रवर्तितनूज (m.) — son of the Emperor', kn: 'ಚಕ್ರವರ್ತಿತನೂಜ (ಪುಂ.) — ಚಕ್ರವರ್ತಿಯ ಪುತ್ರ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'चतुर्थी (4th · Dat)', vacana: 'एकवचनम् (Sg)', samasa_ref: 'चक्रवर्तितनूजाय', artha: { en: 'to the son of Emperor Daśaratha', dev: 'दशरथपुत्राय', hi: 'चक्रवर्ती के पुत्र को', kn: 'ಚಕ್ರವರ್ತಿಯ ಪುತ್ರನಿಗೆ' }, context: { en: 'Dative singular.', kn: 'ಚತುರ್ಥಿ ಏಕವಚನ.' } },
          { dev: 'सार्वभौमाय', iast: 'sārvabhaumāya', category: 'subanta', stem_or_dhatu: { en: 'सार्वभौम (m.) — sovereign of the whole earth', kn: 'ಸಾರ್ವಭೌಮ (ಪುಂ.) — ಸಾರ್ವಭೌಮ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'चतुर्थी (4th · Dat)', vacana: 'एकवचनम् (Sg)', artha: { en: 'to the universal sovereign', dev: 'सर्वभूम्यधीशाय', hi: 'सार्वभौम सम्राट् को', kn: 'ಸಾರ್ವಭೌಮನಿಗೆ' }, context: { en: 'Taddhita from सर्वभूमि + अण्.', kn: 'ಸರ್ವಭೂಮಿ + ಅಣ್ ತದ್ಧಿತ.' } },
        ],
        sandhis: [
          { joined_dev: 'कोसलेन्द्राय', joined_iast: 'kosalendrāya', split_dev: 'कोसल + इन्द्राय', split_iast: 'kosala + indrāya', group: 'स्वरसन्धिः (Vowel)', type: { en: 'Guṇa Sandhi (अ + इ → ए)', kn: 'ಗುಣ ಸ್ವರಸಂಧಿ' }, sutra: { en: 'आद्गुणः (6.1.87)', kn: 'ಆದ್ಗುಣಃ' }, rule: { en: 'अ + इ → ए.', kn: 'ಅ + ಇ → ಏ.' } },
        ],
        samasas: [
          { compound_dev: 'महनीयगुणाब्धये', compound_iast: 'mahanīyaguṇābdhaye', vigraha_dev: 'महनीयाः गुणाः = महनीयगुणाः; तेषाम् अब्धिः, तस्मै', vigraha_iast: 'mahanīyāḥ guṇāḥ; teṣām abdhiḥ, tasmai', type: { en: 'Ṣaṣṭhī Tatpuruṣa (with Karmadhāraya)', kn: 'ಷಷ್ಠೀ ತತ್ಪುರುಷ (ಕರ್ಮಧಾರಯ ಗರ್ಭಿತ)' }, meaning: { en: 'to the ocean of admirable virtues', kn: 'ಮಹನೀಯ ಗುಣಗಳ ಸಮುದ್ರನಿಗೆ' } },
        ],
        highlights: [
          { en: 'Pure Dative (4th case) showcase: compare a-stem -आय (कोसलेन्द्राय) vs i-stem -अये (गुणाब्धये) side by side!', kn: 'ಚತುರ್ಥಿ ವಿಭಕ್ತಿಯ ಹೋಲಿಕೆ: ಅಕಾರಾಂತ -ಆಯ (ಕೋಸಲೇಂದ್ರಾಯ) ಮತ್ತು ಇಕಾರಾಂತ -ಅಯೇ (ಗುಣಾಬ್ಧಯೇ)!' },
        ],
      },
    ],
    questions: [
      { q: '१. श्रीरामं के किम् अब्रुवन् ?', a: 'अयोध्यानिवसाः सर्वे जनाः श्रीरामम् अभिगम्य «धन्या वयम्» इति अब्रुवन् ।', en: 'Who said what to Śrī Rāma? — All citizens of Ayodhyā said "We are blessed!"' },
      { q: '२. जनाः तोषं प्रापुः — अत्र दृष्टान्ताः के ?', a: 'घनान् दृष्ट्वा चातकाः मयूराश्च, शिशून् आसाद्य मातरश्च — एते दृष्टान्ताः ।', en: 'What similes illustrate the people\'s joy? — Cātakas & peacocks seeing clouds, and mothers embracing their children.' },
      { q: '३. रामस्य अभिषेकमहोत्सवे के कथं पूजिताः ?', a: 'सुग्रीवाद्याः सर्वे कपीश्वराः स्रग्गन्धाम्बरभूषणैः यथार्हं पूजिताः ।', en: 'Who was honoured at the coronation and how? — Sugrīva and all monkey chiefs with garlands, scents, robes, and jewels.' },
      { q: '४. हनूमान् कथं मुदं प्राप ?', a: 'सीतया मुक्ताहारेण पूजितः हनूमान् सीतावलोकने इव मुदं प्राप ।', en: 'How did Hanumān feel joy? — Honoured by Sītā with a pearl necklace, as joyful as when he first found her.' },
      { q: '५. रामः कथं विरराज ?', a: 'पितुः सिंहासनं प्राप्य भ्रातृभिः सहितः रामः त्रिविष्टपे विष्णुः इव विरराज ।', en: 'How did Rāma shine? — On his father\'s throne with his brothers, like Viṣṇu in heaven.' },
      { q: '६. यौवराज्यं रामः कस्मै दत्तवान् ?', a: 'लक्ष्मणानुमते रामः प्राणात् प्रियतराय भरताय यौवराज्यं दत्तवान् ।', en: 'To whom did Rāma give the Crown-Princeship? — To Bharata, with Lakṣmaṇa\'s consent.' },
      { q: '७. चत्वारः महात्मानः के ? कथं रेजुः ?', a: 'राम-लक्ष्मण-भरत-शत्रुघ्नाः सभार्याः स्वपत्तने खे सतारः चन्द्रः इव रेजुः ।', en: 'Who are the four noble ones and how did they shine? — The four brothers with their wives, like the moon amid stars.' },
    ],
    grammarNotes: [
      {
        title: { en: '2) Visarga-repha Sandhi (विसर्गरेफसन्धिः · ः → र्)', dev: '२) विसर्गरेफसन्धिः', hi: '२) विसर्ग-रेफ संधि (विसर्ग का «र्»)', kn: '೨) ವಿಸರ್ಗರೇಫ ಸಂಧಿ (ವಿಸರ್ಗವು «ರ್» ಆಗುವುದು)' },
        explanation: {
          en: 'When visarga is preceded by any vowel other than अ/आ (such as इ, उ, ए, ओ, औ) and followed by a vowel or voiced consonant, the visarga changes to र्.',
          dev: 'अकारात् आकाराच्च भिन्नात् स्वरात् परस्य विसर्गस्य स्वरे मृदुव्यञ्जने वा परे रेफः (र्) भवति ।',
          hi: 'अ/आ को छोड़कर अन्य स्वर के बाद आने वाला विसर्ग स्वर या मृदु व्यंजन के पहले «र्» बन जाता है ।',
          kn: 'ಅ/ಆ ಬಿಟ್ಟು ಬೇರೆ ಸ್ವರದ ನಂತರದ ವಿಸರ್ಗವು ಸ್ವರ ಅಥವಾ ಮೃದು ವ್ಯಂಜನದ ಮುಂದೆ «ರ್» ಆಗುತ್ತದೆ.',
        },
        examples: [
          { left: 'हरिः + अर्च्यते', right: 'हरिरर्च्यते' },
          { left: 'गुरुः + एति', right: 'गुरुरेति' },
          { left: 'धेनुः + गच्छति', right: 'धेनुर्गच्छति' },
          { left: 'गौः + दुह्यते', right: 'गौर्दुह्यते' },
        ],
      },
      {
        title: { en: '4) Kartari Prayoga — Active Voice (कर्तरि प्रयोगः)', dev: '४) कर्तरि प्रयोगः', hi: '४) कर्तृवाच्य (कर्तरि प्रयोग)', kn: '೪) ಕರ್ತರಿ ಪ್ರಯೋಗ (ಸಕ್ರಿಯ ವಾಕ್ಯ)' },
        explanation: {
          en: 'In Sanskrit Active Voice, the Subject (कर्तृ) is in 1st Case (प्रथमा विभक्तिः), the Object (कर्म) is in 2nd Case (द्वितीया विभक्तिः), and the verb\'s Person & Number follow the Subject.',
          dev: 'कर्तरि प्रयोगे कर्ता प्रथमाविभक्तौ, कर्म द्वितीयाविभक्तौ, क्रियापदं च कर्तुः पुरुषं वचनं च अनुसरति ।',
          hi: 'कर्तृवाच्य में कर्ता प्रथमा विभक्ति में, कर्म द्वितीया में होता है और क्रिया कर्ता के पुरुष व वचन के अनुसार होती है ।',
          kn: 'ಕರ್ತರಿ ಪ್ರಯೋಗದಲ್ಲಿ ಕರ್ತೃ ಪ್ರಥಮಾ ವಿಭಕ್ತಿಯಲ್ಲಿ, ಕರ್ಮ ದ್ವಿತೀಯಾ ವಿಭಕ್ತಿಯಲ್ಲಿ ಇರುತ್ತದೆ; ಕ್ರಿಯಾಪದವು ಕರ್ತೃವಿನ ಪುರುಷ-ವಚನವನ್ನು ಅನುಸರಿಸುತ್ತದೆ.',
        },
        examples: [
          { left: 'गोपालः (1st · Subject) + गाम् (2nd · Object)', right: 'गोपालः गां रक्षति' },
          { left: 'रामः (1st) + रावणम् (2nd)', right: 'रामः रावणं रणे हतवान्' },
        ],
      },
    ],
    synonyms: [
      { head: 'अयोध्या (४ · Ayodhyā)', en: '4 Synonyms of Ayodhyā (Amarakośa)', verse: 'साकेतः स्यादयोध्यायां कोसला नन्दिनी च सा ।', list: ['साकेतः', 'अयोध्या', 'कोसला', 'नन्दिनी'] },
    ],
    glossary: [
      { dev: 'अभिषेक', pos: 'm.', en: 'coronation', hi: 'राज्याभिषेक', kn: 'ಪಟ್ಟಾಭಿಷೇಕ' },
      { dev: 'चातक', pos: 'm.', en: 'cātaka bird (drinks only raindrops)', hi: 'चातक पक्षी', kn: 'ಚಾತಕ ಪಕ್ಷಿ' },
      { dev: 'घन', pos: 'm.', en: 'cloud', hi: 'बादल, मेघ', kn: 'ಮೋಡ' },
      { dev: 'मुद्', pos: 'f.', en: 'joy', hi: 'आनंद, हर्ष', kn: 'ಸಂತೋಷ' },
      { dev: 'स्रज्', pos: 'f.', en: 'garland', hi: 'माला', kn: 'ಹೂಮಾಲೆ' },
      { dev: 'यथार्हम्', pos: 'in.', en: 'according to their status', hi: 'यथायोग्य', kn: 'ಯೋಗ್ಯತೆಗೆ ತಕ್ಕಂತೆ' },
      { dev: 'गन्ध', pos: 'm.', en: 'scent, fragrance', hi: 'सुगंध', kn: 'ಗಂಧ, ಸುಗಂಧ' },
      { dev: 'अम्बर', pos: 'n.', en: 'cloth, garment', hi: 'वस्त्र', kn: 'ವಸ್ತ್ರ' },
      { dev: 'भूषण', pos: 'n.', en: 'ornament', hi: 'आभूषण', kn: 'ಆಭರಣ' },
      { dev: 'अनघ', pos: 'a. m.', en: 'faultless, sinless', hi: 'निष्पाप', kn: 'ಪಾಪರಹಿತ' },
      { dev: 'विरराज', pos: 'U.', en: 'shone', hi: 'सुशोभित हुए', kn: 'ಶೋಭಿಸಿದನು' },
      { dev: 'अप्रमेय', pos: 'a.', en: 'immeasurable, very great', hi: 'अप्रमेय, महान', kn: 'ಅಪ್ರಮೇಯ' },
      { dev: 'सतार', pos: 'a.', en: 'with stars', hi: 'तारों सहित', kn: 'ನಕ್ಷತ್ರಗಳೊಡನೆ' },
      { dev: 'पत्तन', pos: 'n.', en: 'town, city', hi: 'नगर', kn: 'ನಗರ, ಪಟ್ಟಣ' },
      { dev: 'ख', pos: 'n.', en: 'sky', hi: 'आकाश', kn: 'ಆಕಾಶ' },
      { dev: 'रण', pos: 'm. / n.', en: 'battle', hi: 'युद्ध', kn: 'ರಣರಂಗ, ಯುದ್ಧ' },
    ],
  };
})();
