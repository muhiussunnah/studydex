"""Labelled figure for /study-guides/first-aid-cpr/what-is-an-aed. Run: python -I draw.py
Own simple drawing of a generic AED, no real brand. Check points follow the University of Memphis log and Texas 779.003."""
import os, sys
sys.path.insert(0, r"F:\ubersuggest\graphics-tools")
import diagram as D
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__))
D.BRAND, D.SITE = "StudyDex", "studydex.io"
W, H = 1600, 900
spec = {"slug": "study-guides/first-aid-cpr/what-is-an-aed", "kicker": "AED basics",
        "title": "The parts of an AED and what to check",
        "subtitle": "AED = automated external defibrillator. Generic drawing: the layout differs by model",
        "source": "FDA; Texas Health and Safety Code 779.003; University of Memphis monthly AED log. Follow your own manual"}
ink = D.Ink(W, H)
hh = D.header(ink, spec, W, True); fh = D.footer(ink, spec, W, 0, False)
TEAL, DARK, SOFT, AMB = (15, 109, 122), (13, 74, 84), (222, 238, 240), (161, 92, 7)
y0 = hh + 24
ink.box((60, y0, 900, H - fh - 18), 16, fill=D.WHITE, outline=D.LINE, width=2)
# unit
bx, by, bw, bh = 330, y0 + 40, 300, 330
ink.box((bx + 90, by - 22, bx + 210, by + 20), 14, fill=DARK)          # handle
ink.box((bx, by, bx + bw, by + bh), 28, fill=TEAL)
ink.box((bx + 40, by + 34, bx + bw - 40, by + 142), 12, fill=SOFT)     # screen
for i, w in enumerate((150, 110, 130)):
    ink.box((bx + 60, by + 54 + i * 26, bx + 60 + w, by + 64 + i * 26), 5, fill=DARK)
ink.circle(bx + 262, by + 176, 11, (46, 160, 90), D.WHITE, 3)           # status light
ink.circle(bx + 88, by + 236, 34, D.WHITE); ink.text(bx + 88, by + 236, "ON", 24, True, DARK, "mm")
ink.circle(bx + 206, by + 236, 42, (240, 150, 40), D.WHITE, 4)          # shock button
ink.d.polygon([(int(px * D.S), int(py * D.S)) for px, py in [(bx + 212, by + 208), (bx + 190, by + 240), (bx + 205, by + 240), (bx + 199, by + 264), (bx + 223, by + 230), (bx + 208, by + 230)]], fill=D.WHITE)
ink.box((bx + 40, by + 292, bx + bw - 40, by + 316), 8, fill=DARK)      # battery slot
# cable and pads
ink.line([(bx + 150, by + bh), (bx + 150, by + bh + 34)], DARK, 6)
ink.line([(bx + 60, by + bh + 34), (bx + 240, by + bh + 34)], DARK, 6)
for cx in (bx + 60, bx + 240):
    ink.line([(cx, by + bh + 34), (cx, by + bh + 56)], DARK, 6)
    ink.box((cx - 62, by + bh + 54, cx + 62, by + bh + 128), 16, fill=SOFT, outline=TEAL, width=3)
    ink.circle(cx, by + bh + 91, 17, TEAL)
def tag(n, x, y, tx, ty):
    ink.line([(x, y), (tx, ty)], D.INK, 2); ink.circle(x, y, 5, D.INK)
    ink.circle(tx, ty, 21, AMB); ink.text(tx, ty, n, 22, True, D.WHITE, "mm")
tag("1", bx + 276, by + 176, 780, by + 176)
tag("2", bx + 180, by + 110, 780, by + 60)
tag("3", bx + 206, by + 262, 780, by + 280)
tag("4", bx + 70, by + 304, 180, by + 304)
tag("5", bx + 20, by + bh + 91, 180, by + bh + 91)
ink.para(690, by + bh + 60, "Pads plugged in, date still valid", 190, 20, fill=D.MUTED)
rows = [("1", "Status light", "Must show ready. Look for damage too"),
        ("2", "Screen and prompts", "Guide the user step by step"),
        ("3", "Shock button", "Only on semi-automatic models"),
        ("4", "Battery", "Check the expiration date"),
        ("5", "Pads", "Check the date, plug and spare set")]
px, pw, y, h = 930, 610, y0, 98
for n, a, b in rows:
    ink.box((px, y, px + pw, y + h), 12, fill=D.WHITE, outline=D.LINE, width=2)
    ink.circle(px + 48, y + h / 2, 25, AMB); ink.text(px + 48, y + h / 2, n, 26, True, D.WHITE, "mm")
    ink.text(px + 94, y + 33, a, 25, True, anchor="lm"); ink.text(px + 94, y + 66, b, 22, False, D.MUTED, "lm")
    y += h + 13
print("rows end", y, "footer", H - fh, "pads end", by + bh + 128)
D.footer(ink, spec, W, H - fh, True)
ink.img.resize((W, H), Image.LANCZOS).save(os.path.join(HERE, "diagram.png")); print(ink.problems)
