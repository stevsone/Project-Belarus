// Multi-layer Web Audio automotive synthesizer:
// - 16 bespoke Blacklist/Underground engine voices
// - Signature BMW M3 GTR straight-cut gearbox whine!
// - Twin-turbo spool + flutter blow-off valve ("stututu")
// - Supercharger whine on Mustang GT
// - Aggressive upshift & decel exhaust backfire pops/crackles
// - NOS pressurized jet surge & high-speed aerodynamic wind rush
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
    whine: extra.whine || 0,       // Straight-cut spur gear whine (BMW M3 GTR!)
    sc: extra.sc || 0,             // Supercharger whine (Mustang GT!)
    flutter: extra.flutter || 0,   // Turbo flutter BOV (Supra, R34, Evo!)
    crackle: extra.crackle || 0.7, // Exhaust pop intensity
    res: [
      [bass, 0.022, 1.0],
      [bass * 1.96, 0.015, 0.78],
      [bass * 3.22, 0.009, 0.48],
      [bass * 5.75, 0.004, 0.27],
      [1040, 0.002, 0.10],
    ],
  })

  Street.voices = {
    p60:      profile(8, 1080, 8250, 86, 0.15, { whine: 1.0, crackle: 1.0, vol: 0.58 }),  // BMW M3 GTR P60B40 V8 + straight-cut gears!
    v8muscle: profile(8, 690,  6400, 54, 0.34, { sc: 0.9, crackle: 1.0, vol: 0.58 }),     // Ford Mustang GT Supercharged V8
    v10:      profile(10, 740, 6200, 58, 0.31, { crackle: 1.1, vol: 0.60 }),              // Dodge Viper 8.3L V10
    v8ls:     profile(8, 720,  6600, 61, 0.29, { crackle: 0.95, vol: 0.57 }),             // Corvette C6 LS2 V8
    v10lambo: profile(10, 980, 8500, 118, 0.11, { whine: 0.22, crackle: 1.1, vol: 0.58 }),// Lamborghini Gallardo V10 scream
    amg:      profile(8, 710,  6550, 58, 0.30, { crackle: 0.9, vol: 0.56 }),              // Mercedes CLK 500 / AMG V8
    boxer:    profile(6, 860,  7600, 106, 0.21, { whine: 0.15, crackle: 0.85 }),          // Porsche 911 Flat-6
    boxerS:   profile(6, 910,  7500, 112, 0.19, { crackle: 0.85 }),                       // Porsche Cayman S Flat-6
    fourG:    profile(4, 980,  7900, 104, 0.20, { flutter: 1.0, crackle: 1.15 }),         // Mitsubishi Lancer Evo VIII 4G63
    mivec:    profile(6, 790,  6950, 89, 0.17, { crackle: 0.7 }),                         // Mitsubishi Eclipse GT V6
    rotor:    profile(4, 1220, 9400, 168, 0.028, { crackle: 1.1, cut: [1200, 5800] }),    // Mazda RX-8 13B-MSP Rotary
    jz:       profile(6, 860,  7400, 74, 0.13, { flutter: 1.15, crackle: 1.0 }),          // Toyota Supra 2JZ-GTE Twin Turbo
    is6:      profile(6, 820,  6800, 78, 0.14, { crackle: 0.65 }),                        // Lexus IS300 2JZ-GE
    fsi:      profile(4, 870,  6950, 93, 0.14, { flutter: 0.7, crackle: 0.75 }),          // VW Golf GTI 2.0T
    rb26:     profile(6, 920,  8200, 84, 0.12, { flutter: 1.2, whine: 0.25, crackle: 1.05 }), // Skyline R34 RB26DETT
    vq35:     profile(6, 820,  7200, 96, 0.18, { crackle: 0.85 }),                        // Nissan 350Z VQ35DE
  }

  let nodes = null,
    prevLoad = 0,
    prevGear = 1,
    lastPopTime = 0

  function triggerPop(ctx, out, mix, intensity) {
    const t = ctx.currentTime
    if (t - lastPopTime < 0.085) return
    lastPopTime = t
    const count = intensity > 0.9 ? 2 : 1
    for (let i = 0; i < count; i++) {
      const start = t + i * (0.065 + Math.random() * 0.045)
      const thud = ctx.createOscillator(),
        g = ctx.createGain()
      thud.type = 'sawtooth'
      thud.frequency.setValueAtTime(185 + Math.random() * 65, start)
      thud.frequency.exponentialRampToValueAtTime(36, start + 0.085)
      g.gain.setValueAtTime(0.14 * mix * intensity, start)
      g.gain.exponentialRampToValueAtTime(0.0001, start + 0.11)
      const lp = ctx.createBiquadFilter()
      lp.type = 'lowpass'
      lp.frequency.value = 520
      thud.connect(lp).connect(g).connect(out)
      thud.start(start)
      thud.stop(start + 0.12)
    }
  }

  function triggerFlutter(ctx, out, mix, boost, flutterAmt) {
    const t = ctx.currentTime
    const pulses = flutterAmt > 0.6 ? 4 : 1
    for (let i = 0; i < pulses; i++) {
      const st = t + i * 0.058
      const osc = ctx.createOscillator()
      const g = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(1750 - i * 240, st)
      osc.frequency.exponentialRampToValueAtTime(680 - i * 90, st + 0.052)
      const amp = 0.014 * boost * mix * Math.pow(0.72, i) * (0.6 + flutterAmt * 0.6)
      g.gain.setValueAtTime(Math.max(0.0002, amp), st)
      g.gain.exponentialRampToValueAtTime(0.0001, st + 0.055)
      osc.connect(g).connect(out)
      osc.start(st)
      osc.stop(st + 0.06)
    }
  }

  Street.sound = (ctx, out, p, s, r, bench) => {
    const t = ctx.currentTime
    const voice = Street.voices[p.sp.eng] || Street.voices.p60
    if (!nodes) {
      const noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 1.5, ctx.sampleRate)
      const d = noiseBuf.getChannelData(0)
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1

      // Turbo spool oscillator
      const turboOsc = ctx.createOscillator()
      const turboGain = ctx.createGain()
      turboGain.gain.value = 0
      turboOsc.connect(turboGain).connect(out)
      turboOsc.start()

      // BMW M3 GTR straight-cut gearbox / supercharger whine (dual detuned triangle+saw through bandpass)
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
      gearOsc1.start()
      gearOsc2.start()

      // Pressurized air / NOS jet / BOV hiss / high-speed wind
      const noise = ctx.createBufferSource()
      noise.buffer = noiseBuf
      noise.loop = true

      const bovFilter = ctx.createBiquadFilter()
      bovFilter.type = 'bandpass'
      bovFilter.Q.value = 1.6
      const bovGain = ctx.createGain()
      bovGain.gain.value = 0
      noise.connect(bovFilter).connect(bovGain).connect(out)

      const nosFilter = ctx.createBiquadFilter()
      nosFilter.type = 'bandpass'
      nosFilter.frequency.value = 1400
      nosFilter.Q.value = 0.9
      const nosGain = ctx.createGain()
      nosGain.gain.value = 0
      noise.connect(nosFilter).connect(nosGain).connect(out)

      const windFilter = ctx.createBiquadFilter()
      windFilter.type = 'lowpass'
      windFilter.frequency.value = 450
      const windGain = ctx.createGain()
      windGain.gain.value = 0
      noise.connect(windFilter).connect(windGain).connect(out)

      noise.start()
      nodes = { turboOsc, turboGain, gearOsc1, gearOsc2, gearFilter, gearGain, bovFilter, bovGain, nosFilter, nosGain, windFilter, windGain }
    }

    const live = s.mode === 'play' && (p.en ?? 1) > 0.02
    const load = bench ? (p.revTest > 0.88 ? 1 : 0) : live ? p.throttle || p.gas || 0 : 0
    const speed = Math.abs(p.v || 0)
    const boostStage = (p.sp.setup.turbo || 0) + (p.sp.kind.includes('Turbo') ? 1 : 0)
    const mix = s.view === 1 ? 0.62 : 1.0
    const curGear = typeof p.gear === 'number' ? p.gear : 1
    const upshift = live && curGear > prevGear
    const downshift = live && curGear < prevGear && speed > 14

    // 1. Turbo spool
    const pitchScale = Street.timeScale < 0.95 ? 0.62 + 0.38 * Street.timeScale : 1
    nodes.turboOsc.frequency.setTargetAtTime((440 + r * voice.red * 0.28) * pitchScale, t, 0.06)
    nodes.turboGain.gain.setTargetAtTime(
      (live || bench) ? mix * (0.002 + boostStage * 0.0035) * load * r * r : 0,
      t,
      0.05,
    )

    // 2. Signature BMW M3 GTR straight-cut gearbox whine & Mustang supercharger whine!
    const whineStrength = voice.whine || voice.sc || 0
    if (whineStrength > 0.05 && (live || bench)) {
      const freq = voice.whine
        ? (680 + speed * 42 + r * 950) * pitchScale
        : (920 + r * 2650) * pitchScale
      nodes.gearOsc1.frequency.setTargetAtTime(freq, t, 0.04)
      nodes.gearOsc2.frequency.setTargetAtTime(freq * 1.502, t, 0.04)
      nodes.gearFilter.frequency.setTargetAtTime(freq * 1.15, t, 0.05)
      const gAmt = voice.whine
        ? clamp(speed / 24, 0, 1) * (0.35 + 0.65 * load) * 0.022 * voice.whine
        : load * r * 0.018 * voice.sc
      nodes.gearGain.gain.setTargetAtTime(mix * gAmt * (live ? 1 : 0.45), t, 0.045)
    } else {
      nodes.gearGain.gain.setTargetAtTime(0, t, 0.08)
    }

    // 3. NOS pressurized jet whoosh
    nodes.nosFilter.frequency.setTargetAtTime(1100 + r * 2200, t, 0.04)
    nodes.nosGain.gain.setTargetAtTime(live ? mix * (p.boost || 0) * 0.088 : 0, t, 0.05)

    // 4. High-speed wind rush (>120 km/h)
    const windAmt = live ? clamp((speed * 3.6 - 115) / 180, 0, 1) : 0
    nodes.windFilter.frequency.setTargetAtTime(320 + windAmt * 950, t, 0.08)
    nodes.windGain.gain.setTargetAtTime(windAmt * windAmt * 0.045 * mix, t, 0.09)

    // 5. Blow-off valve / turbo flutter on shift or throttle lift
    nodes.bovFilter.frequency.setTargetAtTime(920 + r * 2100, t, 0.03)
    if ((upshift || (prevLoad > 0.58 && load <= 0.45)) && boostStage && r > 0.34) {
      nodes.bovGain.gain.cancelScheduledValues(t)
      nodes.bovGain.gain.setValueAtTime(0.038 * boostStage * mix, t)
      nodes.bovGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.24)
      if (voice.flutter > 0.3) triggerFlutter(ctx, out, mix, boostStage, voice.flutter)
    }

    // 6. Exhaust backfire pops on upshift, downshift, or high-RPM decel
    if (upshift || downshift || (prevLoad > 0.65 && load < 0.15 && r > 0.62)) {
      triggerPop(ctx, out, mix, voice.crackle || 0.8)
    }

    prevGear = curGear
    prevLoad = load
  }
})()
