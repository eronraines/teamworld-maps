/* Skylog Birds in the game: soaring vultures and hawks circle in thermals whose tops come from the live sounding (Open-Meteo
   pressure levels through the Skylog Birds sounding code), and the avatar's phone measures their height with the same steps and
   the same maths as the real app (skylog/birds/soarmath.js, measure.js, sounding.js: exact copies of the live app's core):
   one-time lens setup with a sheet of letter paper at 3 m, point at a soaring bird, a burst of frames with the phone's
   orientation, the widest believable wingtip-to-wingtip span, solve() for distance and height, the sounding chart.
   The game knows the bird's true height and says how close the measurement was.
   In-game records stay on this computer, marked in-game; never mixed with real class data.
   BirdsInGame.init(W) once; BirdsInGame.frame(dt) every frame; BirdsInGame.mount(body, W) draws the phone app. */
(function () {
  'use strict';
  const KEY = 'birds_ingame_v1', CAL = 'birds_ingame_lens_v2'
  // the phone's main camera: 12 MP (3024 x 4032 portrait), 26 mm equivalent (about 67 degrees tall); the app works on the middle 900 x 1200 pixels
  const SENSOR = { W: 3024, H: 4032, vfov: 67.3 }, CROP = { w: 900, h: 1200 }
  const SPECIES = [   // wingspans: Cornell Lab, All About Birds (ranges)
    { id: 'tuvu', name: 'Turkey Vulture', m: 1.73, lo: 1.70, hi: 1.78, col: 0x2b2420, under: 0x8c8780, dihedral: 0.28, circle: 32 },
    { id: 'bkvu', name: 'Black Vulture', m: 1.44, lo: 1.38, hi: 1.50, col: 0x1c1c1c, under: 0x1c1c1c, tips: 0xd8d4cc, dihedral: 0.06, circle: 26 },
    { id: 'rtha', name: 'Red-tailed Hawk', m: 1.24, lo: 1.14, hi: 1.33, col: 0x4a3426, under: 0xc9b9a0, dihedral: 0.05, circle: 22 }]
  const esc = t => String(t ?? '').replace(/[<&>"]/g, c => ({ '<': '&lt;', '&': '&amp;', '>': '&gt;', '"': '&quot;' })[c])
  const load = k => { try { return JSON.parse(localStorage.getItem(k) || 'null') } catch (e) { return null } }
  let W = null, THREE = null, SND = null, sounding = null, sndAt = 0, sndErr = ''
  const birds = [], thermals = []
  // ---------- the live sounding (same code as the app) ----------
  async function getSounding() { if (Date.now() - sndAt < 30 * 60e3 && sounding) return sounding
    const c = W.D.man.centre, S = window.SoarSounding
    try { const j = await (await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${c.lat.toFixed(4)}&longitude=${c.lon.toFixed(4)}&hourly=${S.openMeteoVars()}&wind_speed_unit=ms&forecast_days=2&timezone=GMT`)).json()
      const m = S.fromOpenMeteo(j, W.now().getTime()); sounding = S.build(m); sounding.hour = m.hourUsed; sounding.model = m; sndAt = Date.now(); sndErr = '' }
    catch (e) { sndErr = 'The sounding could not be read (' + (e.message || e) + ').'
      if (W.Q && W.Q.get('mock')) { const L = [[1000, 110, 11], [975, 330, 9], [950, 550, 7], [925, 780, 5.5], [900, 1010, 5], [850, 1470, 3], [800, 1950, 0], [700, 3010, -6], [600, 4200, -13], [500, 5570, -21]]   // a fixed test state (only with ?mock)
        sounding = S.build({ z0: 80, T2: 12, Td2: 2, ps: 1004, blh: 650, ws10: 4, wd10: 220, levels: L.map(([p, z, T]) => ({ p, z, T, Td: T - 12, ws: 5 + z / 800, wd: 230 })) }); sounding.hour = 'test state'; sndAt = Date.now(); sndErr = '' } }
    return sounding }
  // thermals only by day, with rising air at least 300 m deep, no rain
  function soaringNow() { const s = sounding, sun = W.Sky.getSun(), X = W.WX; if (!s) return { ok: false, why: sndErr || 'Reading the sounding…' }
    if (sun.elevationDeg < 12) return { ok: false, why: 'The Sun is too low to heat the ground: no thermals now.' }
    if ((X.precip || 0) > 0.05) return { ok: false, why: 'It is raining: soaring birds stay perched.' }
    if (s.top < 300) return { ok: false, why: `Rising air reaches only ${Math.round(s.top)} m: too shallow for soaring.` }
    return { ok: true, top: s.top } }
  // ---------- the birds: dark silhouettes, wings held in a shallow V (turkey vulture) ----------
  function makeBird(sp) { const g = new THREE.Group(), m = new THREE.MeshStandardMaterial({ color: sp.col, roughness: 0.8, side: THREE.DoubleSide }), u = new THREE.MeshStandardMaterial({ color: sp.under, roughness: 0.8, side: THREE.DoubleSide })
    const half = sp.m / 2, chord = sp.m * 0.17
    for (const s of [-1, 1]) { const w = new THREE.Shape(); w.moveTo(0, -chord * 0.5); w.lineTo(half * 0.95, -chord * 0.35); w.lineTo(half, 0); w.lineTo(half * 0.92, chord * 0.25); w.lineTo(0, chord * 0.5); w.lineTo(0, -chord * 0.5)
      const ge = new THREE.ShapeGeometry(w); ge.rotateX(-Math.PI / 2); if (s < 0) ge.scale(-1, 1, 1); const top = new THREE.Mesh(ge, m), bot = new THREE.Mesh(ge, u); bot.position.y = -0.005
      const wing = new THREE.Group(); wing.add(top, bot); wing.rotation.z = s * sp.dihedral; g.add(wing) }
    const body = new THREE.Mesh(new THREE.CapsuleGeometry(sp.m * 0.045, sp.m * 0.28, 4, 8), m); body.rotation.x = Math.PI / 2; g.add(body)
    const tail = new THREE.Mesh(new THREE.PlaneGeometry(sp.m * 0.12, sp.m * 0.18).rotateX(-Math.PI / 2), m); tail.position.z = sp.m * 0.25; g.add(tail)
    g.traverse(o => { if (o.isMesh) o.castShadow = false }); g.visible = false; W.scene.add(g); return g }
  function init(w) { W = w; THREE = window.THREE; SND = window.SoarSounding
    // two turkey vultures, one black vulture, one red-tailed hawk (the soaring birds seen most often over Overton Park in winter)
    for (const sp of [SPECIES[0], SPECIES[0], SPECIES[1], SPECIES[2]]) birds.push({ sp, g: makeBird(sp), th: 0, ang: Math.random() * 6.28, y: 0, mode: 'circle', t: 0 })
    getSounding(); setInterval(getSounding, 10 * 60e3) }
  function placeThermals() { thermals.length = 0; const P = W.PL.pos
    for (let k = 0; k < 2; k++) { const a = Math.random() * 6.28, r = 250 + Math.random() * 250; thermals.push({ x: P.x + Math.cos(a) * r, z: P.z + Math.sin(a) * r }) } }
  function frame(dt) { if (!W) return; const st = soaringNow()
    for (const b of birds) b.g.visible = st.ok
    if (!st.ok) return
    if (!thermals.length) placeThermals()
    const s = sounding, wTop = s.windAt(st.top * 0.5), g0 = W.groundY(0, 0)
    for (const t of thermals) { if (wTop) { const a = (wTop.from + 180) * Math.PI / 180; t.x += Math.sin(a) * wTop.speed * dt; t.z -= Math.cos(a) * wTop.speed * dt }
      if (Math.hypot(t.x - W.PL.pos.x, t.z - W.PL.pos.z) > 900) { const a = Math.random() * 6.28; t.x = W.PL.pos.x + Math.cos(a) * 300; t.z = W.PL.pos.z + Math.sin(a) * 300 } }
    birds.forEach((b, i) => { const t = thermals[i % thermals.length], R = b.sp.circle, v = 11   // airspeed of a soaring vulture, about 11 m/s
      if (!b.y) b.y = 120 + Math.random() * (st.top - 150)
      if (b.mode === 'circle') { b.ang += v / R * dt * (i % 2 ? 1 : -1); b.y += 1.3 * dt; if (b.y > st.top - 20) { b.mode = 'glide'; b.t = 50 + Math.random() * 40; b.gx = thermals[(i + 1) % thermals.length] } }
      else { b.t -= dt; b.y -= 0.9 * dt; if (b.t <= 0 || b.y < 120) { b.mode = 'circle' } }
      const cx = b.mode === 'circle' ? t.x : b.g.position.x, cz = b.mode === 'circle' ? t.z : b.g.position.z
      let x, z, hd
      if (b.mode === 'circle') { x = cx + Math.cos(b.ang) * R; z = cz + Math.sin(b.ang) * R; hd = b.ang + (i % 2 ? Math.PI / 2 : -Math.PI / 2) }
      else { const tg = b.gx || t, dx = tg.x - b.g.position.x, dz = tg.z - b.g.position.z, L = Math.hypot(dx, dz) || 1; x = b.g.position.x + dx / L * v * dt; z = b.g.position.z + dz / L * v * dt; hd = Math.atan2(dx, dz) + Math.PI }
      const px = b.g.position.x, pz = b.g.position.z; b.g.position.set(x, g0 + b.y, z); b.g.rotation.set(0, 0, 0); if (Math.hypot(x - px, z - pz) > 1e-4) b.hd = Math.atan2(-(x - px), -(z - pz)); b.g.rotateY(b.hd || 0); b.g.rotateZ(b.mode === 'circle' ? (i % 2 ? 0.35 : -0.35) : 0)
      b.g.children[0].rotation.z = -b.sp.dihedral + 0.04 * Math.sin(W.t * 1.3 + i); b.g.children[1].rotation.z = b.sp.dihedral - 0.04 * Math.sin(W.t * 1.3 + i) }) }
  // the true height (above her eye) of the bird nearest a direction from the eye
  function trueBird(eye, dir) { let best = null, bd = 1e9; for (const b of birds) { if (!b.g.visible) continue; const d = b.g.position.clone().sub(eye), L = d.length(), ang = Math.acos(Math.min(1, d.dot(dir) / L)); if (ang < bd) { bd = ang; best = { b, L, up: d.y, horiz: Math.hypot(d.x, d.z), ang } } } return best }
  // ---------- the app ----------
  function mount(body, W2) { W = W2 || W; const M = window.SoarMath, MS = window.SoarMeasure
    const lens = () => load(CAL)
    function home() { const L = load(KEY) || [], st = soaringNow(), cal = lens()
      body.innerHTML = `<div class="sl"><p><b>Skylog Birds</b> · measure how high a soaring bird is, from its wingspan.</p>
        <p>${cal ? `Lens set up: focal length <b>${Math.round(cal.f)} px</b>.` : 'First, set up the camera lens (once).'}</p>
        <button ${cal ? '' : 'class="pri"'} data-a="cal">${cal ? 'Set up the lens again' : 'Set up the lens'}</button> <button ${cal ? 'class="pri"' : 'disabled'} data-a="bird">Measure a soaring bird</button>
        <p>${st.ok ? 'Rising air (thermals) now reaches about <b>' + Math.round(st.top) + ' m</b> above the ground: look for vultures circling.' : esc(st.why)}</p>
        <p class="small">In-game measurements stay on this computer and are marked in-game.</p>
        <p><b>My in-game measurements</b> (${L.length})</p><ul class="sllog">${L.slice().reverse().slice(0, 6).map(r => `<li>${esc(r.species)}: <b>${r.up} m</b> ± ${r.dUp} m (true ${r.trueUp} m)</li>`).join('') || '<li>None yet.</li>'}</ul></div>`
      body.querySelector('[data-a=cal]').onclick = calibrate; const bb = body.querySelector('[data-a=bird]'); if (cal) bb.onclick = point }
    // lens setup: a sheet of letter paper (11 in = 0.2794 m long side) on a board; she stands 3 m away and taps each end
    async function calibrate() { W.calibrationSpot(); body.innerHTML = '<div class="sl"><p>A sheet of letter paper is on the board in front of you, 3 m away. Taking the photo…</p></div>'
      const p = await W.capturePhoto({ w: CROP.w, h: CROP.h, sensor: SENSOR }); W.UI.openPhone('birds', true)
      const taps = []; body.innerHTML = `<div class="sl"><h3>Tap each end of the paper's long side</h3><div class="caltap"><img alt="Photo of the paper" src="${p.url}"><svg></svg></div><p id="calmsg" role="status">Tap the left end.</p><button data-a="back">Back</button></div>`
      body.querySelector('[data-a=back]').onclick = home
      const im = body.querySelector('.caltap img'), sv = body.querySelector('.caltap svg')
      im.onclick = e => { const r = im.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * p.W, y = (e.clientY - r.top) / r.height * p.H; taps.push([x, y]); sv.insertAdjacentHTML('beforeend', `<circle cx="${(e.clientX - r.left) / r.width * 100}%" cy="${(e.clientY - r.top) / r.height * 100}%" r="6" fill="none" stroke="#ff3b2a" stroke-width="3"/>`)
        if (taps.length === 1) { body.querySelector('#calmsg').textContent = 'Now tap the right end.'; return }
        const Lpx = Math.hypot(taps[1][0] - taps[0][0], taps[1][1] - taps[0][1]), f = M.focalFromCalibration(Lpx, 0.2794, 3)
        localStorage.setItem(CAL, JSON.stringify({ f, fRel: 0.02, at: Date.now(), W: p.W, H: p.H }))
        const err = (f - p.f) / p.f * 100
        body.innerHTML = `<div class="sl"><h3>Lens set up</h3><p>Paper: ${Math.round(Lpx)} px long → focal length <b>${Math.round(f)} px</b>.</p><p>This phone camera's real focal length is ${Math.round(p.f)} px: your setup is ${Math.abs(err) < 3 ? 'within 3 %. Good.' : (err > 0 ? 'high' : 'low') + ' by ' + Math.abs(err).toFixed(0) + ' %. Tap the very ends of the paper to do better.'}</p><button class="pri" data-a="home">Done</button></div>`
        body.querySelector('[data-a=home]').onclick = home } }
    function point() { const st = soaringNow(); if (!st.ok) { W.UI.toast(st.why); return }
      const fpx = (SENSOR.H / 2) / Math.tan(SENSOR.vfov * Math.PI / 360), boxFrac = (CROP.h / 2 / fpx) / Math.tan(W.camera.fov * Math.PI / 360)   // the box shows what the phone's picture covers
      W.phoneAim({ title: 'Put a soaring bird in the box, hold steady, then press Start burst', button: 'Start burst', box: boxFrac, onTake: burst, onCancel: () => W.UI.openPhone('birds', true) }) }
    async function burst() { const cal = lens(), frames = await W.capturePhoto({ w: CROP.w, h: CROP.h, sensor: SENSOR, n: 15, dt: 0.1 }), list = Array.isArray(frames) ? frames : [frames]
      const eye = W.camera.position.clone(), dir = new THREE.Vector3(); W.camera.getWorldDirection(dir); const tb = trueBird(eye, dir)
      W.UI.openPhone('birds', true); body.innerHTML = '<div class="sl"><p>Measuring the frames…</p></div>'; await new Promise(r => setTimeout(r, 30))
      const ms = list.map(p => { const m = MS.measureBird(p.img, [p.W / 2, p.H / 2], { searchR: Math.round(p.W * 0.12) }); if (m) m.frame = p; return m })
      const best = MS.pickWidest(ms)
      if (!best) { body.innerHTML = `<div class="sl"><h3>No bird found in the box</h3><p>Keep a soaring bird inside the box for the whole burst. The bird must be darker than the sky around it.</p><button class="pri" data-a="again">Try again</button> <button data-a="home">Back</button></div>`; body.querySelector('[data-a=again]').onclick = point; body.querySelector('[data-a=home]').onclick = home; return }
      body.innerHTML = `<div class="sl"><h3>Which bird is it?</h3><img class="slone" alt="The best frame" src="${best.frame.url}"><p>Widest believable span: <b>${best.spanUsed.toFixed(1)} px</b> wingtip to wingtip (${ms.filter(m => m && m.ok).length} of ${ms.length} frames measured).</p><div class="sltypes">${SPECIES.map((s, i) => `<button class="sltype" data-i="${i}"><b>${s.name}</b><small>wingspan ${s.lo.toFixed(2)}–${s.hi.toFixed(2)} m</small></button>`).join('')}</div></div>`
      for (const b of body.querySelectorAll('[data-i]')) b.onclick = () => solve(SPECIES[+b.dataset.i], best, cal, tb) }
    function solve(sp, best, cal, tb) { const p = best.frame, ang = M.pixelAngle(best.tips[0], best.tips[1], p.W, p.H, cal.f), d = M.pixelDirection(p.orient, best.centroid[0], best.centroid[1], p.W, p.H, cal.f)
      const c = W.D.man.centre, r = M.solve({ wingspan: { m: sp.m, lo: sp.lo, hi: sp.hi }, angRad: ang, spanPx: best.spanUsed, f: cal.f, fRel: cal.fRel, el: d.el, az: d.az, obs: { lat: c.lat, lon: c.lon, acc: 10 }, eyeM: 1.6 })
      const s = sounding, eyeAGL = 1.6, upAGL = r.up + eyeAGL, trueUp = tb ? tb.up : null, rightSp = tb && tb.b.sp.id === sp.id
      const rec = { inGame: true, time: new Date().toISOString(), species: sp.name, spanPx: +best.spanUsed.toFixed(1), slant: Math.round(r.slant), horiz: Math.round(r.horiz), up: Math.round(r.up), dUp: Math.round(r.dUp), az: Math.round(d.az), el: +d.el.toFixed(1), trueUp: trueUp != null ? Math.round(trueUp) : null, trueSpecies: tb ? tb.b.sp.name : null, thermalTop: s ? Math.round(s.top) : null }
      const L = load(KEY) || []; L.push(rec); localStorage.setItem(KEY, JSON.stringify(L.slice(-60)))
      const errPct = trueUp ? (r.up - trueUp) / trueUp * 100 : null
      body.innerHTML = `<div class="sl"><h3>${esc(sp.name)}: about ${Math.round(upAGL)} m up</h3>
        <p>Height above your eyes: <b>${Math.round(r.up)} m</b> ± ${Math.round(r.dUp)} m. Distance along the ground: ${Math.round(r.horiz)} m to the ${['north', 'northeast', 'east', 'southeast', 'south', 'southwest', 'west', 'northwest'][Math.round(d.az / 45) % 8]}.</p>
        <canvas class="sndc" width="420" height="300" aria-label="Sounding chart: temperature against height, the rising-air line and the bird's height"></canvas>
        <p>${s ? `Rising air (thermals) tops out near <b>${Math.round(s.top)} m</b>${s.cumulus ? ', where cumulus cloud bases form' : ''}. ${upAGL <= s.top + 50 ? 'Your bird is inside the rising air: it is riding a thermal.' : 'Your bird is above the thermal top: check the measurement.'}` : ''}</p>
        ${trueUp != null ? `<p class="${Math.abs(errPct) < 20 ? 'right' : ''}">In the game, that bird was really <b>${Math.round(trueUp)} m</b> above your eyes${rightSp ? '' : ' (and it was a ' + esc(tb.b.sp.name) + ')'}: your measurement is ${Math.abs(errPct).toFixed(0)} % ${errPct > 0 ? 'high' : 'low'}.</p><p class="small">Most of the error comes from the span in pixels (±1.5 px on a ${best.spanUsed.toFixed(0)} px span is ±${(150 / best.spanUsed).toFixed(0)} %) and from how much wingspans differ within a species.</p>` : ''}
        <button class="pri" data-a="home">Done</button></div>`
      body.querySelector('[data-a=home]').onclick = home
      drawChart(body.querySelector('.sndc'), s, upAGL, r.dUp)
      if (W.onBirdMeasured) W.onBirdMeasured(rec, errPct) }
    home()
  }
  // the sounding chart (as in the live app): temperature against height, environment T and dew point, the rising-air line, thermal top, the bird
  function drawChart(cv, s, birdZ, dz) { if (!cv || !s) return; const g = cv.getContext('2d'), Wc = cv.width, Hc = cv.height, zMax = Math.max(1500, (s.top || 1000) * 1.6, birdZ * 1.3)
    const Ts = s.env.filter(e => e.zAGL <= zMax).flatMap(e => [e.T, e.Td]).concat(s.line.filter(p => p.zAGL <= zMax).map(p => p.T)).filter(isFinite), t0 = Math.floor(Math.min(...Ts) - 2), t1 = Math.ceil(Math.max(...Ts) + 2)
    const X = T => 40 + (T - t0) / (t1 - t0) * (Wc - 50), Y = z => Hc - 25 - z / zMax * (Hc - 40)
    g.fillStyle = '#0f1820'; g.fillRect(0, 0, Wc, Hc); g.font = '14px system-ui'; g.fillStyle = '#ccc'
    g.fillText('°C', Wc - 26, Hc - 6); g.fillText('m', 6, 14); for (let z = 0; z <= zMax; z += 500) { g.fillText(String(z), 4, Y(z) + 4); g.strokeStyle = '#223'; g.beginPath(); g.moveTo(40, Y(z)); g.lineTo(Wc, Y(z)); g.stroke() }
    const line = (pts, col, w) => { g.strokeStyle = col; g.lineWidth = w; g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(X(p[0]), Y(p[1])) : g.moveTo(X(p[0]), Y(p[1]))); g.stroke() }
    line(s.env.filter(e => e.zAGL <= zMax).map(e => [e.T, e.zAGL]), '#ff7a5c', 3); line(s.env.filter(e => e.zAGL <= zMax && isFinite(e.Td)).map(e => [e.Td, e.zAGL]), '#5cc8ff', 2)
    line(s.line.filter(p => p.zAGL <= zMax).map(p => [p.T, p.zAGL]), '#ffd34d', 2)
    g.strokeStyle = '#9fe58a'; g.setLineDash([6, 4]); g.beginPath(); g.moveTo(40, Y(s.top)); g.lineTo(Wc, Y(s.top)); g.stroke(); g.setLineDash([]); g.fillStyle = '#9fe58a'; g.fillText('thermal top', Wc - 90, Y(s.top) - 4)
    g.fillStyle = '#fff'; g.beginPath(); g.arc(Wc - 60, Y(birdZ), 6, 0, 7); g.fill(); g.strokeStyle = '#fff'; g.beginPath(); g.moveTo(Wc - 60, Y(birdZ - dz)); g.lineTo(Wc - 60, Y(birdZ + dz)); g.stroke(); g.fillText('bird', Wc - 48, Y(birdZ) + 4)
    g.fillStyle = '#ff7a5c'; g.fillText('air', 44, 18); g.fillStyle = '#5cc8ff'; g.fillText('dew point', 80, 18); g.fillStyle = '#ffd34d'; g.fillText('rising air', 160, 18) }
  window.BirdsInGame = { init, frame, mount, records: () => load(KEY) || [], soaringNow, getSounding, SPECIES, KEY, birds }
})()
