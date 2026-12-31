"""How a Marine's rack can grow in one enlistment (plain stripes, not service artwork). Run: python -I draw.py"""
import sys, json, os
sys.path.insert(0, 'F:/ubersuggest/graphics-tools')
import diagram as D
from diagram import Ink, S, M, INK, MUTED, WHITE, LINE, HEAD, HEAD_2
D.BRAND, D.SITE = 'StudyDex', 'studydex.io'
HERE = os.path.dirname(os.path.abspath(__file__))
ST = json.load(open(HERE + '/stripes.json'))
spec = {'kicker': 'First enlistment', 'title': 'How a Marine ribbon rack can grow in four years',
        'subtitle': 'An example, not a promise: clean record, one 90-day deployment, one cited unit, one achievement medal.', 'slug': 'study-guides/military-standards/usmc-ribbons',
        'source': 'SECNAV M-1650.1 (Aug 16, 2019), MCO 1020.34H (May 1, 2018), ALCOAST 433/22. Simplified stripes.'}
w, h = 1600, 900
k = Ink(w, h)
hh = D.header(k, spec, w, True); fh = D.footer(k, spec, w, 0, False)
top = hh + 24; bot = h - fh - 24
n = 4; gap = 22; cw = (w - 2 * M - (n - 1) * gap) / n
RW, RH, GX, GY = 98, 32, 6, 7
def rib(x, y, key, num):
    def r(a, b, c, d, col): k.d.rectangle((round(a * S), round(b * S), round(c * S) - 1, round(d * S) - 1), fill=col)
    st = ST[key]
    for i, c in enumerate(st): r(x + RW * i / len(st), y, x + RW * (i + 1) / len(st), y + RH, c)
    k.d.rectangle((x * S, y * S, (x + RW) * S, (y + RH) * S), outline=(90, 90, 90), width=S)
cards = [
 ('Boot camp', 'Graduation day', [], ['No ribbon is automatic now.', 'The old starter ribbon,', 'National Defense, closed', 'at the end of 2022.']),
 ('Deployment', 'After 90 days overseas', [['SSDR']], ['New: Sea Service', 'Deployment Ribbon.', 'Units based overseas', 'need 12 months instead.']),
 ('Year three', '36 months, clean record', [['MCGCM', 'SSDR']], ['New: Marine Corps Good', 'Conduct Medal. It goes in', 'front of the deployment', 'ribbon.']),
 ('End of tour', 'Awards that need approval', [['NMCAM'], ['MUCN', 'MCGCM', 'SSDR']], ['New: Achievement Medal', 'and Meritorious Unit', 'Commendation. The odd', 'ribbon goes on top.'])]
for c, (name, sub, rows, notes) in enumerate(cards):
    x = M + c * (cw + gap)
    k.box((x, top, x + cw, bot), 14, fill=WHITE, outline=LINE, width=2)
    k.circle(x + 42, top + 44, 20, HEAD_2); k.text(x + 42, top + 44, str(c + 1), 24, True, WHITE, 'mm')
    k.text(x + 74, top + 26, name, 30, True, HEAD)
    k.text(x + 24, top + 78, sub, 21, False, MUTED)
    ry = top + 142; rx = x + cw / 2
    k.box((x + 14, top + 118, x + cw - 14, top + 242), 10, fill=(243, 245, 249), outline=LINE, width=1)
    if not rows:
        k.text(rx, top + 180, 'Empty rack', 24, True, MUTED, 'mm')
    else:
        y = top + 180 - (len(rows) * RH + (len(rows) - 1) * GY) / 2
        for row in rows:
            rw = len(row) * RW + (len(row) - 1) * GX; xx = rx - rw / 2
            for key in row: rib(xx, y, key, 0); xx += RW + GX
            y += RH + GY
    k.text(x + 24, top + 262, 'What changed', 21, True, HEAD_2)
    for i, s in enumerate(notes): k.text(x + 24, top + 294 + i * 30, s, 22, False, INK)
for c, order in enumerate([['Nothing to sort yet'], ['1. Sea Service Deployment'], ['1. Good Conduct Medal', '2. Sea Service Deployment'], ['1. Achievement Medal', '2. Meritorious Unit', '3. Good Conduct Medal', '4. Sea Service Deployment']]):
    x = M + c * (cw + gap)
    k.line([(x + 24, top + 424), (x + cw - 24, top + 424)], LINE, 2)
    k.text(x + 24, top + 434, 'Order, highest first' if c else 'Order', 20, True, HEAD_2)
    for i, s in enumerate(order): k.text(x + 24, top + 462 + i * 22, s, 18, False, INK)
D.footer(k, spec, w, h - fh, True)
print(k.problems, top, bot, cw)
k.img.resize((w, h), D.Image.LANCZOS).save('F:/ubersuggest/studydex-cf/public/guides/usmc-ribbons/diagram.webp', quality=88, method=6)
