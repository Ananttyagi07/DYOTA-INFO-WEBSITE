"""Trace the supplied Dyota raster logo into clean vector paths (potrace-style curves).
Output: logo-trace.json  (components with class, bbox, SVG path data in the original 606x411 space).
Run with a python that has: numpy pillow scipy potracer.   The original PNG is kept in this folder.
"""
import json, sys
import numpy as np
from PIL import Image
from scipy import ndimage as ndi
import potrace

SCALE = 4
im = Image.open("original-logo.png").convert("RGBA")
W, H = im.size
arr = np.array(im).astype(np.float32)
alpha = arr[..., 3] / 255.0
prem = arr[..., :3] * alpha[..., None]

def up(a):
    return np.array(Image.fromarray(a.astype(np.float32), mode="F").resize((W * SCALE, H * SCALE), Image.BICUBIC))

A = up(alpha)
R, G, B = (up(prem[..., i]) for i in range(3))
col = np.stack([R, G, B], -1) / np.maximum(A[..., None], 1e-3)

fg = A > 0.5
fg = ndi.binary_closing(fg, iterations=3)           # heals the faint diamond watermark lattice
fg = ndi.binary_fill_holes(fg) | fg if False else fg
teal = fg & ((col[..., 1] - col[..., 0]) > 50)
slate = fg & ~teal

def components(mask, min_px):
    lab, n = ndi.label(mask)
    out = []
    for i in range(1, n + 1):
        m = lab == i
        if m.sum() < min_px: continue
        ys, xs = np.where(m)
        out.append((m, (xs.min() / SCALE, ys.min() / SCALE, (xs.max() + 1) / SCALE, (ys.max() + 1) / SCALE)))
    return out

def to_path(m):
    bm = potrace.Bitmap(~m)  # potracer inverts bool input itself; pass the negative so the ink is what gets traced
    plist = bm.trace(turdsize=20, turnpolicy=potrace.POTRACE_TURNPOLICY_MINORITY, alphamax=1.1, opticurve=True, opttolerance=0.6)
    parts = []
    f = lambda p: f"{p.x / SCALE:.2f} {p.y / SCALE:.2f}"
    for curve in plist:
        parts.append("M " + f(curve.start_point))
        for seg in curve.segments:
            if seg.is_corner:
                parts.append("L " + f(seg.c) + " L " + f(seg.end_point))
            else:
                parts.append("C " + f(seg.c1) + " " + f(seg.c2) + " " + f(seg.end_point))
        parts.append("Z")
    return " ".join(parts)

res = []
for cls, mask in (("teal", teal), ("slate", slate)):
    for m, bb in components(mask, 90):
        # the mean colour of the component = true brand colour
        mc = col[m].mean(0)
        res.append({"cls": cls, "bbox": [round(v, 1) for v in bb], "rgb": [int(v) for v in mc], "d": to_path(m), "px": int(m.sum() / SCALE**2)})
res.sort(key=lambda r: (r["bbox"][0]))
json.dump({"w": W, "h": H, "parts": res}, open("logo-trace.json", "w"))
for i, r in enumerate(res): print(i, r["cls"], r["bbox"], r["rgb"], r["px"], len(r["d"]))
