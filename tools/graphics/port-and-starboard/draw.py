"""Boat from above with the light sectors of 33 CFR 83.21. Run: python -I draw.py"""
import sys
sys.path.insert(0, 'F:/ubersuggest/graphics-tools')
import diagram as D
from diagram import Ink, S, M, INK, MUTED, WHITE, LINE
from PIL import Image
D.BRAND, D.SITE = 'StudyDex', 'studydex.io'
spec = {'kicker': 'Port and starboard', 'title': 'Port is left and red. Starboard is right and green',
        'subtitle': 'Boat from above, facing the bow. Each colored part shows where that light can be seen', 'slug': 'study-guides/boating-license/port-and-starboard',
        'source': 'Inland Navigation Rules 13, 14, 15, 17, 21 and 23 (33 CFR part 83); drawing and summary by StudyDex'}
w, h = 1600, 900
k = Ink(w, h)
hh = D.header(k, spec, w, True); fh = D.footer(k, spec, w, 0, False)
RED, GRN, GRY = (180, 35, 24), (24, 122, 72), (92, 104, 110)
cx, cy, r = 440, 512, 230
box = [(cx - r) * S, (cy - r) * S, (cx + r) * S, (cy + r) * S]
k.d.pieslice(box, 157.5, 270, fill=(249, 214, 210), outline=RED, width=3 * S)
k.d.pieslice(box, 270, 382.5, fill=(207, 236, 218), outline=GRN, width=3 * S)
k.d.pieslice(box, 22.5, 157.5, fill=(232, 237, 240), outline=GRY, width=3 * S)
# hull
P = lambda pts, f, o=None: k.d.polygon([(a * S, b * S) for a, b in pts], fill=f, outline=o)
top, bot = cy - 118, cy + 108
hull = [(cx, top), (cx + 26, top + 40), (cx + 44, top + 88), (cx + 50, top + 140), (cx + 46, bot), (cx - 46, bot), (cx - 50, top + 140), (cx - 44, top + 88), (cx - 26, top + 40)]
P(hull, INK)
inn = [(cx, top + 14), (cx + 20, top + 46), (cx + 36, top + 92), (cx + 41, top + 140), (cx + 38, bot - 8), (cx - 38, bot - 8), (cx - 41, top + 140), (cx - 36, top + 92), (cx - 20, top + 46)]
P(inn, WHITE)
k.line([(cx, top + 14), (cx, bot - 8)], LINE, 2)
k.circle(cx - 36, top + 64, 10, RED, WHITE, 2); k.circle(cx + 36, top + 64, 10, GRN, WHITE, 2)
k.circle(cx, bot, 9, WHITE, INK, 3)
k.text(cx, cy - r - 24, 'BOW (front)', 24, True, INK, 'mm')
k.text(cx, bot + 38, 'STERN (back)', 24, True, INK, 'mm')
k.text(cx, bot + 72, 'white, 135°', 20, False, INK, 'mm')
k.text(cx - 140, cy - 12, 'red', 26, True, RED, 'mm'); k.text(cx - 140, cy + 20, '112.5°', 20, False, INK, 'mm')
k.text(cx + 142, cy - 12, 'green', 26, True, GRN, 'mm'); k.text(cx + 142, cy + 20, '112.5°', 20, False, INK, 'mm')
k.text(cx - r - 18, cy - 90, 'PORT', 30, True, RED, 'rm'); k.text(cx - r - 18, cy - 56, 'left', 24, False, INK, 'rm')
k.text(cx + r + 18, cy - 90, 'STARBOARD', 30, True, GRN, 'lm'); k.text(cx + r + 18, cy - 56, 'right', 24, False, INK, 'lm')
# right panel
px = 985; pw = w - M - px
k.text(px, hh + 26, 'Lights of another motorboat at night', 26, True, INK)
rows = [((RED, GRN), 'Red and green', 'It is coming straight at you. Both boats turn right.'),
        ((RED,), 'Red only', 'Its port side. It moves from your right to your left. Crossing? You give way.'),
        ((GRN,), 'Green only', 'Its starboard side. It moves from your left to your right. Crossing? Keep course and speed.'),
        ((WHITE,), 'White only', 'You see its stern, or a boat at anchor. Catching up? Keep clear.')]
y = hh + 80; rh = (h - fh - 14 - y) / 4
for i, (cs, t, b) in enumerate(rows):
    yy = y + i * rh
    for j, c in enumerate(cs): k.circle(px + 18 + j * 34, yy + 20, 14, c, INK if c == WHITE else c, 3)
    k.text(px + 84, yy + 4, t, 26, True, INK)
    k.para(px + 84, yy + 40, b, pw - 84, 21, False, INK)
    if i < 3: k.line([(px, yy + rh - 12), (w - M, yy + rh - 12)], LINE, 1)
D.footer(k, spec, w, h - fh, True)
im = k.img.resize((w, h), Image.LANCZOS)
im.save('F:/ubersuggest/studydex-cf/public/guides/port-and-starboard/diagram.webp', quality=88); print(k.problems, im.size)
