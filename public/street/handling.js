// NFS: Most Wanted / Underground 2 inspired arcade-sim driving physics, drift control & Speedbreaker.
// Units: metres, seconds, radians. Works seamlessly on desktop keyboard and mobile touch!
;(() => {
  const clamp = (v, l = 0, h = 1) => Math.min(h, Math.max(l, v))
  const mix = (a, b, t) => a + (b - a) * t
  const damp = (a, b, rate, dt) => mix(a, b, 1 - Math.exp(-rate * dt))

  Street.timeScale = 1
  Street.speedbreaker = { active: false, charge: 1 }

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
    const canUse = req && speed > 7 && sb.charge > 0.04
    sb.active = !!canUse
    if (sb.active) {
      sb.charge = Math.max(0, sb.charge - dt * 0.24)
      if (sb.charge <= 0.01) sb.active = false
    } else {
      sb.charge = Math.min(1, sb.charge + dt * (0.065 + 0.06 * clamp(speed / 55)))
    }
    const targetScale = sb.active ? 0.38 : 1.0
    Street.timeScale = damp(Street.timeScale, targetScale, sb.active ? 14 : 9, dt)
    return sb.active
  }

  Street.power = (car, dt, v, gas, brake, hand, request, canDrive) => {
    const spec = car.sp,
      profile = spec.body,
      tuning = spec.setup,
      stage = tuning.nitro
    const velocity = Math.abs(v),
      kmh = velocity * 3.6
    if (car.throttle === undefined) Street.resetDrive(car)

    const prevThrottle = car.throttle
    const pull = gas && canDrive && v > -0.35 && !brake
    car.throttle = damp(car.throttle, pull ? 1 : 0, pull ? 24 : 30, dt)
    car.charge ??= 1

    // NOS boost: punchy NFS surge with drift & high-speed recharge
    const unlocked = stage && pull && v > 1.2 && !hand && !car.air
    car.boosting = !!(request && unlocked && !car.empty && car.charge > 0)
    car.boost = damp(car.boost, car.boosting ? 1 : 0, car.boosting ? 18 : 11, dt)
    if (car.boosting) {
      car.charge = Math.max(0, car.charge - dt / (2.5 + stage * 0.95))
      car.cooldown = 0.88
      if (!car.charge) car.empty = true
    } else if ((car.cooldown = (car.cooldown || 0) - dt) < 0 && v > 3.5 && !car.air) {
      car.charge = Math.min(
        1,
        car.charge + dt * (0.036 + 0.056 * clamp(v / 44) + 0.14 * (car.drift || 0)),
      )
      if (car.charge > 0.1) car.empty = false
    }

    // Crisp multi-gear transmission with upshift/downshift & exhaust backfires
    const gears = profile.ratios,
      top = spec.max * (1 + 0.155 * car.boost)
    let gear = typeof car.gear === 'number' ? car.gear : 1
    car.shiftTime = Math.max(0, car.shiftTime - dt)
    if (!car.shiftTime && v > 0) {
      if (gear < gears.length && kmh > gears[gear - 1] * spec.max * 0.968) {
        gear++
        car.shiftTime = 0.092
        if (car.throttle > 0.65) car.backfire = 0.95
      } else if (gear > 1 && kmh < gears[gear - 2] * spec.max * 0.805) {
        gear--
        car.shiftTime = 0.072
        if (kmh > 55) car.backfire = 0.7
      }
    }
    // Lift-off exhaust crackle at high RPM
    if (prevThrottle > 0.72 && car.throttle < 0.32 && (car.rpm || 0) > 0.68) {
      car.backfire = Math.max(car.backfire || 0, 0.82)
    }

    car.gear = v < -0.45 ? 'R' : gear
    const rev = clamp(kmh / (gears[gear - 1] * spec.max)),
      spin = car.throttle * (0.24 + clamp((car.slip || 0) * 0.015, 0, 0.12))
    const rpm = clamp(0.135 + 0.835 * rev + spin * (1 - rev) ** 3.6 + car.boost * 0.045, 0.13, 0.996)
    car.rpm = damp(car.rpm, rpm, car.shiftTime ? 26 : 14, dt)

    const x = clamp(car.rpm * 3, 0, 2.999),
      k = Math.floor(x)
    const torque = mix(profile.curve[k], profile.curve[k + 1], x - k)
    const turbo = spec.kind.includes('Turbo') || spec.kind.includes('Supercharged') || tuning.turbo > 0
    car.pressure = damp(
      car.pressure,
      turbo ? clamp((rpm - 0.18) * 2.05) * car.throttle : 0,
      pull ? 6.2 : 9.5,
      dt,
    )

    // Strong low-end launch feel + crisp mid-range pull + NOS surge
    const launchBoost = v < 14 ? 1 + 0.18 * (1 - v / 14) : 1
    const shift = car.shiftTime ? 0.66 : 1
    const force = spec.acc * torque * launchBoost * (turbo ? 0.92 + 0.15 * car.pressure : 1) * shift
    const thrust =
      (force * (0.34 + 0.66 * car.throttle) + car.boost * (5.6 + stage * 2.05)) *
      clamp(1.14 - (kmh / top) * 0.22, 0.80, 1.14)
    return { thrust, top: top / 3.6 }
  }

  Street.input = (p, dt, v, turn, sideways, hand, mu) => {
    const speed = Math.abs(v),
      spec = p.sp
    const sbActive = Street.speedbreaker.active
    const angle = v > 3.5 ? Math.atan2(sideways, v) : 0
    const slip = clamp((Math.abs(angle) - 0.05) / 0.24)
    const reversing = p.steerInput * turn < 0
    // Snappy NFS turn-in response with instant counter-steer
    p.steerInput = damp(p.steerInput, turn, reversing ? 28 : turn ? 16.5 : 22, dt)
    p.brakePull = damp(p.brakePull, hand ? 1 : 0, hand ? 20 : 7.5, dt)

    const drift =
      clamp((speed - 5.5) / 8.5) *
      clamp((hand ? 1.15 : 0) * Math.abs(p.steerInput) * 1.85 + slip * 0.56)
    p.drift = damp(p.drift, drift, drift > p.drift ? 10.5 : 4.2, dt)

    // Speed-sensitive steering: agile in city corners, rock-steady at 280+ km/h
    const speedFactor = sbActive ? 0.52 : 1.0
    const yawLimit = spec.steer / (1 + 0.024 * speed * speedFactor + 0.0038 * speed * speed * speedFactor)
    const demand = p.steerInput * yawLimit * spec.body.bite * (1 + 0.68 * p.drift) * (sbActive ? 1.38 : 1)
    const catchAngle = angle * (0.40 + 0.68 * slip) * (hand ? 0.54 : 1)
    const target = clamp(demand + catchAngle, -spec.steer * 1.08, spec.steer * 1.08)
    p.st = damp(p.st, target, turn ? 20 : 26, dt)
    return { slip, angle }
  }

  Street.catchSlide = (p, dt, v, side, omega, desired, X, hand) => {
    if (v < 3.5) return [side, omega]
    const sbBoost = Street.speedbreaker.active ? 1.75 : 1.0
    const excess = clamp((Math.abs(Math.atan2(side, v)) - 0.07) / 0.23)
    const turnLimit = Math.min(2.35, (X * sbBoost) / Math.max(4, v))
    const strength = ((1 + p.sp.setup.tires * 0.085) / p.sp.body.slide) * sbBoost
    const target = clamp(desired, -turnLimit, turnLimit)
    const grip = (hand ? 0.44 : 1) * (1 - 0.56 * p.drift)
    const follow = (3.1 + excess * 8.6) * strength * grip
    omega = damp(omega, target, follow, dt)
    // Smooth lateral slip bleed preserves forward corner-exit momentum (classic NFS feel)
    side *= Math.exp(-dt * (0.95 + excess * 5.2) * strength * grip)
    const safe = turnLimit * (1.2 + 0.88 * p.drift)
    return [side, clamp(omega, -safe, safe)]
  }
})()
