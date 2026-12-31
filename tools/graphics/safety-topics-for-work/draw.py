"""Five-minute safety talk, minute by minute. Run: python -I draw.py"""
import sys
sys.path.insert(0, 'F:/ubersuggest/graphics-tools')
import diagram as D
from diagram import Ink, S, M, INK, MUTED, WHITE, LINE
from PIL import Image
D.BRAND, D.SITE = 'StudyDex', 'studydex.io'
spec = {'kicker': 'Toolbox talk', 'title': 'A five-minute safety talk, minute by minute',
        'subtitle': 'One hazard, one place, three questions. Example: an extension ladder', 'slug': 'study-guides/osha-safety/safety-topics-for-work',
        'source': 'Timing by StudyDex. Ladder facts from 29 CFR 1926.1053(b)(1) and (b)(5) and 1910.23(b)(9), eCFR December 29, 2026'}
w, h = 1600, 900
k = Ink(w, h)
hh = D.header(k, spec, w, True); fh = D.footer(k, spec, w, 0, False)
seg = [(0, 45, 'Say the point', 'One sentence. No slides.', '"Today we go up to the roof edge. The ladder has to stick out above it."', (12, 74, 84)),
       (45, 135, 'Show the real thing', 'Stand next to it. Point at what to check.', 'Side rails 3 feet above the landing. Base 1 foot out for every 4 feet up. Look for bent or missing parts.', (15, 109, 122)),
       (135, 225, 'Ask three questions', 'Let three different people answer.', '"What would make you tag this ladder out? Who holds it? What if it is too short?"', (31, 122, 77)),
       (225, 270, 'Fix one thing', 'Name who does it, and by when.', 'Move the cable that people step over at the foot of the ladder.', (176, 104, 10)),
       (270, 300, 'Sign in', 'Date, topic, names.', 'Keep the sheet with your other training records.', (180, 35, 24))]
def t(s): return f'{s // 60}:{s % 60:02d}'
x0, x1 = M, w - M
top = hh + 44; bar = 74
def X(s): return x0 + (x1 - x0) * s / 300
for a, b, n, what, ex, c in seg:
    k.d.rectangle([X(a) * S + 2 * S, top * S, X(b) * S - 2 * S, (top + bar) * S], fill=c)
    k.text((X(a) + X(b)) / 2, top + bar / 2, f'{b - a} sec', 26, True, WHITE, 'mm')
    k.text(X(a) + 2, top + bar + 8, t(a), 20, True, MUTED)
k.text(x1, top + bar + 8, '5:00', 20, True, MUTED, 'ra')
y = top + bar + 60
rh = 77
for i, (a, b, n, what, ex, c) in enumerate(seg):
    yy = y + i * rh
    k.box((x0, yy + 6, x0 + 10, yy + rh - 12), 4, fill=c)
    k.text(x0 + 30, yy + 4, n, 26, True, INK)
    k.text(x0 + 30, yy + 37, what, 20, False, MUTED)
    k.para(x0 + 510, yy + 5, ex, x1 - x0 - 510, 21, False, INK)
    if i < 4: k.line([(x0, yy + rh - 4), (x1, yy + rh - 4)], LINE, 1)
D.footer(k, spec, w, h - fh, True)
print('end', y + 5 * rh, 'limit', h - fh)
im = k.img.resize((w, h), Image.LANCZOS)
im.save('diagram.png'); im.save('F:/ubersuggest/studydex-cf/public/guides/safety-topics-for-work/diagram.webp', quality=88)
