// Mobile Touch Controls + Speedbreaker + Smooth Multi-Touch Steering & Pedals
Street.initMobile = () => {
  const api = window.__g
  const hud = document.querySelector('#hud')
  if (!hud || document.querySelector('#uTouch')) return

  const wrap = document.createElement('div')
  wrap.id = 'uTouch'
  wrap.innerHTML = `
    <div class="ut-pad ut-steer">
      <button class="ut-btn ut-arrow" data-key="KeyA" aria-label="Влево">◀</button>
      <button class="ut-btn ut-arrow" data-key="KeyD" aria-label="Вправо">▶</button>
    </div>
    <div class="ut-pad ut-pedals">
      <div class="ut-col">
        <button class="ut-btn ut-slomo" data-key="ControlLeft" aria-label="Слоу-мо">СЛОУ</button>
        <button class="ut-btn ut-nos" data-key="ShiftLeft" aria-label="Нитро">NOS</button>
        <button class="ut-btn ut-drift" data-key="Space" aria-label="Дрифт">ДРИФТ</button>
      </div>
      <button class="ut-btn ut-brake" data-key="KeyS" aria-label="Тормоз">ТОРМОЗ</button>
      <button class="ut-btn ut-gas" data-key="KeyW" aria-label="Газ">ГАЗ</button>
    </div>
  `
  hud.append(wrap)

  const isTouch = matchMedia('(pointer: coarse)').matches && navigator.maxTouchPoints > 0
  if (isTouch) {
    wrap.classList.add('active')
    document.body.classList.add('touch-ui')
  }

  const activePointers = new Map()
  const syncKeys = () => {
    const keys = api.keys || {}
    const held = new Set(activePointers.values())
    for (const btn of wrap.querySelectorAll('.ut-btn')) {
      const k = btn.dataset.key
      const down = held.has(k)
      btn.classList.toggle('down', down)
      if (btn._wasDown !== down) {
        keys[k] = down ? 1 : 0
        btn._wasDown = down
      }
    }
  }

  for (const btn of wrap.querySelectorAll('.ut-btn')) {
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

  // Prevent accidental pinch-zoom / scroll during gameplay
  document.addEventListener(
    'touchmove',
    (e) => {
      if (api.S?.mode === 'play' && !e.target.closest('#uWxPop, #uChatLog, #uOnlinePanel')) {
        e.preventDefault()
      }
    },
    { passive: false },
  )

  Street.toggleTouch = () => {
    const on = wrap.classList.toggle('active')
    document.body.classList.toggle('touch-ui', on)
    return on
  }
}
