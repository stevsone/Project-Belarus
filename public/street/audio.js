// Authentic NFSMW + NFS Underground 1 & 2 Multi-Layer Realistic Engine Audio Synthesizer + Street Ambience:
// - 18 bespoke combustion acoustic models (real firing-order harmonic stack + cross-plane V8/V10 lope + dual resonant exhaust formants + warm tube waveshaper!)
// - BMW M3 GTR P60B40 flat-plane 8250 RPM V8 + unmistakable NFSMW straight-cut spur-gear dogbox whine!
// - Razor Mustang GT & Mercedes-Benz SLR McLaren deep V8 rumble + Kompressor/Whipple supercharger scream!
// - Nissan Skyline GT-R R34 (NFSU1/2): RB26DETT 8200 RPM inline-6 howl + high-pitch twin-turbo spool + 5-pulse "stututu" BOV flutter!
// - Nissan 350Z (NFSU2): Signature VQ35DE resonant hollow metallic trumpet/trombone exhaust formant!
// - Toyota Supra RZ 2JZ-GTE, Lancer Evo VIII 4G63T, RX-8 9400 RPM RENESIS Rotary, DB9 6.0 V12, Gallardo V10, Viper 8.3 V10, Porsche Flat-6!
// - Ignition start/crank sound ([I]) + realistic upshift/downshift crackle pops + Belarusian city & weather ambience!
;(() => {
  const clamp = (v, l = 0, h = 1) => Math.min(h, Math.max(l, v))

  const profile = (cyl, idle, red, bass, un, extra = {}) => ({
    cyl,
    idle,
    red,
    un,
    kn: extra.kn ?? 0.044,
    hs: extra.hs ?? 0.12,
    vol: extra.vol ?? 0.56,
    cut: extra.cut ?? [980, 4800],
    whine: extra.whine || 0,          // Straight-cut dogbox whine (M3 GTR)
    sc: extra.sc || 0,                // Supercharger Kompressor howl (Mustang, SLR)
    flutter: extra.flutter || 0,      // Twin-turbo compressor surge flutter (R34, Supra, Evo)
    crackle: extra.crackle || 0.78,   // Exhaust overrun pops & bangs
    grit: extra.grit ?? 0.72,         // Exhaust harmonic saturation
    lope: extra.lope || 0,            // Uneven cross-plane V8/V10 idle chop!
    formant1: extra.formant1 || 180,  // Deep chest muffler resonance (Hz)
    formant2: extra.formant2 || 620,  // Mid-range metallic exhaust bark (Hz)
    formantQ: extra.formantQ || 2.2,  // Exhaust resonator sharpness (high for VQ35DE trumpet & V10/V12 shriek!)
    h2: extra.h2 ?? 0.5,              // Sub-octave exhaust ratio
    h3: extra.h3 ?? 1.5,              // Signature odd/even harmonic multiplier
    h4: extra.h4 ?? 2.0,              // Upper induction scream multiplier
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
    // #0 HERO BMW M3 GTR E46 — P60B40 4.0L Flat-Plane V8 + Signature NFSMW Straight-Cut Spur-Gear Dogbox Whine!
    p60:      profile(8, 1080, 8250, 88, 0.12, { whine: 1.75, crackle: 1.32, vol: 0.68, grit: 0.96, lope: 0.12, formant1: 210, formant2: 880, formantQ: 2.8, h2: 0.5, h3: 1.50, h4: 2.00 }),
    // #1 RAZOR Ford Mustang GT — Deep Cross-Plane 4.6L Supercharged V8 Muscle Burble + Blower Scream!
    v8muscle: profile(8, 640,  6450, 48, 0.38, { sc: 1.38, crackle: 1.28, vol: 0.70, grit: 1.02, lope: 0.52, formant1: 122, formant2: 420, formantQ: 2.1, h2: 0.5, h3: 1.25, h4: 1.75 }),
    // #2 BULL Mercedes-Benz SLR McLaren — 5.4L AMG Kompressor V8 Side-Pipe Thunder!
    slrV8:    profile(8, 700,  7050, 52, 0.34, { sc: 1.62, crackle: 1.38, vol: 0.72, grit: 1.05, lope: 0.44, formant1: 130, formant2: 490, formantQ: 2.4, h2: 0.5, h3: 1.25, h4: 2.00 }),
    // #3 RONNIE Aston Martin DB9 — 6.0L V12 Aristocratic Metallic Wail!
    v12aston: profile(12, 820, 7650, 108, 0.10, { whine: 0.18, crackle: 1.02, vol: 0.64, grit: 0.80, formant1: 240, formant2: 1120, formantQ: 3.1, h2: 0.5, h3: 2.00, h4: 3.00 }),
    // #4 JV Dodge Viper SRT-10 — 8.3L Odd-Fire Side-Exit Brute V10!
    v10:      profile(10, 700, 6250, 54, 0.34, { crackle: 1.22, vol: 0.68, grit: 0.96, lope: 0.46, formant1: 138, formant2: 480, formantQ: 2.3, h2: 0.5, h3: 1.40, h4: 2.20 }),
    // #5 WEBSTER Chevrolet Corvette C6 — 6.0L LS2 Pushrod V8!
    v8ls:     profile(8, 680,  6600, 56, 0.32, { crackle: 1.08, vol: 0.64, grit: 0.90, lope: 0.42, formant1: 134, formant2: 455, formantQ: 2.0, h2: 0.5, h3: 1.25, h4: 1.75 }),
    // #6 MING Lamborghini Gallardo — 5.0L Even-Fire Screaming V10 Opera!
    v10lambo: profile(10, 960, 8550, 124, 0.08, { whine: 0.28, crackle: 1.22, vol: 0.66, grit: 0.88, formant1: 250, formant2: 1240, formantQ: 3.4, h2: 0.5, h3: 1.50, h4: 2.50 }),
    // #7 KAZE Mercedes-Benz CLK 500 — Deep German AMG 5.0L V8!
    amg:      profile(8, 690,  6550, 54, 0.32, { crackle: 1.02, vol: 0.64, grit: 0.90, lope: 0.36, formant1: 136, formant2: 465, formantQ: 2.1, h2: 0.5, h3: 1.25, h4: 2.00 }),
    // #9 EARL Mitsubishi Lancer Evo VIII — 4G63T Rally Turbo + Loud BOV Flutter + Anti-Lag Pops!
    fourG:    profile(4, 960,  7950, 102, 0.19, { flutter: 1.35, crackle: 1.34, vol: 0.64, grit: 0.86, formant1: 175, formant2: 760, formantQ: 2.5, h2: 0.5, h3: 1.50, h4: 2.00 }),
    // #10 BARON Porsche Cayman S / #4.5 911 — Metallic Flat-6 Boxer Howl!
    boxer:    profile(6, 860,  7650, 106, 0.20, { whine: 0.18, crackle: 0.96, vol: 0.64, grit: 0.78, lope: 0.16, formant1: 220, formant2: 960, formantQ: 3.0, h2: 0.5, h3: 1.50, h4: 2.50 }),
    boxerS:   profile(6, 900,  7550, 112, 0.18, { crackle: 0.94, vol: 0.62, grit: 0.76, lope: 0.15, formant1: 225, formant2: 990, formantQ: 3.0, h2: 0.5, h3: 1.50, h4: 2.50 }),
    // #11 BIG LOU Mitsubishi Eclipse GT — 3.8L MIVEC V6 Sport!
    mivec:    profile(6, 780,  6950, 88, 0.16, { crackle: 0.82, vol: 0.60, grit: 0.72, formant1: 175, formant2: 660, formantQ: 2.3, h2: 0.5, h3: 1.50, h4: 2.00 }),
    // #12 IZZY Mazda RX-8 — 1.3L 9400 RPM RENESIS Rotary High-Rev Scream!
    rotor:    profile(6, 1220, 9450, 178, 0.025, { crackle: 1.28, cut: [1200, 5800], vol: 0.62, grit: 0.82, wave: 'sawtooth', formant1: 310, formant2: 1420, formantQ: 3.6, h2: 0.5, h3: 2.00, h4: 3.00 }),
    // #13 VIC Toyota Supra RZ — 3.0L 2JZ-GTE Inline-6 + Big Turbo Spool + 5-Pulse Stututu Flutter!
    jz:       profile(6, 840,  7650, 74, 0.12, { flutter: 1.55, crackle: 1.22, vol: 0.66, grit: 0.86, formant1: 185, formant2: 780, formantQ: 2.7, h2: 0.5, h3: 1.50, h4: 2.00 }),
    // #14 TAZ Lexus IS 300 — 3.0L 2JZ-GE Smooth Inline-6!
    is6:      profile(6, 800,  6850, 78, 0.13, { crackle: 0.76, vol: 0.58, grit: 0.70, formant1: 170, formant2: 690, formantQ: 2.4, h2: 0.5, h3: 1.50, h4: 2.00 }),
    // #15 SONNY VW Golf GTI Mk5 — 2.0L TFSI Turbo + DSG Shift Burp!
    fsi:      profile(4, 860,  7000, 92, 0.14, { flutter: 0.92, crackle: 0.96, vol: 0.60, grit: 0.76, formant1: 165, formant2: 620, formantQ: 2.2, h2: 0.5, h3: 1.50, h4: 2.00 }),
    // NFSU1 EDDIE Nissan Skyline GT-R R34 — Iconic RB26DETT 8200 RPM Inline-6 + Twin-Turbo Surge Flutter!
    rb26:     profile(6, 900,  8250, 82, 0.11, { flutter: 1.65, whine: 0.30, crackle: 1.24, vol: 0.68, grit: 0.88, formant1: 195, formant2: 860, formantQ: 3.1, h2: 0.5, h3: 1.50, h4: 2.00 }),
    // NFSU2 RACHEL Nissan 350Z — Unmistakable VQ35DE Hollow Metallic Trumpet/Trombone V6 Rasp!
    vq35:     profile(6, 810,  7250, 94, 0.17, { crackle: 1.02, vol: 0.66, grit: 0.86, formant1: 235, formant2: 610, formantQ: 4.4, h2: 0.5, h3: 1.50, h4: 2.25 }),
  }

  let nodes = null,
    prevLoad = 0,
    prevGear = 1,
    prevEngOn = true,
    lastPopTime = 0

  function makeWarmDistortion(amount = 24) {
    const n = 512, curve = new Float32Array(n)
    for (let i = 0; i < n; i++) {
      const x = (i * 2) / n - 1
      // Asymmetric automotive exhaust clipping (generates rich even+odd combustion overtones!)
      const shaped = Math.tanh(x * (1.8 + amount * 0.08)) + 0.14 * Math.tanh((x + 0.2) * 3.0)
      curve[i] = clamp(shaped * 0.88, -1, 1)
    }
    return curve
  }

  function triggerIgnitionCrank(ctx, out, voice) {
    const t = ctx.currentTime
    // Authentic starter motor 3-pulse crank + V8/I6 catch bark!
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
      g.gain.setValueAtTime(0.16 * mix * intensity * Math.pow(0.76, i), start)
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

  Street.sound = (ctx, out, p, s, r, bench) => {
    const t = ctx.currentTime
    Street._audioCtx = ctx
    const voice = Street.voices[p.sp.eng] || Street.voices.p60

    if (!nodes) {
      const noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2.0, ctx.sampleRate)
      const d = noiseBuf.getChannelData(0)
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1

      // 1. 4-Oscillator Firing-Order Harmonic Bank + Cross-Plane V8 Lope + Warm Exhaust Shaper + Dual Formant Muffler!
      const combOsc1 = ctx.createOscillator() // primary firing order
      const combOsc2 = ctx.createOscillator() // deep sub-octave exhaust body
      const combOsc3 = ctx.createOscillator() // odd/even signature harmonic (V10/V12/VQ35/I6)
      const combOsc4 = ctx.createOscillator() // upper induction shriek
      const lopeOsc  = ctx.createOscillator() // V8/V10 cam-lope amplitude modulation!
      const lopeGain = ctx.createGain(); lopeGain.gain.value = 0

      combOsc1.type = 'sawtooth'
      combOsc2.type = 'triangle'
      combOsc3.type = 'sawtooth'
      combOsc4.type = 'sawtooth'
      lopeOsc.type  = 'sine'

      const combSubG = ctx.createGain(); combSubG.gain.value = 0.88
      const combMidG = ctx.createGain(); combMidG.gain.value = 0.44
      const combTopG = ctx.createGain(); combTopG.gain.value = 0.24

      const shaper = ctx.createWaveShaper()
      shaper.curve = makeWarmDistortion(22)
      shaper.oversample = '2x'

      // Dual resonant exhaust formants (low chest muffler thump + mid metallic exhaust pipe resonance)
      const form1 = ctx.createBiquadFilter(); form1.type = 'peaking'; form1.Q.value = 1.6; form1.gain.value = 6.5
      const form2 = ctx.createBiquadFilter(); form2.type = 'peaking'; form2.Q.value = 2.6; form2.gain.value = 5.5
      const combFilter = ctx.createBiquadFilter(); combFilter.type = 'lowpass'; combFilter.Q.value = 1.8
      const combGain = ctx.createGain(); combGain.gain.value = 0

      combOsc1.connect(shaper)
      combOsc2.connect(combSubG).connect(shaper)
      combOsc3.connect(combMidG).connect(shaper)
      combOsc4.connect(combTopG).connect(shaper)
      lopeOsc.connect(lopeGain).connect(combGain.gain)
      shaper.connect(form1).connect(form2).connect(combFilter).connect(combGain).connect(out)

      combOsc1.start(); combOsc2.start(); combOsc3.start(); combOsc4.start(); lopeOsc.start()

      // 2. High-Frequency Turbo Spool Whistle
      const turboOsc = ctx.createOscillator()
      turboOsc.type = 'sine'
      const turboGain = ctx.createGain(); turboGain.gain.value = 0
      turboOsc.connect(turboGain).connect(out)
      turboOsc.start()

      // 3. BMW M3 GTR Straight-Cut Dogbox Whine & Mustang/SLR Supercharger Kompressor Scream
      const gearOsc1 = ctx.createOscillator()
      const gearOsc2 = ctx.createOscillator()
      gearOsc1.type = 'triangle'
      gearOsc2.type = 'sawtooth'
      const gearFilter = ctx.createBiquadFilter(); gearFilter.type = 'bandpass'; gearFilter.Q.value = 4.6
      const gearGain = ctx.createGain(); gearGain.gain.value = 0
      gearOsc1.connect(gearFilter); gearOsc2.connect(gearFilter)
      gearFilter.connect(gearGain).connect(out)
      gearOsc1.start(); gearOsc2.start()

      // 4. Shared Filtered Noise: Intake Roar, BOV Whoosh, NOS Jet, Wind & Street Ambience
      const noise = ctx.createBufferSource()
      noise.buffer = noiseBuf
      noise.loop = true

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
        combOsc1, combOsc2, combOsc3, combOsc4, lopeOsc, lopeGain,
        form1, form2, combFilter, combGain,
        turboOsc, turboGain,
        gearOsc1, gearOsc2, gearFilter, gearGain,
        intakeFilter, intakeGain,
        bovFilter, bovGain, nosFilter, nosGain,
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
    const mix = onFoot ? 0.24 : s.view === 1 ? 0.68 : 1.0
    const curGear = typeof p.gear === 'number' ? p.gear : 1
    const upshift = live && !onFoot && curGear > prevGear
    const downshift = live && !onFoot && curGear < prevGear && speed > 14
    const pitchScale = Street.timeScale < 0.95 ? 0.62 + 0.38 * Street.timeScale : 1

    // 1. Multi-Cylinder Combustion + Dual Exhaust Formant Synthesis
    const rpmActual = voice.idle + (voice.red - voice.idle) * clamp((r - 0.12) / 0.88, 0, 1)
    const fireHz = clamp((rpmActual / 60) * (voice.cyl / 2) * pitchScale, 26, 980)
    nodes.combOsc1.type = voice.wave || 'sawtooth'
    nodes.combOsc1.frequency.setTargetAtTime(fireHz, t, 0.028)
    nodes.combOsc2.frequency.setTargetAtTime(fireHz * (voice.h2 || 0.5), t, 0.028)
    nodes.combOsc3.frequency.setTargetAtTime(fireHz * (voice.h3 || 1.5), t, 0.028)
    nodes.combOsc4.frequency.setTargetAtTime(fireHz * (voice.h4 || 2.0), t, 0.028)

    // Cross-plane V8 / V10 cam-lope rumble at idle & low RPM!
    const lopeDepth = (live || bench) && voice.lope ? voice.lope * (1 - r * 0.65) * 0.018 * mix : 0
    nodes.lopeOsc.frequency.setTargetAtTime(clamp((rpmActual / 60) * 0.5, 5, 32), t, 0.05)
    nodes.lopeGain.gain.setTargetAtTime(lopeDepth, t, 0.05)

    // Resonant exhaust muffler formants track load & RPM smoothly (giving 350Z VQ trumpet, R34 RB26 howl, M3 GTR rasp, Mustang bass!)
    const f1 = voice.formant1 * (0.85 + r * 0.45)
    const f2 = voice.formant2 * (0.78 + r * 0.85 + load * 0.25)
    nodes.form1.frequency.setTargetAtTime(f1, t, 0.05)
    nodes.form2.frequency.setTargetAtTime(f2, t, 0.05)
    nodes.form2.Q.setTargetAtTime(voice.formantQ || 2.4, t, 0.06)
    nodes.combFilter.frequency.setTargetAtTime(
      (260 + r * 1850 + load * 1450) * (s.view === 1 ? 0.56 : 1.0),
      t,
      0.04,
    )
    const combVol = (live || bench) ? mix * (0.068 + load * 0.095 + r * 0.058) * (voice.grit || 0.72) : 0
    nodes.combGain.gain.setTargetAtTime(combVol, t, 0.04)

    // Mechanical air-intake induction roar under throttle load
    nodes.intakeFilter.frequency.setTargetAtTime((360 + r * 1450) * pitchScale, t, 0.05)
    nodes.intakeGain.gain.setTargetAtTime((live || bench) ? mix * load * (0.014 + r * 0.028) : 0, t, 0.05)

    // 2. High-RPM Turbo Spool Whistle
    nodes.turboOsc.frequency.setTargetAtTime((520 + r * voice.red * 0.34) * pitchScale, t, 0.055)
    nodes.turboGain.gain.setTargetAtTime(
      (live || bench) ? mix * (0.002 + boostStage * 0.0046) * load * r * r : 0,
      t,
      0.05,
    )

    // 3. BMW M3 GTR Straight-Cut Dogbox Whine & Mustang/SLR Supercharger Kompressor Scream
    const whineStrength = voice.whine || voice.sc || 0
    if (whineStrength > 0.05 && (live || bench)) {
      const freq = voice.whine
        ? (640 + speed * 46 + r * 1020) * pitchScale
        : (880 + r * 3100) * pitchScale
      nodes.gearOsc1.frequency.setTargetAtTime(freq, t, 0.038)
      nodes.gearOsc2.frequency.setTargetAtTime(freq * 1.502, t, 0.038)
      nodes.gearFilter.frequency.setTargetAtTime(freq * 1.15, t, 0.045)
      const gAmt = voice.whine
        ? clamp(speed / 16, 0, 1) * (0.42 + 0.58 * load) * 0.042 * voice.whine
        : load * r * 0.034 * voice.sc
      nodes.gearGain.gain.setTargetAtTime(mix * gAmt * (live ? 1 : 0.60), t, 0.04)
    } else {
      nodes.gearGain.gain.setTargetAtTime(0, t, 0.08)
    }

    // 4. NOS Pressurized Jet Whoosh
    nodes.nosFilter.frequency.setTargetAtTime(1150 + r * 2350, t, 0.04)
    nodes.nosGain.gain.setTargetAtTime(live ? mix * (p.boost || 0) * 0.095 : 0, t, 0.05)

    // 5. High-Speed Aerodynamic Wind Rush
    const windAmt = live && !onFoot ? clamp((speed * 3.6 - 110) / 180, 0, 1) : 0
    nodes.windFilter.frequency.setTargetAtTime(320 + windAmt * 980, t, 0.08)
    nodes.windGain.gain.setTargetAtTime(windAmt * windAmt * 0.048 * mix, t, 0.09)

    // 6. Dynamic Belarusian City Street & Weather Ambience
    const wx = Street.weather?.state
    const blizzard = wx?.condition === 'blizzard' ? 1 : wx?.condition === 'storm' ? 0.85 : 0
    const ambLevel = s.mode === 'play' ? (onFoot ? 0.048 : 0.022) + blizzard * 0.055 : 0
    const gust = 0.78 + 0.22 * Math.sin(t * 0.65)
    nodes.ambFilter.frequency.setTargetAtTime(blizzard ? 520 + 260 * Math.sin(t * 0.9) : 260, t, 0.2)
    nodes.ambGain.gain.setTargetAtTime(ambLevel * gust, t, 0.18)

    // 7. Blow-Off Valve / Turbo Compressor Surge Flutter ("stututu" on Skyline R34, Supra, Evo!)
    nodes.bovFilter.frequency.setTargetAtTime(980 + r * 2200, t, 0.03)
    if ((upshift || (prevLoad > 0.56 && load <= 0.42)) && boostStage && r > 0.30) {
      nodes.bovGain.gain.cancelScheduledValues(t)
      nodes.bovGain.gain.setValueAtTime(0.044 * boostStage * mix, t)
      nodes.bovGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.25)
      if (voice.flutter > 0.3) triggerFlutter(ctx, out, mix, boostStage, voice.flutter)
    }

    // 8. Exhaust Backfire Pops & Crackle on Upshift, Downshift, or High-RPM Overrun
    if (upshift || downshift || (prevLoad > 0.62 && load < 0.15 && r > 0.58)) {
      triggerPop(ctx, out, mix, voice.crackle || 0.85)
    }

    // 9. Belarusian ДАІ Police Siren Synth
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
