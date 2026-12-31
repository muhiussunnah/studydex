"""How many meanings each code color has across 16 state lists. Run: python -I diagram.py"""
import sys, os
sys.path.insert(0, 'F:/ubersuggest/graphics-tools')
import diagram as D
from diagram import Ink, S, M, INK, MUTED, WHITE, LINE
from PIL import Image
D.BRAND, D.SITE = 'StudyDex', 'studydex.io'
spec = {'kicker': 'Hospital codes', 'title': 'Hospital code colors in 16 state lists',
        'subtitle': 'The number shows how many state lists give the color that meaning', 'slug': 'study-guides/anatomy-nursing/hospital-codes',
        'source': 'Counted from state recommendations in Iroquois Healthcare Association, January 2020, Appendix B'}
w, h = 1600, 900
k = Ink(w, h)
hh = D.header(k, spec, w, True); fh = D.footer(k, spec, w, 0, False)
rows = [('Red', (190, 40, 36), [('Fire', 16)]), ('Blue', (42, 92, 170), [('Cardiac arrest or medical emergency', 16)]), ('Orange', (224, 122, 32), [('Hazardous spill', 15)]),
        ('Silver', (176, 184, 190), [('Weapon or active shooter', 10)]), ('Pink', (232, 130, 174), [('Child abduction', 9), ('Child medical emergency', 1)]), ('Black', (40, 42, 44), [('Bomb threat', 7), ('Severe weather', 1)]),
        ('Yellow', (240, 200, 40), [('Disaster', 4), ('Bomb threat', 2), ('Trauma team', 1)]), ('Gray', (118, 124, 128), [('Combative person', 10), ('Severe weather', 2), ('Missing patient', 1)]),
        ('White', (255, 255, 255), [('Child medical emergency', 1), ('Combative person', 1), ('Emergency plan', 1)]), ('Purple', (112, 62, 148), [('Child abduction', 1), ('Security', 1), ('Surge', 1), ('Infection', 1)]),
        ('Green', (44, 140, 76), [('Bomb threat', 2), ('Missing patient', 1), ('Combative person', 1), ('Emergency plan', 1)])]
y = hh + 16; rh = 51
for i, (n, col, ms) in enumerate(rows):
    if i % 2 == 0: k.box((M, y, w - M, y + rh), 6, fill=(240, 246, 247))
    k.box((M + 12, y + 10, M + 72, y + rh - 10), 6, fill=col, outline=(120, 130, 134), width=1)
    k.text(M + 90, y + rh / 2, n, 25, True, INK, 'lm')
    x = M + 210
    for t, c in ms:
        tw = k.tw(t, 21, False); cw = 44
        bw = tw + cw + 26
        k.box((x, y + 7, x + bw, y + rh - 7), 8, fill=(255, 255, 255), outline=(190, 204, 208), width=2)
        k.box((x, y + 7, x + cw, y + rh - 7), 8, fill=(15, 78, 88)); k.text(x + cw / 2, y + rh / 2, c, 21, True, WHITE, 'mm')
        k.text(x + cw + 12, y + rh / 2, t, 21, False, INK, 'lm')
        x += bw + 12
    m = len(ms); k.text(w - M - 14, y + rh / 2, '1 meaning' if m == 1 else f'{m} meanings', 22, m > 1, (161, 60, 20) if m > 2 else MUTED, 'rm')
    if x > w - M - 150: print('WIDE', n, x)
    y += rh
print('end', y, 'limit', h - fh)
D.footer(k, spec, w, h - fh, True)
k.img.resize((w, h), Image.LANCZOS).save(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'diagram.png'))
