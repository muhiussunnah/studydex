"""Tile map for /study-guides/first-aid-cpr/good-samaritan-law. Run: python -I draw.py (from this folder)"""
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, r"F:\ubersuggest\graphics-tools"); sys.path.insert(0, HERE)
import diagram as D
from states import S
from PIL import Image
D.BRAND, D.SITE = "StudyDex", "studydex.io"
W, H = 1600, 900
spec = {"slug": "study-guides/first-aid-cpr/good-samaritan-law", "kicker": "49 laws compared",
        "title": "Who does the Good Samaritan law protect?",
        "subtitle": "General protection for emergency help at the scene, by state",
        "source": "State statutes read December 31, 2026 to January 1, 2027. AED use often has its own section. Not legal advice"}
ink = D.Ink(W, H)
hh = D.header(ink, spec, W, True); fh = D.footer(ink, spec, W, 0, False)
rows = {0: "AK0 ME11", 1: "VT10 NH11", 2: "WA1 ID2 MT3 ND4 MN5 IL6 WI7 MI8 NY9 RI10 MA11",
        3: "OR1 NV2 WY3 SD4 IA5 IN6 OH7 PA8 NJ9 CT10", 4: "CA1 UT2 CO3 NE4 MO5 KY6 WV7 VA8 MD9 DE10",
        5: "AZ2 NM3 KS4 AR5 TN6 NC7 SC8 DC9", 6: "OK4 LA5 MS6 AL7 GA8", 7: "HI0 TX4 FL9"}
who = {s[1]: s[9] for s in S}
COL = {"A": ((15, 109, 122), D.WHITE), "T": ((161, 92, 7), D.WHITE), "L": ((240, 196, 92), D.INK), None: ((214, 221, 225), D.INK)}
c, g = 66, 6
x0, y0 = 60, hh + 14
n = 0
for r, line in rows.items():
    for t in line.split():
        a, k = t[:2], int(t[2:]); n += 1
        bg, fg = COL[who.get(a)]
        x, y = x0 + k * (c + g + 8), y0 + r * (c + g)
        ink.box((x, y, x + c + 8, y + c), 8, fill=bg)
        ink.text(x + (c + 8) / 2, y + c / 2, a, 24, True, fg, "mm")
print("tiles", n)
px, pw, y = 1050, 490, hh + 22
cnt = {k: sum(1 for s in S if s[9] == k) for k in "ATL"}
for k, num, head, txt in [("A", cnt["A"], "Any person who helps", "You do not need training or a license."),
                          ("T", cnt["T"], "Trained or licensed people", "CT, IL, KY. An untrained helper is not named in the general section."),
                          ("L", cnt["L"], "Any person, but only for some care", "MI: CPR and AED. OK: breathing, bleeding, heart, AED and opioid antidote."),
                          (None, 2, "Not confirmed", "NH, SC: no current copy of the law could be read.")]:
    bg, fg = COL[k]
    m = ink.para(0, 0, txt, pw - 128, 20, draw=False)
    h = max(92, 18 + 30 + m + 16)
    ink.box((px, y, px + pw, y + h), 12, fill=D.WHITE, outline=D.LINE, width=2)
    ink.box((px + 14, y + 14, px + 88, y + 78), 10, fill=bg)
    ink.text(px + 51, y + 46, str(num), 34, True, fg, "mm")
    ink.text(px + 108, y + 28, head, 23, True, anchor="lm")
    ink.para(px + 108, y + 48, txt, pw - 128, 20, fill=D.MUTED)
    y += h + 14
print("panel ends", y, "map ends", y0 + 8 * (c + g), "footer", H - fh)
D.footer(ink, spec, W, H - fh, True)
ink.img.resize((W, H), Image.LANCZOS).save(os.path.join(HERE, "diagram.png")); print(ink.problems)
