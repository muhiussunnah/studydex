"""Order of draw: venous row of six tubes, capillary row of four. Run: python -I diagram.py"""
import sys, os
sys.path.insert(0, 'F:/ubersuggest/graphics-tools')
import diagram as D
from diagram import Ink, S, M, INK, MUTED, WHITE, LINE
from PIL import Image
D.BRAND, D.SITE = 'StudyDex', 'studydex.io'
spec = {'kicker': 'Phlebotomy', 'title': 'Order of draw: vein and fingerstick',
        'subtitle': 'The vein order ends with EDTA and gray. The fingerstick order starts with EDTA', 'slug': 'study-guides/anatomy-nursing/order-of-draw',
        'source': 'CLSI public summary; Croatian Society of Medical Biochemistry, 2015; inversions: BD tube chart (2010 copy, Texas DSHS)'}
w, h = 1600, 900
k = Ink(w, h)
hh = D.header(k, spec, w, True); fh = D.footer(k, spec, w, 0, False)
def tube(x, y, cap, tw=80, th=162, bottle=False):
    body = (246, 238, 238)
    k.box((x, y + 30, x + tw, y + th), 22, fill=body, outline=(196, 178, 178), width=2)
    k.box((x + 5, y + 62, x + tw - 5, y + th - 5), 18, fill=(168, 48, 48))
    k.box((x - 5, y, x + tw + 5, y + 40), 8, fill=cap, outline=(120, 130, 134), width=1)
y = hh + 22
k.text(M, y, 'From a vein (venipuncture)', 27, True, INK); y += 44
v = [('1', 'Blood culture', 'bottles or yellow SPS', '', (233, 213, 96)), ('2', 'Light blue', 'sodium citrate', '3 to 4 times', (126, 190, 226)), ('3', 'Red or gold', 'serum, clot activator', '5 times', (194, 48, 44)),
     ('4', 'Green', 'heparin', '8 to 10 times', (48, 140, 84)), ('5', 'Lavender or pink', 'EDTA', '8 to 10 times', (152, 116, 186)), ('6', 'Gray', 'fluoride, oxalate', '8 to 10 times', (140, 146, 150))]
g = 14; cw = (w - 2 * M - g * 5) / 6
for i, (n, a, b, c, col) in enumerate(v):
    x = M + i * (cw + g)
    k.box((x, y, x + cw, y + 300), 12, fill=(238, 244, 246))
    k.box((x + 12, y + 12, x + 56, y + 56), 22, fill=(15, 78, 88)); k.text(x + 34, y + 34, n, 26, True, WHITE, 'mm')
    tube(x + cw / 2 - 40, y + 20, col)
    k.text(x + cw / 2, y + 212, a, 25, True, INK, 'mm'); k.text(x + cw / 2, y + 243, b, 20, False, INK, 'mm')
    k.text(x + cw / 2, y + 274, ('mix ' + c) if c else 'aerobic bottle first', 20, False, MUTED, 'mm')
    for t, s, bo in ((a, 25, True), (b, 20, False)):
        if k.tw(t, s, bo) > cw - 12: print('WIDE', t)
y += 300 + 30
k.text(M, y, 'From a fingerstick or heelstick (capillary)', 27, True, INK); y += 44
c = [('1', 'Blood gas', 'capillary tube', (214, 220, 222)), ('2', 'Lavender', 'EDTA', (152, 116, 186)), ('3', 'Green, gray', 'other additives', (48, 140, 84)), ('4', 'Red or gold', 'serum, always last', (194, 48, 44))]
cw2 = (w - 2 * M - g * 3) / 4; bh = 118
for i, (n, a, b, col) in enumerate(c):
    x = M + i * (cw2 + g); hot = i in (1, 3)
    k.box((x, y, x + cw2, y + bh), 12, fill=(252, 242, 224) if hot else (238, 244, 246))
    k.box((x + 14, y + bh / 2 - 22, x + 58, y + bh / 2 + 22), 22, fill=(15, 78, 88)); k.text(x + 36, y + bh / 2, n, 26, True, WHITE, 'mm')
    k.box((x + 76, y + 24, x + 104, y + bh - 24), 8, fill=col, outline=(120, 130, 134), width=1)
    k.text(x + 124, y + 42, a, 25, True, INK, 'lm'); k.text(x + 124, y + 78, b, 21, False, INK, 'lm')
y += bh
print('end', y, 'limit', h - fh)
D.footer(k, spec, w, h - fh, True)
k.img.resize((w, h), Image.LANCZOS).save(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'diagram.png'))
