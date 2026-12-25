# Saṁskṛta Prathamādarśa · Vyākaraṇa (`Learn-Samskritam-`)

An interactive, quad-script (`EN` · `देवनागरी` · `हिंदी` · `ಕನ್ನಡ`), offline-capable Sanskrit Grammar & Reader web application built on the lines of [Bhagavad-Gita-grammar](https://github.com/kvinayakpai/Bhagavad-Gita-grammar), powered by **Vidyāsāgara K. L. V. Sastri's _Saṁskṛta Prathamādarśa (Reader I)_** (R. S. Vadhyar & Sons, 2001).

> **Source PDF:** [`Samskrita_Prathamadarsa_-_KLV_Sastri_2001-8mhxh9.pdf`](Samskrita_Prathamadarsa_-_KLV_Sastri_2001-8mhxh9.pdf) (128 pages · 35 graded prose, dialogue, and verse lessons + Amarakośa synonym index + Grammar Appendix).

## Live Viewer & Offline Portability

Open `viewer.html` (or `index.html`) directly in any browser — works both on **GitHub Pages** and **100% offline via `file://`**.

### Five Integrated Views
1. **Lessons (`पाठसूची`)** — Complete 35-lesson syllabus organized into 4 progressive units, with live search across titles, grammar topics, and direct links into the source PDF pages.
2. **Reader (`पाठः`)** — Graded Sanskrit passages & ślokas paired with original woodcut engravings extracted from the 2001 print edition, sentence-by-sentence quad-script translations, expandable inline **`Grammar ▾`** drawers, interactive **प्रश्नाः** (comprehension questions), book **Sandhi / Ṇijanta / Passive** exercises, **Amarakośa synonyms**, and lesson **Glossaries**.
3. **Grammar (`व्याकरणम्`)** — Full Pāṇinian Grammar Explorer:
   - **Beginner View / Full Pāṇini** toggle & **Original / Split Words** toggle
   - **Visual Sentence Map** (Verb Hub at center + Kāraka branches)
   - Color-coded **Padaccheda Ribbon** (*Subanta* blue · *Tiṅanta* terracotta · *Avyaya* forest)
   - Click any word card to open its live **8×3 Śabda-rūpa declension** or **3×3 Dhātu-rūpa conjugation** table (`word_charts.js`)
   - Cross-lesson grammar filters (*Pada-Bheda*, *Vibhakti*, *Puruṣa*, *Samāsa*, *Sandhi*)
4. **Learn (`शिक्षणम्`)** — 7-Step Visual Sanskrit Grammar Guide (`learn.html`) built from real sentences and verses of *Saṁskṛta Prathamādarśa*, plus an interactive self-check quiz.
5. **Kośa & Appendix (`कोशः परिशिष्टं च`)** — Unified searchable Glossary, Amarakośa Synonym Vault, and K. L. V. Sastri's complete **Appendix (pp. 119–122)** (Adjective–Noun agreement, Pronoun–Verb agreement, 10-Dhātu Passive Voice table, and interactive exercises).

## Coverage (All 35 / 35 Lessons Complete)

| Unit | Scope | Status |
|---|---|---|
| **Unit I** | Lessons 1–5 (*Sūryaḥ Pratyakṣadevatā* through *Śrīrāmapaṭṭābhiṣekaḥ*) | **Complete** (full Pāṇinian grammar, illustrations, Q&A, exercises, Amarakośa, glossaries) |
| **Unit II** | Lessons 6–15 (*Aśvaḥ* through *Praśnottaramālā*) | **Complete** |
| **Unit III** | Lessons 16–25 (*Śukaḥ* through *Candrodayaḥ*) | **Complete** |
| **Unit IV** | Lessons 26–35 (*Pitāputrayoḥ Saṁbhāṣaṇam* through *Nītimālā Parts 1–3*) + Full Appendix (pp. 119–122) | **Complete** |

**Totals:** `35/35` lessons · `27` cropped woodcut engravings · `222` analyzed passages & ślokas · `1,426` Pāṇinian words · `340` Sandhis · `294` Samāsas · `417` glossary entries · `0` errors in `verify.py`.

## Build & Verify

```bash
python3 build-bundle.py   # Compiles viewer-src.html + data/* + scripts -> viewer.html
python3 verify.py         # Validates quad-script data, schemas, illustrations & bundle
```
