/* The hydrologist, as in the ESCI 1020 Congaree game (mixamoHydrologist.js, ported to the global three.js build):
   a Hunyuan 3D model rigged in Adobe Mixamo, with the Mixamo moves idle, walk and run blended by speed.
   Riding: she sits on the bike, feet on the pedals and hands on the grips (two-bone reach for legs and arms).
   window.loadAvatar() -> { root, holder, bones, natural, animate(dt, speed), ride(dt, P), setVisible(v) } */
(function () {
  const THREE = window.THREE, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const b64 = s => { if (Uint8Array.fromBase64) return Uint8Array.fromBase64(s); const bin = atob(s), out = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i); return out; };
  const gunzip = async bytes => new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
  const loadTex = (url, srgb) => new Promise((res, rej) => new THREE.TextureLoader().load(url, t => { t.flipY = true; if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; res(t); }, undefined, rej));

  // The backpack is skinned partly to the hips and lower spine; a real pack is a stiff bag, so it is tied to the chest bone
  // (blending over a few centimetres where it meets her back). From the Congaree game.
  function rigidPack(mesh, chestBone) {
    const geo = mesh.geometry, pos = geo.attributes.position, si = geo.attributes.skinIndex, sw = geo.attributes.skinWeight;
    const chest = mesh.skeleton.bones.indexOf(chestBone); if (chest < 0) return 0;
    geo.computeBoundingBox(); const bb = geo.boundingBox, unit = (bb.max.y - bb.min.y) / 1.7, cx = (bb.min.x + bb.max.x) / 2, cz = (bb.min.z + bb.max.z) / 2;
    const ss = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
    let n = 0;
    for (let i = 0; i < pos.count; i++) {
      const x = (pos.getX(i) - cx) / unit, y = (pos.getY(i) - bb.min.y) / unit, z = (pos.getZ(i) - cz) / unit;
      if (Math.abs(x) > 0.21 || y < 0.82 || y > 1.46 || z > -0.1) continue;
      const k = ss(-0.1, -0.13, z) * ss(0.82, 0.88, y) * (1 - ss(1.4, 1.46, y)) * (1 - ss(0.18, 0.21, Math.abs(x)));
      if (k <= 0) continue;
      const ids = [si.getX(i), si.getY(i), si.getZ(i), si.getW(i)], ws = [sw.getX(i), sw.getY(i), sw.getZ(i), sw.getW(i)].map(w => w * (1 - k));
      let slot = ids.indexOf(chest); if (slot < 0) { slot = ws.indexOf(Math.min(...ws)); ws[slot] = 0; ids[slot] = chest; }
      ws[slot] += k; const tot = ws.reduce((a, b) => a + b, 0);
      si.setXYZW(i, ...ids); sw.setXYZW(i, ...ws.map(w => w / tot)); n++;
    }
    si.needsUpdate = sw.needsUpdate = true; return n;
  }
  // the yellow GPS pouch on her shoulder strap is skinned partly to her arm: tie it to the chest bone (Congaree game)
  function pinStrapPouch(mesh, image, chestBone) {
    const c = document.createElement('canvas'); c.width = image.width; c.height = image.height;
    const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(image, 0, 0);
    const px = g.getImageData(0, 0, c.width, c.height).data, W = c.width, Hh = c.height;
    const geo = mesh.geometry, uv = geo.attributes.uv, pos = geo.attributes.position, si = geo.attributes.skinIndex, sw = geo.attributes.skinWeight;
    const chest = mesh.skeleton.bones.indexOf(chestBone); if (chest < 0) return 0;
    geo.computeBoundingBox(); const size = geo.boundingBox.getSize(new THREE.Vector3()), unit = size.y / 1.7;
    const v = new THREE.Vector3(), yellow = [];
    for (let i = 0; i < uv.count; i++) {
      const x = Math.min(W - 1, Math.max(0, Math.round(uv.getX(i) * (W - 1)))), y = Math.min(Hh - 1, Math.max(0, Math.round((1 - uv.getY(i)) * (Hh - 1))));
      const k = (y * W + x) * 4, r = px[k], gg = px[k + 1], b = px[k + 2];
      if (r > 165 && gg > 0.72 * r && b < 0.4 * r) { v.fromBufferAttribute(pos, i); const hgt = (v.y - geo.boundingBox.min.y) / unit; if (hgt > 1.15 && hgt < 1.42) yellow.push(i); }
    }
    if (!yellow.length) return 0;
    const pts = yellow.map(i => new THREE.Vector3().fromBufferAttribute(pos, i)), med = new THREE.Vector3();
    ['x', 'y', 'z'].forEach(k => { const a = pts.map(p => p[k]).sort((m, n) => m - n); med[k] = a[a.length >> 1]; });
    const box = new THREE.Box3(); for (const p of pts) if (p.distanceTo(med) < 0.07 * unit) box.expandByPoint(p);
    box.expandByScalar(0.012 * unit);
    let n = 0;
    for (let i = 0; i < pos.count; i++) { v.fromBufferAttribute(pos, i); if (box.containsPoint(v)) { si.setXYZW(i, chest, 0, 0, 0); sw.setXYZW(i, 1, 0, 0, 0); n++; } }
    si.needsUpdate = sw.needsUpdate = true; return n;
  }

  // ---- reaching: turn a bone (in world space) so that one point of the limb moves onto another ----
  const _q = new THREE.Quaternion(), _qp = new THREE.Quaternion(), _qd = new THREE.Quaternion(), _a = new THREE.Vector3(), _b = new THREE.Vector3();
  const wp = (o, v) => o.getWorldPosition(v || new THREE.Vector3());
  function turnBone(bone, pivot, from, to) {
    _a.subVectors(from, pivot); _b.subVectors(to, pivot); if (_a.lengthSq() < 1e-10 || _b.lengthSq() < 1e-10) return;
    _qd.setFromUnitVectors(_a.normalize(), _b.normalize());
    bone.getWorldQuaternion(_q); bone.parent.getWorldQuaternion(_qp);
    bone.quaternion.copy(_qp.invert().multiply(_qd.multiply(_q))); bone.updateMatrixWorld(true);
  }
  function turnWorld(bone, axis, ang) {   // turn a bone about a world axis
    _qd.setFromAxisAngle(axis, ang); bone.getWorldQuaternion(_q); bone.parent.getWorldQuaternion(_qp);
    bone.quaternion.copy(_qp.invert().multiply(_qd.multiply(_q))); bone.updateMatrixWorld(true);
  }
  // two-bone reach: upper (hip or shoulder), lower (knee or elbow), end (ankle or wrist) toward target T, bending toward pole P
  function reach(up, low, end, T, P) {
    const a = wp(up), b = wp(low), c = wp(end), l1 = a.distanceTo(b), l2 = b.distanceTo(c);
    const dir = T.clone().sub(a); const d = clamp(dir.length(), Math.abs(l1 - l2) + 1e-3, (l1 + l2) * 0.999); dir.normalize();
    const pv = P.clone().sub(a); pv.sub(dir.clone().multiplyScalar(pv.dot(dir))); if (pv.lengthSq() < 1e-8) pv.set(0, 1, 0); pv.normalize();
    const cosA = clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1), sinA = Math.sqrt(1 - cosA * cosA);
    const bW = a.clone().addScaledVector(dir, l1 * cosA).addScaledVector(pv, l1 * sinA);
    turnBone(up, a, b, bW);
    const b2 = wp(low), c2 = wp(end); turnBone(low, b2, c2, a.clone().addScaledVector(dir, d));
  }

  window.loadAvatar = async function () {
    const D = window.AVATAR_DATA; if (!D || !THREE.GLTFLoader) throw new Error('avatar files missing');
    const bytes = await gunzip(b64(D.rig));
    const gltf = await new Promise((res, rej) => new THREE.GLTFLoader().parse(bytes.buffer, '', res, rej));
    const [map, normalMap, mr] = await Promise.all([loadTex(D.base, true), loadTex(D.normal), loadTex(D.mr)]);
    const holder = gltf.scene, bones = {}, meshes = [];
    holder.traverse(o => {
      if (o.isBone) bones[o.name.replace(/^mixamorig:?/, '')] = o;
      if (o.isMesh) { o.material = new THREE.MeshStandardMaterial({ map, normalMap, roughnessMap: mr, metalnessMap: mr, metalness: 1, roughness: 1, envMapIntensity: 0.7 });
        o.castShadow = true; o.receiveShadow = true; o.frustumCulled = false; meshes.push(o); }
    });
    holder.traverse(o => { if (o.isSkinnedMesh && bones.Spine2) { rigidPack(o, bones.Spine2); pinStrapPouch(o, map.image, bones.Spine2); } });
    const clips = Object.fromEntries(gltf.animations.map(a => [a.name, a]));
    const mixer = new THREE.AnimationMixer(holder), A = {};
    for (const n of ['idle', 'walk', 'run']) if (clips[n]) { A[n] = mixer.clipAction(clips[n]); A[n].play(); A[n].setEffectiveWeight(0); }
    A.idle.setEffectiveWeight(1);
    const root = new THREE.Group(); root.add(holder);
    { const bb = new THREE.Box3().setFromObject(holder), h = bb.max.y - bb.min.y; if (h > 0.5 && (h < 1.4 || h > 2.1)) holder.scale.multiplyScalar(1.7 / h); }

    // natural ground speed of a clip: how fast a planted foot moves backward (Congaree game)
    const tmp = new THREE.Vector3();
    const speedOf = act => {
      act.setEffectiveWeight(1); A.idle.setEffectiveWeight(0); const T = act.getClip().duration; let prev = null, total = 0, n = 0;
      for (let i = 0; i <= 90; i++) {
        act.time = T * i / 90; mixer.update(0); root.updateMatrixWorld(true);
        for (const f of [bones.LeftFoot, bones.RightFoot]) { f.getWorldPosition(tmp); f.userData.y = tmp.y; }
        const low = bones.LeftFoot.userData.y < bones.RightFoot.userData.y ? bones.LeftFoot : bones.RightFoot;
        low.getWorldPosition(tmp);
        if (prev && prev.f === low) { total += Math.max(0, prev.z - tmp.z); n++; }
        prev = { f: low, z: tmp.z };
      }
      act.setEffectiveWeight(0); A.idle.setEffectiveWeight(1);
      return n ? total / (n * T / 90) : 0;
    };
    const natural = { walk: (A.walk && speedOf(A.walk)) || 1.2, run: (A.run && speedOf(A.run)) || 3.2 };
    // the run clip swings the arms hard; pull them toward their average over the stride, as a distance runner carries them
    const runArms = {};
    if (A.run) { const names = ['LeftShoulder', 'LeftArm', 'LeftForeArm', 'RightShoulder', 'RightArm', 'RightForeArm'], sum = {};
      A.run.setEffectiveWeight(1); A.idle.setEffectiveWeight(0); const T = A.run.getClip().duration;
      for (let i = 0; i < 40; i++) { A.run.time = T * i / 40; mixer.update(0);
        for (const n of names) { const b = bones[n]; if (!b) continue; const q = b.quaternion; if (!sum[n]) { sum[n] = q.clone().set(0, 0, 0, 0); sum[n].ref = q.clone(); }
          const sg = q.dot(sum[n].ref) < 0 ? -1 : 1; sum[n].x += q.x * sg; sum[n].y += q.y * sg; sum[n].z += q.z * sg; sum[n].w += q.w * sg; } }
      A.run.setEffectiveWeight(0); A.idle.setEffectiveWeight(1); A.run.time = 0;
      for (const n in sum) runArms[n] = new THREE.Quaternion(sum[n].x, sum[n].y, sum[n].z, sum[n].w).normalize(); }
    mixer.update(0); root.updateMatrixWorld(true);
    const legLen = wp(bones.LeftUpLeg).distanceTo(wp(bones.LeftLeg)) + wp(bones.LeftLeg).distanceTo(wp(bones.LeftFoot));
    const armLen = wp(bones.LeftArm).distanceTo(wp(bones.LeftForeArm)) + wp(bones.LeftForeArm).distanceTo(wp(bones.LeftHand));

    // walking: idle, walk and run blended by speed, the stride matched to the ground (Congaree game, animate())
    const st = { wMove: 0, wRun: 0 };
    function animate(dt, sp) {
      const WALK = natural.walk, RUN = natural.run;
      st.wMove += (clamp(sp / 0.4, 0, 1) - st.wMove) * Math.min(1, dt * 8);
      st.wRun = clamp((sp - WALK * 1.15) / (RUN * 0.8 - WALK * 1.15), 0, 1);
      const wM = st.wMove, wR = st.wRun;
      A.idle.setEffectiveWeight(1 - wM); if (A.walk) A.walk.setEffectiveWeight(wM * (1 - wR)); if (A.run) A.run.setEffectiveWeight(wM * wR);
      const nat = WALK * (1 - wR) + RUN * wR, ts = sp > 0.05 ? clamp(sp / nat, 0.5, 1.6) : 1;
      if (A.walk) A.walk.timeScale = ts; if (A.run) A.run.timeScale = ts;
      if (A.walk && A.run && wR > 0 && wR < 1) { const ph = A.walk.time / A.walk.getClip().duration; A.run.time = ph * A.run.getClip().duration; }
      mixer.update(dt);
      const kr = wM * wR * 0.65; if (kr > 0.01) for (const [n, q] of Object.entries(runArms)) if (bones[n]) bones[n].quaternion.slerp(q, kr);
    }

    // riding: P = { hip, footL, footR, handL, handR (world points), fwd, up, right (world directions), q (bike's world turn) }
    const qY = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.PI);
    let leanFor = null;
    function ride(dt, P) {
      A.idle.setEffectiveWeight(1); if (A.walk) A.walk.setEffectiveWeight(0); if (A.run) A.run.setEffectiveWeight(0); st.wMove = 0;
      mixer.update(dt);
      root.quaternion.copy(P.q).multiply(qY); root.updateMatrixWorld(true);
      const h0 = wp(bones.Hips); root.position.add(P.hip.clone().sub(h0)); root.updateMatrixWorld(true);
      // lean forward just enough that the hands reach the grips
      const lean = a => { turnWorld(bones.Spine, P.right, -a * 0.45); turnWorld(bones.Spine1, P.right, -a * 0.3); turnWorld(bones.Spine2, P.right, -a * 0.25); };   // forward, toward the bars
      if (leanFor === null) {
        const save = ['Spine', 'Spine1', 'Spine2'].map(n => bones[n].quaternion.clone()); leanFor = 0.9;
        for (let a = 0.15; a <= 0.9; a += 0.05) { lean(a); const ok = wp(bones.LeftArm).distanceTo(P.handL) < armLen * 0.93 && wp(bones.RightArm).distanceTo(P.handR) < armLen * 0.93;
          ['Spine', 'Spine1', 'Spine2'].forEach((n, i) => bones[n].quaternion.copy(save[i])); bones.Spine.updateMatrixWorld(true); if (ok) { leanFor = a; break; } }
      }
      lean(leanFor);
      if (bones.Neck) turnWorld(bones.Neck, P.right, leanFor * 0.45); if (bones.Head) turnWorld(bones.Head, P.right, leanFor * 0.35);   // eyes up on the road
      const back = P.fwd.clone().negate();
      const ankle = (f, s) => f.clone().addScaledVector(P.up, 0.075).addScaledVector(back, 0.05).addScaledVector(P.right, s * 0.03);
      for (const [s, side, foot, hand] of [[-1, 'Left', P.footL, P.handL], [1, 'Right', P.footR, P.handR]]) {
        const hip = wp(bones[side + 'UpLeg']);
        reach(bones[side + 'UpLeg'], bones[side + 'Leg'], bones[side + 'Foot'], ankle(foot, s), hip.clone().addScaledVector(P.fwd, 0.7).addScaledVector(P.up, 0.2).addScaledVector(P.right, s * 0.04));
        { const F = bones[side + 'Foot'], toe = bones[side + 'ToeBase'] || (F && F.children.find(c => c.isBone));   // the foot flat on the pedal, toes forward and a little down
          if (toe) { const fp = wp(F), tp = wp(toe), L = fp.distanceTo(tp); turnBone(F, fp, tp, fp.clone().addScaledVector(P.fwd, L * 0.95).addScaledVector(P.up, -L * 0.3)); } }
        const sh = wp(bones[side + 'Arm']);
        reach(bones[side + 'Arm'], bones[side + 'ForeArm'], bones[side + 'Hand'], hand, sh.clone().addScaledVector(P.right, s * 0.35).addScaledVector(P.up, -0.35).addScaledVector(back, 0.25));
      }
    }
    // holding an instrument (after animate). The handle lies across her palm and her fingers and thumb close round it:
    //  1. the arm brings the hand to where the tool is used (in front, up high for the anemometer, out for the infrared thermometer);
    //  2. the hand turns so the handle points the way the tool needs (gDes, world);
    //  3. fingers and thumb curl round the handle. Returns the handle's centre and axis, and the forward direction of the forearm.
    // The rig's hand has a thumb and one finger chain (Index) standing for the four fingers.
    const _gq = new THREE.Quaternion(), _bq = new THREE.Quaternion(), _pq = new THREE.Quaternion();
    function turnQ(bone, q) { bone.getWorldQuaternion(_bq); bone.parent.getWorldQuaternion(_pq); bone.quaternion.copy(_pq.invert().multiply(q.clone().multiply(_bq))); bone.updateMatrixWorld(true); }
    function palm(side) { const H = wp(bones[side + 'Hand']), K = wp(bones[side + 'HandIndex1']), K2 = wp(bones[side + 'HandIndex2']), Tb = wp(bones[side + 'HandThumb1']);
      const d = K.clone().sub(H).normalize(), t = Tb.clone().sub(H).normalize();
      const n = K2.clone().sub(K); n.addScaledVector(d, -n.dot(d)); if (n.lengthSq() < 1e-8) n.crossVectors(d, t); n.normalize();   // palm side: where the fingers bend
      const g = new THREE.Vector3().crossVectors(d, n).normalize(); if (g.dot(t) < 0) g.negate();                                   // across the palm, toward the thumb
      return { H, K, d, n, g }; }
    function curl(side, amount) { const P = palm(side), s = Math.sign(new THREE.Vector3().crossVectors(P.g, P.d).dot(P.n)) || 1;
      [['Index1', 1.15], ['Index2', 1.25], ['Index3', 0.85]].forEach(([b, a]) => { if (bones[side + 'Hand' + b]) turnWorld(bones[side + 'Hand' + b], P.g, s * a * amount); });
      const st = Math.sign(new THREE.Vector3().crossVectors(P.d, P.g).dot(P.n)) || 1;
      [['Thumb1', 0.35], ['Thumb2', 0.55], ['Thumb3', 0.5]].forEach(([b, a]) => { if (bones[side + 'Hand' + b]) turnWorld(bones[side + 'Hand' + b], P.d, st * a * amount); }); }
    function hold(kind, f, r, u, gDes, handle) {
      const sh = wp(bones.RightArm), pole = sh.clone().addScaledVector(r, 0.45).addScaledVector(u, -0.55).addScaledVector(f, -0.1);
      let T;
      if (kind === 'wind') T = sh.clone().addScaledVector(u, 0.42).addScaledVector(f, 0.22).addScaledVector(r, 0.02);
      else if (kind === 'surf') T = sh.clone().addScaledVector(f, 0.5).addScaledVector(u, -0.12).addScaledVector(r, -0.08);
      else if (kind === 'hum') T = sh.clone().addScaledVector(f, 0.46).addScaledVector(u, -0.02).addScaledVector(r, 0.2);   /* guide 112: arm out, the frame clear of her body */
      else T = sh.clone().addScaledVector(f, 0.36).addScaledVector(u, -0.1).addScaledVector(r, -0.08);
      reach(bones.RightArm, bones.RightForeArm, bones.RightHand, T, pole);
      const P0 = palm('Right'); _gq.setFromUnitVectors(P0.g, gDes); turnQ(bones.RightHand, _gq);   // turn the hand so the handle points where the tool needs it
      curl('Right', 1);
      const P = palm('Right'), c = P.H.clone().lerp(P.K, 0.62).addScaledVector(P.n, handle || 0.018);   // the handle's centre: in the palm, just off its surface
      const fa = wp(bones.RightHand).sub(wp(bones.RightForeArm)).normalize(); fa.addScaledVector(P.g, -fa.dot(P.g)).normalize();
      if (bones.Head) turnWorld(bones.Head, r, kind === 'wind' ? 0.25 : -0.32);   // she looks at what she holds
      return { c, g: P.g, z: fa }; }
    function holdLeft(T, f, r, u) {   // the left hand on the far edge of a two-handed tool
      const shL = wp(bones.LeftArm); reach(bones.LeftArm, bones.LeftForeArm, bones.LeftHand, T, shL.clone().addScaledVector(r, -0.45).addScaledVector(u, -0.55).addScaledVector(f, -0.1)); curl('Left', 0.7); }
    return { root, holder, bones, mixer, actions: A, natural, legLen, armLen, animate, ride, hold, holdLeft, meshes };
  };
})();
