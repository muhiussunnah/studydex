"""Arc flash label, read line by line (own label design, invented values). Run: python -I draw.py"""
import sys
sys.path.insert(0, 'F:/ubersuggest/graphics-tools')
import diagram as D
from diagram import Ink, S, M, INK, MUTED, WHITE, LINE
from PIL import Image
D.BRAND, D.SITE = 'StudyDex', 'studydex.io'
spec = {'kicker': 'Arc flash label', 'title': 'What each line on the label tells you',
        'subtitle': 'A sample label with invented values, and what to do with every number', 'slug': 'study-guides/osha-safety/what-is-an-arc-flash',
        'source': 'OSHA 4472 and FS-4474 (2024); Minnesota DLI, 2026 NEC FAQ on 110.16; NFPA 70E second draft for 130.5(H). Label layout by StudyDex'}
w, h = 1600, 900
k = Ink(w, h)
hh = D.header(k, spec, w, True); fh = D.footer(k, spec, w, 0, False)
OR, RED, TEAL = (236, 128, 20), (180, 35, 24), (15, 109, 122)
top = hh + 24; bottom = h - fh - 20
lx, lw = M, 560
k.box((lx, top, lx + lw, bottom), 12, fill=WHITE, outline=INK, width=3)
k.box((lx + 8, top + 8, lx + lw - 8, top + 82), 8, fill=OR)
cx = lx + 62; cy = top + 45
k.d.polygon([(cx * S, (cy - 26) * S), ((cx - 29) * S, (cy + 23) * S), ((cx + 29) * S, (cy + 23) * S)], fill=INK)
k.text(cx, cy + 4, '!', 34, True, OR, 'mm')
k.text(lx + 112, cy, 'WARNING', 46, True, INK, 'lm')
k.text(lx + 24, top + 98, 'Arc flash and shock hazard', 25, True, INK)
rows = [('Equipment', 'Panel MP-2, 480 V', '1'), ('Arc flash boundary', '3 ft 8 in', '2'), ('Incident energy', '6.1 cal/cm\u00b2 at 18 in', '3'),
        ('Limited approach', '3 ft 6 in', '4'), ('Restricted approach', '1 ft 0 in', '5'), ('Assessed', 'June 2024', '6')]
y0 = top + 142; rh = (bottom - 14 - y0) / 6
notes = [('Which panel, which voltage', 'Match it to the equipment in front of you. A label on the wrong door is worse than none.', TEAL),
         ('How far the burn hazard reaches', 'At this line heat is 1.2 cal/cm\u00b2, enough for a second-degree burn on bare skin.', RED),
         ('How much heat, and measured where', 'Only true at 18 inches from the arc. Closer means more. Arc rating has to be at least this high.', RED),
         ('Shock hazard starts here', 'Without electrical qualification, go in only with a qualified worker beside you.', TEAL),
         ('Shock is most likely here', 'Never for unqualified workers. Qualified ones need shock PPE and insulated tools.', TEAL),
         ('How old the study is', 'Look for changes since then, such as a new transformer or breaker.', TEAL)]
nx = lx + lw + 90
for i, ((a, b, n), (t, tx, c)) in enumerate(zip(rows, notes)):
    y = y0 + i * rh; m = y + rh / 2
    if i: k.line([(lx + 20, y), (lx + lw - 20, y)], LINE, 1.5)
    k.text(lx + 24, m, a, 23, False, INK, 'lm'); k.text(lx + lw - 56, m, b, 25, True, INK, 'rm')
    k.line([(lx + lw - 18, m), (nx - 6, m)], c, 2.5)
    k.circle(lx + lw - 28, m, 17, c); k.text(lx + lw - 28, m, n, 20, True, WHITE, 'mm')
    k.text(nx + 6, m - 31, t, 23, True, c)
    hgt = k.para(nx + 6, m - 2, tx, w - M - nx - 6, 19, False, INK)
    if hgt > 44: print('LONG', t, hgt)
k.box((nx - 6, top + 8, w - M, top + 104), 10, fill=(253, 243, 224), outline=(233, 170, 60), width=1.5)
k.text(nx + 14, top + 24, 'Reading a label is not permission to open the door.', 23, True, INK)
k.text(nx + 14, top + 60, 'Power off, locked out and tested for zero voltage comes first. Live work is the exception.', 19, False, INK)
print('row', rh, 'bottom', bottom)
D.footer(k, spec, w, h - fh, True)
if k.problems: print(k.problems)
im = k.img.resize((w, h), Image.LANCZOS)
im.save('F:/ubersuggest/studydex-cf/tools/graphics/what-is-an-arc-flash/diagram.png'); im.save('F:/ubersuggest/studydex-cf/public/guides/what-is-an-arc-flash/diagram.webp', quality=88)
