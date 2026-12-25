/* data/lesson_18.js — Lesson 18: गजः (Book pp. 54–56, PDF pp. 58–60)
 * Natural-history essay on the elephant explaining the etymology of its famous Sanskrit epithets
 * (हस्ती, करी, द्विपः, दन्ती, दन्तावलः, द्विरदः), its tusks, timber work, and mahouts (आधोरणाः).
 * Grammar: Latva Sandhi (तोर्लि), Upasarga meaning shifts of √दिश्, Degrees of Comparison
 * (गुरुः / गरीयान् / गरिष्ठः), Amarakośa synonyms for गजः (12) & आधोरणः (4), and glossary.
 */
(function () {
  'use strict';
  window.PRATHAMADARSA_LESSONS = window.PRATHAMADARSA_LESSONS || {};

  window.PRATHAMADARSA_LESSONS[18] = {
    id: 18,
    bookPages: '54–56',
    pdfPages: '58–60',
    kind: 'prose',
    illustration: 'assets/lesson_18.png',
    illustrationCaption: {
      en: 'A trained elephant hauling heavy timber logs with its trunk while its mahout stands beside it (Book p. 54)',
      dev: 'शिक्षितः गजः शुण्डया गुरुतराणि दारूणि कर्षति, पार्श्वे च आधोरणः तिष्ठति (पृष्ठम् ५४)',
      hi: 'प्रशिक्षित हाथी अपनी सूँड़ से भारी लट्ठे उठाता हुआ, पास में महावत खड़ा है (पृष्ठ ५४)',
      kn: 'ತರಬೇತಿ ಪಡೆದ ಆನೆಯು ಸೊಂಡಿಲಿನಿಂದ ಭಾರವಾದ ಮರದ ದಿಮ್ಮಿಗಳನ್ನು ಎಳೆಯುತ್ತಿರುವುದು, ಪಕ್ಕದಲ್ಲಿ ಮಾವುತ ನಿಂತಿದ್ದಾನೆ (ಪುಟ ೫೪)',
    },
    title: {
      dev: 'गजः',
      iast: 'Gajaḥ',
      en: 'The Elephant',
      hi: 'हाथी (गज)',
      kn: 'ಆನೆ (ಗಜಃ)',
    },
    summary: {
      en: 'A vivid Sanskrit portrait of the elephant — the largest of beasts — revealing why Sanskrit calls it हस्ती, करी, द्विपः, दन्ती, दन्तावलः, and द्विरदः, how artisans carve ivory, how trained elephants haul heavy timber, and how mahouts guide them. Covers Dual nouns across all 3 genders (कर्णौ, नेत्रे, संज्ञे, दन्तौ), Latva Sandhi (त्/द् + ल् → ल्ल), Upasargas with √दिश्, and Irreg. Superlatives (गुरुः → गरीयान् → गरिष्ठः).',
      dev: 'मृगजातौ गरिष्ठस्य गजस्य सविस्तरं वर्णनम् — हस्ती, करी, द्विपः, दन्ती, दन्तावलः, द्विरदः इति संज्ञानां व्युत्पत्तिः, शिक्षितगजानां कर्माण्यपि । अत्र त्रिलिङ्गद्विवचनरूपाणि, लत्वसन्धिः, दिश्-धातौ उपसर्गयोगादर्थभेदः, अतिशयनार्थकशब्दाः (गुरुः-गरीयान्-गरिष्ठः) च शिक्ष्यन्ते ।',
      hi: 'पशु-जगत में विशालतम गज का रोचक वर्णन — हस्ती, करी, द्विप, दन्ती, दन्तावल और द्विरद नामों की व्युत्पत्ति, गजदंत-शिल्प, भारी लकड़ी खींचना और महावत । लत्व संधि, «दिश्» धातु के उपसर्गजन्य अर्थभेद और तुलनात्मक शब्द (गुरुः-गरीयान्-गरिष्ठः) ।',
      kn: 'ಪ್ರಾಣಿಜಗತ್ತಿನಲ್ಲಿ ಅತ್ಯಂತ ದೊಡ್ಡದಾದ ಆನೆಯ ಸುಂದರ ವರ್ಣನೆ — ಹಸ್ತೀ, ಕರೀ, ದ್ವಿಪಃ, ದಂತೀ, ದಂತಾವಲಃ, ದ್ವಿರದಃ ಎಂಬ ಹೆಸರುಗಳ ವ್ಯುತ್ಪತ್ತಿ, ದಂತಶಿಲ್ಪ ಮತ್ತು ಮಾವುತರ ಪಾತ್ರ. ಲತ್ವ ಸಂಧಿ, «ದಿಶ್» ಧಾತುವಿನ ಉಪಸರ್ಗ ಅರ್ಥಭೇದ ಮತ್ತು ತಾರತಮ್ಯ ರೂಪಗಳನ್ನು (ಗುರುಃ-ಗರೀಯಾನ್-ಗರಿಷ್ಠಃ) ಕಲಿಸುತ್ತದೆ.',
    },
    sentences: [
      {
        key: '18.1',
        para: 1,
        dev: 'मृगजातौ गजः गरिष्ठः । तस्य पादाः स्तम्भा इव स्थूलाः । तस्य कर्णौ शूर्पाविव विशालौ ।',
        iast: 'mṛgajātau gajaḥ gariṣṭhaḥ | tasya pādāḥ stambhā iva sthūlāḥ | tasya karṇau śūrpāv iva viśālau |',
        padaccheda: {
          dev: 'मृगजातौ गजः गरिष्ठः तस्य पादाः स्तम्भाः इव स्थूलाः तस्य कर्णौ शूर्पौ इव विशालौ',
          iast: 'mṛgajātau gajaḥ gariṣṭhaḥ tasya pādāḥ stambhāḥ iva sthūlāḥ tasya karṇau śūrpau iva viśālau',
        },
        anvaya: {
          dev: 'मृगजातौ गजः गरिष्ठः [अस्ति] । तस्य पादाः स्तम्भाः इव स्थूलाः [सन्ति] । तस्य कर्णौ शूर्पौ इव विशालौ [स्तः] ।',
          iast: 'mṛgajātau gajaḥ gariṣṭhaḥ [asti] | tasya pādāḥ stambhāḥ iva sthūlāḥ [santi] | tasya karṇau śūrpau iva viśālau [staḥ] |',
        },
        literal_meaning: {
          en: 'Among the animal kingdom, the elephant is the largest. Its legs are thick like pillars. Its two ears are broad like two winnowing baskets.',
          dev: 'पशुवर्गे गजः महत्तरः (अतिबृहत्) अस्ति । तस्य चत्वारः पादाः स्तम्भाः इव पीवराः सन्ति । तस्य द्वौ कर्णौ द्वौ शूर्पौ इव विस्तीर्णौ स्तः ।',
          hi: 'पशु-जाति में हाथी सबसे विशाल है । उसके पैर खंभों के समान मोटे हैं । उसके दोनों कान सूपों के समान विशाल हैं ।',
          kn: 'ಪ್ರಾಣಿಜಾತಿಯಲ್ಲಿ ಆನೆಯು ಅತ್ಯಂತ ದೊಡ್ಡದು. ಅದರ ಕಾಲುಗಳು ಕಂಬಗಳಂತೆ ದಪ್ಪವಾಗಿವೆ. ಅದರ ಎರಡು ಕಿವಿಗಳು ಮೊರಗಳಂತೆ ವಿಶಾಲವಾಗಿವೆ.',
        },
        words: [
          { dev: 'मृगजातौ', iast: 'mṛgajātau', category: 'subanta', stem_or_dhatu: { en: 'मृगजाति (f.) — animal species / beast-kind', kn: 'ಮೃಗಜಾತಿ (ಸ್ತ್ರೀ.) — ಪ್ರಾಣಿವರ್ಗ' }, linga: 'स्त्रीलिङ्गम् (Fem)', vibhakti: 'सप्तमी (7th · Loc)', vacana: 'एकवचनम् (Sg)', samasa_ref: 'मृगजातौ', karaka: { en: 'Nirdhāraṇa Saptamī (Locative of selection with superlative)', kn: 'ನಿರ್ಧಾರಣ ಸಪ್ತಮಿ' }, artha: { en: 'among beasts / in the animal kingdom', dev: 'पशुवर्गे', hi: 'पशु-जाति में', kn: 'ಪ್ರಾಣಿಜಾತಿಯಲ್ಲಿ' }, context: { en: 'Nirdhāraṇa (यतश्च निर्धारणम् 2.3.41): the group from which the superlative गरिष्ठः is singled out takes 7th or 6th case.', kn: 'ಅತಿಶಯನ (ಗರಿಷ್ಠಃ) ನಿರ್ಧಾರಣದಲ್ಲಿ ಸಪ್ತಮಿ ವಿಭಕ್ತಿ.' } },
          { dev: 'गरिष्ठः', iast: 'gariṣṭhaḥ', category: 'subanta', stem_or_dhatu: { en: 'गरिष्ठ (a.) ← गुरु + इष्ठन् — hugest / heaviest', kn: 'ಗರಿಷ್ಠ (ವಿ.) — ಅತ್ಯಂತ ದೊಡ್ಡ / ಭಾರವಾದ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', pratyaya: { en: 'इष्ठन् (superlative Taddhita)', kn: 'ಇಷ್ಠನ್ (ಅತಿಶಯನ ಪ್ರತ್ಯಯ)' }, artha: { en: 'hugest / largest / heaviest', dev: 'अतिबृहत् / महत्तमः', hi: 'सबसे बड़ा / विशालतम', kn: 'ಅತ್ಯಂತ ದೊಡ್ಡದು' }, context: { en: 'Featured in Grammar Note (4): Positive गुरुः → Comparative गरीयान् → Superlative गरिष्ठः!', kn: 'ವ್ಯಾಕರಣ (೪): ಗುರುಃ → ಗರೀಯಾನ್ → ಗರಿಷ್ಠಃ!' } },
          { dev: 'स्तम्भाः', iast: 'stambhāḥ', category: 'subanta', stem_or_dhatu: { en: 'स्तम्भ (m.) — pillar / column', kn: 'ಸ್ತಂಭ (ಪುಂ.) — ಕಂಬ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'बहुवचनम् (Pl)', artha: { en: 'pillars', dev: 'स्तम्भाः', hi: 'खंभे', kn: 'ಕಂಬಗಳು' }, context: { en: 'स्तम्भाः + इव = स्तम्भा इव (Visarga-lopa after आ before vowel इ).', kn: 'ಇವ ಮುಂದೆ ವಿಸರ್ಗ ಲೋಪ: ಸ್ತಂಭಾ ಇವ.' } },
          { dev: 'कर्णौ', iast: 'karṇau', category: 'subanta', stem_or_dhatu: { en: 'कर्ण (m.) — ear', kn: 'ಕರ್ಣ (ಪುಂ.) — ಕಿವಿ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'द्विवचनम् (Du)', artha: { en: 'two ears', dev: 'श्रोत्रे', hi: 'दोनों कान', kn: 'ಎರಡು ಕಿವಿಗಳು' }, context: { en: 'Masculine dual (-औ) agreeing with शूर्पौ and विशालौ.', kn: 'ಪುಂಲಿಂಗ ದ್ವಿವಚನ.' } },
          { dev: 'शूर्पौ', iast: 'śūrpau', category: 'subanta', stem_or_dhatu: { en: 'शूर्प (m./n.) — winnowing basket', kn: 'ಶೂರ್ಪ (ಪುಂ.) — ಮೊರ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'द्विवचनम् (Du)', artha: { en: 'two winnowing baskets', dev: 'शूर्पद्वयम्', hi: 'दो सूप', kn: 'ಎರಡು ಮೊರಗಳು' }, context: { en: 'शूर्पौ + इव = शूर्पाविव by Ayādi Sandhi (औ + इ → आवि)!', kn: 'ಶೂರ್ಪೌ + ಇವ = ಶೂರ್ಪಾವಿವ (ಅಯಾದಿ ಸಂಧಿ: ಔ → ಆವ್)!' } },
        ],
        sandhis: [
          { joined_dev: 'शूर्पाविव', joined_iast: 'śūrpāv iva', split_dev: 'शूर्पौ + इव', split_iast: 'śūrpau + iva', group: 'स्वरसन्धिः (Vowel)', type: { en: 'Ayādi Sandhi (औ + इ → आवि)', kn: 'ಅಯಾದಿ ಸ್ವರಸಂಧಿ' }, sutra: { en: 'एचोऽयवायावः (6.1.78)', kn: 'ಏಚೋಽಯವಾಯಾವಃ (೬.೧.೭೮)' }, rule: { en: 'औ followed by any vowel becomes आव्.', kn: 'ಸ್ವರದ ಮುಂದೆ ಔ ಆವ್ ಆಗುತ್ತದೆ.' } },
        ],
        samasas: [
          { compound_dev: 'मृगजातौ', compound_iast: 'mṛgajātau', vigraha_dev: 'मृगाणां जातिः, तस्याम्', vigraha_iast: 'mṛgāṇāṁ jātiḥ, tasyām', type: { en: 'Ṣaṣṭhī Tatpuruṣa', kn: 'ಷಷ್ಠೀ ತತ್ಪುರುಷ' }, meaning: { en: 'in the animal species', kn: 'ಪ್ರಾಣಿವರ್ಗದಲ್ಲಿ' } },
        ],
        highlights: [
          { en: 'Clean Ayādi Sandhi in dual: शूर्पौ + इव → शूर्पाविव (औ → आव् before इ)!', kn: 'ದ್ವಿವಚನದಲ್ಲಿ ಅಯಾದಿ ಸಂಧಿ: ಶೂರ್ಪೌ + ಇವ → ಶೂರ್ಪಾವಿವ!' },
        ],
      },
      {
        key: '18.2',
        para: 1,
        dev: 'तस्य नेत्रे तावदत्यल्पे । अथापि सोऽल्पान्यपि वस्तूनि द्रष्टुं शक्नोति । भूमौ स्थितां सूचिकामपि स पश्यति गृह्णाति च ॥',
        iast: 'tasya netre tāvad atyalpe | athāpi so\'lpānyapi vastūni draṣṭuṁ śaknoti | bhūmau sthitāṁ sūcikām api sa paśyati gṛhṇāti ca ||',
        padaccheda: {
          dev: 'तस्य नेत्रे तावत् अत्यल्पे अथापि सः अल्पानि अपि वस्तूनि द्रष्टुम् शक्नोति भूमौ स्थिताम् सूचिकाम् अपि सः पश्यति गृह्णाति च',
          iast: 'tasya netre tāvat atyalpe athāpi saḥ alpāni api vastūni draṣṭum śaknoti bhūmau sthitām sūcikām api saḥ paśyati gṛhṇāti ca',
        },
        anvaya: {
          dev: 'तस्य नेत्रे तावत् अत्यल्पे [स्तः] । अथापि सः अल्पानि अपि वस्तूनि द्रष्टुं शक्नोति । सः भूमौ स्थितां सूचिकाम् अपि पश्यति गृह्णाति च ।',
          iast: 'tasya netre tāvat atyalpe [staḥ] | athāpi saḥ alpāni api vastūni draṣṭuṁ śaknoti | saḥ bhūmau sthitāṁ sūcikām api paśyati gṛhṇāti ca |',
        },
        literal_meaning: {
          en: 'Its two eyes, however, are very tiny. Even so, it can see even minute objects. It spots and picks up even a needle lying on the ground!',
          dev: 'तस्य द्वे नयने तु अतिसूक्ष्मे स्तः । तथापि सः सूक्ष्माण्यपि पदार्थाणि ईक्षितुं समर्थः अस्ति । पृथिव्यां पतितां सूचीमपि सः ईक्षते आदत्ते च ।',
          hi: 'उसकी दोनों आँखें तो बहुत छोटी हैं । फिर भी वह छोटी से छोटी वस्तुओं को देख सकता है । ज़मीन पर पड़ी हुई सुई को भी वह देख लेता है और उठा लेता है ।',
          kn: 'ಅದರ ಎರಡು ಕಣ್ಣುಗಳು ಮಾತ್ರ ಬಹಳ ಚಿಕ್ಕವು. ಆದರೂ ಅದು ಸಣ್ಣ ವಸ್ತುಗಳನ್ನೂ ನೋಡಬಲ್ಲದು. ನೆಲದ ಮೇಲೆ ಬಿದ್ದಿರುವ ಸೂಜಿಯನ್ನೂ ಅದು ಕಂಡು ಎತ್ತಿಕೊಳ್ಳುತ್ತದೆ!',
        },
        words: [
          { dev: 'नेत्रे', iast: 'netre', category: 'subanta', stem_or_dhatu: { en: 'नेत्र (n.) — eye', kn: 'ನೇತ್ರ (ನಪುಂ.) — ಕಣ್ಣು' }, linga: 'नपुंसकलिङ्गम् (Neut)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'द्विवचनम् (Du)', artha: { en: 'two eyes', dev: 'नयने', hi: 'दोनों आँखें', kn: 'ಎರಡು ಕಣ್ಣುಗಳು' }, context: { en: 'Neuter dual (-ए) agreeing with अत्यल्पे!', kn: 'ನಪುಂಸಕಲಿಂಗ ದ್ವಿವಚನ (-ಏ).' } },
          { dev: 'अत्यल्पे', iast: 'atyalpe', category: 'subanta', upasarga: 'अति', stem_or_dhatu: { en: 'अत्यल्प (a.) — exceedingly small', kn: 'ಅತ್ಯಲ್ಪ (ವಿ.) — ಬಹಳ ಚಿಕ್ಕದಾದ' }, linga: 'नपुंसकलिङ्गम् (Neut)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'द्विवचनम् (Du)', artha: { en: 'very tiny (two)', dev: 'अतिसूक्ष्मे', hi: 'बहुत छोटी (दोनों)', kn: 'ಬಹಳ ಚಿಕ್ಕವು' }, context: { en: 'अति + अल्पे = अत्यल्पे (Yaṇ Sandhi).', kn: 'ಅತಿ + ಅಲ್ಪೇ = ಅತ್ಯಲ್ಪೇ (ಯಣ್ ಸಂಧಿ).' } },
          { dev: 'द्रष्टुम्', iast: 'draṣṭum', category: 'avyaya', subcategory: { en: 'Infinitive (Tumun)', kn: 'ತುಮುನ್ನಂತ ಅವ್ಯಯ' }, stem_or_dhatu: { en: 'दृश् + तुमुन् — to see', kn: 'ದೃಶ್ + ತುಮುನ್ — ನೋಡಲು' }, pratyaya: { en: 'तुमुन्', kn: 'ತುಮುನ್' }, artha: { en: 'to see', dev: 'ईक्षितुम्', hi: 'देखने में', kn: 'ನೋಡಲು' }, context: { en: 'Note vowel-metathesis in दृश् → द्रष्टुम्! Infinitive complement of शक्नोति.', kn: 'ದೃಶ್ + ತುಮುನ್ = ದ್ರಷ್ಟುಮ್.' } },
          { dev: 'शक्नोति', iast: 'śaknoti', category: 'tinganta', stem_or_dhatu: { en: 'शक् (5P) — to be able / can', kn: 'ಶಕ್ (೫ಪ) — ಶಕ್ತನಾಗು / ಬಲ್ಲ' }, gana: { en: '5th (Svādi)', kn: '೫ನೇ (ಸ್ವಾದಿ)' }, lakara: { en: 'लट् (Present)', kn: 'ಲಟ್ (ವರ್ತಮಾನಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'एकवचनम् (Sg)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'is able / can', dev: 'समर्थः अस्ति', hi: 'सकता है', kn: 'ಬಲ್ಲದು' }, context: { en: '5th-class verb taking infix नु (शक् + नो + ति).', kn: 'ಸ್ವಾದಿ ಗಣದ ಶಕ್ ಧಾತು.' } },
          { dev: 'भूमौ', iast: 'bhūmau', category: 'subanta', stem_or_dhatu: { en: 'भूमि (f.) — ground / earth', kn: 'ಭೂಮಿ (ಸ್ತ್ರೀ.) — ನೆಲ / ಭೂಮಿ' }, linga: 'स्त्रीलिङ्गम् (Fem)', vibhakti: 'सप्तमी (7th · Loc)', vacana: 'एकवचनम् (Sg)', artha: { en: 'on the ground', dev: 'पृथिव्याम्', hi: 'ज़मीन पर', kn: 'ನೆಲದ ಮೇಲೆ' }, context: { en: 'Feminine i-stem locative singular (भूमि → भूमौ).', kn: 'ಇಕಾರಾಂತ ಸ್ತ್ರೀಲಿಂಗ ಸಪ್ತಮಿ.' } },
          { dev: 'सूचिकाम्', iast: 'sūcikām', category: 'subanta', stem_or_dhatu: { en: 'सूचिका (f.) — needle', kn: 'ಸೂಚಿಕಾ (ಸ್ತ್ರೀ.) — ಸೂಜಿ' }, linga: 'स्त्रीलिङ्गम् (Fem)', vibhakti: 'द्वितीया (2nd · Acc)', vacana: 'एकवचनम् (Sg)', karaka: { en: 'Karma (Object of पश्यति and गृह्णाति)', kn: 'ಕರ್ಮ' }, artha: { en: 'a needle', dev: 'सूचीम्', hi: 'सुई को', kn: 'ಸೂಜಿಯನ್ನು' }, context: { en: 'Glossaried at end of lesson: सूचिका f. a needle.', kn: 'ಪಾಠದ ಶಬ್ದಕೋಶದಲ್ಲಿ: ಸೂಜಿ.' } },
          { dev: 'गृह्णाति', iast: 'gṛhṇāti', category: 'tinganta', stem_or_dhatu: { en: 'ग्रह् (9U) — to grasp / pick up', kn: 'ಗ್ರಹ್ (೯ಉ) — ಹಿಡಿ / ಎತ್ತಿಕೊ' }, gana: { en: '9th (Kryādi)', kn: '೯ನೇ (ಕ್ರ್ಯಾದಿ)' }, lakara: { en: 'लट् (Present)', kn: 'ಲಟ್ (ವರ್ತಮಾನಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'एकवचनम् (Sg)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'grasps / picks up', dev: 'आदत्ते', hi: 'उठा लेता है', kn: 'ಎತ್ತಿಕೊಳ್ಳುತ್ತದೆ' }, context: { en: '9th-class verb ग्रह् (samprasāraṇa र → ऋ + णा + ति).', kn: 'ಕ್ರ್ಯಾದಿ ಗಣದ ಗ್ರಹ್ ಧಾತು.' } },
        ],
        sandhis: [
          { joined_dev: 'तावदत्यल्पे', joined_iast: 'tāvad atyalpe', split_dev: 'तावत् + अति + अल्पे', split_iast: 'tāvat + ati + alpe', group: 'व्यञ्जनसन्धिः (Consonant)', type: { en: 'Jaśtva (त् + अ → द) + Yaṇ (इ + अ → य)', kn: 'ಜಶ್ತ್ವ + ಯಣ್ ಸಂಧಿ' }, sutra: { en: 'झलां जशोऽन्ते + इको यणचि', kn: 'ಝಲಾಂ ಜಶೋಽಂತೇ + ಇಕೋ ಯಣಚಿ' }, rule: { en: 'तावत् + अत्यल्पे = तावदत्यल्पे.', kn: 'ತಾವತ್ + ಅತಿ + ಅಲ್ಪೇ = ತಾವದತ್ಯಲ್ಪೇ.' } },
          { joined_dev: 'सोऽल्पान्यपि', joined_iast: 'so\'lpānyapi', split_dev: 'सः + अल्पानि + अपि', split_iast: 'saḥ + alpāni + api', group: 'विसर्गसन्धिः (Visarga)', type: { en: 'Utva + Pūrvarūpa (सः + अ → सोऽ) + Yaṇ (इ + अ → य)', kn: 'ಉತ್ವ + ಪೂರ್ವರೂಪ + ಯಣ್' }, sutra: { en: 'अतो रोरप्लुतादप्लुते + एङः पदान्तादति + इको यणचि', kn: 'ಪೂರ್ವರೂಪ + ಯಣ್ ಸಂಧಿ' }, rule: { en: 'सः + अल्पानि = सोऽल्पानि; अल्पानि + अपि = अल्पान्यपि.', kn: 'ಸಃ + ಅಲ್ಪಾನಿ + ಅಪಿ = ಸೋಽಲ್ಪಾನ್ಯಪಿ.' } },
        ],
        samasas: [],
        highlights: [
          { en: 'Double-sandhi gem: सोऽल्पान्यपि = सः + अल्पानि + अपि (Visarga Utva → Pūrvarūpa → Yaṇ)!', kn: 'ತ್ರಿ-ಸಂಧಿ ಪದ: ಸೋಽಲ್ಪಾನ್ಯಪಿ = ಸಃ + ಅಲ್ಪಾನಿ + ಅಪಿ!' },
        ],
      },
      {
        key: '18.3',
        para: 2,
        dev: 'गजस्य मुखेऽजगरवल्लम्बमानोऽवयवः शुण्डा । वयं हस्तेन यत् कर्म कुर्मः तत् गजः शुण्डया करोति । अत एव गजस्य शुण्डा ‘हस्तः’ इति ‘करः’ इति च व्यपदिश्यते ।',
        iast: 'gajasya mukhe\'jagaraval lambamāno\'vayavaḥ śuṇḍā | vayaṁ hastena yat karma kurmaḥ tat gajaḥ śuṇḍayā karoti | ata eva gajasya śuṇḍā \'hastaḥ\' iti \'karaḥ\' iti ca vyapadiśyate |',
        padaccheda: {
          dev: 'गजस्य मुखे अजगरवत् लम्बमानः अवयवः शुण्डा वयम् हस्तेन यत् कर्म कुर्मः तत् गजः शुण्डया करोति अतः एव गजस्य शुण्डा हस्तः इति करः इति च व्यपदिश्यते',
          iast: 'gajasya mukhe ajagaravat lambamānaḥ avayavaḥ śuṇḍā vayam hastena yat karma kurmaḥ tat gajaḥ śuṇḍayā karoti ataḥ eva gajasya śuṇḍā hastaḥ iti karaḥ iti ca vyapadiśyate',
        },
        anvaya: {
          dev: 'गजस्य मुखे अजगरवत् लम्बमानः अवयवः शुण्डा [अस्ति] । वयं हस्तेन यत् कर्म कुर्मः, तत् गजः शुण्डया करोति । अतः एव गजस्य शुण्डा «हस्तः» इति «करः» इति च व्यपदिश्यते ।',
          iast: 'gajasya mukhe ajagaravat lambamānaḥ avayavaḥ śuṇḍā [asti] | vayaṁ hastena yat karma kurmaḥ, tat gajaḥ śuṇḍayā karoti | ataḥ eva gajasya śuṇḍā "hastaḥ" iti "karaḥ" iti ca vyapadiśyate |',
        },
        literal_meaning: {
          en: 'The limb hanging down like a python from the elephant\'s face is the trunk (śuṇḍā). Whatever work we do with our hand, the elephant performs with its trunk. For this very reason, an elephant\'s trunk is designated as "hasta" and "kara" (hand).',
          dev: 'गजस्य वदने महासर्पः इव अवलम्बमानः अङ्गविशेषः शुण्डा इति उच्यते । वयं करेण यत् कार्यं सम्पादयामः तत् गजः शुण्डया साधयति । तस्मादेव गजशुण्डा «हस्तः» «करः» इति च अभिधीयते ।',
          hi: 'हाथी के मुख पर अजगर के समान लटकने वाला अंग सूँड़ (शुण्डा) है । हम हाथ से जो काम करते हैं, वह हाथी सूँड़ से करता है । इसीलिए हाथी की सूँड़ को «हस्त» और «कर» कहा जाता है ।',
          kn: 'ಆನೆಯ ಮುಖದಲ್ಲಿ ಹೆಬ್ಬಾವಿನಂತೆ ಜೋತಾಡುವ ಅಂಗವೇ ಸೊಂಡಿಲು (ಶುಂಡಾ). ನಾವು ಕೈಯಿಂದ ಯಾವ ಕೆಲಸವನ್ನು ಮಾಡುತ್ತೇವೋ ಅದನ್ನು ಆನೆಯು ಸೊಂಡಿಲಿನಿಂದ ಮಾಡುತ್ತದೆ. ಆದ್ದರಿಂದಲೇ ಆನೆಯ ಸೊಂಡಿಲನ್ನು «ಹಸ್ತಃ» ಮತ್ತು «ಕರಃ» ಎಂದು ಕರೆಯುತ್ತಾರೆ.',
        },
        words: [
          { dev: 'अजगरवत्', iast: 'ajagaravat', category: 'avyaya', stem_or_dhatu: { en: 'अजगर + वति — like a python', kn: 'ಅಜಗರ + ವತಿ — ಹೆಬ್ಬಾವಿನಂತೆ' }, pratyaya: { en: 'वति (likeness: तेन तुल्यम्)', kn: 'ವತಿ (ಸಾದೃಶ್ಯಾರ್ಥಕ)' }, artha: { en: 'like a python', dev: 'अजगरः इव', hi: 'अजगर के समान', kn: 'ಹೆಬ್ಬಾವಿನಂತೆ' }, context: { en: 'अजगरवत् + लम्बमानः = अजगरवल्लम्बमानः — the showcase example of Latva Sandhi in Grammar Note (2)!', kn: 'ಅಜಗರವತ್ + ಲಂಬಮಾನಃ = ಅಜಗರವಲ್ಲಂಬಮಾನಃ (ಪಾಠ ೧೮ರ ಲತ್ವ ಸಂಧಿ!).' } },
          { dev: 'लम्बमानः', iast: 'lambamānaḥ', category: 'subanta', subcategory: { en: 'Present Participle (Śānac)', kn: 'ವರ್ತಮಾನ ಕೃದಂತ (ಶಾನಚ್)' }, stem_or_dhatu: { en: 'लम्ब् (1A) + शानच् — hanging down', kn: 'ಲಂಬ್ + ಶಾನಚ್ — ಜೋತಾಡುತ್ತಿರುವ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', pratyaya: { en: 'शानच् (Ātmanepada present participle)', kn: 'ಶಾನಚ್' }, artha: { en: 'hanging down / dangling', dev: 'अवलम्बमानः', hi: 'लटकता हुआ', kn: 'ಜೋತಾಡುತ್ತಿರುವ' }, context: { en: 'Agrees with masculine अवयवः ("limb").', kn: 'ಅವಯವಃ ಪದದ ವಿಶೇಷಣ.' } },
          { dev: 'शुण्डा', iast: 'śuṇḍā', category: 'subanta', stem_or_dhatu: { en: 'शुण्डा (f.) — elephant\'s trunk', kn: 'ಶುಂಡಾ (ಸ್ತ್ರೀ.) — ಸೊಂಡಿಲು' }, linga: 'स्त्रीलिङ्गम् (Fem)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', artha: { en: 'trunk', dev: 'गजकरः', hi: 'सूँड़', kn: 'ಸೊಂಡಿಲು' }, context: { en: 'Instrumental singular is शुण्डया ("with the trunk").', kn: 'ತೃತೀಯಾ ಏಕವಚನ «ಶುಂಡಯಾ».' } },
          { dev: 'कुर्मः', iast: 'kurmaḥ', category: 'tinganta', stem_or_dhatu: { en: 'कृ (8U) — to do / perform', kn: 'ಕೃ (೮ಉ) — ಮಾಡು' }, gana: { en: '8th (Tanādi)', kn: '೮ನೇ (ತನಾದಿ)' }, lakara: { en: 'लट् (Present)', kn: 'ಲಟ್ (ವರ್ತಮಾನಕಾಲ)' }, purusha: 'उत्तमपुरुषः (1st)', vacana: 'बहुवचनम् (Pl)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'we do', dev: 'सम्पादयामः', hi: 'हम करते हैं', kn: 'ನಾವು ಮಾಡುತ್ತೇವೆ' }, context: { en: '1st Pl present of √कृ (करोमि, कुर्वः, कुर्मः) matching वयम्.', kn: 'ವಯಮ್ ಕರ್ತೃವಿಗೆ ಉತ್ತಮ ಪುರುಷ ಬಹುವಚನ.' } },
          { dev: 'व्यपदिश्यते', iast: 'vyapadiśyate', category: 'tinganta', upasarga: 'वि + अप', stem_or_dhatu: { en: 'दिश् (6U) + यक् — to be named / designated', kn: 'ವಿ + ಅಪ + ದಿಶ್ (ಕರ್ಮಣಿ) — ಕರೆಯಲ್ಪಡುತ್ತದೆ' }, gana: { en: '6th (Tudādi) Passive', kn: '೬ನೇ ಗಣ ಕರ್ಮಣಿ' }, lakara: { en: 'लट् (Present Passive)', kn: 'ಲಟ್ (ಕರ್ಮಣಿ ವರ್ತಮಾನ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'एकवचनम् (Sg)', pada: 'आत्मनेपदम् (Ātmanepada)', prayoga: 'कर्मणि (Passive)', artha: { en: 'is called / designated', dev: 'उच्यते / अभिधीयते', hi: 'कहा जाता है', kn: 'ಕರೆಯಲ್ಪಡುತ್ತದೆ' }, context: { en: 'Featured in BOTH Lesson 16 (2 upasargas: वि + अप + दिश्) AND Lesson 18 Grammar Note (3)!', kn: 'ಪಾಠ ೧೬ ಮತ್ತು ಪಾಠ ೧೮ರ ವ್ಯಾಕರಣದಲ್ಲಿ ಪ್ರಮುಖ ಉದಾಹರಣೆ (ವಿ + ಅಪ + ದಿಶ್)!' } },
        ],
        sandhis: [
          { joined_dev: 'अजगरवल्लम्बमानः', joined_iast: 'ajagaraval lambamānaḥ', split_dev: 'अजगरवत् + लम्बमानः', split_iast: 'ajagaravat + lambamānaḥ', group: 'व्यञ्जनसन्धिः (Consonant)', type: { en: 'Latva Sandhi (त्/द् + ल् → ल्ल)', kn: 'ಲತ್ವ ವ್ಯಂಜನ ಸಂಧಿ' }, sutra: { en: 'तोर्लि (8.4.60)', kn: 'ತೋರ್ಲಿ (೮.೪.೬೦)' }, rule: { en: 'Featured in Lesson 18 Grammar Note (2): dental त् or द् before ल् assimilates into ल्.', kn: 'ಪಾಠ ೧೮ ವ್ಯಾಕರಣ (೨): ಲ್ ಮುಂದೆ ತ್/ದ್ ಲ್ ಆಗುತ್ತದೆ.' } },
          { joined_dev: 'मुखेऽजगरवत्', joined_iast: 'mukhe\'jagaravat', split_dev: 'मुखे + अजगरवत्', split_iast: 'mukhe + ajagaravat', group: 'स्वरसन्धिः (Vowel)', type: { en: 'Pūrvarūpa Sandhi (ए + अ → एऽ)', kn: 'ಪೂರ್ವರೂಪ ಸಂಧಿ' }, sutra: { en: 'एङः पदान्तादति (6.1.109)', kn: 'ಏಙಃ ಪದಾಂತಾದತಿ' }, rule: { en: 'ए + अ → एऽ.', kn: 'ಏ + ಅ → ಏಽ.' } },
        ],
        samasas: [
          { compound_dev: 'अजगरः', compound_iast: 'ajagaraḥ', vigraha_dev: 'अजान् गिरति इति', vigraha_iast: 'ajān girati iti', type: { en: 'Upapada Tatpuruṣa', kn: 'ಉಪಪದ ತತ್ಪುರುಷ' }, meaning: { en: 'one that swallows goats (a python)', kn: 'ಮೇಕೆಯನ್ನು ನುಂಗುವ ಹಾವು (ಹೆಬ್ಬಾವು)' } },
        ],
        highlights: [
          { en: 'Latva Sandhi (तोर्लि): अजगरवत् + लम्बमानः → अजगरवल्लम्बमानः — plus double-prefix passive व्यपदिश्यते!', kn: 'ಲತ್ವ ಸಂಧಿ «ಅಜಗರವಲ್ಲಂಬಮಾನಃ» ಮತ್ತು ದ್ವಿ-ಉಪಸರ್ಗ ಕರ್ಮಣಿ «ವ್ಯಪದಿಶ್ಯತೇ»!' },
        ],
      },
      {
        key: '18.4',
        para: 2,
        dev: 'तेन गजस्य ‘हस्ती’, ‘करी’ इति संज्ञे भवतः । शुण्डैव गजस्य नासिका । तयैव श्वसिति गजः । शुण्डाया अग्रे रन्ध्रमस्ति ॥',
        iast: 'tena gajasya \'hastī\', \'karī\' iti saṁjñe bhavataḥ | śuṇḍaiva gajasya nāsikā | tayaiva śvasiti gajaḥ | śuṇḍāyā agre randhram asti ||',
        padaccheda: {
          dev: 'तेन गजस्य हस्ती करी इति संज्ञे भवतः शुण्डा एव गजस्य नासिका तया एव श्वसिति गजः शुण्डायाः अग्रे रन्ध्रम् अस्ति',
          iast: 'tena gajasya hastī karī iti saṁjñe bhavataḥ śuṇḍā eva gajasya nāsikā tayā eva śvasiti gajaḥ śuṇḍāyāḥ agre randhram asti',
        },
        anvaya: {
          dev: 'तेन गजस्य «हस्ती», «करी» इति [द्वे] संज्ञे भवतः । शुण्डा एव गजस्य नासिका [अस्ति] । गजः तया एव श्वसिति । शुण्डायाः अग्रे रन्ध्रम् अस्ति ।',
          iast: 'tena gajasya "hastī", "karī" iti [dve] saṁjñe bhavataḥ | śuṇḍā eva gajasya nāsikā [asti] | gajaḥ tayā eva śvasiti | śuṇḍāyāḥ agre randhram asti |',
        },
        literal_meaning: {
          en: 'Hence the elephant gets the two names "Hastī" and "Karī" (one possessing a hand/trunk). The trunk itself is the elephant\'s nose. By that very trunk the elephant breathes. At the tip of the trunk there is an opening (nostril).',
          dev: 'तेन कारणेन गजस्य «हस्ती» «करी» इति नामद्वयं प्रसिद्धम् । शुण्डा एव गजस्य घ्राणेन्द्रियम् । तया एव गजः श्वासं गृह्णाति । शुण्डायाः अग्रभागे छिद्रं विद्यते ।',
          hi: 'उसी कारण हाथी के «हस्ती» और «करी» ये दो नाम होते हैं । सूँड़ ही हाथी की नाक है । उसी से हाथी साँस लेता है । सूँड़ के अगले सिरे पर एक छिद्र होता है ।',
          kn: 'ಆದ್ದರಿಂದ ಆನೆಗೆ «ಹಸ್ತೀ», «ಕರೀ» ಎಂಬ ಎರಡು ಹೆಸರುಗಳಿವೆ. ಸೊಂಡಿಲೇ ಆನೆಯ ಮೂಗು. ಅದರಿಂದಲೇ ಆನೆಯು ಉಸಿರಾಡುತ್ತದೆ. ಸೊಂಡಿಲಿನ ತುದಿಯಲ್ಲಿ ರಂಧ್ರವಿದೆ.',
        },
        words: [
          { dev: 'हस्ती', iast: 'hastī', category: 'subanta', stem_or_dhatu: { en: 'हस्तिन् (m.) ← हस्त + इनि — elephant (lit. having a hand)', kn: 'ಹಸ್ತಿನ್ (ಪುಂ.) — ಆನೆ (ಹಸ್ತವುಳ್ಳವನು)' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', pratyaya: { en: 'इनि (possessive Taddhita)', kn: 'ಇನಿ (ಮತ್ವರ್ಥೀಯ)' }, artha: { en: 'Hastī (one having a trunk/hand)', dev: 'हस्तः अस्यास्तीति हस्ती', hi: 'हस्ती (हाथी)', kn: 'ಹಸ್ತೀ (ಆನೆ)' }, context: { en: 'Possessive इनि suffix on हस्त → हस्तिन् (Nom Sg हस्ती).', kn: 'ಹಸ್ತ + ಇನಿ → ಹಸ್ತಿನ್ (ಪ್ರ. ಏ. ಹಸ್ತೀ).' } },
          { dev: 'करी', iast: 'karī', category: 'subanta', stem_or_dhatu: { en: 'करिन् (m.) ← कर + इनि — elephant', kn: 'ಕರಿನ್ (ಪುಂ.) — ಆನೆ (ಕರವುಳ್ಳವನು)' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', pratyaya: { en: 'इनि (possessive)', kn: 'ಇನಿ' }, artha: { en: 'Karī (one having a trunk)', dev: 'करः अस्यास्तीति करी', hi: 'करी (हाथी)', kn: 'ಕರೀ (ಆನೆ)' }, context: { en: 'Genitive plural करिणाम् appears in 18.6!', kn: 'ಷಷ್ಠೀ ಬಹುವಚನ «ಕರಿಣಾಮ್» ೧೮.೬ ರಲ್ಲಿದೆ!' } },
          { dev: 'संज्ञे', iast: 'saṁjñe', category: 'subanta', stem_or_dhatu: { en: 'संज्ञा (f.) — name / appellation', kn: 'ಸಂಜ್ಞಾ (ಸ್ತ್ರೀ.) — ಹೆಸರು' }, linga: 'स्त्रीलिङ्गम् (Fem)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'द्विवचनम् (Du)', artha: { en: 'two names', dev: 'नामद्वयम्', hi: 'दो नाम', kn: 'ಎರಡು ಹೆಸರುಗಳು' }, context: { en: 'Feminine ā-stem dual (-ए) matching dual verb भवतः!', kn: 'ಆಕಾರಾಂತ ಸ್ತ್ರೀಲಿಂಗ ದ್ವಿವಚನ (ಸಂಜ್ಞೇ ಭವತಃ)!' } },
          { dev: 'श्वसिति', iast: 'śvasiti', category: 'tinganta', stem_or_dhatu: { en: 'श्वस् (2P) — to breathe', kn: 'ಶ್ವಸ್ (೨ಪ) — ಉಸಿರಾಡು' }, gana: { en: '2nd (Adādi)', kn: '೨ನೇ (ಅದಾದಿ)' }, lakara: { en: 'लट् (Present)', kn: 'ಲಟ್ (ವರ್ತಮಾನಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'एकवचनम् (Sg)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'breathes', dev: 'प्राणिति / श्वासं करोति', hi: 'साँस लेता है', kn: 'ಉಸಿರಾಡುತ್ತದೆ' }, context: { en: 'Rudādi subgroup of 2nd class takes इ-augment before consonant endings (श्वस् + इ + ति = श्वसिति).', kn: 'ಅದಾದಿ ಗಣದ ಶ್ವಸ್ ಧಾತುವಿಗೆ ಇಟ್ ಆಗಮ: ಶ್ವಸಿತಿ.' } },
          { dev: 'रन्ध्रम्', iast: 'randhram', category: 'subanta', stem_or_dhatu: { en: 'रन्ध्र (n.) — hole / aperture', kn: 'ರಂಧ್ರ (ನಪುಂ.) — ರಂಧ್ರ / ತೂತು' }, linga: 'नपुंसकलिङ्गम् (Neut)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', artha: { en: 'hole / opening', dev: 'छिद्रम्', hi: 'छिद्र', kn: 'ರಂಧ್ರ' }, context: { en: 'Glossaried at end of lesson: रन्ध्र n. a hole.', kn: 'ಶಬ್ದಕೋಶದಲ್ಲಿ: ರಂಧ್ರ.' } },
        ],
        sandhis: [
          { joined_dev: 'शुण्डैव', joined_iast: 'śuṇḍaiva', split_dev: 'शुण्डा + एव', split_iast: 'śuṇḍā + eva', group: 'स्वरसन्धिः (Vowel)', type: { en: 'Vṛddhi Sandhi (आ + ए → ऐ)', kn: 'ವೃದ್ಧಿ ಸ್ವರಸಂಧಿ' }, sutra: { en: 'वृद्धिरेचि (6.1.88)', kn: 'ವೃದ್ಧಿರೇಚಿ' }, rule: { en: 'आ + ए → ऐ (similarly तया + एव = तयैव).', kn: 'ಆ + ಏ → ಐ.' } },
          { joined_dev: 'शुण्डाया अग्रे', joined_iast: 'śuṇḍāyā agre', split_dev: 'शुण्डायाः + अग्रे', split_iast: 'śuṇḍāyāḥ + agre', group: 'विसर्गसन्धिः (Visarga)', type: { en: 'Visarga-lopa (आः + अ → आ अ)', kn: 'ವಿಸರ್ಗಲೋಪ ಸಂಧಿ' }, sutra: { en: 'लोपः शाकल्यस्य (8.3.19)', kn: 'ಲೋಪಃ ಶಾಕಲ್ಯಸ್ಯ' }, rule: { en: 'Visarga after long आ drops before any vowel.', kn: 'ಆಕಾರದ ನಂತರದ ವಿಸರ್ಗ ಸ್ವರದ ಮುಂದೆ ಲೋಪವಾಗುತ್ತದೆ.' } },
        ],
        samasas: [],
        highlights: [
          { en: 'See all 3 Dual endings in Lesson 18: Masc कर्णौ (-औ), Neut नेत्रे (-ए), Fem संज्ञे (-ए) + Dual verb भवतः!', kn: 'ಮೂರೂ ಲಿಂಗಗಳ ದ್ವಿವಚನ: ಪುಂ. ಕರ್ಣೌ, ನಪುಂ. ನೇತ್ರೇ, ಸ್ತ್ರೀ. ಸಂಜ್ಞೇ + ದ್ವಿವಚನ ಕ್ರಿಯೆ ಭವತಃ!' },
        ],
      },
      {
        key: '18.5',
        para: 3,
        dev: 'गजः प्रथमं शुण्डया जलमादाय पश्चात् तन्मुखे निषिञ्चति । एवं द्वाभ्यामवयवाभ्यां जलं पिबन् गजः ‘द्विपः’ इत्याख्यां भजते ॥',
        iast: 'gajaḥ prathamaṁ śuṇḍayā jalam ādāya paścāt tan mukhe niṣiñcati | evaṁ dvābhyām avayavābhyāṁ jalaṁ piban gajaḥ \'dvipaḥ\' ityākhyāṁ bhajate ||',
        padaccheda: {
          dev: 'गजः प्रथमम् शुण्डया जलम् आदाय पश्चात् तत् मुखे निषिञ्चति एवम् द्वाभ्याम् अवयवाभ्याम् जलम् पिबन् गजः द्विपः इति आख्याम् भजते',
          iast: 'gajaḥ prathamam śuṇḍayā jalam ādāya paścāt tat mukhe niṣiñcati evam dvābhyām avayavābhyām jalam piban gajaḥ dvipaḥ iti ākhyām bhajate',
        },
        anvaya: {
          dev: 'गजः प्रथमं शुण्डया जलम् आदाय, पश्चात् तत् मुखे निषिञ्चति । एवं द्वाभ्याम् अवयवाभ्यां जलं पिबन् गजः «द्विपः» इति आख्यां भजते ।',
          iast: 'gajaḥ prathamaṁ śuṇḍayā jalam ādāya, paścāt tat mukhe niṣiñcati | evaṁ dvābhyām avayavābhyāṁ jalaṁ piban gajaḥ "dvipaḥ" iti ākhyāṁ bhajate |',
        },
        literal_meaning: {
          en: 'First taking up water with its trunk, the elephant then pours it into its mouth. Thus drinking water with two organs (trunk and mouth), the elephant earns the name "Dvipa" (twice-drinker).',
          dev: 'गजः आदौ शुण्डया उदकं गृहीत्वा अनन्तरं तत् वदने सिञ्चति । अनेन प्रकारेण द्वाभ्याम् अङ्गाभ्याम् उदकं पिबन् गजः «द्विपः» इति नाम लभते ।',
          hi: 'हाथी पहले सूँड़ से जल लेकर फिर उसे मुँह में डालता है । इस प्रकार दो अंगों से जल पीने के कारण हाथी «द्विप» नाम पाता है ।',
          kn: 'ಆನೆಯು ಮೊದಲು ಸೊಂಡಿಲಿನಿಂದ ನೀರನ್ನು ತೆಗೆದುಕೊಂಡು ಅನಂತರ ಅದನ್ನು ಬಾಯಿಗೆ ಸುರಿದುಕೊಳ್ಳುತ್ತದೆ. ಹೀಗೆ ಎರಡು ಅಂಗಗಳಿಂದ ನೀರು ಕುಡಿಯುವುದರಿಂದ ಆನೆಗೆ «ದ್ವಿಪಃ» ಎಂಬ ಹೆಸರು ಬಂದಿದೆ.',
        },
        words: [
          { dev: 'आदाय', iast: 'ādāya', category: 'avyaya', upasarga: 'आ', stem_or_dhatu: { en: 'दा + ल्यप् — having taken', kn: 'ಆ + ದಾ + ಲ್ಯಪ್ — ತೆಗೆದುಕೊಂಡು' }, pratyaya: { en: 'ल्यप्', kn: 'ಲ್ಯಪ್' }, artha: { en: 'having taken / drawn up', dev: 'गृहीत्वा', hi: 'लेकर', kn: 'ತೆಗೆದುಕೊಂಡು' }, context: { en: 'Note Upasarga reversal: दा = "give", आ + दा = "take"!', kn: 'ದಾ = ಕೊಡು; ಆ + ದಾ = ತೆಗೆದುಕೊ!' } },
          { dev: 'निषिञ्चति', iast: 'niṣiñcati', category: 'tinganta', upasarga: 'नि', stem_or_dhatu: { en: 'सिच् (6U) — to pour / sprinkle in', kn: 'ನಿ + ಸಿಚ್ (೬ಉ) — ಸುರಿ' }, gana: { en: '6th (Tudādi)', kn: '೬ನೇ (ತುದಾದಿ)' }, lakara: { en: 'लट् (Present)', kn: 'ಲಟ್ (ವರ್ತಮಾನಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'एकवचनम् (Sg)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'pours in / squirts in', dev: 'प्रक्षिपति', hi: 'डालता है / उँड़ेलता है', kn: 'ಸುರಿದುಕೊಳ್ಳುತ್ತದೆ' }, context: { en: 'नि + सिञ्चति → निषिञ्चति (Ṣatva rule: स् → ष् after इ)!', kn: 'ನಿ + ಸಿಂಚತಿ = ನಿಷಿಂಚತಿ (ಷತ್ವ ನಿಯಮ).' } },
          { dev: 'द्वाभ्याम्', iast: 'dvābhyām', category: 'subanta', stem_or_dhatu: { en: 'द्वि — two', kn: 'ದ್ವಿ — ಎರಡು' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'तृतीया (3rd · Inst)', vacana: 'द्विवचनम् (Du)', artha: { en: 'with two', dev: 'द्वाभ्याम्', hi: 'दो (अंगों से)', kn: 'ಎರಡು' }, context: { en: 'Agrees in 3rd Dual with अवयवाभ्याम्.', kn: 'ಅವಯವಾಭ್ಯಾಮ್ ದ್ವಿವಚನ ವಿಶೇಷಣ.' } },
          { dev: 'पिबन्', iast: 'piban', category: 'subanta', subcategory: { en: 'Present Participle (Śatṛ)', kn: 'ವರ್ತಮಾನ ಕೃದಂತ (ಶತೃ)' }, stem_or_dhatu: { en: 'पा (1P) + शतृ — drinking', kn: 'ಪಾ + ಶತೃ — ಕುಡಿಯುತ್ತಾ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', pratyaya: { en: 'शतृ', kn: 'ಶತೃ' }, artha: { en: 'drinking', dev: 'पानं कुर्वन्', hi: 'पीते हुए', kn: 'ಕುಡಿಯುತ್ತಿರುವ' }, context: { en: 'पा substitutes पिब् in present system (पिबति → पिबन्).', kn: 'ಪಾ ಧಾತುವಿಗೆ ಪಿಬ್ ಆದೇಶ.' } },
          { dev: 'द्विपः', iast: 'dvipaḥ', category: 'subanta', stem_or_dhatu: { en: 'द्विप (m.) — elephant (lit. drinking twice)', kn: 'ದ್ವಿಪ (ಪುಂ.) — ಆನೆ (ಎರಡು ಬಗೆಯಲ್ಲಿ ಕುಡಿಯುವುದು)' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'एकवचनम् (Sg)', samasa_ref: 'द्विपः', artha: { en: 'Dvipa ("twice-drinker" — elephant)', dev: 'द्वाभ्यां पिबतीति द्विपः', hi: 'द्विप (हाथी)', kn: 'ದ್ವಿಪ (ಆನೆ)' }, context: { en: 'Upapada Tatpuruṣa: द्वाभ्यां पिबति इति द्विपः (also अनेकपः!).', kn: 'ಉಪಪದ ತತ್ಪುರುಷ ಸಮಾಸ.' } },
          { dev: 'भजते', iast: 'bhajate', category: 'tinganta', stem_or_dhatu: { en: 'भज् (1U) — to attain / obtain / bear (a name)', kn: 'ಭಜ್ (೧ಉ) — ಪಡೆಯು / ಹೊಂದು' }, gana: { en: '1st (Bhvādi)', kn: '೧ನೇ (ಭ್ವಾದಿ)' }, lakara: { en: 'लट् (Present)', kn: 'ಲಟ್ (ವರ್ತಮಾನಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'एकवचनम् (Sg)', pada: 'आत्मनेपदम् (Ātmanepada)', prayoga: 'कर्तरि (Active)', artha: { en: 'obtains / bears (the title)', dev: 'लभते', hi: 'पाता है', kn: 'ಪಡೆಯುತ್ತದೆ' }, context: { en: 'आख्यां भजते = acquires the designation.', kn: 'ಆಖ್ಯಾಂ ಭಜತೇ = ಹೆಸರನ್ನು ಪಡೆಯುತ್ತದೆ.' } },
        ],
        sandhis: [
          { joined_dev: 'तन्मुखे', joined_iast: 'tan mukhe', split_dev: 'तत् + मुखे', split_iast: 'tat + mukhe', group: 'व्यञ्जनसन्धिः (Consonant)', type: { en: 'Anunāsika Sandhi (त् + म् → न्म्)', kn: 'ಅನುನಾಸಿಕ ಸಂಧಿ' }, sutra: { en: 'यरोऽनुनासिकेऽनुनासिको वा (8.4.45)', kn: 'ಯರೋಽನುನಾಸಿಕೇಽನುನಾಸಿಕೋ ವಾ' }, rule: { en: 'त् before nasal म् becomes dental nasal न्.', kn: 'ಮ್ ಮುಂದೆ ತ್ ನ್ ಆಗುತ್ತದೆ.' } },
          { joined_dev: 'इत्याख्याम्', joined_iast: 'ityākhyām', split_dev: 'इति + आख्याम्', split_iast: 'iti + ākhyām', group: 'स्वरसन्धिः (Vowel)', type: { en: 'Yaṇ Sandhi (इ + आ → या)', kn: 'ಯಣ್ ಸ್ವರಸಂಧಿ' }, sutra: { en: 'इको यणचि (6.1.77)', kn: 'ಇಕೋ ಯಣಚಿ' }, rule: { en: 'इ + आ → या.', kn: 'ಇ + ಆ → ಯಾ.' } },
        ],
        samasas: [
          { compound_dev: 'द्विपः', compound_iast: 'dvipaḥ', vigraha_dev: 'द्वाभ्यां पिबति इति', vigraha_iast: 'dvābhyāṁ pibati iti', type: { en: 'Upapada Tatpuruṣa', kn: 'ಉಪಪದ ತತ್ಪುರುಷ' }, meaning: { en: 'one that drinks with two organs (trunk & mouth)', kn: 'ಎರಡು ಅಂಗಗಳಿಂದ ನೀರು ಕುಡಿಯುವ ಪ್ರಾಣಿ (ಆನೆ)' } },
        ],
        highlights: [
          { en: 'Classic Nirukta (etymology): द्वाभ्याम् अवयवाभ्यां जलं पिबन् → द्विपः ("the twice-drinker")!', kn: 'ಸುಂದರ ವ್ಯುತ್ಪತ್ತಿ: ದ್ವಾಭ್ಯಾಮ್ ಅವಯವಾಭ್ಯಾಂ ಜಲಂ ಪಿಬನ್ → ದ್ವಿಪಃ!' },
        ],
      },
      {
        key: '18.6',
        para: 4,
        dev: 'गजानां दृढौ तीक्ष्णौ च द्वौ दन्तौ स्तः । तस्मात् ते ‘दन्तिनः’, ‘दन्तावलाः’, ‘द्विरदाः’ इति कथ्यन्ते । शिल्पिनः करिणां दन्तैः रम्याणि महार्घाणि वस्तूनि निर्मान्ति । करेणूनां दन्तौ न स्तः ॥',
        iast: 'gajānāṁ dṛḍhau tīkṣṇau ca dvau dantau staḥ | tasmāt te \'dantinaḥ\', \'dantāvalāḥ\', \'dviradāḥ\' iti kathyante | śilpinaḥ kariṇāṁ dantaiḥ ramyāṇi mahārghāṇi vastūni nirmānti | kareṇūnāṁ dantau na staḥ ||',
        padaccheda: {
          dev: 'गजानाम् दृढौ तीक्ष्णौ च द्वौ दन्तौ स्तः तस्मात् ते दन्तिनः दन्तावलाः द्विरदाः इति कथ्यन्ते शिल्पिनः करिणाम् दन्तैः रम्याणि महार्घाणि वस्तूनि निर्मान्ति करेणूनाम् दन्तौ न स्तः',
          iast: 'gajānām dṛḍhau tīkṣṇau ca dvau dantau staḥ tasmāt te dantinaḥ dantāvalāḥ dviradāḥ iti kathyante śilpinaḥ kariṇām dantaiḥ ramyāṇi mahārghāṇi vastūni nirmānti kareṇūnām dantau na staḥ',
        },
        anvaya: {
          dev: 'गजानां दृढौ तीक्ष्णौ च द्वौ दन्तौ स्तः । तस्मात् ते «दन्तिनः», «दन्तावलाः», «द्विरदाः» इति कथ्यन्ते । शिल्पिनः करिणां दन्तैः रम्याणि महार्घाणि वस्तूनि निर्मान्ति । करेणूनां दन्तौ न स्तः ।',
          iast: 'gajānāṁ dṛḍhau tīkṣṇau ca dvau dantau staḥ | tasmāt te "dantinaḥ", "dantāvalāḥ", "dviradāḥ" iti kathyante | śilpinaḥ kariṇāṁ dantaiḥ ramyāṇi mahārghāṇi vastūni nirmānti | kareṇūnāṁ dantau na staḥ |',
        },
        literal_meaning: {
          en: 'Elephants have two strong and sharp tusks. Therefore they are called "Dantinaḥ", "Dantāvalāḥ", and "Dviradāḥ" (two-tusked). Artisans fashion lovely and costly articles from elephants\' tusks. Female elephants do not have tusks.',
          dev: 'गजानां सुदृढौ निशितौ द्वौ दन्तौ विद्येते । अतः ते «दन्तिनः» «दन्तावलाः» «द्विरदाः» इति उच्यन्ते । कारवः गजदन्तैः सुन्दराणि बहुमूल्यानि वस्तूनि रचयन्ति । हस्तिनीनां दन्तौ न भवतः ।',
          hi: 'हाथियों के दो मज़बूत और तीखे दाँत (दंत) होते हैं । इसलिए वे «दन्ती», «दन्तावल» और «द्विरद» कहलाते हैं । शिल्पी हाथीदाँत से सुंदर और बहुमूल्य वस्तुएँ बनाते हैं । हथिनियों (करेणुओं) के दोनों बाहरी दाँत नहीं होते ।',
          kn: 'ಆನೆಗಳಿಗೆ ಗಟ್ಟಿಯಾದ ಮತ್ತು ಚೂಪಾದ ಎರಡು ದಂತಗಳಿವೆ. ಆದ್ದರಿಂದ ಅವುಗಳನ್ನು «ದಂತಿನಃ», «ದಂತಾವಲಾಃ», «ದ್ವಿರದಾಃ» ಎಂದು ಕರೆಯುತ್ತಾರೆ. ಶಿಲ್ಪಿಗಳು ಆನೆದಂತಗಳಿಂದ ಸುಂದರವಾದ ಮತ್ತು ಬೆಲೆಬಾಳುವ ವಸ್ತುಗಳನ್ನು ತಯಾರಿಸುತ್ತಾರೆ. ಹೆಣ್ಣಾನೆಗಳಿಗೆ (ಕರೇಣುಗಳಿಗೆ) ದಂತಗಳಿರುವುದಿಲ್ಲ.',
        },
        words: [
          { dev: 'स्तः', iast: 'staḥ', category: 'tinganta', stem_or_dhatu: { en: 'अस् (2P) — to be', kn: 'ಅಸ್ (೨ಪ) — ಇರು' }, gana: { en: '2nd (Adādi)', kn: '೨ನೇ (ಅದಾದಿ)' }, lakara: { en: 'लट् (Present)', kn: 'ಲಟ್ (ವರ್ತಮಾನಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'द्विवचनम् (Du)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'are (two)', dev: 'विद्येते', hi: 'हैं (दो)', kn: 'ಇವೆ (ಎರಡು)' }, context: { en: 'अस्ति (sg), स्तः (du), सन्ति (pl) — matching द्वौ दन्तौ.', kn: 'ದ್ವೌ ದಂತೌ ದ್ವಿವಚನಕ್ಕೆ ಹೊಂದುವ «ಸ್ತಃ».' } },
          { dev: 'द्विरदाः', iast: 'dviradāḥ', category: 'subanta', stem_or_dhatu: { en: 'द्विरद (m.) — elephant (having two tusks)', kn: 'ದ್ವಿರದ (ಪುಂ.) — ಆನೆ (ಎರಡು ದಂತವುಳ್ಳದ್ದು)' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'बहुवचनम् (Pl)', samasa_ref: 'द्विरदाः', artha: { en: 'two-tusked elephants', dev: 'द्वौ रदौ येषां ते', hi: 'द्विरद (हाथी)', kn: 'ದ್ವಿರದಗಳು (ಆನೆಗಳು)' }, context: { en: 'Bahuvrīhi: द्वौ रदौ (दन्तौ) येषां ते.', kn: 'ಬಹುವ್ರೀಹಿ: ದ್ವೌ ರದೌ ಯೇಷಾಂ ತೇ.' } },
          { dev: 'शिल्पिनः', iast: 'śilpinaḥ', category: 'subanta', stem_or_dhatu: { en: 'शिल्पिन् (m.) — artisan / craftsman', kn: 'ಶಿಲ್ಪಿನ್ (ಪುಂ.) — ಶಿಲ್ಪಿ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'बहुवचनम् (Pl)', karaka: { en: 'Kartṛ (Subject of निर्मान्ति)', kn: 'ಕರ್ತೃ' }, artha: { en: 'artisans / craftsmen', dev: 'कारवः', hi: 'शिल्पी / कारीगर', kn: 'ಶಿಲ್ಪಿಗಳು' }, context: { en: 'इन्-stem masculine nominative plural (शिल्पी, शिल्पिनौ, शिल्पिनः).', kn: 'ಇನ್-ಅಂತ ಪ್ರಥಮಾ ಬಹುವಚನ.' } },
          { dev: 'महार्घाणि', iast: 'mahārghāṇi', category: 'subanta', stem_or_dhatu: { en: 'महार्घ (a.) — precious / high-priced', kn: 'ಮಹಾರ್ಘ (ವಿ.) — ಬೆಲೆಬಾಳುವ' }, linga: 'नपुंसकलिङ्गम् (Neut)', vibhakti: 'द्वितीया (2nd · Acc)', vacana: 'बहुवचनम् (Pl)', samasa_ref: 'महार्घाणि', artha: { en: 'precious / costly', dev: 'बहुमूल्यानि', hi: 'बहुमूल्य', kn: 'ಬೆಲೆಬಾಳುವ' }, context: { en: 'महत् + अर्घः (price) → महार्घ (Bahuvrīhi). Agrees with neuter plural वस्तूनि.', kn: 'ಮಹಾನ್ ಅರ್ಘಃ ಯೇಷಾಂ ತಾನಿ (ಬಹುವ್ರೀಹಿ).' } },
          { dev: 'निर्मान्ति', iast: 'nirmānti', category: 'tinganta', upasarga: 'निर्', stem_or_dhatu: { en: 'मा (2P) — to fashion / craft / create', kn: 'ನಿರ್ + ಮಾ (೨ಪ) — ನಿರ್ಮಿಸು' }, gana: { en: '2nd (Adādi)', kn: '೨ನೇ (ಅದಾದಿ)' }, lakara: { en: 'लट् (Present)', kn: 'ಲಟ್ (ವರ್ತಮಾನಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'बहुवचनम् (Pl)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'fashion / create / craft', dev: 'रचयन्ति', hi: 'बनाते हैं / निर्माण करते हैं', kn: 'ನಿರ್ಮಿಸುತ್ತಾರೆ' }, context: { en: '2nd-class root मा: निर्माति, निर्मातः, निर्मान्ति.', kn: 'ಅದಾದಿ ಗಣದ ಮಾ ಧಾತು (ನಿರ್ಮಾತಿ → ನಿರ್ಮಾಂತಿ).' } },
          { dev: 'करेणूनाम्', iast: 'kareṇūnām', category: 'subanta', stem_or_dhatu: { en: 'करेणु (f.) — female elephant', kn: 'ಕರೇಣು (ಸ್ತ್ರೀ.) — ಹೆಣ್ಣಾನೆ' }, linga: 'स्त्रीलिङ्गम् (Fem)', vibhakti: 'षष्ठी (6th · Gen)', vacana: 'बहुवचनम् (Pl)', artha: { en: 'of female elephants', dev: 'हस्तिनीनाम्', hi: 'हथिनियों के', kn: 'ಹೆಣ್ಣಾನೆಗಳಿಗೆ' }, context: { en: 'u-stem genitive plural lengthens final vowel before नाम् (करेणु → करेणूनाम्).', kn: 'ಉಕಾರಾಂತ ಷಷ್ಠೀ ಬಹುವಚನದಲ್ಲಿ ದೀರ್ಘ (ಕರೇಣೂನಾಮ್).' } },
        ],
        sandhis: [],
        samasas: [
          { compound_dev: 'द्विरदाः', compound_iast: 'dviradāḥ', vigraha_dev: 'द्वौ रदौ (दन्तौ) येषां ते', vigraha_iast: 'dvau radau yeṣāṁ te', type: { en: 'Bahuvrīhi', kn: 'ಬಹುವ್ರೀಹಿ ಸಮಾಸ' }, meaning: { en: 'those having two tusks (elephants)', kn: 'ಎರಡು ದಂತವುಳ್ಳವು (ಆನೆಗಳು)' } },
          { compound_dev: 'महार्घाणि', compound_iast: 'mahārghāṇi', vigraha_dev: 'महान् अर्घः (मूल्यम्) येषां तानि', vigraha_iast: 'mahān arghaḥ yeṣāṁ tāni', type: { en: 'Bahuvrīhi', kn: 'ಬಹುವ್ರೀಹಿ ಸಮಾಸ' }, meaning: { en: 'very costly / precious', kn: 'ಬಹುಬೆಲೆಯುಳ್ಳವು' } },
        ],
        highlights: [
          { en: 'Learn 6 of the 12 Amarakośa names of the elephant straight from the text: हस्ती, करी, द्विपः, दन्ती, दन्तावलः, द्विरदः!', kn: 'ಪಾಠದಲ್ಲೇ ಆನೆಯ ೬ ಅಮರಕೋಶ ಹೆಸರುಗಳ ವ್ಯುತ್ಪತ್ತಿ: ಹಸ್ತೀ, ಕರೀ, ದ್ವಿಪಃ, ದಂತೀ, ದಂತಾವಲಃ, ದ್ವಿರದಃ!' },
        ],
      },
      {
        key: '18.7',
        para: 5,
        dev: 'यद्यपि गजा वन्या जन्तवः, तथापि ते जनैः कौशलेन गृह्यन्ते, शिक्ष्यन्ते च । साधु शिक्ष्यमाणास्ते जनैः कर्तुमशक्यानि कर्माणि कुर्वन्ति । गुरुतराणि दारूणि कर्षन्ति । शिक्षिता अपि गजास्तदा तदा मदेनोन्माद्यन्ति । तदा तान् आधोरणाः निशितेनाङ्कुशेन नियन्त्रयन्ति ॥',
        iast: 'yadyapi gajā vanyā jantavaḥ, tathāpi te janaiḥ kauśalena gṛhyante, śikṣyante ca | sādhu śikṣyamāṇās te janaiḥ kartum aśakyāni karmāṇi kurvanti | gurutarāṇi dārūṇi karṣanti | śikṣitā api gajās tadā tadā madenonmādyanti | tadā tān ādhoraṇāḥ niśitenāṅkuśena niyantrayanti ||',
        padaccheda: {
          dev: 'यद्यपि गजाः वन्याः जन्तवः तथापि ते जनैः कौशलेन गृह्यन्ते शिक्ष्यन्ते च साधु शिक्ष्यमाणाः ते जनैः कर्तुम् अशक्यानि कर्माणि कुर्वन्ति गुरुतराणि दारूणि कर्षन्ति शिक्षिताः अपि गजाः तदा तदा मदेन उन्माद्यन्ति तदा तान् आधोरणाः निशितेन अङ्कुशेन नियन्त्रयन्ति',
          iast: 'yadyapi gajāḥ vanyāḥ jantavaḥ tathāpi te janaiḥ kauśalena gṛhyante śikṣyante ca sādhu śikṣyamāṇāḥ te janaiḥ kartum aśakyāni karmāṇi kurvanti gurutarāṇi dārūṇi karṣanti śikṣitāḥ api gajāḥ tadā tadā madena unmādyanti tadā tān ādhoraṇāḥ niśitena aṅkuśena niyantrayanti',
        },
        anvaya: {
          dev: 'यद्यपि गजाः वन्याः जन्तवः [सन्ति], तथापि ते जनैः कौशलेन गृह्यन्ते, शिक्ष्यन्ते च । साधु शिक्ष्यमाणाः ते जनैः कर्तुम् अशक्यानि कर्माणि कुर्वन्ति । [ते] गुरुतराणि दारूणि कर्षन्ति । शिक्षिताः अपि गजाः तदा तदा मदेन उन्माद्यन्ति । तदा आधोरणाः तान् निशितेन अङ्कुशेन नियन्त्रयन्ति ।',
          iast: 'yadyapi gajāḥ vanyāḥ jantavaḥ [santi], tathāpi te janaiḥ kauśalena gṛhyante, śikṣyante ca | sādhu śikṣyamāṇāḥ te janaiḥ kartum aśakyāni karmāṇi kurvanti | [te] gurutarāṇi dārūṇi karṣanti | śikṣitāḥ api gajāḥ tadā tadā madena unmādyanti | tadā ādhoraṇāḥ tān niśitena aṅkuśena niyantrayanti |',
        },
        literal_meaning: {
          en: 'Although elephants are wild creatures, yet they are skillfully captured and trained by people. Properly trained, they perform tasks impossible for humans to do. They haul very heavy logs of timber. Even trained elephants occasionally grow frenzied with musth (mada). Then the mahouts restrain them with a sharpened goad (aṅkuśa).',
          dev: 'यद्यपि गजाः अरण्यवासिनः प्राणिनः सन्ति, तथापि ते मानवैः नैपुण्येन बध्यन्ते पाठयन्ते च । सम्यक् प्रशिक्ष्यमाणाः ते मनुष्यैः असाध्यानि कार्याणि साधयन्ति । अतिभारवन्ति काष्ठानि वहन्ति । विनीताः अपि गजाः कदाचित् मदेन उन्मत्ताः भवन्ति । तस्मिन् समये हस्तिपकाः तान् तीक्ष्णेन अङ्कुशेन वशयन्ति ।',
          hi: 'यद्यपि हाथी जंगली जीव हैं, फिर भी लोग उन्हें कौशल से पकड़ते और प्रशिक्षित करते हैं । अच्छी तरह प्रशिक्षित होने पर वे मनुष्यों के लिए असंभव कार्य कर दिखाते हैं । वे अत्यंत भारी लकड़ी के लट्ठे खींचते हैं । शिक्षित होने पर भी हाथी कभी-कभी मद से उन्मत्त हो जाते हैं । तब महावत उन्हें तेज़ अंकुश से नियंत्रित करते हैं ।',
          kn: 'ಆನೆಗಳು ಕಾಡುಪ್ರಾಣಿಗಳಾಗಿದ್ದರೂ ಜನರು ಕೌಶಲ್ಯದಿಂದ ಅವುಗಳನ್ನು ಹಿಡಿದು ತರಬೇತಿ ನೀಡುತ್ತಾರೆ. ಚೆನ್ನಾಗಿ ತರಬೇತಿ ಪಡೆದ ಅವು ಮನುಷ್ಯರಿಂದ ಮಾಡಲು ಅಸಾಧ್ಯವಾದ ಕೆಲಸಗಳನ್ನು ಮಾಡುತ್ತವೆ. ಅತ್ಯಂತ ಭಾರವಾದ ಮರದ ದಿಮ್ಮಿಗಳನ್ನು ಎಳೆಯುತ್ತವೆ. ಪಳಗಿಸಿದ ಆನೆಗಳೂ ಆಗಾಗ ಮದದಿಂದ ಉನ್ಮತ್ತವಾಗುತ್ತವೆ. ಆಗ ಮಾವುತರು ಹರಿತವಾದ ಅಂಕುಶದಿಂದ ಅವುಗಳನ್ನು ನಿಯಂತ್ರಿಸುತ್ತಾರೆ.',
        },
        words: [
          { dev: 'गृह्यन्ते', iast: 'gṛhyante', category: 'tinganta', stem_or_dhatu: { en: 'ग्रह् (9U) + यक् — to be captured', kn: 'ಗ್ರಹ್ + ಯಕ್ — ಹಿಡಿಯಲ್ಪಡುತ್ತವೆ' }, gana: { en: '9th Passive', kn: 'ಕರ್ಮಣಿ' }, lakara: { en: 'लट् (Present Passive)', kn: 'ಲಟ್ (ಕರ್ಮಣಿ ವರ್ತಮಾನ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'बहुवचनम् (Pl)', pada: 'आत्मनेपदम् (Ātmanepada)', prayoga: 'कर्मणि (Passive)', artha: { en: 'are captured / caught', dev: 'बध्यन्ते', hi: 'पकड़े जाते हैं', kn: 'ಹಿಡಿಯಲ್ಪಡುತ್ತವೆ' }, context: { en: 'Passive plural matching ते (गजाः), with agent जनैः in 3rd case.', kn: 'ಜನೈಃ ಕರ್ತೃವಿನೊಡನೆ ಕರ್ಮಣಿ ಬಹುವಚನ.' } },
          { dev: 'अशक्यानि', iast: 'aśakyāni', category: 'subanta', stem_or_dhatu: { en: 'अशक्य (a.) — impossible', kn: 'ಅಶಕ್ಯ (ವಿ.) — ಅಸಾಧ್ಯವಾದ' }, linga: 'नपुंसकलिङ्गम् (Neut)', vibhakti: 'द्वितीया (2nd · Acc)', vacana: 'बहुवचनम् (Pl)', samasa_ref: 'अशक्यानि', artha: { en: 'impossible (to do)', dev: 'असाध्यानि', hi: 'असंभव', kn: 'ಅಸಾಧ್ಯವಾದ' }, context: { en: 'Nañ-Tatpuruṣa agreeing with कर्माणि, taking infinitive कर्तुम्.', kn: 'ನಞ್-ತತ್ಪುರುಷ; ಕರ್ತುಮ್ ತುಮುನ್ನಂತದೊಡನೆ.' } },
          { dev: 'गुरुतराणि', iast: 'gurutarāṇi', category: 'subanta', stem_or_dhatu: { en: 'गुरुतर (a.) ← गुरु + तरप् — very heavy', kn: 'ಗುರುತರ (ವಿ.) — ಅತ್ಯಂತ ಭಾರವಾದ' }, linga: 'नपुंसकलिङ्गम् (Neut)', vibhakti: 'द्वितीया (2nd · Acc)', vacana: 'बहुवचनम् (Pl)', pratyaya: { en: 'तरप्', kn: 'ತರಪ್' }, artha: { en: 'very heavy', dev: 'अतिभारवन्ति', hi: 'बहुत भारी', kn: 'ಅತ್ಯಂತ ಭಾರವಾದ' }, context: { en: 'Compare regular तरप् (गुरुतर) with irregular ईयसुन् (गरीयान्) in Grammar Note (4)!', kn: 'ಗುರುತರ (ತರಪ್) ಮತ್ತು ಗರೀಯಾನ್ (ಈಯಸುನ್) ಹೋಲಿಸಿ!' } },
          { dev: 'दारूणि', iast: 'dārūṇi', category: 'subanta', stem_or_dhatu: { en: 'दारु (n.) — timber / log of wood', kn: 'ದಾರು (ನಪುಂ.) — ಮರದ ದಿಮ್ಮಿ' }, linga: 'नपुंसकलिङ्गम् (Neut)', vibhakti: 'द्वितीया (2nd · Acc)', vacana: 'बहुवचनम् (Pl)', artha: { en: 'logs of timber', dev: 'काष्ठानि', hi: 'लकड़ी के लट्ठे', kn: 'ಮರದ ದಿಮ್ಮಿಗಳನ್ನು' }, context: { en: 'Neuter u-stem plural (दारु → दारूणि, with णत्व after र्).', kn: 'ಉಕಾರಾಂತ ನಪುಂಸಕಲಿಂಗ ಬಹುವಚನ.' } },
          { dev: 'कर्षन्ति', iast: 'karṣanti', category: 'tinganta', stem_or_dhatu: { en: 'कृष् (1P/6U) — to drag / haul', kn: 'ಕೃಷ್ — ಎಳೆ' }, gana: { en: '1st (Bhvādi)', kn: '೧ನೇ (ಭ್ವಾದಿ)' }, lakara: { en: 'लट् (Present)', kn: 'ಲಟ್ (ವರ್ತಮಾನಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'बहुवचनम् (Pl)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'drag / haul', dev: 'आकर्षन्ति', hi: 'खींचते हैं', kn: 'ಎಳೆಯುತ್ತವೆ' }, context: { en: '3rd Pl active.', kn: 'ಪ್ರಥಮ ಪುರುಷ ಬಹುವಚನ.' } },
          { dev: 'उन्माद्यन्ति', iast: 'unmādyanti', category: 'tinganta', upasarga: 'उद्', stem_or_dhatu: { en: 'मद् (4P) — to become frenzied / intoxicated', kn: 'ಉದ್ + ಮದ್ (೪ಪ) — ಉನ್ಮತ್ತವಾಗು' }, gana: { en: '4th (Divādi)', kn: '೪ನೇ (ದಿವಾದಿ)' }, lakara: { en: 'लट् (Present)', kn: 'ಲಟ್ (ವರ್ತಮಾನಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'बहुवचनम् (Pl)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'grow frenzied / run amok', dev: 'उन्मत्ताः भवन्ति', hi: 'उन्मत्त हो जाते हैं', kn: 'ಉನ್ಮತ್ತವಾಗುತ್ತವೆ' }, context: { en: '4th-class मद् lengthens अ → आ (माद्यति). मदेन + उन्माद्यन्ति = मदेनोन्माद्यन्ति (Guṇa).', kn: 'ದಿವಾದಿ ಮದ್ → ಮಾದ್ಯತಿ; ಮದೇನ + ಉನ್ಮಾದ್ಯಂತಿ = ಮದೇನೋನ್ಮಾದ್ಯಂತಿ.' } },
          { dev: 'आधोरणाः', iast: 'ādhoraṇāḥ', category: 'subanta', stem_or_dhatu: { en: 'आधोरण (m.) — elephant-driver / mahout', kn: 'ಆಧೋರಣ (ಪುಂ.) — ಮಾವುತ' }, linga: 'पुंलिङ्गम् (Masc)', vibhakti: 'प्रथमा (1st · Nom)', vacana: 'बहुवचनम् (Pl)', karaka: { en: 'Kartṛ (Subject of नियन्त्रयन्ति)', kn: 'ಕರ್ತೃ' }, artha: { en: 'mahouts / elephant-drivers', dev: 'हस्तिपकाः / निषादिनः', hi: 'महावत', kn: 'ಮಾವುತರು' }, context: { en: 'See the 4 Amarakośa synonyms for आधोरणः at the end of this lesson!', kn: 'ಪಾಠದ ಕೊನೆಯಲ್ಲಿ ಆಧೋರಣಃ ಪದದ ೪ ಪರ್ಯಾಯಪದಗಳನ್ನು ನೋಡಿ!' } },
          { dev: 'नियन्त्रयन्ति', iast: 'niyantrayanti', category: 'tinganta', upasarga: 'नि', stem_or_dhatu: { en: 'यन्त्र् (10U) — to control / restrain', kn: 'ನಿ + ಯಂತ್ರ್ (೧೦ಉ) — ನಿಯಂತ್ರಿಸು' }, gana: { en: '10th (Curādi)', kn: '೧೦ನೇ (ಚುರಾದಿ)' }, lakara: { en: 'लट् (Present)', kn: 'ಲಟ್ (ವರ್ತಮಾನಕಾಲ)' }, purusha: 'प्रथमपुरुषः (3rd)', vacana: 'बहुवचनम् (Pl)', pada: 'परस्मैपदम् (Parasmaipada)', prayoga: 'कर्तरि (Active)', artha: { en: 'control / restrain', dev: 'वशयन्ति', hi: 'नियंत्रित करते हैं', kn: 'ನಿಯಂತ್ರಿಸುತ್ತಾರೆ' }, context: { en: 'With instrumental निशितेनाङ्कुशेन ("with a sharp goad").', kn: 'ನಿಶಿತೇನಾಂಕುಶೇನ ತೃತೀಯಾ ಕರಣದೊಡನೆ.' } },
        ],
        sandhis: [
          { joined_dev: 'मदेनोन्माद्यन्ति', joined_iast: 'madenonmādyanti', split_dev: 'मदेन + उन्माद्यन्ति', split_iast: 'madena + unmādyanti', group: 'स्वरसन्धिः (Vowel)', type: { en: 'Guṇa Sandhi (अ + उ → ओ)', kn: 'ಗುಣ ಸ್ವರಸಂಧಿ' }, sutra: { en: 'आद्गुणः (6.1.87)', kn: 'ಆದ್ಗುಣಃ' }, rule: { en: 'अ + उ → ओ.', kn: 'ಅ + ಉ → ಓ.' } },
          { joined_dev: 'निशितेनाङ्कुशेन', joined_iast: 'niśitenāṅkuśena', split_dev: 'निशितेन + अङ्कुशेन', split_iast: 'niśitena + aṅkuśena', group: 'स्वरसन्धिः (Vowel)', type: { en: 'Savarṇa-dīrgha Sandhi (अ + अ → आ)', kn: 'ಸವರ್ಣದೀರ್ಘ ಸಂಧಿ' }, sutra: { en: 'अकः सवर्णे दीर्घः (6.1.101)', kn: 'ಅಕಃ ಸವರ್ಣೇ ದೀರ್ಘಃ' }, rule: { en: 'अ + अ → आ.', kn: 'ಅ + ಅ → ಆ.' } },
        ],
        samasas: [
          { compound_dev: 'अशक्यानि', compound_iast: 'aśakyāni', vigraha_dev: 'न शक्यानि', vigraha_iast: 'na śakyāni', type: { en: 'Nañ-Tatpuruṣa', kn: 'ನಞ್-ತತ್ಪುರುಷ' }, meaning: { en: 'impossible', kn: 'ಅಸಾಧ್ಯವಾದ' } },
        ],
        highlights: [
          { en: 'यद्यपि … तथापि ("although … yet") is the standard Sanskrit concessive pair!', kn: '«ಯದ್ಯಪಿ ... ತಥಾಪಿ» («ಆಗಿದ್ದರೂ ... ಆದರೂ») ಸಂಸ್ಕೃತದ ಪ್ರಮುಖ ಯುಗ್ಮ ಅವ್ಯಯ!' },
        ],
      },
    ],
    questions: [
      { q: '१. गजस्य पादाः कीदृशाः ?', a: 'गजस्य पादाः स्तम्भा इव स्थूलाः ।', en: 'What are the elephant\'s legs like? — Thick like pillars.' },
      { q: '२. कर्णौ कीदृशौ ?', a: 'गजस्य कर्णौ शूर्पाविव विशालौ ।', en: 'What are its ears like? — Broad like winnowing baskets.' },
      { q: '३. नेत्रे कीदृशे ?', a: 'गजस्य नेत्रे अत्यल्पे ।', en: 'What are its eyes like? — Exceedingly small.' },
      { q: '४. नेत्रयोः शक्तिः कीदृशी ?', a: 'अत्यल्पे अपि गजस्य नेत्रे अल्पान्यपि वस्तूनि भूमौ स्थितां सूचिकामपि द्रष्टुं शक्नुतः ।', en: 'How keen is the power of its eyes? — It can spot even tiny things and a needle on the ground.' },
      { q: '५. गजस्य शुण्डा हस्तः ‘करः’ इति व्यपदिश्यते, तत्र कारणं किम् ?', a: 'वयं हस्तेन यत् कर्म कुर्मः तत् गजः शुण्डया करोति — अत एव गजस्य शुण्डा «हस्तः» «करः» इति च व्यपदिश्यते ।', en: 'Why is the trunk called "hasta" and "kara"? — Because the elephant does with its trunk whatever we do with our hand.' },
      { q: '६. गजः ‘करी’ इति ‘द्विपः’ इति ‘दन्ती’ इति च कुतोऽभिधीयते ?', a: 'करः (शुण्डा) अस्यास्तीति «करी»; द्वाभ्यामवयवाभ्यां जलं पिबतीति «द्विपः»; दृढौ तीक्ष्णौ द्वौ दन्तौ अस्यास्तः इति «दन्ती» अभिधीयते ।', en: 'Why is it called Karī, Dvipa, and Dantī? — Karī (has a hand/trunk), Dvipa (drinks via two organs), Dantī (has two strong tusks).' },
      { q: '७. करिणां दन्तैः क उपयोगः ?', a: 'शिल्पिनः करिणां दन्तैः रम्याणि महार्घाणि वस्तूनि निर्मान्ति ।', en: 'What is the use of elephants\' tusks? — Artisans craft beautiful, precious articles from ivory.' },
      { q: '८. शिक्ष्यमाणा गजाः कानि कर्माणि कुर्वन्ति ?', a: 'शिक्ष्यमाणा गजाः जनैः कर्तुमशक्यानि कर्माणि कुर्वन्ति, गुरुतराणि दारूणि च कर्षन्ति ।', en: 'What tasks do trained elephants perform? — Tasks impossible for humans, including hauling heavy timber logs.' },
      { q: '९. आधोरणाः केन कदा गजान् नियन्त्रयन्ति ?', a: 'यदा गजाः मदेनोन्माद्यन्ति, तदा आधोरणाः तान् निशितेनाङ्कुशेन नियन्त्रयन्ति ।', en: 'When and with what do mahouts control elephants? — Whenever they grow frenzied with musth, using a sharpened goad.' },
    ],
    grammarNotes: [
      {
        title: { en: '2) Latva Sandhi (लत्व सन्धिः · त्/द् + ल् → ल्ल)', dev: '२) लत्व सन्धिः (तकारस्य दकारस्य वा ‘ल’कारः भवति)', hi: '२) लत्व संधि (तोर्लि — त्/द् का «ल्» होना)', kn: '೨) ಲತ್ವ ಸಂಧಿ (ತ್/ದ್ ಮುಂದೆ ಲ್ ಬಂದಾಗ «ಲ್ಲ» ಆಗುವುದು)' },
        explanation: {
          en: 'When word-final त् or द् is followed by ल् (Pāṇini 8.4.60 तोर्लि), the dental stop completely assimilates into ल्.',
          dev: 'तवर्गीयात् तकारात् दकारात् वा परे लकारे सति तकार-दकारयोः स्थाने ‘ल’कारः भवति (तोर्लि ८.४.६०) —',
          hi: 'त् या द् के बाद «ल्» आने पर त्/द् का भी «ल्» हो जाता है —',
          kn: 'ತ್ ಅಥವಾ ದ್ ನಂತರ «ಲ್» ಬಂದಾಗ ತ್/ದ್ ಸಹ «ಲ್» ಆಗುತ್ತದೆ —',
        },
        examples: [
          { left: 'अजगरवत् + लम्बते', right: 'अजगरवल्लम्बते' },
          { left: 'भगवत् + लीला', right: 'भगवल्लीला' },
          { left: 'सुहृद् + लाभः', right: 'सुहृल्लाभः' },
        ],
      },
      {
        title: { en: '3) Upasarga-Induced Meaning Shifts of √दिश् (दिशति)', dev: '३) उपसर्गयोगादर्थभेदः — दिश् (दिशति)', hi: '३) उपसर्ग योग से «दिश्» धातु के अर्थ-भेद', kn: '೩) ಉಪಸರ್ಗಯೋಗದಿಂದ «ದಿಶ್» ಧಾತುವಿನ ಅರ್ಥಭೇದ' },
        explanation: {
          en: 'Root «दिश्» (दिशति — "to give / point out") changes meaning across 6 distinct prefixed verbs:',
          dev: '‘दिश्’ (दिशति) धातौ भिन्नोपसर्गैः भिन्नाः अर्थाः जायन्ते —',
          hi: '«दिश्» (दिशति — देना/बताना) धातु के साथ विभिन्न उपसर्ग जुड़ने पर अर्थ-परिवर्तन —',
          kn: '«ದಿಶ್» (ದಿಶತಿ) ಧಾತುವಿಗೆ ಬೇರೆಬೇರೆ ಉಪಸರ್ಗಗಳು ಸೇರಿದಾಗ ಉಂಟಾಗುವ ಅರ್ಥಭೇದಗಳು —',
        },
        examples: [
          { left: 'उप + दिशति', right: 'उपदिशति (instructs / teaches)' },
          { left: 'वि + अप + दिशति', right: 'व्यपदिशति (calls / designates)' },
          { left: 'आ + दिशति', right: 'आदिशति (commands / orders)' },
          { left: 'निर् + दिशति', right: 'निर्दिशति (directs / indicates)' },
          { left: 'उद् + दिशति', right: 'उद्दिशति (points out / aims at)' },
          { left: 'सम् + दिशति', right: 'सन्दिशति (sends a message)' },
        ],
      },
      {
        title: { en: '4) Degrees of Comparison (अतिशयनार्थकाः शब्दाः)', dev: '४) अतिशयनार्थकाः शब्दाः', hi: '४) तुलनात्मक विशेषण (अतिशयनार्थक शब्द)', kn: '೪) ಅತಿಶಯನಾರ್ಥಕ ಶಬ್ದಗಳು (ತಾರತಮ್ಯ ರೂಪಗಳು)' },
        explanation: {
          en: 'Certain Sanskrit adjectives take the irregular comparative suffix ईयसुन् (-ईयान्) and superlative suffix इष्ठन् (-इष्ठः), with stem substitution (गुरु → गर्):',
          dev: 'केषाञ्चित् विशेषणानां तरप्-तमप् इव ईयसुन्-इष्ठन्-प्रत्ययाभ्यां तुलनात्मक-अतिशयनरूपाणि भवन्ति —',
          hi: '«गुरुः» शब्द के तुलनात्मक (ईयसुन्) और श्रेष्ठतम (इष्ठन्) रूप —',
          kn: '«ಗುರುಃ» ವಿಶೇಷಣದ ತಾರತಮ್ಯ (ಈಯಸುನ್) ಮತ್ತು ಅತಿಶಯನ (ಇಷ್ಠನ್) ರೂಪಗಳು —',
        },
        examples: [
          { left: 'Positive (मूलरूपम्)', right: 'गुरुः (heavy / great)' },
          { left: 'Comparative (ईयसुन्)', right: 'गरीयान् (heavier / greater)' },
          { left: 'Superlative (इष्ठन्)', right: 'गरिष्ठः (heaviest / hugest)' },
        ],
      },
    ],
    synonyms: [
      { head: 'गजः (१२ · Elephant)', en: '12 Synonyms of Elephant (Amarakośa)', verse: 'दन्ती दन्तावलो हस्ती द्विरदोऽनेकपो द्विपः । मतङ्गजो गजो नागः कुञ्जरो वारणः करी ।', list: ['दन्ती', 'दन्तावलः', 'हस्ती', 'द्विरदः', 'अनेकपः', 'द्विपः', 'मतङ्गजः', 'गजः', 'नागः', 'कुञ्जरः', 'वारणः', 'करी'] },
      { head: 'आधोरणः (४ · Mahout)', en: '4 Synonyms of Elephant-Driver (Amarakośa)', verse: 'आधोरणा हस्तिपका हस्त्यारोहा निषादिनः ॥', list: ['आधोरणः', 'हस्तिपकः', 'हस्त्यारोहः', 'निषादी'] },
    ],
    glossary: [
      { dev: 'गरिष्ठ', pos: 'a. m.', en: 'hugest, heaviest', hi: 'सबसे विशाल / भारी', kn: 'ಅತ್ಯಂತ ದೊಡ್ಡ / ಭಾರವಾದ' },
      { dev: 'शूर्प', pos: 'm.', en: 'a winnowing basket', hi: 'सूप', kn: 'ಮೊರ' },
      { dev: 'सूचिका', pos: 'f.', en: 'a needle', hi: 'सुई', kn: 'ಸೂಜಿ' },
      { dev: 'अजगर', pos: 'm.', en: 'a huge serpent which swallows goats (python)', hi: 'अजगर', kn: 'ಹೆಬ್ಬಾವು' },
      { dev: 'नासिका', pos: 'f.', en: 'nose', hi: 'नाक', kn: 'ಮೂಗು' },
      { dev: 'रन्ध्र', pos: 'n.', en: 'a hole', hi: 'छिद्र', kn: 'ರಂಧ್ರ, ತೂತು' },
      { dev: 'शिल्पिन्', pos: 'm.', en: 'artisan', hi: 'शिल्पी, कारीगर', kn: 'ಶಿಲ್ಪಿ' },
      { dev: 'करेणु', pos: 'f.', en: 'a female elephant', hi: 'हथिनी', kn: 'ಹೆಣ್ಣಾನೆ' },
      { dev: 'दारु', pos: 'n.', en: 'timber', hi: 'इमारती लकड़ी', kn: 'ಮರದ ದಿಮ್ಮಿ' },
      { dev: 'निशित', pos: 'a. m.', en: 'sharpened', hi: 'पैना, तीखा', kn: 'ಹರಿತವಾದ' },
    ],
  };
})();
