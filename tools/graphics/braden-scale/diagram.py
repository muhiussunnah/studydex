"""Braden total on one line: 18 boxes from 6 to 23, bands and the cut-off. Run: python -I diagram.py"""
import sys, os
sys.path.insert(0, 'F:/ubersuggest/graphics-tools')
import diagram as D
from diagram import Ink, S, M, INK, MUTED, WHITE, LINE
from PIL import Image
D.BRAND, D.SITE = 'StudyDex', 'studydex.io'
spec = {'kicker': 'Pressure injury risk', 'title': 'Braden Scale: what each total means',
        'subtitle': 'Six subscales add up to 6 to 23. A lower total means more risk', 'slug': 'study-guides/anatomy-nursing/braden-scale',
        'source': 'Braden form (1988) as hosted by the Indiana Department of Health; cut-off: Bergstrom and others, 1998; bradenscale.com FAQ'}
w, h = 1600, 900
k = Ink(w, h)
hh = D.header(k, spec, w, True); fh = D.footer(k, spec, w, 0, False)
bands = [(6, 9, 'Severe risk', '9 or less', (180, 35, 24), (252, 233, 231)), (10, 12, 'High risk', '10 to 12', (161, 92, 7), (252, 242, 224)),
         (13, 14, 'Moderate', '13 to 14', (138, 109, 0), (250, 245, 214)), (15, 18, 'Mild risk', '15 to 18', (15, 109, 122), (220, 238, 240)),
         (19, 23, 'Above the cut-off', '19 to 23', (31, 122, 77), (226, 243, 233))]
n = 18; gap = 8; cw = (w - 2 * M - gap * (n - 1)) / n
top = hh + 96; bh = 92
X = lambda v: M + (v - 6) * (cw + gap)
for a, b, name, rng, fg, bg in bands:
    x0, x1 = X(a), X(b) + cw
    for v in range(a, b + 1):
        k.box((X(v), top, X(v) + cw, top + bh), 8, fill=fg); k.text(X(v) + cw / 2, top + bh / 2, v, 36, True, WHITE, 'mm')
    k.box((x0, top + bh + 12, x1, top + bh + 100), 8, fill=bg)
    k.text((x0 + x1) / 2, top + bh + 40, name, 25, True, fg, 'mm'); k.text((x0 + x1) / 2, top + bh + 75, rng, 22, False, INK, 'mm')
    if k.tw(name, 25, True) > x1 - x0 - 8: print('WIDE', name)
cx = X(18) + cw + gap / 2
k.line([(M, top - 22), (cx - 6, top - 22)], INK, 4)
k.line([(cx, top - 58), (cx, top + bh + 6)], INK, 5)
k.text(M, top - 36, 'At risk: 18 or below on the usual adult cut-off', 25, True, INK, 'ld')
y = top + bh + 146
k.text(M, y, 'Where the points come from', 26, True)
y += 48
subs = [('Sensory perception', '1 to 4'), ('Moisture', '1 to 4'), ('Activity', '1 to 4'), ('Mobility', '1 to 4'), ('Nutrition', '1 to 4'), ('Friction and shear', '1 to 3')]
g = 16; sw = (w - 2 * M - g * 5) / 6
for i, (a, b) in enumerate(subs):
    x = M + i * (sw + g); last = i == 5
    k.box((x, y, x + sw, y + 96), 10, fill=(252, 242, 224) if last else (234, 239, 240))
    k.text(x + sw / 2, y + 32, a, 22, True, INK, 'mm'); k.text(x + sw / 2, y + 68, b, 26, True, (161, 92, 7) if last else (15, 109, 122), 'mm')
y += 122
k.text(M, y, 'Lowest total: 6 x 1 = 6. Highest total: 5 x 4 + 3 = 23, because friction and shear has only three levels.', 23, False, MUTED)
D.footer(k, spec, w, h - fh, True)
print('end', y + 30, 'limit', h - fh)
k.img.resize((w, h), Image.LANCZOS).save(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'diagram.png'))
