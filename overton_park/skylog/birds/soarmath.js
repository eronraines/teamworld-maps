/* Soaring birds: geometry, distance, height, ground spot, uncertainty. Pure functions. */
(function (root) {
  'use strict';
  const D2R = Math.PI / 180, R2D = 180 / Math.PI, RE = 6371008.8;

  // W3C DeviceOrientation: device frame -> earth frame (x east, y north, z up), R = Rz(a) Rx(b) Ry(g)
  function rotMatrix(a, b, g) {
    a *= D2R; b *= D2R; g *= D2R;
    const cA = Math.cos(a), sA = Math.sin(a), cB = Math.cos(b), sB = Math.sin(b), cG = Math.cos(g), sG = Math.sin(g);
    return [
      [cA * cG - sA * sB * sG, -cB * sA, cG * sA * sB + cA * sG],
      [cG * sA + cA * sB * sG, cA * cB, sA * sG - cA * cG * sB],
      [-cB * sG, sB, cB * cG]
    ];
  }
  function mul(R, v) {
    return [R[0][0] * v[0] + R[0][1] * v[1] + R[0][2] * v[2],
            R[1][0] * v[0] + R[1][1] * v[1] + R[1][2] * v[2],
            R[2][0] * v[0] + R[2][1] * v[1] + R[2][2] * v[2]];
  }
  function norm(v) { const n = Math.hypot(v[0], v[1], v[2]); return [v[0] / n, v[1] / n, v[2] / n]; }

  // Ray through pixel (u,v) of an upright (portrait) frame W x H; f = focal length in pixels. Rear camera looks along -z.
  function pixelRay(u, v, W, H, f) { return norm([u - W / 2, -(v - H / 2), -f]); }

  // Earth-frame direction for a pixel given orientation {alpha,beta,gamma}
  function pixelDirection(o, u, v, W, H, f) {
    const w = norm(mul(rotMatrix(o.alpha || 0, o.beta || 0, o.gamma || 0), pixelRay(u, v, W, H, f)));
    let az = Math.atan2(w[0], w[1]) * R2D; if (az < 0) az += 360;
    return { az, el: Math.asin(Math.max(-1, Math.min(1, w[2]))) * R2D, vec: w };
  }

  function angleBetween(a, b) {
    const d = a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    return Math.acos(Math.max(-1, Math.min(1, d)));
  }

  // Angle (radians) between the rays to two pixels: the angle the wings span
  function pixelAngle(p1, p2, W, H, f) { return angleBetween(pixelRay(p1[0], p1[1], W, H, f), pixelRay(p2[0], p2[1], W, H, f)); }

  // Slant distance from known size and the angle it spans
  function distanceFromAngle(sizeM, angRad) { return (sizeM / 2) / Math.tan(angRad / 2); }

  // Calibration: object of length L (m) at distance d (m) spans Lpx pixels near the centre -> focal length in pixels
  function focalFromCalibration(Lpx, L, d) { return (Lpx / 2) / ((L / 2) / d); }

  function wrap360(x) { x %= 360; return x < 0 ? x + 360 : x; }
  function wrap180(x) { x = wrap360(x); return x > 180 ? x - 360 : x; }
  function circMean(degs) {
    let s = 0, c = 0; for (const d of degs) { s += Math.sin(d * D2R); c += Math.cos(d * D2R); }
    return wrap360(Math.atan2(s, c) * R2D);
  }

  function bearing(lat1, lon1, lat2, lon2) {
    const p1 = lat1 * D2R, p2 = lat2 * D2R, dl = (lon2 - lon1) * D2R;
    const y = Math.sin(dl) * Math.cos(p2), x = Math.cos(p1) * Math.sin(p2) - Math.sin(p1) * Math.cos(p2) * Math.cos(dl);
    return wrap360(Math.atan2(y, x) * R2D);
  }
  function haversine(lat1, lon1, lat2, lon2) {
    const p1 = lat1 * D2R, p2 = lat2 * D2R, dp = p2 - p1, dl = (lon2 - lon1) * D2R;
    const a = Math.sin(dp / 2) ** 2 + Math.cos(p1) * Math.cos(p2) * Math.sin(dl / 2) ** 2;
    return 2 * RE * Math.asin(Math.sqrt(a));
  }
  function destination(lat, lon, brg, dist) {
    const d = dist / RE, t = brg * D2R, p1 = lat * D2R, l1 = lon * D2R;
    const p2 = Math.asin(Math.sin(p1) * Math.cos(d) + Math.cos(p1) * Math.sin(d) * Math.cos(t));
    const l2 = l1 + Math.atan2(Math.sin(t) * Math.sin(d) * Math.cos(p1), Math.cos(d) - Math.sin(p1) * Math.sin(p2));
    return [p2 * R2D, ((l2 * R2D + 540) % 360) - 180];
  }

  /*
   Solve the bird's position.
   in: wingspan {m, lo, hi}, angRad (wing angle), spanPx, f (px), fRel (relative 1-sigma of f),
       el (deg), az (deg, true), azSd (deg, 1-sigma), elSd (deg), obs {lat, lon, acc}, eyeM
   out: slant distance, horizontal distance, height above observer's eye, ground spot, error bounds (about 95 %)
  */
  function solve(p) {
    const D = distanceFromAngle(p.wingspan.m, p.angRad);
    const e = p.el * D2R;
    const Hh = D * Math.cos(e);
    const up = D * Math.sin(e) + (Hh * Hh) / (2 * RE) * (1 - 0.13); // earth curvature less refraction (tiny)
    const spot = destination(p.obs.lat, p.obs.lon, p.az, Hh);
    const rW = (p.wingspan.hi - p.wingspan.lo) / 2 / p.wingspan.m;   // spread within the species
    const rPx = 1.5 / Math.max(p.spanPx, 1);                          // edge finding, about 1.5 px
    const rF = 2 * (p.fRel || 0.02);                                  // camera calibration
    const rD = Math.sqrt(rW * rW + rPx * rPx + rF * rF);
    const dE = 2 * (p.elSd || 0.7) * D2R;
    const dUp = Math.sqrt((Math.sin(e) * D * rD) ** 2 + (D * Math.cos(e) * dE) ** 2);
    const dAlong = Math.sqrt((Math.cos(e) * D * rD) ** 2 + (D * Math.sin(e) * dE) ** 2) + (p.obs.acc || 10);
    const dAcross = Hh * Math.tan(2 * (p.azSd || 5) * D2R) + (p.obs.acc || 10);
    return { slant: D, horiz: Hh, up, spot, relD: rD, dUp, dAlong, dAcross };
  }

  // Ellipse (lat,lon ring) around the ground spot: semi-axes along and across the line of sight
  function ellipse(spot, az, along, across, n) {
    n = n || 36; const ring = [];
    for (let i = 0; i <= n; i++) {
      const t = (i / n) * 2 * Math.PI, a = along * Math.cos(t), c = across * Math.sin(t);
      const r = Math.hypot(a, c), b = az + Math.atan2(c, a) * R2D;
      ring.push(destination(spot[0], spot[1], b, r));
    }
    return ring;
  }

  const api = { D2R, R2D, rotMatrix, mul, norm, pixelRay, pixelDirection, angleBetween, pixelAngle,
    distanceFromAngle, focalFromCalibration, wrap360, wrap180, circMean, bearing, haversine, destination, solve, ellipse };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.SoarMath = api;
})(typeof self !== 'undefined' ? self : this);
