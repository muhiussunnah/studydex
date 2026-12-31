"""Cadet rank insignia as simple own shapes (chevrons, bars, discs, lozenges). No service artwork. Run: python -I draw.py"""
import sys, math
sys.path.insert(0, 'F:/ubersuggest/graphics-tools')
import diagram as D
from diagram import Ink, S, M, INK, MUTED, WHITE, LINE
D.BRAND, D.SITE = 'StudyDex', 'studydex.io'
BLACK, GOLD, SILVER = (24, 28, 32), (232, 184, 66), (214, 220, 226)
spec = {'kicker': 'Cadet ranks', 'title': 'JROTC ranks you can read by counting shapes',
        'subtitle': 'Army JROTC uses chevrons, bars, discs and lozenges. Navy JROTC officers use gold bars.', 'slug': 'study-guides/military-standards/jrotc-ranks',
        'source': 'Cadet Command Regulation 670-1 (Junior ROTC part); NJROTC Cadet Field Manual, 11th edition, chapter 2. Simplified shapes.'}
w, h = 1600, 900
k = Ink(w, h)
hh = D.header(k, spec, w, True); fh = D.footer(k, spec, w, 0, False)
def poly(p, fill): k.d.polygon([(x * S, y * S) for x, y in p], fill=fill)
def chev(cx, y, col): poly([(cx - 30, y + 18), (cx, y), (cx + 30, y + 18), (cx + 30, y + 26), (cx, y + 8), (cx - 30, y + 26)], col)
def bar(cx, y, col): k.box((cx - 30, y, cx + 30, y + 8), 1, col)
def loz(cx, cy, col, a=13, b=20): poly([(cx, cy - b), (cx + a, cy), (cx, cy + b), (cx - a, cy)], col)
def star(cx, cy, r, col): poly([(cx + (r if i % 2 == 0 else r * .42) * math.sin(i * math.pi / 5), cy - (r if i % 2 == 0 else r * .42) * math.cos(i * math.pi / 5)) for i in range(10)], col)
def tile(x, y, tw, th): k.box((x, y, x + tw, y + th), 10, BLACK)
def label(cx, y, ab, lines):
    k.text(cx, y, ab, 21, True, INK, 'mm')
    for i, t in enumerate(lines): k.text(cx, y + 25 + i * 21, t, 18, False, MUTED, 'mm')
# row 1: Army enlisted
y0 = 214
k.text(60, y0 + 10, 'Army JROTC enlisted ranks: chevrons on top, bars below', 24, True, INK, 'lm')
E = [('C/Basic', ['No insignia'], 0, 0, ''), ('C/PVT', ['Private'], 1, 0, ''), ('C/PFC', ['Private', 'First Class'], 1, 1, ''), ('C/CPL', ['Corporal'], 2, 0, ''), ('C/SGT', ['Sergeant'], 3, 0, ''),
     ('C/SSG', ['Staff', 'Sergeant'], 3, 1, ''), ('C/SFC', ['Sergeant', 'First Class'], 3, 2, ''), ('C/MSG', ['Master', 'Sergeant'], 3, 3, ''), ('C/1SG', ['First', 'Sergeant'], 3, 3, 'd'), ('C/SGM', ['Sergeant', 'Major'], 3, 3, 's'), ('C/CSM', ['Command', 'Sgt. Major'], 3, 3, 'w')]
tw, th, gap = 122, 142, 13.8
for i, (ab, nm, c, b, dev) in enumerate(E):
    x = 60 + i * (tw + gap); cx = x + tw / 2; ty = y0 + 34
    tile(x, ty, tw, th)
    mid = 26 if dev else 6
    tot = (26 + (c - 1) * 13 if c else 0) + (mid + 8 + (b - 1) * 13 if b else 0)
    yy = ty + (th - tot) / 2
    for j in range(c): chev(cx, yy + j * 13, GOLD)
    yb = yy + (26 + (c - 1) * 13 if c else 0)
    if dev == 'd': loz(cx, yb + 8, GOLD, 9, 12)
    if dev in 'sw' and dev: star(cx, yb + 8, 12 if dev == 's' else 9, GOLD)
    if dev == 'w':
        k.d.arc([(cx - 17) * S, (yb - 9) * S, (cx + 17) * S, (yb + 25) * S], -60, 240, fill=GOLD, width=3 * S)
    for j in range(b): bar(cx, yb + mid + j * 13, GOLD)
    label(cx, ty + th + 20, ab, nm)
# row 2: officers
y1 = 500
k.text(60, y1 + 10, 'Army JROTC officers: discs, then lozenges', 24, True, INK, 'lm')
k.text(830, y1 + 10, 'Navy JROTC officers: one to six gold bars', 24, True, INK, 'lm')
A = [('C/2LT', ['Second', 'Lieutenant'], 'o', 1), ('C/1LT', ['First', 'Lieutenant'], 'o', 2), ('C/CPT', ['Captain'], 'o', 3), ('C/MAJ', ['Major'], 'l', 1), ('C/LTC', ['Lieutenant', 'Colonel'], 'l', 2), ('C/COL', ['Colonel'], 'l', 3)]
N = [('C/ENS', ['Ensign'], 1), ('C/LTJG', ['Lieutenant', 'Junior Grade'], 2), ('C/LT', ['Lieutenant'], 3), ('C/LCDR', ['Lieutenant', 'Commander'], 4), ('C/CDR', ['Commander'], 5), ('C/CAPT', ['Captain'], 6)]
tw, th, gap = 108, 128, 12.4
for i, (ab, nm, sh, n) in enumerate(A):
    x = 60 + i * (tw + gap); cx = x + tw / 2; ty = y1 + 34; cy = ty + th / 2
    tile(x, ty, tw, th)
    st = 32 if sh == 'o' else 40
    for j in range(n):
        yy = cy + (j - (n - 1) / 2) * st
        if sh == 'o': k.circle(cx, yy, 12, SILVER)
        else: loz(cx, yy, SILVER, 13, 18)
    label(cx, ty + th + 20, ab, nm)
for i, (ab, nm, n) in enumerate(N):
    x = 830 + i * (tw + gap); cx = x + tw / 2; ty = y1 + 34; cy = ty + th / 2
    tile(x, ty, tw, th)
    for j in range(n):
        xx = cx + (j - (n - 1) / 2) * 15
        k.box((xx - 5, cy - 32, xx + 5, cy + 32), 2, GOLD)
    if n > 1: k.box((cx - (n - 1) * 7.5, cy - 3, cx + (n - 1) * 7.5, cy + 3), 0, GOLD)
    label(cx, ty + th + 20, ab, nm)
D.footer(k, spec, w, h - fh, True)
k.img.resize((w, h), 1).save('F:/ubersuggest/studydex-cf/tools/graphics/jrotc-ranks/diagram-render.webp', 'WEBP', quality=95)
k.img.resize((w, h), 1).save('tools/graphics/jrotc-ranks/preview.png')
print(hh, fh, k.problems)
