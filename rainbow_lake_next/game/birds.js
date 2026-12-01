/* Birds in the Memphis world.
   Which species: those the student has logged in the Birds app on her phone, and those posted on iNaturalist within 3 km of
   Overton Park this month (read live). A species is in the world only in the months it is really recorded near Overton Park
   (data/birds.js: iNaturalist research-grade records within 5 km, counted by month).
   Where: perched in tree crowns, feeding on lawns and open ground, climbing trunks, on ponds and overhead, by species.
   When: by day (the Barred Owl also at night); all leave for shelter in rain and strong wind, as real birds do.
   Calls: free-licence recordings (data/birdcalls.js), played from the bird, most often in the dawn chorus and in spring.
   world.js calls window.makeBirds(W) once the world is built and then birds.frame(dt) every frame. */
window.makeBirds = function (W) {
  'use strict';
  const { THREE, scene, camera, PL, U, WX, groundY, streetAt, aboveGround, nearObjects, polyHit, simDate, SAVE, SCO, toast } = W;
  const D = window.BIRD_DATA; if (!D) return null;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t, R = Math.random;
  const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
  const SP = {}; for (const s of D.species) SP[s.c] = s;
  if (!Array.isArray(SAVE.birds)) SAVE.birds = [];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const asset = p => (window.ASSET && window.ASSET[p]) || (window.__BASE || '') + p;

  // ======================= body plans =======================
  // proportions of each body plan, as fractions of the bird's length L (bill tip to tail tip)
  const PLAN = {
    song:       { bw: .26, bh: .27, bl: .46, hr: .125, beak: .07, bk: .32, tail: .36, span: 1.6,  chord: .34, tip: .45, pitch: .45, gait: 'hop',  flight: 'bound' },
    wren:       { bw: .30, bh: .30, bl: .44, hr: .13,  beak: .10, bk: .2,  tail: .26, span: 1.3,  chord: .36, tip: .6,  pitch: .35, gait: 'hop',  flight: 'whirr', cock: .7 },
    crest:      { bw: .25, bh: .27, bl: .42, hr: .125, beak: .085, bk: .55, tail: .42, span: 1.35, chord: .34, tip: .5,  pitch: .45, gait: 'hop',  flight: 'bound', crest: .11 },
    thrush:     { bw: .26, bh: .28, bl: .47, hr: .12,  beak: .075, bk: .3, tail: .33, span: 1.65, chord: .34, tip: .45, pitch: .55, gait: 'run',  flight: 'flap' },
    mimid:      { bw: .23, bh: .24, bl: .42, hr: .11,  beak: .1,  bk: .22, tail: .5,  span: 1.35, chord: .32, tip: .55, pitch: .4,  gait: 'run',  flight: 'flap' },
    jay:        { bw: .25, bh: .26, bl: .44, hr: .12,  beak: .085, bk: .34, tail: .45, span: 1.45, chord: .36, tip: .6,  pitch: .4,  gait: 'hop',  flight: 'flap', crest: .1 },
    woodpecker: { bw: .25, bh: .26, bl: .46, hr: .12,  beak: .14, bk: .22, tail: .32, span: 1.65, chord: .34, tip: .55, pitch: 1.35, gait: 'hop', flight: 'undulate' },
    creeper:    { bw: .27, bh: .25, bl: .45, hr: .13,  beak: .1,  bk: .2,  tail: .24, span: 1.7,  chord: .34, tip: .55, pitch: 1.3, gait: 'hop',  flight: 'bound' },
    flycatcher: { bw: .25, bh: .26, bl: .45, hr: .125, beak: .075, bk: .4, tail: .4,  span: 1.7,  chord: .32, tip: .4,  pitch: .7,  gait: 'hop',  flight: 'flap' },
    walker:     { bw: .27, bh: .27, bl: .47, hr: .12,  beak: .07, bk: .3,  tail: .3,  span: 1.6,  chord: .33, tip: .45, pitch: .3,  gait: 'walk', flight: 'flap' },
    blackbird:  { bw: .23, bh: .24, bl: .45, hr: .11,  beak: .1,  bk: .3,  tail: .4,  span: 1.65, chord: .32, tip: .4,  pitch: .35, gait: 'walk', flight: 'flap' },
    dove:       { bw: .27, bh: .27, bl: .46, hr: .095, beak: .05, bk: .22, tail: .42, span: 1.6,  chord: .32, tip: .35, pitch: .3,  gait: 'walk', flight: 'flap' },
    hawk:       { bw: .30, bh: .30, bl: .47, hr: .115, beak: .055, bk: .5, tail: .32, span: 2.2,  chord: .46, tip: .6,  pitch: .9,  gait: 'walk', flight: 'soar' },
    kite:       { bw: .27, bh: .26, bl: .45, hr: .11,  beak: .045, bk: .45, tail: .36, span: 2.6,  chord: .32, tip: .25, pitch: .75, gait: 'walk', flight: 'soar' },
    owl:        { bw: .38, bh: .36, bl: .42, hr: .19,  beak: .035, bk: .6, tail: .24, span: 2.1,  chord: .5,  tip: .65, pitch: 1.1, gait: 'walk', flight: 'flap' },
    duck:       { bw: .32, bh: .24, bl: .55, hr: .105, beak: .12, bk: .15, tail: .14, span: 1.6,  chord: .3,  tip: .4,  pitch: .05, gait: 'walk', flight: 'flap', duck: 1 },
    hummer:     { bw: .28, bh: .28, bl: .45, hr: .13,  beak: .25, bk: .12, tail: .26, span: 1.2,  chord: .3,  tip: .35, pitch: .9,  gait: 'hop',  flight: 'hover' }
  };
  const col = h => new THREE.Color(h);
  const hash = (a, b, c) => { const s = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453; return s - Math.floor(s); };
  function paint(geo, fn) { const p = geo.attributes.position, n = p.count, c = new Float32Array(n * 3), v = new THREE.Vector3(), out = new THREE.Color();
    for (let i = 0; i < n; i++) { v.fromBufferAttribute(p, i); fn(v, out, i); const j = 0.94 + 0.12 * hash(v.x * 50, v.y * 50, v.z * 50); c[i * 3] = out.r * j; c[i * 3 + 1] = out.g * j; c[i * 3 + 2] = out.b * j; }
    geo.setAttribute('color', new THREE.BufferAttribute(c, 3)); return geo; }
  const MAT = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.88, metalness: 0 });
  const MAT2 = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.88, metalness: 0, side: THREE.DoubleSide });
  const EYE = new THREE.MeshStandardMaterial({ color: 0x0b0b0b, roughness: 0.25 });
  const LEG = new THREE.MeshStandardMaterial({ color: 0x4a3e34, roughness: 0.8 });
  const KIT = {};   // geometry per species and season (shared by every bird of that species)
  function kit(sp, winter) {
    const key = sp.c + (winter && sp.win ? '_w' : ''); if (KIT[key]) return KIT[key];
    const P = PLAN[sp.type] || PLAN.song, L = sp.L, cs = (winter && sp.win ? sp.win : sp.col).map(col);
    const [cCrown, cFace, cThroat, cBreast, cBelly, cBack, cWing, cTail, cBill] = cs, cBar = sp.col[9] ? col((winter && sp.win && sp.win[9]) || sp.col[9]) : null;
    const [mk, mc] = (sp.mark || '').split(':'), cMark = mc ? col(mc) : null;
    const mix = (a, b, t, o) => o.copy(a).lerp(b, clamp(t, 0, 1));
    // body: an egg shape, deeper at the breast
    const body = new THREE.SphereGeometry(1, 18, 13); { const p = body.attributes.position; for (let i = 0; i < p.count; i++) { let x = p.getX(i), y = p.getY(i), z = p.getZ(i);
      const f = z > 0 ? 1 : 1 - 0.18 * (-z); p.setXYZ(i, x * P.bw * L / 2 * f, y * P.bh * L / 2 * (z > 0 ? 1 : 1 - 0.25 * (-z)), z * P.bl * L / 2); } body.computeVertexNormals(); }
    paint(body, (v, o) => { const nx = v.x / (P.bw * L / 2), ny = v.y / (P.bh * L / 2), nz = v.z / (P.bl * L / 2);
      if (ny > 0.2) { o.copy(cBack); if (mk === 'rump' && nz < -0.35) o.copy(cMark); if (mk === 'ladder' && Math.sin(nz * 22) > 0.2) o.copy(cMark); if (mk === 'spangle' && hash(nx * 9, ny * 9, nz * 9) > 0.8) o.copy(cMark); return; }
      if (Math.abs(nx) > 0.72 && ny > -0.25) { o.copy(cWing); return; }   // the folded wings cover the sides
      if (nz > 0.55) mix(cThroat, cBreast, (0.95 - nz) * 3, o); else if (nz > 0.05) o.copy(cBreast); else mix(cBreast, cBelly, -nz * 2.5 + 0.3, o);
      if (ny > -0.05 && ny <= 0.2) o.lerp(cBack, (ny + 0.05) * 3);
      if (mk === 'flank' && Math.abs(nx) > 0.45 && ny < 0.15 && nz > -0.4 && nz < 0.5) o.copy(cMark);
      if ((mk === 'spots' || mk === 'streaks') && nz > -0.3 && ny < 0.1 && hash(Math.round(nx * 7), Math.round(ny * 7), Math.round(nz * (mk === 'spots' ? 7 : 3))) > 0.62) o.copy(cMark);
      if (mk === 'necklace' && nz > 0.6 && nz < 0.8) o.copy(cMark);
      if (mk === 'bib' && nz > 0.62 && nz < 0.85) o.copy(cMark);
      if (mk === 'undertail' && nz < -0.7) o.copy(cMark); });
    // head
    const hr = P.hr * L, head = new THREE.SphereGeometry(hr, 14, 11);
    paint(head, (v, o) => { const nx = v.x / hr, ny = v.y / hr, nz = v.z / hr;
      if (ny > 0.38) o.copy(cCrown); else if (ny < -0.3 && nz > -0.3) o.copy(cThroat); else o.copy(cFace);
      if (ny > 0.1 && ny <= 0.38) o.copy(cFace).lerp(cCrown, (ny - 0.1) * 2.5);
      if (mk === 'stripe' && ny > 0.3 && Math.abs(nx) < 0.2) o.copy(cMark);
      if (mk === 'brow' && ny > 0.12 && ny < 0.36 && Math.abs(nx) > 0.45) o.copy(cMark);
      if (mk === 'eyering' && Math.abs(nx) > 0.65 && ny > -0.05 && ny < 0.45 && nz > 0 && nz < 0.6) o.copy(cMark);
      if (mk === 'nape' && nz < -0.35 && ny > -0.1) o.copy(cMark);
      if (mk === 'forehead' && nz > 0.55 && ny > 0.05) o.copy(cMark);
      if (mk === 'crest' && ny > 0.35) o.copy(cMark);
      if (mk === 'collar' && ny < -0.75) o.copy(cMark); });
    const beakG = new THREE.ConeGeometry(Math.max(0.006, (P.duck ? 0.06 : sp.type === 'crest' ? 0.06 : sp.type === 'hummer' ? 0.012 : 0.045) * L), P.beak * L, 8); beakG.rotateX(Math.PI / 2); beakG.translate(0, 0, P.beak * L / 2);
    if (P.duck) beakG.scale(1.4, 0.45, 1);
    paint(beakG, (v, o) => o.copy(cBill));
    // tail: a flat fan
    const tl = P.tail * L, tw = P.bw * L * 0.8, tailG = new THREE.BufferGeometry(); {
      const pos = [], idx = []; const spread = sp.type === 'dove' ? 0.25 : 0.55;
      pos.push(0, 0, 0); for (let k = 0; k <= 6; k++) { const a = (k / 6 - 0.5) * spread; pos.push(Math.sin(a) * tl * 1.0 + (k / 6 - 0.5) * tw * 0.6, 0, -Math.cos(a) * tl); }
      for (let k = 0; k < 6; k++) idx.push(0, k + 1, k + 2); tailG.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); tailG.setIndex(idx); tailG.computeVertexNormals(); }
    paint(tailG, v => {}); { const c = tailG.attributes.color, p = tailG.attributes.position; for (let i = 0; i < p.count; i++) { const o = new THREE.Color().copy(cTail);
      const f = -p.getZ(i) / tl, sx = Math.abs(p.getX(i)) / (tw * 0.3 + 1e-6);
      if (mk === 'outertail' && sx > 0.85) o.copy(cMark); if (mk === 'tailtip' && f > 0.85) o.copy(cMark); if (mk === 'tailbands' && Math.sin(f * 18) > 0.6) o.copy(cMark);
      c.setXYZ(i, o.r, o.g, o.b); } }
    // wing: leading edge straight, trailing edge with the primaries; root at the shoulder, tip along +x
    const half = Math.max(0.02, P.span * L / 2 - P.bw * L / 2), c0 = P.chord * L, wingG = new THREE.BufferGeometry(); {
      const N = 6, pos = [], idx = [];
      for (let k = 0; k <= N; k++) { const f = k / N, x = f * half, ch = c0 * lerp(1, P.tip, Math.pow(f, 1.3)) * (f > 0.85 && P.tip < 0.4 ? lerp(1, 0.5, (f - 0.85) / 0.15) : 1), sweep = f * f * c0 * 0.35;
        pos.push(x, 0, -sweep, x, 0, -sweep - ch); }
      for (let k = 0; k < N; k++) { const a = k * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
      wingG.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); wingG.setIndex(idx); wingG.computeVertexNormals(); }
    paint(wingG, v => {}); { const c = wingG.attributes.color, p = wingG.attributes.position; for (let i = 0; i < p.count; i++) { const f = p.getX(i) / half, o = new THREE.Color().copy(cWing);
      if (cBar && f > 0.18 && f < 0.42 && i % 2 === 0) o.copy(cBar); if (sp.type === 'kite' && i % 2 === 1 && f < 0.5) o.copy(cBar || cWing);
      if (f > 0.7) o.multiplyScalar(0.8); c.setXYZ(i, o.r, o.g, o.b); } }
    const crestG = P.crest ? (() => { const g = new THREE.ConeGeometry(hr * 0.55, P.crest * L, 7); g.rotateX(-0.6); g.translate(0, hr * 0.85, -hr * 0.25); return paint(g, (v, o) => o.copy(mk === 'crest' ? cMark : cCrown)); })() : null;
    return (KIT[key] = { P, L, body, head, beakG, tailG, wingG, crestG, hr, half, c0 });
  }
  const eyeG = new THREE.SphereGeometry(1, 8, 6), legG = new THREE.CylinderGeometry(1, 1, 1, 5);
  function makeMesh(sp, winter) {
    const K = kit(sp, winter), { P, L, hr } = K, g = new THREE.Group();
    const body = new THREE.Mesh(K.body, MAT); g.add(body);
    const neck = new THREE.Group(); neck.position.set(0, P.bh * L * 0.32, P.bl * L * 0.42); g.add(neck);
    const head = new THREE.Mesh(K.head, MAT); head.position.set(0, hr * 0.35, hr * 0.2); neck.add(head);
    const beak = new THREE.Mesh(K.beakG, MAT); beak.position.set(0, -hr * 0.1, hr * 0.85); head.add(beak);
    if (K.crestG) head.add(new THREE.Mesh(K.crestG, MAT));
    const er = hr * (sp.type === 'owl' ? 0.2 : 0.17); for (const s of [-1, 1]) { const e = new THREE.Mesh(eyeG, EYE); e.scale.setScalar(er); e.position.set(s * hr * (sp.type === 'owl' ? 0.42 : 0.78), hr * 0.18, hr * (sp.type === 'owl' ? 0.82 : 0.5)); head.add(e); }
    const tail = new THREE.Group(); tail.position.set(0, P.bh * L * 0.05, -P.bl * L * 0.42); g.add(tail); tail.add(new THREE.Mesh(K.tailG, MAT2));
    const wings = []; for (const s of [-1, 1]) { const w = new THREE.Group(); w.position.set(s * P.bw * L * 0.4, P.bh * L * 0.36, P.bl * L * 0.16); w.rotation.order = 'YZX';
      const m = new THREE.Mesh(K.wingG, MAT2); m.scale.x = s; w.add(m); g.add(w); wings.push(w); }
    const legs = new THREE.Group(); for (const s of [-1, 1]) { const l = new THREE.Mesh(legG, LEG); l.scale.set(L * 0.012, L * 0.13, L * 0.012); l.position.set(s * L * 0.04, -P.bh * L * 0.5 - L * 0.05, L * 0.02); legs.add(l); } g.add(legs);
    g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } });
    return { g, neck, head, tail, wings, legs, K };
  }

  // ======================= where things are =======================
  const T = () => W.TREE && W.TREE.T, cols = () => W.TREE.cols;
  let TG = null; const TGC = 24;   // tree index on a 24 m grid
  function treeGrid() { if (TG || !T()) return TG; TG = new Map(); const A = T(), c = cols(), n = W.TREE.n;
    for (let i = 0; i < n; i++) { const o = i * c; if (A[o + 2] < 3) continue; const k = Math.floor(A[o + 1] / TGC) * 100003 + Math.floor(A[o] / TGC); let g = TG.get(k); if (!g) TG.set(k, g = []); g.push(i); } return TG; }
  function treesNear(x, z, r, minH = 3) { const G = treeGrid(); if (!G) return []; const A = T(), c = cols(), out = [];
    for (let i = Math.floor((z - r) / TGC); i <= Math.floor((z + r) / TGC); i++) for (let j = Math.floor((x - r) / TGC); j <= Math.floor((x + r) / TGC); j++) for (const t of G.get(i * 100003 + j) || []) {
      const o = t * c; if (A[o + 2] >= minH && Math.hypot(A[o] - x, A[o + 1] - z) < r) out.push(t); } return out; }
  const tree = t => { const A = T(), o = t * cols(); return { x: A[o], z: A[o + 1], h: A[o + 2], cr: Math.max(1.5, A[o + 3]), g: A[o + 4] }; };
  function inBuilding(x, z) { let r = false; nearObjects(x, z, 1, o => { if (!r && o.b && polyHit(o, x, z).inside) r = true; }); return r; }
  function openGround(x, z) { return !streetAt(x, z) && aboveGround(x, z) < 0.6 && !inBuilding(x, z) && !inWater(x, z); }
  function inWater(x, z) { let r = null; nearObjects(x, z, 1, o => { if (!r && o.water && polyHit(o, x, z).inside) r = o; }); return r; }
  function pondNear(x, z, r) { let best = null, bd = 1e9; nearObjects(x, z, r, o => { if (!o.water || o.kind === 'pool') return; const P = o.p; let cx = 0, cz = 0; for (let i = 0; i < o.n; i++) { cx += P[i * 2]; cz += P[i * 2 + 1]; } cx /= o.n; cz /= o.n; const d = Math.hypot(cx - x, cz - z); if (d < bd) { bd = d; best = o; } }); return best; }
  // a spot for this species near (x, z): { kind, p: feet position, t: tree index if any, o: pond }
  function spotFor(sp, x, z, rMin, rMax) { const hab = sp.hab.split(' ');
    for (let tries = 0; tries < 14; tries++) { const h = hab[tries % hab.length], a = R() * 6.283, r = lerp(rMin, rMax, Math.sqrt(R())), px = x + Math.cos(a) * r, pz = z + Math.sin(a) * r;
      if (h === 'air') { return { kind: 'air', p: new THREE.Vector3(px, groundY(px, pz) + 35 + R() * 40, pz) }; }
      if (h === 'water') { const o = pondNear(px, pz, 200); if (!o) continue; for (let k = 0; k < 12; k++) { const i = Math.floor(R() * o.n), qx = lerp(o.p[i * 2], px, 0.25 + R() * 0.5), qz = lerp(o.p[i * 2 + 1], pz, 0.25 + R() * 0.5); if (polyHit(o, qx, qz).inside && polyHit(o, qx, qz).d > 2) return { kind: 'water', p: new THREE.Vector3(qx, o.y + 0.3, qz), o }; } continue; }
      if (h === 'lawn' || h === 'ground' || h === 'urban') { if (!openGround(px, pz)) continue; if (h === 'ground' && !treesNear(px, pz, 12).length) continue; if (h === 'urban') { let nb = false; nearObjects(px, pz, 25, o => { if (o.b) nb = true; }); if (!nb) continue; }
        return { kind: 'ground', p: new THREE.Vector3(px, groundY(px, pz), pz) }; }
      let ts = treesNear(px, pz, 14, h === 'trunk' ? 8 : h === 'canopy' ? 10 : 3); if (h === 'shrub') ts = ts.filter(t => tree(t).h < 12); if (!ts.length) continue;
      const t = ts[Math.floor(R() * ts.length)], q = tree(t);
      if (h === 'trunk') { for (let k = 0; k < 4; k++) { const b = R() * 6.283, y = q.g + 1.5 + R() * Math.min(8, q.h * 0.45), hit = castTree(t, tmp.set(q.x + Math.cos(b) * 4, y, q.z + Math.sin(b) * 4), tmp2.set(-Math.cos(b), 0, -Math.sin(b)), 4);
          if (hit && hit.n.y < 0.5) return { kind: 'trunk', t, ang: Math.atan2(hit.n.z, hit.n.x), p: hit.p }; } continue; }
      // a perch: drop a line onto the tree's own branches from above a spot in the crown, and sit where it lands on top of a branch
      const fr = h === 'canopy' ? [0.62, 0.92] : h === 'shrub' ? [0.3, 0.8] : [0.4, 0.8];
      for (let k = 0; k < 8; k++) { const b = R() * 6.283, rr = q.cr * (0.3 + R() * 0.6), y = q.g + q.h * lerp(fr[0], fr[1], R()), hit = castTree(t, tmp.set(q.x + Math.cos(b) * rr, y + 1.2, q.z + Math.sin(b) * rr), tmp2.set(0, -1, 0), 2.5);
        if (hit && hit.n.y > 0.35) return { kind: 'perch', t, p: hit.p }; }
      continue; }
    return null; }
  // a line against one tree's own trunk and branches (its grown shape, placed and scaled as drawn); returns the point and the surface's outward direction
  const RC = new THREE.Raycaster(), TM = new THREE.Matrix4(), TI = new THREE.Matrix4(), NM = new THREE.Matrix3(), PROBE = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }));
  function castTree(t, o, d, far) { const I = W.TREE.info, P = W.TREE.protos && W.TREE.protos[I[t * 4 + 2]] && W.TREE.protos[I[t * 4 + 2]][I[t * 4 + 3]]; if (!P || !P[0]) return null;
    TM.fromArray(W.TREE.mats, t * 16); TI.copy(TM).invert(); const lo = o.clone().applyMatrix4(TI), le = o.clone().addScaledVector(d, far).applyMatrix4(TI), ld = le.sub(lo); const L = ld.length(); ld.normalize();
    PROBE.geometry = P[0].bk.geometry; RC.set(lo, ld); RC.far = L; const h = RC.intersectObject(PROBE, false)[0]; if (!h) return null;
    NM.getNormalMatrix(TM); const n = h.face.normal.clone().applyMatrix3(NM).normalize(); if (n.dot(d) > 0) n.negate();
    return { p: h.point.clone().applyMatrix4(TM), n }; }

  // ======================= which species are about =======================
  const live = { names: new Set(), other: [], when: 0, ok: false, note: 'Reading iNaturalist …' };
  async function loadLive() { live.when = Date.now(); const d = new Date(), d1 = new Date(d.getFullYear(), d.getMonth(), 1), iso = t => t.toISOString().slice(0, 10);
    try { const r = await fetch(`https://api.inaturalist.org/v1/observations?taxon_id=3&lat=35.1455&lng=-89.993&radius=3&d1=${iso(d1)}&per_page=200&order_by=observed_on`); const j = await r.json(); const N = new Set(), other = new Map();
      for (const o of j.results || []) { const n = o.taxon && o.taxon.preferred_common_name; if (!n || !o.taxon || o.taxon.rank !== 'species') continue; const k = Object.keys(SP).find(s => s.toLowerCase() === n.toLowerCase()); if (k) N.add(k); else other.set(n, (other.get(n) || 0) + 1); }
      live.names = N; live.ok = true; live.other = [...other.keys()]; live.note = `${(j.results || []).length} bird posts within 3 km of Overton Park since ${d1.toLocaleDateString([], { month: 'long', day: 'numeric' })}.`; }
    catch (e) { live.ok = false; live.note = 'iNaturalist could not be read just now, so the world has the birds most often recorded near Overton Park in this month.'; } }
  loadLive(); setInterval(() => { if (Date.now() - live.when > 30 * 60e3) loadLive(); }, 60e3);
  const month = () => simDate().getMonth(), winter = () => { const m = month(); return m >= 10 || m <= 2; };
  function pool() { const m = month(), set = new Set([...SAVE.birds.map(b => b.s), ...live.names]), out = [];
    if (!live.ok || live.names.size < 6) for (const s of Object.values(SP).filter(s => s.m[m] >= 3).sort((a, c) => c.m[m] - a.m[m]).slice(0, 14)) set.add(s.c);   /* no live read (or few posts yet this month): the species most recorded near Overton Park in this month */
    for (const n of set) { const s = SP[n]; if (s && s.m[m] > 0) out.push([s, s.m[m]]); } return out; }
  function pickSpecies(P, air) { const L = P.filter(([s]) => air ? /air/.test(s.hab) : !/air/.test(s.hab)); let tot = 0; for (const [, w] of L) tot += Math.sqrt(w); let r = R() * tot;
    for (const [s, w] of L) { r -= Math.sqrt(w); if (r <= 0) return s; } return L.length ? L[0][0] : null; }

  // ======================= sound =======================
  let AC = null, callsLoading = false; const BUF = {}; let playing = 0;
  function audio() { if (AC) return AC; try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { AC = null; } return AC; }
  const wake = () => { const a = audio(); if (a && a.state === 'suspended') a.resume(); loadCalls(); };
  for (const ev of ['pointerdown', 'touchstart', 'click', 'keydown']) addEventListener(ev, wake, { passive: true, capture: true });   /* sound starts on her first click or key */
  function loadCalls() { if (window.BIRDCALLS || callsLoading) return; callsLoading = true; const s = document.createElement('script'); s.src = (window.__BASE || '') + 'data/birdcalls.js'; document.body.appendChild(s); }
  async function buffer(k) { if (BUF[k]) return BUF[k]; if (!window.BIRDCALLS || !window.BIRDCALLS[k] || !audio()) return null;
    BUF[k] = (async () => { const d = window.BIRDCALLS[k], bin = atob(d.slice(d.indexOf(',') + 1)), u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return await AC.decodeAudioData(u.buffer); })();   /* decoded here, not fetched: pages that block fetch() still play the calls */ try { return await BUF[k]; } catch (e) { BUF[k] = null; return null; } }
  async function play(sp, pos, loud = 1, k) { const a = audio(); if (!a || a.state !== 'running' || !sp.calls.length) return 0; const key = k || sp.calls[Math.floor(R() * sp.calls.length)].k, b = await buffer(key); if (!b) return 0;
    const src = a.createBufferSource(); src.buffer = b; const g = a.createGain(); g.gain.value = 0.55 * loud; let out = g;
    if (pos) { const p = a.createPanner(); p.panningModel = 'HRTF'; p.distanceModel = 'inverse'; p.refDistance = /hawk|kite|owl|woodpecker|jay/.test(sp.type) ? 14 : 7; p.rolloffFactor = 1.1; p.maxDistance = 400;
      p.positionX.value = pos.x; p.positionY.value = pos.y; p.positionZ.value = pos.z; g.connect(p); out = p; }
    out.connect(a.destination); src.connect(g); src.start(); playing++; src.onended = () => playing--; return b.duration; }
  function listener() { if (!AC || AC.state !== 'running') return; const l = AC.listener, c = camera.position, f = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion), u = new THREE.Vector3(0, 1, 0).applyQuaternion(camera.quaternion);
    if (l.positionX) { l.positionX.value = c.x; l.positionY.value = c.y; l.positionZ.value = c.z; l.forwardX.value = f.x; l.forwardY.value = f.y; l.forwardZ.value = f.z; l.upX.value = u.x; l.upY.value = u.y; l.upZ.value = u.z; } else { l.setPosition(c.x, c.y, c.z); l.setOrientation(f.x, f.y, f.z, u.x, u.y, u.z); } }
  // how often birds call now: the dawn chorus (from just before sunrise to about three hours after), more in the breeding season
  function callRate(sp) { const s = U.sunDir.value.y, hr = simDate().getHours() + simDate().getMinutes() / 60, m = month();
    if (sp.type === 'owl') return s < 0 ? 1.4 : s < 0.15 ? 0.8 : 0.1;
    if (s < -0.1) return 0; const morning = hr < 12, dawn = morning && s < 0.45 ? 2.6 : morning ? 1.2 : s > 0.45 ? 0.55 : 0.85;
    const season = m >= 2 && m <= 6 ? 1 : m === 7 ? 0.6 : 0.35; return dawn * season; }

  // ======================= the birds =======================
  const B = [];   // live birds
  const up = new THREE.Vector3(0, 1, 0), tmp = new THREE.Vector3(), tmp2 = new THREE.Vector3();
  function addBird(sp, spot, opts = {}) { const M = makeMesh(sp, winter()); const b = { sp, M, P: M.K.P, L: sp.L, spot, state: spot.kind, t: 0, st: 3 + R() * 25, yaw: R() * 6.283, call: 2 + R() * 10, fly: null, peck: 0, look: 0, look1: 0, flick: 0, hop: 0, phase: R() * 6, logged: !!opts.logged };
    if (spot.kind === 'air') b.circ = { cx: spot.p.x, cz: spot.p.z, r: 20 + R() * 25, a: R() * 6.283, y: spot.p.y, dir: R() < 0.5 ? 1 : -1 };
    M.g.position.copy(spot.p); scene.add(M.g); B.push(b); return b; }
  function removeBird(b) { scene.remove(b.M.g); const i = B.indexOf(b); if (i >= 0) B.splice(i, 1); }
  function flyTo(b, p, kind, extra) { const from = b.M.g.position.clone(), d = from.distanceTo(p); b.fly = { a: from, b: p.clone(), d, t: 0, T: Math.max(0.6, d / (b.P.flight === 'soar' ? 11 : b.L > 0.25 ? 10 : 8)), h: Math.min(6, d * 0.2) + (kind === 'leave' ? 15 : 0), kind, extra }; b.state = 'fly'; }
  function whereFrom() { return PL.mode === 'fly' ? camera.position : PL.pos; }
  function weatherBad() { return (WX.precip || 0) > 0.3 || (WX.gust || 0) > 12 || (WX.ws || 0) > 8; }
  function shelterFor(b) { const p = b.M.g.position, ts = treesNear(p.x, p.z, 50, 8); let best = null, bd = 1e9; for (const t of ts) { const q = tree(t), d = Math.hypot(q.x - p.x, q.z - p.z); if (d < bd) { bd = d; best = q; } }
    return best ? new THREE.Vector3(best.x, best.g + best.h * 0.5, best.z) : p.clone().add(new THREE.Vector3((R() - 0.5) * 200, 40, (R() - 0.5) * 200)); }
  let spawnT = 0, sheltering = false, wasBad = false;
  function spawn(dt) { spawnT -= dt; if (spawnT > 0) return; spawnT = 0.4;
    const P = pool(), me = whereFrom(), day = smooth(-0.06, 0.12, U.sunDir.value.y), bad = weatherBad(), light = (WX.precip || 0) > 0.05;
    if (PL.mode === 'fly' && camera.position.y - groundY(camera.position.x, camera.position.z) > 120) { for (const b of B.slice()) removeBird(b); return; }
    // the birds the student logged appear where she saw them
    for (const e of SAVE.birds.slice(-30)) { const s = SP[e.s]; if (!s || bad || (day < 0.3 && s.type !== 'owl')) continue; const d = Math.hypot(e.x - me.x, e.z - me.z); if (d > 160) continue;
      const have = B.filter(b => b.from === e).length; if (have >= Math.min(e.n || 1, 4)) continue;
      const sp = spotFor(s, e.x, e.z, 0, 15); if (sp && !(SHOWN.has(e) && popsIn(sp.p))) { const b = addBird(s, sp, { logged: true }); b.from = e; SHOWN.add(e); } }
    if (bad || !P.length) return;
    const nightOK = s => s.type === 'owl', want = Math.round((light ? 5 : 11) * (day > 0.3 ? 1 : 0)), wantOwl = day < 0.3 ? 1 : 0;
    const near = B.filter(b => !b.from && b.state !== 'leave'), air = near.filter(b => /air/.test(b.sp.hab)).length, small = near.length - air;   /* hawks and kites (any 'air' habitat) count as air birds: at most 2 at a time */
    if (day > 0.3 && small < want) { const s = pickSpecies(P, false); if (s && !(s.type === 'owl' && R() < 0.85)) { const sp = spotFor(s, me.x, me.z, 10, 45); if (sp && !popsIn(sp.p)) addBird(s, sp); }   /* 10-45 m: close enough to see a 15-25 cm bird (at 22-95 m they were too small to notice) */ }
    if (day > 0.3 && air < 2 && R() < 0.15) { const s = pickSpecies(P, true); if (s) { const sp = spotFor(s, me.x, me.z, 40, 160); if (sp && !popsIn(sp.p)) addBird(s, sp); } }
    if (wantOwl && !near.some(b => b.sp.type === 'owl')) { const o = P.find(([s]) => nightOK(s)); if (o) { const sp = spotFor(o[0], me.x, me.z, 30, 90); if (sp) addBird(o[0], sp); } } }
  // a new bird never pops into view close by: it appears out of sight, or far off
  const FR = new THREE.Frustum(), PM = new THREE.Matrix4(), SHOWN = new Set();
  function popsIn(p) { if (p.distanceTo(camera.position) > 75) return false; PM.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse); FR.setFromProjectionMatrix(PM); return FR.containsPoint(p); }

  function step(b, dt) { const g = b.M.g, P = b.P, me = whereFrom(), d = Math.hypot(g.position.x - me.x, g.position.z - me.z), day = smooth(-0.06, 0.12, U.sunDir.value.y);
    b.t += dt; b.phase += dt;
    if (d > 230 && b.state !== 'fly') { removeBird(b); return; }
    // rain, strong wind or dusk: off to shelter in a dense crown, then out of sight
    if ((weatherBad() || (day < 0.25 && b.sp.type !== 'owl') || (day > 0.5 && b.sp.type === 'owl' && !b.logged)) && b.state !== 'fly') { flyTo(b, shelterFor(b), 'leave'); }
    // too close: it flies off (closer for small birds in cover, farther for hawks and ducks)
    const flush = b.L < 0.16 ? 4 : b.L < 0.3 ? 7 : 16, moving = meSpeed > 0.3;
    if (b.state !== 'fly' && b.state !== 'air' && d < flush && moving && PL.mode !== 'fly') { const away = tmp.set(g.position.x - me.x, 0, g.position.z - me.z).normalize(); const s = spotFor(b.sp, g.position.x + away.x * 30, g.position.z + away.z * 30, 0, 18); if (s) flyTo(b, s.p, s.kind, s); }
    // calls
    b.call -= dt * callRate(b.sp) * (b.state === 'fly' ? 0.3 : 1); if (b.call <= 0) { b.call = (/hawk|kite/.test(b.sp.type) ? 40 : 10) + R() * 25;
      if (d < 110 && playing < 3 && !weatherBad()) play(b.sp, g.position, /hawk|kite|owl/.test(b.sp.type) ? 1.2 : 1).then(len => { if (len) { b.singing = len; } }); }
    if (b.singing) b.singing = Math.max(0, b.singing - dt);
    const wing = (spread, flap) => { for (const [i, w] of b.M.wings.entries()) { const s = i ? 1 : -1; w.rotation.y = s * (1 - spread) * 1.52; w.rotation.z = s * flap * spread + s * (1 - spread) * 0.12; w.rotation.x = -(1 - spread) * 1.25; const f = lerp(0.62, 1, spread); w.scale.set(f, 1, lerp(0.7, 1, spread)); } };   // folded, the primaries stack: shorter and narrower   // folded: along the body's side; spread: out, beating up and down
    const M = b.M;
    if (b.state === 'fly') { const f = b.fly; f.t += dt; let u = clamp(f.t / f.T, 0, 1); const e = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
      const p = tmp.copy(f.a).lerp(f.b, e); p.y += Math.sin(Math.PI * e) * f.h; if (P.flight === 'bound' || P.flight === 'undulate') p.y += Math.sin(f.t * 6) * (P.flight === 'undulate' ? 0.35 : 0.15);
      const v = tmp2.copy(p).sub(g.position); g.position.copy(p); if (v.lengthSq() > 1e-8) { b.yaw = Math.atan2(v.x, v.z); }
      g.rotation.set(-clamp(v.y / Math.max(1e-3, Math.hypot(v.x, v.z)), -0.6, 0.6) * 0.6, b.yaw, 0, 'YXZ');
      // wingbeats by flight style: small birds flap in bursts and fold between (bounding), thrushes and doves flap steadily, hawks flap and glide
      const hz = b.L < 0.12 ? 18 : b.L < 0.2 ? 13 : b.L < 0.3 ? 8 : 4.5; let spread = 1, flap = Math.sin(f.t * hz * 6.283) * 0.9;
      if (P.flight === 'bound' || P.flight === 'undulate') { const c = (f.t * 2.2) % 1; if (c > 0.6) { spread = 0.15; flap = 0; } }
      if (P.flight === 'soar') { flap = (f.t % 3) < 1 ? Math.sin(f.t * hz * 6.283) * 0.5 : 0.08; }
      if (u > 0.85) { spread = 1; flap = Math.sin(f.t * hz * 6.283) * 0.5 + 0.2; g.rotation.x = -0.6; }
      wing(spread, flap); M.legs.visible = u > 0.85; M.tail.rotation.x = 0.1; M.neck.rotation.set(0, 0, 0);
      if (u >= 1) { if (f.kind === 'leave') { removeBird(b); return; } b.state = f.kind; if (f.extra) b.spot = f.extra; else b.spot = { kind: f.kind, p: f.b.clone() }; b.t = 0; b.st = 4 + R() * 25; b.fly = null;
        if (b.state === 'air') b.circ = { cx: g.position.x, cz: g.position.z, r: 20 + R() * 25, a: R() * 6.283, y: g.position.y, dir: R() < 0.5 ? 1 : -1 }; }
      return; }
    if (b.state === 'air') { const c = b.circ; c.a += dt * c.dir * 9 / c.r; c.y += dt * 0.4; const x = c.cx + Math.cos(c.a) * c.r, z = c.cz + Math.sin(c.a) * c.r; const v = tmp2.set(x - g.position.x, 0, z - g.position.z);
      g.position.set(x, c.y, z); b.yaw = Math.atan2(v.x, v.z); g.rotation.set(0, b.yaw, -c.dir * 0.35, 'YXZ'); wing(1, (b.sp.type === 'kite' ? 0.12 : 0.06) + Math.sin(b.phase * 0.7) * 0.03); M.legs.visible = false; M.tail.rotation.x = 0;
      if (b.t > b.st + 30) { const s = spotFor(b.sp, x, z, 20, 120); if (s && s.kind !== 'air') flyTo(b, s.p, s.kind, s); else { b.t = 0; c.cx += (R() - 0.5) * 80; c.cz += (R() - 0.5) * 80; } }
      return; }
    // settled: perched, on the ground, on a trunk or on water
    const tY = 0.5 * P.bh * b.L + 0.1 * b.L; M.legs.visible = b.state !== 'water'; wing(0, 0);
    if (b.state === 'trunk') { const s = b.spot; b.hop -= dt; if (b.hop <= 0) { b.hop = 0.6 + R() * 1.2; if (R() < 0.6) s.p.y += (b.sp.type === 'creeper' && b.sp.c.includes('Nuthatch') && R() < 0.5 ? -1 : 1) * 0.12 * (b.L / 0.2); }
      const out = tmp.set(Math.cos(s.ang), 0, Math.sin(s.ang)); g.position.copy(s.p).addScaledVector(out, P.bw * b.L * 0.45);
      const down = b.sp.c.includes('Nuthatch') && Math.sin(b.t * 0.3) > 0;   // nuthatches go down the trunk head first
      b.yaw = down ? Math.atan2(out.x, out.z) : Math.atan2(-out.x, -out.z); g.rotation.set(down ? 1.2 : -1.25, b.yaw, 0, 'YXZ'); M.tail.rotation.x = 0.5;
      b.peck = Math.max(0, b.peck - dt); if (R() < dt * 0.7) b.peck = 0.5; M.neck.rotation.x = b.peck > 0 ? Math.sin(b.peck * 40) * 0.25 + 0.2 : 0; }
    else if (b.state === 'ground' || b.state === 'water') { const s = b.spot; b.hop -= dt;
      if (b.hop <= 0) { b.hop = P.gait === 'run' ? 1.2 + R() * 2 : P.gait === 'walk' ? 0.5 + R() * 0.6 : 0.35 + R() * 0.8; const a = b.yaw + (R() - 0.5) * 1.6, st = P.gait === 'run' ? 0.6 + R() * 0.8 : P.gait === 'walk' ? 0.12 * b.L / 0.2 : 0.09 * b.L / 0.15;
        const nx = s.p.x + Math.sin(a) * st, nz = s.p.z + Math.cos(a) * st; if (b.state === 'water' ? (s.o && polyHit(s.o, nx, nz).inside && polyHit(s.o, nx, nz).d > 1.5) : openGround(nx, nz)) { b.from0 = s.p.clone(); s.p.set(nx, b.state === 'water' ? s.p.y : groundY(nx, nz), nz); b.yaw = a; b.hopT = 0; } else b.yaw += 2;
        b.peck = R() < 0.55 ? 0.6 + R() * 0.8 : 0; }
      b.hopT = (b.hopT || 0) + dt; const hopU = P.gait === 'run' ? clamp(b.hopT / 0.5, 0, 1) : clamp(b.hopT / 0.18, 0, 1);
      const p0 = b.from0 || s.p; g.position.lerpVectors(p0, s.p, hopU); g.position.y += (b.state === 'water' ? 0.08 * b.L : tY) + (P.gait === 'hop' ? Math.sin(Math.PI * hopU) * 0.05 * b.L / 0.15 : 0);
      if (b.state === 'water') g.position.y += Math.sin(b.phase * 1.3) * 0.01;
      b.peck = Math.max(0, b.peck - dt); const pk = b.peck > 0 && hopU >= 1;
      g.rotation.set(pk ? 0.35 : -P.pitch * 0.3, b.yaw, 0, 'YXZ'); M.neck.rotation.x = pk ? 0.9 + Math.sin(b.peck * 18) * 0.25 : 0; M.tail.rotation.x = pk ? -0.2 : 0.15;
      if (b.t > b.st) { const s2 = R() < 0.6 ? spotFor(b.sp, s.p.x, s.p.z, 6, 30) : null; if (s2) flyTo(b, s2.p, s2.kind, s2); else { b.t = 0; b.st = 5 + R() * 15; } } }
    else { // perch: alert pose, head turns, tail flicks; flycatchers sally out and back
      if (b.spot.kind === 'sally') { flyTo(b, b.spot.back.p, 'perch', b.spot.back); return; }
      const s = b.spot; g.position.copy(s.p); g.position.y += tY; b.look -= dt; if (b.look <= 0) { b.look = 0.4 + R() * 2.5; b.look1 = (R() - 0.5) * 2.2; if (R() < 0.2) b.yaw += (R() - 0.5) * 2; }
      M.neck.rotation.y = lerp(M.neck.rotation.y, b.look1, clamp(dt * 10, 0, 1)); M.neck.rotation.x = b.singing ? -0.35 + Math.sin(b.phase * 25) * 0.04 : 0;
      g.rotation.set(-P.pitch * 0.55, b.yaw, 0, 'YXZ'); b.flick = Math.max(0, b.flick - dt); if (R() < dt * 0.5) b.flick = 0.25; M.tail.rotation.x = 0.25 + (b.flick > 0 ? Math.sin(b.flick * 25) * 0.35 : 0) + (P.cock ? -P.cock : 0);
      if (b.sp.type === 'flycatcher' && R() < dt * 0.12) { const a = R() * 6.283, q = s.p.clone().add(tmp.set(Math.cos(a) * 4, 1 + R(), Math.sin(a) * 4)); flyTo(b, q, 'perch', { kind: 'sally', back: s }); }
      if (b.t > b.st) { const r = R(); const s2 = /lawn|ground/.test(b.sp.hab) && r < 0.45 ? spotFor({ ...b.sp, hab: b.sp.hab.includes('lawn') ? 'lawn' : 'ground' }, s.p.x, s.p.z, 4, 30) : spotFor(b.sp, s.p.x, s.p.z, 8, 45);
        if (s2) flyTo(b, s2.p, s2.kind, s2); else { b.t = 0; b.st = 6 + R() * 20; } } } }

  let seasonW = winter(), meSpeed = 0; const meLast = new THREE.Vector3();
  function frame(dt) { if (!dt) return; listener(); const me = whereFrom(), v = me.distanceTo(meLast) / dt; meSpeed = v > 40 ? 0 : lerp(meSpeed, v, 0.2); meLast.copy(me);   /* a jump (travel, the bus) is not walking */ spawn(dt); for (const b of B.slice()) step(b, dt);
    if (winter() !== seasonW) { seasonW = winter(); for (const b of B.slice()) removeBird(b); }   // goldfinches change colour with the season
 }

  // ======================= the Birds app on her phone =======================
  const css = document.createElement('style'); css.textContent = `
    .bd h3{margin:4px 0 6px;font-size:15px} .bd .bdbar{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 8px}
    .bd button{font:inherit;cursor:pointer} .bd .big{padding:7px 12px;border-radius:8px;border:0;background:#2f7d4a;color:#fff;font-weight:600}
    .bd .big:focus-visible,.bd .pick:focus-visible,.bd .chip:focus-visible,.bd .cnt button:focus-visible{outline:3px solid #ffd34d;outline-offset:2px}
    .bd .grid{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;max-height:330px;overflow:auto}
    .bd .pick{display:flex;flex-direction:column;align-items:center;padding:3px;border:2px solid transparent;border-radius:8px;background:rgba(255,255,255,.06);color:inherit;font-size:11px;line-height:1.2}
    .bd .pick img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:6px} .bd .pick.on{border-color:#ffd34d}
    .bd .lbl{font-size:11px;opacity:.75;margin:8px 0 3px} .bd input[type=search]{width:100%;box-sizing:border-box;padding:6px;border-radius:6px;border:1px solid #888;font:inherit}
    .bd .cnt{display:flex;align-items:center;gap:10px} .bd .cnt button{width:36px;height:36px;border-radius:50%;border:0;background:#3c4a58;color:#fff;font-size:20px}
    .bd .cnt b{font-size:20px;min-width:24px;text-align:center} .bd .chips{display:flex;flex-wrap:wrap;gap:5px}
    .bd .chip{padding:5px 9px;border-radius:14px;border:1px solid #889;background:transparent;color:inherit;font-size:12px} .bd .chip.on{background:#ffd34d;color:#222;border-color:#ffd34d}
    .bd .card{display:grid;grid-template-columns:96px 1fr;gap:8px;padding:6px;border-radius:8px;background:rgba(255,255,255,.06);margin-bottom:6px}
    .bd .card img{width:96px;height:72px;object-fit:cover;border-radius:6px} .bd .card .nm{font-weight:700} .bd .card .sci{font-style:italic;opacity:.75;font-size:11px}
    .bd .card .seen{font-size:12px;margin-top:2px} .bd .play{margin-top:4px;padding:3px 9px;border-radius:12px;border:0;background:#3c6aa8;color:#fff;font-size:12px}
    .bd .mo{display:flex;align-items:flex-end;gap:2px;height:26px;margin-top:4px} .bd .mo i{display:block;width:8px;background:#7fbf8a;border-radius:2px 2px 0 0} .bd .mo i.now{background:#ffd34d}
    .bd .mol{display:flex;gap:2px;font-size:8px;opacity:.7} .bd .mol span{width:8px;text-align:center}
    .bd .cred{font-size:10px;opacity:.6;margin-top:3px} .bd .small{font-size:11px;opacity:.75}`;
  document.head.appendChild(css);
  const MON = 'JFMAMJJASOND';
  const UI = { step: 'list', sel: null, n: 1, beh: new Set(), q: '' };
  const BEH = ['Perched', 'Feeding on the ground', 'Flying', 'Singing or calling', 'On the water', 'Climbing a trunk'];
  function bars(s) { const mx = Math.max(...s.m, 1), m = month(); return `<div class="mo" aria-hidden="true">${s.m.map((v, i) => `<i class="${i === m ? 'now' : ''}" style="height:${Math.max(1, Math.round(v / mx * 26))}px"></i>`).join('')}</div><div class="mol" aria-hidden="true">${[...MON].map(c => `<span>${c}</span>`).join('')}</div>`; }
  function draw(b) { b.classList.add('bd');
    if (UI.step === 'pick') return drawPick(b); if (UI.step === 'how') return drawHow(b);
    const seen = {}; for (const e of SAVE.birds) (seen[e.s] = seen[e.s] || []).push(e);
    const cards = Object.entries(seen).sort((a, c) => c[1][c[1].length - 1].t - a[1][a[1].length - 1].t).map(([n, L]) => { const s = SP[n]; if (!s) return ''; const e = L[L.length - 1], d = new Date(e.t);
      const c = s.calls[0];
      return `<div class="card"><img src="${asset(s.photo)}" alt="${esc(n)}"><div><div class="nm">${esc(n)}</div><div class="sci">${esc(s.s)}</div>
        <div class="seen">Seen ${L.length > 1 ? L.length + ' times; last ' : ''}${d.toLocaleDateString([], { month: 'short', day: 'numeric' })}, ${d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })} · ${esc(e.p)} · ${e.n} ${e.n === 1 ? 'bird' : 'birds'}${e.b ? ' · ' + esc(e.b) : ''}</div>
        ${c ? `<button class="play" data-call="${esc(n)}" aria-label="Play the ${esc(n)} call">▶ Call</button>` : ''}
        <div class="small" style="margin-top:4px">Records near Overton Park by month</div>${bars(s)}
        <div class="cred">Photo: ${esc(s.pcred)}.${c ? ` Call: ${esc(c.who)}, ${esc(c.lic)}, ${esc(c.where)}, ${esc(c.date)}.` : ''}</div></div></div>`; }).join('');
    const cl = ((window.WORLD_CFG || {}).birds || {}).classList;
    b.innerHTML = `<h3>Birds</h3><div class="bdbar"><button class="big" data-a="log">Log a bird</button></div>
      ${cards || '<p>No birds logged yet. When you see a bird, here or where you live, press <b>Log a bird</b>. From then on that bird lives in this world in the months it is really found in Memphis.</p>'}
      <div class="lbl">Near Overton Park this month (iNaturalist)</div><div class="small">${esc(live.note)}${live.names.size ? ' In the world now: ' + esc([...live.names].filter(n => SP[n].m[month()] > 0).join(', ')) + '.' : ''}${live.other.length ? ' Also posted: ' + esc(live.other.slice(0, 12).join(', ')) + '.' : ''}</div>
      <div class="lbl">Class list</div><div class="small" data-class>${cl ? 'Loading the class list …' : 'The birds your classmates log will show here once the class server is running.'}</div>`;
    b.querySelector('[data-a="log"]').onclick = e => { e.currentTarget.blur(); UI.step = 'pick'; UI.sel = null; UI.n = 1; UI.beh = new Set(); UI.q = ''; draw(b); };
    for (const p of b.querySelectorAll('[data-call]')) p.onclick = e => { e.currentTarget.blur(); wake(); const s = SP[p.dataset.call]; setTimeout(() => play(s, null, 1, s.calls[0].k).then(l => { if (!l) toast('The calls are still loading; try again in a moment.'); }), 60); };
    if (cl) fetch(cl).then(r => r.json()).then(j => { const el = b.querySelector('[data-class]'); if (el) el.textContent = (j || []).map(x => x.s + (x.n ? ' (' + x.n + ')' : '')).join(', ') || 'No class birds yet.'; }).catch(() => { const el = b.querySelector('[data-class]'); if (el) el.textContent = 'The class server did not answer just now.'; }); }
  function drawPick(b) { const m = month(), me = whereFrom(), nearNow = new Set(B.filter(x => x.M.g.position.distanceTo(camera.position) < 60).map(x => x.sp.c));
    const L = D.species.slice().sort((a, c) => (nearNow.has(c.c) - nearNow.has(a.c)) || ((c.m[m] > 0) - (a.m[m] > 0)) || c.m[m] - a.m[m] || a.c.localeCompare(c.c)).filter(s => !UI.q || s.c.toLowerCase().includes(UI.q.toLowerCase()));
    b.innerHTML = `<h3>Log a bird: which one?</h3><input type="search" placeholder="Type a name to find it" aria-label="Find a bird by name" value="${esc(UI.q)}">
      <div class="small" style="margin:4px 0">Birds near you now and birds found in Memphis this month come first.</div>
      <div class="grid" role="listbox" aria-label="Birds">${L.map(s => `<button class="pick${UI.sel === s.c ? ' on' : ''}" role="option" aria-selected="${UI.sel === s.c}" data-s="${esc(s.c)}"><img src="${asset(s.photo)}" alt="">${esc(s.c)}</button>`).join('')}</div>
      <div class="bdbar" style="margin-top:8px"><button class="big" data-a="back" style="background:#555">Back</button></div>`;
    const q = b.querySelector('input'); q.oninput = () => { UI.q = q.value; const pos = q.selectionStart; drawPick(b); const q2 = b.querySelector('input'); q2.focus(); q2.setSelectionRange(pos, pos); };
    for (const p of b.querySelectorAll('[data-s]')) p.onclick = e => { e.currentTarget.blur(); UI.sel = p.dataset.s; UI.step = 'how'; draw(b); };
    b.querySelector('[data-a="back"]').onclick = e => { e.currentTarget.blur(); UI.step = 'list'; draw(b); }; }
  function drawHow(b) { const s = SP[UI.sel], me = whereFrom(), place = W.placeWord ? W.placeWord(me.x, me.z) : '';
    b.innerHTML = `<h3>${esc(s.c)}</h3><div class="card"><img src="${asset(s.photo)}" alt="${esc(s.c)}"><div><div class="sci">${esc(s.s)}</div>${bars(s)}</div></div>
      <div class="lbl">How many?</div><div class="cnt"><button data-n="-1" aria-label="One fewer">−</button><b aria-live="polite">${UI.n}</b><button data-n="1" aria-label="One more">+</button></div>
      <div class="lbl">What was it doing?</div><div class="chips">${BEH.map(x => `<button class="chip${UI.beh.has(x) ? ' on' : ''}" aria-pressed="${UI.beh.has(x)}" data-b="${esc(x)}">${esc(x)}</button>`).join('')}</div>
      <div class="lbl">Where and when</div><div class="small">${esc(place || 'Here')} · ${simDate().toLocaleString([], { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })} (the game stamps these)</div>
      <div class="bdbar" style="margin-top:8px"><button class="big" data-a="save">Save to my notebook</button><button class="big" data-a="back" style="background:#555">Back</button></div>`;
    for (const x of b.querySelectorAll('[data-n]')) x.onclick = e => { e.currentTarget.blur(); UI.n = clamp(UI.n + +x.dataset.n, 1, 50); drawHow(b); };
    for (const x of b.querySelectorAll('[data-b]')) x.onclick = e => { e.currentTarget.blur(); const k = x.dataset.b; UI.beh.has(k) ? UI.beh.delete(k) : UI.beh.add(k); drawHow(b); };
    b.querySelector('[data-a="back"]').onclick = e => { e.currentTarget.blur(); UI.step = 'pick'; draw(b); };
    b.querySelector('[data-a="save"]').onclick = e => { e.currentTarget.blur(); const t = simDate().getTime(), beh = [...UI.beh].join(', ');
      const entry = { s: s.c, n: UI.n, b: beh, x: Math.round(me.x), z: Math.round(me.z), p: place || 'Memphis', t }; SAVE.birds.push(entry); if (SAVE.birds.length > 60) SAVE.birds.splice(0, SAVE.birds.length - 60);
      if (Array.isArray(SAVE.notes)) { SAVE.notes.push({ i: 'bird', r: `${s.c} × ${UI.n}${beh ? ' · ' + beh : ''}`, c: place || 'Memphis', x: entry.x, z: entry.z, t, y: 0 }); if (SAVE.notes.length > 120) SAVE.notes.splice(0, SAVE.notes.length - 120); }
      SCO.set(SAVE); if (W.xp) W.xp(3, 'bird logged');
      const inSeason = s.m[month()] > 0; toast(`${s.c} saved to your notebook.` + (inSeason ? ' It now lives in this world.' : ' It is rarely recorded in Memphis this month, so it stays where you saw it.'));
      UI.step = 'list'; draw(b); }; }
  if (W.phoneTabAdd) W.phoneTabAdd('birds', 'Birds', draw);

  return { frame, birds: B, pool, live, addBird, spotFor, SP, play, wake, flyTo, SAVE, sound: () => ({ ctx: AC ? AC.state : 'none', loaded: !!window.BIRDCALLS, playing }) };
};
