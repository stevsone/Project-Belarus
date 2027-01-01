// Obsidian Telemetry 2-Column Settings Window (macOS Sequoia × GT7 Dark Glass) + ПДД + Car Optics
;(() => {
  let saved = {}
  try { saved = JSON.parse(localStorage.byRealism1 || '{}') } catch {}

  Street.realism = {
    damage: saved.damage !== undefined ? !!saved.damage : true,
    pdd: saved.pdd !== undefined ? !!saved.pdd : false,
  }
  Street.pddLimit = 60
  Street.pddStats = { fines: 0, violations: 0, cleanStreak: 0 }
  Street.optics = { left: false, right: false, hazard: false }
  Street.lowBeam = true

  function saveRealism() {
    try { localStorage.byRealism1 = JSON.stringify(Street.realism) } catch {}
  }

  let lastFineAt = 0, pddAlertTimer = null

  function showPddAlert(title, detail, fineByn = 0) {
    const now = performance.now()
    if (now - lastFineAt < 3800) return
    lastFineAt = now
    if (fineByn > 0) {
      Street.pddStats.fines += fineByn
      Street.pddStats.violations++
      Street.pddStats.cleanStreak = 0
    }
    let el = document.getElementById('uPddAlert')
    if (!el) {
      el = document.createElement('div')
      el.id = 'uPddAlert'
      document.body.appendChild(el)
    }
    el.innerHTML = `<strong>ГАИ БЕЛАРУСИ · ${title}</strong><span>${detail}${fineByn ? ` · Штраф ${fineByn} BYN` : ''}</span>`
    el.classList.add('show')
    clearTimeout(pddAlertTimer)
    pddAlertTimer = setTimeout(() => el.classList.remove('show'), 3400)
    updatePddBadge()
  }

  function updatePddBadge() {
    const kmh = Math.round(Math.abs(window.__g?.P?.v || 0) * 3.6)
    const over = kmh > Street.pddLimit + 18
    // Keep unified bottom-left Navigation Pod speed-limit sign live at all times!
    const limEl = document.getElementById('uNavLimit')
    if (limEl) {
      limEl.textContent = String(Street.pddLimit)
      limEl.classList.toggle('over', Street.realism.pdd && over)
    }

    let badge = document.getElementById('uPddBadge')
    if (!badge) {
      badge = document.createElement('div')
      badge.id = 'uPddBadge'
      document.getElementById('hud')?.appendChild(badge)
    }
    badge.hidden = !Street.realism.pdd
    if (!Street.realism.pdd) return
    badge.innerHTML = `
      <div class="pdd-sign ${over ? 'over' : ''}">${Street.pddLimit}</div>
      <div class="pdd-meta">
        <b>ПДД активны</b>
        <span>Штрафы: ${Street.pddStats.fines} BYN</span>
      </div>
    `
  }

  Street.onCollision = (impact) => {
    if (!Street.realism.pdd || impact < 4.5) return
    showPddAlert('ДТП / СТОЛКНОВЕНИЕ', 'Нарушение дистанции и безопасности', 120)
  }

  let checkAccum = 0, lastRedX = 1e9, lastRedZ = 1e9

  Street.updatePDD = (dt) => {
    const api = window.__g
    if (!api || api.S.mode !== 'play' || Street.onFoot?.active) return
    checkAccum += dt
    if (checkAccum < 0.25) return
    checkAccum = 0

    const p = api.P
    const kmh = Math.abs(p.v || 0) * 3.6
    const zone = api.C?.zone ? api.C.zone(p.x, p.z) : 2
    Street.pddLimit = zone === 2 ? 60 : zone === 1 ? 80 : 100
    updatePddBadge()
    if (!Street.realism.pdd) return

    if (kmh > Street.pddLimit + 22) {
      const over = Math.round(kmh - Street.pddLimit)
      showPddAlert('ПРЕВЫШЕНИЕ СКОРОСТИ', `+${over} км/ч (лимит ${Street.pddLimit} км/ч)`, over > 40 ? 160 : 40)
    }
    if (kmh > 18 && api.T?.phase) {
      const phase = api.T.phase(p.x, p.z, p.a)
      if (phase === 2 && Math.hypot(p.x - lastRedX, p.z - lastRedZ) > 35) {
        const stName = document.querySelector('#st b')?.textContent || ''
        if (stName && api.C?.roadDist?.(p.x, p.z) < 6) {
          lastRedX = p.x; lastRedZ = p.z
          showPddAlert('ПРОЕЗД НА КРАСНЫЙ', 'Останавливайтесь на красный сигнал светофора', 80)
        }
      }
    }
  }

  Street.setDamageMode = (on) => {
    Street.realism.damage = !!on
    saveRealism()
    if (!on) window.__g?.repair?.()
    window.__g?.toast?.(on ? 'Повреждения ВКЛ' : 'Повреждения ВЫКЛ', on ? 'Кузов мнётся при ДТП' : 'Кузов и фары неуязвимы', 1.6)
    syncAllSettingsUI()
  }

  Street.setPddMode = (on) => {
    Street.realism.pdd = !!on
    saveRealism()
    updatePddBadge()
    window.__g?.toast?.(on ? 'Режим ПДД ВКЛ' : 'Режим ПДД ВЫКЛ', on ? 'Соблюдайте светофоры и скорость' : 'Свободная езда без штрафов', 1.6)
    syncAllSettingsUI()
  }

  Street.toggleOptic = (which) => {
    const o = Street.optics
    if (which === 'left') { o.left = !o.left; if (o.left) { o.right = false; o.hazard = false } }
    else if (which === 'right') { o.right = !o.right; if (o.right) { o.left = false; o.hazard = false } }
    else if (which === 'hazard') { o.hazard = !o.hazard; if (o.hazard) { o.left = false; o.right = false } }
    // Sync popover and mobile blinker pills
    document.querySelectorAll('[data-optic]').forEach((b) => {
      b.classList.toggle('on', !!o[b.dataset.optic])
    })
    document.querySelectorAll('[data-mblink]').forEach((b) => {
      const k = b.dataset.mblink
      b.classList.toggle('on', !!(o[k] || o.hazard))
    })
    const label = o.hazard ? 'Аварийная сигнализация' : o.left ? 'Левый поворотник' : o.right ? 'Правый поворотник' : 'Поворотники выкл.'
    window.__g?.toast?.('Сигналы', label, 1.0)
  }

  // Uniform 1.75px monochrome outline SVG icons for the 2-column sidebar
  const NAV_ICONS = {
    graphics: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="12" rx="2"/><line x1="8" y1="20" x2="16" y2="20"/><line x1="12" y1="16" x2="12" y2="20"/></svg>',
    world: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>',
    vehicle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M5 17H3v-5l2.3-5.2A2 2 0 0 1 7.1 5.6h9.8a2 2 0 0 1 1.8 1.2L21 12v5h-2"/><path d="M3 12h18"/><circle cx="7.5" cy="17" r="2"/><circle cx="16.5" cy="17" r="2"/></svg>',
    audio: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
    controls: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="20" height="12" rx="2.5"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M8 14h8"/></svg>',
  }

  let activeTab = 'graphics'

  const swBtn = (id, label, desc, extraAttr = '') => `
    <div class="ag-row">
      <div class="ag-row-txt">
        <b>${label}</b>
        <small>${desc}</small>
      </div>
      <button type="button" ${id ? `id="${id}"` : ''} ${extraAttr} class="ag-switch" role="switch" aria-checked="false" aria-label="${label}"><i></i></button>
    </div>`

  // ===== OBSIDIAN TELEMETRY 2-COLUMN SETTINGS WINDOW =====
  function ensureModal() {
    let modal = document.getElementById('uHelpModal')
    if (modal) return modal
    modal = document.createElement('div')
    modal.id = 'uHelpModal'
    modal.className = 'ag-modal'
    const styleChips = (Street.styles?.list || [])
      .map((s) => `<button type="button" data-worldstyle="${s.id}" class="${s.id === (Street.styles?.current || 'realism') ? 'on' : ''}"><i class="ot-sdot" style="background:${s.accent}"></i><span>${s.short}</span></button>`)
      .join('')

    modal.innerHTML = `
      <div class="ag-sheet ag-settings-v2" role="dialog" aria-modal="true" aria-labelledby="uhTitle">
        <!-- Left Sidebar Rail -->
        <aside class="ag-sidebar" aria-label="Разделы настроек">
          <div class="ag-sb-brand">
            <span class="ag-kicker">PROJECT BELARUS</span>
            <h2>Настройки</h2>
          </div>
          <nav class="ag-sb-nav" role="tablist">
            <button type="button" role="tab" data-uhtab="graphics" class="on"><span class="ag-sb-ico">${NAV_ICONS.graphics}</span><span>Графика и стиль</span></button>
            <button type="button" role="tab" data-uhtab="world"><span class="ag-sb-ico">${NAV_ICONS.world}</span><span>Время и погода</span></button>
            <button type="button" role="tab" data-uhtab="vehicle"><span class="ag-sb-ico">${NAV_ICONS.vehicle}</span><span>Авто и физика</span></button>
            <button type="button" role="tab" data-uhtab="audio"><span class="ag-sb-ico">${NAV_ICONS.audio}</span><span>Звук и радио</span></button>
            <button type="button" role="tab" data-uhtab="controls"><span class="ag-sb-ico">${NAV_ICONS.controls}</span><span>Управление</span></button>
          </nav>
          <div class="ag-sb-hw">
            <span class="ag-sb-hw-k">СИСТЕМА</span>
            <b id="uhHwActive">АВТО</b>
            <small id="uhHwShort">Подбор под устройство</small>
          </div>
        </aside>

        <!-- Right Spacious Settings Canvas -->
        <section class="ag-main">
          <header class="ag-main-head">
            <div>
              <h3 id="uhTitle">Графика и стиль</h3>
              <p id="uhSubtitle">Качество рендера, профиль устройства и визуальная палитра</p>
            </div>
            <button type="button" id="uHelpClose" class="ag-close" aria-label="Закрыть">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/></svg>
            </button>
          </header>

          <div class="ag-body">
            <!-- PANE 1: GRAPHICS & VISUAL STYLE -->
            <div class="ag-pane" data-uhpane="graphics">
              <div class="ag-hw-banner">
                <div class="ag-hw-meta">
                  <span class="ag-label">ВАШЕ УСТРОЙСТВО</span>
                  <b id="uhHwSummary">Определение GPU...</b>
                  <small id="uhHwDesc">Оптимальный профиль подбирается автоматически.</small>
                </div>
                <span class="ag-pill-badge" id="uhHwPill">АВТО</span>
              </div>

              <div class="ag-sec-title">Профиль производительности</div>
              <div class="ag-prof-grid" id="uhPerfModes">
                <button type="button" data-perfmode="auto"><b>Авто</b><small>Адаптация под Mac, ПК или смартфон</small></button>
                <button type="button" data-perfmode="apple_cool"><b>Тихий MacBook</b><small>60 FPS, DPR 1.25× без нагрева</small></button>
                <button type="button" data-perfmode="win_ultra"><b>Ультра PBR</b><small>4K тени, MSAA 4×, максимум деталей</small></button>
                <button type="button" data-perfmode="win_balanced"><b>Баланс</b><small>Стабильные 60 FPS для ноутбуков</small></button>
                <button type="button" data-perfmode="eco_laptop"><b>Эко</b><small>Облегчённые шейдеры для встройки</small></button>
                <button type="button" data-perfmode="mobile_fast"><b>Смартфон</b><small>Плавные 60 FPS и экономия батареи</small></button>
              </div>

              <div class="ag-sec-title">Стиль мира и персонажа</div>
              <div class="ag-chip-row" id="uhStyleRow">${styleChips}</div>

              <div class="ag-sec-title">Пресет NFS Most Wanted</div>
              <div class="ag-seg-inline" id="uhMwLookRow">
                <button type="button" data-setmwlook="x360">X360 Enhanced</button>
                <button type="button" data-setmwlook="clean">Clean</button>
                <button type="button" data-setmwlook="original">Original 2005</button>
              </div>

              <div class="ag-sec-title">Эффекты рендера</div>
              <div class="ag-group">
                ${swBtn('', 'Emissive Bloom', 'Мягкое свечение фар, фонарей и вывесок', 'data-fxmodal="bloom"')}
                ${swBtn('', 'Объёмный свет', 'Лучи фар и солнца в тумане и сумерках', 'data-fxmodal="volumetric"')}
                ${swBtn('', 'Цветокоррекция', 'Сбалансированный киноконтраст без засветов', 'data-fxmodal="grading"')}
                ${swBtn('', 'Отражения', 'Мокрый асфальт и зеркальные фасады зданий', 'data-fxmodal="reflections"')}
              </div>
            </div>

            <!-- PANE 2: REGIONAL CLOCK, TIME OF DAY & WEATHER -->
            <div class="ag-pane" data-uhpane="world" hidden>
              <div class="ag-clock-card">
                <div>
                  <span class="ag-label">ВРЕМЯ РЕГИОНА</span>
                  <div class="ag-clock-big" id="uhClockLive">12:00</div>
                  <small id="uhClockLoc">Минск · UTC+3 (совпадает с Москвой)</small>
                </div>
                <span class="ag-live-pill" id="uhClockBadge"><i></i> LIVE</span>
              </div>

              <div class="ag-sec-title">Синхронизация</div>
              <div class="ag-group">
                ${swBtn('uSetRealTime', 'Реальное время региона', 'Автоматически синхронизирует небо и часы с Беларусью и Москвой (UTC+3)')}
              </div>

              <div class="ag-sec-title">Время суток (ручной выбор)</div>
              <div class="ag-chip-row" id="uhMoodRow">
                <button type="button" data-setmood="dawn">Рассвет</button>
                <button type="button" data-setmood="day">День</button>
                <button type="button" data-setmood="golden">Закат</button>
                <button type="button" data-setmood="evening">Вечер</button>
                <button type="button" data-setmood="night">Ночь</button>
                <button type="button" data-setmood="nightFog">Ночь · Туман</button>
                <button type="button" data-setmood="neon">Неон-ночь</button>
              </div>

              <div class="ag-sec-title">Погодные условия</div>
              <div class="ag-chip-row" id="uhCondRow">
                <button type="button" data-setcond="dry">Ясно</button>
                <button type="button" data-setcond="cloudy">Пасмурно</button>
                <button type="button" data-setcond="drizzle">Дождь</button>
                <button type="button" data-setcond="storm">Гроза</button>
                <button type="button" data-setcond="fog">Туман</button>
                <button type="button" data-setcond="snow">Снегопад</button>
                <button type="button" data-setcond="blizzard">Метель</button>
              </div>

              <div class="ag-sec-title">Атмосфера и дорога</div>
              <div class="ag-group">
                <div class="ag-row ag-slider-row">
                  <div class="ag-slider-top"><b>Сугробы на дорогах</b><span id="uhDriftVal">0%</span></div>
                  <input id="uhDriftRng" type="range" min="0" max="100" value="0" aria-label="Сугробы на дорогах">
                </div>
                <div class="ag-row ag-slider-row">
                  <div class="ag-slider-top"><b>Плотность тумана</b><span id="uhFogVal">0%</span></div>
                  <input id="uhFogRng" type="range" min="0" max="100" value="0" aria-label="Плотность тумана">
                </div>
              </div>
            </div>

            <!-- PANE 3: VEHICLE, PHYSICS, AERO & REALISM -->
            <div class="ag-pane" data-uhpane="vehicle" hidden>
              <div class="ag-sec-title">Прострелы выхлопа и пламя</div>
              <div class="ag-seg-inline" id="uhPopsRow">
                <button type="button" data-setpops="original">Original</button>
                <button type="button" data-setpops="realistic">Realistic</button>
                <button type="button" data-setpops="aggressive">Aggressive</button>
              </div>

              <div class="ag-sec-title">Электроника автомобиля</div>
              <div class="ag-group">
                ${swBtn('uSetAero', 'Активная аэродинамика', 'Выдвижной спойлер и воздушный тормоз SLR / Gallardo / 911')}
                ${swBtn('uSetTcs', 'Антибукс (TCS)', 'Стабилизация тяги при резком разгоне')}
                ${swBtn('uSetAbs', 'Система ABS', 'Контроль блокировки колёс при торможении')}
              </div>

              <div class="ag-sec-title">Реализм, ПДД и ДАІ</div>
              <div class="ag-group">
                ${swBtn('uTogDamage', 'Повреждения кузова', 'Вмятины, разбитые фары и дым при столкновениях')}
                ${swBtn('uTogPdd', 'Режим ПДД и ГАИ', 'Контроль красного света, лимитов 60 / 80 / 100 и штрафов')}
                ${swBtn('uTogCop', 'Патрули ДАІ', 'Патрульные экипажи на улицах Минска')}
                ${swBtn('uTogPursuit', 'Погони ДАІ (Most Wanted)', 'Динамические погони уровня Heat ×1–×5')}
              </div>
            </div>

            <!-- PANE 4: AUDIO & NFS RADIO -->
            <div class="ag-pane" data-uhpane="audio" hidden>
              <div class="ag-sec-title">Автомагнитола NFS (62 трека)</div>
              <div class="ag-group">
                <div class="ag-row ag-audio-now">
                  <div class="ag-row-txt">
                    <span class="ag-label">СЕЙЧАС ИГРАЕТ</span>
                    <b id="uhRadTitle">Riders On The Storm</b>
                    <small id="uhRadArtist">NFS Soundtrack</small>
                  </div>
                  <div class="ag-audio-ctrls">
                    <button type="button" id="uhRadPrev" title="Предыдущий">⏮</button>
                    <button type="button" id="uhRadPlay" class="primary" title="Играть / Пауза">▶</button>
                    <button type="button" id="uhRadNext" title="Следующий">⏭</button>
                    <button type="button" id="uhRadShuf" title="Перемешать">⇄</button>
                  </div>
                </div>
                <div class="ag-row ag-slider-row">
                  <div class="ag-slider-top">
                    <b>Громкость радио</b>
                    <span id="uhRadVolVal">56%</span>
                  </div>
                  <input id="uhRadVol" type="range" min="0" max="100" value="56" aria-label="Громкость радио">
                </div>
              </div>

              <div class="ag-sec-title">Двигатели и салонная акустика</div>
              <div class="ag-group">
                <div class="ag-row">
                  <div class="ag-row-txt">
                    <b>BMW M3 GTR · Онборд Нюрбургринг</b>
                    <small>8-полосная запись P60B40 V8 + прямозубая КПП Hewland</small>
                  </div>
                  <span class="ag-pill-badge subtle">RING WAV</span>
                </div>
                <div class="ag-row">
                  <div class="ag-row-txt">
                    <b>Профили Blacklist и Форсаж (${Street.cars?.length || 23} авто)</b>
                    <small>Реальные .gin записи двигателей + реле поворотников в салоне</small>
                  </div>
                  <span class="ag-pill-badge subtle">HD .GIN</span>
                </div>
              </div>
            </div>

            <!-- PANE 5: CONTROLS, PROFILE & MOBILE -->
            <div class="ag-pane" data-uhpane="controls" hidden>
              <div class="ag-sec-title">Профиль игрока</div>
              <div class="ag-group">
                <div class="ag-row">
                  <div class="ag-row-txt">
                    <b>Никнейм: <span id="uhNickLbl">Игрок</span></b>
                    <small>Отображается в главном меню, чате и онлайн-заездах</small>
                  </div>
                  <button type="button" id="uhChangeNick" class="u-back-btn">Изменить</button>
                </div>
              </div>

              <div class="ag-sec-title">Телефон и сенсорный экран</div>
              <div class="ag-group">
                ${swBtn('uSetTouch', 'Сенсорное управление', 'Педали, руль, поворотники и панель быстрого доступа')}
                <div class="ag-row">
                  <div class="ag-row-txt">
                    <b>Режим руления на телефоне</b>
                    <small>Кнопки поворота или плавный слайдер под большой палец</small>
                  </div>
                  <div class="ag-seg-inline compact" id="uhSteerMode">
                    <button type="button" data-steermode="buttons">Кнопки</button>
                    <button type="button" data-steermode="slider">Слайдер</button>
                  </div>
                </div>
              </div>

              <div class="ag-sec-title">Клавиатура (ПК)</div>
              <div class="uh-cols3">
                <div class="uh-col">
                  <h4>Вождение</h4>
                  <div class="uh-krow"><span class="uh-caps"><kbd>W</kbd><kbd>↑</kbd></span><b>Газ</b></div>
                  <div class="uh-krow"><span class="uh-caps"><kbd>S</kbd><kbd>↓</kbd></span><b>Тормоз / назад</b></div>
                  <div class="uh-krow"><span class="uh-caps"><kbd>A</kbd><kbd>D</kbd></span><b>Руль влево / вправо</b></div>
                  <div class="uh-krow"><span class="uh-caps"><kbd class="wide">Пробел</kbd></span><b>Ручник / дрифт</b></div>
                  <div class="uh-krow"><span class="uh-caps"><kbd class="wide">Shift</kbd></span><b>Нитро (N₂O)</b></div>
                  <div class="uh-krow"><span class="uh-caps"><kbd class="wide">Ctrl</kbd></span><b>Слоу-мо</b></div>
                </div>
                <div class="uh-col">
                  <h4>Свет и поворотники</h4>
                  <div class="uh-krow"><span class="uh-caps"><kbd>Q</kbd><kbd>1</kbd></span><b>Левый поворотник</b></div>
                  <div class="uh-krow"><span class="uh-caps"><kbd>E</kbd><kbd>3</kbd></span><b>Правый поворотник</b></div>
                  <div class="uh-krow"><span class="uh-caps"><kbd>X</kbd><kbd>2</kbd></span><b>Аварийка</b></div>
                  <div class="uh-krow"><span class="uh-caps"><kbd>B</kbd><kbd>U</kbd></span><b>Ближний / дальний</b></div>
                  <div class="uh-krow"><span class="uh-caps"><kbd>H</kbd></span><b>Звуковой сигнал</b></div>
                  <div class="uh-krow"><span class="uh-caps"><kbd>I</kbd></span><b>Зажигание</b></div>
                </div>
                <div class="uh-col">
                  <h4>Мир и автомобиль</h4>
                  <div class="uh-krow"><span class="uh-caps"><kbd>F</kbd></span><b>Выйти пешком / метро</b></div>
                  <div class="uh-krow"><span class="uh-caps"><kbd>C</kbd></span><b>Смена камеры</b></div>
                  <div class="uh-krow"><span class="uh-caps"><kbd>K</kbd><kbd>T</kbd></span><b>Капот / багажник</b></div>
                  <div class="uh-krow"><span class="uh-caps"><kbd>M</kbd></span><b>Карта мира</b></div>
                  <div class="uh-krow"><span class="uh-caps"><kbd>G</kbd></span><b>Гараж и автопарк</b></div>
                  <div class="uh-krow"><span class="uh-caps"><kbd>P</kbd></span><b>Меню паузы</b></div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    `
    document.body.appendChild(modal)

    modal.addEventListener('click', (e) => {
      if (e.target === modal || e.target.closest('#uHelpClose')) { modal.classList.remove('open'); return }
      const tb = e.target.closest('[data-uhtab]')
      if (tb) { setModalTab(tb.dataset.uhtab); return }
      const pm = e.target.closest('[data-perfmode]')
      if (pm) { Street.perf?.setMode(pm.dataset.perfmode); syncAllSettingsUI(); return }
      const ws = e.target.closest('[data-worldstyle]')
      if (ws) { Street.styles?.apply(ws.dataset.worldstyle); Street.syncWeatherUI?.(); syncAllSettingsUI(); return }
      const ml = e.target.closest('[data-setmwlook]')
      if (ml) { Street.styles?.setMwLook?.(ml.dataset.setmwlook); syncAllSettingsUI(); return }
      const md = e.target.closest('[data-setmood]')
      if (md) { Street.weather?.setMood(md.dataset.setmood); syncAllSettingsUI(); return }
      const cd = e.target.closest('[data-setcond]')
      if (cd) { Street.weather?.setCondition(cd.dataset.setcond); syncAllSettingsUI(); return }
      const pop = e.target.closest('[data-setpops]')
      if (pop) {
        Street.exhaustPopsMode = pop.dataset.setpops
        try { localStorage.byExhaustPops = Street.exhaustPopsMode } catch {}
        document.querySelectorAll('[data-exhpops]').forEach((b) => b.classList.toggle('on', b.dataset.exhpops === Street.exhaustPopsMode))
        window.__g?.toast?.('Выхлоп', { original: 'Original', realistic: 'Realistic', aggressive: 'Aggressive' }[Street.exhaustPopsMode], 1.4)
        syncAllSettingsUI()
        return
      }
      const sm = e.target.closest('[data-steermode]')
      if (sm) { Street.setTouchSteerMode?.(sm.dataset.steermode); syncAllSettingsUI(); return }
      const fm = e.target.closest('[data-fxmodal]')
      if (fm && Street.fx) {
        const k = fm.dataset.fxmodal
        Street.fx[k] = !Street.fx[k]
        syncAllSettingsUI()
      }
    })

    modal.querySelector('#uSetRealTime').onclick = () => {
      Street.weather?.setRealTime(!Street.weather.state.realTime)
      syncAllSettingsUI()
    }
    modal.querySelector('#uhDriftRng').addEventListener('input', (e) => {
      Street.weather?.setSnowdrifts(Number(e.target.value) / 100)
      syncAllSettingsUI()
    })
    modal.querySelector('#uhFogRng').addEventListener('input', (e) => {
      Street.weather?.setFog(Number(e.target.value) / 100)
      syncAllSettingsUI()
    })

    modal.querySelector('#uTogDamage').onclick = () => Street.setDamageMode(!Street.realism.damage)
    modal.querySelector('#uTogPdd').onclick = () => Street.setPddMode(!Street.realism.pdd)
    modal.querySelector('#uTogCop').onclick = () => { Street.setPoliceEnabled?.(!Street.police?.enabled); syncAllSettingsUI() }
    modal.querySelector('#uTogPursuit').onclick = () => { Street.setPursuitMode?.(!Street.police?.pursuitEnabled); syncAllSettingsUI() }
    modal.querySelector('#uSetAero').onclick = () => {
      Street.activeAero = Street.activeAero === false ? true : false
      try { localStorage.byActiveAero = Street.activeAero ? '1' : '0' } catch {}
      const btn = document.getElementById('uPopAero')
      if (btn) { btn.classList.toggle('on', Street.activeAero); btn.textContent = `Активный спойлер: ${Street.activeAero ? 'ВКЛ' : 'ВЫКЛ'}` }
      syncAllSettingsUI()
    }
    modal.querySelector('#uSetTcs').onclick = () => { Street.setMwTune?.('tcs', !Street.mwTune?.tcs); syncAllSettingsUI() }
    modal.querySelector('#uSetAbs').onclick = () => { Street.setMwTune?.('abs', !Street.mwTune?.abs); syncAllSettingsUI() }
    modal.querySelector('#uSetTouch').onclick = () => { Street.toggleTouch?.(); syncAllSettingsUI() }
    modal.querySelector('#uhChangeNick')?.addEventListener('click', () => {
      modal.classList.remove('open')
      Street.openNickGate?.(true)
    })
    modal.querySelector('#uhRadPrev').onclick = () => { Street.radio?.prev(); syncAllSettingsUI() }
    modal.querySelector('#uhRadPlay').onclick = () => { Street.radio?.togglePlay(); syncAllSettingsUI() }
    modal.querySelector('#uhRadNext').onclick = () => { Street.radio?.next(); syncAllSettingsUI() }
    modal.querySelector('#uhRadShuf').onclick = () => { Street.radio?.toggleShuffle(); syncAllSettingsUI() }
    modal.querySelector('#uhRadVol').addEventListener('input', (e) => {
      const v = Number(e.target.value)
      Street.radio?.setVolume(v / 100)
      const lbl = document.getElementById('uhRadVolVal')
      if (lbl) lbl.textContent = v + '%'
      const rv = document.getElementById('uRadVol')
      if (rv) rv.value = String(v)
    })
    return modal
  }

  function setSwitch(el, on) {
    if (!el) return
    el.classList.toggle('on', !!on)
    el.setAttribute('aria-checked', String(!!on))
  }

  const TAB_META = {
    graphics: ['Графика и стиль', 'Профиль устройства, визуальная эстетика и эффекты рендера'],
    world:    ['Время и погода', 'Синхронизация с реальным временем Беларуси и Москвы, климат и дорога'],
    vehicle:  ['Авто и физика', 'Выхлоп, активная аэродинамика, электроника и правила ПДД'],
    audio:    ['Звук и радио', 'Автомагнитола NFS (62 трека) и акустика двигателей'],
    controls: ['Управление', 'Профиль игрока, раскладка клавиатуры и сенсорный интерфейс'],
  }

  function setModalTab(tab) {
    if (tab === 'perf') tab = 'graphics'
    if (tab === 'realism') tab = 'vehicle'
    if (!TAB_META[tab]) tab = 'graphics'
    activeTab = tab
    const modal = ensureModal()
    const [ttlTxt, subTxt] = TAB_META[tab]
    const ttl = modal.querySelector('#uhTitle')
    const sub = modal.querySelector('#uhSubtitle')
    if (ttl) ttl.textContent = ttlTxt
    if (sub) sub.textContent = subTxt
    modal.querySelectorAll('[data-uhtab]').forEach((b) => b.classList.toggle('on', b.dataset.uhtab === tab))
    modal.querySelectorAll('[data-uhpane]').forEach((p) => (p.hidden = p.dataset.uhpane !== tab))
    syncAllSettingsUI()
  }

  function syncAllSettingsUI() {
    const perf = Street.perf
    if (perf) {
      const sum = document.getElementById('uhHwSummary')
      const desc = document.getElementById('uhHwDesc')
      const act = document.getElementById('uhHwActive')
      const pill = document.getElementById('uhHwPill')
      const sh = document.getElementById('uhHwShort')
      const cleanSum = perf.summaryText().replace(/^[^\wА-Яа-яЁё]+\s*/, '')
      if (sum) sum.textContent = cleanSum
      if (desc) desc.textContent = perf.state.active.desc + (perf.state.thermalLevel > 0 ? ' (Контроль нагрева)' : '')
      if (act) act.textContent = perf.state.active.short
      if (pill) pill.textContent = perf.state.active.short
      if (sh) sh.textContent = cleanSum.split('·')[0].trim()
      document.querySelectorAll('[data-perfmode]').forEach((b) => b.classList.toggle('on', b.dataset.perfmode === perf.state.mode))
    }
    document.querySelectorAll('[data-fxmodal]').forEach((b) => {
      if (Street.fx) setSwitch(b, !!Street.fx[b.dataset.fxmodal])
    })
    const curStyle = Street.styles?.current || 'realism'
    document.querySelectorAll('#uhStyleRow [data-worldstyle]').forEach((b) => b.classList.toggle('on', b.dataset.worldstyle === curStyle))
    const mwLook = Street.styles?.mwLook || 'x360'
    document.querySelectorAll('[data-setmwlook]').forEach((b) => b.classList.toggle('on', b.dataset.setmwlook === mwLook))
    const pops = Street.exhaustPopsMode || 'realistic'
    document.querySelectorAll('[data-setpops]').forEach((b) => b.classList.toggle('on', b.dataset.setpops === pops))
    const steerMode = Street.getTouchSteerMode?.() || 'buttons'
    document.querySelectorAll('[data-steermode]').forEach((b) => b.classList.toggle('on', b.dataset.steermode === steerMode))

    // World Clock & Weather Pane sync
    const ws = Street.weather?.state
    if (ws) {
      setSwitch(document.getElementById('uSetRealTime'), !!ws.realTime)
      document.querySelectorAll('[data-setmood]').forEach((b) => b.classList.toggle('on', b.dataset.setmood === ws.mood))
      document.querySelectorAll('[data-setcond]').forEach((b) => b.classList.toggle('on', b.dataset.setcond === ws.condition))
      const dp = Math.round((ws.drifts || 0) * 100)
      const fp = Math.round((ws.fogManual || 0) * 100)
      const dr = document.getElementById('uhDriftRng'), dv = document.getElementById('uhDriftVal')
      const fr = document.getElementById('uhFogRng'), fv = document.getElementById('uhFogVal')
      if (dr) dr.value = String(dp)
      if (dv) dv.textContent = dp + '%'
      if (fr) fr.value = String(fp)
      if (fv) fv.textContent = fp + '%'
    }
    const clk = Street.clock?.getNow?.()
    if (clk) {
      const cl = document.getElementById('uhClockLive')
      const loc = document.getElementById('uhClockLoc')
      const badge = document.getElementById('uhClockBadge')
      if (cl) cl.textContent = clk.timeStr
      if (loc) loc.textContent = `${clk.region} · ${clk.tzShort} (${ws?.realTime ? 'синхронизировано с регионом' : 'ручной выбор неба'})`
      if (badge) {
        badge.classList.toggle('manual', !ws?.realTime)
        badge.innerHTML = ws?.realTime ? '<i></i> LIVE' : 'РУЧНОЙ'
      }
    }

    setSwitch(document.getElementById('uTogDamage'), Street.realism.damage)
    setSwitch(document.getElementById('uTogPdd'), Street.realism.pdd)
    setSwitch(document.getElementById('uTogCop'), !!Street.police?.enabled)
    setSwitch(document.getElementById('uTogPursuit'), !!Street.police?.pursuitEnabled)
    setSwitch(document.getElementById('uSetAero'), Street.activeAero !== false)
    setSwitch(document.getElementById('uSetTcs'), !!Street.mwTune?.tcs)
    setSwitch(document.getElementById('uSetAbs'), !!Street.mwTune?.abs)
    setSwitch(document.getElementById('uSetTouch'), document.body.classList.contains('touch-ui'))
    const nl = document.getElementById('uhNickLbl')
    if (nl) {
      try { nl.textContent = localStorage.byNick || 'Игрок' } catch {}
    }

    const rad = Street.radio?.getCurrent?.()
    if (rad) {
      const rt = document.getElementById('uhRadTitle')
      const ra = document.getElementById('uhRadArtist')
      const rp = document.getElementById('uhRadPlay')
      const rv = document.getElementById('uhRadVol')
      const rvl = document.getElementById('uhRadVolVal')
      if (rt) rt.textContent = rad.title || 'NFS Soundtrack'
      if (ra) ra.textContent = `${rad.artist || 'EA Trax'} · ${(rad.index ?? 0) + 1}/${rad.total || 62}`
      if (rp) rp.textContent = rad.playing ? '⏸' : '▶'
      const pct = Math.round((Street.radio?.getVolume?.() ?? 0.56) * 100)
      if (rv) rv.value = String(pct)
      if (rvl) rvl.textContent = pct + '%'
    }
  }
  Street.syncPerfUI = syncAllSettingsUI
  Street.syncRulesModal = syncAllSettingsUI

  Street.openHelpModal = (tab = 'graphics') => {
    const m = ensureModal()
    setModalTab(tab)
    m.classList.add('open')
  }
  Street.closeHelpModal = () => {
    document.getElementById('uHelpModal')?.classList.remove('open')
  }

  // Bonus keyboard shortcuts (7/8/9 parts, 1/2/3 signals, F2 controls, Escape close settings)
  window.addEventListener('keydown', (e) => {
    if (['INPUT', 'SELECT', 'TEXTAREA'].includes(e.target.tagName) || e.repeat) return
    if (e.code === 'Escape') {
      const m = document.getElementById('uHelpModal')
      if (m?.classList.contains('open')) { e.preventDefault(); m.classList.remove('open'); return }
    }
    if (e.code === 'F2') {
      e.preventDefault()
      const m = ensureModal()
      if (m.classList.contains('open')) m.classList.remove('open')
      else Street.openHelpModal('controls')
      return
    }
    if (window.__g?.S?.mode !== 'play') return
    if (e.code === 'Digit7') Street.toggleCarPart?.('hood')
    else if (e.code === 'Digit8') Street.toggleCarPart?.('trunk')
    else if (e.code === 'Digit9') Street.toggleCarPart?.('doors')
    else if (e.code === 'Digit1') Street.toggleOptic('left')
    else if (e.code === 'Digit2') Street.toggleOptic('hazard')
    else if (e.code === 'Digit3') Street.toggleOptic('right')
  })
})()
