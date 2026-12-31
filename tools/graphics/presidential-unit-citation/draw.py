"""Presidential Unit Citation: Army and Navy ribbon facts, and who keeps it (plain stripes, no emblem art). Run: python -I draw.py"""
import sys, json, os
sys.path.insert(0, 'F:/ubersuggest/graphics-tools')
import diagram as D
from diagram import Ink, S, M, INK, MUTED, WHITE, LINE, HEAD, HEAD_2
D.BRAND, D.SITE = 'StudyDex', 'studydex.io'
spec = {'kicker': 'Presidential Unit Citation', 'title': 'Two ribbons, and who may keep wearing them',
        'subtitle': 'Top: the Army and the Navy and Marine Corps version. Bottom: the Army rule for three Soldiers of one cited unit.', 'slug': 'study-guides/military-standards/presidential-unit-citation',
        'source': 'DA PAM 670-1, Jan 26, 2021, table 22-1; AR 600-8-22, May 11, 2026, para 7-2 and 7-11; SECNAV M-1650.1, app 3A; MCO 1020.34H.'}
w, h = 1600, 900
k = Ink(w, h)
hh = D.header(k, spec, w, True); fh = D.footer(k, spec, w, 0, False)
top = hh + 22; bot = h - fh - 22
GOLD, BLUE, RED = (201, 162, 39), (27, 47, 138), (179, 32, 44)
def rect(x0, y0, x1, y1, c, o=None): k.d.rectangle((round(x0 * S), round(y0 * S), round(x1 * S), round(y1 * S)), fill=c, outline=o, width=S)
ch = 206; gap = 22; cw = (w - 2 * M - gap) / 2
cards = [('Army', 'army', [('Side', 'Right chest, in a gold frame'), ('Again', 'Oak leaf cluster'), ('Joined later', 'Yes, but only while assigned'), ('Level', 'Distinguished Service Cross')]),
         ('Navy, Marines', 'navy', [('Side', 'Left, in the ribbon rack'), ('Again', 'Bronze star, 3/16 inch'), ('Joined later', 'Not listed as eligible'), ('Level', 'Navy Cross')])]
for c, (name, kind, rows) in enumerate(cards):
    x = M + c * (cw + gap)
    k.box((x, top, x + cw, top + ch), 14, fill=WHITE, outline=LINE, width=2)
    k.text(x + 26, top + 18, name, 29, True, HEAD)
    rx, ry, RW, RH = x + 26, top + 74, 214, 80
    if kind == 'army':
        rect(rx, ry, rx + RW, ry + RH, GOLD); rect(rx + 11, ry + 11, rx + RW - 11, ry + RH - 11, BLUE)
    else:
        for i, col in enumerate((BLUE, (242, 194, 48), RED)): rect(rx, ry + RH * i / 3, rx + RW, ry + RH * (i + 1) / 3, col)
        k.d.rectangle((rx * S, ry * S, (rx + RW) * S, (ry + RH) * S), outline=(90, 90, 90), width=S)
    k.text(rx + RW / 2, ry + RH + 26, 'Solid blue' if kind == 'army' else 'Blue on top', 22, False, MUTED, 'mm')
    for i, (a, b) in enumerate(rows):
        yy = top + 22 + i * 43
        k.text(x + 268, yy, a, 22, True, HEAD_2); k.text(x + 412, yy, b, 22, False, INK)
t2 = top + ch + 20
k.box((M, t2, w - M, bot), 14, fill=WHITE, outline=LINE, width=2)
k.text(M + 26, t2 + 16, 'Army example: when may each Soldier wear it?', 28, True, HEAD)
L, R = M + 330, w - M - 26
y0 = t2 + 106; rh = (bot - 18 - y0) / 3
ax0, ax1 = L + 330, L + 450
rect(ax0, t2 + 72, ax1, bot - 16, (255, 240, 205))
k.text((ax0 + ax1) / 2, t2 + 86, 'Cited action', 21, True, (120, 78, 0), 'mm')
k.text(R, t2 + 86, 'Time', 21, False, MUTED, 'rm')
bars = [('Soldier A', 'in the unit during the action', [(L + 130, L + 640, 'In the unit', BLUE, WHITE), (L + 644, R, 'Left the unit: keeps it', (38, 122, 78), WHITE)]),
        ('Soldier B', 'joined after the action', [(L + 500, L + 860, 'In the unit: wears it', (38, 122, 78), WHITE), (L + 864, R, 'Left: takes it off', (225, 228, 235), INK)]),
        ('Soldier C', 'left before the action', [(L, L + 290, 'In the unit', BLUE, WHITE), (ax1 + 50, R, 'Never wears it', (225, 228, 235), INK)])]
for i, (n, s, bs) in enumerate(bars):
    cy = y0 + rh * i + rh / 2
    if i: k.d.line((round((M + 20) * S), round((y0 + rh * i) * S), round((w - M - 20) * S), round((y0 + rh * i) * S)), fill=LINE, width=S)
    k.text(M + 26, cy - 15, n, 25, True, INK, 'lm'); k.text(M + 26, cy + 17, s, 21, False, MUTED, 'lm')
    for a, b, t, c, tc in bs:
        rect(a, cy - 25, b, cy + 25, c); k.text((a + b) / 2, cy, t, 22, True, tc, 'mm')
D.footer(k, spec, w, h - fh, True)
print(k.problems, top, bot, t2, rh)
k.img.resize((w, h), D.Image.LANCZOS).save('F:/ubersuggest/studydex-cf/public/guides/presidential-unit-citation/diagram.webp', quality=88, method=6)
