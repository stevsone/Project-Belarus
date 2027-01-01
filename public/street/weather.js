// Full World Weather & Atmosphere Controller:
// - 7 Time-of-Day moods (Утро, Ясный день, Золотой закат, Сумерки, Ночь, Ночь + Туман + Блики, Неон-Ночь)
// - 7 Weather states (Сухо, Облачно, Лёгкий дождь, Ливень + Гроза с молниями, Густой туман, Снегопад, Метель + Сугробы)
// - Controllable Snowdrift depth (0-100%) with live 3D roadside snowdrifts & snow spray + real surface traction physics!
;(() => {
  const clamp = (v, l = 0, h = 1) => Math.min(h, Math.max(l, v))
  const mix = (a, b, t) => a + (b - a) * t

  const MOODS = {
    dawn: {
      label: 'Рассвет',
      top: 0x366094, mid: 0x8ea9ca, hor: 0xe6b494, glow: 0xf09c64,
      amb: 0xbec5d4, ambG: 0x64626a, city: 0x322420,
      night: 0, sun: 0.62, fog: 0.00044, bloom: 0.40, sunD: [0.78, 0.24, -0.58],
    },
    day: {
      label: 'Ясный день',
      top: 0x387ec8, mid: 0x76b0e6, hor: 0xc6dff5, glow: 0xf6ebd2,
      amb: 0xe8edf4, ambG: 0x828684, city: 0x1c1e22,
      night: 0, sun: 1.04, fog: 0.00018, bloom: 0.24, sunD: [-0.46, 0.68, 0.57],
    },
    golden: {
      label: 'Золотой закат',
      top: 0x263f6a, mid: 0x7e5456, hor: 0xd9803e, glow: 0xe69c40,
      amb: 0xb08b6e, ambG: 0x56433a, city: 0x4e2c1a,
      night: 0.24, sun: 0.66, fog: 0.00046, bloom: 0.42, sunD: [-0.88, 0.16, 0.44],
    },
    evening: {
      label: 'Вечер',
      top: 0x060e2c, mid: 0x1a153a, hor: 0x44244a, glow: 0x461f46,
      amb: 0x444660, ambG: 0x302d42, city: 0x281822,
      night: 0.88, sun: 0.0, fog: 0.00038, bloom: 0.64, sunD: [-0.72, 0.08, 0.68],
    },
    night: {
      label: 'Ночь',
      top: 0x02040c, mid: 0x060a1a, hor: 0x141220, glow: 0x100818,
      amb: 0x202740, ambG: 0x181828, city: 0x24161c,
      night: 1.0, sun: 0.0, fog: 0.00032, bloom: 0.82, sunD: [-0.52, 0.5, 0.69],
    },
    nightFog: {
      label: 'Ночь и туман',
      top: 0x070d1a, mid: 0x121d30, hor: 0x243248, glow: 0x38587a,
      amb: 0x2e3c54, ambG: 0x202836, city: 0x42342c,
      night: 1.0, sun: 0.0, fog: 0.0022, bloom: 1.24, sunD: [-0.52, 0.5, 0.69],
    },
    neon: {
      label: 'Неон-ночь',
      top: 0x05041c, mid: 0x1b0a35, hor: 0x56144c, glow: 0x0c4a6a,
      amb: 0x3a3c70, ambG: 0x2c2240, city: 0x3a0f3c,
      night: 1.0, sun: 0.0, fog: 0.00046, bloom: 1.06, sunD: [-0.52, 0.5, 0.69],
    },
  }

  const CONDITIONS = {
    dry:      { label: 'Ясно',        rain: 0,    snow: 0,    fogAdd: 0,       sunMul: 1.0,  storm: false, drifts: 0 },
    cloudy:   { label: 'Пасмурно',    rain: 0,    snow: 0,    fogAdd: 0.00045, sunMul: 0.44, storm: false, drifts: 0 },
    drizzle:  { label: 'Дождь',       rain: 0.45, snow: 0,    fogAdd: 0.00065, sunMul: 0.32, storm: false, drifts: 0 },
    storm:    { label: 'Гроза',       rain: 1.0,  snow: 0,    fogAdd: 0.0011,  sunMul: 0.16, storm: true,  drifts: 0 },
    fog:      { label: 'Туман',       rain: 0,    snow: 0,    fogAdd: 0.0028,  sunMul: 0.30, storm: false, drifts: 0 },
    snow:     { label: 'Снегопад',    rain: 0,    snow: 0.85, fogAdd: 0.0008,  sunMul: 0.46, storm: false, drifts: 0.38 },
    blizzard: { label: 'Метель',      rain: 0,    snow: 1.0,  fogAdd: 0.0021,  sunMul: 0.22, storm: false, drifts: 0.82 },
  }

  // ===== REAL LIVE REGIONAL CLOCK (Belarus Europe/Minsk UTC+3 & Moscow Europe/Moscow UTC+3) =====
  let savedRealTime = true
  try { if (localStorage.byRealTime === '0') savedRealTime = false } catch {}

  function detectRegionInfo() {
    const api = window.__g
    let wx = -660, wz = 920
    if (api?.S?.mode === 'play' && api?.P && api?.C) {
      wx = (api.P.x || 0) + (api.C.ox || 0)
      wz = (api.P.z || 0) + (api.C.oz || 0)
    } else {
      try {
        if (localStorage.pbMenuScene === 'moscow') { wx = 659776; wz = -206028 }
      } catch {}
    }
    if (wx > 615000) return { region: 'Москва', country: 'РФ', timeZone: 'Europe/Moscow', tzShort: 'МСК' }
    if (wx > 224000) {
      if (Math.hypot(wx - 294083, wz + 98085) < 28000) return { region: 'Смоленск', country: 'РФ', timeZone: 'Europe/Moscow', tzShort: 'МСК' }
      if (Math.hypot(wx - 441646, wz + 145627) < 24000) return { region: 'Вязьма', country: 'РФ', timeZone: 'Europe/Moscow', tzShort: 'МСК' }
      return { region: 'Россия · М1', country: 'РФ', timeZone: 'Europe/Moscow', tzShort: 'МСК' }
    }
    if (wx < -200000 && wz > 120000) return { region: 'Брест', country: 'РБ', timeZone: 'Europe/Minsk', tzShort: 'UTC+3' }
    if (wx < -180000) return { region: 'Гродно', country: 'РБ', timeZone: 'Europe/Minsk', tzShort: 'UTC+3' }
    if (wx > 120000 && wz < -100000) return { region: 'Витебск', country: 'РБ', timeZone: 'Europe/Minsk', tzShort: 'UTC+3' }
    if (wx > 140000 && wz > 90000) return { region: 'Гомель', country: 'РБ', timeZone: 'Europe/Minsk', tzShort: 'UTC+3' }
    if (wx > 140000) return { region: 'Могилёв', country: 'РБ', timeZone: 'Europe/Minsk', tzShort: 'UTC+3' }
    if (Math.hypot(wx, wz) < 36000) return { region: 'Минск', country: 'РБ', timeZone: 'Europe/Minsk', tzShort: 'UTC+3' }
    return { region: 'Беларусь', country: 'РБ', timeZone: 'Europe/Minsk', tzShort: 'UTC+3' }
  }

  function moodForHour(hFloat) {
    if (hFloat >= 5.5 && hFloat < 8.5) return 'dawn'
    if (hFloat >= 8.5 && hFloat < 17.5) return 'day'
    if (hFloat >= 17.5 && hFloat < 20.0) return 'golden'
    if (hFloat >= 20.0 && hFloat < 22.0) return 'evening'
    return 'night'
  }

  function getRegionalClock() {
    const loc = detectRegionInfo()
    const now = new Date()
    let hh = now.getHours(), mm = now.getMinutes(), ss = now.getSeconds()
    try {
      const parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: loc.timeZone,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      }).formatToParts(now)
      const g = (t) => Number(parts.find((p) => p.type === t)?.value || 0)
      hh = g('hour') % 24
      mm = g('minute')
      ss = g('second')
    } catch {}
    const hourFloat = hh + mm / 60
    const timeStr = `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`
    const mood = moodForHour(hourFloat)
    const month = now.getMonth() // 0..11 seasonal Belarus/Moscow baseline temperature
    const seasonBase = [-4, -3, 3, 10, 16, 20, 22, 21, 15, 9, 2, -2][month] ?? 12
    const diurnal = Math.round(Math.sin(((hourFloat - 9) / 24) * Math.PI * 2) * 3.5)
    return { ...loc, hh, mm, ss, hourFloat, timeStr, mood, baseTemp: seasonBase + diurnal }
  }

  Street.clock = {
    getNow: getRegionalClock,
    moodForHour,
    detectRegionInfo,
  }

  const state = {
    mood: getRegionalClock().mood,
    condition: 'dry',
    realTime: savedRealTime,
    drifts: 0,        // 0..1 controllable snowdrift depth!
    fogManual: 0,     // 0..1 extra manual fog boost
    lightning: 0,     // active lightning flash brightness
    nextBolt: 6,
    windPhase: 0,
    lastRealSync: 0,
  }

  // 3D Roadside Snowdrift Banks (instanced low sculpted snow piles that scale dynamically with snowdrifts slider!)
  let driftMesh = null
  let driftSeeds = []
  let driftLastX = 1e9, driftLastZ = 1e9

  // Volumetric Night Fog Glare Halos around nearby streetlamps / horizon
  let glareGroup = null
  let glareSprites = []
  let glareTex = null

  function ensureGlareTexture(T) {
    if (glareTex) return glareTex
    const c = document.createElement('canvas')
    c.width = c.height = 128
    const g = c.getContext('2d')
    const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64)
    gr.addColorStop(0.0, 'rgba(255, 240, 200, 0.95)')
    gr.addColorStop(0.18, 'rgba(255, 198, 128, 0.55)')
    gr.addColorStop(0.55, 'rgba(130, 185, 255, 0.14)')
    gr.addColorStop(1.0, 'rgba(0, 0, 0, 0)')
    g.fillStyle = gr
    g.fillRect(0, 0, 128, 128)
    glareTex = new T.CanvasTexture(c)
    return glareTex
  }

  function ensureSnowdrifts(api) {
    if (driftMesh || !api?.THREE || !api?.scene) return
    const T = api.THREE
    const count = 88
    // Sculpted soft snow mound hemisphere
    const geo = new T.SphereGeometry(1, 10, 6, 0, Math.PI * 2, 0, Math.PI * 0.54)
    const mat = new T.MeshStandardMaterial({
      color: 0xe6eff8,
      roughness: 0.92,
      metalness: 0.02,
      envMapIntensity: 0.55,
    })
    driftMesh = new T.InstancedMesh(geo, mat, count)
    driftMesh.frustumCulled = false
    driftMesh.visible = false
    driftMesh.layers.enable(1)
    api.scene.add(driftMesh)
    for (let i = 0; i < count; i++) {
      driftSeeds.push({
        ox: (Math.sin(i * 17.3) * 0.5 + Math.cos(i * 5.7) * 0.5) * 85,
        oz: (Math.cos(i * 13.1) * 0.5 - Math.sin(i * 7.9) * 0.5) * 85,
        sx: 1.8 + (i % 7) * 0.65,
        sz: 1.5 + ((i * 3) % 6) * 0.55,
        sy: 0.42 + (i % 5) * 0.18,
        ry: (i * 1.13) % (Math.PI * 2),
      })
    }
  }

  function ensureNightGlare(api) {
    if (glareGroup || !api?.THREE || !api?.scene) return
    const T = api.THREE
    glareGroup = new T.Group()
    glareGroup.name = 'streetFogGlares'
    const tex = ensureGlareTexture(T)
    for (let i = 0; i < 24; i++) {
      const m = new T.SpriteMaterial({
        map: tex,
        color: i % 3 === 0 ? 0x80d8ff : 0xffbe72,
        transparent: true,
        depthWrite: false,
        blending: T.AdditiveBlending,
        opacity: 0,
      })
      const sp = new T.Sprite(m)
      sp.renderOrder = 14
      glareGroup.add(sp)
      glareSprites.push(sp)
    }
    api.scene.add(glareGroup)
  }

  function triggerThunderAudio() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext
      if (!AudioCtx) return
      const ctx = Street._audioCtx || new AudioCtx()
      Street._audioCtx = ctx
      if (ctx.state === 'suspended') return
      const t = ctx.currentTime + 0.35 + Math.random() * 0.85
      const dur = 2.6
      const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * dur), ctx.sampleRate)
      const ch = buf.getChannelData(0)
      for (let i = 0; i < ch.length; i++) {
        const env = Math.pow(1 - i / ch.length, 1.45) * (0.6 + 0.4 * Math.sin(i * 0.0022))
        ch[i] = (Math.random() * 2 - 1) * env
      }
      const src = ctx.createBufferSource()
      src.buffer = buf
      const lp = ctx.createBiquadFilter()
      lp.type = 'lowpass'
      lp.frequency.setValueAtTime(220, t)
      lp.frequency.exponentialRampToValueAtTime(52, t + dur)
      const g = ctx.createGain()
      g.gain.setValueAtTime(0.001, t)
      g.gain.linearRampToValueAtTime(0.28, t + 0.09)
      g.gain.exponentialRampToValueAtTime(0.0005, t + dur)
      src.connect(lp).connect(g).connect(ctx.destination)
      src.start(t)
    } catch {}
  }

  function applyAtmosphere() {
    const api = window.__g
    if (!api?.U) return
    const m = MOODS[state.mood] || MOODS.evening
    const c = CONDITIONS[state.condition] || CONDITIONS.dry

    // Register mood inside game's W8 table dynamically and invoke ZA/yf cleanly
    if (api.W8) {
      api.W8[state.mood] = {
        top: m.top, mid: m.mid, hor: m.hor, glow: m.glow,
        amb: m.amb, ambG: m.ambG, city: m.city, night: m.night, exp: 1,
      }
    }
    api.S.neon = state.mood === 'neon' ? 1 : 0
    api.yf?.(state.mood)

    // Fine-tune exact sun elevation, sun brightness, fog density & optical bloom glare!
    const U = api.U
    const sunAmt = clamp((m.sun || 0) * (c.sunMul ?? 1), 0, 1)
    if (U.uSun) U.uSun.value = sunAmt
    if (U.uSunD && m.sunD) U.uSunD.value.set(...m.sunD).normalize()
    if (U.uNight) U.uNight.value = m.night
    if (U.uLit) U.uLit.value = Math.max(m.night, c.fogAdd > 0.001 ? 0.55 : 0.14)

    const targetFog = (m.fog || 0.00035) + (c.fogAdd || 0) + state.fogManual * 0.0024
    if (U.uFog) U.uFog.value = targetFog

    if (api.bloom) {
      const fogGlareBoost = targetFog > 0.0014 && m.night > 0.5 ? 0.55 : 0
      api.bloom.intensity = clamp((m.bloom || 0.7) + fogGlareBoost, 0.25, 1.95)
    }

    // Drive snow / rain engine targets cleanly
    api.S.rainT = c.rain
    api.S.snowT = Math.max(c.snow, state.drifts > 0.02 ? clamp(0.32 + state.drifts * 0.68, 0, 1) : 0)
    if (c.rain === 0 && api.S.snowT === 0 && U.uRain) {
      U.uRain.value = 0
      if (U.uWet) U.uWet.value = 0
    }
  }

  // Real physical surface traction & snowdrift drag hook called inside u6()!
  Street.weatherPhysics = (p, baseMu, fwdV, latV, offroad, dt) => {
    const c = CONDITIONS[state.condition] || CONDITIONS.dry
    const d = state.drifts
    const spd = Math.abs(fwdV)
    const isAWD = !!p.sp?.awd

    let muMul = 1.0
    let drag = 0
    let wobble = 0

    if (c.rain > 0.1 && state.drifts < 0.05) {
      // Wet asphalt & storm hydroplaning
      muMul = mix(1.0, c.storm ? 0.74 : 0.84, c.rain)
      if (spd > 36 && c.storm) {
        // Subtle hydroplaning slip above 130 km/h in heavy storm
        muMul *= 0.90
        wobble = Math.sin(performance.now() * 0.009) * 0.12 * c.rain
      }
    }

    const snowAmt = Math.max(c.snow * 0.6, d)
    if (snowAmt > 0.05) {
      // Snow & deep controllable snowdrifts! AWD cars keep superior grip in Belarus winters.
      const awdSave = isAWD ? 0.24 : 0.0
      muMul = Math.min(muMul, clamp(1.0 - snowAmt * (0.56 - awdSave), 0.36, 0.95))
      // Deep snowdrift resistance pushes back at speed and pulls wheel slightly in ruts
      if (d > 0.12) {
        drag = d * d * (1.8 + spd * 0.18) * (isAWD ? 0.68 : 1.0)
        wobble = Math.sin(p.x * 0.45 + p.z * 0.38) * d * 0.28 * clamp(spd / 14, 0, 1)
      }
    }

    return { muMul, drag, wobble }
  }

  const dummy = { pos: null, mat: null }

  Street.weather = {
    MOODS,
    CONDITIONS,
    state,

    setMood(id, silent = false, fromRealClock = false) {
      if (!MOODS[id]) return
      if (!fromRealClock) {
        state.realTime = false
        try { localStorage.byRealTime = '0' } catch {}
      }
      state.mood = id
      applyAtmosphere()
      if (!silent) window.__g?.toast?.('Время суток', MOODS[id].label, 1.6)
      Street.syncWeatherUI?.()
    },

    setRealTime(on, silent = false) {
      state.realTime = !!on
      try { localStorage.byRealTime = state.realTime ? '1' : '0' } catch {}
      if (state.realTime) {
        const clk = getRegionalClock()
        state.mood = clk.mood
        state.lastRealSync = performance.now()
        applyAtmosphere()
        if (!silent) window.__g?.toast?.('Время региона', `${clk.region} · ${clk.timeStr} (${clk.tzShort})`, 1.8)
      } else if (!silent) {
        window.__g?.toast?.('Время суток', 'Ручной режим', 1.4)
      }
      Street.syncWeatherUI?.()
    },

    syncRealTime(force = false) {
      if (!state.realTime) return
      const nowMs = performance.now()
      if (!force && nowMs - state.lastRealSync < 30000) return
      state.lastRealSync = nowMs
      const clk = getRegionalClock()
      if (force || state.mood !== clk.mood) {
        state.mood = clk.mood
        applyAtmosphere()
      }
      Street.syncWeatherUI?.()
    },

    setCondition(id, silent = false) {
      if (!CONDITIONS[id]) return
      state.condition = id
      const c = CONDITIONS[id]
      state.drifts = c.drifts
      applyAtmosphere()
      if (!silent) window.__g?.toast?.('Погода', c.label, 1.6)
      Street.syncWeatherUI?.()
    },

    setSnowdrifts(val) {
      state.drifts = clamp(Number(val) || 0, 0, 1)
      if (state.drifts > 0.05 && state.condition !== 'snow' && state.condition !== 'blizzard') {
        state.condition = state.drifts > 0.6 ? 'blizzard' : 'snow'
      } else if (state.drifts === 0 && (state.condition === 'snow' || state.condition === 'blizzard')) {
        state.condition = 'dry'
      }
      applyAtmosphere()
      Street.syncWeatherUI?.()
    },

    setFog(val) {
      state.fogManual = clamp(Number(val) || 0, 0, 1)
      applyAtmosphere()
      Street.syncWeatherUI?.()
    },

    cycleMood() {
      const ids = Object.keys(MOODS)
      const next = ids[(ids.indexOf(state.mood) + 1) % ids.length]
      this.setMood(next)
    },

    update(dt) {
      const api = window.__g
      if (!api?.U || !api?.P || api.S.mode !== 'play') return
      const U = api.U
      const p = api.P
      if (state.realTime) this.syncRealTime(false)
      const m = MOODS[state.mood] || MOODS.evening
      const c = CONDITIONS[state.condition] || CONDITIONS.dry

      // Maintain dynamic fog & snow/rain smoothly against game.js overrides
      const targetFog = (m.fog || 0.00035) + (c.fogAdd || 0) + state.fogManual * 0.0024
      U.uFog.value += (targetFog - U.uFog.value) * Math.min(1, dt * 2.5)
      if (state.drifts > 0.02) {
        U.uSnow.value = Math.max(U.uSnow.value, clamp(0.28 + state.drifts * 0.72, 0, 1))
      }

      // Storm Lightning Flashes & Thunder!
      if (c.storm) {
        state.nextBolt -= dt
        if (state.nextBolt <= 0) {
          state.lightning = 1.0
          state.nextBolt = 6.5 + Math.random() * 11
          triggerThunderAudio()
        }
        if (state.lightning > 0.01) {
          state.lightning = Math.max(0, state.lightning - dt * 4.8)
          const fl = state.lightning * (0.7 + 0.3 * Math.sin(performance.now() * 0.07))
          U.uAmb.value.setRGB(
            Math.min(2.5, (api.engine?.amb?.r || 0.2) + fl * 1.4),
            Math.min(2.5, (api.engine?.amb?.g || 0.2) + fl * 1.5),
            Math.min(2.8, (api.engine?.amb?.b || 0.3) + fl * 1.9),
          )
        } else if (api.engine?.amb) {
          U.uAmb.value.copy(api.engine.amb)
        }
      }

      // 3D Roadside Snowdrifts (сугробы) dynamically sculpted around player!
      ensureSnowdrifts(api)
      if (driftMesh) {
        const showDrifts = state.drifts > 0.08
        driftMesh.visible = showDrifts
        if (showDrifts && Math.hypot(p.x - driftLastX, p.z - driftLastZ) > 14) {
          driftLastX = p.x
          driftLastZ = p.z
          const T = api.THREE
          if (!dummy.mat) dummy.mat = new T.Matrix4()
          const q = new T.Quaternion()
          const pos = new T.Vector3()
          const scl = new T.Vector3()
          const up = new T.Vector3(0, 1, 0)
          const C = api.C
          const scaleH = 0.28 + state.drifts * 1.15
          for (let i = 0; i < driftSeeds.length; i++) {
            const s = driftSeeds[i]
            const wx = p.x + s.ox
            const wz = p.z + s.oz
            const rd = C?.roadDist ? C.roadDist(wx, wz) : 10
            const inBld = C?.blAt ? C.blAt(wx, wz) >= 0 : false
            // Place snowdrifts cleanly along roadsides, curbs & yards (never blocking road lane center unless deep blizzard!)
            const minRoadDist = state.drifts > 0.78 ? 1.4 : 3.2
            if (rd < minRoadDist || inBld) {
              scl.set(0.001, 0.001, 0.001)
              pos.set(wx, -999, wz)
            } else {
              const wy = C?.surf ? C.surf(wx, wz, p.y + 4) : p.y
              pos.set(wx, wy - 0.08, wz)
              scl.set(s.sx * (0.7 + state.drifts * 0.55), s.sy * scaleH, s.sz * (0.7 + state.drifts * 0.55))
            }
            q.setFromAxisAngle(up, s.ry)
            dummy.mat.compose(pos, q, scl)
            driftMesh.setMatrixAt(i, dummy.mat)
          }
          driftMesh.instanceMatrix.needsUpdate = true
        }
      }

      // Luminous Night-Fog Streetlight Glare Halos!
      ensureNightGlare(api)
      if (glareGroup) {
        const glareAmt = clamp((U.uFog.value - 0.0009) * 580, 0, 1) * clamp(U.uNight.value, 0, 1)
        glareGroup.visible = glareAmt > 0.05
        if (glareGroup.visible) {
          const baseX = Math.floor(p.x / 36) * 36
          const baseZ = Math.floor(p.z / 36) * 36
          const C = api.C
          for (let i = 0; i < glareSprites.length; i++) {
            const gx = ((i % 6) - 2.5) * 36 + baseX
            const gz = (Math.floor(i / 6) - 1.5) * 36 + baseZ
            const gy = (C?.surf ? C.surf(gx, gz, p.y + 6) : p.y) + 7.2
            const sp = glareSprites[i]
            sp.position.set(gx, gy, gz)
            const dist = Math.hypot(gx - p.x, gz - p.z)
            const fade = clamp(1 - dist / 145, 0, 1) * clamp((dist - 10) / 20, 0, 1)
            sp.material.opacity = glareAmt * fade * 0.44
            const sz = 11 + glareAmt * 11
            sp.scale.set(sz, sz, 1)
          }
        }
      }
    },
  }
})()
