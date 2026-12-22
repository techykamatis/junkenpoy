#!/usr/bin/env python3
"""Generate the deployed site (index.html + assets/site/) from src/bundle.html.

The bundle is one 9.5 MB file: photos, fonts and scripts as base64, plus the
Babel compiler, all of which a phone had to download, unpack and compile before
showing anything. This writes the same site as ordinary files instead:

  * JSX is compiled here (by the bundle's own Babel), not on the phone
  * photos and logos become WebP files, at their original pixel size
  * fonts become separate files, so only the alphabets in use are downloaded
  * lucide is cut down to the icons the site uses

    python3 tools/build.py          # needs Pillow and node
"""
import hashlib
import io
import json
import re
import shutil
import subprocess
import tempfile
from pathlib import Path

from PIL import Image

import bundle

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "assets" / "site"
UUID = r"[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}"


def one(pattern: str, text: str) -> str:
    hits = re.findall(pattern, text, re.S)
    if len(hits) != 1:
        raise SystemExit(f"expected exactly one match for {pattern!r}, got {len(hits)}")
    return hits[0]


def main() -> None:
    src, _, man = bundle.load()
    page = json.loads(one(r'<script type="__bundler/template">(.*?)</script>', src))
    resources = json.loads(one(r'<script type="__bundler/ext_resources">(.*?)</script>', src))
    names = {r["uuid"]: r["id"] for r in resources}

    if OUT.exists():
        shutil.rmtree(OUT)
    OUT.mkdir(parents=True)

    def write(stem: str, ext: str, data: bytes) -> str:
        name = f"{stem}.{hashlib.sha256(data).hexdigest()[:8]}.{ext}"
        (OUT / name).write_bytes(data)
        return f"/assets/site/{name}"

    # ---- scripts: every <script src> plus the inline mount script, in page order
    tags = re.findall(rf'<script(?: type="text/babel")?(?: src="{UUID}")(?: crossorigin="")?></script>', page)
    parts = []
    for tag in tags:
        uid = re.search(UUID, tag).group(0)
        parts.append({"jsx": "text/babel" in tag, "code": bundle.decode(man[uid]).decode("utf-8")})
        page = page.replace(tag + "\n", "").replace(tag, "")
    mount = one(r'<script type="text/babel">(.*?)</script>', page)
    page = page.replace(f'<script type="text/babel">{mount}</script>', "@@APP@@")
    parts.append({"jsx": True, "code": mount})
    with tempfile.TemporaryDirectory() as tmp:
        (Path(tmp) / "parts.json").write_text(json.dumps(parts), encoding="utf-8")
        app = subprocess.run(["node", str(ROOT / "tools" / "compile.js"), f"{tmp}/parts.json"],
                             check=True, capture_output=True).stdout
    app_url = write("app", "js", app)

    # ---- images and fonts
    urls = {}
    for uid, entry in man.items():
        if entry["mime"].startswith("image/"):
            img = Image.open(io.BytesIO(bundle.decode(entry)))
            buf = io.BytesIO()
            img.save(buf, "WEBP", quality=90 if img.mode == "RGBA" else 78, method=6)
            urls[uid] = write(names.get(uid, uid[:8]), "webp", buf.getvalue())
        elif entry["mime"].startswith("font/"):
            urls[uid] = write(f"font-{uid[:8]}", "woff2", bundle.decode(entry))
    # Phones show the middle of the hero photo (object-fit: cover, centred), at most 1.0
    # wide to 1 high below 430px, so they get a crop without the sides they never show.
    hero = next(r["uuid"] for r in resources if r["id"] == "heroTruckMtn")
    img = Image.open(io.BytesIO(bundle.decode(man[hero])))
    side = (img.width - 1080) // 2
    buf = io.BytesIO()
    img.crop((side, 0, img.width - side, img.height)).save(buf, "WEBP", quality=72, method=6)
    hero_phone = write("heroTruckMtn-phone", "webp", buf.getvalue())
    phone = "(max-width:430px)"

    font = {}
    for face in re.findall(r"@font-face\s*{.*?}", page, re.S):
        if "U+0000-00FF" in face and "italic" not in face:
            key = (re.search(r"font-family:\s*'([^']+)'", face)[1], re.search(r"font-weight:\s*(\d+)", face)[1])
            font[key] = urls[re.search(UUID, face)[0]]
    page = re.sub(UUID, lambda m: urls[m.group(0)], page)

    # ---- head: preload what the first screen needs; share tags from the shell,
    # which is what link previews have always read
    res = {r["id"]: urls[r["uuid"]] for r in resources}
    preload = "\n".join(
        [f'<link rel="preload" as="image" href="{res["logoTitle"]}" fetchpriority="high">',
         f'<link rel="preload" as="image" href="{hero_phone}" media="{phone}" fetchpriority="high">',
         f'<link rel="preload" as="image" href="{res["heroTruckMtn"]}" media="not all and {phone}" fetchpriority="high">',
         f'<link rel="preload" as="script" href="{app_url}">']
        + [f'<link rel="preload" as="font" type="font/woff2" href="{font[k]}" crossorigin>'
           for k in (("Titan One", "400"), ("Poppins", "400"))])
    page = re.sub(r'(<meta name="viewport"[^>]*>)', lambda m: m.group(1) + "\n" + preload, page, count=1)
    shell_head = src[:src.index("</head>")]
    social = re.compile(r'<meta (?:property="og:|name="twitter:)[^>]*>\n?')
    page = social.sub("", page)
    page = page.replace("</title>", "</title>\n" + "".join(
        m.group(0).rstrip() + "\n" for m in social.finditer(shell_head)).rstrip(), 1)

    # ---- body: plain-HTML copy for crawlers that don't run scripts. It sits under
    # the splash and React replaces it on mount, as the old loader did. It takes
    # the place of the template's <noscript> copy, so the text isn't there twice.
    static = one(r'(<main id="jep-static">.*?</main>)', src)
    strip = one(r'(<div id="jep-wiki-strip".*?</div>)', src)
    wiki_link = one(r"(<script>\s*\(function\(\)\{var n=0;function place\(\).*?</script>)", src)  # footer's Service Wiki link
    page = page.replace('<div id="root"></div>', f'<div id="root">\n{static}\n{strip}\n</div>', 1)
    page = re.sub(r"<noscript>.*?</noscript>", "<noscript><style>#jep-splash{display:none!important}</style></noscript>",
                  page, count=1, flags=re.S)
    page = re.sub(r'<template id="__bundler_thumbnail">.*?</template>\n?', "", page, flags=re.S)
    page = page.replace("@@APP@@", "<script>window.__resources = " + json.dumps(res, separators=(",", ":"))
                        + f';if(matchMedia("{phone}").matches)__resources.heroTruckMtn="{hero_phone}";</script>\n'
                        + f'<script src="{app_url}"></script>\n{wiki_link}', 1)
    page = page.replace("<!DOCTYPE html>", "<!DOCTYPE html>\n<!-- Generated by tools/build.py from src/bundle.html. Don't edit by hand. -->", 1)
    (ROOT / "index.html").write_text(page, encoding="utf-8")
    print(f"index.html {len(page) // 1024} KB, app {len(app) // 1024} KB, "
          f"assets/site {sum(f.stat().st_size for f in OUT.iterdir()) // 1024} KB in {len(list(OUT.iterdir()))} files")


if __name__ == "__main__":
    main()
