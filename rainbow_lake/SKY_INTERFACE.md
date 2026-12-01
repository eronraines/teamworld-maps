# Sky module interface (Rainbow Lake map) — `site/sky.js`

All sky, clouds, sun and moon light, fog/haze, rain and the live-weather reading live in **one file, `site/sky.js`**.
The rest of the site never touches sky internals. To swap skies, replace `site/sky.js` with another file that defines the same `window.Sky`.

## Loading order
1. `app.js` sets `window.THREE` (three.js r180, full namespace, plus `THREE.GLTFLoader`).
2. `app.js` loads `sky.js` with a `<script>` tag. `sky.js` must use `window.THREE` (do not bundle a second copy of three.js).
3. `sky.js` defines `window.Sky` (object below). Nothing runs until `Sky.init` is called.

## Coordinates and units
- World: x = metres east, y = metres above sea level, z = metres south of the centre of Rainbow Lake (35.14814 N, 89.99142 W). Ground near the lake is about 77–80 m.
- Directions returned by the sky are unit vectors in this world frame (y up).
- Weather values returned to the game are in US meteorology units: °F, knots, millibars, miles, inches per hour.

## Functions (all required unless marked optional)
```js
await Sky.init({ THREE, scene, renderer, camera, lat, lon, base, quality, query })
//   base: URL prefix of the site folder ('' normally); quality: { name:'low'|'medium'|'high', shadow:1024|2048|4096, shadowR:metres }
//   query: URLSearchParams of the page (e.g. ?mock=clear|cloudy|rain|fog, ?date=ISO)
//   The sky adds its own lights (sun with shadow map, sky light, moon, night glow) and rain to `scene`.
//   It must leave renderer.toneMapping at NoToneMapping if it tone-maps in its own render; otherwise it may set it.

Sky.update(dt, date, focus)   // every frame. dt seconds; date = JS Date of the world's "now"; focus = THREE.Vector3 (the player):
                              // move the sun's shadow box to focus, set sun/moon positions, exposure, rain, clouds drifting.
Sky.render(dt)                // every frame, after update: draw the whole frame (scene + sky + any post effects) to the screen.
Sky.resize(width, height)
Sky.setQuality(quality)       // same object shape as in init

Sky.getWeather()  -> {
  tempF, dewF,                // air temperature and dew point at 2 m, °F
  windKt, windDir, gustKt,    // wind at 10 m, knots; windDir = degrees the wind blows FROM (0 = north, 90 = east)
  pressMb,                    // sea-level pressure, mb
  stationPressMb,             // pressure at the ground at the lake (about 77 m up), mb
  cloudLayers,                // [{ amount: 'FEW'|'SCT'|'BKN'|'OVC'|'VV'|'CLR', baseFt }] lowest first (airport report style)
  cloudCover,                 // 0..1 total
  visibilityMi,
  precip,                     // inches per hour (0 when dry)
  precipType,                 // 'none'|'rain'|'drizzle'|'snow'|'thunder'
  text,                       // plain words, e.g. 'Mostly cloudy'
  source,                     // where the values came from, e.g. 'KMEM + Open-Meteo' or 'test state: rain'
  obsTime,                    // ISO time of the observation, or null
  airport                     // optional: { tempF, dewF, windKt, windDir, pressMb, time } as reported by KMEM (for "compare with the airport" missions)
}
Sky.getSun() -> {
  dir,                        // THREE.Vector3 unit, toward the sun (world frame)
  elevationDeg,
  day,                        // 0 night .. 1 day (smooth)
  sunColor,                   // THREE.Color: direct sunlight reaching the ground (same scale as the scene lights)
  skyColor,                   // THREE.Color: average sky light (for water and simple materials)
  moonDir                     // THREE.Vector3 unit
}
Sky.onWeather(callback)       // callback(Sky.getWeather()) each time new weather arrives (every 10 min, or at once for ?mock)

// optional
Sky.getHorizonTexture()       // THREE.Texture 64x1, colour of the horizon all round (u = atan2(z, x)/2π + 0.5); used to fade the map edge. Return null if not provided (the game then uses a plain haze colour from getSun().skyColor).
Sky.makeBackdrop()            // a THREE.Object3D drawing the sky only, for the lake's mirror pass (the game puts it on layer 1). Return null if not provided.
Sky.ready()                   // true once textures are loaded
Sky.getCloudInfo()            // { sat, model, sounding, placement, layers:[{kind:'cumulus humilis', cover:0.4, baseFt, topFt, from}] } — shown in the Weather app; return null if not provided
```

## What the game uses it for
- Instruments: temperature, dew point, wind, pressure, cloud cover, sun direction (sunlight meter, surface temperature).
- Water: sun direction and colours, wind speed and direction (ripples), precip (rain rings), cloud cover.
- Trees and grass: wind speed and direction (sway).
- Missions: weather values and `airport` (KMEM) values.
- Sound: wind and rain loudness.

## Rules for any sky
- Live weather must keep working if one service is down (keep last good values; `source` says which).
- Units on screen: °F, knots, mb, inches. No on-screen labels about the sky being a model.
