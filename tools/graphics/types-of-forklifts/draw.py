"""Seven forklift classes as simple own side-view shapes. Run: python -I draw.py (in this folder)"""
import sys
sys.path.insert(0, 'F:/ubersuggest/graphics-tools')
import diagram as D
from diagram import Ink, S, M, INK, MUTED, WHITE, LINE
from PIL import Image
D.BRAND, D.SITE = 'StudyDex', 'studydex.io'
spec = {'kicker': 'Types of forklifts', 'title': 'The seven forklift classes, side by side',
        'subtitle': 'Power source, tires and how you ride decide the class', 'slug': 'study-guides/osha-safety/types-of-forklifts',
        'source': 'OSHA Powered Industrial Trucks eTool (class names); uses from Texas DWC HS02-004C and MMH. Simplified shapes by StudyDex, not to scale'}
w, h = 1600, 900
k = Ink(w, h)
hh = D.header(k, spec, w, True); fh = D.footer(k, spec, w, 0, False)
TEAL, ORANGE, GREEN, DARK, GRAY, WOOD = (15, 109, 122), (196, 98, 12), (31, 122, 77), (38, 48, 52), (150, 163, 167), (190, 150, 98)
def R(x0, y0, x1, y1, c, r=3): k.box((x0, y0, x1, y1), r, fill=c)
def P(pts, c): k.d.polygon([(x * S, y * S) for x, y in pts], fill=c)
def L(pts, c, wd=4): k.line(pts, c, wd)
def wheel(x, y, r, hub=True):
    k.circle(x, y, r, DARK)
    if hub: k.circle(x, y, r * .45, (205, 212, 214))
def load(x, y, hgt=34, wd=52):
    R(x, y - hgt, x + wd, y - 6, WOOD, 2); R(x - 2, y - 6, x + wd + 2, y, (128, 96, 56), 1)
def man(x, y, c=INK, s=1.0, stand=False):
    k.circle(x, y, 8 * s, c)
    if stand: R(x - 7 * s, y + 10 * s, x + 7 * s, y + 52 * s, c, 5)
    else:
        R(x - 7 * s, y + 10 * s, x + 7 * s, y + 34 * s, c, 5); R(x - 7 * s, y + 28 * s, x + 20 * s, y + 36 * s, c, 4)
def counter(x, g, c, tr, bottle=False, big=False):
    """x = left edge, g = ground line"""
    b = g - tr
    P([(x, b), (x, b - 40), (x + 22, b - 52), (x + 52, b - 52), (x + 60, b - 24), (x + 128, b - 24), (x + 128, b)], c)
    L([(x + 38, b - 50), (x + 48, b - 104)], DARK, 4); L([(x + 122, b - 24), (x + 112, b - 104)], DARK, 4); L([(x + 42, b - 104), (x + 118, b - 104)], DARK, 6)
    man(x + 76, b - 74)
    L([(x + 98, b - 44), (x + 112, b - 28)], DARK, 4)
    if bottle: R(x - 2, b - 66, x + 40, b - 48, (120, 132, 136), 8)
    L([(x + 140, g - 4), (x + 140, b - 112)], DARK, 9)
    L([(x + 144, g - 14), (x + 214, g - 14)], DARK, 5); load(x + 152, g - 17, 46, 56)
    wheel(x + 24, g - tr * .9, tr * .9); wheel(x + 108, g - tr, tr)
def reach(x, g, c):
    R(x, g - 74, x + 62, g - 12, c, 4); L([(x + 4, g - 74), (x + 4, g - 128)], DARK, 4); L([(x + 62, g - 74), (x + 62, g - 128)], DARK, 4); L([(x, g - 128), (x + 68, g - 128)], DARK, 6)
    man(x + 34, g - 108, stand=True)
    L([(x + 74, g - 6), (x + 74, g - 142)], DARK, 9); R(x + 78, g - 14, x + 178, g - 6, c, 2)
    L([(x + 78, g - 92), (x + 98, g - 76), (x + 78, g - 62), (x + 98, g - 76)], DARK, 3)
    L([(x + 98, g - 100), (x + 98, g - 58)], DARK, 5); L([(x + 98, g - 58), (x + 164, g - 58)], DARK, 5); load(x + 106, g - 61, 44, 54)
    wheel(x + 16, g - 11, 11); wheel(x + 170, g - 8, 8)
    for xx in (x + 212, x + 262): L([(xx, g), (xx, g - 142)], (196, 98, 12), 6)
    for yy in (g - 58, g - 118): L([(x + 209, yy), (x + 265, yy)], (196, 98, 12), 5)
    load(x + 214, g - 61, 36, 44)
def walkie(x, g, c):
    man(x, g - 78, stand=True); R(x - 7, g - 30, x - 1, g, INK, 2); R(x + 2, g - 30, x + 8, g, INK, 2)
    L([(x + 6, g - 58), (x + 34, g - 56)], INK, 5); L([(x + 34, g - 58), (x + 64, g - 34)], DARK, 5)
    R(x + 60, g - 52, x + 100, g - 10, c, 5); R(x + 98, g - 18, x + 196, g - 10, DARK, 2); load(x + 112, g - 20, 56, 78)
    wheel(x + 78, g - 9, 9); wheel(x + 184, g - 6, 6)
def tug(x, g, c):
    P([(x, g - 14), (x, g - 38), (x + 46, g - 38), (x + 56, g - 44), (x + 104, g - 44), (x + 112, g - 14)], c); man(x + 34, g - 72)
    L([(x + 66, g - 62), (x + 78, g - 42)], DARK, 4); wheel(x + 22, g - 15, 15); wheel(x + 92, g - 12, 12)
    for i in range(2):
        a = x - 90 - i * 92
        L([(a + 66, g - 16), (a + 90, g - 16)], DARK, 4); R(a, g - 22, a + 68, g - 14, GRAY, 2); load(a + 6, g - 23, 34, 54); wheel(a + 12, g - 7, 7); wheel(a + 56, g - 7, 7)
def rough(x, g, c):
    R(x + 8, g - 62, x + 150, g - 30, c, 6); R(x + 58, g - 108, x + 106, g - 60, DARK, 5); R(x + 64, g - 102, x + 100, g - 74, (196, 220, 226), 3)
    P([(x + 6, g - 66), (x + 6, g - 80), (x + 214, g - 142), (x + 218, g - 128)], (232, 150, 40)); L([(x + 214, g - 136), (x + 226, g - 104)], DARK, 6)
    L([(x + 226, g - 104), (x + 270, g - 104)], DARK, 5); load(x + 228, g - 107, 30, 42)
    wheel(x + 34, g - 26, 26); wheel(x + 126, g - 26, 26)
CW, CH, G = 355, 274, 20
top = hh + 18
cards = [('I', 'Electric rider', 'Battery truck you sit or stand on. Indoor floors, docks.', GREEN, lambda x, g: counter(x + 70, g, GREEN, 13)),
         ('II', 'Electric narrow aisle', 'Reach truck, order picker, turret truck. Between racks.', GREEN, lambda x, g: reach(x + 40, g, GREEN)),
         ('III', 'Electric hand or hand/rider', 'Walkie pallet truck. Short trips with one pallet.', GREEN, lambda x, g: walkie(x + 80, g, GREEN)),
         ('IV', 'Engine, cushion tires', 'Gas, LP gas or diesel on solid tires. Smooth floors.', TEAL, lambda x, g: counter(x + 70, g, TEAL, 13, True)),
         ('V', 'Engine, pneumatic tires', 'Air-filled tires. Yards, gravel, uneven pavement.', TEAL, lambda x, g: counter(x + 70, g, TEAL, 21, True)),
         ('VI', 'Tractor (tugger)', 'Pulls carts, does not lift. Electric or engine.', TEAL, lambda x, g: tug(x + 218, g, TEAL)),
         ('VII', 'Rough terrain', 'Mast or telescoping boom. Bare ground, building sites.', ORANGE, lambda x, g: rough(x + 40, g, ORANGE))]
for i, (n, nm, tx, c, fn) in enumerate(cards):
    x = M + (i % 4) * (CW + G); y = top + (i // 4) * (CH + 16)
    k.box((x, y, x + CW, y + CH), 10, fill=WHITE, outline=LINE, width=1.5)
    g = y + 164
    L([(x + 18, g + 1), (x + CW - 18, g + 1)], (176, 188, 192), 2)
    fn(x, g)
    tag = 'Class ' + n; tw = k.tw(tag, 20, True) + 24
    k.box((x + 14, y + 176, x + 14 + tw, y + 206), 15, fill=c); k.text(x + 14 + tw / 2, y + 191, tag, 20, True, WHITE, 'mm')
    k.text(x + 14 + tw + 10, y + 191, nm, 19 if len(nm) > 24 else 21, True, INK, 'lm')
    if x + 14 + tw + 10 + k.tw(nm, 19 if len(nm) > 24 else 21, True) > x + CW - 8: print('WIDE', nm)
    hgt = k.para(x + 16, y + 214, tx, CW - 30, 19, False, MUTED)
    if 214 + hgt > CH - 4: print('TALL', nm, hgt)
x = M + 3 * (CW + G); y = top + CH + 16
k.box((x, y, x + CW, y + CH), 10, fill=(253, 243, 224), outline=(233, 170, 60), width=1.5)
k.text(x + 18, y + 18, 'Letters are not classes', 24, True, INK)
yy = y + 58
for t in ('E, ES, EE, EX, G, GS, LP, LPS, D, DS and DY on the nameplate are fire-safety types.', 'They decide where a truck may work, such as a paint room or a grain plant.', 'Training goes by type of truck, not by class number.'):
    yy += k.para(x + 18, yy, t, CW - 34, 19, False, INK) + 13
if yy > y + CH: print('NOTE tall', yy - y - CH)
print('bottom', top + 2 * CH + 16, 'limit', h - fh)
D.footer(k, spec, w, h - fh, True)
if k.problems: print(k.problems)
im = k.img.resize((w, h), Image.LANCZOS)
im.save('F:/ubersuggest/studydex-cf/tools/graphics/types-of-forklifts/diagram.png'); im.save('F:/ubersuggest/studydex-cf/public/guides/types-of-forklifts/diagram.webp', quality=88)
