"""Labelled figure for /study-guides/first-aid-cpr/recovery-position. Run: python -I draw.py
Own simple drawing. Steps follow the TCCC skill card (2021), Cleveland Clinic (2026) and MedlinePlus."""
import os, sys, math
sys.path.insert(0, r"F:\ubersuggest\graphics-tools")
import diagram as D
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
D.BRAND, D.SITE = "StudyDex", "studydex.io"
W, H = 1600, 900
spec = {"slug": "study-guides/first-aid-cpr/recovery-position", "kicker": "First aid",
        "title": "The recovery position, part by part",
        "subtitle": "Seen from above. For a person who is breathing normally and has no sign of a spinal injury",
        "source": "TCCC skill card 2021; Cleveland Clinic 2026; MedlinePlus; 2024 AHA and Red Cross guidelines. Not medical advice"}
ink = D.Ink(W, H)
hh = D.header(ink, spec, W, True)
fh = D.footer(ink, spec, W, 0, False)
FG, BGT = D.TONES["teal"]
FAR = (146, 196, 203)     # limbs next to the ground
TOP = (15, 109, 122)      # limbs on top
BODY = (90, 160, 170)
SKIN = (247, 221, 190)


def limb(pts, w, col):
    for a, b in zip(pts, pts[1:]):
        ink.line([a, b], col, w)
    for p in pts:
        ink.circle(p[0], p[1], w / 2, col)


ink.box((60, hh + 24, 1070, H - fh - 18), 16, fill=D.WHITE, outline=D.LINE, width=2)
oy = hh + 40
P = lambda x, y: (x, oy + y)
# ground arm: straight out from the shoulder, elbow bent, hand beside the head
limb([P(400, 250), P(395, 385), P(262, 392)], 44, FAR)
ink.circle(*P(248, 392), 25, SKIN)
# ground leg, straight
limb([P(700, 215), P(985, 222)], 54, FAR)
# body
limb([P(415, 205), P(690, 220)], 122, BODY)
# upper leg bent, knee on the ground in front
limb([P(690, 235), P(800, 375), P(945, 385)], 56, TOP)
# head
ink.circle(*P(285, 215), 66, SKIN, D.INK, 2)
# nose shows the face points to the ground side
ink.d.polygon([((285 - 12) * D.S, (oy + 215 + 62) * D.S), ((285 + 12) * D.S, (oy + 215 + 62) * D.S), (285 * D.S, (oy + 215 + 80) * D.S)], fill=SKIN)
# upper arm, hand under the cheek
limb([P(420, 215), P(385, 315), P(322, 268)], 36, TOP)
ink.circle(*P(316, 262), 20, SKIN, D.INK, 2)


def tag(n, x, y, tx, ty, s, w=230):
    ink.line([(x, y), (tx, ty)], D.INK, 2)
    ink.circle(x, y, 5, D.INK)
    ink.circle(tx, ty, 19, D.TONES["warn"][0])
    ink.text(tx, ty, n, 20, True, D.WHITE, "mm")
    return s


tag("1", *P(262, 398), *P(140, 474), "")
tag("2", *P(372, 306), *P(455, 474), "")
tag("3", *P(806, 384), *P(735, 474), "")
tag("4", *P(285, 172), *P(285, 60), "")
tag("5", *P(650, 200), *P(650, 60), "")
for x, y, h1, h2 in [(315, 60, "Head tilted back a little", "Mouth points down, so fluid runs out"),
                     (680, 60, "Chest free on both sides", "You can see every breath"),
                     (170, 474, "Lower arm out of the way", "Elbow bent, palm up"),
                     (485, 474, "Hand at the cheek", "Holds the head"),
                     (765, 474, "Upper knee bent forward", "Stops the body from rolling")]:
    ink.text(*P(x, y), h1, 21, True, anchor="lm")
    ink.text(*P(x, y + 27), h2, 19, fill=D.MUTED, anchor="lm")

px, pw = 1100, 440
y = hh + 24
for head, txt, t in [
    ("Before you roll", "Look for normal breathing, 10 seconds at most. Gasping is not breathing: start CPR.", "bad"),
    ("Injury possible?", "Neck, back, hip or pelvis: leave the person as found unless the place is unsafe.", "warn"),
    ("Later pregnancy", "Choose the left side.", "teal"),
    ("After the roll", "Stay and watch each breath. If it stops, roll the person onto the back and start CPR.", "bad"),
]:
    fg, bg = D.tone(t)
    n = ink.para(0, 0, head, pw - 50, 23, True, draw=False)
    m = ink.para(0, 0, txt, pw - 50, 20, draw=False)
    h = 16 + n + 8 + m + 18
    ink.box((px, y, px + pw, y + h), 12, fill=bg)
    ink.box((px, y, px + 8, y + h), 4, fill=fg)
    ink.para(px + 28, y + 16, head, pw - 50, 23, True, fg)
    ink.para(px + 28, y + 16 + n + 8, txt, pw - 50, 20)
    y += h + 16
print("panel ends", y, "footer", H - fh)
D.footer(ink, spec, W, H - fh, True)
out = ink.img.resize((W, H), Image.LANCZOS)
out.save(os.path.join(HERE, "diagram.png"))
print(ink.problems)
