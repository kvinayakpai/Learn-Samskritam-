/* data/lesson_08.js — Lesson 8: व्याघ्रचित्रकौ (Book pp. 24–26, PDF pp. 28–30) */
(function () {
  'use strict';
  window.PRATHAMADARSA_LESSONS = window.PRATHAMADARSA_LESSONS || {};

  window.PRATHAMADARSA_LESSONS[8] = {
    id: 8,
    bookPages: '24–26',
    pdfPages: '28–30',
    kind: 'prose',
    illustration: 'assets/lesson_08.png',
    illustrationCaption: {
      en: 'A prowling tiger with dark stripes and spots — fierce and swifter than other beasts (Book p. 24)',
      dev: 'कृष्णाभिः रेखाभिः बिन्दुभिश्च अङ्कितः वन्यः व्याघ्रः (पृष्ठम् २४)',
      hi: 'काले धब्बों और धारियों वाला जंगली बाघ — अत्यंत क्रूर और तेज दौड़ने वाला पशु (पृष्ठ २४)',
      kn: 'ಕಪ್ಪು ಗೆರೆಗಳು ಮತ್ತು ಚುಕ್ಕೆಗಳುಳ್ಳ ಕಾಡು ಹುಲಿ — ಕ್ರೂರವೂ ವೇಗವಾಗಿ ಓಡುವ ಪ್ರಾಣಿಯೂ ಹೌದು (ಪುಟ ೨೪)',
    },
    title: {
      dev: 'व्याघ्रचित्रकौ',
      iast: 'Vyāghracitrakau',
      en: 'The Tiger and the Leopard',
      hi: 'बाघ और चीता',
      kn: 'ಹುಲಿ ಮತ್ತು ಚಿರತೆ',
    },
    summary: {
      en: 'A vivid sketch of the fierce tiger followed by a witty fable of the vain cheetah/leopard (Citraka) who demands the throne of the animal kingdom based on his beauty — until a shrewd jackal (Kroṣṭā) challenges him to bring down an elephant! Introduces the rare Conditional Mood (Lṛṅ: यदि… अभविष्यत् तर्हि… आदरिष्यन्त), Jihvāmūlīya & Upadhmānīya Visarga Sandhi, and 9 pairs of Sanskrit antonyms (Viparītapadāni).',
      dev: 'वन्यपशोः व्याघ्रस्य वर्णनं तथा रूपगर्वितस्य चित्रकस्य क्रोष्टुना पराजयकथा च । अत्र लृङ्-लकारः (हेतुहेतुमद्भावः — यदि अभविष्यत् तर्हि आदरिष्यन्त), जिह्वामूलीय-उपध्मानीय-विसर्गसन्धिः, विपरीतपदानि च शिक्ष्यन्ते ।',
      hi: 'जंगली बाघ का वर्णन और अपने सौंदर्य पर घमंड करने वाले चीते (चित्रक) की रोचक कथा, जिसे सियार (क्रोष्टा) ने हाथी मारने की चुनौती देकर लज्जित कर दिया । लृङ् लकार (यदि… तो), जिह्वामूलीय/उपध्मानीय संधि और विलोम शब्द ।',
      kn: 'ಕಾಡು ಹುಲಿಯ ವರ್ಣನೆ ಮತ್ತು ತನ್ನ ರೂಪದ ಅಹಂಕಾರದಿಂದ ಮೃಗರಾಜ್ಯವನ್ನು ಕೇಳಿದ ಚಿರತೆಯನ್ನು ನರಿಯು (ಕ್ರೋಷ್ಟಾ) ಆನೆಯನ್ನು ಕೊಲ್ಲುವ ಸವಾಲಿನಿಂದ ನಾಚಿಸಿದ ಕಥೆ. ಲೃಙ್ ಲಕಾರ, ಜಿಹ್ವಾಮೂಲೀಯ-ಉಪಧ್ಮಾನೀಯ ಸಂಧಿ ಮತ್ತು ವಿರುದ್ಧಪದಗಳನ್ನು ಕಲಿಸುತ್ತದೆ.',
    },
    sentences: [
      {
        key: '8.1',
        para: 1,
        dev: 'व्याघ्रो वन्यः पशुः । सः हिंस्राणां मृगाणां मध्येऽतीव क्रूरः । इतरेभ्यः पशुभ्यो व्याघ्रः शीघ्रतरं धावति ।',
        iast: 'vyāghro vanyaḥ paśuḥ | saḥ hiṁsrāṇāṁ mṛgāṇāṁ madhye\'tīva krūraḥ | itarebhyaḥ paśubhyo vyāghraḥ śīghrataraṁ dhāvati |',
        padaccheda: { dev: 'व्याघ्रः वन्यः पशुः सः हिंस्राणाम् मृगाणाम् मध्ये अतीव क्रूरः इतरेभ्यः पशुभ्यः व्याघ्रः शीघ्रतरम् धावति', iast: 'vyāghraḥ vanyaḥ paśuḥ saḥ hiṁsrāṇām mṛgāṇām madhye atīva krūraḥ itarebhyaḥ paśubhyaḥ vyāghraḥ śīghrataram dhāvati' },
        anvaya: { dev: 'व्याघ्रः वन्यः पशुः [अस्ति] । सः हिंस्राणां मृगाणां मध्ये अतीव क्रूरः [अस्ति] । व्याघ्रः इतरेभ्यः पशुभ्यः शीघ्रतरं धावति ।', iast: 'vyāghraḥ vanyaḥ paśuḥ [asti] | saḥ hiṁsrāṇāṁ mṛgāṇāṁ madhye atīva krūraḥ [asti] | vyāghraḥ itarebhyaḥ paśubhyaḥ śīghrataraṁ dhāvati |' },
        literal_meaning: {
          en: 'The tiger is a wild beast. Among ferocious animals, it is exceedingly cruel. The tiger runs faster than other animals.',
          dev: 'शार्दूलः अरण्यवासी पशुः अस्ति । सः घातकानां पशूनां मध्ये अत्यन्तं दारुणः । अन्येभ्यः पशुभ्यः व्याघ्रः वेगतरेण धावति ।',
          hi: 'बाघ एक जंगली पशु है । वह हिंसक पशुओं में अत्यंत क्रूर है । अन्य पशुओं की अपेक्षा बाघ अधिक तेज दौड़ता है ।',
          kn: 'ಹುಲಿಯು ಕಾಡು ಪ್ರಾಣಿ. ಅದು ಹಿಂಸ್ರ ಪ್ರಾಣಿಗಳ ನಡುವೆ ಅತ್ಯಂತ ಕ್ರೂರವಾಗಿದೆ. ಇತರ ಪ್ರಾಣಿಗಳಿಗಿಂತ ಹುಲಿಯು ಹೆಚ್ಚು ವೇಗವಾಗಿ ಓಡುತ್ತದೆ.',
        },
        words: [
          { dev: 'व्याघ्रः', iast: 'vyāghraḥ', category: 'subanta', stem_or_dhatu: { en: 'व्याघ्र (m.) — tiger', kn: 'ವ್ಯಾಘ್ರ (ಪುಂ.) — ಹುಲಿ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', artha: { en: 'tiger', dev: 'शार्दूलः', hi: 'बाघ', kn: 'ಹುಲಿ' }, context: { en: 'Amarakośa: शार्दूलद्वीपिनौ व्याघ्रे.', kn: 'ಅಮರಕೋಶ: ಶಾರ್ದೂಲದ್ವೀಪಿನೌ ವ್ಯಾಘ್ರೇ.' } },
          { dev: 'वन्यः', iast: 'vanyaḥ', category: 'subanta', stem_or_dhatu: { en: 'वन्य (a.) ← वन + यत् — wild / forest-dwelling', kn: 'ವನ್ಯ (ವಿ.) — ಕಾಡಿನ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', pratyaya: { en: 'यत् (Taddhita: born/living in forest)', kn: 'ಯತ್ (ತದ್ಧಿತ)' }, artha: { en: 'wild (of the forest)', dev: 'अरण्यवासी', hi: 'जंगली', kn: 'ಕಾಡಿನ / ವನ್ಯ' }, context: { en: 'Antonym in Exercise (3): वन्यः × ग्राम्यः.', kn: 'ವಿರುದ್ಧಪದ (೩): ವನ್ಯಃ × ಗ್ರಾಮ್ಯಃ.' } },
          { dev: 'हिंस्राणाम्', iast: 'hiṁsrāṇām', category: 'subanta', stem_or_dhatu: { en: 'हिंस्र (a.) — ferocious / violent', kn: 'ಹಿಂಸ್ರ (ವಿ.) — ಕ್ರೂರ / ಹಿಂಸಿಸುವ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'षष्ठी (6th · Gen)', vacana: 'बहुवचनम् (Pl)', artha: { en: 'of ferocious (animals)', dev: 'घातकानाम्', hi: 'हिंसक (पशुओं) में', kn: 'ಹಿಂಸ್ರ (ಪ್ರಾಣಿಗಳ)' }, context: { en: 'Genitive plural governed by मध्ये ("among").', kn: 'ಮಧ್ಯೇ ಪದದ ಯೋಗದಲ್ಲಿ ಷಷ್ಠೀ ಬಹುವಚನ.' } },
          { dev: 'क्रूरः', iast: 'krūraḥ', category: 'subanta', stem_or_dhatu: { en: 'क्रूर (a.) — cruel / fierce', kn: 'ಕ್ರೂರ (ವಿ.) — ಕ್ರೂರವಾದ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', artha: { en: 'cruel / fierce', dev: 'दारुणः', hi: 'क्रूर / निर्दयी', kn: 'ಕ್ರೂರವಾದ' }, context: { en: 'Antonym in Exercise (3): क्रूरः × शान्तः.', kn: 'ವಿರುದ್ಧಪದ (೩): ಕ್ರೂರಃ × ಶಾಂತಃ.' } },
          { dev: 'इतरेभ्यः', iast: 'itarebhyaḥ', category: 'subanta', stem_or_dhatu: { en: 'इतर (pron.) — other', kn: 'ಇತರ (ಸರ್ವ.) — ಬೇರೆ / ಇತರ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'पञ्चमी (5th · Abl)', vacana: 'बहुवचनम् (Pl)', karaka: { en: 'Ablative of Comparison with शीघ्रतरम्', kn: 'ತರಪ್ ಹೋಲಿಕೆಯಲ್ಲಿ ಪಂಚಮಿ' }, artha: { en: 'than other (animals)', dev: 'अन्येभ्यः', hi: 'अन्य (पशुओं) से', kn: 'ಇತರ (ಪ್ರಾಣಿಗಳಿಗಿಂತ)' }, context: { en: 'Comparative -तर (शीघ्रतरम्) governs 5th case (इतरेभ्यः पशुभ्यः)!', kn: 'ಶೀಘ್ರತರಮ್ (-ತರ) ಯೋಗದಲ್ಲಿ ಪಂಚಮಿ ಬಹುವಚನ!' } },
          { dev: 'पशुभ्यः', iast: 'paśubhyaḥ', category: 'subanta', stem_or_dhatu: { en: 'पशु (m.) — beast / animal', kn: 'ಪಶು (ಪುಂ.) — ಪ್ರಾಣಿ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'पञ्चमी (5th · Abl)', vacana: 'बहुवचनम् (Pl)', artha: { en: 'than beasts', dev: 'मृगेभ्यः', hi: 'पशुओं से', kn: 'ಪ್ರಾಣಿಗಳಿಗಿಂತ' }, context: { en: 'u-stem masculine ablative plural (गुरु → गुरुभ्यः, पशु → पशुभ्यः).', kn: 'ಉಕಾರಾಂತ ಪುಂಲಿಂಗ ಪಂಚಮಿ ಬಹುವಚನ.' } },
        ],
        sandhis: [
          { joined_dev: 'मध्येऽतीव', joined_iast: 'madhye\'tīva', split_dev: 'मध्ये + अतीव', split_iast: 'madhye + atīva', group: 'स्वरसन्धिः (Vowel)', type: { en: 'Pūrvarūpa Sandhi (ए + अ → एऽ)', kn: 'ಪೂರ್ವರೂಪ ಸಂಧಿ' }, sutra: { en: 'एङः पदान्तादति (6.1.109)', kn: 'ಏಙಃ ಪದಾಂತಾದತಿ' }, rule: { en: 'ए + अ → एऽ.', kn: 'ಏ + ಅ → ಏಽ.' } },
        ],
        samasas: [],
        highlights: [
          { en: 'Ablative of Comparison: इतरेभ्यः पशुभ्यः शीघ्रतरम् ("faster than other animals") — comparative -तर always pairs with 5th case!', kn: 'ತಾರತಮ್ಯ ಪಂಚಮಿ: ಇತರೇಭ್ಯಃ ಪಶುಭ್ಯಃ ಶೀಘ್ರತರಮ್!' },
        ],
      },
      {
        key: '8.2',
        para: 1,
        dev: 'व्याघ्रस्य देहे सर्वत्र कृष्णा बिन्दवो रेखाश्च सन्ति । यदि तस्य स्वभावः शान्तोऽभविष्यत् तर्हि जनास्तं मृगान्तरापेक्षया अधिकतरम् आदरिष्यन्त ॥',
        iast: 'vyāghrasya dehe sarvatra kṛṣṇā bindavo rekhāś ca santi | yadi tasya svabhāvaḥ śānto\'bhaviṣyat tarhi janās taṁ mṛgāntarāpekṣayā adhikataram ādariṣyanta ||',
        padaccheda: { dev: 'व्याघ्रस्य देहे सर्वत्र कृष्णाः बिन्दवः रेखाः च सन्ति यदि तस्य स्वभावः शान्तः अभविष्यत् तर्हि जनाः तम् मृगान्तरापेक्षया अधिकतरम् आदरिष्यन्त', iast: 'vyāghrasya dehe sarvatra kṛṣṇāḥ bindavaḥ rekhāḥ ca santi yadi tasya svabhāvaḥ śāntaḥ abhaviṣyat tarhi janāḥ tam mṛgāntarāpekṣayā adhikataram ādariṣyanta' },
        anvaya: { dev: 'व्याघ्रस्य देहे सर्वत्र कृष्णाः बिन्दवः रेखाः च सन्ति । यदि तस्य स्वभावः शान्तः अभविष्यत्, तर्हि जनाः तं मृगान्तरापेक्षया अधिकतरम् आदरिष्यन्त ।', iast: 'vyāghrasya dehe sarvatra kṛṣṇāḥ bindavaḥ rekhāḥ ca santi | yadi tasya svabhāvaḥ śāntaḥ abhaviṣyat, tarhi janāḥ taṁ mṛgāntarāpekṣayā adhikataram ādariṣyanta |' },
        literal_meaning: {
          en: 'All over the tiger\'s body there are black spots and stripes. If its temperament had been peaceful, then people would have esteemed it even more than other animals.',
          dev: 'शार्दूलस्य शरीरे सर्वतः श्यामाः बिन्दवः रेखाश्च वर्तन्ते । चेत् तस्य प्रकृतिः सौम्या अभविष्यत्, तर्हि मनुष्याः तम् अन्यमृगाणाम् अपेक्षया अधिकं सम्मानम् अकरिष्यन् ।',
          hi: 'बाघ के शरीर पर सब ओर काले धब्बे और धारियाँ होती हैं । यदि उसका स्वभाव शांत होता, तो लोग अन्य पशुओं की अपेक्षा उसका अधिक आदर करते ।',
          kn: 'ಹುಲಿಯ ದೇಹದಲ್ಲೆಲ್ಲಾ ಕಪ್ಪು ಚುಕ್ಕೆಗಳೂ ಗೆರೆಗಳೂ ಇವೆ. ಒಂದು ವೇಳೆ ಅದರ ಸ್ವಭಾವವು ಶಾಂತವಾಗಿದ್ದಿದ್ದರೆ, ಜನರು ಇತರ ಪ್ರಾಣಿಗಳಿಗಿಂತಲೂ ಅದನ್ನು ಹೆಚ್ಚು ಗೌರವಿಸುತ್ತಿದ್ದರು.',
        },
        words: [
          { dev: 'देहे', iast: 'dehe', category: 'subanta', stem_or_dhatu: { en: 'देह (m./n.) — body', kn: 'ದೇಹ (ಪುಂ./ನಪುಂ.) — ದೇಹ / ಶರೀರ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'सप्तमी (7th · Loc)', vacana: 'एकवचनम् (Sg)', artha: { en: 'on the body', dev: 'शरीरे', hi: 'शरीर पर', kn: 'ದೇಹದಲ್ಲಿ' }, context: { en: 'Amarakośa note in Lesson 8: देहः is both masculine and neuter (क्लीबपुंसोः)!', kn: 'ಪಾಠ ೮ ಅಮರಕೋಶ: ದೇಹ ಶಬ್ದವು ಪುಂಲಿಂಗವೂ ನಪುಂಸಕಲಿಂಗವೂ ಹೌದು!' } },
          { dev: 'बिन्दवः', iast: 'bindavaḥ', category: 'subanta', stem_or_dhatu: { en: 'बिन्दु (m.) — dot / spot', kn: 'ಬಿಂದು (ಪುಂ.) — ಚುಕ್ಕೆ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'बहुवचनम् (Pl)', artha: { en: 'spots / dots', dev: 'बिन्दवः', hi: 'धब्बे / बिंदु', kn: 'ಚುಕ್ಕೆಗಳು' }, context: { en: 'u-stem plural (गुरु → गुरवः, बिन्दु → बिन्दवः).', kn: 'ಉಕಾರಾಂತ ಪ್ರಥಮಾ ಬಹುವಚನ.' } },
          { dev: 'रेखाः', iast: 'rekhāḥ', category: 'subanta', stem_or_dhatu: { en: 'रेखा (f.) — stripe / line', kn: 'ರೇಖಾ (ಸ್ತ್ರೀ.) — ಗೆರೆ' }, linga: 'स्त्रीलिङ्गम् (Fem)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'बहुवचनम् (Pl)', artha: { en: 'stripes / lines', dev: 'पङ्क्तयः', hi: 'धारियाँ / रेखाएँ', kn: 'ಗೆರೆಗಳು' }, context: { en: 'रेखाः + च → रेखाश्च (Visarga Ścutva).', kn: 'ರೇಖಾಃ + ಚ → ರೇಖಾಶ್ಚ.' } },
          { dev: 'अभविष्यत्', iast: 'abhaviṣyat', category: 'tinganta', stem_or_dhatu: { en: 'भू (1P) — to be / become', kn: 'ಭೂ (೧ಪ) — ಆಗು / ಇರು' }, gana: { en: '1st (Bhvādi)', kn: '೧ನೇ (ಭ್ವಾದಿ)' }, lakara: { en: 'लृङ् (Conditional Mood)', kn: 'ಲೃಙ್ (ಕ್ರಿಯಾತಿಪತ್ತಿ / ಶರ್ತಾರ್ಥಕ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'एकवचनम् (Sg)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'had been / were (counterfactual)', dev: 'अभविष्यत्', hi: 'होता (यदि)', kn: 'ಆಗಿದ್ದಿದ್ದರೆ' }, context: { en: 'Rare Sanskrit Lṛṅ (Conditional): past augment अ- + future stem भविष्य + त्!', kn: 'ಅಪರೂಪದ ಲೃಙ್ ಲಕಾರ (ಅ + ಭವಿಷ್ಯ + ತ್) — «ಆಗಿದ್ದಿದ್ದರೆ»!' } },
          { dev: 'मृगान्तरापेक्षया', iast: 'mṛgāntarāpekṣayā', category: 'subanta', stem_or_dhatu: { en: 'मृगान्तरापेक्षा (f.) — comparison with other animals', kn: 'ಮೃಗಾಂತರಾಪೇಕ್ಷಾ (ಸ್ತ್ರೀ.) — ಇತರ ಪ್ರಾಣಿಗಳಿಗೆ ಹೋಲಿಸಿದರೆ' }, linga: 'स्त्रीलिङ्गम् (Fem)', vibhakti: 'तृतीया (3rd · Inst)', vacana: 'एकवचनम् (Sg)', samasa_ref: 'मृगान्तरापेक्षया', artha: { en: 'compared to other animals', dev: 'अन्यमृगाणां तुलनया', hi: 'अन्य पशुओं की अपेक्षा', kn: 'ಇತರ ಪ್ರಾಣಿಗಳಿಗಿಂತ' }, context: { en: 'Compare गवापेक्षया in Lesson 6.1!', kn: 'ಪಾಠ ೬.೧ ರ ಗವಾಪೇಕ್ಷಯಾ ಪದದಂತೆಯೇ!' } },
          { dev: 'आदरिष्यन्त', iast: 'ādariṣyanta', category: 'tinganta', upasarga: 'आ', stem_or_dhatu: { en: 'दृ (6A) — to respect / esteem', kn: 'ದೃ (೬ಆ) — ಗೌರವಿಸು / ಆದರಿಸು' }, gana: { en: '6th (Tudādi)', kn: '೬ನೇ (ತುದಾದಿ)' }, lakara: { en: 'लृङ् (Conditional Mood)', kn: 'ಲೃಙ್ (ಕ್ರಿಯಾತಿಪತ್ತಿ / ಶರ್ತಾರ್ಥಕ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'बहुवचनम् (Pl)', pada: 'आत्मनेपदम् (Ātmanepada)', prayoga: 'कर्तरि (Active)', artha: { en: 'would have respected / esteemed', dev: 'सममानयिष्यन्', hi: 'आदर करते', kn: 'ಗೌರವಿಸುತ್ತಿದ್ದರು' }, context: { en: 'Ātmanepada Lṛṅ 3rd Pl matching जनाः: आ + अ + दरिष्य + न्त = आदरिष्यन्त!', kn: 'ಆ + ಅ + ದರಿಷ್ಯ + ಂತ = ಆದರಿಷ್ಯಂತ (ಆತ್ಮನೇಪದ ಲೃಙ್ ಬಹುವಚನ)!' } },
        ],
        sandhis: [
          { joined_dev: 'जनास्तम्', joined_iast: 'janās tam', split_dev: 'जनाः + तम्', split_iast: 'janāḥ + tam', group: 'विसर्गसन्धिः (Visarga)', type: { en: 'Visarga-Satva (ः → स् before त्)', kn: 'ವಿಸರ್ಗ ಸಕಾರ ಸಂಧಿ' }, sutra: { en: 'विसर्जनीयस्य सः (8.3.34)', kn: 'ವಿಸರ್ಜನೀಯಸ್ಯ ಸಃ' }, rule: { en: 'ः before त् becomes स्.', kn: 'ತ್ ಮುಂದೆ ವಿಸರ್ಗ ಸ್ ಆಗುತ್ತದೆ.' } },
        ],
        samasas: [
          { compound_dev: 'मृगान्तरापेक्षया', compound_iast: 'mṛgāntarāpekṣayā', vigraha_dev: 'अन्यः मृगः = मृगान्तरम्; तस्य अपेक्षा, तया', vigraha_iast: 'anyaḥ mṛgaḥ = mṛgāntaram; tasya apekṣā, tayā', type: { en: 'Ṣaṣṭhī Tatpuruṣa (with Nitya Samāsa)', kn: 'ಷಷ್ಠೀ ತತ್ಪುರುಷ' }, meaning: { en: 'in comparison with other animals', kn: 'ಇತರ ಪ್ರಾಣಿಗಳಿಗೆ ಹೋಲಿಸಿದರೆ' } },
        ],
        highlights: [
          { en: 'Rare & precious Lṛṅ (Conditional Mood) pair: यदि अभविष्यत् … तर्हि आदरिष्यन्त ("If it had been … then people would have esteemed")!', kn: 'ಅಪರೂಪದ ಲೃಙ್ (ಕ್ರಿಯಾತಿಪತ್ತಿ) ಪ್ರಯೋಗ: ಯದಿ ಅಭವಿಷ್ಯತ್ ... ತರ್ಹಿ ಆದರಿಷ್ಯಂತ!' },
        ],
      },
      {
        key: '8.3',
        para: 2,
        dev: 'चित्रकस्तु व्याघ्रादपि सुन्दरः । चित्रकायः इत्यप्ययं व्यपदिश्यते । एकदा चित्रकः कश्चित् स्वस्य रूपेण गर्वितो भूत्वा मृगसभायामेवमब्रवीत्— \'सिंहो न मम तुलां भजते । अतोऽहमेव मृगराज्येऽभिषेक्तव्यः\'—इति ॥',
        iast: 'citrakas tu vyāghrād api sundaraḥ | citrakāyaḥ ity apy ayaṁ vyapadiśyate | ekadā citrakaḥ kaścit svasya rūpeṇa garvito bhūtvā mṛgasabhāyām evam abravīt— \'siṁho na mama tulāṁ bhajate | ato\'ham eva mṛgarājye\'bhiṣektavyaḥ\'—iti ||',
        padaccheda: { dev: 'चित्रकः तु व्याघ्रात् अपि सुन्दरः चित्रकायः इति अपि अयम् व्यपदिश्यते एकदा चित्रकः कश्चित् स्वस्य रूपेण गर्वितः भूत्वा मृगसभायाम् एवम् अब्रवीत् सिंहः न मम तुलाम् भजते अतः अहम् एव मृगराज्ये अभिषेक्तव्यः इति', iast: 'citrakaḥ tu vyāghrāt api sundaraḥ citrakāyaḥ iti api ayam vyapadiśyate ekadā citrakaḥ kaścit svasya rūpeṇa garvitaḥ bhūtvā mṛgasabhāyām evam abravīt siṁhaḥ na mama tulām bhajate ataḥ aham eva mṛgarājye abhiṣektavyaḥ iti' },
        anvaya: { dev: 'चित्रकः तु व्याघ्रात् अपि सुन्दरः [अस्ति] । अयम् «चित्रकायः» इति अपि व्यपदिश्यते । एकदा कश्चित् चित्रकः स्वस्य रूपेण गर्वितः भूत्वा मृगसभायाम् एवम् अब्रवीत् — "सिंहः मम तुलां न भजते । अतः अहम् एव मृगराज्ये अभिषेक्तव्यः" इति ।', iast: 'citrakaḥ tu vyāghrāt api sundaraḥ [asti] | ayam "citrakāyaḥ" iti api vyapadiśyate | ekadā kaścit citrakaḥ svasya rūpeṇa garvitaḥ bhūtvā mṛgasabhāyām evam abravīt — "siṁhaḥ mama tulāṁ na bhajate | ataḥ aham eva mṛgarājye abhiṣektavyaḥ" iti |' },
        literal_meaning: {
          en: 'The leopard (cheetah) is even more handsome than the tiger. It is also called "Citrakāya" (spotted-bodied). Once, a certain leopard, becoming proud of his own beauty, spoke thus in the assembly of animals: "Even the lion does not equal me! Therefore I alone ought to be consecrated in the kingdom of beasts."',
          dev: 'द्वीपी तु शार्दूलात् अपि रमणीयः । एषः «चित्रकायः» इत्यपि कथ्यते । कदाचित् कश्चन चित्रकः निजसौन्दर्येण दर्पितः सन् पशुसभायाम् एवम् अवदत् — «सिंहोऽपि मम साम्यं न प्राप्नोति । तस्मात् अहम् एव पशूनां राज्ये अभिषेचनीयः» इति ।',
          hi: 'चीता तो बाघ से भी अधिक सुंदर होता है । इसे «चित्रकाय» भी कहा जाता है । एक बार कोई चीता अपने रूप पर घमंड करके पशुओं की सभा में बोला — «सिंह भी मेरी बराबरी नहीं कर सकता । इसलिए मुझे ही पशु-राज्य का राजा अभिषिक्त किया जाना चाहिए ।»',
          kn: 'ಚಿರತೆಯೋ ಹುಲಿಗಿಂತಲೂ ಸುಂದರವಾಗಿದೆ. ಇದನ್ನು «ಚಿತ್ರಕಾಯ» ಎಂದೂ ಕರೆಯುತ್ತಾರೆ. ಒಮ್ಮೆ ಒಂದು ಚಿರತೆಯು ತನ್ನ ಸೌಂದರ್ಯದಿಂದ ಗರ್ವಿತವಾಗಿ ಪ್ರಾಣಿಗಳ ಸಭೆಯಲ್ಲಿ ಹೀಗೆ ಹೇಳಿತು — «ಸಿಂಹವೂ ನನಗೆ ಸಮಾನವಲ್ಲ! ಆದ್ದರಿಂದ ನನ್ನನ್ನೇ ಮೃಗರಾಜ್ಯಕ್ಕೆ ಪಟ್ಟಾಭಿಷೇಕ ಮಾಡಬೇಕು» ಎಂದು.',
        },
        words: [
          { dev: 'चित्रकः', iast: 'citrakaḥ', category: 'subanta', stem_or_dhatu: { en: 'चित्रक (m.) — cheetah / leopard', kn: 'ಚಿತ್ರಕ (ಪುಂ.) — ಚಿರತೆ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', artha: { en: 'cheetah / leopard', dev: 'चित्रकायः', hi: 'चीता / तेंदुआ', kn: 'ಚಿರತೆ' }, context: { en: 'चित्रकः + तु = चित्रकस्तु (Visarga-Satva).', kn: 'ಚಿತ್ರಕಃ + ತು = ಚಿತ್ರಕಸ್ತು.' } },
          { dev: 'चित्रकायः', iast: 'citrakāyaḥ', category: 'subanta', stem_or_dhatu: { en: 'चित्रकाय (m.) — spotted-bodied one', kn: 'ಚಿತ್ರಕಾಯ (ಪುಂ.) — ಚುಕ್ಕೆ ದೇಹವುಳ್ಳದ್ದು' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', samasa_ref: 'चित्रकायः', artha: { en: 'spotted-bodied (leopard)', dev: 'चित्रः कायः यस्य सः', hi: 'चितकबरे शरीर वाला', kn: 'ಚಿತ್ರವಿಚಿತ್ರ ದೇಹವುಳ್ಳದ್ದು' }, context: { en: 'Bahuvrīhi epithet of the leopard.', kn: 'ಬಹುವ್ರೀಹಿ ಸಮಾಸ.' } },
          { dev: 'व्यपदिश्यते', iast: 'vyapadiśyate', category: 'tinganta', upasarga: 'वि + अप', stem_or_dhatu: { en: 'दिश् (6U) — to name / designate', kn: 'ದಿಶ್ (೬ಉ) — ಹೆಸರಿಸು / ಕರೆ' }, gana: { en: '6th (Tudādi)', kn: '೬ನೇ (ತುದಾದಿ)' }, lakara: { en: 'लट् (Present)', kn: 'ಲಟ್ (ವರ್ತಮಾನಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'एकवचनम् (Sg)', pada: 'आत्मनेपदम् (Ātmanepada)', prayoga: 'कर्मणि (Passive)', artha: { en: 'is called / designated', dev: 'कथ्यते', hi: 'कहा जाता है', kn: 'ಕರೆಯಲ್ಪಡುತ್ತದೆ' }, context: { en: 'Double-prefix passive: वि + अप + दिश् + यक् + ते.', kn: 'ವಿ + ಅಪ ಉಪಸರ್ಗಗಳ ಕರ್ಮಣಿ ಕ್ರಿಯಾಪದ.' } },
          { dev: 'गर्वितः', iast: 'garvitaḥ', category: 'subanta', stem_or_dhatu: { en: 'गर्व + इतच् — proud / arrogant', kn: 'ಗರ್ವ + ಇತಚ್ — ಗರ್ವಿತವಾದ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', artha: { en: 'proud / puffed up', dev: 'दर्पितः', hi: 'घमंडी / गर्वित', kn: 'ಅಹಂಕಾರಪಟ್ಟ' }, context: { en: 'Governs instrumental of cause: रूपेण गर्वितः ("proud of beauty").', kn: 'ರೂಪೇಣ ಗರ್ವಿತಃ — ಕಾರಣ ತೃತೀಯಾ.' } },
          { dev: 'अब्रवीत्', iast: 'abravīt', category: 'tinganta', stem_or_dhatu: { en: 'ब्रू (2U) — to speak / declare', kn: 'ಬ್ರೂ (೨ಉ) — ಹೇಳು' }, gana: { en: '2nd (Adādi)', kn: '೨ನೇ (ಅದಾದಿ)' }, lakara: { en: 'लङ् (Past Imperfect)', kn: 'ಲಙ್ (ಭೂತಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'एकवचनम् (Sg)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'spoke / declared', dev: 'अवदत्', hi: 'बोला', kn: 'ಹೇಳಿತು' }, context: { en: '3rd Sg Laṅ of ब्रू (compare plural अब्रुवन् in Lesson 5.1!).', kn: 'ಬ್ರೂ ಧಾತುವಿನ ಲಙ್ ಏಕವಚನ (ಬಹುವಚನ: ಅಬ್ರುವನ್).' } },
          { dev: 'तुलाम्', iast: 'tulām', category: 'subanta', stem_or_dhatu: { en: 'तुला (f.) — equality / match / balance', kn: 'ತುಲಾ (ಸ್ತ್ರೀ.) — ಸಮಾನತೆ' }, linga: 'स्त्रीलिङ्गम् (Fem)', vibhakti: 'द्वितीया (2nd · Acc)', vacana: 'एकवचनम् (Sg)', artha: { en: 'equality / match', dev: 'साम्यम्', hi: 'बराबरी / समानता', kn: 'ಸಮಾನತೆಯನ್ನು' }, context: { en: 'Idiom: तुलां भजते = "attains equality with / matches".', kn: 'ತುಲಾಂ ಭಜತೇ = ಸಮನಾಗುತ್ತದೆ.' } },
          { dev: 'अभिषेक्तव्यः', iast: 'abhiṣektavyaḥ', category: 'subanta', subcategory: { en: 'Gerundive / Potential Passive Participle (Tavyat)', kn: 'ವಿದ್ಯರ್ಥಕ ಕೃದಂತ (ತವ್ಯತ್)' }, upasarga: 'अभि', stem_or_dhatu: { en: 'सिच् + तव्यत् — fit to be consecrated/crowned', kn: 'ಸಿಚ್ + ತವ್ಯತ್ — ಪಟ್ಟಾಭಿಷೇಕ ಮಾಡಲ್ಪಡತಕ್ಕವನು' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', pratyaya: { en: 'तव्यत् ("ought to be…")', kn: 'ತವ್ಯತ್' }, artha: { en: 'ought to be crowned / consecrated', dev: 'अभिषेचनीयः', hi: 'अभिषिक्त किया जाना चाहिए', kn: 'ಪಟ್ಟಾಭಿಷೇಕ ಮಾಡಲ್ಪಡಬೇಕು' }, context: { en: 'Note ष्-change after अभि (अभि + सिच् → अभिषिच् → अभिषेक्तव्यः)!', kn: 'ಅಭಿ ಉಪಸರ್ಗದ ನಂತರ ಸ → ಷ (ಅಭಿಷೇಕ್ತವ್ಯಃ).' } },
        ],
        sandhis: [
          { joined_dev: 'इत्यप्ययम्', joined_iast: 'ity apy ayam', split_dev: 'इति + अपि + अयम्', split_iast: 'iti + api + ayam', group: 'स्वरसन्धिः (Vowel)', type: { en: 'Double Yaṇ Sandhi (इ + अ → य् twice)', kn: 'ದ್ವಿ-ಯಣ್ ಸ್ವರಸಂಧಿ' }, sutra: { en: 'इको यणचि (6.1.77)', kn: 'ಇಕೋ ಯಣಚಿ' }, rule: { en: 'इति + अपि → इत्यपि; इत्यपि + अयम् → इत्यप्ययम्.', kn: 'ಎರಡು ಬಾರಿ ಇ + ಅ → ಯ್.' } },
        ],
        samasas: [
          { compound_dev: 'चित्रकायः', compound_iast: 'citrakāyaḥ', vigraha_dev: 'चित्रः कायः यस्य सः', vigraha_iast: 'citraḥ kāyaḥ yasya saḥ', type: { en: 'Bahuvrīhi', kn: 'ಬಹುವ್ರೀಹಿ ಸಮಾಸ' }, meaning: { en: 'having a variegated/spotted body', kn: 'ಚುಕ್ಕೆ/ವಿಚಿತ್ರ ದೇಹವುಳ್ಳದ್ದು' } },
          { compound_dev: 'मृगसभायाम्', compound_iast: 'mṛgasabhāyām', vigraha_dev: 'मृगाणां सभा, तस्याम्', vigraha_iast: 'mṛgāṇāṁ sabhā, tasyām', type: { en: 'Ṣaṣṭhī Tatpuruṣa', kn: 'ಷಷ್ಠೀ ತತ್ಪುರುಷ' }, meaning: { en: 'in the assembly of animals', kn: 'ಪ್ರಾಣಿಗಳ ಸಭೆಯಲ್ಲಿ' } },
          { compound_dev: 'मृगराज्ये', compound_iast: 'mṛgarājye', vigraha_dev: 'मृगाणां राज्यम्, तस्मिन्', vigraha_iast: 'mṛgāṇāṁ rājyam, tasmin', type: { en: 'Ṣaṣṭhī Tatpuruṣa', kn: 'ಷಷ್ಠೀ ತತ್ಪುರುಷ' }, meaning: { en: 'in the kingdom of animals', kn: 'ಮೃಗರಾಜ್ಯದಲ್ಲಿ' } },
        ],
        highlights: [
          { en: 'Double Yaṇ Sandhi chain: इति + अपि + अयम् = इत्यप्ययम्!', kn: 'ಎರಡು ಯಣ್ ಸಂಧಿಗಳ ಜೋಡಣೆ: ಇತಿ + ಅಪಿ + ಅಯಮ್ = ಇತ್ಯಪ್ಯಯಮ್!' },
        ],
      },
      {
        key: '8.4',
        para: 3,
        dev: 'तेषां मध्यतः क्रोष्टोवाच— \'आर्य ! त्वमेकं गजं निहत्य मृगपरिवारं तर्पय ; येन त्वां मृगराज्येऽभिषेक्ष्यामः\'—इति ।',
        iast: 'teṣāṁ madhyataḥ kroṣṭovāca— \'ārya! tvam ekaṁ gajaṁ nihatya mṛgaparivāraṁ tarpaya; yena tvāṁ mṛgarājye\'bhiṣekṣyāmaḥ\'—iti |',
        padaccheda: { dev: 'तेषाम् मध्यतः क्रोष्टा उवाच आर्य त्वम् एकम् गजम् निहत्य मृगपरिवारम् तर्पय येन त्वाम् मृगराज्ये अभिषेक्ष्यामः इति', iast: 'teṣām madhyataḥ kroṣṭā uvāca ārya tvam ekam gajam nihatya mṛgaparivāram tarpaya yena tvām mṛgarājye abhiṣekṣyāmaḥ iti' },
        anvaya: { dev: 'तेषां मध्यतः क्रोष्टा उवाच — "आर्य! त्वम् एकं गजं निहत्य मृगपरिवारं तर्पय, येन [वयं] त्वां मृगराज्ये अभिषेक्ष्यामः" इति ।', iast: 'teṣāṁ madhyataḥ kroṣṭā uvāca — "ārya! tvam ekaṁ gajaṁ nihatya mṛgaparivāraṁ tarpaya, yena [vayaṁ] tvāṁ mṛgarājye abhiṣekṣyāmaḥ" iti |' },
        literal_meaning: {
          en: 'From the midst of them, a jackal spoke: "Noble sir! Slay a single elephant and feast the retinue of animals — so that we may crown you in the kingdom of beasts!"',
          dev: 'तेषां मध्यात् शृगालः अब्रवीत् — «हे मान्य! त्वम् एकं हस्तिनं मारयित्वा पशुसमूहं प्रीणय, येन वयं त्वां मृगराज्ये अभिषिञ्चामः» इति ।',
          hi: 'उनके बीच से एक सियार (क्रोष्टा) बोला — «आर्य! तुम एक हाथी को मारकर पशु-परिवार को तृप्त करो, जिससे हम तुम्हें पशु-राज्य का राजा अभिषिक्त करें ।»',
          kn: 'ಅವುಗಳ ನಡುವಿನಿಂದ ಒಂದು ನರಿಯು (ಕ್ರೋಷ್ಟಾ) ಹೇಳಿತು — «ಆರ್ಯ! ನೀನು ಒಂದೇ ಒಂದು ಆನೆಯನ್ನು ಕೊಂದು ಮೃಗಪರಿವಾರವನ್ನು ತೃಪ್ತಿಪಡಿಸು; ಅದರಿಂದ ನಾವು ನಿನ್ನನ್ನು ಮೃಗರಾಜ್ಯಕ್ಕೆ ಪಟ್ಟಾಭಿಷೇಕ ಮಾಡುತ್ತೇವೆ!» ಎಂದು.',
        },
        words: [
          { dev: 'क्रोष्टा', iast: 'kroṣṭā', category: 'subanta', stem_or_dhatu: { en: 'क्रोष्टृ / क्रोष्टु (m.) — jackal', kn: 'ಕ್ರೋಷ್ಟೃ / ಕ್ರೋಷ್ಟು (ಪುಂ.) — ನರಿ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', karaka: { en: 'Kartṛ (Subject of उवाच)', kn: 'ಕರ್ತೃ' }, artha: { en: 'jackal', dev: 'शृगालः', hi: 'सियार', kn: 'ನರಿ' }, context: { en: 'Irregular stem क्रोष्टु takes क्रोष्टृ forms in strong cases → Nom Sg क्रोष्टा; joins with उवाच → क्रोष्टोवाच!', kn: 'ಕ್ರೋಷ್ಟು ಶಬ್ದದ ಪ್ರಥಮಾ ಏಕವಚನ ಕ್ರೋಷ್ಟಾ; ಕ್ರೋಷ್ಟಾ + ಉವಾಚ = ಕ್ರೋಷ್ಟೋವಾಚ (ಗುಣ ಸಂಧಿ)!' } },
          { dev: 'उवाच', iast: 'uvāca', category: 'tinganta', stem_or_dhatu: { en: 'वच् (2P) — to speak', kn: 'ವಚ್ (೨ಪ) — ಹೇಳು' }, gana: { en: '2nd (Adādi)', kn: '೨ನೇ (ಅದಾದಿ)' }, lakara: { en: 'लिट् (Perfect Past)', kn: 'ಲಿಟ್ (ಪರೋಕ್ಷ ಭೂತಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'एकवचनम् (Sg)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'spoke / said', dev: 'अवदत्', hi: 'बोला', kn: 'ಹೇಳಿತು' }, context: { en: 'Classic Perfect past of √वच् (उवाच, ऊचतुः, ऊचुः).', kn: 'ವಚ್ ಧಾತುವಿನ ಪ್ರಸಿದ್ಧ ಲಿಟ್ ರೂಪ.' } },
          { dev: 'निहत्य', iast: 'nihatya', category: 'avyaya', subcategory: { en: 'Lyabanta Gerund', kn: 'ಲ್ಯಬಂತ ಅವ್ಯಯ' }, upasarga: 'नि', stem_or_dhatu: { en: 'हन् + ल्यप् — having slain / killed', kn: 'ಹನ್ + ಲ್ಯಪ್ — ಕೊಂದು' }, pratyaya: { en: 'ल्यप् (with तुक् augment)', kn: 'ಲ್ಯಪ್' }, artha: { en: 'having killed / slain', dev: 'मारयित्वा', hi: 'मारकर', kn: 'ಕೊಂದು' }, context: { en: 'Compare हत्वा (no prefix) vs निहत्य (with prefix नि)!', kn: 'ಉಪಸರ್ಗ ಇಲ್ಲದೆ ಹತ್ವಾ ↔ ನಿ ಉಪಸರ್ಗದೊಂದಿಗೆ ನಿಹತ್ಯ!' } },
          { dev: 'तर्पय', iast: 'tarpaya', category: 'tinganta', stem_or_dhatu: { en: 'तृप् + णिच् — to satisfy / feast', kn: 'ತೃಪ್ + ಣಿಚ್ — ತೃಪ್ತಿಪಡಿಸು' }, gana: { en: '4th + णिच् (Causal)', kn: '೪ನೇ + ಣಿಚ್' }, lakara: { en: 'लोट् (Imperative)', kn: 'ಲೋಟ್ (ಆಜ್ಞಾರ್ಥಕ)' }, purusha: 'मध्यमपुरुषः (2nd)', vacana: 'एकवचनम् (Sg)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'satisfy! / feed!', dev: 'प्रीणय', hi: 'तृप्त करो!', kn: 'ತೃಪ್ತಿಪಡಿಸು!' }, context: { en: 'Causal imperative of √तृप् ("to be pleased" → "to please/feed").', kn: 'ತೃಪ್ ಧಾತುವಿನ ಣಿಜಂತ ಆಜ್ಞಾರ್ಥಕ.' } },
          { dev: 'अभिषेक्ष्यामः', iast: 'abhiṣekṣyāmaḥ', category: 'tinganta', upasarga: 'अभि', stem_or_dhatu: { en: 'सिच् (6U) — to consecrate / crown', kn: 'ಸಿಚ್ (೬ಉ) — ಪಟ್ಟಾಭಿಷೇಕ ಮಾಡು' }, gana: { en: '6th (Tudādi)', kn: '೬ನೇ (ತುದಾದಿ)' }, lakara: { en: 'लृट् (Future)', kn: 'ಲೃಟ್ (ಭವಿಷ್ಯತ್ಕಾಲ)' }, purusha: 'उत्तमपुरुषः (1st)', vacana: 'बहुवचनम् (Pl)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'we shall consecrate / crown', dev: 'अभिषेचनं करिष्यामः', hi: 'अभिषेक करेंगे', kn: 'ಪಟ್ಟಾಭಿಷೇಕ ಮಾಡುತ್ತೇವೆ' }, context: { en: '1st person plural future of अभि + सिच् (note च् + स्य → क्ष्य).', kn: 'ಅಭಿ + ಸಿಚ್ ಧಾತುವಿನ ಉತ್ತಮ ಪುರುಷ ಬಹುವಚನ ಭವಿಷ್ಯತ್ಕಾಲ.' } },
        ],
        sandhis: [
          { joined_dev: 'क्रोष्टोवाच', joined_iast: 'kroṣṭovāca', split_dev: 'क्रोष्टा + उवाच', split_iast: 'kroṣṭā + uvāca', group: 'स्वरसन्धिः (Vowel)', type: { en: 'Guṇa Sandhi (आ + उ → ओ)', kn: 'ಗುಣ ಸ್ವರಸಂಧಿ' }, sutra: { en: 'आद्गुणः (6.1.87)', kn: 'ಆದ್ಗುಣಃ' }, rule: { en: 'आ + उ → ओ.', kn: 'ಆ + ಉ → ಓ.' } },
        ],
        samasas: [
          { compound_dev: 'मृगपरिवारम्', compound_iast: 'mṛgaparivāram', vigraha_dev: 'मृगाणां परिवारः, तम्', vigraha_iast: 'mṛgāṇāṁ parivāraḥ, tam', type: { en: 'Ṣaṣṭhī Tatpuruṣa', kn: 'ಷಷ್ಠೀ ತತ್ಪುರುಷ' }, meaning: { en: 'the retinue/family of animals', kn: 'ಪ್ರಾಣಿಗಳ ಪರಿವಾರವನ್ನು' } },
        ],
        highlights: [
          { en: 'A lion truly can fell an elephant and feed the whole forest; the jackal exposes the leopard\'s empty vanity with one polite test!', kn: 'ಸಿಂಹವು ಆನೆಯನ್ನು ಕೊಂದು ಎಲ್ಲ ಪ್ರಾಣಿಗಳನ್ನೂ ಪೋಷಿಸಬಲ್ಲದು — ಚಿರತೆಯ ಬರೀ ರೂಪದ ಅಹಂಕಾರವನ್ನು ನರಿ ಒಂದೇ ಮಾತಿನಲ್ಲಿ ಬಯಲು ಮಾಡಿತು!' },
        ],
      },
      {
        key: '8.5',
        para: 3,
        dev: 'तद्वचनं श्रुत्वा लज्जितश्चित्रकः— \'इदानीमेव आगमिष्यामि\'—इत्युक्त्वा ततः प्रस्थितः तद्वनमेव परित्यज्य गतः ॥',
        iast: 'tadvacanaṁ śrutvā lajjitaś citrakaḥ— \'idānīm eva āgamiṣyāmi\'—ity uktvā tataḥ prasthitaḥ tad vanam eva parityajya gataḥ ||',
        padaccheda: { dev: 'तत् वचनम् श्रुत्वा लज्जितः चित्रकः इदानीम् एव आगमिष्यामि इति उक्त्वा ततः प्रस्थितः तत् वनम् एव परित्यज्य गतः', iast: 'tat vacanam śrutvā lajjitaḥ citrakaḥ idānīm eva āgamiṣyāmi iti uktvā tataḥ prasthitaḥ tat vanam eva parityajya gataḥ' },
        anvaya: { dev: 'तत् वचनं श्रुत्वा लज्जितः चित्रकः — "इदानीम् एव आगमिष्यामि" इति उक्त्वा ततः प्रस्थितः तत् वनम् एव परित्यज्य गतः ।', iast: 'tat vacanaṁ śrutvā lajjitaḥ citrakaḥ — "idānīm eva āgamiṣyāmi" iti uktvā tataḥ prasthitaḥ tat vanam eva parityajya gataḥ |' },
        literal_meaning: {
          en: 'Hearing those words, the embarrassed leopard said, "I will be right back!", set off from there, and left that entire forest for good.',
          dev: 'तस्य वाक्यं श्रुत्वा व्रीडितः चित्रकः — «अधुनैव प्रत्यागच्छामि» इति भाषित्वा तस्मात् स्थानात् निर्गतः तत् अरण्यम् एव त्यक्त्वा पलायितः ।',
          hi: 'उसकी बात सुनकर लज्जित हुआ चीता — «अभी आता हूँ» ऐसा कहकर वहाँ से चला और उस वन को ही छोड़कर चला गया ।',
          kn: 'ಆ ಮಾತನ್ನು ಕೇಳಿ ನಾಚಿಕೆಗೊಂಡ ಚಿರತೆಯು — «ಈಗಲೇ ಬರುತ್ತೇನೆ» ಎಂದು ಹೇಳಿ ಅಲ್ಲಿಂದ ಹೊರಟು, ಆ ಕಾಡನ್ನೇ ಬಿಟ್ಟು ಹೊರಟುಹೋಯಿತು.',
        },
        words: [
          { dev: 'लज्जितः', iast: 'lajjitaḥ', category: 'subanta', subcategory: { en: 'Past Participle (Kta)', kn: 'ಭೂತಕೃದಂತ (ಕ್ತ)' }, stem_or_dhatu: { en: 'लज्ज् + क्त — ashamed / embarrassed', kn: 'ಲಜ್ಜ್ + ಕ್ತ — ನಾಚಿಕೆಗೊಂಡ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', pratyaya: { en: 'क्त', kn: 'ಕ್ತ' }, artha: { en: 'ashamed / embarrassed', dev: 'व्रीडितः', hi: 'लज्जित हुआ', kn: 'ನಾಚಿಕೆಗೊಂಡ' }, context: { en: 'लज्जितः + चित्रकः = लज्जितश्चित्रकः (Visarga Ścutva).', kn: 'ಲಜ್ಜಿತಃ + ಚಿತ್ರಕಃ = ಲಜ್ಜಿತಶ್ಚಿತ್ರಕಃ.' } },
          { dev: 'इदानीम्', iast: 'idānīm', category: 'avyaya', artha: { en: 'right now / presently', dev: 'अधुना', hi: 'अभी / इस समय', kn: 'ಈಗಲೇ' }, context: { en: 'With एव: "just now / right away".', kn: 'ಇದಾನೀಮ್ ಏವ = ಈಗಲೇ.' } },
          { dev: 'आगमिष्यामि', iast: 'āgamiṣyāmi', category: 'tinganta', upasarga: 'आ', stem_or_dhatu: { en: 'गम् (1P) — to come / return', kn: 'ಗಮ್ (೧ಪ) — ಬರು' }, gana: { en: '1st (Bhvādi)', kn: '೧ನೇ (ಭ್ವಾದಿ)' }, lakara: { en: 'लृट् (Future)', kn: 'ಲೃಟ್ (ಭವಿಷ್ಯತ್ಕಾಲ)' }, purusha: 'उत्तमपुरुषः (1st)', vacana: 'एकवचनम् (Sg)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'I will come back', dev: 'प्रत्यागमिष्यामि', hi: 'वापस आऊँगा', kn: 'ಬರುತ್ತೇನೆ' }, context: { en: '1st Sg future tense.', kn: 'ಉತ್ತಮ ಪುರುಷ ಏಕವಚನ ಭವಿಷ್ಯತ್ಕಾಲ.' } },
          { dev: 'प्रस्थितः', iast: 'prasthitaḥ', category: 'subanta', subcategory: { en: 'Past Participle (Kta)', kn: 'ಭೂತಕೃದಂತ (ಕ್ತ)' }, upasarga: 'प्र', stem_or_dhatu: { en: 'स्था + क्त — set out / departed', kn: 'ಸ್ಥಾ + ಕ್ತ — ಹೊರಟ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', pratyaya: { en: 'क्त', kn: 'ಕ್ತ' }, artha: { en: 'having set out / departed', dev: 'निर्गतः', hi: 'प्रस्थान किया हुआ', kn: 'ಹೊರಟ' }, context: { en: 'Intransitive motion root takes active past sense with क्त.', kn: 'ಗತ್ಯರ್ಥಕ ಧಾತುವಿಗೆ ಕರ್ತರಿ ಅರ್ಥದಲ್ಲಿ ಕ್ತ ಪ್ರತ್ಯಯ.' } },
          { dev: 'परित्यज्य', iast: 'parityajya', category: 'avyaya', subcategory: { en: 'Lyabanta Gerund', kn: 'ಲ್ಯಬಂತ ಅವ್ಯಯ' }, upasarga: 'परि', stem_or_dhatu: { en: 'त्यज् + ल्यप् — having abandoned completely', kn: 'ತ್ಯಜ್ + ಲ್ಯಪ್ — ಸಂಪೂರ್ಣವಾಗಿ ತ್ಯಜಿಸಿ' }, pratyaya: { en: 'ल्यप्', kn: 'ಲ್ಯಪ್' }, artha: { en: 'having abandoned completely', dev: 'त्यक्त्वा', hi: 'पूरी तरह छोड़कर', kn: 'ಪೂರ್ತಿಯಾಗಿ ಬಿಟ್ಟು' }, context: { en: 'Prefix परि intensifies त्यज् ("abandon completely").', kn: 'ಪರಿ ಉಪಸರ್ಗವು ತ್ಯಾಗದ ಪೂರ್ಣತೆಯನ್ನು ಸೂಚಿಸುತ್ತದೆ.' } },
          { dev: 'गतः', iast: 'gataḥ', category: 'subanta', subcategory: { en: 'Past Participle (Kta)', kn: 'ಭೂತಕೃದಂತ (ಕ್ತ)' }, stem_or_dhatu: { en: 'गम् + क्त — went away', kn: 'ಗಮ್ + ಕ್ತ — ಹೋಯಿತು' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', pratyaya: { en: 'क्त', kn: 'ಕ್ತ' }, artha: { en: 'went away / departed', dev: 'अगच्छत्', hi: 'चला गया', kn: 'ಹೊರಟುಹೋಯಿತು' }, context: { en: 'Acts as the main finite past verb of the closing sentence.', kn: 'ಮುಖ್ಯ ಭೂತಕಾಲ ಕ್ರಿಯಾಪದವಾಗಿ ಬಳಸಲ್ಪಟ್ಟ ಕ್ತ-ಕೃದಂತ.' } },
        ],
        sandhis: [
          { joined_dev: 'तद्वचनम्', joined_iast: 'tadvacanam', split_dev: 'तत् + वचनम्', split_iast: 'tat + vacanam', group: 'व्यञ्जनसन्धिः (Consonant)', type: { en: 'Jaśtva Sandhi (त् + व् → द्व्)', kn: 'ಜಶ್ತ್ವ ವ್ಯಂಜನ ಸಂಧಿ' }, sutra: { en: 'झलां जशोऽन्ते (8.2.39)', kn: 'ಝಲಾಂ ಜಶೋಽಂತೇ' }, rule: { en: 'Final त् softens to द् before voiced व् (same in तद्वनम्).', kn: 'ಮೃದು ವ್ಯಂಜನದ ಮುಂದೆ ತ್ ದ್ ಆಗುತ್ತದೆ.' } },
          { joined_dev: 'इत्युक्त्वा', joined_iast: 'ity uktvā', split_dev: 'इति + उक्त्वा', split_iast: 'iti + uktvā', group: 'स्वरसन्धिः (Vowel)', type: { en: 'Yaṇ Sandhi (इ + उ → यु)', kn: 'ಯಣ್ ಸ್ವರಸಂಧಿ' }, sutra: { en: 'इको यणचि (6.1.77)', kn: 'ಇಕೋ ಯಣಚಿ' }, rule: { en: 'इ + उ → यु.', kn: 'ಇ + ಉ → ಯು.' } },
        ],
        samasas: [],
        highlights: [
          { en: 'True leadership comes from strength and generosity (protecting & feeding the retinue), not mere outer beauty!', kn: 'ನಿಜವಾದ ನಾಯಕತ್ವವು ಬಾಹ್ಯ ಸೌಂದರ್ಯದಿಂದಲ್ಲ, ಸಾಮರ್ಥ್ಯ ಮತ್ತು ಪೋಷಣಾ ಗುಣದಿಂದ ಬರುತ್ತದೆ!' },
        ],
      },
    ],
    questions: [
      { q: '१. व्याघ्रः कीदृशः पशुः ? तम् अधिकृत्य द्वित्राणि वाक्यानि वदत ।', a: 'व्याघ्रः वन्यः अतीव क्रूरः पशुः । स इतरेभ्यः पशुभ्यः शीघ्रतरं धावति । तस्य देहे सर्वत्र कृष्णाः बिन्दवः रेखाश्च सन्ति ।', en: 'What kind of beast is the tiger? Say 2–3 sentences about it. — A wild, fierce, swift beast with black spots and stripes.' },
      { q: '२. चित्रकः कीदृशः ?', a: 'चित्रकः व्याघ्रादपि सुन्दरः, चित्रकायः इत्यपि व्यपदिश्यते ।', en: 'What is the leopard like? — Even handsomer than the tiger, and also called Citrakāya.' },
      { q: '३. रूपेण गर्वितः चित्रकः मृगसभायां किमब्रवीत् ?', a: '«सिंहो न मम तुलां भजते । अतोऽहमेव मृगराज्येऽभिषेक्तव्यः» इति चित्रकः अब्रवीत् ।', en: 'What did the proud leopard say? — "The lion does not equal me; therefore I alone should be crowned king of beasts."' },
      { q: '४. क्रोष्टा किमुवाच ?', a: '«आर्य! त्वमेकं गजं निहत्य मृगपरिवारं तर्पय ; येन त्वां मृगराज्येऽभिषेक्ष्यामः» इति क्रोष्टा उवाच ।', en: 'What did the jackal say? — "Noble sir, kill one elephant and feed the animal retinue, so we may crown you."' },
      { q: '५. चित्रकः किमकरोत् ?', a: 'लज्जितः चित्रकः «इदानीमेव आगमिष्यामि» इत्युक्त्वा तद्वनमेव परित्यज्य गतः ।', en: 'What did the leopard do? — Ashamed, he said "I\'ll be right back" and abandoned that forest altogether.' },
    ],
    grammarNotes: [
      {
        title: { en: '2) Jihvāmūlīya & Upadhmānīya Visarga Sandhi (जिह्वामूलीय-उपध्मानीयौ)', dev: '२) सन्धिः — (विसर्गस्य विकल्पेन जिह्वामूलीयः / उपध्मानीयः भवति)', hi: '२) विसर्ग संधि — विकल्प से जिह्वामूलीय व उपध्मानीय', kn: '೨) ವಿಸರ್ಗ ಸಂಧಿ — ವಿಕಲ್ಪವಾಗಿ ಜಿಹ್ವಾಮೂಲೀಯ ಮತ್ತು ಉಪಧ್ಮಾನೀಯ' },
        explanation: {
          en: 'Before gutturals क्/ख्, visarga optionally becomes Jihvāmūlīya (≍, pronounced at the root of the tongue) or remains unchanged (ः). Before labials प्/फ्, visarga optionally becomes Upadhmānīya (≍, pronounced at the lips) or remains unchanged (ः).',
          dev: 'क-खयोः परयोः विसर्गस्य विकल्पेन जिह्वामूलीयः (≍), प-फयोश्च परयोः विकल्पेन उपध्मानीयः (≍) भवति, अन्यथा विसर्गः एव तिष्ठति ।',
          hi: 'क्/ख् के पहले विसर्ग विकल्प से जिह्वामूलीय (≍) और प्/फ् के पहले विकल्प से उपध्मानीय (≍) होता है, या यथावत् विसर्ग रहता है ।',
          kn: 'ಕ್/ಖ್ ಮುಂದೆ ವಿಸರ್ಗವು ವಿಕಲ್ಪವಾಗಿ ಜಿಹ್ವಾಮೂಲೀಯವೂ, ಪ್/ಫ್ ಮುಂದೆ ವಿಕಲ್ಪವಾಗಿ ಉಪಧ್ಮಾನೀಯವೂ ಆಗುತ್ತದೆ; ಇಲ್ಲದಿದ್ದರೆ ವಿಸರ್ಗ ಹಾಗೆಯೇ ಇರುತ್ತದೆ.',
        },
        examples: [
          { left: 'व्याघ्रः + कथयति', right: 'व्याघ्र≍कथयति, व्याघ्रः कथयति' },
          { left: 'सुरूपः + खगः', right: 'सुरूप≍खगः, सुरूपः खगः' },
          { left: 'वन्यः + पशुः', right: 'वन्य≍पशुः, वन्यः पशुः' },
          { left: 'वृक्षः + फलति', right: 'वृक्ष≍फलति, वृक्षः फलति' },
        ],
      },
      {
        title: { en: '3) Opposite Words — Antonyms (विपरीतपदानि)', dev: '३) विपरीतपदानि (Opposite words)', hi: '३) विपरीतार्थक / विलोम शब्द', kn: '೩) ವಿರುದ್ಧಪದಗಳು (ವಿಪರೀತಪದಾನಿ)' },
        explanation: {
          en: 'Memorize these nine classic pairs of Sanskrit opposites given on Book p. 26:',
          dev: 'पाठ्यपुस्तके दत्तानि नव विपरीतपद-युगलानि —',
          hi: 'पुस्तक (पृष्ठ २६) में दिए गए ९ विलोम शब्द युगल —',
          kn: 'ಪುಸ್ತಕದ (ಪುಟ ೨೬) ಒಂಬತ್ತು ವಿರುದ್ಧಪದ ಜೋಡಿಗಳು —',
        },
        examples: [
          { left: 'वन्यः (wild)', right: '× ग्राम्यः (domestic / village)' },
          { left: 'ह्रस्वम् (short)', right: '× दीर्घम् (long)' },
          { left: 'उपरिष्टात् (above)', right: '× अधस्तात् (below)' },
          { left: 'क्रूरः (cruel)', right: '× शान्तः (peaceful / gentle)' },
          { left: 'उदयः (rise)', right: '× अस्तमयः (setting / decline)' },
          { left: 'पुरस्तात् (in front)', right: '× परस्तात् (behind / beyond)' },
          { left: 'अल्पम् (little)', right: '× बहु (much / many)' },
          { left: 'उपरि (up / over)', right: '× अधः (down / under)' },
          { left: 'सुलभम् (easy to get)', right: '× दुर्लभम् (rare / hard to get)' },
        ],
      },
    ],
    synonyms: [
      {
        head: 'व्याघ्रः (३ · Tiger)',
        en: '3 Synonyms of Tiger (Amarakośa)',
        verse: 'शार्दूलद्वीपिनौ व्याघ्रे ।',
        list: ['शार्दूलः', 'द्वीपी', 'व्याघ्रः'],
      },
      {
        head: 'देहः (११ · Body)',
        en: '11 Synonyms of Body (देह is m./n.; मूर्ति, तनु, तनू are f.)',
        verse: 'गात्रं वपुः संहननं शरीरं वर्ष्म विग्रहः । कायो देहः *क्लीबपुंसोः स्त्रियां मूर्तिस्तनुस्तनूः ॥ (क्लीबपुंसोः देहशब्दः नपुंसकलिङ्गः पुंलिङ्गश्च इत्यर्थः । मूर्त्यादयः त्रयः शब्दाः स्त्रीलिङ्गाः ॥)',
        list: ['गात्रम्', 'वपुः', 'संहननम्', 'शरीरम्', 'वर्ष्म', 'विग्रहः', 'कायः', 'देहः (m./n.)', 'मूर्तिः (f.)', 'तनुः (f.)', 'तनूः (f.)'],
      },
    ],
    glossary: [
      { dev: 'वन्य', pos: 'a. m.', en: 'wild', hi: 'जंगली', kn: 'ಕಾಡಿನ, ವನ್ಯ' },
      { dev: 'पशु', pos: 'm.', en: 'a beast', hi: 'पशु', kn: 'ಪ್ರಾಣಿ, ಪಶು' },
      { dev: 'हिंस्र', pos: 'a. m.', en: 'cruel, ferocious', hi: 'हिंसक, क्रूर', kn: 'ಹಿಂಸ್ರ, ಕ್ರೂರ' },
      { dev: 'बिन्दवः (बिन्दु)', pos: 'm.', en: 'dots, spots', hi: 'धब्बे, बिंदु', kn: 'ಚುಕ್ಕೆಗಳು' },
      { dev: 'चित्रक', pos: 'm.', en: 'a cheetah / leopard', hi: 'चीता, तेंदुआ', kn: 'ಚಿರತೆ' },
      { dev: 'तुला', pos: 'f.', en: 'equality', hi: 'बराबरी, समानता', kn: 'ಸಮಾನತೆ' },
      { dev: 'मृगराज्य', pos: 'n.', en: 'kingdom of animals', hi: 'पशु-राज्य', kn: 'ಮೃಗರಾಜ್ಯ' },
      { dev: 'क्रोष्टा', pos: 'm.', en: 'a jackal', hi: 'सियार, गीदड़', kn: 'ನರಿ' },
      { dev: 'मृगपरिवार', pos: 'm.', en: 'animal followers / retinue', hi: 'पशु-परिवार', kn: 'ಪ್ರಾಣಿಗಳ ಪರಿವಾರ' },
      { dev: 'खग', pos: 'm.', en: 'a bird', hi: 'पक्षी', kn: 'ಹಕ್ಕಿ' },
    ],
  };
})();
