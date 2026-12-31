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
        <div class="u-brand-main">ПРОЕКТ <em>СНГ</em> <span class="u-brand-ver">1:1</span></div>
        <div class="u-brand-sub">БЕЛАРУСЬ · ТРАССА М1 · МОСКВА · ULTRA PBR EDITION</div>
      </div>
      <div class="u-top-pills">
        <button class="u-pill" data-wxquick="dawn"><span>🌅 Утро</span></button>
        <button class="u-pill" data-wxquick="day"><span>☀ День</span></button>
        <button class="u-pill" data-wxquick="golden"><span>🌇 Закат</span></button>
        <button class="u-pill" data-wxquick="nightFog"><span>🌫 Ночь+Туман</span></button>
        <button class="u-pill" data-wxquick="blizzard"><span>❄ Сугробы</span></button>
        <button class="u-pill" id="uTopHelp"><span>❓ Помощь / ПДД</span></button>
        <button class="u-pill" data-nav="online" id="uTopOnline"><span><i class="u-dot" id="uNetDot"></i><b id="uNetLbl">Онлайн</b></span></button>
      </div>
    </header>

    <nav id="uHomePanel" aria-label="Главное меню">
      <div class="u-home-kicker">🏁 ВЫБЕРИТЕ РЕЖИМ · МИНСК — МОСКВА 1:1</div>
      <button class="u-nav-btn primary" id="uDriveBtn" data-cmd="play">
        <span class="u-ico">🏁</span>
        <div><b>Выезд в город</b><small id="uHomeSpot">Свободный заезд · Минск 1:1 (фокус)</small></div>
      </button>
      <div class="u-quick-cities">
        <button class="u-city-chip" data-quickcity="minsk">🇧🇾 Минск · Центр</button>
        <button class="u-city-chip" data-quickcity="border">🛂 Граница М1</button>
        <button class="u-city-chip" data-quickcity="moscow">🇷🇺 Москва · Кремль</button>
        <button class="u-city-chip" data-quickcity="mcity">🏙 Москва-Сити</button>
      </div>
      <button class="u-nav-btn" data-nav="fleet">
        <span class="u-ico">🏎</span>
        <div><b>Автопарк · 19 машин</b><small>Весь Чёрный список MW + салоны от 1-го лица</small></div>
      </button>
      <button class="u-nav-btn" data-nav="tune">
        <span class="u-ico">🔧</span>
        <div><b>Тюнинг-ателье</b><small>Краска, винил, неон, фары, физика MW, NOS</small></div>
      </button>
      <button class="u-nav-btn" data-nav="route">
        <span class="u-ico">🗺</span>
        <div><b>Карта, метро и погода</b><small>Точные улицы, 36 ст. метро, транспорт, РФ и М1</small></div>
      </button>
      <button class="u-nav-btn" data-nav="online">
        <span class="u-ico">🌐</span>
        <div><b>Онлайн-город СНГ</b><small>Совместная езда с друзьями · ПК и телефон</small></div>
      </button>
    </nav>

    <aside id="uFleetPanel">
      <div class="u-panel-head">
        <h2>Гараж · 19 авто</h2>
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
        <div class="u-sec-label">Тонкая настройка NFS: Most Wanted (физика!)</div>
        <div id="uMwSliders"></div>
        <div class="u-mw-assists">
          <button class="u-mini-btn" id="uMwTcs">TCS: ВКЛ</button>
          <button class="u-mini-btn" id="uMwAbs">ABS: ВКЛ</button>
          <button class="u-mini-btn" id="uMwReset">↺ Сброс MW</button>
        </div>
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
            <button class="u-mini-btn" id="uNetCopy" style="padding:12px 16px">🔗 Ссылка для друга</button>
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
    ['Национальный аэропорт Минск (MSQ)', 30782, 1954, 30610, 1895],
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

  // Populate NFS: Most Wanted Performance Tuning Sliders (-5 .. +5)
  const mwDefs = [
    ['steering', 'Рулевое', 'Плавный', 'Резкий'],
    ['handling', 'Управляемость', 'Дрифт', 'Держак'],
    ['brakes', 'Баланс тормозов', 'Зад (дрифт)', 'Перед (стоп)'],
    ['rideHeight', 'Клиренс / Подвеска', 'Низкий', 'Высокий'],
    ['aero', 'Аэродинамика', 'Скорость', 'Прижим'],
    ['turbo', 'Турбо / Наддув', 'Низы', 'Верхи'],
    ['nitrous', 'Нитро (NOS)', 'Долгий', 'Мощный'],
    ['trans', 'КПП (передачи)', 'Разгон', 'Макс. км/ч'],
  ]
  const mwBox = $('#uMwSliders')
  if (mwBox) {
    const syncMwUI = () => {
      const mw = Street.mwTune || {}
      mwDefs.forEach(([k]) => {
        const inp = mwBox.querySelector(`[data-mw="${k}"]`)
        const val = mwBox.querySelector(`[data-mwv="${k}"]`)
        if (inp) inp.value = String(mw[k] ?? 0)
        if (val) val.textContent = (mw[k] > 0 ? '+' : '') + (mw[k] ?? 0)
      })
      if ($('#uMwTcs')) {
        $('#uMwTcs').textContent = `TCS: ${mw.tcs ? 'ВКЛ' : 'ВЫКЛ'}`
        $('#uMwTcs').classList.toggle('go', !!mw.tcs)
      }
      if ($('#uMwAbs')) {
        $('#uMwAbs').textContent = `ABS: ${mw.abs ? 'ВКЛ' : 'ВЫКЛ'}`
        $('#uMwAbs').classList.toggle('go', !!mw.abs)
      }
    }
    mwBox.innerHTML = mwDefs
      .map(
        ([k, name, lo, hi]) => `
        <div class="u-mw-row">
          <div class="u-mw-top"><b>${name}</b><span data-mwv="${k}">0</span></div>
          <input type="range" min="-5" max="5" step="1" value="0" data-mw="${k}" aria-label="${name}">
          <div class="u-mw-ends"><span>${lo}</span><span>${hi}</span></div>
        </div>`,
      )
      .join('')
    mwBox.addEventListener('input', (e) => {
      const inp = e.target.closest('[data-mw]')
      if (!inp) return
      Street.setMwTune?.(inp.dataset.mw, Number(inp.value))
      syncMwUI()
    })
    $('#uMwTcs').onclick = () => { Street.setMwTune?.('tcs', !Street.mwTune?.tcs); syncMwUI() }
    $('#uMwAbs').onclick = () => { Street.setMwTune?.('abs', !Street.mwTune?.abs); syncMwUI() }
    $('#uMwReset').onclick = () => { Street.resetMwTune?.(); syncMwUI() }
    syncMwUI()
  }

  // In-game Quick Top HUD Action Bar + Full Weather/Snowdrifts Panel + Car Doors/Optics + NFS Radio + Online Chat
  const hud = $('#hud')
  hud.insertAdjacentHTML(
    'beforeend',
    `
    <div id="uHudBar">
      <button id="uBtnWx">🌦 Погода</button>
      <button id="uBtnCar">🔧 Авто</button>
      <button id="uBtnFoot">🚶 Выйти</button>
      <button id="uBtnRadio">🎵 Радио</button>
      <button id="uBtnCam">🎥 Вид</button>
      <button id="uBtnHelp">❓ ПДД / Помощь</button>
      <button id="uBtnMap">🗺 Карта</button>
      <button id="uBtnGar">🏎 Гараж</button>
      <button id="uBtnChat">💬 Онлайн</button>
      <button id="uBtnTouch">📱 Руль</button>
    </div>

    <div id="uWxPop">
      <div class="uwx-sec">Время суток и небо</div>
      <div class="uwx-row">
        <button data-mood="dawn">🌅 Утро</button>
        <button data-mood="day">☀ Ясный день</button>
        <button data-mood="golden">🌇 Золотой закат</button>
        <button data-mood="evening">🌆 Сумерки</button>
        <button data-mood="night">🌙 Ночь</button>
        <button data-mood="nightFog">🌫 Ночь + Туман + Блики</button>
        <button data-mood="neon">💜 Неон-Ночь</button>
      </div>
      <div class="uwx-sec">Погодные условия</div>
      <div class="uwx-row">
        <button data-cond="dry">✨ Сухо</button>
        <button data-cond="cloudy">☁ Облачно</button>
        <button data-cond="drizzle">🌦 Лёгкий дождь</button>
        <button data-cond="storm">⛈ Ливень + Гроза</button>
        <button data-cond="fog">🌫 Густой туман</button>
        <button data-cond="snow">❄ Снегопад</button>
        <button data-cond="blizzard">🌨 Метель + Сугробы</button>
      </div>
      <div class="uwx-sliders">
        <label><span>❄ Сугробы на дорогах: <b id="uDriftVal">0%</b></span><input id="uDriftRng" type="range" min="0" max="100" value="0"></label>
        <label><span>🌫 Плотность тумана / бликов: <b id="uFogVal">0%</b></span><input id="uFogRng" type="range" min="0" max="100" value="0"></label>
      </div>
      <div class="uwx-sec">Графика ULTRA (PBR · Bloom · Объёмный свет)</div>
      <div class="uwx-row">
        <button data-fx="bloom" class="on">✨ Emissive Bloom</button>
        <button data-fx="volumetric" class="on">☀ Объёмный свет</button>
        <button data-fx="grading" class="on">🎨 Цветокоррекция</button>
        <button data-fx="reflections" class="on">🪞 Отражения</button>
      </div>
    </div>

    <div id="uCarPop">
      <div class="uwx-sec">Кузов и Осмотр (можно и пешком!)</div>
      <div class="uwx-row">
        <button data-part="hood">🔧 Капот / Мотор [7]</button>
        <button data-part="trunk">⚡ Багажник / NOS [8]</button>
        <button data-part="doors">🚪 Двери [9]</button>
        <button id="uPopRepair">✨ Ремонт [X]</button>
        <button id="uPopCop">🛡 Погоня ДАІ: ВЫКЛ</button>
      </div>
      <div class="uwx-sec">Оптика и сигналы</div>
      <div class="uwx-row">
        <button id="uBtnBeam">💡 Дальний [F]</button>
        <button data-optic="left">◀ Левый [1]</button>
        <button data-optic="hazard">⚠ Аварийка [2]</button>
        <button data-optic="right">▶ Правый [3]</button>
      </div>
    </div>

    <div id="uRadPop">
      <div class="uwx-sec">EA TRAX · Радио NFS (MW / U1 / U2)</div>
      <div class="ur-now">
        <b id="uRadTitle">ROCKPORT PURSUIT (MW)</b>
        <span id="uRadArtist">Project Belarus · Breakbeat Electro</span>
      </div>
      <div class="ur-ctrl">
        <button id="uRadPrev">⏮</button>
        <button id="uRadPlay" class="primary">▶ Играть</button>
        <button id="uRadNext">⏭</button>
        <input id="uRadVol" type="range" min="0" max="100" value="52" aria-label="Громкость музыки">
      </div>
      <label class="ur-upload">
        📂 Добавить свои MP3 (NFS MW / U1 / U2)
        <input id="uRadFiles" type="file" accept="audio/*,.mp3,.wav,.ogg,.m4a" multiple hidden>
      </label>
      <div id="uRadList"></div>
    </div>

    <div id="uChatBox">
      <div id="uChatLog"></div>
      <form id="uChatForm"><input id="uChatIn" maxlength="90" placeholder="Сообщение в чат Минска..."><button type="submit">➤</button></form>
    </div>
    `,
  )

  function closePopovers(except = null) {
    for (const id of ['#uWxPop', '#uCarPop', '#uRadPop']) {
      if (id !== except) $(id)?.classList.remove('open')
    }
  }

  function applyWeatherQuick(mode) {
    if (!Street.weather) return
    if (Street.weather.MOODS[mode]) Street.weather.setMood(mode)
    else if (Street.weather.CONDITIONS[mode]) Street.weather.setCondition(mode)
    api.d6?.wx?.()
    syncWeatherButtons()
  }

  function syncWeatherButtons() {
    const ws = Street.weather?.state || { mood: api.S.mood, condition: 'dry', drifts: 0, fogManual: 0 }
    document.querySelectorAll('[data-wxquick]').forEach((b) => {
      const k = b.dataset.wxquick
      b.classList.toggle('active', k === ws.mood || k === ws.condition)
    })
    document.querySelectorAll('[data-mood]').forEach((b) => b.classList.toggle('on', b.dataset.mood === ws.mood))
    document.querySelectorAll('[data-cond]').forEach((b) => b.classList.toggle('on', b.dataset.cond === ws.condition))
    const dPct = Math.round((ws.drifts || 0) * 100)
    const curFog = api.U?.uFog?.value || 0.00035
    const fPct = Math.max(Math.round((ws.fogManual || 0) * 100), Math.min(100, Math.round(Math.max(0, curFog - 0.0004) / 0.0024 * 100)))
    if ($('#uDriftRng')) $('#uDriftRng').value = String(dPct)
    if ($('#uDriftVal')) $('#uDriftVal').textContent = dPct + '%'
    if ($('#uFogRng')) $('#uFogRng').value = String(Math.round((ws.fogManual || 0) * 100))
    if ($('#uFogVal')) $('#uFogVal').textContent = fPct + '%'
  }
  Street.syncWeatherUI = syncWeatherButtons

  // Wire HUD bar & popovers
  $('#uBtnWx').onclick = () => { closePopovers('#uWxPop'); $('#uWxPop').classList.toggle('open'); syncWeatherButtons() }
  $('#uBtnCar').onclick = () => { closePopovers('#uCarPop'); $('#uCarPop').classList.toggle('open') }
  $('#uBtnRadio').onclick = () => { closePopovers('#uRadPop'); $('#uRadPop').classList.toggle('open'); Street.radio?.syncUI?.() }
  $('#uBtnFoot').onclick = () => { closePopovers(); Street.onFoot?.toggle() }
  $('#uBtnHelp').onclick = () => { closePopovers(); Street.openHelpModal?.() }
  $('#uTopHelp').onclick = () => Street.openHelpModal?.()

  $('#uWxPop').addEventListener('click', (e) => {
    const bm = e.target.closest('[data-mood]')
    if (bm) return Street.weather?.setMood(bm.dataset.mood)
    const bc = e.target.closest('[data-cond]')
    if (bc) return Street.weather?.setCondition(bc.dataset.cond)
    const bf = e.target.closest('[data-fx]')
    if (bf && Street.fx) {
      const k = bf.dataset.fx
      Street.fx[k] = !Street.fx[k]
      bf.classList.toggle('on', !!Street.fx[k])
      api.toast?.('Графика ULTRA', `${bf.textContent.trim()}: ${Street.fx[k] ? 'ВКЛ' : 'ВЫКЛ'}`, 1.4)
    }
  })

  // Quick-launch city buttons right on the Main Menu!
  menu.addEventListener('click', (e) => {
    const qc = e.target.closest('[data-quickcity]')
    if (!qc) return
    const id = qc.dataset.quickcity
    const spots = {
      minsk:  ['Минск · Центр (Ворота Минска)', -660, 920, true, 1.9],
      border: ['Граница РБ–РФ · Красная Горка', 223620, -86905, true, -0.25],
      moscow: ['Москва · Кремль и Красная площадь', 659776, -206028, false, -1.1],
      mcity:  ['Москва-Сити (ММДЦ)', 654286, -205539, false, 0.35],
    }
    const target = spots[id]
    if (!target) return
    api.travel(target[1], target[2], { name: target[0], snap: target[3], a: target[4] })
  })
  $('#uDriftRng').addEventListener('input', (e) => Street.weather?.setSnowdrifts(Number(e.target.value) / 100))
  $('#uFogRng').addEventListener('input', (e) => Street.weather?.setFog(Number(e.target.value) / 100))

  $('#uCarPop').addEventListener('click', (e) => {
    const bp = e.target.closest('[data-part]')
    if (bp) return Street.toggleCarPart?.(bp.dataset.part)
    const bo = e.target.closest('[data-optic]')
    if (bo) return Street.toggleOptic?.(bo.dataset.optic)
  })
  $('#uPopRepair').onclick = () => {
    api.repair?.()
    api.toast?.('Ремонт выполнен', 'Кузов и фары как новые!', 1.5)
  }
  $('#uPopCop').onclick = () => {
    Street.setPursuitMode?.(!Street.police?.pursuitEnabled)
  }
  $('#uBtnBeam').onclick = () => {
    Street.highBeam = !Street.highBeam
    $('#uBtnBeam').classList.toggle('on', Street.highBeam)
    api.toast?.(Street.highBeam ? 'Дальний свет' : 'Ближний свет', Street.highBeam ? 'Ксенон прожекторы ВКЛ' : 'Стандартный режим', 1.4)
  }

  // Radio controls & local MP3 upload
  $('#uRadPlay').onclick = () => Street.radio?.togglePlay()
  $('#uRadPrev').onclick = () => Street.radio?.prev()
  $('#uRadNext').onclick = () => Street.radio?.next()
  $('#uRadVol').addEventListener('input', (e) => Street.radio?.setVolume(Number(e.target.value) / 100))
  $('#uRadFiles').addEventListener('change', (e) => {
    if (e.target.files?.length) Street.radio?.addLocalFiles(e.target.files)
    e.target.value = ''
  })
  $('#uRadList').addEventListener('click', (e) => {
    const bt = e.target.closest('[data-ridx]')
    if (bt) Street.radio?.playIndex(+bt.dataset.ridx)
  })

  $('#uBtnCam').onclick = () => {
    if (Street.onFoot?.active) Street.onFoot.toggle()
    api.S.view = (api.S.view + 1) % 3
    api.toast?.('Камера', ['От 3-го лица', 'Вид из салона', 'Вид сверху'][api.S.view], 1.2)
  }
  $('#uBtnMap').onclick = () => {
    closePopovers()
    if (Street.worldMap) Street.worldMap.toggle(true)
    else dispatchEvent(new KeyboardEvent('keydown', { code: 'KeyM' }))
  }
  $('#uBtnGar').onclick = () => {
    closePopovers()
    if (Street.onFoot?.active) Street.onFoot.toggle()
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
      Street.weather?.update(dt)
      Street.onFoot?.update(dt)
      Street.updatePDD?.(dt)
      Street.updateTransit?.(dt)
      Street.updateMultiplayer?.(dt)
    }
    prev = api.S.mode
  }

  refresh()
}
