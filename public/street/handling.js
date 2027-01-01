// Authentic NFS: Most Wanted (2005) Inspired Handling Physics + Full MW Performance Tuning Sliders
// & Speedbreaker Time-Dilation. Works cleanly on desktop keyboard and mobile touch!
// Note: nfsrevived.com is a compiled x86->WASM binary port (no readable JS physics source),
// so this engine cleanly implements the full MW physics model: torque curves, weight-transfer grip,
// rear-bias drift control, Speedbreaker yaw boost, turbo spool, and all 8 classic MW tuning sliders.
;(() => {
  const clamp = (v, l = 0, h = 1) => Math.min(h, Math.max(l, v))
  const mix = (a, b, t) => a + (b - a) * t
  const damp = (a, b, rate, dt) => mix(a, b, 1 - Math.exp(-rate * dt))

  Street.timeScale = 1
  Street.speedbreaker = { active: false, charge: 1 }

  // Authentic NFS: Most Wanted Performance Tuning Sliders (-5 .. +5) + Driver Assists
  const DEFAULT_TUNE = {
    steering: 1,     // -5 Slow/Stable .. +5 Razor Fast
    handling: 0,     // -5 Drift Loose .. +5 Track Grip
    brakes: 1,       // -5 Rear Bias (Drift) .. +5 Front Bias (Stop)
    rideHeight: -2,  // -5 Low Stance .. +5 High Soft
    aero: 1,         // -5 Low (Top Speed) .. +5 High (Corner Downforce)
    turbo: 1,        // -5 Low RPM Spool .. +5 High RPM Peak
    nitrous: 1,      // -5 Long Duration .. +5 Explosive Surge
    trans: 0,        // -5 Short Accel .. +5 Long Top Speed
    tcs: true,       // Traction Control Assist
    abs: true,       // Anti-Lock Braking Assist
  }
  let savedTune = {}
  try {
    savedTune = JSON.parse(localStorage.byMwTune1 || '{}')
  } catch {}
  Street.mwTune = { ...DEFAULT_TUNE, ...savedTune }
  globalThis.__mwTune = Street.mwTune

  Street.setMwTune = (key, val) => {
    if (key === 'tcs' || key === 'abs') Street.mwTune[key] = !!val
    else Street.mwTune[key] = clamp(Math.round(Number(val) || 0), -5, 5)
    try {
      localStorage.byMwTune1 = JSON.stringify(Street.mwTune)
    } catch {}
    // Re-apply ride height & brake tuning immediately to active car
    const api = window.__g
    if (api?.car?.sp) {
      Street.tune?.(api.car.sp)
      Street.applyCarTuning?.(api.car)
    }
  }
  Street.resetMwTune = () => {
    Object.assign(Street.mwTune, DEFAULT_TUNE)
    try { localStorage.byMwTune1 = JSON.stringify(Street.mwTune) } catch {}
  }

  Street.resetDrive = (car) => {
    Object.assign(car, {
      rpm: 0.14,
      gear: 1,
      shiftTime: 0,
      throttle: 0,
      pressure: 0,
      boost: 0,
      boosting: false,
      backfire: 0,
      st: 0,
      steerInput: 0,
      drift: 0,
      recover: 0,
      brakePull: 0,
      charge: 1,
      empty: false,
      cooldown: 0,
    })
    Street.timeScale = 1
    Street.speedbreaker.active = false
  }

  Street.updateSpeedbreaker = (dt, req, speed) => {
    const sb = Street.speedbreaker
    const canUse = req && speed > 6 && sb.charge > 0.04
    sb.active = !!canUse
    if (sb.active) {
      sb.charge = Math.max(0, sb.charge - dt * 0.22)
      if (sb.charge <= 0.01) sb.active = false
    } else {
      sb.charge = Math.min(1, sb.charge + dt * (0.07 + 0.065 * clamp(speed / 55)))
    }
    const targetScale = sb.active ? 0.36 : 1.0
    Street.timeScale = damp(Street.timeScale, targetScale, sb.active ? 15 : 9, dt)
    return sb.active
  }

  Street.power = (car, dt, v, gas, brake, hand, request, canDrive) => {
    const spec = car.sp,
      profile = spec.body,
      tuning = spec.setup,
      mw = Street.mwTune,
      stage = tuning.nitro
    const velocity = Math.abs(v),
      kmh = velocity * 3.6
    if (car.throttle === undefined) Street.resetDrive(car)

    const prevThrottle = car.throttle
    const pull = gas && canDrive && v > -0.35 && !brake
    car.throttle = damp(car.throttle, pull ? 1 : 0, pull ? 26 : 32, dt)
    car.charge ??= 1

    // MW Nitrous Slider: -5 = longer duration / +5 = explosive surge!
    const nosPowerMul = 1 + mw.nitrous * 0.075
    const nosDrainMul = 1 + mw.nitrous * 0.08
    const unlocked = stage && pull && v > 1.2 && !hand && !car.air
    car.boosting = !!(request && unlocked && !car.empty && car.charge > 0)
    car.boost = damp(car.boost, car.boosting ? 1 : 0, car.boosting ? 20 : 12, dt)
    if (car.boosting) {
      car.charge = Math.max(0, car.charge - (dt * nosDrainMul) / (2.7 + stage * 1.0))
      car.cooldown = 0.82
      if (!car.charge) car.empty = true
    } else if ((car.cooldown = (car.cooldown || 0) - dt) < 0 && v > 3.5 && !car.air) {
      car.charge = Math.min(1, car.charge + dt * (0.042 + 0.062 * clamp(v / 44) + 0.16 * (car.drift || 0)))
      if (car.charge > 0.1) car.empty = false
    }

    // MW Transmission & Aero Sliders: short acceleration vs top speed!
    const ratioMul = 1 + mw.trans * 0.026
    const aeroTopMul = 1 - mw.aero * 0.012
    const gears = profile.ratios
    const top = spec.max * ratioMul * aeroTopMul * (1 + 0.165 * car.boost * nosPowerMul)
    let gear = typeof car.gear === 'number' ? car.gear : 1
    car.shiftTime = Math.max(0, car.shiftTime - dt)
    if (!car.shiftTime && v > 0) {
      const upSpeed = gears[gear - 1] * spec.max * ratioMul * 0.968
      const downSpeed = gear > 1 ? gears[gear - 2] * spec.max * ratioMul * 0.805 : 0
      if (gear < gears.length && kmh > upSpeed) {
        gear++
        car.shiftTime = 0.085
        if (car.throttle > 0.6) car.backfire = 0.98
      } else if (gear > 1 && kmh < downSpeed) {
        gear--
        car.shiftTime = 0.068
        if (kmh > 48) car.backfire = 0.78
      }
    }
    // Signature MW lift-off exhaust crackle/backfire
    if (prevThrottle > 0.70 && car.throttle < 0.32 && (car.rpm || 0) > 0.62) {
      car.backfire = Math.max(car.backfire || 0, 0.90)
    }

    car.gear = v < -0.45 ? 'R' : gear
    const rev = clamp(kmh / (gears[gear - 1] * spec.max * ratioMul))
    const spin = car.throttle * (0.26 + clamp((car.slip || 0) * 0.016, 0, 0.14)) * (mw.tcs ? 0.78 : 1.15)
    const rpm = clamp(0.135 + 0.835 * rev + spin * (1 - rev) ** 3.4 + car.boost * 0.05, 0.13, 0.996)
    car.rpm = damp(car.rpm, rpm, car.shiftTime ? 28 : 15, dt)

    const x = clamp(car.rpm * 3, 0, 2.999),
      k = Math.floor(x)
    const torque = mix(profile.curve[k], profile.curve[k + 1], x - k)
    const turbo = spec.kind.includes('Turbo') || spec.kind.includes('Supercharged') || tuning.turbo > 0
    // MW Turbo Slider: -5 = instant low-RPM spool / +5 = huge high-RPM top-end!
    const spoolRpm = 0.16 + mw.turbo * 0.022
    const turboPeak = 0.16 + Math.max(0, mw.turbo) * 0.022
    car.pressure = damp(car.pressure, turbo ? clamp((rpm - spoolRpm) * 2.15) * car.throttle : 0, pull ? 6.8 : 10.5, dt)

    const accelBonus = 1 - mw.trans * 0.028
    const lowEndBoost = v < 15 ? (1 + 0.22 * (1 - v / 15)) * (1 + Math.max(0, -mw.turbo) * 0.025) : 1
    const shift = car.shiftTime ? 0.70 : 1
    const force = spec.acc * accelBonus * torque * lowEndBoost * (turbo ? 0.92 + turboPeak * car.pressure : 1) * shift
    const thrust = (force * (0.34 + 0.66 * car.throttle) + car.boost * (6.2 + stage * 2.25) * nosPowerMul) *
      clamp(1.16 - (kmh / top) * 0.22, 0.80, 1.16)
    return { thrust, top: top / 3.6 }
  }

  Street.input = (p, dt, v, turn, sideways, hand, mu) => {
    const analog = Number.isFinite(Street.analogSteer) ? Math.max(-1, Math.min(1, Street.analogSteer)) : 0
    if (Math.abs(analog) > 0.01 && Math.abs(turn) < 0.01) turn = analog
    const speed = Math.abs(v),
      spec = p.sp,
      mw = Street.mwTune
    const sbActive = Street.speedbreaker.active
    const angle = v > 3.5 ? Math.atan2(sideways, v) : 0
    const slip = clamp((Math.abs(angle) - 0.05) / 0.24)
    const reversing = p.steerInput * turn < 0
    const sensMul = 1 + mw.steering * 0.075
    p.steerInput = damp(p.steerInput, turn, (reversing ? 30 : turn ? 18.5 : 24) * sensMul, dt)
    p.brakePull = damp(p.brakePull, hand ? 1 : 0, hand ? 22 : 8.5, dt)

    // MW Handling & Brakes Bias affect drift initiation looseness!
    const driftBias = 1 - mw.handling * 0.065 - mw.brakes * 0.025
    const drift = clamp((speed - 5.0) / 8.0) * clamp((hand ? 1.25 : 0) * Math.abs(p.steerInput) * 1.9 * driftBias + slip * 0.58 * driftBias)
    p.drift = damp(p.drift, drift, drift > p.drift ? 11.5 : 4.6, dt)

    const aeroStab = 1 + mw.aero * 0.03
    const speedFactor = (sbActive ? 0.48 : 1.0) * aeroStab
    const yawLimit = (spec.steer * (1 + mw.steering * 0.04)) / (1 + 0.022 * speed * speedFactor + 0.0034 * speed * speed * speedFactor)
    const demand = p.steerInput * yawLimit * spec.body.bite * (1 + 0.72 * p.drift) * (sbActive ? 1.48 : 1)
    const catchAngle = angle * (mw.tcs ? 0.48 : 0.30) + angle * 0.68 * slip * (hand ? 0.50 : 1)
    const target = clamp(demand + catchAngle, -spec.steer * 1.12, spec.steer * 1.12)
    p.st = damp(p.st, target, turn ? 22 : 28, dt)
    return { slip, angle }
  }

  Street.catchSlide = (p, dt, v, side, omega, desired, X, hand) => {
    if (v < 3.5) return [side, omega]
    const mw = Street.mwTune
    const sbBoost = Street.speedbreaker.active ? 1.85 : 1.0
    const excess = clamp((Math.abs(Math.atan2(side, v)) - 0.07) / 0.22)
    const aeroGrip = 1 + (mw.aero * 0.028 + Math.max(0, -mw.rideHeight) * 0.015) * clamp(v / 32)
    const turnLimit = Math.min(2.45, (X * sbBoost * aeroGrip) / Math.max(3.8, v))
    const handleMul = 1 + mw.handling * 0.06
    const strength = ((1 + p.sp.setup.tires * 0.09) / p.sp.body.slide) * sbBoost * handleMul * (mw.tcs ? 1.08 : 0.90)
    const target = clamp(desired, -turnLimit, turnLimit)
    const grip = (hand ? 0.42 : 1) * (1 - 0.58 * p.drift)
    const follow = (3.4 + excess * 9.0) * strength * grip
    omega = damp(omega, target, follow, dt)
    // Preserve classic NFS: MW corner-exit speed while bleeding sideways slip smoothly
    side *= Math.exp(-dt * (1.0 + excess * 5.6) * strength * grip)
    const safe = turnLimit * (1.22 + 0.92 * p.drift)
    return [side, clamp(omega, -safe, safe)]
  }

  // Articulated 4-Corner Spring-Damper Suspension & Dynamic Weight Transfer
  // Inspired by marginsystems/caldera-run/src/sim/scoutSuspension.ts (spring/damper kinematics coupled to accel, braking, cornering & road speed!)
  Street.updateSuspension = (car, p, dt) => {
    if (!car?.body || !p || window.__g?.S?.mode !== 'play') return
    const dts = clamp(dt, 0.001, 0.05)
    const mw = Street.mwTune
    const stiff = 1 + Math.max(-0.35, -mw.rideHeight * 0.07 + mw.handling * 0.04)
    const prevV = p._prevV ?? p.v
    const accel = clamp((p.v - prevV) / dts, -28, 22)
    p._prevV = p.v

    // Target longitudinal pitch (nose squat on launch/NOS, crisp dive under braking) & lateral cornering roll
    const latG = clamp((p.v || 0) * (p.st || 0) * 0.16, -2.2, 2.2)
    const targetPitch = clamp((-accel * 0.0046 + (p.boost || 0) * 0.022) / stiff, -0.052, 0.048)
    const targetRoll = clamp((-latG * 0.026) / stiff, -0.068, 0.068)
    const bumpWave = Math.abs(p.v) > 2 && !p.air
      ? Math.sin((window.__g?.U?.uTime?.value || 0) * Math.min(34, 6 + Math.abs(p.v) * 0.65)) * 0.0045 * clamp(Math.abs(p.v) / 28)
      : 0

    // Damped second-order spring response (prevents wooden snap while giving heavy authentic mass!)
    p._sPitchV = (p._sPitchV || 0) + ((targetPitch - (p._sPitch || 0)) * 58 * stiff - (p._sPitchV || 0) * 11.5) * dts
    p._sPitch = clamp((p._sPitch || 0) + p._sPitchV * dts, -0.06, 0.06)
    p._sRollV = (p._sRollV || 0) + ((targetRoll - (p._sRoll || 0)) * 54 * stiff - (p._sRollV || 0) * 10.8) * dts
    p._sRoll = clamp((p._sRoll || 0) + p._sRollV * dts, -0.075, 0.075)

    // Blend smoothly on top of game.js base terrain slope rotation
    car.body.rotation.z += p._sPitch
    car.body.rotation.x += p._sRoll
    car.body.position.y += bumpWave

    // Subtle per-wheel vertical suspension articulation on GLB wheels (keeps tires planted on road during body roll/dive!)
    const whs = car.model?.wheels
    if (whs && whs.length === 4) {
      for (let i = 0; i < 4; i++) {
        const w = whs[i]
        if (w._baseY === undefined) w._baseY = w.h.position.y
        const frontSign = w.f ? 1 : -1
        const sideSign = w.z >= 0 ? 1 : -1
        const travel = clamp(frontSign * p._sPitch * 0.36 + sideSign * p._sRoll * 0.28 + bumpWave * 0.6, -0.042, 0.042)
        w.h.position.y = w._baseY - travel
      }
    }
  }
})()
