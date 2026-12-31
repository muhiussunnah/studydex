"""Depth diagram for /study-guides/first-aid-cpr/degrees-of-burns. Run: python -I draw.py
Schematic skin layers only, no injury pictures. Sources: ABA, AAFP 2020, Eplasty 2024, MedlinePlus."""
import os, sys
sys.path.insert(0, r"F:\ubersuggest\graphics-tools")
import diagram as D
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
D.BRAND, D.SITE = "StudyDex", "studydex.io"
W, H = 1600, 900
spec = {"slug": "study-guides/first-aid-cpr/degrees-of-burns", "kicker": "Burn depth",
        "title": "How deep does each degree go?",
        "subtitle": "The arrow shows the deepest layer that is damaged",
        "source": "American Burn Association; American Family Physician 2020; Eplasty 2024; MedlinePlus. Study material, not medical advice"}
ink = D.Ink(W, H)
hh = D.header(ink, spec, W, True)
fh = D.footer(ink, spec, W, 0, False)

LAYERS = [("Outer skin (epidermis)", 34, (253, 236, 214)), ("Inner skin (dermis)", 78, (249, 219, 184)),
          ("Fat", 62, (252, 243, 200)), ("Muscle", 56, (240, 205, 196)), ("Bone", 40, (234, 239, 240))]
X0, labw = 60, 210
top = hh + 74
y = top
tops = {}
colx = X0 + labw
colw = (W - 60 - colx) / 4
for name, h, col in LAYERS:
    ink.d.rectangle((colx * D.S, y * D.S, (W - 60) * D.S, (y + h) * D.S), fill=col)
    ink.para(X0, y + h / 2 - 11, name, labw - 6, 19, True)
    tops[name] = (y, y + h)
    y += h
for name, h, col in LAYERS[1:]:
    ink.line([(colx, tops[name][0]), (W - 60, tops[name][0])], D.WHITE, 3)
bottom = y
FG, _ = D.TONES["teal"]
WARN, _ = D.TONES["warn"]
BAD, _ = D.TONES["bad"]
cols = [
    ("First degree", "Superficial", tops["Outer skin (epidermis)"][1] - 6, FG, "Red and dry. No blisters. Hurts.", "Cool it, then cover if clothes rub."),
    ("Second degree", "Partial thickness", tops["Inner skin (dermis)"][1] - 10, WARN, "Moist, red, blisters. Very painful. Deep ones are paler and hurt less.", "Cool, cover loosely, get it looked at."),
    ("Third degree", "Full thickness", tops["Fat"][0] + 44, BAD, "White, brown or black. Leathery. Little or no feeling.", "Call 911. Cover, keep the person warm."),
    ("Fourth degree", "Beyond the skin", tops["Muscle"][0] + 78, BAD, "Reaches muscle, tendon or bone. No feeling there.", "Call 911. Cover, watch the breathing."),
]
for i, (deg, name, to, col, see, do) in enumerate(cols):
    cx = colx + i * colw
    ink.text(cx + colw / 2, hh + 18, deg, 27, True, col, "ma")
    ink.text(cx + colw / 2, hh + 48, name, 19, False, D.MUTED, "ma")
    if i:
        ink.line([(cx, hh + 20), (cx, bottom + 200)], D.LINE, 2)
    mx = cx + colw / 2
    ink.line([(mx, top - 2), (mx, to - 16)], col, 12)
    ink.d.polygon([((mx - 20) * D.S, (to - 20) * D.S), ((mx + 20) * D.S, (to - 20) * D.S), (mx * D.S, to * D.S)], fill=col)
    a = ink.para(cx + 14, bottom + 18, see, colw - 26, 21, False)
    ink.para(cx + 14, bottom + 122, do, colw - 26, 21, True, col)
ink.text(X0, bottom + 18, "What you see", 19, True)
ink.text(X0, bottom + 122, "First aid in short", 19, True)
print("text ends about", bottom + 200, "footer", H - fh)
D.footer(ink, spec, W, H - fh, True)
out = ink.img.resize((W, H), Image.LANCZOS)
out.save(os.path.join(HERE, "diagram.png"))
print(ink.problems)
