"""Pick one accent colour per report from its cover slide.

Writes tools/report/accents.json as {slug: [light_theme_hex, dark_theme_hex]}.
A report whose cover has no clear colour (a white document page) gets no entry
and keeps the site's brown. Edit the JSON by hand to override a colour.

Run:  python tools/accent-colors.py
"""
import colorsys, glob, io, json, os, re
from PIL import Image

SITE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(SITE, "tools", "report", "accents.json")


def hexc(h, s, l):
    r, g, b = colorsys.hls_to_rgb(h, l, s)
    return "#%02x%02x%02x" % (round(r * 255), round(g * 255), round(b * 255))


def accent(path):
    im = Image.open(path).convert("RGB").resize((96, 54))
    bins = [0.0] * 36
    sat = [0.0] * 36
    raw = im.tobytes()
    px = [(raw[i], raw[i + 1], raw[i + 2]) for i in range(0, len(raw), 3)]
    coloured = 0
    for r, g, b in px:
        h, s, v = colorsys.rgb_to_hsv(r / 255, g / 255, b / 255)
        if s < 0.3 or v < 0.16:
            continue
        coloured += 1
        k = int(h * 36) % 36
        bins[k] += s
        sat[k] += s * s
    if coloured < 0.05 * len(px):  # under 5% of the cover carries colour
        return None
    # the strongest hue, read with its two neighbours so a colour that straddles a bin is not split
    k = max(range(36), key=lambda i: bins[i - 1] + bins[i] + bins[(i + 1) % 36])
    w = [bins[k - 1], bins[k], bins[(k + 1) % 36]]
    hue = ((k - 1) * w[0] + k * w[1] + (k + 1) * w[2]) / sum(w) / 36 + 1 / 72
    # held to one muted strength and depth, so every accent sits beside the site's brown
    s = min(0.46, max(0.34, (sat[k - 1] + sat[k] + sat[(k + 1) % 36]) / sum(w)))
    return [hexc(hue % 1, s, 0.34), hexc(hue % 1, min(s, 0.4), 0.72)]


def main():
    out = {}
    for page in sorted(glob.glob(os.path.join(SITE, "*", "index.html"))):
        slug = os.path.basename(os.path.dirname(page))
        html = io.open(page, encoding="utf-8").read()
        m = re.search(r'id="slide-data"[^>]*>\[\["([^"]+)"', html)
        if not m:
            continue
        cover = os.path.normpath(os.path.join(os.path.dirname(page), m.group(1)))
        a = accent(cover) if os.path.exists(cover) else None
        print("%-46s %s" % (slug, a or "site brown"))
        if a:
            out[slug] = a
    json.dump(out, io.open(OUT, "w", encoding="utf-8"), indent=1)
    print("wrote", OUT, len(out))


if __name__ == "__main__":
    main()
