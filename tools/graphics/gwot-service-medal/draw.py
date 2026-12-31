"""GWOT Service and Expeditionary Medal side by side (plain stripes, not service artwork). Run: python -I draw.py"""
import sys, json, os
sys.path.insert(0, 'F:/ubersuggest/graphics-tools')
import diagram as D
from diagram import Ink, S, M, INK, MUTED, WHITE, LINE, HEAD, HEAD_2
D.BRAND, D.SITE = 'StudyDex', 'studydex.io'
HERE = os.path.dirname(os.path.abspath(__file__))
ST = json.load(open(HERE + '/stripes.json'))
spec = {'kicker': 'Two medals, one war', 'title': 'GWOT Service or GWOT Expeditionary?',
        'subtitle': 'Both can be earned, but the same days never count for both.', 'slug': 'study-guides/military-standards/gwot-service-medal',
        'source': 'AR 600-8-22, May 11, 2026, paragraphs 2-16 to 2-20; ALCOAST 484/22. Simplified stripes.'}
w, h = 1600, 900
k = Ink(w, h)
hh = D.header(k, spec, w, True); fh = D.footer(k, spec, w, 0, False)
top = hh + 24; bot = h - fh - 24
def rib(x, y, RW, RH, key):
    st = ST[key]
    for i, c in enumerate(st): k.d.rectangle((round((x + RW * i / len(st)) * S), round(y * S), round((x + RW * (i + 1) / len(st)) * S) - 1, round((y + RH) * S) - 1), fill=c)
    k.d.rectangle((x * S, y * S, (x + RW) * S, (y + RH) * S), outline=(90, 90, 90), width=S)
gap = 28; cw = (w - 2 * M - gap) / 2
cards = [('Service Medal (GWOT-SM)', 'GWOTSM', [('Who', 'Direct work for a designated operation, anywhere'), ('Time', '30 days, in a row or not'), ('Before', 'Until September 10, 2022: almost any active duty'), ('Again', 'One award only, no star'), ('Place', 'After the Expeditionary Medal')]),
         ('Expeditionary Medal (GWOT-EM)', 'GWOTEM', [('Who', 'Deployed abroad inside the approved area'), ('Time', '30 days in a row or 60 in total'), ('Not for', 'Afghanistan, Iraq or Syria with a campaign medal'), ('Again', 'Bronze star for each further operation'), ('Place', 'Before the Service Medal')])]
for c, (name, key, rows) in enumerate(cards):
    x = M + c * (cw + gap)
    k.box((x, top, x + cw, bot), 14, fill=WHITE, outline=LINE, width=2)
    k.text(x + 28, top + 20, name, 32, True, HEAD)
    rib(x + 28, top + 76, cw - 56, 96, key)
    for i, (a, b) in enumerate(rows):
        y = top + 200 + i * 68
        if i: k.line([(x + 28, y - 12), (x + cw - 28, y - 12)], LINE, 1)
        k.text(x + 28, y + 18, a, 23, True, HEAD_2, 'lm'); k.text(x + 128, y + 18, b, 23, False, INK, 'lm')
D.footer(k, spec, w, h - fh, True)
print(k.problems, top, bot)
k.img.resize((w, h), D.Image.LANCZOS).save('F:/ubersuggest/studydex-cf/public/guides/gwot-service-medal/diagram.webp', quality=88, method=6)
