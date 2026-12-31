"""Body-map diagram for /study-guides/first-aid-cpr/rule-of-nines. Run: python -I draw.py
Simple shapes only. Percentages: American Burn Association (adult and infant figures), Eplasty 2023 (yearly change)."""
import os, sys
sys.path.insert(0, r"F:\ubersuggest\graphics-tools")
import diagram as D
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
D.BRAND, D.SITE = "StudyDex", "studydex.io"
W, H = 1600, 900
spec = {"slug": "study-guides/first-aid-cpr/rule-of-nines", "kicker": "Burn size",
        "title": "Rule of nines: adult and infant body maps",
        "subtitle": "Percent of total body surface area (TBSA), one side at a time",
        "source": "American Burn Association referral guideline; Eplasty 2023 (yearly change). Training aid, not a diagnosis"}
ink = D.Ink(W, H)
hh = D.header(ink, spec, W, True)
fh = D.footer(ink, spec, W, 0, False)
FG, BGT = D.TONES["teal"]
AM, AMB = D.TONES["warn"]


def part(b, label, r=20, size=26, tone=(FG, BGT)):
    ink.box(b, r, fill=tone[1], outline=tone[0], width=2)
    ink.text((b[0] + b[2]) / 2, (b[1] + b[3]) / 2, label, size, True, tone[0], "mm")


def adult(cx, y, back=False):
    part((cx - 41, y, cx + 41, y + 88), "4.5", 40, 27)
    t = y + 98
    part((cx - 66, t, cx + 66, t + 92), "9", 18, 30)
    part((cx - 66, t + 96, cx + 66, t + 182), "9", 18, 30)
    for s in (-1, 1):
        x0, x1 = sorted((cx + s * 74, cx + s * 122))
        part((x0, t + 4, x1, t + 214), "4.5", 22, 23)
    ly = t + 188
    if not back:
        part((cx - 26, ly, cx + 26, ly + 36), "1", 12, 23, (AM, AMB))
        ly += 40
    end = y + 505
    part((cx - 66, ly, cx - 3, end), "9", 20, 30)
    part((cx + 3, ly, cx + 66, end), "9", 20, 30)


def infant(cx, y):
    part((cx - 78, y, cx + 78, y + 160), "9", 74, 38)
    t = y + 170
    part((cx - 68, t, cx + 68, t + 170), "18", 24, 34)
    for s in (-1, 1):
        x0, x1 = sorted((cx + s * 76, cx + s * 126))
        part((x0, t + 4, x1, t + 150), "4.5", 23, 23)
    part((cx - 68, t + 176, cx - 3, y + 460), "7", 24, 30)
    part((cx + 3, t + 176, cx + 68, y + 460), "7", 24, 30)


top = hh + 26
cols = [(190, "Adult, front"), (470, "Adult, back"), (790, "Infant, front"), (1070, "Infant, back")]
for cx, lab in cols:
    ink.text(cx, top, lab, 25, True, D.INK, "ma")
by = top + 44
adult(190, by); adult(470, by, True)
infant(790, by + 22); infant(1070, by + 22)
ink.line([(630, top), (630, by + 505)], D.LINE, 2)

# right panel
px, pw = 1240, 300
y = top + 6
for head, txt in [
    ("One side is half", "An adult leg is 18: 9 in front and 9 behind."),
    ("Skip red, dry skin", "Superficial (first-degree) burns are not counted."),
    ("Scattered spots", "The patient's own palm with fingers is about 1."),
    ("Ages 1 to 9", "For each year over 1, take 1 off the whole head and add 0.5 to each leg."),
]:
    n = ink.para(px + 20, y + 16, head, pw - 34, 24, True, FG, draw=False)
    m = ink.para(px + 20, y, txt, pw - 34, 21, draw=False)
    h = 16 + n + 8 + m + 18
    ink.box((px, y, px + pw, y + h), 12, fill=BGT)
    ink.para(px + 20, y + 16, head, pw - 34, 24, True, FG)
    ink.para(px + 20, y + 16 + n + 8, txt, pw - 34, 21)
    y += h + 14
print("panel ends", y, "bodies end", by + 505, "footer", H - fh)
D.footer(ink, spec, W, H - fh, True)
out = ink.img.resize((W, H), Image.LANCZOS)
out.save(os.path.join(HERE, "diagram.png"))
print(ink.problems)
