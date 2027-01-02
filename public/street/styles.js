// 6 Complete Live World Visual Styles + Dynamic Driver Character Skins + NFS MW Xbox 360 Graphics Stack
// Realism (GTA 6), Cyberpunk, Comic (Peter Parker/Spider-Man), GTA San Andreas (CJ),
// NFS Most Wanted (2005 / X360), NFS Underground 2
;(() => {
  const STYLES = [
    {
      id: 'realism',
      shaderCode: 0,
      name: 'Реализм',
      short: 'Реализм',
      ico: '',
      mood: null, // follows real regional time (Belarus / Moscow UTC+3)
      cond: 'dry',
      accent: '#E8EEF7',
      cssFilter: 'none',
      overlay: 'none',
      pixelScale: 1.0,
      map: {
        bg: '#070d1f', tileBg: '#0b1530', mmBg: '#10151d', park: '#12241f', water: '#1c4d8c', bld: '#1b2a50',
        roads: ['#2b3d68', '#5f74a8', '#9fb2dd', '#d5def5', '#ffffff'],
        m1: '#e5b84b', m1Glow: 'rgba(217, 178, 76, 0.35)', river: '#1b65a8',
        cityLbl: '#ffffff', distLbl: '#ffdf9a', streetLbl: '#e8f3ff', labelStroke: '#081118',
        arrowFill: '#f8fafc', arrowStroke: '#090c12',
      },
      driver: {
        name: 'GTA 6',
        skin: 0xc58d68, glove: 0xc58d68, sleeve: 0x262f3a, cuff: 0xd9d2c5, jeans: 0x2b3648,
        useGloves: false, cyberArm: false, webPattern: false,
      },
    },
    {
      id: 'cyberpunk',
      shaderCode: 4,
      name: 'Киберпанк',
      short: 'Киберпанк',
      ico: '',
      mood: 'neon',
      cond: 'drizzle',
      accent: '#00F0FF',
      cssFilter: 'none',
      overlay: 'cyberpunk',
      pixelScale: 1.0,
      map: {
        bg: '#070612', tileBg: 'rgba(0,0,0,0)', mmBg: '#090818', park: '#10242c', water: '#0e365c', bld: '#1a1438',
        bmpAlpha: 0.25,
        roads: ['#2a1858', '#14587a', '#00a8d8', '#00f0ff', '#ff2e93'],
        m1: '#ff2e93', m1Glow: 'rgba(255, 46, 147, 0.48)', river: '#00a8d8',
        cityLbl: '#00f0ff', distLbl: '#ff5cb8', streetLbl: '#e8f8ff', labelStroke: '#060410',
        arrowFill: '#00f0ff', arrowStroke: '#ff2e93',
      },
      driver: {
        name: 'Кибер-гонщик',
        skin: 0xd2b09c, glove: 0x10141c, sleeve: 0x121722, cuff: 0x38bdf8, jeans: 0x161426,
        useGloves: true, cyberArm: true, webPattern: false,
      },
    },
    {
      id: 'comic',
      shaderCode: 5,
      name: 'Комиксы',
      short: 'Комиксы',
      ico: '',
      mood: 'day',
      cond: 'dry',
      accent: '#FF3B4E',
      cssFilter: 'none',
      overlay: 'comic',
      pixelScale: 1.0,
      map: {
        bg: '#f2ead9', tileBg: '#faf3e3', mmBg: '#faf3e3', park: '#67be63', water: '#3d9df5', bld: '#c7ccd8',
        noBitmap: true,
        roads: ['#525866', '#2c313d', '#1d222b', '#ffd028', '#ff3b4e'],
        m1: '#e5484d', m1Glow: 'rgba(229, 72, 77, 0.35)', river: '#2684eb',
        cityLbl: '#0c0e14', distLbl: '#b8252b', streetLbl: '#11131a', labelStroke: '#ffffff',
        arrowFill: '#ff2d42', arrowStroke: '#0c0e14',
      },
      driver: {
        name: 'Питер Паркер',
        skin: 0xc82028, glove: 0xc82028, sleeve: 0x1c4da8, cuff: 0xc82028, jeans: 0x183c82,
        useGloves: true, cyberArm: false, webPattern: true,
      },
    },
    {
      id: 'gtasa',
      shaderCode: 1,
      name: 'GTA San Andreas',
      short: 'GTA SA',
      ico: '',
      mood: 'day',
      cond: 'dry',
      accent: '#E5A43B',
      cssFilter: 'none',
      overlay: 'gtasa',
      pixelScale: 1.0,
      map: {
        bg: '#1c1f1a', tileBg: 'rgba(0,0,0,0)', mmBg: '#1e221b', park: '#2d5730', water: '#3d6e8f', bld: '#4a4d47',
        bmpAlpha: 0.20,
        roads: ['#2b2d29', '#7e7d76', '#a8a59b', '#d4d0c4', '#ece8dc'],
        m1: '#d98c2b', m1Glow: 'rgba(217, 140, 43, 0.38)', river: '#3d6e8f',
        cityLbl: '#f4e6c0', distLbl: '#ffcf6e', streetLbl: '#f5edd6', labelStroke: '#0d0f0b',
        arrowFill: '#ffde59', arrowStroke: '#000000',
      },
      driver: {
        name: 'CJ',
        skin: 0x613b25, glove: 0x613b25, sleeve: 0xf4f4f0, cuff: 0xe6e6e0, jeans: 0x2c4a78,
        useGloves: false, cyberArm: false, webPattern: false,
      },
    },
    {
      id: 'nfsmw',
      shaderCode: 2,
      name: 'NFS: Most Wanted',
      short: 'NFS MW',
      ico: '',
      mood: 'golden',
      cond: 'dry',
      accent: '#F59E0B',
      cssFilter: 'none',
      overlay: 'nfsmw',
      pixelScale: 1.0,
      map: {
        bg: '#15120d', tileBg: 'rgba(0,0,0,0)', mmBg: '#18140e', park: '#292718', water: '#2b3d42', bld: '#332d24',
        bmpAlpha: 0.20,
        roads: ['#473f33', '#6e624e', '#998b70', '#c7b897', '#f0dfa8'],
        m1: '#f59e0b', m1Glow: 'rgba(245, 158, 11, 0.45)', river: '#2f4b52',
        cityLbl: '#ffe6a3', distLbl: '#fbbf24', streetLbl: '#f7ead0', labelStroke: '#120e09',
        arrowFill: '#ffb703', arrowStroke: '#141008',
      },
      driver: {
        name: 'Blacklist #1',
        skin: 0xc89674, glove: 0x18191d, sleeve: 0x1d1a16, cuff: 0xd9a024, jeans: 0x1c1e22,
        useGloves: true, cyberArm: false, webPattern: false,
      },
    },
    {
      id: 'nfsu2',
      shaderCode: 3,
      name: 'NFS: Underground 2',
      short: 'NFS U2',
      ico: '',
      mood: 'night',
      cond: 'drizzle',
      accent: '#2FD160',
      cssFilter: 'none',
      overlay: 'nfsu2',
      pixelScale: 1.0,
      map: {
        bg: '#060c1a', tileBg: 'rgba(0,0,0,0)', mmBg: '#081124', park: '#0a2926', water: '#0c3f6e', bld: '#13244a',
        bmpAlpha: 0.25,
        roads: ['#10354a', '#165a78', '#1aa0a8', '#38e8b0', '#b8fff0'],
        m1: '#2fd160', m1Glow: 'rgba(47, 209, 96, 0.42)', river: '#0e4d82',
        cityLbl: '#7affd4', distLbl: '#2fd160', streetLbl: '#d4fff4', labelStroke: '#050b18',
        arrowFill: '#2fd160', arrowStroke: '#040914',
      },
      driver: {
        name: 'Bayview',
        skin: 0xc99674, glove: 0x161922, sleeve: 0x261d46, cuff: 0x2fd160, jeans: 0x162238,
        useGloves: true, cyberArm: false, webPattern: false,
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
    else if (saved) localStorage.byWorldStyle = 'realism' // actively purge removed legacy styles!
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
    // Update forearm materials for Cyber / Comic / Classic driver skins
    if (ck.driverArms) {
      for (const arm of ck.driverArms) {
        if (arm.fore) {
          arm.fore.material = arm.side === 1 ? (sm.rightFore || arm.fore.material) : (sm.leftFore || arm.fore.material)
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
      if (st.id === 'nfsmw' && mwLook === 'original') filt = 'sepia(0.18) contrast(1.08) brightness(0.98)'
      cv.style.filter = filt
      cv.style.imageRendering = 'auto'
    }
    if (stCv) {
      const mFilt = {
        realism: 'none',
        gtasa: 'sepia(0.16) saturate(1.12) contrast(1.04)',
        nfsmw: 'sepia(0.22) contrast(1.12) saturate(1.05)',
        nfsu2: 'contrast(1.10) saturate(1.20) hue-rotate(6deg)',
        cyberpunk: 'contrast(1.10) saturate(1.22)',
        comic: 'contrast(1.18) saturate(1.30)',
      }[st.id] || 'none'
      stCv.style.filter = mFilt
      stCv.style.imageRendering = 'auto'
    }

    const g = window.__g
    if (g?.setStyle) {
      const code = st.id === 'nfsmw' && mwLook === 'clean' ? 0 : (st.shaderCode ?? 0)
      g.setStyle(code)
    }
    if (g?.renderer) {
      // Balanced exposure preventing blown-out sunlit whiteout across all styles (no mid-frame resizeRenderer flash!)
      if (st.id === 'nfsmw') g.renderer.toneMappingExposure = mwLook === 'x360' ? 1.12 : mwLook === 'clean' ? 1.12 : 1.06
      else if (st.id === 'cyberpunk') g.renderer.toneMappingExposure = 1.24
      else if (st.id === 'comic') g.renderer.toneMappingExposure = 1.16
      else if (st.id === 'gtasa') g.renderer.toneMappingExposure = 1.14
      else if (st.id === 'nfsu2') g.renderer.toneMappingExposure = 1.22
      else g.renderer.toneMappingExposure = 1.12
    }
    if (Street.fx) {
      if (st.id === 'nfsmw' || st.id === 'cyberpunk' || st.id === 'nfsu2') {
        Street.fx.bloom = true
        Street.fx.volumetric = true
        Street.fx.grading = true
        Street.fx.reflections = true
      }
    }

    // Full-screen subtle style border/vignette accent
    const ov = ensureOverlay()
    ov.dataset.style = st.overlay

    // Sync sky/weather mood cleanly if requested (Realism preserves live regional Belarus/Moscow clock!)
    if (syncWeather && Street.weather) {
      if (st.mood === null) {
        Street.weather.setRealTime(true, true)
      } else {
        Street.weather.setMood(st.mood, true, false)
      }
      Street.weather.setCondition(st.cond, true)
      g?.d6?.wx?.()
      Street.syncWeatherUI?.()
    }

    // Refresh vector minimap tiles, fullscreen world map, and instrument dial immediately!
    g?.invalidateMap?.()
    Street.dialRefresh?.()
    Street.worldMap?.refreshStyle?.()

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
      g?.toast?.(st.name, `Водитель: ${st.driver.name}`, 2.0)
    }
  }

  function cycleStyle() {
    const idx = STYLES.findIndex((s) => s.id === currentId)
    applyStyle(STYLES[(idx + 1) % STYLES.length].id)
  }

  Street.styles = {
    list: STYLES,
    get: getStyle,
    getMapTheme: () => getStyle().map || STYLES[0].map,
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
