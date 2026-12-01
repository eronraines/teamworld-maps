/* Soaring birds: find the bird's dark outline against the sky and measure wingtip to wingtip. Pure functions. */
(function (root) {
  'use strict';

  function luminance(img) {
    const n = img.width * img.height, L = new Float32Array(n), d = img.data;
    for (let i = 0, j = 0; i < n; i++, j += 4) L[i] = 0.299 * d[j] + 0.587 * d[j + 1] + 0.114 * d[j + 2];
    return L;
  }

  // Least-squares plane for the sky from a band of border pixels, with one pass of outlier removal.
  function skyPlane(L, w, h, band) {
    band = band || Math.max(4, Math.round(Math.min(w, h) * 0.03));
    let pts = [];
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      if (x < band || y < band || x >= w - band || y >= h - band) pts.push([x, y, L[y * w + x]]);
    }
    let fit = planeFit(pts), sd = 0;
    for (let pass = 0; pass < 2; pass++) {
      const res = pts.map(p => p[2] - (fit.a + fit.b * p[0] + fit.c * p[1]));
      const abs = res.map(Math.abs).sort((a, b) => a - b);
      sd = 1.4826 * abs[Math.floor(abs.length / 2)] + 0.5;
      const keep = pts.filter((p, i) => Math.abs(res[i]) < 3 * sd);
      if (keep.length < 20 || keep.length === pts.length) break;
      pts = keep; fit = planeFit(pts);
    }
    return { a: fit.a, b: fit.b, c: fit.c, sd };
  }
  function planeFit(pts) {
    let n = 0, sx = 0, sy = 0, sz = 0, sxx = 0, syy = 0, sxy = 0, sxz = 0, syz = 0;
    for (const p of pts) { n++; sx += p[0]; sy += p[1]; sz += p[2]; sxx += p[0] * p[0]; syy += p[1] * p[1]; sxy += p[0] * p[1]; sxz += p[0] * p[2]; syz += p[1] * p[2]; }
    const M = [[n, sx, sy], [sx, sxx, sxy], [sy, sxy, syy]], v = [sz, sxz, syz];
    const det = m => m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]);
    const D = det(M);
    if (Math.abs(D) < 1e-9) return { a: sz / Math.max(n, 1), b: 0, c: 0 };
    const col = (k) => M.map((r, i) => r.map((x, j) => (j === k ? v[i] : x)));
    return { a: det(col(0)) / D, b: det(col(1)) / D, c: det(col(2)) / D };
  }

  function hull(points) {
    const p = points.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    if (p.length < 3) return p;
    const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
    const lo = [], up = [];
    for (const q of p) { while (lo.length >= 2 && cross(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
    for (let i = p.length - 1; i >= 0; i--) { const q = p[i]; while (up.length >= 2 && cross(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
    up.pop(); lo.pop(); return lo.concat(up);
  }

  /* img: {data, width, height} (RGBA). seed: [x, y] near the bird.
     Returns the bird's span in pixels (wingtip to wingtip, widest line across the outline) and the two tips. */
  function measureBird(img, seed, opt) {
    opt = opt || {};
    const w = img.width, h = img.height, L = luminance(img), sky = skyPlane(L, w, h);
    const dark = new Float32Array(w * h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) dark[y * w + x] = sky.a + sky.b * x + sky.c * y - L[y * w + x];
    const r = Math.round(opt.searchR || 60), sx = Math.round(seed[0]), sy = Math.round(seed[1]);
    let P = -1e9, px = sx, py = sy;
    for (let y = Math.max(1, sy - r); y <= Math.min(h - 2, sy + r); y++) for (let x = Math.max(1, sx - r); x <= Math.min(w - 2, sx + r); x++) {
      if ((x - sx) ** 2 + (y - sy) ** 2 > r * r) continue;
      let s = 0; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) s += dark[(y + dy) * w + x + dx];
      if (s > P) { P = s; px = x; py = y; }
    }
    P /= 9;
    const snr = P / sky.sd;
    if (P < 8 || snr < 6) return { ok: false, reason: 'faint', snr, contrast: P };
    const thr = Math.max(4 * sky.sd, (opt.frac || 0.3) * P);
    const seen = new Uint8Array(w * h), stack = [py * w + px], pix = [];
    seen[py * w + px] = 1;
    let touches = false, sw = 0, cx = 0, cy = 0;
    const maxN = opt.maxArea || Math.floor(w * h * 0.2);
    while (stack.length) {
      const i = stack.pop(), x = i % w, y = (i / w) | 0;
      if (dark[i] < thr) continue;
      pix.push([x, y]); const wt = dark[i]; sw += wt; cx += wt * x; cy += wt * y;
      if (pix.length > maxN) return { ok: false, reason: 'too_big' };
      if (x === 0 || y === 0 || x === w - 1 || y === h - 1) touches = true;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        const nx = x + dx, ny = y + dy; if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
        const j = ny * w + nx; if (!seen[j]) { seen[j] = 1; if (dark[j] >= thr) stack.push(j); }
      }
    }
    if (pix.length < 6) return { ok: false, reason: 'tiny', snr, contrast: P };
    const H = hull(pix);
    let best = 0, a = H[0], b = H[0];
    for (let i = 0; i < H.length; i++) for (let j = i + 1; j < H.length; j++) {
      const d = (H[i][0] - H[j][0]) ** 2 + (H[i][1] - H[j][1]) ** 2; if (d > best) { best = d; a = H[i]; b = H[j]; }
    }
    const len = Math.sqrt(best), ux = len ? (b[0] - a[0]) / len : 1, uy = len ? (b[1] - a[1]) / len : 0;
    const tipA = [a[0] + 0.5 - 0.25 * ux, a[1] + 0.5 - 0.25 * uy], tipB = [b[0] + 0.5 + 0.25 * ux, b[1] + 0.5 + 0.25 * uy];
    return { ok: !touches, reason: touches ? 'edge' : '', span: len + 0.5, tips: [tipA, tipB], centroid: [cx / sw + 0.5, cy / sw + 0.5],
      area: pix.length, contrast: P, snr, threshold: thr, sky };
  }

  // Widest believable frame: the largest spans that are not far above the typical span (guards against merges)
  function pickWidest(list) {
    const ok = list.filter(m => m && m.ok);
    if (!ok.length) return null;
    const spans = ok.map(m => m.span).sort((x, y) => x - y), med = spans[Math.floor(spans.length / 2)];
    const good = ok.filter(m => m.span <= 1.5 * med).sort((x, y) => y.span - x.span);
    const top = good.slice(0, 3), best = good[0];
    best.spanUsed = top.reduce((s, m) => s + m.span, 0) / top.length;
    return best;
  }

  const api = { luminance, skyPlane, hull, measureBird, pickWidest };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.SoarMeasure = api;
})(typeof self !== 'undefined' ? self : this);
