/* grammar_terms.js — Comprehensive Quad-Script Pāṇinian Technical Terms Dictionary (परिभाषाकोशः)
 * Powers multi-level tap-to-drill-down explanations for every grammatical term across Saṁskṛta Prathamādarśa.
 * Languages: EN · DEV · HI · KN
 */
(function () {
  'use strict';

  window.GRAMMAR_TERM_CATEGORIES = [
    { id: 'families', en: '3 Word Families (Pada-Bheda)', dev: 'पदभेदाः (३ वर्गाः)', hi: '३ शब्द-वर्ग (पदभेद)', kn: '೩ ಪದವರ್ಗಗಳು (ಪದಭೇದ)' },
    { id: 'nominal',  en: 'Nominal Grammar (Subanta & Vibhakti)', dev: 'सुबन्तव्याकरणम् (विभक्ति-कारकाणि)', hi: 'सुबंत व्याकरण (विभक्ति व कारक)', kn: 'ಸುಬಂತ ವ್ಯಾಕರಣ (ವಿಭಕ್ತಿ-ಕಾರಕ)' },
    { id: 'verbal',   en: 'Verbal Grammar (Tiṅanta, Lakāra & Voice)', dev: 'तिङन्तव्याकरणम् (धातु-लकार-वाच्यानि)', hi: 'तिङंत व्याकरण (धातु, लकार व वाच्य)', kn: 'ತಿಙಂತ ವ್ಯಾಕರಣ (ಧಾತು, ಲಕಾರ, ವಾಚ್ಯ)' },
    { id: 'pratyaya', en: 'Suffixes & Participles (Pratyaya)', dev: 'प्रत्ययाः कृदन्ताश्च', hi: 'प्रत्यय और कृदंत', kn: 'ಪ್ರತ್ಯಯಗಳು ಮತ್ತು ಕೃದಂತಗಳು' },
    { id: 'sandhi',   en: 'Sandhi (Sound Junction Rules)', dev: 'सन्धिप्रकाराः', hi: 'संधि के प्रकार', kn: 'ಸಂಧಿ ಪ್ರಕಾರಗಳು' },
    { id: 'samasa',   en: 'Samāsa (Compound Words)', dev: 'समासप्रकाराः', hi: 'समास के प्रकार', kn: 'ಸಮಾಸ ಪ್ರಕಾರಗಳು' },
    { id: 'reading',  en: 'Text Reading & Verse Structure', dev: 'पठनक्रमः छन्दश्च', hi: 'पाठ पठन व छंद', kn: 'ಪಠಣ ಕ್ರಮ ಮತ್ತು ಛಂದಸ್ಸು' },
  ];

  /* Each term entry:
   *  id, cat, dev, iast, title:{en,dev,hi,kn},
   *  etymology:{en,dev,hi,kn}, plain:{en,dev,hi,kn},
   *  howToSpot:{en,dev,hi,kn},
   *  examples:[{dev, gloss:{en,dev,hi,kn}, key:'1.1'}],
   *  related:['termId', ...],
   *  filter?: {field, value} (optional jump to Grammar Explorer cross-lesson filter)
   */
  const TERMS = [
    /* ===================== 1. WORD FAMILIES ===================== */
    {
      id: 'subanta', cat: 'families', dev: 'सुबन्तम्', iast: 'Subanta',
      title: { en: 'Subanta (Nominal Word)', dev: 'सुबन्तम् (नामपदम्)', hi: 'सुबंत (संज्ञा / सर्वनाम / विशेषण)', kn: 'ಸುಬಂತ (ನಾಮಪದ / ಸರ್ವನಾಮ / ವಿಶೇಷಣ)' },
      etymology: { en: 'सुप् (the 21 nominal case suffixes: सु, औ, जस् … सुप्) + अन्त ("ending in") = a word ending in a case suffix.', dev: 'सुप्-प्रत्ययाः अन्ते यस्य तत् सुबन्तम् (सु-औ-जस् इत्यादि २१ प्रत्ययाः) ।', hi: 'सुप् (२१ विभक्ति प्रत्यय) + अंत = विभक्ति प्रत्यय से समाप्त होने वाला शब्द ।', kn: 'ಸುಪ್ (೨೧ ವಿಭಕ್ತಿ ಪ್ರತ್ಯಯಗಳು) + ಅಂತ = ವಿಭಕ್ತಿ ಪ್ರತ್ಯಯದಿಂದ ಕೊನೆಗೊಳ್ಳುವ ಪದ.' },
      plain: { en: 'Any declined word in Sanskrit — nouns (सूर्यः sun), pronouns (सः he, अहम् I), adjectives (रक्तः red), and participles (उदयमानः rising). Its ending tells you its exact role in the sentence (Who, Whom, With what, Where).', dev: 'संज्ञा, सर्वनाम, विशेषणं, कृदन्तं च सुबन्तवर्गे अन्तर्भवन्ति । अस्य अन्तः वाक्ये कर्तृ-कर्म-करणादि-भूमिकां सूचयति ।', hi: 'संस्कृत में सभी संज्ञा, सर्वनाम, विशेषण और कृदंत शब्द «सुबंत» कहलाते हैं । इनके अंतिम रूप से वाक्य में इनकी भूमिका (कर्ता, कर्म, करण आदि) पता चलती है ।', kn: 'ನಾಮಪದ, ಸರ್ವನಾಮ, ವಿಶೇಷಣ ಮತ್ತು ಕೃದಂತ ಪದಗಳೆಲ್ಲವೂ ಸುಬಂತಗಳು. ಇವುಗಳ ಕೊನೆಯ ರೂಪವು ವಾಕ್ಯದಲ್ಲಿ ಅವುಗಳ ಪಾತ್ರವನ್ನು (ಕರ್ತೃ, ಕರ್ಮ, ಅಧಿಕರಣ ಇತ್ಯಾದಿ) ತಿಳಿಸುತ್ತದೆ.' },
      howToSpot: { en: 'Color-coded BLUE across this app. Always carries 3 properties: Gender (Liṅga), Case (Vibhakti 1–7 + Voc), and Number (Vacana: Sg/Du/Pl). Tap any blue word card to open its full 8×3 Śabda-rūpa declension chart!', dev: 'अत्र नीलवर्णेन चिह्नितम् । लिङ्गं, विभक्तिः, वचनं च अस्य त्रयः गुणाः । नीलपदं स्पृष्ट्वा ८×३ शब्दरूपावलीं पश्यतु ।', hi: 'इस ऐप में नीले रंग से चिह्नित । हर सुबंत में लिंग, विभक्ति और वचन होते हैं । किसी भी नीले कार्ड पर क्लिक करके ८×३ शब्दरूपावली देखें!', kn: 'ಈ ಆ್ಯಪ್‌ನಲ್ಲಿ ನೀಲಿ ಬಣ್ಣದಲ್ಲಿ ಗುರುತಿಸಲಾಗಿದೆ. ಪ್ರತಿ ಸುಬಂತಕ್ಕೂ ಲಿಂಗ, ವಿಭಕ್ತಿ, ವಚನ ಇರುತ್ತವೆ. ಯಾವುದೇ ನೀಲಿ ಪದ ಒತ್ತಿದರೆ ೮×೩ ಶಬ್ದರೂಪಾವಳಿ ತೆರೆಯುತ್ತದೆ!' },
      examples: [
        { dev: 'सूर्यः', gloss: { en: 'the Sun (Masc · 1st Nom · Sg)', dev: 'पुं. प्रथमा एक.', hi: 'सूर्य (पुं. प्रथमा एक.)', kn: 'ಸೂರ್ಯನು (ಪುಂ. ಪ್ರಥಮಾ ಏ.)' }, key: '1.1' },
        { dev: 'पूर्वस्यां दिशि', gloss: { en: 'in the eastern direction (Fem · 7th Loc · Sg)', dev: 'स्त्री. सप्तमी एक.', hi: 'पूर्व दिशा में (स्त्री. सप्तमी)', kn: 'ಪೂರ್ವ ದಿಕ್ಕಿನಲ್ಲಿ (ಸ್ತ್ರೀ. ಸಪ್ತಮಿ)' }, key: '1.1' },
        { dev: 'वृषौ', gloss: { en: 'two bulls (Masc · 1st Nom · Dual)', dev: 'पुं. प्रथमा द्वि.', hi: 'दो बैल (द्विवचन)', kn: 'ಎರಡು ಎತ್ತುಗಳು (ದ್ವಿವಚನ)' }, key: '2.1' },
      ],
      related: ['pratipadika', 'vibhakti', 'karaka', 'linga', 'vacana', 'tinganta', 'avyaya'],
      filter: { field: 'cat', value: 'subanta' },
    },
    {
      id: 'tinganta', cat: 'families', dev: 'तिङन्तम्', iast: 'Tiṅanta',
      title: { en: 'Tiṅanta (Finite Verb)', dev: 'तिङन्तम् (क्रियापदम्)', hi: 'तिङंत (क्रियापद)', kn: 'ತಿಙಂತ (ಕ್ರಿಯಾಪದ)' },
      etymology: { en: 'तिङ् (the 18 verbal endings: तिप्, तस्, झि … महिङ्) + अन्त ("ending in") = a conjugated verb ending in a person-number suffix.', dev: 'तिङ्-प्रत्ययाः अन्ते यस्य तत् तिङन्तम् (९ परस्मैपद + ९ आत्मनेपद = १८ प्रत्ययाः) ।', hi: 'तिङ् (१८ क्रिया प्रत्यय — ९ परस्मैपद + ९ आत्मनेपद) + अंत = क्रियापद ।', kn: 'ತಿಙ್ (೧೮ ಕ್ರಿಯಾ ಪ್ರತ್ಯಯಗಳು — ೯ ಪರಸ್ಮೈಪದ + ೯ ಆತ್ಮನೇಪದ) + ಅಂತ = ಕ್ರಿಯಾಪದ.' },
      plain: { en: 'The action engine at the center of a Sanskrit sentence! A single Tiṅanta verb packs 6 pieces of information: Root action (Dhātu), Tense/Mood (Lakāra), Person (3rd/2nd/1st), Number (1/2/3+), Ending family (Pada), and Voice (Active/Passive).', dev: 'वाक्यस्य केन्द्रभूता क्रिया । एकमेव तिङन्तपदं धातुं, लकारं, पुरुषं, वचनं, पदं, वाच्यं च बोधयति ।', hi: 'संस्कृत वाक्य का मुख्य इंजन! एक अकेली तिङंत क्रिया में धातु (मूल अर्थ), काल/लकार, पुरुष, वचन, पद और वाच्य — सब समाहित होते हैं ।', kn: 'ಸಂಸ್ಕೃತ ವಾಕ್ಯದ ಕೇಂದ್ರಬಿಂದು! ಒಂದೇ ತಿಙಂತ ಕ್ರಿಯಾಪದದಲ್ಲಿ ಧಾತು, ಲಕಾರ, ಪುರುಷ, ವಚನ, ಪದ ಮತ್ತು ವಾಚ್ಯ — ಎಲ್ಲವೂ ಅಡಗಿರುತ್ತವೆ.' },
      howToSpot: { en: 'Color-coded TERRACOTTA / RUST across this app. Look for endings like -ति/-न्ति/-ते (Present), अ-…-त् (Past), -इष्यति (Future), -तु/-स्व (Imperative), -एत् (Should). Tap any verb card to view its 3×3 Dhātu-rūpa conjugation chart!', dev: 'अत्र अरुणवर्णेन (ताम्रवर्णेन) चिह्नितम् । -ति, -ते, -त्, -इष्यति, -तु इत्यादयः अन्ताः । पदं स्पृष्ट्वा ३×३ धातुरूपावलीं पश्यतु ।', hi: 'गेरुए (लाल-भूरे) रंग से चिह्नित । -ति/-ते (वर्तमान), अ-...-त् (भूत), -इष्यति (भविष्यत्), -तु (आज्ञा) इसके मुख्य चिह्न हैं । क्लिक कर ३×३ धातुरूप देखें!', kn: 'ಕೆಂಪು-ಕಂದು ಬಣ್ಣದಲ್ಲಿ ಗುರುತಿಸಲಾಗಿದೆ. -ತಿ/-ತೇ (ವರ್ತಮಾನ), ಅ-...-ತ್ (ಭೂತ), -ಇಷ್ಯತಿ (ಭವಿಷ್ಯತ್), -ತು (ಆಜ್ಞೆ). ಪದ ಒತ್ತಿದರೆ ೩×೩ ಧಾತುರೂಪ ತೆರೆಯುತ್ತದೆ!' },
      examples: [
        { dev: 'उदयते', gloss: { en: 'rises (Present · 3rd Sg · Ātmanepada)', dev: 'लट् प्र.पु. एक. आ.', hi: 'उदित होता है (वर्तमान)', kn: 'ಉದಯಿಸುತ್ತಾನೆ (ಲಟ್)' }, key: '1.1' },
        { dev: 'निरगच्छत्', gloss: { en: 'came out (Past Laṅ · 3rd Sg)', dev: 'लङ् प्र.पु. एक.', hi: 'बाहर निकल आई (भूतकाल)', kn: 'ಹೊರಬಂದಿತು (ಲಙ್ ಭೂತಕಾಲ)' }, key: '2.5' },
        { dev: 'गृह्यते', gloss: { en: 'is obtained (Passive Karmaṇi · Present)', dev: 'कर्मणि लट्', hi: 'लिया जाता है (कर्मवाच्य)', kn: 'ತೆಗೆಯಲ್ಪಡುತ್ತದೆ (ಕರ್ಮಣಿ)' }, key: '3.3' },
      ],
      related: ['dhatu', 'gana', 'lakara', 'purusha', 'pada', 'prayoga', 'nijanta', 'subanta'],
      filter: { field: 'cat', value: 'tinganta' },
    },
    {
      id: 'avyaya', cat: 'families', dev: 'अव्ययम्', iast: 'Avyaya',
      title: { en: 'Avyaya (Indeclinable / Unchanging Word)', dev: 'अव्ययम् (अविकारी पदम्)', hi: 'अव्यय (अविकारी शब्द)', kn: 'ಅವ್ಯಯ (ರೂಪ ಬದಲಾಗದ ಪದ)' },
      etymology: { en: 'न व्येति इति अव्ययम् — "that which never spends/changes its form" in any gender, case, or number.', dev: 'सदृशं त्रिषु लिङ्गेषु सर्वासु च विभक्तिषु । वचनेषु च सर्वेषु यन्न व्येति तदव्ययम् ॥', hi: 'न व्येति इति अव्ययम् — जो किसी भी लिंग, विभक्ति या वचन में कभी नहीं बदलता ।', kn: 'ನ ವ್ಯೇತಿ ಇತಿ ಅವ್ಯಯಮ್ — ಯಾವುದೇ ಲಿಂಗ, ವಿಭಕ್ತಿ, ವಚನಗಳಲ್ಲಿ ಎಂದಿಗೂ ಬದಲಾಗದ ಪದ.' },
      plain: { en: 'Words frozen in one single shape forever! Includes conjunctions (च and, किन्तु but), adverbs (यदा when, तदा then, अत्र here), prepositions (विना without, सह with), AND verb-derived gerunds (-त्वा/-य "having done") & infinitives (-तुम् "to do").', dev: 'निपाताः (च, अपि, यदा), उपसर्गाः, क्त्वान्ताः (श्रुत्वा), ल्यबन्ताः (प्रबुध्य), तुमुन्नन्ताश्च (कर्तुम्) सर्वे अव्ययवर्गे सन्ति ।', hi: 'वे शब्द जिनका रूप कभी नहीं बदलता: संयोजक (च, अपि), क्रियाविशेषण (यदा, तदा, कुत्र), पूर्वक्रियाएँ (-त्वा/-य) और तुमुन् (-तुम्) ।', kn: 'ಎಂದಿಗೂ ಬದಲಾಗದ ಪದಗಳು: ಸಂಯೋಜಕಗಳು (ಚ, ಅಪಿ), ಕಾಲ/ಸ್ಥಳ ಅವ್ಯಯಗಳು (ಯದಾ, ತದಾ), ಪೂರ್ವಕ್ರಿಯೆಗಳು (-ತ್ವಾ/-ಯ) ಮತ್ತು ತುಮುನ್ (-ತುಮ್).' },
      howToSpot: { en: 'Color-coded FOREST GREEN across this app. Once you memorize an Avyaya, you never have to decline or conjugate it!', dev: 'अत्र हरितवर्णेन चिह्नितम् । अस्य रूपावली न भवति — एकवारं ज्ञातं सर्वत्र समानम् ।', hi: 'हरे रंग से चिह्नित । इसका कोई शब्दरूप या धातुरूप नहीं होता — एक बार याद करने पर हर जगह तुरंत पहचान आ जाती है!', kn: 'ಹಸಿರು ಬಣ್ಣದಲ್ಲಿ ಗುರುತಿಸಲಾಗಿದೆ. ಇದಕ್ಕೆ ರೂಪಾವಳಿ ಇರುವುದಿಲ್ಲ — ಒಮ್ಮೆ ಕಲಿತರೆ ಎಲ್ಲೆಡೆ ಗುರುತಿಸಬಹುದು!' },
      examples: [
        { dev: 'प्रबुध्य', gloss: { en: 'having woken up (Lyap gerund)', dev: 'ल्यबन्तम् अव्ययम्', hi: 'जागकर (ल्यप्)', kn: 'ಎಚ್ಚರಗೊಂಡು (ಲ್ಯಪ್)' }, key: '1.4' },
        { dev: 'श्रुत्वा', gloss: { en: 'having heard (Ktvā gerund)', dev: 'क्त्वान्तम् अव्ययम्', hi: 'सुनकर (क्त्वा)', kn: 'ಕೇಳಿ (ಕ್ತ್ವಾ)' }, key: '2.3' },
        { dev: 'कर्तुम्', gloss: { en: 'to do (Tumun infinitive)', dev: 'तुमुन्नन्तम् अव्ययम्', hi: 'करने के लिए (तुमुन्)', kn: 'ಮಾಡಲು (ತುಮುನ್)' }, key: '4.2' },
      ],
      related: ['ktva', 'lyap', 'tumun', 'upasarga', 'subanta', 'tinganta'],
      filter: { field: 'cat', value: 'avyaya' },
    },

    /* ===================== 2. NOMINAL GRAMMAR ===================== */
    {
      id: 'pratipadika', cat: 'nominal', dev: 'प्रातिपदिकम्', iast: 'Prātipadika (Stem)',
      title: { en: 'Prātipadika (Nominal Base Stem)', dev: 'प्रातिपदिकम् (मूलशब्दः)', hi: 'प्रातिपदिक (मूल शब्द / तना)', kn: 'ಪ್ರಾತಿಪದಿಕ (ಮೂಲ ಶಬ್ದ)' },
      etymology: { en: 'The meaningful bare dictionary stem of a noun or adjective BEFORE any case ending (सुप्) is attached (Pāṇ. 1.2.45).', dev: 'अर्थवदधातुरप्रत्ययः प्रातिपदिकम् — विभक्तिप्रत्ययात् पूर्वं स्थितः मूलशब्दः ।', hi: 'विभक्ति प्रत्यय जुड़ने से पहले का मूल शब्द (जैसे सूर्य, दिश्, गो, गुरु) ।', kn: 'ವಿಭಕ್ತಿ ಪ್ರತ್ಯಯ ಸೇರುವ ಮುನ್ನ ಇರುವ ಮೂಲ ಶಬ್ದ (ಉದಾ: ಸೂರ್ಯ, ದಿಶ್, ಗೋ).' },
      plain: { en: 'The "dictionary headword" of any Subanta. You cannot drop a raw Prātipadika into a Sanskrit sentence — you must attach a case ending (Vibhakti) to turn e.g. सूर्य → सूर्यः, सूर्यम्, सूर्येण.', dev: 'कोशे लभ्यमानः मूलशब्दः । अस्मात् विभक्तियोगेन सुबन्तपदानि सिध्यन्ति (यथा — सूर्य → सूर्यः, सूर्यम्, सूर्येण) ।', hi: 'शब्दकोश में मिलने वाला मूल शब्द । इसी में विभक्ति लगाकर वाक्य के पद बनते हैं (सूर्य → सूर्यः, सूर्यम्, सूर्येण) ।', kn: 'ನಿಘಂಟಿನಲ್ಲಿ ಕಾಣುವ ಮೂಲ ಶಬ್ದ. ಇದಕ್ಕೆ ವಿಭಕ್ತಿ ಪ್ರತ್ಯಯ ಸೇರಿಸಿ ವಾಕ್ಯದ ಪದಗಳಾಗುತ್ತವೆ (ಸೂರ್ಯ → ಸೂರ್ಯಃ, ಸೂರ್ಯಮ್).' },
      howToSpot: { en: 'Shown next to "Stem" in Full Pāṇini mode. Its final sound (a-stem, ā-stem, i-stem, consonant-stem) determines which declension table it follows.', dev: 'पूर्णपाणिनीयदर्शने «प्रातिपदिकम्» इति दृश्यते । अस्य अन्तिमवर्णः रूपावलीं निर्धारयति ।', hi: 'इसके अंतिम अक्षर (अकारांत, आकारांत, इकारांत, व्यंजनांत) से तय होता है कि शब्दरूप कैसे चलेंगे ।', kn: 'ಇದರ ಕೊನೆಯ ಅಕ್ಷರದಿಂದ (ಅಕಾರಾಂತ, ಇಕಾರಾಂತ, ವ್ಯಂಜನಾಂತ) ಶಬ್ದರೂಪಾವಳಿ ನಿರ್ಧಾರವಾಗುತ್ತದೆ.' },
      examples: [
        { dev: 'दिश् → दिशि', gloss: { en: 'stem दिश् (direction) → Loc Sg दिशि', dev: 'दिश् → सप्तमी दिशि', hi: 'दिश् → दिशा में', kn: 'ದಿಶ್ → ದಿಕ್ಕಿನಲ್ಲಿ' }, key: '1.1' },
        { dev: 'गो → गाम् / गोः / गावः', gloss: { en: 'stem गो (cow) in 3 different cases', dev: 'गो-शब्दस्य रूपाणि', hi: 'गो शब्द के रूप', kn: 'ಗೋ ಶಬ್ದದ ರೂಪಗಳು' }, key: '3.1' },
      ],
      related: ['subanta', 'vibhakti', 'linga', 'vacana'],
    },
    {
      id: 'linga', cat: 'nominal', dev: 'लिङ्गम्', iast: 'Liṅga (Gender)',
      title: { en: 'Liṅga (Grammatical Gender)', dev: 'लिङ्गम् (पुं / स्त्री / नपुं)', hi: 'लिंग (पुल्लिंग / स्त्रीलिंग / नपुंसकलिंग)', kn: 'ಲಿಂಗ (ಪುಂ / ಸ್ತ್ರೀ / ನಪುಂಸಕ)' },
      etymology: { en: 'Sanskrit has 3 grammatical genders: पुंलिङ्गम् (Masculine), स्त्रीलिङ्गम् (Feminine), and नपुंसकलिङ्गम् (Neuter). Adjectives take all 3 (त्रिलिङ्गम्).', dev: 'पुंलिङ्गं, स्त्रीलिङ्गं, नपुंसकलिङ्गम् इति त्रीणि लिङ्गानि । विशेषणानि त्रिलिङ्गानि भवन्ति ।', hi: 'संस्कृत में तीन लिंग होते हैं — पुल्लिंग, स्त्रीलिंग और नपुंसकलिंग । विशेषण तीनों लिंगों में चलते हैं ।', kn: 'ಸಂಸ್ಕೃತದಲ್ಲಿ ಮೂರು ಲಿಂಗಗಳಿವೆ — ಪುಂಲಿಂಗ, ಸ್ತ್ರೀಲಿಂಗ ಮತ್ತು ನಪುಂಸಕಲಿಂಗ.' },
      plain: { en: 'Grammatical gender in Sanskrit belongs to the WORD, not just biology! For example, देवता (deity) is always feminine even when describing masculine सूर्यः (सूर्यः प्रत्यक्षदेवता), and दाराः (wife) is always masculine plural.', dev: 'संस्कृते लिङ्गं शब्दनिष्ठं भवति (यथा «देवता» स्त्रीलिङ्गम्, «मित्रम्» नपुंसकलिङ्गम्) । विशेषणं सदा विशेष्यस्य लिङ्गम् अनुसरति ।', hi: 'संस्कृत में लिंग शब्द का गुण है (जैसे «देवता» स्त्रीलिंग और «मित्रम्» नपुंसकलिंग है) । विशेषण हमेशा संज्ञा के लिंग से मेल खाता है ।', kn: 'ಸಂಸ್ಕೃತದಲ್ಲಿ ಲಿಂಗವು ಶಬ್ದನಿಷ್ಠವಾಗಿರುತ್ತದೆ (ಉದಾ: «ದೇವತಾ» ನಿತ್ಯ ಸ್ತ್ರೀಲಿಂಗ). ವಿಶೇಷಣವು ವಿಶೇಷ್ಯದ ಲಿಂಗವನ್ನು ಅನುಸರಿಸುತ್ತದೆ.' },
      howToSpot: { en: 'Check the Appendix §1 table (Kośa & Appendix tab) to see Masculine (सुगुणः बालः) vs Feminine (सुगुणा बाला) vs Neuter (सुगुणं मित्रम्) agreement!', dev: 'परिशिष्टे §१ (सुगुणः बालः / सुगुणा बाला / सुगुणं मित्रम्) पश्यतु ।', hi: 'परिशिष्ट §१ की सारणी में पुल्लिंग-स्त्रीलिंग विशेषण का मेल देखें ।', kn: 'ಅನುಬಂಧ §೧ ರಲ್ಲಿ ವಿಶೇಷಣ-ವಿಶೇಷ್ಯ ಲಿಂಗ ಹೊಂದಾಣಿಕೆ ನೋಡಿ.' },
      examples: [
        { dev: 'सूर्यः प्रत्यक्षदेवता', gloss: { en: 'Masc सूर्यः paired with Fem देवता', dev: 'पुं. सूर्यः + स्त्री. देवता', hi: 'पुं. सूर्य + स्त्री. देवता', kn: 'ಪುಂ. ಸೂರ್ಯಃ + ಸ್ತ್ರೀ. ದೇವತಾ' }, key: '1.7' },
      ],
      related: ['subanta', 'pratipadika', 'vibhakti', 'vacana'],
    },
    {
      id: 'vacana', cat: 'nominal', dev: 'वचनम्', iast: 'Vacana (Number)',
      title: { en: 'Vacana (Grammatical Number: 1 · 2 · 3+)', dev: 'वचनम् (एक · द्वि · बहु)', hi: 'वचन (एकवचन · द्विवचन · बहुवचन)', kn: 'ವಚನ (ಏಕ · ದ್ವಿ · ಬಹು)' },
      etymology: { en: 'Unlike English (Singular/Plural), Sanskrit has THREE numbers: एकवचनम् (1), द्विवचनम् (exactly 2!), and बहुवचनम् (3 or more).', dev: 'एकवचनम् (१), द्विवचनम् (२), बहुवचनम् (३+) इति त्रीणि वचनानि ।', hi: 'संस्कृत में तीन वचन होते हैं: एकवचन (१), द्विवचन (ठीक २ के लिए!) और बहुवचन (३ या अधिक) ।', kn: 'ಸಂಸ್ಕೃತದಲ್ಲಿ ಮೂರು ವಚನಗಳಿವೆ: ಏಕವಚನ (೧), ದ್ವಿವಚನ (೨) ಮತ್ತು ಬಹುವಚನ (೩+).' },
      plain: { en: 'Every noun, adjective, and verb agrees in number! Whenever two things appear (like two bulls, two hands, two wings), Sanskrit uses the dedicated Dual form.', dev: 'द्वयोः वस्तुनोः कृते विशिष्टं द्विवचनं प्रयुज्यते — यथा द्वौ वृषौ अवहताम् ।', hi: 'जब भी दो वस्तुएँ या व्यक्ति हों (जैसे दो बैल, दो पंख), संस्कृत में विशेष «द्विवचन» का प्रयोग होता है ।', kn: 'ಎರಡು ವಸ್ತುಗಳು ಅಥವಾ ವ್ಯಕ್ತಿಗಳಿದ್ದಾಗ (ಎರಡು ಎತ್ತುಗಳು, ಎರಡು ರೆಕ್ಕೆಗಳು) ಸಂಸ್ಕೃತದಲ್ಲಿ ದ್ವಿವಚನ ಬಳಸಲಾಗುತ್ತದೆ.' },
      howToSpot: { en: 'Look for -औ (Masc/Fem dual: वृषौ, पक्षौ) or -ए (Neut dual) on nouns, and -तः / -ताम् / -आते on verbs.', dev: 'नाम्नि -औ/-ए, क्रियायां -तः/-ताम्/-आते इति द्विवचनचिह्नानि ।', hi: 'संज्ञा में -औ/-ए और क्रिया में -तः/-ताम् द्विवचन के मुख्य चिह्न हैं ।', kn: 'ನಾಮಪದದಲ್ಲಿ -ಔ/-ಏ ಮತ್ತು ಕ್ರಿಯಾಪದದಲ್ಲಿ -ತಃ/-ತಾಮ್ ದ್ವಿವಚನದ ಗುರುತುಗಳು.' },
      examples: [
        { dev: 'द्वौ वृषौ … अवहताम्', gloss: { en: 'two bulls pulled (Dual noun + Dual verb)', dev: 'द्विवचनकर्ता + द्विवचनक्रिया', hi: 'दो बैलों ने खींचा (द्विवचन)', kn: 'ಎರಡು ಎತ್ತುಗಳು ಎಳೆದವು (ದ್ವಿವಚನ)' }, key: '2.1' },
        { dev: 'पक्षौ विस्तृत्य', gloss: { en: 'spreading its two wings (Acc Dual)', dev: 'द्वितीया द्विवचनम्', hi: 'दोनों पंख फैलाकर', kn: 'ಎರಡು ರೆಕ್ಕೆಗಳನ್ನು ಹರಡಿ' }, key: '20.2' },
      ],
      related: ['subanta', 'tinganta', 'vibhakti', 'purusha'],
    },
    {
      id: 'vibhakti', cat: 'nominal', dev: 'विभक्तिः', iast: 'Vibhakti (Grammatical Case)',
      title: { en: 'Vibhakti (The 8 Case Endings)', dev: 'विभक्तिः (प्रथमा–सप्तमी + सम्बोधनम्)', hi: 'विभक्ति (८ कारक-अवस्थाएँ)', kn: 'ವಿಭಕ್ತಿ (೮ ವಿಭಕ್ತಿ ಪ್ರತ್ಯಯಗಳು)' },
      etymology: { en: 'वि + भज् ("to divide/distribute") — case inflections that assign each noun its exact role in a sentence.', dev: 'विभजते इति विभक्तिः — प्रथमा, द्वितीया, तृतीया, चतुर्थी, पञ्चमी, षष्ठी, सप्तमी, सम्बोधनं च ।', hi: 'शब्द के अंत में जुड़ने वाले वे रूप जो बताते हैं कि शब्द कर्ता है, कर्म है, साधन है या स्थान ।', kn: 'ವಾಕ್ಯದಲ್ಲಿ ನಾಮಪದದ ಪಾತ್ರವನ್ನು ಹಂಚಿ ತಿಳಿಸುವ ೮ ಪ್ರತ್ಯಯ ರೂಪಗಳು (ಪ್ರಥಮಾ–ಸಪ್ತಮೀ + ಸಂಬೋಧನೆ).' },
      plain: { en: 'In English, word order tells you who did what ("Dog bites man" ≠ "Man bites dog"). In Sanskrit, Vibhakti endings carry that meaning, so words can move freely in poetry without changing meaning!', dev: 'संस्कृते पदानि यत्र कुत्रापि तिष्ठेयुः, विभक्त्यैव कर्तृ-कर्म-अधिकरणादि-अर्थः निश्चीयते ।', hi: 'संस्कृत में शब्द-क्रम बदलने पर भी अर्थ नहीं बदलता क्योंकि विभक्ति ही हर शब्द की भूमिका स्पष्ट कर देती है ।', kn: 'ಸಂಸ್ಕೃತದಲ್ಲಿ ಪದಗಳ ಕ್ರಮ ಬದಲಾದರೂ ಅರ್ಥ ಬದಲಾಗುವುದಿಲ್ಲ — ವಿಭಕ್ತಿಯೇ ಕರ್ತೃ-ಕರ್ಮ-ಅಧಿಕರಣವನ್ನು ಸ್ಪಷ್ಟಪಡಿಸುತ್ತದೆ!' },
      howToSpot: { en: 'Tap any of the 8 specific Vibhaktis below to drill into its question word, endings, and examples from Prathamādarśa!', dev: 'अधः दत्तासु अष्टसु विभक्तिषु कामपि स्पृशतु —', hi: 'नीचे दी गई ८ विभक्तियों में से किसी पर क्लिक करके विस्तार से समझें:', kn: 'ಕೆಳಗಿನ ೮ ವಿಭಕ್ತಿಗಳಲ್ಲಿ ಯಾವುದನ್ನಾದರೂ ಒತ್ತಿ ವಿವರವಾಗಿ ನೋಡಿ:' },
      examples: [
        { dev: 'गोपालः (1st) गां (2nd) पयो (2nd) दोग्धि', gloss: { en: 'Cowherd milks milk from the cow', dev: 'कर्ता प्रथमा, कर्म द्वितीया', hi: 'ग्वाला गाय से दूध दुहता है', kn: 'ಗೋಪಾಲನು ಹಸುವಿನಿಂದ ಹಾಲು ಕರೆಯುತ್ತಾನೆ' }, key: '3.1' },
      ],
      related: ['prathama', 'dvitiya', 'trtiya', 'caturthi', 'pancami', 'sasthi', 'saptami', 'sambodhana', 'karaka'],
    },
    {
      id: 'karaka', cat: 'nominal', dev: 'कारकम्', iast: 'Kāraka (Action Role)',
      title: { en: 'Kāraka (Semantic Role around the Verb)', dev: 'कारकम् (क्रियान्वयि)', hi: 'कारक (क्रिया से संबंध)', kn: 'ಕಾರಕ (ಕ್ರಿಯೆಯೊಡನೆ ಸಂಬಂಧ)' },
      etymology: { en: 'क्रियाजनकत्वं कारकत्वम् — "a participant that directly brings about the action of the verb."', dev: 'क्रियां करोति इति कारकम् — कर्ता, कर्म, करणं, सम्प्रदानम्, अपादानम्, अधिकरणम् इति षट् कारकाणि ।', hi: 'जो सीधे क्रिया को संपन्न करने में भूमिका निभाए — कर्ता, कर्म, करण, संप्रदान, अपादान, अधिकरण (कुल ६ कारक; संबंध/षष्ठी क्रिया से सीधा नहीं जुड़ता) ।', kn: 'ಕ್ರಿಯೆಗೆ ನೇರವಾಗಿ ಸಂಬಂಧಿಸಿದ ೬ ಪಾತ್ರಗಳು — ಕರ್ತೃ, ಕರ್ಮ, ಕರಣ, ಸಂಪ್ರದಾನ, ಅಪಾದಾನ, ಅಧಿಕರಣ (ಷಷ್ಠೀ ಸಂಬಂಧವು ಕಾರಕವಲ್ಲ).' },
      plain: { en: 'Think of the verb as a stage director, and the 6 Kārakas as the cast of roles: Actor (Kartṛ), Target (Karma), Tool (Karaṇa), Recipient (Sampradāna), Source/Departure (Apādāna), and Stage/Place (Adhikaraṇa).', dev: 'क्रियायाः परितः स्थितानि षट् पात्राणि — कर्ता (कः), कर्म (कम्), करणम् (केन), सम्प्रदानम् (कस्मै), अपादानम् (कस्मात्), अधिकरणम् (कुत्र) ।', hi: 'क्रिया के चारों ओर की ६ भूमिकाएँ: करने वाला (कर्ता), जिस पर फल पड़े (कर्म), साधन (करण), जिसे दिया जाए (संप्रदान), जिससे अलग हो (अपादान), स्थान/समय (अधिकरण) ।', kn: 'ಕ್ರಿಯೆಯ ಸುತ್ತಲಿನ ೬ ಪಾತ್ರಗಳು: ಮಾಡುವವನು (ಕರ್ತೃ), ಗುರಿ (ಕರ್ಮ), ಸಾಧನ (ಕರಣ), ಪಡೆಯುವವನು (ಸಂಪ್ರದಾನ), ಮೂಲ (ಅಪಾದಾನ), ಸ್ಥಳ/ಕಾಲ (ಅಧಿಕರಣ).' },
      howToSpot: { en: 'Look at the Visual Sentence Map in the Grammar tab — it places the Verb Hub at the top and hangs every Kāraka branch beneath it!', dev: 'व्याकरणविभागे «वाक्य-दृश्यमानचित्रम्» पश्यतु — केन्द्रे क्रिया, परितः कारकाणि !', hi: 'व्याकरण टैब में «दृश्य वाक्य मानचित्र» देखें — क्रिया केंद्र में और सभी कारक उसकी शाखाओं में दिखते हैं!', kn: 'ವ್ಯಾಕರಣ ವಿಭಾಗದಲ್ಲಿ «ದೃಶ್ಯ ವಾಕ್ಯ ನಕ್ಷೆ» ನೋಡಿ — ಕೇಂದ್ರದಲ್ಲಿ ಕ್ರಿಯಾಪದ ಮತ್ತು ಸುತ್ತಲೂ ಕಾರಕಗಳು!' },
      examples: [
        { dev: 'वामहस्तेन पात्रं गृहीत्वा दक्षिणहस्तेन दुग्धं दोग्धि', gloss: { en: 'Karaṇa (by hand) + Karma (vessel/milk)', dev: 'करणम् + कर्म', hi: 'हाथ से (करण) + दूध (कर्म)', kn: 'ಕೈಯಿಂದ (ಕರಣ) + ಹಾಲು (ಕರ್ಮ)' }, key: '3.2' },
      ],
      related: ['vibhakti', 'prathama', 'dvitiya', 'trtiya', 'caturthi', 'pancami', 'saptami', 'prayoga'],
    },
    {
      id: 'prathama', cat: 'nominal', dev: 'प्रथमा विभक्तिः', iast: 'Prathamā (1st · Nominative)',
      title: { en: '1st Case · Prathamā (Nominative / Subject)', dev: 'प्रथमा विभक्तिः (कर्ता)', hi: 'प्रथमा विभक्ति (कर्ता · कौन?)', kn: 'ಪ್ರಥಮಾ ವಿಭಕ್ತಿ (ಕರ್ತೃ · ಯಾರು?)' },
      etymology: { en: 'First case — names the bare entity or the Subject (Kartṛ) in Active Voice (or the Object in Passive Voice!).', dev: 'प्रातिपदिकार्थे, कर्तरि प्रयोगे कर्तरि, कर्मणि प्रयोगे कर्मणि च प्रथमा विभक्तिः ।', hi: 'कर्तृवाच्य में कर्ता (कौन?) और कर्मवाच्य में कर्म प्रथमा विभक्ति में होता है ।', kn: 'ಕರ್ತರಿ ಪ್ರಯೋಗದಲ್ಲಿ ಕರ್ತೃ ಮತ್ತು ಕರ್ಮಣಿ ಪ್ರಯೋಗದಲ್ಲಿ ಕರ್ಮ ಪ್ರಥಮಾ ವಿಭಕ್ತಿಯಲ್ಲಿರುತ್ತವೆ.' },
      plain: { en: 'Answers "WHO?" or "WHAT?" in Active sentences (सूर्यः उदयते = "The Sun rises"). In Passive sentences, the thing acted upon steps into 1st case (नवनीतं गृह्यते = "Butter is obtained").', dev: 'कर्तरि प्रयोगे «कः करोति?» इति उत्तरं प्रथमायां भवति । कर्मणि प्रयोगे तु कर्म प्रथमायां तिष्ठति ।', hi: 'सक्रिय वाक्य में «कौन?» का उत्तर प्रथमा में होता है (सूर्यः उदयते) । कर्मवाच्य में कर्म प्रथमा में आता है (नवनीतं गृह्यते) ।', kn: 'ಕರ್ತರಿ ವಾಕ್ಯದಲ್ಲಿ «ಯಾರು?» ಪ್ರಶ್ನೆಗೆ ಉತ್ತರ ಪ್ರಥಮಾ ವಿಭಕ್ತಿ. ಕರ್ಮಣಿಯಲ್ಲಿ ಕರ್ಮವು ಪ್ರಥಮಾದಲ್ಲಿರುತ್ತದೆ.' },
      howToSpot: { en: 'Typical Sg endings: -अः (Masc: सूर्यः), -आ/-ई (Fem: नदी, सीता), -अम् (Neut: चक्रम्).', dev: 'प्रायः एकवचनचिह्नानि — पुं. -अः, स्त्री. -आ/-ई, नपुं. -अम् ।', hi: 'एकवचन के सामान्य अंत: पुं. -अः, स्त्री. -आ/-ई, नपुं. -अम् ।', kn: 'ಸಾಮಾನ್ಯ ಏಕವಚನ ಅಂತ್ಯಗಳು: ಪುಂ. -ಅಃ, ಸ್ತ್ರೀ. -ಆ/-ಈ, ನಪುಂ. -ಅಮ್.' },
      examples: [
        { dev: 'सन्तो बालाः … पठन्ति', gloss: { en: 'Good children study (1st Pl)', dev: 'प्रथमा बहुवचनम्', hi: 'अच्छे बच्चे (प्रथमा बहु.)', kn: 'ಒಳ್ಳೆಯ ಮಕ್ಕಳು (ಪ್ರಥಮಾ ಬಹು.)' }, key: '1.4' },
      ],
      related: ['vibhakti', 'karaka', 'dvitiya', 'prayoga'],
      filter: { field: 'vibhakti', value: 'प्रथमा (1st · Nom)' },
    },
    {
      id: 'dvitiya', cat: 'nominal', dev: 'द्वितीया विभक्तिः', iast: 'Dvitīyā (2nd · Accusative)',
      title: { en: '2nd Case · Dvitīyā (Accusative / Direct Object)', dev: 'द्वितीया विभक्तिः (कर्म)', hi: 'द्वितीया विभक्ति (कर्म · किसे / क्या?)', kn: 'ದ್ವಿತೀಯಾ ವಿಭಕ್ತಿ (ಕರ್ಮ · ಯಾರನ್ನು / ಏನನ್ನು?)' },
      etymology: { en: 'Second case — marks the Direct Object (Karma) of an active verb, destinations of motion, and words governed by प्रति, विना, परितः.', dev: 'कर्मणि द्वितीया (पा. २.३.२) — तथा प्रति, विना, परितः, अभितः इत्येतेषां योगे द्वितीया ।', hi: 'क्रिया का कर्म (किसे/क्या?), गंतव्य स्थान, तथा «प्रति, विना, परितः» के साथ द्वितीया लगती है ।', kn: 'ಕ್ರಿಯೆಯ ಕರ್ಮಪದ, ಗಮ್ಯಸ್ಥಾನ ಮತ್ತು «ಪ್ರತಿ, ವಿನಾ, ಪರಿತಃ» ಪದಗಳ ಯೋಗದಲ್ಲಿ ದ್ವಿತೀಯಾ.' },
      plain: { en: 'Answers "WHOM?" or "WHAT?" receives the action (अन्धकारं नाशयति = "destroys darkness"), or "WHERE TO?" with verbs of going (वनम् अगच्छत् = "went to the forest").', dev: '«कम् / किम्?» अथवा गमनक्रियायां «कुत्र?» इति प्रश्नानाम् उत्तरं द्वितीयायां भवति ।', hi: '«किसे/क्या?» (अन्धकारं नाशयति) या जाने के स्थान (वनम् अगच्छत्) में द्वितीया विभक्ति लगती है ।', kn: '«ಯಾರನ್ನು/ಏನನ್ನು?» ಅಥವಾ ಹೋಗುವ ಸ್ಥಳಕ್ಕೆ (ವನಮ್ ಅಗಚ್ಛತ್) ದ್ವಿತೀಯಾ ವಿಭಕ್ತಿ.' },
      howToSpot: { en: 'Most singular Accusatives end in -म् (पाठम्, दिशम्, रामम्)! Plurals: -आन् (पाठान्) / -आः / -आनि.', dev: 'एकवचने प्रायः -म् अन्तः (रामम्, दिशम्, पाठम्) ।', hi: 'एकवचन में अधिकतर «-म्» (रामम्, वनम्, पाठम्) दिखता है!', kn: 'ಏಕವಚನದಲ್ಲಿ ಬಹುತೇಕ «-ಮ್» ಅಂತ್ಯವಿರುತ್ತದೆ (ರಾಮಮ್, ವನಮ್).' },
      examples: [
        { dev: 'गां पयो दोग्धि', gloss: { en: 'Double-accusative (Dvikarmaka): milks milk from the cow', dev: 'द्विकर्मकम् (गाम् + पयः)', hi: 'गाय से दूध (दो कर्म)', kn: 'ಹಸುವಿನಿಂದ ಹಾಲು (ದ್ವಿಕರ್ಮಕ)' }, key: '3.1' },
      ],
      related: ['vibhakti', 'karaka', 'prathama', 'trtiya'],
      filter: { field: 'vibhakti', value: 'द्वितीया (2nd · Acc)' },
    },
    {
      id: 'trtiya', cat: 'nominal', dev: 'तृतीया विभक्तिः', iast: 'Tṛtīyā (3rd · Instrumental)',
      title: { en: '3rd Case · Tṛtīyā (Instrumental · By / With)', dev: 'तृतीया विभक्तिः (करणम् / अनुक्तकर्ता)', hi: 'तृतीया विभक्ति (करण · द्वारा / से / साथ)', kn: 'ತೃತೀಯಾ ವಿಭಕ್ತಿ (ಕರಣ · ಇಂದ / ಜೊತೆ)' },
      etymology: { en: 'Third case — expresses the Instrument/Means (Karaṇa), accompaniment (with सह / सहित), and the Agent ("by X") in Passive sentences!', dev: 'कर्तृकरणयोस्तृतीया (पा. २.३.१८) तथा सहयुक्तेऽप्रधाने — साधने, कर्मणिकर्तरि, सहयोगे च तृतीया ।', hi: 'साधन (किससे?), «सह/सहित» के योग में, तथा कर्मवाच्य में कर्ता («द्वारा») के लिए तृतीया लगती है ।', kn: 'ಸಾಧನ (ಯಾವುದರಿಂದ), «ಸಹ/ಸಹಿತ» ಯೋಗದಲ್ಲಿ ಮತ್ತು ಕರ್ಮಣಿ ಪ್ರಯೋಗದ ಕರ್ತೃವಿಗೆ ತೃತೀಯಾ.' },
      plain: { en: 'Answers "BY WHAT?" or "WITH WHOM?" (दक्षिणहस्तेन = "with the right hand", सूर्योपासनया = "through sun-worship", सीतया पूजितः = "honoured by Sītā").', dev: '«केन साधनेन?» अथवा कर्मणि «केन कृतम्?» इति बोधयति ।', hi: '«किस साधन से?» या कर्मवाच्य में «किसके द्वारा?» बताती है (सूर्यस्य भासा, सीतया पूजितः) ।', kn: '«ಯಾವುದರಿಂದ?» ಅಥವಾ ಕರ್ಮಣಿಯಲ್ಲಿ «ಯಾರಿಂದ?» ಎಂಬುದನ್ನು ತಿಳಿಸುತ್ತದೆ.' },
      howToSpot: { en: 'Look for -एन/-एण (Masc/Neut Sg: हस्तेन), -अया (Fem Sg: भासा, सीतया), -ऐः/-भिः (Pl: देवैः, मन्त्रिभिः).', dev: 'चिह्नानि — -एन/-एण, -अया, -आ, बहुवचने -ऐः/-भिः ।', hi: 'चिह्न: -एन/-एण, -अया, बहुवचन में -ऐः/-भिः (देवैः, मन्त्रिभिः) ।', kn: 'ಗುರುತುಗಳು: -ಏನ/-ಏಣ, -ಅಯಾ, ಬಹುವಚನದಲ್ಲಿ -ಐಃ/-ಭಿಃ.' },
      examples: [
        { dev: 'सूर्यस्य भासा', gloss: { en: 'by the light of the Sun', dev: 'भासा (तृतीया एक.)', hi: 'सूर्य के प्रकाश से', kn: 'ಸೂರ್ಯನ ಬೆಳಕಿನಿಂದ' }, key: '1.7' },
        { dev: 'सीतया मुक्ताहारेण पूजितः', gloss: { en: 'honoured BY Sītā WITH a pearl necklace', dev: 'अनुक्तकर्ता + करणम्', hi: 'सीता द्वारा + हार से', kn: 'ಸೀತೆಯಿಂದ + ಮುತ್ತಿನ ಹಾರದಿಂದ' }, key: '5.5' },
      ],
      related: ['vibhakti', 'karaka', 'prayoga', 'karmani'],
      filter: { field: 'vibhakti', value: 'तृतीया (3rd · Inst)' },
    },
    {
      id: 'caturthi', cat: 'nominal', dev: 'चतुर्थी विभक्तिः', iast: 'Caturthī (4th · Dative)',
      title: { en: '4th Case · Caturthī (Dative · To / For)', dev: 'चतुर्थी विभक्तिः (सम्प्रदानम्)', hi: 'चतुर्थी विभक्ति (संप्रदान · के लिए / को)', kn: 'ಚತುರ್ಥೀ ವಿಭಕ್ತಿ (ಸಂಪ್ರದಾನ · ಗೆ / ಗಾಗಿ)' },
      etymology: { en: 'Fourth case — marks the Recipient of giving (Sampradāna), Purpose (Tādarthya), and salutation with नमः / मङ्गलम्.', dev: 'चतुर्थी सम्प्रदाने (पा. २.३.१३) — दाने, प्रयोजने, नमः-स्वस्ति-मङ्गलयोगे च चतुर्थी ।', hi: 'देने के पात्र (किसे दिया?), उद्देश्य (किसके लिए?) तथा «नमः / मंगलम्» के साथ चतुर्थी लगती है ।', kn: 'ಕೊಡುವಾಗ ಪಡೆಯುವವನಿಗೆ, ಪ್ರಯೋಜನಕ್ಕೆ ಮತ್ತು «ನಮಃ / ಮಂಗಳಮ್» ಯೋಗದಲ್ಲಿ ಚತುರ್ಥಿ.' },
      plain: { en: 'Answers "TO WHOM?" (तस्मै ददुः = "they gave to him") or "FOR WHAT PURPOSE?" (भोजनाय = "for food", कोसलेन्द्राय मङ्गलम् = "auspiciousness to the Lord of Kosala").', dev: '«कस्मै / किमर्थम्?» इति प्रश्नानाम् उत्तरं चतुर्थ्यां भवति ।', hi: '«किसे?» (तस्मै ददुः) या «किसके लिए?» (भोजनाय, कोसलेन्द्राय मङ्गलम्) का उत्तर चतुर्थी में होता है ।', kn: '«ಯಾರಿಗೆ?» ಅಥವಾ «ಯಾವುದಕ್ಕಾಗಿ?» ಪ್ರಶ್ನೆಗಳಿಗೆ ಉತ್ತರ ಚತುರ್ಥೀ ವಿಭಕ್ತಿ.' },
      howToSpot: { en: 'Look for -आय (a-stem: भरताय, भोजनाय), -अये (i-stem: गुणाब्धये), -अवै (u-stem: गुरवे), -स्मइ (pronouns: तस्मै).', dev: 'चिह्नानि — -आय, -अये, -अवै, -स्मै (तस्मै), बहुवचने -भ्यः ।', hi: 'चिह्न: -आय (भरताय), -अये (गुणाब्धये), -स्मै (तस्मै), बहुवचन -भ्यः ।', kn: 'ಗುರುತುಗಳು: -ಆಯ, -ಅಯೇ, -ಸ್ಮೈ, ಬಹುವಚನ -ಭ್ಯಃ.' },
      examples: [
        { dev: 'मङ्गलं कोसलेन्द्राय महनीयगुणाब्धये', gloss: { en: 'Auspiciousness to Śrī Rāma (4th Sg)', dev: 'चतुर्थी एकवचनम्', hi: 'कोसलनरेश को मंगल हो', kn: 'ಕೋಸಲೇಂದ್ರನಿಗೆ ಮಂಗಳವಾಗಲಿ' }, key: '5.8' },
      ],
      related: ['vibhakti', 'karaka', 'pancami'],
      filter: { field: 'vibhakti', value: 'चतुर्थी (4th · Dat)' },
    },
    {
      id: 'pancami', cat: 'nominal', dev: 'पञ्चमी विभक्तिः', iast: 'Pañcamī (5th · Ablative)',
      title: { en: '5th Case · Pañcamī (Ablative · From / Because of / Than)', dev: 'पञ्चमी विभक्तिः (अपादानम्)', hi: 'पंचमी विभक्ति (अपादान · से अलग / कारण / तुलना)', kn: 'ಪಂಚಮೀ ವಿಭಕ್ತಿ (ಅಪಾದಾನ · ಇಂದ / ಕಾರಣ / ಕ್ಕಿಂತ)' },
      etymology: { en: 'Fifth case — marks Separation/Source (Apādāna), Cause/Reason (Hetu), Comparison (with -तर "more than"), and prepositions like पूर्वम् ("before") & परम् ("after").', dev: 'अपादाने पञ्चमी — विश्लेषे, हेतौ, पूर्व-पर-योगे, तरप्-तुलनायां च पञ्चमी ।', hi: 'अलग होने (पङ्कात् निरगच्छत्), कारण (भोज्यालाभात्), तुलना (प्राणात् प्रियतरः) तथा «पूर्वम्/परम्» के साथ पंचमी लगती है ।', kn: 'ಬೇರ್ಪಡುವಿಕೆ (ಪಂಕಾತ್), ಕಾರಣ (ಭೋಜ್ಯಾಲಾಭಾತ್), ಹೋಲಿಕೆ (ಪ್ರಾಣಾತ್ ಪ್ರಿಯತರಃ) ಮತ್ತು «ಪೂರ್ವಮ್/ಪರಮ್» ಯೋಗದಲ್ಲಿ ಪಂಚಮಿ.' },
      plain: { en: 'Answers "FROM WHERE?" (पङ्कात् निरगच्छत् = "came out of the mud"), "WHY?" (भोज्यालाभात् = "due to lack of food"), or "THAN WHAT?" (प्राणात् प्रियतराय = "dearer than life").', dev: '«कस्मात् स्थानात् / कारणात्?» इति बोधयति ।', hi: '«कहाँ से?», «किस कारण से?» और «किससे बढ़कर?» बताती है ।', kn: '«ಎಲ್ಲಿಂದ?», «ಯಾವ ಕಾರಣದಿಂದ?» ಮತ್ತು «ಯಾವುದಕ್ಕಿಂತ?» ತಿಳಿಸುತ್ತದೆ.' },
      howToSpot: { en: 'Look for -आत् (a-stem Sg: भास्करात्, पङ्कात्, प्राणात्), -अः (consonant/i/u-stems), -भ्यः (Pl).', dev: 'चिह्नानि — एकवचने प्रायः -आत् (पङ्कात्, प्राणात्, विनयात्) ।', hi: 'एकवचन में अक्सर «-आत्» (पङ्कात्, सूर्योदयात्, विनयात्) दिखता है!', kn: 'ಏಕವಚನದಲ್ಲಿ ಬಹುತೇಕ «-ಆತ್» (ಪಂಕಾತ್, ಪ್ರಾಣಾತ್, ವಿನಯಾತ್) ಕಾಣುತ್ತದೆ.' },
      examples: [
        { dev: 'पङ्कात् निरगच्छत्', gloss: { en: 'came out FROM the mud', dev: 'अपादाने पञ्चमी', hi: 'कीचड़ से बाहर निकली', kn: 'ಕೆಸರಿನಿಂದ ಹೊರಬಂದಿತು' }, key: '2.5' },
        { dev: 'प्राणात् प्रियतराय', gloss: { en: 'dearer THAN life', dev: 'तुलनायां पञ्चमी', hi: 'प्राणों से भी प्रिय', kn: 'ಪ್ರಾಣಕ್ಕಿಂತ ಪ್ರಿಯನಾದ' }, key: '5.6' },
      ],
      related: ['vibhakti', 'karaka', 'sasthi'],
      filter: { field: 'vibhakti', value: 'पञ्चमी (5th · Abl)' },
    },
    {
      id: 'sasthi', cat: 'nominal', dev: 'षष्ठी विभक्तिः', iast: 'Ṣaṣṭhī (6th · Genitive)',
      title: { en: '6th Case · Ṣaṣṭhī (Genitive · Of / Possessive)', dev: 'षष्ठी विभक्तिः (सम्बन्धः)', hi: 'षष्ठी विभक्ति (संबंध · का / के / की)', kn: 'ಷಷ್ಠೀ ವಿಭಕ್ತಿ (ಸಂಬಂಧ · ದ / ನ / ರ)' },
      etymology: { en: 'Sixth case — links one noun to another noun (Sambandha: ownership, kinship, part-whole). Not counted among the 6 Kārakas because it connects noun-to-noun rather than directly to the verb.', dev: 'षष्ठी शेषे (पा. २.३.५०) — स्वस्वामिभावादि-सम्बन्धे षष्ठी ।', hi: 'दो संज्ञाओं के बीच संबंध («का/के/की») दर्शाती है, जैसे «सूर्यस्य प्रकाशः», «शकटस्य चक्रम्» ।', kn: 'ಎರಡು ನಾಮಪದಗಳ ನಡುವಿನ ಸಂಬಂಧವನ್ನು («ನ/ದ/ರ») ತಿಳಿಸುತ್ತದೆ — ಉದಾ: ಸೂರ್ಯಸ್ಯ ಪ್ರಕಾಶಃ.' },
      plain: { en: 'Answers "WHOSE?" or "OF WHAT?" (सूर्यस्य प्रकाशः = "the light of the sun", तस्य = "his", मम = "my").', dev: '«कस्य / कस्याः / केषाम्?» इति प्रश्नस्य उत्तरं षष्ठ्यां भवति ।', hi: '«किसका / किसकी / किसके?» का उत्तर षष्ठी में होता है ।', kn: '«ಯಾರ / ಯಾವುದರ?» ಪ್ರಶ್ನೆಗೆ ಉತ್ತರ ಷಷ್ಠೀ ವಿಭಕ್ತಿ.' },
      howToSpot: { en: 'Look for -अस्य (Masc/Neut Sg: सूर्यस्य, रामस्य), -आयाः (Fem Sg: नद्याः), -आनाम्/-आम् (Pl: सर्वभूतानाम्, महताम्).', dev: 'चिह्नानि — -स्य (सूर्यस्य), -आयाः (सीतायाः), बहुवचने -आनाम्/-आम् ।', hi: 'चिह्न: -स्य (सूर्यस्य), -आयाः (सीतायाः), बहुवचन में -आनाम्/-आम् ।', kn: 'ಗುರುತುಗಳು: -ಸ್ಯ, -ಆಯಾಃ, ಬಹುವಚನದಲ್ಲಿ -ಆನಾಮ್/-ಆಮ್.' },
      examples: [
        { dev: 'शकटस्य चक्रम्', gloss: { en: 'wheel OF the cart', dev: 'षष्ठी एकवचनम्', hi: 'गाड़ी का पहिया', kn: 'ಬಂಡಿಯ ಚಕ್ರ' }, key: '2.2' },
      ],
      related: ['vibhakti', 'karaka', 'tatpurusa'],
      filter: { field: 'vibhakti', value: 'षष्ठी (6th · Gen)' },
    },
    {
      id: 'saptami', cat: 'nominal', dev: 'सप्तमी विभक्तिः', iast: 'Saptamī (7th · Locative)',
      title: { en: '7th Case · Saptamī (Locative · In / On / At / When)', dev: 'सप्तमी विभक्तिः (अधिकरणम्)', hi: 'सप्तमी विभक्ति (अधिकरण · में / पर / कब)', kn: 'ಸಪ್ತಮೀ ವಿಭಕ್ತಿ (ಅಧಿಕರಣ · ಅಲ್ಲಿ / ಮೇಲೆ / ಯಾವಾಗ)' },
      etymology: { en: 'Seventh case — marks Location in space or time (Adhikaraṇa), plus the Locative Absolute (Sati Saptamī).', dev: 'सप्तम्यधिकरणे च (पा. २.३.३६) — देशे, काले, विषये, सतिसप्तम्यां च सप्तमी ।', hi: 'स्थान («कहाँ?»), समय («कब?») तथा सतिसप्तमी («ऐसा होने पर») में सप्तमी विभक्ति लगती है ।', kn: 'ಸ್ಥಳ («ಎಲ್ಲಿ?»), ಕಾಲ («ಯಾವಾಗ?») ಮತ್ತು ಸತಿ ಸಪ್ತಮಿಯಲ್ಲಿ ಸಪ್ತಮೀ ವಿಭಕ್ತಿ.' },
      plain: { en: 'Answers "WHERE?" (पूर्वस्यां दिशि = "in the east", वने = "in the forest"), "WHEN?" (मध्याह्ने = "at noon", उषसि = "at dawn"), or "WHEN X HAPPENS..." (एवं कृते = "when thus done").', dev: '«कुत्र / कदा / कस्मिन् सति?» इति बोधयति ।', hi: '«कहाँ?» (वने, दिशि), «कब?» (मध्याह्ने, उषसि) और «किस अवस्था में?» बताती है ।', kn: '«ಎಲ್ಲಿ?» (ವನೇ, ದಿಶಿ), «ಯಾವಾಗ?» (ಮಧ್ಯಾಹ್ನೇ, ಉಷಸಿ) ತಿಳಿಸುತ್ತದೆ.' },
      howToSpot: { en: 'Look for -ए (a-stem: वने, पङ्के), -आयाम्/-स्याम् (Fem: रथ्यायाम्, पूर्वस्याम्), -इ (consonant-stems: दिशि, उषसि, भुवि), -एषु/-सु (Pl: वर्षासु, विदेशेषु).', dev: 'चिह्नानि — -ए (वने), -आयाम् (रथ्यायाम्), -इ (दिशि, उषसि), बहुवचने -सु/-षु ।', hi: 'चिह्न: -ए (वने), -आयाम् (रथ्यायाम्), -इ (दिशि), बहुवचन -सु/-षु ।', kn: 'ಗುರುತುಗಳು: -ಏ (ವನೇ), -ಆಯಾಮ್, -ಇ (ದಿಶಿ, ಉಷಸಿ), ಬಹುವಚನ -ಸು/-ಷು.' },
      examples: [
        { dev: 'पूर्वस्यां दिशि', gloss: { en: 'in the eastern direction', dev: 'देशाधिकरणम्', hi: 'पूर्व दिशा में', kn: 'ಪೂರ್ವ ದಿಕ್ಕಿನಲ್ಲಿ' }, key: '1.1' },
        { dev: 'प्रदीप्ते वह्निना गृहे', gloss: { en: 'when the house is ablaze (Sati Saptamī)', dev: 'सतिसप्तमी', hi: 'घर में आग लगने पर', kn: 'ಮನೆಗೆ ಬೆಂಕಿ ಬಿದ್ದಾಗ (ಸತಿ ಸಪ್ತಮಿ)' }, key: '35.4' },
      ],
      related: ['vibhakti', 'karaka', 'sati_saptami'],
      filter: { field: 'vibhakti', value: 'सप्तमी (7th · Loc)' },
    },
    {
      id: 'sambodhana', cat: 'nominal', dev: 'सम्बोधनम्', iast: 'Sambodhana (Vocative)',
      title: { en: 'Sambodhana (Vocative · Direct Address)', dev: 'सम्बोधनम् (आह्वानम्)', hi: 'संबोधन (किसी को पुकारना)', kn: 'ಸಂಬೋಧನೆ (ಕರೆಯುವ ರೂಪ)' },
      etymology: { en: 'Used when directly calling or addressing someone (often with हे / भोः / रे). Pāṇini treats it as a variant of Prathamā (सम्बोधने च).', dev: 'आभिमुख्येन सम्बोधने प्रयुज्यमानं रूपम् (हे, भोः, रे इत्येतैः सह) ।', hi: 'जब किसी को सीधे पुकारा जाए (हे राम! भो मूढ! भगवन्!) ।', kn: 'ಯಾರನ್ನಾದರೂ ನೇರವಾಗಿ ಕರೆಯುವಾಗ ಬಳಸುವ ರೂಪ (ಭೋ ಮೂಢ! ಭಗವನ್!).' },
      plain: { en: 'Often drops the final visarga of Masc a-stems (मूढः → भो मूढ!, बालः → हे बाल!) or shortens consonant stems (भगवान् → भगवन्!).', dev: 'पुंलिङ्गे अकारान्ते विसर्गः न भवति (भो मूढ! हे बाल!) ।', hi: 'अकारांत पुल्लिंग एकवचन में विसर्ग हट जाता है (मूढः → भो मूढ!) ।', kn: 'ಅಕಾರಾಂತ ಪುಂಲಿಂಗ ಏಕವಚನದಲ್ಲಿ ವಿಸರ್ಗ ಇರುವುದಿಲ್ಲ (ಭೋ ಮೂಢ!).' },
      howToSpot: { en: 'Usually paired with exclamation marks or particles भोः, हे, रे, अरे.', dev: 'प्रायः «हे / भोः / रे» इति पदैः सह दृश्यते ।', hi: 'अक्सर «भोः, हे, रे» के साथ आता है ।', kn: 'ಸಾಮಾನ್ಯವಾಗಿ «ಹೇ / ಭೋಃ / ರೇ» ಪದಗಳೊಡನೆ ಬರುತ್ತದೆ.' },
      examples: [
        { dev: 'भो मूढ!', gloss: { en: 'O fool!', dev: 'सम्बोधनम् एक.', hi: 'अरे मूर्ख!', kn: 'ಎಲೈ ಮೂಢನೇ!' }, key: '2.4' },
        { dev: 'भगवन् !', gloss: { en: 'O Revered Sir!', dev: 'भगवत् सम्बोधनम्', hi: 'हे भगवन्!', kn: 'ಭಗವನ್!' }, key: '29.4' },
      ],
      related: ['vibhakti', 'prathama'],
      filter: { field: 'vibhakti', value: 'सम्बोधनम् (Voc)' },
    },
    {
      id: 'sati_saptami', cat: 'nominal', dev: 'सतिसप्तमी', iast: 'Sati Saptamī (Locative Absolute)',
      title: { en: 'Sati Saptamī (Locative Absolute · "When X happened…")', dev: 'सतिसप्तमी (भावलक्षणसप्तमी)', hi: 'सतिसप्तमी («ऐसा होने पर…»)', kn: 'ಸತಿ ಸಪ್ತಮಿ («ಹೀಗೆ ನಡೆದಾಗ…»)' },
      etymology: { en: 'Named after सति (Loc Sg of सत् "being"), which may be stated or implied alongside a noun + participle in 7th case (यस्य च भावेन भावलक्षणम्, Pāṇ. 2.3.37).', dev: 'यस्य च भावेन भावलक्षणम् — एकस्यां क्रियायां सत्याम् अन्या क्रिया यदा भवति तदा पूर्वस्यां सप्तमी ।', hi: 'जब एक घटना के होने पर दूसरी घटना हो, तो पहली घटना के कर्ता और कृदंत दोनों में सप्तमी विभक्ति लगती है ।', kn: 'ಒಂದು ಕ್ರಿಯೆ ನಡೆದಾಗ ಇನ್ನೊಂದು ಕ್ರಿಯೆ ನಡೆದರೆ ಮೊದಲನೆಯ ಘಟನೆಯ ಕರ್ತೃ ಮತ್ತು ಕೃದಂತಕ್ಕೆ ಸಪ್ತಮಿ ಬರುತ್ತದೆ.' },
      plain: { en: 'Sanskrit\'s sleek way to say "When the sun rises…", "Once the house is on fire…", or "When the driver did so…" without even needing the word यदा ("when")!', dev: '«यदा» इति पदं विनापि «तस्मिन् जाते सति» इति समयभावसूचकः सुगमः प्रयोगः ।', hi: 'बिना «जब» कहे समय या परिस्थिति बताने का सुंदर तरीका: «एवं कृते» (ऐसा करने पर), «गृहे प्रदीप्ते सति» (घर जलने पर) ।', kn: '«ಯಾವಾಗ» ಎಂಬ ಪದವಿಲ್ಲದೆಯೇ «ಹೀಗೆ ಮಾಡಿದಾಗ» (ಏವಂ ಕೃತೇ), «ಸೂರ್ಯೋದಯವಾದಾಗ» (ಭಾನಾವುದಿತೇ ಸತಿ) ಎಂದು ಹೇಳುವ ಸುಂದರ ಪ್ರಯೋಗ.' },
      howToSpot: { en: 'Look for a noun + participle both in 7th case (often followed by सति), e.g., भानावुदिते सति, शाकटिकेन तथा कृते.', dev: 'कर्तृपदं कृदन्तं च उभयमपि सप्तम्यां तिष्ठतः (प्रायः «सति» पदेन सह) ।', hi: 'संज्ञा और कृदंत दोनों सप्तमी विभक्ति में होते हैं (अक्सर «सति» के साथ) ।', kn: 'ನಾಮಪದ ಮತ್ತು ಕೃದಂತ ಎರಡೂ ಸಪ್ತಮಿಯಲ್ಲಿರುತ್ತವೆ (ಅನೇಕ ವೇಳೆ «ಸತಿ» ಜೊತೆ).' },
      examples: [
        { dev: 'एवं कृतेऽहं ते साहाय्यं करिष्यामि', gloss: { en: 'When you do thus, I will help you', dev: 'एवं कृते (सतिसप्तमी)', hi: 'ऐसा करने पर मैं सहायता करूँगा', kn: 'ಹೀಗೆ ಮಾಡಿದಾಗ ನಾನು ಸಹಾಯ ಮಾಡುತ್ತೇನೆ' }, key: '2.4' },
        { dev: 'प्रदीप्ते वह्निना गृहे', gloss: { en: 'when the house is aflame (Lesson 35 Note 2!)', dev: 'गृहे प्रदीप्ते सति', hi: 'घर में आग लग जाने पर', kn: 'ಮನೆಗೆ ಬೆಂಕಿ ಬಿದ್ದಾಗ' }, key: '35.4' },
      ],
      related: ['saptami', 'kta'],
    },

    /* ===================== 3. VERBAL GRAMMAR ===================== */
    {
      id: 'dhatu', cat: 'verbal', dev: 'धातुः', iast: 'Dhātu (Verbal Root)',
      title: { en: 'Dhātu (Verbal Root Seed)', dev: 'धातुः (क्रियायाः मूलबीजम्)', hi: 'धातु (क्रिया का मूल बीज)', kn: 'ಧಾತು (ಕ್ರಿಯೆಯ ಮೂಲ ಬೀಜ)' },
      etymology: { en: 'दधाति अर्थम् इति धातुः — the atomic root seed of action (like भू to be, गम् to go, पठ् to read, कृ to do) from which verbs AND nouns grow.', dev: 'क्रियावाचकं मूलरूपं धातुः (भूवादयो धातवः, पा. १.३.१) — यथा गम्, पठ्, कृ, दृश् ।', hi: 'क्रिया का मूल रूप (जैसे गम्, पठ्, कृ, भू) जिससे सभी काल के क्रियापद और अनेक संज्ञाएँ बनती हैं ।', kn: 'ಕ್ರಿಯೆಯ ಮೂಲ ರೂಪ (ಗಮ್, ಪಠ್, ಕೃ, ಭೂ) — ಇದರಿಂದಲೇ ಎಲ್ಲಾ ಕಾಲದ ಕ್ರಿಯಾಪದಗಳೂ ಅನೇಕ ನಾಮಪದಗಳೂ ಹುಟ್ಟುತ್ತವೆ.' },
      plain: { en: 'Around ~2,000 Sanskrit roots power the entire language! Add prefixes (Upasarga) before a Dhātu and endings (Pratyaya) after it to build verbs, causals, passives, gerunds, and nouns.', dev: 'एकस्मादेव धातोः उपसर्ग-प्रत्यययोगेन शतशः पदानि जायन्ते — यथा गम् → गच्छति, आगच्छति, गत्वा, गन्तुम्, गतिः ।', hi: 'एक ही धातु से उपसर्ग और प्रत्यय जोड़कर दर्जनों शब्द बनते हैं: गम् → गच्छति, अगच्छत्, गत्वा, गन्तुम्, गतिः ।', kn: 'ಒಂದೇ ಧಾತುವಿಗೆ ಉಪಸರ್ಗ-ಪ್ರತ್ಯಯ ಸೇರಿಸಿ ಹಲವು ಪದಗಳು ಹುಟ್ಟುತ್ತವೆ: ಗಮ್ → ಗಚ್ಛತಿ, ಅಗಚ್ಛತ್, ಗತ್ವಾ, ಗಂತುಮ್.' },
      howToSpot: { en: 'Listed under "Dhātu" on every verb card in Full Pāṇini mode, along with its Gaṇa number (1–10) and Pada (P/A/U).', dev: 'पूर्णपाणिनीयदर्शने «धातुः» इति कोष्ठके गणेन पदेन च सह दर्शितः ।', hi: 'पूर्ण पाणिनीय दृश्य में हर क्रिया कार्ड पर धातु, गण (१–१०) और पद (P/A/U) लिखा होता है ।', kn: 'ಪೂರ್ಣ ಪಾಣಿನೀಯ ನೋಟದಲ್ಲಿ ಪ್ರತಿ ಕ್ರಿಯಾ ಕಾರ್ಡ್‌ನಲ್ಲಿ ಧಾತು, ಗಣ ಮತ್ತು ಪದ ತೋರಿಸಲಾಗುತ್ತದೆ.' },
      examples: [
        { dev: 'पठ् → पठन्ति / अपठत् / पाठयति / पठ्यते', gloss: { en: 'read / read (past) / teaches / is read', dev: 'पठ् धातोः विविधानि रूपाणि', hi: 'पठ् धातु के विभिन्न रूप', kn: 'ಪಠ್ ಧಾತುವಿನ ವಿವಿಧ ರೂಪಗಳು' }, key: '1.4' },
      ],
      related: ['tinganta', 'gana', 'upasarga', 'lakara', 'nijanta'],
    },
    {
      id: 'gana', cat: 'verbal', dev: 'गणः', iast: 'Gaṇa (Verb Class 1–10)',
      title: { en: 'Gaṇa (The 10 Verb Conjugation Classes)', dev: 'गणः (दश धातुरूपगणाः)', hi: 'गण (धातुओं के १० वर्ग)', kn: 'ಗಣ (೧೦ ಧಾತು ವರ್ಗಗಳು)' },
      etymology: { en: 'Pāṇini grouped all Sanskrit roots into 10 classes (Gaṇas), each named after its first verb: 1 Bhvādi (भू), 2 Adādi (अद्), 3 Juhotyādi (हु), 4 Divādi (दिव्), 5 Svādi (सु), 6 Tudādi (तुद्), 7 Rudhādi (रुध्), 8 Tanādi (तन्), 9 Kryādi (क्री), 10 Curādi (चुर्).', dev: 'भ्वादि (१), अदादि (२), जुहोत्यादि (३), दिवादि (४), स्वादि (५), तुदादि (६), रुधादि (७), तनादि (८), क्र्यादि (९), चुरादि (१०) ।', hi: 'पाणिनि ने सभी धातुओं को १० गणों में बाँटा है — हर गण अपना विशेष चिह्न (विकरण) जोड़कर वर्तमानकाल बनाता है ।', kn: 'ಪಾಣಿನಿ ಎಲ್ಲಾ ಧಾತುಗಳನ್ನು ೧೦ ಗಣಗಳಾಗಿ ವಿಂಗಡಿಸಿದ್ದಾನೆ — ಪ್ರತಿ ಗಣವೂ ತನ್ನದೇ ವಿಕರಣ ಪ್ರತ್ಯಯವನ್ನು ಸೇರಿಸುತ್ತದೆ.' },
      plain: { en: 'A root\'s Gaṇa tells you what "connector piece" (Vikaraṇa) goes between the root and the ending in Present/Past/Imperative/Optative — e.g. 1st class adds -अ- (भवति), 4th adds -य- (नश्यति), 10th adds -अय- (चोदयति).', dev: 'गणः धातु-तिङ्-प्रत्यययोः मध्ये योजनीयं विकरणं सूचयति — यथा १ भ्वादि (-अ-), ४ दिवादि (-य-), १० चुरादि (-अय-) ।', hi: 'गण बताता है कि धातु और प्रत्यय के बीच कौन-सा विकरण जुड़ेगा: जैसे १ भ्वादि (-अ-), ४ दिवादि (-य-), १० चुरादि (-अय-) ।', kn: 'ಧಾತು ಮತ್ತು ಪ್ರತ್ಯಯದ ನಡುವೆ ಯಾವ ವಿಕರಣ ಸೇರಬೇಕು ಎಂಬುದನ್ನು ಗಣ ತಿಳಿಸುತ್ತದೆ (೧: -ಅ-, ೪: -ಯ-, ೧೦: -ಅಯ-).' },
      howToSpot: { en: 'Shown right beside the Dhātu (e.g., 1P = 1st Gaṇa Parasmaipada; 2A = 2nd Gaṇa Ātmanepada). Classes 1, 4, 6, 10 are the easiest "thematic" (-a) classes!', dev: 'धातोः पार्श्वे अङ्केन (१–१०) सूचितः । १, ४, ६, १० गणाः सरलाः अकारान्ताङ्गाः ।', hi: 'धातु के पास १–१० संख्या से दिखाया जाता है । गण १, ४, ६, १० सबसे सरल हैं ।', kn: 'ಧಾತುವಿನ ಪಕ್ಕದಲ್ಲಿ ೧–೧೦ ಸಂಖ್ಯೆಯಿಂದ ತೋರಿಸಲಾಗುತ್ತದೆ.' },
      examples: [
        { dev: 'दोग्धि (2nd) · ददाति (3rd) · अच्छिनत् (7th) · जानाति (9th)', gloss: { en: 'Different classes in Prathamādarśa', dev: 'विविधगणानां क्रियापदानि', hi: 'विभिन्न गणों की क्रियाएँ', kn: 'ವಿವಿಧ ಗಣಗಳ ಕ್ರಿಯಾಪದಗಳು' }, key: '3.1' },
      ],
      related: ['dhatu', 'tinganta', 'lakara', 'pada'],
    },
    {
      id: 'lakara', cat: 'verbal', dev: 'लकारः', iast: 'Lakāra (Tense & Mood)',
      title: { en: 'Lakāra (Sanskrit Tenses & Moods)', dev: 'लकारः (कालः अर्थश्च)', hi: 'लकार (काल और भाव)', kn: 'ಲಕಾರ (ಕಾಲ ಮತ್ತು ಅರ್ಥ)' },
      etymology: { en: 'Called "Lakāra" because all 10 Pāṇinian tense/mood codes start with the letter ल् (लट्, लङ्, लिट्, लुङ्, लृट्, लोट्, विधिलिङ्…).', dev: 'लकारादित्वेन «लकारः» इति संज्ञा — लट् (वर्तमानः), लङ्/लिट्/लुङ् (भूतः), लृट् (भविष्यत्), लोट् (आज्ञा), विधिलिङ् (विधिः) ।', hi: 'सभी १० काल-संकेत «ल्» से शुरू होते हैं (लट्, लङ्, लिट्, लुङ्, लृट्, लोट्, लिङ्), इसलिए इन्हें «लकार» कहते हैं ।', kn: 'ಎಲ್ಲಾ ೧೦ ಕಾಲಸೂಚಕಗಳೂ «ಲ್» ಅಕ್ಷರದಿಂದ ಆರಂಭವಾಗುವುದರಿಂದ ಇವುಗಳಿಗೆ «ಲಕಾರ» ಎಂಬ ಹೆಸರು.' },
      plain: { en: 'Tells you WHEN the action happens (Present, Past, Future) OR what MOOD it expresses (Command/Prayer, "Should/Would"). In Saṁskṛta Prathamādarśa, 7 Lakāras cover nearly every verb!', dev: 'क्रियायाः कालं (वर्तमान-भूत-भविष्यत्) भावं च (आज्ञा, प्रार्थना, विधिः) दर्शयति ।', hi: 'क्रिया का समय (वर्तमान, भूत, भविष्यत्) या भाव (आज्ञा, प्रार्थना, चाहिए) बताता है ।', kn: 'ಕ್ರಿಯೆಯ ಕಾಲ (ವರ್ತಮಾನ, ಭೂತ, ಭವಿಷ್ಯತ್) ಮತ್ತು ಭಾವವನ್ನು (ಆಜ್ಞೆ, ಪ್ರಾರ್ಥನೆ, ವಿಧಿ) ತಿಳಿಸುತ್ತದೆ.' },
      howToSpot: { en: 'Tap any specific Lakāra below to inspect its exact pattern & examples from the book:', dev: 'अधः प्रत्येकं लकारं स्पृष्ट्वा तस्य चिह्नम् उदाहरणं च पश्यतु:', hi: 'नीचे किसी भी लकार पर क्लिक करके उसकी पहचान और उदाहरण देखें:', kn: 'ಕೆಳಗಿನ ಯಾವುದೇ ಲಕಾರ ಒತ್ತಿ ಅದರ ಗುರುತು ಮತ್ತು ಉದಾಹರಣೆ ನೋಡಿ:' },
      examples: [
        { dev: 'उदयते (लट्) · अनयत् (लङ्) · चुक्रोश (लिट्) · अभूत् (लुङ्) · करिष्यामि (लृट्) · उत्तिष्ठ (लोट्) · इच्छेत् (विधिलिङ्)', gloss: { en: 'All 7 Lakāras appear in Lessons 1–2!', dev: 'सप्त अपि लकाराः पाठ १–२ मध्ये दृश्यन्ते!', hi: 'सात मुख्य लकार पहले दो पाठों में ही!', kn: 'ಏಳೂ ಲಕಾರಗಳು ಮೊದಲ ಎರಡು ಪಾಠಗಳಲ್ಲೇ ಇವೆ!' }, key: '2.4' },
      ],
      related: ['lat', 'lang', 'lit', 'lung', 'lrt', 'lot', 'vidhiling', 'tinganta'],
    },
    {
      id: 'lat', cat: 'verbal', dev: 'लट् लकारः', iast: 'Laṭ (Present Tense)',
      title: { en: 'Laṭ Lakāra (Present Tense)', dev: 'लट् लकारः (वर्तमानकालः)', hi: 'लट् लकार (वर्तमानकाल)', kn: 'ಲಟ್ ಲಕಾರ (ವರ್ತಮಾನಕಾಲ)' },
      etymology: { en: 'वर्तमाने लट् (Pāṇ. 3.2.123) — action happening now, habitually, or as a universal truth.', dev: 'वर्तमाने लट् — प्रचलन्तीं नित्यां वा क्रियां दर्शयति ।', hi: 'वर्तमान में हो रही या नित्य क्रिया को दर्शाता है (पढ़ता है / पढ़ रहा है) ।', kn: 'ಈಗ ನಡೆಯುತ್ತಿರುವ ಅಥವಾ ನಿತ್ಯ ನಡೆಯುವ ಕ್ರಿಯೆಯನ್ನು ತಿಳಿಸುತ್ತದೆ.' },
      plain: { en: 'Translates as "rises / is rising", "studies / is studying", "shines".', dev: 'यथा — सूर्यः उदयते, बालाः पठन्ति, सृष्टिः प्रकाशते ।', hi: 'जैसे — सूर्य उदित होता है (उदयते), बालक पढ़ते हैं (पठन्ति) ।', kn: 'ಉದಾ: ಸೂರ್ಯನು ಉದಯಿಸುತ್ತಾನೆ (ಉದಯತೇ), ಮಕ್ಕಳು ಓದುತ್ತಾರೆ (ಪಠಂತಿ).' },
      howToSpot: { en: 'Parasmaipada: -ति, -तः, -अन्ति / -सि, -थः, -थ / -मि, -वः, -मः. Ātmanepada: -ते, -एते, -अन्ते / -से, -एथे, -ध्वे / -ए, -वहे, -महे.', dev: 'परस्मैपदे -ति/-तः/-अन्ति; आत्मनेपदे -ते/-एते/-अन्ते ।', hi: 'अंत में -ति/-तः/-अन्ति (परस्मैपद) या -ते/-अन्ते (आत्मनेपद) ।', kn: 'ಕೊನೆಯಲ್ಲಿ -ತಿ/-ತಃ/-ಅಂತಿ ಅಥವಾ -ತೇ/-ಅಂತೇ.' },
      examples: [{ dev: 'पठन्ति', gloss: { en: 'they study (3rd Pl Present)', dev: 'लट् प्र.पु. बहु.', hi: 'पढ़ते हैं', kn: 'ಓದುತ್ತಾರೆ' }, key: '1.4' }],
      related: ['lakara', 'lang', 'lrt', 'lot'],
    },
    {
      id: 'lang', cat: 'verbal', dev: 'लङ् लकारः', iast: 'Laṅ (Past Imperfect)',
      title: { en: 'Laṅ Lakāra (Past Tense · Imperfect)', dev: 'लङ् लकारः (अनद्यतन-भूतकालः)', hi: 'लङ् लकार (भूतकाल)', kn: 'ಲಙ್ ಲಕಾರ (ಭೂತಕಾಲ)' },
      etymology: { en: 'अनद्यतने लङ् (Pāṇ. 3.2.111) — the everyday storytelling past tense of Sanskrit prose!', dev: 'अनद्यतने भूते लङ् — कथासु सर्वाधिकं प्रयुक्तः भूतकालः ।', hi: 'कथाओं में सबसे अधिक प्रयुक्त होने वाला सामान्य भूतकाल ।', kn: 'ಕಥೆಗಳಲ್ಲಿ ಅತಿ ಹೆಚ್ಚು ಬಳಕೆಯಾಗುವ ಭೂತಕಾಲ.' },
      plain: { en: 'Always wears the telltale past-tense prefix अ- (a-) directly in front of the root (and AFTER any Upasarga: निर् + अ + गच्छत् = निरगच्छत्!).', dev: 'धातोः पूर्वम् «अ»-आगमः (उपसर्गस्य अनन्तरं यथा — निर् + अ + गच्छत्) अस्य स्पष्टं चिह्नम् ।', hi: 'धातु से ठीक पहले «अ-» उपसर्ग जुड़ता है (उपसर्ग होने पर उसके बाद: निर् + अ + गच्छत् = निरगच्छत्) ।', kn: 'ಧಾತುವಿನ ಹಿಂದೆ «ಅ-» ಆಗಮ ಬರುತ್ತದೆ (ಉಪಸರ್ಗ ಇದ್ದರೆ ಅದರ ನಂತರ: ನಿರ್ + ಅ + ಗಚ್ಛತ್).' },
      howToSpot: { en: 'Prefix अ- + short endings: -त्, -ताम्, -अन् (P.) or -त, -आताम्, -अन्त (A.).', dev: 'अ- + -त्/-ताम्/-अन् (प.) वा -त/-अन्त (आ.) ।', hi: 'शुरू में «अ-» और अंत में -त्/-ताम्/-अन् या -त/-अन्त ।', kn: 'ಮೊದಲಲ್ಲಿ «ಅ-» ಮತ್ತು ಕೊನೆಯಲ್ಲಿ -ತ್/-ತಾಮ್/-ಅನ್ ಅಥವಾ -ತ/-ಅಂತ.' },
      examples: [{ dev: 'अनयत् · अवहताम् · निरगच्छत्', gloss: { en: 'led / two pulled / came out', dev: 'लङ् भूतकालः', hi: 'ले गया / खींचा / निकल आई', kn: 'ಕೊಂಡೊಯ್ದನು / ಎಳೆದವು / ಹೊರಬಂದಿತು' }, key: '2.1' }],
      related: ['lakara', 'lit', 'lung', 'upasarga'],
    },
    {
      id: 'lit', cat: 'verbal', dev: 'लिट् लकारः', iast: 'Liṭ (Perfect Past)',
      title: { en: 'Liṭ Lakāra (Remote / Narrative Perfect Past)', dev: 'लिट् लकारः (परोक्षभूतकालः)', hi: 'लिट् लकार (परोक्ष भूतकाल)', kn: 'ಲಿಟ್ ಲಕಾರ (ಪರೋಕ್ಷ ಭೂತಕಾಲ)' },
      etymology: { en: 'परोक्षे लिट् (Pāṇ. 3.2.115) — classical epic & fable past tense, featuring reduplication of the first syllable (ददर्श, चुक्रोश, चकार, ररक्ष) or -आम् + आस (पातयामास).', dev: 'परोक्षे भूते लिट् — प्रायः अभ्यासद्वित्वेन (ददर्श, चुक्रोश, ररक्ष) वा «आम् + आस» (पातयामास) रूपेण निष्पद्यते ।', hi: 'महाकाव्यों और कथाओं का भूतकाल — अक्सर पहले अक्षर की आवृत्ति होती है (ददर्श, चुक्रोश, ररक्ष) या «-आमास» (पातयामास) ।', kn: 'ಕಾವ್ಯ-ಕಥೆಗಳಲ್ಲಿ ಬರುವ ಪರೋಕ್ಷ ಭೂತಕಾಲ — ಮೊದಲ ಅಕ್ಷರ ದ್ವಿತ್ವ (ದದರ್ಶ, ಚುಕ್ರೋಶ, ರರಕ್ಷ) ಅಥವಾ «-ಆಮಾಸ».' },
      plain: { en: 'Very common in epics (like Lesson 5 *Śrī-Rāma-Paṭṭābhiṣeka*) and stories (Lessons 2, 20, 29): प्रापुः ("obtained"), चक्रुः ("performed"), लेभे ("felt"), विरराज ("shone"), ददुः ("gave").', dev: 'काव्यकथासु अत्यन्तं प्रचुरः — यथा प्रापुः, चक्रुः, लेभे, विरराज, रेजुः, ररक्ष ।', hi: 'कविता और कथाओं में खूब मिलता है: प्रापुः, चक्रुः, लेभे, विरराज, ददुः, ददर्श ।', kn: 'ಶ್ಲೋಕ ಮತ್ತು ಕಥೆಗಳಲ್ಲಿ ಬಹಳ ಸಾಮಾನ್ಯ: ಪ್ರಾಪುಃ, ಚಕ್ರುಃ, ಲೇಭೇ, ವಿರರಾಜ, ದದುಃ.' },
      howToSpot: { en: 'NO अ- prefix! Instead look for doubled opening consonant (च-क्रुः, र-रक्ष, द-दर्श, चु-क्रोश), 3rd Pl ending -उः, or -आमास.', dev: 'अ-आगमो न भवति; द्वित्वं (च-कार, द-दर्श) अथवा -उः / -आमास अन्तः ।', hi: '«अ-» नहीं लगता; पहले अक्षर का द्वित्व या अंत में «-उः» / «-आमास» दिखता है ।', kn: '«ಅ-» ಇರುವುದಿಲ್ಲ; ದ್ವಿತ್ವ ಅಥವಾ ಕೊನೆಯಲ್ಲಿ «-ಉಃ» / «-ಆಮಾಸ» ಕಾಣುತ್ತದೆ.' },
      examples: [{ dev: 'चुक्रोश · ददुः · विरराज · ररक्ष', gloss: { en: 'cried out / gave / shone / protected', dev: 'लिट् लकारः', hi: 'पुकारा / दिया / सुशोभित हुए / रक्षा की', kn: 'ಕೂಗಿದನು / ಕೊಟ್ಟವು / ಶೋಭಿಸಿದನು / ರಕ್ಷಿಸಿದನು' }, key: '5.6' }],
      related: ['lakara', 'lang', 'lung'],
    },
    {
      id: 'lung', cat: 'verbal', dev: 'लुङ् लकारः', iast: 'Luṅ (Aorist Past)',
      title: { en: 'Luṅ Lakāra (General / Recent Past · Aorist)', dev: 'लुङ् लकारः (सामान्यभूतकालः)', hi: 'लुङ् लकार (सामान्य भूतकाल)', kn: 'ಲುಙ್ ಲಕಾರ (ಸಾಮಾನ್ಯ ಭೂತಕಾಲ)' },
      etymology: { en: 'लुङ् (Pāṇ. 3.2.110) — general past tense (often used for crisp events like अभूत् "became", अगात् "went", प्रादात् "gave").', dev: 'सामान्यभूतकाले लुङ् — यथा अभूत्, अगात्, प्रत्यगात्, प्रत्यक्षेपि ।', hi: 'सामान्य भूतकाल — कथाओं में «अभूत्» (हुआ), «अगात्» (गया) अत्यंत सामान्य हैं ।', kn: 'ಸಾಮಾನ್ಯ ಭೂತಕಾಲ — «ಅಭೂತ್» (ಆಯಿತು), «ಅಗಾತ್» (ಹೋದನು) ಮುಂತಾದುವು.' },
      plain: { en: 'Uses अ- prefix directly on the bare root (without the present-tense stem change): e.g., भू → अभूत् (instead of अभवत्), गा → अगात्.', dev: 'विकरणं विना साक्षात् धातोः भूतरूपम् — यथा भू → अभूत्, गा → अगात् ।', hi: 'मूल धातु के साथ «अ-» जुड़कर संक्षिप्त भूतकाल बनता है: भू → अभूत् ।', kn: 'ಮೂಲ ಧಾತುವಿಗೆ ನೇರವಾಗಿ «ಅ-» ಸೇರಿ ಭೂತಕಾಲವಾಗುತ್ತದೆ: ಭೂ → ಅಭೂತ್.' },
      howToSpot: { en: 'Most frequent forms in this book: अभूत् ("became"), आविर्भूत् ("appeared"), प्रत्यगात् ("returned"), and passive aorist -इ (प्रत्यक्षेपि in Lesson 30!).', dev: 'अस्मिन् पुस्तके मुख्यानि रूपाणि — अभूत्, आविर्भूत्, प्रत्यगात्, प्रत्यक्षेपि ।', hi: 'प्रमुख उदाहरण: अभूत्, आविर्भूत्, प्रत्यगात्, प्रत्यक्षेपि ।', kn: 'ಮುಖ್ಯ ಉದಾಹರಣೆಗಳು: ಅಭೂತ್, ಆವಿರ್ಭೂತ್, ಪ್ರತ್ಯಗಾತ್, ಪ್ರತ್ಯಕ್ಷೇಪಿ.' },
      examples: [{ dev: 'चक्रं रुद्धमभूत्', gloss: { en: 'the wheel became stuck', dev: 'अभूत् (लुङ्)', hi: 'पहिया फँस गया', kn: 'ಚಕ್ರ ಹೂತುಹೋಯಿತು' }, key: '2.2' }],
      related: ['lakara', 'lang', 'lit'],
    },
    {
      id: 'lrt', cat: 'verbal', dev: 'लृट् लकारः', iast: 'Lṛṭ (Future Tense)',
      title: { en: 'Lṛṭ Lakāra (Future Tense · "Will / Shall")', dev: 'लृट् लकारः (भविष्यत्कालः)', hi: 'लृट् लकार (भविष्यत्काल)', kn: 'ಲೃಟ್ ಲಕಾರ (ಭವಿಷ್ಯತ್ಕಾಲ)' },
      etymology: { en: 'लृट् शेषे च (Pāṇ. 3.3.13) — marked unmistakably by -स्य- or -इष्य- before the Present endings!', dev: 'भविष्यत्काले लृट् — «स्य / इष्य» प्रत्ययेन सहजतया ज्ञायते ।', hi: 'भविष्यत्काल — धातु के बाद «-स्य- / -इष्य-» इसकी अचूक पहचान है ।', kn: 'ಭವಿಷ್ಯತ್ಕಾಲ — «-ಸ್ಯ- / -ಇಷ್ಯ-» ಇದರ ಸ್ಪಷ್ಟ ಗುರುತು.' },
      plain: { en: 'Translates as "will do / shall help / shall give": करिष्यामि ("I shall do"), भविष्यति ("will happen"), दास्यामि ("I shall give").', dev: 'यथा — करिष्यामि, भविष्यति, ग्रहीष्यामि, दास्यामि ।', hi: 'जैसे — करिष्यामि (करूँगा), भविष्यति (होगा), दास्यामि (दूँगा) ।', kn: 'ಉದಾ: ಕರಿಷ್ಯಾಮಿ (ಮಾಡುತ್ತೇನೆ), ಭವಿಷ್ಯತಿ (ಆಗುವುದು), ದಾಸ್ಯಾಮಿ (ಕೊಡುತ್ತೇನೆ).' },
      howToSpot: { en: 'Always spot -स्य- / -ष्य- / -इष्य- inside the verb!', dev: 'मध्ये -स्य- / -ष्य- / -इष्य- इति विकरणं तिष्ठति ।', hi: 'क्रिया के बीच में -स्य- या -इष्य- दिखता है ।', kn: 'ಕ್ರಿಯಾಪದದ ಮಧ್ಯದಲ್ಲಿ -ಸ್ಯ- / -ಇಷ್ಯ- ಕಾಣುತ್ತದೆ.' },
      examples: [{ dev: 'ते साहाय्यं करिष्यामि', gloss: { en: 'I shall help you (1st Sg Future)', dev: 'लृट् उ.पु. एक.', hi: 'मैं सहायता करूँगा', kn: 'ನಾನು ಸಹಾಯ ಮಾಡುತ್ತೇನೆ' }, key: '2.4' }],
      related: ['lakara', 'lat'],
    },
    {
      id: 'lot', cat: 'verbal', dev: 'लोट् लकारः', iast: 'Loṭ (Imperative / Command / Prayer)',
      title: { en: 'Loṭ Lakāra (Imperative · Command, Request & Blessing)', dev: 'लोट् लकारः (आज्ञा · प्रार्थना · आशीः)', hi: 'लोट् लकार (आज्ञार्थक व प्रार्थना)', kn: 'ಲೋಟ್ ಲಕಾರ (ಆಜ್ಞಾರ್ಥಕ ಮತ್ತು ಪ್ರಾರ್ಥನೆ)' },
      etymology: { en: 'लोट् च (Pāṇ. 3.3.162) — used for commands ("Get up!", "Look!"), polite requests, and blessings/prayers ("May He protect me!").', dev: 'आज्ञा-प्रार्थना-आशीर्वादार्थेषु लोट् लकारः प्रयुज्यते ।', hi: 'आज्ञा देने (उत्तिष्ठ! पश्य!), अनुरोध करने या आशीर्वाद/प्रार्थना (रक्षतु!) में प्रयुक्त ।', kn: 'ಆಜ್ಞೆ (ಉತ್ತಿಷ್ಠ! ಪಶ್ಯ!), ವಿನಂತಿ ಅಥವಾ ಪ್ರಾರ್ಥನೆ (ರಕ್ಷತು!) ಸೂಚಿಸುತ್ತದೆ.' },
      plain: { en: '2nd person = direct command (पश्य Look!, उत्तिष्ठ Get up!, पूजयस्व Worship!). 3rd person = blessing or concession (रक्षतु May He protect!, अभिनन्दतु Let the world applaud!).', dev: 'मध्यमपुरुषे आज्ञा (पश्य, उत्तिष्ठ); प्रथमपुरुषे प्रार्थना/आशीः (रक्षतु, भवतु) ।', hi: 'मध्यम पुरुष में सीधा आदेश (पश्य, उत्तिष्ठ) और प्रथम पुरुष में प्रार्थना (रक्षतु, अभिनन्दतु) ।', kn: 'ಮಧ್ಯಮ ಪುರುಷದಲ್ಲಿ ಆಜ್ಞೆ (ಪಶ್ಯ, ಉತ್ತಿಷ್ಠ); ಪ್ರಥಮ ಪುರುಷದಲ್ಲಿ ಪ್ರಾರ್ಥನೆ (ರಕ್ಷತು).' },
      howToSpot: { en: '3rd Sg ends in -तु / -ताम् (रक्षतु); 2nd Sg P. is bare stem (पश्य, उत्तिष्ठ, चोदय), A. ends in -स्व (पूजयस्व); 1st Sg ends in -आनि (पठानि).', dev: 'प्र.पु. -तु/-न्तु; म.पु. -अ/-स्व; उ.पु. -आनि ।', hi: 'प्र.पु. -तु/-न्तु, म.पु. (पश्य/उत्तिष्ठ/-स्व), उ.पु. -आनि ।', kn: 'ಪ್ರ.ಪು. -ತು/-ಂತು, ಮ.ಪು. (ಪಶ್ಯ/-ಸ್ವ), ಉ.ಪು. -ಆನಿ.' },
      examples: [
        { dev: 'उत्तिष्ठ! धुर्यौ चोदय, चक्रं प्रचालय', gloss: { en: 'Get up! Drive the bulls! Push the wheel!', dev: 'लोट् म.पु. एक.', hi: 'उठो! हाँको! धकेलो!', kn: 'ಏಳು! ಹೊಡೆ! ತಳ್ಳು!' }, key: '2.4' },
        { dev: 'स मां रक्षतु चिन्मयः', gloss: { en: 'May He protect me!', dev: 'लोट् प्र.पु. एक. प्रार्थना', hi: 'वे मेरी रक्षा करें!', kn: 'ಅವನು ನನ್ನನ್ನು ರಕ್ಷಿಸಲಿ!' }, key: '5.7' },
      ],
      related: ['lakara', 'vidhiling', 'purusha'],
    },
    {
      id: 'vidhiling', cat: 'verbal', dev: 'विधिलिङ् लकारः', iast: 'Vidhiliṅ (Optative · "Should / Might")',
      title: { en: 'Vidhiliṅ Lakāra (Optative / Potential · "Should / Ought")', dev: 'विधिलिङ् लकारः (विधिः · सम्भावना)', hi: 'विधिलिङ् लकार (चाहिए / संभावना)', kn: 'ವಿಧಿಲಿಙ್ ಲಕಾರ (ಮಾಡಬೇಕು / ಸಂಭಾವನೆ)' },
      etymology: { en: 'विधिनिमन्त्रणामन्त्रणाधीष्टसम्प्रश्नप्रार्थनेषु लिङ् (Pāṇ. 3.3.161) — expresses ethical advice ("one should…"), potential ("would/might"), and gentle wishes.', dev: 'उपदेशे, कर्तव्ये, सम्भावनायां च विधिलिङ् लकारः ।', hi: 'कर्तव्य, नीति-उपदेश («चाहिए») और संभावना व्यक्त करता है ।', kn: 'ಕರ್ತವ್ಯ, ಉಪದೇಶ («ಮಾಡಬೇಕು») ಮತ್ತು ಸಂಭಾವನೆಯನ್ನು ತಿಳಿಸುತ್ತದೆ.' },
      plain: { en: 'The signature mood of Sanskrit Subhāṣitas & wisdom maxims: इच्छेत् ("one should seek"), कुर्यात् ("one should do"), न प्रकाशयेत् ("one should not reveal").', dev: 'सुभाषितेषु अत्यन्तं प्रयुक्तः — इच्छेत्, कुर्यात्, भवेत्, न प्रकाशयेत् ।', hi: 'सुभाषितों में खूब प्रयुक्त: इच्छेत् (इच्छा करनी चाहिए), कुर्यात् (करना चाहिए), भवेत् (हो) ।', kn: 'ಸುಭಾಷಿತಗಳಲ್ಲಿ ಬಹಳ ಸಾಮಾನ್ಯ: ಇಚ್ಛೇತ್ (ಬಯಸಬೇಕು), ಕುರ್ಯಾತ್ (ಮಾಡಬೇಕು), ಭವೇತ್.' },
      howToSpot: { en: 'Look for -एत् / -एयुः / -यात् (P.) or -एत (A.): इच्छेत्, भवेत्, कुर्यात्.', dev: 'चिह्नानि — -एत्, -एयुः, -यात् (प.) / -एत (आ.) ।', hi: 'अंत में -एत् / -यात् (इच्छेत्, भवेत्, कुर्यात्) ।', kn: 'ಕೊನೆಯಲ್ಲಿ -ಏತ್ / -ಯಾತ್ (ಇಚ್ಛೇತ್, ಭವೇತ್, ಕುರ್ಯಾತ್).' },
      examples: [{ dev: 'आरोग्यं भास्करात् इच्छेत्', gloss: { en: 'One should seek health from the Sun', dev: 'इच्छेत् (विधिलिङ्)', hi: 'सूर्य से आरोग्य की कामना करनी चाहिए', kn: 'ಭಾಸ್ಕರನಿಂದ ಆರೋಗ್ಯವನ್ನು ಬಯಸಬೇಕು' }, key: '1.8' }],
      related: ['lakara', 'lot'],
    },
    {
      id: 'purusha', cat: 'verbal', dev: 'पुरुषः', iast: 'Puruṣa (Grammatical Person)',
      title: { en: 'Puruṣa (Grammatical Person: 3rd · 2nd · 1st)', dev: 'पुरुषः (प्रथम · मध्यम · उत्तम)', hi: 'पुरुष (प्रथम · मध्यम · उत्तम)', kn: 'ಪುರುಷ (ಪ್ರಥಮ · ಮಧ್ಯಮ · ಉತ್ತಮ)' },
      etymology: { en: 'CAREFUL — Sanskrit orders Persons in the REVERSE of English! प्रथमपुरुषः (Prathama = 3rd: he/she/they), मध्यमपुरुषः (Madhyama = 2nd: you), उत्तमपुरुषः (Uttama = 1st: I/we).', dev: 'प्रथमपुरुषः (सः/सा/ते), मध्यमपुरुषः (त्वम्/युवाम्/यूयम्), उत्तमपुरुषः (अहम्/आवाम्/वयम्) ।', hi: 'ध्यान दें! संस्कृत में क्रम अंग्रेज़ी से उल्टा है: प्रथम पुरुष = वह/वे (3rd), मध्यम = तुम (2nd), उत्तम = मैं/हम (1st) ।', kn: 'ಗಮನಿಸಿ! ಸಂಸ್ಕೃತದ ಕ್ರಮ ಇಂಗ್ಲಿಷ್‌ಗಿಂತ ವಿರುದ್ಧ: ಪ್ರಥಮ = ಅವನು/ಅವರು (3rd), ಮಧ್ಯಮ = ನೀನು (2nd), ಉತ್ತಮ = ನಾನು/ನಾವು (1st).' },
      plain: { en: 'Why is "I" called Uttama ("highest/last")? In polite Indian tradition, you mention others first (Prathama), your listener next (Madhyama), and yourself last (Uttama)! Also check Appendix §2: अहम् always wins over any other subject (अहं रामश्च पठावः)!', dev: 'अन्यः प्रथमः, श्रोता मध्यमः, वक्ता (अहम्) उत्तमः । परिशिष्ट §२ — अहम् + अन्यः = उत्तमपुरुषः !', hi: 'भारतीय शिष्टाचार में पहले अन्य (प्रथम), फिर श्रोता (मध्यम), और अंत में स्वयं (उत्तम)! परिशिष्ट §२: अहम् के साथ सदैव उत्तम पुरुष ।', kn: 'ಮೊದಲು ಇತರರು (ಪ್ರಥಮ), ನಂತರ ಕೇಳುವವರು (ಮಧ್ಯಮ), ಕೊನೆಯಲ್ಲಿ ತಾನು (ಉತ್ತಮ). ಅಹಮ್ ಇದ್ದಾಗ ಸದಾ ಉತ್ತಮ ಪುರುಷ!' },
      howToSpot: { en: 'Uttama (I/we) loves -मि/-वः/-मः; Madhyama (you) loves -सि/-थः/-थ; Prathama (he/they) loves -ति/-तः/-अन्ति.', dev: 'उत्तमः (-मि/-वः/-मः), मध्यमः (-सि/-थः/-थ), प्रथमः (-ति/-तः/-अन्ति) ।', hi: 'उत्तम (-मि/-वः/-मः), मध्यम (-सि/-थः/-थ), प्रथम (-ति/-तः/-अन्ति) ।', kn: 'ಉತ್ತಮ (-ಮಿ/-ವಃ/-ಮಃ), ಮಧ್ಯಮ (-ಸಿ/-ಥಃ/-ಥ), ಪ್ರಥಮ (-ತಿ/-ತಃ/-ಅಂತಿ).' },
      examples: [
        { dev: 'विलपसि (2nd) · विलपामि (1st) · विलपथ (2nd Pl)', gloss: { en: 'you weep / I weep / you all weep', dev: 'मध्यम-उत्तम-पुरुषाः', hi: 'तुम रोते हो / मैं रोता हूँ / तुम सब रोते हो', kn: 'ನೀನು / ನಾನು / ನೀವೆಲ್ಲರೂ ಅಳುತ್ತೀರಿ' }, key: '4.2' },
      ],
      related: ['tinganta', 'vacana', 'lakara'],
    },
    {
      id: 'pada', cat: 'verbal', dev: 'पदम् (परस्मैपद / आत्मनेपद)', iast: 'Pada (Parasmaipada / Ātmanepada)',
      title: { en: 'Pada (Parasmaipada vs. Ātmanepada Verb Endings)', dev: 'पदम् (परस्मैपदम् · आत्मनेपदम् · उभयपदम्)', hi: 'पद (परस्मैपद · आत्मनेपद · उभयपद)', kn: 'ಪದ (ಪರಸ್ಮೈಪದ · ಆತ್ಮನೇಪದ · ಉಭಯಪದ)' },
      etymology: { en: 'परस्मै पदम् = "word for another" (-ति endings); आत्मने पदम् = "word for oneself" (-ते endings); उभयपदम् = root that can take BOTH!', dev: 'परस्मैपदम् (-ति/-तः/-अन्ति), आत्मनेपदम् (-ते/-एते/-अन्ते), उभयपदम् (उभयथापि चलति) ।', hi: 'परस्मैपद («दूसरे के लिए» -ति रूप), आत्मनेपद («अपने लिए» -ते रूप), उभयपद (दोनों रूप) ।', kn: 'ಪರಸ್ಮೈಪದ (-ತಿ ರೂಪ), ಆತ್ಮನೇಪದ (-ತೇ ರೂಪ), ಉಭಯಪದ (ಎರಡೂ ರೂಪಗಳಲ್ಲಿ ನಡೆಯುವ ಧಾತು).' },
      plain: { en: 'Every active Sanskrit verb belongs to Parasmaipada (P.: भवति, गच्छति), Ātmanepada (A.: उदयते, वर्तते, भाषते), or Ubhayapada (U.: करोति / कुरुते). In Passive Voice (Karmaṇi), ALL roots automatically take Ātmanepada endings (-ते)!', dev: 'प्रत्येकं धातुः परस्मैपदी (पर.), आत्मनेपदी (आ.), उभयपदी (उ.) वा भवति । कर्मणि प्रयोगे तु सर्वे धातवः आत्मनेपदिनः भवन्ति !', hi: 'हर धातु की अपनी श्रेणी होती है (शब्दकोश में पर., आ., उ. से चिह्नित) । कर्मवाच्य में सभी धातुएँ आत्मनेपद (-ते) ही लेती हैं!', kn: 'ಪ್ರತಿ ಧಾತುವಿಗೂ ಪರಸ್ಮೈಪದ (ಪ.), ಆತ್ಮನೇಪದ (ಆ.), ಅಥವಾ ಉಭಯಪದ (ಉ.) ಗುರುತು ಇರುತ್ತದೆ. ಕರ್ಮಣಿ ಪ್ರಯೋಗದಲ್ಲಿ ಎಲ್ಲಾ ಧಾತುಗಳೂ ಆತ್ಮನೇಪದ (-ತೇ) ಪಡೆಯುತ್ತವೆ!' },
      howToSpot: { en: 'Compare Lesson 1 verbs: पठति / भवति (P.) vs. उदयते / वर्तते / प्रकाशते (A.). Notice the glossary abbreviations P., A., U.!', dev: 'पाठ १ मध्ये पश्यतु — भवति (पर.) तथा उदयते/वर्तते/प्रकाशते (आ.) ।', hi: 'पाठ १ में तुलना करें: भवति/पठन्ति (पर.) तथा उदयते/वर्तते/प्रकाशते (आ.) ।', kn: 'ಪಾಠ ೧ ರಲ್ಲಿ ಹೋಲಿಸಿ: ಭವತಿ (ಪ.) ಹಾಗೂ ಉದಯತೇ/ವರ್ತತೇ/ಪ್ರಕಾಶತೇ (ಆ.).' },
      examples: [{ dev: 'उदयते · वर्तते · प्रकाशते', gloss: { en: 'Ātmanepada verbs in Lesson 1', dev: 'आत्मनेपदीनि क्रियापदानि', hi: 'आत्मनेपदी क्रियाएँ', kn: 'ಆತ್ಮನೇಪದಿ ಕ್ರಿಯಾಪದಗಳು' }, key: '1.1' }],
      related: ['tinganta', 'prayoga', 'karmani', 'gana'],
    },
    {
      id: 'prayoga', cat: 'verbal', dev: 'प्रयोगः (वाच्यम्)', iast: 'Prayoga (Voice: Active / Passive)',
      title: { en: 'Prayoga (Voice: Kartari Active vs. Karmaṇi Passive)', dev: 'प्रयोगः (कर्तरि · कर्मणि · भावे)', hi: 'प्रयोग / वाच्य (कर्तृवाच्य · कर्मवाच्य · भाववाच्य)', kn: 'ಪ್ರಯೋಗ (ಕರ್ತರಿ · ಕರ್ಮಣಿ · ಭಾವೇ)' },
      etymology: { en: 'Three voices in Sanskrit: कर्तरि (Active — verb agrees with Subject), कर्मणि (Passive — verb agrees with Object), भावे (Impersonal passive of intransitive verbs).', dev: 'कर्तरि (कर्ता प्रथमायां, कर्म द्वितीयायाम्), कर्मणि (कर्ता तृतीयायां, कर्म प्रथमायाम्), भावे (अकर्मके कर्मणि) ।', hi: 'कर्तरि (कर्ता प्रथमा में), कर्मणि (कर्ता तृतीया में, कर्म प्रथमा में + «य» प्रत्यय), भावे (अकर्मक कर्मवाच्य) ।', kn: 'ಕರ್ತರಿ (ಕರ್ತೃ ಪ್ರಥಮಾದಲ್ಲಿ), ಕರ್ಮಣಿ (ಕರ್ತೃ ತೃತೀಯಾದಲ್ಲಿ, ಕರ್ಮ ಪ್ರಥಮಾದಲ್ಲಿ + «ಯ» ಪ್ರತ್ಯಯ).' },
      plain: { en: 'Active (Lesson 5 Note 4): गोपालः (1st) गां (2nd) रक्षति ("The cowherd protects the cow"). Passive (Lesson 3 Note 3): गोपालेन (3rd) गौः (1st) रक्ष्यते ("The cow is protected by the cowherd")!', dev: 'कर्तरि — गोपालः गां रक्षति । कर्मणि — गोपालेन गौः रक्ष्यते ।', hi: 'कर्तृवाच्य: गोपालः गां रक्षति । कर्मवाच्य: गोपालेन गौः रक्ष्यते ।', kn: 'ಕರ್ತರಿ: ಗೋಪಾಲಃ ಗಾಂ ರಕ್ಷತಿ. ಕರ್ಮಣಿ: ಗೋಪಾಲೇನ ಗೌಃ ರಕ್ಷ್ಯತೇ.' },
      howToSpot: { en: 'Passive adds -य- before Ātmanepada endings (-यते / -यन्ते): गृह्यते, दुह्यते, उपयुज्यन्ते, पूज्यते! See Appendix §3 for 10 full Passive conjugations.', dev: 'कर्मणि प्रयोगे धातोः परं «य» + आत्मनेपदम् (गृह्यते, पूज्यते, क्रियते) । परिशिष्ट §३ पश्यतु ।', hi: 'कर्मवाच्य की पहचान: धातु + «य» + ते/अन्ते (गृह्यते, पूज्यते, क्रियते) । परिशिष्ट §३ देखें!', kn: 'ಕರ್ಮಣಿ ಗುರುತು: ಧಾತು + «ಯ» + ತೇ/ಅಂತೇ (ಗೃಹ್ಯತೇ, ಪೂಜ್ಯತೇ, ಕ್ರಿಯತೇ). ಅನುಬಂಧ §೩ ನೋಡಿ!' },
      examples: [
        { dev: 'दधि मथित्वा नवनीतं गृह्यते', gloss: { en: 'Butter IS OBTAINED (Karmaṇi Passive)', dev: 'कर्मणि प्रयोगः', hi: 'मक्खन प्राप्त किया जाता है (कर्मवाच्य)', kn: 'ಬೆಣ್ಣೆ ತೆಗೆಯಲ್ಪಡುತ್ತದೆ (ಕರ್ಮಣಿ)' }, key: '3.3' },
      ],
      related: ['tinganta', 'pada', 'prathama', 'trtiya', 'karmani'],
    },
    {
      id: 'karmani', cat: 'verbal', dev: 'कर्मणि प्रयोगः', iast: 'Karmaṇi (Passive Voice)',
      title: { en: 'Karmaṇi Prayoga (Passive Voice · -य- Marker)', dev: 'कर्मणि प्रयोगः (य-प्रत्ययः)', hi: 'कर्मवाच्य (कर्मणि प्रयोग)', kn: 'ಕರ್ಮಣಿ ಪ್ರಯೋಗ' },
      etymology: { en: 'Formula taught in Lesson 3 & Appendix §3: Agent in 3rd Case + Object in 1st Case + Dhātu + यक् (-य-) + Ātmanepada ending matching the Object!', dev: 'कर्ता तृतीयायां, कर्म प्रथमायां, क्रियापदं च धातु + यक् + आत्मनेपदं कर्मणः वचनानुसारम् ।', hi: 'सूत्र: कर्ता (तृतीया) + कर्म (प्रथमा) + धातु + «य» + आत्मनेपद प्रत्यय (कर्म के अनुसार) ।', kn: 'ಸೂತ್ರ: ಕರ್ತೃ (ತೃತೀಯಾ) + ಕರ್ಮ (ಪ್ರಥಮಾ) + ಧಾತು + «ಯ» + ಆತ್ಮನೇಪದ (ಕರ್ಮದ ವಚನದಂತೆ).' },
      plain: { en: 'Transforms "Milkman milks the cow" into "By the milkman the cow is milked" (गोपालेन गौः दुह्यते). Also super common in Sanskrit proverbs: विद्वान् सर्वत्र पूज्यते ("A scholar is honoured everywhere").', dev: 'यथा — दुह् + य + ते = दुह्यते; कृ + य + ते = क्रियते; पूज् + य + ते = पूज्यते ।', hi: 'जैसे — दुह्यते (दुही जाती है), क्रियते (किया जाता है), पूज्यते (पूजा जाता है) ।', kn: 'ಉದಾ: ದುಹ್ಯತೇ, ಕ್ರಿಯತೇ, ಪೂಜ್ಯತೇ, ಗೃಹ್ಯತೇ.' },
      howToSpot: { en: 'Look for -यते (Sg) or -यन्ते (Pl) — especially when the agent appears in 3rd case (तैः, सीतया, सुपुत्रेण)!', dev: '-यते / -यन्ते इति अन्ताः, कर्ता च तृतीयायाम् ।', hi: 'अंत में -यते / -यन्ते और कर्ता तृतीया विभक्ति में ।', kn: 'ಕೊನೆಯಲ್ಲಿ -ಯತೇ / -ಯಂತೇ ಮತ್ತು ಕರ್ತೃ ತೃತೀಯಾ ವಿಭಕ್ತಿಯಲ್ಲಿ.' },
      examples: [
        { dev: 'तानि भोजनाय उपयुज्यन्ते', gloss: { en: 'They are used for meals (Passive Pl)', dev: 'कर्मणि लट् बहु.', hi: 'वे भोजन में प्रयुक्त होते हैं', kn: 'ಅವು ಊಟಕ್ಕೆ ಉಪಯೋಗಿಸಲ್ಪಡುತ್ತವೆ' }, key: '3.3' },
        { dev: 'विद्वान् सर्वत्र पूज्यते', gloss: { en: 'A scholar is honoured everywhere', dev: 'कर्मणि लट् एक.', hi: 'विद्वान् सर्वत्र पूजे जाते हैं', kn: 'ವಿದ್ವಾಂಸನು ಎಲ್ಲೆಡೆ ಪೂಜಿಸಲ್ಪಡುತ್ತಾನೆ' }, key: '35.2' },
      ],
      related: ['prayoga', 'pada', 'trtiya', 'prathama'],
    },
    {
      id: 'nijanta', cat: 'verbal', dev: 'णिजन्तः', iast: 'Ṇijanta (Causal Verb)',
      title: { en: 'Ṇijanta (Causal Verb · "Causes someone to…")', dev: 'णिजन्तः (प्रेरणार्थकक्रिया)', hi: 'णिजन्त (प्रेरणार्थक क्रिया)', kn: 'ಣಿಜಂತ (ಪ್ರೇರಣಾರ್ಥಕ ಕ್ರಿಯಾಪದ)' },
      etymology: { en: 'णिच् (suffix -अय्- with vowel strengthening) + अन्त — taught right in Lessons 1, 2 & 4 of Prathamādarśa!', dev: 'हेतुमति च (पा. ३.१.२६) — धातोः परं «णिच्» (-अय्-) प्रत्यययोगेन प्रेरणार्थकक्रिया निष्पद्यते ।', hi: 'धातु में «णिच्» (-अय्-) जोड़कर «किसी से करवाना» अर्थ बनता है (पढ़ता है → पढ़ाता है) ।', kn: 'ಧಾತುವಿಗೆ «ಣಿಚ್» (-ಅಯ್-) ಸೇರಿಸಿ «ಮಾಡಿಸು» ಎಂಬ ಪ್ರೇರಣಾರ್ಥಕ ಕ್ರಿಯೆಯಾಗುತ್ತದೆ.' },
      plain: { en: 'Turns an intransitive or simple action into causing it: नश्यति (perishes) → नाशयति (destroys); पठति (studies) → पाठयति (teaches); पिबति (drinks) → पाययति (feeds milk); पश्यति (sees) → दर्शयति (shows)!', dev: 'नश्यति → नाशयति; प्रबुध्यते → प्रबोधयति; विकसति → विकासयति; पठति → पाठयति ।', hi: 'नश्यति → नाशयति (नष्ट करता है), प्रबुध्यते → प्रबोधयति (जगाता है), पठति → पाठयति (पढ़ाता है) ।', kn: 'ನಶ್ಯತಿ → ನಾಶಯತಿ, ಪ್ರಬುಧ್ಯತೇ → ಪ್ರಬೋಧಯತಿ, ಪಠತಿ → ಪಾಠಯತಿ, ದೃಶ್ → ದರ್ಶಯತಿ.' },
      howToSpot: { en: 'Look for a strengthened root vowel + -अयति (-ayati): नाशयति, प्रबोधयति, विकासयति, पाठयति, दर्शयति, कारयित्वा.', dev: 'धातुस्वरस्य वृद्धिः/गुणः + -अयति (नाशयति, पाठयति, दर्शयति) ।', hi: 'धातु के स्वर में वृद्धि/गुण + «-अयति» (नाशयति, पाठयति, दर्शयति) ।', kn: 'ಧಾತು ಸ್ವರದ ಗುಣ/ವೃದ್ಧಿ + «-ಅಯತಿ».' },
      examples: [
        { dev: 'अन्धकारं नाशयति, प्राणिनः प्रबोधयति, कुसुमानि विकासयति', gloss: { en: '3 Causals in one sentence (Lesson 1 Ex. 3!)', dev: 'त्रयः णिजन्ताः', hi: 'तीन णिजन्त एक ही वाक्य में', kn: 'ಒಂದೇ ವಾಕ್ಯದಲ್ಲಿ ಮೂರು ಣಿಜಂತಗಳು' }, key: '1.3' },
      ],
      related: ['dhatu', 'tinganta', 'pratyaya'],
    },
    {
      id: 'upasarga', cat: 'verbal', dev: 'उपसर्गः', iast: 'Upasarga (Verbal Prefix)',
      title: { en: 'Upasarga (The 22 Verbal Prefixes)', dev: 'उपसर्गः (प्रादयः २२)', hi: 'उपसर्ग (२२ क्रिया-पूर्वसर्ग)', kn: 'ಉಪಸರ್ಗ (೨೨ ಕ್ರಿಯಾ ಪೂರ್ವಪ್ರತ್ಯಯಗಳು)' },
      etymology: { en: 'उपसृज्यन्ते धातोः समीपे इति उपसर्गाः — 22 prefixes (प्र, परा, अप, सम्, अनु, अव, निस्, निर्, दुस्, दुर्, वि, आ, नि, अधि, अपि, अति, सु, उत्, अभि, प्रति, परि, उप) placed BEFORE a verb root.', dev: 'उपसर्गेण धात्वर्थः बलादन्यत्र नीयते । प्रहाराहारसंहारविहारपरिहारवत् ॥', hi: 'धातु से पहले जुड़कर अर्थ को बदलने या विशिष्ट बनाने वाले २२ उपसर्ग (प्र, परा, अनु, अव, वि, आ, उत्, प्रति आदि) ।', kn: 'ಧಾತುವಿನ ಹಿಂದೆ ಸೇರಿ ಅರ್ಥವನ್ನು ಬದಲಿಸುವ ಅಥವಾ ವಿಶೇಷಗೊಳಿಸುವ ೨೨ ಉಪಸರ್ಗಗಳು (ಪ್ರ, ಪರಾ, ಸಮ್, ಅನು, ಅವ, ವಿ, ಆ, ಉತ್, ಪ್ರತಿ ಇತ್ಯಾದಿ).' },
      plain: { en: 'One root + different Upasargas = a whole family of meanings! Two or more Upasargas can also stack together (e.g. सम् + आ + गतः = समागतः "arrived" in Lesson 16.7; वि + अप + दिशति = व्यपदिशति "designates").', dev: 'एकेनैव धातुना भिन्नोपसर्गैः भिन्नार्थाः जायन्ते — यथा नी (नयति) → आ+नी (आनयति), प्रति+आ+नी (प्रत्यानयति); सम् + आ + गतः = समागतः !', hi: 'एक ही धातु में अलग-अलग उपसर्ग जुड़कर नए अर्थ बनाते हैं: नी (ले जाना) → आनयति (लाता है), प्रत्यानयति (वापस लाता है); तथा दो उपसर्ग एक साथ भी जुड़ते हैं (सम् + आ + गतः = समागतः)।', kn: 'ಒಂದೇ ಧಾತುವಿಗೆ ಬೇರೆ ಬೇರೆ ಉಪಸರ್ಗ ಸೇರಿದಾಗ ಬೇರೆ ಅರ್ಥ ಬರುತ್ತದೆ: ನೀ (ಕೊಂಡೊಯ್ಯು) → ಆನಯತಿ (ತರು), ಪ್ರತ್ಯಾನಯತಿ (ಹಿಂದಿರುಗಿ ತರು); ಎರಡು ಉಪಸರ್ಗಗಳು ಒಟ್ಟಿಗೂ ಸೇರಬಹುದು (ಸಮ್ + ಆ + ಗತಃ = ಸಮಾಗತಃ).' },
      howToSpot: { en: 'Watch two big rules: (1) In Past Laṅ, अ- sits BETWEEN prefix & root (निर् + अ + गच्छत् = निरगच्छत्); (2) With a prefix, gerund uses -य (ल्यप्) instead of -त्वा (प्रबुध्य, उपविश्य)!', dev: 'द्वौ नियमौ — (१) लङि उपसर्ग-धात्वोः मध्ये अ-आगमः; (२) उपसर्गयुक्ते धातोः क्त्वा स्थाने ल्यप् (-य) ।', hi: 'दो बड़े नियम: (१) लङ् में «अ-» उपसर्ग के बाद लगता है; (२) उपसर्ग होने पर «क्त्वा» की जगह «ल्यप्» (-य) आता है!', kn: 'ಎರಡು ಮುಖ್ಯ ನಿಯಮಗಳು: (೧) ಲಙ್ ಭೂತಕಾಲದಲ್ಲಿ «ಅ» ಉಪಸರ್ಗದ ನಂತರ ಬರುತ್ತದೆ; (೨) ಉಪಸರ್ಗ ಇದ್ದಾಗ ಕ್ತ್ವಾ ಬದಲು ಲ್ಯಪ್ (-ಯ)!' },
      examples: [
        { dev: 'सम् + आ + गतः = समागतः', gloss: { en: 'arrived — 2 stacked upasargas (Lesson 16.7)', dev: 'द्व्युपसर्गयुक्तम् (पाठः १६.७)', hi: 'दो संयुक्त उपसर्ग (पाठ १६.७)', kn: 'ಎರಡು ಸಂಯುಕ್ತ ಉಪಸರ್ಗಗಳು (ಪಾಠ ೧೬.೭)' }, key: '16.7' },
        { dev: 'परा + अयेथाः = पलायेथाः', gloss: { en: 'you should flee (परा → पला, Lesson 16.6)', dev: 'परा उपसर्गः (पाठः १६.६)', hi: 'परा → पला (पाठ १६.६)', kn: 'ಪರಾ → ಪಲಾ (ಪಾಠ ೧೬.೬)' }, key: '16.6' },
        { dev: 'नयति ↔ प्रत्यानयति', gloss: { en: 'leads out ↔ brings back (प्रति+आ+नी)', dev: 'उपसर्गयोगे अर्थभेदः', hi: 'ले जाता है ↔ वापस लाता है', kn: 'ಕೊಂಡೊಯ್ಯುತ್ತಾನೆ ↔ ಹಿಂದೆ ತರುತ್ತಾನೆ' }, key: '3.1' },
      ],
      related: ['dhatu', 'lyap', 'lang', 'avyaya'],
      learnStep: 5,
      learnLabel: { en: 'Explore All 22 Upasargas Across 35 Lessons (308 uses) →', dev: 'सर्वेषु ३५ पाठेषु २२ उपसर्गान् पश्यतु (३०८ प्रयोगाः) →', hi: 'सभी ३५ पाठों में २२ उपसर्गों का प्रयोग देखें (३०८) →', kn: 'ಎಲ್ಲಾ ೩೫ ಪಾಠಗಳಲ್ಲಿ ೨೨ ಉಪಸರ್ಗಗಳ ಬಳಕೆ ನೋಡಿ (೩೦೮) →' },
    },

    /* ===================== 4. PRATYAYA & PARTICIPLES ===================== */
    {
      id: 'pratyaya', cat: 'pratyaya', dev: 'प्रत्ययः', iast: 'Pratyaya (Suffix)',
      title: { en: 'Pratyaya (Grammatical Suffix)', dev: 'प्रत्ययः (कृत् · तद्धित · सुप् · तिङ्)', hi: 'प्रत्यय (कृत् · तद्धित · स्त्री · सुप् · तिङ्)', kn: 'ಪ್ರತ್ಯಯ (ಕೃತ್ · ತದ್ಧಿತ · ಸುಪ್ · ತಿಙ್)' },
      etymology: { en: 'प्रत्ययः परश्च (Pāṇ. 3.1.1–2) — a suffix attached AFTER a root (Kṛt / Tiṅ) or noun stem (Taddhita / Sup / Strī).', dev: 'धातोः परं कृत्-तिङ्-प्रत्ययाः; प्रातिपदिकात् परं तद्धित-सुप्-स्त्रीप्रत्ययाः योज्यन्ते ।', hi: 'धातु के बाद जुड़ने वाले «कृत्/तिङ्» तथा संज्ञा के बाद जुड़ने वाले «तद्धित/सुप्» प्रत्यय ।', kn: 'ಧಾತುವಿನ ನಂತರ ಸೇರುವ ಕೃತ್/ತಿಙ್ ಮತ್ತು ನಾಮಪದದ ನಂತರ ಸೇರುವ ತದ್ಧಿತ/ಸುಪ್ ಪ್ರತ್ಯಯಗಳು.' },
      plain: { en: 'Pratyayas are Sanskrit\'s word-building toolkit! Kṛt suffixes turn verbs into participles/gerunds/nouns (श्रुत्वा, कर्तुम्, दत्तवान्, विक्रेतृ); Taddhita suffixes turn nouns into new nouns/adjectives (रश्मि → रश्मिमत् "having rays", लोष्ट → लोष्टवत् "like earth").', dev: 'प्रत्ययैः नवशब्दाः निर्मीयन्ते — कृत् (श्रुत्वा, कर्तुम्, दत्तवान्), तद्धितः (रश्मिमत्, लोष्टवत्, आरोग्यम्) ।', hi: 'प्रत्यय नए शब्द बनाते हैं: कृत् (श्रुत्वा, कर्तुम्, दत्तवान्) और तद्धित (रश्मिमत्, लोष्टवत्, आरोग्यम्) ।', kn: 'ಪ್ರತ್ಯಯಗಳಿಂದ ಹೊಸ ಪದಗಳು ನಿರ್ಮಾಣವಾಗುತ್ತವೆ: ಕೃತ್ (ಶ್ರುತ್ವಾ, ಕರ್ತುಮ್, ದತ್ತವಾನ್), ತದ್ಧಿತ (ರಶ್ಮಿಮತ್, ಲೋಷ್ಟವತ್).' },
      howToSpot: { en: 'Tap any key suffix below to see how it works:', dev: 'अधः प्रमुखप्रत्ययान् स्पृशतु —', hi: 'नीचे दिए गए प्रमुख प्रत्ययों पर क्लिक करें:', kn: 'ಕೆಳಗಿನ ಪ್ರಮುಖ ಪ್ರತ್ಯಯಗಳನ್ನು ಒತ್ತಿ ನೋಡಿ:' },
      examples: [{ dev: 'प्रबुध्य · श्रुत्वा · कर्तुम् · उदयमानः · दत्तवान्', gloss: { en: 'Lyap · Ktvā · Tumun · Śānac · Ktavatu', dev: 'प्रमुखाः कृत्प्रत्ययाः', hi: 'प्रमुख कृत् प्रत्यय', kn: 'ಪ್ರಮುಖ ಕೃತ್ ಪ್ರತ್ಯಯಗಳು' }, key: '1.4' }],
      related: ['ktva', 'lyap', 'tumun', 'satr_sanac', 'kta', 'ktavatu', 'krtya', 'nijanta'],
    },
    {
      id: 'ktva', cat: 'pratyaya', dev: 'क्त्वा प्रत्ययः', iast: 'Ktvā ("Having done…")',
      title: { en: 'Ktvā Pratyaya (Prior-Action Gerund · No Prefix)', dev: 'क्त्वा प्रत्ययः (पूर्वकालिकक्रिया)', hi: 'क्त्वा प्रत्यय («...करके» · बिना उपसर्ग)', kn: 'ಕ್ತ್ವಾ ಪ್ರತ್ಯಯ («ಮಾಡಿ» · ಉಪಸರ್ಗ ಇಲ್ಲದೆ)' },
      etymology: { en: 'समानकर्तृकयोः पूर्वकाले (Pāṇ. 3.4.21) — when the same subject does action A and then action B, action A takes -त्वा (if it has NO Upasarga).', dev: 'उपसर्गरहितात् धातोः पूर्वकालिकक्रियायां «क्त्वा» (-त्वा) प्रत्ययः — यथा श्रुत्वा, दृष्ट्वा, गृहीत्वा ।', hi: 'जब एक ही कर्ता दो काम करे, तो पहले काम में «-त्वा» जुड़ता है (यदि उपसर्ग न हो): श्रुत्वा (सुनकर), दृष्ट्वा (देखकर) ।', kn: 'ಒಂದೇ ಕರ್ತೃ ಎರಡು ಕ್ರಿಯೆ ಮಾಡಿದಾಗ ಮೊದಲ ಕ್ರಿಯೆಗೆ (ಉಪಸರ್ಗ ಇಲ್ಲದಿದ್ದರೆ) «-ತ್ವಾ» ಸೇರುತ್ತದೆ: ಶ್ರುತ್ವಾ, ದೃಷ್ಟ್ವಾ.' },
      plain: { en: 'Creates an unchanging Avyaya meaning "having heard" (श्रुत्वा), "having seen" (दृष्ट्वा), "having spoken" (उक्त्वा), "having churned" (मथित्वा).', dev: 'क्त्वान्तम् अव्ययं भवति — श्रुत्वा, उक्त्वा, गृहीत्वा, मथित्वा, हत्वा ।', hi: 'यह एक अव्यय है: श्रुत्वा (सुनकर), उक्त्वा (कहकर), गृहीत्वा (पकड़कर), हत्वा (मारकर) ।', kn: 'ಇದೊಂದು ಅವ್ಯಯ: ಶ್ರುತ್ವಾ (ಕೇಳಿ), ಉಕ್ತ್ವಾ (ಹೇಳಿ), ಗೃಹೀತ್ವಾ (ಹಿಡಿದು), ಹತ್ವಾ (ಕೊಂದು).' },
      howToSpot: { en: 'Ends in -त्वा / -इत्वा / -ट्वा / -ध्वा. If there IS a prefix before the root, Sanskrit switches to Lyap (-य)!', dev: '-त्वा/-इत्वा अन्तः । उपसर्गः अस्ति चेत् «ल्यप्» (-य) भवति !', hi: 'अंत में -त्वा/-इत्वा । यदि धातु से पहले उपसर्ग हो, तो «ल्यप्» (-य) लगता है!', kn: 'ಕೊನೆಯಲ್ಲಿ -ತ್ವಾ/-ಇತ್ವಾ. ಉಪಸರ್ಗ ಇದ್ದರೆ «ಲ್ಯಪ್» (-ಯ) ಬರುತ್ತದೆ!' },
      examples: [{ dev: 'तस्याक्रोशं श्रुत्वा … आविर्भूत्', gloss: { en: 'Having heard his cry, He appeared', dev: 'श्रु + क्त्वा', hi: 'पुकार सुनकर प्रकट हुए', kn: 'ಮೊರೆ ಕೇಳಿ ಪ್ರತ್ಯಕ್ಷನಾದನು' }, key: '2.3' }],
      related: ['lyap', 'avyaya', 'pratyaya'],
    },
    {
      id: 'lyap', cat: 'pratyaya', dev: 'ल्यप् प्रत्ययः', iast: 'Lyap ("Having done…" with Prefix)',
      title: { en: 'Lyap Pratyaya (Prior-Action Gerund · With Upasarga)', dev: 'ल्यप् प्रत्ययः (उपसर्गयुक्ता पूर्वक्रिया)', hi: 'ल्यप् प्रत्यय («...करके» · उपसर्ग सहित)', kn: 'ಲ್ಯಪ್ ಪ್ರತ್ಯಯ («ಮಾಡಿ» · ಉಪಸರ್ಗ ಸಹಿತ)' },
      etymology: { en: 'समासेऽनञ्पूर्वे क्त्वो ल्यप् (Pāṇ. 7.1.37) — replaces -त्वा with -य whenever the root has an Upasarga prefix!', dev: 'उपसर्गयुक्तात् धातोः क्त्वा-स्थाने «ल्यप्» (-य) आदेशः भवति — यथा प्रबुध्य, आरोप्य, उपविश्य, समेत्य ।', hi: 'जब धातु के पहले उपसर्ग हो, तो «क्त्वा» (-त्वा) के स्थान पर «ल्यप्» (-य) लगता है: प्रबुध्य (जागकर), उपविश्य (बैठकर) ।', kn: 'ಧಾತುವಿನ ಹಿಂದೆ ಉಪಸರ್ಗ ಇದ್ದಾಗ «ಕ್ತ್ವಾ» ಬದಲು «ಲ್ಯಪ್» (-ಯ) ಬರುತ್ತದೆ: ಪ್ರಬುಧ್ಯ, ಉಪವಿಶ್ಯ, ಆರೋಪ್ಯ.' },
      plain: { en: 'Same meaning as Ktvā ("having done"), and also an unchanging Avyaya — just triggered by a prefix: बुध् → प्रबुध्य, विश् → उपविश्य, गम् → अभिगम्य, स्था → प्राप्य.', dev: 'अर्थः क्त्वा-समानः एव — प्रबुध्य, आरोप्य, उपविश्य, विलोक्य, प्राप्य ।', hi: 'अर्थ क्त्वा जैसा ही («करके»), पर उपसर्ग के कारण अंत में «-य» आता है ।', kn: 'ಅರ್ಥ ಕ್ತ್ವಾ ತರಹವೇ («ಮಾಡಿ»), ಆದರೆ ಉಪಸರ್ಗ ಇರುವುದರಿಂದ ಕೊನೆಯಲ್ಲಿ «-ಯ» ಬರುತ್ತದೆ.' },
      howToSpot: { en: 'Starts with an Upasarga (प्र-, आ-, उप-, वि-, सम्-, अभि-) and ends in -य (or -त्य after short vowels: समेत्य, विस्तृत्य).', dev: 'आदौ उपसर्गः, अन्ते -य / -त्य ।', hi: 'शुरू में उपसर्ग और अंत में -य या -त्य ।', kn: 'ಮೊದಲಲ್ಲಿ ಉಪಸರ್ಗ ಮತ್ತು ಕೊನೆಯಲ್ಲಿ -ಯ / -ತ್ಯ.' },
      examples: [{ dev: 'भूमावुपविश्य … पात्रं गृहीत्वा', gloss: { en: 'उपविश्य (Lyap, has उप) + गृहीत्वा (Ktvā, no prefix)!', dev: 'ल्यप् + क्त्वा युगलम्', hi: 'ल्यप् और क्त्वा साथ-साथ!', kn: 'ಲ್ಯಪ್ ಮತ್ತು ಕ್ತ್ವಾ ಒಂದೇ ವಾಕ್ಯದಲ್ಲಿ!' }, key: '3.2' }],
      related: ['ktva', 'upasarga', 'avyaya'],
    },
    {
      id: 'tumun', cat: 'pratyaya', dev: 'तुमुन् प्रत्ययः', iast: 'Tumun (Infinitive · "To do")',
      title: { en: 'Tumun Pratyaya (Infinitive · "To / In order to")', dev: 'तुमुन् प्रत्ययः (हेत्वर्थकम् अव्ययम्)', hi: 'तुमुन् प्रत्यय («...के लिए / ...करने»)', kn: 'ತುಮುನ್ ಪ್ರತ್ಯಯ («ಮಾಡಲು»)' },
      etymology: { en: 'तुमुन्ण्वुलौ क्रियायां क्रियार्थायाम् (Pāṇ. 3.3.10) — forms the Sanskrit infinitive ending in -तुम् ("to do", "in order to").', dev: '«किमर्थम्?» इति क्रियार्थकक्रियायां «तुमुन्» (-तुम्) प्रत्ययः — यथा कर्तुम्, विलपितुम्, रोदितुम् ।', hi: 'उद्देश्य («करने के लिए») या «इच्छा/समर्थ/आरंभ» के साथ «-तुम्» जुड़ता है: कर्तुम् (करने में), विलपितुम् (रोने) ।', kn: 'ಉದ್ದೇಶ («ಮಾಡಲು») ಅಥವಾ «ಇಚ್ಛಿಸು/ಶಕ್ತ/ಪ್ರಾರಂಭಿಸು» ಕ್ರಿಯೆಗಳೊಡನೆ «-ತುಮ್» ಸೇರುತ್ತದೆ.' },
      plain: { en: 'Always an unchanging Avyaya! Commonly paired with verbs of wanting (इच्छति), being able (शक्नोति / क्षमः), or beginning (आरभत): विलपितुम् आरभत ("began to weep"), कर्म कर्तुम् अशक्तः ("unable to work").', dev: 'इच्छति, शक्नोति, आरभते इत्येतैः सह बहुलं प्रयुज्यते — कर्तुम्, चलयितुम्, दीपयितुम् ।', hi: 'इच्छा, सामर्थ्य या आरंभ सूचक शब्दों के साथ आता है: विलपितुम् आरभत (रोने लगा), कर्तुम् अशक्तः (करने में असमर्थ) ।', kn: 'ಇಚ್ಛಿಸು, ಶಕ್ತ, ಪ್ರಾರಂಭಿಸು ಪದಗಳೊಡನೆ ಬರುತ್ತದೆ: ವಿಲಪಿತುಮ್ ಆರಭತ (ಅಳಲು ಪ್ರಾರಂಭಿಸಿದನು).' },
      howToSpot: { en: 'Ends cleanly in -तुम् / -इतुम् / -टुम् / -धुम्.', dev: 'अन्ते -तुम् / -इतुम् ।', hi: 'अंत में -तुम् या -इतुम् ।', kn: 'ಕೊನೆಯಲ್ಲಿ -ತುಮ್ / -ಇತುಮ್.' },
      examples: [{ dev: 'विलपितुमारभत · कर्म कर्तुमशक्तोऽस्मि', gloss: { en: 'began to weep · unable to do work', dev: 'तुमुन्नन्तानि', hi: 'रोने लगा · काम करने में असमर्थ', kn: 'ಅಳಲು ಪ್ರಾರಂಭಿಸಿದ · ಕೆಲಸ ಮಾಡಲು ಅಶಕ್ತ' }, key: '4.1' }],
      related: ['avyaya', 'pratyaya', 'ktva'],
    },
    {
      id: 'satr_sanac', cat: 'pratyaya', dev: 'शतृ · शानच्', iast: 'Śatṛ & Śānac (Present Participles · "-ing")',
      title: { en: 'Śatṛ & Śānac (Present Participles · "Rising / Going / Looking")', dev: 'शतृ-शानच्-प्रत्ययौ (वर्तमानकृदन्तौ)', hi: 'शतृ और शानच् (वर्तमान कृदंत · «...हुआ»)', kn: 'ಶತೃ ಮತ್ತು ಶಾನಚ್ (ವರ್ತಮಾನ ಕೃದಂತ · «...ತ್ತಿರುವ»)' },
      etymology: { en: 'लटः शतृशानचावप्रथमासमानाधिकरणे — Parasmaipada roots take शतृ (-अन्/-अन्ती/-अत्); Ātmanepada & Passive roots take शानच् (-मानः/-माना/-मानम्).', dev: 'परस्मैपदिभ्यः शतृ (गच्छन्, पश्यन्); आत्मनेपदिभ्यः कर्मणि च शानच् (उदयमानः, दीयमानाम्) ।', hi: 'परस्मैपद में «शतृ» (उद्गच्छन्, पश्यन्) और आत्मनेपद/कर्मवाच्य में «शानच्» (उदयमानः, दीयमानाम्) ।', kn: 'ಪರಸ್ಮೈಪದಕ್ಕೆ ಶತೃ (ಉದ್ಗಚ್ಛನ್, ಪಶ್ಯನ್) ಮತ್ತು ಆತ್ಮನೇಪದ/ಕರ್ಮಣಿಗೆ ಶಾನಚ್ (ಉದಯಮಾನಃ, ದೀಯಮಾನಾಮ್).' },
      plain: { en: 'Turns a verb into a "-ing" adjective (a Subanta!) that agrees in gender, case, and number with the noun it describes: उदयमानः सूर्यः ("the rising sun"), विलपन्तं तम् ("him weeping").', dev: 'क्रियायाः विशेषणरूपम् — विशेष्यस्य लिङ्ग-विभक्ति-वचनानि अनुसरति ।', hi: 'क्रिया को «...करता हुआ» विशेषण (सुबंत) बना देता है जो संज्ञा के लिंग-विभक्ति-वचन से मेल खाता है ।', kn: 'ಕ್ರಿಯೆಯನ್ನು «...ತ್ತಿರುವ» ವಿಶೇಷಣವನ್ನಾಗಿ (ಸುಬಂತ) ಮಾಡುತ್ತದೆ.' },
      howToSpot: { en: 'Śatṛ: -अन् (Masc Nom: उद्गच्छन्, किरन्, पश्यन्), -अन्तम् (Acc: विलपन्तम्). Śānac: -मानः / -माणः (उदयमानः, पठ्यमानः).', dev: 'शतृ — -अन्/-अन्तम्; शानच् — -मानः/-माणः ।', hi: 'शतृ: -अन्/-अन्तम्; शानच्: -मानः/-माणः ।', kn: 'ಶತೃ: -ಅನ್/-ಅಂತಮ್; ಶಾನಚ್: -ಮಾನಃ/-ಮಾಣಃ.' },
      examples: [
        { dev: 'उदयमानः (Śānac) · उद्गच्छन् (Śatṛ)', gloss: { en: 'rising (Ātmanepada) · ascending (Parasmaipada)', dev: 'शानच् + शतृ उदाहरणम्', hi: 'उदित होता हुआ · ऊपर उठता हुआ', kn: 'ಉದಯಿಸುತ್ತಿರುವ · ಮೇಲೇರುತ್ತಿರುವ' }, key: '1.3' },
      ],
      related: ['subanta', 'pratyaya', 'kta'],
    },
    {
      id: 'kta', cat: 'pratyaya', dev: 'क्त प्रत्ययः', iast: 'Kta (Past Passive Participle · "-ed")',
      title: { en: 'Kta Pratyaya (Past Passive Participle · "Done / Seen / Honoured")', dev: 'क्त प्रत्ययः (कर्मणि भूतकृदन्तः)', hi: 'क्त प्रत्यय (भूतकालिक कृदंत · «किया गया»)', kn: 'ಕ್ತ ಪ್ರತ್ಯಯ (ಕರ್ಮಣಿ ಭೂತಕೃದಂತ)' },
      etymology: { en: 'क्तक्तवतू निष्ठा (Pāṇ. 1.1.26) — adds -त / -इत / -न to a root to form a past participle (Subanta adjective in all 3 genders!).', dev: 'धातोः परं «क्त» (-तः/-ता/-तम्) प्रत्ययेन भूतकृदन्तः सिध्यति — नमस्कृतः, रुद्धम्, पूजिताः, उक्तम् ।', hi: 'धातु में «-त/-इत/-न» जुड़कर भूतकालिक विशेषण (या कर्मवाच्य भूतक्रिया) बनता है: नमस्कृतः, रुद्धम्, पूजिताः ।', kn: 'ಧಾತುವಿಗೆ «-ತ/-ಇತ/-ನ» ಸೇರಿ ಭೂತಕೃದಂತವಾಗುತ್ತದೆ: ನಮಸ್ಕೃತಃ, ರುದ್ಧಮ್, ಪೂಜಿತಾಃ.' },
      plain: { en: 'Functions both as an adjective ("stuck wheel" = रुद्धं चक्रम्, "delighted citizens" = तोषिताः जनाः) AND as a simple passive past verb ("He was honoured by Sītā" = सः सीतया पूजितः)!', dev: 'विशेषणरूपेण तथा कर्मणि भूतक्रियारूपेण अपि बहुलं प्रयुज्यते ।', hi: 'विशेषण (रुका हुआ पहिया) और कर्मवाच्य भूतकाल («पूजा गया») — दोनों रूपों में खूब चलता है ।', kn: 'ವಿಶೇಷಣವಾಗಿಯೂ ಕರ್ಮಣಿ ಭೂತಕ್ರಿಯೆಯಾಗಿಯೂ ಬಳಸಲಾಗುತ್ತದೆ.' },
      howToSpot: { en: 'Ends in -तः/-ता/-तम् (कृतः, पूजितः, पतितम्), -द्धः (रुद्धम्), or -न्नः (प्रसन्ना, भिन्नः).', dev: 'अन्ते -तः/-इतः/-द्धः/-न्नः ।', hi: 'अंत में -तः, -इतः, -द्धः, -न्नः (तीनों लिंगों में) ।', kn: 'ಕೊನೆಯಲ್ಲಿ -ತಃ, -ಇತಃ, -ದ್ಧಃ, -ನ್ನಃ.' },
      examples: [{ dev: 'सः देवैः असुरैश्च नमस्कृतः', gloss: { en: 'He is saluted by gods and demons', dev: 'नमस्कृतः (क्त)', hi: 'देवों और असुरों से नमस्कृत', kn: 'ದೇವಾಸುರರಿಂದ ನಮಸ್ಕರಿಸಲ್ಪಟ್ಟವನು' }, key: '1.8' }],
      related: ['ktavatu', 'pratyaya', 'karmani'],
    },
    {
      id: 'ktavatu', cat: 'pratyaya', dev: 'क्तवतु प्रत्ययः', iast: 'Ktavatu (Active Past Participle)',
      title: { en: 'Ktavatu Pratyaya (Active Past Participle · "Did / Gave / Went")', dev: 'क्तवतु प्रत्ययः (कर्तरि भूतकृदन्तः)', hi: 'क्तवतु प्रत्यय (कर्तृवाच्य भूतकृदंत)', kn: 'ಕ್ತವತು ಪ್ರತ್ಯಯ (ಕರ್ತರಿ ಭೂತಕೃದಂತ)' },
      etymology: { en: 'Adds -वत् to the Kta stem: कृत → कृतवान् ("did"), दत्त → दत्तवान् ("gave"), गत → गतवान् ("went").', dev: 'कर्तरि भूतकाले «क्तवतु» (-वान्/-वती/-वत्) प्रत्ययः — यथा दत्तवान्, गतवान्, कृतवान् ।', hi: 'क्त रूप में «-वत्» जोड़कर सरल कर्तृवाच्य भूतकाल बनता है: गतवान् (गया), दत्तवान् (दिया) ।', kn: 'ಕ್ತ ರೂಪಕ್ಕೆ «-ವತ್» ಸೇರಿಸಿ ಸರಳ ಕರ್ತರಿ ಭೂತಕಾಲವಾಗುತ್ತದೆ: ಗತವಾನ್, ದತ್ತವಾನ್.' },
      plain: { en: 'A beginner\'s best friend for Sanskrit past tense! Instead of memorizing tricky Laṅ/Liṭ forms, you can use गतवान् (Masc) / गतवती (Fem) agreeing with the subject!', dev: 'सरलभूतकालप्रयोगः — पुं. गतवान्/गतवन्तः, स्त्री. गतवती/गतवत्यः ।', hi: 'संस्कृत बोलने में सबसे आसान भूतकाल: पुं. गतवान्, स्त्री. गतवती, बहु. गतवन्तः ।', kn: 'ಸಂಸ್ಕೃತ ಭೂತಕಾಲದ ಅತ್ಯಂತ ಸುಲಭ ರೂಪ: ಪುಂ. ಗತವಾನ್, ಸ್ತ್ರೀ. ಗತವತೀ.' },
      howToSpot: { en: 'Ends in -वान् (Masc Sg), -वन्तः (Masc Pl), -वती (Fem Sg): दत्तवान्, गतवान्, कृतवान्.', dev: 'अन्ते -वान् / -वती / -वन्तः ।', hi: 'अंत में -वान्, -वती, -वन्तः ।', kn: 'ಕೊನೆಯಲ್ಲಿ -ವಾನ್, -ವತೀ, -ವಂತಃ.' },
      examples: [{ dev: 'रामो यौवराज्यं तु दत्तवान्', gloss: { en: 'Rāma bestowed the Crown-Princeship', dev: 'दा + क्तवतु', hi: 'श्रीराम ने युवराज-पद दिया', kn: 'ಶ್ರೀರಾಮನು ಯುವರಾಜಪದ ನೀಡಿದನು' }, key: '5.6' }],
      related: ['kta', 'lang', 'pratyaya'],
    },
    {
      id: 'krtya', cat: 'pratyaya', dev: 'तव्यत् · अनीयर् (कृत्याः)', iast: 'Tavya / Anīyar (Gerundives · "Should be done")',
      title: { en: 'Kṛtya Pratyayas: Tavya & Anīyar ("Ought to be…")', dev: 'कृत्यप्रत्ययाः — तव्यत् · अनीयर्', hi: 'कृत्य प्रत्यय — तव्यत् और अनीयर् («करने योग्य / चाहिए»)', kn: 'ಕೃತ್ಯ ಪ್ರತ್ಯಯಗಳು — ತವ್ಯತ್ ಮತ್ತು ಅನೀಯರ್' },
      etymology: { en: 'तव्यत्तव्यानीयरः (Pāṇ. 3.1.96) — passive potential participles meaning "ought to be / fit to be done".', dev: 'कर्मणि विध्यर्थे तव्यत् (वक्तव्यम्, कर्तव्यः) अनीयर् (करणीयानि, चिन्तनीया) प्रत्ययौ ।', hi: '«किया जाना चाहिए / योग्य» अर्थ में -तव्य और -अनीय जुड़ते हैं: वक्तव्यम्, करणीयानि, चिन्तनीया ।', kn: '«ಮಾಡಬೇಕು / ಯೋಗ್ಯ» ಅರ್ಥದಲ್ಲಿ -ತವ್ಯ ಮತ್ತು -ಅನೀಯ ಸೇರುತ್ತವೆ: ವಕ್ತವ್ಯಮ್, ಕರಣೀಯಾನಿ.' },
      plain: { en: 'Declines in all 3 genders to match the object (which stands in 1st case, while the doer is in 3rd case): तदेव वक्तव्यम् ("only that should be spoken"), चिन्तनीया प्रतिक्रिया ("remedy must be thought of").', dev: 'विशेष्यलिङ्गानुसारं तव्यः/तव्या/तव्यम् तथा अनीयः/अनीया/अनीयम् इति रूपाणि ।', hi: 'कर्म के लिंग-वचन के अनुसार चलते हैं: वक्तव्यम् (नपुं.), चिन्तनीया (स्त्री.), कर्तव्यः (पुं.) ।', kn: 'ಕರ್ಮದ ಲಿಂಗ-ವಚನದಂತೆ ನಡೆಯುತ್ತವೆ: ವಕ್ತವ್ಯಮ್, ಚಿಂತನೀಯಾ, ಕರ್ತವ್ಯಃ.' },
      howToSpot: { en: 'Ends in -तव्य- (वक्तव्यम्, कर्तव्यः) or -अनीय- (करणीयानि, चिन्तनीया).', dev: 'अन्ते -तव्य- / -अनीय- ।', hi: 'अंत में -तव्य या -अनीय ।', kn: 'ಕೊನೆಯಲ್ಲಿ -ತವ್ಯ ಅಥವಾ -ಅನೀಯ.' },
      examples: [{ dev: 'तस्मात् तदेव वक्तव्यम् · श्वः करणीयानि', gloss: { en: 'should be spoken · tasks to be done', dev: 'तव्यत् + अनीयर्', hi: 'बोलना चाहिए · करने योग्य कार्य', kn: 'ಹೇಳಬೇಕು · ಮಾಡಬೇಕಾದ ಕಾರ್ಯಗಳು' }, key: '35.1' }],
      related: ['pratyaya', 'vidhiling', 'karmani'],
    },

    /* ===================== 5. SANDHI ===================== */
    {
      id: 'sandhi', cat: 'sandhi', dev: 'सन्धिः', iast: 'Sandhi (Euphonic Sound Combination)',
      title: { en: 'Sandhi (Sound Junction Rules)', dev: 'सन्धिः (वर्णसंयोगविकारः)', hi: 'संधि (वर्णों का मेल व परिवर्तन)', kn: 'ಸಂಧಿ (ಅಕ್ಷರಗಳ ಸೇರ್ಪಡೆ)' },
      etymology: { en: 'As Lesson 1 defines it: "In grammar सन्धि means the change in combination of 2 letters coming in immediate contact." Three main families: Svara (Vowel), Vyañjana (Consonant), and Visarga (ः).', dev: 'परः सन्निकर्षः संहिता (पा. १.४.१०९) — स्वरसन्धिः, व्यञ्जनसन्धिः, विसर्गसन्धिः इति त्रिविधः ।', hi: 'दो निकटवर्ती ध्वनियों के मिलने से होने वाला स्वाभाविक परिवर्तन — स्वर संधि, व्यंजन संधि और विसर्ग संधि ।', kn: 'ಎರಡು ಅಕ್ಷರಗಳು ಹತ್ತಿರ ಬಂದಾಗ ಆಗುವ ಸ್ವಾಭಾವಿಕ ಬದಲಾವಣೆ — ಸ್ವರಸಂಧಿ, ವ್ಯಂಜನಸಂಧಿ ಮತ್ತು ವಿಸರ್ಗಸಂಧಿ.' },
      plain: { en: 'Sanskrit writes speech the way it naturally flows aloud (just like English "an apple" vs "a pear", or "cannot" → "can\'t"). Once you know ~10 core rules, splitting long Sanskrit words becomes second nature!', dev: 'उच्चारणसौकर्याय जायमानः ध्वनिपरिवर्तनक्रमः । मुख्यदशसूत्रैः दीर्घपदानां पदच्छेदः सुगमः भवति ।', hi: 'बोलने के सहज प्रवाह को लिखने के नियम — लगभग १० मुख्य नियम सीखते ही बड़े-बड़े संस्कृत शब्द आसानी से टूटने लगते हैं!', kn: 'ಉಚ್ಚಾರಣೆಯ ಸಹಜ ಹರಿವಿನ ನಿಯಮಗಳು — ಸುಮಾರು ೧೦ ಮುಖ್ಯ ಸೂತ್ರಗಳನ್ನು ಕಲಿತರೆ ದೊಡ್ಡ ಪದಗಳನ್ನೂ ಸುಲಭವಾಗಿ ಬಿಡಿಸಬಹುದು!' },
      howToSpot: { en: 'Tap any specific Sandhi rule below — or use the "Split Words" toggle in the Grammar tab to see Sandhi undone live!', dev: 'व्याकरणविभागे «पदच्छेदः» बटनं स्पृष्ट्वा सन्धिविच्छेदं प्रत्यक्षं पश्यतु !', hi: 'व्याकरण टैब में «पदच्छेद» बटन दबाकर संधि को टूटते हुए देखें!', kn: 'ವ್ಯಾಕರಣ ವಿಭಾಗದಲ್ಲಿ «ಬಿಡಿಸಿದ ಪದಗಳು» ಒತ್ತಿ ಸಂಧಿ ಬಿಡಿಸುವುದನ್ನು ನೇರವಾಗಿ ನೋಡಿ!' },
      examples: [{ dev: 'सूर्यः + उदयते = सूर्य उदयते', gloss: { en: 'Visarga-lopa (Lesson 1!)', dev: 'विसर्गलोपसन्धिः', hi: 'विसर्ग लोप संधि', kn: 'ವಿಸರ್ಗಲೋಪ ಸಂಧಿ' }, key: '1.1' }],
      related: ['svara_sandhi', 'vyanjana_sandhi', 'visarga_sandhi', 'guna_sandhi', 'vrddhi_sandhi', 'yan_sandhi', 'purvarupa', 'visarga_lopa', 'visarga_utva', 'visarga_repha', 'padaccheda'],
    },
    {
      id: 'svara_sandhi', cat: 'sandhi', dev: 'स्वरसन्धिः', iast: 'Svara Sandhi (Vowel Sandhi)',
      title: { en: 'Svara Sandhi (Vowel + Vowel Combination)', dev: 'स्वरसन्धिः (अच्सन्धिः)', hi: 'स्वर संधि (स्वर + स्वर मेल)', kn: 'ಸ್ವರಸಂಧಿ (ಸ್ವರ + ಸ್ವರ)' },
      etymology: { en: 'Occurs when a word ending in a vowel meets a word beginning with a vowel. Key types: Savarṇa-dīrgha, Guṇa, Vṛddhi, Yaṇ, Ayādi, Pūrvarūpa.', dev: 'स्वरस्य स्वरेण योगे जायमानः विकारः — सवर्णदीर्घः, गुणः, वृद्धिः, यण्, अयादिः, पूर्वरूपम् ।', hi: 'जब एक स्वर दूसरे स्वर से मिलता है: सवर्णदीर्घ, गुण, वृद्धि, यण्, अयादि और पूर्वरूप ।', kn: 'ಒಂದು ಸ್ವರ ಇನ್ನೊಂದು ಸ್ವರದೊಡನೆ ಸೇರಿದಾಗ ಆಗುವ ಸಂಧಿ: ಸವರ್ಣದೀರ್ಘ, ಗುಣ, ವೃದ್ಧಿ, ಯಣ್, ಅಯಾದಿ, ಪೂರ್ವರೂಪ.' },
      plain: { en: 'Similar vowels merge long (अ+अ=आ: न+अन्यः=नान्यः); अ+इ=ए / अ+उ=ओ (Guṇa); अ+ए=ऐ (Vṛddhi); इ/उ before other vowels glide into य्/व् (Yaṇ).', dev: 'सवर्णयोः दीर्घः, अ+इ=ए (गुणः), अ+ए=ऐ (वृद्धिः), इ/उ → य्/व् (यण्) ।', hi: 'समान स्वर मिलकर दीर्घ (आ, ई, ऊ), अ+इ=ए (गुण), अ+ए=ऐ (वृद्धि), इ+अ=य (यण्) बनते हैं ।', kn: 'ಸಮಾನ ಸ್ವರ ಸೇರಿ ದೀರ್ಘ, ಅ+ಇ=ಏ (ಗುಣ), ಅ+ಏ=ಐ (ವೃದ್ಧಿ), ಇ+ಅ=ಯ (ಯಣ್).' },
      howToSpot: { en: 'Whenever you see long आ/ई/ऊ, ए/ओ, ऐ/औ, or a य्/व् cluster at a word boundary, check for Svara Sandhi!', dev: 'पदसन्धौ दीर्घस्वराः, ए/ओ, ऐ/औ, य्/व् संयोगाश्च स्वरसन्धिं सूचयन्ति ।', hi: 'जोड़ पर दीर्घ मात्रा, ए/ओ, ऐ/औ या य्/व् दिखने पर स्वर संधि पहचानें ।', kn: 'ಜೋಡಣೆಯಲ್ಲಿ ದೀರ್ಘಸ್ವರ, ಏ/ಓ, ಐ/ಔ ಅಥವಾ ಯ್/ವ್ ಕಂಡಾಗ ಸ್ವರಸಂಧಿ ಗುರುತಿಸಿ.' },
      examples: [{ dev: 'सूर्य + उदयात् = सूर्योदयात्', gloss: { en: 'अ + उ → ओ (Guṇa)', dev: 'गुणसन्धिः', hi: 'गुण संधि', kn: 'ಗುಣಸಂಧಿ' }, key: '1.4' }],
      related: ['sandhi', 'guna_sandhi', 'vrddhi_sandhi', 'yan_sandhi', 'purvarupa'],
      filter: { field: 'sandhi', value: 'स्वरसन्धिः (Vowel)' },
    },
    {
      id: 'guna_sandhi', cat: 'sandhi', dev: 'गुणसन्धिः', iast: 'Guṇa Sandhi (आद्गुणः)',
      title: { en: 'Guṇa Sandhi (अ/आ + इ/उ/ऋ → ए / ओ / अर्)', dev: 'गुणसन्धिः (आद्गुणः ६.१.८७)', hi: 'गुण स्वर संधि (ए · ओ · अर्)', kn: 'ಗುಣ ಸ್ವರಸಂಧಿ (ಏ · ಓ · ಅರ್)' },
      etymology: { en: 'Pāṇini 6.1.87 आद्गुणः — a/ā blends with i/ī → e; u/ū → o; ṛ → ar.', dev: 'अ/आ + इ/ई = ए; अ/आ + उ/ऊ = ओ; अ/आ + ऋ = अर् ।', hi: 'अ/आ + इ/ई = ए; अ/आ + उ/ऊ = ओ; अ/आ + ऋ = अर् (महा + ऋषिः = महर्षिः) ।', kn: 'ಅ/ಆ + ಇ/ಈ = ಏ; ಅ/ಆ + ಉ/ಊ = ಓ; ಅ/ಆ + ಋ = ಅರ್ (ಮಹಾ + ಋಷಿಃ = ಮಹರ್ಷಿಃ).' },
      plain: { en: 'One of the most frequent Sandhis in Sanskrit: भुवन + ईश्वर = भुवनेश्वर, सूर्य + उदय = सूर्योदय, महा + ऋषि = महर्षि (Lesson 29 Note 2!).', dev: 'भुवन + ईश्वरः = भुवनेश्वरः; सूर्य + उदयः = सूर्योदयः; महा + ऋषिः = महर्षिः ।', hi: 'भुवन+ईश्वर = भुवनेश्वर, सूर्य+उदय = सूर्योदय, महा+ऋषि = महर्षि ।', kn: 'ಭುವನ+ಈಶ್ವರ = ಭುವನೇಶ್ವರ, ಸೂರ್ಯ+ಉದಯ = ಸೂರ್ಯೋದಯ, ಮಹಾ+ಋಷಿ = ಮಹರ್ಷಿ.' },
      howToSpot: { en: 'Look for ए, ओ, or अर् right where two stems meet.', dev: 'मध्यस्थौ ए, ओ, अर् वा गुणसन्धिं सूचयतः ।', hi: 'दो शब्दों के बीच ए, ओ या अर् दिखता है ।', kn: 'ಎರಡು ಪದಗಳ ನಡುವೆ ಏ, ಓ ಅಥವಾ ಅರ್ ಕಾಣುತ್ತದೆ.' },
      examples: [{ dev: 'महा + ऋषिः = महर्षिः', gloss: { en: 'आ + ऋ → अर् (Lesson 29 Note 2)', dev: 'अर्-गुणसन्धिः', hi: 'अर् गुण संधि', kn: 'ಅರ್ ಗುಣಸಂಧಿ' }, key: '29.1' }],
      related: ['svara_sandhi', 'vrddhi_sandhi', 'sandhi'],
    },
    {
      id: 'vrddhi_sandhi', cat: 'sandhi', dev: 'वृद्धिसन्धिः', iast: 'Vṛddhi Sandhi (वृद्धिरेचि)',
      title: { en: 'Vṛddhi Sandhi (अ/आ + ए/ऐ → ऐ · + ओ/औ → औ)', dev: 'वृद्धिसन्धिः (वृद्धिरेचि ६.१.८८)', hi: 'वृद्धि स्वर संधि (ऐ · औ)', kn: 'ವೃದ್ಧಿ ಸ್ವರಸಂಧಿ (ಐ · ಔ)' },
      etymology: { en: 'Pāṇini 6.1.88 वृद्धिरेचि — a/ā combines with e/ai → ai; with o/au → au.', dev: 'अ/आ + ए/ऐ = ऐ; अ/आ + ओ/औ = औ ।', hi: 'अ/आ के बाद ए/ऐ आने पर «ऐ» और ओ/औ आने पर «औ» हो जाता है ।', kn: 'ಅ/ಆ + ಏ/ಐ = ಐ; ಅ/ಆ + ಓ/ಔ = ಔ.' },
      plain: { en: 'Super common with एव ("indeed/only") and एक ("one"): न + एव = नैव, तत्र + एव = तत्रैव, कृपया + एकम् = कृपयैकम्!', dev: 'न + एव = नैव; तत्र + एव = तत्रैव; कृपया + एकम् = कृपयैकम् ।', hi: 'न + एव = नैव, तत्र + एव = तत्रैव, कृपया + एकम् = कृपयैकम् ।', kn: 'ನ + ಏವ = ನೈವ, ತತ್ರ + ಏವ = ತತ್ರೈವ, ಕೃಪಯಾ + ಏಕಮ್ = ಕೃಪಯೈಕಮ್.' },
      howToSpot: { en: 'Double-stroke vowel mark ऐ (ै) or औ (ौ) right at the join.', dev: 'द्विमात्रा ऐ (ै) अथवा औ (ौ) ।', hi: 'जोड़ पर ऐ (ै) या औ (ौ) की मात्रा ।', kn: 'ಜೋಡಣೆಯಲ್ಲಿ ಐ ಅಥವಾ ಔ ಮಾತ್ರೆ.' },
      examples: [{ dev: 'कृपया + एकम् = कृपयैकम्', gloss: { en: 'आ + ए → ऐ', dev: 'वृद्धिसन्धिः', hi: 'वृद्धि संधि', kn: 'ವೃದ್ಧಿ ಸಂಧಿ' }, key: '4.3' }],
      related: ['svara_sandhi', 'guna_sandhi', 'sandhi'],
    },
    {
      id: 'yan_sandhi', cat: 'sandhi', dev: 'यण्सन्धिः', iast: 'Yaṇ Sandhi (इको यणचि)',
      title: { en: 'Yaṇ Sandhi (इ→य् · उ→व् · ऋ→र् before another vowel)', dev: 'यण्सन्धिः (इको यणचि ६.१.७७)', hi: 'यण् स्वर संधि (इ→य् · उ→व्)', kn: 'ಯಣ್ ಸ್ವರಸಂಧಿ (ಇ→ಯ್ · ಉ→ವ್)' },
      etymology: { en: 'Pāṇini 6.1.77 इको यणचि — before a dissimilar vowel, इ/ई glides to य्, उ/ऊ glides to व्, ऋ glides to र्.', dev: 'असवर्णे स्वरे परे इ/ई → य्, उ/ऊ → व्, ऋ/ॠ → र् ।', hi: 'असमान स्वर आने पर इ/ई → य्, उ/ऊ → व् और ऋ → र् हो जाता है ।', kn: 'ಅಸವರ್ಣ ಸ್ವರ ಬಂದಾಗ ಇ/ಈ → ಯ್, ಉ/ಊ → ವ್, ಋ → ರ್ ಆಗುತ್ತದೆ.' },
      plain: { en: 'Explains super common forms like इति + उक्त्वा = इत्युक्त्वा, भाण्डानि + आरोप्य = भाण्डान्यारोप्य, रत्नानि + अपि = रत्नान्यपि!', dev: 'यथा — इति + उक्त्वा = इत्युक्त्वा; भाण्डानि + आरोप्य = भाण्डान्यारोप्य ।', hi: 'जैसे — इति + उक्त्वा = इत्युक्त्वा, भाण्डानि + आरोप्य = भाण्डान्यारोप्य ।', kn: 'ಉದಾ: ಇತಿ + ಉಕ್ತ್ವಾ = ಇತ್ಯುಕ್ತ್ವಾ, ಭಾಂಡಾನಿ + ಆರೋಪ್ಯ = ಭಾಂಡಾನ್ಯಾರೋಪ್ಯ.' },
      howToSpot: { en: 'A half-consonant fused to य् or व् (त्य, न्य, द्व, त्वा) right at a word boundary.', dev: 'अर्धव्यञ्जनेन युक्तः य्/व् (त्य, न्य, प्य) ।', hi: 'आधे अक्षर के साथ य् या व् जुड़ा दिखता है (त्य, न्य, प्य) ।', kn: 'ಅರ್ಧ ವ್ಯಂಜನದೊಡನೆ ಯ್ ಅಥವಾ ವ್ ಒತ್ತಕ್ಷರ (ತ್ಯ, ನ್ಯ, ಪ್ಯ).' },
      examples: [{ dev: 'भाण्डानि + आरोप्य = भाण्डान्यारोप्य', gloss: { en: 'इ + आ → या', dev: 'यण्सन्धिः', hi: 'यण् संधि', kn: 'ಯಣ್ ಸಂಧಿ' }, key: '2.1' }],
      related: ['svara_sandhi', 'sandhi'],
    },
    {
      id: 'purvarupa', cat: 'sandhi', dev: 'पूर्वरूपसन्धिः (अवग्रहः ऽ)', iast: 'Pūrvarūpa / Avagraha (ऽ)',
      title: { en: 'Pūrvarūpa Sandhi — एङः पदान्तादति (6.1.109)', dev: 'पूर्वरूपसन्धिः — एङः पदान्तादति (६.१.१०९)', hi: 'पूर्वरूप संधि — एङः पदान्तादति (६.१.१०९)', kn: 'ಪೂರ್ವರೂಪ ಸಂಧಿ — ಏಙಃ ಪದಾಂತಾದತಿ (೬.೧.೧೦೯)' },
      etymology: {
        en: 'पूर्वस्य रूपं यस्य तत् पूर्वरूपम् ("taking the form of the preceding vowel"). Pāṇini 6.1.109 (एङः पदान्तादति): when a completed word ending in ए or ओ is followed by short अ, the अ merges into the preceding vowel and is marked by the silent avagraha sign (ऽ).',
        dev: 'पूर्वस्य रूपं यस्य तत् पूर्वरूपम् । एङः पदान्तादति (६.१.१०९) — पदान्तात् ए-ओकारात् परस्य ह्रस्वाकारस्य पूर्वरूपम् एकादेशः भवति; लुप्तस्य अकारस्य स्मरणाय «ऽ» (अवग्रहः) लिख्यते ।',
        hi: 'पूर्वस्य रूपम् = पहले स्वर का रूप ले लेना। पाणिनि सूत्र एङः पदान्तादति (६.१.१०९): जब किसी पूर्ण शब्द (पद) के अंत में ए या ओ हो और आगे ह्रस्व अ आए, तो अ पहले वाले ए/ओ में मिल जाता है और «ऽ» (अवग्रह) चिह्न लग जाता है।',
        kn: 'ಪೂರ್ವಸ್ಯ ರೂಪಂ = ಹಿಂದಿನ ಸ್ವರದ ರೂಪವನ್ನು ಪಡೆಯುವುದು. ಪಾಣಿನಿ ಸೂತ್ರ ಏಙಃ ಪದಾಂತಾದತಿ (೬.೧.೧೦೯): ಪೂರ್ಣ ಪದದ ಕೊನೆಯಲ್ಲಿ ಏ ಅಥವಾ ಓ ಇದ್ದು ಮುಂದಿನ ಪದ ಹ್ರಸ್ವ ಅಕಾರದಿಂದ ಆರಂಭವಾದರೆ, ಆ ಅಕಾರ ಹಿಂದಿನ ಸ್ವರದಲ್ಲಿ ಲೀನವಾಗಿ ಮೌನ ಅವಗ್ರಹ ಚಿಹ್ನೆ (ಽ) ಬರುತ್ತದೆ.',
      },
      plain: {
        en: 'Happens in two ways across the book (43 times total): (1) Direct ए/ओ + अ → एऽ/ओऽ (16 times, e.g. ते + अतीव = तेऽतीव, कृते + अहम् = कृतेऽहम्); (2) Visarga Chain अः + अ → ओ + अ → ओऽ (27 times, e.g. कः + अपि = कोऽपि, सः + अपृच्छत् = सोऽपृच्छत्). Note: If the first word ends in ऐ/औ or the next vowel is not short अ, Ayādi Sandhi (6.1.78) fires instead!',
        dev: 'अस्मिन् पुस्तके द्विधा दृश्यते (४३ प्रयोगाः) — (१) साक्षात् ए/ओ + अ → एऽ/ओऽ (तेऽतीव १६.८, कृतेऽहम् २.४); (२) विसर्ग-उत्व + पूर्वरूपम् अः + अ → ओऽ (कोऽपि १६.३, सोऽपृच्छत् १६.५) । ऐ/औ-अन्ते तु अयादिसन्धिः (६.१.७८) भवति ।',
        hi: 'यह संधि पुस्तक में दो तरह से आती है (कुल ४३ प्रयोग): (१) प्रत्यक्ष ए/ओ + अ → एऽ/ओऽ (तेऽतीव १६.८, कृतेऽहम् २.४); (२) विसर्ग उत्व श्रृंखला अः + अ → ओ + अ → ओऽ (कोऽपि १६.३, सोऽपृच्छत् १६.५)। यदि पहले शब्द के अंत में ऐ/औ हो या आगे अ से भिन्न स्वर हो, तो अयादि संधि (६.१.७८) होती है।',
        kn: 'ಪುಸ್ತಕದಲ್ಲಿ ಇದು ಎರಡು ಬಗೆಯಲ್ಲಿ ಕಾಣಿಸುತ್ತದೆ (ಒಟ್ಟು ೪೩ ಪ್ರಯೋಗಗಳು): (೧) ನೇರ ಏ/ಓ + ಅ → ಏಽ/ಓಽ (ತೇಽತೀವ ೧೬.೮, ಕೃತೇಽಹಮ್ ೨.೪); (೨) ವಿಸರ್ಗ ಉತ್ವ ಸರಪಳಿ ಅಃ + ಅ → ಓ + ಅ → ಓಽ (ಕೋಽಪಿ ೧೬.೩, ಸೋಽಪೃಚ್ಛತ್ ೧೬.೫). ಮೊದಲ ಪದ ಐ/ಔ ಅಂತವಾಗಿದ್ದರೆ ಅಥವಾ ಮುಂದೆ ಅ ಬದಲು ಬೇರೆ ಸ್ವರವಿದ್ದರೆ ಅಯಾದಿ ಸಂಧಿ (೬.೧.೭೮) ಆಗುತ್ತದೆ.',
      },
      howToSpot: {
        en: 'Unmistakable avagraha symbol ऽ (Devanāgarī) / ಽ (Kannada) right after ए or ओ — always split it back into + अ (or + ः + अ if after ओ from a masculine singular noun).',
        dev: 'ए/ओ अनन्तरं «ऽ» चिह्नम् — पदच्छेदे «ऽ» स्थाने «अ» योजनीयम् (ओऽ चेत् प्रायः अः + अ) ।',
        hi: 'ए या ओ के तुरंत बाद «ऽ» चिह्न दिखे तो पदच्छेद में वहाँ «+ अ» रखें (यदि ओऽ हो तो अक्सर अः + अ होता है)।',
        kn: 'ಏ ಅಥವಾ ಓ ನಂತರ «ಽ» ಕಂಡರೆ ಪದಚ್ಛೇದದಲ್ಲಿ ಅದನ್ನು «+ ಅ» ಎಂದು ಬಿಡಿಸಿ (ಓಽ ಇದ್ದರೆ ಅನೇಕ ವೇಳೆ ಅಃ + ಅ ಆಗಿರುತ್ತದೆ).',
      },
      examples: [
        { dev: 'ते + अतीव = तेऽतीव', gloss: { en: 'Direct ए + अ → एऽ (Lesson 16.8)', dev: 'साक्षात् पूर्वरूपम् (पाठः १६.८)', hi: 'प्रत्यक्ष पूर्वरूप (पाठ १६.८)', kn: 'ನೇರ ಪೂರ್ವರೂಪ (ಪಾಠ ೧೬.೮)' }, key: '16.8' },
        { dev: 'कः + अपि = कोऽपि', gloss: { en: 'Visarga Utva + Pūrvarūpa (Lesson 16.3)', dev: 'विसर्ग-उत्व + पूर्वरूपम् (पाठः १६.३)', hi: 'विसर्ग उत्व + पूर्वरूप (पाठ १६.३)', kn: 'ವಿಸರ್ಗ ಉತ್ವ + ಪೂರ್ವರೂಪ (ಪಾಠ ೧೬.೩)' }, key: '16.3' },
        { dev: 'कृते + अहम् = कृतेऽहम्', gloss: { en: 'Direct ए + अ → एऽ (Lesson 2.4)', dev: 'साक्षात् पूर्वरूपम् (पाठः २.४)', hi: 'प्रत्यक्ष पूर्वरूप (पाठ २.४)', kn: 'ನೇರ ಪೂರ್ವರೂಪ (ಪಾಠ ೨.೪)' }, key: '2.4' },
      ],
      related: ['visarga_utva', 'svara_sandhi', 'sandhi'],
      learnStep: 6,
      learnLabel: { en: 'Explore All 43 Pūrvarūpa Uses Across 35 Lessons →', dev: 'सर्वेषु ३५ पाठेषु ४३ पूर्वरूपप्रयोगान् पश्यतु →', hi: 'सभी ३५ पाठों में ४३ पूर्वरूप प्रयोग देखें →', kn: 'ಎಲ್ಲಾ ೩೫ ಪಾಠಗಳಲ್ಲಿ ೪೩ ಪೂರ್ವರೂಪ ಪ್ರಯೋಗಗಳನ್ನು ನೋಡಿ →' },
    },
    {
      id: 'visarga_sandhi', cat: 'sandhi', dev: 'विसर्गसन्धिः', iast: 'Visarga Sandhi (ः Rules)',
      title: { en: 'Visarga Sandhi (Transformations of Final ः)', dev: 'विसर्गसन्धिः (विसर्गविकाराः)', hi: 'विसर्ग संधि (ः के नियम)', kn: 'ವಿಸರ್ಗಸಂಧಿ (ಃ ನಿಯಮಗಳು)' },
      etymology: { en: 'Final ः (Visarga) is a chameleon that adapts to the next letter — taught systematically across Lessons 1–5 of Prathamādarśa!', dev: 'पदान्तविसर्गस्य अग्रिमवर्णानुसारं पञ्च मुख्याः विकाराः — लोपः (पा. १, ३), ओकारः (पा. २, ४), रेफः (पा. ५), स/श/षत्वम् ।', hi: 'विसर्ग (ः) अगले अक्षर के अनुसार ५ रूप बदलता है — लोप (पाठ १, ३), ओ (पाठ २, ४), र् (पाठ ५) और स्/श्/ष् ।', kn: 'ವಿಸರ್ಗವು ಮುಂದಿನ ಅಕ್ಷರಕ್ಕೆ ತಕ್ಕಂತೆ ೫ ರೂಪ ತಾಳುತ್ತದೆ — ಲೋಪ, ಓ, ರ್ ಮತ್ತು ಸ್/ಶ್/ಷ್.' },
      plain: { en: 'Master just 4 rules and you\'ve mastered 95% of Visarga Sandhi: (1) Drops after आ or before non-a vowel (सूर्य उदयते, बाला धावन्ति); (2) अः → ओ before voiced consonants or अ (सोऽवदत्, इतो गच्छति); (3) Other vowels + ः → र् (प्रापुर्जनाः, गुरुरागच्छति); (4) Before च/त → श्/स् (कोमलश्च, बालास्तत्र).', dev: 'चत्वारि सूत्राणि — (१) लोपः, (२) उत्वम् (ओ), (३) रेफः (र्), (४) सत्व-श्चुत्वम् ।', hi: 'चार सूत्र काफी हैं: (१) लोप, (२) अः → ओ, (३) इ/उः → र्, (४) च/त से पहले श्/स् ।', kn: 'ನಾಲ್ಕು ಸೂತ್ರಗಳು ಸಾಕು: (೧) ಲೋಪ, (೨) ಅಃ → ಓ, (೩) ಇ/ಉಃ → ರ್, (೪) ಚ/ತ ಮುಂದೆ ಶ್/ಸ್.' },
      howToSpot: { en: 'Tap each Visarga subtype below to drill down with exact book examples:', dev: 'अधः प्रत्येकं विसर्गसन्धिप्रकारं स्पृशतु —', hi: 'नीचे हर विसर्ग संधि प्रकार पर क्लिक करें:', kn: 'ಕೆಳಗಿನ ಪ್ರತಿ ವಿಸರ್ಗಸಂಧಿ ಪ್ರಕಾರ ಒತ್ತಿ ನೋಡಿ:' },
      examples: [{ dev: 'सूर्य उदयते · सोऽवदत् · प्रापुर्जनाः · कोमलश्च', gloss: { en: 'All 4 Visarga transformations!', dev: 'चत्वारः विसर्गविकाराः', hi: 'चारों विसर्ग रूप', kn: 'ನಾಲ್ಕೂ ವಿಸರ್ಗ ರೂಪಗಳು' }, key: '1.1' }],
      related: ['visarga_lopa', 'visarga_utva', 'visarga_repha', 'sandhi'],
      filter: { field: 'sandhi', value: 'विसर्गसन्धिः (Visarga)' },
    },
    {
      id: 'visarga_lopa', cat: 'sandhi', dev: 'विसर्गलोपसन्धिः', iast: 'Visarga-lopa (Elision of ः)',
      title: { en: 'Visarga-lopa (Visarga Dropped)', dev: 'विसर्गलोपसन्धिः (पाठ १ व ३)', hi: 'विसर्ग लोप संधि (पाठ १ व ३)', kn: 'ವಿಸರ್ಗಲೋಪ ಸಂಧಿ (ಪಾಠ ೧ ಮತ್ತು ೩)' },
      etymology: { en: 'Taught in Lesson 1 (सूर्यः + उदयते = सूर्य उदयते) and Lesson 3 (भारतीयाः + जनाः = भारतीया जनाः): visarga disappears completely!', dev: '(१) अः + अ-भिन्नस्वरः → अ; (२) आः + स्वरः/मृदुव्यञ्जनम् → आ ।', hi: '(१) अः के बाद अ-भिन्न स्वर आने पर, या (२) आः के बाद स्वर/मृदु व्यंजन आने पर विसर्ग लुप्त हो जाता है ।', kn: '(೧) ಅಃ + ಅ-ಭಿನ್ನ ಸ್ವರ ಅಥವಾ (೨) ಆಃ + ಸ್ವರ/ಮೃದು ವ್ಯಂಜನ ಬಂದಾಗ ವಿಸರ್ಗ ಲೋಪವಾಗುತ್ತದೆ.' },
      plain: { en: 'Also note: once visarga drops, the two adjacent vowels DO NOT merge again — so सूर्य उदयते stays two separate words (never *सूर्योदयते)!', dev: 'विसर्गलोपे सति पुनः स्वरसन्धिः न भवति (सूर्य उदयते एव, न तु सूर्योदयते) !', hi: 'विसर्ग हटने के बाद दोबारा स्वर संधि नहीं होती: सूर्य उदयते ही रहता है!', kn: 'ವಿಸರ್ಗ ಲೋಪವಾದ ನಂತರ ಮತ್ತೆ ಸ್ವರಸಂಧಿ ಆಗುವುದಿಲ್ಲ: ಸೂರ್ಯ ಉದಯತೇ!' },
      howToSpot: { en: 'A masculine singular noun missing its -ः before a vowel (सूर्य उदयते), or a plural -आः missing its -ः before a voiced sound (बाला धावन्ति).', dev: 'स्वरात् पूर्वं विसर्गहीनः अकारान्तः (सूर्य उदयते) अथवा आकारान्तबहुवचनम् (बाला धावन्ति) ।', hi: 'सूर्य उदयते, राम आयाति, बाला धावन्ति, भारतीया जनाः ।', kn: 'ಸೂರ್ಯ ಉದಯತೇ, ಬಾಲಾ ಧಾವಂತಿ, ಭಾರತೀಯಾ ಜನಾಃ.' },
      examples: [{ dev: 'सूर्यः + उदयते = सूर्य उदयते', gloss: { en: 'Lesson 1 flagship rule', dev: 'पाठः १ नियमः', hi: 'पाठ १ का नियम', kn: 'ಪಾಠ ೧ ರ ನಿಯಮ' }, key: '1.1' }],
      related: ['visarga_sandhi', 'visarga_utva', 'visarga_repha'],
    },
    {
      id: 'visarga_utva', cat: 'sandhi', dev: 'विसर्ग-उत्वसन्धिः (अः → ओ)', iast: 'Visarga Utva (अः → ओ)',
      title: { en: 'Visarga Utva (अः → ओ before अ or Voiced Consonants)', dev: 'विसर्ग-उत्वसन्धिः (पाठ २ व ४)', hi: 'विसर्ग उत्व संधि (अः → ओ · पाठ २ व ४)', kn: 'ವಿಸರ್ಗ ಉತ್ವ ಸಂಧಿ (ಅಃ → ಓ · ಪಾಠ ೨ ಮತ್ತು ೪)' },
      etymology: { en: 'Taught in Lesson 2 (सः + अवदत् = सोऽवदत्) and Lesson 4 (इतः + गच्छति = इतो गच्छति): अः becomes उ, and अ + उ blends into ओ!', dev: 'अतो रोरप्लुतादप्लुते (६.१.११३) तथा हशि च (६.१.११४) — अः → अ + उ = ओ ।', hi: 'अः के बाद अ या मृदु व्यंजन (ग, ज, द, न, ब, म, य, र, ल, व, ह) आने पर अः → ओ बन जाता है ।', kn: 'ಅಃ ನಂತರ ಅ ಅಥವಾ ಮೃದು ವ್ಯಂಜನ ಬಂದಾಗ ಅಃ → ಓ ಆಗುತ್ತದೆ.' },
      plain: { en: 'That\'s why you constantly see masculine nouns ending in -ओ instead of -अः in flowing Sanskrit sentences: सन्तो बालाः (सन्तः + बालाः), कठोरो भवति (कठोरः + भवति)!', dev: 'तेनैव गद्ये पद्ये च «सन्तो बालाः», «कठोरो भवति», «सोऽवदत्» इति ओकारान्तानि रूपाणि दृश्यन्ते ।', hi: 'इसीलिए वाक्यों में सन्तो बालाः, कठोरो भवति, इतो गच्छति जैसे ओकार रूप खूब दिखते हैं ।', kn: 'ಇದರಿಂದಲೇ ವಾಕ್ಯಗಳಲ್ಲಿ ಸಂತೋ ಬಾಲಾಃ, ಕಠೋರೋ ಭವತಿ, ಇತೋ ಗಚ್ಛತಿ ಎಂಬ ರೂಪಗಳು ಕಾಣುತ್ತವೆ.' },
      howToSpot: { en: 'Any Masc Nom Sg word unexpectedly ending in -ओ before a voiced consonant or ऽ!', dev: 'मृदुव्यञ्जनात् ऽ-चिह्नात् वा पूर्वं -ओ अन्तः ।', hi: 'मृदु व्यंजन या ऽ से ठीक पहले -ओ की मात्रा ।', kn: 'ಮೃದು ವ್ಯಂಜನ ಅಥವಾ ಽ ಹಿಂದೆ -ಓ ಮಾತ್ರೆ.' },
      examples: [{ dev: 'सन्तः + बालाः = सन्तो बालाः', gloss: { en: 'अः + ब् → ओ', dev: 'हशि च उत्वम्', hi: 'विसर्ग उत्व संधि', kn: 'ವಿಸರ್ಗ ಉತ್ವ ಸಂಧಿ' }, key: '1.4' }],
      related: ['visarga_sandhi', 'purvarupa', 'visarga_repha'],
    },
    {
      id: 'visarga_repha', cat: 'sandhi', dev: 'विसर्गरेफसन्धिः (ः → र्)', iast: 'Visarga-repha (ः → र्)',
      title: { en: 'Visarga-repha (ः → र् after Non-a Vowels)', dev: 'विसर्गरेफसन्धिः (पाठ ५)', hi: 'विसर्ग-रेफ संधि (ः → र् · पाठ ५)', kn: 'ವಿಸರ್ಗರೇಫ ಸಂಧಿ (ಃ → ರ್ · ಪಾಠ ೫)' },
      etymology: { en: 'Taught in Lesson 5 Note (2): when Visarga follows इ, ई, उ, ऊ, ए, ऐ, ओ, औ (anything EXCEPT अ/आ) and meets a vowel or voiced consonant, it becomes र्!', dev: 'अ/आ-भिन्नस्वरात् परस्य विसर्गस्य स्वरे मृदुव्यञ्जने वा परे «र्» भवति — यथा हरिः + अर्च्यते = हरिरर्च्यते ।', hi: 'अ/आ को छोड़कर किसी भी स्वर के बाद का विसर्ग स्वर या मृदु व्यंजन आने पर «र्» बन जाता है ।', kn: 'ಅ/ಆ ಬಿಟ್ಟು ಬೇರೆ ಸ್ವರದ ನಂತರದ ವಿಸರ್ಗವು ಸ್ವರ/ಮೃದು ವ್ಯಂಜನದ ಮುಂದೆ «ರ್» ಆಗುತ್ತದೆ.' },
      plain: { en: 'Shows up everywhere: प्रापुः + जनाः = प्रापुर्जनाः, दाशरथिः + भूत्वा = दाशरथिर्भूत्वा, लक्ष्मीः + वसति = लक्ष्मीर्वसति, बाहुः + अस्ति = बाहुरस्ति, गुरुः + आगच्छति = गुरुरागच्छति!', dev: 'प्रापुर्जनाः, दाशरथिर्भूत्वा, लक्ष्मीर्वसति, धेनुर्गच्छति, गुरुरागच्छति ।', hi: 'प्रापुर्जनाः, दाशरथिर्भूत्वा, लक्ष्मीर्वसति, गुरुरागच्छति — सब इसी नियम से बनते हैं!', kn: 'ಪ್ರಾಪುರ್ಜನಾಃ, ದಾಶರಥಿರ್ಭೂತ್ವಾ, ಲಕ್ಷ್ಮೀರ್ವಸತಿ, ಗುರುರಾಗಚ್ಛತಿ!' },
      howToSpot: { en: 'Look for a repha (र् stroke on top, e.g. र्ज, र्भू, र्व) or a medial -र- after इ/उ (बाहुरस्ति, गुरुरागच्छति).', dev: 'इ/उ/ई/औ अनन्तरं रेफः (र्) ।', hi: 'इ, उ, ई, औ के बाद «र्» (रेफ) दिखता है ।', kn: 'ಇ, ಉ, ಈ, ಔ ನಂತರ «ರ್» (ಅರ್ಕಾವತ್ತು) ಕಾಣುತ್ತದೆ.' },
      examples: [{ dev: 'प्रापुः + जनाः = प्रापुर्जनाः', gloss: { en: 'उः + ज् → उर्ज् (Lesson 5!)', dev: 'विसर्गरेफसन्धिः', hi: 'विसर्ग रेफ संधि', kn: 'ವಿಸರ್ಗರೇಫ ಸಂಧಿ' }, key: '5.2' }],
      related: ['visarga_sandhi', 'visarga_lopa', 'visarga_utva'],
    },
    {
      id: 'vyanjana_sandhi', cat: 'sandhi', dev: 'व्यञ्जनसन्धिः', iast: 'Vyañjana Sandhi (Consonant Sandhi)',
      title: { en: 'Vyañjana Sandhi (Consonant Assimilation)', dev: 'व्यञ्जनसन्धिः (हल्सन्धिः)', hi: 'व्यंजन संधि (व्यंजनों का मेल)', kn: 'ವ್ಯಂಜನಸಂಧಿ' },
      etymology: { en: 'Changes occurring when a final consonant meets the next sound: Jaśtva (voicing: त्→द्), Ścutva (palatal: त्→च्), Ṣṭutva (retroflex: त्→ट्, Lesson 25!), Anunāsika (nasal: त्→न्), Ṅamuḍāgama (न्→न्न्).', dev: 'व्यञ्जनस्य स्वरेण व्यञ्जनेन वा संयोगे विकारः — जश्त्वम्, श्चुत्वम्, ष्टुत्वम्, अनुनासिकः, ङमुडागमः ।', hi: 'व्यंजन के बाद स्वर या व्यंजन आने पर होने वाले परिवर्तन: जश्त्व (त्→द्), श्चुत्व (त्→च्), ष्टुत्व (त्→ट्), अनुनासिक (त्→न्) ।', kn: 'ವ್ಯಂಜನದ ಮುಂದೆ ಸ್ವರ/ವ್ಯಂಜನ ಬಂದಾಗ ಆಗುವ ಬದಲಾವಣೆ: ಜಶ್ತ್ವ (ತ್→ದ್), ಶ್ಚುತ್ವ (ತ್→ಚ್), ಷ್ಟುತ್ವ (ತ್→ಟ್), ಅನುನಾಸಿಕ (ತ್→ನ್).' },
      plain: { en: 'Your mouth naturally harmonizes adjacent consonants: तत् + वनम् → तद्वनम् (voiced), पङ्कात् + निरगच्छत् → पङ्कान्निरगच्छत् (nasal), तत् + टीका → तट्टीका (retroflex).', dev: 'मुखसुखाय सवर्णीकरणम् — तद्वनम्, पङ्कान्निरगच्छत्, तट्टीका, प्रहरन्नपि ।', hi: 'उच्चारण की सहजता से व्यंजन अपने पड़ोसी के समान हो जाता है: तद्वनम्, पङ्कान्निरगच्छत्, तट्टीका ।', kn: 'ಉಚ್ಚಾರಣೆಯ ಸುಲಭತೆಗಾಗಿ ಪಕ್ಕದ ವ್ಯಂಜನಕ್ಕೆ ಹೊಂದಿಕೊಳ್ಳುತ್ತದೆ: ತದ್ವನಮ್, ಪಂಕಾನ್ನಿರಗಚ್ಛತ್, ತಟ್ಟೀಕಾ.' },
      howToSpot: { en: 'Check double consonants (न्न्, च्छ्, ट्ट्, द्ध्) or voiced stops (द् before vowels/voiced consonants: किञ्चिद्रत्नम्, यदशक्यम्).', dev: 'द्वित्वव्यञ्जनानि (न्न्, च्छ्, ट्ट्) अथवा पदान्ते जश्-वर्णाः (ग्, ज्, ड्, द्, ब्) ।', hi: 'जोड़ पर द्वित्व (न्न्, च्छ्, ट्ट्) या तृतीय वर्ण (ग्, द्, ब्) दिखते हैं ।', kn: 'ಜೋಡಣೆಯಲ್ಲಿ ದ್ವಿತ್ವ (ನ್ನ್, ಚ್ಛ್, ಟ್ಟ್) ಅಥವಾ ಮೃದು ವ್ಯಂಜನ (ಗ್, ದ್, ಬ್) ಕಾಣುತ್ತವೆ.' },
      examples: [{ dev: 'पङ्कात् + निरगच्छत् = पङ्कान्निरगच्छत्', gloss: { en: 'त् + न् → न्न् (Anunāsika)', dev: 'अनुनासिकसन्धिः', hi: 'अनुनासिक संधि', kn: 'ಅನುನಾಸಿಕ ಸಂಧಿ' }, key: '2.5' }],
      related: ['sandhi', 'svara_sandhi', 'visarga_sandhi'],
      filter: { field: 'sandhi', value: 'व्यञ्जनसन्धिः (Consonant)' },
    },

    /* ===================== 6. SAMASA ===================== */
    {
      id: 'samasa', cat: 'samasa', dev: 'समासः', iast: 'Samāsa (Compound Word)',
      title: { en: 'Samāsa (Compounding Words Together)', dev: 'समासः (संक्षिप्तपदम्)', hi: 'समास (शब्दों का संक्षिप्त मेल)', kn: 'ಸಮಾಸ (ಪದಗಳ ಸಂಕ್ಷಿಪ್ತ ಜೋಡಣೆ)' },
      etymology: { en: 'समसनं समासः — "compressing" multiple words by dropping inner case endings and fusing them into ONE crisp word (समस्तपदम्), unpacked via its Vigraha-vākya (विग्रहवाक्यम्).', dev: 'अनेकपदानाम् एकपदीभवनं समासः । विग्रहवाक्येन अस्य अर्थः स्पष्टीक्रियते ।', hi: 'अनेक शब्दों के बीच की विभक्ति हटाकर एक नया संक्षिप्त शब्द बनाना «समास» कहलाता है । इसे तोड़कर समझाना «विग्रह» है ।', kn: 'ಅನೇಕ ಪದಗಳ ನಡುವಿನ ವಿಭಕ್ತಿ ಬಿಟ್ಟು ಒಂದೇ ಪದವಾಗಿ ಜೋಡಿಸುವುದೇ ಸಮಾಸ. ಅದನ್ನು ಬಿಡಿಸಿ ಹೇಳುವುದು ವಿಗ್ರಹವಾಕ್ಯ.' },
      plain: { en: 'Just like English "sunrise" (= rising of the sun), Sanskrit loves compact compounds: सूर्यस्य उदयः → सूर्योदयः! Four main types cover nearly every compound: Tatpuruṣa, Karmadhāraya, Bahuvrīhi, Dvandva (+ Avyayībhāva).', dev: 'प्रमुखाः चत्वारः भेदाः — तत्पुरुषः (कर्मधारयः उपभेदः), बहुव्रीहिः, द्वन्द्वः, अव्ययीभावश्च ।', hi: 'चार मुख्य प्रकार हर जगह मिलते हैं: तत्पुरुष (व कर्मधारय), बहुव्रीहि, द्वंद्व और अव्ययीभाव ।', kn: 'ನಾಲ್ಕು ಮುಖ್ಯ ಪ್ರಕಾರಗಳು: ತತ್ಪುರುಷ (ಮತ್ತು ಕರ್ಮಧಾರಯ), ಬಹುವ್ರೀಹಿ, ದ್ವಂದ್ವ ಮತ್ತು ಅವ್ಯಯೀಭಾವ.' },
      howToSpot: { en: 'Tap each Samāsa family below to learn "which word is the boss" in that compound!', dev: 'अधः प्रत्येकं समासप्रकारं स्पृशतु —', hi: 'नीचे हर समास प्रकार पर क्लिक करके पहचान सीखें:', kn: 'ಕೆಳಗಿನ ಪ್ರತಿ ಸಮಾಸ ಪ್ರಕಾರ ಒತ್ತಿ ತಿಳಿಯಿರಿ:' },
      examples: [{ dev: 'सूर्योदयः → सूर्यस्य उदयः', gloss: { en: 'rising of the sun (Ṣaṣṭhī Tatpuruṣa)', dev: 'षष्ठी तत्पुरुषः', hi: 'सूर्य का उदय', kn: 'ಸೂರ್ಯನ ಉದಯ' }, key: '1.4' }],
      related: ['tatpurusa', 'karmadharaya', 'bahuvrihi', 'dvandva', 'avyayibhava'],
    },
    {
      id: 'tatpurusa', cat: 'samasa', dev: 'तत्पुरुषसमासः', iast: 'Tatpuruṣa (2nd Word is Boss)',
      title: { en: 'Tatpuruṣa Samāsa (Determinative Compound)', dev: 'तत्पुरुषसमासः (उत्तरपदप्रधानः)', hi: 'तत्पुरुष समास (दूसरा शब्द प्रधान)', kn: 'ತತ್ಪುರುಷ ಸಮಾಸ (ಉತ್ತರಪದ ಪ್ರಧಾನ)' },
      etymology: { en: 'तस्य पुरुषः = तत्पुरुषः ("his servant") — the SECOND word is the head/boss, while the first word supplies a hidden case (2nd–7th), negation (Nañ), or verb object (Upapada).', dev: 'उत्तरपदार्थप्रधानः तत्पुरुषः — द्वितीयादि-सप्तम्यन्तैः, नञ्-उपपदैर्वा युज्यते ।', hi: 'इसमें दूसरा शब्द मुख्य होता है और पहले शब्द की विभक्ति (को, से, के लिए, का, में) छिपी रहती है ।', kn: 'ಇದರಲ್ಲಿ ಎರಡನೆಯ ಪದವೇ ಪ್ರಧಾನ — ಮೊದಲ ಪದದ ವಿಭಕ್ತಿ (ದ್ವಿತೀಯಾ–ಸಪ್ತಮೀ) ಅಡಗಿರುತ್ತದೆ.' },
      plain: { en: 'Most common compound of all! Examples: सूर्यस्य उदयः → सूर्योदयः (6th), गुरवे दक्षिणा → गुरुदक्षिणा (4th), विद्यया विहीनः → विद्याविहीनः (3rd), भाः करोति इति → भास्करः (Upapada).', dev: 'सूर्योदयः (षष्ठी), गुरुदक्षिणा (चतुर्थी), विद्याविहीनः (तृतीया), भास्करः (उपपद) ।', hi: 'सूर्योदयः (सूर्य का उदय), गुरुदक्षिणा (गुरु के लिए दक्षिणा), विद्याविहीनः (विद्या से हीन) ।', kn: 'ಸೂರ್ಯೋದಯಃ (ಸೂರ್ಯನ ಉದಯ), ಗುರುದಕ್ಷಿಣಾ (ಗುರುವಿಗಾಗಿ ದಕ್ಷಿಣೆ), ಭಾಸ್ಕರಃ (ಉಪಪದ).' },
      howToSpot: { en: 'Read it right-to-left with "of / by / for / in": भुवनेश्वर = "Lord OF the worlds", कूपखननम् = "digging OF a well".', dev: 'अर्थे उत्तरपदं मुख्यम् — «भुवनानाम् ईश्वरः», «कूपस्य खननम्» ।', hi: 'दाएँ से बाएँ «का/के लिए/से/में» लगाकर पढ़ें: भुवनेश्वर = भुवनों का ईश्वर ।', kn: 'ಬಲದಿಂದ ಎಡಕ್ಕೆ «ದ/ಗಾಗಿ/ಇಂದ» ಸೇರಿಸಿ ಓದಿ: ಭುವನೇಶ್ವರ = ಲೋಕಗಳ ಒಡೆಯ.' },
      examples: [{ dev: 'भुवनेश्वरम् → भुवनानाम् ईश्वरः, तम्', gloss: { en: 'Lord of the worlds (Ṣaṣṭhī Tatpuruṣa)', dev: 'षष्ठी तत्पुरुषः', hi: 'लोकों के स्वामी', kn: 'ಲೋಕಗಳ ಒಡೆಯ' }, key: '1.9' }],
      related: ['samasa', 'karmadharaya', 'bahuvrihi'],
    },
    {
      id: 'karmadharaya', cat: 'samasa', dev: 'कर्मधारयसमासः', iast: 'Karmadhāraya (Adjective + Noun)',
      title: { en: 'Karmadhāraya Samāsa (Descriptive / Metaphor Compound)', dev: 'कर्मधारयसमासः (विशेषण-विशेष्यम्)', hi: 'कर्मधारय समास (विशेषण + संज्ञा / रूपक)', kn: 'ಕರ್ಮಧಾರಯ ಸಮಾಸ (ವಿಶೇಷಣ + ವಿಶೇಷ್ಯ)' },
      etymology: { en: 'A special kind of Tatpuruṣa where both members refer to the SAME entity (Sāmānādhikaraṇya): Adjective + Noun (महर्षिः = महान् ऋषिः) or Metaphor (व्योमकासारः = sky-lake).', dev: 'विशेषण-विशेष्ययोः उपमान-उपमेययोर्वा समासः कर्मधारयः — यथा महर्षिः, प्रत्यक्षदेवता, क्षमाशस्त्रम् ।', hi: 'जहाँ पहला शब्द दूसरे की विशेषता बताए (महर्षिः = महान ऋषि) या रूपक हो (क्षमाशस्त्रम् = क्षमा रूपी शस्त्र) ।', kn: 'ಮೊದಲ ಪದ ಎರಡನೆಯದರ ವಿಶೇಷಣ (ಮಹರ್ಷಿಃ = ಮಹಾನ್ ಋಷಿ) ಅಥವಾ ರೂಪಕ (ಕ್ಷಮಾಶಸ್ತ್ರಮ್ = ಕ್ಷಮೆಯೆಂಬ ಆಯುಧ).' },
      plain: { en: 'Translates cleanly as "adjective + noun" (वामहस्तः = left hand, घनध्वान्तम् = thick darkness) or "X which is Y" (व्योमकासारः = the lake of the sky).', dev: 'प्रत्यक्षदेवता, वामहस्तः, महर्षिः, घनध्वान्तम्, क्षमाशस्त्रम् ।', hi: 'प्रत्यक्षदेवता, वामहस्त (बायाँ हाथ), महर्षि, क्षमाशस्त्र ।', kn: 'ಪ್ರತ್ಯಕ್ಷದೇವತಾ, ವಾಮಹಸ್ತಃ, ಮಹರ್ಷಿಃ, ಕ್ಷಮಾಶಸ್ತ್ರಮ್.' },
      howToSpot: { en: 'Both words describe the same thing (no "of / for" needed between them!).', dev: 'उभयोरपि समानविभक्तिः (च असौ / एव) विग्रहे भवति ।', hi: 'दोनों पद एक ही वस्तु के बारे में बताते हैं (विग्रह में «च असौ» या «एव») ।', kn: 'ಎರಡೂ ಪದಗಳು ಒಂದೇ ವಸ್ತುವನ್ನು ವರ್ಣಿಸುತ್ತವೆ.' },
      examples: [{ dev: 'महर्षिः → महान् च असौ ऋषिः', gloss: { en: 'the great sage', dev: 'कर्मधारयः', hi: 'महान ऋषि', kn: 'ಮಹಾನ್ ಋಷಿ' }, key: '29.1' }],
      related: ['samasa', 'tatpurusa', 'bahuvrihi'],
    },
    {
      id: 'bahuvrihi', cat: 'samasa', dev: 'बहुव्रीहिसमासः', iast: 'Bahuvrīhi (Possessive · Outside Boss)',
      title: { en: 'Bahuvrīhi Samāsa (Possessive Compound · "One whose…")', dev: 'बहुव्रीहिसमासः (अन्यपदप्रधानः)', hi: 'बहुव्रीहि समास (अन्य पद प्रधान · «जिसका...»)', kn: 'ಬಹುವ್ರೀಹಿ ಸಮಾಸ (ಅನ್ಯಪದ ಪ್ರಧಾನ · «ಯಾರ...»)' },
      etymology: { en: 'बहुः व्रीहिः यस्य सः ("he who has much rice" = a wealthy farmer!) — neither word inside is the boss; together they act as an ADJECTIVE pointing to an outside owner!', dev: 'अन्यपदार्थप्रधानः बहुव्रीहिः — विग्रहे यस्य/यस्याः/येन/येषां सः इति भवति ।', hi: 'दोनों पद मिलकर किसी तीसरे व्यक्ति/वस्तु का विशेषण बनते हैं: «जिसके पास...» (चारुमण्डलः, निर्विघ्ना, मन्दधीः) ।', kn: 'ಎರಡೂ ಪದಗಳು ಸೇರಿ ಬೇರೊಬ್ಬ ವ್ಯಕ್ತಿ/ವಸ್ತುವಿನ ವಿಶೇಷಣವಾಗುತ್ತವೆ: «ಯಾರ...» (ನಿರ್ವಿಘ್ನಾ, ಮಂದಧೀಃ).' },
      plain: { en: 'Think of English "redhead" (a person whose hair is red) or "barefoot"! In Sanskrit: मन्दधीः ("one whose wit is dull"), निर्विघ्ना ("journey whose obstacles are gone"), चारुमण्डलः ("moon whose orb is lovely").', dev: 'निर्विघ्ना (निर्गतानि विघ्नानि यस्याः सा), प्राञ्जलिः, मन्दधीः, वसिष्ठाद्याः ।', hi: 'जैसे निर्विघ्ना (जिसके विघ्न दूर हो गए), मन्दधीः (जिसकी बुद्धि मंद है), अपदः (जिसके पैर नहीं) ।', kn: 'ಉದಾ: ನಿರ್ವಿಘ್ನಾ (ವಿಘ್ನಗಳಿಲ್ಲದ), ಮಂದಧೀಃ (ಮಂದಬುದ್ಧಿಯುಳ್ಳವನು), ಅಪದಃ (ಕಾಲಿಲ್ಲದ).' },
      howToSpot: { en: 'Look at the gender! A neuter/feminine word ending up Masculine (like धीः f. → मन्दधीः m.) or a noun acting as an adjective describing someone else is a huge Bahuvrīhi clue!', dev: 'विशेष्यलिङ्गग्रहणं बहुव्रीहेः प्रमुखं चिह्नम् (यथा — मन्दधीः पुंलिङ्गम्) ।', hi: 'जब पूरा समास किसी दूसरे शब्द के विशेषण के रूप में उसका लिंग ग्रहण कर ले! (विग्रह में «यस्य/यस्याः/येन»)', kn: 'ಸಮಾಸವು ಬೇರೊಂದು ಪದದ ವಿಶೇಷಣವಾಗಿ ಅದರ ಲಿಂಗ ಪಡೆದಾಗ ಬಹುವ್ರೀಹಿ!' },
      examples: [{ dev: 'निर्विघ्ना → निर्गतानि विघ्नानि यस्याः सा', gloss: { en: 'obstacle-free (journey)', dev: 'प्रादि-बहुव्रीहिः', hi: 'विघ्नरहित (यात्रा)', kn: 'ವಿಘ್ನರಹಿತವಾದ (ಪ್ರಯಾಣ)' }, key: '2.5' }],
      related: ['samasa', 'karmadharaya', 'tatpurusa'],
    },
    {
      id: 'dvandva', cat: 'samasa', dev: 'द्वन्द्वसमासः', iast: 'Dvandva ("A and B" Compound)',
      title: { en: 'Dvandva Samāsa (Co-ordinative "And" Compound)', dev: 'द्वन्द्वसमासः (उभयपदप्रधानः)', hi: 'द्वंद्व समास («और» वाला समास)', kn: 'ದ್ವಂದ್ವ ಸಮಾಸ («ಮತ್ತು» ಸಮಾಸ)' },
      etymology: { en: 'चार्थे द्वन्द्वः (Pāṇ. 2.2.29) — BOTH (or all!) members are equal bosses joined by a hidden "च" ("and")!', dev: 'उभयपदार्थप्रधानः द्वन्द्वः — विग्रहे «च» इति भवति (देवाश्च असुराश्च = देवासुराः) ।', hi: 'जहाँ सभी पद बराबर प्रधान हों और बीच में «और» (च) छिपा हो — जैसे देवासुराः, व्याघ्रचित्रकौ, मातापुत्रयोः ।', kn: 'ಎಲ್ಲಾ ಪದಗಳೂ ಸಮಾನ ಪ್ರಧಾನವಾಗಿದ್ದು ನಡುವೆ «ಮತ್ತು» (ಚ) ಅಡಗಿರುತ್ತದೆ — ಉದಾ: ದೇವಾಸುರಾಃ, ವ್ಯಾಘ್ರಚಿತ್ರಕೌ.' },
      plain: { en: 'Two items take Dual ending (व्याघ्रचित्रकौ = tiger and leopard; मातापुत्रयोः = of mother and son); three or more take Plural (स्रग्गन्धाम्बरभूषणैः = garlands, scent, robes & ornaments)!', dev: 'द्वयोः द्विवचनं (व्याघ्रचित्रकौ), बहूनां बहुवचनं (स्रग्गन्धाम्बरभूषणैः) भवति ।', hi: 'दो होने पर द्विवचन (व्याघ्रचित्रकौ) और अधिक होने पर बहुवचन (स्रग्गन्धाम्बरभूषणैः) ।', kn: 'ಎರಡು ಇದ್ದರೆ ದ್ವಿವಚನ (ವ್ಯಾಘ್ರಚಿತ್ರಕೌ), ಹೆಚ್ಚು ಇದ್ದರೆ ಬಹುವಚನ (ಸ್ರಗ್ಗಂಧಾಂಬರಭೂಷಣೈಃ).' },
      howToSpot: { en: 'Two or more nouns glued together with a Dual (-औ/-योः) or Plural ending.', dev: 'द्विवचनं (-औ) बहुवचनं वा समस्ते पदे ।', hi: 'दो या अधिक संज्ञाएँ एक साथ द्विवचन/बहुवचन में ।', kn: 'ಎರಡು ಅಥವಾ ಹೆಚ್ಚು ನಾಮಪದಗಳು ದ್ವಿವಚನ/ಬಹುವಚನದಲ್ಲಿ.' },
      examples: [{ dev: 'स्रग्गन्धाम्बरभूषणैः', gloss: { en: 'garlands, scent, robes & ornaments (4-way Dvandva)', dev: 'इतरेतरद्वन्द्वः', hi: 'माला, गंध, वस्त्र और आभूषणों से', kn: 'ಮಾಲೆ, ಗಂಧ, ವಸ್ತ್ರ, ಆಭರಣಗಳಿಂದ' }, key: '5.4' }],
      related: ['samasa', 'vacana'],
    },
    {
      id: 'avyayibhava', cat: 'samasa', dev: 'अव्ययीभावसमासः', iast: 'Avyayībhāva (Indeclinable Compound)',
      title: { en: 'Avyayībhāva Samāsa (Adverbial Compound · 1st Word Boss)', dev: 'अव्ययीभावसमासः (पूर्वपदप्रधानः)', hi: 'अव्ययीभाव समास (पहला पद प्रधान · अव्यय)', kn: 'ಅವ್ಯಯೀಭಾವ ಸಮಾಸ (ಪೂರ್ವಪದ ಪ್ರಧಾನ · ಅವ್ಯಯ)' },
      etymology: { en: 'अनव्ययम् अव्ययं भवति इति अव्ययीभावः — starts with a prefix/indeclinable (प्रति, यथा, उप, आ) and turns the ENTIRE compound into an unchanging Neuter-like Avyaya!', dev: 'पूर्वपदार्थप्रधानः नित्यम् अव्ययभूतः समासः — यथा प्रत्यहम् (अहनि अहनि), यथार्हम् (अर्हम् अनतिक्रम्य) ।', hi: 'पहला पद अव्यय/उपसर्ग होता है और पूरा समास अव्यय (अविकारी) बन जाता है: प्रत्यहम्, यथार्हम् ।', kn: 'ಮೊದಲ ಪದ ಅವ್ಯಯ/ಉಪಸರ್ಗವಾಗಿದ್ದು ಇಡೀ ಸಮಾಸವೇ ಅವ್ಯಯವಾಗುತ್ತದೆ: ಪ್ರತ್ಯಹಮ್, ಯಥಾರ್ಹಮ್.' },
      plain: { en: 'Super easy to recognize: प्रत्यहम् ("every day"), यथार्हम् ("according to merit"), यथाशक्ति ("according to ability"), उपकीचकम् ("near the bamboo").', dev: 'प्रत्यहम्, यथार्हम्, उपकीचकम् — एतानि सर्वदा अव्ययानि ।', hi: 'प्रत्यहम् (प्रतिदिन), यथार्हम् (यथायोग्य), उपकीचकम् (बाँस के पास) ।', kn: 'ಪ್ರತ್ಯಹಮ್ (ಪ್ರತಿದಿನ), ಯಥಾರ್ಹಮ್ (ಯೋಗ್ಯತೆಗೆ ತಕ್ಕಂತೆ).' },
      howToSpot: { en: 'Begins with प्रति-, यथा-, उप-, स-, निर्- and ends in frozen -अम् (never declines!).', dev: 'आदौ प्रति-/यथा-/उप-, अन्ते -अम् (अव्ययम्) ।', hi: 'शुरू में प्रति-/यथा-/उप- और अंत में अचल «-अम्» ।', kn: 'ಮೊದಲಲ್ಲಿ ಪ್ರತಿ-/ಯಥಾ-/ಉಪ- ಮತ್ತು ಕೊನೆಯಲ್ಲಿ ಬದಲಾಗದ «-ಅಮ್».' },
      examples: [{ dev: 'प्रत्यहम् · यथार्हम्', gloss: { en: 'every day · according to status', dev: 'अव्ययीभावसमासौ', hi: 'प्रतिदिन · यथायोग्य', kn: 'ಪ್ರತಿದಿನ · ಯಥಾಯೋಗ್ಯ' }, key: '3.1' }],
      related: ['samasa', 'avyaya'],
    },

    /* ===================== 7. TEXT READING & VERSE ===================== */
    {
      id: 'padaccheda', cat: 'reading', dev: 'पदच्छेदः', iast: 'Padaccheda (Word-Splitting)',
      title: { en: 'Padaccheda (Splitting Sandhi into Individual Words)', dev: 'पदच्छेदः (पदानां विभागः)', hi: 'पदच्छेद (संधि तोड़कर शब्द अलग करना)', kn: 'ಪದಚ್ಛೇದ (ಸಂಧಿ ಬಿಡಿಸಿ ಪದ ಬೇರ್ಪಡಿಸುವುದು)' },
      etymology: { en: 'पदानां छेदः — undoing all external Sandhis so each standalone word (Pada) stands clearly separated.', dev: 'संहितपाठात् सन्धिं विच्छिद्य प्रत्येकं पदं पृथक्करणम् ।', hi: 'संधि से जुड़े शब्दों को अलग-अलग स्वतंत्र शब्दों के रूप में तोड़ना ।', kn: 'ಸಂಧಿಯಿಂದ ಸೇರಿದ ಪದಗಳನ್ನು ಪ್ರತ್ಯೇಕ ಸ್ವತಂತ್ರ ಪದಗಳಾಗಿ ಬಿಡಿಸುವುದು.' },
      plain: { en: 'Always Step 1 of reading Sanskrit! Before translating, split e.g. अथायोध्यानिवसास्ते → अथ + अयोध्यानिवसाः + ते. Toggle "Split Words" in the Grammar tab to practice!', dev: 'संस्कृतपठनस्य प्रथमं सोपानम् — सन्धिविच्छेदेन पदानि स्पष्टानि भवन्ति ।', hi: 'संस्कृत पढ़ने का पहला चरण! व्याकरण टैब में «पदच्छेद» बटन से किसी भी वाक्य को तुरंत तोड़कर देखें ।', kn: 'ಸಂಸ್ಕೃತ ಓದುವ ಮೊದಲ ಹಂತ! ವ್ಯಾಕರಣ ವಿಭಾಗದಲ್ಲಿ «ಬಿಡಿಸಿದ ಪದಗಳು» ಒತ್ತಿ ಅಭ್ಯಾಸ ಮಾಡಿ.' },
      howToSpot: { en: 'Shown as color-coded clickable chips at the top of every Grammar Explorer view.', dev: 'व्याकरणविभागे उपरि वर्णचिह्नितपदपङ्क्त्यां दृश्यते ।', hi: 'हर व्याकरण दृश्य में ऊपर रंगीन शब्द-चिप्स के रूप में दिखता है ।', kn: 'ಪ್ರತಿ ವ್ಯಾಕರಣ ನೋಟದ ಮೇಲ್ಭಾಗದಲ್ಲಿ ಬಣ್ಣದ ಪದ-ಚಿಪ್ಸ್ ರೂಪದಲ್ಲಿ ಕಾಣುತ್ತದೆ.' },
      examples: [{ dev: 'उदयमानोऽन्धकारम् → उदयमानः + अन्धकारम्', gloss: { en: 'Split reveals 1st Nom + 2nd Acc clearly', dev: 'पदच्छेदात् विभक्तिः स्पष्टा', hi: 'तोड़ने पर विभक्ति स्पष्ट दिखती है', kn: 'ಬಿಡಿಸಿದಾಗ ವಿಭಕ್ತಿ ಸ್ಪಷ್ಟವಾಗುತ್ತದೆ' }, key: '1.3' }],
      related: ['sandhi', 'anvaya', 'subanta', 'tinganta', 'avyaya'],
    },
    {
      id: 'anvaya', cat: 'reading', dev: 'अन्वयः', iast: 'Anvaya (Prose Syntactic Order)',
      title: { en: 'Anvaya (Rearranging Words into Natural Prose Order)', dev: 'अन्वयः (अर्थानुसारी गद्यक्रमः)', hi: 'अन्वय (गद्य का स्वाभाविक क्रम)', kn: 'ಅನ್ವಯ (ಸಹಜ ಗದ್ಯ ಕ್ರಮ)' },
      etymology: { en: 'अनु + इ ("to follow in logical sequence") — rearranging poetic or inverted word order into straightforward Subject → Modifiers → Object → Verb order.', dev: 'श्लोकस्थपदानां कर्तृ-कर्म-क्रियादियोग्यक्रमेण व्यवस्थापनम् ।', hi: 'कविता या श्लोक के शब्दों को कर्ता → कर्म → क्रिया के सरल गद्य क्रम में सजाना ।', kn: 'ಶ್ಲೋಕದ ಪದಗಳನ್ನು ಕರ್ತೃ → ಕರ್ಮ → ಕ್ರಿಯೆ ಎಂಬ ಸಹಜ ಗದ್ಯ ಕ್ರಮದಲ್ಲಿ ಜೋಡಿಸುವುದು.' },
      plain: { en: 'Sanskrit verses juggle word order to fit poetic rhythm (Chandas). Anvaya untangles the verse into a crystal-clear sentence — and brackets any implied verb like [अस्ति] ("is")!', dev: 'छन्दोऽनुरोधेन परिवर्तितं श्लोकक्रमम् अन्वयः सरलं करोति, अध्याहृतक्रियाञ्च [अस्ति] कोष्ठके दर्शयति ।', hi: 'छंद के लिए बदले गए श्लोक के क्रम को अन्वय सीधा बना देता है और छिपी हुई क्रिया [अस्ति] को भी स्पष्ट कर देता है ।', kn: 'ಛಂದಸ್ಸಿಗಾಗಿ ಬದಲಾದ ಪದಕ್ರಮವನ್ನು ಅನ್ವಯವು ನೇರ ಗದ್ಯವಾಗಿಸುತ್ತದೆ ಮತ್ತು ಅಧ್ಯಾಹೃತ [ಅಸ್ತಿ] ಕ್ರಿಯೆಯನ್ನು ತೋರಿಸುತ್ತದೆ.' },
      howToSpot: { en: 'Displayed right next to Grammatical Meaning in every sentence and śloka!', dev: 'प्रत्येकं वाक्ये अर्थस्य पार्श्वे अन्वयः दत्तः ।', hi: 'हर वाक्य और श्लोक के विश्लेषण में अर्थ के साथ दिया गया है ।', kn: 'ಪ್ರತಿ ವಾಕ್ಯ ಮತ್ತು ಶ್ಲೋಕದಲ್ಲಿ ಅರ್ಥದ ಪಕ್ಕದಲ್ಲಿ ನೀಡಲಾಗಿದೆ.' },
      examples: [{ dev: 'रश्मिमन्तं … पूजयस्व विवस्वन्तम् → … विवस्वन्तं पूजयस्व', gloss: { en: 'Adjectives → Main Object → Verb', dev: 'विशेषणानि → कर्म → क्रिया', hi: 'विशेषण → कर्म → क्रिया', kn: 'ವಿಶೇಷಣ → ಕರ್ಮ → ಕ್ರಿಯೆ' }, key: '1.9' }],
      related: ['padaccheda', 'chandas', 'karaka'],
    },
    {
      id: 'chandas', cat: 'reading', dev: 'छन्दः (अनुष्टुप्)', iast: 'Chandas (Poetic Metre)',
      title: { en: 'Chandas (Poetic Metre · Anuṣṭup / Śloka)', dev: 'छन्दः (पद्यमापनम् · अनुष्टुप्)', hi: 'छंद (काव्य-माप · अनुष्टुप् श्लोक)', kn: 'ಛಂದಸ್ಸು (ಪದ್ಯದ ಲಯ · ಅನುಷ್ಟುಪ್)' },
      etymology: { en: 'The rhythmic syllable pattern of Sanskrit verse. Almost all verse lessons in Prathamādarśa (Lessons 5, 10, 15, 20, 25, 30, 35) use Anuṣṭup: 4 quarters (pādas) × 8 syllables = 32 syllables.', dev: 'अक्षरगणनया गुरु-लघु-विन्यासेन च पद्यरचना छन्दः । अनुष्टुप् = ८ × ४ = ३२ अक्षराणि ।', hi: 'श्लोक के अक्षरों व लघु-गुरु की लयबद्ध व्यवस्था । अनुष्टुप् छंद में ४ चरण × ८ अक्षर = ३२ अक्षर होते हैं ।', kn: 'ಶ್ಲೋಕದ ಅಕ್ಷರ ಮತ್ತು ಲಘು-ಗುರು ಲಯದ ವಿನ್ಯಾಸ. ಅನುಷ್ಟುಪ್ = ೪ ಪಾದ × ೮ ಅಕ್ಷರ = ೩೨ ಅಕ್ಷರಗಳು.' },
      plain: { en: 'Count 8 syllables per quarter in any śloka of Lesson 5 or Lesson 35 — you\'ll immediately feel the classic rhythmic cadence of the Rāmāyaṇa, Mahābhārata, and Bhagavad Gītā!', dev: 'रामायण-महाभारत-भगवद्गीतासु सर्वत्र अनुष्टुप्छन्दसः एव प्राचुर्यम् ।', hi: 'रामायण, महाभारत और भगवद्गीता का सबसे लोकप्रिय छंद अनुष्टुप् ही है! हर चरण में ८ अक्षर गिनकर लय अनुभव करें ।', kn: 'ರಾಮಾಯಣ, ಮಹಾಭಾರತ ಮತ್ತು ಭಗವದ್ಗೀತೆಯ ಪ್ರಸಿದ್ಧ ಛಂದಸ್ಸು ಅನುಷ್ಟುಪ್!' },
      howToSpot: { en: 'Shown as a badge on every verse lesson (पद्यपाठः).', dev: 'प्रत्येकं पद्यपाठे «छन्दः» मुद्रया दर्शितम् ।', hi: 'हर पद्यपाठ में «छंद» बैज के रूप में दिखता है ।', kn: 'ಪ್ರತಿ ಪದ್ಯಪಾಠದಲ್ಲಿ «ಛಂದಸ್ಸು» ಬ್ಯಾಡ್ಜ್‌ನಲ್ಲಿ ಕಾಣುತ್ತದೆ.' },
      examples: [{ dev: 'वि-द्या द-दा-ति वि-न-यम् (8) | वि-न-या-द्या-ति पा-त्र-ताम् (8)', gloss: { en: '8 + 8 + 8 + 8 = 32 syllables (Anuṣṭup)', dev: 'अनुष्टुप् छन्दः', hi: '८+८+८+८ = ३२ अक्षर', kn: '೮+೮+೮+೮ = ೩೨ ಅಕ್ಷರಗಳು' }, key: '35.2' }],
      related: ['anvaya', 'padaccheda'],
    },
    {
      id: 'sutra', cat: 'reading', dev: 'पाणिनिसूत्रम्', iast: 'Pāṇini Sūtra (Aṣṭādhyāyī)',
      title: { en: 'Pāṇini Sūtra (Aṣṭādhyāyī Grammar Formula)', dev: 'पाणिनिसूत्रम् (अष्टाध्यायी)', hi: 'पाणिनि सूत्र (अष्टाध्यायी)', kn: 'ಪಾಣಿನಿ ಸೂತ್ರ (ಅಷ್ಟಾಧ್ಯಾಯೀ)' },
      etymology: { en: 'A compressed, aphoristic rule from Maharṣi Pāṇini\'s 8-chapter treatise Aṣṭādhyāyī (~4,000 sūtras, numbered Chapter.Quarter.Sūtra like 6.1.87).', dev: 'महर्षिपाणिनेः अष्टाध्याय्याः संक्षिप्तव्याकरणनियमः — अध्याय.पाद.सूत्र (यथा ६.१.८७ आद्गुणः) ।', hi: 'महर्षि पाणिनि की अष्टाध्यायी का संक्षिप्त व्याकरण सूत्र — संख्या (जैसे 6.1.87) का अर्थ है अध्याय ६, पाद १, सूत्र ८७ ।', kn: 'ಮಹರ್ಷಿ ಪಾಣಿನಿಯ ಅಷ್ಟಾಧ್ಯಾಯೀ ಗ್ರಂಥದ ಸಂಕ್ಷಿಪ್ತ ವ್ಯಾಕರಣ ಸೂತ್ರ (ಉದಾ: 6.1.87 = ಅಧ್ಯಾಯ ೬, ಪಾದ ೧, ಸೂತ್ರ ೮೭).' },
      plain: { en: 'Like source-code documentation for Sanskrit! Toggle "Full Pāṇini" in the Grammar tab to see the exact Aṣṭādhyāyī sūtra behind each Sandhi and derivation.', dev: 'पूर्णपाणिनीयदर्शने प्रत्येकसन्धेः मूलपाणिनिसूत्रं दृश्यते ।', hi: 'व्याकरण टैब में «पूर्ण पाणिनीय» चुनकर हर संधि का मूल अष्टाध्यायी सूत्र देखें ।', kn: 'ವ್ಯಾಕರಣ ವಿಭಾಗದಲ್ಲಿ «ಪೂರ್ಣ ಪಾಣಿನೀಯ» ಆರಿಸಿ ಪ್ರತಿ ಸಂಧಿಯ ಮೂಲ ಸೂತ್ರ ನೋಡಿ.' },
      howToSpot: { en: 'Appears in golden-brown under Sandhi cards in Full Pāṇini mode (e.g., आद्गुणः 6.1.87).', dev: 'पूर्णपाणिनीयदर्शने सन्धिकार्डमध्ये «सूत्रम्» इति दर्शितम् ।', hi: 'पूर्ण पाणिनीय दृश्य में संधि कार्ड के नीचे «सूत्र» शीर्षक से ।', kn: 'ಪೂರ್ಣ ಪಾಣಿನೀಯ ನೋಟದಲ್ಲಿ ಸಂಧಿ ಕಾರ್ಡ್ ಒಳಗೆ «ಸೂತ್ರ» ಎಂದು ಕಾಣುತ್ತದೆ.' },
      examples: [{ dev: 'इको यणचि (6.1.77) · आद्गुणः (6.1.87) · वृद्धिरेचि (6.1.88)', gloss: { en: '3 cornerstone vowel-Sandhi sūtras', dev: 'प्रमुखस्वरसन्धिसूत्राणि', hi: 'तीन प्रमुख स्वर संधि सूत्र', kn: 'ಮೂರು ಮುಖ್ಯ ಸ್ವರಸಂಧಿ ಸೂತ್ರಗಳು' }, key: '1.4' }],
      related: ['sandhi', 'guna_sandhi', 'vrddhi_sandhi', 'yan_sandhi'],
    },
    {
      id: 'amarakosa', cat: 'reading', dev: 'अमरकोशः (पर्यायाः)', iast: 'Amarakośa (Paryāya Synonyms)',
      title: { en: 'Paryāyāḥ & Amarakośa (Traditional Sanskrit Thesaurus)', dev: 'पर्यायाः · अमरकोशः', hi: 'पर्यायवाची और अमरकोश', kn: 'ಪರ್ಯಾಯಪದಗಳು ಮತ್ತು ಅಮರಕೋಶ' },
      etymology: { en: 'Composed by Amarasimha (~4th–6th c. CE), Amarakośa encodes Sanskrit synonyms in easily memorized Anuṣṭup verse — K. L. V. Sastri quotes it at the end of every lesson!', dev: 'अमरसिंहविरचितः नामलिङ्गानुशासनकोशः — अस्य श्लोकाः प्रत्येकपाठान्ते पर्यायरूपेण उद्धृताः ।', hi: 'अमरसिंह द्वारा रचित पद्यमय संस्कृत शब्दकोश — इस पुस्तक के हर पाठ के अंत में इसके पर्याय श्लोक दिए गए हैं ।', kn: 'ಅಮರಸಿಂಹ ವಿರಚಿತ ಪದ್ಯರೂಪದ ಸಂಸ್ಕೃತ ನಿಘಂಟು — ಈ ಪುಸ್ತಕದ ಪ್ರತಿ ಪಾಠದ ಕೊನೆಯಲ್ಲಿ ಇದರ ಪರ್ಯಾಯ ಶ್ಲೋಕಗಳಿವೆ.' },
      plain: { en: 'Memorizing a 2-line Amarakośa verse gives you 6 to 37 Sanskrit synonyms (and their genders!) in one go — e.g., 37 names of the Sun in Lesson 1 and 20 names of the Moon in Lesson 25!', dev: 'द्विपङ्क्तिश्लोकेन ६–३७ समानार्थकशब्दाः सहजतया कण्ठस्थाः भवन्ति ।', hi: 'दो पंक्तियों के श्लोक से एक साथ ६ से ३७ पर्यायवाची शब्द (जैसे सूर्य के ३७ और चंद्रमा के २० नाम) याद हो जाते हैं!', kn: 'ಎರಡು ಸಾಲಿನ ಶ್ಲೋಕದಿಂದ ೬ ರಿಂದ ೩೭ ಪರ್ಯಾಯಪದಗಳು (ಸೂರ್ಯನ ೩೭, ಚಂದ್ರನ ೨೦ ಹೆಸರುಗಳು) ಸುಲಭವಾಗಿ ನೆನಪಾಗುತ್ತವೆ!' },
      howToSpot: { en: 'Found at the bottom of every lesson in Reader, and collected altogether on the dedicated Amarakośa page (all 87 synonym groups across 35 lessons).', dev: 'प्रत्येकपाठान्ते तथा पृथक् «अमरकोशः» पृष्ठे सर्वे ८७ वर्गाः प्रयोगाश्च उपलब्धाः ।', hi: 'हर पाठ के अंत में और अलग «अमरकोश» पृष्ठ में सभी ८७ वर्ग व उनके वाक्य-प्रयोग एकत्रित हैं।', kn: 'ಪ್ರತಿ ಪಾಠದ ಕೊನೆಯಲ್ಲಿ ಮತ್ತು ಪ್ರತ್ಯೇಕ «ಅಮರಕೋಶ» ಪುಟದಲ್ಲಿ ಎಲ್ಲಾ ೮೭ ವರ್ಗಗಳು ಮತ್ತು ಬಳಕೆಗಳು ಲಭ್ಯವಿವೆ.' },
      examples: [{ dev: 'सूर्यः (३७) · चन्द्रः (२०) · वृक्षाः (१३) · लता (५)', gloss: { en: 'Rich synonym clusters across lessons', dev: 'प्रसिद्धपर्यायश्लोकाः', hi: 'पाठों के प्रमुख पर्याय संग्रह', kn: 'ಪಾಠಗಳಲ್ಲಿನ ಪ್ರಮುಖ ಪರ್ಯಾಯ ಸಂಗ್ರಹಗಳು' }, key: '1.1' }],
      related: ['chandas', 'pratipadika'],
      viewTarget: 'amarakosha',
      viewLabel: { en: 'Open Dedicated Amarakośa Page (All 87 Groups) →', dev: 'पृथक् अमरकोशपृष्ठं पश्यतु (८७ वर्गाः) →', hi: 'संपूर्ण अमरकोश पृष्ठ खोलें (८७ वर्ग) →', kn: 'ಸಂಪೂರ್ಣ ಅಮರಕೋಶ ಪುಟ ತೆರೆಯಿರಿ (೮೭ ವರ್ಗಗಳು) →' },
    },
  ];

  const BY_ID = {};
  TERMS.forEach(t => { BY_ID[t.id] = t; });

  window.GRAMMAR_TERMS = TERMS;
  window.GRAMMAR_TERMS_BY_ID = BY_ID;

  /* Smart resolver: maps any enum, tag label, Sandhi/Samāsa/Pratyaya/Lakāra string to a term ID */
  window.resolveGrammarTermId = function (raw) {
    if (!raw) return null;
    const s = String(raw).toLowerCase();
    if (BY_ID[s]) return s;
    if (s.includes('subanta') || s.includes('सुबन्त') || s.includes('सुबंत') || s.includes('ಸುಬಂತ')) return 'subanta';
    if (s.includes('tinganta') || s.includes('tiṅanta') || s.includes('तिङन्त') || s.includes('तिङंत') || s.includes('ತಿಙಂತ')) return 'tinganta';
    if (s.includes('avyaya') || s.includes('अव्यय') || s.includes('ಅವ್ಯಯ')) return 'avyaya';
    if (s.includes('प्रथमा') || s.includes('1st · nom')) return 'prathama';
    if (s.includes('द्वितीया') || s.includes('2nd · acc')) return 'dvitiya';
    if (s.includes('तृतीया') || s.includes('3rd · inst')) return 'trtiya';
    if (s.includes('चतुर्थी') || s.includes('4th · dat')) return 'caturthi';
    if (s.includes('पञ्चमी') || s.includes('पंचमी') || s.includes('5th · abl')) return 'pancami';
    if (s.includes('षष्ठी') || s.includes('6th · gen')) return 'sasthi';
    if (s.includes('सतिसप्तमी') || s.includes('sati saptam') || s.includes('locative absolute')) return 'sati_saptami';
    if (s.includes('सप्तमी') || s.includes('7th · loc')) return 'saptami';
    if (s.includes('सम्बोधन') || s.includes('संबोधन') || s.includes('voc')) return 'sambodhana';
    if (s.includes('लट्') || s.includes('present')) return 'lat';
    if (s.includes('लङ्') || s.includes('imperfect')) return 'lang';
    if (s.includes('लिट्') || s.includes('perfect')) return 'lit';
    if (s.includes('लुङ्') || s.includes('aorist')) return 'lung';
    if (s.includes('लृट्') || s.includes('future')) return 'lrt';
    if (s.includes('लोट्') || s.includes('imperative')) return 'lot';
    if (s.includes('विधिलिङ्') || s.includes('optative')) return 'vidhiling';
    if (s.includes('लृङ्') || s.includes('conditional') || s.includes('लकार') || s.includes('lakāra') || s.includes('lakara')) return 'lakara';
    if (s.includes('कर्मणि') || s.includes('passive') || s.includes('यक्')) return 'karmani';
    if (s.includes('णिच्') || s.includes('णिजन्त') || s.includes('causal')) return 'nijanta';
    if (s.includes('ल्यप्') || s.includes('lyap') || s.includes('lyabanta')) return 'lyap';
    if (s.includes('क्त्वा') || s.includes('ktvā') || s.includes('ktva')) return 'ktva';
    if (s.includes('तुमुन्') || s.includes('tumun') || s.includes('infinitive')) return 'tumun';
    if (s.includes('शतृ') || s.includes('शानच्') || s.includes('śatṛ') || s.includes('śānac')) return 'satr_sanac';
    if (s.includes('क्तवतु') || s.includes('ktavatu')) return 'ktavatu';
    if (s.includes('क्त') || s.includes('kta')) return 'kta';
    if (s.includes('तव्य') || s.includes('अनीय') || s.includes('कृत्य') || s.includes('gerundive')) return 'krtya';
    if (s.includes('visarga-lopa') || s.includes('विसर्गलोप') || s.includes('lopa')) return 'visarga_lopa';
    if (s.includes('utva') || s.includes('उत्व')) return 'visarga_utva';
    if (s.includes('repha') || s.includes('रेफ')) return 'visarga_repha';
    if (s.includes('pūrvarūpa') || s.includes('purvarupa') || s.includes('avagraha') || s.includes('पूर्वरूप') || s.includes('अवग्रह') || s.includes('akāra-lopa') || s.includes('ಪೂರ್ವರೂಪ') || s.includes('ಅವಗ್ರಹ')) return 'purvarupa';
    if (s.includes('guṇa') || s.includes('guna') || s.includes('गुण')) return 'guna_sandhi';
    if (s.includes('vṛddhi') || s.includes('vrddhi') || s.includes('वृद्धि')) return 'vrddhi_sandhi';
    if (s.includes('yaṇ') || s.includes('यण्')) return 'yan_sandhi';
    if (s.includes('विसर्ग') || s.includes('visarga')) return 'visarga_sandhi';
    if (s.includes('व्यञ्जन') || s.includes('consonant') || s.includes('jaśtva') || s.includes('ścutva') || s.includes('ṣṭutva') || s.includes('anunāsika') || s.includes('ṅamuḍ') || s.includes('nśchavya') || s.includes('anusvāra') || s.includes('parasavarṇa') || s.includes('chatva') || s.includes('cartva')) return 'vyanjana_sandhi';
    if (s.includes('स्वर') || s.includes('vowel') || s.includes('savarṇa') || s.includes('ayādi') || s.includes('dīrgha')) return 'svara_sandhi';
    if (s.includes('karmadhāraya') || s.includes('कर्मधारय')) return 'karmadharaya';
    if (s.includes('bahuvrīhi') || s.includes('बहुव्रीहि')) return 'bahuvrihi';
    if (s.includes('dvandva') || s.includes('द्वन्द्व')) return 'dvandva';
    if (s.includes('avyayībhāva') || s.includes('अव्ययीभाव')) return 'avyayibhava';
    if (s.includes('tatpuruṣa') || s.includes('तत्पुरुष') || s.includes('dvigu') || s.includes('द्विगु') || s.includes('nañ') || s.includes('upapada')) return 'tatpurusa';
    if (s.includes('taddhita') || s.includes('तद्धित') || s.includes('प्रत्यय') || s.includes('pratyaya') || s.includes('मतुप्') || s.includes('तरप्') || s.includes('तल्') || s.includes('त्व') || s.includes('तृच्') || s.includes('तसिल्')) return 'pratyaya';
    if (s.includes('समास') || s.includes('samāsa') || s.includes('samasa')) return 'samasa';
    if (s.includes('सन्धि') || s.includes('sandhi')) return 'sandhi';
    if (s.includes('उपसर्ग') || s.includes('upasarga') || s.includes('ಉಪಸರ್ಗ')) return 'upasarga';
    if (s.includes('धातु') || s.includes('dhātu') || s.includes('dhatu')) return 'dhatu';
    if (s.includes('गण') || s.includes('gaṇa') || s.includes('gana')) return 'gana';
    if (s.includes('लिङ्ग') || s.includes('liṅga') || s.includes('linga')) return 'linga';
    if (s.includes('वचन') || s.includes('vacana')) return 'vacana';
    if (s.includes('विभक्ति') || s.includes('vibhakti')) return 'vibhakti';
    if (s.includes('कारक') || s.includes('kāraka') || s.includes('karaka')) return 'karaka';
    if (s.includes('पुरुष') || s.includes('puruṣa') || s.includes('purusha')) return 'purusha';
    if (s.includes('पद') || s.includes('pada')) return 'pada';
    if (s.includes('प्रयोग') || s.includes('prayoga') || s.includes('वाच्य')) return 'prayoga';
    if (s.includes('प्रातिपदिक') || s.includes('pratipadika') || s.includes('stem')) return 'pratipadika';
    if (s.includes('पदच्छेद') || s.includes('padaccheda')) return 'padaccheda';
    if (s.includes('अन्वय') || s.includes('anvaya')) return 'anvaya';
    if (s.includes('छन्द') || s.includes('chandas')) return 'chandas';
    if (s.includes('सूत्र') || s.includes('sūtra') || s.includes('sutra')) return 'sutra';
    if (s.includes('अमरकोश') || s.includes('amarakosa') || s.includes('amarakośa') || s.includes('ಅಮರಕೋಶ')) return 'amarakosa';
    return null;
  };
})();
