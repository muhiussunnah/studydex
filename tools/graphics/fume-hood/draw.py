"""Side view of a fume hood: where the air goes and where you stand. Run: python -I draw.py"""
import sys, math
sys.path.insert(0, 'F:/ubersuggest/graphics-tools')
import diagram as D
from diagram import Ink, S, M, INK, MUTED, WHITE, LINE
from PIL import Image
D.BRAND, D.SITE = 'StudyDex', 'studydex.io'
spec = {'kicker': 'Fume hood', 'title': 'Side view: where the air goes', 'subtitle': 'The hood protects you only if air can pass you, cross the work and leave at the back',
        'slug': 'study-guides/osha-safety/fume-hood',
        'source': 'OSHA QuickFacts 3407; 29 CFR 1910.1450; Cal/OSHA 8 CCR 5154.1; Weill Cornell EHS (July 2026). Drawing by StudyDex, not to scale'}
w, h = 1600, 900
k = Ink(w, h)
hh = D.header(k, spec, w, True); fh = D.footer(k, spec, w, 0, False)
TEAL, RED, BLUE, STEEL, GLASS = (15, 109, 122), (180, 35, 24), (43, 126, 193), (94, 108, 120), (172, 214, 226)
base = h - fh - 14
def poly(p, c): k.d.polygon([(x * S, y * S) for x, y in p], fill=c)
def arrow(pts, c=BLUE, wd=5):
    k.line(pts, c, wd); (x1, y1), (x2, y2) = pts[-2], pts[-1]; a = math.atan2(y2 - y1, x2 - x1); L = 18
    poly([(x2 + 6 * math.cos(a), y2 + 6 * math.sin(a)), (x2 - L * math.cos(a - .5), y2 - L * math.sin(a - .5)), (x2 - L * math.cos(a + .5), y2 - L * math.sin(a + .5))], c)
def dot(x, y, n, c=TEAL): k.circle(x, y, 19, WHITE); k.circle(x, y, 16, c); k.text(x, y, str(n), 19, True, WHITE, 'mm')
# cabinet under the bench, body of the hood
k.box((330, 640, 740, base), 4, fill=(226, 232, 236), outline=STEEL, width=2)
k.line([(535, 652), (535, base - 10)], STEEL, 2)
k.box((330, 256, 740, 640), 4, fill=WHITE, outline=STEEL, width=3)
k.box((640, 206, 712, 256), 0, fill=(226, 232, 236), outline=STEEL, width=3)
k.box((322, 626, 748, 642), 3, fill=STEEL)
# baffle with slots
for a, b in ((292, 420), (444, 566), (586, 604)): k.box((672, a, 682, b), 2, fill=STEEL)
# opening on the left side: erase wall below the sash
k.box((324, 474, 338, 622), 0, fill=WHITE)
k.box((324, 268, 336, 474), 2, fill=GLASS, outline=TEAL, width=2)
k.box((318, 466, 342, 482), 4, fill=TEAL)
poly([(298, 584), (350, 594), (350, 602), (298, 594)], INK)
# monitor on the post
k.box((262, 300, 312, 372), 6, fill=INK); k.box((269, 308, 305, 334), 3, fill=(210, 240, 215)); k.text(287, 321, '100', 16, True, INK, 'mm'); k.circle(287, 354, 7, (60, 160, 90))
# air
arrow([(236, 520), (430, 520), (560, 505), (656, 440)]); arrow([(236, 560), (440, 566), (600, 574), (656, 577)])
arrow([(286, 613), (655, 613)], wd=4)
arrow([(708, 600), (708, 440), (690, 300), (677, 220)])
arrow([(356, 420), (470, 360), (600, 310), (660, 282)], (130, 178, 212), 4)
# apparatus on feet, 6 inch line
k.box((470, 590, 590, 598), 2, fill=INK); k.box((482, 598, 492, 626), 0, fill=INK); k.box((568, 598, 578, 626), 0, fill=INK)
poly([(520, 520), (540, 520), (540, 548), (572, 588), (488, 588), (520, 548)], (250, 214, 130)); k.line([(520, 520), (520, 548), (488, 588), (572, 588), (540, 548), (540, 520)], INK, 3)
for yy in range(486, 624, 14): k.line([(424, yy), (424, yy + 7)], RED, 3)
k.line([(338, 500), (424, 500)], RED, 3); k.text(381, 484, '6 in', 20, True, RED, 'mm')
# person: head outside, hands in
SK, COAT = (222, 178, 146), (240, 244, 246)
k.box((92, 410, 190, base), 34, fill=COAT, outline=STEEL, width=3)
k.circle(146, 352, 43, STEEL); k.circle(146, 352, 40, SK); k.box((160, 338, 192, 358), 6, fill=(200, 232, 240), outline=INK, width=2.5)
k.line([(150, 470), (250, 548), (452, 560)], STEEL, 32); k.circle(150, 470, 16, STEEL); k.circle(250, 548, 16, STEEL); k.line([(150, 470), (250, 548), (440, 559)], COAT, 26); k.circle(150, 470, 13, COAT); k.circle(250, 548, 13, COAT); k.circle(462, 560, 15, (90, 130, 190))
# cross draft
arrow([(60, 640), (60, 520)], (200, 120, 20), 5)
dot(362, 292, 1); dot(287, 398, 2); dot(424, 640, 3, RED); dot(276, 588, 4); dot(677, 505, 5); dot(738, 232, 6); dot(60, 664, 7, (200, 120, 20))
rows = [(1, 'Sash', 'At or below the arrow, lower than your face. Closed when you leave.', TEAL),
        (2, 'Airflow monitor', 'Read it before you start. A muted alarm is still an alarm.', TEAL),
        (3, 'Six-inch line', 'Bottles, flasks and your work stay at least 6 inches behind the sash.', RED),
        (4, 'Airfoil', 'Air slips in under it and sweeps the bench. No notes, towels or hoses on it.', TEAL),
        (5, 'Baffles and slots', 'Air leaves through the slots. Raise large equipment 2 inches.', TEAL),
        (6, 'Exhaust duct', 'A ducted hood sends the air outdoors. It does not kill or filter germs.', TEAL),
        (7, 'Cross draft', 'Someone walking past or an open door can pull vapor back out to you.', (200, 120, 20))]
x0 = 806; y0 = hh + 22; rh = (base - y0) / 7
for i, (n, t, tx, c) in enumerate(rows):
    y = y0 + i * rh
    if i: k.line([(x0, y - 6), (w - M, y - 6)], LINE, 1.5)
    k.circle(x0 + 20, y + rh / 2 - 8, 19, c); k.text(x0 + 20, y + rh / 2 - 8, str(n), 21, True, WHITE, 'mm')
    k.text(x0 + 58, y + 6, t, 24, True, c)
    hg = k.para(x0 + 58, y + 37, tx, w - M - x0 - 58, 19.5, False, INK)
    if hg > 34: print('LONG', t, hg)
print('base', base, 'rh', rh)
D.footer(k, spec, w, h - fh, True)
if k.problems: print(k.problems)
im = k.img.resize((w, h), Image.LANCZOS)
im.save('F:/ubersuggest/studydex-cf/tools/graphics/fume-hood/diagram.png'); im.save('F:/ubersuggest/studydex-cf/public/guides/fume-hood/diagram.webp', quality=88)
