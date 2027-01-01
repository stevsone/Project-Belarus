// Clean, Effortless, Unified Collapsible Settings Engine (Obsidian Glass · Inspired by nfsrevived.com/mw)
// Features: clear icons, accordion collapse/expand sections, +/- steppers, tactile sliders, plain-Russian hints,
// render sharpness control, gyroscope tilt steering calibration, tablet/mobile responsive layout & keyboard legend!
;(() => {
  window.Street = window.Street || {}
  Street.realism = Street.realism || { damage: true, pdd: true }
  try {
    if (localStorage.byDamage === '0') Street.realism.damage = false
    if (localStorage.byPdd === '0') Street.realism.pdd = false
    if (localStorage.byActiveAero === '0') Street.activeAero = false
    else if (Street.activeAero === undefined) Street.activeAero = true
  } catch {}

  let activeTab = 'graphics'

  const NAV_ICONS = {
    graphics: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="12" rx="2"/><line x1="8" y1="20" x2="16" y2="20"/><line x1="12" y1="16" x2="12" y2="20"/></svg>',
    controls: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="10" rx="3"/><line x1="6" y1="12" x2="10" y2="12"/><line x1="8" y1="10" x2="8" y2="14"/><circle cx="15.5" cy="11" r=".9" fill="currentColor"/><circle cx="17.5" cy="13" r=".9" fill="currentColor"/></svg>',
    world:    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>',
    vehicle:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9L18 10l-2.3-4.6A2 2 0 0 0 13.9 4H10a2 2 0 0 0-1.8 1.1L6 10l-2.5 1.1C2.7 11.3 2 12.1 2 13v3c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/></svg>',
    audio:    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>',
  }

  const swBtn = (id, label, desc, extraAttr = '') => `
    <div class="ag-row">
      <div class="ag-row-txt"><b>${label}</b><small>${desc}</small></div>
      <button type="button" class="ag-switch" ${id ? `id="${id}"` : ''} ${extraAttr} role="switch" aria-checked="false"><i></i></button>
    </div>`

  const stepperSlider = (idPrefix, label, desc, min, max, step, val, unit = '%') => `
    <div class="ag-row ag-slider-row">
      <div class="ag-slider-top">
        <div class="ag-row-txt"><b>${label}</b><small>${desc}</small></div>
        <div class="ag-stepper">
          <button type="button" class="ag-step-btn" data-step="-1" data-target="${idPrefix}" aria-label="Уменьшить">−</button>
          <span class="ag-step-val" id="${idPrefix}Val">${val}${unit}</span>
          <button type="button" class="ag-step-btn" data-step="1" data-target="${idPrefix}" aria-label="Увеличить">+</button>
        </div>
      </div>
      <input id="${idPrefix}Rng" type="range" min="${min}" max="${max}" step="${step}" value="${val}" aria-label="${label}">
    </div>`

  const acc = (title, badge, body, open = true) => `
    <details class="ag-acc"${open ? ' open' : ''}>
      <summary class="ag-acc-head">
        <span class="ag-acc-chev" aria-hidden="true">▾</span>
        <span class="ag-acc-ttl">${title}</span>
        ${badge ? `<span class="ag-acc-badge">${badge}</span>` : ''}
      </summary>
      <div class="ag-acc-body">${body}</div>
    </details>`

  Street.setDamageMode = (on) => {
    Street.realism.damage = !!on
    try { localStorage.byDamage = on ? '1' : '0' } catch {}
    syncAllSettingsUI()
    window.__g?.toast?.('Повреждения кузова', on ? 'Включены' : 'Выключены', 1.4)
  }

  Street.setPddMode = (on) => {
    Street.realism.pdd = !!on
    try { localStorage.byPdd = on ? '1' : '0' } catch {}
    syncAllSettingsUI()
    window.__g?.toast?.('Режим ПДД и ГАИ', on ? 'Включён' : 'Выключен', 1.4)
  }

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
      <div class="ag-sheet ag-settings-v2 ag-settings-v3" role="dialog" aria-modal="true" aria-labelledby="uhTitle">
        <!-- Left Sidebar Rail -->
        <aside class="ag-sidebar" aria-label="Разделы настроек">
          <div class="ag-sb-brand">
            <span class="ag-kicker">PROJECT BELARUS</span>
            <h2>Настройки</h2>
          </div>
          <nav class="ag-sb-nav" role="tablist">
            <button type="button" role="tab" data-uhtab="graphics" class="on"><span class="ag-sb-ico">${NAV_ICONS.graphics}</span><span>Графика и HD</span></button>
            <button type="button" role="tab" data-uhtab="controls"><span class="ag-sb-ico">${NAV_ICONS.controls}</span><span>Управление</span></button>
            <button type="button" role="tab" data-uhtab="world"><span class="ag-sb-ico">${NAV_ICONS.world}</span><span>Время и погода</span></button>
            <button type="button" role="tab" data-uhtab="vehicle"><span class="ag-sb-ico">${NAV_ICONS.vehicle}</span><span>Авто и физика</span></button>
            <button type="button" role="tab" data-uhtab="audio"><span class="ag-sb-ico">${NAV_ICONS.audio}</span><span>Звук и радио</span></button>
          </nav>
          <div class="ag-sb-hw">
            <span class="ag-sb-hw-k">АКТИВНЫЙ ПРОФИЛЬ</span>
            <b id="uhHwActive">АВТО HD</b>
            <small id="uhHwShort">Подбор под устройство</small>
          </div>
        </aside>

        <!-- Right Clear Accordion Canvas -->
        <section class="ag-main">
          <header class="ag-main-head">
            <div>
              <h3 id="uhTitle">Графика и HD</h3>
              <p id="uhSubtitle">Чёткость рендера, профиль под ваше устройство и визуальный стиль</p>
            </div>
            <div class="ag-head-acts">
              <button type="button" id="uhResetBtn" class="ag-head-reset" title="Сбросить настройки графики и управления">Сброс</button>
              <button type="button" id="uHelpClose" class="ag-close" aria-label="Закрыть настройки">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/></svg>
              </button>
            </div>
          </header>

          <div class="ag-body">
            <!-- PANE 1: GRAPHICS & SHARPNESS -->
            <div class="ag-pane" data-uhpane="graphics">
              <div class="ag-hw-banner">
                <div class="ag-hw-meta">
                  <span class="ag-label">ВАШЕ УСТРОЙСТВО</span>
                  <b id="uhHwSummary">Определение GPU...</b>
                  <small id="uhHwDesc">Оптимальная чёткость подбирается автоматически.</small>
                </div>
                <span class="ag-pill-badge" id="uhHwPill">АВТО HD</span>
              </div>

              ${acc('Качество и профиль устройства', 'Быстрый выбор', `
                <div class="ag-prof-grid" id="uhPerfModes">
                  <button type="button" data-perfmode="auto"><b>Авто HD</b><small>Само определит ПК, MacBook, планшет или телефон</small></button>
                  <button type="button" data-perfmode="apple_cool"><b>Тихий MacBook</b><small>Чёткая Retina 1.5×, 60 FPS без перегрева</small></button>
                  <button type="button" data-perfmode="win_ultra"><b>Ультра HD</b><small>4K-тени, MSAA 4×, максимум деталей</small></button>
                  <button type="button" data-perfmode="win_balanced"><b>Баланс HD</b><small>Высокая резкость и плавные 60 FPS</small></button>
                  <button type="button" data-perfmode="eco_laptop"><b>Эко ноутбук</b><small>Лёгкие тени без мыльной картинки</small></button>
                  <button type="button" data-perfmode="mobile_fast"><b>Телефон / Планшет</b><small>HD-резкость при экономии батареи</small></button>
                </div>
              `, true)}

              ${acc('Чёткость картинки (против пикселей)', 'Рекомендуется 100%', `
                <div class="ag-group">
                  ${stepperSlider('uhSharp', 'Резкость рендера', 'Больше — чётче дома и машины. Меньше — выше FPS на слабом железе', 75, 150, 5, 100, '%')}
                </div>
              `, true)}

              ${acc('Эффекты рендера', 'Выкл. ускорит FPS', `
                <div class="ag-group">
                  ${swBtn('', 'Свечение фар и фонарей (Bloom)', 'Мягкий ореол вокруг огней и вывесок', 'data-fxmodal="bloom"')}
                  ${swBtn('', 'Объёмный свет', 'Лучи фар и солнца в тумане и на закате', 'data-fxmodal="volumetric"')}
                  ${swBtn('', 'Цветокоррекция', 'Приятный киноконтраст без засветов', 'data-fxmodal="grading"')}
                  ${swBtn('', 'Отражения на асфальте', 'Мокрые дороги и отражения в стёклах зданий', 'data-fxmodal="reflections"')}
                </div>
              `, false)}

              ${acc('Стиль мира и пресет NFS', 'Внешний вид', `
                <div class="ag-sub-lbl">Стиль мира и персонажа</div>
                <div class="ag-chip-row" id="uhStyleRow">${styleChips}</div>
                <div class="ag-sub-lbl" style="margin-top:14px">Цветовой пресет NFS Most Wanted</div>
                <div class="ag-seg-inline" id="uhMwLookRow">
                  <button type="button" data-setmwlook="x360">X360 Enhanced</button>
                  <button type="button" data-setmwlook="clean">Clean</button>
                  <button type="button" data-setmwlook="original">Original 2005</button>
                </div>
              `, false)}
            </div>

            <!-- PANE 2: CONTROLS, TILT STEERING, MOBILE & TABLET -->
            <div class="ag-pane" data-uhpane="controls" hidden>
              ${acc('Телефон и планшет (Сенсор и Наклон)', 'Для мобильных', `
                <div class="ag-group">
                  ${swBtn('uSetTouch', 'Сенсорные педали и кнопки', 'Показать педали ГАЗ / ТОРМОЗ, руль и панель на экране')}
                  <div class="ag-row ag-row-stack-sm">
                    <div class="ag-row-txt">
                      <b>Как поворачивать машину</b>
                      <small>Выберите удобный способ: наклон экрана как в гонках, стрелки или слайдер</small>
                    </div>
                    <div class="ag-seg-inline compact" id="uhSteerMode">
                      <button type="button" data-steermode="tilt">Наклон</button>
                      <button type="button" data-steermode="buttons">Стрелки</button>
                      <button type="button" data-steermode="slider">Слайдер</button>
                    </div>
                  </div>
                  <div class="ag-row ag-row-stack-sm" id="uhTiltActionsRow">
                    <div class="ag-row-txt">
                      <b>Датчик наклона (Гироскоп)</b>
                      <small id="uhTiltStatus">Нажмите «Разрешить», если играете на iPhone/iPad</small>
                    </div>
                    <div class="ag-inline-btns">
                      <button type="button" id="uhTiltPermBtn" class="ag-mini-btn primary">Разрешить</button>
                      <button type="button" id="uhTiltCalBtn" class="ag-mini-btn">Ноль 0°</button>
                    </div>
                  </div>
                  ${stepperSlider('uhTiltSens', 'Чувствительность наклона', 'Насколько резко руль реагирует на поворот телефона', 60, 240, 10, 120, '%')}
                  ${stepperSlider('uhTiltDead', 'Мёртвая зона (прямо)', 'Небольшой запас, чтобы машина не виляла сама', 2, 14, 1, 4, '°')}
                  <div class="ag-row ag-row-stack-sm">
                    <div class="ag-row-txt">
                      <b>Размер педалей и кнопок</b>
                      <small>Удобнее для маленького телефона или широкого планшета</small>
                    </div>
                    <div class="ag-seg-inline compact" id="uhPedalSize">
                      <button type="button" data-pedalsize="sm">Компакт</button>
                      <button type="button" data-pedalsize="md">Стандарт</button>
                      <button type="button" data-pedalsize="lg">Крупные</button>
                    </div>
                  </div>
                </div>
              `, true)}

              ${acc('Профиль игрока', 'Ник', `
                <div class="ag-group">
                  <div class="ag-row">
                    <div class="ag-row-txt">
                      <b>Ваш ник: <span id="uhNickLbl">Игрок</span></b>
                      <small>Отображается в главном меню, чате и онлайн-заездах</small>
                    </div>
                    <button type="button" id="uhChangeNick" class="ag-mini-btn">Изменить</button>
                  </div>
                </div>
              `, false)}

              ${acc('Клавиши на клавиатуре (ПК)', 'Справочник', `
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
                    <div class="uh-krow"><span class="uh-caps"><kbd>H</kbd></span><b>Сигнал</b></div>
                    <div class="uh-krow"><span class="uh-caps"><kbd>I</kbd></span><b>Двигатель</b></div>
                  </div>
                  <div class="uh-col">
                    <h4>Мир и автомобиль</h4>
                    <div class="uh-krow"><span class="uh-caps"><kbd>F</kbd></span><b>Выйти пешком / метро</b></div>
                    <div class="uh-krow"><span class="uh-caps"><kbd>C</kbd></span><b>Смена камеры</b></div>
                    <div class="uh-krow"><span class="uh-caps"><kbd>K</kbd><kbd>T</kbd></span><b>Капот / багажник</b></div>
                    <div class="uh-krow"><span class="uh-caps"><kbd>M</kbd></span><b>Карта мира HD</b></div>
                    <div class="uh-krow"><span class="uh-caps"><kbd>G</kbd></span><b>Гараж и автопарк</b></div>
                    <div class="uh-krow"><span class="uh-caps"><kbd>P</kbd></span><b>Пауза</b></div>
                  </div>
                </div>
              `, false)}
            </div>

            <!-- PANE 3: REGIONAL CLOCK, TIME OF DAY & WEATHER -->
            <div class="ag-pane" data-uhpane="world" hidden>
              <div class="ag-clock-card">
                <div>
                  <span class="ag-label">ВРЕМЯ РЕГИОНА</span>
                  <div class="ag-clock-big" id="uhClockLive">12:00</div>
                  <small id="uhClockLoc">Минск · UTC+3 (совпадает с Москвой)</small>
                </div>
                <span class="ag-live-pill" id="uhClockBadge"><i></i> LIVE</span>
              </div>

              ${acc('Синхронизация и время суток', 'Минск / Москва', `
                <div class="ag-group" style="margin-bottom:12px">
                  ${swBtn('uSetRealTime', 'Реальное время региона', 'Небо и освещение автоматически совпадают с текущим временем (UTC+3)')}
                </div>
                <div class="ag-chip-row" id="uhMoodRow">
                  <button type="button" data-setmood="dawn">Рассвет</button>
                  <button type="button" data-setmood="day">День</button>
                  <button type="button" data-setmood="golden">Закат</button>
                  <button type="button" data-setmood="evening">Вечер</button>
                  <button type="button" data-setmood="night">Ночь</button>
                  <button type="button" data-setmood="nightFog">Ночь · Туман</button>
                  <button type="button" data-setmood="neon">Неон-ночь</button>
                </div>
              `, true)}

              ${acc('Погодные условия', 'Климат', `
                <div class="ag-chip-row" id="uhCondRow">
                  <button type="button" data-setcond="dry">Ясно</button>
                  <button type="button" data-setcond="cloudy">Пасмурно</button>
                  <button type="button" data-setcond="drizzle">Дождь</button>
                  <button type="button" data-setcond="storm">Гроза</button>
                  <button type="button" data-setcond="fog">Туман</button>
                  <button type="button" data-setcond="snow">Снегопад</button>
                  <button type="button" data-setcond="blizzard">Метель</button>
                </div>
              `, true)}

              ${acc('Сугробы и туман', 'Ползунки', `
                <div class="ag-group">
                  ${stepperSlider('uhDrift', 'Сугробы на дорогах', 'Количество снега и налёта на проезжей части', 0, 100, 5, 0, '%')}
                  ${stepperSlider('uhFog', 'Плотность тумана', 'Густота дымки и дальность видимости', 0, 100, 5, 0, '%')}
                </div>
              `, false)}
            </div>

            <!-- PANE 4: VEHICLE, PHYSICS, AERO & REALISM -->
            <div class="ag-pane" data-uhpane="vehicle" hidden>
              ${acc('Выхлоп и электроника', 'Вождение', `
                <div class="ag-sub-lbl">Прострелы выхлопа и пламя</div>
                <div class="ag-seg-inline" id="uhPopsRow" style="margin-bottom:12px">
                  <button type="button" data-setpops="original">Обычный</button>
                  <button type="button" data-setpops="realistic">Реалистичный</button>
                  <button type="button" data-setpops="aggressive">Громкий</button>
                </div>
                <div class="ag-group">
                  ${swBtn('uSetAero', 'Активный спойлер', 'Автоматический воздушный тормоз SLR / Gallardo / 911')}
                  ${swBtn('uSetTcs', 'Антибукс (TCS)', 'Помогает не срываться в пробуксовку на старте')}
                  ${swBtn('uSetAbs', 'Система ABS', 'Не даёт колёсам заблокироваться при резком тормозе')}
                </div>
              `, true)}

              ${acc('Реализм, ПДД и ДАІ', 'Город', `
                <div class="ag-group">
                  ${swBtn('uTogDamage', 'Повреждения кузова', 'Вмятины, разбитые фары и дым при авариях')}
                  ${swBtn('uTogPdd', 'Режим ПДД и штрафы', 'Красный свет, ограничения 60 / 80 / 100 км/ч')}
                  ${swBtn('uTogCop', 'Патрули ДАІ', 'Патрульные машины на улицах Минска')}
                  ${swBtn('uTogPursuit', 'Погони ДАІ (Most Wanted)', 'Динамические погони уровня Heat ×1–×5')}
                </div>
              `, false)}
            </div>

            <!-- PANE 5: AUDIO & NFS RADIO -->
            <div class="ag-pane" data-uhpane="audio" hidden>
              ${acc('Автомагнитола NFS (62 трека)', 'Музыка', `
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
                  ${stepperSlider('uhRad', 'Громкость музыки', 'Отдельно от звука двигателя и поворотников', 0, 100, 5, 56, '%')}
                </div>
              `, true)}

              ${acc('Звуки двигателей', 'Акустика', `
                <div class="ag-group">
                  <div class="ag-row">
                    <div class="ag-row-txt">
                      <b>BMW M3 GTR · Нюрбургринг</b>
                      <small>8-полосный онборд P60B40 V8 и характерный вой КПП Hewland</small>
                    </div>
                    <span class="ag-pill-badge subtle">RING WAV</span>
                  </div>
                  <div class="ag-row">
                    <div class="ag-row-txt">
                      <b>Все авто (${Street.cars?.length || 25})</b>
                      <small>Реальные .gin записи двигателей NFS и звук реле поворотников</small>
                    </div>
                    <span class="ag-pill-badge subtle">HD .GIN</span>
                  </div>
                </div>
              `, false)}
            </div>
          </div>
        </section>
      </div>
    `
    document.body.appendChild(modal)

    // Helper for +/- steppers
    const applyStepTarget = (idPrefix, val) => {
      if (idPrefix === 'uhSharp') Street.perf?.setRenderScale?.(val / 100)
      else if (idPrefix === 'uhTiltSens') Street.setTiltSens?.(val / 100)
      else if (idPrefix === 'uhTiltDead') Street.setTiltDeadzone?.(val)
      else if (idPrefix === 'uhDrift') Street.weather?.setSnowdrifts(val / 100)
      else if (idPrefix === 'uhFog') Street.weather?.setFog(val / 100)
      else if (idPrefix === 'uhRad') {
        Street.radio?.setVolume(val / 100)
        const rv = document.getElementById('uRadVol')
        if (rv) rv.value = String(val)
      }
      syncAllSettingsUI()
    }

    modal.addEventListener('click', (e) => {
      if (e.target === modal || e.target.closest('#uHelpClose')) { modal.classList.remove('open'); return }
      const stepBtn = e.target.closest('.ag-step-btn')
      if (stepBtn) {
        const pre = stepBtn.dataset.target
        const inp = modal.querySelector('#' + pre + 'Rng')
        if (inp) {
          const stp = Number(inp.step || 1) * Number(stepBtn.dataset.step || 1)
          const nxt = Math.max(Number(inp.min), Math.min(Number(inp.max), Number(inp.value) + stp))
          inp.value = String(nxt)
          applyStepTarget(pre, nxt)
        }
        return
      }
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
        window.__g?.toast?.('Выхлоп', { original: 'Обычный', realistic: 'Реалистичный', aggressive: 'Громкий' }[Street.exhaustPopsMode], 1.4)
        syncAllSettingsUI()
        return
      }
      const sm = e.target.closest('[data-steermode]')
      if (sm) {
        Street.setTouchSteerMode?.(sm.dataset.steermode)
        if (sm.dataset.steermode === 'tilt') Street.requestTiltPermission?.()
        syncAllSettingsUI()
        return
      }
      const ps = e.target.closest('[data-pedalsize]')
      if (ps) { Street.setTouchPedalSize?.(ps.dataset.pedalsize); syncAllSettingsUI(); return }
      const fm = e.target.closest('[data-fxmodal]')
      if (fm && Street.fx) {
        const k = fm.dataset.fxmodal
        Street.fx[k] = !Street.fx[k]
        syncAllSettingsUI()
      }
    })

    for (const pre of ['uhSharp', 'uhTiltSens', 'uhTiltDead', 'uhDrift', 'uhFog', 'uhRad']) {
      modal.querySelector('#' + pre + 'Rng')?.addEventListener('input', (e) => applyStepTarget(pre, Number(e.target.value)))
    }

    modal.querySelector('#uhResetBtn')?.addEventListener('click', () => {
      Street.perf?.setRenderScale?.(1.0)
      Street.perf?.setMode?.('auto', true)
      Street.setTiltSens?.(1.2)
      Street.setTiltDeadzone?.(4)
      Street.setTouchPedalSize?.('md')
      Street.weather?.setSnowdrifts?.(0)
      Street.weather?.setFog?.(0)
      window.__g?.toast?.('Настройки', 'Сброшено на Авто HD', 1.5)
      syncAllSettingsUI()
    })

    modal.querySelector('#uhTiltPermBtn')?.addEventListener('click', async () => {
      await Street.requestTiltPermission?.()
      syncAllSettingsUI()
    })
    modal.querySelector('#uhTiltCalBtn')?.addEventListener('click', () => {
      Street.calibrateTilt?.()
      syncAllSettingsUI()
    })

    modal.querySelector('#uSetRealTime').onclick = () => {
      Street.weather?.setRealTime(!Street.weather.state.realTime)
      syncAllSettingsUI()
    }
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
    return modal
  }

  function setSwitch(el, on) {
    if (!el) return
    el.classList.toggle('on', !!on)
    el.setAttribute('aria-checked', String(!!on))
  }

  const TAB_META = {
    graphics: ['Графика и HD', 'Чёткость картинки, профиль устройства и визуальный стиль'],
    controls: ['Управление', 'Наклон телефона, педали, планшет и клавиши на ПК'],
    world:    ['Время и погода', 'Синхронизация с Беларусью и Москвой (UTC+3), климат и дорога'],
    vehicle:  ['Авто и физика', 'Выхлоп, активная аэродинамика, электроника и ПДД'],
    audio:    ['Звук и радио', 'Автомагнитола NFS (62 трека) и звуки двигателей'],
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

  function syncStepper(pre, val, unit = '%') {
    const r = document.getElementById(pre + 'Rng')
    const v = document.getElementById(pre + 'Val')
    if (r) r.value = String(val)
    if (v) v.textContent = val + unit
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
      syncStepper('uhSharp', Math.round((perf.getRenderScale?.() || 1) * 100), '%')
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

    // Mobile & Tilt steering sync
    const steerMode = Street.getTouchSteerMode?.() || 'buttons'
    document.querySelectorAll('[data-steermode]').forEach((b) => b.classList.toggle('on', b.dataset.steermode === steerMode))
    const pSize = Street.getTouchPedalSize?.() || 'md'
    document.querySelectorAll('[data-pedalsize]').forEach((b) => b.classList.toggle('on', b.dataset.pedalsize === pSize))
    syncStepper('uhTiltSens', Math.round((Street.getTiltSens?.() ?? 1.2) * 100), '%')
    syncStepper('uhTiltDead', Math.round(Street.getTiltDeadzone?.() ?? 4), '°')
    const ts = document.getElementById('uhTiltStatus')
    if (ts && Street.getTiltStatusText) ts.textContent = Street.getTiltStatusText()

    // World Clock & Weather Pane sync
    const ws = Street.weather?.state
    if (ws) {
      setSwitch(document.getElementById('uSetRealTime'), !!ws.realTime)
      document.querySelectorAll('[data-setmood]').forEach((b) => b.classList.toggle('on', b.dataset.setmood === ws.mood))
      document.querySelectorAll('[data-setcond]').forEach((b) => b.classList.toggle('on', b.dataset.setcond === ws.condition))
      syncStepper('uhDrift', Math.round((ws.drifts || 0) * 100), '%')
      syncStepper('uhFog', Math.round((ws.fogManual || 0) * 100), '%')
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
      if (rt) rt.textContent = rad.title || 'NFS Soundtrack'
      if (ra) ra.textContent = `${rad.artist || 'EA Trax'} · ${(rad.index ?? 0) + 1}/${rad.total || 62}`
      if (rp) rp.textContent = rad.playing ? '⏸' : '▶'
      syncStepper('uhRad', Math.round((Street.radio?.getVolume?.() ?? 0.56) * 100), '%')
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
