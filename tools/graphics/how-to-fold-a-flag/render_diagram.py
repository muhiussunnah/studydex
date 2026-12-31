"""Draws the six folding steps with our own shapes. Header, footer and fonts come from graphics-tools/diagram.py."""
import json, math, os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, "F:/ubersuggest/graphics-tools")
import diagram as D

RED, WHITE, BLUE, EDGE, GHOST = (178, 34, 52), (255, 255, 255), (60, 59, 110), (70, 78, 92), (150, 158, 170)
S = D.S


def poly(ink, pts, fill, outline=None, width=2):
    p = [(x * S, y * S) for x, y in pts]
    ink.d.polygon(p, fill=fill)
    if outline:
        ink.d.line(p + [p[0]], fill=outline, width=int(width * S), joint="curve")


def star(ink, cx, cy, r):
    pts = []
    for i in range(10):
        a = -math.pi / 2 + i * math.pi / 5
        q = r if i % 2 == 0 else r * 0.4
        pts.append((cx + q * math.cos(a), cy + q * math.sin(a)))
    poly(ink, pts, WHITE)


def stripes(ink, x, y, w, h, n, first=RED):
    """n stripes (may end in a part of one) over height h"""
    sh, i, yy = h / n, 0, y
    while i < n - 1e-6:
        k = min(1, n - i)
        c = first if i % 2 == 0 else (WHITE if first == RED else RED)
        ink.d.rectangle((x * S, yy * S, (x + w) * S, (yy + sh * k) * S), fill=c)
        yy += sh * k
        i += 1


def union(ink, x, y, uw, uh, full_h):
    """top part (height uh) of a union whose full height is full_h"""
    ink.d.rectangle((x * S, y * S, (x + uw) * S, (y + uh) * S), fill=BLUE)
    for row in range(9):
        cy = y + full_h * (row + 1) / 10
        r = full_h * 0.045
        if cy + r > y + uh:
            break
        for col in range(6 if row % 2 == 0 else 5):
            star(ink, x + uw * ((2 * col + 1 if row % 2 == 0 else 2 * col + 2) / 12), cy, r)


def dash(ink, a, b, fill=GHOST, width=2, step=7):
    L = math.hypot(b[0] - a[0], b[1] - a[1])
    n = int(L // step)
    for i in range(0, n, 2):
        t, u = i / n, min((i + 1) / n, 1)
        ink.line([(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t), (a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u)], fill, width)


def arrow(ink, a, b, fill=EDGE, width=4):
    ink.line([a, b], fill, width)
    ang = math.atan2(b[1] - a[1], b[0] - a[0])
    poly(ink, [b, (b[0] - 14 * math.cos(ang - 0.5), b[1] - 14 * math.sin(ang - 0.5)), (b[0] - 14 * math.cos(ang + 0.5), b[1] - 14 * math.sin(ang + 0.5))], fill)


def tri_stripes(ink, x0, x1, top, bot, right_low):
    """folded corner: vertical stripes inside a triangle. right_low: diagonal runs from (x1,top) down to (x0,bot)"""
    w = x1 - x0
    n = 3.25
    k = 0
    while k < n:
        a, b = x0 + w * k / n, x0 + w * min(k + 1, n) / n
        c = RED if k % 2 == 0 else WHITE
        if right_low:  # corner at (x0, top)
            poly(ink, [(a, top), (b, top), (b, bot - (bot - top) * (b - x0) / w), (a, bot - (bot - top) * (a - x0) / w)], c)
        else:          # corner at (x1, top), diagonal from (x0, top) to (x1, bot)
            poly(ink, [(a, top), (b, top), (b, top + (bot - top) * (b - x0) / w), (a, top + (bot - top) * (a - x0) / w)], c)
        k += 1


def draw_step(ink, i, x, y):
    if i == 0:
        w, h = 323, 170
        stripes(ink, x, y, w, h, 13)
        union(ink, x, y, h * 0.76, h * 7 / 13, h * 7 / 13)
        ink.d.rectangle((x * S, y * S, (x + w) * S, (y + h) * S), outline=EDGE, width=2 * S)
        dash(ink, (x, y + h / 2), (x + w, y + h / 2), (20, 24, 32), 3, 9)
    elif i == 1:
        w, h = 323, 85
        yy = y + 40
        stripes(ink, x, yy, w, h, 6.5)
        ink.d.rectangle((x * S, yy * S, (x + w) * S, (yy + h) * S), outline=EDGE, width=2 * S)
        dash(ink, (x, yy + h / 2), (x + w, yy + h / 2), (20, 24, 32), 3, 9)
        ink.text(x, yy - 28, "Open edge", 20, fill=D.MUTED)
        ink.text(x, yy + h + 8, "Folded edge", 20, fill=D.MUTED)
    elif i == 2:
        strip(ink, x, y + 60, 323, 42.5, 0)
        ink.text(x, y + 60 - 28, "Open edge", 20, fill=D.MUTED)
        ink.text(x, y + 60 + 51, "Folded edge", 20, fill=D.MUTED)
    elif i == 3:
        L, h = 420, 56
        yy = y + 44
        strip(ink, x, yy, L, h, 0, cut=h)
        poly(ink, [(x + L - h, yy), (x + L, yy), (x + L - h, yy + h)], WHITE)
        tri_stripes(ink, x + L - h, x + L, yy, yy + h, True)
        poly(ink, [(x + L - h, yy), (x + L, yy), (x + L - h, yy + h)], None, EDGE)
        dash(ink, (x + L, yy), (x + L, yy + h)); dash(ink, (x + L, yy + h), (x + L - h, yy + h))
        arrow(ink, (x + L + 2, yy + h + 4), (x + L - h + 12, yy + 12))
    elif i == 4:
        L, h = 420, 56
        yy = y + 44
        strip(ink, x, yy, L - h, h, 0, full=L)
        tri_stripes(ink, x + L - 2 * h, x + L - h, yy, yy + h, False)
        poly(ink, [(x + L - 2 * h, yy), (x + L - h, yy), (x + L - h, yy + h)], None, EDGE)
        dash(ink, (x + L - h, yy), (x + L, yy)); dash(ink, (x + L, yy), (x + L - h, yy + h))
        arrow(ink, (x + L - 6, yy - 14), (x + L - 2 * h + 6, yy - 14))
    else:
        a = 146
        poly(ink, [(x, y), (x, y + a), (x + a, y + a)], BLUE, EDGE)
        for px, py in ((22, 58), (22, 94), (22, 128), (56, 94), (56, 128), (90, 128)):
            star(ink, x + px, y + py, 12)
        ink.para(x + a + 34, y + 14, "A 5 x 9.5 ft burial flag ends about 15 in on the two short sides and 21 in on the long side.", 230, 20, fill=D.INK)


def strip(ink, x, y, L, h, k, cut=0, full=None):
    full = full or L
    uw = full / 1.9 * 0.76
    stripes(ink, x, y, L, h, 3.25)
    union(ink, x, y, uw, h, h * 4 * 7 / 13)
    if cut:
        ink.d.polygon([((x + L) * S, (y - 2) * S), ((x + L + 3) * S, (y - 2) * S), ((x + L + 3) * S, (y + h + 3) * S), ((x + L - cut) * S, (y + h + 3) * S)], fill=D.BG)
        ink.line([(x + L - cut, y + h), (x, y + h), (x, y), (x + L, y)], EDGE, 2)
    else:
        ink.d.rectangle((x * S, y * S, (x + L) * S, (y + h) * S), outline=EDGE, width=2 * S)


def flagsteps(ink, b, x, y, w, draw):
    cw = (w - 2 * 40) / 3
    rh = [276, 250]
    if draw:
        for i, it in enumerate(b["items"]):
            r, c = divmod(i, 3)
            cx, cy = x + c * (cw + 40), y + (rh[0] if r else 0)
            ink.circle(cx + 17, cy + 17, 17, D.HEAD_2)
            ink.text(cx + 17, cy + 17, str(i + 1), 20, True, D.WHITE, "mm")
            ink.text(cx + 46, cy + 4, it["title"], 23, True)
            ink.para(cx, cy + 44, it["text"], cw - 6, 20, fill=D.MUTED)
            draw_step(ink, i, cx, cy + (82 if i < 3 else 100))
    return sum(rh)


D.KINDS["flagsteps"] = flagsteps
spec = json.load(open(os.path.join(HERE, "diagram.json"), encoding="utf-8"))
img, problems = D.render(spec, spec.get("size", "wide"))
img.save(spec["file"], "WEBP", quality=88, method=6)
print(img.size, problems)
