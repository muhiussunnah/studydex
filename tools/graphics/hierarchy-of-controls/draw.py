"""Hierarchy of controls: own inverted pyramid with one worked example. Run: python -I draw.py"""
import sys
sys.path.insert(0, 'F:/ubersuggest/graphics-tools')
import diagram as D
from diagram import Ink, S, M, INK, MUTED, WHITE, LINE, HEAD_2
from PIL import Image
D.BRAND, D.SITE = 'StudyDex', 'studydex.io'
spec = {'kicker': 'Hierarchy of controls', 'title': 'Five levels, from best to last resort',
        'subtitle': 'Start at the top. One worked example: a gas leaf blower that is too loud', 'slug': 'study-guides/osha-safety/hierarchy-of-controls',
        'source': 'NIOSH, About Hierarchy of Controls (2026) and Buy Quiet examples; OSHA hierarchy worksheet; noise example arranged by StudyDex'}
w, h = 1600, 900
k = Ink(w, h)
hh = D.header(k, spec, w, True); fh = D.footer(k, spec, w, 0, False)
rows = [('Elimination', 'Remove the hazard', 'Leave the leaves, or use a rake', (12, 74, 84)),
        ('Substitution', 'Swap in something safer', 'Buy a quieter battery blower', (15, 109, 122)),
        ('Engineering controls', 'Put something between it and you', 'Fit a better muffler on the machine', (31, 122, 77)),
        ('Administrative controls', 'Change how people work', 'Shorter turns, no one else nearby', (176, 104, 10)),
        ('PPE', 'Protect the one who wears it', 'Earplugs or earmuffs', (180, 35, 24))]
top = hh + 62; bh, gap = 98, 8
total = 5 * bh + 4 * gap
cx, W0, W1 = 390, 600, 190
def width(y): return W0 + (W1 - W0) * (y - top) / total
tx, ex = 750, 1150
k.text(tx, top - 34, 'What it does', 21, True, MUTED)
k.text(ex, top - 34, 'The loud leaf blower', 21, True, MUTED)
for i, (n, what, exm, c) in enumerate(rows):
    y = top + i * (bh + gap)
    a, b = width(y) / 2, width(y + bh) / 2
    k.d.polygon([((cx - a) * S, y * S), ((cx + a) * S, y * S), ((cx + b) * S, (y + bh) * S), ((cx - b) * S, (y + bh) * S)], fill=c)
    ws = n.split() if n in ('Administrative controls',) else [n]
    size = 28
    if len(ws) == 1: k.text(cx, y + bh / 2, n, size, True, WHITE, 'mm')
    else:
        k.text(cx, y + bh / 2 - 17, ws[0], size, True, WHITE, 'mm'); k.text(cx, y + bh / 2 + 17, ws[1], size, True, WHITE, 'mm')
    k.line([(cx + (a + b) / 2 + 12, y + bh / 2), (tx - 16, y + bh / 2)], LINE, 2)
    k.text(tx, y + bh / 2, what, 23, True, INK, 'lm')
    k.text(ex, y + bh / 2, exm, 23, False, INK, 'lm')
    if tx + k.tw(what, 23, True) > ex - 10: print('WIDE', what)
    if ex + k.tw(exm, 23) > w - M: print('WIDE', exm, ex + k.tw(exm, 23))
    if i < 4: k.line([(tx, y + bh + gap / 2), (w - M, y + bh + gap / 2)], LINE, 1)
D.footer(k, spec, w, h - fh, True)
print('end', top + total, 'limit', h - fh)
im = k.img.resize((w, h), Image.LANCZOS)
im.save('diagram.png'); im.save('F:/ubersuggest/studydex-cf/public/guides/hierarchy-of-controls/diagram.webp', quality=88)
