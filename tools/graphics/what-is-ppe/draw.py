"""PPE from head to toe: own simple figure with callouts. Run: python -I draw.py"""
import sys
sys.path.insert(0, 'F:/ubersuggest/graphics-tools')
import diagram as D
from diagram import Ink, S, M, INK, MUTED, WHITE, LINE, HEAD_2
from PIL import Image
D.BRAND, D.SITE = 'StudyDex', 'studydex.io'
ROOT = 'F:/ubersuggest/studydex-cf'
spec = {'kicker': 'PPE meaning', 'title': 'Personal protective equipment, head to foot',
        'subtitle': 'Eight things PPE can protect, the usual gear and the OSHA section behind it', 'slug': 'study-guides/osha-safety/what-is-ppe',
        'source': '29 CFR 1910.95, 1910.132 to 1910.138, 1910.140 and 1926.651(d), eCFR current to December 29, 2026'}
SKIN, SHIRT, PANT, VEST, STRAP = (214, 176, 142), (84, 104, 112), (58, 74, 80), (247, 148, 29), (30, 40, 44)
w, h = 1600, 900
k = Ink(w, h)
hh = D.header(k, spec, w, True); fh = D.footer(k, spec, w, 0, False)
top = hh + 22
cx = 800
# figure
hy = top + 74
k.box((cx - 62, hy + 78, cx + 62, hy + 292), 26, fill=SHIRT)            # torso
k.box((cx - 104, hy + 86, cx - 68, hy + 268), 18, fill=SHIRT)           # arms
k.box((cx + 68, hy + 86, cx + 104, hy + 268), 18, fill=SHIRT)
k.box((cx - 60, hy + 262, cx - 6, hy + 446), 14, fill=PANT)              # legs
k.box((cx + 6, hy + 262, cx + 60, hy + 446), 14, fill=PANT)
k.box((cx - 56, hy + 82, cx + 56, hy + 250), 18, fill=VEST)              # vest
k.box((cx - 8, hy + 82, cx + 8, hy + 250), 0, fill=SHIRT)
for yy in (150, 210):
    k.d.rectangle(((cx - 56) * S, (hy + yy) * S, (cx - 8) * S, (hy + yy + 13) * S), fill=(236, 240, 180))
    k.d.rectangle(((cx + 8) * S, (hy + yy) * S, (cx + 56) * S, (hy + yy + 13) * S), fill=(236, 240, 180))
k.line([(cx - 42, hy + 82), (cx - 30, hy + 250)], STRAP, 6)              # harness
k.line([(cx + 42, hy + 82), (cx + 30, hy + 250)], STRAP, 6)
k.line([(cx - 38, hy + 134), (cx + 38, hy + 134)], STRAP, 6)
k.box((cx - 106, hy + 262, cx - 64, hy + 312), 16, fill=(196, 52, 40))   # gloves
k.box((cx + 64, hy + 262, cx + 106, hy + 312), 16, fill=(196, 52, 40))
k.box((cx - 76, hy + 432, cx - 4, hy + 472), 12, fill=(110, 66, 34))     # boots
k.box((cx + 4, hy + 432, cx + 76, hy + 472), 12, fill=(110, 66, 34))
k.box((cx - 16, hy + 40, cx + 16, hy + 90), 8, fill=SKIN)                # neck
k.circle(cx, hy + 14, 42, SKIN)                                          # head
k.box((cx - 52, hy - 2, cx - 36, hy + 36), 7, fill=(196, 52, 40))        # ear muffs
k.box((cx + 36, hy - 2, cx + 52, hy + 36), 7, fill=(196, 52, 40))
k.d.pieslice(((cx - 48) * S, (hy - 52) * S, (cx + 48) * S, (hy + 44) * S), 180, 360, fill=(255, 196, 61))   # helmet
k.box((cx - 58, hy - 9, cx + 58, hy + 1), 5, fill=(232, 168, 30))
k.box((cx - 34, hy + 6, cx - 3, hy + 23), 6, fill=(214, 238, 244), outline=INK, width=2)   # glasses
k.box((cx + 3, hy + 6, cx + 34, hy + 23), 6, fill=(214, 238, 244), outline=INK, width=2)
k.line([(cx - 4, hy + 13), (cx + 4, hy + 13)], INK, 3)
k.box((cx - 24, hy + 29, cx + 24, hy + 57), 12, fill=WHITE, outline=MUTED, width=2)        # respirator
# callouts
bw, bh, gap = 496, 124, 13
L = [('Eyes and face', 'Flying chips, splash, welding light', 'Safety glasses, goggles, face shield', '1910.133', (cx - 34, hy + 14)),
     ('Lungs', 'Harmful dust, fumes, vapors, low oxygen', 'Respirator under a written program', '1910.134', (cx - 24, hy + 44)),
     ('Hands', 'Cuts, chemicals, heat, live parts', 'Gloves chosen for that exact hazard', '1910.138, .137', (cx - 106, hy + 288)),
     ('Feet', 'Falling or rolling objects, nails, shock', 'Safety-toe or puncture-resistant boots', '1910.136', (cx - 76, hy + 452))]
R = [('Head', 'Falling objects, exposed conductors', 'Hard hat or safety helmet', '1910.135', (cx + 46, hy - 24)),
     ('Ears', 'Noise averaging 85 dBA or more', 'Earplugs or earmuffs', '1910.95', (cx + 52, hy + 18)),
     ('Body', 'Heat, chemicals, blood, moving traffic', 'Coveralls, apron, reflective vest', '1910.132, 1926.651', (cx + 56, hy + 190)),
     ('Falls', 'An edge no guardrail protects', 'Body harness, lanyard and anchor', '1910.140', (cx + 32, hy + 226))]
for side, items in (('L', L), ('R', R)):
    for i, (t, hz, gear, rule, pt) in enumerate(items):
        x = M if side == 'L' else w - M - bw
        y = top + i * (bh + gap)
        k.box((x, y, x + bw, y + bh), 10, fill=WHITE, outline=LINE, width=2)
        k.box((x, y, x + 8, y + bh), 4, fill=HEAD_2)
        k.text(x + 26, y + 14, t, 26, True, HEAD_2)
        k.text(x + bw - 20, y + 19, rule, 20, True, MUTED, 'ra')
        k.text(x + 26, y + 51, hz, 21, False, MUTED)
        k.text(x + 26, y + 82, gear, 23, True, INK)
        for s, z, b in ((hz, 21, False), (gear, 23, True)):
            if k.tw(s, z, b) > bw - 46: print('WIDE', s)
        ex = x + bw if side == 'L' else x
        ey = y + bh / 2
        k.line([(ex, ey), (ex + (26 if side == 'L' else -26), ey), pt], HEAD_2, 2)
        k.circle(pt[0], pt[1], 5, HEAD_2, WHITE, 2)
D.footer(k, spec, w, h - fh, True)
print('bottom', hy + 472, 'limit', h - fh, 'callouts end', top + 4 * bh + 3 * gap)
im = k.img.resize((w, h), Image.LANCZOS)
im.save('diagram.png'); im.save(f'{ROOT}/public/guides/what-is-ppe/diagram.webp', quality=88)
