/* data/lesson_17.js — Lesson 17: उलूखलं मर्दलश्च (Book pp. 51–53, PDF pp. 55–57)
 * Humorous fable-dialogue between a wooden rice-mortar (उलूखलम्) and a mṛdaṅga drum (मर्दलः)
 * comparing their woes — ending with the proverb "In this world, one seldom knows another's sorrow."
 * Grammar: Pragṛhya Sandhi (प्रगृह्यसन्धिः / प्रकृतिभावः), किम् pronoun fill-in-the-blanks,
 * Upasarga-induced meaning shifts of √भू, Amarakośa synonyms for उलूखलम् & रात्रिः, and glossary.
 */
(function () {
  'use strict';
  window.PRATHAMADARSA_LESSONS = window.PRATHAMADARSA_LESSONS || {};

  window.PRATHAMADARSA_LESSONS[17] = {
    id: 17,
    bookPages: '51–53',
    pdfPages: '55–57',
    kind: 'prose',
    illustration: 'assets/lesson_17.png',
    illustrationCaption: {
      en: 'A wooden rice-mortar with pestle (उलूखलम्) and a mardala drum (मर्दलः) resting side by side in a room (Book p. 51)',
      dev: 'प्रकोष्ठे समीपे स्थिते उलूखलं मर्दलश्च (पृष्ठम् ५१)',
      hi: 'कक्ष में पास-पास रखे हुए ओखली-मूसल (उलूखल) और मर्दल ढोल (पृष्ठ ५१)',
      kn: 'ಕೋಣೆಯಲ್ಲಿ ಪಕ್ಕಪಕ್ಕದಲ್ಲಿ ಇರಿಸಿದ ಒರಳು-ಒನಕೆ (ಉಲೂಖಲ) ಮತ್ತು ಮದ್ದಳೆ (ಮರ್ದಲ) (ಪುಟ ೫೧)',
    },
    title: {
      dev: 'उलूखलं मर्दलश्च',
      iast: 'Ulūkhalaṁ Mardalaśca',
      en: 'The Mortar and the Drum',
      hi: 'ओखली (उलूखल) और मर्दल',
      kn: 'ಒರಳು ಮತ್ತು ಮದ್ದಳೆ',
    },
    summary: {
      en: 'A witty midnight conversation between a wooden rice-mortar (उलूखलम्) and a concert drum (मर्दलः): the mortar laments being pounded on its head with a pestle, while the drum replies that it is beaten on BOTH sides in public while everyone nods happily in appreciation! Teaches Passive voice (श्रूयताम्, निवेद्यते, ताड्यसे), Present Participles (पृच्छन्, ताडयन्तः, कम्पयन्तः), Pragṛhya Sandhi, किम्-forms, and Upasargas with √भू.',
      dev: 'भजनोत्सवानन्तरं रात्रौ मिलितयोः उलूखलमर्दलयोः विनोदपूर्णः संवादः — «लोके हि प्रायेण नान्यस्य दुःखमन्यो जानाति» इति लोकनीतिः । अत्र कर्मणिप्रयोगः (श्रूयताम्, निवेद्यते, ताड्यसे), शतृप्रत्ययः, प्रगृह्यसन्धिः, किम्-शब्दाभ्यासः, भू-धातौ उपसर्गयोगादर्थभेदश्च शिक्ष्यन्ते ।',
      hi: 'भजनोत्सव के बाद रात में पास रखे ओखली और मर्दल (मृदंग) का रोचक संवाद — «संसार में प्रायः कोई दूसरे का दुःख नहीं जानता ।» कर्मवाच्य, शतृ प्रत्यय, प्रगृह्य संधि, किम् शब्द के रूप और «भू» धातु के उपसर्गजन्य अर्थभेद ।',
      kn: 'ಭಜನೋತ್ಸವದ ನಂತರ ರಾತ್ರಿ ಒಟ್ಟಿಗೆ ಇರಿಸಿದ ಒರಳು ಮತ್ತು ಮದ್ದಳೆಯ ಹಾಸ್ಯಮಯ ಸಂವಾದ — «ಲೋಕದಲ್ಲಿ ಸಾಮಾನ್ಯವಾಗಿ ಒಬ್ಬರ ದುಃಖವನ್ನು ಇನ್ನೊಬ್ಬರು ಅರಿಯರು.» ಕರ್ಮಣಿ ಪ್ರಯೋಗ, ಶತೃ ಪ್ರತ್ಯಯ, ಪ್ರಗೃಹ್ಯ ಸಂಧಿ, ಕಿಮ್-ಶಬ್ದ ಮತ್ತು «ಭೂ» ಧಾತುವಿನ ಉಪಸರ್ಗ ಅರ್ಥಭೇದಗಳನ್ನು ಕಲಿಸುತ್ತದೆ.',
    },
    sentences: [
      {
        key: '17.1',
        para: 1,
        dev: 'कस्मिंश्चित् गृहे भजनोत्सवानन्तरं रात्रौ मर्दलः कश्चिदुलूखलस्य समीपे स्थापितः । मित्रमन्तिके दृष्ट्वा मर्दलः कुशलं पृच्छंस्तेन सह सम्भाषते ।',
        iast: 'kasmiṁścit gṛhe bhajanotsavānantaraṁ rātrau mardalaḥ kaścid ulūkhalasya samīpe sthāpitaḥ | mitram antike dṛṣṭvā mardalaḥ kuśalaṁ pṛcchaṁs tena saha sambhāṣate |',
        padaccheda: {
          dev: 'कस्मिंश्चित् गृहे भजनोत्सवानन्तरम् रात्रौ मर्दलः कश्चित् उलूखलस्य समीपे स्थापितः मित्रम् अन्तिके दृष्ट्वा मर्दलः कुशलम् पृच्छन् तेन सह सम्भाषते',
          iast: 'kasmiṁścit gṛhe bhajanotsavānantaram rātrau mardalaḥ kaścit ulūkhalasya samīpe sthāpitaḥ mitram antike dṛṣṭvā mardalaḥ kuśalam pṛcchan tena saha sambhāṣate',
        },
        anvaya: {
          dev: 'कस्मिंश्चित् गृहे भजनोत्सवानन्तरं रात्रौ कश्चित् मर्दलः उलूखलस्य समीपे स्थापितः । अन्तिके मित्रं दृष्ट्वा मर्दलः कुशलं पृच्छन् तेन सह सम्भाषते ।',
          iast: 'kasmiṁścit gṛhe bhajanotsavānantaraṁ rātrau kaścit mardalaḥ ulūkhalasya samīpe sthāpitaḥ | antike mitraṁ dṛṣṭvā mardalaḥ kuśalaṁ pṛcchan tena saha sambhāṣate |',
        },
        literal_meaning: {
          en: 'In a certain house, at night after a devotional singing festival, a mardala drum was placed near a wooden mortar. Seeing a friend close by, the drum converses with him, asking after his welfare.',
          dev: 'कस्मिंश्चन गृहे भजनमहोत्सवात् परं निशायां कश्चन मृदङ्गः उलूखलस्य पार्श्वे निहितः । समीपे सुहृदं विलोक्य मर्दलः तस्य क्षेमं पृच्छन् तेन सह संलपति ।',
          hi: 'किसी घर में भजनोत्सव के बाद रात में कोई मर्दल (मृदंग) एक ओखली के पास रखा गया । मित्र को पास देखकर मर्दल कुशल-क्षेम पूछते हुए उससे बातचीत करता है ।',
          kn: 'ಒಂದು ಮನೆಯಲ್ಲಿ ಭಜನೋತ್ಸವದ ನಂತರ ರಾತ್ರಿ ಒಂದು ಮದ್ದಳೆಯನ್ನು ಒರಳಿನ ಸಮೀಪದಲ್ಲಿ ಇರಿಸಲಾಯಿತು. ಹತ್ತಿರದಲ್ಲಿ ಮಿತ್ರನನ್ನು ಕಂಡು ಮದ್ದಳೆಯು ಕ್ಷೇಮವನ್ನು ವಿಚಾರಿಸುತ್ತಾ ಅದರೊಂದಿಗೆ ಸಂಭಾಷಿಸುತ್ತದೆ.',
        },
        words: [
          { dev: 'कस्मिंश्चित्', iast: 'kasmiṁścit', category: 'subanta', stem_or_dhatu: { en: 'किम् + चित् — in a certain', kn: 'ಕಿಮ್ + ಚಿತ್ — ಒಂದು' }, linga: 'नपुंसकलिङ्गम् (Neut)', vibhakti: 'सप्तमी (7th · Loc)', vacana: 'एकवचनम् (Sg)', artha: { en: 'in a certain', dev: 'कस्मिंश्चन', hi: 'किसी', kn: 'ಒಂದು' }, context: { en: 'Indefinite pronoun agreeing with गृहे (Loc Sg). कस्मिन् + चित् → कस्मिंश्चित् (नश्छव्यप्रशान् 8.3.7).', kn: 'ಗೃಹೇ ಸಪ್ತಮಿಗೆ ಹೊಂದುವ ಅನಿಶ್ಚಿತ ಸರ್ವನಾಮ.' } },
          { dev: 'भजनोत्सवानन्तरम्', iast: 'bhajanotsavānantaram', category: 'avyaya', samasa_ref: 'भजनोत्सवानन्तरम्', artha: { en: 'after the devotional singing festival', dev: 'भजनोत्सवस्य पश्चात्', hi: 'भजनोत्सव के बाद', kn: 'ಭಜನೋತ್ಸವದ ನಂತರ' }, context: { en: 'भजन + उत्सव (Guṇa) + अनन्तरम् (Savarṇa-dīrgha).', kn: 'ಭಜನ + ಉತ್ಸವ + ಅನಂತರಮ್.' } },
          { dev: 'रात्रौ', iast: 'rātrau', category: 'subanta', stem_or_dhatu: { en: 'रात्रि (f.) — night', kn: 'ರಾತ್ರಿ (ಸ್ತ್ರೀ.) — ರಾತ್ರಿ' }, linga: 'स्त्रीलिङ्गम् (Fem)', vibhakti: 'सप्तमी (7th · Loc)', vacana: 'एकवचनम् (Sg)', karaka: { en: 'Kālādhikaraṇa (Time)', kn: 'ಕಾಲಾಧಿಕರಣ' }, artha: { en: 'at night', dev: 'निशायाम्', hi: 'रात में', kn: 'ರಾತ್ರಿಯಲ್ಲಿ' }, context: { en: 'Feminine i-stem locative singular (रात्रि → रात्रौ / रात्र्याम्). See 11 Amarakośa synonyms at the end!', kn: 'ಇಕಾರಾಂತ ಸ್ತ್ರೀಲಿಂಗ ಸಪ್ತಮಿ. ಪಾಠದ ಕೊನೆಯಲ್ಲಿ ೧೧ ಪರ್ಯಾಯಪದಗಳನ್ನು ನೋಡಿ!' } },
          { dev: 'मर्दलः', iast: 'mardalaḥ', category: 'subanta', stem_or_dhatu: { en: 'मर्दल (m.) — mṛdaṅga / two-headed drum', kn: 'ಮರ್ದಲ (ಪುಂ.) — ಮದ್ದಳೆ / ಮೃದಂಗ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', artha: { en: 'mardala drum', dev: 'मृदङ्गः', hi: 'मर्दल / मृदंग', kn: 'ಮದ್ದಳೆ' }, context: { en: 'Masculine noun (contrast neuter उलूखलम्!).', kn: 'ಪುಂಲಿಂಗ ಶಬ್ದ (ಉಲೂಖಲಮ್ ನಪುಂಸಕಲಿಂಗ!).' } },
          { dev: 'उलूखलस्य', iast: 'ulūkhalasya', category: 'subanta', stem_or_dhatu: { en: 'उलूखल (n.) — wooden mortar', kn: 'ಉಲೂಖಲ (ನಪುಂ.) — ಒರಳು' }, linga: 'नपुंसकलिङ्गम् (Neut)', vibhakti: 'षष्ठी (6th · Gen)', vacana: 'एकवचनम् (Sg)', artha: { en: 'of the wooden mortar', dev: 'उदूखलस्य', hi: 'ओखली के', kn: 'ಒರಳಿನ' }, context: { en: 'Governed by समीपे ("near").', kn: 'ಸಮೀಪೇ ಪದದ ಯೋಗದಲ್ಲಿ ಷಷ್ಠೀ ವಿಭಕ್ತಿ.' } },
          { dev: 'स्थापितः', iast: 'sthāpitaḥ', category: 'subanta', subcategory: { en: 'Causal Past Passive Participle', kn: 'ಣಿಜಂತ ಭೂತಕೃದಂತ' }, stem_or_dhatu: { en: 'स्था + णिच् (पुक्) + क्त — placed', kn: 'ಸ್ಥಾ + ಣಿಚ್ + ಕ್ತ — ಇರಿಸಲ್ಪಟ್ಟ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', pratyaya: { en: 'णिच् + क्त', kn: 'ಣಿಚ್ + ಕ್ತ' }, artha: { en: 'was placed / kept', dev: 'निहितः', hi: 'रखा गया', kn: 'ಇರಿಸಲ್ಪಟ್ಟಿತು' }, context: { en: 'स्था takes पुक् (प्) before णिच् → स्थापयति → स्थापितः.', kn: 'ಸ್ಥಾ + ಣಿಚ್ + ಕ್ತ = ಸ್ಥಾಪಿತಃ.' } },
          { dev: 'अन्तिके', iast: 'antike', category: 'subanta', stem_or_dhatu: { en: 'अन्तिक (n.) — proximity / vicinity', kn: 'ಅಂತಿಕ (ನಪುಂ.) — ಸಮೀಪ' }, linga: 'नपुंसकलिङ्गम् (Neut)', vibhakti: 'सप्तमी (7th · Loc)', vacana: 'एकवचनम् (Sg)', artha: { en: 'nearby / close by', dev: 'समीपे', hi: 'पास में', kn: 'ಹತ್ತಿರದಲ್ಲಿ' }, context: { en: 'Synonym of समीपे.', kn: 'ಸಮೀಪೇ ಪದದ ಪರ್ಯಾಯ.' } },
          { dev: 'पृच्छन्', iast: 'pṛcchan', category: 'subanta', subcategory: { en: 'Present Participle (Śatṛ)', kn: 'ವರ್ತಮಾನ ಕೃದಂತ (ಶತೃ)' }, stem_or_dhatu: { en: 'प्रच्छ् + शतृ — asking', kn: 'ಪ್ರಚ್ಛ್ + ಶತೃ — ಕೇಳುತ್ತಾ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', pratyaya: { en: 'शतृ', kn: 'ಶತೃ' }, artha: { en: 'asking / inquiring', dev: 'जिज्ञासमानः', hi: 'पूछते हुए', kn: 'ವಿಚಾರಿಸುತ್ತಾ' }, context: { en: 'पृच्छन् + तेन = पृच्छंस्तेन (नश्छव्यप्रशान् 8.3.7).', kn: 'ಪೃಚ್ಛನ್ + ತೇನ = ಪೃಚ್ಛಂಸ್ತೇನ.' } },
          { dev: 'सम्भाषते', iast: 'sambhāṣate', category: 'tinganta', upasarga: 'सम्', stem_or_dhatu: { en: 'भाष् (1A) — to converse', kn: 'ಭಾಷ್ (೧ಆ) — ಸಂಭಾಷಿಸು' }, gana: { en: '1st (Bhvādi)', kn: '೧ನೇ (ಭ್ವಾದಿ)' }, lakara: { en: 'लट् (Present)', kn: 'ಲಟ್ (ವರ್ತಮಾನಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'एकवचनम् (Sg)', pada: 'आत्मनेपदम् (Ātmanepada)', prayoga: 'कर्तरि (Active)', artha: { en: 'converses / talks together', dev: 'संलपति', hi: 'बातचीत करता है', kn: 'ಸಂಭಾಷಿಸುತ್ತದೆ' }, context: { en: 'सम् + भाष् = reciprocal conversation with तेन सह.', kn: 'ಸಮ್ + ಭಾಷ್ = ಪರಸ್ಪರ ಸಂಭಾಷಣೆ.' } },
        ],
        sandhis: [
          { joined_dev: 'कश्चिदुलूखलस्य', joined_iast: 'kaścid ulūkhalasya', split_dev: 'कश्चित् + उलूखलस्य', split_iast: 'kaścit + ulūkhalasya', group: 'व्यञ्जनसन्धिः (Consonant)', type: { en: 'Jaśtva Sandhi (त् + उ → दु)', kn: 'ಜಶ್ತ್ವ ಸಂಧಿ' }, sutra: { en: 'झलां जशोऽन्ते (8.2.39)', kn: 'ಝಲಾಂ ಜಶೋಽಂತೇ' }, rule: { en: 'Final त् voices to द् before vowel उ.', kn: 'ಉಕಾರದ ಮುಂದೆ ತ್ ದ್ ಆಗುತ್ತದೆ.' } },
          { joined_dev: 'पृच्छंस्तेन', joined_iast: 'pṛcchaṁs tena', split_dev: 'पृच्छन् + तेन', split_iast: 'pṛcchan + tena', group: 'व्यञ्जनसन्धिः (Consonant)', type: { en: 'Naśchavya Sandhi (न् + त् → ंस्त्)', kn: 'ನಶ್ಛವ್ಯ ಸಂಧಿ' }, sutra: { en: 'नश्छव्यप्रशान् (8.3.7)', kn: 'ನಶ್ಛವ್ಯಪ್ರಶಾನ್ (೮.೩.೭)' }, rule: { en: 'Final न् before voiceless त् becomes ंस् (anusvāra + स्).', kn: 'ತ್ ಮುಂದೆ ಪದಾಂತ ನ್ ಅನುಸ್ವಾರ + ಸ್ ಆಗುತ್ತದೆ.' } },
        ],
        samasas: [
          { compound_dev: 'भजनोत्सवानन्तरम्', compound_iast: 'bhajanotsavānantaram', vigraha_dev: 'भजनस्य उत्सवः = भजनोत्सवः; तस्मात् अनन्तरम्', vigraha_iast: 'bhajanasya utsavaḥ; tasmāt anantaram', type: { en: 'Ṣaṣṭhī Tatpuruṣa + Avyayībhāva/Adverbial', kn: 'ಷಷ್ಠೀ ತತ್ಪುರುಷ' }, meaning: { en: 'after the bhajana festival', kn: 'ಭಜನೋತ್ಸವದ ನಂತರ' } },
        ],
        highlights: [
          { en: 'Notice grammatical gender personification: मर्दलः is masculine while उलूखलम् is neuter throughout the dialogue!', kn: 'ಲಿಂಗಭೇದ ಗಮನಿಸಿ: «ಮರ್ದಲಃ» ಪುಂಲಿಂಗ, «ಉಲೂಖಲಮ್» ನಪುಂಸಕಲಿಂಗ!' },
        ],
      },
      {
        key: '17.2',
        para: 2,
        speaker: { dev: 'मर्दलः', iast: 'Mardalaḥ (The Drum)' },
        dev: 'मर्दलः—सखे ! अपि कुशलं भवतः ? अस्मिन् देशे का वार्ता ?',
        iast: 'mardalaḥ—sakhe! api kuśalaṁ bhavataḥ? asmin deśe kā vārtā?',
        padaccheda: {
          dev: 'मर्दलः सखे अपि कुशलम् भवतः अस्मिन् देशे का वार्ता',
          iast: 'mardalaḥ sakhe api kuśalam bhavataḥ asmin deśe kā vārtā',
        },
        anvaya: {
          dev: 'मर्दलः — «सखे ! अपि भवतः कुशलम् [अस्ति] ? अस्मिन् देशे का वार्ता [वर्तते] ?»',
          iast: 'mardalaḥ — "sakhe! api bhavataḥ kuśalam [asti]? asmin deśe kā vārtā [vartate]?"',
        },
        literal_meaning: {
          en: 'Drum: "Friend! Is all well with you? What is the news in this place?"',
          dev: 'मर्दलः — «हे मित्र! किं भवतः क्षेमम् अस्ति ? अस्मिन् प्रदेशे कः वृत्तान्तः ?»',
          hi: 'मर्दल — «मित्र! क्या आप कुशल से हैं? इस स्थान में क्या समाचार है?»',
          kn: 'ಮದ್ದಳೆ — «ಗೆಳೆಯಾ! ತಾವು ಕ್ಷೇಮವಾಗಿರುವಿರಾ? ಈ ಊರಿನಲ್ಲಿ ಏನು ಸಮಾಚಾರ?»',
        },
        words: [
          { dev: 'सखे', iast: 'sakhe', category: 'subanta', stem_or_dhatu: { en: 'सखि (m.) — friend', kn: 'ಸಖಿ (ಪುಂ.) — ಗೆಳೆಯ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'सम्बोधनम् (Voc)', vacana: 'एकवचनम् (Sg)', artha: { en: 'O friend!', dev: 'हे मित्र!', hi: 'हे मित्र!', kn: 'ಗೆಳೆಯಾ!' }, context: { en: 'Irregular i-stem सखि vocative singular is सखे (nominative is सखा).', kn: 'ಸಖಿ ಶಬ್ದದ ಸಂಬೋಧನಾ ಏಕವಚನ «ಸಖೇ».' } },
          { dev: 'अपि', iast: 'api', category: 'avyaya', artha: { en: '(interrogative particle: is...?)', dev: 'किम् (प्रश्नार्थे)', hi: 'क्या (प्रश्नार्थक)', kn: 'ಏನು (ಪ್ರಶ್ನಾರ್ಥಕ)' }, context: { en: 'Placed at the start of a sentence, अपि turns a statement into a polite Yes/No question (अपि कुशलम् = "I hope all is well?").', kn: 'ವಾಕ್ಯದ ಆರಂಭದಲ್ಲಿ «ಅಪಿ» ಪ್ರಶ್ನಾರ್ಥಕವಾಗಿ ಬರುತ್ತದೆ.' } },
          { dev: 'कुशलम्', iast: 'kuśalam', category: 'subanta', stem_or_dhatu: { en: 'कुशल (n.) — welfare / well-being', kn: 'ಕುಶಲ (ನಪುಂ.) — ಕ್ಷೇಮ' }, linga: 'नपुंसकलिङ्गम् (Neut)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', artha: { en: 'welfare / well-being', dev: 'क्षेमम्', hi: 'कुशल-क्षेम', kn: 'ಕ್ಷೇಮ' }, context: { en: 'Glossaried at end of lesson: कुशल n. welfare.', kn: 'ಪಾಠದ ಶಬ್ದಕೋಶದಲ್ಲಿ: ಕ್ಷೇಮ.' } },
          { dev: 'भवतः', iast: 'bhavataḥ', category: 'subanta', stem_or_dhatu: { en: 'भवत् (m.) — Your Honour / polite "you"', kn: 'ಭವತ್ (ಪುಂ.) — ತಾವು' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'षष्ठी (6th · Gen)', vacana: 'एकवचनम् (Sg)', artha: { en: 'of you (polite)', dev: 'तव (आदरार्थे)', hi: 'आपका', kn: 'ತಮ್ಮ' }, context: { en: 'Polite pronoun भवत् genitive singular.', kn: 'ಗೌರವಸೂಚಕ ಭವತ್ ಷಷ್ಠೀ ಏಕವಚನ.' } },
          { dev: 'का', iast: 'kā', category: 'subanta', stem_or_dhatu: { en: 'किम् — what / which', kn: 'ಕಿಮ್ — ಯಾವ / ಏನು' }, linga: 'स्त्रीलिङ्गम् (Fem)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', artha: { en: 'what (news)?', dev: 'का', hi: 'क्या', kn: 'ಏನು' }, context: { en: 'Feminine singular matching feminine वार्ता — directly practiced in Grammar Exercise (3)!', kn: 'ಸ್ತ್ರೀಲಿಂಗ ವಾರ್ತಾ ಪದಕ್ಕೆ «ಕಾ» — ವ್ಯಾಕರಣ ಅಭ್ಯಾಸ (೩) ನೋಡಿ!' } },
          { dev: 'वार्ता', iast: 'vārtā', category: 'subanta', stem_or_dhatu: { en: 'वार्ता (f.) — news / tidings', kn: 'ವಾರ್ತಾ (ಸ್ತ್ರೀ.) — ಸಮಾಚಾರ / ಸುದ್ದಿ' }, linga: 'स्त्रीलिङ्गम् (Fem)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', artha: { en: 'news / tidings', dev: 'वृत्तान्तः / प्रवृत्तिः', hi: 'समाचार', kn: 'ಸಮಾಚಾರ' }, context: { en: 'Compare with glossary synonyms प्रवृत्तिः (f.) and वृत्तान्तः (m.).', kn: 'ಶಬ್ದಕೋಶದಲ್ಲಿ ಪ್ರವೃತ್ತಿ (ಸ್ತ್ರೀ.) ಮತ್ತು ವೃತ್ತಾಂತ (ಪುಂ.) ನೋಡಿ.' } },
        ],
        sandhis: [],
        samasas: [],
        highlights: [
          { en: 'Classic Sanskrit greeting idiom: «सखे ! अपि कुशलं भवतः ? अस्मिन् देशे का वार्ता ?»', kn: 'ಸಂಸ್ಕೃತದ ಸೊಗಸಾದ ಕುಶಲೋಪರಿ: «ಸಖೇ! ಅಪಿ ಕುಶಲಂ ಭವತಃ? ಅಸ್ಮಿನ್ ದೇಶೇ ಕಾ ವಾರ್ತಾ?»' },
        ],
      },
      {
        key: '17.3',
        para: 3,
        speaker: { dev: 'उलूखलम्', iast: 'Ulūkhalam (The Mortar)' },
        dev: 'उलूखलम्—मित्र ! अस्मिन् देशे मां विहाय सर्वेऽपि कुशलिन एव । अहं परं मन्दभाग्यम् !',
        iast: 'ulūkhalam—mitra! asmin deśe māṁ vihāya sarve\'pi kuśalina eva | ahaṁ paraṁ mandabhāgyam!',
        padaccheda: {
          dev: 'उलूखलम् मित्र अस्मिन् देशे माम् विहाय सर्वे अपि कुशलिनः एव अहम् परम् मन्दभाग्यम्',
          iast: 'ulūkhalam mitra asmin deśe mām vihāya sarve api kuśalinaḥ eva aham param mandabhāgyam',
        },
        anvaya: {
          dev: 'उलूखलम् — «मित्र ! अस्मिन् देशे मां विहाय सर्वे अपि कुशलिनः एव [सन्ति] । अहं परं मन्दभाग्यम् [अस्मि] !»',
          iast: 'ulūkhalam — "mitra! asmin deśe māṁ vihāya sarve api kuśalinaḥ eva [santi] | ahaṁ paraṁ mandabhāgyam [asmi]!"',
        },
        literal_meaning: {
          en: 'Mortar: "Friend! In this place, leaving me aside, everyone else is quite well. I alone am utterly unfortunate!"',
          dev: 'उलूखलम् — «हे सखे! अस्मिन् देशे मां वर्जयित्वा अन्ये सर्वे अपि क्षेमिणः एव सन्ति । केवलम् अहमेव हतभाग्यम् अस्मि !»',
          hi: 'ओखली — «मित्र! इस स्थान में मुझे छोड़कर बाकी सभी कुशल से हैं । केवल मैं ही मंदभाग्य (अभागा) हूँ!»',
          kn: 'ಒರಳು — «ಮಿತ್ರನೇ! ಈ ಊರಿನಲ್ಲಿ ನನ್ನನ್ನು ಬಿಟ್ಟು ಉಳಿದವರೆಲ್ಲರೂ ಕ್ಷೇಮವಾಗಿಯೇ ಇದ್ದಾರೆ. ನಾನು ಮಾತ್ರ ದುರದೃಷ್ಟಶಾಲಿ!»',
        },
        words: [
          { dev: 'विहाय', iast: 'vihāya', category: 'avyaya', subcategory: { en: 'Lyabanta Gerund', kn: 'ಲ್ಯಬಂತ ಅವ್ಯಯ' }, upasarga: 'वि', stem_or_dhatu: { en: 'हा + ल्यप् — leaving aside / except', kn: 'ಹಾ + ಲ್ಯಪ್ — ಬಿಟ್ಟು' }, pratyaya: { en: 'ल्यप्', kn: 'ಲ್ಯಪ್' }, artha: { en: 'except / leaving aside', dev: 'वर्जयित्वा', hi: 'छोड़कर', kn: 'ಬಿಟ್ಟು' }, context: { en: 'मां विहाय = "except me" (governs 2nd case).', kn: 'ಮಾಂ ವಿಹಾಯ = ನನ್ನನ್ನು ಬಿಟ್ಟು (ದ್ವಿತೀಯಾ ವಿಭಕ್ತಿ).' } },
          { dev: 'कुशलिनः', iast: 'kuśalinaḥ', category: 'subanta', stem_or_dhatu: { en: 'कुशलिन् (a.) ← कुशल + इनि — well / prosperous', kn: 'ಕುಶಲಿನ್ (ವಿ.) — ಕ್ಷೇಮವಾಗಿರುವ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'बहुवचनम् (Pl)', pratyaya: { en: 'इनि (possessive Taddhita)', kn: 'ಇನಿ (ಮತ್ವರ್ಥೀಯ)' }, artha: { en: 'well / faring well', dev: 'क्षेमिणः', hi: 'कुशल-मंगल', kn: 'ಕ್ಷೇಮವಾಗಿರುವವರು' }, context: { en: 'Visarga drops before vowel ए: कुशलिनः + एव = कुशलिन एव (लोपः शाकल्यस्य).', kn: 'ಏವ ಮುಂದೆ ವಿಸರ್ಗ ಲೋಪ: ಕುಶಲಿನ ಏವ.' } },
          { dev: 'परम्', iast: 'param', category: 'avyaya', artha: { en: 'only / merely / however', dev: 'केवलम्', hi: 'केवल / परंतु', kn: 'ಮಾತ್ರ / ಆದರೆ' }, context: { en: 'Used idiomatically in the sense of "only / alone" (see also शिरसि परं ताड्यसे in 17.6).', kn: '«ಮಾತ್ರ» ಎಂಬ ಅರ್ಥದಲ್ಲಿ ಅವ್ಯಯ ಪ್ರಯೋಗ.' } },
          { dev: 'मन्दभाग्यम्', iast: 'mandabhāgyam', category: 'subanta', stem_or_dhatu: { en: 'मन्दभाग्य (a.) — ill-fated / unfortunate', kn: 'ಮಂದಭಾಗ್ಯ (ವಿ.) — ದುರದೃಷ್ಟಶಾಲಿ' }, linga: 'नपुंसकलिङ्गम् (Neut)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', samasa_ref: 'मन्दभाग्यम्', artha: { en: 'unfortunate / unlucky (neut.)', dev: 'दुर्भगम्', hi: 'अभागा / मंदभाग्य', kn: 'ದುರದೃಷ್ಟಶಾಲಿ' }, context: { en: 'Neuter singular because the speaker is उलूखलम् (neuter)! Contrast masculine मन्दभाग्यः spoken by मर्दलः in 17.6!', kn: 'ಉಲೂಖಲಮ್ ನಪುಂಸಕಲಿಂಗವಾದ್ದರಿಂದ «ಮಂದಭಾಗ್ಯಮ್»; ಮರ್ದಲಃ ಪುಂಲಿಂಗವಾದ್ದರಿಂದ ೧೭.೬ ರಲ್ಲಿ «ಮಂದಭಾಗ್ಯಃ»!' } },
        ],
        sandhis: [
          { joined_dev: 'सर्वेऽपि', joined_iast: 'sarve\'pi', split_dev: 'सर्वे + अपि', split_iast: 'sarve + api', group: 'स्वरसन्धिः (Vowel)', type: { en: 'Pūrvarūpa Sandhi (ए + अ → एऽ)', kn: 'ಪೂರ್ವರೂಪ ಸಂಧಿ' }, sutra: { en: 'एङः पदान्तादति (6.1.109)', kn: 'ಏಙಃ ಪದಾಂತಾದತಿ' }, rule: { en: 'Word-final ए absorbs following short अ.', kn: 'ಏ + ಅ → ಏಽ.' } },
          { joined_dev: 'कुशलिन एव', joined_iast: 'kuśalina eva', split_dev: 'कुशलिनः + एव', split_iast: 'kuśalinaḥ + eva', group: 'विसर्गसन्धिः (Visarga)', type: { en: 'Visarga-lopa before non-अ vowel', kn: 'ವಿಸರ್ಗಲೋಪ ಸಂಧಿ' }, sutra: { en: 'लोपः शाकल्यस्य (8.3.19)', kn: 'ಲೋಪಃ ಶಾಕಲ್ಯಸ್ಯ' }, rule: { en: 'Visarga after short अ drops before any vowel other than short अ.', kn: 'ಅಕಾರದ ನಂತರದ ವಿಸರ್ಗವು ಅ ಬಿಟ್ಟು ಬೇರೆ ಸ್ವರದ ಮುಂದೆ ಲೋಪವಾಗುತ್ತದೆ.' } },
        ],
        samasas: [
          { compound_dev: 'मन्दभाग्यम्', compound_iast: 'mandabhāgyam', vigraha_dev: 'मन्दं भाग्यं यस्य तत्', vigraha_iast: 'mandaṁ bhāgyaṁ yasya tat', type: { en: 'Bahuvrīhi (Possessive)', kn: 'ಬಹುವ್ರೀಹಿ ಸಮಾಸ' }, meaning: { en: 'one whose luck is meagre (unfortunate)', kn: 'ಅಲ್ಪಭಾಗ್ಯ ಉಳ್ಳದ್ದು (ದುರದೃಷ್ಟಶಾಲಿ)' } },
        ],
        highlights: [
          { en: 'Subtle gender watch: उलूखलम् calls itself मन्दभाग्यम् (neuter), while मर्दलः later calls himself मन्दभाग्यः (masculine)!', kn: 'ಲಿಂಗದ ಸೂಕ್ಷ್ಮತೆ: ಉಲೂಖಲಮ್ → ಮಂದಭಾಗ್ಯಮ್ (ನಪುಂ.); ಮರ್ದಲಃ → ಮಂದಭಾಗ್ಯಃ (ಪುಂ.)!' },
        ],
      },
      {
        key: '17.4',
        para: 4,
        speaker: { dev: 'मर्दलः', iast: 'Mardalaḥ (The Drum)' },
        dev: 'मर्दलः—कुतस्त्वं मन्दभाग्यम् ? कस्ते दुःखहेतुः ?',
        iast: 'mardalaḥ—kutas tvaṁ mandabhāgyam? kas te duḥkhahetuḥ?',
        padaccheda: {
          dev: 'मर्दलः कुतः त्वम् मन्दभाग्यम् कः ते दुःखहेतुः',
          iast: 'mardalaḥ kutaḥ tvam mandabhāgyam kaḥ te duḥkhahetuḥ',
        },
        anvaya: {
          dev: 'मर्दलः — «त्वं कुतः मन्दभाग्यम् [असि] ? ते दुःखहेतुः कः [अस्ति] ?»',
          iast: 'mardalaḥ — "tvaṁ kutaḥ mandabhāgyam [asi]? te duḥkhahetuḥ kaḥ [asti]?"',
        },
        literal_meaning: {
          en: 'Drum: "Why are you unfortunate? What is the cause of your sorrow?"',
          dev: 'मर्दलः — «त्वं कस्मात् कारणात् दुर्भगम् असि ? तव दुःखस्य कारणं किम् ?»',
          hi: 'मर्दल — «तुम क्यों अभागे हो? तुम्हारे दुःख का क्या कारण है?»',
          kn: 'ಮದ್ದಳೆ — «ನೀನು ಏಕೆ ದುರದೃಷ್ಟಶಾಲಿ? ನಿನ್ನ ದುಃಖಕ್ಕೆ ಕಾರಣವೇನು?»',
        },
        words: [
          { dev: 'कुतः', iast: 'kutaḥ', category: 'avyaya', pratyaya: { en: 'तसिल् (ablative suffix on किम्)', kn: 'ತಸಿಲ್ ಪ್ರತ್ಯಯ' }, artha: { en: 'why? / from what cause?', dev: 'कस्मात् कारणात्', hi: 'क्यों / किस कारण से', kn: 'ಏಕೆ / ಯಾವ ಕಾರಣದಿಂದ' }, context: { en: 'कुतः + त्वम् = कुतस्त्वम् (Visarga Satva before त्).', kn: 'ಕುತಃ + ತ್ವಮ್ = ಕುತಸ್ತ್ವಮ್.' } },
          { dev: 'कः', iast: 'kaḥ', category: 'subanta', stem_or_dhatu: { en: 'किम् — who / what', kn: 'ಕಿಮ್ — ಯಾವುದು / ಏನು' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', artha: { en: 'what (cause)?', dev: 'कः', hi: 'क्या', kn: 'ಯಾವುದು' }, context: { en: 'Masculine agreeing with दुःखहेतुः (हेतु is masculine). Joins with ते → कस्ते.', kn: 'ಹೇತುಃ ಪುಂಲಿಂಗವಾದ್ದರಿಂದ «ಕಃ».' } },
          { dev: 'ते', iast: 'te', category: 'subanta', stem_or_dhatu: { en: 'युष्मद् — your (enclitic 6th Sg)', kn: 'ಯುಷ್ಮದ್ — ನಿನ್ನ' }, linga: 'त्रिलिङ्गम् (All)', vibhakti: 'षष्ठी (6th · Gen)', vacana: 'एकवचनम् (Sg)', artha: { en: 'your', dev: 'तव', hi: 'तुम्हारे', kn: 'ನಿನ್ನ' }, context: { en: 'Short enclitic form of तव.', kn: 'ತವ ಪದದ ಸಂಕ್ಷಿಪ್ತ ರೂಪ.' } },
          { dev: 'दुःखहेतुः', iast: 'duḥkhahetuḥ', category: 'subanta', stem_or_dhatu: { en: 'दुःखहेतु (m.) — cause of sorrow', kn: 'ದುಃಖಹೇತು (ಪುಂ.) — ದುಃಖದ ಕಾರಣ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', samasa_ref: 'दुःखहेतुः', artha: { en: 'cause of sorrow', dev: 'दुःखस्य कारणम्', hi: 'दुःख का कारण', kn: 'ದುಃಖದ ಕಾರಣ' }, context: { en: 'Ṣaṣṭhī Tatpuruṣa.', kn: 'ಷಷ್ಠೀ ತತ್ಪುರುಷ ಸಮಾಸ.' } },
        ],
        sandhis: [
          { joined_dev: 'कुतस्त्वम्', joined_iast: 'kutas tvam', split_dev: 'कुतः + त्वम्', split_iast: 'kutaḥ + tvam', group: 'विसर्गसन्धिः (Visarga)', type: { en: 'Visarga Satva (ः + त् → स्त्)', kn: 'ವಿಸರ್ಗ ಸತ್ವ ಸಂಧಿ' }, sutra: { en: 'विसर्जनीयस्य सः (8.3.34)', kn: 'ವಿಸರ್ಜನೀಯಸ್ಯ ಸಃ' }, rule: { en: 'Visarga before त् becomes स्.', kn: 'ತ್ ಮುಂದೆ ವಿಸರ್ಗ ಸ್ ಆಗುತ್ತದೆ.' } },
          { joined_dev: 'कस्ते', joined_iast: 'kas te', split_dev: 'कः + ते', split_iast: 'kaḥ + te', group: 'विसर्गसन्धिः (Visarga)', type: { en: 'Visarga Satva (ः + त् → स्त्)', kn: 'ವಿಸರ್ಗ ಸತ್ವ ಸಂಧಿ' }, sutra: { en: 'विसर्जनीयस्य सः (8.3.34)', kn: 'ವಿಸರ್ಜನೀಯಸ್ಯ ಸಃ' }, rule: { en: 'कः + ते → कस्ते.', kn: 'ಕಃ + ತೇ → ಕಸ್ತೇ.' } },
        ],
        samasas: [
          { compound_dev: 'दुःखहेतुः', compound_iast: 'duḥkhahetuḥ', vigraha_dev: 'दुःखस्य हेतुः', vigraha_iast: 'duḥkhasya hetuḥ', type: { en: 'Ṣaṣṭhī Tatpuruṣa', kn: 'ಷಷ್ಠೀ ತತ್ಪುರುಷ' }, meaning: { en: 'cause of sorrow', kn: 'ದುಃಖದ ಕಾರಣ' } },
        ],
        highlights: [
          { en: 'Notice किम् agrees in gender with the predicate noun: का वार्ता (Fem) vs कः दुःखहेतुः (Masc)!', kn: 'ಕಿಮ್ ಸರ್ವನಾಮವು ವಿಶೇಷ್ಯದ ಲಿಂಗವನ್ನು ಅನುಸರಿಸುತ್ತದೆ: ಕಾ ವಾರ್ತಾ (ಸ್ತ್ರೀ.) vs ಕಃ ದುಃಖಹೇತುಃ (ಪುಂ.)!' },
        ],
      },
      {
        key: '17.5',
        para: 5,
        speaker: { dev: 'उलूखलम्', iast: 'Ulūkhalam (The Mortar)' },
        dev: 'उलूखलम्—सखे ! किं ब्रवीमि ! तथापि श्रूयताम्—दुर्भगस्य मे शिरसि धान्यानि निधाय स्त्रियः पुरुषाश्च मां मुसलेन निर्दयं ताडयन्ति । केचिदयोदण्डेनापि मां प्रहरन्ति । इत्थं प्रत्यहं महतीं पीडामनुभवामि । किमतः परं कष्टं स्यात् ?',
        iast: 'ulūkhalam—sakhe! kiṁ bravīmi! tathāpi śrūyatām—durbhagasya me śirasi dhānyāni nidhāya striyaḥ puruṣāś ca māṁ musalena nirdayaṁ tāḍayanti | kecid ayodaṇḍenāpi māṁ praharanti | itthaṁ pratyahaṁ mahatīṁ pīḍām anubhavāmi | kim ataḥ paraṁ kaṣṭaṁ syāt?',
        padaccheda: {
          dev: 'उलूखलम् सखे किम् ब्रवीमि तथापि श्रूयताम् दुर्भगस्य मे शिरसि धान्यानि निधाय स्त्रियः पुरुषाः च माम् मुसलेन निर्दयम् ताडयन्ति केचित् अयोदण्डेन अपि माम् प्रहरन्ति इत्थम् प्रत्यहम् महतीम् पीडाम् अनुभवामि किम् अतः परम् कष्टम् स्यात्',
          iast: 'ulūkhalam sakhe kim bravīmi tathāpi śrūyatām durbhagasya me śirasi dhānyāni nidhāya striyaḥ puruṣāḥ ca mām musalena nirdayam tāḍayanti kecit ayodaṇḍena api mām praharanti ittham pratyaham mahatīm pīḍām anubhavāmi kim ataḥ param kaṣṭam syāt',
        },
        anvaya: {
          dev: 'उलूखलम् — «सखे ! किं ब्रवीमि ! तथापि श्रूयताम् — स्त्रियः पुरुषाः च दुर्भगस्य मे शिरसि धान्यानि निधाय मां मुसलेन निर्दयं ताडयन्ति । केचित् अयोदण्डेन अपि मां प्रहरन्ति । इत्थं प्रत्यहं महतीं पीडाम् अनुभवामि । अतः परं कष्टं किं स्यात् ?»',
          iast: 'ulūkhalam — "sakhe! kiṁ bravīmi! tathāpi śrūyatām — striyaḥ puruṣāḥ ca durbhagasya me śirasi dhānyāni nidhāya māṁ musalena nirdayaṁ tāḍayanti | kecit ayodaṇḍena api māṁ praharanti | itthaṁ pratyahaṁ mahatīṁ pīḍām anubhavāmi | ataḥ paraṁ kaṣṭaṁ kiṁ syāt?"',
        },
        literal_meaning: {
          en: 'Mortar: "Friend! What can I say! Still, listen — putting grains upon the head of unfortunate me, women and men beat me mercilessly with a pestle. Some even strike me with an iron bar! Thus every single day I experience great pain. What suffering could be greater than this?"',
          dev: 'उलूखलम् — «हे मित्र! किं वदामि! तथापि शृणु — हतभाग्यस्य मम मस्तके धान्यानि संस्थाप्य नार्यः नराश्च मां मुसलेन निष्ठुरं प्रहरन्ति । केचन लोहदण्डेनापि मां ताडयन्ति । एवं प्रतिदिनम् अतिशयां व्यथाम् अनुभवामि । अस्मात् अधिकं दुःखं किं भवेत् ?»',
          hi: 'ओखली — «मित्र! क्या कहूँ! फिर भी सुनो — अभागे मेरे सिर पर धान्य रखकर स्त्रियाँ और पुरुष मुझे मूसल से निर्दयतापूर्वक पीटते हैं । कुछ तो लोहे के डंडे से भी मुझ पर प्रहार करते हैं । इस प्रकार प्रतिदिन मैं भारी पीड़ा सहता हूँ । इससे बढ़कर क्या कष्ट हो सकता है?»',
          kn: 'ಒರಳು — «ಗೆಳೆಯಾ! ಏನು ಹೇಳಲಿ! ಆದರೂ ಕೇಳು — ದುರದೃಷ್ಟವಂತನಾದ ನನ್ನ ತಲೆಯ ಮೇಲೆ ಧಾನ್ಯಗಳನ್ನು ಹಾಕಿ ಸ್ತ್ರೀಯರೂ ಪುರುಷರೂ ನನ್ನನ್ನು ಒನಕೆಯಿಂದ ನಿರ್ದಯವಾಗಿ ಕುಟ್ಟುತ್ತಾರೆ. ಕೆಲವರು ಕಬ್ಬಿಣದ ಸಲಾಕೆಯಿಂದಲೂ ನನಗೆ ಹೊಡೆಯುತ್ತಾರೆ. ಹೀಗೆ ಪ್ರತಿದಿನ ಮಹತ್ತಾದ ನೋವನ್ನು ಅನುಭವಿಸುತ್ತೇನೆ. ಇದಕ್ಕಿಂತ ಹೆಚ್ಚಿನ ಕಷ್ಟ ಇನ್ನೇನಿದ್ದೀತು?»',
        },
        words: [
          { dev: 'ब्रवीमि', iast: 'bravīmi', category: 'tinganta', stem_or_dhatu: { en: 'ब्रू (2U) — to speak / say', kn: 'ಬ್ರೂ (೨ಉ) — ಹೇಳು' }, gana: { en: '2nd (Adādi)', kn: '೨ನೇ (ಅದಾದಿ)' }, lakara: { en: 'लट् (Present)', kn: 'ಲಟ್ (ವರ್ತಮಾನಕಾಲ)' }, purusha: 'उत्तमपुरुषः (1st)', vacana: 'एकवचनम् (Sg)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'can I say / do I speak', dev: 'वदामि', hi: 'कहूँ', kn: 'ಹೇಳಲಿ' }, context: { en: '2nd-class verb ब्रू takes ईट् augment in strong forms (ब्रवीति, ब्रवीषि, ब्रवीमि).', kn: 'ಅದಾದಿ ಗಣದ ಬ್ರೂ ಧಾತುವಿನ ಉತ್ತಮ ಪುರುಷ ಏಕವಚನ.' } },
          { dev: 'श्रूयताम्', iast: 'śrūyatām', category: 'tinganta', stem_or_dhatu: { en: 'श्रु (5P) — to hear (Passive)', kn: 'ಶ್ರು (೫ಪ) — ಕೇಳು (ಕರ್ಮಣಿ)' }, gana: { en: '5th (Svādi) + यक्', kn: 'ಕರ್ಮಣಿ (ಯಕ್)' }, lakara: { en: 'लोट् (Passive Imperative)', kn: 'ಲೋಟ್ (ಕರ್ಮಣಿ ಆಜ್ಞಾರ್ಥಕ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'एकवचनम् (Sg)', pada: 'आत्मनेपदम् (Ātmanepada)', prayoga: 'कर्मणि (Passive)', artha: { en: 'let it be heard / please listen', dev: 'शृणु (आदरार्थे)', hi: 'सुना जाए / सुनिए', kn: 'ಕೇಳಿಸಿಕೊಳ್ಳಿ' }, context: { en: 'Polite passive imperative (श्रु lengthens to श्रू before passive यक्).', kn: 'ಗೌರವಸೂಚಕ ಕರ್ಮಣಿ ಲೋಟ್ (ಶ್ರು → ಶ್ರೂಯತಾಮ್).' } },
          { dev: 'शिरसि', iast: 'śirasi', category: 'subanta', stem_or_dhatu: { en: 'शिरस् (n.) — head', kn: 'ಶಿರಸ್ (ನಪುಂ.) — ತಲೆ' }, linga: 'नपुंसकलिङ्गम् (Neut)', vibhakti: 'सप्तमी (7th · Loc)', vacana: 'एकवचनम् (Sg)', artha: { en: 'on the head', dev: 'मस्तके', hi: 'सिर पर', kn: 'ತಲೆಯ ಮೇಲೆ' }, context: { en: 'Neuter s-stem locative singular (शिरस् → शिरसि, like मनस् → मनसि).', kn: 'ಸಕಾರಾಂತ ನಪುಂಸಕಲಿಂಗ ಸಪ್ತಮಿ ಏಕವಚನ.' } },
          { dev: 'निधाय', iast: 'nidhāya', category: 'avyaya', upasarga: 'नि', stem_or_dhatu: { en: 'धा + ल्यप् — having placed', kn: 'ಧಾ + ಲ್ಯಪ್ — ಇಟ್ಟು / ಹಾಕಿ' }, pratyaya: { en: 'ल्यप्', kn: 'ಲ್ಯಪ್' }, artha: { en: 'having placed / put', dev: 'स्थापयित्वा', hi: 'रखकर', kn: 'ಹಾಕಿ' }, context: { en: 'Lyabanta of नि + धा.', kn: 'ನಿ + ಧಾ + ಲ್ಯಪ್ = ನಿಧಾಯ.' } },
          { dev: 'मुसलेन', iast: 'musalena', category: 'subanta', stem_or_dhatu: { en: 'मुसल (m./n.) — pestle', kn: 'ಮುಸಲ (ಪುಂ./ನಪುಂ.) — ಒನಕೆ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'तृतीया (3rd · Inst)', vacana: 'एकवचनम् (Sg)', karaka: { en: 'Karaṇa (Instrument of ताडयन्ति)', kn: 'ಕರಣ' }, artha: { en: 'with a pestle', dev: 'मुसलेन', hi: 'मूसल से', kn: 'ಒನಕೆಯಿಂದ' }, context: { en: 'Instrumental of means.', kn: 'ಸಾಧನ ತೃತೀಯಾ.' } },
          { dev: 'अयोदण्डेन', iast: 'ayodaṇḍena', category: 'subanta', stem_or_dhatu: { en: 'अयोदण्ड (m.) — iron bar / rod', kn: 'ಅಯೋದಂಡ (ಪುಂ.) — ಕಬ್ಬಿಣದ ಸಲಾಕೆ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'तृतीया (3rd · Inst)', vacana: 'एकवचनम् (Sg)', samasa_ref: 'अयोदण्डेन', artha: { en: 'with an iron bar', dev: 'लोहदण्डेन', hi: 'लोहे के डंडे से', kn: 'ಕಬ್ಬಿಣದ ಸಲಾಕೆಯಿಂದ' }, context: { en: 'अयस् ("iron") + दण्ड = अयोदण्ड (Utva before voiced द्).', kn: 'ಅಯಸ್ + ದಂಡ = ಅಯೋದಂಡ.' } },
          { dev: 'प्रत्यहम्', iast: 'pratyaham', category: 'avyaya', samasa_ref: 'प्रत्यहम्', artha: { en: 'every day / daily', dev: 'प्रतिदिनम्', hi: 'प्रतिदिन', kn: 'ಪ್ರತಿದಿನ' }, context: { en: 'Avyayībhāva compound: अहनि अहनि = प्रत्यहम् (प्रति + अहन्).', kn: 'ಅವ್ಯಯೀಭಾವ ಸಮಾಸ: ಅಹನಿ ಅಹನಿ.' } },
          { dev: 'अनुभवामि', iast: 'anubhavāmi', category: 'tinganta', upasarga: 'अनु', stem_or_dhatu: { en: 'भू (1P) — to experience / feel', kn: 'ಅನು + ಭೂ (೧ಪ) — ಅನುಭವಿಸು' }, gana: { en: '1st (Bhvādi)', kn: '೧ನೇ (ಭ್ವಾದಿ)' }, lakara: { en: 'लट् (Present)', kn: 'ಲಟ್ (ವರ್ತಮಾನಕಾಲ)' }, purusha: 'उत्तमपुरुषः (1st)', vacana: 'एकवचनम् (Sg)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'I experience / suffer', dev: 'वेद्मि / अनुभवामि', hi: 'अनुभव करता हूँ', kn: 'ಅನುಭವಿಸುತ್ತೇನೆ' }, context: { en: 'Featured in Grammar Note (4): भू ("to be") + अनु → अनुभवति ("experiences/enjoys")!', kn: 'ವ್ಯಾಕರಣ ಟಿಪ್ಪಣಿ (೪): ಅನು + ಭೂ = ಅನುಭವತಿ!' } },
        ],
        sandhis: [
          { joined_dev: 'केचिदयोदण्डेनापि', joined_iast: 'kecid ayodaṇḍenāpi', split_dev: 'केचित् + अयोदण्डेन + अपि', split_iast: 'kecit + ayodaṇḍena + api', group: 'व्यञ्जनसन्धिः (Consonant)', type: { en: 'Jaśtva (त् + अ → द) + Savarṇa-dīrgha (अ + अ → आ)', kn: 'ಜಶ್ತ್ವ + ಸವರ್ಣದೀರ್ಘ ಸಂಧಿ' }, sutra: { en: 'झलां जशोऽन्ते + अकः सवर्णे दीर्घः', kn: 'ಝಲಾಂ ಜಶೋಽಂತೇ + ಅಕಃ ಸವರ್ಣೇ ದೀರ್ಘಃ' }, rule: { en: 'त् voices to द् before अ, and अ + अ merges into आ.', kn: 'ತ್ → ದ್; ಅ + ಅ → ಆ.' } },
        ],
        samasas: [
          { compound_dev: 'अयोदण्डेन', compound_iast: 'ayodaṇḍena', vigraha_dev: 'अयसः दण्डः, तेन', vigraha_iast: 'ayasaḥ daṇḍaḥ, tena', type: { en: 'Ṣaṣṭhī Tatpuruṣa', kn: 'ಷಷ್ಠೀ ತತ್ಪುರುಷ' }, meaning: { en: 'with an iron rod/bar', kn: 'ಕಬ್ಬಿಣದ ಸಲಾಕೆಯಿಂದ' } },
          { compound_dev: 'प्रत्यहम्', compound_iast: 'pratyaham', vigraha_dev: 'अहनि अहनि', vigraha_iast: 'ahani ahani', type: { en: 'Avyayībhāva (Vīpsā)', kn: 'ಅವ್ಯಯೀಭಾವ ಸಮಾಸ' }, meaning: { en: 'day after day / daily', kn: 'ಪ್ರತಿದಿನ' } },
        ],
        highlights: [
          { en: 'अनुभवामि demonstrates how prefixing अनु to भू ("to be") creates a transitive verb ("to experience") — see Grammar Note (4)!', kn: '«ಅನುಭವಾಮಿ» ಪದವು ಭೂ ಧಾತುವಿಗೆ ಅನು ಉಪಸರ್ಗ ಸೇರಿದಾಗ ಅರ್ಥ ಹೇಗೆ ಬದಲಾಗುತ್ತದೆ ಎಂಬುದನ್ನು ತೋರಿಸುತ್ತದೆ!' },
        ],
      },
      {
        key: '17.6',
        para: 6,
        speaker: { dev: 'मर्दलः', iast: 'Mardalaḥ (The Drum)' },
        dev: 'मर्दलः—भद्र ! किमिदं मयि निवेद्यते । अहं त्वत्तोऽपि मन्दभाग्यः । त्वं शिरसि परं ताड्यसे । मां तु ताडने समर्थाः जनाः पार्श्वद्वयेऽपि हस्ताभ्यां ताडयन्ति ।',
        iast: 'mardalaḥ—bhadra! kim idaṁ mayi nivedyate | ahaṁ tvatto\'pi mandabhāgyaḥ | tvaṁ śirasi paraṁ tāḍyase | māṁ tu tāḍane samarthāḥ janāḥ pārśvadvaye\'pi hastābhyāṁ tāḍayanti |',
        padaccheda: {
          dev: 'मर्दलः भद्र किम् इदम् मयि निवेद्यते अहम् त्वत्तः अपि मन्दभाग्यः त्वम् शिरसि परम् ताड्यसे माम् तु ताडने समर्थाः जनाः पार्श्वद्वये अपि हस्ताभ्याम् ताडयन्ति',
          iast: 'mardalaḥ bhadra kim idam mayi nivedyate aham tvattaḥ api mandabhāgyaḥ tvam śirasi param tāḍyase mām tu tāḍane samarthāḥ janāḥ pārśvadvaye api hastābhyām tāḍayanti',
        },
        anvaya: {
          dev: 'मर्दलः — «भद्र ! इदं मयि किं निवेद्यते ? अहं त्वत्तः अपि मन्दभाग्यः [अस्मि] । त्वं शिरसि परं ताड्यसे । मां तु ताडने समर्थाः जनाः पार्श्वद्वये अपि हस्ताभ्यां ताडयन्ति ।»',
          iast: 'mardalaḥ — "bhadra! idaṁ mayi kiṁ nivedyate? ahaṁ tvattaḥ api mandabhāgyaḥ [asmi] | tvaṁ śirasi paraṁ tāḍyase | māṁ tu tāḍane samarthāḥ janāḥ pārśvadvaye api hastābhyāṁ tāḍayanti |"',
        },
        literal_meaning: {
          en: 'Drum: "Good friend! Why report such a thing to me? I am even more unfortunate than you! You are beaten only on the head. As for me, people skilled in beating strike me on BOTH sides with both hands!"',
          dev: 'मर्दलः — «हे सज्जन! मम पुरतः इदं किमर्थं कथ्यते? अहं त्वत्तः अपि अधिकं हतभाग्यः अस्मि । त्वं केवलं मस्तके ताड्यसे । मां तु प्रहारे निपुणाः जनाः उभयोः पार्श्वयोः द्वाभ्यां हस्ताभ्यां ताडयन्ति ।»',
          hi: 'मर्दल — «भद्र! यह मुझसे क्या कहते हो? मैं तो तुमसे भी अधिक अभागा हूँ । तुम केवल सिर पर पीटे जाते हो । पर मुझे तो पीटने में निपुण लोग दोनों हाथों से दोनों तरफ़ पीटते हैं ।»',
          kn: 'ಮದ್ದಳೆ — «ಒಳ್ಳೆಯ ಮಿತ್ರನೇ! ಇದನ್ನು ನನ್ನ ಬಳಿ ಏಕೆ ಹೇಳುತ್ತೀಯೆ? ನಾನು ನಿನಗಿಂತಲೂ ದುರದೃಷ್ಟಶಾಲಿ. ನಿನ್ನನ್ನು ತಲೆಯ ಮೇಲೆ ಮಾತ್ರ ಹೊಡೆಯುತ್ತಾರೆ. ಆದರೆ ನನ್ನನ್ನು ಹೊಡೆಯುವುದರಲ್ಲಿ ನಿಪುಣರಾದ ಜನರು ಎರಡೂ ಪಾರ್ಶ್ವಗಳಲ್ಲಿ ಎರಡೂ ಕೈಗಳಿಂದ ಬಾರಿಸುತ್ತಾರೆ!»',
        },
        words: [
          { dev: 'निवेद्यते', iast: 'nivedyate', category: 'tinganta', upasarga: 'नि', stem_or_dhatu: { en: 'विद् + णिच् + यक् — to be reported / submitted', kn: 'ನಿ + ವಿದ್ + ಣಿಚ್ + ಯಕ್ — ನಿವೇದಿಸಲ್ಪಡುತ್ತದೆ' }, gana: { en: '2nd + णिच् (Passive)', kn: 'ಣಿಜಂತ ಕರ್ಮಣಿ' }, lakara: { en: 'लट् (Present Passive)', kn: 'ಲಟ್ (ಕರ್ಮಣಿ ವರ್ತಮಾನ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'एकवचनम् (Sg)', pada: 'आत्मनेपदम् (Ātmanepada)', prayoga: 'कर्मणि (Passive)', artha: { en: 'is being reported / told', dev: 'कथ्यते', hi: 'निवेदित किया जाता है', kn: 'ಹೇಳಲ್ಪಡುತ್ತಿದೆ' }, context: { en: 'Passive of causal निवेदयति (नि + विद् + णिच्).', kn: 'ನಿವೇದಯತಿ ಪದದ ಕರ್ಮಣಿ ರೂಪ.' } },
          { dev: 'त्वत्तः', iast: 'tvattaḥ', category: 'subanta', stem_or_dhatu: { en: 'युष्मद् + तसिल् — than you', kn: 'ಯುಷ್ಮದ್ + ತಸಿಲ್ — ನಿನಗಿಂತ' }, linga: 'त्रिलिङ्गम् (All)', vibhakti: 'पञ्चमी (5th · Abl)', vacana: 'एकवचनम् (Sg)', pratyaya: { en: 'तसिल् (ablative sense)', kn: 'ತಸಿಲ್' }, karaka: { en: 'Ablative of Comparison', kn: 'ಹೋಲಿಕೆಯ ಪಂಚಮಿ' }, artha: { en: 'than you', dev: 'त्वत्', hi: 'तुमसे भी', kn: 'ನಿನಗಿಂತಲೂ' }, context: { en: 'त्वत्तः + अपि = त्वत्तोऽपि (Utva + Pūrvarūpa).', kn: 'ತ್ವತ್ತಃ + ಅಪಿ = ತ್ವತ್ತೋಽಪಿ.' } },
          { dev: 'ताड्यसे', iast: 'tāḍyase', category: 'tinganta', stem_or_dhatu: { en: 'तड् (10U) + यक् — to be beaten', kn: 'ತಡ್ (೧೦ಉ) + ಯಕ್ — ಹೊಡೆಯಲ್ಪಡುತ್ತೀಯೆ' }, gana: { en: '10th (Curādi) Passive', kn: '೧೦ನೇ ಗಣ ಕರ್ಮಣಿ' }, lakara: { en: 'लट् (Present Passive)', kn: 'ಲಟ್ (ಕರ್ಮಣಿ ವರ್ತಮಾನ)' }, purusha: 'मध्यमपुरुषः (2nd)', vacana: 'एकवचनम् (Sg)', pada: 'आत्मनेपदम् (Ātmanepada)', prayoga: 'कर्मणि (Passive)', artha: { en: 'you are beaten', dev: 'प्रह्रियसे', hi: 'पीटे जाते हो', kn: 'ಹೊಡೆಯಲ್ಪಡುತ್ತೀಯೆ' }, context: { en: '2nd person singular passive (-यसे) matching त्वम्!', kn: 'ತ್ವಮ್ ಕರ್ಮಕ್ಕೆ ಹೊಂದುವ ಮಧ್ಯಮ ಪುರುಷ ಕರ್ಮಣಿ (-ಯಸೇ)!' } },
          { dev: 'पार्श्वद्वये', iast: 'pārśvadvaye', category: 'subanta', stem_or_dhatu: { en: 'पार्श्वद्वय (n.) — both sides / pair of sides', kn: 'ಪಾರ್ಶ್ವದ್ವಯ (ನಪುಂ.) — ಎರಡೂ ಪಾರ್ಶ್ವಗಳು' }, linga: 'नपुंसकलिङ्गम् (Neut)', vibhakti: 'सप्तमी (7th · Loc)', vacana: 'एकवचनम् (Sg)', samasa_ref: 'पार्श्वद्वये', artha: { en: 'on both sides', dev: 'उभयोः पार्श्वयोः', hi: 'दोनों तरफ़', kn: 'ಎರಡೂ ಬದಿಗಳಲ್ಲಿ' }, context: { en: 'Joins with अपि → पार्श्वद्वयेऽपि (Pūrvarūpa Sandhi).', kn: 'ಅಪಿ ಜೊತೆ ಪೂರ್ವರೂಪ ಸಂಧಿ: ಪಾರ್ಶ್ವದ್ವಯೇಽಪಿ.' } },
          { dev: 'हस्ताभ्याम्', iast: 'hastābhyām', category: 'subanta', stem_or_dhatu: { en: 'हस्त (m.) — hand', kn: 'ಹಸ್ತ (ಪುಂ.) — ಕೈ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'तृतीया (3rd · Inst)', vacana: 'द्विवचनम् (Du)', karaka: { en: 'Karaṇa (Instrument — Dual)', kn: 'ಕರಣ (ದ್ವಿವಚನ)' }, artha: { en: 'with both hands', dev: 'कराभ्याम्', hi: 'दोनों हाथों से', kn: 'ಎರಡೂ ಕೈಗಳಿಂದ' }, context: { en: 'Instrumental dual (-आभ्याम्).', kn: 'ತೃತೀಯಾ ದ್ವಿವಚನ.' } },
          { dev: 'ताडयन्ति', iast: 'tāḍayanti', category: 'tinganta', stem_or_dhatu: { en: 'तड् (10U) — to beat / strike', kn: 'ತಡ್ (೧೦ಉ) — ಹೊಡೆ / ಬಾರಿಸು' }, gana: { en: '10th (Curādi)', kn: '೧೦ನೇ (ಚುರಾದಿ)' }, lakara: { en: 'लट् (Present)', kn: 'ಲಟ್ (ವರ್ತಮಾನಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'बहुवचनम् (Pl)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'they beat / strike', dev: 'प्रहरन्ति', hi: 'पीटते हैं / बजाते हैं', kn: 'ಬಾರಿಸುತ್ತಾರೆ / ಹೊಡೆಯುತ್ತಾರೆ' }, context: { en: 'Compare passive ताड्यसे ("you are beaten") with active ताडयन्ति ("they beat") right next to each other!', kn: 'ಕರ್ಮಣಿ «ತಾಡ್ಯಸೇ» ಮತ್ತು ಕರ್ತರಿ «ತಾಡಯಂತಿ» ಹೋಲಿಸಿ ನೋಡಿ!' } },
        ],
        sandhis: [
          { joined_dev: 'त्वत्तोऽपि', joined_iast: 'tvatto\'pi', split_dev: 'त्वत्तः + अपि', split_iast: 'tvattaḥ + api', group: 'विसर्गसन्धिः (Visarga)', type: { en: 'Visarga Utva + Pūrvarūpa', kn: 'ವಿಸರ್ಗ ಉತ್ವ + ಪೂರ್ವರೂಪ' }, sutra: { en: 'अतो रोरप्लुतादप्लुते + एङः पदान्तादति', kn: 'ಅತೋ ರೋರಪ್ಲುತಾದಪ್ಲುತೇ + ಏಙಃ ಪದಾಂತಾದತಿ' }, rule: { en: 'अः + अ → ओऽ.', kn: 'ಅಃ + ಅ → ಓಽ.' } },
          { joined_dev: 'पार्श्वद्वयेऽपि', joined_iast: 'pārśvadvaye\'pi', split_dev: 'पार्श्वद्वये + अपि', split_iast: 'pārśvadvaye + api', group: 'स्वरसन्धिः (Vowel)', type: { en: 'Pūrvarūpa Sandhi (ए + अ → एऽ)', kn: 'ಪೂರ್ವರೂಪ ಸಂಧಿ' }, sutra: { en: 'एङः पदान्तादति (6.1.109)', kn: 'ಏಙಃ ಪದಾಂತಾದತಿ' }, rule: { en: 'ए + अ → एऽ.', kn: 'ಏ + ಅ → ಏಽ.' } },
        ],
        samasas: [
          { compound_dev: 'पार्श्वद्वये', compound_iast: 'pārśvadvaye', vigraha_dev: 'पार्श्वयोः द्वयम्, तस्मिन्', vigraha_iast: 'pārśvayoḥ dvayam, tasmin', type: { en: 'Ṣaṣṭhī Tatpuruṣa', kn: 'ಷಷ್ಠೀ ತತ್ಪುರುಷ' }, meaning: { en: 'on both sides', kn: 'ಎರಡೂ ಪಾರ್ಶ್ವಗಳಲ್ಲಿ' } },
        ],
        highlights: [
          { en: 'Active vs Passive side-by-side: त्वं ताड्यसे (2nd Sg Passive: "you are beaten") vs जनाः मां ताडयन्ति (3rd Pl Active: "people beat me")!', kn: 'ಕರ್ಮಣಿ vs ಕರ್ತರಿ: «ತ್ವಂ ತಾಡ್ಯಸೇ» vs «ಜನಾಃ ಮಾಂ ತಾಡಯಂತಿ»!' },
        ],
      },
      {
        key: '17.7',
        para: 6,
        speaker: { dev: 'मर्दलः', iast: 'Mardalaḥ (The Drum)' },
        dev: 'विशेषतश्च विवाहोत्सवादौ सभामध्ये तीव्रं ताडयन्तो मामवजानन्ति । नैकोऽपि मामनुशोचति । किन्तु सर्वेऽपि सहर्षं शिरः कम्पयन्तो मम ताडनमभिनन्दन्ति । हन्त ! कस्य वाऽन्यस्य स्यादीदृशी दुर्दशा ।',
        iast: 'viśeṣataś ca vivāhotsavādau sabhāmadhye tīvraṁ tāḍayanto mām avajānanti | naiko\'pi mām anuśocati | kintu sarve\'pi saharṣaṁ śiraḥ kampayanto mama tāḍanam abhinandanti | hanta! kasya vā\'nyasya syād īdṛśī durdaśā |',
        padaccheda: {
          dev: 'विशेषतः च विवाहोत्सवादौ सभामध्ये तीव्रम् ताडयन्तः माम् अवजानन्ति न एकः अपि माम् अनुशोचति किन्तु सर्वे अपि सहर्षम् शिरः कम्पयन्तः मम ताडनम् अभिनन्दन्ति हन्त कस्य वा अन्यस्य स्यात् ईदृशी दुर्दशा',
          iast: 'viśeṣataḥ ca vivāhotsavādau sabhāmadhye tīvram tāḍayantaḥ mām avajānanti na ekaḥ api mām anuśocati kintu sarve api saharṣam śiraḥ kampayantaḥ mama tāḍanam abhinandanti hanta kasya vā anyasya syāt īdṛśī durdaśā',
        },
        anvaya: {
          dev: 'विशेषतः च विवाहोत्सवादौ सभामध्ये [जनाः मां] तीव्रं ताडयन्तः माम् अवजानन्ति । एकः अपि मां न अनुशोचति । किन्तु सर्वे अपि सहर्षं शिरः कम्पयन्तः मम ताडनम् अभिनन्दन्ति । हन्त ! अन्यस्य कस्य वा ईदृशी दुर्दशा स्यात् ?',
          iast: 'viśeṣataḥ ca vivāhotsavādau sabhāmadhye [janāḥ māṁ] tīvraṁ tāḍayantaḥ mām avajānanti | ekaḥ api māṁ na anuśocati | kintu sarve api saharṣaṁ śiraḥ kampayantaḥ mama tāḍanam abhinandanti | hanta! anyasya kasya vā īdṛśī durdaśā syāt?',
        },
        literal_meaning: {
          en: 'And especially at weddings and festivals, beating me hard in the middle of the assembly, they humiliate me. Not a single person pities me! Instead, nodding their heads with delight, everyone applauds my beating! Alas! Who else could have such a miserable plight?',
          dev: 'विशेषतया विवाहादिसमारोहेषु परिषन्मध्ये भृशं प्रहरन्तः जनाः मां तिरस्कुर्वन्ति । एकः अपि मम विषये शोकं न करोति । प्रत्युत सर्वे आनन्देन मस्तकं चालयन्तः मम प्रहारं प्रशंसन्ति । हन्त! कस्य अपरस्य ईदृशी दुरवस्था भवेत् ?',
          hi: 'और विशेषकर विवाह-उत्सव आदि में भरी सभा के बीच मुझे ज़ोर-ज़ोर से पीटते हुए अपमानित करते हैं । एक भी व्यक्ति मुझ पर दया नहीं करता । उलटे सभी हर्षपूर्वक सिर हिलाते हुए मेरी पिटाई की सराहना करते हैं । हाय! किसी और की ऐसी दुर्दशा भला क्या होगी!',
          kn: 'ವಿಶೇಷವಾಗಿ ಮದುವೆ-ಉತ್ಸವಗಳಲ್ಲಿ ಸಭೆಯ ಮಧ್ಯೆ ನನ್ನನ್ನು ಜೋರಾಗಿ ಬಾರಿಸುತ್ತಾ ಅವಮಾನಿಸುತ್ತಾರೆ. ಒಬ್ಬರೂ ನನ್ನ ಬಗ್ಗೆ ಕನಿಕರ ಪಡುವುದಿಲ್ಲ! ಬದಲಾಗಿ ಎಲ್ಲರೂ ಸಂತೋಷದಿಂದ ತಲೆದೂಗುತ್ತಾ ನನ್ನ ಹೊಡೆತವನ್ನು ಮೆಚ್ಚಿಕೊಳ್ಳುತ್ತಾರೆ. ಅಯ್ಯೋ! ಬೇರೆ ಯಾರಿಗೆ ತಾನೇ ಇಂತಹ ದುರ್ದಶೆ ಬಂದೀತು?',
        },
        words: [
          { dev: 'ताडयन्तः', iast: 'tāḍayantaḥ', category: 'subanta', subcategory: { en: 'Present Participle (Śatṛ)', kn: 'ವರ್ತಮಾನ ಕೃದಂತ (ಶತೃ)' }, stem_or_dhatu: { en: 'तड् (10U) + शतृ — beating', kn: 'ತಡ್ + ಶತೃ — ಬಾರಿಸುತ್ತಾ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'बहुवचनम् (Pl)', pratyaya: { en: 'शतृ', kn: 'ಶತೃ' }, artha: { en: 'while beating / striking', dev: 'प्रहरन्तः', hi: 'पीटते हुए', kn: 'ಬಾರಿಸುತ್ತಾ' }, context: { en: 'Visarga becomes ओ before voiced म्: ताडयन्तः + माम् = ताडयन्तो माम्.', kn: 'ಮ್ ಮುಂದೆ ವಿಸರ್ಗ ಓ: ತಾಡಯಂತೋ ಮಾಮ್.' } },
          { dev: 'अवजानन्ति', iast: 'avajānanti', category: 'tinganta', upasarga: 'अव', stem_or_dhatu: { en: 'ज्ञा (9U) — to despise / disregard', kn: 'ಅವ + ಜ್ಞಾ (೯ಉ) — ಅವಮಾನಿಸು / ತಿರಸ್ಕರಿಸು' }, gana: { en: '9th (Kryādi)', kn: '೯ನೇ (ಕ್ರ್ಯಾದಿ)' }, lakara: { en: 'लट् (Present)', kn: 'ಲಟ್ (ವರ್ತಮಾನಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'बहुवचनम् (Pl)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'disrespect / humiliate', dev: 'तिरस्कुर्वन्ति', hi: 'अपमानित करते हैं', kn: 'ಅವಮಾನಿಸುತ್ತಾರೆ' }, context: { en: 'Upasarga अव + ज्ञा ("know") shifts meaning to "look down upon / disrespect".', kn: 'ಅವ ಉಪಸರ್ಗದಿಂದ ಜ್ಞಾ ಧಾತುವಿಗೆ «ತಿರಸ್ಕರಿಸು» ಎಂಬ ಅರ್ಥ.' } },
          { dev: 'अनुशोचति', iast: 'anuśocati', category: 'tinganta', upasarga: 'अनु', stem_or_dhatu: { en: 'शुच् (1P) — to pity / grieve for', kn: 'ಅನು + ಶುಚ್ (೧ಪ) — ಕನಿಕರಿಸು' }, gana: { en: '1st (Bhvādi)', kn: '೧ನೇ (ಭ್ವಾದಿ)' }, lakara: { en: 'लट् (Present)', kn: 'ಲಟ್ (ವರ್ತಮಾನಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'एकवचनम् (Sg)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'pities / feels sorry for', dev: 'दयां करोति', hi: 'दया करता है / शोक करता है', kn: 'ಕನಿಕರಪಡುತ್ತಾನೆ' }, context: { en: 'अनु + शुच् takes the person pitied in 2nd case (माम्).', kn: 'ಮಾಮ್ ದ್ವಿತೀಯಾ ಕರ್ಮದೊಡನೆ.' } },
          { dev: 'कम्पयन्तः', iast: 'kampayantaḥ', category: 'subanta', subcategory: { en: 'Causal Present Participle (Ṇic + Śatṛ)', kn: 'ಣಿಜಂತ ಶತೃ ಕೃದಂತ' }, stem_or_dhatu: { en: 'कम्प् + णिच् + शतृ — shaking / nodding', kn: 'ಕಂಪ್ + ಣಿಚ್ + ಶತೃ — ತಲೆದೂಗುತ್ತಾ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'बहुवचनम् (Pl)', pratyaya: { en: 'णिच् + शतृ', kn: 'ಣಿಚ್ + ಶತೃ' }, artha: { en: 'nodding / shaking (their heads)', dev: 'चालयन्तः', hi: 'हिलाते हुए', kn: 'ತಲೆದೂಗುತ್ತಾ' }, context: { en: 'शिरः कम्पयन्तः = nodding heads in musical appreciation!', kn: 'ಶಿರಃ ಕಂಪಯಂತಃ = ಸಂಗೀತಕ್ಕೆ ತಲೆದೂಗುತ್ತಾ!' } },
          { dev: 'अभिनन्दन्ति', iast: 'abhinandanti', category: 'tinganta', upasarga: 'अभि', stem_or_dhatu: { en: 'नन्द् (1P) — to applaud / welcome', kn: 'ಅಭಿ + ನಂದ್ (೧ಪ) — ಅಭಿನಂದಿಸು / ಮೆಚ್ಚು' }, gana: { en: '1st (Bhvādi)', kn: '೧ನೇ (ಭ್ವಾದಿ)' }, lakara: { en: 'लट् (Present)', kn: 'ಲಟ್ (ವರ್ತಮಾನಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'बहुवचनम् (Pl)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'applaud / rejoice at', dev: 'प्रशंसन्ति', hi: 'सराहना करते हैं', kn: 'ಅಭಿನಂದಿಸುತ್ತಾರೆ / ಮೆಚ್ಚುತ್ತಾರೆ' }, context: { en: 'Great irony: the audience\'s musical appreciation feels like applause for his beating!', kn: 'ಹಾಸ್ಯ: ಸಂಗೀತದ ಮೆಚ್ಚುಗೆಯು ಮದ್ದಳೆಗೆ ತನ್ನ ಹೊಡೆತದ ಅಭಿನಂದನೆಯಂತೆ ತೋರುತ್ತದೆ!' } },
          { dev: 'हन्त', iast: 'hanta', category: 'avyaya', artha: { en: 'alas! / oh woe!', dev: 'अहो दुःखम्', hi: 'हाय! / खेद है!', kn: 'ಅಯ್ಯೋ!' }, context: { en: 'Interjection expressing sorrow or pity.', kn: 'ಖೇದಸೂಚಕ ಅವ್ಯಯ.' } },
          { dev: 'दुर्दशा', iast: 'durdaśā', category: 'subanta', upasarga: 'दुर्', stem_or_dhatu: { en: 'दुर्दशा (f.) — wretched plight', kn: 'ದುರ್ದಶಾ (ಸ್ತ್ರೀ.) — ದುರ್ದಶೆ' }, linga: 'स्त्रीलिङ्गम् (Fem)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', samasa_ref: 'दुर्दशा', artha: { en: 'miserable plight / bad state', dev: 'दुरवस्था', hi: 'दुर्दशा', kn: 'ದುರ್ದಶೆ' }, context: { en: 'Qualified by feminine ईदृशी ("such").', kn: 'ಈದೃಶೀ (ಸ್ತ್ರೀ.) ವಿಶೇಷಣದೊಡನೆ.' } },
        ],
        sandhis: [
          { joined_dev: 'नैकोऽपि', joined_iast: 'naiko\'pi', split_dev: 'न + एकः + अपि', split_iast: 'na + ekaḥ + api', group: 'स्वरसन्धिः (Vowel)', type: { en: 'Vṛddhi (अ + ए → ऐ) + Utva + Pūrvarūpa (अः + अ → ओऽ)', kn: 'ವೃದ್ಧಿ + ಉತ್ವ + ಪೂರ್ವರೂಪ' }, sutra: { en: 'वृद्धिरेचि + अतो रोरप्लुतादप्लुते + एङः पदान्तादति', kn: 'ವೃದ್ಧಿರೇಚಿ + ಪೂರ್ವರೂಪ' }, rule: { en: 'न + एकः = नैकः; नैकः + अपि = नैकोऽपि.', kn: 'ನ + ಏಕಃ + ಅಪಿ = ನೈಕೋಽಪಿ.' } },
          { joined_dev: 'स्यादीदृशी', joined_iast: 'syād īdṛśī', split_dev: 'स्यात् + ईदृशी', split_iast: 'syāt + īdṛśī', group: 'व्यञ्जनसन्धिः (Consonant)', type: { en: 'Jaśtva Sandhi (त् + ई → दी)', kn: 'ಜಶ್ತ್ವ ಸಂಧಿ' }, sutra: { en: 'झलां जशोऽन्ते (8.2.39)', kn: 'ಝಲಾಂ ಜಶೋಽಂತೇ' }, rule: { en: 'त् before long vowel ई voices to द्.', kn: 'ಈಕಾರದ ಮುಂದೆ ತ್ ದ್ ಆಗುತ್ತದೆ.' } },
        ],
        samasas: [
          { compound_dev: 'सभामध्ये', compound_iast: 'sabhāmadhye', vigraha_dev: 'सभायाः मध्ये', vigraha_iast: 'sabhāyāḥ madhye', type: { en: 'Ṣaṣṭhī Tatpuruṣa', kn: 'ಷಷ್ಠೀ ತತ್ಪುರುಷ' }, meaning: { en: 'in the midst of the assembly', kn: 'ಸಭೆಯ ಮಧ್ಯದಲ್ಲಿ' } },
          { compound_dev: 'दुर्दशा', compound_iast: 'durdaśā', vigraha_dev: 'दुष्टा दशा', vigraha_iast: 'duṣṭā daśā', type: { en: 'Prādi Tatpuruṣa', kn: 'ಪ್ರಾದಿ ತತ್ಪುರುಷ' }, meaning: { en: 'wretched condition / plight', kn: 'ಕೆಟ್ಟ ಸ್ಥಿತಿ / ದುರ್ದಶೆ' } },
        ],
        highlights: [
          { en: 'Masterful Sanskrit wit: people nodding to the mṛdaṅga rhythm (सहर्षं शिरः कम्पयन्तः) are hilariously misread by the drum as cheering his beating!', kn: 'ಸೊಗಸಾದ ಹಾಸ್ಯ: ಮೃದಂಗದ ನಾದಕ್ಕೆ ತಲೆದೂಗುವ ಪ್ರೇಕ್ಷಕರನ್ನು ಮದ್ದಳೆ ತನ್ನ ಹೊಡೆತಕ್ಕೆ ಸಂತೋಷಪಡುತ್ತಿದ್ದಾರೆಂದು ಭಾವಿಸುತ್ತದೆ!' },
        ],
      },
      {
        key: '17.8',
        para: 7,
        speaker: { dev: 'नीतिवाक्यम् (Moral)', iast: 'Nītivākyam (Moral Maxim)' },
        dev: 'लोके हि प्रायेण नान्यस्य दुःखमन्यो जानाति ॥',
        iast: 'loke hi prāyeṇa nānyasya duḥkham anyo jānāti ||',
        padaccheda: {
          dev: 'लोके हि प्रायेण न अन्यस्य दुःखम् अन्यः जानाति',
          iast: 'loke hi prāyeṇa na anyasya duḥkham anyaḥ jānāti',
        },
        anvaya: {
          dev: 'लोके हि प्रायेण अन्यः अन्यस्य दुःखं न जानाति ।',
          iast: 'loke hi prāyeṇa anyaḥ anyasya duḥkhaṁ na jānāti |',
        },
        literal_meaning: {
          en: 'In this world indeed, as a rule, one person does not know another\'s sorrow.',
          dev: 'अस्मिन् संसारे सामान्यतः एकः जनः अपरस्य जनस्य कष्टं न अवगच्छति ।',
          hi: 'संसार में प्रायः एक व्यक्ति दूसरे का दुःख नहीं जानता है ।',
          kn: 'ಲೋಕದಲ್ಲಿ ಸಾಮಾನ್ಯವಾಗಿ ಒಬ್ಬರ ದುಃಖವನ್ನು ಇನ್ನೊಬ್ಬರು ಅರಿಯುವುದಿಲ್ಲ.',
        },
        words: [
          { dev: 'लोके', iast: 'loke', category: 'subanta', stem_or_dhatu: { en: 'लोक (m.) — world', kn: 'ಲೋಕ (ಪುಂ.) — ಲೋಕ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'सप्तमी (7th · Loc)', vacana: 'एकवचनम् (Sg)', artha: { en: 'in the world', dev: 'संसारे', hi: 'संसार में', kn: 'ಲೋಕದಲ್ಲಿ' }, context: { en: 'Locative of sphere.', kn: 'ಅಧಿಕರಣ ಸಪ್ತಮಿ.' } },
          { dev: 'प्रायेण', iast: 'prāyeṇa', category: 'avyaya', artha: { en: 'generally / mostly / as a rule', dev: 'सामान्यतः', hi: 'प्रायः / अधिकतर', kn: 'ಸಾಮಾನ್ಯವಾಗಿ' }, context: { en: 'Adverbial instrumental of प्राय.', kn: 'ಕ್ರಿಯಾವಿಶೇಷಣ.' } },
          { dev: 'अन्यस्य', iast: 'anyasya', category: 'subanta', stem_or_dhatu: { en: 'अन्य (pron.) — another', kn: 'ಅನ್ಯ — ಇನ್ನೊಬ್ಬರ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'षष्ठी (6th · Gen)', vacana: 'एकवचनम् (Sg)', artha: { en: 'of another', dev: 'अपरस्य', hi: 'दूसरे का', kn: 'ಇನ್ನೊಬ್ಬರ' }, context: { en: 'न + अन्यस्य = नान्यस्य (Savarṇa-dīrgha).', kn: 'ನ + ಅನ್ಯಸ್ಯ = ನಾನ್ಯಸ್ಯ.' } },
          { dev: 'अन्यः', iast: 'anyaḥ', category: 'subanta', stem_or_dhatu: { en: 'अन्य (pron.) — another', kn: 'ಅನ್ಯ — ಮತ್ತೊಬ್ಬನು' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', karaka: { en: 'Kartṛ (Subject of जानाति)', kn: 'ಕರ್ತೃ' }, artha: { en: 'another (person)', dev: 'अपरः', hi: 'दूसरा', kn: 'ಇನ್ನೊಬ್ಬನು' }, context: { en: 'अन्यः + जानाति = अन्यो जानाति (Utva before voiced ज्).', kn: 'ಅನ್ಯಃ + ಜಾನಾತಿ = ಅನ್ಯೋ ಜಾನಾತಿ.' } },
          { dev: 'जानाति', iast: 'jānāti', category: 'tinganta', stem_or_dhatu: { en: 'ज्ञा (9U) — to know', kn: 'ಜ್ಞಾ (೯ಉ) — ತಿಳಿ' }, gana: { en: '9th (Kryādi)', kn: '೯ನೇ (ಕ್ರ್ಯಾದಿ)' }, lakara: { en: 'लट् (Present)', kn: 'ಲಟ್ (ವರ್ತಮಾನಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'एकवचनम् (Sg)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'knows / understands', dev: 'अवगच्छति', hi: 'जानता है', kn: 'ತಿಳಿಯುತ್ತಾನೆ' }, context: { en: 'Memorable Subhāṣita-style closing sentence!', kn: 'ಸುಭಾಷಿತದಂತಿರುವ ಸಮಾರೋಪ ವಾಕ್ಯ!' } },
        ],
        sandhis: [
          { joined_dev: 'नान्यस्य', joined_iast: 'nānyasya', split_dev: 'न + अन्यस्य', split_iast: 'na + anyasya', group: 'स्वरसन्धिः (Vowel)', type: { en: 'Savarṇa-dīrgha Sandhi (अ + अ → आ)', kn: 'ಸವರ್ಣದೀರ್ಘ ಸಂಧಿ' }, sutra: { en: 'अकः सवर्णे दीर्घः (6.1.101)', kn: 'ಅಕಃ ಸವರ್ಣೇ ದೀರ್ಘಃ' }, rule: { en: 'अ + अ → आ.', kn: 'ಅ + ಅ → ಆ.' } },
          { joined_dev: 'अन्यो जानाति', joined_iast: 'anyo jānāti', split_dev: 'अन्यः + जानाति', split_iast: 'anyaḥ + jānāti', group: 'विसर्गसन्धिः (Visarga)', type: { en: 'Visarga Utva (अः + ज् → ओ ज्)', kn: 'ವಿಸರ್ಗ ಉತ್ವ ಸಂಧಿ' }, sutra: { en: 'हशि च (6.1.114)', kn: 'ಹಶಿ ಚ (೬.೧.೧೧೪)' }, rule: { en: 'अः before voiced consonant ज् becomes ओ.', kn: 'ಮೃದು ವ್ಯಂಜನ ಜ್ ಮುಂದೆ ಅಃ ಓ ಆಗುತ್ತದೆ.' } },
        ],
        samasas: [],
        highlights: [
          { en: 'Memorize this timeless Sanskrit maxim: «लोके हि प्रायेण नान्यस्य दुःखमन्यो जानाति»!', kn: 'ಕಂಠಪಾಠ ಮಾಡಬೇಕಾದ ಸುಂದರ ಸೂಕ್ತಿ: «ಲೋಕೇ ಹಿ ಪ್ರಾಯೇಣ ನಾನ್ಯಸ್ಯ ದುಃಖಮನ್ಯೋ ಜಾನಾತಿ»!' },
        ],
      },
    ],
    questions: [
      { q: '१. मर्दलः कदा कुत्र स्थापितः ?', a: 'मर्दलः भजनोत्सवानन्तरं रात्रौ उलूखलस्य समीपे स्थापितः ।', en: 'When and where was the drum placed? — At night after a bhajana festival, near the wooden mortar.' },
      { q: '२. तस्मिन् देशे के कुशलिनः ?', a: 'तस्मिन् देशे उलूखलं विहाय सर्वेऽपि कुशलिनः ।', en: 'Who are well in that place? — Everyone except the mortar (according to the mortar).' },
      { q: '३. उलूखलं कीदृशीं पीडामनुभवति ?', a: 'स्त्रियः पुरुषाश्च उलूखलस्य शिरसि धान्यानि निधाय मुसलेन निर्दयं ताडयन्ति, केचित् अयोदण्डेनापि प्रहरन्ति — इत्थं तत् प्रत्यहं महतीं पीडामनुभवति ।', en: 'What pain does the mortar suffer? — Men and women put grain on its head and pound it mercilessly with pestles and iron bars every day.' },
      { q: '४. मर्दलस्य दुर्दशा कीदृशी ?', a: 'जनाः मर्दलं पार्श्वद्वयेऽपि हस्ताभ्यां ताडयन्ति, विवाहोत्सवादौ सभामध्ये तीव्रं ताडयन्ति, सर्वे च सहर्षं शिरः कम्पयन्तः तस्य ताडनमभिनन्दन्ति — ईदृशी मर्दलस्य दुर्दशा ।', en: 'What is the drum\'s plight? — People beat it on both sides with both hands in public assemblies while everyone nods joyfully and applauds.' },
      { q: '५. पाठादस्मात् क उपदेशो गृह्यते युष्माभिः ?', a: 'लोके हि प्रायेण नान्यस्य दुःखमन्यो जानाति, अतः स्वदुःखमेव महत् इति न चिन्तनीयम् — इति उपदेशः अस्मात् पाठात् गृह्यते ।', en: 'What lesson do you learn from this lesson? — People seldom realize others\' sorrows, so one should not imagine one\'s own troubles are the only or greatest ones.' },
    ],
    grammarNotes: [
      {
        title: { en: '2) Pragṛhya Sandhi (प्रगृह्य सन्धिः — No Sandhi / Prakṛtibhāva)', dev: '२) प्रगृह्य सन्धिः (एषु सन्धिः न भवति)', hi: '२) प्रगृह्य संधि (प्रकृतिभाव — इनमें संधि नहीं होती)', kn: '೨) ಪ್ರಗೃಹ್ಯ ಸಂಧಿ (ಪ್ರಕೃತಿಭಾವ — ಸಂಧಿ ಆಗುವುದಿಲ್ಲ)' },
        explanation: {
          en: 'Dual forms ending in ई, ऊ, or ए (ईदूदेद्द्विवचनं प्रगृह्यम् 1.1.11) and the plural pronoun अमी (अदसो मात् 1.1.12) are called Pragṛhya: they NEVER coalesce with a following vowel (प्रकृतिभावः — vowels stay unchanged).',
          dev: 'ईकारान्त-ऊकारान्त-एकारान्तानि द्विवचनपदानि तथा «अमी» इति पदं च प्रगृह्यसंज्ञकानि भवन्ति । एषु स्वरे परे सन्धिः न भवति — अयम् एव प्रगृह्यसन्धिः ।',
          hi: 'ई, ऊ, ए से अंत होने वाले द्विवचन शब्द तथा «अमी» शब्द प्रगृह्य कहलाते हैं । इनके बाद स्वर आने पर संधि नहीं होती, वे ज्यों के त्यों रहते हैं ।',
          kn: 'ಈ, ಊ, ಏ ಕಾರಾಂತ ದ್ವಿವಚನ ಪದಗಳು ಮತ್ತು «ಅಮೀ» ಪದವು ಪ್ರಗೃಹ್ಯ ಸಂಜ್ಞೆ ಹೊಂದಿವೆ. ಇವುಗಳ ಮುಂದೆ ಸ್ವರ ಬಂದರೂ ಸಂಧಿ ಆಗದೆ ಹಾಗೆಯೇ ಉಳಿಯುತ್ತವೆ.',
        },
        examples: [
          { left: 'कपी + इमौ (dual Masc. ई)', right: 'कपी इमौ (these two monkeys)' },
          { left: 'गुरू + आगतौ (dual Masc. ऊ)', right: 'गुरू आगतौ (two teachers have arrived)' },
          { left: 'फले + अद्मि (dual Neut. ए)', right: 'फले अद्मि (I eat two fruits)' },
          { left: 'अमी + अश्वाः (अदस् pl. ई)', right: 'अमी अश्वाः (those horses)' },
        ],
      },
      {
        title: { en: '3) Fill in the blanks with forms of «किम्»', dev: '३) ‘किम्’ शब्दस्य रूपैः वाक्यानि पूरयत', hi: '३) «किम्» शब्द के रूपों से वाक्य पूर्ण करें', kn: '೩) «ಕಿಮ್» ಶಬ್ದದ ರೂಪಗಳಿಂದ ವಾಕ್ಯಗಳನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ' },
        explanation: {
          en: 'Choose the form of किम् matching the gender, number, and case of the noun it qualifies:',
          dev: 'विशेष्यस्य लिङ्ग-वचन-विभक्त्यनुसारं ‘किम्’ शब्दस्य रूपं योजयत —',
          hi: 'संज्ञा के लिंग और वचन के अनुसार «किम्» का सही रूप भरें —',
          kn: 'ವಿಶೇಷ್ಯದ ಲಿಂಗ-ವಚನಗಳಿಗೆ ತಕ್ಕಂತೆ «ಕಿಮ್» ಶಬ್ದದ ರೂಪವನ್ನು ತುಂಬಿರಿ —',
        },
        examples: [
          { left: '१) युष्माकं पाठशालायां — विशेषः ?', right: 'कः (विशेषः is Masc. Nom. Sg.)' },
          { left: '२) रणाय निर्गतस्य भटस्य — प्रवृत्तिः ?', right: 'का (प्रवृत्तिः is Fem. Nom. Sg.)' },
        ],
      },
      {
        title: { en: '4) Upasarga-Induced Meaning Shifts of √भू (उपसर्गयोगादर्थभेदः)', dev: '४) उपसर्गयोगादर्थभेदः — ‘भू’ (भवति)', hi: '४) उपसर्ग के योग से «भू» धातु के अर्थ-भेद', kn: '೪) ಉಪಸರ್ಗಯೋಗದಿಂದ «ಭೂ» ಧಾತುವಿನ ಅರ್ಥಭೇದ' },
        explanation: {
          en: 'Root «भू» ("to be" → भवति) takes on strikingly different meanings when different Upasargas are prefixed:',
          dev: '‘भू’ (सत्तायाम् → भवति) धातौ भिन्नोपसर्गयोगात् भिन्नाः अर्थाः जायन्ते —',
          hi: '«भू» (होना → भवति) धातु के साथ विभिन्न उपसर्ग जुड़ने पर अर्थ बदल जाते हैं —',
          kn: '«ಭೂ» (ಇರು → ಭವತಿ) ಧಾತುವಿಗೆ ಬೇರೆಬೇರೆ ಉಪಸರ್ಗಗಳು ಸೇರಿದಾಗ ಅರ್ಥ ಹೇಗೆ ಬದಲಾಗುತ್ತದೆ ನೋಡಿ —',
        },
        examples: [
          { left: 'अनु + भवति', right: 'अनुभवति (enjoys / experiences)' },
          { left: 'परि + भवति', right: 'परिभवति (disregards / humiliates)' },
          { left: 'परा + भवति', right: 'पराभवति (overcomes / defeats)' },
          { left: 'प्र + भवति', right: 'प्रभवति (is able / prevails)' },
          { left: 'सम् + भवति', right: 'सम्भवति (happens / is possible)' },
          { left: 'अभि + भवति', right: 'अभिभवति (defeats / overpowers)' },
        ],
      },
    ],
    synonyms: [
      { head: 'उलूखलम् (२ · Mortar)', en: '2 Synonyms of Wooden Mortar (Amarakośa)', verse: 'उदूखलमुलूखलम् ।', list: ['उदूखलम्', 'उलूखलम्'] },
      { head: 'रात्रिः (११ · Night)', en: '11 Synonyms of Night (Amarakośa)', verse: 'निशा निशीथिनी रात्रिः त्रियामा क्षणदा क्षपा । विभावरीतमस्विन्यौ रजनी यामिनी तमी ॥', list: ['निशा', 'निशीथिनी', 'रात्रिः', 'त्रियामा', 'क्षणदा', 'क्षपा', 'विभावरी', 'तमस्विनी', 'रजनी', 'यामिनी', 'तमी'] },
    ],
    glossary: [
      { dev: 'उलूखल', pos: 'n.', en: 'a wooden mortar used for cleansing rice', hi: 'धान कूटने की लकड़ी की ओखली', kn: 'ಭತ್ತ ಕುಟ್ಟುವ ಮರದ ಒರಳು' },
      { dev: 'कुशल', pos: 'n.', en: 'welfare', hi: 'कुशल-क्षेम, कल्याण', kn: 'ಕ್ಷೇಮ' },
      { dev: 'दुर्भग', pos: 'a. m.', en: 'unfortunate', hi: 'अभागा, दुर्भाग्यशाली', kn: 'ದುರದೃಷ್ಟಶಾಲಿ' },
      { dev: 'मुसल', pos: 'm. n.', en: 'pestle', hi: 'मूसल', kn: 'ಒನಕೆ' },
      { dev: 'अयोदण्ड', pos: 'm.', en: 'an iron-bar', hi: 'लोहे की छड़ / डंडा', kn: 'ಕಬ್ಬಿಣದ ಸಲಾಕೆ' },
      { dev: 'प्रवृत्ति', pos: 'f.', en: 'news', hi: 'समाचार, ख़बर', kn: 'ಸುದ್ದಿ, ಸಮಾಚಾರ' },
      { dev: 'वृत्तान्त', pos: 'm.', en: 'news', hi: 'वृत्तांत, समाचार', kn: 'ವೃತ್ತಾಂತ, ಸಮಾಚಾರ' },
    ],
  };
})();
