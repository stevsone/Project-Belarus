// Smart Adaptive Hardware & Thermal Optimization Engine (MacBook Apple Silicon, Windows GPUs, Integrated Laptops & Smartphones)
// Automatically inspects GPU, OS, CPU cores, RAM, DPR & Touch to tailor rendering resolution, MSAA, shadows, mirror cadence,
// and thermal frame pacing (e.g. keeps MacBook Air/Pro M1/M2/M3/M4 cool & whisper-quiet at 60 FPS without Retina 2x thermal load,
// unlocks Ultra PBR on Windows RTX/RX desktops, smooth Balanced on GTX/Iris, lightweight 60 FPS on iOS/Android!).
;(() => {
  window.Street = window.Street || {}

  const PROFILES = {
    apple_cool: {
      id: 'apple_cool',
      name: 'Тихий MacBook (Apple Silicon)',
      short: 'Mac HD · 60 FPS',
      preset: 'medium',
      rs: 1.0,
      dprCap: 1.5,
      showroomDpr: 1.5,
      targetFps: 60,
      mirrorEvery: 3,
      fx: { bloom: true, volumetric: true, grading: true, reflections: true },
      desc: 'Чёткая Retina-картинка для MacBook M1/M2/M3/M4: 60 FPS без мыла и лишнего нагрева (тени 2048px).',
    },
    win_ultra: {
      id: 'win_ultra',
      name: 'Ультра HD (Дискретная GPU)',
      short: 'Ultra HD',
      preset: 'ultra',
      rs: 1.0,
      dprCap: 2.0,
      showroomDpr: 1.75,
      targetFps: 0,
      mirrorEvery: 2,
      fx: { bloom: true, volumetric: true, grading: true, reflections: true },
      desc: 'Максимум чёткости для Windows/Linux с RTX / RX: 4K-тени, полные отражения и MSAA 4×.',
    },
    win_balanced: {
      id: 'win_balanced',
      name: 'Баланс HD (ПК / Ноутбук)',
      short: 'Баланс HD · 60',
      preset: 'high',
      rs: 1.0,
      dprCap: 1.5,
      showroomDpr: 1.5,
      targetFps: 60,
      mirrorEvery: 2,
      fx: { bloom: true, volumetric: true, grading: true, reflections: true },
      desc: 'Чёткая графика и стабильные 60 FPS для GTX / RTX / Radeon и современных ноутбуков.',
    },
    eco_laptop: {
      id: 'eco_laptop',
      name: 'Эко / Встроенная графика',
      short: 'Эко · 60 FPS',
      preset: 'low',
      rs: 0.96,
      dprCap: 1.25,
      showroomDpr: 1.25,
      targetFps: 60,
      mirrorEvery: 4,
      fx: { bloom: true, volumetric: false, grading: true, reflections: false },
      desc: 'Облегчённые тени и отражения для Intel UHD / Iris / Vega — без мыла и без перегрева.',
    },
    mobile_fast: {
      id: 'mobile_fast',
      name: 'Телефон и планшет HD',
      short: 'Мобильный HD',
      preset: 'mini',
      rs: 1.0,
      dprCap: 1.45,
      showroomDpr: 1.45,
      targetFps: 60,
      mirrorEvery: 5,
      fx: { bloom: false, volumetric: false, grading: true, reflections: false },
      desc: 'Чёткая картинка для iOS/Android телефонов и планшетов: экономим батарею на тенях, а не на резкости.',
    },
  }

  let savedMode = 'auto'
  let savedScale = 1.0
  try { savedMode = localStorage.byPerfMode || 'auto' } catch {}
  try {
    const s = Number(localStorage.byRenderScale)
    if (Number.isFinite(s) && s >= 0.75 && s <= 1.5) savedScale = s
  } catch {}

  const state = {
    mode: savedMode, // 'auto' | 'apple_cool' | 'win_ultra' | 'win_balanced' | 'eco_laptop' | 'mobile_fast'
    userScale: savedScale,
    autoProfileId: 'win_balanced',
    active: { ...PROFILES.win_balanced },
    hw: {
      os: 'Desktop',
      gpu: 'WebGL GPU',
      cores: navigator.hardwareConcurrency || 4,
      mem: navigator.deviceMemory || 0,
      mobile: false,
      appleSilicon: false,
      dpr: Math.min(3, window.devicePixelRatio || 1),
    },
    fpsAvg: 60,
    thermalLevel: 0, // 0 = cool, 1 = mild adapt, 2 = active cool-down
    lowStreak: 0,
    highStreak: 0,
  }

  function detectOSAndMobile() {
    const ua = navigator.userAgent || ''
    const plat = navigator.platform || ''
    const touch = (navigator.maxTouchPoints || 0) > 1 && matchMedia?.('(pointer: coarse)')?.matches
    const isIOS = /iPhone|iPad|iPod/i.test(ua) || (/Mac/i.test(plat) && (navigator.maxTouchPoints || 0) > 2)
    const isAndroid = /Android/i.test(ua)
    const isMobile = isIOS || isAndroid || (touch && Math.min(screen.width, screen.height) <= 920)
    const isMac = !isIOS && (/Mac/i.test(plat) || /Macintosh|Mac OS X/i.test(ua))
    const isWin = /Win/i.test(plat) || /Windows/i.test(ua)
    const isLinux = !isAndroid && /Linux/i.test(plat)
    const os = isIOS ? 'iOS' : isAndroid ? 'Android' : isMac ? 'macOS' : isWin ? 'Windows' : isLinux ? 'Linux' : 'Browser'
    return { os, isMac, isWin, isMobile, isIOS, isAndroid }
  }

  function classifyGpu(gpuStr, info) {
    const g = String(gpuStr || '')
    const isSwift = /swiftshader|llvmpipe|basic render/i.test(g)
    const isAppleGpu = /Apple\s*(M[1-9]|GPU)/i.test(g) || (info.isMac && /Apple/i.test(g))
    const isHighDiscrete = /RTX\s*(30[6-9]0|40[6-9]0|50[6-9]0|20[78]0)|RX\s*[6-9][6-9]\d0|Radeon\s*RX\s*7900|M[2-4]\s*(Max|Ultra)/i.test(g)
    const isMidDiscrete = /RTX|GTX\s*(10[6-8]0|16\d0)|RX\s*[5-9]\d{2,3}|Arc\s*[AB]\d{3}|Apple\s*M[1-4]\s*Pro/i.test(g)
    const isIntegrated = /Intel|UHD|HD Graphics|Iris|Vega|Mali|Adreno|PowerVR/i.test(g)

    if (info.isMobile) return { profileId: 'mobile_fast', appleSilicon: isAppleGpu }
    if (isSwift) return { profileId: 'eco_laptop', appleSilicon: false }
    if (info.isMac && isAppleGpu) {
      // MacBook Air/Pro Apple Silicon: default to Thermal Cool 60 FPS so MacBook NEVER overheats!
      return { profileId: 'apple_cool', appleSilicon: true }
    }
    if (isHighDiscrete) return { profileId: 'win_ultra', appleSilicon: isAppleGpu }
    if (isMidDiscrete) return { profileId: 'win_balanced', appleSilicon: isAppleGpu }
    if (isIntegrated) return { profileId: 'eco_laptop', appleSilicon: false }
    return { profileId: info.isMac ? 'apple_cool' : 'win_balanced', appleSilicon: isAppleGpu }
  }

  function cleanGpuLabel(raw) {
    if (!raw) return 'WebGL GPU'
    const appleM = /Apple\s*M\d+(?:\s*(?:Pro|Max|Ultra))?/i.exec(raw)
    if (appleM) return appleM[0]
    const metalM = /Renderer:\s*([^,)]+)/i.exec(raw)
    if (metalM) return metalM[1].trim().slice(0, 42)
    const angleM = /ANGLE\s*\([^,]+,\s*([^,()]+)/i.exec(raw)
    const pick = angleM ? angleM[1] : raw
    return pick.replace(/\s*(Direct3D.*|OpenGL.*|Vulkan.*|vs_\d.*|ps_\d.*)/gi, '').trim().slice(0, 42) || 'WebGL GPU'
  }

  function applyActiveProfile(applyEngine = true) {
    const pid = state.mode === 'auto' ? state.autoProfileId : (PROFILES[state.mode] ? state.mode : state.autoProfileId)
    state.active = { ...PROFILES[pid] }
    state.thermalLevel = 0
    if (Street.fx && state.active.fx) {
      Object.assign(Street.fx, state.active.fx)
    }
    if (applyEngine && window.__g?.applyQuality) {
      window.__g.applyQuality(state.active.preset, state.active.rs * state.userScale)
    }
    Street.studioInstance?.resize?.()
    Street.syncPerfUI?.()
  }

  Street.perf = {
    PROFILES,
    state,

    detect(gpuRenderer) {
      const info = detectOSAndMobile()
      const cls = classifyGpu(gpuRenderer, info)
      state.hw = {
        os: info.os,
        gpu: cleanGpuLabel(gpuRenderer),
        rawGpu: gpuRenderer || '',
        cores: navigator.hardwareConcurrency || 4,
        mem: navigator.deviceMemory || 0,
        mobile: info.isMobile,
        appleSilicon: cls.appleSilicon,
        dpr: Math.min(3, window.devicePixelRatio || 1),
      }
      state.autoProfileId = cls.profileId
      applyActiveProfile(false)
      return state.active
    },

    setMode(mode, silent = false) {
      if (mode !== 'auto' && !PROFILES[mode]) return
      state.mode = mode
      try { localStorage.byPerfMode = mode } catch {}
      applyActiveProfile(true)
      if (!silent) {
        const label = mode === 'auto' ? `Авто → ${state.active.name}` : state.active.name
        window.__g?.toast?.('Оптимизация графики', label, 2.0)
      }
    },

    getDprCap() {
      const cap = state.active.dprCap || 1.5
      return state.hw?.mobile && Math.min(screen.width, screen.height) >= 650 ? Math.max(cap, 1.55) : cap
    },

    setRenderScale(val) {
      const s = Math.max(0.75, Math.min(1.5, Math.round(Number(val) * 20) / 20))
      state.userScale = s
      try { localStorage.byRenderScale = String(s) } catch {}
      if (window.__g?.applyQuality) {
        window.__g.applyQuality(state.active.preset, state.active.rs * s)
      }
      Street.studioInstance?.resize?.()
      Street.syncPerfUI?.()
    },

    getRenderScale() {
      return state.userScale || 1.0
    },

    getShowroomDpr() {
      return state.active.showroomDpr || 1.25
    },

    getTargetFps() {
      return state.active.targetFps || 0
    },

    getMirrorEvery() {
      return state.active.mirrorEvery || 2
    },

    // Live thermal FPS governor: gently trims internal render scale if laptop gets warm & drops below 44 FPS
    sampleFps(fps) {
      if (!Number.isFinite(fps) || fps <= 0) return
      state.fpsAvg = state.fpsAvg * 0.72 + fps * 0.28
      if (window.__g?.S?.mode !== 'play' || document.hidden) return
      if (state.fpsAvg < 42) {
        state.lowStreak++
        state.highStreak = 0
        if (state.lowStreak >= 6 && state.thermalLevel < 2) {
          state.thermalLevel++
          state.lowStreak = 0
          const q = window.__g?.Q
          if (q && q.rs > 0.86) {
            q.rs = Math.max(0.85, (q.rs || 1) - 0.06)
            window.__g.resizeRenderer?.()
          }
          if (state.thermalLevel >= 1 && Street.fx) Street.fx.volumetric = false
          if (state.thermalLevel >= 2 && Street.fx) Street.fx.reflections = false
          Street.syncPerfUI?.()
        }
      } else if (state.fpsAvg > 56) {
        state.highStreak++
        state.lowStreak = 0
        if (state.highStreak >= 14 && state.thermalLevel > 0) {
          state.thermalLevel--
          state.highStreak = 0
          const q = window.__g?.Q
          if (q && q.rs < state.active.rs) {
            q.rs = Math.min(state.active.rs, (q.rs || 0.85) + 0.08)
            window.__g.resizeRenderer?.()
          }
          Street.syncPerfUI?.()
        }
      }
    },

    summaryText() {
      const h = state.hw
      const devIcon = h.mobile ? '📱' : h.appleSilicon ? '💻' : '🖥'
      const coreStr = h.cores ? ` · ${h.cores} ядер` : ''
      const memStr = h.mem ? ` · ${h.mem} ГБ` : ''
      return `${devIcon} ${h.os} · ${h.gpu}${coreStr}${memStr}`
    },
  }
})()
