// Photo 8 Dark Vector Full-Screen Map — «PROJECT BELARUS /// КАРТА» (Беларусь 1:1 · М1 · Смоленск · Москва)
// Native zero-latency local OSM vector engine (Px / Bx) + matching dark-emerald/navy cartography, glowing yellow M1 route,
// top filter bar (Все | Гонки | Гаражи | АЗС | Сервис | Метро | Транспорт), floating bottom-left Route Card, instant search & teleport!
;(() => {
  const { hypot, cos, sin, PI, max, min } = Math
  const getMapTheme = () => Street.styles?.getMapTheme?.() || {
    bg: '#070d1f', tileBg: '#0b1530', mmBg: '#10151d', park: '#12241f', water: '#1c4d8c', bld: '#1b2a50',
    roads: ['#2b3d68', '#5f74a8', '#9fb2dd', '#d5def5', '#ffffff'],
    m1: '#e5b84b', m1Glow: 'rgba(217, 178, 76, 0.35)', river: '#1b65a8',
    cityLbl: '#ffffff', distLbl: '#ffdf9a', streetLbl: '#e8f3ff', labelStroke: '#081118',
    arrowFill: '#f8fafc', arrowStroke: '#090c12',
  }

  const BELARUS_POIS = [
    // ===== МИНСК · ГЛАВНЫЕ МЕСТА, ГАРАЖИ И ГОНКИ =====
    { id: 'minsk',    cat: 'garage',  region: 'minsk',   place: true, name: 'Ворота Минска · Привокзальная',  sub: 'Минск · Главный гараж и центр',  x: -660,    z: 920,     a: 1.9 },
    { id: 'galileo',  cat: 'place',   region: 'minsk',   place: true, name: 'ТРЦ Galileo и Автовокзал',       sub: 'Минск · ул. Бобруйская, 6',      x: -460,    z: 1088,    a: 0.31 },
    { id: 'redch',    cat: 'place',   region: 'minsk',   place: true, name: 'Красный костёл · пл. Независимости', sub: 'Минск · Костёл св. Симеона и Елены', x: -835, z: 320, look: [-914, 395], a: -0.7 },
    { id: 'okt',      cat: 'place',   region: 'minsk',   place: true, name: 'Октябрьская · Дворец Республики',sub: 'Минск · пр. Независимости',      x: 18,      z: -222,    look: [4, -358], a: -0.72 },
    { id: 'upper',    cat: 'place',   region: 'minsk',   place: true, name: 'Верхний город и Ратуша',         sub: 'Минск · Исторический центр',     x: -220,    z: -420,    a: -0.5 },
    { id: 'trinity',  cat: 'place',   region: 'minsk',   place: true, name: 'Немига и Троицкое предместье',   sub: 'Минск · Набережная Свислочи',    x: -650,    z: -720,    a: -0.45 },
    { id: 'galleria', cat: 'race',    region: 'minsk',   place: true, name: 'Galleria Minsk · пр. Победителей', sub: 'Минск · Спринт до Минск-Арены', x: -755,  z: -865,    a: -0.55 },
    { id: 'pobedy',   cat: 'place',   region: 'minsk',   place: true, name: 'Площадь Победы · Обелиск',       sub: 'Минск · Вечный огонь',           x: 785,     z: -875,    a: -0.75 },
    { id: 'stella',   cat: 'place',   region: 'minsk',   place: true, name: 'Стела «Минск — город-герой»',    sub: 'Минск · Музей ВОВ, Машерова',    x: -1495,   z: -1755,   a: -0.6 },
    { id: 'komarov',  cat: 'place',   region: 'minsk',   place: true, name: 'Комаровский рынок',              sub: 'Минск · ул. Веры Хоружей',       x: 997,     z: -2206,   a: null },
    { id: 'zamok',    cat: 'service', region: 'minsk',   place: true, name: 'ТРЦ Замок · Корона',             sub: 'Минск · пр. Победителей, 65',    x: -2808,   z: -2855,   a: -2.45 },
    { id: 'flagsq',   cat: 'place',   region: 'minsk',   place: true, name: 'Дворец Независимости и пл. Флага', sub: 'Минск · Орловская × Победителей', x: -2795, z: -3195,   a: 0.66 },
    { id: 'botan',    cat: 'place',   region: 'minsk',   place: true, name: 'Центральный ботанический сад',   sub: 'Минск · Парк Челюскинцев',       x: 2950,    z: -1800,   a: null },
    { id: 'lib',      cat: 'garage',  region: 'minsk',   place: true, name: 'Национальная библиотека',        sub: 'Минск · Алмаз знаний, Восток',   x: 5490,    z: -3290,   a: -0.7 },
    { id: 'mmir',     cat: 'garage',  region: 'minsk',   place: true, name: 'Минск-Мир · МФЦ и Авиа Молл',    sub: 'Минск · 5 зеркальных башен',     x: -920,    z: 3690,    a: 0.0 },
    { id: 'arena',    cat: 'race',    region: 'minsk',   place: true, name: 'Минск-Арена · Велодром',         sub: 'Минск · пр. Победителей, 111',   x: -5110,   z: -3960,   a: -0.5 },
    { id: 'rakov',    cat: 'service', region: 'minsk',   place: true, name: 'Пушкинская · Раковский Кирмаш',  sub: 'Минск · ул. Притыцкого',         x: -4560,   z: -940,    a: -1.65 },
    { id: 'aurora',   cat: 'service', region: 'minsk',   place: false,name: 'Кинотеатр Аврора',               sub: 'Пушкинская · Притыцкого, 23',    x: -4514,   z: -961,    look: [-4514, -961], road: [-4522, -1049] },
    { id: 'gulliver', cat: 'service', region: 'minsk',   place: false,name: 'ЖК Гулливер',                    sub: 'Стройка · Притыцкого',           x: -4745,   z: -912,    look: [-4745, -912], road: [-4716, -1030] },
    { id: 'msq',      cat: 'race',    region: 'minsk',   place: true, name: 'Национальный аэропорт Минск (MSQ)', sub: 'Минск · Драг-прямая М2',      x: 30760,   z: 2040,    a: 0.28 },
    { id: 'mkad',     cat: 'race',    region: 'minsk',   place: false,name: 'МКАД Минск (М9) · Кольцо',       sub: 'Кольцевой заезд 56 км',          x: -8850,   z: -740,    a: -1.55 },

    // ===== ВИТЕБСК · ГЛАВНЫЕ МЕСТА =====
    { id: 'vit_amf',  cat: 'place',   region: 'vitebsk', place: true, name: 'Летний амфитеатр',               sub: 'Витебск · Славянский базар',     x: 168283,  z: -146973, a: null },
    { id: 'vit_usp',  cat: 'place',   region: 'vitebsk', place: true, name: 'Успенский собор',                sub: 'Витебск · Успенская горка',      x: 167815,  z: -147450, a: null },
    { id: 'vit_rat',  cat: 'place',   region: 'vitebsk', place: true, name: 'Витебская ратуша (XVIII в.)',    sub: 'Витебск · Исторический центр',   x: 168005,  z: -147403, a: null },
    { id: 'vitebsk',  cat: 'race',    region: 'vitebsk', place: true, name: 'Витебск · Центр и Западная Двина', sub: 'Витебск · Север РБ',           x: 168085,  z: -147126, a: null },

    // ===== ГРОДНО · ГЛАВНЫЕ МЕСТА =====
    { id: 'grd_old',  cat: 'place',   region: 'grodno',  place: true, name: 'Старый замок (Гродно)',          sub: 'Гродно · Замковая гора, Неман',  x: -246455, z: 18323,   a: null },
    { id: 'grd_new',  cat: 'place',   region: 'grodno',  place: true, name: 'Новый замок (Гродно)',           sub: 'Гродно · Королевский дворец',    x: -246316, z: 18438,   a: null },
    { id: 'grd_kol',  cat: 'place',   region: 'grodno',  place: true, name: 'Коложская церковь (XII в.)',     sub: 'Гродно · Борисоглебская наб.',   x: -246733, z: 18168,   a: null },
    { id: 'grodno',   cat: 'gas',     region: 'grodno',  place: true, name: 'Гродно · Советская пл. и Фарный',sub: 'Гродно · Исторический центр',    x: -245879, z: 17797,   a: null },

    // ===== БЕЛАРУСЬ · РЕГИОНЫ И ЗАМКИ =====
    { id: 'brest',    cat: 'place',   region: 'belarus', place: true, name: 'Брестская крепость-герой',       sub: 'Брест · Мемориальный комплекс',  x: -267094, z: 194629,  a: null },
    { id: 'brest_c',  cat: 'garage',  region: 'belarus', place: true, name: 'Брест · ул. Советская',          sub: 'Брест · Пешеходный центр',       x: -265058, z: 193992,  a: null },
    { id: 'gomel',    cat: 'place',   region: 'belarus', place: true, name: 'Дворец Румянцевых-Паскевичей',   sub: 'Гомель · Парк на берегу Сожа',   x: 234536,  z: 158902,  a: null },
    { id: 'mogilev',  cat: 'place',   region: 'belarus', place: true, name: 'Могилёвская ратуша · пл. Славы', sub: 'Могилёв · Центр на Днепре',      x: 181714,  z: -2945,   a: null },
    { id: 'mir',      cat: 'place',   region: 'belarus', place: true, name: 'Мирский замок (ЮНЕСКО)',         sub: 'Мир · Замковый комплекс XVI в.', x: -72201,  z: 49432,   a: null },
    { id: 'nesvizh',  cat: 'place',   region: 'belarus', place: true, name: 'Несвижский замок (ЮНЕСКО)',      sub: 'Несвиж · Резиденция Радзивиллов',x: -57837,  z: 75016,   a: null },
    { id: 'polotsk',  cat: 'place',   region: 'belarus', place: true, name: 'Софийский собор (Полоцк)',       sub: 'Полоцк · Древнейший город РБ',   x: 75504,   z: -177232, a: null },
    { id: 'khatyn',   cat: 'place',   region: 'belarus', place: true, name: 'Мемориал «Хатынь»',              sub: 'Минская обл. · Трасса М3',       x: 24571,   z: -48301,  a: null },
    { id: 'kurgan',   cat: 'place',   region: 'belarus', place: true, name: 'Курган Славы',                   sub: 'Трасса М2 · 21 км от Минска',    x: 22002,   z: -13291,  a: null },
    { id: 'pushcha',  cat: 'place',   region: 'belarus', place: true, name: 'Беловежская пуща',               sub: 'Каменюки · Заповедный лес',      x: -254230, z: 141494,  a: null },
    { id: 'braslav',  cat: 'place',   region: 'belarus', place: true, name: 'Браславские озёра',              sub: 'Витебская обл. · Северный край', x: -33290,  z: -193765, a: null },
    { id: 'lida',     cat: 'place',   region: 'belarus', place: true, name: 'Лидский замок (XIV в.)',         sub: 'Лида · Гродненская область',     x: -148198, z: -1430,   a: null },
    { id: 'borisov',  cat: 'service', region: 'belarus', place: false,name: 'Борисов · Трасса М1',            sub: 'Сервис · 75 км от Минска',       x: 61843,   z: -36491,  a: -0.35 },
    { id: 'orsha',    cat: 'gas',     region: 'belarus', place: false,name: 'Орша · АЗС Белоруснефть',        sub: 'АЗС · 205 км от Минска',         x: 185321,  z: -71769,  a: -0.30 },
    { id: 'smol_azs', cat: 'gas',     region: 'russia',  place: false,name: 'Смоленск · АЗС Роснефть / Лукойл', sub: 'АЗС · М1 380 км',             x: 292500,  z: -98500,  a: -0.25 },
    { id: 'vyaz_azs', cat: 'gas',     region: 'russia',  place: false,name: 'Вязьма · АЗС Лукойл',            sub: 'АЗС · М1 218 км до Москвы',      x: 443200,  z: -145800, a: -0.25 },
    { id: 'moz_azs',  cat: 'gas',     region: 'russia',  place: false,name: 'Можайск · АЗС Газпромнефть',     sub: 'АЗС · М1 102 км до Москвы',      x: 554200,  z: -178200, a: -0.25 },
    { id: 'border',   cat: 'gas',     region: 'russia',  place: true, name: 'Граница РБ–РФ · Красная Горка',  sub: 'КПП и АЗС · Трасса М1',          x: 223620,  z: -86905,  a: -0.25 },

    // ===== РОССИЯ И МОСКВА · КЛЮЧЕВЫЕ МЕСТА =====
    { id: 'smolensk', cat: 'place',   region: 'russia',  place: true, name: 'Смоленский кремль · Успенский',  sub: 'Смоленск · Трасса М1',           x: 294083,  z: -98085,  a: -0.3 },
    { id: 'vyazma',   cat: 'service', region: 'russia',  place: true, name: 'Вязьма · Трасса М1',             sub: 'Россия · 465 км от Минска',      x: 441646,  z: -145627, a: -0.3 },
    { id: 'moscow',   cat: 'place',   region: 'moscow',  place: true, name: 'Московский Кремль и Красная пл.',sub: 'Москва · Финиш М1 · 715 км',     x: 659776,  z: -206028, a: -1.1 },
    { id: 'mcity',    cat: 'garage',  region: 'moscow',  place: true, name: 'Москва-Сити (ММДЦ)',             sub: 'Москва · Башни Федерация и Око', x: 654286,  z: -205539, a: 0.35 },
  ]

  const METRO_LINES = [
    { id: 1, col: '#1c8cff', seq: ['Малиновка','Петровщина','Михалово','Грушевка','Институт Культуры','Площадь Ленина','Октябрьская','Площадь Победы','Площадь Якуба Коласа','Академия наук','Парк Челюскинцев','Московская','Восток','Борисовский тракт','Уручье'] },
    { id: 2, col: '#ff3444', seq: ['Каменная Горка','Кунцевщина','Спортивная','Пушкинская','Молодёжная','Фрунзенская','Немига','Купаловская','Первомайская','Пролетарская','Тракторный завод','Партизанская','Автозаводская','Могилёвская'] },
    { id: 3, col: '#22d368', seq: ['Слуцкий Гостинец','Неморшанский Сад','Аэродромная','Ковальская Слобода','Вокзальная','Площадь Франтишка Богушевича','Юбилейная площадь'] },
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

    // Smooth M1 Highway Showcase Spine (Minsk -> Borisov -> Orsha -> Smolensk -> Vyazma -> Moscow)
  const M1_CORRIDOR = [
    [-660, 920], [28000, -14500], [64200, -36100], [126000, -52000], [185800, -68400],
    [223620, -86905], [294083, -98085], [368000, -122000], [441646, -145627], [555397, -178133], [659776, -206028],
  ]

  // Major Belarusian Railway (БЧ) & Minsk-Moscow (РЖД / Ласточка) Corridors for M-map
  const RAIL_CORRIDORS = [
    { name: 'Ласточка МСК', col: '#ef4444', pts: [[-674, 1052], [1838, 1174], [61360, -35895], [185586, -68234], [293940, -99737], [443025, -145712], [657226, -208875]] },
    { name: 'ЭПр Брест→PL', col: '#38bdf8', pts: [[-674, 1052], [-1553, 1764], [-56000, 62000], [-145000, 128000], [-254485, 200448], [-275000, 198000]] },
    { name: 'ЭПр Гродно→LT', col: '#38bdf8', pts: [[-674, 1052], [-48000, -28000], [-145000, 2000], [-243401, 23739], [-264000, 12000]] },
    { name: 'ЭПм Гомель', col: '#e11d48', pts: [[-674, 1052], [58000, 38000], [115000, 82000], [224953, 163535], [255000, 178000]] },
    { name: 'БЧ Витебск→СПб', col: '#f97316', pts: [[185586, -68234], [178000, -108000], [172173, -144210], [166000, -182000]] },
    { name: 'БЧ Могилёв', col: '#f97316', pts: [[185586, -68234], [183500, -34000], [181966, -2499]] },
  ]

  const state = {
    open: false,
    cx: 245000,
    cz: -72000,
    scale: 0.00145,
    filter: 'all', // all | place | race | garage | gas | service | metro | transit
    placeRegion: 'all', // all | minsk | vitebsk | grodno | belarus | moscow | russia
    placesOpen: false,
    showMetro: true,
    showTransit: true,
    selRoute: null,
    query: '',
    route: null, // selected target point for instant Teleport (NO GPS routing!)
    _hits: [],
  }
  Street.gpsRoute = null

  let overlay = null, cv = null, ctx = null, resEl = null, placesListEl = null, raf = 0
  let bgReady = null, bgJob = null, bgDirty = true

  function allPOIs() {
    const base = [...BELARUS_POIS]
    for (const rp of (Street.russiaPOIs || [])) {
      if (!base.some((b) => hypot(b.x - rp.x, b.z - rp.z) < 750)) {
        const isMsc = rp.cat === 'moscow'
        base.push({ ...rp, cat: 'place', region: isMsc ? 'moscow' : 'russia', place: true })
      }
    }
    return [...base, ...getMetroPOIs()]
  }

  function renderPlacesDrawer() {
    if (!overlay || !placesListEl) return
    const panel = overlay.querySelector('#wmPlacesPanel')
    if (panel) panel.classList.toggle('open', state.placesOpen)
    if (!state.placesOpen) return
    const pw = playerWorld()
    const items = allPOIs()
      .filter((p) => p.place && (state.placeRegion === 'all' || p.region === state.placeRegion))
    placesListEl.innerHTML = items
      .map((p) => {
        const km = hypot(p.x - pw.x, p.z - pw.z) / 1000
        const dTxt = km < 1 ? `${Math.round(km * 1000)} м` : `${km.toFixed(km < 10 ? 1 : 0)} км`
        const active = state.route && hypot(state.route.x - p.x, state.route.z - p.z) < 220
        return `<button type="button" class="wm8-pl-item${active ? ' on' : ''}" data-pid="${p.id}">
          <div class="wm8-pl-info"><b>${p.name}</b><small>${p.sub || ''}</small></div>
          <span class="wm8-pl-dist">${dTxt}</span>
        </button>`
      })
      .join('')
  }

  function playerWorld() {
    const g = window.__g
    if (!g?.P || !g?.C) return { x: -660, z: 920, a: 0 }
    return { x: g.P.x + (g.C.ox || 0), z: g.P.z + (g.C.oz || 0), a: g.P.a || 0 }
  }

  let WM_DPR = 1
  function sizeWorldCanvas() {
    if (!cv) return [innerWidth, innerHeight]
    WM_DPR = Math.min(2, window.devicePixelRatio || 1)
    const w = innerWidth, h = innerHeight
    const pw = Math.round(w * WM_DPR), ph = Math.round(h * WM_DPR)
    if (cv.width !== pw || cv.height !== ph) {
      cv.width = pw; cv.height = ph
      cv.style.width = w + 'px'; cv.style.height = h + 'px'
      bgDirty = true
    }
    return [w, h]
  }

  function proj(wx, wz) {
    const w = innerWidth, h = innerHeight
    return [w * 0.5 + (wx - state.cx) * state.scale, h * 0.5 + (wz - state.cz) * state.scale]
  }
  function screenToWorld(sx, sy) {
    const w = innerWidth, h = innerHeight
    return [state.cx + (sx - w * 0.5) / state.scale, state.cz + (sy - h * 0.5) / state.scale]
  }

  function fitView(x0, z0, x1, z1, pad = 90) {
    sizeWorldCanvas()
    state.cx = (x0 + x1) * 0.5
    state.cz = (z0 + z1) * 0.5
    const w = max(240, innerWidth - pad * 2)
    const h = max(200, innerHeight - pad * 2)
    state.scale = max(0.00072, min(1.8, min(w / max(250, Math.abs(x1 - x0)), h / max(250, Math.abs(z1 - z0)))))
    bgDirty = true
  }

  function updateRouteCard() {
    if (!overlay) return
    const pw = playerWorld()
    const rt = state.route
    const ttl = overlay.querySelector('#wmRouteTitle')
    const sub = overlay.querySelector('#wmRouteSub')
    const tpBtn = overlay.querySelector('#wmFastTravel')
    const clrBtn = overlay.querySelector('#wmClearRoute')
    const plBtn = overlay.querySelector('#wmPlatform')
    if (!rt) {
      if (plBtn) plBtn.hidden = true
      if (tpBtn) tpBtn.hidden = true
      if (clrBtn) clrBtn.hidden = true
      if (ttl) ttl.textContent = 'Точка не выбрана'
      if (sub) sub.textContent = 'Нажмите на любую точку на карте для телепорта'
      return
    }
    if (plBtn) plBtn.hidden = !rt.base
    if (tpBtn) tpBtn.hidden = false
    if (clrBtn) clrBtn.hidden = false
    const distKm = hypot(rt.x - pw.x, rt.z - pw.z) / 1000
    const destShort = rt.name.split('·')[0].trim()
    if (ttl) ttl.textContent = destShort
    if (sub) {
      const distTxt = distKm < 1 ? `${Math.round(distKm * 1000)} м` : `${distKm.toFixed(1).replace('.', ',')} км`
      sub.textContent = `${distTxt}  •  Двойной клик — быстрый телепорт`
    }
  }

  function setRoute(poi, silent = false) {
    if (!poi) { state.route = null; Street.gpsRoute = null; updateRouteCard(); return }
    state.route = { base: poi.base, road: poi.road, look: poi.look, name: poi.name, x: poi.x, z: poi.z, a: poi.a ?? null }
    Street.gpsRoute = null
    updateRouteCard()
  }

  function travelTo(poi) {
    toggle(false)
    if (Street.onFoot?.active) Street.onFoot.toggle()
    const [x, z] = poi.road || [poi.x, poi.z]
    const inBelarus = x >= -295000 && x <= 221000 && z >= -235000 && z <= 240000
    const inRussiaRoadCorridor = x > 220000 && x <= 695000 && z >= -245000 && z <= -60000
    window.__g?.travel?.(x, z, {
      name: poi.name,
      a: poi.a ?? null,
      look: poi.look || (poi.base ? [poi.x, poi.z] : null),
      snap: inBelarus || inRussiaRoadCorridor,
    })
  }

  function renderSearchDropdown() {
    if (!resEl) return
    const q = state.query.trim().toLowerCase()
    if (!q) { resEl.hidden = true; resEl.innerHTML = ''; return }

    let hits = []
    if (q.length >= 2 && window.__g?.find) {
      try {
        hits = (window.__g.find(q) || [])
          .filter((r) => r && r.n && Number.isFinite(r.x) && Number.isFinite(r.z))
          .slice(0, 8)
          .map((r, i) => ({ id: `osm_${i}`, name: r.n, sub: r.s || 'Улица · Беларусь 1:1', x: r.x, z: r.z, a: null, _osm: r }))
      } catch {}
    }
    const poiHits = allPOIs()
      .filter((p) => p.name.toLowerCase().includes(q) || (p.sub || '').toLowerCase().includes(q))
      .slice(0, 10)
    state._hits = [...poiHits, ...hits]
    resEl.hidden = false
    resEl.innerHTML = state._hits.length
      ? state._hits
          .map((p, i) => `<button class="wm8-hit" data-hidx="${i}"><b>${p.name}</b><small>${p.sub || ''}</small></button>`)
          .join('')
      : '<div class="wm8-empty">Ничего не найдено</div>'
  }

  function ensureUI() {
    if (overlay) return overlay
    overlay = document.createElement('div')
    overlay.id = 'uWorldMap'
    overlay.className = 'wm8'
    overlay.innerHTML = `
      <canvas id="uWmCanvas"></canvas>

      <!-- GTA 6 Style Top-Left Brand + Giant КАРТА + Lime Filter Pills (Image 1!) -->
      <div class="wm8-tl">
        <div class="wm8-brand"><i></i>PROJECT <em>BELARUS</em></div>
        <div class="wm8-karta">КАРТА</div>
        <div class="wm8-filters">
          <button data-flt="all" class="on">Все</button>
          <button data-flt="place">Места</button>
          <button data-flt="garage">Гаражи</button>
          <button data-flt="gas">АЗС</button>
          <button data-flt="race">Гонки</button>
          <button data-flt="metro">Метро</button>
          <button data-flt="transit">Транспорт</button>
        </div>
        <div class="wm8-search-wrap">
          <span class="wm8-sico">
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          </span>
          <input id="wmSearch" placeholder="Поиск улицы, города или места" spellcheck="false">
          <div id="wmRes" class="wm8-res" hidden></div>
        </div>
      </div>

      <!-- Yandex/Google-Style Iconic Landmarks Explorer Drawer (Minsk / Vitebsk / Grodno / Belarus / Moscow / Russia) -->
      <aside id="wmPlacesPanel" class="wm8-places" aria-label="Главные места">
        <div class="wm8-pl-head">
          <div><span class="wm8-pl-kick">ГЛАВНЫЕ МЕСТА</span><b>Беларусь и Россия</b></div>
          <button type="button" id="wmPlacesClose" class="wm8-pl-x" aria-label="Скрыть">✕</button>
        </div>
        <div class="wm8-pl-tabs" id="wmPlaceTabs">
          <button type="button" data-reg="all" class="on">Все</button>
          <button type="button" data-reg="minsk">Минск</button>
          <button type="button" data-reg="vitebsk">Витебск</button>
          <button type="button" data-reg="grodno">Гродно</button>
          <button type="button" data-reg="belarus">Беларусь</button>
          <button type="button" data-reg="moscow">Москва</button>
          <button type="button" data-reg="russia">Россия</button>
        </div>
        <div id="wmPlacesList" class="wm8-pl-list"></div>
      </aside>

      <!-- GTA 6 Top-Right Compass + Stacked Zoom Pill (Image 1!) -->
      <div class="wm8-tr">
        <button id="wmMe" class="wm8-compass" title="Центр на мне"><span>N</span><b>▲</b></button>
        <div class="wm8-zoom-pill">
          <button id="wmZoomIn" title="Приблизить">+</button>
          <i></i>
          <button id="wmZoomOut" title="Отдалить">−</button>
        </div>
        <button id="wmClose" class="wm8-close" title="Закрыть"><kbd>M</kbd></button>
      </div>

      <!-- GTA 6 Bottom-Left Teleport Card + Close Hint (Pure Teleport — ZERO GPS!) -->
      <div class="wm8-bl">
        <div class="wm8-route-card">
          <div class="wm8-rc-title-row">
            <span class="wm8-pin"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg></span>
            <span class="wm8-rc-title" id="wmRouteTitle">Точка не выбрана</span>
            <button type="button" id="wmClearRoute" class="wm8-rc-x" title="Сбросить выбор" aria-label="Сбросить выбор" hidden>×</button>
          </div>
          <div class="wm8-rc-sub" id="wmRouteSub">Нажмите на любую точку на карте для телепорта</div>
          <button id="wmFastTravel" class="wm8-rc-go" hidden>ТЕЛЕПОРТ →</button>
          <button id="wmPlatform" class="wm8-rc-tp" hidden>На платформу метро</button>
          <div class="wm8-rc-quick">
            <button id="wmFitMskBy">Минск</button>
            <button id="wmFitVit">Витебск</button>
            <button id="wmFitGrd">Гродно</button>
            <button id="wmFitBy">РБ</button>
            <button id="wmFitAll">М1</button>
            <button id="wmFitMsk">Москва</button>
          </div>
        </div>
        <div class="wm8-hint"><kbd>M</kbd><span>Закрыть карту</span></div>
      </div>

      <div class="wm8-br">
        <div class="wm8-scale" id="wmScaleLbl">1 км</div>
      </div>
      <div class="wm8-copy">© Участники OpenStreetMap</div>
    `
    document.body.appendChild(overlay)
    cv = overlay.querySelector('#uWmCanvas')
    ctx = cv.getContext('2d')
    resEl = overlay.querySelector('#wmRes')
    placesListEl = overlay.querySelector('#wmPlacesList')

    overlay.querySelector('#wmClose').onclick = () => toggle(false)
    overlay.querySelector('#wmPlacesClose').onclick = () => { state.placesOpen = false; renderPlacesDrawer() }
    overlay.querySelector('#wmPlaceTabs').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-reg]')
      if (!btn) return
      state.placeRegion = btn.dataset.reg
      overlay.querySelectorAll('#wmPlaceTabs [data-reg]').forEach((b) => b.classList.toggle('on', b === btn))
      if (state.placeRegion === 'minsk') fitView(-6200, -4800, 6800, 4200, 70)
      else if (state.placeRegion === 'vitebsk') fitView(164000, -150500, 172000, -143500, 70)
      else if (state.placeRegion === 'grodno') fitView(-250000, 14500, -242000, 21500, 70)
      else if (state.placeRegion === 'belarus') fitView(-285000, -210000, 250000, 215000, 80)
      else if (state.placeRegion === 'moscow') fitView(648000, -216000, 668000, -198000, 70)
      else if (state.placeRegion === 'russia') fitView(215000, -235000, 675000, -70000, 80)
      renderPlacesDrawer()
    })
    placesListEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-pid]')
      if (!btn) return
      const poi = allPOIs().find((p) => p.id === btn.dataset.pid)
      if (!poi) return
      state.cx = poi.x; state.cz = poi.z
      state.scale = poi.region === 'moscow' ? 0.14 : poi.region === 'minsk' ? 0.22 : 0.18
      bgDirty = true
      setRoute(poi)
      renderPlacesDrawer()
    })
    overlay.querySelector('#wmSearch').addEventListener('input', (e) => { state.query = e.target.value; renderSearchDropdown() })
    resEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-hidx]')
      if (!btn) return
      const hit = state._hits[+btn.dataset.hidx]
      if (!hit) return
      state.cx = hit.x; state.cz = hit.z
      state.scale = hit._osm || hit.cat === 'metro' ? 0.35 : hit.x > 640000 ? 0.14 : 0.18
      bgDirty = true
      setRoute(hit)
      resEl.hidden = true
      overlay.querySelector('#wmSearch').value = ''
      state.query = ''
    })

    overlay.querySelectorAll('[data-flt]').forEach((b) => {
      b.onclick = () => {
        state.filter = b.dataset.flt
        overlay.querySelectorAll('[data-flt]').forEach((x) => x.classList.toggle('on', x === b))
        state.placesOpen = state.filter === 'place'
        renderPlacesDrawer()
        if (state.filter === 'metro' || state.filter === 'transit') {
          state.showMetro = true; state.showTransit = true
          fitView(-8200, -5600, 8200, 5600, 90)
        }
      }
    })

    overlay.querySelector('#wmClearRoute').onclick = () => {
      setRoute(null, true)
      renderPlacesDrawer()
    }
    overlay.querySelector('#wmPlatform').onclick = () => {
      if(!state.route?.base)return
      toggle(false)
      Street.metroSim.openFromMap(state.route.base)
    }
    overlay.querySelector('#wmFastTravel').onclick = () => {
      if (state.route) travelTo(state.route)
    }

    overlay.querySelector('#wmFitAll').onclick = () => fitView(-280000, -235000, 685000, 210000, 95)
    overlay.querySelector('#wmFitBy').onclick = () => fitView(-285000, -210000, 250000, 215000, 80)
    overlay.querySelector('#wmFitMsk').onclick = () => fitView(648000, -216000, 668000, -198000, 80)
    overlay.querySelector('#wmFitMskBy').onclick = () => fitView(-8200, -5600, 8200, 5600, 80)
    overlay.querySelector('#wmFitVit').onclick = () => { fitView(164000, -150500, 172000, -143500, 70); state.placeRegion = 'vitebsk'; state.placesOpen = true; renderPlacesDrawer() }
    overlay.querySelector('#wmFitGrd').onclick = () => { fitView(-250000, 14500, -242000, 21500, 70); state.placeRegion = 'grodno'; state.placesOpen = true; renderPlacesDrawer() }
    overlay.querySelector('#wmMe').onclick = () => {
      const pw = playerWorld(); state.cx = pw.x; state.cz = pw.z; state.scale = max(state.scale, 0.24); bgDirty = true
    }
    overlay.querySelector('#wmZoomIn').onclick = () => { state.scale = min(2.2, state.scale * 1.48); bgDirty = true }
    overlay.querySelector('#wmZoomOut').onclick = () => { state.scale = max(0.00072, state.scale / 1.48); bgDirty = true }

    let drag = null, moved = 0, lastClickT = 0, lastClickPos = null
    cv.addEventListener('pointerdown', (e) => { drag = [e.clientX, e.clientY]; moved = 0; cv.setPointerCapture(e.pointerId) })
    cv.addEventListener('pointermove', (e) => {
      if (!drag) return
      const dx = e.clientX - drag[0], dy = e.clientY - drag[1]
      moved += Math.abs(dx) + Math.abs(dy)
      state.cx -= dx / state.scale; state.cz -= dy / state.scale
      drag = [e.clientX, e.clientY]; bgDirty = true
    })
    cv.addEventListener('pointerup', (e) => {
      if (moved < 6) {
        const rect = cv.getBoundingClientRect()
        const mx = e.clientX - rect.left, my = e.clientY - rect.top
        const hit = allPOIs().find((p) => {
          if (state.filter === 'place') { if (!p.place) return false }
          else if (state.filter !== 'all' && p.cat !== state.filter) return false
          const [sx, sy] = proj(p.x, p.z)
          return hypot(sx - mx, sy - my) < 16
        })
        const now = performance.now()
        const isDbl = lastClickPos && now - lastClickT < 360 && hypot(mx - lastClickPos[0], my - lastClickPos[1]) < 14
        lastClickT = now; lastClickPos = [mx, my]
        let target = hit
        if (!target) {
          const [wx, wz] = screenToWorld(mx, my)
          const zoneNm = wx > 635000 ? 'Москва · Точка'
            : wx > 222000 ? 'Россия · Трасса М1'
            : wx < -290000 ? 'Западная граница'
            : wz < -230000 ? 'Северная граница'
            : wz > 235000 ? 'Южная граница'
            : 'Беларусь · Точка'
          target = { name: zoneNm, x: wx, z: wz, a: null }
        }
        setRoute(target)
        if (isDbl) travelTo(target)
      }
      drag = null
    })
    cv.addEventListener('wheel', (e) => {
      e.preventDefault()
      const rect = cv.getBoundingClientRect()
      const mx = e.clientX - rect.left, my = e.clientY - rect.top
      const [bx, bz] = screenToWorld(mx, my)
      state.scale = max(0.00072, min(2.2, state.scale * Math.pow(1.0015, -e.deltaY)))
      const [ax, az] = screenToWorld(mx, my)
      state.cx += bx - ax; state.cz += bz - az
      bgDirty = true
    }, { passive: false })

    return overlay
  }

  function drawPoiBadge(sx, sy, cat, isDest = false) {
    ctx.save()
    if (isDest) {
      // Crisp sky-blue/platinum navigation destination pin
      ctx.shadowColor = 'rgba(56, 189, 248, 0.72)'; ctx.shadowBlur = 14
      ctx.fillStyle = '#38bdf8'; ctx.strokeStyle = '#0b0d12'; ctx.lineWidth = 2.5
      ctx.beginPath()
      ctx.arc(sx, sy - 16, 11, Math.PI * 0.85, Math.PI * 2.15)
      ctx.lineTo(sx, sy)
      ctx.closePath(); ctx.fill(); ctx.stroke()
      ctx.fillStyle = '#0b0d12'; ctx.beginPath(); ctx.arc(sx, sy - 16, 4.2, 0, PI * 2); ctx.fill()
      ctx.restore(); return
    }
    if (cat === 'place') {
      // Refined luxury landmark pin (obsidian disc + platinum-white star)
      ctx.fillStyle = 'rgba(13, 16, 22, 0.94)'
      ctx.strokeStyle = 'rgba(244, 246, 250, 0.86)'; ctx.lineWidth = 1.8
      ctx.beginPath(); ctx.arc(sx, sy, 11.2, 0, PI * 2); ctx.fill(); ctx.stroke()
      ctx.fillStyle = '#f4f6fa'
      ctx.beginPath()
      for (let i = 0; i < 10; i++) {
        const a = (i * PI) / 5 - PI / 2
        const r = i % 2 === 0 ? 5.2 : 2.3
        i === 0 ? ctx.moveTo(sx + cos(a) * r, sy + sin(a) * r) : ctx.lineTo(sx + cos(a) * r, sy + sin(a) * r)
      }
      ctx.closePath(); ctx.fill()
      ctx.restore(); return
    }
    const ico = cat === 'race' ? 'R' : cat === 'garage' ? 'G' : cat === 'gas' ? 'A' : 'S'
    const ringCol = cat === 'race' ? '#e5484d' : cat === 'garage' ? '#f4f6fa' : cat === 'gas' ? '#38bdf8' : '#e5a43b'
    ctx.fillStyle = 'rgba(12, 16, 22, 0.92)'
    ctx.strokeStyle = ringCol; ctx.lineWidth = 1.8
    ctx.beginPath(); ctx.arc(sx, sy, 11, 0, PI * 2); ctx.fill(); ctx.stroke()
    ctx.fillStyle = '#ffffff'; ctx.font = '800 10px Unbounded, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
    ctx.fillText(ico, sx, sy + 0.5)
    ctx.restore()
  }

  function drawM1AndRussia(W, H) {
    const data = Street.moscowData
    ctx.save()
    ctx.lineCap = 'round'; ctx.lineJoin = 'round'

    // Subtle deep forest canopy shading across Belarus, Smolensk & Moscow oblast (Photo 8!)
    const forestSpots = [
      [-180000, -60000, 160000], [-60000, 110000, 150000], [90000, -140000, 150000],
      [210000, -120000, 140000], [320000, -40000, 165000], [430000, -195000, 160000],
      [510000, -85000, 160000], [610000, -250000, 160000], [670000, -120000, 150000],
    ]
    for (const [fx, fz, fr] of forestSpots) {
      const [sx, sy] = proj(fx, fz), rPx = fr * state.scale
      if (rPx < 10) continue
      const gr = ctx.createRadialGradient(sx, sy, 4, sx, sy, rPx)
      gr.addColorStop(0, 'rgba(26, 68, 38, 0.42)')
      gr.addColorStop(0.65, 'rgba(18, 46, 28, 0.22)')
      gr.addColorStop(1, 'rgba(10, 22, 18, 0)')
      ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(sx, sy, rPx, 0, PI * 2); ctx.fill()
    }

    // Regional Russian radial & connecting highways (Smolensk, Vyazma, Mozhaisk, Moscow rings — Photo 8 rich vector web!)
    const rusLinks = [
      [[294083, -98085], [270000, -220000]], [[294083, -98085], [325000, 35000]],
      [[294083, -98085], [168085, -147126]], [[294083, -98085], [181500, 2050]],
      [[441646, -145627], [410000, -260000]], [[441646, -145627], [485000, -25000]],
      [[555397, -178133], [540000, -275000]], [[555397, -178133], [585000, -65000]],
      [[659776, -206028], [600000, -320000]], [[659776, -206028], [735000, -295000]],
      [[659776, -206028], [770000, -195000]], [[659776, -206028], [745000, -90000]],
      [[659776, -206028], [645000, -60000]],  [[659776, -206028], [565000, -110000]],
      [[185800, -68400], [168085, -147126]],  [[185800, -68400], [181500, 2050]],
      [[181500, 2050], [229200, 162400]],     [[229200, 162400], [345000, 115000]],
    ]
    ctx.strokeStyle = 'rgba(182, 202, 218, 0.26)'
    ctx.lineWidth = max(0.9, min(2.4, 8 * state.scale))
    ctx.beginPath()
    for (const [a, b] of rusLinks) {
      const [ax, ay] = proj(a[0], a[1]), [bx, by] = proj(b[0], b[1])
      ctx.moveTo(ax, ay); ctx.lineTo(bx, by)
    }
    ctx.stroke()
    // Subtle Moscow regional rings (MKAD / TsKAD) at macro zoom
    const [mox, moy] = proj(659776, -206028)
    for (const rr of [19000, 48000, 82000]) {
      const rPx = rr * state.scale
      if (rPx < 4 || rPx > 500) continue
      ctx.strokeStyle = rr === 19000 ? 'rgba(220, 232, 244, 0.42)' : 'rgba(175, 198, 216, 0.22)'
      ctx.lineWidth = rr === 19000 ? 1.8 : 1.1
      ctx.beginPath(); ctx.arc(mox, moy, rPx, 0, PI * 2); ctx.stroke()
    }

    // Subtle urban landmass tint for Smolensk, Vyazma, Mozhaisk & Moscow outside Belarus tile coverage
    for (const [ux, uz, ur, col] of [
      [294083, -98085, 11000, 'rgba(38, 52, 74, 0.42)'],
      [441646, -145627, 7500, 'rgba(38, 52, 74, 0.36)'],
      [555397, -178133, 6500, 'rgba(38, 52, 74, 0.34)'],
      [659776, -206028, 28000, 'rgba(32, 46, 72, 0.54)'],
    ]) {
      const [sx, sy] = proj(ux, uz), rPx = ur * state.scale
      if (rPx < 4 || sx + rPx < -40 || sx - rPx > W + 40 || sy + rPx < -40 || sy - rPx > H + 40) continue
      const gr = ctx.createRadialGradient(sx, sy, rPx * 0.1, sx, sy, rPx)
      gr.addColorStop(0, col); gr.addColorStop(1, 'rgba(11, 20, 26, 0)')
      ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(sx, sy, rPx, 0, PI * 2); ctx.fill()
    }

    // Trigger lazy download of 1:1 OSM M1 (715km) + 33,976 Moscow roads + rivers!
    Street.loadRuMapData?.()

    // Russia OSM rivers & 1:1 Moscow street network (MKAD, TTK, Garden Ring, every avenue!)
    const strokeWayList = (ways, col, lw, maxCls = 3, minCls = 0) => {
      ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath()
      for (const w of ways) {
        if (w.cls > maxCls || w.cls < minCls || !w.pts || w.pts.length < 2) continue
        let st = false
        for (const pt of w.pts) {
          const [sx, sy] = proj(pt[0], pt[1])
          if (sx < -60 || sx > W + 60 || sy < -60 || sy > H + 60) { st = false; continue }
          st ? ctx.lineTo(sx, sy) : (ctx.moveTo(sx, sy), st = true)
        }
      }
      ctx.stroke()
    }
    if (Street.ruMapReady) {
      const th = getMapTheme()
      if (Street.ruMapRiv) {
        ctx.strokeStyle = th.river || '#1b65a8'; ctx.lineWidth = max(2.4, 120 * state.scale); ctx.beginPath()
        for (const pts of Street.ruMapRiv) {
          pts.forEach(([x, z], i) => { const [sx, sy] = proj(x, z); i ? ctx.lineTo(sx, sy) : ctx.moveTo(sx, sy) })
        }
        ctx.stroke()
      }
      if (Street.ruMapMsc) {
        if (state.scale >= 0.022) strokeWayList(Street.ruMapMsc, th.roads?.[1] || 'rgba(148, 174, 210, 0.36)', max(0.8, min(3.4, 10 * state.scale)), 3, 2)
        strokeWayList(Street.ruMapMsc, th.roads?.[3] || 'rgba(208, 224, 246, 0.62)', max(1.1, min(5.4, 18 * state.scale)), 1, 0)
        // Moscow street names when zoomed into Moscow!
        if (state.scale >= 0.08 && state.cx > 625000) {
          const seenMsc = new Set()
          ctx.font = '700 11px Manrope, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
          for (const w of Street.ruMapMsc) {
            if (!w.name || w.cls > 2 || !w.pts || w.pts.length < 2) continue
            const mid = w.pts[w.pts.length >> 1]
            const [sx, sy] = proj(mid[0], mid[1])
            if (sx < 20 || sx > W - 20 || sy < 20 || sy > H - 20) continue
            const cell = `${w.name},${Math.round(sx / 220)},${Math.round(sy / 140)}`
            if (seenMsc.has(cell)) continue
            seenMsc.add(cell)
            ctx.lineWidth = 3.5; ctx.strokeStyle = th.labelStroke || '#091118'; ctx.fillStyle = th.streetLbl || '#e8f3ff'
            ctx.strokeText(w.name, sx, sy); ctx.fillText(w.name, sx, sy)
          }
        }
      }
    } else if (data) {
      const strokeSegs = (segs, col, lw) => {
        ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath()
        for (const seg of segs) {
          const pts = Array.isArray(seg[0]) ? seg : seg[2]
          if (!pts || pts.length < 2) continue
          let st = false
          for (const pt of pts) {
            const [sx, sy] = proj(pt[0], pt[1])
            st ? ctx.lineTo(sx, sy) : (ctx.moveTo(sx, sy), st = true)
          }
        }
        ctx.stroke()
      }
      const th = getMapTheme()
      if (data.river) strokeSegs(data.river, th.river || '#1b65a8', max(2.2, 120 * state.scale))
      if (data.mscRoads) strokeSegs(data.mscRoads, th.roads?.[2] || 'rgba(190, 206, 224, 0.42)', max(0.9, min(5.5, 20 * state.scale)))
    }

    // M1 Highway corridor themed per world style
    const thM1 = getMapTheme()
    if (state.scale < 0.035) {
      ctx.save()
      ctx.shadowColor = thM1.m1Glow || 'rgba(217, 178, 76, 0.45)'; ctx.shadowBlur = 10
      if (Street.ruMapM1 && Street.ruMapM1.length) {
        strokeWayList(Street.ruMapM1, thM1.m1Glow || 'rgba(217, 178, 76, 0.28)', max(6, min(14, 42 * state.scale)), 2)
        strokeWayList(Street.ruMapM1, thM1.m1 || '#e5b84b', max(2.8, min(6.5, 18 * state.scale)), 2)
      } else {
        ctx.strokeStyle = thM1.m1Glow || 'rgba(217, 178, 76, 0.28)'; ctx.lineWidth = max(9, min(18, 56 * state.scale))
        ctx.beginPath()
        M1_CORRIDOR.forEach(([x, z], i) => { const [sx, sy] = proj(x, z); i ? ctx.lineTo(sx, sy) : ctx.moveTo(sx, sy) })
        ctx.stroke()
        ctx.strokeStyle = thM1.m1 || '#e5b84b'; ctx.lineWidth = max(3.6, min(8, 22 * state.scale))
        ctx.beginPath()
        M1_CORRIDOR.forEach(([x, z], i) => { const [sx, sy] = proj(x, z); i ? ctx.lineTo(sx, sy) : ctx.moveTo(sx, sy) })
        ctx.stroke()
      }
      ctx.restore()
    }

    // M1 Highway Shield Badge
    const [m1x, m1y] = proj(258000, -88500)
    if (m1x > 20 && m1x < W - 20 && m1y > 20 && m1y < H - 20) {
      ctx.fillStyle = thM1.m1 || '#e5b84b'; ctx.beginPath(); ctx.roundRect(m1x - 18, m1y - 11, 36, 22, 5); ctx.fill()
      ctx.fillStyle = '#0b0d12'; ctx.font = '900 12px Unbounded, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
      ctx.fillText('M1', m1x, m1y + 0.5)
    }

    // Major regional city dots & crisp labels matching Photo 8!
    const CITIES = [
      ['МИНСК', -660, 920, 17, true],
      ['Борисов', 64200, -36100, 13, false],
      ['Орша', 185800, -68400, 13, false],
      ['Смоленск', 294083, -98085, 14, false],
      ['Вязьма', 441646, -145627, 13, false],
      ['МОСКВА', 659776, -206028, 17, true],
      ['Гродно', -245680, 17663, 13, false],
      ['Брест', -266420, 194800, 13, false],
      ['Витебск', 168085, -147126, 13, false],
      ['Могилёв', 181500, 2050, 13, false],
      ['Гомель', 229200, 162400, 13, false],
    ]
    ctx.textAlign = 'center'; ctx.textBaseline = 'bottom'
    for (const [nm, x, z, sz, big] of CITIES) {
      if (nm === 'МИНСК' && state.scale >= 0.04) continue
      const [sx, sy] = proj(x, z)
      if (sx < -60 || sx > W + 60 || sy < -40 || sy > H + 40) continue
      if (!big) {
        ctx.fillStyle = thM1.cityLbl || '#ffffff'; ctx.strokeStyle = thM1.labelStroke || '#0a1218'; ctx.lineWidth = 2.5
        ctx.beginPath(); ctx.arc(sx, sy, 4.5, 0, PI * 2); ctx.fill(); ctx.stroke()
      }
      ctx.font = `${big ? '800' : '700'} ${sz}px ${big ? 'Unbounded' : 'Manrope'}, sans-serif`
      ctx.lineWidth = 4; ctx.strokeStyle = thM1.labelStroke || '#081118'; ctx.strokeText(nm, sx, sy - (big ? 16 : 9))
      ctx.fillStyle = thM1.cityLbl || '#ffffff'; ctx.fillText(nm, sx, sy - (big ? 16 : 9))
    }
    ctx.restore()
  }

  function draw() {
    if (!state.open || !cv || !ctx) return
    const [W, H] = sizeWorldCanvas()
    const g = window.__g

    // Native local Belarus 1:1 vector engine background at TRUE Retina HiDPI!
    // Skip redundant Belarus vector canvas renders when zoomed completely outside Belarus bounds (zero lag/freeze in Russia & abroad!)
    const viewHalfX = (W * 0.5) / state.scale, viewHalfZ = (H * 0.5) / state.scale
    const overlapsBelarus = (state.cx + viewHalfX > -405000) && (state.cx - viewHalfX < 405000) && (state.cz + viewHalfZ > -285000) && (state.cz - viewHalfZ < 445000)
    const moreCache = overlapsBelarus && g?.stepMapCache ? g.stepMapCache(8) : 0
    if (bgReady && bgReady.dpr !== WM_DPR) bgDirty = true
    if (overlapsBelarus && bgDirty && g?.renderVectorMap && !(bgJob && bgJob.t < 3)) {
      const pw = Math.round(W * WM_DPR), ph = Math.round(H * WM_DPR)
      const off = document.createElement('canvas')
      off.width = pw; off.height = ph
      const octx = off.getContext('2d')
      bgJob = { q: off, dpr: WM_DPR, w: W, h: H, cx: state.cx, cz: state.cz, s: state.scale, t: 0, more: moreCache, it: g.renderVectorMap(octx, pw, ph, state.cx, state.cz, state.scale * WM_DPR, { labels: 0 }) }
      bgDirty = false
    }
    if (bgJob) {
      bgJob.t++
      const t0 = performance.now()
      let done = false
      while (performance.now() - t0 < 14 && !(done = bgJob.it.next().done)) {}
      if (done) { bgReady = bgJob; bgJob = null; if (overlapsBelarus && (moreCache || bgReady.more)) bgDirty = true }
    }

    ctx.setTransform(WM_DPR, 0, 0, WM_DPR, 0, 0)
    ctx.imageSmoothingEnabled = true
    ctx.imageSmoothingQuality = 'high'
    const thD = getMapTheme()
    ctx.fillStyle = thD.bg || '#0b141a'
    ctx.fillRect(0, 0, W, H)
    if (bgReady && overlapsBelarus) {
      const k = state.scale / bgReady.s
      const dw = (bgReady.w || bgReady.q.width) * k, dh = (bgReady.h || bgReady.q.height) * k
      ctx.save()
      ctx.globalAlpha = 0.92
      ctx.drawImage(bgReady.q, W * 0.5 + (bgReady.cx - state.cx) * state.scale - dw * 0.5, H * 0.5 + (bgReady.cz - state.cz) * state.scale - dh * 0.5, dw, dh)
      ctx.restore()
    }

    drawM1AndRussia(W, H)

    // Street names when zoomed in
    const C = g?.C
    if (C && state.scale > 0.22) {
      const seenLbl = new Set()
      ctx.font = '700 12px Manrope, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
      const pw0 = playerWorld()
      if (hypot(state.cx - pw0.x, state.cz - pw0.z) < (W + H) / state.scale + 8000) {
        for (const e of C.edges) {
          if (e[0] > 5 || !e[4] || e.length < 10) continue
          const ci = (e.length + 8) >> 1
          const [sx, sy] = proj(C.X[e[ci]] + C.ox, C.Z[e[ci]] + C.oz)
          if (sx < 0 || sy < 0 || sx > W || sy > H) continue
          const cell = `${e[4]},${Math.round(sx / 280)},${Math.round(sy / 190)}`
          if (seenLbl.has(cell)) continue
          seenLbl.add(cell)
          let ang = Math.atan2(C.Z[e[ci]] - C.Z[e[ci - 1]], C.X[e[ci]] - C.X[e[ci - 1]])
          if (Math.abs(ang) > 1.57) ang += PI
          ctx.save(); ctx.translate(sx, sy); ctx.rotate(ang)
          ctx.lineWidth = 4; ctx.strokeStyle = thD.labelStroke || '#0a1218'; ctx.fillStyle = thD.streetLbl || '#e8f3ff'
          ctx.strokeText(C.strs[e[4]], 0, 0); ctx.fillText(C.strs[e[4]], 0, 0)
          ctx.restore()
        }
      }
    }

    // Minsktrans Routes & Metro when zoomed into Minsk or filtered
    if ((state.filter === 'transit' || (state.showTransit && state.scale >= 0.02)) && Street.transitRoutes) {
      ctx.lineCap = 'round'; ctx.lineJoin = 'round'
      for (const r of Street.transitRoutes) {
        if (r.id.endsWith(':B')) continue
        ctx.strokeStyle = r.mode === 'tram' ? 'rgba(232, 42, 52, 0.72)' : r.mode === 'trolleybus' ? 'rgba(24, 184, 172, 0.58)' : r.mode === 'marshrutka' ? 'rgba(255, 148, 36, 0.62)' : r.mode === 'coach' ? 'rgba(139, 92, 246, 0.68)' : 'rgba(255, 210, 36, 0.54)'
        ctx.lineWidth = state.filter === 'transit' ? 3.2 : 1.8
        ctx.beginPath()
        r.pts.forEach(([x, z], i) => { const [sx, sy] = proj(x, z); i ? ctx.lineTo(sx, sy) : ctx.moveTo(sx, sy) })
        ctx.stroke()
      }
    }
    // Railway Network (БЧ / Stadler ЭПг · ЭПр · ЭПм / Ласточка Минск–Москва)
    if (state.filter === 'transit' || state.scale < 0.045 || state.scale >= 0.08) {
      ctx.save()
      ctx.lineCap = 'round'; ctx.lineJoin = 'round'
      for (const rc of RAIL_CORRIDORS) {
        ctx.strokeStyle = 'rgba(226, 232, 240, 0.32)'
        ctx.lineWidth = state.filter === 'transit' ? 3.2 : 2.0
        ctx.beginPath()
        rc.pts.forEach(([x, z], i) => { const [sx, sy] = proj(x, z); i ? ctx.lineTo(sx, sy) : ctx.moveTo(sx, sy) })
        ctx.stroke()
        ctx.strokeStyle = 'rgba(15, 23, 42, 0.78)'
        ctx.lineWidth = 1.4
        ctx.setLineDash([6, 6])
        ctx.beginPath()
        rc.pts.forEach(([x, z], i) => { const [sx, sy] = proj(x, z); i ? ctx.lineTo(sx, sy) : ctx.moveTo(sx, sy) })
        ctx.stroke()
        ctx.setLineDash([])
      }
      // Live animated intercity trains gliding across Belarus & Russia!
      if (Street.mapTrains && Street.mapTrains.length) {
        const nowS = performance.now() * 0.001
        for (const tr of Street.mapTrains) {
          const rc = RAIL_CORRIDORS[tr.railIdx]
          if (!rc) continue
          const uRaw = (tr.phase + nowS * tr.mapSpeed) % 2
          const u = uRaw <= 1 ? uRaw : 2 - uRaw
          const segs = rc.pts.length - 1
          const si = Math.min(segs - 1, Math.floor(u * segs))
          const f = u * segs - si
          const a0 = rc.pts[si], b0 = rc.pts[si + 1]
          const tx = a0[0] + (b0[0] - a0[0]) * f, tz = a0[1] + (b0[1] - a0[1]) * f
          const [sx, sy] = proj(tx, tz)
          if (sx < -20 || sy < -20 || sx > W + 20 || sy > H + 20) continue
          ctx.fillStyle = tr.col
          ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.8
          ctx.beginPath(); ctx.roundRect(sx - 10, sy - 5.5, 20, 11, 3.5); ctx.fill(); ctx.stroke()
          if (state.filter === 'transit' || state.scale < 0.01 || state.scale > 0.05) {
            ctx.fillStyle = '#ffffff'; ctx.font = '800 8px Manrope, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
            ctx.fillText(tr.short, sx, sy + 0.5)
          }
        }
      }
      ctx.restore()
    }
    if ((state.filter === 'metro' || (state.showMetro && state.scale >= 0.015))) {
      const mMap = new Map(getMetroPOIs().map((m) => [m.base, m]))
      ctx.lineCap = 'round'; ctx.lineJoin = 'round'
      for (const ln of METRO_LINES) {
        ctx.strokeStyle = ln.col; ctx.lineWidth = max(2.6, min(5.2, state.scale * 22))
        ctx.beginPath(); let ok = false
        for (const nm of ln.seq) {
          const st = mMap.get(nm); if (!st) continue
          const [sx, sy] = proj(st.x, st.z)
          ok ? ctx.lineTo(sx, sy) : ctx.moveTo(sx, sy); ok = true
        }
        ctx.stroke()
      }
    }

    // Pure Teleport mode — NO GPS route line drawn on the map!
    const pw = playerWorld()
    // Crisp Iconic Minsk Landmark & Avenue Labels when zoomed into Minsk (Image 1!)
    if (state.scale >= 0.04 && state.scale <= 0.65) {
      const MINSK_LBLS = [
        ['МИНСК', -1350, -1100, 22, true, 0],
        ['просп. Независимости', 850, -980, 12.5, false, -0.58],
        ['просп. Победителей', -2000, -2300, 12.5, false, 0.65],
        ['ул. Кальварийская', -3650, -520, 11.5, false, 0.14],
        ['ул. Свердлова', -400, 1250, 11.5, false, -0.55],
        ['Свислочь', -500, -580, 12.5, false, -0.35],
        ['Парк Победы', -1700, -2100, 11.5, false, 0],
        ['Центральный ботсад', 2950, -1800, 11.5, false, 0],
        ['Верхний город', -180, -390, 11.5, false, 0],
      ]
      ctx.save()
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
      for (const [txt, lx, lz, sz, big, ang] of MINSK_LBLS) {
        const [sx, sy] = proj(lx, lz)
        if (sx < -60 || sy < -30 || sx > W + 60 || sy > H + 30) continue
        ctx.save(); ctx.translate(sx, sy); if (ang) ctx.rotate(ang)
        ctx.font = big ? 'italic 900 24px Unbounded, sans-serif' : '700 11.5px Manrope, sans-serif'
        ctx.lineWidth = big ? 6 : 4; ctx.strokeStyle = thD.labelStroke || '#091118'
        ctx.fillStyle = txt === 'Свислочь' ? (thD.river || '#4fa8ff') : txt.includes('Парк') || txt.includes('ботсад') ? '#74d67e' : big ? (thD.cityLbl || '#ffffff') : (thD.streetLbl || 'rgba(232,240,248,0.88)')
        ctx.strokeText(txt, 0, 0); ctx.fillText(txt, 0, 0)
        ctx.restore()
      }
      ctx.restore()
    }

    // Category POI & Iconic Landmark Badges (Yandex/Google Maps clarity!)
    const drawnLblCells = new Set()
    for (const p of allPOIs()) {
      if (p.cat === 'metro') {
        if (state.filter !== 'metro' && state.scale < 0.045) continue
        const [sx, sy] = proj(p.x, p.z)
        if (sx < -20 || sy < -20 || sx > W + 20 || sy > H + 20) continue
        const col = p.line === 3 ? '#22d368' : p.line === 2 ? '#ff3444' : '#1c8cff'
        ctx.fillStyle = col; ctx.strokeStyle = '#091118'; ctx.lineWidth = 2
        ctx.beginPath(); ctx.arc(sx, sy, 5, 0, PI * 2); ctx.fill(); ctx.stroke()
        if (state.scale >= 0.14 || state.filter === 'metro') {
          ctx.font = '700 11px Manrope, sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'
          ctx.lineWidth = 3.5; ctx.strokeStyle = '#091118'; ctx.strokeText(p.base, sx + 8, sy)
          ctx.fillStyle = '#e8f4ff'; ctx.fillText(p.base, sx + 8, sy)
        }
        continue
      }
      if (state.filter === 'place') { if (!p.place) continue }
      else if (state.filter !== 'all' && p.cat !== state.filter) continue
      const [sx, sy] = proj(p.x, p.z)
      if (sx < -20 || sy < -20 || sx > W + 20 || sy > H + 20) continue
      const isDest = state.route && hypot(state.route.x - p.x, state.route.z - p.z) < 200
      const macroPin = ['brest', 'grodno', 'vitebsk', 'mogilev', 'gomel', 'moscow', 'smolensk', 'vyazma', 'mir', 'nesvizh', 'polotsk', 'khatyn', 'pushcha', 'braslav', 'border'].includes(p.id)
      if (isDest || state.filter === 'place' || state.scale >= 0.015 || macroPin) {
        drawPoiBadge(sx, sy, p.place && state.filter === 'place' ? 'place' : p.cat, isDest)
        // Show clean landmark title next to pin (collision-grid guarded so labels NEVER overlap!)
        if (p.place && (state.scale >= 0.032 || (state.filter === 'place' && state.scale >= 0.002))) {
          const cell = `${Math.round(sx / 145)},${Math.round(sy / 32)}`
          if (!drawnLblCells.has(cell)) {
            drawnLblCells.add(cell)
            const shortNm = p.name.split('·')[0].trim()
            ctx.font = '700 11px Manrope, sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'
            ctx.lineWidth = 3.6; ctx.strokeStyle = 'rgba(8, 12, 18, 0.94)'; ctx.strokeText(shortNm, sx + 15, sy)
            ctx.fillStyle = isDest ? '#38bdf8' : '#f2f6fc'; ctx.fillText(shortNm, sx + 15, sy)
          }
        }
      }
    }
    if (state.route) {
      const [dx, dy] = proj(state.route.x, state.route.z)
      drawPoiBadge(dx, dy, 'dest', true)
    }

    // Live Minsktrans Vehicles (kept clean unless Транспорт filter selected or deep street zoom!)
    if ((state.filter === 'transit' || state.scale >= 0.18) && Street.transitFleet) {
      const ox = g?.C?.ox || 0, oz = g?.C?.oz || 0
      for (const v of Street.transitFleet) {
        if (!v.x && !v.z) continue
        const [sx, sy] = proj(v.x + ox, v.z + oz)
        if (sx < 0 || sx > W || sy < 0 || sy > H) continue
        const col = v.route.type === 'tram' ? '#e8242e' : v.route.type === 'bkm433' ? '#18a89d' : v.route.type === 'marshrutka' ? '#ff9424' : v.route.type === 'coach' ? '#7c3aed' : '#f2c81c'
        ctx.fillStyle = col; ctx.strokeStyle = '#091118'; ctx.lineWidth = 1.6
        ctx.beginPath(); ctx.arc(sx, sy, v.route.type === 'marshrutka' ? 8.5 : 8, 0, PI * 2); ctx.fill(); ctx.stroke()
        ctx.fillStyle = '#ffffff'; ctx.font = `800 ${String(v.route.num).length > 3 ? 6.5 : 9}px Manrope, sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
        ctx.fillText(v.route.num, sx, sy + 0.5)
      }
    }

    // Deep street-zoom Minsk ГАИ / Speed-Camera posts (from Street._minskPropsData)
    if (state.scale >= 0.14 && Street._minskPropsData) {
      for (const [cx0, cz0] of (Street._minskPropsData.cameras || [])) {
        const [sx, sy] = proj(cx0, cz0)
        if (sx < 0 || sy < 0 || sx > W || sy > H) continue
        ctx.fillStyle = '#ef4444'; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.5
        ctx.beginPath(); ctx.arc(sx, sy, 5.5, 0, PI * 2); ctx.fill(); ctx.stroke()
      }
      for (const [px0, pz0] of (Street._minskPropsData.police || [])) {
        const [sx, sy] = proj(px0, pz0)
        if (sx < 0 || sy < 0 || sx > W || sy > H) continue
        ctx.fillStyle = '#2563eb'; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.5
        ctx.beginPath(); ctx.rect(sx - 5.5, sy - 5.5, 11, 11); ctx.fill(); ctx.stroke()
      }
    }

    // Themed Player Telemetry Arrow
    const [ux, uy] = proj(pw.x, pw.z)
    ctx.save(); ctx.translate(ux, uy); ctx.rotate(pw.a)
    ctx.shadowColor = thD.arrowFill || 'rgba(244, 246, 250, 0.75)'; ctx.shadowBlur = 12
    ctx.fillStyle = thD.arrowFill || '#f4f6fa'; ctx.strokeStyle = thD.arrowStroke || '#0b0d12'; ctx.lineWidth = 2.6
    ctx.beginPath(); ctx.moveTo(16, 0); ctx.lineTo(-10, -10); ctx.lineTo(-4, 0); ctx.lineTo(-10, 10); ctx.closePath()
    ctx.fill(); ctx.stroke(); ctx.restore()

    // Update bottom-right scale label
    const barM = state.scale > 0.35 ? 100 : state.scale > 0.08 ? 500 : state.scale > 0.02 ? 2000 : state.scale > 0.005 ? 10000 : 50000
    const scLbl = overlay.querySelector('#wmScaleLbl')
    if (scLbl) scLbl.textContent = barM >= 1000 ? `${barM / 1000} км` : `${barM} м`

    if (state.open) raf = requestAnimationFrame(draw)
  }

  // Photo 7 Rounded-Square Dark Vector Minimap Overlay (#mm) — yellow player arrow & clean Moscow vector roads!
  Street.updateMapHud = () => {
    const mm = document.getElementById('mm')
    if (!mm) return
    const ctxM = mm.getContext('2d')
    if (!ctxM) return
    const pw = playerWorld()
    const thM = getMapTheme()
    const w = mm.width, h = mm.height, cx = w * 0.5, cy = h * 0.54
    if (pw.x > 221000) {
      Street.loadRuMapData?.()
      const g = window.__g, sc = g?.S?.view === 2 ? 0.065 : 0.14
      ctxM.save(); ctxM.setTransform(1, 0, 0, 1, 0, 0)
      ctxM.fillStyle = thM.mmBg || '#151a22'; ctxM.fillRect(0, 0, w, h)
      const ca = cos(-pw.a - PI / 2), sa = sin(-pw.a - PI / 2)
      const pt = (x, z) => [cx + ((x - pw.x) * ca - (z - pw.z) * sa) * sc, cy + ((x - pw.x) * sa + (z - pw.z) * ca) * sc]
      const strokeWays = (ways, col, lw) => {
        ctxM.strokeStyle = col; ctxM.lineWidth = lw; ctxM.beginPath()
        for (const way of ways) {
          const pts = way.pts
          if (!pts) continue
          let st = false
          for (const p0 of pts) {
            if (Math.abs(p0[0] - pw.x) > 8500 || Math.abs(p0[1] - pw.z) > 8500) { st = false; continue }
            const [sx, sy] = pt(p0[0], p0[1]); st ? ctxM.lineTo(sx, sy) : (ctxM.moveTo(sx, sy), st = true)
          }
        }
        ctxM.stroke()
      }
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
      if (Street.ruMapRiv) {
        ctxM.strokeStyle = thM.river || '#1b5a96'; ctxM.lineWidth = 16; ctxM.beginPath()
        for (const pts of Street.ruMapRiv) {
          let st = false
          for (const p0 of pts) {
            if (Math.abs(p0[0] - pw.x) > 9500 || Math.abs(p0[1] - pw.z) > 9500) { st = false; continue }
            const [sx, sy] = pt(p0[0], p0[1]); st ? ctxM.lineTo(sx, sy) : (ctxM.moveTo(sx, sy), st = true)
          }
        }
        ctxM.stroke()
      } else if (Street.moscowData?.river) stroke(Street.moscowData.river, thM.river || '#1b5a96', 16)
      if (Street.ruMapMsc) strokeWays(Street.ruMapMsc, thM.roads?.[2] || '#7a879a', 6)
      else if (Street.moscowData?.mscRoads) stroke(Street.moscowData.mscRoads, thM.roads?.[2] || '#6e7b8e', 7)
      if (Street.ruMapM1) strokeWays(Street.ruMapM1, thM.m1 || '#e5b84b', 9)
      else if (Street.moscowData?.m1) stroke(Street.moscowData.m1, thM.m1 || '#e5b84b', 9)
      ctxM.restore()
    }
    // Themed Radar Overlay + Player Chevron
    ctxM.save(); ctxM.setTransform(1, 0, 0, 1, 0, 0)
    const dScale = Math.max(1, h / 174)
    const vg = ctxM.createRadialGradient(w * 0.5, h * 0.5, Math.min(w, h) * 0.34, w * 0.5, h * 0.5, Math.max(w, h) * 0.66)
    vg.addColorStop(0, 'rgba(0,0,0,0)')
    vg.addColorStop(1, Street.styles?.current === 'comic' ? 'rgba(12,14,20,0.18)' : 'rgba(4,7,12,0.42)')
    ctxM.fillStyle = vg
    ctxM.fillRect(0, 0, w, h)
    // Sharp Player Arrow
    const ar = 11.5 * dScale
    ctxM.shadowColor = 'rgba(0,0,0,0.65)'; ctxM.shadowBlur = 8 * dScale
    ctxM.fillStyle = thM.arrowFill || '#f8fafc'; ctxM.strokeStyle = thM.arrowStroke || '#090c12'; ctxM.lineWidth = 2.8 * dScale
    ctxM.beginPath()
    ctxM.moveTo(cx, cy - ar * 1.15); ctxM.lineTo(cx + ar * 0.84, cy + ar * 0.85); ctxM.lineTo(cx, cy + ar * 0.38); ctxM.lineTo(cx - ar * 0.84, cy + ar * 0.85)
    ctxM.closePath(); ctxM.stroke(); ctxM.fill()
    ctxM.restore()
  }

  function toggle(force) {
    ensureUI()
    const next = typeof force === 'boolean' ? force : !state.open
    state.open = next
    overlay.classList.toggle('open', next)
    if (window.__g?.S) window.__g.S.map = next
    if (next) {
      Street.loadRuMapData?.()
      sizeWorldCanvas()
      // Open cleanly centered on player's region WITHOUT forcing any GPS destination!
      const pw = playerWorld()
      if (pw.x > 630000) fitView(646000, -216000, 672000, -196000, 60)
      else if (pw.x > 200000) fitView(pw.x - 18000, pw.z - 14000, pw.x + 18000, pw.z + 14000, 60)
      else fitView(-4200, -3400, 6400, 2600, 48)
      updateRouteCard()
      bgDirty = true
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(draw)
    } else {
      cancelAnimationFrame(raf)
    }
  }

  function refreshStyle() {
    bgDirty = true
    bgReady = null
    bgJob = null
    if (state.open) {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(draw)
    }
  }

  Street.worldMap = { toggle, setRoute, travelTo, fitView, refreshStyle, state }
  addEventListener('keydown', (e) => {
    if (['INPUT', 'SELECT', 'TEXTAREA'].includes(e.target.tagName)) return
    if (e.code === 'KeyM' && (window.__g?.S?.mode === 'play' || state.open)) {
      e.preventDefault(); e.stopImmediatePropagation(); toggle()
    } else if (e.code === 'Escape' && state.open) {
      e.preventDefault(); e.stopImmediatePropagation(); toggle(false)
    }
  }, true)
})()
