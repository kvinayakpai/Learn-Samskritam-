#!/usr/bin/env python3
"""verify.py — Automated integrity & JS validation for Saṁskṛta Prathamādarśa Vyākaraṇa."""
import json
import os
import subprocess
import sys

ROOT = os.path.dirname(os.path.abspath(__file__))

JS_FILES = [
    "data/syllabus.js",
    "data/lesson_01.js",
    "data/lesson_02.js",
    "data/lesson_03.js",
    "data/lesson_04.js",
    "data/lesson_05.js",
    "word_charts.js",
    "learn_grammar.js",
]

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
if (lids.length < 5) errors.push('Expected at least 5 analyzed lessons, got ' + lids.length);

let totalSentences = 0, totalWords = 0, totalSandhis = 0, totalSamasas = 0, totalGloss = 0;
for (const lid of lids) {
  const L = lessons[lid];
  if (!L.title || !L.title.dev || !L.title.en || !L.title.hi || !L.title.kn) {
    errors.push(`Lesson ${lid}: incomplete quad-script title`);
  }
  if (L.illustration && !fs.existsSync(root + '/' + L.illustration)) {
    errors.push(`Lesson ${lid}: missing illustration ${L.illustration}`);
  }
  for (const s of (L.sentences || [])) {
    totalSentences++;
    if (!s.key || !s.dev || !s.iast || !s.padaccheda || !s.anvaya) {
      errors.push(`Sentence ${s.key}: missing core fields`);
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

console.log(JSON.stringify({
  ok: errors.length === 0,
  lessonsAnalyzed: lids.length,
  totalSentences,
  totalWords,
  totalSandhis,
  totalSamasas,
  totalGloss,
  errors,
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

    viewer = os.path.join(ROOT, "viewer.html")
    if not os.path.isfile(viewer):
        print("ERROR: viewer.html not found — run python3 build-bundle.py", file=sys.stderr)
        sys.exit(1)
    with open(viewer, "r", encoding="utf-8") as f:
        vtxt = f.read()
    for rel in JS_FILES:
        if f"<!-- inlined: {rel} -->" not in vtxt:
            print(f"ERROR: {rel} not inlined in viewer.html", file=sys.stderr)
            sys.exit(1)
    print(f"Bundle check OK: viewer.html ({len(vtxt):,} bytes) includes all {len(JS_FILES)} modules.")


if __name__ == "__main__":
    main()
