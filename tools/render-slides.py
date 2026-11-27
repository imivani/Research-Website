"""Render sharp slide images from each report's PDF.

The old slide images for a few decks are 500 to 750px wide and look soft on large or high-density screens.
For those decks the PDF has the same slides in the same order (checked by image comparison), so this
renders slide n from PDF page n at 1920px wide into assets/slides/<slug>/<nn>.webp.
build-reports.py uses a file from there when it exists and falls back to the old image otherwise.

Run:  python tools/render-slides.py
"""
import io, os, sys
import fitz  # PyMuPDF
from PIL import Image

SITE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
WIDTH = 1920
# slug: (pdf, number of leading slides that match PDF pages one to one)
DECKS = {
    "sde": ("assets/docs/download-pdf-da96a8edad.pdf", 58),
    "rogers": ("assets/docs/download-pdf-423006151b.pdf", 29),
    "hydroone": ("assets/docs/download-pdf-ac7c1e35ef.pdf", 10),
}
only = sys.argv[1:]
for slug, (pdf, n) in DECKS.items():
    if only and slug not in only:
        continue
    out = os.path.join(SITE, "assets", "slides", slug)
    os.makedirs(out, exist_ok=True)
    doc = fitz.open(os.path.join(SITE, pdf))
    total = 0
    for i in range(n):
        page = doc[i]
        z = WIDTH / page.rect.width
        pix = page.get_pixmap(matrix=fitz.Matrix(z, z), alpha=False)
        im = Image.open(io.BytesIO(pix.tobytes("png"))).convert("RGB")
        fp = os.path.join(out, f"{i + 1:02}.webp")
        im.save(fp, "WEBP", quality=82, method=6)
        total += os.path.getsize(fp)
    print(f"{slug:10} {n} slides  {total / 1e6:.1f} MB")
