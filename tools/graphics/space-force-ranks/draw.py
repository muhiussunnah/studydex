"""Simplified insignia chart (own line drawings, not service artwork). Run: python -I draw.py"""
import sys, math
sys.path.insert(0, 'F:/ubersuggest/graphics-tools')
import diagram as D
from diagram import Ink, S, M, INK, MUTED, WHITE, LINE, HEAD_2
D.BRAND, D.SITE = 'StudyDex', 'studydex.io'
NAVY = (30, 52, 92); GOLD = (176, 122, 10)
spec = {'kicker': 'Space Force ranks', 'title': 'From flat stripes to orbits: Guardian insignia',
        'subtitle': 'Stripes for specialists, chevrons for sergeants, orbital arcs for the senior grades', 'slug': 'study-guides/military-standards/space-force-ranks',
        'source': 'Air & Space Forces Magazine and Stars and Stripes, September 2021. Simplified drawings, not official artwork.'}
def tri(k, cx, cy, r, fill=NAVY):
    k.d.polygon([(cx * S, (cy - r) * S), ((cx + r * .72) * S, (cy + r * .8) * S), (cx * S, (cy + r * .4) * S), ((cx - r * .72) * S, (cy + r * .8) * S)], fill=fill)
def hexa(k, cx, cy, r):
    p = [(cx + r * math.cos(math.radians(a)), cy + r * math.sin(math.radians(a))) for a in range(30, 391, 60)]
    k.line(p + [p[1]], NAVY, 5)
def globe(k, cx, cy):
    k.circle(cx, cy, 17, WHITE, NAVY, 3)
    pts = [(cx + 27 * math.cos(math.radians(a)), cy + 9 * math.sin(math.radians(a)) - 6 * math.cos(math.radians(a))) for a in range(0, 361, 10)]
    k.line(pts, GOLD, 3)
def chev(k, cx, top, n):
    for i in range(n):
        y = top + i * 12
        k.d.line([((cx - 40) * S, y * S), (cx * S, (y + 20) * S), ((cx + 40) * S, y * S)], fill=NAVY, width=6 * S, joint='curve')
def arcs(k, cx, cy, n):
    for i in range(n):
        r = 32 + i * 10
        k.line([(cx + r * math.cos(math.radians(a)), cy + r * math.sin(math.radians(a))) for a in range(205, 336, 5)], GOLD, 5)
C = [('Spc1', 'E-1', 'Delta only', 's', 0), ('Spc2', 'E-2', '1 horizontal stripe', 's', 1), ('Spc3', 'E-3', '2 horizontal stripes', 's', 2), ('Spc4', 'E-4', '3 horizontal stripes', 's', 3),
     ('Sgt', 'E-5', '3 chevrons', 'c', 3), ('TSgt', 'E-6', '4 chevrons', 'c', 4), ('MSgt', 'E-7', 'plus 1 arc: low Earth orbit', 'a', 1), ('SMSgt', 'E-8', 'plus 2 arcs: medium orbit', 'a', 2), ('CMSgt', 'E-9', 'plus 3 arcs: geosynchronous', 'a', 3)]
w, h = 1600, 900
k = Ink(w, h)
hh = D.header(k, spec, w, True); fh = D.footer(k, spec, w, 0, False)
gap = 20
ch = (h - fh - hh - 26 - 26 - gap) / 2
for i, (ab, g, txt, kind, n) in enumerate(C):
    row = 0 if i < 4 else 1; per = 4 if row == 0 else 5; j = i if row == 0 else i - 4
    cw = (w - 2 * M - gap * (per - 1)) / per
    x = M + j * (cw + gap); y = hh + 26 + row * (ch + gap)
    k.box((x, y, x + cw, y + ch), 12, fill=WHITE, outline=LINE, width=2)
    cx = x + cw / 2; cy = y + 92 if kind != 'a' else y + 85
    if kind == 's':
        hexa(k, cx, cy, 66)
        for i in range(n):
            yy = cy - 6 + (i - (n - 1) / 2) * 15
            k.line([(cx - 54, yy), (cx + 54, yy)], GOLD, 6)
        tri(k, cx, cy, 36)
    elif kind == 'c':
        globe(k, cx, cy - 30); tri(k, cx, cy - 34, 16); chev(k, cx, cy + 6, n)
    else:
        globe(k, cx, cy + 6); arcs(k, cx, cy + 10, n); tri(k, cx, cy + 10 - 32 - (n - 1) * 10 - 12, 14); chev(k, cx, cy + 32, 4)
    k.text(cx, y + ch - 60, f'{ab}  {g}', 25, True, INK, 'mm')
    k.text(cx, y + ch - 30, txt, 19, False, MUTED, 'mm')
D.footer(k, spec, w, h - fh, True)
out = k.img.resize((w, h), 1)
base = 'F:/ubersuggest/studydex/'
out.save(base + 'tools/graphics/space-force-ranks/diagram.png'); out.save(base + 'public/guides/space-force-ranks/diagram.webp', 'WEBP', quality=88, method=6)
print('ok', ch, k.problems)
