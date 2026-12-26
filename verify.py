#!/usr/bin/env python3
"""verify.py — Automated integrity & JS validation for all 65 lessons
(30 Bālādarśa + 35 Prathamādarśa) and all 6 HTML bundles (3 online + 3 zero-internet offline)."""
import json
import os
import subprocess
import sys

ROOT = os.path.dirname(os.path.abspath(__file__))

PRATH_JS = ["data/syllabus.js"] + [f"data/lesson_{i:02d}.js" for i in range(1, 36)]
BALA_JS = ["baladarsa_data/syllabus.js"] + [f"baladarsa_data/lesson_{i:02d}.js" for i in range(1, 31)]
SHARED_JS = ["grammar_terms.js", "word_charts.js", "learn_grammar.js", "amarakosha_page.js"]
ALL_JS = BALA_JS + PRATH_JS + SHARED_JS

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

function checkBook(name, expectedCount, syllabus, lessons, allowedCats) {
  if (!Array.isArray(syllabus) || syllabus.length !== expectedCount) {
    errors.push(`${name}: expected ${expectedCount} syllabus lessons, got ${(syllabus || []).length}`);
  }
  const lids = Object.keys(lessons || {}).map(Number).sort((a,b) => a - b);
  if (lids.length !== expectedCount) errors.push(`${name}: expected ${expectedCount} analyzed lessons, got ${lids.length}`);
  const keys = new Set();
  let totalSentences = 0, totalWords = 0, totalSandhis = 0, totalSamasas = 0, totalGloss = 0, totalIllus = 0;
  for (let lid = 1; lid <= expectedCount; lid++) {
    const L = (lessons || {})[lid];
    if (!L) { errors.push(`${name}: Missing Lesson ${lid}`); continue; }
    if (!L.title || !L.title.dev || !L.title.en || !L.title.hi || !L.title.kn) {
      errors.push(`${name} L${lid}: incomplete quad-script title`);
    }
    if (L.illustration) {
      if (!fs.existsSync(root + '/' + L.illustration)) {
        errors.push(`${name} L${lid}: missing illustration ${L.illustration}`);
      } else {
        totalIllus++;
      }
    }
    if (!Array.isArray(L.sentences) || L.sentences.length === 0) {
      errors.push(`${name} L${lid}: no sentences`);
    }
    for (const s of (L.sentences || [])) {
      totalSentences++;
      if (s.key) keys.add(s.key);
      if (!s.key || !s.dev || !s.iast || !s.padaccheda || !s.anvaya) {
        errors.push(`${name} L${lid} sentence ${s.key}: missing core fields`);
      }
      for (const lang of ['en', 'dev', 'hi', 'kn']) {
        if (!s.literal_meaning || !s.literal_meaning[lang]) {
          errors.push(`${name} sentence ${s.key}: missing literal_meaning.${lang}`);
        }
      }
      for (const w of (s.words || [])) {
        totalWords++;
        if (!allowedCats.includes(w.category)) {
          errors.push(`${name} ${s.key} word ${w.dev}: invalid category ${w.category}`);
        }
        for (const lang of ['en', 'dev', 'hi', 'kn']) {
          if (!w.artha || !w.artha[lang]) {
            errors.push(`${name} ${s.key} word ${w.dev}: missing artha.${lang}`);
          }
        }
        if (w.category === 'subanta' && (!w.vibhakti || !w.vacana)) {
          errors.push(`${name} ${s.key} subanta ${w.dev}: missing vibhakti or vacana`);
        }
        if (w.category === 'tinganta' && (!w.lakara || !w.purusha || !w.vacana)) {
          errors.push(`${name} ${s.key} tinganta ${w.dev}: missing lakara/purusha/vacana`);
        }
      }
      totalSandhis += (s.sandhis || []).length;
      totalSamasas += (s.samasas || []).length;
    }
    totalGloss += (L.glossary || []).length;
  }
  return { keys, lessonsAnalyzed: lids.length, illustrations: totalIllus, totalSentences, totalWords, totalSandhis, totalSamasas, totalGloss };
}

const balaStats = checkBook('Bālādarśa', 30, ctx.BALADARSA_SYLLABUS, ctx.BALADARSA_LESSONS, ['subanta', 'tinganta', 'avyaya', 'krdanta']);
const prathStats = checkBook('Prathamādarśa', 35, ctx.PRATHAMADARSA_SYLLABUS, ctx.PRATHAMADARSA_LESSONS, ['subanta', 'tinganta', 'avyaya']);

if (typeof ctx.buildWordChartHtml !== 'function') errors.push('word_charts.js failed to register buildWordChartHtml');
if (typeof ctx.renderLearn !== 'function') errors.push('learn_grammar.js failed to register renderLearn');
if (typeof ctx.renderAmarakoshaPage !== 'function') errors.push('amarakosha_page.js failed to register renderAmarakoshaPage');
if (typeof ctx.resetBookCaches !== 'function') errors.push('amarakosha_page.js failed to register resetBookCaches');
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
    if (!prathStats.keys.has(ex.key)) errors.push(`Term ${t.id}: invalid example key ${ex.key}`);
  }
}

console.log(JSON.stringify({
  ok: errors.length === 0,
  baladarsa: Object.assign({}, balaStats, { keys: undefined }),
  prathamadarsa: Object.assign({}, prathStats, { keys: undefined }),
  totalLessons: balaStats.lessonsAnalyzed + prathStats.lessonsAnalyzed,
  grammarTerms: (ctx.GRAMMAR_TERMS || []).length,
  errorCount: errors.length,
  errors: errors.slice(0, 40),
}, null, 2));
if (errors.length) process.exit(1);
"""

BUNDLES = [
    ("viewer.html", PRATH_JS + SHARED_JS, False, 27),
    ("Samskrita_Prathamadarsa_Offline.html", PRATH_JS + SHARED_JS, True, 27),
    ("baladarsa.html", BALA_JS + SHARED_JS, False, 29),
    ("Samskrita_Baladarsa_Offline.html", BALA_JS + SHARED_JS, True, 29),
    ("combined.html", ALL_JS, False, 56),
    ("Samskrita_Baladarsa_Prathamadarsa_Combined_Offline.html", ALL_JS, True, 56),
]


def main() -> None:
    res = subprocess.run(
        ["node", "-e", NODE_CHECK, ROOT, json.dumps(ALL_JS)],
        capture_output=True,
        text=True,
    )
    print(res.stdout)
    if res.returncode != 0:
        print(res.stderr, file=sys.stderr)
        sys.exit(res.returncode)

    for fname, expected_js, must_be_zero_net, expected_imgs in BUNDLES:
        fpath = os.path.join(ROOT, fname)
        if not os.path.isfile(fpath):
            print(f"ERROR: {fname} not found — run python3 build-bundle.py", file=sys.stderr)
            sys.exit(1)
        with open(fpath, "r", encoding="utf-8") as f:
            vtxt = f.read()
        for rel in expected_js:
            if f"<!-- inlined: {rel} -->" not in vtxt:
                print(f"ERROR: {rel} not inlined in {fname}", file=sys.stderr)
                sys.exit(1)
        img_cnt = vtxt.count("data:image/png;base64,")
        if img_cnt != expected_imgs:
            print(f"ERROR: {fname} expected {expected_imgs} base64 PNGs, found {img_cnt}", file=sys.stderr)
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
        print(
            f"Bundle check OK: {fname} ({len(vtxt):,} bytes) — "
            f"{len(expected_js)} modules, {img_cnt} woodcuts"
            + (" [zero external URLs]" if must_be_zero_net else "")
            + "."
        )


if __name__ == "__main__":
    main()
