# Cuts the nine pictogram symbols out of OSHA QuickCard 3491 (public domain, U.S. Department of Labor)
# and saves each as a clean black-on-transparent PNG. The red frame is redrawn in render.py.
# Usage: python -I make_symbols.py <folder with row0.png row1.png row2.png>
import sys, os
import cv2, numpy as np
src = sys.argv[1]
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "symbols")
names = [["flame-over-circle", "environment", "skull"], ["cylinder", "corrosion", "bomb"], ["health", "flame", "exclamation"]]
K = 8
for r in range(3):
    im = cv2.imread(os.path.join(src, f"row{r}.png"))
    b, g, rd = [c.astype(int) for c in cv2.split(im)]
    red = ((rd > 200) & (g < 160) & (b < 160)).astype("uint8")
    n, lab, st, _ = cv2.connectedComponentsWithStats(red)
    boxes = sorted([tuple(s[:4]) for s in st[1:] if s[2] > 120], key=lambda t: t[0])
    print(r, boxes)
    for (x, y, w, h), nm in zip(boxes, names[r]):
        crop = im[y:y + h, x:x + w]
        gray = crop.max(axis=2).astype("float32")  # red -> bright, black stays dark
        big = cv2.resize(gray, (w * K, h * K), interpolation=cv2.INTER_CUBIC)
        big = cv2.GaussianBlur(big, (0, 0), K * 0.42)
        alpha = np.clip((140 - big) * 6 + 128, 0, 255)
        # keep only the inside of the frame
        H, W = alpha.shape
        yy, xx = np.mgrid[0:H, 0:W]
        inside = (abs(xx - W / 2) + abs(yy - H / 2)) < W / 2 * 0.86
        alpha = (alpha * inside).astype("uint8")
        rgba = np.dstack([np.full_like(alpha, 20)] * 3 + [alpha])
        rgba = cv2.resize(rgba, (900, 900), interpolation=cv2.INTER_AREA)
        cv2.imwrite(os.path.join(out, nm + ".png"), rgba)
