/* The radio (guide 89): on her phone (Radio tab) and on a table in the team hub.
   Channel 1 reads the latest Memphis International Airport report (National Weather Service, KMEM) aloud every 10 minutes with the browser's voice.
   The other channels play the stations' own public live streams. Nothing is recorded or stored: the stream plays straight from the station,
   and stopping it drops the sound the browser was holding. If a stream cannot be reached, the radio says so and goes on to the next station. */
window.makeRadio = function (A) {
  const { THREE, W, room } = A;
  // ---------- the channels (stations checked 30 Nov 2026; see guide 89 for why others are left out) ----------
  const CH = [
    { id: 'wx', name: 'Memphis weather report', sub: 'Memphis International Airport, National Weather Service. Read aloud every 10 minutes.' },
    { id: 'roar', name: 'The ROAR', sub: 'University of Memphis student radio (online). Music, campus talk, sports.', url: 'https://ice41.securenetsystems.net/ROAR' },
    { id: 'wevl', name: 'WEVL 89.9 FM', sub: 'Memphis volunteer community radio. All kinds of music.', url: 'https://wevl.streamguys1.com/live' },
    { id: 'wkno2', name: 'WKNO 91.1 HD-2 Classical', sub: 'Memphis public radio. Classical music all day.', url: 'https://playerservices.streamtheworld.com/api/livestream-redirect/WKNOHD2.mp3' }
  ];
  const UOFM = 'https://owc.enterprise.earthnetworks.com/OnlineWeatherCenter.aspx?aid=6482';
  const S = { on: null, vol: 0.6, msg: '', wx: '', wxAt: 0, wxT: null, tries: 0, body: null, fail: null, all: null };
  /* A page whose rules forbid outside sound (the review copy) blocks the streams before they start; the browser reports it here, so the radio can say so plainly. */
  const blockedHosts = new Set(), host = u => { try { return new URL(u).host; } catch (e) { return ''; } };
  document.addEventListener('securitypolicyviolation', e => { const h = host(e.blockedURI || ''); if (!h) return; blockedHosts.add(h); if (S.fail || S.all || S.on) draw(); });
  const isBlocked = c => c && c.url && blockedHosts.has(host(c.url));
  const audio = new Audio(); audio.preload = 'none'; audio.crossOrigin = null; audio.volume = S.vol;
  let stall = null;
  function stopAudio() { clearTimeout(stall); try { audio.pause(); audio.removeAttribute('src'); audio.load(); } catch (e) {} }   // drops what the browser was holding
  function stopVoice() { clearInterval(S.wxT); S.wxT = null; sayN++; try { speechSynthesis.cancel(); } catch (e) {} }
  function stop(msg) { stopAudio(); stopVoice(); S.on = null; S.tries = 0; S.msg = msg || ''; S.fail = null; S.all = null; draw(); }
  function failed(c) { stopAudio(); const n = CH.filter(x => x.url).length; S.tries++; (S.tried = S.tried || []).push(c.name);
    if (S.tries >= n) { S.on = null; S.tries = 0; S.fail = null; S.all = CH.filter(x => S.tried.includes(x.name)); S.msg = ''; S.tried = []; draw(); return; }
    let i = CH.indexOf(c); do { i = (i + 1) % CH.length; } while (!CH[i].url);
    S.msg = ''; S.fail = { c, next: CH[i] }; play(CH[i], true); }
  function play(c, keepMsg) { if (!keepMsg) { S.msg = ''; S.tries = 0; S.tried = []; S.fail = null; } S.all = null; stopAudio(); stopVoice(); S.on = c.id;
    if (c.id === 'wx') { report(); S.wxT = setInterval(report, 10 * 60e3); draw(); return; }
    audio.volume = S.vol; audio.src = c.url; draw();
    stall = setTimeout(() => { if (S.on === c.id && !(audio.currentTime > 0)) failed(c); }, 15000);
    const p = audio.play(); if (p && p.catch) p.catch(() => { if (S.on === c.id) failed(c); }); }
  audio.addEventListener('error', () => { const c = CH.find(x => x.id === S.on); if (c && c.url && audio.getAttribute('src')) failed(c); });
  audio.addEventListener('playing', () => { clearTimeout(stall); S.fail = null; draw(); });
  audio.addEventListener('timeupdate', () => { if (!S.live && audio.currentTime > 0) draw(); });   /* 'playing' can come before the first sound: redraw once the sound really runs, so the status reads Playing */
  function note() { if (S.all) { const L = S.all.map(x => x.name).join(', ');
      return S.all.every(isBlocked) ? 'This copy of the world is not allowed to play outside radio streams (tried ' + L + '). The radio plays in the Canvas version of the world.'
        : 'No station could be reached right now (tried ' + L + '). Check the internet connection, or try again later.'; }
    if (S.fail) return S.fail.c.name + (isBlocked(S.fail.c) ? ' is blocked by this copy of the world' : ' could not be reached') + '. Going on to ' + S.fail.next.name + '.';
    return S.msg; }
  // ---------- channel 1: the airport report in plain words ----------
  const F = c => Math.round(c * 9 / 5 + 32), MPH = k => Math.round(k / 1.609);
  const SKY = { SKC: 'clear', CLR: 'clear', FEW: 'mostly clear, a few clouds', SCT: 'partly cloudy', BKN: 'mostly cloudy', OVC: 'overcast', VV: 'sky hidden by fog or haze' };
  function words(p) { const v = o => o && o.value != null ? o.value : null, out = [], tm = new Date(p.timestamp);
    out.push('Memphis weather report from Memphis International Airport, at ' + tm.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) + '.');
    const t = v(p.temperature), td = v(p.dewpoint), ws = v(p.windSpeed), wd = v(p.windDirection), wg = v(p.windGust), pr = v(p.barometricPressure);
    if (t != null) out.push('Temperature ' + F(t) + ' degrees.');
    if (td != null) out.push('Dew point ' + F(td) + ' degrees.');
    if (ws != null) out.push(ws < 2 ? 'Wind calm.' : 'Wind from the ' + (wd != null ? W.dirWord(wd) : 'changing directions') + ' at ' + MPH(ws) + ' miles an hour' + (wg != null && MPH(wg) > MPH(ws) + 5 ? ', gusting to ' + MPH(wg) : '') + '.');
    if (pr != null) out.push('Pressure ' + (pr / 3386.39).toFixed(2) + ' inches.');
    const L = (p.cloudLayers || []).map(c => c.amount).filter(a => SKY[a]), top = ['VV', 'OVC', 'BKN', 'SCT', 'FEW', 'CLR', 'SKC'].find(a => L.includes(a));
    if (top) out.push('Sky ' + SKY[top] + '.'); else if (p.textDescription) out.push('Sky ' + p.textDescription.toLowerCase() + '.');
    const wx = (p.presentWeather || []).map(x => x.rawString).filter(Boolean); if (wx.length && p.textDescription) out.push('Weather: ' + p.textDescription.toLowerCase() + '.');
    return out.join(' '); }
  async function report() { if (S.on !== 'wx') return;
    try { const r = await fetch('https://api.weather.gov/stations/KMEM/observations/latest', { headers: { Accept: 'application/geo+json' } }); if (!r.ok) throw new Error(r.status);
      const p = (await r.json()).properties; S.wx = words(p); S.wxAt = Date.now(); S.msg = ''; }
    catch (e) { S.wx = ''; S.msg = blockedHosts.has('api.weather.gov') ? 'This copy of the world is not allowed to read the airport report. It is read aloud in the Canvas version of the world.' : 'The airport report could not be reached. The radio will try again in 10 minutes.'; }
    if (S.on !== 'wx') return; draw();
    say(S.wx || S.msg); }
  /* Read aloud, made sturdy against Chrome's speech faults: a short pause after cancel (speaking at once after cancel can be dropped),
     one sentence at a time (long speech can stop part way), the utterances kept so they are not thrown away before they speak,
     a local English voice, and a written note if nothing starts. */
  let sayN = 0;
  function say(txt) { const n = ++sayN; try { speechSynthesis.cancel(); } catch (e) { S.msg = 'This browser cannot read aloud. The report is written above.'; draw(); return; }
    setTimeout(() => { if (n !== sayN || S.on !== 'wx') return; try { speechSynthesis.resume(); } catch (e) {}
      const V = speechSynthesis.getVoices(), voice = V.find(v => v.default && /^en/.test(v.lang) && v.localService) || V.find(v => v.localService && /^en-US/.test(v.lang)) || V.find(v => /^en/.test(v.lang)) || null;
      const parts = String(txt).match(/[^.!?]+[.!?]*/g) || [txt]; let started = false; S.utt = [];
      for (const t of parts) { const u = new SpeechSynthesisUtterance(t.trim()); u.rate = 1; u.volume = Math.max(0.05, S.vol); if (voice) u.voice = voice; u.lang = voice ? voice.lang : 'en-US'; u.onstart = () => { started = true; }; S.utt.push(u); speechSynthesis.speak(u); }
      setTimeout(() => { if (n === sayN && S.on === 'wx' && !started) { S.msg = 'The browser did not read the report aloud. It is written above; check that the sound is on, or press the channel again.'; draw(); } }, 5000); }, 150); }
  A.words = words;   // for tests
  // ---------- the panel (phone Radio tab; the hub radio opens the same tab) ----------
  if (!document.getElementById('radiocss')) { const st = document.createElement('style'); st.id = 'radiocss'; st.textContent = `
    .rad ul{list-style:none;margin:6px 0;padding:0}.rad li{margin:0 0 6px}
    .rad .st{display:flex;width:100%;text-align:left;gap:8px;align-items:flex-start;padding:7px 9px;border-radius:8px;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.06);color:inherit;font:inherit;cursor:pointer}
    .rad .st[aria-pressed=true]{background:rgba(242,179,61,.22);border-color:#f2b33d}.rad .st:focus-visible,.rad button:focus-visible,.rad input:focus-visible{outline:3px solid #ffd27a;outline-offset:2px}
    .rad .st{padding:5px 8px}.rad .st b{display:block}.rad .st small{opacity:.75;font-size:11px;line-height:1.25;display:block}.rad .now{margin:4px 0;font-weight:600}.rad .pl{font-size:18px;line-height:1;min-width:20px}.rad .row{display:flex;gap:10px;align-items:center;margin:2px 0 4px}.rad .row input{width:110px;vertical-align:middle}
    .rad .msg{color:#ffb4a6;margin:6px 0}.rad .wx{background:rgba(0,0,0,.25);padding:6px 8px;border-radius:6px}`; document.head.appendChild(st); }
  const esc = t => String(t).replace(/[<&>"]/g, c => ({ '<': '&lt;', '&': '&amp;', '>': '&gt;', '"': '&quot;' })[c]);
  function draw(b) { if (b) S.body = b; b = S.body; if (!b || !b.isConnected || b.dataset.radio !== '1') return;
    const cur = CH.find(c => c.id === S.on), live = cur && cur.url && !audio.paused && audio.currentTime > 0; S.live = !!live;
    b.innerHTML = `<div class="rad"><div class="row top"><button class="say" data-stop ${S.on ? '' : 'disabled'}>Stop</button><label>Volume <input type="range" min="0" max="1" step="0.05" value="${S.vol}" data-vol></label></div>
      <p role="status" class="now">${cur ? (cur.id === 'wx' ? 'On: ' + esc(cur.name) : (live ? 'Playing: ' : 'Tuning in: ') + esc(cur.name)) : 'Off. Pick a station.'}</p>
      ${note() ? `<p class="msg" role="alert">${esc(note())}</p>` : ''}${S.on === 'wx' && S.wx ? `<p class="wx">${esc(S.wx)}</p>` : ''}
      <ul>${CH.map(c => `<li><button class="st" data-c="${c.id}" aria-pressed="${S.on === c.id}"><span class="pl" aria-hidden="true">${S.on === c.id ? '\u25A0' : '\u25B6'}</span><span><b>${esc(c.name)}</b><small>${esc(c.sub)}</small></span></button></li>`).join('')}</ul>
      <p class="small">Keeps playing while you walk, bike or fly. The University of Memphis weather station (Earth Sciences) shows its readings on <a href="${UOFM}" target="_blank" rel="noopener">its own page</a>.</p></div>`;
    for (const bt of b.querySelectorAll('[data-c]')) bt.onclick = () => { bt.blur(); const c = CH.find(x => x.id === bt.dataset.c); if (S.on === c.id) stop(); else play(c); };
    const sb = b.querySelector('[data-stop]'); sb.onclick = () => { sb.blur(); stop(); };
    const v = b.querySelector('[data-vol]'); v.oninput = () => { S.vol = +v.value; audio.volume = S.vol; }; }
  function mount(b) { b.dataset.radio = '1'; draw(b); }
  function unmount(b) { if (b) delete b.dataset.radio; }
  // ---------- the radio in the team hub: a small table radio near the trophy shelf ----------
  let set = null;
  if (room && THREE) { const g = new THREE.Group(), m = (c, o) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.6, metalness: 0 }, o || {}));
    const tab = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.04, 0.45), m(0x6b4a2f)); tab.position.y = 0.76; g.add(tab);
    for (const [x, z] of [[-0.31, -0.19], [0.31, -0.19], [-0.31, 0.19], [0.31, 0.19]]) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.74, 0.04), m(0x4d3420)); l.position.set(x, 0.37, z); g.add(l); }
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.2, 0.12), m(0x8a2f24)); body.position.y = 0.88; g.add(body);
    const grill = new THREE.Mesh(new THREE.CircleGeometry(0.065, 24), m(0x222222, { roughness: 0.9 })); grill.position.set(-0.07, 0.88, 0.061); g.add(grill);
    const dial = new THREE.Mesh(new THREE.PlaneGeometry(0.11, 0.05), new THREE.MeshBasicMaterial({ color: 0xe9d9a8 })); dial.position.set(0.09, 0.9, 0.061); g.add(dial);
    const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.02, 16), m(0xdddddd, { metalness: 0.5 })); knob.rotation.x = Math.PI / 2; knob.position.set(0.09, 0.85, 0.07); g.add(knob);
    const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.003, 0.003, 0.32, 6), m(0xcccccc, { metalness: 0.8, roughness: 0.3 })); ant.position.set(0.13, 1.12, -0.03); ant.rotation.z = -0.35; g.add(ant);
    const led = new THREE.Mesh(new THREE.SphereGeometry(0.008, 8, 6), new THREE.MeshBasicMaterial({ color: 0x331100 })); led.position.set(0.15, 0.94, 0.062); g.add(led);
    const u = -room.L / 2 + 0.9, v = room.D / 2 - 0.7, p = room.X(u, v); g.position.set(p[0], room.g, p[1]); g.rotation.y = -room.an + Math.PI;   // faces into the room
    room.grp.add(g); set = { g, p, led }; }
  function near() { if (!set || W.PL.mode === 'fly') return false; return Math.hypot(W.PL.pos.x - set.p[0], W.PL.pos.z - set.p[1]) < 2.2; }
  function frame() { if (set) set.led.material.color.setHex(S.on ? 0xff7a2a : 0x331100); }
  return { mount, unmount, draw, near, frame, stop, play: id => play(CH.find(c => c.id === id)), state: () => ({ on: S.on, msg: note(), blocked: [...blockedHosts], wx: S.wx, playing: !audio.paused && audio.currentTime > 0, t: audio.currentTime, vol: S.vol }), CH };
};
