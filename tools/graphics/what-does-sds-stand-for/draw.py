"""The 16 SDS sections grouped by when you need them. Run: python -I draw.py"""
import sys
sys.path.insert(0, 'F:/ubersuggest/graphics-tools')
import diagram as D
from diagram import Ink, S, M, INK, MUTED, WHITE, LINE
from PIL import Image
D.BRAND, D.SITE = 'StudyDex', 'studydex.io'
spec = {'kicker': 'Safety data sheet', 'title': '16 sections, sorted by when you need them',
        'subtitle': 'The numbers never change, so you can go straight to the right one', 'slug': 'study-guides/osha-safety/what-does-sds-stand-for',
        'source': '29 CFR 1910.1200(g)(2) and Appendix D (text of January 8, 2026). Grouping and questions by StudyDex'}
w, h = 1600, 900
k = Ink(w, h)
hh = D.header(k, spec, w, True); fh = D.footer(k, spec, w, 0, False)
cols = [('Something went wrong', (180, 35, 24), [(4, 'First aid'), (5, 'Fire'), (6, 'Spill or leak')]),
        ('Before you start', (15, 109, 122), [(1, 'What is it, who made it?'), (2, 'What can it do to me?'), (7, 'Handling and storage'), (8, 'Limits, ventilation, PPE')]),
        ('The technical data', (12, 74, 84), [(3, 'What is in it?'), (9, 'Flash point, pH, smell'), (10, 'What must it not touch?'), (11, 'Health effects'), (16, 'How old is this sheet?')]),
        ('Not enforced by OSHA', (110, 118, 124), [(12, 'Environment'), (13, 'Waste'), (14, 'Shipping'), (15, 'Other regulations')])]
gap = 24; cw = (w - 2 * M - 3 * gap) / 4
top = hh + 34; bot = h - fh - 16
for i, (t, c, items) in enumerate(cols):
    x = M + i * (cw + gap)
    k.box((x, top, x + cw, bot), 14, fill=WHITE, outline=LINE, width=2)
    k.box((x, top, x + cw, top + 62), 14, fill=c)
    k.d.rectangle([x * S, (top + 40) * S, (x + cw) * S, (top + 62) * S], fill=c)
    k.text(x + cw / 2, top + 31, t, 25, True, WHITE, 'mm')
    y = top + 62; rh = (bot - y - 12) / 5
    for j, (n, q) in enumerate(items):
        cy = y + 8 + rh * j + rh / 2
        k.circle(x + 46, cy, 27, c, c, 1)
        k.text(x + 46, cy, str(n), 27, True, WHITE, 'mm')
        k.text(x + 88, cy, q, 21, True, INK, 'lm')
        if x + 88 + k.tw(q, 21, True) > x + cw - 8: print('WIDE', q)
        if j < len(items) - 1: k.line([(x + 20, y + 8 + rh * (j + 1)), (x + cw - 20, y + 8 + rh * (j + 1))], LINE, 1)
D.footer(k, spec, w, h - fh, True)
im = k.img.resize((w, h), Image.LANCZOS)
im.save('diagram.png'); im.save('F:/ubersuggest/studydex-cf/public/guides/what-does-sds-stand-for/diagram.webp', quality=88)
