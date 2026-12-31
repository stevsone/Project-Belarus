// NFS Underground 1 & 2 Inspired Menu, Garage, Tuning, Map/Weather, Online Lobby & Quick HUD Bar
Street.init = () => {
  const api = window.__g,
    $ = (s) => document.querySelector(s),
    menu = $('#menu'),
    old = menu.querySelector('.t')

  const options = {
    vinyl:  ['Покрытие', ['Металлик', 'Перламутр', 'Матовый', 'Blacklist Винил']],
    lamps:  ['Огни фар', Street.lampColors.map((x) => x.name)],
    stance: ['Подвеска', ['Сток', 'Спорт −3см', 'Стенс −6см']],
    rim:    ['Диски', ['Завод', 'Графит', 'Бронза', 'Белые']],
    motor:  ['Двигатель', ['Сток', 'Спорт', 'Про', 'Гонка']],
    turbo:  ['Наддув / Турбо', ['Сток', 'Спорт', 'Про', 'Гонка']],
    tires:  ['Шины / Сцепление', ['Сток', 'Спорт', 'Про', 'Слик']],
    brakes: ['Тормоза', ['Сток', 'Спорт', 'Про', 'Керамика']],
    nitro:  ['Нитро (NOS)', ['Выкл.', 'Баллон I', 'Баллон II', 'Баллон III']],
  }

  const paintNames = [
    'Серебро', 'Неон Циан', 'Кармин', 'Кобальт', 'Янтарь GT', 'Лайм NOS',
    'Ультрафиолет', 'Перламутр', 'Графит', 'Маджента', 'Обсидиан', 'Океан',
    'Индиго', 'Изумруд', 'Бронза', 'Титан',
  ]

  let page = 'home',
    prev = 'menu',
    start = api.SPOTS()[0][0],
    totals = {},
    timer = 0,
    lastDmg = 0

  try {
    totals = JSON.parse(localStorage.byStats4) || {}
  } catch {}
  const profile = () => api.P.sp
  const record = () => (totals[profile().id] ??= { meters: 0, top: 0, points: 0, fines: 0 })
  const saveStats = () => {
    try {
      localStorage.byStats4 = JSON.stringify(totals)
    } catch {}
  }
  addEventListener('pagehide', saveStats)

  // Inject sleek NFS Underground 1/2 UI structure into #menu
  menu.insertAdjacentHTML(
    'beforeend',
    `
    <canvas id="studio" aria-label="3D шоурум автомобиля"></canvas>

    <header id="uTopbar">
      <div class="u-brand">
        <div class="u-brand-main">PROJECT BELARUS</div>
        <div class="u-brand-sub">UNDERGROUND EDITION · MINSK 1:1</div>
      </div>
      <div class="u-top-pills">
        <button class="u-pill" data-wxquick="day"><span>☀ День</span></button>
        <button class="u-pill" data-wxquick="evening"><span>🌆 Закат</span></button>
        <button class="u-pill" data-wxquick="night"><span>🌙 Ночь</span></button>
        <button class="u-pill" data-wxquick="rain"><span>🌧 Дождь</span></button>
        <button class="u-pill" data-wxquick="snow"><span>❄ Снег</span></button>
        <button class="u-pill" data-nav="online" id="uTopOnline"><span><i class="u-dot" id="uNetDot"></i><b id="uNetLbl">Онлайн</b></span></button>
      </div>
    </header>

    <nav id="uHomePanel" aria-label="Главное меню">
      <button class="u-nav-btn primary" data-cmd="play">
        <span class="u-ico">🏁</span>
        <div><b>Поездка в город</b><small id="uHomeSpot">Свободный заезд · Минск 1:1</small></div>
      </button>
      <button class="u-nav-btn" data-nav="fleet">
        <span class="u-ico">🏎</span>
        <div><b>Выбор машины</b><small>16 авто Blacklist &amp; Underground</small></div>
      </button>
      <button class="u-nav-btn" data-nav="tune">
        <span class="u-ico">🔧</span>
        <div><b>Тюнинг</b><small>Краска, винил, неон, фары, турбо, NOS</small></div>
      </button>
      <button class="u-nav-btn" data-nav="route">
        <span class="u-ico">🗺</span>
        <div><b>Карта, метро и погода</b><small>Минск-Мир, 36 станций метро, вся Беларусь</small></div>
      </button>
      <button class="u-nav-btn" data-nav="online">
        <span class="u-ico">🌐</span>
        <div><b>Онлайн-город</b><small>Мультиплеер по сети и на телефоне</small></div>
      </button>
    </nav>

    <aside id="uFleetPanel">
      <div class="u-panel-head">
        <h2>Гараж · 16 авто</h2>
        <button class="u-back-btn" data-nav="home">← Меню</button>
      </div>
      <div id="uCarList"></div>
    </aside>

    <aside id="uTunePanel">
      <div class="u-panel-head">
        <h2>Тюнинг-ателье</h2>
        <button class="u-back-btn" data-nav="fleet">← Гараж</button>
      </div>
      <div id="uTuneScroll">
        <div class="u-sec-label">Цвет кузова (при выборе Металлик / Перламутр / Матовый)</div>
        <div id="uSwatches"></div>
        <div class="u-sec-label">Неон под днищем (Underground 2)</div>
        <div id="uNeonSwatches"></div>
        <div class="u-sec-label">Детали и апгрейды</div>
        <div id="uKitList"></div>
        <button class="u-mini-btn" id="uResetStock" style="margin-top:6px">Сбросить в заводской Blacklist</button>
      </div>
    </aside>

    <section id="uCarCard">
      <div class="u-bl-tag" id="uCarRank">HERO #0</div>
      <div id="uCarTitle">BMW M3 GTR</div>
      <div id="uCarSub">4.0 V8 · RWD · 450 л. с.</div>
      <div id="uCarStats"></div>
      <div class="u-card-actions">
        <button class="u-mini-btn" data-cmd="sound">🔊 Мотор</button>
        <button class="u-mini-btn" data-nav="tune">🔧 Тюнинг</button>
        <button class="u-mini-btn go" data-cmd="play">▶ В город</button>
      </div>
    </section>

    <section id="uOnlinePanel">
      <div class="u-panel-head">
        <h2>Онлайн · Минск Free-Roam</h2>
        <button class="u-back-btn" data-nav="home">← Меню</button>
      </div>
      <p style="color:var(--u-dim);font-size:14px">Катайтесь по Минску и всей Беларуси вместе с друзьями на ПК и телефонах в реальном времени.</p>
      <div class="u-online-grid">
        <div class="u-card-box">
          <h3>Подключение к серверу</h3>
          <div class="u-field">
            <label for="uNick">Ваш ник</label>
            <input id="uNick" maxlength="18" placeholder="Stevone">
          </div>
          <div class="u-field">
            <label for="uRoom">Комната / Сервер</label>
            <input id="uRoom" maxlength="20" placeholder="minsk-1">
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="u-mini-btn go" id="uNetJoin" style="padding:12px 16px">🌐 Войти в онлайн</button>
            <button class="u-mini-btn" id="uNetLeave" style="padding:12px 16px">Отключиться</button>
          </div>
          <p id="uNetStatus" style="margin-top:12px;font-size:13px;color:var(--u-cyan)">Готов к подключению</p>
        </div>
        <div class="u-card-box">
          <h3>Игроки в комнате (<span id="uPlayerCount">0</span>)</h3>
          <div class="u-online-players" id="uPlayerList">
            <div style="color:var(--u-dim);font-size:13px">Подключитесь к комнате, чтобы увидеть игроков рядом.</div>
          </div>
        </div>
      </div>
    </section>
    `,
  )

  // Add back button inside Map & Weather (.t)
  old.querySelector('h1').innerHTML =
    'Карта, Метро и Погода <button class="u-back-btn" data-nav="home" style="float:right;font-size:13px">← В меню</button>'
  old.querySelector('.two .lab').textContent = 'Грунтовые трассы'

  // Expanded 1-to-1 Minsk landmarks list!
  const places = [
    ['Минск-Мир · МФЦ (Зеркальные башни)', -910, 3772, -1015, 3684],
    ['Минск-Мир · Авиа Молл', -811, 3592, -762, 3519],
    ['Национальная библиотека', 5546, -3489, 5401, -3599],
    ['Ворота Минска · Привокзальная', -680, 918, -600, 760],
    ['Минск-Арена · Победителей', -5216, -4058, -5090, -3980],
    ['Дворец Независимости', -3213, -3028, -3100, -2940],
    ['Красный костёл · пл. Независимости', -914, 395, -835, 320],
    ['Площадь Победы · Обелиск', 875, -943, 810, -895],
    ['Стела «Минск — город-герой»', -1534, -1771, -1535, -1679],
    ['Royal Plaza · пр. Победителей', -809, -807, -740, -760],
    ['Парк Горького', 757, -752, 783, -773],
    ['Колесо обозрения', 841, -377, 1122, -456],
    ['GREEN · Пушкина', -4360, -792, -4335, -793],
    ['Раковский Кирмаш', -4520, -737, -4523, -708],
    ['Гостиница «Орбита»', -4425, -925, -4326, -925],
  ]

  const city = Street.minsk
  const picker = document.createElement('div')
  picker.id = 'minskTrips'
  $('#spots').before(picker)

  function selectPlace(title, rows, choose) {
    const field = document.createElement('select')
    field.setAttribute('aria-label', title)
    field.add(new Option(title, ''))
    field.options[0].disabled = true
    for (const [label] of rows) field.add(new Option(label, label))
    field.onchange = () => {
      field.blur()
      choose(rows[field.selectedIndex - 1])
    }
    field.onkeydown = (e) => e.stopPropagation()
    picker.append(field)
    return field
  }

  function visit([label, x, z, roadX = x, roadZ = z]) {
    start = label
    menu.querySelectorAll('#spots .on,#mud .on').forEach((el) => el.classList.remove('on'))
    refresh()
    api.travel(roadX, roadZ, { name: label, snap: true, look: [x, z] })
    Street.arrival = label
  }

  const landmarks = selectPlace('🏛 Минск · Топ-места', places, (row) => {
    stations.selectedIndex = cinemas.selectedIndex = 0
    portals.hidden = true
    visit(row)
  })
  const cinemas = selectPlace(
    '🎬 Кинотеатры',
    city.cinemas.map(([x, z, n]) => [n, x, z]),
    (row) => {
      stations.selectedIndex = landmarks.selectedIndex = 0
      portals.hidden = true
      visit(row)
    },
  )
  let portals
  const stations = selectPlace(
    '🚇 Метро · 36 станций (1:1)',
    city.stations.map((n) => [n]),
    ([name]) => {
      cinemas.selectedIndex = landmarks.selectedIndex = 0
      const entries = city.entrances.filter((e) => e[3].split('/').includes(name))
      portals?.remove()
      portals = selectPlace(
        'Выход',
        entries.map(([x, z, a, , ref], i) => [ref ? 'Выход ' + ref : 'Вход · ' + (i + 1), x, z]),
        (row) => visit(['М. ' + name, ...row.slice(1)]),
      )
      portals.selectedIndex = 1
      portals.onchange()
    },
  )
  portals = selectPlace('Выход', [], () => {})
  portals.hidden = true

  old.addEventListener('click', (e) => {
    if (e.target.closest('#spots,#mud,.res')) {
      stations.selectedIndex = cinemas.selectedIndex = landmarks.selectedIndex = 0
      portals.hidden = true
    }
  })

  // Populate car list, swatches, neon swatches, and tuning mod rows
  $('#uCarList').innerHTML = Street.cars
    .map(
      (c, i) => `
      <button class="u-car-item" data-index="${i}">
        <span class="rk">${c.blacklist}</span>
        <div class="nm"><b>${c.name}</b><span>${c.kind} · ${c.drive} · ${c.hp} л.с.</span></div>
      </button>`,
    )
    .join('')

  $('#uSwatches').innerHTML = Street.paints
    .map(
      (col, i) =>
        `<button class="u-swatch" data-paint="${i}" style="--sw:#${col.toString(16).padStart(6, '0')}" title="${paintNames[i]}" aria-label="${paintNames[i]}"></button>`,
    )
    .join('')

  $('#uNeonSwatches').innerHTML = Street.neons
    .map(
      (n, i) =>
        `<button class="u-swatch" data-neon="${i}" style="--sw:${n.css}" title="Неон: ${n.name}" aria-label="Неон: ${n.name}"></button>`,
    )
    .join('')

  $('#uKitList').innerHTML = Object.entries(options)
    .map(
      ([k, [label]]) => `
      <div class="u-mod-row" data-mod="${k}">
        <b>${label}</b>
        <button data-dir="-1" aria-label="${label} назад">‹</button>
        <span></span>
        <button data-dir="1" aria-label="${label} вперёд">›</button>
      </div>`,
    )
    .join('')

  // In-game Quick Top HUD Action Bar + Weather Switcher Popover + Online Chat
  const hud = $('#hud')
  hud.insertAdjacentHTML(
    'beforeend',
    `
    <div id="uHudBar">
      <button id="uBtnWx">🌤 Погода</button>
      <button id="uBtnBeam">💡 Фары</button>
      <button id="uBtnCam">🎥 Вид</button>
      <button id="uBtnMap">🗺 Карта</button>
      <button id="uBtnGar">🏎 Гараж</button>
      <button id="uBtnChat">💬 Онлайн</button>
      <button id="uBtnTouch">📱 Руль</button>
    </div>
    <div id="uWxPop">
      <button data-wxset="day">☀ Ясный день</button>
      <button data-wxset="evening">🌆 Закат</button>
      <button data-wxset="night">🌙 Ночь</button>
      <button data-wxset="neon">💜 Неон-Ночь</button>
      <button data-wxset="rain">🌧 Дождь</button>
      <button data-wxset="snow">❄ Снег</button>
      <button data-wxset="dry">✨ Сухо</button>
    </div>
    <div id="uChatBox">
      <div id="uChatLog"></div>
      <form id="uChatForm"><input id="uChatIn" maxlength="90" placeholder="Сообщение в чат Минска..."><button type="submit">➤</button></form>
    </div>
    `,
  )

  function applyWeatherQuick(mode) {
    if (mode === 'day' || mode === 'evening' || mode === 'night') {
      api.S.neon = 0
      api.yf?.(mode)
      api.toast?.('Время суток', mode === 'day' ? 'Ясный день' : mode === 'evening' ? 'Вечерний закат' : 'Ночной Минск', 1.6)
    } else if (mode === 'neon') {
      api.yf?.('night')
      api.S.neon = 1
      api.toast?.('Неон-Ночь', 'Режим Underground 2 включён', 1.8)
    } else if (mode === 'rain') {
      api.S.snowT = 0
      api.S.rainT = 1
      api.toast?.('Погода', 'Дождь и мокрый асфальт', 1.6)
    } else if (mode === 'snow') {
      api.S.rainT = 0
      api.S.snowT = 1
      api.toast?.('Погода', 'Снегопад в Беларуси', 1.6)
    } else if (mode === 'dry') {
      api.S.rainT = 0
      api.S.snowT = 0
      api.toast?.('Погода', 'Сухая ясная погода', 1.6)
    }
    api.d6?.wx?.()
    syncWeatherButtons()
  }

  function syncWeatherButtons() {
    const mood = api.S.neon ? 'neon' : api.S.mood
    const precip = api.S.snowT ? 'snow' : api.S.rainT ? 'rain' : 'dry'
    document.querySelectorAll('[data-wxquick],[data-wxset]').forEach((b) => {
      const k = b.dataset.wxquick || b.dataset.wxset
      b.classList.toggle('active', k === mood || k === precip)
      b.classList.toggle('on', k === mood || k === precip)
    })
  }

  // Wire HUD bar clicks
  $('#uBtnWx').onclick = () => $('#uWxPop').classList.toggle('open')
  $('#uWxPop').addEventListener('click', (e) => {
    const b = e.target.closest('[data-wxset]')
    if (!b) return
    applyWeatherQuick(b.dataset.wxset)
    $('#uWxPop').classList.remove('open')
  })
  $('#uBtnBeam').onclick = () => {
    Street.highBeam = !Street.highBeam
    $('#uBtnBeam').classList.toggle('on', Street.highBeam)
    api.toast?.(Street.highBeam ? 'Дальний свет' : 'Ближний свет', Street.highBeam ? 'Ксенон прожекторы ВКЛ' : 'Стандартный режим', 1.4)
  }
  $('#uBtnCam').onclick = () => {
    api.S.view = (api.S.view + 1) % 3
    api.toast?.('Камера', ['От 3-го лица', 'Вид из салона', 'Вид сверху'][api.S.view], 1.2)
  }
  $('#uBtnMap').onclick = () => {
    dispatchEvent(new KeyboardEvent('keydown', { code: 'KeyM' }))
  }
  $('#uBtnGar').onclick = () => {
    dispatchEvent(new KeyboardEvent('keydown', { code: 'KeyG' }))
  }
  $('#uBtnChat').onclick = () => {
    $('#uChatBox').classList.toggle('open')
    $('#uBtnChat').classList.toggle('on', $('#uChatBox').classList.contains('open'))
  }
  $('#uBtnTouch').onclick = () => {
    const on = Street.toggleTouch?.()
    $('#uBtnTouch').classList.toggle('on', !!on)
  }

  const studio = Street.studio($('#studio'))
  Street.studioInstance = studio
  Street.onModelLoaded = () => {
    studio.update()
  }

  function refresh() {
    const c = profile(),
      o = c.setup
    menu.dataset.screen = page
    $('#uHomeSpot').textContent = 'Старт: ' + start
    $('#uCarRank').textContent = c.blacklist + (c.driver ? ' · ' + c.driver : '')
    $('#uCarTitle').textContent = c.name
    $('#uCarSub').textContent = `${c.kind} · ${c.drive} · ${c.hp} л. с.`
    $('#uCarStats').innerHTML = [
      ['Макс. скорость', c.max + ' км/ч', Math.min(100, (c.max / 380) * 100)],
      ['Ускорение', c.acc.toFixed(1), Math.min(100, (c.acc / 11.2) * 100)],
      ['Управляемость', c.grip.toFixed(1), Math.min(100, (c.grip / 19.5) * 100)],
    ]
      .map(
        ([lbl, val, pct]) => `
        <div class="u-stat-row">
          <div class="u-stat-head"><span>${lbl}</span><strong>${val}</strong></div>
          <div class="u-bar"><i style="--pct:${pct.toFixed(1)}%"></i></div>
        </div>`,
      )
      .join('')

    $('#uCarList')
      .querySelectorAll('button')
      .forEach((el, i) => el.setAttribute('aria-pressed', String(api.S.car === i)))
    $('#uSwatches')
      .querySelectorAll('button')
      .forEach((el, i) => el.setAttribute('aria-pressed', String(o.paint === i)))
    $('#uNeonSwatches')
      .querySelectorAll('button')
      .forEach((el, i) => el.setAttribute('aria-pressed', String((o.neon || 0) === i)))

    for (const [k, [, names]] of Object.entries(options)) {
      const el = $(`[data-mod="${k}"] span`)
      if (!el) continue
      el.textContent = names[o[k] || 0] || String(o[k])
      el.classList.toggle('modded', o[k] !== c.defaults[k])
    }
    syncWeatherButtons()
    studio.update()
  }

  function choose(i) {
    const idx = (i + Street.cars.length) % Street.cars.length
    if (idx === api.S.car) return
    api.select(idx)
    studio.reveal()
    refresh()
  }

  function fit(k, v) {
    const c = profile()
    c.setup[k] = v
    // If user explicitly picks a paint color while Blacklist livery (vinyl===3) is active, switch to Metallic so they see their chosen color immediately!
    if (k === 'paint' && c.setup.vinyl === 3) c.setup.vinyl = 0
    api.fit(k)
    refresh()
  }

  function increment(k, dir) {
    const n = (Street.levels[k] ?? 3) + 1
    fit(k, ((profile().setup[k] || 0) + n + dir) % n)
  }

  menu.addEventListener('click', (e) => {
    const el = e.target.closest('button')
    if (!el) return
    const d = el.dataset
    if (d.wxquick) return applyWeatherQuick(d.wxquick)
    if (d.nav) {
      page = d.nav
      refresh()
      return
    }
    if (d.cmd === 'play') return $('#go').click()
    if (d.cmd === 'sound') {
      api.rev()
      return
    }
    if (d.index !== undefined) return choose(+d.index)
    if (d.paint !== undefined) return fit('paint', +d.paint)
    if (d.neon !== undefined) return fit('neon', +d.neon)
    if (d.dir) return increment(el.parentElement.dataset.mod, +d.dir)
    if (el.id === 'uResetStock') {
      const c = profile()
      c.setup = { ...c.defaults }
      api.fit('reset')
      refresh()
    }
    if (el.closest('#spots,#mud')) {
      start = el.textContent
      refresh()
    }
  })

  // Keyboard shortcuts in menu
  window.addEventListener(
    'keydown',
    (e) => {
      if (
        api.S.mode !== 'menu' ||
        ['INPUT', 'SELECT'].includes(e.target.tagName) ||
        e.ctrlKey ||
        e.altKey ||
        e.metaKey
      )
        return
      const k = e.code
      if (['Escape', 'Space', 'Enter', 'KeyG', 'KeyT', 'KeyM', 'KeyR', 'ArrowLeft', 'ArrowRight'].includes(k)) {
        e.stopImmediatePropagation()
        e.preventDefault()
        if (e.repeat || !$('#trip').classList.contains('hide')) return
        if (k === 'Escape') {
          page = page === 'tune' ? 'fleet' : 'home'
          refresh()
        } else if (k === 'Space' || k === 'Enter') {
          $('#go').click()
        } else if (k === 'KeyG') {
          page = 'fleet'
          refresh()
        } else if (k === 'KeyT') {
          page = 'tune'
          refresh()
        } else if (k === 'KeyM') {
          page = 'route'
          refresh()
        } else if (k === 'KeyR') {
          api.rev()
        } else if (k === 'ArrowLeft') {
          choose(api.S.car - 1)
        } else if (k === 'ArrowRight') {
          choose(api.S.car + 1)
        }
      }
    },
    true,
  )

  const dial = Street.dial()
  Street.initMobile?.()
  Street.initMultiplayer?.()
  Street.initTransit?.()

  Street.frame = (dt) => {
    if (api.S.mode === 'menu') {
      if (prev === 'play' || prev === 'pick') {
        saveStats()
        page = 'home'
        refresh()
      }
      if (page !== 'route' && page !== 'online') studio.draw()
    } else if (api.S.mode === 'play') {
      const p = api.P
      const keys = api.keys || {}
      // Update Speedbreaker slow-mo (KeyB or ControlLeft)
      Street.updateSpeedbreaker?.(dt, !!(keys.KeyB || keys.ControlLeft), Math.abs(p.v || 0))
      const rec = record(),
        speed = Math.abs(p.v),
        delta = speed * Math.min(0.1, dt)
      rec.meters += delta
      rec.points += delta * (1 + speed / 22 + (p.boosting ? 1 : 0) + 2 * (p.drift || 0))
      rec.top = Math.max(speed * 3.6, rec.top)
      if (prev === 'play') rec.fines += Math.max(0, (p.dmg || 0) - lastDmg) * 1000
      lastDmg = p.dmg || 0
      if ((timer += dt) > 5) {
        saveStats()
        timer = 0
      }
      dial(p, 1)
      Street.updateTransit?.(dt)
      Street.updateMultiplayer?.(dt)
    }
    prev = api.S.mode
  }

  refresh()
}
