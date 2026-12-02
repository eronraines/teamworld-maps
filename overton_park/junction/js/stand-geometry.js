window.GrownGeometry=(()=>{
// growable typed arrays: pushing millions of numbers into plain arrays (and copying them into typed arrays at the end)
// was much of the tree and grown-patch build time
class GA { constructor(T = Float32Array, cap = 4096) { this.T = T; this.a = new T(Math.max(16, Math.ceil(cap))); this.n = 0; }
  grow(k) { let L = this.a.length * 2; while (L < this.n + k) L *= 2; const b = new this.T(L); b.set(this.a); this.a = b; }
  push1(x) { if (this.n + 1 > this.a.length) this.grow(1); this.a[this.n++] = x; }
  push2(x, y) { if (this.n + 2 > this.a.length) this.grow(2); const a = this.a, n = this.n; a[n] = x; a[n + 1] = y; this.n = n + 2; }
  push() { const k = arguments.length; if (this.n + k > this.a.length) this.grow(k); for (let i = 0; i < k; i++) this.a[this.n++] = arguments[i]; }   // any number of values
  push3(x, y, z) { if (this.n + 3 > this.a.length) this.grow(3); const a = this.a, n = this.n; a[n] = x; a[n + 1] = y; a[n + 2] = z; this.n = n + 3; }
  get length() { return this.n; }
  view() { return this.a.length > this.n * 1.25 ? this.a.slice(0, this.n) : this.a.subarray(0, this.n); } }   // copy only if much space is unused

// Tree forms that follow the flood (tree-form-flood-indicators-and-tools.md, section 3) and crown colour: plain functions,
// shared by trees.js and the grown patch's background thread (patch_geometry.js)
function flareHeight(H) { return H >= 2.2 ? 1.8 + (H - 2.2) / 0.3 * 0.7 : H >= 0.8 ? 1.0 + (H - 0.8) / 1.4 * 0.8 : 0.1 + 0.3 * H / 0.8; }   // cypress flare / tupelo swelling height
function flareAmount(H, bottle) { return bottle ? (H >= 2.2 ? 1 : H >= 0.8 ? 0.35 + 0.65 * (H - 0.8) / 1.4 : 0.06 + 0.2 * H / 0.8)          // tupelo: noticeable / slight / little
  : (H >= 2.2 ? 1 : H >= 0.8 ? 0.55 + 0.45 * (H - 0.8) / 1.4 : 0.1 + 0.25 * H / 0.8); }                                                      // cypress: pronounced / less / very slight
function mossBand(H) {   // [top of the bright green above the ground (m), how bright and clear-edged it is (0-1)]
  const top = H >= 1.35 ? Math.min(3, 1.5 + (H - 1.35) / 1.15 * 1.4) : H >= 0.8 ? 0.7 + (H - 0.8) / 0.55 * 0.8 : 0.3 + 0.4 * H / 0.8;
  const k = H >= 1.35 ? 0.8 + 0.2 * Math.min(1, (H - 1.35) / 1.15) : H >= 0.8 ? 0.3 + 0.5 * (H - 0.8) / 0.55 : 0.3;
  return [top, k]; }
function crownTint(a, b, c) { const lb = 0.76 + a * 0.48, lw = b - 0.5; return [lb * (1 + 0.22 * lw), lb * (1 + 0.05 * lw) * (0.97 + 0.06 * c), lb * (1 - 0.32 * lw)]; }

// The grown patch's wood and leaves as plain arrays: tubes along the grown limbs (branch collars, a flared, swollen or
// buttressed base, broken and sawn ends) and leaf sprays on the outer twigs. Runs in a background thread (patch_worker.js)
// while the rest of the scene is built, or on the page itself if a background thread can't start. The page sets each
// tree's species, flood depth (H) and moss band first (forest_patch.js).



const UP = new THREE.Vector3(0, 1, 0);
function rng(seed) { let s = (seed * 2654435761) >>> 0 || 1; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
function h1(x) { const n = Math.sin(x * 127.1) * 43758.5453; return n - Math.floor(n); }
function vn2(a, b) { const i = Math.floor(a), j = Math.floor(b), f = a - i, g = b - j, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g);
  const H = (x, y) => h1(x * 7.13 + y * 157.7); return (H(i, j) * (1 - u) + H(i + 1, j) * u) * (1 - v) + (H(i, j + 1) * (1 - u) + H(i + 1, j + 1) * u) * v; }

const LOOK = {   // bark: bk_* from photo/bark.py; lichen: how much crustose lichen the species carries in the photos
  cypress: { bark: 'cypress', stain: 1, lichen: 0.25, flare: 'buttress', leaf: 0.62, droop: 0.35, desat: 0.65 },
  tupelo: { gain: 2.1, bark: 'tupelo', stain: 0.5, lichen: 0.8, flare: 'bottle', leaf: 0.55, droop: 0.4 },
  pine: { bark: 'pine', stain: 0.2, lichen: 0.3, flare: 'collar', leaf: 0.7, droop: -0.1 },
  // gains x3 (2026-11-18): close trunks rendered at a median brightness of 0.11-0.16, against about 0.2-0.5 for trunks in the
  // NPS park photos (stop 11, the boardwalk start), with the floor matched to those photos; the photo bark (bark2.py) shows the pattern
  sweetgum: { gain: 6.6, bark: 'sweetgum', stain: 0.3, lichen: 0.5, flare: 'collar', leaf: 0.6, droop: 0.3 },
  oak: { gain: 6.9, bark: 'oak', stain: 0.3, lichen: 0.6, flare: 'collar', leaf: 0.55, droop: 0.3 },
  ash: { gain: 6.3, bark: 'ash', stain: 0.3, lichen: 0.6, flare: 'collar', leaf: 0.75, droop: 0.35 },
  hardwood: { gain: 6.3, bark: 'ash', stain: 0.3, lichen: 0.6, flare: 'collar', leaf: 0.65, droop: 0.35 },
  hornbeam: { bark: 'smooth', tint: 0xb8bcc0, stain: 0.2, lichen: 0.5, flare: 'collar', leaf: 0.45, droop: 0.3 },
  beech: { bark: 'smooth', tint: 0xd8d8d4, stain: 0.2, lichen: 0.7, flare: 'collar', leaf: 0.65, droop: 0.35 },   // American beech: smooth grey (NPS photo of a beech at Congaree)
  holly: { bark: 'smooth', tint: 0xd4d2c8, stain: 0.2, lichen: 0.6, flare: 'collar', leaf: 0.4, droop: 0.1 },
  maple: { bark: 'smooth', tint: 0xb0aca4, stain: 0.2, lichen: 0.6, flare: 'collar', leaf: 0.5, droop: 0.3 },
};

const _N = new THREE.Vector3(), _pN = new THREE.Vector3(), _Bn = new THREE.Vector3(), _t1 = new THREE.Vector3(), _lp = new THREE.Vector3(), _ld = new THREE.Vector3(), _lo = new THREE.Vector3(),
  _ls = new THREE.Vector3(), _ln = new THREE.Vector3(), _lo0 = new THREE.Vector3(), _lq = new THREE.Vector3();
const QU = [-0.5, 0.5, 0.5, -0.5], QV = [0, 0, 1, 1];
const TRIG = {}, trig = segs => TRIG[segs] || (TRIG[segs] = Array.from({ length: segs + 1 }, (_, s) => { const th = s / segs * Math.PI * 2; return [Math.cos(th), Math.sin(th)]; }));
const segsFor = rr => rr > 0.35 ? 18 : rr > 0.15 ? 11 : rr > 0.06 ? 7 : rr > 0.03 ? 5 : 4;

// the patch is cut into 30 m tiles (each tree whole in the tile of its foot), one mesh per kind of bark, dead wood and leaf
// atlas in each tile, so the parts out of view are skipped when drawing
const TILE = 30, tileOf = t => Math.floor(t.x / TILE) + ',' + Math.floor(t.z / TILE);
function patchGeometry(D, T, DK = null) {
  // the boardwalk deck (0.1 m cells, its height): a trunk's flutes stop at the deck's edge rather than come up through the boards
  const deck = DK ? new Map(Array.from(DK.keys, (k, i) => [k, DK.hs[i]])) : null;
  const deckAt = (x, z) => { const i = Math.floor((x - DK.x0) / 0.1), j = Math.floor((z - DK.z0) / 0.1); let h;   // the highest deck within a cell's reach (keeps the bark about 10 cm clear)
    for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) { const v = deck.get((i + a) * 65536 + (j + b)); if (v !== undefined && (h === undefined || v > h)) h = v; } return h; };
  const newBuf = (V = 1024) => ({ p: new GA(Float32Array, 3 * V), n: new GA(Float32Array, 3 * V), uv: new GA(Float32Array, 2 * V), s: new GA(Float32Array, V), c: new GA(Float32Array, 2 * V), h: new GA(Float32Array, V), ao: new GA(Float32Array, V), rd: new GA(Float32Array, V), gr: new GA(Float32Array, V), w: new GA(Float32Array, V), m: new GA(Float32Array, 2 * V), i: new GA(Uint32Array, 6 * V) });
  const bark = {}, leaves = {}, deads = {}, trunks = new Array(T.length);
  const _a = new THREE.Vector3(), _b = new THREE.Vector3();
  let tris = 0;
  // rough vertex counts per bark kind, dead wood and leaf atlas, so the arrays are made about the right size at the start
  { const ev = {}, el = {}, ed = {};
    for (const t of T) { let v = 0, vd = 0; for (let g = t.n0; g < t.n1; g++) { const k = segsFor(D.rad[g] / 10000) + 1; if (D.flags[g] & 6) vd += k; else v += k; }
      v += 15 * 73; const tk = tileOf(t), kb = t.form + '|' + tk, kl = t.atlas + '|' + tk; ev[kb] = (ev[kb] || 0) + v; ed[tk] = (ed[tk] || 0) + vd; el[kl] = (el[kl] || 0) + 4 * (t.l1 - t.l0); }
    for (const [f, v] of Object.entries(ev)) bark[f] = newBuf(v * 1.15);
    for (const [k, v] of Object.entries(ed)) deads[k] = newBuf(v * 1.15 + 256);
    for (const [a, v] of Object.entries(el)) { const V = v + 16; leaves[a] = { p: new GA(Float32Array, 3 * V), n: new GA(Float32Array, 3 * V), uv: new GA(Float32Array, 2 * V), col: new GA(Float32Array, 3 * V), s: new GA(Float32Array, V), t: new GA(Float32Array, V), c: new GA(Float32Array, 2 * V), h: new GA(Float32Array, V), i: new GA(Uint32Array, 1.5 * V) }; } }
  for (let ti = 0; ti < T.length; ti++) {
    const t = T[ti], look = LOOK[t.form] || LOOK.hardwood, r = rng(ti * 7919 + 13), tk = tileOf(t), B = bark[t.form + '|' + tk] || (bark[t.form + '|' + tk] = newBuf()), dead = deads[tk] || (deads[tk] = newBuf());
    const n0 = t.n0, n1 = t.n1, n = n1 - n0;
    const P = new Array(n), main = new Int32Array(n).fill(-1), kc = new Int32Array(n + 1);   // children of each node, in node order (kc: start of each node's list in kl)
    for (let k = 0; k < n; k++) { const g = n0 + k; P[k] = new THREE.Vector3(t.x + D.pos[g * 3] / 100, t.y + D.pos[g * 3 + 1] / 100, t.z + D.pos[g * 3 + 2] / 100);
      const p = D.parent[g]; if (p >= 0) { const pk = p - n0; if (D.flags[g] & 1) main[pk] = k; else kc[pk + 1]++; } }
    for (let k = 0; k < n; k++) kc[k + 1] += kc[k];
    const kl = new Int32Array(kc[n]), kf = kc.slice(0, n);
    for (let k = 0; k < n; k++) { const g = n0 + k, p = D.parent[g]; if (p >= 0 && !(D.flags[g] & 1)) kl[kf[p - n0]++] = k; }
    const R = k => D.rad[n0 + k] / 10000, FL = k => D.flags[n0 + k], LI = k => D.light[n0 + k] / 255;
    // roots of the tree: nodes with no parent (normally one)
    const roots = []; for (let k = 0; k < n; k++) if (D.parent[n0 + k] < 0) roots.push(k);
    // trunk base: buttress ridges / bottle swell / root collar, as in the park photos
    // buttress (baldcypress, Ken Lund photo 10:31 and NPS stop 3): the base splits into 7-12 rounded flutes with deep, narrow
    // grooves between them; the flutes reach out over the ground like roots and merge into a round trunk 2-4 m up
    const BUT = look.flare === 'buttress', nR = BUT ? 7 + Math.floor(r() * 6) : 3 + Math.floor(r() * 4), ridges = [];
    for (let i = 0; i < nR; i++) ridges.push({ a: (i + (r() - 0.5) * 0.5) / nR * 6.2832, w: (BUT ? 0.78 * Math.PI / nR * (0.75 + r() * 0.5) : 0.18 + r() * 0.22), s: BUT ? 0.55 + r() * 0.75 : 0.5 + r() * 0.7, h: 0.6 + r() * 1.0, tw: (r() - 0.5) * 0.12 });
    const nseed = r() * 100, oval = 1 + r() * 0.1, ovalA = r() * 3.14;
    const baseR = Math.max(0.05, t.dbh / 2);
    // flood indicators from the model's high-water depth at this trunk (user's guidelines): flare / swelling height and amount, moss band
    const Ht = t.H;   // set on the page from the flood model (forest_patch.js)
    const fH = flareHeight(Ht), fA = flareAmount(Ht, look.flare === 'bottle'), fS = (BUT ? 3.5 : 2.4) / fH;   // the old forms turned straight at about 3.5 m (flare) and 2.4 m (swelling)
    const moss = t.moss;
    let lastGroove = 0;
    function flareK(th, h) {
      const hh = Math.max(0, h) * ((BUT || look.flare === 'bottle') ? fS : 1); let k = 1; lastGroove = 0;
      if (BUT) {
        let L = 0;
        for (const q of ridges) { const da = Math.abs(((th - q.a - q.tw * hh) % 6.2832 + 9.4248) % 6.2832 - 3.1416), x = da / q.w;
          if (x < 1) L = Math.max(L, q.s * Math.sqrt(1 - x * x) * Math.exp(-Math.pow(hh / (q.h * 2.6), 1.4))); }
        const flute = 1.9 * Math.exp(-Math.pow(hh / 0.9, 1.2)) + 0.6 * Math.exp(-Math.pow(hh / 2.6, 2));
        k = 1 + fA * (0.22 * Math.exp(-hh / 1.6) + L * flute);
        lastGroove = fA * Math.max(0, 1 - L / 0.6) * Math.min(1, flute / 0.3);
      } else {
        let ridge = 0;
        for (const q of ridges) { const da = Math.abs(((th - q.a) % 6.2832 + 9.4248) % 6.2832 - 3.1416); ridge += q.s * Math.exp(-((da / q.w) ** 2)) * Math.exp(-Math.pow(hh / (q.h * 0.8), 1.3)); }
        if (look.flare === 'bottle') k += fA * (0.85 * Math.exp(-Math.pow(hh / 1.5, 1.6)) + 0.14 * ridge * Math.exp(-hh / 1.2));
        else k += 0.42 * Math.exp(-hh / 0.8) * (0.5 + 0.5 * Math.min(1.2, ridge));
      }
      k *= 1 + 0.06 * (vn2(Math.cos(th) * 1.3 + nseed, hh * 0.35 + Math.sin(th) * 1.3) - 0.5) * 2;
      k *= 1 + (oval - 1) * Math.cos(2 * (th - ovalA));
      return k;
    }
    // ---- one tube along a chain of points ----
    function tube(buf, pts, rads, aos, hags, segs, opts) {
      if (opts.flare) segs = BUT ? 72 : look.flare === 'bottle' ? 32 : Math.max(segs, 16);
      const base = buf.p.n / 3, wraps = Math.max(1, Math.round(2 * Math.PI * rads[0] / 0.5)); let hasPrev = false, v = (opts.v0 || 0);
      for (let k = 0; k < pts.length; k++) {
        const Tg = _a.copy(pts[Math.min(pts.length - 1, k + 1)]).sub(pts[Math.max(0, k - 1)]).normalize();
        if (hasPrev) { const dt = Tg.dot(_pN); _N.copy(_pN).sub(_t1.copy(Tg).multiplyScalar(dt)).normalize(); }
        else if (Math.abs(Tg.y) < 0.95) _N.crossVectors(Tg, UP).normalize(); else _N.set(1, 0, 0);
        _pN.copy(_N); hasPrev = true; const N = _N, Bn = _Bn.crossVectors(Tg, N);
        if (k) v += pts[k].distanceTo(pts[k - 1]);
        const pk = pts[k], hk = hags[k], rk = rads[k], aok = aos[k], swy = opts.sway ? opts.sway * Math.min(1, hk / 25) * Math.max(0, 1 - rk / 0.12) : 0;
        const CS = trig(segs);
        for (let s = 0; s <= segs; s++) {
          const th = s / segs * Math.PI * 2, cs = CS[s], dir = _b.set(N.x * cs[0] + Bn.x * cs[1], N.y * cs[0] + Bn.y * cs[1], N.z * cs[0] + Bn.z * cs[1]);
          let rr = rk, gr = 0; if (opts.flare && hk < 5.5) { const aw = Math.atan2(dir.z, dir.x); rr *= flareK(aw, hk); gr = lastGroove;
            if (deck) { const vy = pk.y + dir.y * rr, inDeck = q => { const h = deckAt(pk.x + dir.x * q, pk.z + dir.z * q); return h !== undefined && vy > h - 0.15; };
              if (inDeck(rr)) { let lo = 0, hi = rr; for (let it = 0; it < 12; it++) { const mid = (lo + hi) / 2; if (inDeck(mid)) hi = mid; else lo = mid; } rr = Math.max(0.02, lo - 0.04); } } }
          else if (opts.trunk) rr *= 1 + 0.05 * (vn2(th * 1.3 + nseed, hk * 0.3) - 0.5) * 2;
          if (s === segs) { const q0 = (base + k * (segs + 1)) * 3, j0 = q0 / 3, A = buf.p.a, Nn = buf.n.a;   // last vertex of the ring = first one, so the bark closes with no crack
            buf.p.push3(A[q0], A[q0 + 1], A[q0 + 2]); buf.n.push3(Nn[q0], Nn[q0 + 1], Nn[q0 + 2]); gr = buf.gr.a[j0]; }
          else { buf.p.push3(pk.x + dir.x * rr, pk.y + dir.y * rr, pk.z + dir.z * rr); buf.n.push3(dir.x, dir.y, dir.z); }
          buf.uv.push2(s / segs * wraps, v / 1.1); buf.s.push1(swy);
          buf.c.push2(t.x, t.z); buf.h.push1(hk); buf.ao.push1(aok * (1 - 0.35 * gr)); buf.rd.push1(rk); buf.gr.push1(gr); buf.w.push1(wraps); buf.m.push2(moss[0], moss[1]);
        }
      }
      // the trunk's outline ring by ring up to 3.4 m (its real flare, buttress flutes and swelling), so the page can keep the
      // measuring rod and tape outside the bark: [segs, rings, ring heights above the ground..., x, z of each ring vertex...]
      if (opts.flare) { const A = buf.p.a, ks = []; for (let k = 0; k < pts.length; k++) if (hags[k] >= -0.1 && hags[k] <= 3.4) ks.push(k);
        const out = new Float32Array(2 + ks.length + ks.length * segs * 2); out[0] = segs; out[1] = ks.length; ks.forEach((k, i) => { out[2 + i] = hags[k]; });
        let o = 2 + ks.length; for (const k of ks) for (let s = 0; s < segs; s++) { const q = (base + k * (segs + 1) + s) * 3; out[o++] = A[q]; out[o++] = A[q + 2]; }
        trunks[ti] = out; }
      if (opts.flare) {   // normals from the fluted surface itself (not the round tube), so flutes and grooves catch the light
        const A = buf.p.a, Nn = buf.n.a, np = pts.length, at = (k, s2) => (base + k * (segs + 1) + ((s2 + segs) % segs)) * 3;
        for (let k = 0; k < np; k++) for (let s2 = 0; s2 <= segs; s2++) {
          const i1 = at(k, s2 + 1), i0 = at(k, s2 - 1), j1 = at(Math.min(np - 1, k + 1), s2), j0 = at(Math.max(0, k - 1), s2);
          const ax = A[i1] - A[i0], ay = A[i1 + 1] - A[i0 + 1], az = A[i1 + 2] - A[i0 + 2], bx = A[j1] - A[j0], by = A[j1 + 1] - A[j0 + 1], bz = A[j1 + 2] - A[j0 + 2];
          let nx = ay * bz - az * by, ny = az * bx - ax * bz, nz = ax * by - ay * bx; const il = 1 / (Math.sqrt(nx * nx + ny * ny + nz * nz) || 1); nx *= il; ny *= il; nz *= il;
          const q = (base + k * (segs + 1) + s2) * 3; if (nx * Nn[q] + ny * Nn[q + 1] + nz * Nn[q + 2] < 0) { nx = -nx; ny = -ny; nz = -nz; }
          if (Number.isFinite(nx)) { Nn[q] = nx; Nn[q + 1] = ny; Nn[q + 2] = nz; } }
      }
      for (let k = 0; k < pts.length - 1; k++) for (let s = 0; s < segs; s++) { const a = base + k * (segs + 1) + s, b = a + segs + 1; buf.i.push3(a, a + 1, b); buf.i.push3(a + 1, b + 1, b); }
      tris += (pts.length - 1) * segs * 2;
      // broken (jagged) or sawn (flat) end
      if (opts.end && rads[rads.length - 1] > 0.02) {
        const k = pts.length - 1, ring = base + k * (segs + 1), Tg = _a.copy(pts[k]).sub(pts[k - 1]).normalize();
        const tip = pts[k].clone().addScaledVector(Tg, opts.end === 'broken' ? rads[k] * (0.8 + r() * 1.5) : 0);
        const ci = buf.p.n / 3; buf.p.push3(tip.x, tip.y, tip.z); buf.n.push3(Tg.x, Tg.y, Tg.z); buf.uv.push2(0.5, v / 1.1); buf.s.push1(0); buf.c.push2(t.x, t.z); buf.h.push1(hags[k]); buf.ao.push1(aos[k] * 0.8); buf.rd.push1(rads[k]); buf.gr.push1(0); buf.w.push1(wraps); buf.m.push2(moss[0], moss[1]);
        for (let s = 0; s < segs; s++) buf.i.push3(ring + s, ring + s + 1, ci);
        if (opts.end === 'broken') { const J = []; for (let s = 0; s < segs; s++) J.push(r() * rads[k] * 1.2); J.push(J[0]);
          const A = buf.p.a; for (let s = 0; s <= segs; s++) { const q = (ring + s) * 3, j = J[s]; A[q] += Tg.x * j; A[q + 1] += Tg.y * j; A[q + 2] += Tg.z * j; } }
      }
    }
    const aoOf = (k, extra = 1) => Math.max(0.45, Math.min(1.05, (0.52 + 0.6 * Math.sqrt(LI(k))) * extra));
    // ---- walk the chains ----
    const stack = roots.map(k => ({ k, from: null }));
    while (stack.length) {
      const { k: k0, from } = stack.pop();
      const pts = [], rads = [], aos = [], hags = [];
      const isDead = (FL(k0) & 6) !== 0, buf = isDead ? dead : B;
      if (from === null) {   // trunk: start below ground, extra rings through the flare
        const p0 = P[k0], d0 = _a.copy(p0).sub(new THREE.Vector3(t.x, t.y, t.z)).normalize();
        const hs = look.flare === 'buttress' ? [-0.5, 0, 0.1, 0.22, 0.36, 0.52, 0.7, 0.92, 1.18, 1.5, 1.9, 2.4, 3.0, 3.7, 4.5] : [-0.5, 0, 0.15, 0.35, 0.6, 0.9, 1.3, 1.8, 2.4, 3.1];
        for (const h of hs) { if (h > p0.y - t.y - 0.05) break; pts.push(new THREE.Vector3(t.x + d0.x * Math.max(0, h), t.y + h, t.z + d0.z * Math.max(0, h))); rads.push(Math.max(baseR, R(k0))); aos.push(aoOf(k0, 0.85)); hags.push(h); }
      } else {               // a limb: begins inside its parent, swells into a collar, then narrows to its own size
        const pp = P[from], q = P[k0], d = q.clone().sub(pp), L = d.length(); d.normalize();
        const rk = R(k0); pts.push(pp.clone()); rads.push(rk * 1.0); aos.push(aoOf(from, 0.7)); hags.push(pp.y - t.y);
        const c1 = Math.min(L * 0.35, Math.max(0.06, rk * 2.2)); pts.push(pp.clone().addScaledVector(d, c1)); rads.push(rk * 1.28); aos.push(aoOf(from, 0.8)); hags.push(pp.y - t.y + d.y * c1);
      }
      let k = k0, last = k0;
      while (k >= 0) {
        pts.push(P[k]); rads.push(R(k)); aos.push(aoOf(k)); hags.push(P[k].y - t.y); last = k;
        for (let e = kc[k]; e < kc[k + 1]; e++) stack.push({ k: kl[e], from: k });
        k = main[k];
      }
      if (pts.length < 2) continue;
      const end = (FL(last) & 16) ? 'sawn' : ((FL(last) & 8) || (FL(last) & 4)) ? 'broken' : null;
      tube(buf, pts, rads, aos, hags, segsFor(Math.max(rads[0], rads[Math.min(2, rads.length - 1)])), { flare: from === null, trunk: from === null, sway: isDead ? 0.05 : 0.18, end });
    }
    // ---- leaf sprays on the outer twigs ----
    const Lb = leaves[t.atlas + '|' + tk] || (leaves[t.atlas + '|' + tk] = { p: new GA(), n: new GA(), uv: new GA(), col: new GA(), s: new GA(), t: new GA(), c: new GA(), h: new GA(), i: new GA(Uint32Array) });
    const cx = t.x, cz = t.z;
    const measured=t.returnShoots||[], nativeCount=t.l1-t.l0;
    for (let idx=0;idx<nativeCount+measured.length;idx++){
      const extra=idx>=nativeCount, g=t.l0+idx;
      if(!extra && nativeCount>900 && idx%2)continue;
      const point=extra?measured[idx-nativeCount]:null;
      const lp = point?_lp.set(point[1],t.y+point[2],point[3]):_lp.set(t.x + D.lpos[g * 3] / 100, t.y + D.lpos[g * 3 + 1] / 100, t.z + D.lpos[g * 3 + 2] / 100);
      const d = point?_ld.set(point[4],point[5],point[6]).normalize():_ld.set(D.ldir[g * 3], D.ldir[g * 3 + 1], D.ldir[g * 3 + 2]).normalize(); const li = point?.[7] ?? (D.llight[g] / 255);
      d.y -= look.droop * (0.6 + r() * 0.8); d.normalize();
      const out = _lo.set(lp.x - cx, 0, lp.z - cz); if (out.lengthSq() < 1e-4) out.set(r() - 0.5, 0, r() - 0.5); out.normalize();
      let side = _ls.crossVectors(d, UP); if (side.lengthSq() < 1e-4) side.set(1, 0, 0); side.normalize().applyAxisAngle(d, (r() - 0.5) * 1.6);
      const w = (t.shoot?.span||look.leaf) * (0.8 + r() * 0.45) * (0.85 + 0.3 * li), nrm = _ln.crossVectors(side, d).normalize();
      const nn = nrm.multiplyScalar(0.35).addScaledVector(out, 0.55).addScaledVector(UP, 0.4).normalize();
      const tile = t.shoot ? t.shoot.tile : t.row >= 0 ? t.row * 4 + Math.floor(r() * 4) : Math.floor(r() * 16);
      const g0 = 0.5 + 0.62 * Math.sqrt(li), base = Lb.p.n / 3, hag = lp.y - t.y, ct = t.ctint || (t.ctint = crownTint(...[1, 2, 3].map(k => { const v = Math.sin(t.x * 12.9898 + t.z * 78.233 + k * 37.719) * 43758.5453; return v - Math.floor(v); })));
      const o0 = _lo0.copy(lp).addScaledVector(d, -w * 0.12);
      for (let qi = 0; qi < 4; qi++) { const u = QU[qi], vv = QV[qi], q = _lq.copy(o0).addScaledVector(side, u * w).addScaledVector(d, vv * w);
        Lb.p.push3(q.x, q.y, q.z); Lb.n.push3(nn.x, nn.y, nn.z); Lb.uv.push2(u + 0.5, vv); Lb.col.push3(g0 * 1.02 * ct[0], g0 * 1.04 * ct[1], g0 * 0.92 * ct[2]); Lb.s.push1(0.6 + 0.6 * vv); Lb.t.push1(tile); Lb.c.push2(cx, cz); Lb.h.push1(hag); }
      Lb.i.push3(base, base + 1, base + 2); Lb.i.push3(base, base + 2, base + 3); tris += 2;
    }
  }
  // typed arrays out; 16-bit indices where a mesh has few enough vertices
  const pack = o => { const out = {}; for (const [k, ga] of Object.entries(o)) out[k] = ga.view(); if (out.p.length / 3 <= 65535) out.i = new Uint16Array(out.i); return out; };
  const res = { bark: {}, dead: {}, leaves: {}, trunks, tris };
  for (const [k, B] of Object.entries(deads)) if (B.p.length) res.dead[k] = pack(B);
  for (const [f, B] of Object.entries(bark)) if (B.p.length) res.bark[f] = pack(B);
  for (const [a, Lb] of Object.entries(leaves)) if (Lb.p.length) res.leaves[a] = pack(Lb);
  return res;
}
// the buffers to hand back from the background thread without copying
function buffersOf(res) { const s = new Set(); const add = o => { if (o) for (const v of Object.values(o)) s.add(v.buffer); };
  for (const o of Object.values(res.bark)) add(o); for (const o of Object.values(res.dead)) add(o); for (const o of Object.values(res.leaves)) add(o); for (const a of res.trunks) if (a) s.add(a.buffer); return [...s]; }

return {patchGeometry,LOOK};})();