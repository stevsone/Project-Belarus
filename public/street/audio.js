// Authentic Multi-Cylinder Automotive Engine Synthesizer + Street Ambience:
// - 18 bespoke Blacklist & Underground engine voices (real firing-order harmonic oscillator bank + sub exhaust + waveshaper grit!)
// - BMW M3 GTR signature straight-cut spur-gear whine
// - Mustang GT & SLR McLaren supercharger Kompressor howl
// - Aston Martin DB9 metallic V12 wail & Lamborghini Gallardo V10 scream
// - Supra 2JZ / Skyline RB26 / Evo 4G63 twin-turbo spool & flutter blow-off valve ("stututu")
// - Mazda RX-8 9400 RPM rotary buzz
// - Urban Street Ambience (city air, distant traffic hum, rain/blizzard gusts)
;(() => {
  const clamp = (v, l = 0, h = 1) => Math.min(h, Math.max(l, v))
  const profile = (cyl, idle, red, bass, un, extra = {}) => ({
    cyl,
    idle,
    red,
    un,
    kn: extra.kn ?? 0.044,
    hs: extra.hs ?? 0.12,
    vol: extra.vol ?? 0.54,
    cut: extra.cut ?? [980, 4800],
    whine: extra.whine || 0,       // Straight-cut spur gear whine (BMW M3 GTR)
    sc: extra.sc || 0,             // Supercharger Kompressor whine (Mustang GT, SLR)
    flutter: extra.flutter || 0,   // Turbo flutter BOV (Supra, R34, Evo)
    crackle: extra.crackle || 0.7, // Exhaust pop intensity
    grit: extra.grit ?? 0.55,      // Harmonic combustion grit
    subMult: extra.subMult ?? 0.5, // Deep V8/V10 sub-octave growl ratio
    wave: extra.wave || 'sawtooth',
    res: [
      [bass, 0.022, 1.0],
      [bass * 1.96, 0.015, 0.78],
      [bass * 3.22, 0.009, 0.48],
      [bass * 5.75, 0.004, 0.27],
      [1040, 0.002, 0.10],
    ],
  })

  Street.voices = {
    p60:      profile(8, 1080, 8250, 86, 0.14, { whine: 1.55, crackle: 1.25, vol: 0.64, grit: 0.88 }),  // BMW M3 GTR P60B40 V8 + Iconic Straight-Cut Dogbox!
    v8muscle: profile(8, 660,  6400, 50, 0.36, { sc: 1.20, crackle: 1.22, vol: 0.66, grit: 0.94, subMult: 0.5 }), // Razor Mustang GT V8 Supercharged
    slrV8:    profile(8, 720,  7000, 56, 0.32, { sc: 1.48, crackle: 1.32, vol: 0.68, grit: 0.98, subMult: 0.5 }), // SLR McLaren 5.4 Kompressor V8
    v12aston: profile(12, 840, 7600, 108, 0.12, { whine: 0.16, crackle: 0.95, vol: 0.58, grit: 0.68 }), // Aston Martin DB9 6.0 V12
    v10:      profile(10, 740, 6200, 56, 0.32, { crackle: 1.15, vol: 0.62, grit: 0.88 }),               // Dodge Viper 8.3L V10
    v8ls:     profile(8, 700,  6600, 58, 0.30, { crackle: 0.98, vol: 0.58, grit: 0.80 }),               // Corvette C6 LS2 V8
    v10lambo: profile(10, 980, 8500, 122, 0.10, { whine: 0.24, crackle: 1.12, vol: 0.60, grit: 0.75 }), // Lamborghini Gallardo V10
    amg:      profile(8, 700,  6550, 55, 0.31, { crackle: 0.95, vol: 0.58, grit: 0.82 }),               // Mercedes CLK 500 AMG V8
    boxer:    profile(6, 860,  7600, 106, 0.21, { whine: 0.15, crackle: 0.88, grit: 0.62 }),            // Porsche 911 Flat-6
    boxerS:   profile(6, 910,  7500, 112, 0.19, { crackle: 0.86, grit: 0.60 }),                         // Porsche Cayman S Flat-6
    fourG:    profile(4, 980,  7900, 104, 0.20, { flutter: 1.05, crackle: 1.18, grit: 0.72 }),          // Lancer Evo VIII 4G63 Turbo
    mivec:    profile(6, 790,  6950, 89, 0.17, { crackle: 0.72, grit: 0.54 }),                          // Eclipse GT V6
    rotor:    profile(6, 1240, 9400, 174, 0.028, { crackle: 1.15, cut: [1200, 5800], grit: 0.65, wave: 'triangle' }), // RX-8 RENESIS Rotary
    jz:       profile(6, 860,  7500, 76, 0.13, { flutter: 1.2, crackle: 1.05, grit: 0.68 }),            // Supra 2JZ-GTE Twin Turbo
    is6:      profile(6, 820,  6800, 78, 0.14, { crackle: 0.65, grit: 0.52 }),                          // Lexus IS300 2JZ-GE
    fsi:      profile(4, 870,  6950, 93, 0.14, { flutter: 0.75, crackle: 0.78, grit: 0.58 }),           // Golf GTI 2.0T
    rb26:     profile(6, 920,  8200, 84, 0.12, { flutter: 1.25, whine: 0.25, crackle: 1.08, grit: 0.70 }), // Skyline R34 RB26DETT
    vq35:     profile(6, 820,  7200, 96, 0.18, { crackle: 0.88, grit: 0.64 }),                          // Nissan 350Z VQ35DE
  }

  let nodes = null,
    prevLoad = 0,
    prevGear = 1,
    lastPopTime = 0

  function makeDistortionCurve(amount = 22) {
    const n = 512, curve = new Float32Array(n)
    for (let i = 0; i < n; i++) {
      const x = (i * 2) / n - 1
      curve[i] = ((3 + amount) * x * 20 * (Math.PI / 180)) / (Math.PI + amount * Math.abs(x))
    }
    return curve
  }

  function triggerPop(ctx, out, mix, intensity) {
    const t = ctx.currentTime
    if (t - lastPopTime < 0.085) return
    lastPopTime = t
    const count = intensity > 0.9 ? 2 : 1
    for (let i = 0; i < count; i++) {
      const start = t + i * (0.065 + Math.random() * 0.045)
      const thud = ctx.createOscillator(), g = ctx.createGain()
      thud.type = 'sawtooth'
      thud.frequency.setValueAtTime(190 + Math.random() * 70, start)
      thud.frequency.exponentialRampToValueAtTime(34, start + 0.085)
      g.gain.setValueAtTime(0.15 * mix * intensity, start)
      g.gain.exponentialRampToValueAtTime(0.0001, start + 0.115)
      const lp = ctx.createBiquadFilter()
      lp.type = 'lowpass'
      lp.frequency.value = 560
      thud.connect(lp).connect(g).connect(out)
      thud.start(start)
      thud.stop(start + 0.125)
    }
  }

  function triggerFlutter(ctx, out, mix, boost, flutterAmt) {
    const t = ctx.currentTime
    const pulses = flutterAmt > 0.6 ? 4 : 1
    for (let i = 0; i < pulses; i++) {
      const st = t + i * 0.056
      const osc = ctx.createOscillator(), g = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(1780 - i * 240, st)
      osc.frequency.exponentialRampToValueAtTime(660 - i * 90, st + 0.05)
      const amp = 0.016 * boost * mix * Math.pow(0.72, i) * (0.6 + flutterAmt * 0.6)
      g.gain.setValueAtTime(Math.max(0.0002, amp), st)
      g.gain.exponentialRampToValueAtTime(0.0001, st + 0.054)
      osc.connect(g).connect(out)
      osc.start(st)
      osc.stop(st + 0.06)
    }
  }

  Street.sound = (ctx, out, p, s, r, bench) => {
    const t = ctx.currentTime
    Street._audioCtx = ctx
    const voice = Street.voices[p.sp.eng] || Street.voices.p60
    if (!nodes) {
      const noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2.0, ctx.sampleRate)
      const d = noiseBuf.getChannelData(0)
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1

      // 1. Multi-Cylinder Harmonic Combustion Bank (fundamental + sub exhaust + upper harmonic -> waveshaper -> intake filter)
      const combOsc1 = ctx.createOscillator() // primary firing order
      const combOsc2 = ctx.createOscillator() // sub-octave deep exhaust rumble
      const combOsc3 = ctx.createOscillator() // aggressive upper combustion bark
      combOsc1.type = 'sawtooth'
      combOsc2.type = 'triangle'
      combOsc3.type = 'sawtooth'
      const combSubG = ctx.createGain(); combSubG.gain.value = 0.72
      const combTopG = ctx.createGain(); combTopG.gain.value = 0.34
      const shaper = ctx.createWaveShaper()
      shaper.curve = makeDistortionCurve(18)
      const combFilter = ctx.createBiquadFilter()
      combFilter.type = 'lowpass'
      combFilter.Q.value = 2.4
      const combGain = ctx.createGain()
      combGain.gain.value = 0
      combOsc1.connect(shaper)
      combOsc2.connect(combSubG).connect(shaper)
      combOsc3.connect(combTopG).connect(shaper)
      shaper.connect(combFilter).connect(combGain).connect(out)
      combOsc1.start(); combOsc2.start(); combOsc3.start()

      // 2. Turbo Spool Oscillator
      const turboOsc = ctx.createOscillator()
      const turboGain = ctx.createGain()
      turboGain.gain.value = 0
      turboOsc.connect(turboGain).connect(out)
      turboOsc.start()

      // 3. BMW M3 GTR straight-cut gearbox / Mustang & SLR supercharger whine
      const gearOsc1 = ctx.createOscillator()
      const gearOsc2 = ctx.createOscillator()
      gearOsc1.type = 'triangle'
      gearOsc2.type = 'sawtooth'
      const gearFilter = ctx.createBiquadFilter()
      gearFilter.type = 'bandpass'
      gearFilter.Q.value = 4.2
      const gearGain = ctx.createGain()
      gearGain.gain.value = 0
      gearOsc1.connect(gearFilter)
      gearOsc2.connect(gearFilter)
      gearFilter.connect(gearGain).connect(out)
      gearOsc1.start(); gearOsc2.start()

      // 4. Shared Filtered Noise: BOV, NOS Jet, High-Speed Wind & City Street Ambience!
      const noise = ctx.createBufferSource()
      noise.buffer = noiseBuf
      noise.loop = true

      const bovFilter = ctx.createBiquadFilter(); bovFilter.type = 'bandpass'; bovFilter.Q.value = 1.6
      const bovGain = ctx.createGain(); bovGain.gain.value = 0
      noise.connect(bovFilter).connect(bovGain).connect(out)

      const nosFilter = ctx.createBiquadFilter(); nosFilter.type = 'bandpass'; nosFilter.frequency.value = 1400; nosFilter.Q.value = 0.9
      const nosGain = ctx.createGain(); nosGain.gain.value = 0
      noise.connect(nosFilter).connect(nosGain).connect(out)

      const windFilter = ctx.createBiquadFilter(); windFilter.type = 'lowpass'; windFilter.frequency.value = 450
      const windGain = ctx.createGain(); windGain.gain.value = 0
      noise.connect(windFilter).connect(windGain).connect(out)

      // Urban Street Ambience (city air, distant traffic hum & blizzard wind)
      const ambFilter = ctx.createBiquadFilter(); ambFilter.type = 'bandpass'; ambFilter.frequency.value = 280; ambFilter.Q.value = 0.65
      const ambGain = ctx.createGain(); ambGain.gain.value = 0
      noise.connect(ambFilter).connect(ambGain).connect(out)

      noise.start()
      nodes = {
        combOsc1, combOsc2, combOsc3, combFilter, combGain,
        turboOsc, turboGain,
        gearOsc1, gearOsc2, gearFilter, gearGain,
        bovFilter, bovGain, nosFilter, nosGain,
        windFilter, windGain, ambFilter, ambGain,
      }
    }

    const onFoot = !!Street.onFoot?.active
    const live = s.mode === 'play' && (p.en ?? 1) > 0.02
    const load = bench ? (p.revTest > 0.88 ? 1 : 0) : live && !onFoot ? p.throttle || p.gas || 0 : 0
    const speed = Math.abs(p.v || 0)
    const boostStage = (p.sp.setup.turbo || 0) + (p.sp.kind.includes('Turbo') ? 1 : 0)
    const mix = onFoot ? 0.22 : s.view === 1 ? 0.65 : 1.0
    const curGear = typeof p.gear === 'number' ? p.gear : 1
    const upshift = live && !onFoot && curGear > prevGear
    const downshift = live && !onFoot && curGear < prevGear && speed > 14
    const pitchScale = Street.timeScale < 0.95 ? 0.62 + 0.38 * Street.timeScale : 1

    // 1. Real Firing-Order Harmonic Combustion Synthesis (each car sounds uniquely like its real engine!)
    const rpmActual = voice.idle + (voice.red - voice.idle) * clamp((r - 0.12) / 0.88, 0, 1)
    // 4-stroke firing frequency = (RPM / 60) * (cylinders / 2)
    const fireHz = clamp((rpmActual / 60) * (voice.cyl / 2) * pitchScale, 28, 920)
    nodes.combOsc1.type = voice.wave || 'sawtooth'
    nodes.combOsc1.frequency.setTargetAtTime(fireHz, t, 0.03)
    nodes.combOsc2.frequency.setTargetAtTime(fireHz * (voice.subMult || 0.5), t, 0.03)
    nodes.combOsc3.frequency.setTargetAtTime(fireHz * (voice.cyl === 10 ? 1.505 : voice.cyl === 12 ? 2.004 : 1.498), t, 0.03)
    nodes.combFilter.frequency.setTargetAtTime(
      (220 + r * 1480 + load * 1150) * (s.view === 1 ? 0.58 : 1.0),
      t,
      0.045,
    )
    const combVol = (live || bench) ? mix * (0.048 + load * 0.068 + r * 0.042) * (voice.grit || 0.6) : 0
    nodes.combGain.gain.setTargetAtTime(combVol, t, 0.05)

    // 2. Turbo spool
    nodes.turboOsc.frequency.setTargetAtTime((440 + r * voice.red * 0.28) * pitchScale, t, 0.06)
    nodes.turboGain.gain.setTargetAtTime(
      (live || bench) ? mix * (0.002 + boostStage * 0.0038) * load * r * r : 0,
      t,
      0.05,
    )

    // 3. Signature BMW M3 GTR straight-cut gearbox whine & Mustang/SLR supercharger howl!
    const whineStrength = voice.whine || voice.sc || 0
    if (whineStrength > 0.05 && (live || bench)) {
      const freq = voice.whine
        ? (680 + speed * 42 + r * 950) * pitchScale
        : (920 + r * 2850) * pitchScale
      nodes.gearOsc1.frequency.setTargetAtTime(freq, t, 0.04)
      nodes.gearOsc2.frequency.setTargetAtTime(freq * 1.502, t, 0.04)
      nodes.gearFilter.frequency.setTargetAtTime(freq * 1.15, t, 0.05)
      const gAmt = voice.whine
        ? clamp(speed / 18, 0, 1) * (0.45 + 0.55 * load) * 0.036 * voice.whine
        : load * r * 0.028 * voice.sc
      nodes.gearGain.gain.setTargetAtTime(mix * gAmt * (live ? 1 : 0.55), t, 0.04)
    } else {
      nodes.gearGain.gain.setTargetAtTime(0, t, 0.08)
    }

    // 4. NOS pressurized jet whoosh
    nodes.nosFilter.frequency.setTargetAtTime(1100 + r * 2200, t, 0.04)
    nodes.nosGain.gain.setTargetAtTime(live ? mix * (p.boost || 0) * 0.092 : 0, t, 0.05)

    // 5. High-speed aerodynamic wind rush
    const windAmt = live && !onFoot ? clamp((speed * 3.6 - 110) / 180, 0, 1) : 0
    nodes.windFilter.frequency.setTargetAtTime(320 + windAmt * 980, t, 0.08)
    nodes.windGain.gain.setTargetAtTime(windAmt * windAmt * 0.048 * mix, t, 0.09)

    // 6. Dynamic Belarusian City Street & Weather Ambience!
    const wx = Street.weather?.state
    const blizzard = wx?.condition === 'blizzard' ? 1 : wx?.condition === 'storm' ? 0.85 : 0
    const ambLevel = s.mode === 'play' ? (onFoot ? 0.048 : 0.022) + blizzard * 0.055 : 0
    const gust = 0.78 + 0.22 * Math.sin(t * 0.65)
    nodes.ambFilter.frequency.setTargetAtTime(blizzard ? 520 + 260 * Math.sin(t * 0.9) : 260, t, 0.2)
    nodes.ambGain.gain.setTargetAtTime(ambLevel * gust, t, 0.18)

    // 7. Blow-off valve / turbo flutter on shift or throttle lift
    nodes.bovFilter.frequency.setTargetAtTime(920 + r * 2100, t, 0.03)
    if ((upshift || (prevLoad > 0.58 && load <= 0.45)) && boostStage && r > 0.34) {
      nodes.bovGain.gain.cancelScheduledValues(t)
      nodes.bovGain.gain.setValueAtTime(0.04 * boostStage * mix, t)
      nodes.bovGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.24)
      if (voice.flutter > 0.3) triggerFlutter(ctx, out, mix, boostStage, voice.flutter)
    }

    // 8. Exhaust backfire pops on upshift, downshift, or high-RPM decel
    if (upshift || downshift || (prevLoad > 0.65 && load < 0.15 && r > 0.62)) {
      triggerPop(ctx, out, mix, voice.crackle || 0.8)
    }

    // 9. Belarusian ГАИ Police Siren Synth (live two-tone wail modulated by closest cruiser distance!)
    if (Street._sirenLevel > 0.01 && s.mode === 'play') {
      if (!nodes.sirenOsc) {
        const so = ctx.createOscillator(), sg = ctx.createGain(), sf = ctx.createBiquadFilter()
        so.type = 'sawtooth'; sf.type = 'bandpass'; sf.frequency.value = 980; sf.Q.value = 1.6
        sg.gain.value = 0; so.connect(sf).connect(sg).connect(out); so.start()
        nodes.sirenOsc = so; nodes.sirenGain = sg; nodes.sirenFilter = sf
      }
      const wail = Street._heat >= 3
        ? (Math.sin(t * 9.5) > 0 ? 790 : 1060)
        : 620 + 380 * (0.5 + 0.5 * Math.sin(t * 3.8))
      nodes.sirenOsc.frequency.setTargetAtTime(wail * pitchScale, t, 0.04)
      nodes.sirenFilter.frequency.setTargetAtTime(wail * 1.1, t, 0.05)
      nodes.sirenGain.gain.setTargetAtTime(clamp(Street._sirenLevel, 0, 1) * 0.055, t, 0.08)
    } else if (nodes.sirenGain) {
      nodes.sirenGain.gain.setTargetAtTime(0, t, 0.12)
    }

    prevGear = curGear
    prevLoad = load
  }
})()
