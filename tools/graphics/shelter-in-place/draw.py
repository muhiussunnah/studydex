"""House cross-section: where to go for each hazard. Run: python -I draw.py"""
import sys
sys.path.insert(0, 'F:/ubersuggest/graphics-tools')
import diagram as D
from diagram import Ink, S, M, INK, MUTED, WHITE, LINE
from PIL import Image
D.BRAND, D.SITE = 'StudyDex', 'studydex.io'
spec = {'kicker': 'Shelter in place', 'title': 'Down for wind, up for water',
        'subtitle': 'The order is the same. The right spot in the building changes with the hazard', 'slug': 'study-guides/fema-ics-nims/shelter-in-place',
        'source': 'FEMA shelter-in-place pictogram guidance (May and November 2021); Ready.gov pages on hazardous materials, floods and radiation (2025-2026)'}
w, h = 1600, 900
k = Ink(w, h)
hh = D.header(k, spec, w, True); fh = D.footer(k, spec, w, 0, False)
TEAL, AMB, RED, BLU, PUR = (15, 109, 122), (176, 104, 10), (180, 35, 24), (38, 92, 160), (96, 66, 140)
SOIL, WALL, ROOM = (222, 212, 196), (120, 132, 138), (255, 255, 255)
R = lambda a, b, c, d, f: k.d.rectangle([a * S, b * S, c * S, d * S], fill=f)
def tag(x, y, s, c, r=22):
    k.circle(x, y, r, c, WHITE, 3); k.text(x, y, s, 24, True, WHITE, 'mm')
gy = 604                                    # ground
hx0, hx1 = 100, 560
R(M, gy, 1000, 770, SOIL)
# roof and attic
k.d.polygon([((hx0 - 26) * S, 362 * S), (330 * S, 236 * S), ((hx1 + 26) * S, 362 * S)], fill=(203, 213, 218))
# floors
def room(x0, y0, x1, y1, f=ROOM): R(x0, y0, x1, y1, WALL); R(x0 + 5, y0 + 5, x1 - 5, y1 - 5, f)
room(hx0, 362, hx1, 486, (226, 236, 248))      # upper floor
room(hx0, 481, hx1, gy)                        # first floor
room(hx0, gy - 5, hx1, 742, (226, 241, 241))   # basement
# interior sealed room on the first floor
R(250, 481, 410, gy, AMB); R(256, 487, 404, gy - 6, (252, 242, 224))
for wx in (128, 178, 440, 498): R(wx, 512, wx + 34, 556, (196, 220, 236))
for wx in (128, 498): R(wx, 392, wx + 34, 436, (196, 220, 236))
k.text(330, 312, 'Closed attic', 22, True, RED, 'mm'); k.text(330, 340, 'never in a flood', 19, False, RED, 'mm')
k.text(330, 392, 'Highest floor', 22, True, BLU, 'mm'); tag(330, 440, '2', BLU)
tag(330, 520, '3', AMB); k.text(330, 566, 'Inner room', 21, True, AMB, 'mm')
tag(206, 652, '1', TEAL); k.text(206, 700, 'Tornado, high wind', 20, True, TEAL, 'mm')
tag(446, 652, '4', PUR); k.text(446, 700, 'Nuclear fallout', 20, True, PUR, 'mm')
k.text(330, 756, 'Basement or lowest floor', 20, False, INK, 'mm')
# mobile home
mx0, mx1 = 650, 960
for px in (680, 790, 910): R(px, gy - 24, px + 18, gy, WALL)
room(mx0, 492, mx1, gy - 22, (252, 233, 231))
R(mx0 - 10, 478, mx1 + 10, 494, WALL)
for wx in (672, 720, 862, 910): R(wx, 512, wx + 30, 546, (196, 220, 236))
R(786, 512, 830, gy - 27, (214, 190, 186))
k.text(805, 300, 'Mobile or', 24, True, INK, 'mm'); k.text(805, 330, 'manufactured home', 24, True, INK, 'mm')
k.box((680, 356, 930, 440), 12, fill=RED); k.text(805, 382, 'Tornado or hurricane:', 21, False, WHITE, 'mm'); k.text(805, 414, 'LEAVE', 30, True, WHITE, 'mm')
k.para(650, 634, 'Go to a safe room, storm shelter or sturdy building.', 330, 21, False, INK)
# right panel
px = 1040; pw = w - M - px
rows = [('1', TEAL, 'Tornado or high wind: go down', 'Small inner room without windows, on the lowest level.'),
        ('2', BLU, 'Flood or storm surge: go up', 'Highest level, never a closed attic. Roof only if you must, then call 911.'),
        ('3', AMB, 'Chemical release: go in', 'Above-ground inner room. Air systems off. Seal gaps if officials say so.'),
        ('4', PUR, 'Nuclear fallout: go deep', 'Basement, or the middle of a brick or concrete building. 24 hours.')]
y = hh + 22; rh = (h - fh - 10 - y) / 4
for i, (nr, c, t, b) in enumerate(rows):
    yy = y + i * rh
    tag(px + 24, yy + 26, nr, c, 23)
    k.text(px + 62, yy + 10, t, 26, True, INK)
    k.para(px + 62, yy + 48, b, pw - 62, 22, False, INK)
    if i < 3: k.line([(px, yy + rh - 10), (w - M, yy + rh - 10)], LINE, 1)
D.footer(k, spec, w, h - fh, True)
im = k.img.resize((w, h), Image.LANCZOS)
im.save('F:/ubersuggest/studydex-cf/public/guides/shelter-in-place/diagram.webp', quality=88); print(k.problems, im.size)
