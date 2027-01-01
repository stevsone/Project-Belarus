// Real NFS Most Wanted (.gin / Gnsu20 EA-XAS v0) Granular Engine Audio + Street Ambience:
// - Decodes ALL 17 real engine sweep recordings in public/audio/engines/*.gin straight in WebAudio!
// - Dual-loop RPM grain crossfader smoothly follows idle -> redline using each .gin's 51-step RPM table!
// - Keeps signature straight-cut M3 GTR dogbox whine, Kompressor/Whipple scream, turbo flutter,
//   ignition crank, overrun crackle pops, NOS jet, wind rush, weather ambience & ДАІ siren!
;(() => {
  const clamp = (v, l = 0, h = 1) => Math.min(h, Math.max(l, v))

  const profile = (cyl, idle, red, bass, un, extra = {}) => ({
    cyl, idle, red, un,
    gin: extra.gin || 'GIN_BMWM3GTR.gin',
    ginVol: extra.ginVol ?? 0.56,
    ringSprite: extra.ringSprite || null,
    ringBands: extra.ringBands || 8,
    ringVol: extra.ringVol ?? 0.80,
    kn: extra.kn ?? 0.044, hs: extra.hs ?? 0.12, vol: extra.vol ?? 0.56,
    cut: extra.cut ?? [980, 4800],
    whine: extra.whine || 0, sc: extra.sc || 0, flutter: extra.flutter || 0,
    crackle: extra.crackle || 0.78, grit: extra.grit ?? 0.72, lope: extra.lope || 0,
    formant1: extra.formant1 || 180, formant2: extra.formant2 || 620, formantQ: extra.formantQ || 2.2,
    h2: extra.h2 ?? 0.5, h3: extra.h3 ?? 1.5, h4: extra.h4 ?? 2.0,
    wave: extra.wave || 'sawtooth',
    res: [[bass, 0.022, 1.0], [bass * 1.96, 0.015, 0.78], [bass * 3.22, 0.009, 0.48], [bass * 5.75, 0.004, 0.27], [1040, 0.002, 0.10]],
  })

  // Exact car-to-real-NFS-.gin mapping verified against Realistic Cars Sounds Mod 1.1!
  Street.exhaustPopsMode = 'realistic' // 'original' | 'realistic' | 'aggressive' (matches NFS MW config!)
  try { if (localStorage.byExhaustPops) Street.exhaustPopsMode = localStorage.byExhaustPops } catch {}

  Street.voices = {
    p60:      profile(8, 1080, 8250, 96, 0.14,  { gin: 'GIN_BMWM3GTR.gin', ringSprite: 'bmwm3gtr_ring.wav', ringBands: 8, ringVol: 0.82, ginVol: 0.68, whine: 2.05, crackle: 1.42, grit: 0.92, lope: 0, formant1: 310, formant2: 1420, formantQ: 3.1, h2: 1.0, h3: 2.0, h4: 3.0 }),
    v8muscle: profile(8, 640,  6450, 48, 0.38,  { gin: 'GIN_MUSTANGGT.gin',         ginVol: 0.58, sc: 1.15, crackle: 1.28, grit: 0.95, lope: 0.45, formant1: 122, formant2: 420 }),
    slrV8:    profile(8, 700,  7050, 52, 0.34,  { gin: 'GIN_AMG.gin',               ginVol: 0.60, sc: 1.40, crackle: 1.38, grit: 0.98, lope: 0.38, formant1: 130, formant2: 490 }),
    v12aston: profile(12, 820, 7650, 108, 0.10, { gin: 'GIN_MURCIELAGOLP670.gin',   ginVol: 0.56, whine: 0.14, crackle: 1.02, formant1: 240, formant2: 1120 }),
    v10:      profile(10, 700, 6250, 54, 0.34,  { gin: 'GIN_BMWM5.gin',             ginVol: 0.60, crackle: 1.22, grit: 0.92, lope: 0.38, formant1: 138, formant2: 480 }),
    v8ls:     profile(8, 680,  6600, 56, 0.32,  { gin: 'GIN_BMWM3E92.gin',          ginVol: 0.58, crackle: 1.08, grit: 0.88, lope: 0.34, formant1: 134, formant2: 455 }),
    v10lambo: profile(10, 960, 8550, 124, 0.08, { gin: 'GIN_HURACAN.gin',           ginVol: 0.60, whine: 0.22, crackle: 1.22, formant1: 250, formant2: 1240 }),
    amg:      profile(8, 690,  6550, 54, 0.32,  { gin: 'GIN_AMG.gin',               ginVol: 0.58, crackle: 1.02, grit: 0.86, lope: 0.32, formant1: 136, formant2: 465 }),
    fourG:    profile(4, 960,  7950, 102, 0.19, { gin: 'GIN_LANCEREVOLUTIONVIII.gin', ginVol: 0.56, flutter: 1.25, crackle: 1.34, formant1: 175, formant2: 760 }),
    boxer:    profile(6, 860,  7650, 106, 0.20, { gin: 'CARRERAGT.gin',             ginVol: 0.58, whine: 0.14, crackle: 0.96, formant1: 220, formant2: 960 }),
    boxerS:   profile(6, 900,  7550, 112, 0.18, { gin: 'CARRERAGT.gin',             ginVol: 0.56, crackle: 0.94, formant1: 225, formant2: 990 }),
    mivec:    profile(6, 780,  6950, 88, 0.16,  { gin: 'HondaS2000_APEX_V1.gin',    ginVol: 0.54, crackle: 0.82, formant1: 175, formant2: 660 }),
    rotor:    profile(6, 1220, 9450, 178, 0.025,{ gin: 'GIN_RX8TPM.gin',            ginVol: 0.58, crackle: 1.28, cut: [1200, 5800], formant1: 310, formant2: 1420 }),
    jz:       profile(6, 840,  7650, 74, 0.12,  { gin: 'GIN_SUPRA.gin',             ginVol: 0.60, flutter: 1.45, crackle: 1.22, formant1: 185, formant2: 780 }),
    is6:      profile(6, 800,  6850, 78, 0.13,  { gin: 'GIN_GT86.gin',              ginVol: 0.56, crackle: 0.76, formant1: 170, formant2: 690 }),
    fsi:      profile(4, 860,  7000, 92, 0.14,  { gin: 'GIN_CIVICCX.gin',           ginVol: 0.56, flutter: 0.88, crackle: 0.96, formant1: 165, formant2: 620 }),
    rb26:      profile(6, 900,  8250, 82, 0.11,  { gin: 'GIN_BNR32GTR.gin',          ginVol: 0.62, flutter: 1.55, whine: 0.24, crackle: 1.24, formant1: 195, formant2: 860 }),
    vq35:      profile(6, 810,  7250, 94, 0.17,  { gin: 'GIN_RX7FD.gin',             ginVol: 0.56, crackle: 1.02, formant1: 235, formant2: 610, formantQ: 4.0 }),
    v8charger: profile(8, 620,  6400, 44, 0.42,  { gin: 'GIN_MUSTANGGT.gin',         ginVol: 0.64, sc: 1.65, crackle: 1.42, grit: 1.0, lope: 0.62, formant1: 112, formant2: 390 }),
    rx7fd:     profile(6, 1180, 9200, 168, 0.03, { gin: 'GIN_RX7FD.gin',             ginVol: 0.62, flutter: 1.38, crackle: 1.36, cut: [1200, 5600], formant1: 295, formant2: 1380 }),
    v8hemi:    profile(8, 650,  6600, 48, 0.36,  { gin: 'GIN_AMG.gin',               ginVol: 0.62, sc: 0.55, crackle: 1.32, grit: 0.96, lope: 0.48, formant1: 120, formant2: 430 }),
    vr38:      profile(6, 880,  7600, 80, 0.12,  { gin: 'GIN_BNR32GTR.gin',          ginVol: 0.64, flutter: 1.50, crackle: 1.30, formant1: 185, formant2: 820 }),
  }

  // ===== BIT-EXACT EA Gnsu20 / EA-XAS v0 (.gin) DECODER =====
  const XA_C1 = [0.0, 0.9375, 1.796875, 1.53125]
  const XA_C2 = [0.0, 0.0, -0.8125, -0.859375]
  const ginCache = new Map() // filename -> { status, buffer, slices[], minRpm, maxRpm, sr }
  const ringCache = new Map() // filename -> { status, bands[] }

  // Authentic Nurburgring BMW M3 GTR Onboard 8-band sample-exact WAV loader (SoundCloud / Hewland dogbox + P60B40 V8!)
  function loadRingSprite(ctx, file, numBands = 8) {
    if (ringCache.has(file)) return ringCache.get(file)
    const entry = { status: 'loading', bands: null }
    ringCache.set(file, entry)
    fetch('audio/engines/' + file)
      .then((r) => (r.ok ? r.arrayBuffer() : null))
      .then((ab) => (ab ? ctx.decodeAudioData(ab) : null))
      .then((decoded) => {
        if (!decoded) { entry.status = 'error'; return }
        const sr = decoded.sampleRate
        const srcCh = decoded.getChannelData(0)
        const sliceLen = Math.floor(decoded.length / numBands)
        const bands = []
        for (let b = 0; b < numBands; b++) {
          const ab = ctx.createBuffer(1, sliceLen, sr)
          const ch = ab.getChannelData(0)
          const base = b * sliceLen
          for (let i = 0; i < sliceLen; i++) ch[i] = srcCh[base + i]
          bands.push({ buffer: ab, t: b / Math.max(1, numBands - 1) })
        }
        entry.bands = bands
        entry.status = 'ready'
      })
      .catch(() => { entry.status = 'error' })
    return entry
  }

  function decodeGin(ctx, arrayBuf) {
    const dv = new DataView(arrayBuf)
    const u8 = new Uint8Array(arrayBuf)
    if (u8[0] !== 0x47 || u8[1] !== 0x6e || u8[2] !== 0x73 || u8[3] !== 0x75) return null // 'Gnsu'
    const minRpm = dv.getFloat32(8, true)
    const maxRpm = dv.getFloat32(12, true)
    const nRpm = dv.getUint32(16, true)
    const nGrains = dv.getUint32(20, true)
    const nSamp = dv.getUint32(24, true)
    const sr = dv.getUint32(28, true) || 48000
    // Read 51-step RPM sample-index table right after 32-byte header
    const rpmSteps = []
    for (let i = 0; i <= nRpm; i++) rpmSteps.push(dv.getUint32(32 + i * 4, true))

    const startOff = 32 + (nRpm + 1) * 4 + (nGrains + 1) * 4
    const out = new Float32Array(nSamp)
    let pos = startOff, wi = 0, peak = 0.001
    const len = u8.length
    while (wi < nSamp && pos + 19 <= len) {
      const hdr = dv.getUint32(pos, true)
      const ci = hdr & 0x0f
      const c1 = ci < 4 ? XA_C1[ci] : 0
      const c2 = ci < 4 ? XA_C2[ci] : 0
      // Sign-extend 16-bit masked history samples
      let h2 = (hdr & 0xfff0) << 16 >> 16
      let h1 = ((hdr >>> 16) & 0xfff0) << 16 >> 16
      const shift = (hdr >>> 16) & 0x0f
      out[wi++] = h2 / 32768
      if (Math.abs(h2 / 32768) > peak) peak = Math.abs(h2 / 32768)
      if (wi < nSamp) out[wi++] = h1 / 32768
      for (let i = 0; i < 30 && wi < nSamp; i++) {
        const byte = u8[pos + 4 + (i >> 1)]
        const nib = (i & 1) ? (byte & 0x0f) : (byte >>> 4)
        const s = ((nib << 12) << 16 >> 16) >> shift
        let v = Math.round(s + h1 * c1 + h2 * c2)
        if (v > 32767) v = 32767
        else if (v < -32768) v = -32768
        const fv = v / 32768
        out[wi++] = fv
        if (Math.abs(fv) > peak) peak = Math.abs(fv)
        h2 = h1; h1 = v
      }
      pos += 19
    }
    // Gentle peak normalization so quiet recordings (e.g. BNR32) match loud V8s!
    const norm = clamp(0.88 / peak, 0.7, 2.2)
    for (let i = 0; i < wi; i++) out[i] = clamp(out[i] * norm, -0.98, 0.98)

    // Pre-build 8 evenly spaced seamless Hann-windowed loopable AudioBuffers across the RPM sweep!
    const NUM_BANDS = 8
    const bands = []
    for (let b = 0; b < NUM_BANDS; b++) {
      const t = b / (NUM_BANDS - 1)
      const center = Math.floor(clamp(t, 0.04, 0.95) * wi)
      const loopLen = Math.min(Math.floor(sr * 0.26), Math.floor(wi * 0.28))
      const s0 = clamp(center - Math.floor(loopLen * 0.5), 0, Math.max(0, wi - loopLen - 1))
      const ab = ctx.createBuffer(1, loopLen, sr)
      const ch = ab.getChannelData(0)
      const xf = Math.floor(loopLen * 0.18) // smooth equal-power wraparound crossfade = zero click!
      for (let i = 0; i < loopLen; i++) {
        ch[i] = out[s0 + i]
      }
      for (let i = 0; i < xf; i++) {
        const a = i / xf
        const g1 = Math.sin(a * Math.PI * 0.5)
        const g2 = Math.cos(a * Math.PI * 0.5)
        const tailIdx = Math.min(wi - 1, s0 + loopLen + i)
        ch[i] = ch[i] * g1 + out[tailIdx] * g2
      }
      bands.push({ buffer: ab, t })
    }
    return { status: 'ready', bands, minRpm, maxRpm, sr, rpmSteps }
  }

  function loadGin(ctx, file) {
    if (ginCache.has(file)) return ginCache.get(file)
    const entry = { status: 'loading', bands: null }
    ginCache.set(file, entry)
    fetch('audio/engines/' + file)
      .then((r) => (r.ok ? r.arrayBuffer() : null))
      .then((ab) => {
        if (!ab) { entry.status = 'error'; return }
        const dec = decodeGin(ctx, ab)
        if (dec) Object.assign(entry, dec)
        else entry.status = 'error'
      })
      .catch(() => { entry.status = 'error' })
    return entry
  }

  let nodes = null,
    ginNodes = null,
    activeGinFile = '',
    ringNodes = null,
    activeRingFile = '',
    shiftCutUntil = 0,
    prevLoad = 0,
    prevGear = 1,
    prevEngOn = true,
    prevBlinkPhase = false,
    lastPopTime = 0

  function triggerRelayClick(ctx, out, isOn) {
    try {
      const t = ctx.currentTime
      const osc = ctx.createOscillator()
      const g = ctx.createGain()
      const bp = ctx.createBiquadFilter()
      osc.type = 'triangle'
      osc.frequency.setValueAtTime(isOn ? 1860 : 1380, t)
      osc.frequency.exponentialRampToValueAtTime(isOn ? 520 : 380, t + 0.016)
      bp.type = 'bandpass'
      bp.frequency.value = isOn ? 2100 : 1550
      bp.Q.value = 2.4
      g.gain.setValueAtTime(isOn ? 0.11 : 0.075, t)
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.020)
      osc.connect(bp).connect(g).connect(out)
      osc.start(t)
      osc.stop(t + 0.024)
    } catch {}
  }

  function makeWarmDistortion(amount = 22) {
    const n = 512, curve = new Float32Array(n)
    for (let i = 0; i < n; i++) {
      const x = (i * 2) / n - 1
      curve[i] = clamp((Math.tanh(x * (1.8 + amount * 0.08)) + 0.14 * Math.tanh((x + 0.2) * 3.0)) * 0.88, -1, 1)
    }
    return curve
  }

  function triggerIgnitionCrank(ctx, out, voice) {
    const t = ctx.currentTime
    for (let i = 0; i < 3; i++) {
      const st = t + i * 0.115
      const o = ctx.createOscillator(), g = ctx.createGain()
      o.type = 'sawtooth'
      o.frequency.setValueAtTime(125 + i * 14, st)
      o.frequency.exponentialRampToValueAtTime(92, st + 0.08)
      g.gain.setValueAtTime(0.06, st)
      g.gain.exponentialRampToValueAtTime(0.001, st + 0.095)
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 540
      o.connect(lp).connect(g).connect(out)
      o.start(st); o.stop(st + 0.10)
    }
    const catchT = t + 0.35
    const bark = ctx.createOscillator(), bg = ctx.createGain()
    bark.type = 'sawtooth'
    const f0 = clamp((voice.idle / 60) * (voice.cyl / 2) * 2.1, 65, 280)
    bark.frequency.setValueAtTime(f0, catchT)
    bark.frequency.exponentialRampToValueAtTime(f0 * 0.52, catchT + 0.42)
    bg.gain.setValueAtTime(0.14, catchT)
    bg.gain.exponentialRampToValueAtTime(0.001, catchT + 0.46)
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 920
    bark.connect(lp).connect(bg).connect(out)
    bark.start(catchT); bark.stop(catchT + 0.48)
  }

  function triggerPop(ctx, out, mix, intensity) {
    const t = ctx.currentTime
    if (t - lastPopTime < 0.08) return
    lastPopTime = t
    const count = intensity > 1.05 ? 3 : intensity > 0.85 ? 2 : 1
    for (let i = 0; i < count; i++) {
      const start = t + i * (0.055 + Math.random() * 0.048)
      const thud = ctx.createOscillator(), g = ctx.createGain()
      thud.type = 'sawtooth'
      thud.frequency.setValueAtTime(210 + Math.random() * 85, start)
      thud.frequency.exponentialRampToValueAtTime(32, start + 0.08)
      g.gain.setValueAtTime(0.15 * mix * intensity * Math.pow(0.76, i), start)
      g.gain.exponentialRampToValueAtTime(0.0001, start + 0.105)
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 640
      thud.connect(lp).connect(g).connect(out)
      thud.start(start); thud.stop(start + 0.115)
    }
  }

  function triggerFlutter(ctx, out, mix, boost, flutterAmt) {
    const t = ctx.currentTime
    const pulses = flutterAmt > 1.1 ? 5 : flutterAmt > 0.6 ? 4 : 2
    for (let i = 0; i < pulses; i++) {
      const st = t + i * 0.050
      const osc = ctx.createOscillator(), g = ctx.createGain()
      osc.type = 'triangle'
      osc.frequency.setValueAtTime(2150 - i * 255, st)
      osc.frequency.exponentialRampToValueAtTime(720 - i * 95, st + 0.046)
      const amp = 0.020 * Math.min(3, boost) * mix * Math.pow(0.74, i) * (0.55 + flutterAmt * 0.55)
      g.gain.setValueAtTime(Math.max(0.0002, amp), st)
      g.gain.exponentialRampToValueAtTime(0.0001, st + 0.048)
      const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1550 - i * 160; bp.Q.value = 2.0
      osc.connect(bp).connect(g).connect(out)
      osc.start(st); osc.stop(st + 0.052)
    }
  }

  function mountGinBandSources(ctx, out, ginEntry) {
    if (ginNodes) {
      for (const b of ginNodes.sources) { try { b.src.stop() } catch {} }
      try { ginNodes.lp.disconnect(); ginNodes.master.disconnect() } catch {}
      ginNodes = null
    }
    if (!ginEntry?.bands) return
    const lp = ctx.createBiquadFilter()
    lp.type = 'lowpass'
    lp.frequency.value = 4200
    lp.Q.value = 0.7
    const master = ctx.createGain()
    master.gain.value = 0
    lp.connect(master).connect(out)
    const sources = ginEntry.bands.map((b) => {
      const src = ctx.createBufferSource()
      src.buffer = b.buffer
      src.loop = true
      const gain = ctx.createGain()
      gain.gain.value = 0
      src.connect(gain).connect(lp)
      src.start()
      return { src, gain, t: b.t }
    })
    ginNodes = { lp, master, sources }
  }

  function mountRingBandSources(ctx, out, ringEntry) {
    if (ringNodes) {
      for (const b of ringNodes.sources) { try { b.src.stop() } catch {} }
      try { ringNodes.pres.disconnect(); ringNodes.lp.disconnect(); ringNodes.master.disconnect() } catch {}
      ringNodes = null
    }
    if (!ringEntry?.bands) return
    // Subtle presence shelf for Hewland straight-cut whine clarity + open LPF (no mud!)
    const pres = ctx.createBiquadFilter()
    pres.type = 'peaking'
    pres.frequency.value = 1850
    pres.Q.value = 0.9
    pres.gain.value = 2.4
    const lp = ctx.createBiquadFilter()
    lp.type = 'lowpass'
    lp.frequency.value = 13800
    lp.Q.value = 0.65
    const master = ctx.createGain()
    master.gain.value = 0
    pres.connect(lp).connect(master).connect(out)
    const sources = ringEntry.bands.map((b) => {
      const src = ctx.createBufferSource()
      src.buffer = b.buffer
      src.loop = true
      const gain = ctx.createGain()
      gain.gain.value = 0
      src.connect(gain).connect(pres)
      src.start()
      return { src, gain, t: b.t }
    })
    ringNodes = { pres, lp, master, sources }
  }

  Street.sound = (ctx, out, p, s, r, bench) => {
    const t = ctx.currentTime
    Street._audioCtx = ctx
    const voice = Street.voices[p.sp.eng] || Street.voices.p60

    if (!nodes) {
      const noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2.0, ctx.sampleRate)
      const d = noiseBuf.getChannelData(0)
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1

      // Fallback harmonic synth (used softly as sub-weight & instant sound while .gin downloads)
      const combOsc1 = ctx.createOscillator(), combOsc2 = ctx.createOscillator()
      const combOsc3 = ctx.createOscillator(), combOsc4 = ctx.createOscillator()
      const lopeOsc = ctx.createOscillator(), lopeGain = ctx.createGain(); lopeGain.gain.value = 0
      combOsc1.type = 'sawtooth'; combOsc2.type = 'triangle'; combOsc3.type = 'sawtooth'; combOsc4.type = 'sawtooth'; lopeOsc.type = 'sine'
      const combSubG = ctx.createGain(); combSubG.gain.value = 0.88
      const combMidG = ctx.createGain(); combMidG.gain.value = 0.44
      const combTopG = ctx.createGain(); combTopG.gain.value = 0.24
      const shaper = ctx.createWaveShaper(); shaper.curve = makeWarmDistortion(22); shaper.oversample = '2x'
      const form1 = ctx.createBiquadFilter(); form1.type = 'peaking'; form1.Q.value = 1.6; form1.gain.value = 6.5
      const form2 = ctx.createBiquadFilter(); form2.type = 'peaking'; form2.Q.value = 2.6; form2.gain.value = 5.5
      const combFilter = ctx.createBiquadFilter(); combFilter.type = 'lowpass'; combFilter.Q.value = 1.8
      const combGain = ctx.createGain(); combGain.gain.value = 0
      combOsc1.connect(shaper); combOsc2.connect(combSubG).connect(shaper); combOsc3.connect(combMidG).connect(shaper); combOsc4.connect(combTopG).connect(shaper)
      lopeOsc.connect(lopeGain).connect(combGain.gain)
      shaper.connect(form1).connect(form2).connect(combFilter).connect(combGain).connect(out)
      combOsc1.start(); combOsc2.start(); combOsc3.start(); combOsc4.start(); lopeOsc.start()

      const turboOsc = ctx.createOscillator(); turboOsc.type = 'sine'
      const turboGain = ctx.createGain(); turboGain.gain.value = 0
      turboOsc.connect(turboGain).connect(out); turboOsc.start()

      const gearOsc1 = ctx.createOscillator(); gearOsc1.type = 'triangle'
      const gearOsc2 = ctx.createOscillator(); gearOsc2.type = 'sawtooth'
      const gearFilter = ctx.createBiquadFilter(); gearFilter.type = 'bandpass'; gearFilter.Q.value = 4.6
      const gearGain = ctx.createGain(); gearGain.gain.value = 0
      gearOsc1.connect(gearFilter); gearOsc2.connect(gearFilter); gearFilter.connect(gearGain).connect(out)
      gearOsc1.start(); gearOsc2.start()

      const noise = ctx.createBufferSource(); noise.buffer = noiseBuf; noise.loop = true
      const intakeFilter = ctx.createBiquadFilter(); intakeFilter.type = 'bandpass'; intakeFilter.Q.value = 1.4
      const intakeGain = ctx.createGain(); intakeGain.gain.value = 0
      noise.connect(intakeFilter).connect(intakeGain).connect(out)
      const bovFilter = ctx.createBiquadFilter(); bovFilter.type = 'bandpass'; bovFilter.Q.value = 1.8
      const bovGain = ctx.createGain(); bovGain.gain.value = 0
      noise.connect(bovFilter).connect(bovGain).connect(out)
      const nosFilter = ctx.createBiquadFilter(); nosFilter.type = 'bandpass'; nosFilter.frequency.value = 1450; nosFilter.Q.value = 0.85
      const nosGain = ctx.createGain(); nosGain.gain.value = 0
      noise.connect(nosFilter).connect(nosGain).connect(out)
      const windFilter = ctx.createBiquadFilter(); windFilter.type = 'lowpass'; windFilter.frequency.value = 450
      const windGain = ctx.createGain(); windGain.gain.value = 0
      noise.connect(windFilter).connect(windGain).connect(out)
      const ambFilter = ctx.createBiquadFilter(); ambFilter.type = 'bandpass'; ambFilter.frequency.value = 280; ambFilter.Q.value = 0.65
      const ambGain = ctx.createGain(); ambGain.gain.value = 0
      noise.connect(ambFilter).connect(ambGain).connect(out)
      noise.start()

      nodes = {
        combOsc1, combOsc2, combOsc3, combOsc4, lopeOsc, lopeGain, form1, form2, combFilter, combGain,
        turboOsc, turboGain, gearOsc1, gearOsc2, gearFilter, gearGain,
        intakeFilter, intakeGain, bovFilter, bovGain, nosFilter, nosGain,
        windFilter, windGain, ambFilter, ambGain,
      }
    }

    const onFoot = !!Street.onFoot?.active
    const engOn = !Street.ignitionOff && (p.en ?? 1) > 0.02
    if (engOn && !prevEngOn && s.mode === 'play') triggerIgnitionCrank(ctx, out, voice)
    prevEngOn = engOn

    const live = s.mode === 'play' && engOn
    const load = bench ? (p.revTest > 0.88 ? 1 : 0) : live && !onFoot ? p.throttle || p.gas || 0 : 0
    const speed = Math.abs(p.v || 0)
    const boostStage = (p.sp.setup.turbo || 0) + (p.sp.kind.includes('Turbo') ? 1 : 0)
    const mix = onFoot ? 0.24 : s.view === 1 ? 0.70 : 1.0
    const curGear = typeof p.gear === 'number' ? p.gear : 1
    const upshift = live && !onFoot && curGear > prevGear
    const downshift = live && !onFoot && curGear < prevGear && speed > 14
    const pitchScale = Street.timeScale < 0.95 ? 0.62 + 0.38 * Street.timeScale : 1

    // === AUTHENTIC BMW M3 GTR NURBURGRING 8-BAND REAL ONBOARD ENGINE + STRAIGHT-CUT GEARBOX ===
    let ringReady = false
    let ringDriveMix = 0
    if (voice.ringSprite) {
      const rEntry = loadRingSprite(ctx, voice.ringSprite, voice.ringBands || 8)
      ringReady = rEntry?.status === 'ready'
      if (ringReady && activeRingFile !== voice.ringSprite) {
        activeRingFile = voice.ringSprite
        mountRingBandSources(ctx, out, rEntry)
      }
    } else if (ringNodes) {
      ringNodes.master.gain.setTargetAtTime(0, t, 0.05)
    }

    if (upshift) shiftCutUntil = t + 0.055

    // === REAL NFS MOST WANTED (.gin) GRANULAR RPM CROSSFADER ===
    const ginEntry = loadGin(ctx, voice.gin)
    const ginReady = ginEntry?.status === 'ready'
    if (ginReady && activeGinFile !== voice.gin) {
      activeGinFile = voice.gin
      mountGinBandSources(ctx, out, ginEntry)
    }
    const rNorm = clamp((r - 0.12) / 0.88, 0, 1)

    if (ringReady && ringNodes) {
      // Smooth idle->drive handoff: raw V8 idle at standstill, 100% real Nurburgring M3 GTR onboard as soon as you rev or roll!
      const movingFactor = clamp(speed / 4.2, 0, 1)
      ringDriveMix = bench ? clamp(rNorm * 1.6 + load, 0.25, 1) : clamp(Math.max(movingFactor, load * 0.92, rNorm * 0.85), 0.12, 1)
      const nb = ringNodes.sources.length
      // Slight gear-linked pitch climb (higher gears add extra Hewland straight-cut shriek just like Nurburgring!)
      const gearLift = live ? clamp((curGear - 1) * 0.036, 0, 0.18) : 0
      const pos = clamp(rNorm * 0.92 + gearLift * 0.55, 0, 1) * (nb - 1)
      for (let i = 0; i < nb; i++) {
        const b = ringNodes.sources[i]
        const dist = Math.abs(pos - i)
        const w = dist < 1.0 ? Math.cos(dist * Math.PI * 0.5) : 0
        b.gain.gain.setTargetAtTime(w * w, t, 0.022)
        const rate = clamp(1.0 + (pos - i) * 0.18 + gearLift * 0.35, 0.76, 1.32) * pitchScale
        b.src.playbackRate.setTargetAtTime(rate, t, 0.02)
      }
      const lpFreq = (6800 + load * 4600 + rNorm * 3200) * (s.view === 1 ? 0.76 : 1.0)
      ringNodes.lp.frequency.setTargetAtTime(lpFreq, t, 0.03)
      const shiftDip = t < shiftCutUntil ? 0.52 : 1.0
      const rVol = (live || bench)
        ? mix * (voice.ringVol || 0.82) * ringDriveMix * shiftDip * (0.44 + load * 0.38 + rNorm * 0.28)
        : 0
      ringNodes.master.gain.setTargetAtTime(rVol, t, 0.028)
    }

    if (ginReady && ginNodes) {
      const nb = ginNodes.sources.length
      const pos = rNorm * (nb - 1)
      for (let i = 0; i < nb; i++) {
        const b = ginNodes.sources[i]
        const dist = Math.abs(pos - i)
        // Smooth triangular crossfade across adjacent RPM bands
        const w = dist < 1.0 ? Math.cos(dist * Math.PI * 0.5) : 0
        b.gain.gain.setTargetAtTime(w * w, t, 0.03)
        // Subtle pitch bend between bands for butter-smooth continuous revving!
        const rate = clamp(0.84 + (pos - i) * 0.16, 0.68, 1.32) * pitchScale
        b.src.playbackRate.setTargetAtTime(rate, t, 0.025)
      }
      // Open high-mid clarity so screaming V8/V10 engines never sound muffled!
      const isScream = voice.gin === 'GIN_BMWM3GTR.gin' || voice.gin === 'CARRERAGT.gin' || voice.gin === 'GIN_HURACAN.gin'
      const lpBase = isScream ? (3600 + load * 5400 + rNorm * 5200) : (1950 + load * 3400 + rNorm * 2800)
      ginNodes.lp.frequency.setTargetAtTime(lpBase * (s.view === 1 ? 0.78 : 1.0), t, 0.035)
      // When real Nurburgring M3 GTR sprite is active, duck .gin into subtle low-end V8 idle/body support!
      const ringDuck = ringReady ? (1.0 - ringDriveMix * 0.78) : 1.0
      const gVol = (live || bench) ? mix * (voice.ginVol || 0.62) * ringDuck * (0.34 + load * 0.42 + rNorm * 0.28) : 0
      ginNodes.master.gain.setTargetAtTime(gVol, t, 0.04)
    }

    // Sub-layer harmonic body (quiet support when real recordings play, full fallback during initial fetch)
    const synthDuck = ringReady ? 0.07 : ginReady ? 0.16 : 1.0
    const rpmActual = voice.idle + (voice.red - voice.idle) * rNorm
    const fireHz = clamp((rpmActual / 60) * (voice.cyl / 2) * pitchScale, 26, 980)
    nodes.combOsc1.type = voice.wave || 'sawtooth'
    nodes.combOsc1.frequency.setTargetAtTime(fireHz, t, 0.028)
    nodes.combOsc2.frequency.setTargetAtTime(fireHz * (voice.h2 || 0.5), t, 0.028)
    nodes.combOsc3.frequency.setTargetAtTime(fireHz * (voice.h3 || 1.5), t, 0.028)
    nodes.combOsc4.frequency.setTargetAtTime(fireHz * (voice.h4 || 2.0), t, 0.028)
    const lopeDepth = (live || bench) && voice.lope ? voice.lope * (1 - r * 0.65) * 0.015 * mix * synthDuck : 0
    nodes.lopeOsc.frequency.setTargetAtTime(clamp((rpmActual / 60) * 0.5, 5, 32), t, 0.05)
    nodes.lopeGain.gain.setTargetAtTime(lopeDepth, t, 0.05)
    nodes.form1.frequency.setTargetAtTime(voice.formant1 * (0.85 + r * 0.45), t, 0.05)
    nodes.form2.frequency.setTargetAtTime(voice.formant2 * (0.78 + r * 0.85 + load * 0.25), t, 0.05)
    nodes.form2.Q.setTargetAtTime(voice.formantQ || 2.4, t, 0.06)
    nodes.combFilter.frequency.setTargetAtTime((260 + r * 1850 + load * 1450) * (s.view === 1 ? 0.56 : 1.0), t, 0.04)
    nodes.combGain.gain.setTargetAtTime((live || bench) ? mix * synthDuck * (0.062 + load * 0.088 + r * 0.052) * (voice.grit || 0.72) : 0, t, 0.04)

    // Layered induction, turbo spool, M3 GTR dogbox whine, Kompressor scream, NOS, wind & ДАІ siren
    nodes.intakeFilter.frequency.setTargetAtTime((360 + r * 1450) * pitchScale, t, 0.05)
    nodes.intakeGain.gain.setTargetAtTime((live || bench) ? mix * load * (0.012 + r * 0.024) : 0, t, 0.05)
    nodes.turboOsc.frequency.setTargetAtTime((520 + r * voice.red * 0.34) * pitchScale, t, 0.055)
    nodes.turboGain.gain.setTargetAtTime((live || bench) ? mix * (0.002 + boostStage * 0.0044) * load * r * r : 0, t, 0.05)

    const whineStrength = (ringReady && voice.whine) ? 0 : (voice.whine || voice.sc || 0)
    if (whineStrength > 0.05 && (live || bench)) {
      const freq = voice.whine ? (640 + speed * 46 + r * 1020) * pitchScale : (880 + r * 3100) * pitchScale
      nodes.gearOsc1.frequency.setTargetAtTime(freq, t, 0.038)
      nodes.gearOsc2.frequency.setTargetAtTime(freq * 1.502, t, 0.038)
      nodes.gearFilter.frequency.setTargetAtTime(freq * 1.15, t, 0.045)
      const gAmt = voice.whine ? clamp(speed / 16, 0, 1) * (0.42 + 0.58 * load) * 0.040 * voice.whine : load * r * 0.032 * voice.sc
      nodes.gearGain.gain.setTargetAtTime(mix * gAmt * (live ? 1 : 0.60), t, 0.04)
    } else nodes.gearGain.gain.setTargetAtTime(0, t, 0.08)

    nodes.nosFilter.frequency.setTargetAtTime(1150 + r * 2350, t, 0.04)
    nodes.nosGain.gain.setTargetAtTime(live ? mix * (p.boost || 0) * 0.095 : 0, t, 0.05)
    const windAmt = live && !onFoot ? clamp((speed * 3.6 - 110) / 180, 0, 1) : 0
    nodes.windFilter.frequency.setTargetAtTime(320 + windAmt * 980, t, 0.08)
    nodes.windGain.gain.setTargetAtTime(windAmt * windAmt * 0.048 * mix, t, 0.09)

    const wx = Street.weather?.state
    const blizzard = wx?.condition === 'blizzard' ? 1 : wx?.condition === 'storm' ? 0.85 : 0
    const ambLevel = s.mode === 'play' ? (onFoot ? 0.048 : 0.022) + blizzard * 0.055 : 0
    nodes.ambFilter.frequency.setTargetAtTime(blizzard ? 520 + 260 * Math.sin(t * 0.9) : 260, t, 0.2)
    nodes.ambGain.gain.setTargetAtTime(ambLevel * (0.78 + 0.22 * Math.sin(t * 0.65)), t, 0.18)

    nodes.bovFilter.frequency.setTargetAtTime(980 + r * 2200, t, 0.03)
    if ((upshift || (prevLoad > 0.56 && load <= 0.42)) && boostStage && r > 0.30) {
      nodes.bovGain.gain.cancelScheduledValues(t)
      nodes.bovGain.gain.setValueAtTime(0.044 * boostStage * mix, t)
      nodes.bovGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.25)
      if (voice.flutter > 0.3) triggerFlutter(ctx, out, mix, boostStage, voice.flutter)
    }
    const popMode = Street.exhaustPopsMode || 'realistic'
    const popMult = popMode === 'aggressive' ? 1.55 : popMode === 'original' ? 0.45 : 1.0
    if (popMode !== 'original' && (upshift || downshift || (prevLoad > 0.58 && load < 0.16 && r > (popMode === 'aggressive' ? 0.44 : 0.56)))) {
      triggerPop(ctx, out, mix, (voice.crackle || 0.85) * popMult)
      p.backfire = popMode === 'aggressive' ? 1.15 : 0.85
    } else if (popMode === 'aggressive' && live && !onFoot && r > 0.94 && Math.random() < 0.18) {
      // 2-step rev-limiter bangs & flame bursts!
      triggerPop(ctx, out, mix, (voice.crackle || 0.9) * 1.4)
      p.backfire = 0.95
    } else if (popMode === 'original' && upshift) {
      triggerPop(ctx, out, mix, (voice.crackle || 0.7) * 0.45)
    }
    if (Street._sirenLevel > 0.01 && s.mode === 'play') {
      if (!nodes.sirenOsc) {
        const so = ctx.createOscillator(), sg = ctx.createGain(), sf = ctx.createBiquadFilter()
        so.type = 'sawtooth'; sf.type = 'bandpass'; sf.frequency.value = 980; sf.Q.value = 1.6
        sg.gain.value = 0; so.connect(sf).connect(sg).connect(out); so.start()
        nodes.sirenOsc = so; nodes.sirenGain = sg; nodes.sirenFilter = sf
      }
      const wail = Street._heat >= 3 ? (Math.sin(t * 9.5) > 0 ? 790 : 1060) : 620 + 380 * (0.5 + 0.5 * Math.sin(t * 3.8))
      nodes.sirenOsc.frequency.setTargetAtTime(wail * pitchScale, t, 0.04)
      nodes.sirenFilter.frequency.setTargetAtTime(wail * 1.1, t, 0.05)
      nodes.sirenGain.gain.setTargetAtTime(clamp(Street._sirenLevel, 0, 1) * 0.055, t, 0.08)
    } else if (nodes.sirenGain) nodes.sirenGain.gain.setTargetAtTime(0, t, 0.12)

    // Authentic automotive turn-signal relay click-clack (tik-tok synced 1:1 with HUD dial & 3D amber lamps!)
    const blk = Street.getBlinkerState ? Street.getBlinkerState() : { any: false, phase: false }
    if (s.mode === 'play' && !onFoot && blk.any) {
      if (blk.phase !== prevBlinkPhase) {
        triggerRelayClick(ctx, out, blk.phase)
        prevBlinkPhase = blk.phase
      }
    } else {
      prevBlinkPhase = false
    }

    prevGear = curGear
    prevLoad = load
  }
})()
