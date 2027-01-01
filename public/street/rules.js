// Photo 4 «УПРАВЛЕНИЕ» Controls Screen + Hardware Thermal Optimizer (Mac/Win/Mobile) + Realism & ПДД + Car Optics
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
    el.innerHTML = `<strong>🚨 ГАИ БЕЛАРУСИ · ${title}</strong><span>${detail}${fineByn ? ` · Штраф ${fineByn} BYN` : ''}</span>`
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
          showPddAlert('ПРОЕЗД НА КРАСНЫЙ', 'Останавливайтесь на красный сигнал светофора!', 80)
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

  let activeTab = 'controls'

  // ===== PHOTO 4 SLEEK «УПРАВЛЕНИЕ» + ADAPTIVE HARDWARE OPTIMIZER + REALISM MODAL =====
  function ensureModal() {
    let modal = document.getElementById('uHelpModal')
    if (modal) return modal
    modal = document.createElement('div')
    modal.id = 'uHelpModal'
    modal.innerHTML = `
      <div class="uh-card uh-photo4">
        <div class="uh-banner">
          <div class="uh-banner-left">
            <h2 id="uhTitle">УПРАВЛЕНИЕ</h2>
            <div class="uh-slash"><i></i><i></i><i></i><span></span></div>
          </div>
          <div class="uh-tabs">
            <button data-uhtab="controls" class="on">🎮 Управление</button>
            <button data-uhtab="perf">💻 Оптимизация</button>
            <button data-uhtab="realism">🚦 Реализм и ПДД</button>
          </div>
          <button id="uHelpClose" class="uh-close" aria-label="Закрыть">✕</button>
        </div>

        <!-- TAB 1: EXACT PHOTO 4 3-COLUMN CONTROLS LAYOUT -->
        <div class="uh-pane" data-uhpane="controls">
          <div class="uh-cols3">
            <div class="uh-col">
              <h3>ВОЖДЕНИЕ</h3>
              <div class="uh-krow"><span class="uh-caps"><kbd>W / Ц</kbd><kbd>↑</kbd></span><b>Газ</b></div>
              <div class="uh-krow"><span class="uh-caps"><kbd>S / Ы</kbd><kbd>↓</kbd></span><b>Тормоз / назад</b></div>
              <div class="uh-krow"><span class="uh-caps"><kbd>A / Ф</kbd><kbd>←</kbd></span><b>Влево</b></div>
              <div class="uh-krow"><span class="uh-caps"><kbd>D / В</kbd><kbd>→</kbd></span><b>Вправо</b></div>
              <div class="uh-krow"><span class="uh-caps"><kbd class="wide">Пробел</kbd></span><b>Ручник</b></div>
              <div class="uh-krow"><span class="uh-caps"><kbd class="wide">Shift</kbd></span><b>Нитро</b></div>
            </div>
            <div class="uh-col">
              <h3>СВЕТ И СИГНАЛЫ</h3>
              <div class="uh-krow"><span class="uh-caps"><kbd>Q / Й</kbd></span><b>Левый поворотник</b></div>
              <div class="uh-krow"><span class="uh-caps"><kbd>E / У</kbd></span><b>Правый поворотник</b></div>
              <div class="uh-krow"><span class="uh-caps"><kbd>X / Ч</kbd></span><b>Аварийка</b></div>
              <div class="uh-krow"><span class="uh-caps"><kbd>B / И</kbd></span><b>Ближний свет</b></div>
              <div class="uh-krow"><span class="uh-caps"><kbd>U / Г</kbd></span><b>Дальний свет</b></div>
              <div class="uh-krow"><span class="uh-caps"><kbd>H / Р</kbd></span><b>Гудок</b></div>
            </div>
            <div class="uh-col">
              <h3>АВТОМОБИЛЬ</h3>
              <div class="uh-krow"><span class="uh-caps"><kbd>T / Е</kbd></span><b>Багажник</b></div>
              <div class="uh-krow"><span class="uh-caps"><kbd>K / Л</kbd></span><b>Капот</b></div>
              <div class="uh-krow"><span class="uh-caps"><kbd>I / Ш</kbd></span><b>Зажигание</b></div>
              <div class="uh-krow"><span class="uh-caps"><kbd>C / С</kbd></span><b>Смена камеры</b></div>
              <div class="uh-krow"><span class="uh-caps"><kbd>R / К</kbd></span><b>Вернуть на трассу</b></div>
              <div class="uh-krow"><span class="uh-caps"><kbd>P / З</kbd></span><b>Пауза</b></div>
            </div>
          </div>
          <div class="uh-note">
            <span class="uh-dash"></span>
            <span>Багажник и капот: нажми, чтобы открыть, ещё раз — чтобы закрыть. Также: <b>[F]</b> Выйти пешком · <b>[9]</b> Двери · <b>[M]</b> Карта · <b>[G]</b> Гараж · <b>[Y]</b> Радио.</span>
          </div>
        </div>

        <!-- TAB 2: SMART ADAPTIVE HARDWARE & THERMAL OPTIMIZER (MACBOOK M2 / WINDOWS GPU / SMARTPHONE) -->
        <div class="uh-pane" data-uhpane="perf" hidden>
          <div class="uh-hw-card">
            <div>
              <div class="uh-hw-kicker">АВТО-ОПРЕДЕЛЕНИЕ УСТРОЙСТВА И ОХЛАЖДЕНИЕ</div>
              <b id="uhHwSummary">Анализ GPU и системы...</b>
              <small id="uhHwDesc">Подбираю оптимальные настройки под вашу видеокарту и процессор.</small>
            </div>
            <div class="uh-hw-badge" id="uhHwActive">АВТО</div>
          </div>
          <div class="uh-perf-grid" id="uhPerfModes">
            <button data-perfmode="auto"><b>🤖 Авто (под устройство)</b><small>Сам определяет MacBook M2, Windows GPU или смартфон</small></button>
            <button data-perfmode="apple_cool"><b>❄ Тихий MacBook (M1–M4)</b><small>60 FPS, DPR 1.25× — чётко и без перегрева</small></button>
            <button data-perfmode="win_ultra"><b>🔥 Ультра PBR (RTX / RX)</b><small>4K тени, MSAA 4×, полные отражения, без лимита FPS</small></button>
            <button data-perfmode="win_balanced"><b>⚖ Баланс (GTX / Ноут)</b><small>Оптимальная графика 60 FPS для игровых ноутбуков</small></button>
            <button data-perfmode="eco_laptop"><b>🌿 Эко (Intel / Встройка)</b><small>Плавный ход на встроенной графике без лагов</small></button>
            <button data-perfmode="mobile_fast"><b>📱 Смартфон / Планшет</b><small>Лёгкие шейдеры, 60 FPS и экономия батареи</small></button>
          </div>
          <div class="uh-fx-row">
            <button data-fxmodal="bloom" class="on">✨ Emissive Bloom</button>
            <button data-fxmodal="volumetric" class="on">☀ Объёмный свет</button>
            <button data-fxmodal="grading" class="on">🎨 Цветокоррекция</button>
            <button data-fxmodal="reflections" class="on">🪞 Отражения</button>
          </div>
        </div>

        <!-- TAB 3: REALISM, ПДД & POLICE -->
        <div class="uh-pane" data-uhpane="realism" hidden>
          <div class="uh-toggles">
            <div class="uh-toggle-row">
              <div>
                <b>💥 Реализм (повреждения машин)</b>
                <small>Вмятины кузова, разбитые фары и дым при столкновениях</small>
              </div>
              <button id="uTogDamage" class="uh-sw">ВКЛ</button>
            </div>
            <div class="uh-toggle-row">
              <div>
                <b>🚦 Режим ПДД (светофоры, знаки и ГАИ)</b>
                <small>Контроль красного света, лимитов скорости (60/80/100) и штрафов</small>
              </div>
              <button id="uTogPdd" class="uh-sw">ВЫКЛ</button>
            </div>
            <div class="uh-toggle-row">
              <div>
                <b>🛡 Патрули ДАІ в трафике</b>
                <small>Спокойные машины ДАІ на улицах Минска</small>
              </div>
              <button id="uTogCop" class="uh-sw">ВКЛ</button>
            </div>
            <div class="uh-toggle-row">
              <div>
                <b>🚨 Режим погони ДАІ (Most Wanted)</b>
                <small>Выкл — полиция спокойно патрулирует. Вкл — погони Heat ×1–×5</small>
              </div>
              <button id="uTogPursuit" class="uh-sw">ВЫКЛ</button>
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
      if (pm) { Street.perf?.setMode(pm.dataset.perfmode); syncPerfUI(); return }
      const fm = e.target.closest('[data-fxmodal]')
      if (fm && Street.fx) {
        const k = fm.dataset.fxmodal
        Street.fx[k] = !Street.fx[k]
        fm.classList.toggle('on', !!Street.fx[k])
      }
    })
    modal.querySelector('#uTogDamage').onclick = () => Street.setDamageMode(!Street.realism.damage)
    modal.querySelector('#uTogPdd').onclick = () => Street.setPddMode(!Street.realism.pdd)
    modal.querySelector('#uTogCop').onclick = () => { Street.setPoliceEnabled?.(!Street.police?.enabled); syncRulesModal() }
    modal.querySelector('#uTogPursuit').onclick = () => { Street.setPursuitMode?.(!Street.police?.pursuitEnabled); syncRulesModal() }
    return modal
  }

  function setModalTab(tab) {
    activeTab = tab
    const modal = ensureModal()
    const titles = { controls: 'УПРАВЛЕНИЕ', perf: 'ОПТИМИЗАЦИЯ', realism: 'РЕАЛИЗМ И ПДД' }
    const ttl = modal.querySelector('#uhTitle')
    if (ttl) ttl.textContent = titles[tab] || 'НАСТРОЙКИ'
    modal.querySelectorAll('[data-uhtab]').forEach((b) => b.classList.toggle('on', b.dataset.uhtab === tab))
    modal.querySelectorAll('[data-uhpane]').forEach((p) => (p.hidden = p.dataset.uhpane !== tab))
    syncRulesModal()
    syncPerfUI()
  }

  function syncPerfUI() {
    const perf = Street.perf
    if (!perf) return
    const sum = document.getElementById('uhHwSummary')
    const desc = document.getElementById('uhHwDesc')
    const act = document.getElementById('uhHwActive')
    if (sum) sum.textContent = perf.summaryText()
    if (desc) desc.textContent = perf.state.active.desc + (perf.state.thermalLevel > 0 ? ' (Активен контроль нагрева)' : '')
    if (act) act.textContent = perf.state.active.short
    document.querySelectorAll('[data-perfmode]').forEach((b) => b.classList.toggle('on', b.dataset.perfmode === perf.state.mode))
    document.querySelectorAll('[data-fxmodal]').forEach((b) => {
      if (Street.fx) b.classList.toggle('on', !!Street.fx[b.dataset.fxmodal])
    })
  }
  Street.syncPerfUI = syncPerfUI

  function syncRulesModal() {
    const td = document.getElementById('uTogDamage')
    const tp = document.getElementById('uTogPdd')
    const tc = document.getElementById('uTogCop')
    const tpr = document.getElementById('uTogPursuit')
    if (td) { td.textContent = Street.realism.damage ? 'ВКЛ' : 'ВЫКЛ'; td.classList.toggle('on', Street.realism.damage) }
    if (tp) { tp.textContent = Street.realism.pdd ? 'ВКЛ' : 'ВЫКЛ'; tp.classList.toggle('on', Street.realism.pdd) }
    if (tc) { const on = !!Street.police?.enabled; tc.textContent = on ? 'ВКЛ' : 'ВЫКЛ'; tc.classList.toggle('on', on) }
    if (tpr) { const on = !!Street.police?.pursuitEnabled; tpr.textContent = on ? 'ВКЛ' : 'ВЫКЛ'; tpr.classList.toggle('on', on) }
  }
  Street.syncRulesModal = syncRulesModal

  Street.openHelpModal = (tab = 'controls') => {
    const m = ensureModal()
    setModalTab(tab)
    m.classList.add('open')
  }

  // Bonus number-row shortcuts (7/8/9 parts, 1/2/3 signals, F2 controls)
  window.addEventListener('keydown', (e) => {
    if (['INPUT', 'SELECT', 'TEXTAREA'].includes(e.target.tagName) || e.repeat) return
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
