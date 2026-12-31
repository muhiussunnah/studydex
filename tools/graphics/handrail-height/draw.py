"""Deck with steps: guard, handrail, drop and openings to scale (6 px = 1 inch). Run: python -I draw.py"""
import sys
sys.path.insert(0, 'F:/ubersuggest/graphics-tools')
import diagram as D
from diagram import Ink, S, M, INK, MUTED, WHITE, LINE
from PIL import Image
D.BRAND, D.SITE = 'StudyDex', 'studydex.io'
spec = {'kicker': 'Handrail height', 'title': 'Guard or handrail? Two rails, two heights',
        'subtitle': 'A home deck with steps, drawn to scale. Your local code decides', 'slug': 'study-guides/osha-safety/handrail-height',
        'source': 'Washington WAC 51-51-0312; Fairfax County, Va., deck details; Alameda and Santa Cruz County, Calif., handouts'}
w, h = 1600, 900
k = Ink(w, h)
hh = D.header(k, spec, w, True); fh = D.footer(k, spec, w, 0, False)
P = 6
gy = 762                       # ground
rise, run, n = 7, 10, 6        # inches, risers
dy = gy - rise * n * P         # deck surface
x0, xe = 250, 556              # deck from, deck edge
WOOD, WOOD2, TEAL, AMB, RED = (164, 116, 73), (128, 88, 54), (15, 109, 122), (176, 104, 10), (180, 35, 24)
R = lambda a, b, c, d, f: k.d.rectangle([a * S, b * S, c * S, d * S], fill=f)
R(M, gy, 960, gy + 10, (120, 150, 104))
# house wall
R(M + 90, 262, M + 130, gy, (214, 220, 224)); 
# deck boards and posts
R(M + 130, dy, xe, dy + 12, WOOD); R(M + 130, dy + 12, xe, dy + 46, WOOD2)
for px in (M + 170, xe - 40): R(px, dy + 46, px + 22, gy, WOOD2)
# stairs
pts = [(xe, dy)]
for i in range(n - 1):
    pts += [(xe + i * run * P, dy + (i + 1) * rise * P), (xe + (i + 1) * run * P, dy + (i + 1) * rise * P)]
pts += [(xe + (n - 1) * run * P, gy), (xe + (n - 3) * run * P + 20, gy), (xe, dy + 130)]
k.d.polygon([(a * S, b * S) for a, b in pts], fill=WOOD)
# guard on deck (36 in)
gt = dy - 36 * P
R(M + 130, gt, xe, gt + 10, TEAL)
R(M + 130, dy - 22, xe, dy - 14, TEAL)
x = M + 150
while x < xe - 14: R(x, gt + 10, x + 7, dy - 14, TEAL); x += 7 + 23
R(xe - 14, gt, xe, dy, TEAL)
# handrail along nosings, 36 in above
def nose(i): return xe + i * run * P, dy + (i + 1) * rise * P if i < n - 1 else gy
a0 = (xe, dy - 36 * P + rise * P * 0); a1 = (xe + (n - 1) * run * P, gy - 36 * P)
hx0, hy0 = xe + 4, dy + rise * P - 36 * P - rise * P * 0.9
bx, by = xe + (n - 1) * run * P, gy - rise * P + rise * P - 36 * P
line_y = lambda X: (dy + (X - xe) / (run * P) * rise * P) - 36 * P
xb = xe + (n - 1) * run * P
k.line([(xe, line_y(xe)), (xb, line_y(xb))], AMB, 11)
k.line([(xb, line_y(xb)), (xb, gy)], AMB, 11)
x = xe + 22
while x < xb - 12:
    st = min(n - 2, int((x - xe) // (run * P)))
    k.line([(x, line_y(x) + 5), (x, dy + (st + 1) * rise * P)], (214, 170, 112), 5); x += 30
def dim(xp, ya, yb, c, txt, side):
    k.line([(xp, ya), (xp, yb)], c, 3)
    for yy in (ya, yb): k.line([(xp - 9, yy), (xp + 9, yy)], c, 3)
    if side == 'l': k.text(xp - 14, (ya + yb) / 2, txt, 23, True, c, 'rm')
    else: k.text(xp + 14, (ya + yb) / 2, txt, 23, True, c, 'lm')
# guard dimension left of house
lx = M + 72
k.line([(lx, gt), (M + 130, gt)], TEAL, 1); k.line([(lx, dy), (M + 130, dy)], TEAL, 1)
dim(lx, gt, dy, TEAL, '', 'l'); 
k.text(lx - 12, (gt + dy) / 2, '36 in', 24, True, TEAL, 'rm')
dim(lx, dy, gy, RED, '', 'l'); k.text(lx - 12, (dy + gy) / 2, '42 in', 24, True, RED, 'rm')
# handrail dimension from 3rd nosing
nx = xe + 3 * run * P; ny = dy + 3 * rise * P
k.line([(nx, line_y(nx)), (nx, ny)], INK, 4)
for yy in (line_y(nx), ny): k.line([(nx - 10, yy), (nx + 10, yy)], INK, 4)
k.box((nx + 14, (line_y(nx) + ny) / 2 - 24, nx + 134, (line_y(nx) + ny) / 2 + 20), 8, fill=WHITE, outline=INK, width=2)
k.text(nx + 74, (line_y(nx) + ny) / 2 - 2, '34-38 in', 25, True, INK, 'mm')
def tag(x, y, s, c):
    k.circle(x, y, 21, c, WHITE, 3); k.text(x, y, s, 24, True, WHITE, 'mm')
tag(400, gt - 28, '1', TEAL); tag(xb + 2, line_y(xb) - 34, '2', AMB); tag(lx + 60 - 60, dy + 60, '3', RED); tag(330, dy - 100, '4', INK)
# right panel
px = 985; pw = w - M - px
rows = [('1', TEAL, 'Guard on the level part', '36 inches or higher in most home codes. 42 in California and in most public buildings.'),
        ('2', AMB, 'Handrail on the steps', '34 to 38 inches, straight up from the front edge of a step. Needed from 4 risers.'),
        ('3', RED, 'When a guard is needed', 'Drop of more than 30 inches. This deck is 42 inches up, so it needs one.'),
        ('4', INK, 'Gaps in the guard', 'A 4-inch ball must not fit through. 6 inches in the triangle beside a step.')]
y = hh + 26; rh = (h - fh - 14 - y) / 4
for i, (nr, c, t, b) in enumerate(rows):
    yy = y + i * rh
    k.circle(px + 24, yy + 26, 22, c, c, 1); k.text(px + 24, yy + 26, nr, 25, True, WHITE, 'mm')
    k.text(px + 62, yy + 8, t, 26, True, INK)
    k.para(px + 62, yy + 44, b, pw - 62, 21, False, INK)
    if i < 3: k.line([(px, yy + rh - 8), (w - M, yy + rh - 8)], LINE, 1)
D.footer(k, spec, w, h - fh, True)
im = k.img.resize((w, h), Image.LANCZOS)
im.save('diagram.png'); im.save('F:/ubersuggest/studydex-cf/public/guides/handrail-height/diagram.webp', quality=88)
