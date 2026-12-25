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

## Current Coverage & Rollout Plan

| Unit | Scope | Status |
|---|---|---|
| **Unit I** | Lessons 1–5 (*Sūryaḥ Pratyakṣadevatā*, *Udyamaḥ Kāryasādhakaḥ*, *Godohaḥ*, *Svayaṅkṛto'narthaḥ*, *Śrīrāmapaṭṭābhiṣekaḥ*) + Full Appendix (pp. 119–122) | **Complete** (full Pāṇinian grammar, illustrations, Q&A, exercises, Amarakośa, glossaries) |
| **Units II–IV** | Lessons 6–35 (indexed in full 35-lesson syllabus with direct PDF page links) | Queued for incremental rollout |

## Build & Verify

```bash
python3 build-bundle.py   # Compiles viewer-src.html + data/* + scripts -> viewer.html
python3 verify.py         # Validates quad-script data, schemas, illustrations & bundle
```
