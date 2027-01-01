// Native High-Precision Dark Vector Game Map — «PROJECT BELARUS · КАРТА»
// Built directly on the original local Belarus 1:1 OSM vector engine (Px / Bx — 0ms latency, zero external web tiles!)
// + matching dark-navy vector rendering for M1 Highway, Smolensk & full Moscow street/river network (moscow-data.js)
// + rotated Minsk street names, 3D building footprints, 3 color-coded Minsk Metro lines (36 stations),
//   32 real Minsktrans bus/trolley/tram routes + live vehicle positions + GPS routing + instant street search + teleport!
;(() => {
  const { hypot, cos, sin, PI, max, min } = Math

  const BELARUS_POIS = [
    { id: 'gates',    cat: 'minsk',   name: 'Ворота Минска и Вокзал',         sub: 'Минск · Привокзальная пл.',      x: -660,    z: 920,     a: 1.9 },
    { id: 'galileo',  cat: 'minsk',   name: 'ТРЦ Galileo и Автовокзал',       sub: 'Минск · ул. Бобруйская, 6',      x: -460,    z: 1088,    a: 0.31 },
    { id: 'galleria', cat: 'minsk',   name: 'Galleria Minsk и Royal Plaza',   sub: 'Минск · пр. Победителей 7А/9',   x: -745,    z: -870,    a: -0.6 },
    { id: 'stella',   cat: 'minsk',   name: 'Стела «Минск — город-герой»',    sub: 'Минск · Музей ВОВ, Машерова',    x: -1495,   z: -1755,   a: -0.6 },
    { id: 'okt',      cat: 'minsk',   name: 'Октябрьская площадь',            sub: 'Минск · пр. Независимости',      x: 18,      z: -222,    a: -0.72 },
    { id: 'pobedy',   cat: 'minsk',   name: 'Площадь Победы · Обелиск',       sub: 'Минск · Вечный огонь',           x: 785,     z: -875,    a: -0.75 },
    { id: 'rakov',    cat: 'minsk',   name: 'Пушкинская · Гулливер / Кирмаш', sub: 'Минск · ул. Притыцкого',         x: -4560,   z: -940,    a: -1.65 },
    { id: 'sport',    cat: 'minsk',   name: 'м. Спортивная · Тивали / Ледовый', sub: 'Минск · ул. Притыцкого',       x: -5220,   z: -960,    a: 3.04 },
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

  // World-space meters-per-pixel vector camera (identical coordinate system to original Belarus Px()!)
  const state = {
    open: false,
    cx: -700,
    cz: 300,
    scale: 0.08, // pixels per world meter (range 0.0012 .. 2.2)
    showMetro: true,
    showTransit: true,
    showPOIs: true,
    selRoute: null,
    tab: 'all',
    query: '',
    route: null,
    _streetHits: [],
  }
  Street.gpsRoute = null

  let overlay = null, cv = null, ctx = null, listEl = null, footEl = null, raf = 0
  // Progressive offscreen cache for original Px() Belarus vector engine (instant pan/zoom, zero lag!)
  let bgReady = null, bgJob = null, bgDirty = true

  function allPOIs() {
    return [...(Street.russiaPOIs || []), ...BELARUS_POIS, ...getMetroPOIs()]
  }
  function playerWorld() {
    const g = window.__g
    if (!g?.P || !g?.C) return { x: 0, z: 0, a: 0 }
    return { x: g.P.x + (g.C.ox || 0), z: g.P.z + (g.C.oz || 0), a: g.P.a || 0 }
  }
  function sidePadPx() { return innerWidth > 760 ? 326 : 0 }
  function mapCenterX() { return sidePadPx() + (cv.width - sidePadPx()) * 0.5 }
  function mapCenterY() { return cv.height * 0.5 }

  function proj(wx, wz) {
    return [
      mapCenterX() + (wx - state.cx) * state.scale,
      mapCenterY() + (wz - state.cz) * state.scale,
    ]
  }
  function screenToWorld(sx, sy) {
    return [
      state.cx + (sx - mapCenterX()) / state.scale,
      state.cz + (sy - mapCenterY()) / state.scale,
    ]
  }

  function fitView(x0, z0, x1, z1, pad = 70) {
    state.cx = (x0 + x1) * 0.5
    state.cz = (z0 + z1) * 0.5
    const w = max(200, (cv?.width || innerWidth) - sidePadPx() - pad * 2)
    const h = max(200, (cv?.height || innerHeight) - pad * 2)
    const dx = max(250, Math.abs(x1 - x0))
    const dz = max(250, Math.abs(z1 - z0))
    state.scale = max(0.00075, min(1.8, min(w / dx, h / dz)))
    bgDirty = true
  }

  function setRoute(poi) {
    state.route = poi ? { name: poi.name, x: poi.x, z: poi.z, cat: poi.cat } : null
    Street.gpsRoute = state.route
    renderList()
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
        const lbl = r.mode === 'tram' ? 'Трамвай' : r.mode === 'trolleybus' ? 'Троллейбус' : (r.vtype === 'e433' ? 'Электробус' : 'Автобус')
        const activeCls = state.selRoute === r.id ? 'active' : ''
        const sc = r.sched || { peak: 10, day: 14, eve: 18, first: '05:30', last: '00:00' }
        return `
          <div class="wm-item ${activeCls}" data-rid="${r.id}">
            <div class="wm-ico" style="font-size:13px;font-weight:900;background:${r.mode === 'tram' ? '#1e9aa8' : r.mode === 'trolleybus' ? '#1f8a52' : '#d4a612'};color:#fff;border-radius:8px;padding:3px 6px">${r.num}</div>
            <div class="wm-txt"><b>${lbl} №${r.num}</b><small>${r.title.slice(0, 34)}</small><small style="color:#00e8ff">Пик: ${sc.peak} мин · День: ${sc.day} · ${sc.first}–${sc.last}</small></div>
          </div>`
      }).join('') || '<div class="wm-empty">Нет маршрутов</div>'
      if (footEl) footEl.innerHTML = `<div class="wm-reg">🚌 Минсктранс · 32 маршрута 1:1</div><div>${state.selRoute ? 'Маршрут выделен на векторной карте' : 'Выберите маршрут, чтобы увидеть путь и график'}</div>`
      return
    }

    const items = allPOIs().filter((p) => {
      if (state.tab !== 'all' && p.cat !== state.tab) return false
      if (q && !(p.name.toLowerCase().includes(q) || (p.sub || '').toLowerCase().includes(q))) return false
      return true
    })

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
            sub: r.s || (r.w === 0 ? 'Улица · Беларусь 1:1' : r.w === 1 ? 'Адрес · Беларусь 1:1' : 'Беларусь 1:1'),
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
            <button class="wm-rt" data-act="route" title="Проложить GPS маршрут">📍</button>
            <button class="wm-go" data-act="go" title="Переместиться">⚡</button>
          </div>
        </div>`
    }).join('') || '<div class="wm-empty">Ничего не найдено</div>'

    if (footEl) {
      const rtHtml = state.route
        ? `<div><b>GPS:</b> ${state.route.name} (${(hypot(state.route.x - pw.x, state.route.z - pw.z) / 1000).toFixed(1)} км) <button id="wmClearRt">✕</button></div>`
        : `<div><b>Клик на карте:</b> телепорт · <b>Колесо:</b> зум · <b>M:</b> закрыть</div>`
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
          <div><h2>PROJECT BELARUS · КАРТА</h2><small>ИГРОВАЯ ВЕКТОРНАЯ КАРТА · БЕЛАРУСЬ — М1 — МОСКВА</small></div>
          <button id="wmClose" class="u-back-btn">✕</button>
        </div>
        <div class="wm-search"><input id="wmSearch" placeholder="Улица, дом, метро, город, Москва..." spellcheck="false"></div>
        <div class="wm-tabs">
          <button data-tab="all" class="on">Всё</button>
          <button data-tab="minsk">Минск</button>
          <button data-tab="metro">Метро</button>
          <button data-tab="transit">Транспорт</button>
          <button data-tab="moscow">Москва</button>
          <button data-tab="m1">М1 / РФ</button>
          <button data-tab="belarus">Беларусь</button>
        </div>
        <div id="wmList" class="wm-list"></div>
        <div id="wmFoot" class="wm-foot"></div>
      </aside>
      <div class="wm-controls">
        <button id="wmToggleMetro" class="on">Ⓜ Метро</button>
        <button id="wmToggleTr" class="on">🚌 Транспорт</button>
        <button id="wmTogglePoi" class="on">📍 Метки</button>
        <button id="wmFitMskBy">🏙 Минск</button>
        <button id="wmFitBy">🇧🇾 Беларусь</button>
        <button id="wmFitMsk">🏛 Москва</button>
        <button id="wmFitAll">🛣 Вся М1</button>
        <button id="wmMe" title="Найти меня">⌖</button>
        <button id="wmZoomIn" title="Приблизить">+</button>
        <button id="wmZoomOut" title="Отдалить">−</button>
      </div>
    `
    document.body.appendChild(overlay)
    cv = overlay.querySelector('#uWmCanvas')
    ctx = cv.getContext('2d')
    listEl = overlay.querySelector('#wmList')
    footEl = overlay.querySelector('#wmFoot')

    overlay.querySelector('#wmClose').onclick = () => toggle(false)
    overlay.querySelector('#wmSearch').addEventListener('input', (e) => { state.query = e.target.value; renderList() })
    overlay.querySelector('#wmToggleMetro').onclick = (e) => { state.showMetro = !state.showMetro; e.currentTarget.classList.toggle('on', state.showMetro) }
    overlay.querySelector('#wmToggleTr').onclick = (e) => { state.showTransit = !state.showTransit; e.currentTarget.classList.toggle('on', state.showTransit) }
    overlay.querySelector('#wmTogglePoi').onclick = (e) => { state.showPOIs = !state.showPOIs; e.currentTarget.classList.toggle('on', state.showPOIs) }

    overlay.querySelectorAll('[data-tab]').forEach((b) => {
      b.onclick = () => {
        state.tab = b.dataset.tab
        overlay.querySelectorAll('[data-tab]').forEach((x) => x.classList.toggle('on', x === b))
        renderList()
        if (state.tab === 'moscow') fitView(646000, -216000, 672000, -196000, 60)
        else if (state.tab === 'm1') fitView(-20000, -230000, 680000, 30000, 60)
        else if (state.tab === 'minsk' || state.tab === 'metro' || state.tab === 'transit') fitView(-8200, -5600, 8200, 5600, 60)
        else if (state.tab === 'belarus') fitView(-285000, -210000, 235000, 215000, 60)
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
        renderList(); return
      }
      const row = e.target.closest('[data-pid]')
      if (!row) return
      const poi = (state._streetHits || []).find((p) => p.id === row.dataset.pid) || allPOIs().find((p) => p.id === row.dataset.pid)
      if (!poi) return
      if (e.target.closest('[data-act="route"]')) setRoute(poi)
      else if (e.target.closest('[data-act="go"]')) {
        if (poi._osm && window.__g?.goTo) { toggle(false); window.__g.goTo(poi._osm) }
        else travelTo(poi)
      } else {
        state.cx = poi.x; state.cz = poi.z
        state.scale = poi.cat === 'street' ? 0.55 : poi.cat === 'metro' ? 0.36 : poi.cat === 'minsk' ? 0.28 : poi.cat === 'moscow' ? 0.14 : 0.045
        bgDirty = true
      }
    })

    overlay.querySelector('#wmFitAll').onclick = () => fitView(-30000, -230000, 685000, 35000, 50)
    overlay.querySelector('#wmFitBy').onclick = () => fitView(-285000, -210000, 235000, 215000, 50)
    overlay.querySelector('#wmFitMsk').onclick = () => fitView(646000, -216000, 672000, -196000, 50)
    overlay.querySelector('#wmFitMskBy').onclick = () => fitView(-8200, -5600, 8200, 5600, 50)
    overlay.querySelector('#wmMe').onclick = () => { const pw = playerWorld(); state.cx = pw.x; state.cz = pw.z; state.scale = max(state.scale, 0.24); bgDirty = true }
    overlay.querySelector('#wmZoomIn').onclick = () => { state.scale = min(2.2, state.scale * 1.45); bgDirty = true }
    overlay.querySelector('#wmZoomOut').onclick = () => { state.scale = max(0.001, state.scale / 1.45); bgDirty = true }

    let drag = null, moved = 0
    cv.addEventListener('pointerdown', (e) => { drag = [e.clientX, e.clientY]; moved = 0; cv.setPointerCapture(e.pointerId) })
    cv.addEventListener('pointermove', (e) => {
      if (!drag) return
      const dx = e.clientX - drag[0], dy = e.clientY - drag[1]
      moved += Math.abs(dx) + Math.abs(dy)
      state.cx -= dx / state.scale
      state.cz -= dy / state.scale
      drag = [e.clientX, e.clientY]
      bgDirty = true
    })
    cv.addEventListener('pointerup', (e) => {
      if (moved < 6) {
        const rect = cv.getBoundingClientRect()
        const mx = e.clientX - rect.left, my = e.clientY - rect.top
        const hit = state.showPOIs && allPOIs().find((p) => { const [sx, sy] = proj(p.x, p.z); return hypot(sx - mx, sy - my) < 13 })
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
      const rect = cv.getBoundingClientRect()
      const mx = e.clientX - rect.left, my = e.clientY - rect.top
      const [beforeX, beforeZ] = screenToWorld(mx, my)
      const factor = Math.pow(1.0015, -e.deltaY)
      state.scale = max(0.00075, min(2.2, state.scale * factor))
      const [afterX, afterZ] = screenToWorld(mx, my)
      state.cx += beforeX - afterX
      state.cz += beforeZ - afterZ
      bgDirty = true
    }, { passive: false })

    return overlay
  }

  // Draw matching dark-navy Russia/M1/Moscow OSM vector roads, Moskva River & city highlights
  function drawRussiaVector(W, H) {
    const data = Street.moscowData
    if (!data) return
    const padX = sidePadPx()
    const [viewX0, viewZ0] = screenToWorld(padX, 0)
    const [viewX1, viewZ1] = screenToWorld(W, H)
    if (viewX1 < 190000) return // entirely west of Smolensk/border

    ctx.save()
    ctx.lineCap = 'round'; ctx.lineJoin = 'round'

    // Subtle Moscow metropolitan halo & border demarcation line
    const [bx0, bz0] = proj(223620, -240000), [bx1, bz1] = proj(223620, 40000)
    ctx.save()
    ctx.setLineDash([8, 8])
    ctx.strokeStyle = 'rgba(0, 232, 255, 0.28)'; ctx.lineWidth = 2
    ctx.beginPath(); ctx.moveTo(bx0, bz0); ctx.lineTo(bx1, bz1); ctx.stroke()
    ctx.restore()

    // Moscow greenbelt park tint
    const [mcx, mcz] = proj(658500, -206000)
    const mRad = 18500 * state.scale
    if (mRad > 8) {
      const gr = ctx.createRadialGradient(mcx, mcz, mRad * 0.1, mcx, mcz, mRad)
      gr.addColorStop(0, 'rgba(28, 46, 86, 0.72)')
      gr.addColorStop(0.65, 'rgba(16, 36, 48, 0.45)')
      gr.addColorStop(1, 'rgba(7, 13, 31, 0)')
      ctx.fillStyle = gr
      ctx.beginPath(); ctx.arc(mcx, mcz, mRad, 0, PI * 2); ctx.fill()
    }

    const strokeSegs = (segs, col, lw) => {
      ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath()
      for (const seg of segs) {
        const pts = Array.isArray(seg[0]) ? seg : seg[2]
        if (!pts || pts.length < 2) continue
        let started = false
        for (const pt of pts) {
          if (pt[0] < viewX0 - 15000 || pt[0] > viewX1 + 15000 || pt[1] < viewZ0 - 15000 || pt[1] > viewZ1 + 15000) {
            started = false; continue
          }
          const [sx, sy] = proj(pt[0], pt[1])
          started ? ctx.lineTo(sx, sy) : (ctx.moveTo(sx, sy), started = true)
        }
      }
      ctx.stroke()
    }

    // Moskva River (exact same #1c4d8c water palette as original Belarus Px()!)
    if (data.river) strokeSegs(data.river, '#1f5da8', max(2.2, 130 * state.scale))
    // Moscow street network (exact same #8fa3d2 / #d5def5 road palette as Belarus Px()!)
    if (data.mscRoads) strokeSegs(data.mscRoads, '#9bb2e0', max(1.1, min(6.5, 22 * state.scale)))
    // M1 / E30 Belarus–Moscow Highway (signature golden #ffd98a highway glow!)
    if (data.m1) {
      strokeSegs(data.m1, 'rgba(255, 217, 138, 0.25)', max(5.5, min(14, 52 * state.scale)))
      strokeSegs(data.m1, '#ffd98a', max(2.2, min(7.5, 26 * state.scale)))
    }

    // Key Moscow/Smolensk city labels matching Belarus lF typography
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
    for (const [lbl, wx, wz, sz] of [
      ['МОСКВА', 659776, -206028, 17],
      ['СМОЛЕНСК', 294083, -98085, 13],
      ['ВЯЗЬМА', 441646, -145627, 11],
      ['МОЖАЙСК', 555397, -178133, 11],
      ['ГРАНИЦА РБ–РФ', 223620, -86905, 11],
    ]) {
      const [sx, sy] = proj(wx, wz)
      if (sx < padX || sx > W || sy < 0 || sy > H) continue
      ctx.font = `800 ${sz}px Unbounded, Manrope, sans-serif`
      ctx.lineWidth = 4; ctx.strokeStyle = '#070d1f'; ctx.strokeText(lbl, sx, sy - 14)
      ctx.fillStyle = lbl === 'МОСКВА' ? '#ffd98a' : '#dce8ff'; ctx.fillText(lbl, sx, sy - 14)
    }
    ctx.restore()
  }

  function draw() {
    if (!state.open || !cv || !ctx) return
    if (cv.width !== innerWidth || cv.height !== innerHeight) {
      cv.width = innerWidth; cv.height = innerHeight; bgDirty = true
    }
    const W = cv.width, H = cv.height
    const padX = sidePadPx()
    const g = window.__g

    // 1. ORIGINAL BUILT-IN BELARUS 1:1 VECTOR ENGINE (Px / Bx) — crisp dark navy, roads, water, parks, buildings, city names!
    const moreCache = g?.stepMapCache ? g.stepMapCache(8) : 0
    const offCx = state.cx - (padX * 0.5) / state.scale // compensate left sidebar so Px centers in visible canvas
    if (bgDirty && g?.renderVectorMap && !(bgJob && bgJob.t < 3)) {
      const off = document.createElement('canvas')
      off.width = W; off.height = H
      bgJob = {
        q: off, cx: offCx, cz: state.cz, s: state.scale, t: 0, more: moreCache,
        it: g.renderVectorMap(off.getContext('2d'), W, H, offCx, state.cz, state.scale, { labels: 1 }),
      }
      bgDirty = false
    }
    if (bgJob) {
      bgJob.t++
      const t0 = performance.now()
      let done = false
      while (performance.now() - t0 < 14 && !(done = bgJob.it.next().done)) {}
      if (done) {
        bgReady = bgJob
        bgJob = null
        if (moreCache || bgReady.more) bgDirty = true
      }
    }

    ctx.fillStyle = '#070d1f'
    ctx.fillRect(0, 0, W, H)

    if (bgReady) {
      const k = state.scale / bgReady.s
      const dw = bgReady.q.width * k, dh = bgReady.q.height * k
      ctx.imageSmoothingEnabled = true
      ctx.imageSmoothingQuality = 'high'
      ctx.drawImage(
        bgReady.q,
        W * 0.5 + (bgReady.cx - offCx) * state.scale - dw * 0.5,
        H * 0.5 + (bgReady.cz - state.cz) * state.scale - dh * 0.5,
        dw, dh,
      )
    }

    // 2. Seamless Dark Vector Russia / M1 / Moscow Layer
    drawRussiaVector(W, H)

    // 3. Rotated Exact Real Street Names along Minsk/Belarus Roads (original TN() magic!)
    const C = g?.C
    if (C && state.scale > 0.22) {
      const seenLbl = new Set()
      ctx.font = '700 12px Manrope, sans-serif'
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
      const viewSpan = (W + H) / state.scale
      const pw0 = playerWorld()
      if (hypot(state.cx - pw0.x, state.cz - pw0.z) < viewSpan + 8000) {
        for (const e of C.edges) {
          if (e[0] > 5 || !e[4] || e.length < 10) continue
          const ci = (e.length + 8) >> 1
          const [sx, sy] = proj(C.X[e[ci]] + C.ox, C.Z[e[ci]] + C.oz)
          if (sx < padX || sy < 0 || sx > W || sy > H) continue
          const cell = `${e[4]},${Math.round(sx / 280)},${Math.round(sy / 190)}`
          if (seenLbl.has(cell)) continue
          seenLbl.add(cell)
          let ang = Math.atan2(C.Z[e[ci]] - C.Z[e[ci - 1]], C.X[e[ci]] - C.X[e[ci - 1]])
          if (Math.abs(ang) > 1.57) ang += PI
          ctx.save(); ctx.translate(sx, sy); ctx.rotate(ang)
          ctx.lineWidth = 4; ctx.strokeStyle = '#070d1f'; ctx.fillStyle = '#e8f3ff'
          ctx.strokeText(C.strs[e[4]], 0, 0); ctx.fillText(C.strs[e[4]], 0, 0)
          ctx.restore()
        }
      }
    }

    // 4. Real 32 Minsktrans Bus / Trolleybus / Tram Route Polylines
    if (state.showTransit && state.scale >= 0.015 && Street.transitRoutes) {
      ctx.lineCap = 'round'; ctx.lineJoin = 'round'
      for (const r of Street.transitRoutes) {
        const isSel = state.selRoute === r.id
        if (state.selRoute && !isSel) continue
        if (!isSel && r.id.endsWith(':B')) continue
        ctx.strokeStyle = isSel ? '#ff7b00' : (r.mode === 'tram' ? 'rgba(0, 224, 240, 0.55)' : r.mode === 'trolleybus' ? 'rgba(38, 224, 128, 0.45)' : 'rgba(255, 200, 40, 0.45)')
        ctx.lineWidth = isSel ? 5.2 : 2.0
        ctx.beginPath()
        r.pts.forEach(([x, z], i) => { const [sx, sy] = proj(x, z); i ? ctx.lineTo(sx, sy) : ctx.moveTo(sx, sy) })
        ctx.stroke()
        if (isSel && state.scale >= 0.04) {
          for (const [stx, stz] of (r.stops || [])) {
            const [sx, sy] = proj(stx, stz)
            ctx.fillStyle = '#fff'; ctx.strokeStyle = '#ff7b00'; ctx.lineWidth = 2
            ctx.beginPath(); ctx.arc(sx, sy, 4, 0, PI * 2); ctx.fill(); ctx.stroke()
          }
        }
      }
    }

    // 5. Color-Coded Minsk Metro Lines M1 (Blue), M2 (Red), M3 (Green)
    if (state.showMetro && state.scale >= 0.012) {
      const mMap = new Map(getMetroPOIs().map((m) => [m.base, m]))
      ctx.lineCap = 'round'; ctx.lineJoin = 'round'
      for (const ln of METRO_LINES) {
        ctx.strokeStyle = ln.col
        ctx.lineWidth = max(2.6, min(5.5, state.scale * 24))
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

    // 6. Active GPS Route Animated Glowing Line
    const pw = playerWorld()
    if (state.route) {
      const [px0, py0] = proj(pw.x, pw.z), [rx0, ry0] = proj(state.route.x, state.route.z)
      ctx.save()
      ctx.setLineDash([12, 8]); ctx.lineDashOffset = -(performance.now() * 0.045)
      ctx.strokeStyle = '#00e8ff'; ctx.lineWidth = 4.2
      ctx.shadowColor = '#00e8ff'; ctx.shadowBlur = 10
      ctx.beginPath(); ctx.moveTo(px0, py0); ctx.lineTo(rx0, ry0); ctx.stroke()
      ctx.restore()
    }

    // 7. Metro Station Pins & Key Landmark Markers
    if (state.showPOIs) {
      for (const p of allPOIs()) {
        if (p.cat === 'metro' && (!state.showMetro || state.scale < 0.025)) continue
        const [sx, sy] = proj(p.x, p.z)
        if (sx < padX - 10 || sy < -10 || sx > W + 10 || sy > H + 10) continue
        if (p.cat === 'metro') {
          const col = p.line === 3 ? '#22d368' : p.line === 2 ? '#ff3444' : '#1c8cff'
          ctx.fillStyle = col; ctx.strokeStyle = '#070d1f'; ctx.lineWidth = 2
          ctx.beginPath(); ctx.arc(sx, sy, 5, 0, PI * 2); ctx.fill(); ctx.stroke()
          if (state.scale >= 0.14) {
            ctx.font = '700 11px Manrope, sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'
            ctx.lineWidth = 3.5; ctx.strokeStyle = '#070d1f'; ctx.strokeText(p.base, sx + 8, sy)
            ctx.fillStyle = '#e8f4ff'; ctx.fillText(p.base, sx + 8, sy)
          }
        } else {
          const col = p.cat === 'moscow' ? '#ff8818' : p.cat === 'm1' ? '#00e8ff' : '#a2ff00'
          ctx.fillStyle = col; ctx.strokeStyle = '#070d1f'; ctx.lineWidth = 2.5
          ctx.beginPath(); ctx.arc(sx, sy, 6, 0, PI * 2); ctx.fill(); ctx.stroke()
          if (state.scale >= 0.08 && p.cat !== 'belarus') {
            ctx.font = '700 11px Manrope, sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'
            ctx.lineWidth = 3.5; ctx.strokeStyle = '#070d1f'; ctx.strokeText(p.name.split('·')[0].trim(), sx + 9, sy)
            ctx.fillStyle = '#ffffff'; ctx.fillText(p.name.split('·')[0].trim(), sx + 9, sy)
          }
        }
      }
    }

    // 8. Live Moving Minsktrans Vehicles
    if (state.showTransit && state.scale >= 0.05 && Street.transitFleet) {
      const ox = g?.C?.ox || 0, oz = g?.C?.oz || 0
      for (const v of Street.transitFleet) {
        if (!v.x && !v.z) continue
        const [sx, sy] = proj(v.x + ox, v.z + oz)
        if (sx < padX || sx > W || sy < 0 || sy > H) continue
        const col = v.route.type === 'tram' ? '#00c4dc' : v.route.type === 'bkm433' ? '#1ecc70' : '#f0b810'
        ctx.fillStyle = col; ctx.strokeStyle = '#070d1f'; ctx.lineWidth = 1.8
        ctx.beginPath(); ctx.arc(sx, sy, 8.5, 0, PI * 2); ctx.fill(); ctx.stroke()
        ctx.fillStyle = '#050814'; ctx.font = '900 9px Manrope, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
        ctx.fillText(v.route.num, sx, sy + 0.5)
      }
    }

    // 9. Player Car Glowing Telemetry Arrow
    const [ux, uy] = proj(pw.x, pw.z)
    ctx.save(); ctx.translate(ux, uy); ctx.rotate(pw.a)
    ctx.shadowColor = '#00e8ff'; ctx.shadowBlur = 12
    ctx.fillStyle = '#00e8ff'; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2.8
    ctx.beginPath(); ctx.moveTo(15, 0); ctx.lineTo(-10, -9); ctx.lineTo(-5, 0); ctx.lineTo(-10, 9); ctx.closePath()
    ctx.fill(); ctx.stroke(); ctx.restore()

    // Scale bar cleanly positioned above bottom toolbar
    const barM = state.scale > 0.35 ? 100 : state.scale > 0.08 ? 500 : state.scale > 0.02 ? 2000 : state.scale > 0.005 ? 10000 : 50000
    const barPx = barM * state.scale
    ctx.fillStyle = 'rgba(7, 13, 31, 0.82)'
    ctx.fillRect(W - barPx - 28, H - 88, barPx + 16, 24)
    ctx.strokeStyle = '#00e8ff'; ctx.lineWidth = 2.5
    ctx.beginPath(); ctx.moveTo(W - barPx - 20, H - 70); ctx.lineTo(W - 20, H - 70); ctx.stroke()
    ctx.fillStyle = '#cfe8ff'; ctx.font = '700 11px Manrope, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'bottom'
    ctx.fillText(barM >= 1000 ? `${barM / 1000} км` : `${barM} м`, W - barPx * 0.5 - 20, H - 74)

    if (state.open) raf = requestAnimationFrame(draw)
  }

  // Keep Russia/Moscow minimap #mm clean using real OSM vectors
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
      ctxM.fillStyle = '#070d1f'; ctxM.fillRect(0, 0, w, h)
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
      if (Street.moscowData.river) stroke(Street.moscowData.river, '#1c4d8c', 15)
      if (Street.moscowData.mscRoads) stroke(Street.moscowData.mscRoads, '#8fa3d2', 7)
      if (Street.moscowData.m1) stroke(Street.moscowData.m1, '#ffd98a', 8)
      ctxM.fillStyle = '#00e8ff'; ctxM.strokeStyle = '#fff'; ctxM.lineWidth = 5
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
      if (pw.x > 630000) fitView(648000, -215000, 670000, -197000, 60)
      else if (pw.x < 30000) fitView(pw.x - 4200, pw.z - 2800, pw.x + 4200, pw.z + 2800, 60)
      else fitView(-20000, -230000, 680000, 30000, 60)
      bgDirty = true
      renderList()
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(draw)
    } else {
      cancelAnimationFrame(raf)
    }
  }

  Street.worldMap = { toggle, setRoute, travelTo, fitView, state }
  addEventListener('keydown', (e) => {
    if (['INPUT', 'SELECT', 'TEXTAREA'].includes(e.target.tagName)) return
    if (e.code === 'KeyM' && window.__g?.S?.mode === 'play') { e.preventDefault(); e.stopImmediatePropagation(); toggle() }
    else if (e.code === 'Escape' && state.open) { e.preventDefault(); e.stopImmediatePropagation(); toggle(false) }
  }, true)
})()
