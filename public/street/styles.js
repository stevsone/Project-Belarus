// 6 Complete Live World Visual Styles + Dynamic Driver Character Skins + NFS MW Xbox 360 Graphics Stack
// Realism (GTA 6), Cyberpunk, Comic (Peter Parker/Spider-Man), GTA San Andreas (CJ),
// NFS Most Wanted (2005 / X360), NFS Underground 2
;(() => {
  const STYLES = [
    {
      id: 'realism',
      name: 'Реализм',
      short: 'Реализм',
      ico: '☀',
      mood: 'day',
      cond: 'dry',
      accent: '#c8ff00',
      cssFilter: 'contrast(1.04) saturate(1.08)',
      overlay: 'none',
      pixelScale: 1.0,
      driver: {
        name: 'GTA 6',
        skin: 0xc58d68, glove: 0xc58d68, sleeve: 0x262f3a, cuff: 0xd9d2c5, jeans: 0x2b3648,
        useGloves: false, cyberArm: false, webPattern: false, blocky: false,
      },
    },
    {
      id: 'cyberpunk',
      name: 'Киберпанк',
      short: 'Киберпанк',
      ico: '⚡',
      mood: 'neon',
      cond: 'drizzle',
      accent: '#00f0ff',
      cssFilter: 'contrast(1.14) saturate(1.36) brightness(1.14) hue-rotate(-6deg)',
      overlay: 'cyberpunk',
      pixelScale: 1.0,
      driver: {
        name: 'Кибер-гонщик',
        skin: 0xd2b09c, glove: 0x10141c, sleeve: 0x121722, cuff: 0x00f0ff, jeans: 0x161426,
        useGloves: true, cyberArm: true, webPattern: false, blocky: false,
      },
    },
    {
      id: 'comic',
      name: 'Комиксы',
      short: 'Комиксы',
      ico: '💥',
      mood: 'day',
      cond: 'dry',
      accent: '#ff3b4a',
      cssFilter: 'contrast(1.22) saturate(1.50) brightness(1.12)',
      overlay: 'comic',
      pixelScale: 1.0,
      driver: {
        name: 'Питер Паркер',
        skin: 0xc82028, glove: 0xc82028, sleeve: 0x1c4da8, cuff: 0xc82028, jeans: 0x183c82,
        useGloves: true, cyberArm: false, webPattern: true, blocky: false,
      },
    },
    {
      id: 'gtasa',
      name: 'GTA San Andreas',
      short: 'GTA SA',
      ico: '🌴',
      mood: 'golden',
      cond: 'dry',
      accent: '#f5a623',
      cssFilter: 'sepia(0.28) saturate(1.32) contrast(1.10) brightness(1.10) hue-rotate(-6deg)',
      overlay: 'gtasa',
      pixelScale: 1.0,
      driver: {
        name: 'CJ',
        skin: 0x613b25, glove: 0x613b25, sleeve: 0xf4f4f0, cuff: 0xe6e6e0, jeans: 0x2c4a78,
        useGloves: false, cyberArm: false, webPattern: false, blocky: false,
      },
    },
    {
      id: 'nfsmw',
      name: 'NFS: Most Wanted',
      short: 'NFS MW',
      ico: '◆',
      mood: 'golden',
      cond: 'dry',
      accent: '#ffd028',
      cssFilter: 'sepia(0.38) contrast(1.22) saturate(1.24) brightness(1.06) hue-rotate(4deg)',
      overlay: 'nfsmw',
      pixelScale: 1.0,
      driver: {
        name: 'Blacklist #1',
        skin: 0xc89674, glove: 0x18191d, sleeve: 0x1d1a16, cuff: 0xd9a024, jeans: 0x1c1e22,
        useGloves: true, cyberArm: false, webPattern: false, blocky: false,
      },
    },
    {
      id: 'nfsu2',
      name: 'NFS: Underground 2',
      short: 'NFS U2',
      ico: '◈',
      mood: 'night',
      cond: 'drizzle',
      accent: '#32f28a',
      cssFilter: 'contrast(1.16) saturate(1.36) hue-rotate(10deg) brightness(1.12)',
      overlay: 'nfsu2',
      pixelScale: 1.0,
      driver: {
        name: 'Bayview',
        skin: 0xc99674, glove: 0x161922, sleeve: 0x261d46, cuff: 0x32f28a, jeans: 0x162238,
        useGloves: true, cyberArm: false, webPattern: false, blocky: false,
      },
    },
  ]

  // NFS Most Wanted Look preset ('x360' | 'clean' | 'original')
  let mwLook = 'x360'
  try { if (localStorage.byMwLook) mwLook = localStorage.byMwLook } catch {}

  const BY_ID = new Map(STYLES.map((s) => [s.id, s]))
  let currentId = 'realism'
  try {
    const saved = localStorage.byWorldStyle
    if (saved && BY_ID.has(saved)) currentId = saved
  } catch {}

  let overlayEl = null
  function ensureOverlay() {
    if (overlayEl) return overlayEl
    overlayEl = document.createElement('div')
    overlayEl.id = 'uStyleFx'
    overlayEl.setAttribute('aria-hidden', 'true')
    document.body.appendChild(overlayEl)
    return overlayEl
  }

  function getStyle() {
    return BY_ID.get(currentId) || STYLES[0]
  }

  function applyDriverSkin(car) {
    const st = getStyle()
    const ck = car?.richCockpit
    if (!ck?.styleMats || !st?.driver) return
    const d = st.driver
    const sm = ck.styleMats
    if (sm.skin) sm.skin.color.setHex(d.skin)
    if (sm.hand) sm.hand.color.setHex(d.useGloves ? d.glove : d.skin)
    if (sm.sleeve) sm.sleeve.color.setHex(d.cyberArm ? 0x161c24 : d.sleeve)
    if (sm.rightFore) {
      sm.rightFore.color.setHex(d.cyberArm ? 0xaab4c0 : d.useGloves ? d.sleeve : d.skin)
      sm.rightFore.metalness = d.cyberArm ? 0.90 : 0.04
      sm.rightFore.roughness = d.cyberArm ? 0.18 : 0.72
      sm.rightFore.emissive?.setHex(d.cyberArm ? 0x004855 : 0x000000)
    }
    if (sm.leftFore) {
      sm.leftFore.color.setHex(d.useGloves ? d.sleeve : d.skin)
      sm.leftFore.emissive?.setHex(d.webPattern ? 0x33080a : 0x000000)
    }
    if (sm.cuff) {
      sm.cuff.color.setHex(d.cuff)
      sm.cuff.emissive?.setHex(d.cyberArm ? 0x008899 : d.id === 'nfsu2' ? 0x124428 : 0x000000)
    }
    if (sm.jeans) sm.jeans.color.setHex(d.jeans)
    // Toggle Spider-Man web accent stripes & Minecraft blocky sleeves!
    if (ck.driverArms) {
      for (const arm of ck.driverArms) {
        if (arm.fore) {
          arm.fore.material = arm.side === 1 ? (sm.rightFore || arm.fore.material) : (sm.leftFore || arm.fore.material)
        }
        if (arm.blockGeo && arm.roundGeo) {
          if (arm.fore) arm.fore.geometry = d.blocky ? arm.blockGeo : arm.roundGeo
          if (arm.upper) arm.upper.geometry = d.blocky ? arm.blockGeo : arm.roundGeo
        }
      }
    }
    // Toggle exterior/on-foot driver body tint too
    if (car.drv) {
      car.drv.traverse((o) => {
        if (!o.isMesh || !o.material?.color) return
        const n = (o.material.name || '').toLowerCase()
        if (/shirt|top|torso|jacket|sleeve/.test(n)) o.material.color.setHex(d.sleeve)
        else if (/pant|jean|leg/.test(n)) o.material.color.setHex(d.jeans)
        else if (/skin|head|face|hand/.test(n)) o.material.color.setHex(d.skin)
      })
    }
    // Apply subtle comic ink outlines to Minecraft / Comic cockpit trim
    if (ck.webAccent) ck.webAccent.visible = !!d.webPattern
    if (ck.cyberAccent) ck.cyberAccent.visible = !!d.cyberArm
    if (ck.driverName !== d.name) ck.driverName = d.name
  }

  function applyStyle(id, { syncWeather = true, silent = false } = {}) {
    if (!BY_ID.has(id)) id = 'realism'
    currentId = id
    try { localStorage.byWorldStyle = id } catch {}
    const st = getStyle()
    document.documentElement.dataset.style = st.id
    document.documentElement.style.setProperty('--pb-accent', st.accent)

    // Visual post-processing filter & overlay on both game canvas and menu showroom canvas!
    const cv = document.getElementById('c')
    const stCv = document.getElementById('studio')
    if (cv) {
      let filt = st.cssFilter
      if (st.id === 'nfsmw') {
        if (mwLook === 'x360') filt = 'sepia(0.30) contrast(1.22) saturate(1.26) brightness(1.08) hue-rotate(2deg)'
        else if (mwLook === 'clean') filt = 'contrast(1.14) saturate(1.16) brightness(1.08)'
        else filt = 'sepia(0.46) contrast(1.18) saturate(1.12) brightness(1.04) hue-rotate(5deg)'
      }
      cv.style.filter = filt
      cv.style.imageRendering = 'auto'
    }
    if (stCv) {
      stCv.style.filter = st.id === 'realism' ? 'none' : st.cssFilter
      stCv.style.imageRendering = 'auto'
    }

    const g = window.__g
    if (g?.renderer) {
      g.resizeRenderer?.()
      // Subtle scene tone-mapping exposure adjustments per aesthetic
      if (st.id === 'nfsmw') g.renderer.toneMappingExposure = mwLook === 'x360' ? 1.28 : mwLook === 'clean' ? 1.20 : 1.18
      else if (st.id === 'cyberpunk') g.renderer.toneMappingExposure = 1.38
      else if (st.id === 'comic') g.renderer.toneMappingExposure = 1.34
      else if (st.id === 'gtasa') g.renderer.toneMappingExposure = 1.24
      else g.renderer.toneMappingExposure = 1.16
    }
    if (Street.fx) {
      if (st.id === 'nfsmw') {
        Street.fx.bloom = true
        Street.fx.volumetric = true
        Street.fx.grading = true
        Street.fx.reflections = true
      }
    }

    // Full-screen stylized overlay (halftone dots for Comic, neon edge glow for Cyberpunk, warm haze for SA/MW, subtle pixel grid for Minecraft)
    const ov = ensureOverlay()
    ov.dataset.style = st.overlay

    // Sync sky/weather mood cleanly if requested
    if (syncWeather && Street.weather) {
      Street.weather.setMood(st.mood)
      Street.weather.setCondition(st.cond)
      g?.d6?.wx?.()
      Street.syncWeatherUI?.()
    }

    // Re-skin active car driver character immediately!
    const car = typeof g?.car === 'function' ? g.car() : g?.car
    if (car) applyDriverSkin(car)

    // Update all style buttons across Menu, Pause & Settings!
    document.querySelectorAll('[data-worldstyle]').forEach((el) => {
      el.classList.toggle('on', el.dataset.worldstyle === st.id)
    })
    const lbl = document.getElementById('uStyleLbl')
    if (lbl) lbl.textContent = st.short
    const drvLbl = document.getElementById('uDriverLbl')
    if (drvLbl) drvLbl.textContent = st.driver.name

    if (!silent) {
      g?.toast?.(`${st.ico} ${st.name}`, `Водитель: ${st.driver.name}`, 2.0)
    }
  }

  function cycleStyle() {
    const idx = STYLES.findIndex((s) => s.id === currentId)
    applyStyle(STYLES[(idx + 1) % STYLES.length].id)
  }

  Street.styles = {
    list: STYLES,
    get: getStyle,
    apply: applyStyle,
    cycle: cycleStyle,
    applyDriverSkin,
    setMwLook(mode) {
      if (!['x360', 'clean', 'original'].includes(mode)) return
      mwLook = mode
      try { localStorage.byMwLook = mode } catch {}
      applyStyle('nfsmw', { syncWeather: false, silent: true })
      window.__g?.toast?.('NFS MW Графика', mode === 'x360' ? 'X360 Enhanced' : mode === 'clean' ? 'Clean (без фильтра)' : 'Original 2005', 1.5)
    },
    get mwLook() { return mwLook },
    get current() { return currentId },
  }

  // Apply saved style gently on startup (don't overwrite weather unless user picked a non-default style)
  addEventListener('DOMContentLoaded', () => {
    setTimeout(() => applyStyle(currentId, { syncWeather: currentId !== 'realism', silent: true }), 250)
  })
})()
