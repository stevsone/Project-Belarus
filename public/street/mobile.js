// Apple Dark Frosted Glass Mobile Touch HUD + Ergonomic Multi-Touch Steering (Buttons or 1:1 Slider) & Pedals
Street.initMobile = () => {
  const api = window.__g
  const hud = document.querySelector('#hud')
  if (!hud || document.querySelector('#uTouch')) return

  let steerMode = 'buttons'
  try { if (localStorage.byTouchSteer === 'slider') steerMode = 'slider' } catch {}

  const wrap = document.createElement('div')
  wrap.id = 'uTouch'
  wrap.dataset.steer = steerMode
  wrap.innerHTML = `
    <!-- Clean Mobile Top Quick-Action Bar (Apple Dark Frosted Glass) -->
    <div class="ut-topbar" aria-label="Быстрые действия">
      <button type="button" class="ut-top-btn" data-act="pause" aria-label="Меню и пауза">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>
        <span>Меню</span>
      </button>
      <button type="button" class="ut-top-btn" data-act="map" aria-label="Карта">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" y1="3" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="21"/></svg>
        <span>Карта</span>
      </button>
      <button type="button" class="ut-top-btn" data-act="cam" aria-label="Смена камеры">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>
        <span>Камера</span>
      </button>
      <button type="button" class="ut-top-btn" data-act="foot" id="utFootBtn" aria-label="Выйти из машины">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="5" r="2.2"/><path d="M9 21l1.5-6-2-2.5 1-3.5 4 1.5 2.5 2"/><path d="M13.5 14l2.5 7"/></svg>
        <span>Пешком</span>
      </button>
      <button type="button" class="ut-top-btn" data-act="radio" aria-label="Радио">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>
        <span>Радио</span>
      </button>
      <button type="button" class="ut-top-btn" data-act="car" aria-label="Свет и двери">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3"/></svg>
        <span>Свет</span>
      </button>
    </div>

    <!-- Bottom-Left Ergonomic Steering Zone (Blinker Pills + Buttons OR Smooth 1:1 Direct-Touch Slider) -->
    <div class="ut-pad ut-steer-zone">
      <div class="ut-blink-row" aria-label="Поворотники">
        <button type="button" class="ut-btn ut-chip ut-blink" data-mblink="left" aria-label="Левый поворотник">◀</button>
        <button type="button" class="ut-btn ut-chip ut-blink" data-mblink="hazard" aria-label="Аварийка">▲</button>
        <button type="button" class="ut-btn ut-chip ut-blink" data-mblink="right" aria-label="Правый поворотник">▶</button>
      </div>
      <div class="ut-steer-btns">
        <button type="button" class="ut-btn ut-arrow" data-key="KeyA" aria-label="Поворот влево">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
        </button>
        <button type="button" class="ut-btn ut-arrow" data-key="KeyD" aria-label="Поворот вправо">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
        </button>
      </div>
      <div class="ut-slider" id="utSteerSlider" aria-label="Слайдер руля">
        <span class="ut-sl-hint">◀</span>
        <div class="ut-sl-knob" id="utSteerKnob"></div>
        <span class="ut-sl-hint">▶</span>
      </div>
    </div>

    <!-- Bottom-Right Pedals & Assist Strip -->
    <div class="ut-pad ut-pedals-zone">
      <div class="ut-assist-row">
        <button type="button" class="ut-btn ut-chip ut-drift" data-key="Space" aria-label="Ручник">РУЧНИК</button>
        <button type="button" class="ut-btn ut-chip ut-nos" data-key="ShiftLeft" aria-label="Нитро">NITRO</button>
        <button type="button" class="ut-btn ut-chip ut-slomo" data-key="ControlLeft" aria-label="Слоу-мо">СЛОУ</button>
      </div>
      <div class="ut-pedal-row">
        <button type="button" class="ut-btn ut-brake" data-key="KeyS" aria-label="Тормоз и задний ход">
          <b id="utBrakeLbl">ТОРМОЗ</b>
          <small>R</small>
        </button>
        <button type="button" class="ut-btn ut-gas" data-key="KeyW" aria-label="Газ">
          <b id="utGasLbl">ГАЗ</b>
          <small>▲</small>
        </button>
      </div>
    </div>
  `
  hud.append(wrap)

  const isTouch = (matchMedia('(pointer: coarse)').matches && navigator.maxTouchPoints > 0) || /iPhone|iPad|iPod|Android/i.test(navigator.userAgent || '')
  if (isTouch) {
    wrap.classList.add('active')
    document.body.classList.add('touch-ui')
  }

  // Top mobile bar actions
  wrap.querySelector('.ut-topbar')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-act]')
    if (!btn) return
    const act = btn.dataset.act
    if (act === 'pause') Street.togglePauseDrawer?.()
    else if (act === 'map') Street.worldMap?.toggle?.(true)
    else if (act === 'cam') {
      if (Street.onFoot?.active) Street.onFoot.toggle()
      api.S.view = (api.S.view + 1) % 3
      api.toast?.('Камера', ['От 3-го лица', 'Вид из салона', 'Вид сверху'][api.S.view], 1.1)
    } else if (act === 'foot') {
      Street.onFoot?.toggle?.()
      syncFootLabels()
    } else if (act === 'radio') {
      const pop = document.getElementById('uRadPop')
      if (pop) { pop.classList.toggle('open'); Street.radio?.syncUI?.() }
      else Street.radio?.togglePlay?.()
    } else if (act === 'car') {
      const pop = document.getElementById('uCarPop')
      if (pop) pop.classList.toggle('open')
    }
  })

  function syncFootLabels() {
    const onFoot = !!Street.onFoot?.active
    const gas = document.getElementById('utGasLbl')
    const brk = document.getElementById('utBrakeLbl')
    const ft = document.getElementById('utFootBtn')
    if (gas) gas.textContent = onFoot ? 'ВПЕРЁД' : 'ГАЗ'
    if (brk) brk.textContent = onFoot ? 'НАЗАД' : 'ТОРМОЗ'
    if (ft) {
      ft.classList.toggle('on', onFoot)
      const sp = ft.querySelector('span')
      if (sp) sp.textContent = onFoot ? 'В авто' : 'Пешком'
    }
  }
  setInterval(() => { if (wrap.classList.contains('active')) syncFootLabels() }, 600)

  const activePointers = new Map()
  const syncKeys = () => {
    const keys = api.keys || {}
    const held = new Set(activePointers.values())
    for (const btn of wrap.querySelectorAll('.ut-btn[data-key]')) {
      const k = btn.dataset.key
      const down = held.has(k)
      btn.classList.toggle('down', down)
      if (btn._wasDown !== down) {
        keys[k] = down ? 1 : 0
        btn._wasDown = down
      }
    }
  }

  // Mobile Turn Signal & Hazard quick toggles
  wrap.querySelector('.ut-blink-row')?.addEventListener('click', (e) => {
    const b = e.target.closest('[data-mblink]')
    if (!b) return
    e.stopPropagation()
    Street.toggleOptic?.(b.dataset.mblink)
  })

  for (const btn of wrap.querySelectorAll('.ut-btn[data-key]')) {
    const k = btn.dataset.key
    btn.addEventListener('pointerdown', (e) => {
      e.preventDefault()
      e.stopPropagation()
      btn.setPointerCapture(e.pointerId)
      activePointers.set(e.pointerId, k)
      syncKeys()
    })
    const release = (e) => {
      if (activePointers.has(e.pointerId)) {
        activePointers.delete(e.pointerId)
        syncKeys()
      }
    }
    btn.addEventListener('pointerup', release)
    btn.addEventListener('pointercancel', release)
    btn.addEventListener('lostpointercapture', release)
  }

  // Smooth 1:1 Direct-Touch Steering Slider (Apple pointer-capture tracking!)
  const slider = wrap.querySelector('#utSteerSlider')
  const knob = wrap.querySelector('#utSteerKnob')
  let slPid = null
  const updateSlider = (clientX) => {
    const r = slider.getBoundingClientRect()
    const half = Math.max(1, r.width * 0.5 - 28)
    const dx = Math.max(-half, Math.min(half, clientX - (r.left + r.width * 0.5)))
    const norm = dx / half
    if (knob) knob.style.transform = `translate3d(${dx.toFixed(1)}px, 0, 0)`
    const keys = api.keys || {}
    keys.KeyA = norm < -0.18 ? 1 : 0
    keys.KeyD = norm > 0.18 ? 1 : 0
  }
  if (slider) {
    slider.addEventListener('pointerdown', (e) => {
      e.preventDefault(); e.stopPropagation()
      slPid = e.pointerId
      slider.setPointerCapture(e.pointerId)
      slider.classList.add('active')
      updateSlider(e.clientX)
    })
    slider.addEventListener('pointermove', (e) => {
      if (e.pointerId !== slPid) return
      updateSlider(e.clientX)
    })
    const endSl = (e) => {
      if (e.pointerId !== slPid) return
      slPid = null
      slider.classList.remove('active')
      if (knob) knob.style.transform = 'translate3d(0, 0, 0)'
      const keys = api.keys || {}
      keys.KeyA = 0; keys.KeyD = 0
    }
    slider.addEventListener('pointerup', endSl)
    slider.addEventListener('pointercancel', endSl)
    slider.addEventListener('lostpointercapture', endSl)
  }

  // Prevent accidental pinch-zoom / scroll during gameplay (allow scroll inside panels & settings!)
  document.addEventListener(
    'touchmove',
    (e) => {
      if (api.S?.mode === 'play' && !e.target.closest('#uWxPop, #uCarPop, #uRadPop, #uChatLog, #uOnlinePanel, #uHelpModal, #uFleetPanel, #uTunePanel')) {
        e.preventDefault()
      }
    },
    { passive: false },
  )

  Street.setTouchSteerMode = (m) => {
    steerMode = m === 'slider' ? 'slider' : 'buttons'
    wrap.dataset.steer = steerMode
    try { localStorage.byTouchSteer = steerMode } catch {}
  }
  Street.getTouchSteerMode = () => steerMode

  Street.toggleTouch = (force) => {
    const on = typeof force === 'boolean' ? force : !wrap.classList.contains('active')
    wrap.classList.toggle('active', on)
    document.body.classList.toggle('touch-ui', on)
    return on
  }
}
