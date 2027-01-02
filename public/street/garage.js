// Photo 3 Clean Main Menu + Photo 7 Minimalist In-Game HUD + [P] Pause/Quick-Action Drawer + Garage, Tuning & 62-Track Radio
Street.init = () => {
  const api = window.__g,
    $ = (s) => document.querySelector(s),
    menu = $('#menu'),
    old = menu.querySelector('.t')

  const options = {
    finish:  ['Тип покрытия', (Street.finishes || []).map((x) => x.name)],
    vinyl:   ['Винилы / Наклейки', ['Чистый кузов', 'Полосы Le Mans', 'Молнии U2', 'MW / Форсаж', 'Дрифт JDM', 'Пламя Blacklist', 'Карбон-капот']],
    tint:    ['Тонировка стёкол', ['Прозрачные', 'Лёгкая 35%', 'Тёмная 70%', 'Бункер 95%']],
    lamps:   ['Огни фар', Street.lampColors.map((x) => x.name)],
    wing:    ['Спойлер', ['Без спойлера', 'Карбон-лип', 'Завод MW / Ф&Ф', 'GT-крыло Carbon', 'Time Attack Big', 'Ducktail']],
    kit:     ['Обвес / Аэро', ['Заводской', 'Street Сплиттер', 'Blacklist Pro']],
    rim:     ['Диски', ['Завод', 'Графит', 'Бронза Volk', 'Белые JDM', 'Золото BBS', 'Хром']],
    stance:  ['Подвеска / Стенс', ['Сток', 'Спорт −3см', 'Стенс −6см']],
    motor:   ['Двигатель', ['Сток', 'Спорт', 'Про', 'Гонка']],
    turbo:   ['Наддув / Турбо', ['Сток', 'Спорт', 'Про', 'Гонка']],
    tires:   ['Шины / Сцепление', ['Сток', 'Спорт', 'Про', 'Слик']],
    brakes:  ['Тормоза', ['Сток', 'Спорт', 'Про', 'Керамика']],
    nitro:   ['Нитро (NOS)', ['Выкл.', 'Баллон I', 'Баллон II', 'Баллон III']],
  }

  const paintNames = [
    'Серебро', 'Неон Циан', 'Кармин', 'Кобальт', 'Янтарь GT', 'Лайм NOS',
    'Ультрафиолет', 'Перламутр', 'Графит', 'Маджента', 'Обсидиан', 'Океан',
    'Индиго', 'Изумруд', 'Бронза', 'Титан', 'Оранжевый RX-7', 'Жёлтый GT',
    'Racing Green', 'Неон Рубин',
  ]

  const QUICK_SPOTS = [
    { id: 'minsk',  label: 'Минск · Ворота Минска',         x: -660,   z: 920,     snap: true,  a: 1.9 },
    { id: 'mmir',   label: 'Минск · Минск-Мир (МФЦ)',       x: -1015,  z: 3684,    snap: true,  a: 0.0 },
    { id: 'border', label: 'Трасса М1 · Граница РБ–РФ',     x: 223620, z: -86905,  snap: true,  a: -0.25 },
    { id: 'moscow', label: 'Москва · Кремль',               x: 659776, z: -206028, snap: false, a: -1.1 },
    { id: 'mcity',  label: 'Москва · Москва-Сити',          x: 654286, z: -205539, snap: false, a: 0.35 },
  ]
  let spotIdx = 0

  const WX_CYCLE = [
    ['auto',     'LIVE',       ''],
    ['day',      'День',       ''],
    ['golden',   'Закат',      ''],
    ['evening',  'Вечер',      ''],
    ['nightFog', 'Ночь и туман',''],
    ['blizzard', 'Метель',     ''],
  ]
  let wxCycleIdx = 0
  let menuBgMode = 'minsk'
  try {
    if (localStorage.pbMenuScene === 'moscow') menuBgMode = 'moscow'
  } catch {}
  let userPickedWeather = Street.weather?.state?.realTime === false

  // Clean monochrome outline SVG icons matching reference menu!
  const ICONS = {
    flag: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 3h2v18H4V3zm3 1h12l-2.6 4.5L19 13H7V4z" opacity="0.22"/><path d="M6 4h3v3H6V4zm3 3h3v3H9V7zm3-3h3v3h-3V4zm3 3h3v3h-3V7zM6 10h3v3H6v-3zm6 0h3v3h-3v-3zM4 3h2v18H4V3z"/></svg>',
    car: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 17H3v-5l2.3-5.2A2 2 0 0 1 7.1 5.6h9.8a2 2 0 0 1 1.8 1.2L21 12v5h-2"/><path d="M3 12h18"/><circle cx="7.5" cy="17" r="2.1"/><circle cx="16.5" cy="17" r="2.1"/><path d="M9.6 17h4.8"/></svg>',
    wrench: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',
    map: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" y1="3" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="21"/></svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14.5 14.5 0 0 1 0 18"/><path d="M12 3a14.5 14.5 0 0 0 0 18"/></svg>',
    gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.09a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.09a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
    snow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
    music: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5z"/></svg>',
    cloud: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/></svg>',
    rain: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 13v8M8 13v8M12 15v8M20 16.58A5 5 0 0 0 18 7h-1.26A8 8 0 1 0 4 15.25"/></svg>',
  }

  let page = new URLSearchParams(location.search).has('inspect') ? 'inspect' : 'home',
    prev = 'menu',
    start = QUICK_SPOTS[0].label,
    totals = {},
    timer = 0,
    lastDmg = 0

  try { totals = JSON.parse(localStorage.byStats4) || {} } catch {}
  const profile = () => api.P.sp
  const record = () => (totals[profile().id] ??= { meters: 0, top: 0, points: 0, fines: 0 })
  const saveStats = () => { try { localStorage.byStats4 = JSON.stringify(totals) } catch {} }
  addEventListener('pagehide', saveStats)

  // Refined monochrome hairline ornament strip (subtle platinum precision)
  const ORNAMENT_SVG = `
    <svg class="u-ornament" viewBox="0 0 360 12" fill="none" aria-hidden="true">
      <defs>
        <pattern id="byOrn" width="24" height="12" patternUnits="userSpaceOnUse">
          <path d="M12 1 L17 6 L12 11 L7 6 Z M2 6 L5 3.5 M2 6 L5 8.5 M22 6 L19 3.5 M22 6 L19 8.5" stroke="rgba(244,246,250,0.42)" stroke-width="1.15" stroke-linecap="square"/>
          <circle cx="12" cy="6" r="1.1" fill="rgba(244,246,250,0.68)"/>
        </pattern>
      </defs>
      <rect width="360" height="12" fill="url(#byOrn)"/>
    </svg>`

  // Inject Photo 3 Clean Main Menu + Garage / Tuning / Online Panels into #menu
  menu.insertAdjacentHTML(
    'beforeend',
    `
    <!-- Full-bleed Photorealistic City Backdrops (Minsk Gates / Moscow Kremlin / Transparent Live Last Spot) -->
    <div id="uMenuBg" class="u-menu-bg" data-bg="${menuBgMode}" data-mood="evening" aria-hidden="true">
      <div class="u-bg-layer u-bg-minsk"></div>
      <div class="u-bg-layer u-bg-moscow"></div>
      <div class="u-bg-scrim"></div>
    </div>

    <canvas id="studio" aria-label="3D шоурум автомобиля"></canvas>

    <header id="uTopbar" class="u-p3-top">
      <div class="u-brand-p3">
        <div class="u-brand-p3-title">NEED FOR SPEED <em>CIS</em></div>
        ${ORNAMENT_SVG}
      </div>
      <div class="u-p3-right">
        <button class="u-p3-wx u-p3-user" id="uMenuUserBtn" title="Изменить никнейм">
          <span class="u-p3-wx-svg">${ICONS.user}</span>
          <span id="uMenuUserLbl">Игрок</span>
        </button>
        <span class="u-p3-sep">|</span>
        <button class="u-p3-wx" id="uMenuStyleBtn" title="Сменить стиль мира и персонажа">
          <span class="u-p3-wx-svg"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" opacity="0.28"/></svg></span>
          <span id="uStyleLbl">Реализм</span>
        </button>
        <span class="u-p3-sep">|</span>
        <button class="u-p3-wx" id="uMenuWxBtn" title="Реальное время региона / погода">
          <span id="uMenuWxIco" class="u-p3-wx-svg">${ICONS.sun}</span>
          <span id="uMenuWxLbl">12:00</span>
        </button>
        <span class="u-p3-sep">|</span>
        <button class="u-p3-gear" id="uMenuSettingsTop" title="Настройки, графика и управление">${ICONS.gear}</button>
      </div>
    </header>

    <!-- Apple Dark Frosted Glass Username Entry Gate (shown once on first launch, or via @username pill) -->
    <div id="uNickGate" class="ag-nick-gate" role="dialog" aria-modal="true" aria-labelledby="uNickGateTitle">
      <form id="uNickGateForm" class="ag-nick-card" autocomplete="off">
        <span class="ag-kicker">NEED FOR SPEED: CIS · 1:1</span>
        <h2 id="uNickGateTitle">Добро пожаловать</h2>
        <p class="ag-nick-sub">Введите ваш никнейм для свободной езды по Беларуси, России и онлайна</p>
        <label class="ag-nick-field">
          <span>Юзернейм</span>
          <input id="uNickGateInput" type="text" maxlength="18" placeholder="Например: Stevsone" spellcheck="false" autocomplete="nickname">
        </label>
        <div id="uNickGateErr" class="ag-nick-err" aria-live="polite"></div>
        <button type="submit" id="uNickGateSubmit" class="ag-nick-cta">Войти в игру →</button>
      </form>
    </div>

    <!-- Clean Reference-Style Left-Column Navigation (Monochrome Outline SVGs!) -->
    <nav id="uHomePanel" class="u-p3-nav" aria-label="Главное меню">
      <button class="u-p3-cta" id="uDriveBtn" data-cmd="play">
        <span class="u-p3-flag">${ICONS.flag}</span>
        <span>ВЫЕЗД В ГОРОД</span>
      </button>
      <div class="u-p3-links">
        <button class="u-p3-link" data-nav="fleet">
          <span class="u-p3-ico">${ICONS.car}</span><b>АВТОПАРК</b><em>${Street.cars.length}</em>
        </button>
        <button class="u-p3-link" data-nav="tune">
          <span class="u-p3-ico">${ICONS.wrench}</span><b>ТЮНИНГ</b>
        </button>
        <button class="u-p3-link" id="uMenuMapBtn">
          <span class="u-p3-ico">${ICONS.map}</span><b>КАРТА</b>
        </button>
        <button class="u-p3-link" data-nav="online">
          <span class="u-p3-ico">${ICONS.globe}</span><b>ОНЛАЙН</b><i class="u-dot" id="uNetDot"></i>
        </button>
        <button class="u-p3-link" id="uMenuSettingsBtn">
          <span class="u-p3-ico">${ICONS.gear}</span><b>НАСТРОЙКИ</b>
        </button>
      </div>
    </nav>

    <!-- Bottom-Left Location & Backdrop Switcher (Минск / Москва) + Bottom-Right Car Spec -->
    <div id="uHomeFooter">
      <div class="u-p3-loc-wrap">
        <button id="uHomeLocBtn" class="u-p3-loc" title="Переключить город: Минск / Москва">
          <span class="u-p3-pin">${ICONS.pin}</span>
          <span id="uHomeSpot">Минск • Ворота Минска</span>
        </button>
        <div class="u-bg-pills" id="uBgPills" role="group" aria-label="Фон главного меню">
          <button type="button" data-bgmode="minsk">Минск</button>
          <button type="button" data-bgmode="moscow">Москва</button>
        </div>
      </div>
      <div class="u-p3-spec" id="uHomeSpec">
        <div class="u-p3-spec-name" id="uHomeCarName">BMW M3 GTR</div>
        <div class="u-p3-spec-meta" id="uHomeCarMeta">450 л. с. &nbsp;/&nbsp; 328 км/ч &nbsp;/&nbsp; RWD</div>
      </div>
    </div>

    <aside id="uFleetPanel">
      <div class="u-panel-head">
        <h2>АВТОПАРК · ${Street.cars.length}</h2>
        <button class="u-back-btn" data-nav="home">← Меню</button>
      </div>
      <button id="openWorkshop" data-nav="inspect">Осмотреть машину <kbd>I</kbd></button>
      <div id="uCarList"></div>
    </aside>

    <section id="workshop" aria-label="Осмотр автомобиля">
      <header>
        <button data-nav="fleet">← Автопарк</button>
        <button data-nav="tune">Тюнинг <kbd>T</kbd></button>
        <div><small id="workshopNum"></small><strong id="workshopCar"></strong></div>
        <button data-swap="-1" aria-label="Предыдущая машина">←</button>
        <button data-swap="1" aria-label="Следующая машина">→</button>
      </header>
      <footer>
        <div class="ws-row">
          <button data-view="all">Общий вид</button>
          <button data-view="hood">Мотор</button>
          <button data-view="left">Салон</button>
          <button data-view="trunk">Багажный отсек</button>
          <button data-view="wheel">Колесо</button>
        </div>
        <div class="ws-row ws-control">
          <button data-joint="hood">Капот</button>
          <button data-joint="left">Левая дверь</button>
          <button data-joint="right">Правая дверь</button>
          <button data-joint="trunk">Багажник</button>
          <button data-joint="spin">Вращать колёса</button>
          <label>Руль <input id="workshopSteer" type="range" min="-32" max="32" value="0" aria-label="Поворот колёс"></label>
          <button data-view="reset">Сброс</button>
        </div>
        <small>Потяните мышью для обзора · Колесо мыши для приближения · Esc для выхода</small>
      </footer>
    </section>
    <aside id="uTunePanel">
      <div class="u-panel-head">
        <h2>ТЮНИНГ</h2>
        <div class="u-tune-head-btns">
          <button class="u-back-btn" data-nav="inspect" title="Открыть капот, двери и колёса">Осмотр</button>
          <button class="u-back-btn" data-nav="fleet">← Авто</button>
        </div>
      </div>
      <div class="u-tune-tabs" id="uTuneTabs" role="tablist">
        <button type="button" class="on" data-ttab="body">Кузов и Винилы</button>
        <button type="button" data-ttab="aero">Аэро и Колёса</button>
        <button type="button" data-ttab="perf">Мотор и MW</button>
      </div>
      <div id="uTuneScroll" data-tab="body">
        <div class="u-tune-sec" data-tsec="body">
          <div class="u-sec-label">Цвет кузова (20 оттенков)</div>
          <div id="uSwatches"></div>
          <div class="u-sec-label">Покрытие, Винилы и Оптика</div>
          <div id="uKitBody"></div>
          <div class="u-sec-label">Неон под днищем (Underground 2 · RGB)</div>
          <div id="uNeonSwatches"></div>
        </div>
        <div class="u-tune-sec" data-tsec="aero">
          <div class="u-sec-label">Спойлер, Обвес, Диски и Стенс</div>
          <div id="uKitAero"></div>
          <div class="u-sec-label">Цвет тормозных суппортов (Brembo)</div>
          <div id="uCaliperSwatches"></div>
        </div>
        <div class="u-tune-sec" data-tsec="perf">
          <div class="u-sec-label">Силовая установка и ходовая</div>
          <div id="uKitPerf"></div>
          <div class="u-sec-label">Тонкая настройка NFS: Most Wanted</div>
          <div id="uMwSliders"></div>
          <div class="u-mw-assists">
            <button class="u-mini-btn" id="uMwTcs">TCS: ВКЛ</button>
            <button class="u-mini-btn" id="uMwAbs">ABS: ВКЛ</button>
            <button class="u-mini-btn" id="uMwReset">↺ Сброс MW</button>
          </div>
        </div>
        <div class="u-tune-foot">
          <button class="u-mini-btn" id="uResetStock">↺ Заводской MW / Форсаж</button>
          <button class="u-mini-btn go" data-cmd="play">В город →</button>
        </div>
      </div>
    </aside>

    <section id="uCarCard">
      <div class="u-bl-tag" id="uCarRank">HERO #0</div>
      <div id="uCarTitle">BMW M3 GTR</div>
      <div id="uCarSub">4.0 V8 · RWD · 450 л. с.</div>
      <div id="uCarStats"></div>
      <div class="u-card-actions">
        <button class="u-mini-btn" data-cmd="sound">Мотор</button>
        <button class="u-mini-btn" data-nav="tune">Тюнинг</button>
        <button class="u-mini-btn go" data-cmd="play">В город</button>
      </div>
    </section>

    <section id="uOnlinePanel">
      <div class="u-panel-head">
        <h2>ОНЛАЙН · МИНСК FREE-ROAM</h2>
        <button class="u-back-btn" data-nav="home">← Меню</button>
      </div>
      <p style="color:var(--u-dim);font-size:14px">Катайтесь по Беларуси, М1 и Москве вместе с друзьями на ПК и телефонах в реальном времени.</p>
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
            <button class="u-mini-btn go" id="uNetJoin" style="padding:12px 16px">Войти в онлайн</button>
            <button class="u-mini-btn" id="uNetCopy" style="padding:12px 16px">Ссылка для друга</button>
            <button class="u-mini-btn" id="uNetLeave" style="padding:12px 16px">Отключиться</button>
          </div>
          <p id="uNetStatus" style="margin-top:12px;font-size:13px;color:#ffe01b">Готов к подключению</p>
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

  old.querySelector('h1').innerHTML =
    'Карта, Метро и Погода <button class="u-back-btn" data-nav="home" style="float:right;font-size:13px">← В меню</button>'
  old.querySelector('.two .lab').textContent = 'Грунтовые трассы'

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
    ['Раковский Кирмаш · Пушкинская', -4520, -737, -4523, -708],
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
    field.onchange = () => { field.blur(); choose(rows[field.selectedIndex - 1]) }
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

  const landmarks = selectPlace('Минск · Главные места', places, (row) => {
    stations.selectedIndex = cinemas.selectedIndex = 0; portals.hidden = true; visit(row)
  })
  const cinemas = selectPlace('Кинотеатры', city.cinemas.map(([x, z, n]) => [n, x, z]), (row) => {
    stations.selectedIndex = landmarks.selectedIndex = 0; portals.hidden = true; visit(row)
  })
  let portals
  const stations = selectPlace('Метро · 36 станций (1:1)', city.stations.map((n) => [n]), ([name]) => {
    cinemas.selectedIndex = landmarks.selectedIndex = 0
    const entries = city.entrances.filter((e) => e[3].split('/').includes(name))
    portals?.remove()
    portals = selectPlace('Выход', entries.map(([x, z, a, , ref], i) => [ref ? 'Выход ' + ref : 'Вход · ' + (i + 1), x, z]), (row) => visit(['М. ' + name, ...row.slice(1)]))
    portals.selectedIndex = 1
    portals.onchange()
  })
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
    .map((col, i) => `<button class="u-swatch" data-paint="${i}" style="--sw:#${col.toString(16).padStart(6, '0')}" title="${paintNames[i]}" aria-label="${paintNames[i]}"></button>`)
    .join('')

  $('#uNeonSwatches').innerHTML = Street.neons
    .map((n, i) => `<button class="u-swatch" data-neon="${i}" style="--sw:${n.css}" title="Неон: ${n.name}" aria-label="Неон: ${n.name}"></button>`)
    .join('')

  if ($('#uCaliperSwatches')) {
    $('#uCaliperSwatches').innerHTML = (Street.calipers || [])
      .map((c, i) => `<button class="u-swatch" data-caliper="${i}" style="--sw:${c.css}" title="Суппорты: ${c.name}" aria-label="Суппорты: ${c.name}"></button>`)
      .join('')
  }

  const mkRows = (keys) => keys
    .filter((k) => options[k])
    .map((k) => `<div class="u-mod-row" data-mod="${k}"><b>${options[k][0]}</b><button data-dir="-1" aria-label="${options[k][0]} назад">‹</button><span></span><button data-dir="1" aria-label="${options[k][0]} вперёд">›</button></div>`)
    .join('')
  if ($('#uKitBody')) $('#uKitBody').innerHTML = mkRows(['finish', 'vinyl', 'tint', 'lamps'])
  if ($('#uKitAero')) $('#uKitAero').innerHTML = mkRows(['wing', 'kit', 'rim', 'stance'])
  if ($('#uKitPerf')) $('#uKitPerf').innerHTML = mkRows(['motor', 'turbo', 'tires', 'brakes', 'nitro'])

  $('#uTuneTabs')?.addEventListener('click', (e) => {
    const b = e.target.closest('[data-ttab]')
    if (!b) return
    const tab = b.dataset.ttab
    $('#uTuneScroll').dataset.tab = tab
    $('#uTuneTabs').querySelectorAll('button').forEach((x) => x.classList.toggle('on', x === b))
  })

  // NFS: Most Wanted Performance Tuning Sliders (-5 .. +5)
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
      if ($('#uMwTcs')) { $('#uMwTcs').textContent = `TCS: ${mw.tcs ? 'ВКЛ' : 'ВЫКЛ'}`; $('#uMwTcs').classList.toggle('go', !!mw.tcs) }
      if ($('#uMwAbs')) { $('#uMwAbs').textContent = `ABS: ${mw.abs ? 'ВКЛ' : 'ВЫКЛ'}`; $('#uMwAbs').classList.toggle('go', !!mw.abs) }
    }
    mwBox.innerHTML = mwDefs
      .map(([k, name, lo, hi]) => `<div class="u-mw-row"><div class="u-mw-top"><b>${name}</b><span data-mwv="${k}">0</span></div><input type="range" min="-5" max="5" step="1" value="0" data-mw="${k}" aria-label="${name}"><div class="u-mw-ends"><span>${lo}</span><span>${hi}</span></div></div>`)
      .join('')
    mwBox.addEventListener('input', (e) => {
      const inp = e.target.closest('[data-mw]'); if (!inp) return
      Street.setMwTune?.(inp.dataset.mw, Number(inp.value)); syncMwUI()
    })
    $('#uMwTcs').onclick = () => { Street.setMwTune?.('tcs', !Street.mwTune?.tcs); syncMwUI() }
    $('#uMwAbs').onclick = () => { Street.setMwTune?.('abs', !Street.mwTune?.abs); syncMwUI() }
    $('#uMwReset').onclick = () => { Street.resetMwTune?.(); syncMwUI() }
    syncMwUI()
  }

  // ===== PHOTO 7 MINIMALIST IN-GAME HUD + SLEEK [P] PAUSE/QUICK-ACTION DRAWER =====
  const hud = $('#hud')
  hud.insertAdjacentHTML(
    'beforeend',
    `
    <!-- Minimal Top-Left Menu Pill -->
    <button id="uHudMenuBtn" class="u-p7-pill u-p7-left" aria-label="Меню и пауза">
      <span class="u-p7-burger">☰</span>
      <span>Меню</span>
      <kbd>P</kbd>
    </button>

    <!-- Minimal Top-Right Regional Clock & Weather Pill -->
    <button id="uHudWxPill" class="u-p7-pill u-p7-right" title="Время региона и погода">
      <span id="uHudWxIco" class="u-p7-ico">${ICONS.sun}</span>
      <b id="uHudTemp">12°</b>
      <i class="u-p7-div"></i>
      <span id="uHudRegion" class="u-p7-reg">Минск</span>
      <span id="uHudClock" class="u-p7-clk">12:00</span>
    </button>

    <!-- North arrow badge over minimap -->
    <div id="uMmNorth" aria-hidden="true"><span>N</span><b>▲</b></div>

    <!-- Calm Smoked-Glass Pause Rail (Obsidian Telemetry) -->
    <aside id="uPauseDrawer" class="g6-pause" aria-label="Меню паузы">
      <div class="g6-p-scrim" aria-hidden="true"></div>
      <div class="g6-p-left">
        <div class="g6-p-brand"><i></i><span>NEED FOR SPEED <em>CIS</em></span></div>
        <div class="g6-p-title">Пауза</div>
        <button id="uPauseClose" class="g6-p-cta">
          <span class="g6-p-play">▶</span>
          <b>Продолжить</b>
          <kbd>P</kbd>
        </button>
        <nav class="g6-p-nav">
          <button id="uBtnMap"><span class="g6-ico">${ICONS.map}</span><b>Карта</b><kbd>M</kbd></button>
          <button id="uBtnGar"><span class="g6-ico">${ICONS.car}</span><b>Автопарк</b><kbd>G</kbd></button>
          <button id="uBtnCar"><span class="g6-ico">${ICONS.wrench}</span><b>Кузов и свет</b></button>
          <button id="uBtnWx"><span class="g6-ico">${ICONS.sun}</span><b>Время и погода</b></button>
          <button id="uBtnRadio"><span class="g6-ico">${ICONS.music}</span><b>Радио (62 трека)</b></button>
          <button id="uBtnChat"><span class="g6-ico">${ICONS.globe}</span><b>Онлайн</b></button>
          <button id="uBtnPerf"><span class="g6-ico">${ICONS.gear}</span><b>Настройки</b></button>
          <button id="uBtnMainMenu"><span class="g6-ico">${ICONS.home}</span><b>Главное меню</b></button>
        </nav>
        <div class="g6-p-hints">
          <button id="uBtnFoot"><kbd>F</kbd><span>Выйти из машины</span></button>
          <button id="uBtnCam"><kbd>C</kbd><span>Камера</span></button>
          <button id="uBtnHelp"><kbd>F2</kbd><span>Управление</span></button>
          <button id="uBtnTouch" style="display:none">Touch</button>
        </div>
      </div>

      <!-- Top-Right Cloned Minimap + Live Regional Time/Weather Card -->
      <div class="g6-p-mapcard">
        <div class="g6-p-maphead"><i></i><span id="uPauseLoc">Минск • Центр</span></div>
        <canvas id="uPauseMm" width="320" height="210"></canvas>
        <div class="g6-p-wxbar">
          <span id="uPauseWxIco" class="u-p7-ico">${ICONS.sun}</span>
          <b id="uPauseTemp">+12°</b>
          <span class="g6-div"></span>
          <span id="uPauseClock">12:00</span>
        </div>
      </div>

      <!-- Bottom Horizontal 6-Style World & Driver Switcher Bar -->
      <div class="g6-p-styles">
        <div class="g6-st-head"><span>Стиль мира</span><small>Водитель: <b id="uDriverLbl">GTA 6</b></small></div>
        <div class="g6-st-row" id="uPauseStyles">
          ${(Street.styles?.list || []).map((s) => `<button type="button" data-worldstyle="${s.id}" class="${s.id === (Street.styles?.current || 'realism') ? 'on' : ''}"><i class="ot-sdot" style="background:${s.accent}"></i><b>${s.short}</b></button>`).join('')}
        </div>
      </div>
    </aside>

    <!-- Popover: Full Weather, Snowdrifts, MW X360 Look & Graphics -->
    <div id="uWxPop">
      <div class="uwx-head"><span>ПОГОДА И ГРАФИКА</span><button class="uwx-x" data-closepop>✕</button></div>
      <div class="uwx-sec">Время суток</div>
      <div class="uwx-row">
        <button data-realtime="1" id="uWxRealTime">LIVE (регион)</button>
        <button data-mood="dawn">Рассвет</button>
        <button data-mood="day">День</button>
        <button data-mood="golden">Закат</button>
        <button data-mood="evening">Вечер</button>
        <button data-mood="night">Ночь</button>
        <button data-mood="nightFog">Ночь · Туман</button>
        <button data-mood="neon">Неон</button>
      </div>
      <div class="uwx-sec">Погодные условия</div>
      <div class="uwx-row">
        <button data-cond="dry">Сухо</button>
        <button data-cond="cloudy">Облачно</button>
        <button data-cond="drizzle">Дождь</button>
        <button data-cond="storm">Гроза</button>
        <button data-cond="fog">Туман</button>
        <button data-cond="snow">Снег</button>
        <button data-cond="blizzard">Метель</button>
      </div>
      <div class="uwx-sec">Стиль графики NFS Most Wanted</div>
      <div class="uwx-row" id="uMwLookRow">
        <button data-mwlook="x360" class="on">X360 Enhanced</button>
        <button data-mwlook="clean">Clean</button>
        <button data-mwlook="original">Original 2005</button>
      </div>
      <div class="uwx-sliders">
        <label><span>Сугробы на дорогах <b id="uDriftVal">0%</b></span><input id="uDriftRng" type="range" min="0" max="100" value="0"></label>
        <label><span>Плотность тумана <b id="uFogVal">0%</b></span><input id="uFogRng" type="range" min="0" max="100" value="0"></label>
      </div>
    </div>

    <!-- Popover: Car Parts, Active Aero, Exhaust Pops & Optics -->
    <div id="uCarPop">
      <div class="uwx-head"><span>АВТОМОБИЛЬ И СВЕТ</span><button class="uwx-x" data-closepop>✕</button></div>
      <div class="uwx-sec">Кузов и осмотр</div>
      <div class="uwx-row">
        <button data-part="hood">Капот / Мотор <kbd>K</kbd></button>
        <button data-part="trunk">Багажник <kbd>T</kbd></button>
        <button data-part="doors">Двери <kbd>9</kbd></button>
        <button id="uPopIgn">Зажигание <kbd>I</kbd></button>
        <button id="uPopRepair">Ремонт <kbd>R</kbd></button>
        <button id="uPopCop">Погоня ДАІ: ВЫКЛ</button>
      </div>
      <div class="uwx-sec">Выхлоп (прострелы и огонь)</div>
      <div class="uwx-row" id="uPopExhaustRow">
        <button data-exhpops="original">Original</button>
        <button data-exhpops="realistic" class="on">Realistic</button>
        <button data-exhpops="aggressive">Aggressive</button>
      </div>
      <div class="uwx-sec">Аэродинамика (SLR / Gallardo / 911)</div>
      <div class="uwx-row">
        <button id="uPopAero" class="on">Активный спойлер: ВКЛ</button>
      </div>
      <div class="uwx-sec">Оптика и сигналы</div>
      <div class="uwx-row">
        <button id="uBtnLowBeam" class="on">Ближний <kbd>B</kbd></button>
        <button id="uBtnBeam">Дальний <kbd>U</kbd></button>
        <button data-optic="left">Левый <kbd>Q</kbd></button>
        <button data-optic="hazard">Аварийка <kbd>X</kbd></button>
        <button data-optic="right">Правый <kbd>E</kbd></button>
      </div>
    </div>

    <!-- Popover: 62-Track Real NFS Soundtrack Radio (from Musicle!) -->
    <div id="uRadPop">
      <div class="uwx-head"><span>NFS RADIO · <b id="uRadCount">62 трека</b></span><button class="uwx-x" data-closepop>✕</button></div>
      <div class="ur-now">
        <b id="uRadTitle">Riders On The Storm</b>
        <span id="uRadArtist">NFS Soundtrack · 1/62</span>
      </div>
      <div class="ur-ctrl">
        <button id="uRadPrev" title="Предыдущий">⏮</button>
        <button id="uRadPlay" class="primary">▶ Играть</button>
        <button id="uRadNext" title="Следующий">⏭</button>
        <button id="uRadShuffle" title="Перемешать">⇄</button>
        <input id="uRadVol" type="range" min="0" max="100" value="56" aria-label="Громкость музыки">
      </div>
      <input id="uRadSearch" class="ur-search" placeholder="Поиск среди 62 треков (MW / U1 / U2)..." spellcheck="false">
      <div id="uRadList"></div>
      <label class="ur-upload">
        + Добавить свои MP3
        <input id="uRadFiles" type="file" accept="audio/*,.mp3,.wav,.ogg,.m4a" multiple hidden>
      </label>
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

  function syncPauseCard() {
    const pmm = $('#uPauseMm'), srcMm = $('#mm')
    if (pmm && srcMm) {
      const pc = pmm.getContext('2d')
      pc.fillStyle = '#0c1218'; pc.fillRect(0, 0, pmm.width, pmm.height)
      try { pc.drawImage(srcMm, 0, 0, srcMm.width, srcMm.height, 0, 0, pmm.width, pmm.height) } catch {}
    }
    const stTxt = $('#st b')?.textContent
    if ($('#uPauseLoc') && stTxt) $('#uPauseLoc').textContent = stTxt
    if ($('#uPauseWxIco') && $('#uHudWxIco')) $('#uPauseWxIco').innerHTML = $('#uHudWxIco').innerHTML
    if ($('#uPauseTemp') && $('#uHudTemp')) {
      const raw = $('#uHudTemp').textContent.trim()
      const num = parseInt(raw, 10)
      $('#uPauseTemp').textContent = (Number.isFinite(num) && num > 0 && !raw.startsWith('+') ? '+' : '') + raw
    }
    if ($('#uPauseClock') && $('#uHudClock')) $('#uPauseClock').textContent = $('#uHudClock').textContent
  }
  function togglePauseDrawer(force) {
    const dr = $('#uPauseDrawer')
    if (!dr) return
    const next = typeof force === 'boolean' ? force : !dr.classList.contains('open')
    dr.classList.toggle('open', next)
    hud.classList.toggle('paused', next)
    if (!next) closePopovers()
    else {
      syncPauseCard()
      setTimeout(() => { if (dr.classList.contains('open')) syncPauseCard() }, 120)
    }
  }
  Street.togglePauseDrawer = togglePauseDrawer
  addEventListener('keydown', (e) => {
    if (['INPUT', 'SELECT', 'TEXTAREA'].includes(e.target.tagName)) return
    if (e.code === 'KeyP' && api.S.mode === 'play') {
      e.preventDefault(); togglePauseDrawer()
    } else if (e.code === 'Escape' && $('#uPauseDrawer')?.classList.contains('open')) {
      e.preventDefault(); togglePauseDrawer(false)
    }
  })

  function applyWeatherQuick(mode) {
    if (!Street.weather) return
    if (mode === 'auto') Street.weather.setRealTime(true)
    else if (Street.weather.MOODS[mode]) Street.weather.setMood(mode)
    else if (Street.weather.CONDITIONS[mode]) Street.weather.setCondition(mode)
    api.d6?.wx?.()
    syncWeatherButtons()
  }

  const MOOD_INFO = {
    dawn:     ['sun',   'Рассвет',       '06:45'],
    day:      ['sun',   'День',          '14:35'],
    golden:   ['sun',   'Закат',         '19:15'],
    evening:  ['moon',  'Вечер',         '21:00'],
    night:    ['moon',  'Ночь',          '23:30'],
    nightFog: ['cloud', 'Ночь и туман',  '01:15'],
    neon:     ['moon',  'Неон-ночь',     '00:40'],
  }
  const COND_TEMP_OFF = { dry: 0, cloudy: -2, drizzle: -4, storm: -6, fog: -5, snow: -6, blizzard: -11 }

  function pickWxSvg(mood, cond) {
    if (cond === 'snow' || cond === 'blizzard') return ICONS.snow
    if (cond === 'drizzle' || cond === 'storm') return ICONS.rain
    if (cond === 'cloudy' || cond === 'fog' || mood === 'nightFog') return ICONS.cloud
    if (mood === 'night' || mood === 'evening' || mood === 'neon') return ICONS.moon
    return ICONS.sun
  }

  function syncMenuBackdrop() {
    const bgEl = $('#uMenuBg')
    const clk = Street.clock?.getNow?.()
    const isReal = Street.weather?.state?.realTime !== false
    const visualMood = isReal && clk ? clk.mood : (userPickedWeather ? (Street.weather?.state?.mood || 'evening') : WX_CYCLE[wxCycleIdx][0])
    menu.dataset.bg = menuBgMode
    if (bgEl) {
      bgEl.dataset.bg = menuBgMode
      bgEl.dataset.mood = visualMood
    }
    studio?.setMood?.(visualMood)
    document.querySelectorAll('#uBgPills [data-bgmode]').forEach((b) => {
      b.classList.toggle('on', b.dataset.bgmode === menuBgMode)
    })
    if (menuBgMode === 'moscow') {
      spotIdx = 3
      start = 'Москва • Кремль'
    } else {
      menuBgMode = 'minsk'
      if (spotIdx === 3 || spotIdx === 4) spotIdx = 0
      start = 'Минск • Ворота Минска'
    }
    if ($('#uHomeSpot')) $('#uHomeSpot').textContent = start
  }

  function syncWeatherButtons() {
    const clk = Street.clock?.getNow?.() || { region: 'Минск', tzShort: 'UTC+3', timeStr: '12:00', mood: 'day', baseTemp: 12 }
    const ws = Street.weather?.state || { mood: clk.mood, condition: 'dry', realTime: true, drifts: 0, fogManual: 0 }
    const isReal = ws.realTime !== false
    const activeMood = isReal ? clk.mood : ws.mood
    const mi = MOOD_INFO[activeMood] || MOOD_INFO.day
    const icoSvg = pickWxSvg(activeMood, ws.condition)
    const temp = clk.baseTemp + (COND_TEMP_OFF[ws.condition] || 0)
    const clockText = isReal ? clk.timeStr : mi[2]

    if ($('#uMenuWxIco')) $('#uMenuWxIco').innerHTML = icoSvg
    if ($('#uMenuWxLbl')) $('#uMenuWxLbl').textContent = isReal ? `${clk.timeStr}` : ((ws.condition === 'blizzard') ? 'Метель' : mi[1])
    if ($('#uHudWxIco')) $('#uHudWxIco').innerHTML = icoSvg
    if ($('#uHudTemp')) $('#uHudTemp').textContent = `${temp > 0 ? '+' : ''}${temp}°`
    if ($('#uHudRegion')) $('#uHudRegion').textContent = clk.region
    if ($('#uHudClock')) $('#uHudClock').textContent = clockText

    const bgEl = $('#uMenuBg')
    if (bgEl) bgEl.dataset.mood = activeMood
    studio?.setMood?.(activeMood)

    const rtBtn = $('#uWxRealTime')
    if (rtBtn) rtBtn.classList.toggle('on', isReal)
    document.querySelectorAll('[data-mood]').forEach((b) => b.classList.toggle('on', !isReal && b.dataset.mood === ws.mood))
    document.querySelectorAll('[data-cond]').forEach((b) => b.classList.toggle('on', b.dataset.cond === ws.condition))
    const dPct = Math.round((ws.drifts || 0) * 100)
    const curFog = api.U?.uFog?.value || 0.00035
    const fPct = Math.max(Math.round((ws.fogManual || 0) * 100), Math.min(100, Math.round(Math.max(0, curFog - 0.0004) / 0.0024 * 100)))
    if ($('#uDriftRng')) $('#uDriftRng').value = String(dPct)
    if ($('#uDriftVal')) $('#uDriftVal').textContent = dPct + '%'
    if ($('#uFogRng')) $('#uFogRng').value = String(Math.round((ws.fogManual || 0) * 100))
    if ($('#uFogVal')) $('#uFogVal').textContent = fPct + '%'
    if ($('#uPauseDrawer')?.classList.contains('open')) syncPauseCard()
  }
  Street.syncWeatherUI = syncWeatherButtons
  // Keep live regional clock ticking smoothly every 10 seconds!
  setInterval(() => {
    if (Street.weather?.state?.realTime !== false) syncWeatherButtons()
  }, 10000)

  // ===== USERNAME ENTRY FLOW (Apple Dark Frosted Glass) =====
  function syncPlayerNickUI(val) {
    const clean = String(val || '').trim().slice(0, 18)
    const lbl = $('#uMenuUserLbl')
    if (lbl) lbl.textContent = clean || 'Игрок'
    const onlineNick = $('#uNick')
    if (onlineNick && clean && clean !== 'Игрок') onlineNick.value = clean
    const gateIn = $('#uNickGateInput')
    if (gateIn && clean && clean !== 'Игрок' && !/^Игрок-\d+$/.test(clean) && document.activeElement !== gateIn) gateIn.value = clean
  }
  function setPlayerNick(raw) {
    const clean = String(raw || '').replace(/[^\p{L}\p{N}_\- .]/gu, '').trim().slice(0, 18)
    if (clean.length < 2) return false
    try {
      localStorage.byNick = clean
      localStorage.byUserSignedIn = '1'
    } catch {}
    syncPlayerNickUI(clean)
    return true
  }
  function openNickGate(dismissible = true) {
    const gate = $('#uNickGate')
    const inp = $('#uNickGateInput')
    const err = $('#uNickGateErr')
    if (!gate) return
    gate.dataset.dismiss = dismissible ? '1' : '0'
    if (err) err.textContent = ''
    try {
      if (inp && localStorage.byNick && !/^Игрок-\d+$/.test(localStorage.byNick)) inp.value = localStorage.byNick
    } catch {}
    gate.classList.add('open')
    setTimeout(() => inp?.focus(), 60)
  }
  function closeNickGate() {
    $('#uNickGate')?.classList.remove('open')
  }
  Street.setPlayerNick = setPlayerNick
  Street.openNickGate = openNickGate

  $('#uMenuUserBtn')?.addEventListener('click', () => openNickGate(true))
  $('#uNickGate')?.addEventListener('click', (e) => {
    if (e.target === e.currentTarget && e.currentTarget.dataset.dismiss === '1') closeNickGate()
  })
  $('#uNickGateForm')?.addEventListener('submit', (e) => {
    e.preventDefault()
    const inp = $('#uNickGateInput')
    const err = $('#uNickGateErr')
    if (!setPlayerNick(inp?.value || '')) {
      if (err) err.textContent = 'Введите минимум 2 символа (буквы или цифры)'
      inp?.focus()
      return
    }
    closeNickGate()
    if (Street.__pbPendingAudioUnlock) {
      Street.__pbPendingAudioUnlock = false
      Street.radio?.togglePlay?.()
    }
    api.toast?.('Добро пожаловать', localStorage.byNick, 1.8)
  })
  try {
    const signed = localStorage.byUserSignedIn === '1'
    const existingNick = localStorage.byNick || ''
    if (signed && existingNick) {
      syncPlayerNickUI(existingNick)
    } else {
      syncPlayerNickUI(existingNick && !/^Игрок-\d+$/.test(existingNick) ? existingNick : 'Игрок')
      // Show sleek username gate automatically on first launch once loading finishes!
      const waitLoad = setInterval(() => {
        if (api.S?.mode === 'menu' && $('#trip')?.classList.contains('hide')) {
          clearInterval(waitLoad)
          openNickGate(false)
        }
      }, 220)
    }
  } catch {}

  // Wire Reference Menu Top-Right Style Cycler, Weather Cycler, Map, Settings & Backdrop / Location switcher
  if ($('#uMenuStyleBtn')) {
    $('#uMenuStyleBtn').onclick = () => Street.styles?.cycle()
  }
  if ($('#uPauseStyles')) {
    $('#uPauseStyles').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-worldstyle]')
      if (!btn) return
      Street.styles?.apply(btn.dataset.worldstyle)
      syncWeatherButtons()
    })
  }
  $('#uMenuWxBtn').onclick = () => {
    wxCycleIdx = (wxCycleIdx + 1) % WX_CYCLE.length
    const next = WX_CYCLE[wxCycleIdx][0]
    userPickedWeather = next !== 'auto'
    applyWeatherQuick(next)
  }
  $('#uMenuSettingsTop').onclick = () => Street.openHelpModal?.('graphics')
  $('#uMenuSettingsBtn').onclick = () => Street.openHelpModal?.('graphics')
  $('#uMenuMapBtn').onclick = () => {
    if (Street.worldMap) Street.worldMap.toggle(true)
    else { page = 'route'; refresh() }
  }
  $('#uBgPills').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-bgmode]')
    if (!btn) return
    menuBgMode = btn.dataset.bgmode
    try { localStorage.pbMenuScene = menuBgMode } catch {}
    syncMenuBackdrop()
  })
  $('#uHomeLocBtn').onclick = () => {
    menuBgMode = menuBgMode === 'minsk' ? 'moscow' : 'minsk'
    try { localStorage.pbMenuScene = menuBgMode } catch {}
    syncMenuBackdrop()
  }

  // Primary Drive CTA honors chosen city (Minsk / Moscow!) & unlocks NFS radio seamlessly if browser blocked boot autoplay
  $('#uDriveBtn').onclick = (e) => {
    e.stopImmediatePropagation()
    if (Street.__pbPendingAudioUnlock) {
      Street.__pbPendingAudioUnlock = false
      Street.radio?.togglePlay?.()
    }
    if (menuBgMode === 'moscow') {
      const msc = QUICK_SPOTS[3]
      api.travel(msc.x, msc.z, { name: msc.label, snap: msc.snap, a: msc.a })
    } else {
      const sp = QUICK_SPOTS[spotIdx]
      if (spotIdx === 0) $('#go').click()
      else api.travel(sp.x, sp.z, { name: sp.label, snap: sp.snap, a: sp.a })
    }
  }

  // Wire Photo 7 Minimal HUD Pills & [P] Pause Drawer
  $('#uHudMenuBtn').onclick = () => togglePauseDrawer()
  $('#uPauseClose').onclick = () => togglePauseDrawer(false)
  $('#uHudWxPill').onclick = () => { closePopovers('#uWxPop'); $('#uWxPop').classList.toggle('open'); syncWeatherButtons() }
  hud.addEventListener('click', (e) => {
    if (e.target.closest('[data-closepop]')) closePopovers()
  })

  $('#uBtnWx').onclick = () => { closePopovers('#uWxPop'); $('#uWxPop').classList.toggle('open'); syncWeatherButtons() }
  $('#uBtnCar').onclick = () => { closePopovers('#uCarPop'); $('#uCarPop').classList.toggle('open') }
  $('#uBtnRadio').onclick = () => { closePopovers('#uRadPop'); $('#uRadPop').classList.toggle('open'); Street.radio?.syncUI?.() }
  $('#uBtnFoot').onclick = () => { togglePauseDrawer(false); Street.onFoot?.toggle() }
  $('#uBtnHelp').onclick = () => { togglePauseDrawer(false); Street.openHelpModal?.('controls') }
  $('#uBtnPerf').onclick = () => { togglePauseDrawer(false); Street.openHelpModal?.('perf') }
  $('#uBtnMainMenu').onclick = () => { togglePauseDrawer(false); dispatchEvent(new KeyboardEvent('keydown', { code: 'KeyG' })) }

  $('#uWxPop').addEventListener('click', (e) => {
    if (e.target.closest('[data-realtime]')) return Street.weather?.setRealTime(true)
    const bm = e.target.closest('[data-mood]')
    if (bm) return Street.weather?.setMood(bm.dataset.mood)
    const bc = e.target.closest('[data-cond]')
    if (bc) return Street.weather?.setCondition(bc.dataset.cond)
    const ml = e.target.closest('[data-mwlook]')
    if (ml) {
      Street.styles?.setMwLook?.(ml.dataset.mwlook)
      document.querySelectorAll('[data-mwlook]').forEach((b) => b.classList.toggle('on', b.dataset.mwlook === ml.dataset.mwlook))
    }
  })
  $('#uDriftRng').addEventListener('input', (e) => Street.weather?.setSnowdrifts(Number(e.target.value) / 100))
  $('#uFogRng').addEventListener('input', (e) => Street.weather?.setFog(Number(e.target.value) / 100))

  $('#uCarPop').addEventListener('click', (e) => {
    const bp = e.target.closest('[data-part]')
    if (bp) return Street.toggleCarPart?.(bp.dataset.part)
    const bo = e.target.closest('[data-optic]')
    if (bo) return Street.toggleOptic?.(bo.dataset.optic)
    const ex = e.target.closest('[data-exhpops]')
    if (ex) {
      Street.exhaustPopsMode = ex.dataset.exhpops
      try { localStorage.byExhaustPops = Street.exhaustPopsMode } catch {}
      document.querySelectorAll('[data-exhpops]').forEach((b) => b.classList.toggle('on', b.dataset.exhpops === Street.exhaustPopsMode))
      api.toast?.('Выхлоп', { original: 'Original', realistic: 'Realistic', aggressive: 'Aggressive (огненные прострелы!)' }[Street.exhaustPopsMode], 1.5)
    }
  })
  $('#uPopAero')?.addEventListener('click', () => {
    Street.activeAero = Street.activeAero === false ? true : false
    try { localStorage.byActiveAero = Street.activeAero ? '1' : '0' } catch {}
    $('#uPopAero').classList.toggle('on', Street.activeAero)
    $('#uPopAero').textContent = `Активный спойлер: ${Street.activeAero ? 'ВКЛ' : 'ВЫКЛ'}`
    api.toast?.('Активная аэродинамика', Street.activeAero ? 'ВКЛ (SLR Airbrake / Gallardo / 911)' : 'ВЫКЛ', 1.6)
  })
  // Sync MW look / exhaust pops / active aero initial button states
  try {
    const mlInit = Street.styles?.mwLook || 'x360'
    document.querySelectorAll('[data-mwlook]').forEach((b) => b.classList.toggle('on', b.dataset.mwlook === mlInit))
    const exInit = Street.exhaustPopsMode || 'realistic'
    document.querySelectorAll('[data-exhpops]').forEach((b) => b.classList.toggle('on', b.dataset.exhpops === exInit))
    if (localStorage.byActiveAero === '0') Street.activeAero = false
    else Street.activeAero = true
    if ($('#uPopAero')) {
      $('#uPopAero').classList.toggle('on', Street.activeAero)
      $('#uPopAero').textContent = `Активный спойлер: ${Street.activeAero ? 'ВКЛ' : 'ВЫКЛ'}`
    }
  } catch {}
  $('#uPopIgn').onclick = () => {
    Street.ignitionOff = !Street.ignitionOff
    if (api.P) api.P.en = Street.ignitionOff ? 0 : 1
    api.toast?.(Street.ignitionOff ? 'Двигатель заглушен' : 'Зажигание ВКЛ', '[I]', 1.4)
  }
  $('#uPopRepair').onclick = () => { api.repair?.(); api.toast?.('Ремонт выполнен', 'Кузов и фары как новые!', 1.5) }
  $('#uPopCop').onclick = () => Street.setPursuitMode?.(!Street.police?.pursuitEnabled)
  $('#uBtnLowBeam').onclick = () => {
    Street.lowBeam = Street.lowBeam === false ? true : false
    $('#uBtnLowBeam').classList.toggle('on', Street.lowBeam)
  }
  $('#uBtnBeam').onclick = () => {
    Street.highBeam = !Street.highBeam
    $('#uBtnBeam').classList.toggle('on', Street.highBeam)
  }

  // 62-Track Real NFS Soundtrack Radio Controls (accessible inside Pause [P] menu only)
  $('#uRadPlay').onclick = () => Street.radio?.togglePlay()
  $('#uRadPrev').onclick = () => Street.radio?.prev()
  $('#uRadNext').onclick = () => Street.radio?.next()
  $('#uRadShuffle').onclick = () => Street.radio?.toggleShuffle()
  $('#uRadVol').addEventListener('input', (e) => Street.radio?.setVolume(Number(e.target.value) / 100))
  $('#uRadSearch').addEventListener('input', (e) => Street.radio?.setSearch(e.target.value))
  $('#uRadFiles').addEventListener('change', (e) => {
    if (e.target.files?.length) Street.radio?.addLocalFiles(e.target.files)
    e.target.value = ''
  })
  $('#uRadList').addEventListener('click', (e) => {
    const bt = e.target.closest('[data-ridx]')
    if (bt) Street.radio?.playIndex(+bt.dataset.ridx)
  })

  $('#uBtnCam').onclick = () => {
    togglePauseDrawer(false)
    if (Street.onFoot?.active) Street.onFoot.toggle()
    api.S.view = (api.S.view + 1) % 3
    api.toast?.('Камера', ['От 3-го лица', 'Вид из салона', 'Вид сверху'][api.S.view], 1.2)
  }
  $('#uBtnMap').onclick = () => {
    togglePauseDrawer(false)
    if (Street.worldMap) Street.worldMap.toggle(true)
    else dispatchEvent(new KeyboardEvent('keydown', { code: 'KeyM' }))
  }
  $('#uBtnGar').onclick = () => {
    togglePauseDrawer(false)
    if (Street.onFoot?.active) Street.onFoot.toggle()
    page = 'fleet'
    dispatchEvent(new KeyboardEvent('keydown', { code: 'KeyG' }))
  }
  $('#uBtnChat').onclick = () => {
    togglePauseDrawer(false)
    $('#uChatBox').classList.toggle('open')
  }
  $('#uBtnTouch').onclick = () => {
    togglePauseDrawer(false)
    Street.toggleTouch?.()
  }

  const studio = Street.studio($('#studio'))
  Street.studioInstance = studio
  const pose = studio.inspect
  function syncInspection() {
    for (const b of menu.querySelectorAll('[data-joint]')) {
      b.setAttribute('aria-pressed', String(!!pose[b.dataset.joint]))
    }
    $('#workshopSteer').value = Math.round(pose.steer * 180 / Math.PI)
  }
  function resetInspection() {
    Object.assign(pose, { hood: false, left: false, right: false, trunk: false, spin: false, steer: 0 })
    studio.inspectView('all')
    syncInspection()
  }
  $('#workshopSteer').oninput = (e) => { pose.steer = Number(e.target.value) * Math.PI / 180 }
  $('#workshopSteer').onchange = (e) => e.target.blur()
  Street.onModelLoaded = () => studio.update()

  function refresh() {
    const c = profile(), o = c.setup
    if (page === 'inspect') {
      if (menu.dataset.screen !== page) resetInspection()
      $('#workshopCar').textContent = c.name
      $('#workshopNum').textContent = 'ОСМОТР   /   ' + (api.S.car + 1) + ' ИЗ ' + Street.cars.length
    }
    menu.dataset.screen = page
    if ($('#uHomeSpot')) $('#uHomeSpot').textContent = start
    if ($('#uHomeCarName')) $('#uHomeCarName').textContent = c.name.toUpperCase()
    if ($('#uHomeCarMeta')) $('#uHomeCarMeta').innerHTML = `${c.hp} л. с. &nbsp;/&nbsp; ${c.max} км/ч &nbsp;/&nbsp; ${c.drive}`
    $('#uCarRank').textContent = c.blacklist + (c.driver ? ' · ' + c.driver : '')
    $('#uCarTitle').textContent = c.name
    $('#uCarSub').textContent = `${c.kind} · ${c.drive} · ${c.hp} л. с.`
    $('#uCarStats').innerHTML = [
      ['Макс. скорость', c.max + ' км/ч', Math.min(100, (c.max / 380) * 100)],
      ['Ускорение', c.acc.toFixed(1), Math.min(100, (c.acc / 11.2) * 100)],
      ['Управляемость', c.grip.toFixed(1), Math.min(100, (c.grip / 19.5) * 100)],
    ]
      .map(([lbl, val, pct]) => `<div class="u-stat-row"><div class="u-stat-head"><span>${lbl}</span><strong>${val}</strong></div><div class="u-bar"><i style="--pct:${pct.toFixed(1)}%"></i></div></div>`)
      .join('')

    $('#uCarList').querySelectorAll('button').forEach((el, i) => el.setAttribute('aria-pressed', String(api.S.car === i)))
    $('#uSwatches').querySelectorAll('button').forEach((el, i) => el.setAttribute('aria-pressed', String(o.paint === i)))
    $('#uNeonSwatches').querySelectorAll('button').forEach((el, i) => el.setAttribute('aria-pressed', String((o.neon || 0) === i)))
    $('#uCaliperSwatches')?.querySelectorAll('button').forEach((el, i) => el.setAttribute('aria-pressed', String((o.caliper || 0) === i)))

    for (const [k, [, names]] of Object.entries(options)) {
      const el = $(`[data-mod="${k}"] span`)
      if (!el) continue
      el.textContent = names[o[k] || 0] || String(o[k])
      el.classList.toggle('modded', o[k] !== c.defaults[k])
    }
    syncMenuBackdrop()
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
    if ((k === 'paint' || k === 'finish') && c.setup.vinyl === 3) c.setup.vinyl = 0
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
    if (d.swap) return choose(api.S.car + Number(d.swap))
    if (d.joint) {
      pose[d.joint] = !pose[d.joint]
      syncInspection()
      return
    }
    if (d.view) {
      if (d.view === 'reset') return resetInspection()
      if (['left', 'hood', 'trunk'].includes(d.view)) pose[d.view] = true
      studio.inspectView(d.view)
      syncInspection()
      return
    }
    if (d.nav) { page = d.nav; refresh(); return }
    if (d.cmd === 'play') return $('#go').click()
    if (d.cmd === 'sound') { api.rev(); return }
    if (d.index !== undefined) return choose(+d.index)
    if (d.paint !== undefined) return fit('paint', +d.paint)
    if (d.neon !== undefined) return fit('neon', +d.neon)
    if (d.caliper !== undefined) return fit('caliper', +d.caliper)
    if (d.dir) return increment(el.parentElement.dataset.mod, +d.dir)
    if (el.id === 'uResetStock') {
      const c = profile(); c.setup = { ...c.defaults }; api.fit('reset'); refresh()
    }
    if (el.closest('#spots,#mud')) { start = el.textContent; refresh() }
  })

  window.addEventListener(
    'keydown',
    (e) => {
      if ($('#uNickGate')?.classList.contains('open')) {
        if (e.code === 'Escape' && $('#uNickGate').dataset.dismiss === '1') closeNickGate()
        return
      }
      if (page === 'inspect' && e.code === 'Escape' && e.target.id === 'workshopSteer') {
        e.stopImmediatePropagation()
        e.target.blur()
        page = 'fleet'
        refresh()
        return
      }
      if (api.S.mode !== 'menu' || ['INPUT', 'SELECT'].includes(e.target.tagName) || e.ctrlKey || e.altKey || e.metaKey) return
      const k = e.code
      if (page === 'inspect' && ['Digit7', 'Digit8', 'Digit9'].includes(k)) {
        e.stopImmediatePropagation()
        if (e.repeat) return
        if (k === 'Digit9') pose.left = pose.right = !(pose.left && pose.right)
        else if (k === 'Digit7') pose.hood = !pose.hood
        else pose.trunk = !pose.trunk
        syncInspection()
        return
      }
      if (['Escape', 'Space', 'Enter', 'KeyI', 'KeyG', 'KeyT', 'KeyM', 'KeyR', 'ArrowLeft', 'ArrowRight'].includes(k)) {
        e.stopImmediatePropagation(); e.preventDefault()
        if (e.repeat || !$('#trip').classList.contains('hide')) return
        if (k === 'Escape') { page = page === 'tune' || page === 'inspect' ? 'fleet' : 'home'; refresh() }
        else if (k === 'Space' || k === 'Enter') $('#uDriveBtn').click()
        else if (k === 'KeyI') { page = 'inspect'; refresh() }
        else if (k === 'KeyG') { page = 'fleet'; refresh() }
        else if (k === 'KeyT') { page = 'tune'; refresh() }
        else if (k === 'KeyM') Street.worldMap ? Street.worldMap.toggle(true) : ((page = 'route'), refresh())
        else if (k === 'KeyR') api.rev()
        else if (k === 'ArrowLeft') choose(api.S.car - 1)
        else if (k === 'ArrowRight') choose(api.S.car + 1)
      }
    },
    true,
  )

  // Build Unified Bottom-Left Navigation Pod wrapping #st (street + live speed-limit sign) and #mm (pure clean radar, zero GPS!)
  const navPod = document.createElement('div')
  navPod.id = 'uNavPod'
  navPod.innerHTML = `
    <div class="unp-head">
      <div class="unp-street" id="uNavStreetSlot"></div>
      <div class="unp-limit" id="uNavLimit" title="Ограничение скорости">60</div>
    </div>
    <div class="unp-map" id="uNavMapSlot"></div>
  `
  hud.appendChild(navPod)
  const stEl = $('#st'), mmEl = $('#mm'), northEl = $('#uMmNorth')
  if (stEl) navPod.querySelector('#uNavStreetSlot').appendChild(stEl)
  if (mmEl) navPod.querySelector('#uNavMapSlot').appendChild(mmEl)
  if (northEl) navPod.querySelector('#uNavMapSlot').appendChild(northEl)

  function syncNavPod() {}

  const dial = Street.dial()
  Street.initMobile?.()
  Street.initMultiplayer?.()
  Street.initTransit?.()
  Street.initTrains?.()
  Street.initCatenary?.()
  Street.radio?.syncUI?.()

  Street.frame = (dt) => {
    if (api.S.mode === 'menu') {
      if (prev === 'play' || prev === 'pick') {
        saveStats()
        togglePauseDrawer(false)
        if (page !== 'fleet') page = 'home'
        refresh()
      }
      if (page !== 'route' && page !== 'online' && !Street.worldMap?.state?.open) studio.draw()
    } else if (api.S.mode === 'play') {
      const p = api.P
      const keys = api.keys || {}
      // Speedbreaker on Left/Right Ctrl (KeyB is now Low Beam per Photo 4!)
      Street.updateSpeedbreaker?.(dt, !!(keys.ControlLeft || keys.ControlRight), Math.abs(p.v || 0))
      if (Street.ignitionOff) p.en = 0
      const rec = record(), speed = Math.abs(p.v), delta = speed * Math.min(0.1, dt)
      rec.meters += delta
      rec.points += delta * (1 + speed / 22 + (p.boosting ? 1 : 0) + 2 * (p.drift || 0))
      rec.top = Math.max(speed * 3.6, rec.top)
      if (prev === 'play') rec.fines += Math.max(0, (p.dmg || 0) - lastDmg) * 1000
      lastDmg = p.dmg || 0
      if ((timer += dt) > 5) { saveStats(); timer = 0 }
      dial(p, 1)
      Street.weather?.update(dt)
      Street.onFoot?.update(dt)
      Street.updatePDD?.(dt)
      Street.updateTransit?.(dt)
      Street.updateTrains?.(dt)
      Street.updateM1Corridor?.(dt)
      Street.updateCatenary?.(dt)
      Street.updateMultiplayer?.(dt)
    }
    prev = api.S.mode
  }

  refresh()
}
