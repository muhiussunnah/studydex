"""Signal flag chart and infographic (own drawings, shapes from flag-data.ts). Run: python -I draw.py [diagram|infographic]"""
import sys, json, os
sys.path.insert(0, 'F:/ubersuggest/graphics-tools')
here = os.path.dirname(os.path.abspath(__file__))
data = json.load(open(here + '/flags.json', encoding='utf-8'))
COL, SIZE, EDGE = data['colors'], data['size'], data['edge']
BY = {f['char']: f for f in data['flags']}
SLUG = 'study-guides/military-standards/nautical-flags'
which = sys.argv[1:] or ['diagram', 'infographic']

SHORT = {'A': 'Diver down; pass slowly', 'B': 'Dangerous goods', 'C': 'Yes', 'D': 'Keep clear; hard to maneuver', 'E': 'Turning to starboard',
 'F': 'Disabled; talk to me', 'G': 'I need a pilot', 'H': 'Pilot on board', 'I': 'Turning to port', 'J': 'Fire or leak, dangerous cargo',
 'K': 'I want to talk to you', 'L': 'Stop your vessel now', 'M': 'Stopped, making no way', 'N': 'No', 'O': 'Man overboard',
 'P': 'In harbor: all aboard, leaving soon', 'Q': 'Healthy; asks to be cleared in', 'R': 'No meaning alone', 'S': 'Engines going astern',
 'T': 'Keep clear; pair trawling', 'U': 'You are running into danger', 'V': 'I need assistance', 'W': 'I need medical help',
 'X': 'Stop; watch my signals', 'Y': 'Dragging my anchor', 'Z': 'I need a tug'}

def rgb(h): return tuple(int(h[i:i + 2], 16) for i in (1, 3, 5))

def diagram():
    import diagram as D
    from diagram import Ink, S, M, INK, MUTED, LINE
    from PIL import Image, ImageDraw
    D.BRAND, D.SITE = 'StudyDex', 'studydex.io'
    spec = {'kicker': 'Signal flags', 'title': 'What each flag means when it flies alone',
            'subtitle': 'International Code of Signals, short form. The pole is on the left of every flag.', 'slug': SLUG,
            'source': 'NGA Pub. 102, International Code of Signals, single letter signals. Drawn by StudyDex.'}
    w, h = 1600, 900
    k = Ink(w, h)
    hh = D.header(k, spec, w, True); fh = D.footer(k, spec, w, 0, False)
    top, bottom = hh + 22, h - fh - 6
    cw, rh = (w - 2 * M) / 7, (bottom - top) / 4
    fw, fhh = 84, 70
    def flag(x, y, f):
        fx, fy = fw / 60, fhh / 50
        lay = Image.new('RGB', (int(fw * S), int(fhh * S)), 'white'); d = ImageDraw.Draw(lay)
        for s in f['shapes']:
            c = rgb(COL[s['color']])
            if 'circle' in s:
                a, b, r = s['circle']; d.ellipse(((a - r) * fx * S, (b - r) * fy * S, (a + r) * fx * S, (b + r) * fy * S), fill=c)
            else: d.polygon([(p[0] * fx * S, p[1] * fy * S) for p in s['points']], fill=c)
        mask = Image.new('L', lay.size, 0)
        edge = [(p[0] * fx, p[1] * fy) for p in EDGE[f['outline']]]
        ImageDraw.Draw(mask).polygon([(a * S, b * S) for a, b in edge], fill=255)
        k.img.paste(lay, (int(x * S), int(y * S)), mask)
        k.line([(x + a, y + b) for a, b in edge + [edge[0]]], (90, 100, 115), 1.4)
    for i in range(26):
        ch = chr(65 + i); f = BY[ch]
        x, y = M + (i % 7) * cw, top + (i // 7) * rh
        flag(x, y, f)
        k.text(x + fw + 12, y + 2, ch, 34, True)
        k.text(x + fw + 12, y + 44, f['name'], 20, False, MUTED)
        n = k.lines(SHORT[ch], cw - 18, 20, True)
        if len(n) > 2: k.problems.append(ch + ' needs 3 lines')
        k.para(x, y + fhh + 9, SHORT[ch], cw - 18, 20, True, gap=4)
    x, y = M + 5 * cw, top + 3 * rh
    k.box((x, y - 2, w - M, y + 122), 10, (232, 243, 246))
    k.para(x + 20, y + 14, 'G, P and Z have a second meaning between fishing vessels. In the Navy, some flags carry other messages.', 2 * cw - 40, 20, gap=7)
    D.footer(k, spec, w, h - fh, True)
    print('problems', k.problems)
    k.img.resize((w, h), Image.LANCZOS).save(here + '/diagram-render.webp', 'WEBP', quality=90, method=6)

def svg(f, w):
    a, b = SIZE[f['outline']]
    cid = 'c' + f['char'] + str(w)
    pts = lambda p: ' '.join(f'{x:g},{y:g}' for x, y in p)
    body = ''.join(f'<circle cx="{s["circle"][0]:g}" cy="{s["circle"][1]:g}" r="{s["circle"][2]:g}" fill="{COL[s["color"]]}"/>' if 'circle' in s else f'<polygon points="{pts(s["points"])}" fill="{COL[s["color"]]}"/>' for s in f['shapes'])
    return (f'<svg width="{w}" viewBox="-1 -1 {a + 2} {b + 2}" style="display:block"><defs><clipPath id="{cid}"><polygon points="{pts(EDGE[f["outline"]])}"/></clipPath></defs>'
            f'<g clip-path="url(#{cid})">{body}</g><polygon points="{pts(EDGE[f["outline"]])}" fill="none" stroke="#5a6473" stroke-width="1"/></svg>')

R, W, B, Y, K = (COL[c] for c in ('red', 'white', 'blue', 'yellow', 'black'))
TRI = lambda inner: f'<svg width="150" viewBox="-1 -1 92 60" style="display:block">{inner}<polygon points="0,0 90,29 0,58" fill="none" stroke="#5a6473" stroke-width="1"/></svg>'
SUBS = [('1st substitute', TRI(f'<polygon points="0,0 90,29 0,58" fill="{B}"/><polygon points="0,13 50,29 0,45" fill="{Y}"/>'), 'repeats the 1st flag'),
        ('2nd substitute', TRI(f'<polygon points="0,0 90,29 0,58" fill="{W}"/><polygon points="0,0 32,10.3 32,47.7 0,58" fill="{B}"/>'), 'repeats the 2nd flag'),
        ('3rd substitute', TRI(f'<polygon points="0,0 90,29 0,58" fill="{W}"/><polygon points="0,20 62,20 90,29 62,38 0,38" fill="{K}"/>'), 'repeats the 3rd flag'),
        ('Answering pennant', '<svg width="150" viewBox="-1 -1 112 36" style="display:block"><defs><clipPath id="ap"><polygon points="0,0 110,10 110,24 0,34"/></clipPath></defs><g clip-path="url(#ap)">'
         + ''.join(f'<rect x="{i * 22}" y="0" width="22.2" height="34" fill="{R if i % 2 == 0 else W}"/>' for i in range(5)) + '</g><polygon points="0,0 110,10 110,24 0,34" fill="none" stroke="#5a6473" stroke-width="1"/></svg>', '"I understand," or a decimal point')]
DIVE = f'<svg width="190" viewBox="-1 -1 62 52" style="display:block"><defs><clipPath id="dv"><rect width="60" height="50"/></clipPath></defs><rect width="60" height="50" fill="{R}"/><g clip-path="url(#dv)"><polygon points="-8,0 8,0 68,50 52,50" fill="{W}"/></g><rect width="60" height="50" fill="none" stroke="#5a6473" stroke-width="1"/></svg>'

def infographic():
    import infographic_pro as P
    e = P.e
    def pennants(s):
        a = ''.join(f'<div style="display:flex;align-items:center;gap:14px"><div style="font:700 40px Bahnschrift;width:28px;color:#021762">{c}</div>{svg(BY[c], 140)}</div>' for c in '1234567890')
        b = ''.join(f'<div>{g}<div style="font-size:21px;font-weight:700;margin-top:10px">{e(n)}</div><div style="font-size:20px;color:#33475b;line-height:1.3">{e(t)}</div></div>' for n, g, t in SUBS)
        return f'<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:26px 14px">{a}</div><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:20px;align-items:end;margin-top:36px;border-top:1px solid #dfe8f3;padding-top:30px">{b}</div>'
    def two(s):
        out = ''
        for g, t, pts in ((svg(BY['A'], 190), 'Flag Alfa', ['Protects the vessel from collision', 'Federal rule for small vessels in diving operations', 'Rigid copy, at least 1 meter (3.3 feet) high', 'Seen from all around']),
                          (DIVE, 'Diver-down flag', ['Marks the spot where people are under water', 'State law, so the details change', 'Florida: 20 by 24 inches on a vessel, 12 by 12 in the water', 'Florida boats keep 100 or 300 feet away'])):
            li = ''.join(f'<li>{e(p)}</li>' for p in pts)
            out += f'<div class="cside" style="background:#f4f8fd;border-color:#c9d8ea">{g}<div class="chead" style="color:#021762;margin-top:20px">{e(t)}</div><ul style="--dot:#075acf">{li}</ul></div>'
        return f'<div class="compare">{out}</div>'
    def navy(s):
        rows = ''.join(f'<tr><td style="width:120px">{svg(BY[c], 76)}</td><td>{e(c)}</td><td>{e(a)}</td><td>{e(b)}</td></tr>' for c, a, b in s['rows'])
        return f'<table><thead><tr><th>Flag</th><th></th><th>International Code</th><th>Navy training manual</th></tr></thead><tbody>{rows}</tbody></table>'
    def bz(s):
        li = ''.join(f'<div style="display:grid;grid-template-columns:150px 1fr;gap:20px;padding:15px 0;border-top:1px solid #dfe8f3"><div style="font:700 25px Bahnschrift;color:#075acf">{e(a)}</div><div style="font-size:22px;line-height:1.35">{e(b)}</div></div>' for a, b in s['rows'])
        return f'<div style="display:grid;grid-template-columns:200px 1fr;gap:44px;align-items:center"><div>{svg(BY["B"], 180)}<div style="height:14px"></div>{svg(BY["Z"], 180)}</div><div>{li}</div></div>'
    def nc(s):
        return f'<div style="display:grid;grid-template-columns:200px 1fr;gap:44px;align-items:center"><div>{svg(BY["N"], 180)}<div style="height:14px"></div>{svg(BY["C"], 180)}</div><div style="font-size:26px;line-height:1.45;font-weight:600;color:#1f2a37">{e(s["text"])}</div></div>'
    P.KINDS.update(pennants=pennants, two=two, navy=navy, bz=bz, nc=nc)
    spec = {'brand': 'studydex', 'file': here + '/infographic-render.webp', 'slug': SLUG, 'kicker': 'Signal flags',
        'title': 'Beyond the letters: numbers, divers and Bravo Zulu', 'subtitle': 'The rest of the flag set, two dive flags people mix up, and what the Navy does differently.',
        'hero': {'value': '40', 'label': 'flags in one full set of the International Code', 'note': '26 letters, 10 number pennants, 3 substitutes and 1 answering pennant.'},
        'sections': [
            {'type': 'pennants', 'title': 'Number pennants and helpers', 'icon': 'layers', 'note': 'A substitute saves a second set: it repeats a flag that is already in the same group.'},
            {'type': 'two', 'title': 'Two dive flags, two jobs', 'icon': 'eye', 'note': 'A dive boat can need both. Check the law of your state before you go.'},
            {'type': 'navy', 'title': 'Same flag, another message in the Navy', 'icon': 'alert', 'rows': [
                ('I', 'I am turning to port', 'Preparing to come alongside'), ('J', 'Fire or leak, dangerous cargo', 'I have a semaphore message'),
                ('K', 'I want to talk to you', 'Personnel working aloft'), ('Q', 'Healthy; asks to be cleared in', 'All boats return to the ship'),
                ('R', 'No meaning alone', 'In port: ready duty ship'), ('S', 'Engines going astern', 'Flaghoist drill')],
                'note': 'Navy column: a public training manual from the early 2000s. Current Navy signals may differ.'},
            {'type': 'bz', 'title': 'B over Z: well done', 'icon': 'check', 'rows': [('Before', 'The US Navy sent the letters TVG for "well done."'), ('After 1949', 'BZ comes in with an allied signal book, once NATO exists.'), ('March 1956', 'The alphabet changes. "Baker Zebra" becomes "Bravo Zulu."')]},
            {'type': 'nc', 'title': 'N over C: never as decoration', 'icon': 'alert', 'text': 'These two flags are a distress signal. Federal navigation rules forbid showing it for any other reason.'}],
        'sources': ['NGA Pub. 102', '33 CFR 83.27, 87.01 and 87.02', 'Florida Statutes 327.331', 'NAVEDTRA 14325 (Navy training manual)', 'U.S. Naval Historical Center, Bravo Zulu FAQ']}
    print(P.render(spec, spec['file']))

if 'diagram' in which: diagram()
if 'infographic' in which: infographic()
