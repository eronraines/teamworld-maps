/* Soaring birds: sounding from model levels, rising-air line, thermal top, cloud base, and the sounding chart. */
(function (root) {
  'use strict';
  const G = 9.80665, CP = 1004, RD = 287.04, LV = 2.501e6, EPS = 0.622, DRY = 0.0098;

  function es(T) { return 6.112 * Math.exp(17.67 * T / (T + 243.5)); } // hPa, T in C
  function rs(T, p) { const e = es(T); return EPS * e / Math.max(p - e, 1); }
  function moistLapse(T, p) { // K per m
    const Tk = T + 273.15, r = rs(T, p);
    return G * (1 + LV * r / (RD * Tk)) / (CP + LV * LV * r * EPS / (RD * Tk * Tk));
  }

  /* build({z0, T2, Td2, ps, blh, levels:[{p, z, T, Td, ws, wd}]}) -> sounding
     z0: ground height (m above sea level); level z: geopotential height (m above sea level) */
  function build(m) {
    const lv = m.levels.filter(l => isFinite(l.z) && isFinite(l.T) && l.z > m.z0 + 15 && (!m.ps || l.p < m.ps))
      .sort((a, b) => a.z - b.z);
    const env = [{ z: m.z0 + 2, T: m.T2, Td: m.Td2, p: m.ps || pAtFromLevels(m.z0 + 2, lv), ws: m.ws10, wd: m.wd10, zw: m.z0 + 10 }]
      .concat(lv.map(l => ({ z: l.z, T: l.T, Td: isFinite(l.Td) ? l.Td : NaN, p: l.p, ws: l.ws, wd: l.wd, zw: l.z })));
    const at = (z, k) => interp(env, z, k);
    const pAt = z => {
      for (let i = 0; i < env.length - 1; i++) if (z <= env[i + 1].z) {
        const a = env[i], b = env[i + 1], t = (z - a.z) / (b.z - a.z);
        return Math.exp(Math.log(a.p) + t * (Math.log(b.p) - Math.log(a.p)));
      }
      const a = env[env.length - 2], b = env[env.length - 1];
      return Math.exp(Math.log(b.p) + (z - b.z) * (Math.log(b.p) - Math.log(a.p)) / (b.z - a.z));
    };
    const zTopData = env[env.length - 1].z;
    const lclAGL = Math.max(0, 125 * (m.T2 - m.Td2));
    const path = []; let T = m.T2, z = m.z0 + 2, dryTop = null, cloudTop = null;
    const step = 20;
    while (z < zTopData) {
      path.push({ z, T });
      const agl = z - m.z0;
      const Te = at(z, 'T');
      if (agl > 30 && dryTop === null && (m.T2 - DRY * (z - m.z0 - 2)) < Te - 0.2) dryTop = agl;
      if (agl > lclAGL + 30 && cloudTop === null && T < Te) cloudTop = agl;
      T -= (agl < lclAGL ? DRY : moistLapse(T, pAt(z))) * step;
      z += step;
      if (dryTop !== null && cloudTop !== null) break;
      if (agl > 12000) break;
    }
    if (dryTop === null) dryTop = zTopData - m.z0;
    const cumulus = lclAGL < dryTop;
    const top = cumulus ? lclAGL : dryTop;
    const line = []; T = m.T2; z = m.z0 + 2;
    while (z < Math.min(zTopData, m.z0 + 7000)) {
      line.push({ zAGL: z - m.z0, T });
      const agl = z - m.z0; T -= (agl < lclAGL ? DRY : moistLapse(T, pAt(z))) * step; z += step;
    }
    function windAt(zAGL) {
      const zz = m.z0 + zAGL, pts = env.filter(e => isFinite(e.ws) && isFinite(e.wd)).map(e => {
        const r = e.wd * Math.PI / 180; return { z: e.zw, u: -e.ws * Math.sin(r), v: -e.ws * Math.cos(r) };
      });
      if (!pts.length) return null;
      const u = interp(pts, zz, 'u'), v = interp(pts, zz, 'v');
      const from = (Math.atan2(-u, -v) * 180 / Math.PI + 360) % 360;
      return { speed: Math.hypot(u, v), from };
    }
    return {
      z0: m.z0, lcl: lclAGL, dryTop, top, cumulus, cloudTop: cumulus ? cloudTop : null, blh: m.blh,
      env: env.map(e => ({ zAGL: e.z - m.z0, T: e.T, Td: e.Td })), line, windAt,
      tempAt: zAGL => at(m.z0 + zAGL, 'T'), risingAt: zAGL => interp(line.map(p => ({ z: p.zAGL, T: p.T })), zAGL, 'T')
    };
  }
  function pAtFromLevels(z, lv) { return lv.length ? lv[0].p * Math.exp(-(z - lv[0].z) / 8000) : 1000; }
  function interp(arr, z, k) {
    const a = arr.filter(e => isFinite(e[k]));
    if (!a.length) return NaN;
    if (z <= a[0].z) return a[0][k];
    for (let i = 0; i < a.length - 1; i++) if (z <= a[i + 1].z) {
      const t = (z - a[i].z) / (a[i + 1].z - a[i].z); return a[i][k] + t * (a[i + 1][k] - a[i][k]);
    }
    return a[a.length - 1][k];
  }

  // Open-Meteo hourly response -> model input at time t (linear in time between hours)
  const LEVELS = [1000, 975, 950, 925, 900, 875, 850, 800, 750, 700, 650, 600, 550, 500];
  function fromOpenMeteo(j, tMs) {
    const times = j.hourly.time.map(s => Date.parse(s + 'Z'));
    let i = 0; while (i < times.length - 2 && times[i + 1] <= tMs) i++;
    const f = Math.max(0, Math.min(1, (tMs - times[i]) / (times[i + 1] - times[i] || 1)));
    const g = k => { const a = j.hourly[k]; if (!a) return NaN; const x = a[i], y = a[i + 1]; return x == null ? y : y == null ? x : x + f * (y - x); };
    const gdir = k => { const a = j.hourly[k]; if (!a) return NaN; const x = a[i], y = a[i + 1]; if (x == null) return y; if (y == null) return x;
      let d = ((y - x + 540) % 360) - 180; return (x + f * d + 360) % 360; };
    const levels = LEVELS.map(p => ({ p, z: g(`geopotential_height_${p}hPa`), T: g(`temperature_${p}hPa`), Td: g(`dew_point_${p}hPa`),
      ws: g(`wind_speed_${p}hPa`), wd: gdir(`wind_direction_${p}hPa`) }));
    return { z0: j.elevation, T2: g('temperature_2m'), Td2: g('dew_point_2m'), ps: g('surface_pressure'), blh: g('boundary_layer_height'),
      ws10: g('wind_speed_10m'), wd10: gdir('wind_direction_10m'), levels, hourUsed: j.hourly.time[f < 0.5 ? i : i + 1] };
  }
  function openMeteoVars() {
    const v = ['temperature_2m', 'dew_point_2m', 'surface_pressure', 'boundary_layer_height', 'wind_speed_10m', 'wind_direction_10m'];
    for (const p of LEVELS) v.push(`temperature_${p}hPa`, `dew_point_${p}hPa`, `geopotential_height_${p}hPa`, `wind_speed_${p}hPa`, `wind_direction_${p}hPa`);
    return v.join(',');
  }
  // (The live app also has draw(svg, s, o) for the sounding chart: temperature (°C) vs height above ground (m),
  //  environment T and Td lines, rising-air line, uplift area shaded to the thermal top, thermal-top / cloud-base line,
  //  boundary-layer top, airport cloud base marker, and the bird's height with its error bar.)

  const api = { build, fromOpenMeteo, openMeteoVars, es, rs, moistLapse, LEVELS };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.SoarSounding = api;
})(typeof self !== 'undefined' ? self : this);
