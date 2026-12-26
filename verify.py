#!/usr/bin/env python3
"""verify.py — Automated integrity & JS validation for all 35 lessons of Saṁskṛta Prathamādarśa Vyākaraṇa."""
import json
import os
import subprocess
import sys

ROOT = os.path.dirname(os.path.abspath(__file__))

JS_FILES = (
    ["data/syllabus.js"]
    + [f"data/lesson_{i:02d}.js" for i in range(1, 36)]
    + ["grammar_terms.js", "word_charts.js", "learn_grammar.js", "amarakosha_page.js"]
)

NODE_CHECK = r"""
const fs = require('fs');
const vm = require('vm');
const root = process.argv[1];
const ctx = { window: {}, console };
ctx.window = ctx;
for (const rel of JSON.parse(process.argv[2])) {
  const code = fs.readFileSync(root + '/' + rel, 'utf8');
  vm.runInNewContext(code, ctx, { filename: rel });
}
const errors = [];
if (!Array.isArray(ctx.PRATHAMADARSA_SYLLABUS) || ctx.PRATHAMADARSA_SYLLABUS.length !== 35) {
  errors.push('Expected 35 syllabus lessons, got ' + (ctx.PRATHAMADARSA_SYLLABUS || []).length);
}
const lessons = ctx.PRATHAMADARSA_LESSONS || {};
const lids = Object.keys(lessons).map(Number).sort((a,b) => a - b);
if (lids.length !== 35) errors.push('Expected all 35 analyzed lessons, got ' + lids.length);

const sentenceKeys = new Set();
let totalSentences = 0, totalWords = 0, totalSandhis = 0, totalSamasas = 0, totalGloss = 0, totalIllus = 0;
for (let lid = 1; lid <= 35; lid++) {
  const L = lessons[lid];
  if (!L) { errors.push(`Missing Lesson ${lid}`); continue; }
  if (!L.title || !L.title.dev || !L.title.en || !L.title.hi || !L.title.kn) {
    errors.push(`Lesson ${lid}: incomplete quad-script title`);
  }
  if (L.illustration) {
    if (!fs.existsSync(root + '/' + L.illustration)) {
      errors.push(`Lesson ${lid}: missing illustration ${L.illustration}`);
    } else {
      totalIllus++;
    }
  }
  if (!Array.isArray(L.sentences) || L.sentences.length === 0) {
    errors.push(`Lesson ${lid}: no sentences`);
  }
  for (const s of (L.sentences || [])) {
    totalSentences++;
    if (s.key) sentenceKeys.add(s.key);
    if (!s.key || !s.dev || !s.iast || !s.padaccheda || !s.anvaya) {
      errors.push(`Lesson ${lid} sentence ${s.key}: missing core fields`);
    }
    for (const lang of ['en', 'dev', 'hi', 'kn']) {
      if (!s.literal_meaning || !s.literal_meaning[lang]) {
        errors.push(`Sentence ${s.key}: missing literal_meaning.${lang}`);
      }
    }
    for (const w of (s.words || [])) {
      totalWords++;
      if (!['subanta', 'tinganta', 'avyaya'].includes(w.category)) {
        errors.push(`Sentence ${s.key} word ${w.dev}: invalid category ${w.category}`);
      }
      for (const lang of ['en', 'dev', 'hi', 'kn']) {
        if (!w.artha || !w.artha[lang]) {
          errors.push(`Sentence ${s.key} word ${w.dev}: missing artha.${lang}`);
        }
      }
      if (w.category === 'subanta' && (!w.vibhakti || !w.vacana)) {
        errors.push(`Sentence ${s.key} subanta ${w.dev}: missing vibhakti or vacana`);
      }
      if (w.category === 'tinganta' && (!w.lakara || !w.purusha || !w.vacana)) {
        errors.push(`Sentence ${s.key} tinganta ${w.dev}: missing lakara/purusha/vacana`);
      }
    }
    totalSandhis += (s.sandhis || []).length;
    totalSamasas += (s.samasas || []).length;
  }
  totalGloss += (L.glossary || []).length;
}
if (typeof ctx.buildWordChartHtml !== 'function') errors.push('word_charts.js failed to register buildWordChartHtml');
if (typeof ctx.renderLearn !== 'function') errors.push('learn_grammar.js failed to register renderLearn');
if (typeof ctx.renderAmarakoshaPage !== 'function') errors.push('amarakosha_page.js failed to register renderAmarakoshaPage');
if (typeof ctx.buildLesson16PurvarupaHtml !== 'function') errors.push('amarakosha_page.js failed to register buildLesson16PurvarupaHtml');
if (typeof ctx.buildLesson16UpasargaHtml !== 'function') errors.push('amarakosha_page.js failed to register buildLesson16UpasargaHtml');
if (!Array.isArray(ctx.GRAMMAR_TERMS) || ctx.GRAMMAR_TERMS.length < 35) {
  errors.push('grammar_terms.js missing or too few GRAMMAR_TERMS');
}
if (typeof ctx.resolveGrammarTermId !== 'function') errors.push('grammar_terms.js failed to register resolveGrammarTermId');
const termById = ctx.GRAMMAR_TERMS_BY_ID || {};
for (const t of (ctx.GRAMMAR_TERMS || [])) {
  for (const field of ['title', 'etymology', 'plain', 'howToSpot']) {
    for (const lang of ['en', 'dev', 'hi', 'kn']) {
      if (!t[field] || !t[field][lang]) errors.push(`Term ${t.id}: missing ${field}.${lang}`);
    }
  }
  for (const r of (t.related || [])) {
    if (!termById[r]) errors.push(`Term ${t.id}: invalid related term ${r}`);
  }
  for (const ex of (t.examples || [])) {
    if (!sentenceKeys.has(ex.key)) errors.push(`Term ${t.id}: invalid example key ${ex.key}`);
  }
}

console.log(JSON.stringify({
  ok: errors.length === 0,
  lessonsAnalyzed: lids.length,
  illustrations: totalIllus,
  totalSentences,
  totalWords,
  totalSandhis,
  totalSamasas,
  totalGloss,
  grammarTerms: (ctx.GRAMMAR_TERMS || []).length,
  errorCount: errors.length,
  errors: errors.slice(0, 40),
}, null, 2));
if (errors.length) process.exit(1);
"""


def main() -> None:
    res = subprocess.run(
        ["node", "-e", NODE_CHECK, ROOT, json.dumps(JS_FILES)],
        capture_output=True,
        text=True,
    )
    print(res.stdout)
    if res.returncode != 0:
        print(res.stderr, file=sys.stderr)
        sys.exit(res.returncode)

    for fname, must_be_zero_net in [
        ("viewer.html", False),
        ("Samskrita_Prathamadarsa_Offline.html", True),
    ]:
        fpath = os.path.join(ROOT, fname)
        if not os.path.isfile(fpath):
            print(f"ERROR: {fname} not found — run python3 build-bundle.py", file=sys.stderr)
            sys.exit(1)
        with open(fpath, "r", encoding="utf-8") as f:
            vtxt = f.read()
        for rel in JS_FILES:
            if f"<!-- inlined: {rel} -->" not in vtxt:
                print(f"ERROR: {rel} not inlined in {fname}", file=sys.stderr)
                sys.exit(1)
        if must_be_zero_net:
            vtxt_no_svg_ns = vtxt.replace("http://www.w3.org/2000/svg", "")
            for forbidden in ["fonts.googleapis.com", "fonts.gstatic.com", "http://", "https://"]:
                if forbidden in vtxt_no_svg_ns:
                    print(f"ERROR: {fname} still contains external URL marker: {forbidden}", file=sys.stderr)
                    sys.exit(1)
            if "window.__OFFLINE_STANDALONE__ = true;" not in vtxt:
                print(f"ERROR: {fname} missing __OFFLINE_STANDALONE__ flag", file=sys.stderr)
                sys.exit(1)
        print(f"Bundle check OK: {fname} ({len(vtxt):,} bytes) includes all {len(JS_FILES)} modules" + (" [zero external URLs]" if must_be_zero_net else "") + ".")


if __name__ == "__main__":
    main()
