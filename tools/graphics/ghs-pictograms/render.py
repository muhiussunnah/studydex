# Renders diagram.webp (nine-pictogram grid) and infographic.webp for ghs-pictograms.
# Uses the shared engines in F:/ubersuggest/graphics-tools plus two custom blocks that show the pictograms.
# Usage: python -I render.py
import sys, os, json, base64, io
sys.path.insert(0, "F:/ubersuggest/graphics-tools")
import diagram as D
import infographic_pro as G
from PIL import Image, ImageDraw

HERE = os.path.dirname(os.path.abspath(__file__))
PUB = "F:/ubersuggest/studydex/public/guides/ghs-pictograms"
RED = (214, 32, 39)


def picto(name, px):
    """Red-framed square on its point with OSHA's symbol in it, on transparent background."""
    k = 4
    n = px * k
    im = Image.new("RGBA", (n, n), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    c = n / 2
    d.polygon([(c, 0), (n, c), (c, n), (0, c)], fill=RED + (255,))
    r = c * 0.845
    d.polygon([(c, c - r), (c + r, c), (c, c + r), (c - r, c)], fill=(255, 255, 255, 255))
    sym = Image.open(os.path.join(HERE, "symbols", name + ".png")).convert("RGBA").resize((n, n), Image.LANCZOS)
    im.alpha_composite(sym)
    return im.resize((px, px), Image.LANCZOS)


# ---- diagram block ----
def pictos(ink, b, x, y, w, draw):
    cols, rh, p = 3, 174, 164
    cw = w / cols
    items = b["items"]
    if draw:
        for i, it in enumerate(items):
            cx, cy = x + (i % cols) * cw, y + (i // cols) * rh
            im = picto(it["img"], p * D.S)
            ink.img.paste(im, (int(cx * D.S), int((cy + 4) * D.S)), im)
            tx, tw = cx + p + 16, cw - p - 40
            th = 26 + 8 + ink.para(0, 0, it["text"], tw, 20, draw=False) + (30 if it.get("tag") else 0)
            ty = cy + 4 + (p - th) / 2
            ink.text(tx, ty, it["name"], 25, True)
            if ink.tw(it["name"], 25, True) > tw + 20:
                ink.problems.append("name too wide: " + it["name"])
            hh = ink.para(tx, ty + 34, it["text"], tw, 20, fill=D.MUTED)
            if it.get("tag"):
                t = it["tag"]
                yy = ty + 34 + hh + 8
                ink.box((tx, yy, tx + ink.tw(t, 16, True) + 22, yy + 27), 13, fill=(252, 242, 224))
                ink.text(tx + 11, yy + 13.5, t, 16, True, (161, 92, 7), "lm")
    return rh * ((len(items) + cols - 1) // cols)


D.KINDS["pictos"] = pictos


# ---- infographic blocks ----
def uri(name, px=360):
    buf = io.BytesIO()
    picto(name, px).save(buf, "PNG")
    return "data:image/png;base64," + base64.b64encode(buf.getvalue()).decode()


def s_pairs(s):
    out = []
    for pair in s["items"]:
        cells = "".join(
            f'<div style="display:flex;gap:20px;align-items:center">' + (f'<img src="{uri(c["img"])}" style="width:150px;height:150px;flex:none">' if c.get("img") else "") +
            f'<div><div style="font:700 26px Bahnschrift;color:#021762">{G.e(c["name"])}</div>'
            f'<div style="font-size:21px;line-height:1.35;color:#33475b;margin-top:6px">{G.e(c["text"])}</div></div></div>' for c in pair["cells"])
        tip = f'<div style="font-size:21px;font-weight:600;margin-top:16px;color:#1f3347">{G.e(pair["tip"])}</div>' if pair.get("tip") else ""
        out.append(f'<div style="background:#f4f8fd;border-radius:20px;padding:24px 26px;margin-bottom:20px">'
                   f'<div style="display:grid;grid-template-columns:repeat({pair.get("cols", 2)},1fr);gap:20px 24px">{cells}</div>{tip}</div>')
    return "".join(out)


def s_drop(s):
    rows = []
    for it in s["items"]:
        keep, drop = uri(it["keep"]), uri("exclamation")
        rows.append(
            f'<div style="display:grid;grid-template-columns:120px 60px 120px 1fr;gap:18px;align-items:center;background:#f4f8fd;border-radius:20px;padding:18px 24px;margin-bottom:16px">'
            f'<img src="{keep}" style="width:120px;height:120px"><div style="font:700 21px Bahnschrift;text-align:center;color:#33475b">drops</div>'
            f'<div style="position:relative;width:120px;height:120px"><img src="{drop}" style="width:120px;height:120px;opacity:.4">'
            f'<svg viewBox="0 0 120 120" style="position:absolute;left:0;top:0;width:120px;height:120px"><path d="M22 98 98 22" stroke="#021762" stroke-width="9" stroke-linecap="round"/></svg></div>'
            f'<div><div style="font:700 25px Bahnschrift;color:#021762">{G.e(it["title"])}</div>'
            f'<div style="font-size:21px;line-height:1.35;color:#33475b;margin-top:4px">{G.e(it["text"])}</div></div></div>')
    return "".join(rows)


G.KINDS["pairs"] = s_pairs
G.KINDS["drop"] = s_drop

if __name__ == "__main__":
    spec = json.load(open(os.path.join(HERE, "diagram.json"), encoding="utf8"))
    img, problems = D.render(spec, "wide")
    img.save(os.path.join(HERE, "diagram.png"))
    img.save(PUB + "/diagram.webp", "WEBP", quality=88, method=6)
    print("diagram", img.size, problems)
    spec = json.load(open(os.path.join(HERE, "infographic.json"), encoding="utf8"))
    tmp = os.path.join(HERE, "infographic-render.webp")
    size = G.render(spec, tmp)
    im = Image.open(tmp).convert("RGB")
    im.save(os.path.join(HERE, "infographic.png"))
    im.save(PUB + "/infographic.webp", "WEBP", quality=88, method=6)
    print("infographic", size)
