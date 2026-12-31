"""Which right each list adds, 5 to 10. Run: python -I diagram.py"""
import sys, os
sys.path.insert(0, 'F:/ubersuggest/graphics-tools')
import diagram as D
from diagram import Ink, S, M, INK, MUTED, WHITE, LINE, HEAD
from PIL import Image
D.BRAND, D.SITE = 'StudyDex', 'studydex.io'
spec = {'kicker': 'Medication safety', 'title': 'The 5 to 10 rights, side by side',
        'subtitle': 'All lists start with the same five. A filled box means the list includes that right', 'slug': 'study-guides/anatomy-nursing/rights-of-medication-administration',
        'source': 'CMS Appendix A (2026); NC and Oregon aide courses; BJN 2010 (7 and 9); OpenStax (8); Ontario student sheet (10)'}
w, h = 1600, 900
k = Ink(w, h)
hh = D.header(k, spec, w, True); fh = D.footer(k, spec, w, 0, False)
cols = ['5', '6', '7', '8', '9', '10']
rows = [('Patient, medication, dose, route, time', '111111'), ('Documentation: written down right after', '011111'), ('Reason: why this drug for this patient', '001111'),
        ('Response: did it work, any side effects', '000110'), ('Form: tablet, liquid, extended release', '000010'), ('Refusal: the patient may say no', '000001'),
        ('Assessment: allergies, vital signs first', '000001'), ('Education: the patient knows what it is', '000001')]
x0 = M; lab = 620; cx0 = x0 + lab; cw = (w - M - cx0) / 6
y = hh + 26; hd = 58; rh = 58
k.box((x0, y, w - M, y + hd), 8, fill=HEAD)
k.text(x0 + 18, y + hd / 2, 'Right', 24, True, WHITE, 'lm')
for i, c in enumerate(cols): k.text(cx0 + cw * (i + .5), y + hd / 2, c + ' rights', 24, True, WHITE, 'mm')
y += hd
for r, (name, bits) in enumerate(rows):
    if r % 2 == 0: k.box((x0, y, w - M, y + rh), 0, fill=(240, 246, 247))
    if k.tw(name, 23, r == 0) > lab - 24: print('WIDE', name)
    k.text(x0 + 18, y + rh / 2, name, 23, r == 0, INK, 'lm')
    for i, b in enumerate(bits):
        cx = cx0 + cw * (i + .5)
        if b == '1': k.box((cx - 34, y + 13, cx + 34, y + rh - 13), 7, fill=(15, 109, 122) if r else (31, 122, 77))
        else: k.line([(cx - 9, y + rh / 2), (cx + 9, y + rh / 2)], (190, 202, 206), 3)
    y += rh
print('end', y, 'limit', h - fh)
D.footer(k, spec, w, h - fh, True)
k.img.resize((w, h), Image.LANCZOS).save(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'diagram.png'))
