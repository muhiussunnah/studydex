"""Army Service Ribbon stripes and the graduation rack before and after 2023 (plain stripes). Run: python -I draw.py"""
import sys, json, os
sys.path.insert(0, 'F:/ubersuggest/graphics-tools')
import diagram as D
from diagram import Ink, S, M, INK, MUTED, WHITE, LINE, HEAD, HEAD_2
D.BRAND, D.SITE = 'StudyDex', 'studydex.io'
HERE = os.path.dirname(os.path.abspath(__file__))
ST = json.load(open(HERE + '/stripes.json'))
spec = {'kicker': 'Army Service Ribbon', 'title': 'The rainbow ribbon, and what stands next to it',
        'subtitle': 'Stripe widths in 32nds of an inch, and the graduation rack before and after the end of 2022.', 'slug': 'study-guides/military-standards/army-service-ribbon',
        'source': '32 CFR 578.41 (2008 edition) for the stripes; AR 600-8-22, May 11, 2026, paragraphs 2-10, 4-2 and 5-3 to 5-6.'}
w, h = 1600, 900
k = Ink(w, h)
hh = D.header(k, spec, w, True); fh = D.footer(k, spec, w, 0, False)
top = hh + 24; bot = h - fh - 24
def rib(x, y, RW, RH, key):
    st = ST[key]
    for i, c in enumerate(st): k.d.rectangle((round((x + RW * i / len(st)) * S), round(y * S), round((x + RW * (i + 1) / len(st)) * S) - 1, round((y + RH) * S) - 1), fill=c)
    k.d.rectangle((x * S, y * S, (x + RW) * S, (y + RH) * S), outline=(90, 90, 90), width=S)
# big ribbon
bh = 232
k.box((M, top, w - M, top + bh), 14, fill=WHITE, outline=LINE, width=2)
k.text(M + 28, top + 18, 'The nine stripes of the Army Service Ribbon', 28, True, HEAD)
bx, bw, by, bhh = M + 28, w - 2 * M - 56, top + 66, 84
rib(bx, by, bw, bhh, 'ASR')
names = [('Scarlet', 7, 14), ('Orange', 5, 10), ('Yellow', 3, 6), ('Green', 4, 8), ('Blue', 6, 12), ('Green', 4, 8), ('Yellow', 3, 6), ('Orange', 5, 10), ('Scarlet', 7, 14)]
p = 0
for n, a, u in names:
    cx = bx + bw * (p + u / 2) / 88; p += u
    k.text(cx, by + bhh + 24, n, 21, True, INK, 'mm'); k.text(cx, by + bhh + 50, f'{a}/32', 20, False, MUTED, 'mm')
# racks
t2 = top + bh + 22; gap = 22; cw = (w - 2 * M - 2 * gap) / 3
RW, RH, GX, GY = 126, 38, 6, 8
cards = [('Trained 2001 to 2022', [['NDSM', 'ASR']], ['National Defense Service Medal', 'and Army Service Ribbon.', 'Both came with service and training.']),
         ('Training now', [['ASR']], ['Army Service Ribbon only.', 'It is worn after AIT, OSUT or the', 'officer branch course.']),
         ('Example after three years', [['AAM'], ['AGCM', 'ASR', 'OSR']], ['Achievement Medal, Good Conduct', 'Medal, Army Service Ribbon,', 'Overseas Service Ribbon.'])]
for c, (name, rows, notes) in enumerate(cards):
    x = M + c * (cw + gap)
    k.box((x, t2, x + cw, bot), 14, fill=WHITE, outline=LINE, width=2)
    k.text(x + 24, t2 + 16, name, 26, True, HEAD)
    k.box((x + 16, t2 + 58, x + cw - 16, t2 + 176), 10, fill=(243, 245, 249), outline=LINE, width=1)
    y = t2 + 117 - (len(rows) * RH + (len(rows) - 1) * GY) / 2
    for row in rows:
        rw = len(row) * RW + (len(row) - 1) * GX; xx = x + cw / 2 - rw / 2
        for key in row: rib(xx, y, RW, RH, key); xx += RW + GX
        y += RH + GY
    for i, s in enumerate(notes): k.text(x + 24, t2 + 192 + i * 30, s, 22, False, INK)
D.footer(k, spec, w, h - fh, True)
print(k.problems, top, bot, t2)
k.img.resize((w, h), D.Image.LANCZOS).save('F:/ubersuggest/studydex-cf/public/guides/army-service-ribbon/diagram.webp', quality=88, method=6)
