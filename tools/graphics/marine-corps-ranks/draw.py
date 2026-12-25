"""Simplified insignia chart (own line drawings, not service artwork). Run: python -I draw.py"""
import sys, math
sys.path.insert(0, 'F:/ubersuggest/graphics-tools')
import diagram as D
from diagram import Ink, S, M, INK, MUTED, WHITE, LINE, HEAD_2
D.BRAND, D.SITE = 'StudyDex', 'studydex.io'
RED = (176, 42, 32)
GOLD = (176, 122, 10)
spec = {'kicker': 'Marine Corps ranks', 'title': 'Read Marine enlisted insignia in three steps',
        'subtitle': 'Count the chevrons, count the rockers, then look at the symbol in the center', 'slug': 'study-guides/military-standards/marine-corps-ranks',
        'source': 'Rank Insignia of the U.S. Armed Forces (enlisted chart); marines.com. Simplified drawings, not official artwork.'}
def chevrons(k, cx, top, n):
    for i in range(n):
        y = top + i * 15
        k.d.line([((cx - 40) * S, (y + 24) * S), (cx * S, y * S), ((cx + 40) * S, (y + 24) * S)], fill=RED, width=8 * S, joint='curve')
def rockers(k, cx, y, n):
    for i in range(n):
        yy = y + i * 13
        pts = [(cx - 40 + 80 * t / 24, yy + 20 * math.sin(math.pi * t / 24)) for t in range(25)]
        k.d.line([(a * S, b * S) for a, b in pts], fill=RED, width=7 * S, joint='curve')
def center(k, cx, cy, kind):
    if kind == 'rifles':
        k.line([(cx - 20, cy + 8), (cx + 20, cy - 8)], INK, 4); k.line([(cx - 20, cy - 8), (cx + 20, cy + 8)], INK, 4)
    elif kind == 'diamond':
        k.d.polygon([(cx * S, (cy - 13) * S), ((cx + 11) * S, cy * S), (cx * S, (cy + 13) * S), ((cx - 11) * S, cy * S)], fill=INK)
    elif kind == 'star':
        p = []
        for i in range(10):
            r = 14 if i % 2 == 0 else 6
            a = -math.pi / 2 + i * math.pi / 5
            p.append(((cx + r * math.cos(a)) * S, (cy + r * math.sin(a)) * S))
        k.d.polygon(p, fill=INK)
    elif kind == 'bomb':
        k.circle(cx, cy + 4, 9, INK)
        for a in (-60, -30, 0, 30, 60):
            r = math.radians(a - 90)
            k.line([(cx + 9 * math.cos(r), cy + 2 + 9 * math.sin(r)), (cx + 17 * math.cos(r), cy + 2 + 17 * math.sin(r))], INK, 3)
C = [('PFC', 'E-2', '1 chevron, no symbol', 1, None, 0), ('LCpl', 'E-3', '1 chevron, rifles', 1, 'rifles', 0), ('Cpl', 'E-4', '2 chevrons, rifles', 2, 'rifles', 0),
     ('Sgt', 'E-5', '3 chevrons, rifles', 3, 'rifles', 0), ('SSgt', 'E-6', 'Sgt plus 1 rocker', 3, 'rifles', 1), ('GySgt', 'E-7', 'Sgt plus 2 rockers', 3, 'rifles', 2),
     ('MSgt', 'E-8', '3 rockers, rifles', 3, 'rifles', 3), ('1stSgt', 'E-8', '3 rockers, diamond', 3, 'diamond', 3), ('MGySgt', 'E-9', '4 rockers, bomb', 3, 'bomb', 4), ('SgtMaj', 'E-9', '4 rockers, star', 3, 'star', 4)]
w, h = 1600, 900
k = Ink(w, h)
hh = D.header(k, spec, w, True); fh = D.footer(k, spec, w, 0, False)
cw, gap = 280, 20
ch = (h - fh - hh - 26 - 26 - gap) / 2
for i, (ab, g, txt, n, sym, r) in enumerate(C):
    x = M + (i % 5) * (cw + gap); y = hh + 26 + (i // 5) * (ch + gap)
    track = {'MSgt': 'Technical', 'MGySgt': 'Technical', '1stSgt': 'Command', 'SgtMaj': 'Command'}.get(ab)
    k.box((x, y, x + cw, y + ch), 12, fill=WHITE, outline=LINE, width=2)
    cx = x + cw / 2
    hgt = 24 + (n - 1) * 15 + (30 if sym else 0) + (22 + (r - 1) * 13 + 14 if r else 0)
    top = y + 18 + (156 - hgt) / 2
    chevrons(k, cx, top, n)
    cy = top + (n - 1) * 15 + 34
    center(k, cx, cy, sym)
    if r: rockers(k, cx, cy + 14, r)
    k.text(cx, y + ch - 72, f'{ab}  {g}', 25, True, INK, 'mm')
    k.text(cx, y + ch - 42, txt, 19, False, MUTED, 'mm')
    if track: k.text(cx, y + ch - 17, track + ' track', 18, True, HEAD_2, 'mm')
D.footer(k, spec, w, h - fh, True)
out = k.img.resize((w, h), 1)
base = 'F:/ubersuggest/studydex/'
out.save(base + 'tools/graphics/marine-corps-ranks/diagram.png'); out.save(base + 'public/guides/marine-corps-ranks/diagram.webp', 'WEBP', quality=88, method=6)
print('ok', ch, k.problems)
