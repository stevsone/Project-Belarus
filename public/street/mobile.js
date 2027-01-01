// Mobile & Tablet Touch HUD: True Analog Gyroscope Tilt-to-Steer, Analog Slider, Crisp Buttons & Realistic Metal Pedals!
Street.initMobile = () => {
  const api = window.__g
  const hud = document.querySelector('#hud')
  if (!hud || document.querySelector('#uTouch')) return

  let steerMode = 'buttons'
  let pedalSize = 'md'
  let tiltSens = 1.2
  let tiltDead = 4 // degrees
  let tiltZero = 0
  let tiltRaw = 0
  let tiltActive = false
  let tiltPerm = 'unknown' // 'unknown' | 'granted' | 'denied' | 'unsupported'
  let tiltListenerBound = false

  try {
    if (['buttons', 'slider', 'tilt'].includes(localStorage.byTouchSteer)) steerMode = localStorage.byTouchSteer
    if (['sm', 'md', 'lg'].includes(localStorage.byPedalSize)) pedalSize = localStorage.byPedalSize
    const s = Number(localStorage.byTiltSens)
    if (Number.isFinite(s) && s >= 0.6 && s <= 2.4) tiltSens = s
    const d = Number(localStorage.byTiltDead)
    if (Number.isFinite(d) && d >= 2 && d <= 14) tiltDead = d
  } catch {}

  const wrap = document.createElement('div')
  wrap.id = 'uTouch'
  wrap.dataset.steer = steerMode
  wrap.dataset.psize = pedalSize
  wrap.innerHTML = `
    <!-- Clean Mobile / Tablet Top Action Bar -->
    <div class="ut-topbar" aria-label="Быстрые действия">
      <button type="button" class="ut-top-btn" data-act="pause" aria-label="Меню и пауза">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>
        <span>Меню</span>
      </button>
      <button type="button" class="ut-top-btn" data-act="settings" aria-label="Настройки">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09c-.66 0-1.25.4-1.51 1z"/></svg>
        <span>Опции</span>
      </button>
      <button type="button" class="ut-top-btn" data-act="map" aria-label="Карта">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" y1="3" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="21"/></svg>
        <span>Карта</span>
      </button>
      <button type="button" class="ut-top-btn" data-act="cam" aria-label="Камера">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>
        <span>Камера</span>
      </button>
      <button type="button" class="ut-top-btn" data-act="foot" id="utFootBtn" aria-label="Пешком">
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

    <!-- Bottom-Left Steering Cluster (Quick Mode Switch + Blinkers + Arrows / Analog Slider / Tilt Gauge) -->
    <div class="ut-pad ut-steer-zone">
      <div class="ut-steer-meta">
        <div class="ut-blink-row" aria-label="Поворотники">
          <button type="button" class="ut-btn ut-chip ut-blink" data-mblink="left" aria-label="Левый поворотник">◀</button>
          <button type="button" class="ut-btn ut-chip ut-blink" data-mblink="hazard" aria-label="Аварийка">▲</button>
          <button type="button" class="ut-btn ut-chip ut-blink" data-mblink="right" aria-label="Правый поворотник">▶</button>
        </div>
        <button type="button" class="ut-btn ut-chip ut-mode-pill" id="utModeCycle" title="Сменить режим руления">
          <span id="utModeLbl">СТРЕЛКИ</span>
        </button>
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

      <div class="ut-tilt-box" id="utTiltBox" aria-label="Управление наклоном">
        <div class="ut-tilt-bar"><i id="utTiltInd"></i></div>
        <div class="ut-tilt-row">
          <span id="utTiltRead">Наклоните устройство</span>
          <button type="button" class="ut-tilt-cal" id="utTiltCal">0°</button>
        </div>
      </div>
    </div>

    <!-- Bottom-Right Realistic Brushed-Aluminum Racing Pedals & Assists -->
    <div class="ut-pad ut-pedals-zone">
      <div class="ut-assist-row">
        <button type="button" class="ut-btn ut-chip ut-drift" data-key="Space" aria-label="Ручник">P</button>
        <button type="button" class="ut-btn ut-chip ut-nos" data-key="ShiftLeft" aria-label="Нитро">N₂O</button>
        <button type="button" class="ut-btn ut-chip ut-slomo" data-key="ControlLeft" aria-label="Слоу-мо">⏱</button>
      </div>
      <div class="ut-pedal-row">
        <button type="button" class="ut-btn ut-pedal ut-brake" data-key="KeyS" aria-label="Тормоз и задний ход">
          <span class="ut-ribs"><i></i><i></i><i></i><i></i></span>
          <b id="utBrakeLbl">ТОРМОЗ</b>
          <small>R</small>
        </button>
        <button type="button" class="ut-btn ut-pedal ut-gas" data-key="KeyW" aria-label="Газ">
          <span class="ut-ribs"><i></i><i></i><i></i><i></i><i></i></span>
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

  function updateModeLabel() {
    const lbl = wrap.querySelector('#utModeLbl')
    if (lbl) lbl.textContent = { buttons: 'СТРЕЛКИ', slider: 'СЛАЙДЕР', tilt: 'НАКЛОН' }[steerMode] || 'СТРЕЛКИ'
  }
  updateModeLabel()

  // Top mobile bar actions
  wrap.querySelector('.ut-topbar')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-act]')
    if (!btn) return
    const act = btn.dataset.act
    if (act === 'pause') Street.togglePauseDrawer?.()
    else if (act === 'settings') Street.openHelpModal?.('controls')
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

  // Quick steer mode cycle right in driving HUD
  wrap.querySelector('#utModeCycle')?.addEventListener('click', (e) => {
    e.stopPropagation()
    const order = ['buttons', 'slider', 'tilt']
    const next = order[(order.indexOf(steerMode) + 1) % order.length]
    Street.setTouchSteerMode(next)
    if (next === 'tilt') Street.requestTiltPermission()
    api.toast?.('Руление', { buttons: 'Стрелки', slider: 'Слайдер', tilt: 'Наклон устройства' }[next], 1.2)
  })

  function syncFootLabels() {
    const onFoot = !!Street.onFoot?.active
    const gas = document.getElementById('utGasLbl')
    const brk = document.getElementById('utBrakeLbl')
    const ft = document.getElementById('utFootBtn')
    if (gas) gas.textContent = onFoot ? 'ИДТИ' : 'ГАЗ'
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
      try { btn.setPointerCapture(e.pointerId) } catch {}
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

  // ===== TRUE ANALOG DIRECT-TOUCH STEERING SLIDER =====
  const slider = wrap.querySelector('#utSteerSlider')
  const knob = wrap.querySelector('#utSteerKnob')
  let slPid = null
  const updateSlider = (clientX) => {
    const r = slider.getBoundingClientRect()
    const half = Math.max(1, r.width * 0.5 - 28)
    const dx = Math.max(-half, Math.min(half, clientX - (r.left + r.width * 0.5)))
    const norm = dx / half
    if (knob) knob.style.transform = `translate3d(${dx.toFixed(1)}px, 0, 0)`
    Street.analogSteer = Math.abs(norm) < 0.08 ? 0 : Math.max(-1, Math.min(1, norm))
  }
  if (slider) {
    slider.addEventListener('pointerdown', (e) => {
      e.preventDefault(); e.stopPropagation()
      slPid = e.pointerId
      try { slider.setPointerCapture(e.pointerId) } catch {}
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
      Street.analogSteer = 0
    }
    slider.addEventListener('pointerup', endSl)
    slider.addEventListener('pointercancel', endSl)
    slider.addEventListener('lostpointercapture', endSl)
  }

  // ===== TRUE ANALOG GYROSCOPE / ACCELEROMETER TILT-TO-STEER =====
  const tiltInd = wrap.querySelector('#utTiltInd')
  const tiltRead = wrap.querySelector('#utTiltRead')
  let smoothedTilt = 0

  function getOrientationAngle() {
    if (typeof screen?.orientation?.angle === 'number') return screen.orientation.angle
    if (typeof window.orientation === 'number') return window.orientation
    return 0
  }

  function handleOrientation(e) {
    if (e.gamma == null && e.beta == null) return
    tiltActive = true
    const ang = ((getOrientationAngle() % 360) + 360) % 360
    // Pick natural left/right steering roll axis for both portrait AND landscape!
    let roll = 0
    if (ang === 90) roll = e.beta ?? 0
    else if (ang === 270) roll = -(e.beta ?? 0)
    else if (ang === 180) roll = -(e.gamma ?? 0)
    else roll = e.gamma ?? 0
    tiltRaw = roll

    if (steerMode !== 'tilt' || api.S?.mode !== 'play' || Street.onFoot?.active) {
      if (steerMode !== 'slider') Street.analogSteer = 0
      return
    }
    let delta = roll - tiltZero
    const ad = Math.abs(delta)
    if (ad < tiltDead) {
      delta = 0
    } else {
      delta = Math.sign(delta) * (ad - tiltDead)
    }
    // Full lock around ~28 deg divided by sensitivity
    const rawNorm = Math.max(-1, Math.min(1, (delta / 28) * tiltSens))
    smoothedTilt += (rawNorm - smoothedTilt) * 0.28
    Street.analogSteer = Math.abs(smoothedTilt) < 0.02 ? 0 : smoothedTilt

    if (tiltInd) {
      const pct = smoothedTilt * 42
      tiltInd.style.transform = `translate3d(${pct.toFixed(1)}%, 0, 0)`
      tiltInd.classList.toggle('turn', Math.abs(smoothedTilt) > 0.08)
    }
    if (tiltRead) {
      const deg = Math.round(roll - tiltZero)
      tiltRead.textContent = deg === 0 ? 'ПРЯМО · 0°' : `${deg > 0 ? 'ВПРАВО' : 'ВЛЕВО'} · ${Math.abs(deg)}°`
    }
  }

  function bindOrientationListener() {
    if (tiltListenerBound) return
    if (!('DeviceOrientationEvent' in window)) {
      tiltPerm = 'unsupported'
      if (tiltRead) tiltRead.textContent = 'Нет датчика наклона'
      return
    }
    window.addEventListener('deviceorientation', handleOrientation, true)
    tiltListenerBound = true
    tiltPerm = 'granted'
  }

  Street.requestTiltPermission = async () => {
    if (!('DeviceOrientationEvent' in window)) {
      tiltPerm = 'unsupported'
      if (tiltRead) tiltRead.textContent = 'Нет гироскопа — выберите Стрелки'
      Street.syncPerfUI?.()
      return false
    }
    try {
      if (typeof DeviceOrientationEvent.requestPermission === 'function') {
        const res = await DeviceOrientationEvent.requestPermission()
        tiltPerm = res === 'granted' ? 'granted' : 'denied'
        if (tiltPerm === 'granted') {
          bindOrientationListener()
          setTimeout(() => Street.calibrateTilt(), 250)
          api.toast?.('Гироскоп', 'Управление наклоном включено', 1.4)
        } else {
          if (tiltRead) tiltRead.textContent = 'Доступ запрещён в браузере'
          api.toast?.('Гироскоп', 'Разрешите доступ к датчикам', 1.8)
        }
      } else {
        bindOrientationListener()
        setTimeout(() => Street.calibrateTilt(), 250)
      }
    } catch {
      tiltPerm = 'denied'
    }
    Street.syncPerfUI?.()
    return tiltPerm === 'granted'
  }

  Street.calibrateTilt = () => {
    tiltZero = tiltRaw
    smoothedTilt = 0
    Street.analogSteer = 0
    if (tiltRead) tiltRead.textContent = 'Откалибровано · 0°'
    api.toast?.('Наклон', 'Нулевое положение сохранено', 1.1)
  }

  wrap.querySelector('#utTiltCal')?.addEventListener('click', (e) => {
    e.stopPropagation()
    if (!tiltListenerBound) Street.requestTiltPermission()
    else Street.calibrateTilt()
  })

  if (steerMode === 'tilt' && typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission !== 'function') {
    bindOrientationListener()
  }

  // Prevent accidental scroll / zoom during driving while keeping modals/settings scrollable
  document.addEventListener(
    'touchmove',
    (e) => {
      if (api.S?.mode === 'play' && !e.target.closest('#uWxPop, #uCarPop, #uRadPop, #uChatLog, #uOnlinePanel, #uHelpModal, #uFleetPanel, #uTunePanel, #uWorldMap')) {
        e.preventDefault()
      }
    },
    { passive: false },
  )

  Street.setTouchSteerMode = (m) => {
    steerMode = ['buttons', 'slider', 'tilt'].includes(m) ? m : 'buttons'
    wrap.dataset.steer = steerMode
    Street.analogSteer = 0
    smoothedTilt = 0
    if (steerMode !== 'tilt' && knob) knob.style.transform = 'translate3d(0,0,0)'
    updateModeLabel()
    try { localStorage.byTouchSteer = steerMode } catch {}
    if (steerMode === 'tilt' && !tiltListenerBound && typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission !== 'function') {
      bindOrientationListener()
    }
  }
  Street.getTouchSteerMode = () => steerMode
  Street.setTouchPedalSize = (sz) => {
    pedalSize = ['sm', 'md', 'lg'].includes(sz) ? sz : 'md'
    wrap.dataset.psize = pedalSize
    try { localStorage.byPedalSize = pedalSize } catch {}
  }
  Street.getTouchPedalSize = () => pedalSize
  Street.setTiltSens = (v) => {
    tiltSens = Math.max(0.6, Math.min(2.4, Number(v) || 1.2))
    try { localStorage.byTiltSens = String(tiltSens) } catch {}
  }
  Street.getTiltSens = () => tiltSens
  Street.setTiltDeadzone = (deg) => {
    tiltDead = Math.max(2, Math.min(14, Number(deg) || 4))
    try { localStorage.byTiltDead = String(tiltDead) } catch {}
  }
  Street.getTiltDeadzone = () => tiltDead
  Street.getTiltStatusText = () => {
    if (tiltPerm === 'unsupported') return 'На этом устройстве нет датчика наклона'
    if (tiltPerm === 'denied') return 'Доступ запрещён — разрешите датчики движения'
    if (tiltPerm === 'granted' && tiltActive) return 'Активен · держите экран ровно и нажмите «Ноль 0°»'
    if (tiltPerm === 'granted') return 'Включён · наклоняйте устройство влево / вправо'
    return 'Нажмите «Разрешить», если играете на iPhone / iPad'
  }

  Street.toggleTouch = (force) => {
    const on = typeof force === 'boolean' ? force : !wrap.classList.contains('active')
    wrap.classList.toggle('active', on)
    document.body.classList.toggle('touch-ui', on)
    if (!on) Street.analogSteer = 0
    return on
  }
}
