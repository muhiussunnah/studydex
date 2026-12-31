"""One steam cycle as a temperature line: where the exposure clock starts. Run: python -I draw.py"""
import sys, math
sys.path.insert(0, 'F:/ubersuggest/graphics-tools')
import diagram as D
from diagram import Ink, S, M, INK, MUTED, WHITE, LINE
from PIL import Image
D.BRAND, D.SITE = 'StudyDex', 'studydex.io'
spec = {'kicker': 'Autoclave cycle', 'title': 'The clock starts at temperature, not at the button', 'subtitle': 'One gravity cycle for wrapped instruments at 250 °F, step by step',
        'slug': 'study-guides/osha-safety/autoclave-sterilization',
        'source': 'CDC sterilization guideline, Table 7; FDA, Appendix C (2015); Weill Cornell EHS (Sept 2026). Curve by StudyDex, not to scale'}
w, h = 1600, 900
k = Ink(w, h)
hh = D.header(k, spec, w, True); fh = D.footer(k, spec, w, 0, False)
TEAL, RED, BLUE, AMB, GREY = (15, 109, 122), (180, 35, 24), (43, 126, 193), (200, 120, 20), (110, 122, 132)
x0, x1, yt, yb = 150, w - M, hh + 78, hh + 372      # chart box; yt = 250 °F line
edges = [x0, 440, 850, 1010, 1270, x1]; cols = [AMB, RED, BLUE, TEAL, GREY]
tint = [(253, 243, 224), (252, 230, 227), (228, 240, 249), (224, 241, 243), (238, 240, 242)]
for i in range(5): k.box((edges[i], hh + 26, edges[i + 1], yb), 0, fill=tint[i])
k.line([(x0, yb), (x1, yb)], INK, 2.5)
for xx in range(x0, x1 - 9, 18): k.line([(xx, yt), (xx + 9, yt)], (150, 160, 168), 2)
k.text(x0 - 12, yt, '250 °F', 22, True, INK, 'rm'); k.text(x0 - 12, yb - 26, 'Room', 20, False, MUTED, 'rm')
def curve(p, c, wd):
    pts = []
    for (ax, ay), (bx, by) in zip(p, p[1:]):
        for j in range(25):
            t = j / 24; s = t * t * (3 - 2 * t); pts.append((ax + (bx - ax) * t, ay + (by - ay) * s))
    k.line(pts, c, wd)
curve([(x0, yb - 26), (440, yt), (850, yt), (1010, yt + 112), (1270, yt + 145), (x1, yb - 60)], INK, 6)
lag = [(x0, yb - 26), (270, yb - 44), (620, yt + 6), (850, yt + 4)]
pts = []
for (ax, ay), (bx, by) in zip(lag, lag[1:]):
    n = max(2, int((bx - ax) / 14))
    for j in range(n):
        t = j / n; s = t * t * (3 - 2 * t); pts.append((ax + (bx - ax) * t, ay + (by - ay) * s))
for i in range(0, len(pts) - 1, 2): k.line([pts[i], pts[i + 1]], RED, 4)
k.text(462, yt + 128, 'middle of a thick', 20, True, RED); k.text(462, yt + 153, 'pack heats later', 20, True, RED)
k.line([(440, hh + 26), (440, yb)], RED, 3.5); k.circle(440, yt, 11, RED)
k.text(452, hh + 32, 'Exposure time starts here', 23, True, RED)
k.text(172, yt + 40, 'chamber', 20, True, INK)
heads = ['1  Air out, heat up', '2  Exposure', '3  Exhaust', '4  Drying', '5  Cool down']
body = ['Steam pushes the air out through the drain. Air left inside keeps steam off the load.',
        '30 minutes at 250 °F, or 15 minutes at 270 °F. A prevacuum machine gets there in 4 minutes at 270 °F.',
        'Fast for solids, slow for liquids.',
        '15 to 30 minutes. A wet pack counts as contaminated.',
        'Pressure at zero, door open slowly, heat gloves on. Liquids rest 10 to 20 minutes.']
ty = yb + 18
for i in range(5):
    a, b = edges[i], edges[i + 1]
    k.box((a + 3, yb + 4, b - 3, yb + 10), 2, fill=cols[i])
    k.text(a + 8, ty + 6, heads[i], 22, True, cols[i])
    hg = k.para(a + 8, ty + 40, body[i], b - a - 22, 20.5, False, INK)
    print(heads[i], 'text w', k.tw(heads[i], 22, True), 'room', b - a - 14, 'height', hg, 'end', ty + 40 + hg)
print('limit', h - fh - 10)
D.footer(k, spec, w, h - fh, True)
if k.problems: print(k.problems)
im = k.img.resize((w, h), Image.LANCZOS)
im.save('F:/ubersuggest/studydex-cf/tools/graphics/autoclave-sterilization/diagram.png'); im.save('F:/ubersuggest/studydex-cf/public/guides/autoclave-sterilization/diagram.webp', quality=88)
