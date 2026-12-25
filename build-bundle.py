#!/usr/bin/env python3
"""build-bundle.py — Compiles viewer-src.html + data/* + word_charts.js + learn_grammar.js
+ base64-inlined woodcut illustrations into a single self-contained offline viewer.html.
"""
import base64
import os
import re

ROOT = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(ROOT, "viewer-src.html")
OUT = os.path.join(ROOT, "viewer.html")
OUT_OFFLINE = os.path.join(ROOT, "Samskrita_Prathamadarsa_Offline.html")

SCRIPT_RE = re.compile(r'<script\s+src="([^"]+)"></script>')
IMG_RE = re.compile(r"'(assets/lesson_\d+\.png)'")
EXT_FONTS_RE = re.compile(
    r"<!-- EXTERNAL_FONTS_START -->.*?<!-- EXTERNAL_FONTS_END -->\s*",
    re.DOTALL,
)


def inline_assets(text: str) -> str:
    def img_repl(match: re.Match) -> str:
        rel = match.group(1)
        path = os.path.join(ROOT, rel)
        if not os.path.isfile(path):
            return match.group(0)
        with open(path, "rb") as f:
            b64 = base64.b64encode(f.read()).decode("ascii")
        return f"'data:image/png;base64,{b64}'"

    return IMG_RE.sub(img_repl, text)


def inline_scripts(html: str) -> str:
    def repl(match: re.Match) -> str:
        rel = match.group(1)
        path = os.path.join(ROOT, rel)
        if not os.path.isfile(path):
            raise FileNotFoundError(f"Missing script referenced in viewer-src.html: {rel}")
        with open(path, "r", encoding="utf-8") as f:
            code = f.read()
        code = inline_assets(code)
        code = code.replace("</script>", "<\\/script>")
        return f"<!-- inlined: {rel} -->\n<script>\n{code}\n</script>"

    return SCRIPT_RE.sub(repl, html)


def make_offline_standalone(bundled_html: str) -> str:
    offline = EXT_FONTS_RE.sub(
        "<!-- Zero-Internet Standalone Edition: no external fonts or network requests -->\n",
        bundled_html,
    )
    offline = offline.replace(
        "<div id=\"gt-modal-root\"></div>",
        "<div id=\"gt-modal-root\"></div>\n<script>window.__OFFLINE_STANDALONE__ = true;</script>",
        1,
    )
    return offline


def main() -> None:
    with open(SRC, "r", encoding="utf-8") as f:
        src_html = f.read()
    bundled = inline_scripts(src_html)
    with open(OUT, "w", encoding="utf-8") as f:
        f.write(bundled)
    print(f"Built {OUT} ({len(bundled):,} bytes) with inlined scripts & woodcut illustrations")

    offline = make_offline_standalone(bundled)
    with open(OUT_OFFLINE, "w", encoding="utf-8") as f:
        f.write(offline)
    print(f"Built {OUT_OFFLINE} ({len(offline):,} bytes) — 100% offline standalone single HTML")


if __name__ == "__main__":
    main()
