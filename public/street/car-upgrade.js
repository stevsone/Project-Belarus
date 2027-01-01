// Blacklist Car Aero & Sculpted Interior Shell Upgrade (Phase 12 Clean Overhaul):
// - ZERO floating taillight / headlight boxes! All lights use each GLB's own native 3D headlight & taillight meshes!
// - NO blocky LEGO exterior interiors! Cars with native GLB interiors (DB11, 911 GT3, M3 GTR, Viper, Corvette, etc.)
//   stay 100% pure; only hollow-glass GLBs (Golf GTI, SLR, Mustang, Supra, IS300, Gallardo) get a smooth dark sculpted
//   contoured cabin shell (rounded bolsters, curved dash cowl, steering torus) behind sleek smoked glass!
// - Bespoke sculpted NFS: Most Wanted rear wings for cars lacking a native GLB spoiler (Mustang GT, Golf GTI roof wing,
//   Supra RZ high-arch wing, Lexus IS300 GT wing, SLR McLaren active braking airbrake!).
;(() => {
  const { abs, max, min, PI } = Math

  const CARS_MISSING_GLB_WING = new Set(['mustang', 'gti', 'a80', 'is300', 'slr'])
  const CARS_NEED_EXT_CABIN = new Set(['gti', 'slr', 'mustang', 'a80', 'is300', 'gallardo'])

  function mkMat(T, color, roughness = 0.62, metalness = 0.12, extra = {}) {
    const m = new T.MeshStandardMaterial({
      color,
      roughness,
      metalness,
      side: T.DoubleSide,
      ...extra,
    })
    if (window.__g?.scene?.environment) m.envMap = window.__g.scene.environment
    return m
  }

  function mkPhysCarbon(T) {
    const tex = Street.pbr?.carbon ? Street.pbr.carbon(T) : null
    const m = new T.MeshPhysicalMaterial({
      color: 0x1a1e24,
      roughness: 0.24,
      metalness: 0.35,
      clearcoat: 0.92,
      clearcoatRoughness: 0.08,
      side: T.DoubleSide,
    })
    if (tex?.map) m.map = tex.map
    if (window.__g?.scene?.environment) m.envMap = window.__g.scene.environment
    return m
  }

  function box(T, parent, mat, x, y, z, w, h, d, rx = 0, ry = 0, rz = 0) {
    const m = new T.Mesh(new T.BoxGeometry(w, h, d), mat)
    m.position.set(x, y, z)
    m.rotation.set(rx, ry, rz)
    m.layers.enable(1)
    m.frustumCulled = false
    parent.add(m)
    return m
  }

  function cyl(T, parent, mat, x, y, z, rt, rb, h, axis = 'y', seg = 16) {
    const m = new T.Mesh(new T.CylinderGeometry(rt, rb, h, seg), mat)
    m.position.set(x, y, z)
    if (axis === 'x') m.rotation.z = PI / 2
    else if (axis === 'z') m.rotation.x = PI / 2
    m.layers.enable(1)
    m.frustumCulled = false
    parent.add(m)
    return m
  }

  function clampVal(v, lo, hi) { return max(lo, min(hi, v)) }

  // ===== 1. SMOOTH SCULPTED DARK EXTERIOR CABIN (NO BLOCKY LEGO BOXES!) =====
  function buildExteriorCabin(T, spec) {
    const g = new T.Group()
    g.name = 'extCabinFull'
    const id = spec.id
    if (!CARS_NEED_EXT_CABIN.has(id)) return g

    const H = spec.h || 1.32
    const W = spec.body?.W || 1.84
    const isHatch = id === 'gti'
    const isLowExotic = id === 'gallardo' || id === 'slr'

    // Rich dark automotive tones (realistic sculpted silhouettes through smoked glass — NEVER garish LEGO colors!)
    const tubMat = mkMat(T, 0x0a0c10, 0.94, 0.03)
    const dashMat = mkMat(T, 0x13161c, 0.78, 0.08)
    const seatMat = mkMat(T, id === 'slr' ? 0x4a1216 : 0x14171d, 0.82, 0.04)
    const stitchTrim = mkMat(T, id === 'slr' ? 0x62181e : 0x1e222b, 0.74, 0.06)
    const darkAlu = mkMat(T, 0x5c6470, 0.34, 0.78)

    const cabW = min(W * 0.72, 1.30)
    const floorY = 0.28
    const dashY = min(H * 0.62, isHatch ? 0.90 : 0.78)
    const roofY = H * 0.88

    // Sealed dark floorpan + front firewall + curved transmission tunnel (zero sky bleed through underside!)
    box(T, g, tubMat, -0.10, floorY, 0, isHatch ? 1.82 : 1.66, 0.06, cabW)
    box(T, g, tubMat, 0.70, floorY + 0.26, 0, 0.08, 0.52, cabW)
    cyl(T, g, dashMat, -0.02, floorY + 0.14, 0, 0.14, 0.17, 1.44, 'x', 14)

    // Smooth curved dashboard cowl + instrument arch (NEVER scale local Y on Z-rotated cylinder!)
    const dashX = isHatch ? 0.54 : isLowExotic ? 0.40 : 0.50
    const cowl = cyl(T, g, dashMat, dashX, dashY - 0.06, 0, 0.12, 0.12, cabW * 0.90, 'z', 18)
    cowl.scale.set(1.45, 1.0, 0.72)
    const hoodArch = cyl(T, g, dashMat, dashX - 0.05, dashY + 0.01, -0.34, 0.075, 0.075, 0.32, 'z', 16)
    hoodArch.scale.set(1.20, 1.0, 0.70)

    // Smooth 3-spoke steering wheel
    const wheelGroup = new T.Group()
    wheelGroup.position.set(dashX - 0.24, dashY - 0.01, -0.34)
    wheelGroup.rotation.z = -0.32
    const rim = new T.Mesh(new T.TorusGeometry(0.155, 0.019, 12, 28), dashMat)
    rim.rotation.y = PI / 2; rim.layers.enable(1); wheelGroup.add(rim)
    cyl(T, wheelGroup, darkAlu, 0, 0, 0, 0.014, 0.014, 0.28, 'z', 10)
    cyl(T, wheelGroup, dashMat, 0.06, 0, 0, 0.042, 0.046, 0.14, 'x', 14)
    g.add(wheelGroup)

    // Smooth contoured Recaro bucket seats (strictly contained inside cabW — ZERO protrusion!)
    const seatX = isHatch ? -0.14 : isLowExotic ? -0.26 : -0.20
    const seatH = clampVal(H * 0.48, 0.54, 0.68)
    for (const sz of [-0.34, 0.34]) {
      const seat = new T.Group()
      seat.position.set(seatX, floorY + 0.08, sz)
      const cush = cyl(T, seat, seatMat, 0.12, 0.07, 0, 0.075, 0.075, 0.38, 'z', 14)
      cush.scale.set(2.4, 1.0, 0.75)
      for (const b of [-0.20, 0.20]) {
        cyl(T, seat, stitchTrim, 0.12, 0.10, b, 0.046, 0.050, 0.40, 'x', 12)
      }
      const back = new T.Group()
      back.position.set(-0.08, 0.12, 0)
      back.rotation.z = 0.22
      const shell = cyl(T, back, seatMat, 0, seatH * 0.46, 0, 0.062, 0.072, seatH * 0.88, 'y', 14)
      shell.scale.set(0.85, 1.0, 2.55)
      for (const b of [-0.19, 0.19]) {
        cyl(T, back, stitchTrim, 0.025, seatH * 0.44, b, 0.046, 0.054, seatH * 0.78, 'y', 12)
      }
      const hr = new T.Mesh(new T.SphereGeometry(0.105, 16, 12), seatMat)
      hr.position.set(0.0, seatH + 0.04, 0)
      hr.scale.set(0.55, 0.92, 1.06)
      hr.layers.enable(1); back.add(hr)
      seat.add(back)
      g.add(seat)
    }

    // Rear contoured bench & dark rear bulkhead (strictly contained inside cabW * 0.86!)
    if (isHatch || id === 'is300' || id === 'mustang') {
      const rearX = isHatch ? -0.94 : -0.84
      box(T, g, seatMat, rearX - 0.04, floorY + 0.38, 0, 0.14, seatH * 0.76, cabW * 0.86, 0, 0, 0.18)
      for (const hz of [-0.32, 0.32]) {
        const rhr = new T.Mesh(new T.SphereGeometry(0.085, 14, 10), seatMat)
        rhr.position.set(rearX - 0.07, floorY + 0.66, hz)
        rhr.scale.set(0.58, 0.80, 1.08); rhr.layers.enable(1); g.add(rhr)
      }
      box(T, g, tubMat, rearX - 0.30, dashY - 0.08, 0, 0.44, 0.05, cabW * 0.86)
      box(T, g, tubMat, rearX - 0.48, floorY + 0.26, 0, 0.08, 0.52, cabW * 0.86)
    } else {
      box(T, g, tubMat, -0.78, floorY + 0.30, 0, 0.08, 0.58, cabW * 0.86)
    }

    // Dark door sills & roof headliner blocking any underside sky bleed
    for (const s of [-1, 1]) {
      box(T, g, tubMat, -0.10, floorY + 0.24, s * (cabW * 0.51), isHatch ? 1.66 : 1.44, 0.44, 0.05)
    }
    box(T, g, tubMat, -0.30, roofY, 0, isHatch ? 1.32 : 1.02, 0.04, cabW * 0.70)
    return g
  }

  // ===== 2. BESPOKE 3D SCULPTED BLACKLIST SPOILERS (ZERO FLOATING LIGHT BRICKS!) =====
  function buildAeroPack(T, spec) {
    const g = new T.Group()
    g.name = 'carAeroPack'
    const id = spec.id
    const carbon = mkPhysCarbon(T)
    const bodyPaint = new T.MeshPhysicalMaterial({
      color: spec.color || 0x1e2430,
      roughness: 0.14,
      metalness: 0.36,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      side: T.DoubleSide,
    })
    if (window.__g?.scene?.environment) bodyPaint.envMap = window.__g.scene.environment
    const darkMetal = mkMat(T, 0x16191f, 0.38, 0.72)

    const wingGroup = new T.Group()
    wingGroup.name = 'gtWing'
    const lipGroup = new T.Group()
    lipGroup.name = 'lipWing'
    let activeBrakeWing = null

    const addGTWing = (target, wx, wy, span, height, chord = 0.24, matBlade = carbon, endCol = carbon) => {
      box(T, target, matBlade, wx, wy + height, 0, chord, 0.026, span, 0, 0, 0.10)
      box(T, target, matBlade, wx - chord * 0.44, wy + height + 0.022, 0, 0.034, 0.022, span * 0.99, 0, 0, 0.22)
      const strutZ = span * 0.30
      for (const s of [-1, 1]) {
        box(T, target, darkMetal, wx + 0.03, wy + height * 0.48, s * strutZ, 0.13, height + 0.03, 0.024, 0, 0, -0.16)
        box(T, target, darkMetal, wx + 0.06, wy + 0.01, s * strutZ, 0.16, 0.022, 0.062)
        box(T, target, endCol, wx - 0.01, wy + height - 0.01, s * (span * 0.505), chord + 0.08, 0.14, 0.016, 0, 0, 0.06)
        box(T, target, endCol, wx + 0.04, wy + height - 0.055, s * (span * 0.505), chord * 0.56, 0.075, 0.016, 0, 0, -0.12)
      }
    }

    const addLipWing = (target, wx, wy, span) => {
      box(T, target, carbon, wx, wy + 0.032, 0, 0.11, 0.034, span, 0, 0, 0.30)
    }

    if (id === 'mustang') {
      // #1 RAZOR FORD MUSTANG GT — Iconic Twin-Post Carbon GT Wing (native GLB taillights only — zero floating blocks!)
      addGTWing(wingGroup, -2.14, 0.95, 1.66, 0.23, 0.25, carbon, bodyPaint)
      addLipWing(lipGroup, -2.18, 0.94, 1.56)
    } else if (id === 'gti') {
      // #15 SONNY VW GOLF GTI Mk5 — Sleek Roof-Edge GTI Spoiler + Rear Carbon Diffuser (native GLB taillights only!)
      const rx = -1.78, ry = 1.41
      box(T, wingGroup, bodyPaint, rx, ry, 0, 0.25, 0.046, 1.36, 0, 0, 0.14)
      box(T, wingGroup, carbon, rx - 0.11, ry + 0.022, 0, 0.075, 0.030, 1.38, 0, 0, 0.24)
      for (const s of [-1, 1]) {
        box(T, wingGroup, carbon, rx - 0.02, ry - 0.075, s * 0.68, 0.20, 0.17, 0.026, 0, 0, 0.28)
      }
      box(T, lipGroup, carbon, rx + 0.03, ry - 0.01, 0, 0.15, 0.036, 1.30, 0, 0, 0.12)
      box(T, g, carbon, -2.04, 0.22, 0, 0.12, 0.14, 1.22)
      for (const dz of [-0.36, -0.14, 0.14, 0.36]) box(T, g, darkMetal, -2.08, 0.21, dz, 0.07, 0.12, 0.020)
    } else if (id === 'a80') {
      // #13 VIC TOYOTA SUPRA RZ — Signature Curved High-Arch Supra Wing
      const sx = -2.02, sy = 0.89, span = 1.58
      box(T, wingGroup, bodyPaint, sx, sy + 0.25, 0, 0.22, 0.042, span, 0, 0, 0.08)
      box(T, wingGroup, carbon, sx - 0.09, sy + 0.27, 0, 0.055, 0.020, span * 0.96, 0, 0, 0.18)
      for (const s of [-1, 1]) {
        box(T, wingGroup, bodyPaint, sx + 0.04, sy + 0.12, s * (span * 0.48), 0.25, 0.25, 0.052, s * 0.14, 0, -0.18)
      }
      addLipWing(lipGroup, -2.08, 0.89, 1.52)
      box(T, g, carbon, -2.16, 0.22, 0, 0.14, 0.14, 1.16)
    } else if (id === 'is300') {
      // #14 TAZ LEXUS IS 300 — Twin-Post Carbon GT Wing (native GLB taillights only!)
      addGTWing(wingGroup, -2.04, 0.94, 1.56, 0.24, 0.23, carbon, carbon)
      addLipWing(lipGroup, -2.08, 0.93, 1.44)
    } else if (id === 'slr') {
      // #2 BULL MERCEDES-BENZ SLR MCLAREN — Active Carbon Airbrake Spoiler (pitches up on braking!)
      const airbrakePivot = new T.Group()
      airbrakePivot.position.set(-1.98, 0.90, 0)
      box(T, airbrakePivot, carbon, -0.10, 0.015, 0, 0.24, 0.028, 1.32, 0, 0, 0.08)
      for (const s of [-1, 1]) box(T, airbrakePivot, darkMetal, -0.04, -0.028, s * 0.42, 0.10, 0.065, 0.028)
      wingGroup.add(airbrakePivot)
      activeBrakeWing = airbrakePivot
      addLipWing(lipGroup, -2.02, 0.90, 1.30)
    }

    g.add(wingGroup)
    g.add(lipGroup)

    return {
      group: g,
      wingGroup,
      lipGroup,
      bodyPaint,
      activeBrakeWing,
      hasCustomWing: CARS_MISSING_GLB_WING.has(id),
    }
  }

  Street.attachCarUpgrade = (car) => {
    const T = window.__g?.THREE
    if (!T || !car?.model?.root || !car?.sp || car.sp.id === 'tractor') return null
    const root = car.model.root

    if (car.upgrade) {
      root.remove(car.upgrade.cabin)
      root.remove(car.upgrade.aero.group)
      car.upgrade = null
    }

    const cabin = buildExteriorCabin(T, car.sp)
    root.add(cabin)

    const aero = buildAeroPack(T, car.sp)
    root.add(aero.group)

    car.upgrade = { cabin, aero, airbrakeAngle: 0 }
    Street.syncCarUpgrade(car)
    return car.upgrade
  }

  Street.syncCarUpgrade = (car) => {
    if (!car?.upgrade || !car?.sp) return
    const { aero } = car.upgrade
    const setup = car.sp.setup || {}
    const wingLvl = setup.wing ?? 2

    if (aero.hasCustomWing) {
      aero.wingGroup.visible = wingLvl >= 2
      aero.lipGroup.visible = wingLvl === 1
    } else {
      aero.wingGroup.visible = false
      aero.lipGroup.visible = false
    }

    if (aero.bodyPaint) {
      const hex =
        setup.vinyl === 3 && car.sp.id === 'mustang' ? 0x16181e
          : setup.vinyl === 3 && car.sp.id === 'gti' ? 0x1c46b8
            : setup.vinyl === 3 && car.sp.id === 'a80' ? 0x2a4088
              : (car.sp.color || 0x1e2430)
      aero.bodyPaint.color.setHex(hex)
    }
  }

  Street.updateCarUpgrade = (car, p, dt) => {
    const up = car?.upgrade
    if (!up?.aero?.activeBrakeWing) return
    const braking = (p.v > 6 && (p.braking || (p.brakePull || 0) > 0.3 || window.__g?.keys?.KeyS || window.__g?.keys?.ArrowDown))
    const target = braking ? -0.58 : 0.0
    up.airbrakeAngle += (target - up.airbrakeAngle) * min(1, dt * 11)
    up.aero.activeBrakeWing.rotation.z = up.airbrakeAngle
  }
})()
