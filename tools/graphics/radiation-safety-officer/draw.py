"""Where the RSO sits and what the RSO may do (10 CFR 35.24 and 34.42). Run: python -I draw.py"""
import sys, math
sys.path.insert(0, 'F:/ubersuggest/graphics-tools')
import diagram as D
from diagram import Ink, S, M, INK, MUTED, WHITE, LINE
from PIL import Image
D.BRAND, D.SITE = 'StudyDex', 'studydex.io'
spec = {'kicker': 'Radiation safety officer', 'title': 'Management appoints, the RSO can stop the work', 'subtitle': 'How authority runs on a medical license under 10 CFR 35.24',
        'slug': 'study-guides/osha-safety/radiation-safety-officer', 'source': '10 CFR 35.24, 35.50 and 34.42 as in force on December 22, 2026 (eCFR). Drawing by StudyDex'}
w, h = 1600, 900
k = Ink(w, h)
hh = D.header(k, spec, w, True); fh = D.footer(k, spec, w, 0, False)
TEAL, RED, BLUE, AMB = (15, 109, 122), (180, 35, 24), (43, 126, 193), (200, 120, 20)
LT, LR, LB, LA = (224, 241, 243), (252, 230, 227), (228, 240, 249), (253, 243, 224)
base = h - fh - 16
def head(x, y, up=False):
    s = -1 if up else 1
    k.d.polygon([(x * S, (y + 14 * s) * S), ((x - 12) * S, (y - 6 * s) * S), ((x + 12) * S, (y - 6 * s) * S)], fill=INK)
def card(x0, y0, x1, y1, fill, edge, title, text, ts=25, bs=20):
    k.box((x0, y0, x1, y1), 12, fill=fill, outline=edge, width=2.5)
    k.text(x0 + 20, y0 + 16, title, ts, True, edge)
    e = k.para(x0 + 20, y0 + 16 + ts + 14, text, x1 - x0 - 40, bs, False, INK)
    print(title, 'space', y1 - (y0 + 30 + ts + e))
L, R = M, 1010
t0 = hh + 20
card(L, t0, R, t0 + 104, LB, BLUE, 'Management of the license holder', 'Answers for the whole program and must give the RSO time, resources and authority.')
mx = 300; k.line([(mx, t0 + 104), (mx, t0 + 150)], INK, 4); head(mx, t0 + 146)
k.text(mx + 24, t0 + 118, 'appoints the RSO, who agrees in writing', 20, True, MUTED)
r0 = t0 + 164; r1 = r0 + 172
k.box((L, r0, R, r1), 12, fill=TEAL)
k.text(L + 20, r0 + 16, 'Radiation Safety Officer', 32, True, WHITE)
k.text(L + 20, r0 + 60, 'Runs the radiation protection program day to day. The rule gives four powers:', 20, False, WHITE)
pw = ['Find problems', 'Start a fix', 'Stop unsafe work', 'Check it is fixed']; bw = (R - L - 40 - 3 * 14) / 4
for i, p in enumerate(pw):
    x = L + 20 + i * (bw + 14); c = RED if i == 2 else WHITE
    k.box((x, r0 + 100, x + bw, r0 + 152), 8, fill=c); k.text(x + bw / 2, r0 + 126, p, 21, True, WHITE if i == 2 else TEAL, 'mm')
    if k.tw(p, 21, True) > bw - 12: print('WIDE', p)
g0 = r1 + 40; gw = (R - L - 2 * 20) / 3
for i in range(3):
    x = L + i * (gw + 20) + gw / 2; k.line([(x, r1), (x, g0 - 18)], INK, 4); head(x, g0 - 20)
card(L, g0, L + gw, base, LT, TEAL, 'People who work with it', 'Doctors, technologists, radiographers and lab staff follow the written procedures.', 23, 21)
card(L + gw + 20, g0, L + 2 * gw + 20, base, LT, TEAL, 'Associate RSO', 'May take over duties and tasks. The authority itself cannot be handed over.', 23, 21)
card(L + 2 * gw + 40, g0, R, base, LT, TEAL, 'Temporary RSO', 'Up to 60 days a year, if qualified. A 2026 proposal would allow 120.', 23, 21)
X = R + 36; k.box((X, t0, w - M, base), 12, fill=LA, outline=AMB, width=2.5)
k.text(X + 22, t0 + 18, 'What lands on the desk', 26, True, (140, 80, 10))
items = ['Dose badges read, records kept', 'Surveys and leak tests done on time', 'Workers trained before they start', 'Sources counted, locked and logged', 'Packages checked in and out', 'Spills and lost sources handled', 'Reports sent to the regulator', 'Program reviewed every year']
y = t0 + 70; st = (base - y - 8) / len(items)
for it in items:
    k.box((X + 24, y + 6, X + 46, y + 28), 4, fill=WHITE, outline=AMB, width=2.5); k.line([(X + 29, y + 17), (X + 34, y + 23), (X + 43, y + 10)], AMB, 3.5)
    e = k.para(X + 60, y + 4, it, w - M - X - 78, 20.5, False, INK); y += st
    if e > st - 4: print('TIGHT', it, e, st)
print('base', base, 'g0', g0, 'step', st)
D.footer(k, spec, w, h - fh, True)
if k.problems: print(k.problems)
im = k.img.resize((w, h), Image.LANCZOS)
im.save('F:/ubersuggest/studydex-cf/tools/graphics/radiation-safety-officer/diagram.png'); im.save('F:/ubersuggest/studydex-cf/public/guides/radiation-safety-officer/diagram.webp', quality=88)
