#!/usr/bin/env python3
"""build-bundle.py — Compiles viewer-src.html into 6 editions:
  1. viewer.html                                           (Prathamādarśa Only — Online)
  2. Samskrita_Prathamadarsa_Offline.html                  (Prathamādarśa Only — 100% Offline Single HTML)
  3. baladarsa.html                                        (Bālādarśa Only — Online)
  4. Samskrita_Baladarsa_Offline.html                      (Bālādarśa Only — 100% Offline Single HTML)
  5. combined.html                                         (Combined Both Books — Online)
  6. Samskrita_Baladarsa_Prathamadarsa_Combined_Offline.html (Combined Both Books — 100% Offline Single HTML)
"""
import base64
import os
import re

ROOT = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(ROOT, "viewer-src.html")

SCRIPT_RE = re.compile(r'<script\s+src="([^"]+)"></script>')
IMG_RE = re.compile(r"""(['"])((?:baladarsa_)?assets/lesson_\d+\.png)\1""")
EXT_FONTS_RE = re.compile(
    r"<!-- EXTERNAL_FONTS_START -->.*?<!-- EXTERNAL_FONTS_END -->\s*",
    re.DOTALL,
)
TITLE_RE = re.compile(r"<title>.*?</title>", re.DOTALL)

PRATHAMADARSA_SCRIPTS = (
    ["data/syllabus.js"]
    + [f"data/lesson_{i:02d}.js" for i in range(1, 36)]
)
BALADARSA_SCRIPTS = (
    ["baladarsa_data/syllabus.js"]
    + [f"baladarsa_data/lesson_{i:02d}.js" for i in range(1, 31)]
)

EDITIONS = [
    {
        "name": "Prathamādarśa Only (35 Lessons)",
        "online_out": "viewer.html",
        "offline_out": "Samskrita_Prathamadarsa_Offline.html",
        "title": "Saṁskṛta Prathamādarśa · Vyākaraṇa",
        "default_book": "prathamadarsa",
        "data_scripts": PRATHAMADARSA_SCRIPTS,
    },
    {
        "name": "Bālādarśa Only (30 Lessons)",
        "online_out": "baladarsa.html",
        "offline_out": "Samskrita_Baladarsa_Offline.html",
        "title": "Saṁskṛta Bālādarśa · Infant Reader & Vyākaraṇa",
        "default_book": "baladarsa",
        "data_scripts": BALADARSA_SCRIPTS,
    },
    {
        "name": "Combined: Bālādarśa + Prathamādarśa (65 Lessons)",
        "online_out": "combined.html",
        "offline_out": "Samskrita_Baladarsa_Prathamadarsa_Combined_Offline.html",
        "title": "Saṁskṛta Bālādarśa & Prathamādarśa · Combined Vyākaraṇa",
        "default_book": "baladarsa",
        "data_scripts": BALADARSA_SCRIPTS + PRATHAMADARSA_SCRIPTS,
    },
]


def inline_assets(text: str) -> str:
    def img_repl(match: re.Match) -> str:
        quote = match.group(1)
        rel = match.group(2)
        path = os.path.join(ROOT, rel)
        if not os.path.isfile(path):
            return match.group(0)
        with open(path, "rb") as f:
            b64 = base64.b64encode(f.read()).decode("ascii")
        return f"{quote}data:image/png;base64,{b64}{quote}"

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
        '<div id="gt-modal-root"></div>',
        '<div id="gt-modal-root"></div>\n<script>window.__OFFLINE_STANDALONE__ = true;</script>',
        1,
    )
    return offline


def build_edition(src_html: str, ed: dict) -> None:
    if "<!-- BOOK_DATA_SCRIPTS -->" not in src_html:
        raise RuntimeError("Missing <!-- BOOK_DATA_SCRIPTS --> placeholder in viewer-src.html")
    tags = "\n".join(f'<script src="{rel}"></script>' for rel in ed["data_scripts"])
    tags += f'\n<script>window.__DEFAULT_BOOK__ = "{ed["default_book"]}";</script>'
    html = src_html.replace("<!-- BOOK_DATA_SCRIPTS -->", tags, 1)
    html = TITLE_RE.sub(f'<title>{ed["title"]}</title>', html, count=1)

    bundled = inline_scripts(html)
    online_path = os.path.join(ROOT, ed["online_out"])
    with open(online_path, "w", encoding="utf-8") as f:
        f.write(bundled)
    print(f"Built {ed['online_out']} ({len(bundled):,} bytes) — {ed['name']} [Online]")

    offline = make_offline_standalone(bundled)
    offline_path = os.path.join(ROOT, ed["offline_out"])
    with open(offline_path, "w", encoding="utf-8") as f:
        f.write(offline)
    print(f"Built {ed['offline_out']} ({len(offline):,} bytes) — {ed['name']} [100% Offline Single HTML]")


def main() -> None:
    with open(SRC, "r", encoding="utf-8") as f:
        src_html = f.read()
    for ed in EDITIONS:
        build_edition(src_html, ed)


if __name__ == "__main__":
    main()
