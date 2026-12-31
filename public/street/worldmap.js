// Real Interactive Yandex Maps (EPSG:3395) + Satellite (ESRI) + Dark Vector (Carto) Navigator!
// Features:
// - Live 256px raster tiles from Yandex Maps (exact EPSG:3395 elliptical Mercator math, zero key, Russian street names!)
//   with instant toggle to Satellite (ESRI) or Dark Scheme (CartoDB) + automatic fallback if Yandex unreachable
// - Color-coded Minsk Metro Lines M1 (blue), M2 (red), M3 (green) connecting all 36 real stations
// - REAL OpenStreetMap Minsktrans bus/trolleybus/tram route polylines + live moving vehicles + authentic headway schedules!
// - Search, tabs (Всё / Транспорт / Москва / М1 / Минск / Метро / Беларусь), GPS route line, click-anywhere teleport!
;(() => {
  const { hypot, cos, sin, log, tan, exp, atan, pow, PI, max, min, floor } = Math
  const LAT0 = 53.90005, LON0 = 27.56148
  const KY = 111320.0, KX = 111320.0 * cos((53.9 * PI) / 180)
  const E_WGS = 0.0818191908426 // WGS84 eccentricity for Yandex EPSG:3395

  const worldToLL = (wx, wz) => [LAT0 - wz / KY, LON0 + wx / KX]
  const llToWorld = (lat, lon) => [(lon - LON0) * KX, -(lat - LAT0) * KY]

  // Exact Mercator projections (Yandex uses EPSG:3395; Carto/ESRI/OSM use EPSG:3857)
  function llToTileFrac(lat, lon, z, isYandex) {
    const n = pow(2, z)
    const x = ((lon + 180) / 360) * n
    const clLat = max(-85, min(85, lat))
    const r = (clLat * PI) / 180
    let y
    if (isYandex) {
      const ts = tan(PI / 4 - r / 2) / pow((1 - E_WGS * sin(r)) / (1 + E_WGS * sin(r)), E_WGS / 2)
      y = (0.5 + log(ts) / (2 * PI)) * n
    } else {
      y = ((1 - log(tan(r) + 1 / cos(r)) / PI) / 2) * n
    }
    return [x, y]
  }
  function tileFracToLL(tx, ty, z, isYandex) {
    const n = pow(2, z)
    const lon = (tx / n) * 360 - 180
    let lat
    if (isYandex) {
      const ts = exp((ty / n - 0.5) * 2 * PI)
      let phi = PI / 2 - 2 * atan(ts)
      for (let i = 0; i < 6; i++) {
        const s = E_WGS * sin(phi)
        phi = PI / 2 - 2 * atan(ts * pow((1 - s) / (1 + s), E_WGS / 2))
      }
      lat = (phi * 180) / PI
    } else {
      lat = (atan(Math.sinh(PI * (1 - (2 * ty) / n))) * 180) / PI
    }
    return [lat, lon]
  }

  const BELARUS_POIS = [
    { id: 'gates',    cat: 'minsk',   name: 'Ворота Минска и Вокзал',         sub: 'Минск · Привокзальная пл.',      x: -660,    z: 920,     a: 1.9 },
    { id: 'galileo',  cat: 'minsk',   name: 'ТРЦ Galileo и Автовокзал',       sub: 'Минск · ул. Бобруйская, 6',      x: -460,    z: 1088,    a: 0.31 },
    { id: 'galleria', cat: 'minsk',   name: 'Galleria Minsk и Royal Plaza',   sub: 'Минск · пр. Победителей 7А/9',   x: -745,    z: -870,    a: -0.6 },
    { id: 'stella',   cat: 'minsk',   name: 'Стела «Минск — город-герой»',    sub: 'Минск · Музей ВОВ, Машерова',    x: -1495,   z: -1755,   a: -0.6 },
    { id: 'okt',      cat: 'minsk',   name: 'Октябрьская площадь',            sub: 'Минск · пр. Независимости',      x: 18,      z: -222,    a: -0.72 },
    { id: 'pobedy',   cat: 'minsk',   name: 'Площадь Победы',                 sub: 'Минск · Обелиск и Вечный огонь', x: 760,     z: -850,    a: -0.75 },
    { id: 'rakov',    cat: 'minsk',   name: 'Раковский кирмаш / ЖК Гулливер', sub: 'Минск · м. Пушкинская',          x: -4560,   z: -820,    a: -1.65 },
    { id: 'lib',      cat: 'minsk',   name: 'Национальная библиотека',        sub: 'Минск · Алмаз знаний',           x: 5490,    z: -3290,   a: -0.7 },
    { id: 'mmir',     cat: 'minsk',   name: 'Минск-Мир · МФЦ и Авиа Молл',    sub: 'Минск · 5 зеркальных башен',     x: -920,    z: 3690,    a: 0.0 },
    { id: 'arena',    cat: 'minsk',   name: 'Минск-Арена',                    sub: 'Минск · пр. Победителей',        x: -5110,   z: -3960,   a: -0.5 },
    { id: 'msq',      cat: 'minsk',   name: 'Национальный аэропорт (MSQ)',    sub: 'Минск · Терминал и КДП',         x: 30760,   z: 2040,    a: 0.28 },
    { id: 'brest',    cat: 'belarus', name: 'Брестская крепость',             sub: 'Брест · 329 км от Минска',       x: -266420, z: 194800,  a: null },
    { id: 'grodno',   cat: 'belarus', name: 'Гродно',                         sub: 'Старый замок · Запад РБ',        x: -245680, z: 17663,   a: null },
    { id: 'vitebsk',  cat: 'belarus', name: 'Витебск',                        sub: 'Север РБ · рядом с границей РФ', x: 168085,  z: -147126, a: null },
    { id: 'mir',      cat: 'belarus', name: 'Мирский замок',                  sub: 'ЮНЕСКО · Гродненская обл.',      x: -72252,  z: 49441,   a: -0.58 },
    { id: 'nesvizh',  cat: 'belarus', name: 'Несвижский замок',               sub: 'ЮНЕСКО · Минская обл.',          x: -58066,  z: 74988,   a: 0.34 },
    { id: 'lida',     cat: 'belarus', name: 'Лидский замок',                  sub: 'Гродненская обл.',               x: -148092, z: -882,    a: -2.1 },
    { id: 'polotsk',  cat: 'belarus', name: 'Полоцк · София',                 sub: 'Древнейший город Беларуси',      x: 75490,   z: -177158, a: -1.4 },
    { id: 'kurgan',   cat: 'belarus', name: 'Курган Славы',                   sub: 'По дороге в аэропорт MSQ',       x: 22077,   z: -13211,  a: -0.8 },
    { id: 'khatyn',   cat: 'belarus', name: 'Хатынь',                         sub: 'Мемориальный комплекс',          x: 24806,   z: -48436,  a: -0.7 },
    // Major Minsk & Moscow Exact Streets / Avenues for instant 1:1 jump!
    { id: 'st_nezav', cat: 'minsk',   name: 'пр. Независимости (Центр)',      sub: 'Минск · Главная магистраль',     x: -260,    z: 80,      a: -0.72 },
    { id: 'st_pobed', cat: 'minsk',   name: 'пр. Победителей (Немига → Арена)',sub: 'Минск · Парадный проспект',     x: -1120,   z: -1340,   a: -2.42 },
    { id: 'st_pryt',  cat: 'minsk',   name: 'ул. Притыцкого (Пушкинская → КГ)',sub: 'Минск · Западная магистраль',   x: -5400,   z: -950,    a: 3.05 },
    { id: 'st_mash',  cat: 'minsk',   name: 'пр. Машерова',                   sub: 'Минск · От Красной до Стелы',    x: -420,    z: -1460,   a: -2.65 },
    { id: 'st_kirov', cat: 'minsk',   name: 'ул. Кирова (Вокзал → Стадион)',  sub: 'Минск · Исторический центр',     x: -490,    z: 740,     a: -0.68 },
    { id: 'st_bobr',  cat: 'minsk',   name: 'ул. Бобруйская (Вокзал / Galileo)',sub: 'Минск · Трамвай + Автовокзал', x: -610,    z: 1015,    a: 0.30 },
    { id: 'st_mkad',  cat: 'minsk',   name: 'МКАД Минск (М9)',                sub: 'Минск · Кольцевая трасса',       x: -8850,   z: -740,    a: -1.55 },
    { id: 'st_tver',  cat: 'moscow',  name: 'Тверская улица',                 sub: 'Москва · От Кремля к Белорусскому', x: 659340, z: -206920, a: -2.2 },
    { id: 'st_kutuz', cat: 'moscow',  name: 'Кутузовский проспект',           sub: 'Москва · Арка → Москва-Сити',    x: 654920,  z: -204760, a: 0.32 },
    { id: 'st_arbat', cat: 'moscow',  name: 'Новый Арбат',                    sub: 'Москва · Книжки → Кремль',       x: 658240,  z: -205620, a: 0.08 },
    { id: 'st_sadov', cat: 'moscow',  name: 'Садовое кольцо',                 sub: 'Москва · Кольцевая магистраль',  x: 657520,  z: -204460, a: 0.45 },
  ]

  // Ordered Minsk Metro Lines (real topology!)
  const METRO_LINES = [
    { id: 1, col: '#0066cc', seq: ['Малиновка','Петровщина','Михалово','Грушевка','Институт Культуры','Площадь Ленина','Октябрьская','Площадь Победы','Площадь Якуба Коласа','Академия наук','Парк Челюскинцев','Московская','Восток','Борисовский тракт','Уручье'] },
    { id: 2, col: '#d9202a', seq: ['Каменная Горка','Кунцевщина','Спортивная','Пушкинская','Молодёжная','Фрунзенская','Немига','Купаловская','Первомайская','Пролетарская','Тракторный завод','Партизанская','Автозаводская','Могилёвская'] },
    { id: 3, col: '#16a34a', seq: ['Слуцкий Гостинец','Неморшанский Сад','Аэродромная','Ковальская Слобода','Вокзальная','Площадь Франтишка Богушевича','Юбилейная площадь'] },
  ]
  const LINE2_RX = /Каменная|Кунцевщина|Спортивная|Пушкинская|Молодёжная|Фрунзенская|Немига|Купаловская|Первомайская|Пролетарская|Тракторный|Партизанская|Автозаводская|Могилёвская/
  const LINE3_RX = /Юбилейная|Богушевича|Вокзальная|Ковальская|Аэродромная|Неморшанский|Слуцкий/

  let _metroCache = null
  function getMetroPOIs() {
    if (_metroCache) return _metroCache
    const seen = new Map()
    for (const [x, z, a, name] of (Street.minsk?.entrances || [])) {
      const base = name.split('/')[0]
      if (seen.has(base)) continue
      const line = LINE3_RX.test(base) ? 3 : LINE2_RX.test(base) ? 2 : 1
      seen.set(base, { id: 'm_' + base, cat: 'metro', line, base, name: 'м. ' + base, sub: `Минское метро · Линия ${line}`, x, z, a })
    }
    return (_metroCache = [...seen.values()])
  }

  const tileCache = new Map()
  function tileUrl(style, z, x, y) {
    if (style === 'yandex') return `https://core-renderer-tiles.maps.yandex.net/tiles?l=map&x=${x}&y=${y}&z=${z}&lang=ru_RU`
    if (style === 'sat') return `https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${z}/${y}/${x}`
    return `https://a.basemaps.cartocdn.com/rastertiles/voyager/${z}/${x}/${y}.png`
  }
  function getTile(style, z, x, y) {
    const k = `${style}/${z}/${x}/${y}`
    if (tileCache.has(k)) return tileCache.get(k)
    const img = new Image()
    img.crossOrigin = 'anonymous'
    const entry = { img, ok: false, fail: false, ts: performance.now() }
    img.onload = () => { entry.ok = true; if (state.open) draw() }
    img.onerror = () => { entry.fail = true; if (state.open) draw() }
    img.src = tileUrl(style, z, x, y)
    if (style === 'yandex') {
      setTimeout(() => {
        if (!entry.ok) { entry.fail = true; if (state.open) draw() }
      }, 2400)
    }
    if (tileCache.size > 480) { const first = tileCache.keys().next().value; tileCache.delete(first) }
    tileCache.set(k, entry)
    return entry
  }

  const state = {
    open: false,
    cx: -700, cz: 400, // world center
    zoom: 12.6,        // slippy tile zoom (4..18)
    style: 'yandex',   // 'yandex' | 'sat' | 'carto'
    showTransit: true,
    selRoute: null,    // route id (e.g. 'bus:100:A')
    tab: 'all',
    query: '',
    route: null,
  }
  Street.gpsRoute = null

  let overlay = null, cv = null, ctx = null, listEl = null, footEl = null, raf = 0

  function allPOIs() {
    return [...(Street.russiaPOIs || []), ...BELARUS_POIS, ...getMetroPOIs()]
  }
  function playerWorld() {
    const g = window.__g
    if (!g?.P || !g?.C) return { x: 0, z: 0, a: 0 }
    return { x: g.P.x + (g.C.ox || 0), z: g.P.z + (g.C.oz || 0), a: g.P.a || 0 }
  }
  function sidePadPx() { return innerWidth > 760 ? 326 : 0 }

  function proj(wx, wz) {
    const isY = state.style === 'yandex'
    const [cLat, cLon] = worldToLL(state.cx, state.cz)
    const [lat, lon] = worldToLL(wx, wz)
    const zInt = Math.round(state.zoom)
    const scalePow = pow(2, state.zoom - zInt)
    const [cxT, cyT] = llToTileFrac(cLat, cLon, zInt, isY)
    const [pxT, pyT] = llToTileFrac(lat, lon, zInt, isY)
    const sx = sidePadPx() + (cv.width - sidePadPx()) * 0.5 + (pxT - cxT) * 256 * scalePow
    const sy = cv.height * 0.5 + (pyT - cyT) * 256 * scalePow
    return [sx, sy]
  }
  function screenToWorld(sx, sy) {
    const isY = state.style === 'yandex'
    const [cLat, cLon] = worldToLL(state.cx, state.cz)
    const zInt = Math.round(state.zoom)
    const scalePow = pow(2, state.zoom - zInt)
    const [cxT, cyT] = llToTileFrac(cLat, cLon, zInt, isY)
    const tx = cxT + (sx - (sidePadPx() + (cv.width - sidePadPx()) * 0.5)) / (256 * scalePow)
    const ty = cyT + (sy - cv.height * 0.5) / (256 * scalePow)
    const [lat, lon] = tileFracToLL(tx, ty, zInt, isY)
    return llToWorld(lat, lon)
  }

  function fitView(x0, z0, x1, z1, pad = 70) {
    state.cx = (x0 + x1) * 0.5
    state.cz = (z0 + z1) * 0.5
    const w = (cv?.width || innerWidth) - sidePadPx() - pad * 2
    const h = (cv?.height || innerHeight) - pad * 2
    const [la0, lo0] = worldToLL(x0, z0)
    const [la1, lo1] = worldToLL(x1, z1)
    const dLon = max(0.002, Math.abs(lo1 - lo0))
    const dLat = max(0.002, Math.abs(la1 - la0))
    const zx = Math.log2((w * 360) / (256 * dLon))
    const zy = Math.log2((h * 180) / (256 * dLat * 1.45))
    state.zoom = max(5, min(17.5, min(zx, zy)))
    draw()
  }

  function setRoute(poi) {
    state.route = poi ? { name: poi.name, x: poi.x, z: poi.z, cat: poi.cat } : null
    Street.gpsRoute = state.route
    renderList()
    draw()
    if (poi) {
      const pw = playerWorld()
      const km = (hypot(poi.x - pw.x, poi.z - pw.z) / 1000).toFixed(1)
      window.__g?.toast?.('GPS Маршрут', `${poi.name} · ${km} км`, 2.0)
    }
  }
  function travelTo(poi) {
    toggle(false)
    window.__g?.travel?.(poi.x, poi.z, { name: poi.name, a: poi.a ?? null, snap: poi.x < 395000 })
  }

  function regionLabel(wx) {
    if (wx > 642000) return '🇷🇺 Россия · Москва'
    if (wx > 500000) return '🇷🇺 Россия · Московская обл. (М1)'
    if (wx > 224000) return '🇷🇺 Россия · Смоленская обл. (М1)'
    if (wx > 218000) return '🛂 Граница РБ–РФ · Красная Горка'
    return '🇧🇾 Республика Беларусь'
  }

  function renderList() {
    if (!listEl) return
    const pw = playerWorld()
    const q = state.query.trim().toLowerCase()

    if (state.tab === 'transit') {
      const routes = (Street.transitRoutes || []).filter((r) => {
        if (!q) return true
        return r.num.toLowerCase().includes(q) || r.title.toLowerCase().includes(q) || r.mode.includes(q)
      })
      listEl.innerHTML = routes.map((r) => {
        const ico = r.mode === 'tram' ? '🚊' : r.mode === 'trolleybus' ? '🚎' : '🚌'
        const lbl = r.mode === 'tram' ? 'Трамвай' : r.mode === 'trolleybus' ? 'Троллейбус' : (r.vtype === 'e433' ? 'Электробус' : 'Автобус')
        const activeCls = state.selRoute === r.id ? 'active' : ''
        const sc = r.sched || { peak: 10, day: 14, eve: 18, first: '05:30', last: '00:00' }
        return `
          <div class="wm-item ${activeCls}" data-rid="${r.id}">
            <div class="wm-ico" style="font-size:13px;font-weight:900;background:${r.mode === 'tram' ? '#1e9aa8' : r.mode === 'trolleybus' ? '#1f8a52' : '#d4a612'};color:#fff;border-radius:8px;padding:3px 6px">${r.num}</div>
            <div class="wm-txt"><b>${lbl} №${r.num}</b><small>${r.title.slice(0, 34)}</small><small style="color:#00e8ff">Пик: ${sc.peak} мин · День: ${sc.day} · ${sc.first}–${sc.last}</small></div>
          </div>`
      }).join('') || '<div class="wm-empty">Нет маршрутов</div>'
      if (footEl) footEl.innerHTML = `<div class="wm-reg">🚌 Минсктранс · OSM + расписание</div><div>${state.selRoute ? 'Показан маршрут на Яндекс-карте' : 'Выберите маршрут, чтобы увидеть путь и график'}</div>`
      return
    }

    const items = allPOIs().filter((p) => {
      if (state.tab !== 'all' && p.cat !== state.tab) return false
      if (q && !(p.name.toLowerCase().includes(q) || (p.sub || '').toLowerCase().includes(q))) return false
      return true
    })

    // Live OSM Belarus exact street / address search via window.__g.find(query)!
    let streetHits = []
    if (q.length >= 2 && (state.tab === 'all' || state.tab === 'minsk' || state.tab === 'belarus') && window.__g?.find) {
      try {
        const res = window.__g.find(q) || []
        streetHits = res
          .filter((r) => r && r.n && Number.isFinite(r.x) && Number.isFinite(r.z))
          .slice(0, 14)
          .map((r, idx) => ({
            id: `osm_${idx}_${Math.round(r.x)}_${Math.round(r.z)}`,
            cat: 'street',
            name: r.n,
            sub: r.s || (r.w === 0 ? 'Улица · Беларусь OSM' : r.w === 1 ? 'Адрес · Беларусь OSM' : 'Беларусь · OSM'),
            x: r.x,
            z: r.z,
            a: null,
            _osm: r,
          }))
      } catch {}
    }
    state._streetHits = streetHits
    const combined = [...streetHits, ...items]

    listEl.innerHTML = combined.map((p) => {
      const distKm = hypot(p.x - pw.x, p.z - pw.z) / 1000
      const dStr = distKm < 1 ? `${Math.round(distKm * 1000)} м` : `${distKm.toFixed(distKm > 30 ? 0 : 1)} км`
      const badge = p.cat === 'street' ? '🛣' : p.cat === 'moscow' ? '🇷🇺' : p.cat === 'm1' ? '🛣' : p.cat === 'metro' ? 'Ⓜ' : p.cat === 'minsk' ? '🏙' : '🇧🇾'
      const isActive = state.route && state.route.name === p.name
      return `
        <div class="wm-item ${isActive ? 'active' : ''}" data-pid="${p.id}">
          <div class="wm-ico">${badge}</div>
          <div class="wm-txt"><b>${p.name}</b><small>${p.sub || ''} · <em>${dStr}</em></small></div>
          <div class="wm-btns">
            <button class="wm-rt" data-act="route" title="Проложить маршрут">📍</button>
            <button class="wm-go" data-act="go" title="Переместиться">⚡</button>
          </div>
        </div>`
    }).join('') || '<div class="wm-empty">Ничего не найдено</div>'

    if (footEl) {
      const rtHtml = state.route
        ? `<div><b>GPS:</b> ${state.route.name} (${(hypot(state.route.x - pw.x, state.route.z - pw.z) / 1000).toFixed(1)} км) <button id="wmClearRt">✕</button></div>`
        : `<div><b>Клик на карте:</b> телепорт · <b>Колесо:</b> масштаб</div>`
      footEl.innerHTML = `<div class="wm-reg">${regionLabel(pw.x)}</div>${rtHtml}`
      footEl.querySelector('#wmClearRt')?.addEventListener('click', () => setRoute(null))
    }
  }

  function ensureUI() {
    if (overlay) return overlay
    overlay = document.createElement('div')
    overlay.id = 'uWorldMap'
    overlay.innerHTML = `
      <canvas id="uWmCanvas"></canvas>
      <aside class="wm-side">
        <div class="wm-head">
          <div><h2>ПРОЕКТ СНГ · НАВИГАТОР</h2><small>БЕЛАРУСЬ — М1 — МОСКВА 1:1 · ЯНДЕКС + OSM</small></div>
          <button id="wmClose" class="u-back-btn">✕</button>
        </div>
        <div class="wm-search"><input id="wmSearch" placeholder="Улица, метро, маршрут, Москва..." spellcheck="false"></div>
        <div class="wm-tabs">
          <button data-tab="all" class="on">Всё</button>
          <button data-tab="transit">Транспорт</button>
          <button data-tab="metro">Метро</button>
          <button data-tab="minsk">Минск</button>
          <button data-tab="moscow">Москва</button>
          <button data-tab="m1">М1 / РФ</button>
          <button data-tab="belarus">Беларусь</button>
        </div>
        <div id="wmList" class="wm-list"></div>
        <div id="wmFoot" class="wm-foot"></div>
      </aside>
      <div class="wm-controls">
        <button data-layer="yandex" class="on">🗺 Яндекс</button>
        <button data-layer="sat">🛰 Спутник</button>
        <button data-layer="carto">🌐 Схема</button>
        <button id="wmToggleTr" class="on">🚌 Транспорт</button>
        <button id="wmFitMskBy">🏙 Минск</button>
        <button id="wmFitMsk">🏛 Москва</button>
        <button id="wmFitAll">🛣 М1</button>
        <button id="wmMe">⌖</button>
        <button id="wmZoomIn">+</button>
        <button id="wmZoomOut">−</button>
      </div>
    `
    document.body.appendChild(overlay)
    cv = overlay.querySelector('#uWmCanvas')
    ctx = cv.getContext('2d')
    listEl = overlay.querySelector('#wmList')
    footEl = overlay.querySelector('#wmFoot')

    overlay.querySelector('#wmClose').onclick = () => toggle(false)
    overlay.querySelector('#wmSearch').addEventListener('input', (e) => { state.query = e.target.value; renderList() })
    overlay.querySelectorAll('[data-layer]').forEach((b) => {
      b.onclick = () => {
        state.style = b.dataset.layer
        overlay.querySelectorAll('[data-layer]').forEach((x) => x.classList.toggle('on', x === b))
        draw()
      }
    })
    overlay.querySelector('#wmToggleTr').onclick = (e) => {
      state.showTransit = !state.showTransit
      e.currentTarget.classList.toggle('on', state.showTransit)
      draw()
    }
    overlay.querySelectorAll('[data-tab]').forEach((b) => {
      b.onclick = () => {
        state.tab = b.dataset.tab
        overlay.querySelectorAll('[data-tab]').forEach((x) => x.classList.toggle('on', x === b))
        renderList()
        if (state.tab === 'moscow') fitView(642000, -218000, 675000, -193000, 60)
        else if (state.tab === 'm1') fitView(-10000, -225000, 670000, 20000, 70)
        else if (state.tab === 'minsk' || state.tab === 'metro' || state.tab === 'transit') fitView(-8500, -5800, 8800, 6200, 60)
        else if (state.tab === 'belarus') fitView(-290000, -210000, 240000, 220000, 60)
      }
    })
    listEl.addEventListener('click', (e) => {
      const rRow = e.target.closest('[data-rid]')
      if (rRow) {
        const rid = rRow.dataset.rid
        state.selRoute = state.selRoute === rid ? null : rid
        state.showTransit = true
        overlay.querySelector('#wmToggleTr')?.classList.add('on')
        const rt = (Street.transitRoutes || []).find((x) => x.id === state.selRoute)
        if (rt?.pts?.length) {
          let x0 = 1e9, z0 = 1e9, x1 = -1e9, z1 = -1e9
          for (const [x, z] of rt.pts) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (z < z0) z0 = z; if (z > z1) z1 = z }
          fitView(x0, z0, x1, z1, 80)
        }
        renderList(); draw(); return
      }
      const row = e.target.closest('[data-pid]')
      if (!row) return
      const poi = (state._streetHits || []).find((p) => p.id === row.dataset.pid) || allPOIs().find((p) => p.id === row.dataset.pid)
      if (!poi) return
      if (e.target.closest('[data-act="route"]')) setRoute(poi)
      else if (e.target.closest('[data-act="go"]')) {
        if (poi._osm && window.__g?.goTo) { toggle(false); window.__g.goTo(poi._osm) }
        else travelTo(poi)
      }
      else {
        state.cx = poi.x; state.cz = poi.z
        state.zoom = poi.cat === 'street' ? 15.8 : poi.cat === 'metro' ? 15.2 : poi.cat === 'minsk' ? 14.5 : poi.cat === 'moscow' ? 13.5 : 10
        draw()
      }
    })

    overlay.querySelector('#wmFitAll').onclick = () => fitView(-20000, -225000, 680000, 35000, 60)
    overlay.querySelector('#wmFitMsk').onclick = () => fitView(642000, -218000, 675000, -193000, 60)
    overlay.querySelector('#wmFitMskBy').onclick = () => fitView(-8500, -5800, 8800, 6200, 60)
    overlay.querySelector('#wmMe').onclick = () => { const pw = playerWorld(); state.cx = pw.x; state.cz = pw.z; state.zoom = max(state.zoom, 14.5); draw() }
    overlay.querySelector('#wmZoomIn').onclick = () => { state.zoom = min(17.5, state.zoom + 0.8); draw() }
    overlay.querySelector('#wmZoomOut').onclick = () => { state.zoom = max(4.8, state.zoom - 0.8); draw() }

    let drag = null, moved = 0
    cv.addEventListener('pointerdown', (e) => { drag = [e.clientX, e.clientY]; moved = 0; cv.setPointerCapture(e.pointerId) })
    cv.addEventListener('pointermove', (e) => {
      if (!drag) return
      const dx = e.clientX - drag[0], dy = e.clientY - drag[1]
      moved += Math.abs(dx) + Math.abs(dy)
      const [wx0, wz0] = screenToWorld(cv.width * 0.5, cv.height * 0.5)
      const [wx1, wz1] = screenToWorld(cv.width * 0.5 - dx, cv.height * 0.5 - dy)
      state.cx += wx1 - wx0; state.cz += wz1 - wz0
      drag = [e.clientX, e.clientY]
      draw()
    })
    cv.addEventListener('pointerup', (e) => {
      if (moved < 6) {
        const rect = cv.getBoundingClientRect()
        const mx = e.clientX - rect.left, my = e.clientY - rect.top
        const hit = allPOIs().find((p) => { const [sx, sy] = proj(p.x, p.z); return hypot(sx - mx, sy - my) < 14 })
        if (hit) travelTo(hit)
        else {
          const [wx, wz] = screenToWorld(mx, my)
          toggle(false)
          window.__g?.travel?.(wx, wz, { name: wx > 640000 ? 'Москва' : 'Выбранная точка', snap: wx < 395000 })
        }
      }
      drag = null
    })
    cv.addEventListener('wheel', (e) => {
      e.preventDefault()
      state.zoom = max(4.8, min(17.5, state.zoom - e.deltaY * 0.0018))
      draw()
    }, { passive: false })

    return overlay
  }

  function draw() {
    if (!state.open || !cv || !ctx) return
    if (cv.width !== innerWidth || cv.height !== innerHeight) { cv.width = innerWidth; cv.height = innerHeight }
    const W = cv.width, H = cv.height
    ctx.fillStyle = state.style === 'sat' ? '#0b1420' : '#f2f0e8'
    ctx.fillRect(0, 0, W, H)

    // 1. REAL SLIPPY MAP TILES (Yandex Maps EPSG:3395 / ESRI Satellite / Carto Voyager!)
    const isY = state.style === 'yandex'
    const zInt = max(4, min(18, Math.round(state.zoom)))
    const scalePow = pow(2, state.zoom - zInt)
    const tileSz = 256 * scalePow
    const [cLat, cLon] = worldToLL(state.cx, state.cz)
    const [cxT, cyT] = llToTileFrac(cLat, cLon, zInt, isY)
    const padX = sidePadPx()
    const midX = padX + (W - padX) * 0.5, midY = H * 0.5
    const xMin = floor(cxT - (midX - padX) / tileSz) - 1
    const xMax = floor(cxT + (W - midX) / tileSz) + 1
    const yMin = floor(cyT - midY / tileSz) - 1
    const yMax = floor(cyT + (H - midY) / tileSz) + 1
    const maxTile = pow(2, zInt)

    for (let tx = xMin; tx <= xMax; tx++) {
      if (tx < 0 || tx >= maxTile) continue
      for (let ty = yMin; ty <= yMax; ty++) {
        if (ty < 0 || ty >= maxTile) continue
        const dx = midX + (tx - cxT) * tileSz
        const dy = midY + (ty - cyT) * tileSz
        const entry = getTile(state.style, zInt, tx, ty)
        if (entry.ok) ctx.drawImage(entry.img, dx, dy, tileSz + 0.6, tileSz + 0.6)
        else if (entry.fail && state.style === 'yandex') {
          const fb = getTile('carto', zInt, tx, ty)
          if (fb.ok) ctx.drawImage(fb.img, dx, dy, tileSz + 0.6, tileSz + 0.6)
        }
      }
    }

    // 2. Highlighted Real Minsktrans Bus/Trolley/Tram Route Polylines (when zooming into Minsk!)
    if (state.showTransit && state.zoom >= 10.5 && Street.transitRoutes) {
      ctx.lineCap = 'round'; ctx.lineJoin = 'round'
      for (const r of Street.transitRoutes) {
        const isSel = state.selRoute === r.id
        if (state.selRoute && !isSel) continue
        if (!isSel && r.id.endsWith(':B')) continue // keep overview crisp
        ctx.strokeStyle = isSel ? '#ff5800' : (r.mode === 'tram' ? 'rgba(20,165,180,0.65)' : r.mode === 'trolleybus' ? 'rgba(22,155,82,0.55)' : 'rgba(215,155,0,0.55)')
        ctx.lineWidth = isSel ? 5.5 : 2.2
        ctx.beginPath()
        r.pts.forEach(([x, z], i) => { const [sx, sy] = proj(x, z); i ? ctx.lineTo(sx, sy) : ctx.moveTo(sx, sy) })
        ctx.stroke()
        // Show real named stops along selected route!
        if (isSel && state.zoom >= 12) {
          for (const [stx, stz] of (r.stops || [])) {
            const [sx, sy] = proj(stx, stz)
            ctx.fillStyle = '#fff'; ctx.strokeStyle = '#ff5800'; ctx.lineWidth = 2
            ctx.beginPath(); ctx.arc(sx, sy, 4, 0, PI * 2); ctx.fill(); ctx.stroke()
          }
        }
      }
    }

    // 3. Real Color-Coded Minsk Metro Lines (М1 blue, М2 red, М3 green)!
    if (state.zoom >= 9.5) {
      const mMap = new Map(getMetroPOIs().map((m) => [m.base, m]))
      ctx.lineCap = 'round'; ctx.lineJoin = 'round'
      for (const ln of METRO_LINES) {
        ctx.strokeStyle = ln.col; ctx.lineWidth = max(2.8, min(6, (state.zoom - 8.5) * 0.9))
        ctx.beginPath()
        let ok = false
        for (const nm of ln.seq) {
          const st = mMap.get(nm); if (!st) continue
          const [sx, sy] = proj(st.x, st.z)
          ok ? ctx.lineTo(sx, sy) : ctx.moveTo(sx, sy)
          ok = true
        }
        ctx.stroke()
      }
    }

    // 4. Active GPS Route dashed neon line
    const pw = playerWorld()
    if (state.route) {
      const [px0, py0] = proj(pw.x, pw.z), [rx0, ry0] = proj(state.route.x, state.route.z)
      ctx.save()
      ctx.setLineDash([10, 8]); ctx.lineDashOffset = -(performance.now() * 0.04)
      ctx.strokeStyle = '#00a8ff'; ctx.lineWidth = 4.5
      ctx.beginPath(); ctx.moveTo(px0, py0); ctx.lineTo(rx0, ry0); ctx.stroke()
      ctx.restore()
    }

    // 5. Metro Station Dots & Key Landmark Pins
    const isLight = state.style === 'yandex' || state.style === 'carto'
    for (const p of allPOIs()) {
      if (p.cat === 'metro' && state.zoom < 10.6) continue
      const [sx, sy] = proj(p.x, p.z)
      if (sx < padX - 10 || sy < -10 || sx > W + 10 || sy > H + 10) continue
      if (p.cat === 'metro') {
        const col = p.line === 3 ? '#16a34a' : p.line === 2 ? '#d9202a' : '#0066cc'
        ctx.fillStyle = col; ctx.strokeStyle = '#fff'; ctx.lineWidth = 2
        ctx.beginPath(); ctx.arc(sx, sy, 5, 0, PI * 2); ctx.fill(); ctx.stroke()
        if (state.zoom >= 13.4) {
          ctx.font = '700 11px Manrope, sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'
          ctx.strokeStyle = isLight ? 'rgba(255,255,255,0.92)' : 'rgba(5,8,20,0.9)'; ctx.lineWidth = 3.5
          ctx.strokeText(p.base, sx + 8, sy); ctx.fillStyle = isLight ? '#18202c' : '#fff'; ctx.fillText(p.base, sx + 8, sy)
        }
      } else {
        const col = p.cat === 'moscow' ? '#ff6a00' : p.cat === 'm1' ? '#0099dd' : '#d9202a'
        ctx.fillStyle = col; ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.5
        ctx.beginPath(); ctx.arc(sx, sy, 6.5, 0, PI * 2); ctx.fill(); ctx.stroke()
      }
    }

    // 6. Live Moving Minsktrans Vehicles on the Map!
    if (state.showTransit && state.zoom >= 11.2 && Street.transitFleet) {
      for (const v of Street.transitFleet) {
        if (!v.x && !v.z) continue
        const ox = window.__g?.C?.ox || 0, oz = window.__g?.C?.oz || 0
        const [sx, sy] = proj(v.x + ox, v.z + oz)
        if (sx < padX || sx > W || sy < 0 || sy > H) continue
        const col = v.route.type === 'tram' ? '#169cb0' : v.route.type === 'bkm433' ? '#1a9e58' : '#e0a208'
        ctx.fillStyle = col; ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.5
        ctx.beginPath(); ctx.arc(sx, sy, 9, 0, PI * 2); ctx.fill(); ctx.stroke()
        ctx.fillStyle = '#fff'; ctx.font = '800 9px Manrope, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
        ctx.fillText(v.route.num, sx, sy + 0.5)
      }
    }

    // 7. Player Car Arrow
    const [ux, uy] = proj(pw.x, pw.z)
    ctx.save(); ctx.translate(ux, uy); ctx.rotate(pw.a)
    ctx.fillStyle = '#1877ff'; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3
    ctx.beginPath(); ctx.moveTo(14, 0); ctx.lineTo(-10, -9); ctx.lineTo(-5, 0); ctx.lineTo(-10, 9); ctx.closePath()
    ctx.fill(); ctx.stroke(); ctx.restore()

    // Attribution badge
    ctx.font = '600 10px Manrope, sans-serif'; ctx.textAlign = 'right'; ctx.textBaseline = 'bottom'
    ctx.fillStyle = isLight ? 'rgba(0,0,0,0.55)' : 'rgba(255,255,255,0.6)'
    ctx.fillText(state.style === 'yandex' ? '© Яндекс Карты · Маршруты © OSM' : state.style === 'sat' ? '© Esri Imagery · Маршруты © OSM' : '© Carto · © OpenStreetMap', W - 12, H - 8)

    if (state.open && (state.route || state.showTransit)) raf = requestAnimationFrame(draw)
  }

  // Keep Russia/Moscow minimap #mm clean using real OSM vectors (zero flicker!)
  Street.updateMapHud = () => {
    const mm = document.getElementById('mm')
    if (!mm) return
    const ctxM = mm.getContext('2d')
    if (!ctxM) return
    const pw = playerWorld()
    const w = mm.width, h = mm.height, cx = w * 0.5, cy = h * 0.5
    if (pw.x > 221000 && Street.moscowData) {
      const g = window.__g, sc = g?.S?.view === 2 ? 0.065 : 0.14, pyC = h * 0.62
      ctxM.save(); ctxM.setTransform(1, 0, 0, 1, 0, 0)
      ctxM.fillStyle = '#0a1428'; ctxM.fillRect(0, 0, w, h)
      ctxM.beginPath(); ctxM.arc(cx, cy, cx - 2, 0, PI * 2); ctxM.clip()
      const ca = cos(-pw.a - PI / 2), sa = sin(-pw.a - PI / 2)
      const pt = (x, z) => [cx + ((x - pw.x) * ca - (z - pw.z) * sa) * sc, pyC + ((x - pw.x) * sa + (z - pw.z) * ca) * sc]
      const stroke = (segs, col, lw) => {
        ctxM.strokeStyle = col; ctxM.lineWidth = lw; ctxM.beginPath()
        for (const seg of segs) {
          const pts = Array.isArray(seg[0]) ? seg : seg[2]
          if (!pts) continue
          let st = false
          for (const p0 of pts) {
            if (Math.abs(p0[0] - pw.x) > 8500 || Math.abs(p0[1] - pw.z) > 8500) { st = false; continue }
            const [sx, sy] = pt(p0[0], p0[1]); st ? ctxM.lineTo(sx, sy) : (ctxM.moveTo(sx, sy), st = true)
          }
        }
        ctxM.stroke()
      }
      if (Street.moscowData.river) stroke(Street.moscowData.river, '#1c6ab8', 15)
      if (Street.moscowData.mscRoads) stroke(Street.moscowData.mscRoads, '#6283b8', 7)
      if (Street.moscowData.m1) stroke(Street.moscowData.m1, '#00d8ff', 8)
      ctxM.fillStyle = '#3a7bff'; ctxM.strokeStyle = '#fff'; ctxM.lineWidth = 5
      ctxM.beginPath(); ctxM.moveTo(cx, pyC - 22); ctxM.lineTo(cx + 16, pyC + 16); ctxM.lineTo(cx, pyC + 7); ctxM.lineTo(cx - 16, pyC + 16); ctxM.closePath()
      ctxM.stroke(); ctxM.fill(); ctxM.restore()
    }
    if (state.route) {
      const ang = Math.atan2(state.route.z - pw.z, state.route.x - pw.x) - pw.a - PI / 2
      const r = w * 0.455
      ctxM.save(); ctxM.setTransform(1, 0, 0, 1, 0, 0)
      ctxM.fillStyle = '#a2ff00'; ctxM.strokeStyle = '#050814'; ctxM.lineWidth = 4
      ctxM.beginPath(); ctxM.arc(cx + cos(ang) * r, cy + sin(ang) * r, 11, 0, PI * 2); ctxM.fill(); ctxM.stroke()
      ctxM.restore()
    }
  }

  function toggle(force) {
    ensureUI()
    const next = typeof force === 'boolean' ? force : !state.open
    state.open = next
    overlay.classList.toggle('open', next)
    if (window.__g?.S) window.__g.S.map = next
    if (next) {
      const pw = playerWorld()
      if (pw.x > 630000) fitView(642000, -218000, 675000, -193000, 60)
      else if (pw.x < 30000) fitView(-8500, -5800, 8800, 6200, 60)
      else fitView(-10000, -225000, 675000, 35000, 60)
      renderList(); draw()
    } else cancelAnimationFrame(raf)
  }

  Street.worldMap = { toggle, setRoute, travelTo, fitView, state }
  addEventListener('keydown', (e) => {
    if (['INPUT', 'SELECT', 'TEXTAREA'].includes(e.target.tagName)) return
    if (e.code === 'KeyM' && window.__g?.S?.mode === 'play') { e.preventDefault(); e.stopImmediatePropagation(); toggle() }
    else if (e.code === 'Escape' && state.open) { e.preventDefault(); e.stopImmediatePropagation(); toggle(false) }
  }, true)
})()
