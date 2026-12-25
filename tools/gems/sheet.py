"""Contact sheet of diagrams and infographics: python -I tools/gems/sheet.py out.png slug slug ..."""
import sys
from PIL import Image
out, slugs = sys.argv[1], sys.argv[2:]
W = 760
cols = []
for s in slugs:
    d = Image.open(f"public/guides/{s}/diagram.webp").convert("RGB"); d = d.resize((W, d.height * W // d.width))
    g = Image.open(f"public/guides/{s}/infographic.webp").convert("RGB"); g = g.resize((W * 7 // 10, g.height * (W * 7 // 10) // g.width))
    c = Image.new("RGB", (W, d.height + g.height + 15), "#888"); c.paste(d, (0, 0)); c.paste(g, (0, d.height + 15)); cols.append(c)
a = Image.new("RGB", (len(cols) * (W + 15), max(c.height for c in cols)), "#888")
for i, c in enumerate(cols): a.paste(c, (i * (W + 15), 0))
a.save(out); print(a.size)
