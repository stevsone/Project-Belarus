// Overhauled Interactive GPS World Map & Navigator (Belarus 1:1 + Russia Border + M1 «Беларусь» + Moscow 1:1!)
// Features:
// - Real OSM Belarus border, real M1 E30 highway corridor (Minsk → Orsha → Красная Горка → Smolensk → Vyazma → Mozhaisk → Moscow),
//   real Moskva River & Moscow road rings/arterials, all 36 Minsk Metro stations (L1/L2/L3 color-coded), Belarus castles & cities!
// - Sleek dark-glass Navigator sidebar with tabs (Всё / Москва / М1 / Минск / Метро / Беларусь), live search, exact km distance,
//   1-click GPS route line (shown on BOTH big map & circular minimap rim!) and instant Fast Travel!
;(() => {
  const { hypot, cos, sin, PI, max, min } = Math

  const BELARUS_POIS = [
    { id: 'gates',    cat: 'minsk',   name: 'Ворота Минска и Вокзал',      sub: 'Минск · Привокзальная пл.',      x: -600,    z: 760,     a: 1.9 },
    { id: 'galleria', cat: 'minsk',   name: 'Galleria Minsk и Royal Plaza',sub: 'Минск · пр. Победителей 7А/9',   x: -745,    z: -870,    a: -0.6 },
    { id: 'stella',   cat: 'minsk',   name: 'Стела «Минск — город-герой»', sub: 'Минск · Музей ВОВ, Машерова',    x: -1495,   z: -1755,   a: -0.6 },
    { id: 'okt',      cat: 'minsk',   name: 'Октябрьская площадь',         sub: 'Минск · пр. Независимости',      x: 18,      z: -222,    a: -0.72 },
    { id: 'pobedy',   cat: 'minsk',   name: 'Площадь Победы',              sub: 'Минск · Обелиск и Вечный огонь', x: 760,     z: -850,    a: -0.75 },
    { id: 'rakov',    cat: 'minsk',   name: 'Раковский кирмаш / ЖК Гулливер', sub: 'Минск · м. Пушкинская',       x: -4585,   z: -840,    a: 0.0 },
    { id: 'lib',      cat: 'minsk',   name: 'Национальная библиотека',     sub: 'Минск · Алмаз знаний',           x: 5490,    z: -3290,   a: -0.7 },
    { id: 'mmir',     cat: 'minsk',   name: 'Минск-Мир · МФЦ и Авиа Молл', sub: 'Минск · 5 зеркальных башен',     x: -920,    z: 3690,    a: 0.0 },
    { id: 'arena',    cat: 'minsk',   name: 'Минск-Арена',                 sub: 'Минск · пр. Победителей',        x: -5110,   z: -3960,   a: -0.5 },
    { id: 'msq',      cat: 'minsk',   name: 'Национальный аэропорт (MSQ)', sub: 'Минск · Терминал и КДП',         x: 30760,   z: 2040,    a: 0.28 },
    { id: 'brest',    cat: 'belarus', name: 'Брестская крепость',          sub: 'Брест · 329 км от Минска',       x: -266420, z: 194800,  a: null },
    { id: 'grodno',   cat: 'belarus', name: 'Гродно',                      sub: 'Старый замок · Запад РБ',        x: -245680, z: 17663,   a: null },
    { id: 'vitebsk',  cat: 'belarus', name: 'Витебск',                     sub: 'Север РБ · рядом с границей РФ', x: 168085,  z: -147126, a: null },
    { id: 'mir',      cat: 'belarus', name: 'Мирский замок',               sub: 'ЮНЕСКО · Гродненская обл.',      x: -72252,  z: 49441,   a: -0.58 },
    { id: 'nesvizh',  cat: 'belarus', name: 'Несвижский замок',            sub: 'ЮНЕСКО · Минская обл.',          x: -58066,  z: 74988,   a: 0.34 },
    { id: 'lida',     cat: 'belarus', name: 'Лидский замок',               sub: 'Гродненская обл.',               x: -148092, z: -882,    a: -2.1 },
    { id: 'polotsk',  cat: 'belarus', name: 'Полоцк · София',              sub: 'Древнейший город Беларуси',      x: 75490,   z: -177158, a: -1.4 },
    { id: 'kurgan',   cat: 'belarus', name: 'Курган Славы',                sub: 'По дороге в аэропорт MSQ',       x: 22077,   z: -13211,  a: -0.8 },
    { id: 'khatyn',   cat: 'belarus', name: 'Хатынь',                      sub: 'Мемориальный комплекс',          x: 24806,   z: -48436,  a: -0.7 },
  ]

  // Deduplicated 36 Minsk Metro station anchors (colored by line!)
  const LINE2 = /Каменная|Кунцевщина|Спортивная|Пушкинская|Молодёжная|Фрунзенская|Немига|Купаловская|Первомайская|Пролетарская|Тракторный|Партизанская|Автозаводская|Могилёвская/
  const LINE3 = /Юбилейная|Богушевича|Вокзальная|Ковальская|Аэродромная|Неморшанский|Слуцкий/
  function getMetroPOIs() {
    const seen = new Set()
    const out = []
    for (const [x, z, a, name] of (Street.minsk?.entrances || [])) {
      const baseName = name.split('/')[0]
      if (seen.has(baseName)) continue
      seen.add(baseName)
      const line = LINE3.test(baseName) ? 3 : LINE2.test(baseName) ? 2 : 1
      out.push({ id: 'm_' + baseName, cat: 'metro', line, name: 'м. ' + baseName, sub: `Минское метро · Линия ${line}`, x, z, a })
    }
    return out
  }

  // Approximate MKAD ring polygon for clear Moscow orbital map readout
  const MKAD_RING = Array.from({ length: 48 }, (_, i) => {
    const a = (i / 48) * PI * 2
    return [659776 + cos(a) * 16500, -206028 + sin(a) * 18200]
  })

  const state = {
    open: false,
    cx: 260000,   // world X center
    cz: -100000,  // world Z center
    scale: 0.00145, // px per meter
    tab: 'all',
    query: '',
    route: null,  // { name, x, z, cat }
    hover: null,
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

  function regionLabel(wx) {
    if (wx > 642000) return '🇷🇺 Россия · Москва'
    if (wx > 500000) return '🇷🇺 Россия · Московская обл. (М1)'
    if (wx > 224000) return '🇷🇺 Россия · Смоленская обл. (М1)'
    if (wx > 218000) return '🛂 Граница РБ–РФ · Красная Горка'
    return '🇧🇾 Республика Беларусь'
  }

  function fitView(x0, z0, x1, z1, pad = 90) {
    const w = (cv?.width || innerWidth) - (innerWidth > 760 ? 340 : 40) - pad * 2
    const h = (cv?.height || innerHeight) - pad * 2
    state.cx = (x0 + x1) * 0.5
    state.cz = (z0 + z1) * 0.5
    state.scale = max(0.00055, min(1.5, min(w / max(1, x1 - x0), h / max(1, z1 - z0))))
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
      window.__g?.toast?.('GPS Маршрут проложен', `${poi.name} · ${km} км`, 2.0)
    }
  }

  function travelTo(poi) {
    toggle(false)
    window.__g?.travel?.(poi.x, poi.z, { name: poi.name, a: poi.a ?? null, snap: poi.x < 395000 })
  }

  function renderList() {
    if (!listEl) return
    const pw = playerWorld()
    const q = state.query.trim().toLowerCase()
    const items = allPOIs().filter((p) => {
      if (state.tab !== 'all' && p.cat !== state.tab) return false
      if (q && !(p.name.toLowerCase().includes(q) || (p.sub || '').toLowerCase().includes(q))) return false
      return true
    })
    listEl.innerHTML = items.map((p) => {
      const distKm = hypot(p.x - pw.x, p.z - pw.z) / 1000
      const dStr = distKm < 1 ? `${Math.round(distKm * 1000)} м` : `${distKm.toFixed(distKm > 30 ? 0 : 1)} км`
      const badge = p.cat === 'moscow' ? '🇷🇺' : p.cat === 'm1' ? '🛣' : p.cat === 'metro' ? 'Ⓜ' : p.cat === 'minsk' ? '🏙' : '🇧🇾'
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
        : `<div><b>GPS:</b> выберите точку для маршрута</div>`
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
          <div><h2>PROJECT BELARUS</h2><small>НАВИГАТОР · БЕЛАРУСЬ — М1 — МОСКВА</small></div>
          <button id="wmClose" class="u-back-btn">✕</button>
        </div>
        <div class="wm-search"><input id="wmSearch" placeholder="Поиск города, метро, Москвы..." spellcheck="false"></div>
        <div class="wm-tabs">
          <button data-tab="all" class="on">Всё</button>
          <button data-tab="moscow">Москва</button>
          <button data-tab="m1">М1 / РФ</button>
          <button data-tab="minsk">Минск</button>
          <button data-tab="metro">Метро</button>
          <button data-tab="belarus">Беларусь</button>
        </div>
        <div id="wmList" class="wm-list"></div>
        <div id="wmFoot" class="wm-foot"></div>
      </aside>
      <div class="wm-controls">
        <button id="wmFitAll" title="Вся трасса Минск — Москва">🛣 Минск–Москва</button>
        <button id="wmFitMsk" title="Приблизить Москву">🏛 Москва</button>
        <button id="wmFitMskBy" title="Приблизить Минск">🏙 Минск</button>
        <button id="wmMe" title="К автомобилю">⌖ Авто</button>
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
    overlay.querySelectorAll('[data-tab]').forEach((b) => {
      b.onclick = () => {
        state.tab = b.dataset.tab
        overlay.querySelectorAll('[data-tab]').forEach((x) => x.classList.toggle('on', x === b))
        renderList()
        if (state.tab === 'moscow') fitView(640000, -219000, 675000, -193000, 60)
        else if (state.tab === 'm1') fitView(-10000, -225000, 670000, 20000, 70)
        else if (state.tab === 'minsk' || state.tab === 'metro') fitView(-9500, -6500, 9500, 7000, 70)
        else if (state.tab === 'belarus') fitView(-290000, -210000, 240000, 220000, 60)
      }
    })
    listEl.addEventListener('click', (e) => {
      const row = e.target.closest('[data-pid]')
      if (!row) return
      const poi = allPOIs().find((p) => p.id === row.dataset.pid)
      if (!poi) return
      if (e.target.closest('[data-act="route"]')) {
        setRoute(poi)
      } else if (e.target.closest('[data-act="go"]')) {
        travelTo(poi)
      } else {
        state.cx = poi.x; state.cz = poi.z
        state.scale = poi.cat === 'metro' ? 0.14 : poi.cat === 'minsk' ? 0.08 : poi.cat === 'moscow' ? 0.07 : 0.008
        draw()
      }
    })

    overlay.querySelector('#wmFitAll').onclick = () => fitView(-30000, -230000, 680000, 40000, 60)
    overlay.querySelector('#wmFitMsk').onclick = () => fitView(640000, -219000, 676000, -192000, 60)
    overlay.querySelector('#wmFitMskBy').onclick = () => fitView(-9000, -6500, 9000, 7000, 60)
    overlay.querySelector('#wmMe').onclick = () => { const pw = playerWorld(); state.cx = pw.x; state.cz = pw.z; state.scale = max(state.scale, 0.04); draw() }
    overlay.querySelector('#wmZoomIn').onclick = () => { state.scale = min(1.8, state.scale * 1.55); draw() }
    overlay.querySelector('#wmZoomOut').onclick = () => { state.scale = max(0.0005, state.scale / 1.55); draw() }

    // Pan / Click / Wheel zoom!
    let drag = null, moved = 0
    cv.addEventListener('pointerdown', (e) => { drag = [e.clientX, e.clientY]; moved = 0; cv.setPointerCapture(e.pointerId) })
    cv.addEventListener('pointermove', (e) => {
      if (!drag) return
      moved += Math.abs(e.clientX - drag[0]) + Math.abs(e.clientY - drag[1])
      state.cx -= (e.clientX - drag[0]) / state.scale
      state.cz -= (e.clientY - drag[1]) / state.scale
      drag = [e.clientX, e.clientY]
      draw()
    })
    cv.addEventListener('pointerup', (e) => {
      if (moved < 6) {
        const rect = cv.getBoundingClientRect()
        const mx = e.clientX - rect.left, my = e.clientY - rect.top
        const hit = allPOIs().find((p) => {
          const [sx, sy] = proj(p.x, p.z)
          return hypot(sx - mx, sy - my) < 16
        })
        if (hit) travelTo(hit)
      }
      drag = null
    })
    cv.addEventListener('wheel', (e) => {
      e.preventDefault()
      const factor = Math.exp(-e.deltaY * 0.0014)
      const ns = max(0.0005, min(1.8, state.scale * factor))
      const rect = cv.getBoundingClientRect()
      const ox = e.clientX - rect.left - rect.width * 0.5
      const oy = e.clientY - rect.top - rect.height * 0.5
      state.cx += ox / state.scale - ox / ns
      state.cz += oy / state.scale - oy / ns
      state.scale = ns
      draw()
    }, { passive: false })

    return overlay
  }

  function proj(wx, wz) {
    const sidePad = innerWidth > 760 ? 310 : 0
    const cxScreen = sidePad + (cv.width - sidePad) * 0.5
    const cyScreen = cv.height * 0.5
    return [cxScreen + (wx - state.cx) * state.scale, cyScreen + (wz - state.cz) * state.scale]
  }

  function drawLines(segs, stroke, lw) {
    ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.beginPath()
    for (const seg of segs) {
      const pts = Array.isArray(seg[0]) ? seg : seg[2]
      if (!pts || pts.length < 2) continue
      const [x0, y0] = proj(pts[0][0], pts[0][1])
      ctx.moveTo(x0, y0)
      for (let i = 1; i < pts.length; i++) {
        const [x, y] = proj(pts[i][0], pts[i][1])
        ctx.lineTo(x, y)
      }
    }
    ctx.stroke()
  }

  function draw() {
    if (!state.open || !cv || !ctx) return
    if (cv.width !== innerWidth || cv.height !== innerHeight) { cv.width = innerWidth; cv.height = innerHeight }
    const W = cv.width, H = cv.height, s = state.scale
    // Deep stylized satellite-dark background
    const bg = ctx.createLinearGradient(0, 0, W, H)
    bg.addColorStop(0, '#060c1b'); bg.addColorStop(0.55, '#091428'); bg.addColorStop(1, '#0c1a30')
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H)

    // Faint tactical coordinate grid
    ctx.strokeStyle = 'rgba(100,150,220,0.06)'; ctx.lineWidth = 1
    const stepM = s > 0.05 ? 1000 : s > 0.008 ? 10000 : 100000
    const xStart = Math.floor((state.cx - W / s) / stepM) * stepM
    const xEnd = Math.ceil((state.cx + W / s) / stepM) * stepM
    const zStart = Math.floor((state.cz - H / s) / stepM) * stepM
    const zEnd = Math.ceil((state.cz + H / s) / stepM) * stepM
    ctx.beginPath()
    for (let x = xStart; x <= xEnd; x += stepM) { const [sx] = proj(x, 0); ctx.moveTo(sx, 0); ctx.lineTo(sx, H) }
    for (let z = zStart; z <= zEnd; z += stepM) { const [, sy] = proj(0, z); ctx.moveTo(0, sy); ctx.lineTo(W, sy) }
    ctx.stroke()

    // Country watermark labels
    if (s < 0.015) {
      ctx.font = '800 32px Unbounded, sans-serif'; ctx.textAlign = 'center'
      const [bx, by] = proj(-45000, 45000)
      ctx.fillStyle = 'rgba(20, 200, 120, 0.14)'; ctx.fillText('БЕЛАРУСЬ', bx, by)
      const [rx, ry] = proj(460000, -105000)
      ctx.fillStyle = 'rgba(80, 160, 255, 0.16)'; ctx.fillText('РОССИЯ', rx, ry)
    }

    const data = Street.moscowData
    ctx.lineCap = 'round'; ctx.lineJoin = 'round'

    // Real OpenStreetMap Belarus State Border!
    if (data?.border) drawLines(data.border, 'rgba(0, 232, 160, 0.48)', max(1.4, min(3.2, s * 1200)))

    // Moscow orbital MKAD outline & real OSM avenues + Moskva River!
    ctx.strokeStyle = 'rgba(255, 190, 70, 0.55)'; ctx.lineWidth = max(1.6, min(4.5, s * 180))
    ctx.beginPath()
    MKAD_RING.forEach(([x, z], i) => { const [sx, sy] = proj(x, z); i ? ctx.lineTo(sx, sy) : ctx.moveTo(sx, sy) })
    ctx.closePath(); ctx.stroke()
    if (data?.mscRoads && s > 0.0025) drawLines(data.mscRoads, 'rgba(180,210,255,0.45)', max(1, min(3.2, s * 75)))
    if (data?.river) drawLines(data.river, 'rgba(30,150,255,0.82)', max(2, min(14, s * 220)))

    // Glowing Real M1 «Беларусь» (E30) Highway Corridor — Minsk → Border → Smolensk → Moscow!
    if (data?.m1) {
      drawLines(data.m1, 'rgba(0, 232, 255, 0.25)', max(5, min(11, s * 250)))
      drawLines(data.m1, '#00e8ff', max(2.2, min(4.2, s * 110)))
    }

    // Active GPS Route dashed neon-lime polyline!
    const pw = playerWorld()
    if (state.route) {
      const [px, py] = proj(pw.x, pw.z)
      const [rx, ry] = proj(state.route.x, state.route.z)
      ctx.save()
      ctx.setLineDash([12, 8]); ctx.lineDashOffset = -(performance.now() * 0.04)
      ctx.strokeStyle = '#a2ff00'; ctx.lineWidth = 4
      ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(rx, ry); ctx.stroke()
      ctx.restore()
    }

    // Draw POI Markers & Smart Collision-Free Labels!
    const sideMinX = innerWidth > 760 ? 330 : 12
    const ptsScreen = []
    for (const p of allPOIs()) {
      if (p.cat === 'metro' && s < 0.025) continue
      const [sx, sy] = proj(p.x, p.z)
      if (sx < -40 || sy < -40 || sx > W + 40 || sy > H + 40) continue
      ptsScreen.push([sx, sy, p])
    }
    const labelBoxes = ptsScreen.map(([sx, sy]) => [sx - 8, sy - 8, sx + 8, sy + 8])
    const canLabel = (sx, sy, labelW, selfIdx) => {
      const lx = sx + 13
      if (lx < sideMinX || lx + labelW > W - 12 || sy < 14 || sy > H - 14) return false
      const x1 = lx - 2, y1 = sy - 9, x2 = lx + labelW + 3, y2 = sy + 9
      for (let i = 0; i < labelBoxes.length; i++) {
        if (i === selfIdx) continue
        const [bx1, by1, bx2, by2] = labelBoxes[i]
        if (x1 < bx2 && x2 > bx1 && y1 < by2 && y2 > by1) return false
      }
      labelBoxes.push([x1, y1, x2, y2]); return true
    }
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle'
    // Prioritize flagship landmarks first
    ptsScreen.sort((a, b) => {
      const pr = (p) => (p.id === 'kremlin' || p.id === 'border' || p.id === 'gates' ? 0 : p.id === 'mcity' || p.id === 'msu' || p.id === 'ostankino' || p.id === 'smolensk' ? 1 : p.cat === 'metro' ? 3 : 2)
      return pr(a[2]) - pr(b[2])
    })
    for (let idx = 0; idx < ptsScreen.length; idx++) {
      const [sx, sy, p] = ptsScreen[idx]
      const col = p.cat === 'metro'
        ? (p.line === 3 ? '#16a34a' : p.line === 2 ? '#ef4444' : '#3b82f6')
        : p.cat === 'moscow' ? '#ff9d2e'
        : p.cat === 'm1' ? '#00e8ff'
        : p.cat === 'minsk' ? '#a2ff00'
        : '#38d9a9'
      ctx.fillStyle = col; ctx.strokeStyle = '#050814'; ctx.lineWidth = 2.5
      ctx.beginPath(); ctx.arc(sx, sy, p.cat === 'metro' ? 5.5 : 7, 0, PI * 2); ctx.fill(); ctx.stroke()
      if (p.cat !== 'metro' || s > 0.06) {
        ctx.font = p.id === 'kremlin' || p.id === 'border' || p.id === 'gates' ? '800 13px Unbounded, sans-serif' : '700 11.5px Manrope, sans-serif'
        const tw = ctx.measureText(p.name).width
        if (canLabel(sx, sy, tw, -1)) {
          ctx.strokeStyle = 'rgba(5,8,20,0.92)'; ctx.lineWidth = 4
          ctx.strokeText(p.name, sx + 13, sy)
          ctx.fillStyle = '#f2f7ff'
          ctx.fillText(p.name, sx + 13, sy)
        }
      }
    }

    // Live Player Car Heading Arrow! (game.js forward = [cos(a), sin(a)])
    const [ux, uy] = proj(pw.x, pw.z)
    ctx.save(); ctx.translate(ux, uy); ctx.rotate(pw.a)
    ctx.fillStyle = '#00e8ff'; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2.5
    ctx.beginPath(); ctx.moveTo(13, 0); ctx.lineTo(-9, -8); ctx.lineTo(-5, 0); ctx.lineTo(-9, 8); ctx.closePath()
    ctx.fill(); ctx.stroke(); ctx.restore()

    if (state.open && state.route) raf = requestAnimationFrame(draw)
  }

  // Draw live OSM Moscow streets/river + GPS direction blip on corner circular minimap!
  Street.updateMapHud = () => {
    const mm = document.getElementById('mm')
    if (!mm) return
    const ctxM = mm.getContext('2d')
    if (!ctxM) return
    const pw = playerWorld()
    const w = mm.width, h = mm.height, cx = w * 0.5, cy = h * 0.5

    // When driving in Moscow / Russia beyond Belarus tiles, draw real OSM roads, Moskva River & landmarks live!
    if (pw.x > 221000 && Street.moscowData) {
      const g = window.__g
      const sc = g?.S?.view === 2 ? 0.065 : 0.14
      const pyC = h * 0.62
      ctxM.save()
      ctxM.setTransform(1, 0, 0, 1, 0, 0)
      ctxM.fillStyle = '#0a1428'; ctxM.fillRect(0, 0, w, h)
      ctxM.beginPath(); ctxM.arc(cx, cy, cx - 2, 0, PI * 2); ctxM.clip()
      // Subtle radar rings
      ctxM.strokeStyle = 'rgba(110,160,230,0.12)'; ctxM.lineWidth = 2
      ctxM.beginPath(); ctxM.arc(cx, pyC, 65, 0, PI * 2); ctxM.stroke()
      ctxM.beginPath(); ctxM.arc(cx, pyC, 130, 0, PI * 2); ctxM.stroke()

      const ca = cos(-pw.a - PI / 2), sa = sin(-pw.a - PI / 2)
      const pt = (x, z) => {
        const dx = x - pw.x, dz = z - pw.z
        return [cx + (dx * ca - dz * sa) * sc, pyC + (dx * sa + dz * ca) * sc]
      }
      const stroke = (segs, col, lw) => {
        ctxM.strokeStyle = col; ctxM.lineWidth = lw; ctxM.lineCap = 'round'; ctxM.lineJoin = 'round'
        ctxM.beginPath()
        for (const seg of segs) {
          const pts = Array.isArray(seg[0]) ? seg : seg[2]
          if (!pts || pts.length < 2) continue
          let started = false
          for (let i = 0; i < pts.length; i++) {
            const p0 = pts[i]
            if (Math.abs(p0[0] - pw.x) > 8500 || Math.abs(p0[1] - pw.z) > 8500) { started = false; continue }
            const [sx, sy] = pt(p0[0], p0[1])
            if (!started) { ctxM.moveTo(sx, sy); started = true } else ctxM.lineTo(sx, sy)
          }
        }
        ctxM.stroke()
      }
      if (Street.moscowData.river) stroke(Street.moscowData.river, '#1c6ab8', 15)
      if (Street.moscowData.border) stroke(Street.moscowData.border, 'rgba(0,232,160,0.55)', 5)
      if (Street.moscowData.mscRoads) stroke(Street.moscowData.mscRoads, '#6283b8', 7)
      if (Street.moscowData.m1) stroke(Street.moscowData.m1, '#00d8ff', 8)
      if (state.route) {
        const [rx, ry] = pt(state.route.x, state.route.z)
        ctxM.save(); ctxM.setLineDash([10, 8]); ctxM.strokeStyle = '#a2ff00'; ctxM.lineWidth = 6
        ctxM.beginPath(); ctxM.moveTo(cx, pyC); ctxM.lineTo(rx, ry); ctxM.stroke(); ctxM.restore()
      }
      for (const poi of (Street.russiaPOIs || [])) {
        const [sx, sy] = pt(poi.x, poi.z)
        if (hypot(sx - cx, sy - cy) < cx - 14) {
          ctxM.fillStyle = poi.cat === 'm1' ? '#00e8ff' : '#ff9d2e'
          ctxM.strokeStyle = '#050814'; ctxM.lineWidth = 2.5
          ctxM.beginPath(); ctxM.arc(sx, sy, 8, 0, PI * 2); ctxM.fill(); ctxM.stroke()
        }
      }
      // Player arrow matching game.js
      ctxM.fillStyle = '#3a7bff'; ctxM.strokeStyle = '#fff'; ctxM.lineWidth = 5
      ctxM.beginPath(); ctxM.moveTo(cx, pyC - 22); ctxM.lineTo(cx + 16, pyC + 16); ctxM.lineTo(cx, pyC + 7); ctxM.lineTo(cx - 16, pyC + 16); ctxM.closePath()
      ctxM.stroke(); ctxM.fill()
      ctxM.restore()
    }

    if (state.route) {
      const ang = Math.atan2(state.route.z - pw.z, state.route.x - pw.x) - pw.a - PI / 2
      const r = w * 0.455
      const x = cx + cos(ang) * r, y = cy + sin(ang) * r
      ctxM.save()
      ctxM.fillStyle = '#a2ff00'; ctxM.strokeStyle = '#050814'; ctxM.lineWidth = 4
      ctxM.beginPath(); ctxM.arc(x, y, 11, 0, PI * 2); ctxM.fill(); ctxM.stroke()
      ctxM.restore()
    }
  }

  function toggle(force) {
    ensureUI()
    const next = typeof force === 'boolean' ? force : !state.open
    state.open = next
    overlay.classList.toggle('open', next)
    const g = window.__g
    if (g?.S) g.S.map = next
    if (next) {
      const pw = playerWorld()
      // Show corridor overview on first open if near Minsk, or local view if in Moscow!
      if (pw.x > 630000) fitView(640000, -219000, 676000, -192000, 60)
      else fitView(-30000, -230000, 680000, 40000, 60)
      renderList()
      draw()
    } else {
      cancelAnimationFrame(raf)
    }
  }

  Street.worldMap = { toggle, setRoute, travelTo, fitView, state }

  // Intercept M key (capture phase!) to open our NEW GPS World Map instead of the legacy bare canvas!
  addEventListener('keydown', (e) => {
    if (['INPUT', 'SELECT', 'TEXTAREA'].includes(e.target.tagName)) return
    if (e.code === 'KeyM' && window.__g?.S?.mode === 'play') {
      e.preventDefault(); e.stopImmediatePropagation()
      toggle()
    } else if (e.code === 'Escape' && state.open) {
      e.preventDefault(); e.stopImmediatePropagation()
      toggle(false)
    }
  }, true)
})()
