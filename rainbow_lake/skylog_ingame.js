/* Sky Log in the game. The same screens, steps and choices as the Sky Log phone app: two photos, the cloud tool's two best
   guesses, the student's own answer (species, variety, made by people or fire), a check screen, save.
   The cloud tool is not in this game. The photo the avatar takes of the game's sky (a JPEG of the rendered view) is sent to the
   Sky Log service (skylog_config.js: server and invite), which answers with its ranked cloud types.
   In-game entries are kept on this computer only and marked in-game. Nothing is uploaded to the class Sky Log.
   Shared module for every copy of the world: W gives W.capturePhoto, W.phoneAim, W.Sky, W.UI.
   SkylogInGame.mount(bodyElement, W) draws the app inside the phone. */
(function () {
  'use strict';
  const KEY = 'skylog_ingame_v1', TOKEN = 'skylog_ingame_token', DEVICE = 'skylog_ingame_device'
  const esc = t => String(t ?? '').replace(/[<&>"]/g, c => ({ '<': '&lt;', '&': '&amp;', '>': '&gt;', '"': '&quot;' })[c])

  // ---- the settings file sits next to this script
  const here = document.currentScript ? document.currentScript.src : location.href
  let cfgP = null
  function settings() {
    if (window.SKYLOG_GAME) return Promise.resolve(window.SKYLOG_GAME)
    if (!cfgP) cfgP = new Promise((ok, no) => { const e = document.createElement('script'); e.src = new URL('skylog_config.js', here).href; e.onload = () => window.SKYLOG_GAME ? ok(window.SKYLOG_GAME) : no(new Error('settings')); e.onerror = () => { cfgP = null; no(new Error('settings')) }; document.head.appendChild(e) })
    return cfgP
  }

  // ---- cloud types and names (WMO International Cloud Atlas), in plain words
  const CHOICES = ['Altocumulus', 'Altostratus', 'Cirrocumulus', 'Cirrostratus', 'Cirrus', 'Cumulonimbus', 'Cumulus', 'Nimbostratus', 'Stratocumulus', 'Stratus', 'Clear sky']
  const HELP = {
    Cirrus: 'High. White wisps, threads or hooks.',
    Cirrocumulus: 'High. Very small white flakes or ripples with no grey shading.',
    Cirrostratus: 'High. Thin, milky sheet; can make a halo round the Sun or Moon.',
    Altocumulus: 'Middle. White or grey rounded patches, often in rows; some shading.',
    Altostratus: 'Middle. Grey or bluish sheet; the Sun shows dimly, as through frosted glass.',
    Nimbostratus: 'Thick dark grey layer that hides the Sun, with rain or snow falling steadily.',
    Stratocumulus: 'Low. Big grey or white lumps or rolls, joined or with gaps.',
    Stratus: 'Low. Flat, even grey layer, like fog off the ground.',
    Cumulus: 'Low. Separate heaps with flat bases and bright, rounded tops.',
    Cumulonimbus: 'Huge towering storm cloud; the top can spread out like an anvil.',
    'Clear sky': 'No clouds in the picture.'
  }
  const WORD = {   // species, varieties and origins: what to look for
    fibratus: 'separate straight or slightly curved threads, no hooks', uncinus: 'threads ending in hooks or tufts, like commas',
    spissatus: 'patches thick enough to look grey against the Sun', castellanus: 'small towers rising from a common base, like battlements',
    floccus: 'small ragged tufts', stratiformis: 'spread out in a wide sheet or layer', lenticularis: 'smooth lens or almond shapes, often near hills',
    volutus: 'a single long roll, low and alone', nebulosus: 'a featureless veil with no detail', fractus: 'ragged, torn shreds',
    humilis: 'flat, only a little taller than wide', mediocris: 'moderately tall, with small bumps on top', congestus: 'tall and swelling, like cauliflower',
    calvus: 'top still puffy but starting to smooth out', capillatus: 'top turned fibrous, often an anvil',
    intortus: 'threads tangled and twisted', radiatus: 'bands that seem to meet at a point on the horizon', vertebratus: 'arranged like a fish skeleton',
    duplicatus: 'two or more layers at slightly different heights', undulatus: 'waves or ripples', lacunosus: 'regular round holes, like a net',
    translucidus: 'thin enough to show where the Sun or Moon is', perlucidus: 'clear gaps between the parts', opacus: 'thick enough to hide the Sun or Moon',
    homogenitus: 'made by people: aircraft trails, smokestacks, cooling towers', flammagenitus: 'made by the heat of a fire',
    homomutatus: 'an aircraft trail that has spread into a natural-looking cloud'
  }
  const SPECIES = { Cirrus: ['fibratus', 'uncinus', 'spissatus', 'castellanus', 'floccus'], Cirrocumulus: ['stratiformis', 'lenticularis', 'castellanus', 'floccus'],
    Cirrostratus: ['fibratus', 'nebulosus'], Altocumulus: ['stratiformis', 'lenticularis', 'castellanus', 'floccus', 'volutus'],
    Stratocumulus: ['stratiformis', 'lenticularis', 'castellanus', 'floccus', 'volutus'], Stratus: ['nebulosus', 'fractus'],
    Cumulus: ['humilis', 'mediocris', 'congestus', 'fractus'], Cumulonimbus: ['calvus', 'capillatus'] }
  const VARIETIES = { Cirrus: ['intortus', 'radiatus', 'vertebratus', 'duplicatus'], Cirrocumulus: ['undulatus', 'lacunosus'], Cirrostratus: ['duplicatus', 'undulatus'],
    Altocumulus: ['translucidus', 'perlucidus', 'opacus', 'duplicatus', 'undulatus', 'radiatus', 'lacunosus'], Altostratus: ['translucidus', 'opacus', 'duplicatus', 'undulatus', 'radiatus'],
    Stratocumulus: ['translucidus', 'perlucidus', 'opacus', 'duplicatus', 'undulatus', 'radiatus', 'lacunosus'], Stratus: ['opacus', 'translucidus', 'undulatus'], Cumulus: ['radiatus'] }
  const ORIGIN = [['homogenitus'], ['flammagenitus', ['Cumulus', 'Cumulonimbus', 'Stratocumulus', 'Altocumulus']], ['homomutatus', ['Cirrus', 'Cirrocumulus', 'Cirrostratus']]]
  const cap = s => s[0].toUpperCase() + s.slice(1)

  const STEPS = [
    { title: 'Photo 1: the cloud', take: 'Take photo 1: the cloud', tips: ['Aim at the one cloud you want to name and centre it.', 'Let the sky take up most of the frame; keep trees and roofs to the lower edge.', 'Stay at 1× with no zoom, no filter and no night mode.', 'Do not let the Sun into the frame.'] },
    { title: 'Photo 2: straight up', take: 'Take photo 2: straight up', tips: ['Lift the phone over your head and hold it level, screen down toward you, so the camera points straight at the sky above.', 'Stay at 1× with no zoom.', 'Do not let the Sun into the frame.'] }]
  // the cloud kinds the game's sky draws -> Sky Log types
  const KIND = { 'cumulus humilis': 'Cumulus', 'cumulus mediocris': 'Cumulus', 'cumulus congestus': 'Cumulus', cumulus: 'Cumulus', cumulonimbus: 'Cumulonimbus', stratus: 'Stratus', stratocumulus: 'Stratocumulus', altocumulus: 'Altocumulus', altostratus: 'Altostratus', nimbostratus: 'Nimbostratus', cirrus: 'Cirrus', cirrostratus: 'Cirrostratus', cirrocumulus: 'Cirrocumulus' }
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY) || '[]') } catch (e) { return [] } }
  const store = a => localStorage.setItem(KEY, JSON.stringify(a.slice(-60)))

  // ---- the cloud tool on the Sky Log service
  const UNREACHABLE = "The cloud tool can't be reached right now."
  class ToolError extends Error { constructor(msg, why) { super(msg); this.why = why } }
  function deviceId(c) {
    if (c.deviceId && String(c.deviceId).length >= 16) return String(c.deviceId)
    let d = localStorage.getItem(DEVICE)
    if (!d) { d = 'game-' + Array.from(crypto.getRandomValues(new Uint8Array(20)), b => b.toString(16).padStart(2, '0')).join(''); localStorage.setItem(DEVICE, d) }
    return d
  }
  async function send(c, path, opts) {
    const ac = new AbortController(), t = setTimeout(() => ac.abort(), c.timeoutMs || 25000)
    let r; try { r = await fetch(c.server + path, { ...opts, mode: 'cors', credentials: 'omit', cache: 'no-store', signal: ac.signal }) }
    catch (e) { throw new ToolError(UNREACHABLE, 'network') } finally { clearTimeout(t) }
    let j = {}; try { j = await r.json() } catch (e) {}
    return { status: r.status, ok: r.ok, j }
  }
  async function activate(c) {
    const r = await send(c, '/api/activate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ code: c.invite, device: deviceId(c) }) })
    if (r.ok && r.j.token) { localStorage.setItem(TOKEN, r.j.token); renewed = r.j.token; return r.j.token }
    console.warn('Sky Log activate', r.status, r.j.error || '')
    if (r.status === 429) throw new ToolError('The cloud tool is busy. Try again in a few minutes.', 'busy')
    throw new ToolError("The cloud tool isn't available in this game right now.", 'refused')
  }
  let renewed = null, pending = null
  function token(c) {   // one request at a time
    if (!pending) pending = getToken(c).finally(() => { pending = null })
    return pending
  }
  async function getToken(c) {   // a working token: the kept one (renewed once per visit), or a new one from the invite
    const t = localStorage.getItem(TOKEN)
    if (!t) return activate(c)
    if (renewed === t) return t
    const r = await send(c, '/api/session', { method: 'POST', headers: { Authorization: 'Bearer ' + t } })
    if (r.ok) { renewed = t; return t }
    if (r.status === 401) { localStorage.removeItem(TOKEN); return activate(c) }
    console.warn('Sky Log session', r.status, r.j.error || '')
    throw new ToolError(r.status === 403 ? "The cloud tool isn't available in this game right now." : UNREACHABLE, 'refused')
  }
  const jpeg = canvas => new Promise((ok, no) => canvas.toBlob(b => b ? ok(b) : no(new Error('photo')), 'image/jpeg', 0.92))
  async function classify(canvas) {
    const c = await settings().catch(() => { throw new ToolError(UNREACHABLE, 'settings') })
    const img = await jpeg(canvas)
    for (let attempt = 0; attempt < 2; attempt++) {
      const t = await token(c), fd = new FormData()
      fd.append('image', img, 'photo1.jpg'); fd.append('zoom', '1'); fd.append('cx', '0.5'); fd.append('cy', '0.5')
      const r = await send(c, '/api/classify', { method: 'POST', headers: { Authorization: 'Bearer ' + t }, body: fd })
      if (r.ok && Array.isArray(r.j.ranked)) return r.j
      if (r.status === 401 && attempt === 0) { localStorage.removeItem(TOKEN); renewed = null; continue }
      console.warn('Sky Log classify', r.status, r.j.error || '')
      throw new ToolError(r.status === 401 || r.status === 403 ? "The cloud tool isn't available in this game right now." : UNREACHABLE, 'refused')
    }
  }

  function mount(body, W) {
    const S = { step: 0, obs: null }
    settings().then(c => token(c)).catch(() => null)   // get ready at once (the first time this uses the map's invite)
    body.dataset.app = 'skylog'
    function home() { const L = load()
      body.innerHTML = `<div class="sl"><p><b>Sky Log</b> · photograph the sky, see the cloud tool's two guesses, and give your own answer.</p>
        <button class="pri" data-a="new">Take photos</button>
        <p class="small">In-game entries stay on this computer and are marked in-game. They are not sent to the class Sky Log.</p>
        <p><b>My in-game log</b> (${L.length})</p><ul class="sllog">${L.slice().reverse().slice(0, 8).map(r => `<li>${new Date(r.time).toLocaleString([], { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}: <b>${esc(r.type)}</b> (${r.decision === 'Agree' ? 'agreed with the tool' : 'tool: ' + esc(r.guess1 || '—')})${r.sky ? ' · sky drawn: ' + esc(r.sky) : ''}</li>`).join('') || '<li>No entries yet.</li>'}</ul></div>`
      body.querySelector('[data-a=new]').onclick = () => { S.obs = { inGame: true, time: new Date().toISOString() }; showStep(0) } }
    function showStep(i) { S.step = i; const st = STEPS[i]
      body.innerHTML = `<div class="sl"><h3>${st.title}</h3><ul>${st.tips.map(t => `<li>${esc(t)}</li>`).join('')}</ul><button class="pri" data-a="take">${st.take}</button> <button data-a="back">Back</button></div>`
      body.querySelector('[data-a=back]').onclick = home
      body.querySelector('[data-a=take]').onclick = () => i === 0 ? aimThenTake() : takeUp() }
    // photo 1: the phone is put away while she aims (first person); a frame shows what the camera sees
    function aimThenTake() { W.phoneAim({ title: 'Aim at the cloud, then press Take photo 1', button: 'Take photo 1', onTake: async () => { const p = await W.capturePhoto({ w: 900, h: 1200, fov: 66 }); S.obs.p1 = p; S.obs.dir1 = p.dir; W.UI.openPhone('skylog', true); showStep(1) }, onCancel: () => W.UI.openPhone('skylog', true) }) }
    async function takeUp() { const p = await W.capturePhoto({ w: 900, h: 1200, fov: 66, up: true }); S.obs.p2 = p; S.obs.r1 = undefined; result() }
    async function result() { const o = S.obs
      body.innerHTML = `<div class="sl"><h3>The cloud tool's guess</h3><div class="slpics"><img alt="Photo 1: the cloud" src="${o.p1.url}"><img alt="Photo 2: straight up" src="${o.p2.url}"></div>
        <p id="slg" role="status">Asking the cloud tool…</p><button id="slretry" hidden>Try again</button><div id="sltypes" class="sltypes"></div><button id="slelse" hidden>Neither is right: show other types</button>
        <div id="sldet"></div><p id="slname" class="small"></p><button class="pri" id="slnext" disabled>Next: check my answer</button></div>`
      const box = body.querySelector('#sltypes'), msg = body.querySelector('#slg'), retry = body.querySelector('#slretry')
      let r = o.r1 || null, fail = ''
      if (o.r1 === undefined) { try { r = await classify(o.p1.canvas) } catch (e) { fail = e instanceof ToolError ? e.message : UNREACHABLE; if (!(e instanceof ToolError)) console.warn('Sky Log', e) } o.r1 = r }
      if (!body.isConnected || S.obs !== o) return
      const c = window.SKYLOG_GAME || {}, ranked = r ? r.ranked.filter(x => CHOICES.includes(x.name)) : [], g = ranked.slice(0, 2)
      o.guess1 = g[0] ? g[0].name : ''; o.guess2 = g[1] ? g[1].name : ''; o.p1pct = g[0] ? Math.round(g[0].p * 100) : null; o.p2pct = g[1] ? Math.round(g[1].p * 100) : null
      msg.textContent = r ? (g[0].p < (c.unsureBelow ?? 0.3) ? 'The cloud tool has no clear favourite this time. Look carefully and decide for yourself.' : 'The tool\'s two best guesses are marked.') : (fail || UNREACHABLE) + ' You can still give your own answer.'
      retry.hidden = !!r; retry.onclick = () => { o.r1 = undefined; result() }
      let showAll = !r
      const draw = () => { const order = ranked.map(x => x.name).concat(CHOICES.filter(t => !ranked.some(x => x.name === t)))
        box.innerHTML = order.map(t => { const i = g.findIndex(x => x.name === t); if (!showAll && i < 0) return ''; const k = ranked.find(x => x.name === t)
          return `<button class="sltype${o.type === t ? ' on' : ''}" data-t="${esc(t)}" aria-pressed="${o.type === t}"><b>${esc(t)}</b>${i >= 0 ? `<span class="badge">Tool's ${i ? '2nd' : '1st'} guess · ${Math.round(g[i].p * 100)}%</span>` : k ? `<small>Tool: ${Math.round(k.p * 100)}%</small>` : ''}<small>${esc(HELP[t] || '')}</small></button>` }).join('')
        for (const b of box.querySelectorAll('[data-t]')) b.onclick = () => { o.type = b.dataset.t; const which = g[0] && g[0].name === o.type ? 'a1' : g[1] && g[1].name === o.type ? 'a2' : 'reject'; o.decision = which === 'reject' ? 'Disagree' : 'Agree'; o.pick = which; draw(); detail() }
        const el = body.querySelector('#slelse'); el.hidden = !r; el.textContent = showAll ? 'Show only the tool\'s guesses' : 'Neither is right: show other types'; el.onclick = () => { showAll = !showAll; draw() }
        body.querySelector('#slnext').disabled = !o.type }
      draw(); if (o.type) detail()
      body.querySelector('#slnext').onclick = confirm }
    function detail() { const o = S.obs, el = body.querySelector('#sldet'); o.sp = []; o.va = []; o.og = []
      if (!o.type || o.type === 'Clear sky') { el.innerHTML = ''; name(); return }
      const sp = SPECIES[o.type] || [], va = VARIETIES[o.type] || [], og = ORIGIN.filter(x => !x[1] || x[1].includes(o.type)).map(x => x[0])
      const chips = (list, key, multi) => `<div class="slchips" data-k="${key}" data-m="${multi ? 1 : 0}">${list.map(w => `<button data-v="${w}" aria-pressed="false"><i>${w}</i><small>${esc(WORD[w])}</small></button>`).join('')}</div>`
      el.innerHTML = (sp.length ? '<p><b>Species</b> (optional)</p>' + chips(sp, 'sp', false) : '') + (va.length ? '<p><b>Variety</b> (optional, more than one allowed)</p>' + chips(va, 'va', true) : '') + (og.length ? '<p><b>Made by people or fire?</b> (optional)</p>' + chips(og, 'og', false) : '')
      for (const grp of el.querySelectorAll('.slchips')) for (const b of grp.querySelectorAll('button')) b.onclick = () => { const on = b.getAttribute('aria-pressed') !== 'true'; if (grp.dataset.m !== '1') for (const x of grp.children) x.setAttribute('aria-pressed', 'false'); b.setAttribute('aria-pressed', on); o[grp.dataset.k] = [...grp.children].filter(x => x.getAttribute('aria-pressed') === 'true').map(x => x.dataset.v); name() }
      name() }
    const answerName = () => { const o = S.obs; return !o.type || o.type === 'Clear sky' ? (o.type || '') : [o.type, ...(o.sp || []), ...(o.va || []), ...(o.og || [])].join(' ') }
    function name() { const e = body.querySelector('#slname'); if (e) e.textContent = answerName() }
    function confirm() { const o = S.obs, parts = [[o.type, HELP[o.type]]].concat([...(o.sp || []), ...(o.va || []), ...(o.og || [])].map(t => [t, cap(WORD[t] || '')]))
      body.innerHTML = `<div class="sl"><h3>Check: ${esc(answerName())}</h3><img class="slone" alt="Your photo" src="${o.p1.url}"><ul>${parts.map(([n, m]) => `<li><b>${esc(n)}</b>${m ? ': ' + esc(m) : ''}</li>`).join('')}</ul><button class="pri" data-a="save">Save to my in-game log</button> <button data-a="back">Change my answer</button></div>`
      body.querySelector('[data-a=back]').onclick = result; body.querySelector('[data-a=save]').onclick = save }
    function save() { const o = S.obs, info = W.Sky && W.Sky.getCloudInfo ? W.Sky.getCloudInfo() : null, drawn = info && info.layers ? info.layers.map(l => l.kind) : []
      const types = [...new Set(drawn.map(k => KIND[String(k).toLowerCase()]).filter(Boolean))], skyType = types.length ? types : ['Clear sky']
      const rec = { inGame: true, entry_id: 'game-' + Date.now(), time: o.time, type: o.type, full_name: answerName(), decision: o.decision, pick: o.pick, guess1: o.guess1, guess2: o.guess2, p1: o.p1pct, p2: o.p2pct,
        tool: o.r1 ? 'answered' : 'not reached', aim_az: o.dir1 ? Math.round(o.dir1.az) : null, aim_el: o.dir1 ? Math.round(o.dir1.el) : null, sky: drawn.join(', ') || 'clear', where: 'Rainbow Lake (in the game)' }
      const L = load(); L.push(rec); store(L)
      const right = skyType.includes(o.type)
      body.innerHTML = `<div class="sl"><h3>Saved (in-game)</h3><p>${o.decision === 'Agree' ? `You and the tool said <b>${esc(o.type)}</b>.` : `You said <b>${esc(o.type)}</b>${o.guess1 ? '; the tool guessed ' + esc(o.guess1) : ''}.`}</p>
        <p>${right ? `<span class="right">Matches the sky.</span> The sky here is drawn as ${esc(drawn.join(', ') || 'clear')}.` : `The sky here is drawn as <b>${esc(drawn.join(', ') || 'clear')}</b> (${esc(skyType.join(', '))}). Look for: ${esc(skyType.map(t => HELP[t]).join(' '))}`}</p>
        ${info && info.placement ? `<p class="small">Cloud field: ${esc(info.placement)}.</p>` : ''}<button class="pri" data-a="home">Done</button></div>`
      body.querySelector('[data-a=home]').onclick = home
      if (W.onSkylogSaved) W.onSkylogSaved(rec, right) }
    home()
  }
  settings().catch(() => null)
  window.SkylogInGame = { mount, records: load, KEY }
})()
