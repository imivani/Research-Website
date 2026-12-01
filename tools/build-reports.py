"""Build every report page in the new design.

Reads the landing page (index.html) for the shared header, footer, report list and header script,
reads each report's old page for its words and gallery, and writes:
  assets/report/fonts.css   the Tiempos faces the landing page inlines
  assets/report/report.css  landing header, mega menu, sheet, blocks and footer, plus the report layout
  assets/report/report.js   landing header script plus the slide reel and viewer
  <slug>/index.html         one page per report

Run from anywhere:  python tools/build-reports.py
The old page content is kept in tools/report/source/<slug>.html the first time this runs,
so later runs read the original words, not the generated page.
"""
import hashlib, html, json, os, re, shutil, statistics, sys

try:
    from PIL import Image
except ImportError:
    sys.exit("needs Pillow: pip install pillow")

SITE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(SITE, "assets", "report")
SRC = os.path.join(os.path.dirname(os.path.abspath(__file__)), "report", "source")
os.makedirs(SRC, exist_ok=True)
LANDING = open(os.path.join(SITE, "index.html"), encoding="utf-8").read()
LOCAL = os.path.join(os.path.dirname(os.path.abspath(__file__)), "report")


def between(s, a, b, inclusive_a=True):
    i = s.index(a)
    j = s.index(b, i + len(a))
    return s[i if inclusive_a else i + len(a):j]


# ---------------------------------------------------------------- landing pieces
style = between(LANDING, "<style>", "</style>", inclusive_a=False)
fonts = "\n".join(re.findall(r"@font-face\{.*?\}", style, re.S))
css_parts = [
    between(style, ":root{", "/* ---------- hero"),
    between(style, "/* ---------- blocks ---------- */", "/* all reports + filter */"),
    between(style, "/* footer */", "/* motion */"),
]
# from the responsive blocks keep only rules for shared parts
KEEP = re.compile(r"^\s*(:root|body|\.hbar|\.sheet|\.brand|\.nav|\.nl|\.tools|\.menu-btn|\.mega|\.block|\.foot|\.gf)")
resp = []
for m in re.finditer(r"@media ([^{]+)\{\n(.*?)\n\}", between(style, "/* responsive */", "@media (prefers-reduced-motion:reduce){\n  ::view"), re.S):
    rules = [ln for ln in m.group(2).split("\n") if KEEP.match(ln)]
    if rules:
        resp.append("@media " + m.group(1) + "{\n" + "\n".join(rules) + "\n}")
landing_css = "\n".join(css_parts) + "\n/* responsive, shared parts */\n" + "\n".join(resp) + "\n"

header = between(LANDING, '<header class="head"', '<nav class="sheet" id="sheet" aria-label="Menu"></nav>') + '<nav class="sheet" id="sheet" aria-label="Menu"></nav>'
footer = between(LANDING, '<footer class="block dark foot"', "</footer>") + "</footer>"
script = between(LANDING, "<script>\n(function(){", "</script>\n<span id=\"eof\" hidden></span>\n</body>", inclusive_a=False)
data_js = between(script, '  var BASE="";', "  /* ---------------- header: progress, theme")
head_js = between(script, "  /* ---------------- header: progress, theme", "  /* ---------------- hero carousel")
tail_js = re.search(r"  var MEGA_NAME=.*?\n", script).group(0) + script[script.index("  /* ---------------- smooth in-page travel"):script.rindex("})();")]

RAW = [dict(zip("g t p img d f x".split(), [html.unescape(v) for v in r]))
       for r in re.findall(r'\["(fin|er|fall|ac)","(.*?)","(.*?)","(.*?)","(.*?)","(.*?)","(.*?)"\]', data_js)]
assert len(RAW) >= 30, len(RAW)
MEGA_KEY = {"fin": "icbc", "fall": "icbc", "er": "er", "ac": "ac"}
EMPH = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "report", "emphasis.json"), encoding="utf-8"))
# one accent colour per report, picked from its cover by tools/accent-colors.py: {slug: [light, dark]}
_acc = os.path.join(os.path.dirname(os.path.abspath(__file__)), "report", "accents.json")
ACC = json.load(open(_acc, encoding="utf-8")) if os.path.exists(_acc) else {}
# a one page summary shown in its own section, for reports that have one (tools/report/onepagers.json)
ONEP = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "report", "onepagers.json"), encoding="utf-8"))
MEGA_NAME = dict(re.findall(r'(\w+):"([^"]+)"', re.search(r"var MEGA_NAME=\{(.*?)\}", script).group(1)))

# ---------------------------------------------------------------- shared files
data_js = data_js.replace('var BASE="";', 'var BASE="../";')
data_js = data_js.replace('return "assets/landing/"+r.img', 'return BASE+"assets/landing/"+r.img')
assert 'BASE+"assets/landing/"' in data_js
head_js = head_js.replace('href="#\'+m.go+\'" data-close', 'href="\'+BASE+\'index.html#\'+m.go+\'" data-close')
head_js = head_js.replace("'<a href=\"about/index.html\">About Me</a>'", "'<a href=\"'+BASE+'index.html\">Home</a><a href=\"'+BASE+'about/index.html\">About Me</a>'")
assert "'+BASE+'index.html#'+m.go" in head_js, "mega link patch"
assert "'+BASE+'about/index.html\">About Me" in head_js, "sheet patch"
gf_old = between(tail_js, '    document.getElementById("gf-coll").innerHTML', '    document.getElementById("gf-recent")')
tail_js = tail_js.replace(gf_old, '    document.getElementById("gf-coll").innerHTML=["fin","er","fall","ac"].map(function(g){\n      return \'<a href="\'+BASE+\'index.html#g-\'+g+\'">\'+esc(MEGA_NAME[g])+\'</a>\'}).join("");\n')
reel_js = open(os.path.join(LOCAL, "reel.js"), encoding="utf-8").read()
js = "(function(){\n" + data_js + head_js + tail_js + reel_js + "})();\n"
open(os.path.join(OUT, "fonts.css"), "w", encoding="utf-8", newline="\n").write(fonts + "\n")
open(os.path.join(OUT, "report.css"), "w", encoding="utf-8", newline="\n").write(
    "/* generated by tools/build-reports.py: shared parts copied from index.html, then the report layout */\n"
    + landing_css + open(os.path.join(LOCAL, "report.css"), encoding="utf-8").read())
open(os.path.join(OUT, "report.js"), "w", encoding="utf-8", newline="\n").write(js)

# ---------------------------------------------------------------- page shell
header_r = header
header_r = header_r.replace('<a class="brand" href="#top" aria-label="Ivan I., back to top">', '<a class="brand" href="../index.html" aria-label="Ivan I., home">')
header_r = header_r.replace('<a class="nl" href="#top" aria-current="page">Home</a>', '<a class="nl" href="../index.html">Home</a>')
header_r = header_r.replace('href="about/index.html"', 'href="../about/index.html"')
assert "#top" not in header_r and 'aria-current' not in header_r, "header patch"
footer_r = footer.replace('href="about/index.html"', 'href="../about/index.html"').replace('href="#all"', 'href="../index.html#all"')

E = html.escape
ARROW_L = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5m6-6-6 6 6 6"/></svg>'
ARROW_R = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>'
ARROW_DOWN = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14m-6-6 6 6 6-6"/></svg>'
ACLS = ' class="a"'
DOWN = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v13m-6-6 6 6 6-6M4 21h16"/></svg>'


def text(s):
    return html.unescape(re.sub(r"<[^>]+>", "", s)).strip()


def words(h):
    """Wrap each word in a span so the lead can light up word by word. Tags pass through untouched."""
    parts = re.split(r"(<[^>]+>)", h)
    n = sum(len(p.split()) for p in parts if not p.startswith("<"))
    out, k = [], [0]

    def w(m):
        k[0] += 1
        return f'<span class="w" style="--p:{(k[0] - 1) / max(1, n - 1):.3f}">{m.group(0)}</span>'
    for p in parts:
        out.append(p if p.startswith("<") else re.sub(r"\S+", w, p))
    return "".join(out)


ABBR = re.compile(r"\b(?:Corp|Inc|Ltd|Co|St|Mr|Ms|Dr|vs|No|approx|U\.S|e\.g|i\.e)$")


def standfirst(p):
    """Split the first sentence off the body. Returns (first, rest), or None when there is no clean split."""
    if "<" in p:
        return None
    for m in re.finditer(r"(?<=[a-z0-9%)\]])\.\s+(?=[A-Z])", p):
        head = p[:m.start()]
        if len(head) < 50 or ABBR.search(head):
            continue
        first, rest = p[:m.start() + 1], p[m.end():]
        if len(first) > 320 or len(rest) < 40:
            return None
        return first, rest
    return None


def parse(slug):
    keep = os.path.join(SRC, slug + ".html")
    if not os.path.exists(keep):
        shutil.copy(os.path.join(SITE, slug, "index.html"), keep)
    s = open(keep, encoding="utf-8").read()
    if "assets/report/report.css" in s:
        sys.exit(f"{keep} is a generated page, restore the original from git")
    d = {"title": text(re.search(r"<h1[^>]*>(.*?)</h1>", s, re.S).group(1))}
    meta = re.search(r'<div class="report-meta">(.*?)</div></div>', s, re.S)
    lines = re.findall(r'<div class="([^"]*)">(.*?)</div>', meta.group(1) + "</div>") if meta else []
    snap = dict((text(a), text(b)) for a, b in re.findall(r'<div class="report-snapshot-item">\s*<span>(.*?)</span>\s*<strong>(.*?)</strong>', s, re.S))
    d["ctx"] = next((text(v) for c, v in lines if "small" not in c), snap.get("Context", ""))
    d["date"] = next((text(v) for c, v in lines if "italic" in c), snap.get("Date", ""))
    d["extra"] = [text(v) for c, v in lines if "small" in c and "italic" not in c]
    ins = re.search(r'class="report-insight">.*?<p>(.*?)</p>', s, re.S)
    d["lead"] = ins.group(1).strip() if ins else ""
    copy = re.search(r'<div class="report-copy">(.*?)</div>', s, re.S)
    paras = []
    for p in re.findall(r"<p>(.*?)</p>", copy.group(1) if copy else "", re.S):
        p = re.sub(r'\s*<strong class="copy-passage">.*?</strong>\s*', " ", p, flags=re.S).strip()
        p = re.sub(r"\s{2,}", " ", p)
        if p:
            paras.append(p)
    d["paras"] = paras
    pdf = re.search(r'<a class="button" href="(\.\./assets/docs/[^"]+)">', s)
    d["pdf"] = pdf.group(1) if pdf else ""
    slides = []
    for k, (src, alt) in enumerate(re.findall(r'<figure class="slide-card">\s*<img src="([^"]+)" alt="([^"]*)"', s)):
        sharp = f"assets/slides/{slug}/{k + 1:02}.webp"  # made by tools/render-slides.py
        if os.path.exists(os.path.join(SITE, sharp)):
            src = "../" + sharp
        fp = os.path.normpath(os.path.join(SITE, slug, src))
        w, h = Image.open(fp).size
        slides.append({"src": src, "alt": html.unescape(alt), "w": w, "h": h})
    d["slides"] = slides
    return d


def page(r, d):
    n = len(d["slides"])
    ratio = statistics.median([x["w"] / x["h"] for x in d["slides"]]) if n else 16 / 9
    # the title steps down in size as it gets longer
    tsize = "" if len(d["title"]) <= 24 else " long" if len(d["title"]) <= 45 else " xl"
    # what the report was for, when, who with and how long, as labelled facts under the title
    facts = []
    if d["ctx"]:
        facts.append(("Context", E(d["ctx"]), ' class="a"'))
    # some pages carry their constraints or team on the date line, so every line is read the same way
    for k, x in enumerate(([d["date"]] if d["date"] else []) + d["extra"]):
        m = re.match(r"(Team Members|Constraints)\s*[-:]\s*(.*)", x)
        if m:
            facts.append(("Team" if m.group(1) == "Team Members" else "Constraints", E(m.group(2)), ""))
        elif k == 0 and d["date"]:
            facts.append(("Date", f'<span class="tnum">{E(x)}</span>', ""))
        else:
            facts.append(("Team" if x.count(",") >= 2 else "Details", E(x), ""))
    if n:
        unit = "page" if d["slides"][0]["h"] > d["slides"][0]["w"] else "slide"
        facts.append(("Length", f'<span class="tnum">{n}</span> {unit}{"" if n == 1 else "s"}', ""))
    facts_html = "".join(f'<div style="--n:{i}"><dt>{k}</dt><dd{c}>{v}</dd></div>' for i, (k, v, c) in enumerate(facts))
    acc = ACC.get(r["p"])
    acc_attr = f' class="has-acc" style="--acc:{acc[0]};--acc-d:{acc[1]}"' if acc else ""
    btn = f'<a class="btn" href="{E(d["pdf"])}">Download PDF{DOWN}</a>' if d["pdf"] else ""
    op = ONEP.get(r["p"])
    onep = ""
    if op:
        btn = f'<div class="btns">{btn}<a class="btn ghost" href="#one-pager">One Pager{ARROW_DOWN}</a></div>'
        w, h = Image.open(os.path.normpath(os.path.join(SITE, r["p"], op["img"]))).size
        of = "".join(f'<div><dt>{E(k)}</dt><dd{ACLS if a else ""}>{E(v)}</dd></div>' for k, v, a in op["facts"])
        onep = f'''
  <section class="block cream onep" id="one-pager" aria-label="One Pager">
    <div class="pi onep-in">
      <div class="onep-t rv">
        <p class="onep-k">One Pager</p>
        <h2>{E(op["title"])}</h2>
        <p class="onep-x">{E(op["x"])}</p>
        <dl class="onep-f tnum">{of}</dl>
        <a class="btn" href="{E(op["pdf"])}">Download One Pager{DOWN}</a>
      </div>
      <a class="onep-im rv" href="{E(op["pdf"])}" target="_blank" rel="noopener" aria-label="Open the One Pager as a PDF"><img src="{E(op["img"])}" alt="{E(op["alt"])}" width="{w}" height="{h}" loading="lazy" decoding="async"></a>
    </div>
  </section>
'''
    ps = list(d["paras"])
    sf = standfirst(ps[0]) if ps else None
    if sf:
        ps[0] = sf[1]
    paras = (f'<p class="sf">{sf[0]}</p>\n        ' if sf else "") + "\n        ".join(f"<p>{p}</p>" for p in ps)
    # key phrases get a highlighter stroke (tools/report/emphasis.json)
    for k, phrase in enumerate(EMPH.get(r["p"], [])):
        assert paras.count(phrase) >= 1, f'{r["p"]}: phrase not found: {phrase}'
        paras = paras.replace(phrase, f'<strong class="em" style="--k:{k}">{phrase}</strong>', 1)
    lead = f'<p class="lead rv">{words(d["lead"])}</p>' if d["lead"] else '<div></div>'
    slides_json = json.dumps([[x["src"], x["alt"], x["w"], x["h"]] for x in d["slides"]], ensure_ascii=False).replace("</", "<\\/")
    hdr = header_r.replace(f'data-mega="{MEGA_KEY[r["g"]]}" aria-expanded', f'data-mega="{MEGA_KEY[r["g"]]}" aria-current="true" aria-expanded')
    single = n == 1
    # the next report in landing-page order, so a reader can keep going
    nx = RAW[(RAW.index(r) + 1) % len(RAW)]
    nd = PARSED[nx["p"]]
    if nd["slides"]:  # its first slide, as a path from this page's folder (every report sits one level down)
        first = os.path.normpath(os.path.join(SITE, nx["p"], nd["slides"][0]["src"]))
        nimg = os.path.relpath(first, os.path.join(SITE, r["p"])).replace(os.sep, "/")
    else:
        nimg = f'../assets/landing/{nx["img"]}.webp'
    nxt = f'''
  <section class="block cream next" aria-label="Next Report">
    <a class="pi next-in" href="../{nx["p"]}/index.html">
      <div class="next-t rv">
        <p class="next-k">Next Report</p>
        <p class="next-h">{E(nx["t"])}</p>
        <p class="next-x">{E(MEGA_NAME[nx["g"]])}&ensp;/&ensp;<span class="tnum">{E(nx["d"])}</span></p>
        <span class="next-go">Read the Report{ARROW_R}</span>
      </div>
      <div class="next-im rv"><img src="{E(nimg)}" alt="" loading="lazy" decoding="async"></div>
    </a>
  </section>
'''
    deck = f'''
  <section class="block dark deck ld{' one' if single else ''}" style="--d:2;--r:{ratio:.4f}" id="slides" aria-label="Report Gallery">
    <div class="pi deck-h">
      <h2>Report Gallery</h2>
      <div class="ctl"{' hidden' if single else ''}>
        <span class="n tnum" id="reel-n"></span>
        <div class="arrows">
          <button class="sq" id="reel-prev" type="button" aria-label="Previous Slide">{ARROW_L}</button>
          <button class="sq" id="reel-next" type="button" aria-label="Next Slide">{ARROW_R}</button>
        </div>
      </div>
    </div>
    <div class="reel" id="reel" tabindex="0" aria-label="Slides"></div>
    <div class="pi"{' hidden' if single else ''}>
      <div class="segs" id="rsegs" aria-label="Jump to Slide"><div class="peek" id="peek"><img alt=""></div></div>
    </div>
  </section>''' if n else ""
    # every slide, two to a row (Büro work grid, Pentagram captions). short decks already show whole in the reel
    grid = f'''
  <section class="block dark allslides" aria-label="All Slides">
    <div class="pi">
      <div class="all-h rv"><h2>All Slides</h2><span class="tnum">{n} Slides</span></div>
      <div class="sgrid" id="sgrid"></div>
    </div>
  </section>
''' if n > 3 else ""
    # the first slide is fetched with the page, since the reel that shows it is built by script
    PRELOAD = f'<link rel="preload" as="image" href="{E(d["slides"][0]["src"])}" fetchpriority="high">' if n else ""
    return f'''<!doctype html>
<html lang="en" data-theme="light">
<head>
<script async data-id="101511922" src="//static.getclicky.com/js"></script>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="description" content="{E(r["x"])}">
<title>{E(d["title"])} - Ivan I.</title>
<link rel="icon" type="image/x-icon" href="/assets/favicon/favicon.ico?v=20260428">
<link rel="icon" type="image/png" sizes="32x32" href="/assets/favicon/favicon-32.png?v=20260428">
<link rel="icon" type="image/png" sizes="16x16" href="/assets/favicon/favicon-16.png?v=20260428">
<link rel="apple-touch-icon" sizes="180x180" href="/assets/favicon/favicon-180.png?v=20260428">
<link rel="manifest" href="/assets/favicon/site.webmanifest?v=20260428">
<meta name="theme-color" content="#8f5a39">
{PRELOAD}
<script>document.documentElement.classList.add("js");try{{var t=localStorage.getItem("portfolio-theme");if(t==="dark"||t==="light")document.documentElement.setAttribute("data-theme",t)}}catch(e){{}}try{{var n=performance.getEntriesByType("navigation")[0],h=document.documentElement,home=function(p){{return /^\/(index\.html)?$/.test(p)}};if(n&&n.type!=="reload"&&document.referrer&&new URL(document.referrer).origin===location.origin){{h.classList.add("hop");if(n.type==="back_forward"||(home(location.pathname)&&!home(new URL(document.referrer).pathname)))h.classList.add("vt-back");var v=JSON.parse(sessionStorage.getItem("vt")||"null");if(v&&v.to===location.pathname&&Date.now()-v.t<8000)h.classList.add(v.k==="panel"?"vt-panel":"vt-cover");setTimeout(function(){{h.classList.remove("vt-back","vt-cover","vt-panel")}},2200)}}}}catch(e){{}}</script>
<link rel="stylesheet" href="../assets/report/fonts.css?v={VER}">
<link rel="stylesheet" href="../assets/report/report.css?v={VER}">
<script src="../assets/report/report.js?v={VER}" defer blocking="render"></script>
</head>
<body>
{hdr}

<main id="top"{acc_attr}>
  <section class="block cream hero rh" aria-label="{E(d["title"])}">
    <div class="pi rh-in">
      <div class="rh-main">
        <a class="back ld" style="--d:0" href="../index.html#g-{r["g"]}">{ARROW_L}All Reports</a>
        <span class="rule ld" style="--d:1" aria-hidden="true"></span>
        <h1 class="ld{tsize}" style="--d:1">{E(d["title"])}</h1>
        <div class="row ld" style="--d:2">
          <p class="sum">{E(r["x"])}</p>
          {btn}
        </div>
        <dl class="facts ld" style="--d:3">{facts_html}</dl>
      </div>
    </div>
  </section>
{deck}

  <section class="block cream about" aria-label="About the Report">
    <div class="pi">
      {lead}
      <div class="body rv">
        {paras}
      </div>
    </div>
  </section>

{onep}{grid}{nxt}
  {footer_r}
</main>

<div class="lb" id="lb" role="dialog" aria-modal="true" aria-label="Slide Viewer" aria-hidden="true">
  <div class="lb-top"><span class="n tnum" id="lb-n"></span>
    <button class="sq x" id="lb-x" type="button" aria-label="Close"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>
  <div class="lb-stage"><img id="lb-img" alt=""></div>
  <div class="lb-bot">
    <span class="lb-hint" aria-hidden="true">Swipe to browse</span>
    <button class="sq" id="lb-prev" type="button" aria-label="Previous Slide">{ARROW_L}</button>
    <button class="sq" id="lb-next" type="button" aria-label="Next Slide">{ARROW_R}</button>
  </div>
</div>
<script id="slide-data" type="application/json">{slides_json}</script>
</body>
</html>
'''


VER = hashlib.md5((js + fonts + open(os.path.join(OUT, "report.css"), encoding="utf-8").read()).encode()).hexdigest()[:8]
only = sys.argv[1:]
PARSED = {r["p"]: parse(r["p"]) for r in RAW}
for r in RAW:
    if only and r["p"] not in only:
        continue
    d = PARSED[r["p"]]
    out = page(r, d)
    open(os.path.join(SITE, r["p"], "index.html"), "w", encoding="utf-8", newline="\n").write(out)
    print(f'{r["p"]:45} slides={len(d["slides"]):3} paras={len(d["paras"])} lead={"Y" if d["lead"] else "-"} pdf={"Y" if d["pdf"] else "-"} ctx={d["ctx"][:40]!r}')


# ---------------------------------------------------------------- about page
# The About page sits on the same shell as the report pages: the shared header, blocks and footer from report.css,
# then its own layout on top.
#   tools/about/source.html   the page's sections (the words live here)
#   tools/about/about.css     the About layout, copied to assets/about/about.css
#   tools/about/about.js      the About script, appended to the shared header and footer script
ADIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "about")
AOUT = os.path.join(SITE, "assets", "about")
os.makedirs(AOUT, exist_ok=True)
about_css = "/* generated by tools/build-reports.py from tools/about/about.css */" + open(os.path.join(ADIR, "about.css"), encoding="utf-8").read()
about_js = "(function(){\n" + data_js + head_js + tail_js + open(os.path.join(ADIR, "about.js"), encoding="utf-8").read() + "})();\n"
open(os.path.join(AOUT, "about.css"), "w", encoding="utf-8", newline="\n").write(about_css)
open(os.path.join(AOUT, "about.js"), "w", encoding="utf-8", newline="\n").write(about_js)
for stale in ("header.css", "header.js"):  # the old page's own copy of the header
    if os.path.exists(os.path.join(AOUT, stale)):
        os.remove(os.path.join(AOUT, stale))

AVER = hashlib.md5((about_css + about_js).encode()).hexdigest()[:8]
hdr_a = header_r.replace('<a class="nl" href="../about/index.html">About Me</a>', '<a class="nl" href="../about/index.html" aria-current="page">About Me</a>')
assert 'aria-current="page">About Me' in hdr_a
about_main = open(os.path.join(ADIR, "source.html"), encoding="utf-8").read()
about_main = about_main.replace("{{ARROW_L}}", ARROW_L).replace("{{ARROW_R}}", ARROW_R).replace("{{REPORT_COUNT}}", str(len(RAW)))
# marks for the entries that have no logo: a medal for awards and scholarships, two figures for student groups
IC_AWARD = '<svg class="i" viewBox="0 0 24 24"><circle cx="12" cy="9" r="5.5"/><path d="m8.6 13.4-1.6 7.6 5-2.6 5 2.6-1.6-7.6"/></svg>'
IC_PEOPLE = '<svg class="i" viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M15.5 4.8a3.5 3.5 0 0 1 0 6.4M18 14.4a6.5 6.5 0 0 1 3.5 5.6"/></svg>'
about_main = about_main.replace("{{IC_AWARD}}", IC_AWARD).replace("{{IC_PEOPLE}}", IC_PEOPLE)
assert "{{" not in about_main, "unfilled placeholder in tools/about/source.html"
ABOUT_DESC = "Ivan Imshenetskyy is a finance student at the University of Calgary: experience across energy finance and capital markets, education, awards, scholarships and leadership."
a = f"""<!doctype html>
<html lang="en" data-theme="light">
<head>
<script async data-id="101511922" src="//static.getclicky.com/js"></script>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="description" content="{E(ABOUT_DESC)}">
<title>About - Ivan I.</title>
<link rel="icon" type="image/x-icon" href="/assets/favicon/favicon.ico?v=20260428">
<link rel="icon" type="image/png" sizes="32x32" href="/assets/favicon/favicon-32.png?v=20260428">
<link rel="icon" type="image/png" sizes="16x16" href="/assets/favicon/favicon-16.png?v=20260428">
<link rel="apple-touch-icon" sizes="180x180" href="/assets/favicon/favicon-180.png?v=20260428">
<link rel="manifest" href="/assets/favicon/site.webmanifest?v=20260428">
<meta name="theme-color" content="#8f5a39">
<link rel="preload" as="image" href="../assets/images/about-me-aug31-0052.webp" fetchpriority="high">
<script>document.documentElement.classList.add("js");try{{var t=localStorage.getItem("portfolio-theme");if(t==="dark"||t==="light")document.documentElement.setAttribute("data-theme",t)}}catch(e){{}}try{{var n=performance.getEntriesByType("navigation")[0],h=document.documentElement,home=function(p){{return /^\/(index\.html)?$/.test(p)}};if(n&&n.type!=="reload"&&document.referrer&&new URL(document.referrer).origin===location.origin){{h.classList.add("hop");if(n.type==="back_forward"||(home(location.pathname)&&!home(new URL(document.referrer).pathname)))h.classList.add("vt-back");var v=JSON.parse(sessionStorage.getItem("vt")||"null");if(v&&v.to===location.pathname&&Date.now()-v.t<8000)h.classList.add(v.k==="panel"?"vt-panel":"vt-cover");setTimeout(function(){{h.classList.remove("vt-back","vt-cover","vt-panel")}},2200)}}}}catch(e){{}}</script>
<link rel="stylesheet" href="../assets/report/fonts.css?v={VER}">
<link rel="stylesheet" href="../assets/report/report.css?v={VER}">
<link rel="stylesheet" href="../assets/about/about.css?v={AVER}">
<script src="../assets/about/about.js?v={AVER}" defer blocking="render"></script>
</head>
<body>
{hdr_a}

<main id="top">
{about_main}
  {footer_r}
</main>
</body>
</html>
"""
open(os.path.join(SITE, "about", "index.html"), "w", encoding="utf-8", newline="\n").write(a)
print("about/index.html")
