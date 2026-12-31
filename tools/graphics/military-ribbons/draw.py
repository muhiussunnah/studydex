"""Two ribbon racks from the same service history (plain stripes, not service artwork). Run: python -I draw.py"""
import sys, json, os
sys.path.insert(0, 'F:/ubersuggest/graphics-tools')
import diagram as D
from diagram import Ink, S, M, INK, MUTED, WHITE, LINE, HEAD, HEAD_2
D.BRAND, D.SITE = 'StudyDex', 'studydex.io'
HERE = os.path.dirname(os.path.abspath(__file__))
ST = json.load(open(HERE + '/stripes.json'))
GOLD = (176, 132, 28)
spec = {'kicker': 'Order of precedence', 'title': 'Same service history, two different racks',
        'subtitle': 'Eight matching awards. The Army moves unit awards to the other side and ranks the overseas ribbon lower.', 'slug': 'study-guides/military-standards/military-ribbons',
        'source': 'AR 600-8-22 (May 11, 2026), DA PAM 670-1 (Jan 26, 2021), Navy awards precedence list. Simplified stripes.'}
def rib(k, x, y, w, h, key, n, label, frame=False):
    """n = place in the list of that chest"""
    def r(a, b, c, d, col): k.d.rectangle((round(a * S), round(b * S), round(c * S) - 1, round(d * S) - 1), fill=col)
    if frame:
        r(x - 5, y - 5, x + w + 5, y + h + 5, GOLD)
    if key == 'PUCN':
        for i, (c, a, b) in enumerate([('#14224a', 0, .25), ('#d9ae2b', .25, .75), ('#b3202c', .75, 1)]): r(x, y + h * a, x + w, y + h * b, c)
    else:
        st = ST[key]
        for i, c in enumerate(st): r(x + w * i / len(st), y, x + w * (i + 1) / len(st), y + h, c)
    k.d.rectangle((x * S, y * S, (x + w) * S, (y + h) * S), outline=(90, 90, 90), width=S)
    k.text(x + w / 2, y + h + 17, f'{n}. {label}', 18, False, INK, 'mm')
w, h = 1600, 900
k = Ink(w, h)
hh = D.header(k, spec, w, True); fh = D.footer(k, spec, w, 0, False)
top = hh + 24; bot = h - fh - 24
cw = (w - 2 * M - 30) / 2
RW, RH, GX, GY = 190, 52, 18, 40
for c, (name, sub) in enumerate([('Army', '6 ribbons on the left chest, 2 unit awards on the right'), ('Navy', '8 ribbons, all on the left chest')]):
    x = M + c * (cw + 30)
    k.box((x, top, x + cw, bot), 14, fill=WHITE, outline=LINE, width=2)
    k.text(x + 28, top + 20, name, 34, True, HEAD)
    k.text(x + 28, top + 64, sub, 21, False, MUTED)
def rows(x0, width, y, data, start=1):
    n = start
    for row in data:
        rw = len(row) * RW + (len(row) - 1) * GX
        xx = x0 + (width - rw) / 2
        for key, label, fr in row:
            rib(k, xx, y, RW, RH, key, n, label, fr); xx += RW + GX; n += 1
        y += RH + GY
    return y
x = M
k.text(x + cw / 2, top + 122, 'Right chest (left side as you look at it)', 20, True, HEAD_2, 'mm')
y = rows(x, cw, top + 146, [[('PUCA', 'Presidential Unit', True), ('JMUA', 'Joint Unit Award', True)]])
k.text(x + cw / 2, y + 22, 'Left chest', 20, True, HEAD_2, 'mm')
y = rows(x, cw, y + 46, [[('ARCOM', 'Commendation', False), ('NDSM', 'National Defense', False), ('GWOTEM', 'GWOT Expeditionary', False)], [('GWOTSM', 'GWOT Service', False), ('AFRM', 'Armed Forces Res.', False), ('OSR', 'Overseas Service', False)]])
x = M + cw + 30
k.text(x + cw / 2, top + 122, 'Left chest', 20, True, HEAD_2, 'mm')
rows(x, cw, top + 146, [[('NMCCM', 'Commendation', False), ('PUCN', 'Presidential Unit', False)], [('JMUA', 'Joint Unit Award', False), ('NDSM', 'National Defense', False), ('GWOTEM', 'GWOT Expeditionary', False)], [('GWOTSM', 'GWOT Service', False), ('NMCOSR', 'Overseas Service', False), ('AFRM', 'Armed Forces Res.', False)]])
for c, notes in enumerate([['Unit awards sit alone on the right, in gold frames.', 'The reserve medal stands before the overseas ribbon.'], ['Unit awards follow the personal decorations.', 'The overseas ribbon stands before the reserve medal.']]):
    x = M + c * (cw + 30)
    k.line([(x + 28, bot - 82), (x + cw - 28, bot - 82)], LINE, 2)
    for i, s in enumerate(notes):
        k.circle(x + 36, bot - 56 + i * 30, 4, HEAD_2); k.text(x + 52, bot - 56 + i * 30, s, 20, False, INK, 'lm')
D.footer(k, spec, w, h - fh, True)
print(k.problems, bot)
k.img.resize((w, h), D.Image.LANCZOS).save('F:/ubersuggest/studydex-cf/public/guides/military-ribbons/diagram.webp', quality=88, method=6)
