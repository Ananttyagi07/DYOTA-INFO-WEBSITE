"""Build the Dyota logo as clean vector art.

 * Crescents: re-fitted from the traced raster as ONE smooth cubic per edge (no wobble, sharp tips).
 * Wordmark + tagline: Exo 2 Italic (SIL OFL) converted to outlines, letter by letter, laid out in the
   original lockup's positions. No font file is needed at runtime.
Outputs: ../../src/components/brand/logo-art.ts and ../../public/brand/{mark,wordmark,lockup}.svg
Run:  python build_logo.py   (needs numpy, potracer, pillow, scipy, fonttools; see trace_logo.py)
"""
import json, math, pathlib
import numpy as np
from PIL import Image
from scipy import ndimage as ndi
import potrace
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen

HERE = pathlib.Path(__file__).parent
OUT_TS = HERE / "../../src/components/brand/logo-art.ts"
OUT_PUB = HERE / "../../public/brand"
OUT_PUB.mkdir(parents=True, exist_ok=True)
TEAL, SLATE = "#2a9cb7", "#415a65"
SCALE = 4

# ---------------------------------------------------------------- crescents
im = Image.open(HERE / "original-logo.png").convert("RGBA")
W, H = im.size
arr = np.array(im).astype(np.float32)
alpha = arr[..., 3] / 255.0
prem = arr[..., :3] * alpha[..., None]
up = lambda a: np.array(Image.fromarray(a.astype(np.float32), mode="F").resize((W * SCALE, H * SCALE), Image.BICUBIC))
A = up(alpha); R, G, B = (up(prem[..., i]) for i in range(3))
col = np.stack([R, G, B], -1) / np.maximum(A[..., None], 1e-3)
fg = ndi.binary_closing(A > 0.5, iterations=3)
teal = fg & ((col[..., 1] - col[..., 0]) > 50)
slate = fg & ~teal
lab_t, _ = ndi.label(teal); lab_s, _ = ndi.label(slate)

def comp_at(lab, x, y):  # component id at (x,y) in source px
    return lab == lab[int(y * SCALE), int(x * SCALE)]

def contour_points(mask):
    plist = potrace.Bitmap(~mask).trace(turdsize=20, alphamax=1.0, opticurve=True, opttolerance=0.8)
    curve = max(plist, key=lambda c: len(c.segments))
    pts, p0 = [], curve.start_point
    for seg in curve.segments:
        if seg.is_corner:
            pts += [(p0.x, p0.y), (seg.c.x, seg.c.y)]
        else:
            for t in np.linspace(0, 1, 16, endpoint=False):
                x = (1-t)**3*p0.x + 3*(1-t)**2*t*seg.c1.x + 3*(1-t)*t**2*seg.c2.x + t**3*seg.end_point.x
                y = (1-t)**3*p0.y + 3*(1-t)**2*t*seg.c1.y + 3*(1-t)*t**2*seg.c2.y + t**3*seg.end_point.y
                pts.append((x, y))
        p0 = seg.end_point
    return np.array(pts) / SCALE

def fit_cubic(P, a, b, iters=12):
    """least-squares cubic with fixed end points a, b through ordered points P"""
    d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]; t = d / d[-1]
    for _ in range(iters):
        b0, b1, b2, b3 = (1-t)**3, 3*(1-t)**2*t, 3*(1-t)*t**2, t**3
        rhs = P - np.outer(b0 + 0, a) - np.outer(b3, b)
        M = np.stack([b1, b2], 1)
        sol, *_ = np.linalg.lstsq(M, rhs, rcond=None)
        c1, c2 = sol
        # re-parametrise: nearest point on the curve for every sample
        tt = np.linspace(0, 1, 400)
        C = np.outer((1-tt)**3, a) + np.outer(3*(1-tt)**2*tt, c1) + np.outer(3*(1-tt)*tt**2, c2) + np.outer(tt**3, b)
        t = tt[np.argmin(((P[:, None, :] - C[None]) ** 2).sum(-1), axis=1)]
    return c1, c2

def crescent_path(mask):
    P = contour_points(mask)
    D = np.linalg.norm(P[:, None] - P[None], axis=-1); i, j = np.unravel_index(D.argmax(), D.shape)
    if i > j: i, j = j, i
    e1 = P[i:j + 1]; e2 = np.r_[P[j:], P[:i + 1]][::-1]   # both run tip A -> tip B
    tipA, tipB = (e1[0] + e2[0]) / 2, (e1[-1] + e2[-1]) / 2
    # drop the ragged few points at the tips before fitting
    k = max(3, int(len(e1) * 0.02)); l = max(3, int(len(e2) * 0.02))
    c1, c2 = fit_cubic(e1[k:-k], tipA, tipB); c3, c4 = fit_cubic(e2[l:-l], tipA, tipB)
    f = lambda p: f"{p[0]:.1f} {p[1]:.1f}"
    return f"M{f(tipA)}C{f(c1)} {f(c2)} {f(tipB)}C{f(c4)} {f(c3)} {f(tipA)}Z", (P.min(0), P.max(0))

outer, ob = crescent_path(comp_at(lab_t, 60, 200))      # big teal crescent
inner, ib = crescent_path(comp_at(lab_s, 120, 250))     # slate crescent
swoosh, sb = crescent_path(comp_at(lab_t, 300, 340))    # teal underline swoosh
print("crescent boxes", ob, ib, sb)

# ---------------------------------------------------------------- lettering: traced from the ORIGINAL logo, smoothed
def smooth_trace(mask, sigma, alphamax=1.15, tol=0.5):
    from scipy.ndimage import gaussian_filter
    m = gaussian_filter(mask.astype(np.float32), sigma) > 0.5
    plist = potrace.Bitmap(~m).trace(turdsize=12, alphamax=alphamax, opticurve=True, opttolerance=tol)
    f = lambda p: f"{p.x / SCALE:.1f} {p.y / SCALE:.1f}"
    out = []
    for curve in plist:
        out.append("M" + f(curve.start_point))
        for seg in curve.segments:
            out.append(("L" + f(seg.c) + "L" + f(seg.end_point)) if seg.is_corner else ("C" + f(seg.c1) + " " + f(seg.c2) + " " + f(seg.end_point)))
        out.append("Z")
    return "".join(out)

def comps(lab, y0, y1, x0, x1, min_px):
    res = []
    for i in range(1, lab.max() + 1):
        m = lab == i
        if m.sum() < min_px: continue
        ys, xs = np.where(m)
        cx, cy = xs.mean() / SCALE, ys.mean() / SCALE
        if y0 <= cy <= y1 and x0 <= cx <= x1: res.append((cx, m))
    return [m for _, m in sorted(res, key=lambda t: t[0])]

word = []
for m in comps(lab_s, 190, 218, 140, 330, 4000): word.append({"fill": "slate", "d": smooth_trace(m, 5)})
for m in comps(lab_t, 190, 218, 330, 590, 4000): word.append({"fill": "teal", "d": smooth_trace(m, 5)})
assert len(word) == 13, len(word)  # D Y O T A + I N F O T E C H
tag = [{"d": smooth_trace(m, 2.6, 1.0, 0.3)} for m in comps(lab_t, 245, 270, 200, 385, 40)]
print("letters", len(word), "tag glyphs", len(tag))

art = {
    "viewBox": [0, 0, W, H],
    "colors": {"teal": TEAL, "slate": SLATE},
    "mark": {"outer": outer, "inner": inner, "swoosh": swoosh},
    "markBox": [30, 26, 431, 388],
    "crescentBox": [30, 26, 323, 388],
    "word": word,
    "wordBox": [147, 182, 579, 224],
    "tag": tag,
}
OUT_TS.parent.mkdir(parents=True, exist_ok=True)
OUT_TS.write_text("// GENERATED by scripts/brand/build_logo.py. Do not edit by hand.\n"
                  "export const LOGO = " + json.dumps(art, separators=(",", ":")) + " as const;\n")

# ---------------------------------------------------------------- static svg files
def p(d, c): return f'<path d="{d}" fill="{c}"/>'
paths_word = "".join(p(w["d"], SLATE if w["fill"] == "slate" else TEAL) for w in word)
mark_inner = p(outer, TEAL) + p(inner, SLATE)
(OUT_PUB / "mark.svg").write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="24 20 305 374" role="img" aria-label="Dyota Infotech">{mark_inner}</svg>')
(OUT_PUB / "wordmark.svg").write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="144 178 438 50" role="img" aria-label="Dyota Infotech">{paths_word}</svg>')
(OUT_PUB / "lockup.svg").write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" role="img" aria-label="Dyota Infotech, Global IT Solution">{mark_inner}{p(swoosh, TEAL)}{paths_word}{"".join(p(t["d"], TEAL) for t in tag)}</svg>')
print("ok")
