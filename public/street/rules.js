// Apple Dark Frosted Glass Settings Center + Realism & ПДД + Car Optics + Complete System Controls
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
    let badge = document.getElementById('uPddBadge')
    if (!badge) {
      badge = document.createElement('div')
      badge.id = 'uPddBadge'
      document.getElementById('hud')?.appendChild(badge)
    }
    badge.hidden = !Street.realism.pdd
    if (!Street.realism.pdd) return
    const kmh = Math.round(Math.abs(window.__g?.P?.v || 0) * 3.6)
    const over = kmh > Street.pddLimit + 18
    badge.innerHTML = `
      <div class="pdd-sign ${over ? 'over' : ''}">${Street.pddLimit}</div>
      <div class="pdd-meta">
        <b>ПДД ВКЛ</b>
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
    syncRulesModal()
  }

  Street.setPddMode = (on) => {
    Street.realism.pdd = !!on
    saveRealism()
    updatePddBadge()
    window.__g?.toast?.(on ? 'Режим ПДД ВКЛ' : 'Режим ПДД ВЫКЛ', on ? 'Соблюдайте светофоры и скорость' : 'Свободная езда без штрафов', 1.6)
    syncRulesModal()
  }

  Street.toggleOptic = (which) => {
    const o = Street.optics
    if (which === 'left') { o.left = !o.left; if (o.left) { o.right = false; o.hazard = false } }
    else if (which === 'right') { o.right = !o.right; if (o.right) { o.left = false; o.hazard = false } }
    else if (which === 'hazard') { o.hazard = !o.hazard; if (o.hazard) { o.left = false; o.right = false } }
    const label = o.hazard ? 'Аварийка ВКЛ' : o.left ? 'Левый поворотник' : o.right ? 'Правый поворотник' : 'Поворотники ВЫКЛ'
    window.__g?.toast?.('Свет и сигналы', label, 1.1)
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

  // ===== APPLE DARK FROSTED GLASS SETTINGS CENTER =====
  function ensureModal() {
    let modal = document.getElementById('uHelpModal')
    if (modal) return modal
    modal = document.createElement('div')
    modal.id = 'uHelpModal'
    modal.className = 'ag-modal'
    const styleChips = (Street.styles?.list || [])
      .map((s) => `<button type="button" data-worldstyle="${s.id}" class="${s.id === (Street.styles?.current || 'realism') ? 'on' : ''}">${s.short}</button>`)
      .join('')

    modal.innerHTML = `
      <div class="ag-sheet" role="dialog" aria-modal="true" aria-labelledby="uhTitle">
        <header class="ag-head">
          <div class="ag-head-title">
            <span class="ag-kicker">PROJECT BELARUS</span>
            <h2 id="uhTitle">Настройки</h2>
          </div>
          <nav class="ag-seg" role="tablist" aria-label="Разделы настроек">
            <button type="button" role="tab" data-uhtab="graphics" class="on">Графика</button>
            <button type="button" role="tab" data-uhtab="vehicle">Авто и мир</button>
            <button type="button" role="tab" data-uhtab="audio">Звук</button>
            <button type="button" role="tab" data-uhtab="controls">Управление</button>
          </nav>
          <button type="button" id="uHelpClose" class="ag-close" aria-label="Закрыть">✕</button>
        </header>

        <div class="ag-body">
          <!-- TAB 1: GRAPHICS, STYLE & DEVICE OPTIMIZER -->
          <div class="ag-pane" data-uhpane="graphics">
            <div class="ag-hw-banner">
              <div class="ag-hw-meta">
                <span class="ag-label">ВАШЕ УСТРОЙСТВО</span>
                <b id="uhHwSummary">Анализ GPU и системы...</b>
                <small id="uhHwDesc">Оптимальный профиль подбирается автоматически.</small>
              </div>
              <span class="ag-pill-badge" id="uhHwActive">АВТО</span>
            </div>

            <div class="ag-sec-title">Профиль производительности</div>
            <div class="ag-prof-grid" id="uhPerfModes">
              <button type="button" data-perfmode="auto"><b>Авто</b><small>Подбирается под Mac, Windows или телефон</small></button>
              <button type="button" data-perfmode="apple_cool"><b>Тихий MacBook</b><small>60 FPS, DPR 1.25× — без перегрева</small></button>
              <button type="button" data-perfmode="win_ultra"><b>Ультра PBR</b><small>4K тени, MSAA 4×, максимум деталей</small></button>
              <button type="button" data-perfmode="win_balanced"><b>Баланс</b><small>Стабильные 60 FPS для ноутбуков и ПК</small></button>
              <button type="button" data-perfmode="eco_laptop"><b>Эко</b><small>Облегчённые шейдеры для встройки</small></button>
              <button type="button" data-perfmode="mobile_fast"><b>Смартфон</b><small>60 FPS и экономия батареи</small></button>
            </div>

            <div class="ag-sec-title">Стиль мира и персонажа</div>
            <div class="ag-chip-row" id="uhStyleRow">${styleChips}</div>

            <div class="ag-sec-title">Визуальный пресет NFS Most Wanted</div>
            <div class="ag-seg-inline" id="uhMwLookRow">
              <button type="button" data-setmwlook="x360">X360 Enhanced</button>
              <button type="button" data-setmwlook="clean">Clean</button>
              <button type="button" data-setmwlook="original">Original 2005</button>
            </div>

            <div class="ag-sec-title">Эффекты рендера</div>
            <div class="ag-group">
              ${swBtn('', 'Emissive Bloom', 'Свечение фар, неона, фонарей и вывесок Минска', 'data-fxmodal="bloom"')}
              ${swBtn('', 'Объёмный свет', 'Лучи фар и солнца в тумане и на закате', 'data-fxmodal="volumetric"')}
              ${swBtn('', 'Цветокоррекция', 'Кинематографичный контраст и баланс оттенков', 'data-fxmodal="grading"')}
              ${swBtn('', 'Отражения', 'Мокрый асфальт и зеркальные фасады зданий', 'data-fxmodal="reflections"')}
            </div>
          </div>

          <!-- TAB 2: VEHICLE, AERO, EXHAUST & REALISM -->
          <div class="ag-pane" data-uhpane="vehicle" hidden>
            <div class="ag-sec-title">Прострелы выхлопа и пламя</div>
            <div class="ag-seg-inline" id="uhPopsRow">
              <button type="button" data-setpops="original">Original</button>
              <button type="button" data-setpops="realistic">Realistic</button>
              <button type="button" data-setpops="aggressive">Aggressive</button>
            </div>

            <div class="ag-sec-title">Автомобиль и электроника</div>
            <div class="ag-group">
              ${swBtn('uSetAero', 'Активная аэродинамика', 'Выдвижной спойлер и воздушный тормоз SLR / Gallardo / 911')}
              ${swBtn('uSetTcs', 'Антибукс (TCS)', 'Стабилизация тяги при резком разгоне')}
              ${swBtn('uSetAbs', 'Система ABS', 'Контроль блокировки колёс при торможении')}
            </div>

            <div class="ag-sec-title">Реализм, ПДД и полиция</div>
            <div class="ag-group">
              ${swBtn('uTogDamage', 'Повреждения кузова', 'Вмятины, разбитые фары и дым при столкновениях')}
              ${swBtn('uTogPdd', 'Режим ПДД и ГАИ', 'Контроль красного света, лимитов 60/80/100 и штрафов')}
              ${swBtn('uTogCop', 'Патрули ДАІ', 'Спокойные патрульные экипажи на улицах Минска')}
              ${swBtn('uTogPursuit', 'Погони ДАІ (Most Wanted)', 'Динамические погони уровня Heat ×1–×5')}
            </div>
          </div>

          <!-- TAB 3: SOUND & NFS RADIO -->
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

            <div class="ag-sec-title">Двигатели и озвучка</div>
            <div class="ag-group">
              <div class="ag-row">
                <div class="ag-row-txt">
                  <b>BMW M3 GTR · Онборд Нюрбургринг (P60B40 + прямозубая КПП)</b>
                  <small>Оригинальная 8-полосная запись с Нюрбургринга для M3 GTR + 16 реальных .gin профилей NFS Most Wanted</small>
                </div>
                <span class="ag-pill-badge subtle">RING + .GIN</span>
              </div>
            </div>
          </div>

          <!-- TAB 4: CONTROLS & MOBILE TOUCH -->
          <div class="ag-pane" data-uhpane="controls" hidden>
            <div class="ag-sec-title">Профиль игрока</div>
            <div class="ag-group" style="margin-bottom: 18px">
              <div class="ag-row">
                <div class="ag-row-txt">
                  <b>Ваш никнейм: <span id="uhNickLbl" style="color:var(--pb-accent,#c8ff00)">Игрок</span></b>
                  <small>Используется в главном меню, чате и онлайн-заездах</small>
                </div>
                <button type="button" id="uhChangeNick" class="u-back-btn">Изменить</button>
              </div>
            </div>

            <div class="ag-sec-title">Телефон и сенсорное управление</div>
            <div class="ag-group" style="margin-bottom: 18px">
              ${swBtn('uSetTouch', 'Сенсорные кнопки на экране', 'Педали, руль и панель быстрого доступа для смартфона и планшета')}
              <div class="ag-row">
                <div class="ag-row-txt">
                  <b>Режим руления на телефоне</b>
                  <small>Кнопки ◀ ▶ или плавный слайдер под большой палец</small>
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
                <h3>Вождение</h3>
                <div class="uh-krow"><span class="uh-caps"><kbd>W</kbd><kbd>↑</kbd></span><b>Газ</b></div>
                <div class="uh-krow"><span class="uh-caps"><kbd>S</kbd><kbd>↓</kbd></span><b>Тормоз / назад</b></div>
                <div class="uh-krow"><span class="uh-caps"><kbd>A</kbd><kbd>D</kbd></span><b>Руль влево / вправо</b></div>
                <div class="uh-krow"><span class="uh-caps"><kbd class="wide">Пробел</kbd></span><b>Ручник / дрифт</b></div>
                <div class="uh-krow"><span class="uh-caps"><kbd class="wide">Shift</kbd></span><b>Нитро (NOS)</b></div>
                <div class="uh-krow"><span class="uh-caps"><kbd class="wide">Ctrl</kbd></span><b>Слоу-мо</b></div>
              </div>
              <div class="uh-col">
                <h3>Свет и сигналы</h3>
                <div class="uh-krow"><span class="uh-caps"><kbd>Q</kbd><kbd>E</kbd></span><b>Поворотники</b></div>
                <div class="uh-krow"><span class="uh-caps"><kbd>X</kbd></span><b>Аварийка</b></div>
                <div class="uh-krow"><span class="uh-caps"><kbd>B</kbd></span><b>Ближний свет</b></div>
                <div class="uh-krow"><span class="uh-caps"><kbd>U</kbd></span><b>Дальний свет</b></div>
                <div class="uh-krow"><span class="uh-caps"><kbd>H</kbd></span><b>Гудок</b></div>
                <div class="uh-krow"><span class="uh-caps"><kbd>I</kbd></span><b>Зажигание</b></div>
              </div>
              <div class="uh-col">
                <h3>Мир и автомобиль</h3>
                <div class="uh-krow"><span class="uh-caps"><kbd>F</kbd></span><b>Выйти пешком / метро</b></div>
                <div class="uh-krow"><span class="uh-caps"><kbd>C</kbd></span><b>Смена камеры</b></div>
                <div class="uh-krow"><span class="uh-caps"><kbd>K</kbd><kbd>T</kbd></span><b>Капот / багажник</b></div>
                <div class="uh-krow"><span class="uh-caps"><kbd>M</kbd></span><b>Карта мира</b></div>
                <div class="uh-krow"><span class="uh-caps"><kbd>G</kbd></span><b>Гараж и автопарк</b></div>
                <div class="uh-krow"><span class="uh-caps"><kbd>P</kbd></span><b>Пауза</b></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `
    document.body.appendChild(modal)

    modal.addEventListener('click', (e) => {
      if (e.target === modal || e.target.id === 'uHelpClose') { modal.classList.remove('open'); return }
      const tb = e.target.closest('[data-uhtab]')
      if (tb) { setModalTab(tb.dataset.uhtab); return }
      const pm = e.target.closest('[data-perfmode]')
      if (pm) { Street.perf?.setMode(pm.dataset.perfmode); syncAllSettingsUI(); return }
      const ws = e.target.closest('[data-worldstyle]')
      if (ws) { Street.styles?.apply(ws.dataset.worldstyle); Street.syncWeatherUI?.(); syncAllSettingsUI(); return }
      const ml = e.target.closest('[data-setmwlook]')
      if (ml) { Street.styles?.setMwLook?.(ml.dataset.setmwlook); syncAllSettingsUI(); return }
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

  function setModalTab(tab) {
    if (tab === 'perf') tab = 'graphics'
    if (tab === 'realism') tab = 'vehicle'
    activeTab = tab
    const modal = ensureModal()
    const titles = { graphics: 'Графика и стиль', vehicle: 'Авто и мир', audio: 'Звук и радио', controls: 'Управление' }
    const ttl = modal.querySelector('#uhTitle')
    if (ttl) ttl.textContent = titles[tab] || 'Настройки'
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
      if (sum) sum.textContent = perf.summaryText().replace(/^[^\wА-Яа-яЁё]+\s*/, '')
      if (desc) desc.textContent = perf.state.active.desc + (perf.state.thermalLevel > 0 ? ' (Контроль нагрева)' : '')
      if (act) act.textContent = perf.state.active.short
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
