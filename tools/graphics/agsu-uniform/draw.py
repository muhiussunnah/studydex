"""AGSU coat with numbered measurements (own simple drawing, no service artwork). Run: python -I draw.py"""
import sys
sys.path.insert(0, 'F:/ubersuggest/graphics-tools')
import diagram as D
from diagram import Ink, S, M, INK, MUTED, WHITE, LINE
D.BRAND, D.SITE = 'StudyDex', 'studydex.io'
GREEN, DARK, SEAM = (93, 104, 76), (72, 82, 58), (54, 62, 43)
TAN, DOT = (214, 200, 164), (176, 90, 10)
spec = {'kicker': 'AGSU setup', 'title': 'Where each item goes on the enlisted AGSU coat',
        'subtitle': 'You are facing the Soldier: the wearer\'s right side is on your left', 'slug': 'study-guides/military-standards/agsu-uniform',
        'source': 'DA PAM 670-1, chapters 21 and 22; Army Directive 2025-18. Simplified drawing, not to scale.'}
w, h = 1600, 900
k = Ink(w, h)
hh = D.header(k, spec, w, True); fh = D.footer(k, spec, w, 0, False)
def poly(p, fill, out=None, wd=2):
    k.d.polygon([(x * S, y * S) for x, y in p], fill=fill)
    if out: k.line(p + [p[0]], out, wd)
def mir(p): return [(1600 - x, y) for x, y in p]
# shirt and tie
poly([(745, 212), (855, 212), (824, 404), (800, 427), (776, 404)], TAN)
poly([(786, 232), (814, 232), (820, 392), (800, 410), (780, 392)], DARK)
# sleeves
sl = [(622, 268), (585, 300), (560, 440), (540, 690), (612, 700), (640, 470), (650, 330)]
poly(sl, GREEN, SEAM); poly(mir(sl), GREEN, SEAM)
# body
body = [(735, 215), (622, 268), (648, 420), (660, 565), (640, 784), (960, 784), (940, 565), (952, 420), (978, 268), (865, 215), (800, 425)]
poly(body, GREEN, SEAM)
k.line([(800, 425), (800, 784)], SEAM, 3)
# collar and lapels
col = [(735, 213), (700, 236), (716, 292), (752, 282), (770, 318)]
poly([(735, 213), (702, 240), (712, 300), (748, 292)], DARK, SEAM); poly(mir([(735, 213), (702, 240), (712, 300), (748, 292)]), DARK, SEAM)
poly([(748, 292), (704, 306), (722, 350), (800, 428), (764, 300)], DARK, SEAM); poly(mir([(748, 292), (704, 306), (722, 350), (800, 428), (764, 300)]), DARK, SEAM)
# pockets
def pocket(x):
    k.box((x, 424, x + 92, 520), 6, GREEN, SEAM, 2); poly([(x - 3, 420), (x + 95, 420), (x + 95, 446), (x + 46, 458), (x - 3, 446)], DARK, SEAM); k.circle(x + 46, 449, 4, TAN)
pocket(668); pocket(840)
# belt and buttons
k.box((657, 566, 943, 594), 2, DARK, SEAM, 2); k.box((782, 562, 818, 598), 3, None, TAN, 4)
for y in (470, 530, 640): k.circle(810, y, 5, TAN)
# items
k.circle(722, 262, 8, TAN, SEAM, 1); k.circle(878, 262, 8, TAN, SEAM, 1)
k.box((694, 402, 740, 414), 1, TAN, SEAM, 1)                          # unit award
k.box((709, 384, 725, 398), 3, TAN, SEAM, 1)                          # RDI
k.box((688, 428, 742, 438), 1, (90, 58, 34), TAN, 1)                  # nameplate
for r in range(2):
    for c in range(3): k.box((862 + c * 17, 392 + r * 12, 877 + c * 17, 402 + r * 12), 0, [(150, 60, 50), (70, 100, 150), (190, 160, 70)][(c + r) % 3], SEAM, 1)
k.box((868, 374, 906, 385), 3, TAN, SEAM, 1)                          # badge above ribbons
k.box((879, 426, 893, 442), 4, TAN, SEAM, 1)                          # marksmanship
k.box((588, 312, 618, 342), 6, TAN, SEAM, 1); k.box((982, 312, 1012, 342), 6, TAN, SEAM, 1)   # patches
def chev(cx, y):
    for i in range(3): k.d.line([((cx - 16) * S, (y + 10 + i * 7) * S), (cx * S, (y + i * 7) * S), ((cx + 16) * S, (y + 10 + i * 7) * S)], fill=TAN, width=4 * S, joint='curve')
chev(595, 366); chev(1005, 366)
for i in range(2): k.line([(551, 652 - i * 9), (606, 652 - i * 9)], TAN, 4)
for i in range(2): k.line([(998, 652 - i * 9 + 6), (1052, 652 - i * 9 - 18)], TAN, 4)
# callouts
L = [('U.S. disk, right collar', 'Bottom about 1 in above the notch', (714, 262)), ('Regimental crest (RDI)', '1/4 in above unit awards', (709, 391)),
     ('Unit awards', '1/8 in above the right pocket flap', (694, 408)), ('Combat patch', '1/2 in below the shoulder seam', (588, 330)),
     ('Nameplate', 'Centered on the right pocket flap', (690, 434)), ('Overseas bars', 'First bar 4 in above the cuff edge', (551, 648))]
R = [('Branch disk, left collar', 'Bottom about 1 in above the notch', (886, 262)), ('Unit patch', '1/2 in below the shoulder seam', (1012, 322)),
     ('Rank', 'Between shoulder seam and elbow', (1021, 380)), ('Combat or skill badge', '1/4 in above the ribbons', (906, 380)),
     ('Ribbons', '1/8 in above the left pocket', (913, 402)), ('Marksmanship badge', '1/8 in below the top of the flap', (893, 434)),
     ('Service stripes, both sleeves', '30 degrees, 1/8 in apart', (1054, 640))]
L = [L[0], L[3], L[1], L[2], L[4], L[5]]
def col_draw(items, left, ys):
    for i, ((t, s, p), y) in enumerate(zip(items, ys)):
        n = i + 1 if left else i + 1 + len(L)
        cx = 470 if left else 1130
        k.line([(cx, y), p], DOT, 2); k.circle(p[0], p[1], 4, DOT)
        k.circle(cx, y, 17, DOT); k.text(cx, y, n, 20, True, WHITE, 'mm')
        x = cx - 30 if left else cx + 30; a = 'r' if left else 'l'
        k.text(x, y - 14, t, 23, True, INK, a + 'm'); k.text(x, y + 14, s, 19, False, MUTED, a + 'm')
col_draw(L, True, [248, 338, 428, 518, 608, 698]); col_draw(R, False, [240, 320, 400, 480, 560, 640, 720])
D.footer(k, spec, w, h - fh, True)
k.img.resize((w, h), 1).save('F:/ubersuggest/studydex-cf/tools/graphics/agsu-uniform/diagram-render.webp', 'WEBP', quality=95)
k.img.resize((w, h), 1).save('tools/graphics/agsu-uniform/preview.png')
print(hh, fh, k.problems)
