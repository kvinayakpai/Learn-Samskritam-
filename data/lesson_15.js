/* data/lesson_15.js — Lesson 15: प्रश्नोत्तरमाला (पद्यपाठः) (Book pp. 46–47, PDF pp. 50–51)
 * 4 crisp Āryā Q&A wisdom ślokas + the celebrated Anuṣṭup śloka on Upasargas (verbal prefixes)
 * illustrating how prefixes transform the root हृ (प्रहरति, आहरति, संहरति, विहरति, परिहरति).
 */
(function () {
  'use strict';
  window.PRATHAMADARSA_LESSONS = window.PRATHAMADARSA_LESSONS || {};

  window.PRATHAMADARSA_LESSONS[15] = {
    id: 15,
    bookPages: '46–47',
    pdfPages: '50–51',
    kind: 'verse',
    title: {
      dev: 'प्रश्नोत्तरमाला (पद्यपाठः)',
      iast: 'Praśnottaramālā',
      en: 'Garland of Questions & Answers (Verse)',
      hi: 'प्रश्नोत्तरमाला (पद्यपाठ)',
      kn: 'ಪ್ರಶ್ನೋತ್ತರಮಾಲೆ (ಪದ್ಯಪಾಠ)',
    },
    summary: {
      en: 'A treasury of four pithy Q&A wisdom verses in Āryā meter (from the classical Praśnottara-ratna-mālikā tradition) defining true effort, company, blindness, dharma, happiness, friendship, and scholarship—followed by the famous Anuṣṭup stanza teaching how Sanskrit Upasargas (verbal prefixes) dramatically transform root meanings (प्र/आ/सम्/वि/परि + हृ).',
      dev: 'आर्याछन्दसि रचिताः चत्वारः प्रश्नोत्तररूपाः सुभाषितश्लोकाः, तथा उपसर्गाणां महिमानं दर्शयन् प्रसिद्धः अनुष्टुप्श्लोकश्च । अत्र कृत्यप्रत्ययाः (विधेयः, कार्या, परिहार्यः), च्वि-प्रत्ययः (सङ्कुलीभूतः), उपसर्गप्रभावः (प्रहार-आहार-संहार-विहार-परिहार), अन्य-एकाकी-सततम् पर्यायाश्च शिक्ष्यन्ते ।',
      hi: 'आर्या छंद में चार सूक्तिमय प्रश्नोत्तर श्लोक जो विद्या, परोपकार, सत्संग, धर्म, सुख, स्नेह और पांडित्य की सटीक परिभाषा देते हैं — साथ ही «उपसर्गेण धात्वर्थः...» श्लोक द्वारा उपसर्गों का चमत्कार ।',
      kn: 'ಆರ್ಯಾ ಛಂದಸ್ಸಿನಲ್ಲಿರುವ ನಾಲ್ಕು ಸುಭಾಷಿತ ಪ್ರಶ್ನೋತ್ತರ ಶ್ಲೋಕಗಳು — ವಿದ್ಯೆ, ಪರೋಪಕಾರ, ಸತ್ಸಂಗ, ಧರ್ಮ, ಸುಖ, ಸ್ನೇಹ ಮತ್ತು ಪಾಂಡಿತ್ಯಗಳ ಸೊಗಸಾದ ವ್ಯಾಖ್ಯಾನ ಹಾಗೂ «ಉಪಸರ್ಗೇಣ ಧಾತ್ವರ್ಥಃ...» ಶ್ಲೋಕದ ಮೂಲಕ ಉಪಸರ್ಗಗಳ ಮಹತ್ವ.',
    },
    sentences: [
      {
        key: '15.1',
        para: 1,
        isVerse: true,
        chandas: { dev: 'आर्या', iast: 'Āryā', syllables: { en: 'Mātrā meter: 12 + 18 + 12 + 15 morae', kn: 'ಮಾತ್ರಾವೃತ್ತ: ೧೨ + ೧೮ + ೧೨ + ೧೫ ಮಾತ್ರೆಗಳು' } },
        dev: 'कुत्र विधेयो यत्नः ? विद्याभ्यासे परोपकारे च ।\nअवधीरणा क्व कार्या ? परनिन्दायां परधने च ॥ १',
        iast: 'kutra vidheyo yatnaḥ? vidyābhyāse paropakāre ca |\navadhīraṇā kva kāryā? paranindāyāṁ paradhane ca || 1',
        padaccheda: { dev: 'कुत्र विधेयः यत्नः विद्याभ्यासे परोपकारे च अवधीरणा क्व कार्या परनिन्दायाम् परधने च', iast: 'kutra vidheyaḥ yatnaḥ vidyābhyāse paropakāre ca avadhīraṇā kva kāryā paranindāyām paradhane ca' },
        anvaya: { dev: 'यत्नः कुत्र विधेयः ? विद्याभ्यासे परोपकारे च । अवधीरणा क्व कार्या ? परनिन्दायां परधने च ।', iast: 'yatnaḥ kutra vidheyaḥ? vidyābhyāse paropakāre ca | avadhīraṇā kva kāryā? paranindāyāṁ paradhane ca |' },
        literal_meaning: {
          en: 'Where should effort be exerted? In the pursuit of learning and in helping others. Towards what should disregard/aversion be shown? Towards slandering others and towards others\' wealth.',
          dev: 'प्रयत्नः कुत्र कर्तव्यः ? विद्यार्जनविषये परोपकारे च । उपेक्षा (अनादरः) कुत्र करणीया ? परदोषकीर्तने परकीयद्रव्ये च ।',
          hi: 'प्रयत्न कहाँ करना चाहिए? विद्या के अभ्यास और परोपकार में । उपेक्षा (अवहेलना) कहाँ करनी चाहिए? दूसरों की निंदा में और पराए धन के प्रति ।',
          kn: 'ಪ್ರಯತ್ನವನ್ನು ಎಲ್ಲಿ ಮಾಡಬೇಕು? ವಿದ್ಯಾಭ್ಯಾಸದಲ್ಲಿ ಮತ್ತು ಪರೋಪಕಾರದಲ್ಲಿ. ಅಲಕ್ಷ್ಯವನ್ನು (ನಿರಾಕರಣೆಯನ್ನು) ಎಲ್ಲಿ ಮಾಡಬೇಕು? ಪರನಿಂದೆಯಲ್ಲಿ ಮತ್ತು ಪರಧನದ ವಿಷಯದಲ್ಲಿ.',
        },
        words: [
          { dev: 'कुत्र', iast: 'kutra', category: 'avyaya', artha: { en: 'where? / in what?', dev: 'कस्मिन् विषये', hi: 'कहाँ / किसमें', kn: 'ಎಲ್ಲಿ' }, context: { en: 'Interrogative adverb paired with its shorter synonym क्व in line 2!', kn: 'ಎರಡನೆಯ ಸಾಲಿನಲ್ಲಿ ಇದರ ಸಮಾನಾರ್ಥಕ «ಕ್ವ» ಬಂದಿದೆ!' } },
          { dev: 'विधेयः', iast: 'vidheyaḥ', category: 'subanta', subcategory: { en: 'Kṛtya Gerundive (Yat)', kn: 'ಕೃತ್ಯ ಪ್ರತ್ಯಯಾಂತ (ಯತ್)' }, upasarga: 'वि', stem_or_dhatu: { en: 'धा + यत् — ought to be made / exerted', kn: 'ಧಾ + ಯತ್ — ಮಾಡತಕ್ಕದ್ದು' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', pratyaya: { en: 'यत् (आ → ए: Pāṇ. 6.4.65)', kn: 'ಯತ್' }, artha: { en: 'ought to be done / made', dev: 'कर्तव्यः', hi: 'करना चाहिए', kn: 'ಮಾಡಬೇಕು' }, context: { en: 'वि + धा + यत् = विधेय (Masc Nom Sg matching यत्नः).', kn: 'ವಿ + ಧಾ + ಯತ್ = ವಿಧೇಯಃ (ಯತ್ನಃ ವಿಶೇಷಣ).' } },
          { dev: 'विद्याभ्यासे', iast: 'vidyābhyāse', category: 'subanta', stem_or_dhatu: { en: 'विद्याभ्यास (m.) — study / practice of knowledge', kn: 'ವಿದ್ಯಾಭ್ಯಾಸ (ಪುಂ.) — ವಿದ್ಯೆಯ ಅಭ್ಯಾಸ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'सप्तमी (7th · Loc)', vacana: 'एकवचनम् (Sg)', samasa_ref: 'विद्याभ्यासे', artha: { en: 'in the study of knowledge', dev: 'विद्यार्जनविषये', hi: 'विद्या के अभ्यास में', kn: 'ವಿದ್ಯಾಭ್ಯಾಸದಲ್ಲಿ' }, context: { en: 'विद्या + अभ्यासे (Savarṇa-dīrgha आ + अ → आ).', kn: 'ವಿದ್ಯಾ + ಅಭ್ಯಾಸೇ (ಸವರ್ಣದೀರ್ಘ).' } },
          { dev: 'परोपकारे', iast: 'paropakāre', category: 'subanta', stem_or_dhatu: { en: 'परोपकार (m.) — helping others / benevolence', kn: 'ಪರೋಪಕಾರ (ಪುಂ.) — ಇತರರಿಗೆ ಉಪಕಾರ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'सप्तमी (7th · Loc)', vacana: 'एकवचनम् (Sg)', samasa_ref: 'परोपकारे', artha: { en: 'in helping others', dev: 'परेषाम् उपकारे', hi: 'परोपकार में', kn: 'ಪರೋಪಕಾರದಲ್ಲಿ' }, context: { en: 'पर + उपकारे = परोपकारे (Guṇa अ + उ → ओ).', kn: 'ಪರ + ಉಪಕಾರೇ = ಪರೋಪಕಾರೇ (ಗುಣ ಸಂಧಿ).' } },
          { dev: 'अवधीरणा', iast: 'avadhīraṇā', category: 'subanta', stem_or_dhatu: { en: 'अवधीरणा (f.) — disregard / turning away / disrespect', kn: 'ಅವಧೀರಣಾ (ಸ್ತ್ರೀ.) — ತಿರಸ್ಕಾರ / ಅಲಕ್ಷ್ಯ' }, linga: 'स्त्रीलिङ्गम् (Fem)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', artha: { en: 'disregard / aversion / disrespect', dev: 'उपेक्षा / अनादरः', hi: 'अवहेलना / तिरस्कार', kn: 'ತಿರಸ್ಕಾರ / ಅಲಕ್ಷ್ಯ' }, context: { en: 'Feminine noun requiring feminine gerundive कार्या!', kn: 'ಸ್ತ್ರೀಲಿಂಗ ಶಬ್ದವಾದ್ದರಿಂದ «ಕಾರ್ಯಾ» ಎಂಬ ಸ್ತ್ರೀಲಿಂಗ ಕೃತ್ಯ ಬಂದಿದೆ!' } },
          { dev: 'कार्या', iast: 'kāryā', category: 'subanta', subcategory: { en: 'Kṛtya Gerundive (Ṇyat)', kn: 'ಕೃತ್ಯ ಪ್ರತ್ಯಯಾಂತ (ಣ್ಯತ್)' }, stem_or_dhatu: { en: 'कृ + ण्यत् + टाप् — ought to be done', kn: 'ಕೃ + ಣ್ಯತ್ + ಟಾಪ್ — ಮಾಡತಕ್ಕದ್ದು' }, linga: 'स्त्रीलिङ्गम् (Fem)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', pratyaya: { en: 'ण्यत् + टाप्', kn: 'ಣ್ಯತ್ + ಟಾಪ್' }, artha: { en: 'should be shown / done', dev: 'करणीया', hi: 'करनी चाहिए', kn: 'ಮಾಡಬೇಕು' }, context: { en: 'Agrees in Fem Nom Sg with अवधीरणा.', kn: 'ಅವಧೀರಣಾ ಸ್ತ್ರೀಲಿಂಗಕ್ಕೆ ಹೊಂದುವ ಕೃತ್ಯ.' } },
          { dev: 'परनिन्दायाम्', iast: 'paranindāyām', category: 'subanta', stem_or_dhatu: { en: 'परनिन्दा (f.) — slandering others', kn: 'ಪರನಿಂದಾ (ಸ್ತ್ರೀ.) — ಇತರರ ನಿಂದನೆ' }, linga: 'स्त्रीलिङ्गम् (Fem)', vibhakti: 'सप्तमी (7th · Loc)', vacana: 'एकवचनम् (Sg)', samasa_ref: 'परनिन्दायाम्', artha: { en: 'in slandering others', dev: 'परेषां निन्दायाम्', hi: 'दूसरों की निंदा में', kn: 'ಪರನಿಂದೆಯಲ್ಲಿ' }, context: { en: 'Feminine ā-stem Loc Sg.', kn: 'ಆಕಾರಾಂತ ಸ್ತ್ರೀಲಿಂಗ ಸಪ್ತಮಿ.' } },
        ],
        sandhis: [
          { joined_dev: 'परोपकारे', joined_iast: 'paropakāre', split_dev: 'पर + उपकारे', split_iast: 'para + upakāre', group: 'स्वरसन्धिः (Vowel)', type: { en: 'Guṇa Sandhi (अ + उ → ओ)', kn: 'ಗುಣ ಸ್ವರಸಂಧಿ' }, sutra: { en: 'आद्गुणः (6.1.87)', kn: 'ಆದ್ಗುಣಃ' }, rule: { en: 'अ + उ → ओ.', kn: 'ಅ + ಉ → ಓ.' } },
        ],
        samasas: [
          { compound_dev: 'विद्याभ्यासे', compound_iast: 'vidyābhyāse', vigraha_dev: 'विद्यायाः अभ्यासः, तस्मिन्', vigraha_iast: 'vidyāyāḥ abhyāsaḥ, tasmin', type: { en: 'Ṣaṣṭhī Tatpuruṣa', kn: 'ಷಷ್ಠೀ ತತ್ಪುರುಷ' }, meaning: { en: 'in the study of learning', kn: 'ವಿದ್ಯಾಭ್ಯಾಸದಲ್ಲಿ' } },
          { compound_dev: 'परोपकारे', compound_iast: 'paropakāre', vigraha_dev: 'परेषाम् उपकारः, तस्मिन्', vigraha_iast: 'pareṣām upakāraḥ, tasmin', type: { en: 'Ṣaṣṭhī Tatpuruṣa', kn: 'ಷಷ್ಠೀ ತತ್ಪುರುಷ' }, meaning: { en: 'in helping others', kn: 'ಪರೋಪಕಾರದಲ್ಲಿ' } },
          { compound_dev: 'परनिन्दायाम्', compound_iast: 'paranindāyām', vigraha_dev: 'परेषां निन्दा, तस्याम्', vigraha_iast: 'pareṣāṁ nindā, tasyām', type: { en: 'Ṣaṣṭhī Tatpuruṣa', kn: 'ಷಷ್ಠೀ ತತ್ಪುರುಷ' }, meaning: { en: 'in slandering others', kn: 'ಪರರ ನಿಂದನೆಯಲ್ಲಿ' } },
        ],
        highlights: [
          { en: 'Three Kṛtya gerundives across Verses 1–2: विधेयः (Masc), कार्या (Fem), परिहार्यः (Masc) — all meaning "ought to be done/avoided"!', kn: 'ಶ್ಲೋಕ ೧–೨ ರಲ್ಲಿ ಮೂರು ಕೃತ್ಯ ಪ್ರತ್ಯಯಾಂತಗಳು: ವಿಧೇಯಃ (ಪುಂ.), ಕಾರ್ಯಾ (ಸ್ತ್ರೀ.), ಪರಿಹಾರ್ಯಃ (ಪುಂ.)!' },
        ],
      },
      {
        key: '15.2',
        para: 1,
        isVerse: true,
        chandas: { dev: 'आर्या', iast: 'Āryā', syllables: { en: 'Mātrā meter: Āryā', kn: 'ಮಾತ್ರಾವೃತ್ತ: ಆರ್ಯಾ' } },
        dev: 'कुत्र विधेयो वासः ? सज्जनसविधे सदा सौम्ये ।\nकः परिहार्यो देशः ? पिशुनजनैः सङ्कुलीभूतः ॥ २',
        iast: 'kutra vidheyo vāsaḥ? sajjanasavidhe sadā saumye |\nkaḥ parihāryo deśaḥ? piśunajanaiḥ saṅkulībhūtaḥ || 2',
        padaccheda: { dev: 'कुत्र विधेयः वासः सज्जनसविधे सदा सौम्ये कः परिहार्यः देशः पिशुनजनैः सङ्कुलीभूतः', iast: 'kutra vidheyaḥ vāsaḥ sajjanasavidhe sadā saumye kaḥ parihāryaḥ deśaḥ piśunajanaiḥ saṅkulībhūtaḥ' },
        anvaya: { dev: 'वासः कुत्र विधेयः ? सदा सौम्ये सज्जनसविधे । कः देशः परिहार्यः ? पिशुनजनैः सङ्कुलीभूतः [देशः] ।', iast: 'vāsaḥ kutra vidheyaḥ? sadā saumye sajjanasavidhe | kaḥ deśaḥ parihāryaḥ? piśunajanaiḥ saṅkulībhūtaḥ [deśaḥ] |' },
        literal_meaning: {
          en: 'Where should one make one\'s home? Always in a pleasant place close to virtuous people. Which place should be avoided? One that has become crowded with wicked backbiters.',
          dev: 'निवासः कुत्र कर्तव्यः ? सर्वदा रमणीये सत्पुरुषसमीपे । कीदृशः प्रदेशः त्याज्यः ? खलजनैः व्याप्तः प्रदेशः ।',
          hi: 'निवास कहाँ करना चाहिए? सदा सौम्य स्थान में सज्जनों के समीप । किस देश (स्थान) का त्याग करना चाहिए? जो चुगलखोर और दुष्ट लोगों से भरा हो ।',
          kn: 'ಎಲ್ಲಿ ವಾಸ ಮಾಡಬೇಕು? ಯಾವಾಗಲೂ ಸೌಮ್ಯವಾದ ಸಜ್ಜನರ ಸನ್ನಿಧಿಯಲ್ಲಿ. ಯಾವ ಪ್ರದೇಶವನ್ನು ತ್ಯಜಿಸಬೇಕು? ದುಷ್ಟ ಚಾಡಿಕೋರ ಜನರಿಂದ ತುಂಬಿಹೋದ ಪ್ರದೇಶವನ್ನು.',
        },
        words: [
          { dev: 'वासः', iast: 'vāsaḥ', category: 'subanta', stem_or_dhatu: { en: 'वास (m.) ← वस् + घञ् — dwelling / residence', kn: 'ವಾಸ (ಪುಂ.) — ವಾಸ / ನೆಲೆ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', artha: { en: 'dwelling / residence', dev: 'निवासः', hi: 'निवास', kn: 'ವಾಸವು' }, context: { en: 'Masculine noun agreeing with विधेयः.', kn: 'ವಿಧೇಯಃ ಪದದ ವಿಶೇಷ್ಯ.' } },
          { dev: 'सज्जनसविधे', iast: 'sajjanasavidhe', category: 'subanta', stem_or_dhatu: { en: 'सज्जनसविध (n.) — vicinity of noble people', kn: 'ಸಜ್ಜನಸವಿಧ (ನಪುಂ.) — ಸಜ್ಜನರ ಸಮೀಪ' }, linga: 'नपुंसकलिङ्गम् (Neut)', vibhakti: 'सप्तमी (7th · Loc)', vacana: 'एकवचनम् (Sg)', samasa_ref: 'सज्जनसविधे', artha: { en: 'near virtuous people', dev: 'सत्पुरुषसमीपे', hi: 'सज्जनों के समीप', kn: 'ಸಜ್ಜನರ ಸನ್ನಿಧಿಯಲ್ಲಿ' }, context: { en: 'सत् + जन = सज्जन (Ścutva त् + ज् → ज्ज्) + सविध (vicinity).', kn: 'ಸತ್ + ಜನ = ಸಜ್ಜನ (ಶ್ಚುತ್ವ) + ಸವಿಧ (ಸಮೀಪ).' } },
          { dev: 'सौम्ये', iast: 'saumye', category: 'subanta', stem_or_dhatu: { en: 'सौम्य (a.) ← सोम + ष्यञ् — gentle / pleasant / auspicious', kn: 'ಸೌಮ್ಯ (ವಿ.) — ಪ್ರಶಾಂತ / ಸುಂದರ' }, linga: 'नपुंसकलिङ्गम् (Neut)', vibhakti: 'सप्तमी (7th · Loc)', vacana: 'एकवचनम् (Sg)', artha: { en: 'in a gentle / pleasing (place)', dev: 'मनोहरे / शान्ते', hi: 'सौम्य / सुखद स्थान में', kn: 'ಸೌಮ್ಯವಾದ (ಸ್ಥಳದಲ್ಲಿ)' }, context: { en: 'Locative Sg qualifying सज्जनसविधे (or implied देशे).', kn: 'ಸಪ್ತಮಿ ಏಕವಚನ ವಿಶೇಷಣ.' } },
          { dev: 'परिहार्यः', iast: 'parihāryaḥ', category: 'subanta', subcategory: { en: 'Kṛtya Gerundive (Ṇyat)', kn: 'ಕೃತ್ಯ ಪ್ರತ್ಯಯಾಂತ (ಣ್ಯತ್)' }, upasarga: 'परि', stem_or_dhatu: { en: 'हृ + ण्यत् — to be avoided / shunned', kn: 'ಹೃ + ಣ್ಯತ್ — ತ್ಯಜಿಸತಕ್ಕದ್ದು' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', pratyaya: { en: 'ण्यत्', kn: 'ಣ್ಯತ್' }, artha: { en: 'should be avoided / shunned', dev: 'त्याज्यः', hi: 'त्यागने योग्य', kn: 'ತ್ಯಜಿಸಬೇಕಾದ' }, context: { en: 'Notice परि + हृ ("to avoid") — directly connects to the Upasarga table on p. 47 (परिहरति = avoids)!', kn: 'ಪರಿ + ಹೃ (ತ್ಯಜಿಸು) — ಪುಟ ೪೭ ರ ಉಪಸರ್ಗ ಪಟ್ಟಿಯ ಪರಿಹರತಿ ನೋಡಿ!' } },
          { dev: 'पिशुनजनैः', iast: 'piśunajanaiḥ', category: 'subanta', stem_or_dhatu: { en: 'पिशुनजन (m.) — slanderous / wicked people', kn: 'ಪಿಶುನಜನ (ಪುಂ.) — ಚಾಡಿಕೋರ / ದುಷ್ಟ ಜನರು' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'तृतीया (3rd · Inst)', vacana: 'बहुवचनम् (Pl)', samasa_ref: 'पिशुनजनैः', artha: { en: 'with wicked backbiters', dev: 'खलजनैः', hi: 'चुगलखोर व दुष्ट लोगों से', kn: 'ಚಾಡಿಕೋರ ದುಷ್ಟ ಜನರಿಂದ' }, context: { en: 'Instrumental plural construed with सङ्कुलीभूतः.', kn: 'ಸಂಕುಲೀಭೂತಃ ಪದದೊಡನೆ ತೃತೀಯಾ ಬಹುವಚನ.' } },
          { dev: 'सङ्कुलीभूतः', iast: 'saṅkulībhūtaḥ', category: 'subanta', subcategory: { en: 'Cvi Formation + Kta', kn: 'ಚ್ವಿ ಪ್ರತ್ಯಯ + ಕ್ತ' }, stem_or_dhatu: { en: 'सङ्कुल + च्वि + भू + क्त — become crowded / overrun', kn: 'ಸಂಕುಲ + ಚ್ವಿ + ಭೂ + ಕ್ತ — ತುಂಬಿಹೋದ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', pratyaya: { en: 'च्वि (अ → ई before भू) + क्त', kn: 'ಚ್ವಿ + ಕ್ತ' }, artha: { en: 'become crowded / infested with', dev: 'व्याप्तः / पूर्णः', hi: 'भरा हुआ / आकुल हुआ', kn: 'ತುಂಬಿಹೋದ' }, context: { en: 'Cvi suffix (अभूततद्भावे च्विः 5.4.50): असङ्कुलः सङ्कुलः जातः = सङ्कुलीभूतः!', kn: 'ಚ್ವಿ ಪ್ರತ್ಯಯ (ಅ → ಈ + ಭೂ): ಸಂಕುಲವಲ್ಲದ್ದು ಸಂಕುಲವಾದಾಗ ಸಂಕುಲೀಭೂತಃ!' } },
        ],
        sandhis: [
          { joined_dev: 'सज्जनसविधे', joined_iast: 'sajjanasavidhe', split_dev: 'सत् + जन + सविधे', split_iast: 'sat + jana + savidhe', group: 'व्यञ्जनसन्धिः (Consonant)', type: { en: 'Jaśtva + Ścutva (त् + ज् → ज्ज्)', kn: 'ಜಶ್ತ್ವ + ಶ್ಚುತ್ವ ಸಂಧಿ' }, sutra: { en: 'स्तोः श्चुना श्चुः (8.4.40)', kn: 'ಸ್ತೋಃ ಶ್ಚುನಾ ಶ್ಚುಃ' }, rule: { en: 'त् before palatal voiced ज् becomes ज्.', kn: 'ಜ್ ಮುಂದೆ ತ್ ಜ್ ಆಗುತ್ತದೆ.' } },
        ],
        samasas: [
          { compound_dev: 'सज्जनसविधे', compound_iast: 'sajjanasavidhe', vigraha_dev: 'सन्तः जनाः = सज्जनाः; तेषां सविधम्, तस्मिन्', vigraha_iast: 'santaḥ janāḥ; teṣāṁ savidham, tasmin', type: { en: 'Ṣaṣṭhī Tatpuruṣa (with Karmadhāraya)', kn: 'ಷಷ್ಠೀ ತತ್ಪುರುಷ (ಕರ್ಮಧಾರಯ ಗರ್ಭಿತ)' }, meaning: { en: 'in the company/vicinity of noble people', kn: 'ಸಜ್ಜನರ ಸನ್ನಿಧಿಯಲ್ಲಿ' } },
          { compound_dev: 'पिशुनजनैः', compound_iast: 'piśunajanaiḥ', vigraha_dev: 'पिशुनाः जनाः, तैः', vigraha_iast: 'piśunāḥ janāḥ, taiḥ', type: { en: 'Karmadhāraya', kn: 'ಕರ್ಮಧಾರಯ' }, meaning: { en: 'with wicked backbiters', kn: 'ದುಷ್ಟ ಚಾಡಿಕೋರ ಜನರಿಂದ' } },
        ],
        highlights: [
          { en: 'Spot the Cvi formation (अ → ई + भू): सङ्कुल + भू → सङ्कुलीभूतः ("having become crowded")!', kn: 'ಚ್ವಿ ಪ್ರತ್ಯಯದ ಪ್ರಯೋಗ: ಸಂಕುಲ + ಭೂ → ಸಂಕುಲೀಭೂತಃ (ತುಂಬಿಹೋದ)!' },
        ],
      },
      {
        key: '15.3',
        para: 1,
        isVerse: true,
        chandas: { dev: 'आर्या', iast: 'Āryā', syllables: { en: 'Mātrā meter: 12 + 18 + 12 + 15 morae', kn: 'ಮಾತ್ರಾವೃತ್ತ: ೧೨ + ೧೮ + ೧೨ + ೧೫ ಮಾತ್ರೆಗಳು' } },
        dev: 'कोऽन्धः ? योऽकार्यरतः ; को बधिरः ? यः शृणोति नान्योक्तिम् ।\nको मूकः ? यः काले प्रियाणि वक्तुं न जानाति ॥ ३',
        iast: 'ko\'ndhaḥ? yo\'kāryarataḥ; ko badhiraḥ? yaḥ śṛṇoti nānyoktim |\nko mūkaḥ? yaḥ kāle priyāṇi vaktuṁ na jānāti || 3',
        padaccheda: { dev: 'कः अन्धः यः अकार्यरतः कः बधिरः यः शृणोति न अन्योक्तिम् कः मूकः यः काले प्रियाणि वक्तुम् न जानाति', iast: 'kaḥ andhaḥ yaḥ akāryarataḥ kaḥ badhiraḥ yaḥ śṛṇoti na anyoktim kaḥ mūkaḥ yaḥ kāle priyāṇi vaktum na jānāti' },
        anvaya: { dev: 'कः अन्धः ? यः अकार्यरतः [सः] । कः बधिरः ? यः अन्योक्तिं न शृणोति [सः] । कः मूकः ? यः काले प्रियाणि वक्तुं न जानाति [सः] ।', iast: 'kaḥ andhaḥ? yaḥ akāryarataḥ [saḥ] | kaḥ badhiraḥ? yaḥ anyoktiṁ na śṛṇoti [saḥ] | kaḥ mūkaḥ? yaḥ kāle priyāṇi vaktuṁ na jānāti [saḥ] |' },
        literal_meaning: {
          en: 'Who is truly blind? One who is absorbed in wrong deeds. Who is truly deaf? One who does not heed others\' counsel. Who is truly mute? One who does not know how to speak kind words at the right moment.',
          dev: 'कः वास्तवतः नेत्रहीनः ? यः दुष्कर्मणि आसक्तः । कः बधिरः ? यः अन्येषां हितवचनं न शृणोति । कः वाग्हीनः ? यः समये मधुरवचनानि भाषितुं न जानाति ।',
          hi: 'वास्तव में अंधा कौन है? जो अकार्य (बुरे काम) में लगा है । बहरा कौन है? जो दूसरों की बात (हितोपदेश) नहीं सुनता । गूँगा कौन है? जो अवसर पर प्रिय वचन बोलना नहीं जानता ।',
          kn: 'ನಿಜವಾದ ಕುರುಡ ಯಾರು? ಮಾಡಬಾರದ ಕೆಟ್ಟ ಕೆಲಸಗಳಲ್ಲಿ ತೊಡಗಿರುವವನು. ಕಿವುಡ ಯಾರು? ಇತರರ ಹಿತದ ಮಾತನ್ನು ಕೇಳದವನು. ಮೂಗ ಯಾರು? ಸಮಯಕ್ಕೆ ತಕ್ಕಂತೆ ಪ್ರಿಯವಾದ ಮಾತುಗಳನ್ನು ಆಡಲು ತಿಳಿಯದವನು.',
        },
        words: [
          { dev: 'अन्धः', iast: 'andhaḥ', category: 'subanta', stem_or_dhatu: { en: 'अन्ध (a. m.) — blind', kn: 'ಅಂಧ (ವಿ. ಪುಂ.) — ಕುರುಡ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', artha: { en: 'blind', dev: 'नेत्रहीनः', hi: 'अंधा', kn: 'ಕುರುಡನು' }, context: { en: 'कः + अन्धः = कोऽन्धः (Utva + Avagraha).', kn: 'ಕಃ + ಅಂಧಃ = ಕೋಽಂಧಃ.' } },
          { dev: 'अकार्यरतः', iast: 'akāryarataḥ', category: 'subanta', stem_or_dhatu: { en: 'अकार्यरत (a. m.) — engrossed in improper deeds', kn: 'ಅಕಾರ್ಯರತ (ವಿ. ಪುಂ.) — ಕೆಟ್ಟ ಕೆಲಸದಲ್ಲಿ ನಿರತ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', samasa_ref: 'अकार्यरतः', artha: { en: 'addicted to improper deeds', dev: 'दुष्कर्मनिरतः', hi: 'अनुचित कार्य में लगा हुआ', kn: 'ಮಾಡಬಾರದ ಕೆಲಸದಲ್ಲಿ ತೊಡಗಿರುವವನು' }, context: { en: 'यः + अकार्यरतः = योऽकार्यरतः.', kn: 'ಯಃ + ಅಕಾರ್ಯರತಃ = ಯೋಽಕಾರ್ಯರತಃ.' } },
          { dev: 'बधिरः', iast: 'badhiraḥ', category: 'subanta', stem_or_dhatu: { en: 'बधिर (a. m.) — deaf', kn: 'ಬಧಿರ (ವಿ. ಪುಂ.) — ಕಿವುಡ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', artha: { en: 'deaf', dev: 'श्रवणहीनः', hi: 'बहरा', kn: 'ಕಿವುಡನು' }, context: { en: 'कः + बधिरः = को बधिरः (Utva before voiced ब्).', kn: 'ಕಃ + ಬಧಿರಃ = ಕೋ ಬಧಿರಃ.' } },
          { dev: 'शृणोति', iast: 'śṛṇoti', category: 'tinganta', stem_or_dhatu: { en: 'श्रु (5P · शृणु) — to hear / listen', kn: 'ಶ್ರು (೫ಪ · ಶೃಣು) — ಕೇಳು' }, gana: { en: '5th (Svādi)', kn: '೫ನೇ (ಸ್ವಾದಿ)' }, lakara: { en: 'लट् (Present)', kn: 'ಲಟ್ (ವರ್ತಮಾನಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'एकवचनम् (Sg)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'listens / heeds', dev: 'आकर्णयति', hi: 'सुनता है', kn: 'ಕೇಳುತ್ತಾನೆ' }, context: { en: 'Irregular 5th-class present stem of श्रु: शृणोति (with णत्व after ऋ)!', kn: 'ಶ್ರು ಧಾತುವಿನ ಲಟ್ ರೂಪ: ಶೃಣೋತಿ (ಋಕಾರದ ನಂತರ ಣತ್ವ).' } },
          { dev: 'अन्योक्तिम्', iast: 'anyoktim', category: 'subanta', stem_or_dhatu: { en: 'अन्योक्ति (f.) — words / advice of others', kn: 'ಅನ್ಯೋಕ್ತಿ (ಸ್ತ್ರೀ.) — ಇತರರ ಮಾತು' }, linga: 'स्त्रीलिङ्गम् (Fem)', vibhakti: 'द्वितीया (2nd · Acc)', vacana: 'एकवचनम् (Sg)', samasa_ref: 'अन्योक्तिम्', artha: { en: 'others\' words / counsel', dev: 'परेषां वचनम्', hi: 'दूसरों की बात', kn: 'ಇತರರ ಮಾತನ್ನು' }, context: { en: 'न + अन्य + उक्तिम् = नान्योक्तिम् (Savarṇa-dīrgha + Guṇa!).', kn: 'ನ + ಅನ್ಯ + ಉಕ್ತಿಮ್ = ನಾನ್ಯೋಕ್ತಿಮ್ (ಸವರ್ಣದೀರ್ಘ + ಗುಣ).' } },
          { dev: 'मूकः', iast: 'mūkaḥ', category: 'subanta', stem_or_dhatu: { en: 'मूक (a. m.) — mute / dumb', kn: 'ಮೂಕ (ವಿ. ಪುಂ.) — ಮೂಗ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', artha: { en: 'mute / dumb', dev: 'वाग्हीनः', hi: 'गूँगा', kn: 'ಮೂಗನು' }, context: { en: 'Third metaphorical disability alongside अन्धः and बधिरः.', kn: 'ಅಂಧ, ಬಧಿರ, ಮೂಕ — ಮೂರು ರೂಪಕ ವ್ಯಾಖ್ಯಾನಗಳು.' } },
          { dev: 'वक्तुम्', iast: 'vaktum', category: 'avyaya', subcategory: { en: 'Infinitive (Tumun)', kn: 'ತುಮುನ್ನಂತ ಅವ್ಯಯ' }, stem_or_dhatu: { en: 'वच् + तुमुन् — to speak', kn: 'ವಚ್ + ತುಮುನ್ — ಹೇಳಲು / ಆಡಲು' }, pratyaya: { en: 'तुमुन्', kn: 'ತುಮುನ್' }, artha: { en: 'to speak / utter', dev: 'भाषितुम्', hi: 'बोलना', kn: 'ಮಾತನಾಡಲು' }, context: { en: 'Infinitive object of जानाति ("knows how to speak").', kn: 'ಜಾನಾತಿ ಕ್ರಿಯೆಯೊಡನೆ ತುಮುನ್ನಂತ.' } },
          { dev: 'जानाति', iast: 'jānāti', category: 'tinganta', stem_or_dhatu: { en: 'ज्ञा (9U · जाना) — to know', kn: 'ಜ್ಞಾ (೯ಉ · ಜಾನಾ) — ತಿಳಿ' }, gana: { en: '9th (Kryādi)', kn: '೯ನೇ (ಕ್ರ್ಯಾದಿ)' }, lakara: { en: 'लट् (Present)', kn: 'ಲಟ್ (ವರ್ತಮಾನಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'एकवचनम् (Sg)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'knows', dev: 'वेत्ति', hi: 'जानता है', kn: 'ತಿಳಿದಿರುತ್ತಾನೆ' }, context: { en: '9th conjugation root ज्ञा substitutes जा- before -ना- (जानाति).', kn: 'ಕ್ರ್ಯಾದಿ ಗಣ: ಜ್ಞಾ → ಜಾನಾತಿ.' } },
        ],
        sandhis: [
          { joined_dev: 'नान्योक्तिम्', joined_iast: 'nānyoktim', split_dev: 'न + अन्य + उक्तिम्', split_iast: 'na + anya + uktim', group: 'स्वरसन्धिः (Vowel)', type: { en: 'Savarṇa-dīrgha (अ + अ → आ) + Guṇa (अ + उ → ओ)', kn: 'ಸವರ್ಣದೀರ್ಘ + ಗುಣ ಸಂಧಿ' }, sutra: { en: 'अकः सवर्णे दीर्घः + आद्गुणः', kn: 'ಅಕಃ ಸವರ್ಣೇ ದೀರ್ಘಃ + ಆದ್ಗುಣಃ' }, rule: { en: 'Two vowel sandhis in one crisp word: न+अन्य=नान्य, अन्य+उक्ति=अन्योक्ति.', kn: 'ಒಂದೇ ಪದದಲ್ಲಿ ಎರಡು ಸ್ವರಸಂಧಿಗಳು.' } },
          { joined_dev: 'कोऽन्धः', joined_iast: 'ko\'ndhaḥ', split_dev: 'कः + अन्धः', split_iast: 'kaḥ + andhaḥ', group: 'विसर्गसन्धिः (Visarga)', type: { en: 'Utva + Pūrvarūpa (अः + अ → ओऽ)', kn: 'ಉತ್ವ + ಪೂರ್ವರೂಪ ಸಂಧಿ' }, sutra: { en: 'अतो रोरप्लुतादप्लुते + एङः पदान्तादति', kn: 'ಅತೋ ರೋರಪ್ಲುತಾದಪ್ಲುತೇ' }, rule: { en: 'कः + अन्धः → कोऽन्धः (same in योऽकार्यरतः).', kn: 'ಅಃ + ಅ → ಓಽ.' } },
        ],
        samasas: [
          { compound_dev: 'अकार्यरतः', compound_iast: 'akāryarataḥ', vigraha_dev: 'न कार्यम् = अकार्यम्; तस्मिन् रतः', vigraha_iast: 'na kāryam; tasmin rataḥ', type: { en: 'Saptamī Tatpuruṣa (with Nañ-Tatpuruṣa)', kn: 'ಸಪ್ತಮೀ ತತ್ಪುರುಷ (ನಞ್ ಗರ್ಭಿತ)' }, meaning: { en: 'devoted to what ought not to be done', kn: 'ಮಾಡಬಾರದ ಕೆಲಸದಲ್ಲಿ ನಿರತನಾದವನು' } },
          { compound_dev: 'अन्योक्तिम्', compound_iast: 'anyoktim', vigraha_dev: 'अन्यस्य (अन्येषाम्) उक्तिः, ताम्', vigraha_iast: 'anyasya uktiḥ, tām', type: { en: 'Ṣaṣṭhī Tatpuruṣa', kn: 'ಷಷ್ಠೀ ತತ್ಪುರುಷ' }, meaning: { en: 'the speech / advice of others', kn: 'ಇತರರ ಮಾತನ್ನು' } },
        ],
        highlights: [
          { en: 'Timeless ethical definitions of blindness, deafness, and muteness—all in 30 syllables!', kn: 'ಕುರುಡುತನ, ಕಿವುಡುತನ ಮತ್ತು ಮೂಕತನಗಳಿಗೆ ಮನಮುಟ್ಟುವ ನೈತಿಕ ವ್ಯಾಖ್ಯಾನ!' },
        ],
      },
      {
        key: '15.4',
        para: 1,
        isVerse: true,
        chandas: { dev: 'आर्या', iast: 'Āryā', syllables: { en: 'Mātrā meter: 12 + 18 + 12 + 15 morae', kn: 'ಮಾತ್ರಾವೃತ್ತ: ೧೨ + ೧೮ + ೧೨ + ೧೫ ಮಾತ್ರೆಗಳು' } },
        dev: 'को धर्मः ? भूतदया ; किं सौख्यम् ? नित्यमरोगिता जगति ।\nकः स्नेहः ? सद्भावः ; किं पाण्डित्यं ? परिच्छेदः ॥ ४',
        iast: 'ko dharmaḥ? bhūtadayā; kiṁ saukhyam? nityam arogitā jagati |\nkaḥ snehaḥ? sadbhāvaḥ; kiṁ pāṇḍityam? paricchedaḥ || 4',
        padaccheda: { dev: 'कः धर्मः भूतदया किम् सौख्यम् नित्यम् अरोगिता जगति कः स्नेहः सद्भावः किम् पाण्डित्यम् परिच्छेदः', iast: 'kaḥ dharmaḥ bhūtadayā kim saukhyam nityam arogitā jagati kaḥ snehaḥ sadbhāvaḥ kim pāṇḍityam paricchedaḥ' },
        anvaya: { dev: 'धर्मः कः ? भूतदया । जगति सौख्यं किम् ? नित्यम् अरोगिता । स्नेहः कः ? सद्भावः । पाण्डित्यं किम् ? परिच्छेदः ।', iast: 'dharmaḥ kaḥ? bhūtadayā | jagati saukhyaṁ kim? nityam arogitā | snehaḥ kaḥ? sadbhāvaḥ | pāṇḍityaṁ kim? paricchedaḥ |' },
        literal_meaning: {
          en: 'What is Dharma? Compassion towards all living beings. What is happiness in this world? Perpetual freedom from disease (good health). What is true affection? Genuine goodwill. What is scholarship? Sound discrimination (discernment).',
          dev: 'धर्मः कः ? सर्वप्राणिषु करुणा । संसारे सुखं किम् ? सर्वदा नीरोगत्वम् । मैत्री का ? शुद्धः सद्भावः । विद्वत्ता का ? सारासारविवेकः (परिच्छेदः) ।',
          hi: 'धर्म क्या है? प्राणिमात्र पर दया । संसार में सुख क्या है? सदा नीरोग रहना । स्नेह क्या है? सद्भावना । पांडित्य क्या है? उचित-अनुचित का विवेक (परिच्छेद) ।',
          kn: 'ಧರ್ಮ ಎಂದರೇನು? ಸಕಲ ಜೀವಿಗಳ ಮೇಲಿನ ದಯೆ. ಜಗತ್ತಿನಲ್ಲಿ ನಿಜವಾದ ಸುಖ ಯಾವುದು? ಸದಾ ನಿರೋಗಿಯಾಗಿರುವುದು. ಸ್ನೇಹ ಯಾವುದು? ಸದ್ಭಾವನೆ. ಪಾಂಡಿತ್ಯ ಯಾವುದು? ಸರಿ-ತಪ್ಪುಗಳ ವಿವೇಕ (ಪರಿಚ್ಛೇದ).',
        },
        words: [
          { dev: 'भूतदया', iast: 'bhūtadayā', category: 'subanta', stem_or_dhatu: { en: 'भूतदया (f.) — compassion to all beings', kn: 'ಭೂತದಯಾ (ಸ್ತ್ರೀ.) — ಜೀವದಯೆ' }, linga: 'स्त्रीलिङ्गम् (Fem)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', samasa_ref: 'भूतदया', artha: { en: 'compassion for all creatures', dev: 'सर्वप्राणिषु दया', hi: 'प्राणिमात्र पर दया', kn: 'ಸಕಲ ಜೀವಿಗಳ ಮೇಲಿನ ದಯೆ' }, context: { en: 'भूत here means "living creature" (not ghost!).', kn: 'ಇಲ್ಲಿ ಭೂತ ಎಂದರೆ ಸಕಲ ಪ್ರಾಣಿಗಳು.' } },
          { dev: 'सौख्यम्', iast: 'saukhyam', category: 'subanta', stem_or_dhatu: { en: 'सौख्य (n.) ← सुख + ष्यञ् — happiness', kn: 'ಸೌಖ್ಯ (ನಪುಂ.) — ಸುಖ' }, linga: 'नपुंसकलिङ्गम् (Neut)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', pratyaya: { en: 'ष्यञ् (abstract noun)', kn: 'ಷ್ಯಞ್' }, artha: { en: 'happiness / well-being', dev: 'सुखम्', hi: 'सुख', kn: 'ಸುಖವು' }, context: { en: 'सुख + ष्यञ् = सौख्यम् (initial vowel takes Vṛddhi उ → औ!).', kn: 'ಸುಖ + ಷ್ಯಞ್ = ಸೌಖ್ಯಮ್ (ಆದಿವೃದ್ಧಿ).' } },
          { dev: 'अरोगिता', iast: 'arogitā', category: 'subanta', stem_or_dhatu: { en: 'अरोगिता (f.) ← अ-रोगिन् + तल् — state of health', kn: 'ಅರೋಗಿತಾ (ಸ್ತ್ರೀ.) — ಆರೋಗ್ಯ / ನಿರೋಗಿತ್ವ' }, linga: 'स्त्रीलिङ्गम् (Fem)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', pratyaya: { en: 'तल् (-ता abstract feminine)', kn: 'ತಲ್ (-ತಾ)' }, artha: { en: 'freedom from disease / health', dev: 'नीरोगत्वम् / आरोग्यम्', hi: 'नीरोगता / स्वास्थ्य', kn: 'ನಿರೋಗಿತ್ವ / ಆರೋಗ್ಯ' }, context: { en: 'All -ता (तल्) abstract nouns are strictly Feminine!', kn: 'ತಲ್ (-ತಾ) ಪ್ರತ್ಯಯಾಂತ ಶಬ್ದಗಳು ನಿತ್ಯ ಸ್ತ್ರೀಲಿಂಗ!' } },
          { dev: 'जगति', iast: 'jagati', category: 'subanta', stem_or_dhatu: { en: 'जगत् (n.) — the world', kn: 'ಜಗತ್ (ನಪುಂ.) — ಜಗತ್ತು' }, linga: 'नपुंसकलिङ्गम् (Neut)', vibhakti: 'सप्तमी (7th · Loc)', vacana: 'एकवचनम् (Sg)', artha: { en: 'in the world', dev: 'लोके / संसारे', hi: 'संसार में', kn: 'ಜಗತ್ತಿನಲ್ಲಿ' }, context: { en: 'त-ending neuter Loc Sg (जगत् → जगति).', kn: 'ತಕಾರಾಂತ ನಪುಂಸಕಲಿಂಗ ಸಪ್ತಮಿ ಏಕವಚನ.' } },
          { dev: 'सद्भावः', iast: 'sadbhāvaḥ', category: 'subanta', stem_or_dhatu: { en: 'सद्भाव (m.) — goodwill / pure affection', kn: 'ಸದ್ಭಾವ (ಪುಂ.) — ಒಳ್ಳೆಯ ಭಾವನೆ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', samasa_ref: 'सद्भावः', artha: { en: 'good disposition / sincere goodwill', dev: 'शुद्धहृदयता', hi: 'सद्भावना', kn: 'ಸದ್ಭಾವನೆ' }, context: { en: 'सत् + भावः = सद्भावः (Jaśtva त् + भ् → द्भ्).', kn: 'ಸತ್ + ಭಾವಃ = ಸದ್ಭಾವಃ (ಜಶ್ತ್ವ ಸಂಧಿ).' } },
          { dev: 'पाण्डित्यम्', iast: 'pāṇḍityam', category: 'subanta', stem_or_dhatu: { en: 'पाण्डित्य (n.) ← पण्डित + ष्यञ् — scholarship / wisdom', kn: 'ಪಾಂಡಿತ್ಯ (ನಪುಂ.) — ವಿದ್ವತ್ತು / ಪಾಂಡಿತ್ಯ' }, linga: 'नपुंसकलिङ्गम् (Neut)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', pratyaya: { en: 'ष्यञ्', kn: 'ಷ್ಯಞ್' }, artha: { en: 'scholarship / true learning', dev: 'विद्वत्ता', hi: 'पांडित्य / विद्वत्ता', kn: 'ಪಾಂಡಿತ್ಯವು' }, context: { en: 'पण्डित + ष्यञ् = पाण्डित्यम् (same ष्यञ् suffix as सौख्यम्!).', kn: 'ಪಂಡಿತ + ಷ್ಯಞ್ = ಪಾಂಡಿತ್ಯಮ್.' } },
          { dev: 'परिच्छेदः', iast: 'paricchedaḥ', category: 'subanta', upasarga: 'परि', stem_or_dhatu: { en: 'छिद् + घञ् — clear discrimination / discernment', kn: 'ಛಿದ್ + ಘಞ್ — ವಿವೇಕ / ಸ್ಪಷ್ಟ ನಿರ್ಣಯ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', pratyaya: { en: 'घञ् (with तुक् augment च्)', kn: 'ಘಞ್' }, artha: { en: 'discrimination / discernment', dev: 'विवेकः / निश्चयः', hi: 'विवेक / उचित-अनुचित का निर्णय', kn: 'ವಿವೇಕ / ಸ್ಪಷ್ಟ ತೀರ್ಮಾನ' }, context: { en: 'परि + छेदः = परिच्छेदः (Tuk augment च् after short vowel before छ्: छे च 6.1.73)!', kn: 'ಪರಿ + ಛೇದಃ = ಪರಿಚ್ಛೇದಃ (ಹ್ರಸ್ವ ಸ್ವರದ ನಂತರ ಛ್ ಬಂದಾಗ ಚಕಾರಾಗಮ — ಛೇ ಚ ೬.೧.೭೩)!' } },
        ],
        sandhis: [
          { joined_dev: 'परिच्छेदः', joined_iast: 'paricchedaḥ', split_dev: 'परि + छेदः', split_iast: 'pari + chedaḥ', group: 'व्यञ्जनसन्धिः (Consonant)', type: { en: 'Chātva / Tuk-āgama (short vowel + छ् → च्छ्)', kn: 'ತುಗಾಗಮ (ಚ್ಛ್) ಸಂಧಿ' }, sutra: { en: 'छे च (6.1.73)', kn: 'ಛೇ ಚ (೬.೧.೭೩)' }, rule: { en: 'After a short vowel (इ), छ् gains an intrusive च् → च्छ्.', kn: 'ಹ್ರಸ್ವ ಸ್ವರದ ನಂತರದ ಛ್ ಗೆ ಚ್ ಆಗಮವಾಗುತ್ತದೆ.' } },
          { joined_dev: 'सद्भावः', joined_iast: 'sadbhāvaḥ', split_dev: 'सत् + भावः', split_iast: 'sat + bhāvaḥ', group: 'व्यञ्जनसन्धिः (Consonant)', type: { en: 'Jaśtva (त् + भ् → द्भ्)', kn: 'ಜಶ್ತ್ವ ಸಂಧಿ' }, sutra: { en: 'झलां जशोऽन्ते (8.2.39)', kn: 'ಝಲಾಂ ಜಶೋಽಂತೇ' }, rule: { en: 'त् before voiced भ् becomes द्.', kn: 'ಭ್ ಮುಂದೆ ತ್ ದ್ ಆಗುತ್ತದೆ.' } },
        ],
        samasas: [
          { compound_dev: 'भूतदया', compound_iast: 'bhūtadayā', vigraha_dev: 'भूतेषु दया', vigraha_iast: 'bhūteṣu dayā', type: { en: 'Saptamī Tatpuruṣa', kn: 'ಸಪ್ತಮೀ ತತ್ಪುರುಷ' }, meaning: { en: 'compassion towards all living beings', kn: 'ಸಕಲ ಜೀವಿಗಳ ಮೇಲಿನ ದಯೆ' } },
          { compound_dev: 'सद्भावः', compound_iast: 'sadbhāvaḥ', vigraha_dev: 'सन् (शोभनः) भावः', vigraha_iast: 'san bhāvaḥ', type: { en: 'Karmadhāraya', kn: 'ಕರ್ಮಧಾರಯ' }, meaning: { en: 'noble disposition / goodwill', kn: 'ಸದ್ಭಾವನೆ' } },
        ],
        highlights: [
          { en: 'Four golden life definitions in one śloka: Dharma = Compassion, Happiness = Health, Love = Goodwill, Wisdom = Discernment!', kn: 'ಒಂದೇ ಶ್ಲೋಕದಲ್ಲಿ ಜೀವನದ ನಾಲ್ಕು ಸುವರ್ಣ ಸೂತ್ರಗಳು: ಧರ್ಮ = ಭೂತದಯೆ, ಸೌಖ್ಯ = ನಿರೋಗಿತ್ವ, ಸ್ನೇಹ = ಸದ್ಭಾವ, ಪಾಂಡಿತ್ಯ = ವಿವೇಕ!' },
        ],
      },
      {
        key: '15.5',
        para: 2,
        isVerse: true,
        speaker: { dev: 'उपसर्गश्लोकः', iast: 'Upasargaślokaḥ (Grammar Verse on Prefixes · p. 47)' },
        chandas: { dev: 'अनुष्टुप्', iast: 'Anuṣṭup', syllables: { en: '8 × 4 = 32 syllables', kn: '೮ × ೪ = ೩೨ ಅಕ್ಷರಗಳು' } },
        dev: 'उपसर्गेण धात्वर्थो बलादन्यत्र नीयते ।\nप्रहाराहार संहार विहार परिहारवत् ॥',
        iast: 'upasargeṇa dhātvartho balād anyatra nīyate |\nprahārāhāra saṁhāra vihāra parihāravat ||',
        padaccheda: { dev: 'उपसर्गेण धात्वर्थः बलात् अन्यत्र नीयते प्रहार आहार संहार विहार परिहारवत्', iast: 'upasargeṇa dhātvarthaḥ balāt anyatra nīyate prahāra āhāra saṁhāra vihāra parihāravat' },
        anvaya: { dev: 'प्रहार-आहार-संहार-विहार-परिहारवत् उपसर्गेण धात्वर्थः बलात् अन्यत्र नीयते ।', iast: 'prahāra-āhāra-saṁhāra-vihāra-parihāravat upasargeṇa dhātvarthaḥ balāt anyatra nīyate |' },
        literal_meaning: {
          en: 'By a verbal prefix (Upasarga), the meaning of a root is forcibly led to quite another direction—just like prahāra (beating), āhāra (food/bringing), saṁhāra (destruction), vihāra (recreation), and parihāra (avoidance/remedy), all from the single root hṛ!',
          dev: 'उपसर्गयोगेन धातोः मूलार्थः बलात् अन्यस्मिन् अर्थे परिणमते — यथा एकस्मादेव «हृ» धातोः उपसर्गभेदेन प्रहारः (ताडनम्), आहारः (भोजनम्), संहारः (नाशः), विहारः (क्रीडा), परिहारः (त्यागः) इति भिन्नाः अर्थाः जायन्ते ।',
          hi: 'उपसर्ग के योग से धातु का अर्थ बलपूर्वक दूसरे ही अर्थ में बदल जाता है — जैसे एक ही «हृ» धातु से प्रहार (मारना), आहार (लाना/भोजन), संहार (नाश), विहार (भ्रमण/क्रीडा) और परिहार (त्याग) बनते हैं ।',
          kn: 'ಉಪಸರ್ಗದ ಸೇರ್ಪಡೆಯಿಂದ ಧಾತುವಿನ ಮೂಲ ಅರ್ಥವು ಬಲವಂತವಾಗಿ ಬೇರೆ ಅರ್ಥಕ್ಕೆ ತಿರುಗಿಸಲ್ಪಡುತ್ತದೆ — ಒಂದೇ «ಹೃ» ಧಾತುವಿನಿಂದ ಪ್ರಹಾರ (ಹೊಡೆತ), ಆಹಾರ (ತರುವಿಕೆ/ಊಟ), ಸಂಹಾರ (ನಾಶ), ವಿಹಾರ (ಆಟ/ಸಂಚಾರ), ಪರಿಹಾರ (ತ್ಯಾಗ) ಆಗುವಂತೆ!',
        },
        words: [
          { dev: 'उपसर्गेण', iast: 'upasargeṇa', category: 'subanta', stem_or_dhatu: { en: 'उपसर्ग (m.) — verbal prefix', kn: 'ಉಪಸರ್ಗ (ಪುಂ.) — ಉಪಸರ್ಗ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'तृतीया (3rd · Inst)', vacana: 'एकवचनम् (Sg)', karaka: { en: 'Karaṇa (Instrument: by a prefix)', kn: 'ಕರಣ' }, artha: { en: 'by a verbal prefix', dev: 'उपसर्गद्वारा', hi: 'उपसर्ग के द्वारा', kn: 'ಉಪಸರ್ಗದಿಂದ' }, context: { en: 'Sanskrit has 22 classical Upasargas (प्र, परा, अप, सम्, अनु, अव...).', kn: 'ಸಂಸ್ಕೃತದಲ್ಲಿ ೨೨ ಉಪಸರ್ಗಗಳಿವೆ (ಪ್ರಾದಯಃ).' } },
          { dev: 'धात्वर्थः', iast: 'dhātvarthaḥ', category: 'subanta', stem_or_dhatu: { en: 'धात्वर्थ (m.) — meaning of a verbal root', kn: 'ಧಾತ್ವರ್ಥ (ಪುಂ.) — ಧಾತುವಿನ ಅರ್ಥ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', samasa_ref: 'धात्वर्थः', karaka: { en: 'Ukta-karma (Passive Subject of नीयते)', kn: 'ಉಕ್ತಕರ್ಮ' }, artha: { en: 'the meaning of a root', dev: 'धातोः अर्थः', hi: 'धातु का अर्थ', kn: 'ಧಾತುವಿನ ಅರ್ಥವು' }, context: { en: 'धातु + अर्थः = धात्वर्थः (Yaṇ Sandhi उ + अ → व्)!', kn: 'ಧಾತು + ಅರ್ಥಃ = ಧಾತ್ವರ್ಥಃ (ಯಣ್ ಸಂಧಿ).' } },
          { dev: 'बलात्', iast: 'balāt', category: 'subanta', stem_or_dhatu: { en: 'बल (n.) — force / strength', kn: 'ಬಲ (ನಪುಂ.) — ಬಲ' }, linga: 'नपुंसकलिङ्गम् (Neut)', vibhakti: 'पञ्चमी (5th · Abl)', vacana: 'एकवचनम् (Sg)', artha: { en: 'forcibly / by force', dev: 'बलेन / हठात्', hi: 'बलपूर्वक', kn: 'ಬಲವಂತವಾಗಿ' }, context: { en: 'Adverbial ablative; बलात् + अन्यत्र = बलादन्यत्र (Jaśtva).', kn: 'ಬಲಾತ್ + ಅನ್ಯತ್ರ = ಬಲಾದನ್ಯತ್ರ (ಜಶ್ತ್ವ).' } },
          { dev: 'अन्यत्र', iast: 'anyatra', category: 'avyaya', artha: { en: 'elsewhere / to another direction', dev: 'अन्यस्मिन् अर्थे', hi: 'अन्यत्र / दूसरे अर्थ में', kn: 'ಬೇರೆ ಕಡೆಗೆ / ಬೇರೆ ಅರ್ಥಕ್ಕೆ' }, context: { en: 'अन्य + त्रल् = अन्यत्र.', kn: 'ಅನ್ಯ + ತ್ರಲ್ = ಅನ್ಯತ್ರ.' } },
          { dev: 'नीयते', iast: 'nīyate', category: 'tinganta', stem_or_dhatu: { en: 'नी (1P) — to lead / carry', kn: 'ನೀ (೧ಪ) — ಕೊಂಡೊಯ್ಯು' }, gana: { en: '1st (Bhvādi) · Karmaṇi', kn: '೧ನೇ (ಭ್ವಾದಿ) · ಕರ್ಮಣಿ' }, lakara: { en: 'लट् (Present)', kn: 'ಲಟ್ (ವರ್ತಮಾನಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'एकवचनम् (Sg)', pada: 'आत्मनेपदम् (Ātmanepada)', prayoga: 'कर्मणि (Passive)', pratyaya: { en: 'यक् + ते', kn: 'ಯಕ್ + ತೇ' }, artha: { en: 'is led / is shifted', dev: 'प्राप्यते', hi: 'ले जाया जाता है', kn: 'ಕೊಂಡೊಯ್ಯಲ್ಪಡುತ್ತದೆ' }, context: { en: 'Passive present of नी.', kn: 'ನೀ ಧಾತುವಿನ ಕರ್ಮಣಿ ಲಟ್.' } },
          { dev: 'प्रहाराहारसंहारविहारपरिहारवत्', iast: 'prahārāhārasaṁhāravihāraparihāravat', category: 'avyaya', pratyaya: { en: 'वति (-वत् = like)', kn: 'ವತಿ (-ವತ್)' }, artha: { en: 'like prahāra (strike), āhāra (food), saṁhāra (destruction), vihāra (play), and parihāra (avoidance)', dev: 'प्रहार-आहार-संहार-विहार-परिहाराः इव', hi: 'प्रहार, आहार, संहार, विहार और परिहार के समान', kn: 'ಪ್ರಹಾರ, ಆಹಾರ, ಸಂಹಾರ, ವಿಹಾರ ಮತ್ತು ಪರಿಹಾರಗಳಂತೆ' }, context: { en: 'All 5 nouns come from the ONE root हृ (to take) + घञ् (हार), transformed solely by 5 different Upasargas!', kn: 'ಐದೂ ಪದಗಳು ಒಂದೇ «ಹೃ» ಧಾತುವಿನಿಂದ ೫ ಬೇರೆ ಬೇರೆ ಉಪಸರ್ಗಗಳ ಮೂಲಕ ಹುಟ್ಟಿವೆ!' } },
        ],
        sandhis: [
          { joined_dev: 'धात्वर्थः', joined_iast: 'dhātvarthaḥ', split_dev: 'धातु + अर्थः', split_iast: 'dhātu + arthaḥ', group: 'स्वरसन्धिः (Vowel)', type: { en: 'Yaṇ Sandhi (उ + अ → व्)', kn: 'ಯಣ್ ಸ್ವರಸಂಧಿ' }, sutra: { en: 'इको यणचि (6.1.77)', kn: 'ಇಕೋ ಯಣಚಿ' }, rule: { en: 'उ before dissimilar vowel अ becomes व्.', kn: 'ಅ ಮುಂದೆ ಉ ವ್ ಆಗುತ್ತದೆ.' } },
          { joined_dev: 'प्रहाराहार', joined_iast: 'prahārāhāra', split_dev: 'प्रहार + आहार', split_iast: 'prahāra + āhāra', group: 'स्वरसन्धिः (Vowel)', type: { en: 'Savarṇa-dīrgha Sandhi (अ + आ → आ)', kn: 'ಸವರ್ಣದೀರ್ಘ ಸಂಧಿ' }, sutra: { en: 'अकः सवर्णे दीर्घः (6.1.101)', kn: 'ಅಕಃ ಸವರ್ಣೇ ದೀರ್ಘಃ' }, rule: { en: 'अ + आ → आ.', kn: 'ಅ + ಆ → ಆ.' } },
        ],
        samasas: [
          { compound_dev: 'धात्वर्थः', compound_iast: 'dhātvarthaḥ', vigraha_dev: 'धातोः अर्थः', vigraha_iast: 'dhātoḥ arthaḥ', type: { en: 'Ṣaṣṭhī Tatpuruṣa', kn: 'ಷಷ್ಠೀ ತತ್ಪುರುಷ' }, meaning: { en: 'the meaning of a verbal root', kn: 'ಧಾತುವಿನ ಅರ್ಥ' } },
        ],
        highlights: [
          { en: 'The single most famous Sanskrit grammar mnemonic: 1 root (हृ) × 5 prefixes (प्र, आ, सम्, वि, परि) = 5 completely different verbs!', kn: 'ಸಂಸ್ಕೃತ ವ್ಯಾಕರಣದ ಅತ್ಯಂತ ಪ್ರಸಿದ್ಧ ಶ್ಲೋಕ: ಒಂದೇ «ಹೃ» ಧಾತು + ೫ ಉಪಸರ್ಗ = ೫ ಸಂಪೂರ್ಣ ಭಿನ್ನ ಅರ್ಥಗಳು!' },
        ],
      },
    ],
    questions: [
      { q: '१. कुत्र विधेयो यत्नः ?', a: 'विद्याभ्यासे परोपकारे च यत्नः विधेयः ।', en: 'Where should effort be applied? — In the study of knowledge and in helping others.' },
      { q: '२. अवधीरणा क्व कार्या ?', a: 'परनिन्दायां परधने च अवधीरणा कार्या ।', en: 'Where should disregard be shown? — Towards slandering others and coveting others\' wealth.' },
      { q: '३. कुत्र विधेयो वासः ?', a: 'सदा सौम्ये सज्जनसविधे वासः विधेयः ।', en: 'Where should one reside? — Always in a pleasant place near virtuous people.' },
      { q: '४. कः परिहार्यो देशः ?', a: 'पिशुनजनैः सङ्कुलीभूतः देशः परिहार्यः ।', en: 'Which country/place should be avoided? — One crowded with wicked slanderers.' },
      { q: '५. कोऽन्धः ? को बधिरः ? को मूकः ?', a: 'योऽकार्यरतः सोऽन्धः; यः अन्योक्तिं न शृणोति स बधिरः; यः काले प्रियाणि वक्तुं न जानाति स मूकः ।', en: 'Who is blind, deaf, or mute? — Blind: engaged in bad deeds; Deaf: ignores counsel; Mute: cannot speak kindly when needed.' },
      { q: '६. को धर्मः ? किं सौख्यम् ? कः स्नेहः ? किं पाण्डित्यम् ?', a: 'भूतदया धर्मः; नित्यमरोगिता सौख्यम्; सद्भावः स्नेहः; परिच्छेदः पाण्डित्यम् ।', en: 'What are Dharma, Happiness, Affection, and Scholarship? — Compassion, perpetual health, goodwill, and discernment.' },
    ],
    grammarNotes: [
      {
        title: { en: '1) Upasargas — Verbal Prefixes (उपसर्गाः)', dev: '१) उपसर्गाः (प्र, आ, सम्, वि, परि + हृ)', hi: '१) उपसर्ग और धातु के अर्थ में परिवर्तन', kn: '೧) ಉಪಸರ್ಗಗಳು ಮತ್ತು ಧಾತ್ವರ್ಥ ಪರಿವರ್ತನೆ' },
        explanation: {
          en: 'Upasargas are indeclinable prefixes attached to verbal roots. They modify, intensify, or completely transform the original meaning of a root (as shown with हृ = "to take away"). Occasionally an upasarga is added without changing the meaning (e.g. विशति / प्रविशति = "enters").',
          dev: 'उपसर्गाः धातुभ्यः पूर्वं योज्यमानानि अव्ययानि । ते धात्वर्थं परिवर्तयन्ति, विशिषन्ति, कदाचित् समानार्थमेव धारयन्ति (यथा विशति = प्रविशति) —',
          hi: 'उपसर्ग धातु के पूर्व जुड़ने वाले अव्यय हैं जो मूल अर्थ को बदल देते हैं या विशिष्ट बना देते हैं (कभी-कभी अर्थ वही रहता है, जैसे विशति = प्रविशति) —',
          kn: 'ಉಪಸರ್ಗಗಳು ಧಾತುವಿನ ಹಿಂದೆ ಸೇರುವ ಅವ್ಯಯಗಳು; ಇವು ಮೂಲ ಧಾತ್ವರ್ಥವನ್ನು ಬದಲಿಸುತ್ತವೆ ಅಥವಾ ವಿಶೇಷಗೊಳಿಸುತ್ತವೆ (ಕೆಲವೊಮ್ಮೆ ಅರ್ಥ ಬದಲಾಗುವುದಿಲ್ಲ: ವಿಶತಿ = ಪ್ರವಿಶತಿ) —',
        },
        examples: [
          { left: '१. प्र + हरति = प्रहरति', right: 'beats / strikes (प्रहारः)' },
          { left: '२. आ + हरति = आहरति', right: 'brings / fetches (आहारः)' },
          { left: '३. सम् + हरति = संहरति', right: 'kills / destroys (संहारः)' },
          { left: '४. वि + हरति = विहरति', right: 'plays / roams joyfully (विहारः)' },
          { left: '५. परि + हरति = परिहरति', right: 'avoids / remedies (परिहारः)' },
          { left: 'Note: विशति ↔ प्र + विशति = प्रविशति', right: 'both mean "enters" (no change in meaning)' },
        ],
      },
    ],
    synonyms: [
      {
        head: 'अन्यः (४ · Other/Different)',
        en: '4 Synonyms of Other (Amarakośa)',
        verse: 'इतरोऽन्यः परो भिन्नः ।',
        list: ['इतरः', 'अन्यः', 'परः', 'भिन्नः'],
      },
      {
        head: 'एकाकी (३ · Alone)',
        en: '3 Synonyms of Alone (Amarakośa)',
        verse: 'एकाकी त्वेक एककः ।',
        list: ['एकाकी', 'एकः', 'एककः'],
      },
      {
        head: 'सततम् (१० · Always/Incessantly)',
        en: '10 Synonyms of Always (Amarakośa)',
        verse: 'अजस्रं सततं नित्यं सर्वदाऽविरतं सदा ।\nअनारतमविश्रान्तम् अनिशं च दिवानिशम् ॥',
        list: ['अजस्रम्', 'सततम्', 'नित्यम्', 'सर्वदा', 'अविरतम्', 'सदा', 'अनारतम्', 'अविश्रान्तम्', 'अनिशम्', 'दिवानिशम्'],
      },
    ],
    glossary: [
      { dev: 'अवधीरणा', pos: 'f.', en: 'disrespect, disregard, aversion', hi: 'अवहेलना, तिरस्कार', kn: 'ತಿರಸ್ಕಾರ, ಅಲಕ್ಷ್ಯ' },
      { dev: 'सौम्य', pos: 'a. m.', en: 'pleasing, gentle, serene', hi: 'सौम्य, सुखद', kn: 'ಸೌಮ್ಯ, ಪ್ರಶಾಂತ' },
      { dev: 'सङ्कुलीभूत', pos: 'a. m.', en: 'crowded with, overrun by', hi: 'भरा हुआ, आकुल हुआ', kn: 'ತುಂಬಿಹೋದ' },
      { dev: 'बधिर', pos: 'm.', en: 'deaf', hi: 'बहरा', kn: 'ಕಿವುಡ' },
      { dev: 'मूक', pos: 'm.', en: 'dumb, mute', hi: 'गूँगा', kn: 'ಮೂಗ' },
      { dev: 'सद्भाव', pos: 'm.', en: 'good disposition, goodwill', hi: 'सद्भावना', kn: 'ಸದ್ಭಾವನೆ' },
      { dev: 'परिच्छेद', pos: 'm.', en: 'discrimination, sound discernment', hi: 'विवेक, निर्णय-शक्ति', kn: 'ವಿವೇಕ, ಸ್ಪಷ್ಟ ನಿರ್ಣಯ' },
    ],
  };
})();
