// Complete 19-Car Blacklist Perfection Upgrade:
// 1. Full Watertight Visible Exterior 3D Cabin (Recaro sport buckets + bolsters + headrests + dashboard + steering wheel
//    + center console + rear bench/parcel shelf + dark headliner) so ZERO cars (especially VW Golf GTI, DB9, 911, SLR)
//    EVER look hollow or see-through from outside!
// 2. Bespoke Sculpted 3D NFS: Most Wanted Rear Spoilers & Aero Details for EVERY car lacking a GLB wing:
//    - Razor's Ford Mustang GT (#1): Wide twin-post carbon GT rear wing + 3-bar ruby LED taillights!
//    - Sonny's VW Golf GTI (#15): Roof-edge GTI hatchback aero wing + lower rear diffuser + ruby LED taillights!
//    - Vic's Toyota Supra RZ (#13): Signature curved high-arch Supra RZ wing + dark rear diffuser!
//    - Taz's Lexus IS 300 (#14): Twin-post black/carbon GT rear wing + crimson Lexus tail lenses!
//    - Ronnie's Aston Martin DB9 (#3): Sleek Aston DBR9 carbon GT wing + sculpted grille + ruby LED tail blades!
//    - Porsche 911 Carrera S (p997): Signature Porsche GT3 twin-strut carbon rear wing + crimson LED tail bar!
//    - Bull's Mercedes-Benz SLR McLaren (#2): Active Carbon Airbrake Rear Spoiler (pitches UP automatically under braking!)
//    - Ming's Lamborghini Gallardo (#6): Crisp white Xenon front headlight projector lenses!
// 3. Responds live to Garage Tuning «Спойлер» (wing: 0 = stock/clean, 1 = carbon lip, 2 = full Blacklist GT Wing)!
;(() => {
  const { sin, cos, abs, max, min, PI } = Math

  const CARS_MISSING_GLB_WING = new Set(['mustang', 'gti', 'a80', 'is300', 'db9', 'p997', 'slr'])
  const CARS_NEED_FULL_EXT_CABIN = new Set(['gti', 'db9', 'p997', 'slr', 'gallardo', 'is300', 'mustang', 'c209', 'a80'])

  function mkMat(T, color, roughness = 0.45, metalness = 0.15, extra = {}) {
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

  // ===== 1. FULL VISIBLE EXTERIOR 3D CABIN INTERIOR =====
  function buildExteriorCabin(T, spec) {
    const g = new T.Group()
    g.name = 'extCabinFull'
    const id = spec.id
    const H = spec.h || 1.32
    const W = spec.body?.W || 1.84
    const isHatch = id === 'gti'
    const isSedan = id === 'is300' || id === 'evo' || id === 'c209' || id === 'se3p'
    const isLowExotic = id === 'gallardo' || id === 'viper' || id === 'corvette' || id === 'slr' || id === 'p997' || id === 'db9'

    // Per-car authentic interior upholstery colors (matching cockpit.js!)
    const seatHex =
      id === 'slr' || id === 'se3p' ? 0x6e181e
        : id === 'gti' ? 0x1b1d22
          : id === 'db9' ? 0x3b2a1e
            : 0x181b21
    const bolsterAccent =
      id === 'gti' || id === 'evo' || id === 'corvette' ? 0xb81c22
        : id === 'slr' ? 0x821e24
          : id === 'db9' ? 0x5c3c24
            : 0x242830

    const darkTub = mkMat(T, 0x0e1015, 0.92, 0.04)
    const dashMat = mkMat(T, 0x171a20, 0.78, 0.08)
    const seatMat = mkMat(T, seatHex, 0.80, 0.05)
    const accentMat = mkMat(T, bolsterAccent, 0.74, 0.08)
    const aluMat = mkMat(T, 0xb8c0ca, 0.25, 0.84)
    const roofMat = mkMat(T, 0x12141a, 0.94, 0.02)

    const cabW = min(W * 0.74, 1.36)
    const floorY = 0.28
    const dashY = min(H * 0.64, isHatch ? 0.94 : 0.82)
    const roofY = H * 0.89

    // Sealed floorpan + firewall + center transmission tunnel (eliminates ANY light leak through car!)
    box(T, g, darkTub, -0.10, floorY, 0, isHatch ? 1.88 : 1.72, 0.06, cabW)
    box(T, g, darkTub, 0.72, floorY + 0.28, 0, 0.08, 0.56, cabW) // front firewall
    box(T, g, dashMat, 0.02, floorY + 0.16, 0, 1.48, 0.28, 0.26) // center transmission tunnel

    // Full sculpted dashboard cowl + instrument cluster binnacle + center screen
    const dashX = isHatch ? 0.58 : isLowExotic ? 0.42 : 0.52
    box(T, g, dashMat, dashX, dashY - 0.08, 0, 0.46, 0.24, cabW * 0.98)
    box(T, g, dashMat, dashX - 0.06, dashY + 0.06, -0.34, 0.24, 0.12, 0.40) // driver gauge hood
    box(T, g, aluMat, dashX - 0.16, dashY - 0.10, 0, 0.08, 0.22, 0.20)     // center console trim

    // 3D Steering wheel + column visible straight through front & side windows!
    const wheelGroup = new T.Group()
    wheelGroup.position.set(dashX - 0.26, dashY + 0.01, -0.34)
    wheelGroup.rotation.z = -0.32
    const rim = new T.Mesh(new T.TorusGeometry(0.165, 0.022, 10, 22), dashMat)
    rim.rotation.y = PI / 2
    rim.layers.enable(1)
    wheelGroup.add(rim)
    box(T, wheelGroup, accentMat, 0, 0.16, 0, 0.024, 0.032, 0.042) // top 12-o'clock racing stripe!
    box(T, wheelGroup, aluMat, 0, 0, 0, 0.025, 0.045, 0.30)       // horizontal spokes
    cyl(T, wheelGroup, dashMat, 0.07, 0, 0, 0.045, 0.052, 0.16, 'x', 12) // steering hub/column
    g.add(wheelGroup)

    // Gear shifter stalk
    cyl(T, g, aluMat, dashX - 0.32, floorY + 0.36, 0, 0.016, 0.018, 0.18, 'y', 10)
    const knob = new T.Mesh(new T.SphereGeometry(0.032, 12, 10), accentMat)
    knob.position.set(dashX - 0.32, floorY + 0.46, 0)
    knob.layers.enable(1)
    g.add(knob)

    // Sculpted Driver & Passenger Sport Bucket Seats with high bolsters & visible headrests!
    const seatX = isHatch ? -0.14 : isLowExotic ? -0.26 : -0.20
    const seatH = clampVal(H * 0.50, 0.56, 0.72)
    for (const sz of [-0.34, 0.34]) {
      const seat = new T.Group()
      seat.position.set(seatX, floorY + 0.08, sz)
      // Bottom cushion + side thigh bolsters
      box(T, seat, seatMat, 0.14, 0.07, 0, 0.46, 0.12, 0.42)
      for (const b of [-0.21, 0.21]) box(T, seat, accentMat, 0.14, 0.12, b, 0.44, 0.11, 0.07)
      // Angled backrest + tall sculpted side bolsters + headrest (reaches cleanly into window line!)
      const back = new T.Group()
      back.position.set(-0.08, 0.12, 0)
      back.rotation.z = 0.20 // lean slightly backward (-X)
      box(T, back, seatMat, 0, seatH * 0.46, 0, 0.11, seatH * 0.88, 0.38)
      for (const b of [-0.20, 0.20]) box(T, back, accentMat, 0.03, seatH * 0.44, b, 0.14, seatH * 0.76, 0.075)
      // Headrest pad + twin chrome headrest posts (SUPER visible through rear/side glass!)
      for (const pz of [-0.07, 0.07]) cyl(T, back, aluMat, 0, seatH * 0.92, pz, 0.011, 0.011, 0.10, 'y', 8)
      box(T, back, id === 'gti' ? accentMat : seatMat, 0.01, seatH + 0.08, 0, 0.10, 0.20, 0.24)
      seat.add(back)
      g.add(seat)
    }

    // Rear Bench Seat & Parcel Shelf (for Hatchbacks & 4-seaters like VW Golf GTI, IS300, CLK500, Evo!)
    if (isHatch || isSedan || id === 'mustang' || id === 'p997' || id === 'db9') {
      const rearX = isHatch ? -0.96 : -0.84
      box(T, g, seatMat, rearX + 0.18, floorY + 0.14, 0, 0.44, 0.16, cabW * 0.92)
      box(T, g, seatMat, rearX - 0.04, floorY + 0.42, 0, 0.14, seatH * 0.78, cabW * 0.90, 0, 0, 0.18)
      // Twin rear headrests + dark parcel shelf blocking empty see-through trunk gap!
      for (const hz of [-0.36, 0.36]) {
        box(T, g, accentMat, rearX - 0.08, floorY + 0.42 + seatH * 0.45, hz, 0.09, 0.16, 0.22)
      }
      box(T, g, darkTub, rearX - 0.32, dashY - 0.06, 0, 0.52, 0.06, cabW * 0.94) // rear parcel shelf
      box(T, g, darkTub, rearX - 0.52, floorY + 0.28, 0, 0.08, 0.58, cabW * 0.94) // rear bulkhead
    } else {
      // 2-seater coupe rear firewall bulkhead
      box(T, g, darkTub, -0.78, floorY + 0.30, 0, 0.08, 0.62, cabW * 0.92)
    }

    // Dark inner side door cards & inner roof headliner (prevents bright underside sky bleed!)
    for (const s of [-1, 1]) {
      box(T, g, darkTub, -0.10, floorY + 0.26, s * (cabW * 0.52), isHatch ? 1.72 : 1.50, 0.48, 0.06)
      box(T, g, darkTub, -0.35, (floorY + roofY) * 0.55, s * (cabW * 0.46), 0.10, roofY - floorY - 0.2, 0.06) // B-pillar
    }
    box(T, g, roofMat, -0.32, roofY, 0, isHatch ? 1.38 : 1.05, 0.04, cabW * 0.72)

    // Roll-bar hoop for hardcore track Blacklist icons (M3 GTR, 911 GT3, DB9, Mustang!)
    if (id === 'p997' || id === 'mustang' || id === 'db9') {
      const hoopX = -0.62
      for (const s of [-1, 1]) cyl(T, g, aluMat, hoopX, (floorY + roofY) * 0.52, s * (cabW * 0.38), 0.022, 0.022, roofY - floorY - 0.18, 'y', 10)
      cyl(T, g, aluMat, hoopX, roofY - 0.12, 0, 0.022, 0.022, cabW * 0.76, 'z', 10)
    }

    return g
  }

  function clampVal(v, lo, hi) { return max(lo, min(hi, v)) }

  // ===== 2. BESPOKE 3D SCULPTED NFS: MOST WANTED SPOILERS & OPTICS FIXES =====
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
    const rubyGlow = mkMat(T, 0xd81818, 0.14, 0.18, { emissive: new T.Color(0xc81212), emissiveIntensity: 1.65 })
    const xenonGlow = mkMat(T, 0xedf6ff, 0.08, 0.12, { emissive: new T.Color(0xd8ecff), emissiveIntensity: 2.2 })

    const wingGroup = new T.Group()
    wingGroup.name = 'gtWing'
    const lipGroup = new T.Group()
    lipGroup.name = 'lipWing'
    let activeBrakeWing = null

    const deckBack = spec.len[1] // negative X (rear bumper tip)
    const W = spec.body?.W || 1.84
    const deckY = (spec.body?.hood?.[0]?.[1] || 0.88) + 0.02

    // Helper: sculpted twin-post GT Carbon Wing (cambered airfoil + angled struts + contoured endplates!)
    const addGTWing = (target, wx, wy, span, height, chord = 0.24, matBlade = carbon, endCol = carbon) => {
      // Main cambered airfoil blade + upper Gurney flap
      box(T, target, matBlade, wx, wy + height, 0, chord, 0.028, span, 0, 0, 0.11)
      box(T, target, matBlade, wx - chord * 0.44, wy + height + 0.024, 0, 0.036, 0.024, span * 0.99, 0, 0, 0.22)
      // Twin aerodynamic swept upright pylons + deck base feet
      const strutZ = span * 0.30
      for (const s of [-1, 1]) {
        box(T, target, darkMetal, wx + 0.03, wy + height * 0.48, s * strutZ, 0.14, height + 0.04, 0.026, 0, 0, -0.18)
        box(T, target, darkMetal, wx + 0.06, wy + 0.01, s * strutZ, 0.18, 0.024, 0.068)
        // Contoured endplates with angled lower sweep
        box(T, target, endCol, wx - 0.01, wy + height - 0.01, s * (span * 0.505), chord + 0.09, 0.15, 0.018, 0, 0, 0.06)
        box(T, target, endCol, wx + 0.04, wy + height - 0.06, s * (span * 0.505), chord * 0.58, 0.08, 0.018, 0, 0, -0.12)
      }
    }

    // Helper: sleek carbon ducktail lip spoiler (for wing=1)
    const addLipWing = (target, wx, wy, span) => {
      box(T, target, carbon, wx, wy + 0.035, 0, 0.12, 0.038, span, 0, 0, 0.32)
    }

    // === PER-CAR AUTHENTIC BLACKLIST AERO + OPTICS FIXES ===
    if (id === 'mustang') {
      // #1 RAZOR FORD MUSTANG GT — Iconic Wide Twin-Post Black/Carbon GT Wing + Glowing 3-Bar Ruby Mustang Taillights!
      addGTWing(wingGroup, -2.14, 0.95, 1.66, 0.23, 0.26, carbon, bodyPaint)
      addLipWing(lipGroup, -2.18, 0.94, 1.56)
      // Crisp 3-bar Mustang S197 ruby LED tail lenses (fixes dark grey unlit taillights!)
      for (const side of [-1, 1]) {
        for (let bar = 0; bar < 3; bar++) {
          box(T, g, rubyGlow, -2.31, 0.72, side * (0.48 + bar * 0.115), 0.035, 0.135, 0.078)
        }
      }
    } else if (id === 'gti') {
      // #15 SONNY VW GOLF GTI Mk5 — Iconic Hatchback Top-of-Roof GTI Spoiler + Rear Carbon Diffuser + Glowing Ruby Taillights!
      const rx = -1.78, ry = 1.41
      // Sleek wrap-around GTI roof-edge aero wing with side winglets
      box(T, wingGroup, bodyPaint, rx, ry, 0, 0.26, 0.048, 1.38, 0, 0, 0.14)
      box(T, wingGroup, carbon, rx - 0.11, ry + 0.024, 0, 0.08, 0.032, 1.40, 0, 0, 0.24)
      for (const s of [-1, 1]) {
        box(T, wingGroup, carbon, rx - 0.02, ry - 0.08, s * 0.69, 0.22, 0.19, 0.028, 0, 0, 0.28)
      }
      box(T, lipGroup, carbon, rx + 0.03, ry - 0.01, 0, 0.16, 0.038, 1.32, 0, 0, 0.12)
      // Sporty lower rear carbon diffuser with vertical strakes
      box(T, g, carbon, -2.06, 0.22, 0, 0.14, 0.16, 1.24)
      for (const dz of [-0.36, -0.14, 0.14, 0.36]) box(T, g, darkMetal, -2.11, 0.21, dz, 0.08, 0.14, 0.022)
      // Crisp VW Golf Mk5 dual-ring ruby LED taillights
      for (const s of [-1, 1]) {
        box(T, g, rubyGlow, -2.06, 0.78, s * 0.59, 0.04, 0.11, 0.30)
      }
    } else if (id === 'a80') {
      // #13 VIC TOYOTA SUPRA RZ — Iconic High-Arch Sweeping Supra RZ Rear Wing!
      const sx = -2.02, sy = 0.89, span = 1.58
      box(T, wingGroup, bodyPaint, sx, sy + 0.25, 0, 0.22, 0.044, span, 0, 0, 0.08)
      box(T, wingGroup, carbon, sx - 0.09, sy + 0.27, 0, 0.06, 0.022, span * 0.96, 0, 0, 0.18)
      // Sweeping curved Supra arch side pylons blending smoothly into the rear quarter panels
      for (const s of [-1, 1]) {
        box(T, wingGroup, bodyPaint, sx + 0.04, sy + 0.12, s * (span * 0.48), 0.26, 0.26, 0.055, s * 0.14, 0, -0.18)
      }
      addLipWing(lipGroup, -2.08, 0.89, 1.52)
      // Clean dark carbon rear diffuser replacing washed-out lower trim
      box(T, g, carbon, -2.18, 0.22, 0, 0.16, 0.15, 1.18)
    } else if (id === 'is300') {
      // #14 TAZ LEXUS IS 300 — Aggressive Twin-Post Carbon GT Wing + Ruby Lexus Tail Lenses!
      addGTWing(wingGroup, -2.04, 0.94, 1.56, 0.24, 0.23, carbon, carbon)
      addLipWing(lipGroup, -2.08, 0.93, 1.44)
      for (const s of [-1, 1]) {
        cyl(T, g, rubyGlow, -2.20, 0.78, s * 0.56, 0.065, 0.065, 0.03, 'x', 14)
        cyl(T, g, rubyGlow, -2.20, 0.78, s * 0.69, 0.055, 0.055, 0.03, 'x', 14)
      }
    } else if (id === 'db9') {
      // #3 RONNIE ASTON MARTIN DB9 — Sleek DBR9 Carbon GT Wing + Sculpted Aston Grille + Crimson LED Tail Blades!
      addGTWing(wingGroup, -2.12, 0.91, 1.62, 0.20, 0.23, carbon, carbon)
      addLipWing(lipGroup, -2.16, 0.90, 1.50)
      // Sculpted dark mesh + chrome horizontal Aston Martin front grille slats
      box(T, g, darkMetal, 2.31, 0.42, 0, 0.05, 0.22, 0.88)
      for (let slat = -2; slat <= 2; slat++) {
        box(T, g, mkMat(T, 0xdce2ea, 0.12, 0.92), 2.33, 0.42 + slat * 0.042, 0, 0.02, 0.012, 0.82 - abs(slat) * 0.05)
      }
      // Crisp Aston Martin C-shaped ruby LED taillights
      for (const s of [-1, 1]) {
        box(T, g, rubyGlow, -2.30, 0.74, s * 0.62, 0.04, 0.10, 0.34)
      }
    } else if (id === 'p997') {
      // PORSCHE 911 CARRERA S / GT3 — Iconic Twin-Strut Porsche 911 GT3 Carbon Wing + Crimson Tail Bar!
      addGTWing(wingGroup, -2.02, 0.88, 1.56, 0.22, 0.24, carbon, bodyPaint)
      addLipWing(lipGroup, -2.06, 0.87, 1.44)
      for (const s of [-1, 1]) {
        box(T, g, rubyGlow, -2.19, 0.66, s * 0.58, 0.04, 0.11, 0.34)
      }
    } else if (id === 'slr') {
      // #2 BULL MERCEDES-BENZ SLR MCLAREN — Authentic Active Carbon Airbrake Spoiler (pitches up on braking!)
      const airbrakePivot = new T.Group()
      airbrakePivot.position.set(-2.06, 0.88, 0)
      box(T, airbrakePivot, carbon, -0.10, 0.02, 0, 0.24, 0.032, 1.38, 0, 0, 0.08)
      for (const s of [-1, 1]) box(T, airbrakePivot, darkMetal, -0.04, -0.03, s * 0.44, 0.12, 0.08, 0.03)
      wingGroup.add(airbrakePivot)
      activeBrakeWing = airbrakePivot
      addLipWing(lipGroup, -2.10, 0.88, 1.36)
    } else if (id === 'gallardo') {
      // #6 MING LAMBORGHINI GALLARDO — Flush recessed Xenon Projector Headlights!
      for (const s of [-1, 1]) {
        box(T, g, xenonGlow, 1.94, 0.50, s * 0.60, 0.05, 0.055, 0.19, 0, s * -0.24, -0.28)
      }
    } else if (!CARS_MISSING_GLB_WING.has(id)) {
      // Other cars already have built-in GLB spoilers, so keep wingGroup empty by default
    }

    g.add(wingGroup)
    g.add(lipGroup)

    // Store materials so applyCarTuning updates body-color wing parts seamlessly!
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

    // Remove previous upgrade if re-attaching
    if (car.upgrade) {
      root.remove(car.upgrade.cabin)
      root.remove(car.upgrade.aero.group)
      car.upgrade = null
    }

    // Attach Full Visible Exterior 3D Cabin inside car.model.root (automatically hidden in 1st-person mode!)
    const cabin = buildExteriorCabin(T, car.sp)
    root.add(cabin)

    // Attach Bespoke 3D Spoiler & Optics Upgrade inside car.model.root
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
      // wing=2 -> Full Blacklist GT Wing (default!); wing=1 -> Sleek Carbon Lip; wing=0 -> Clean/Stock
      aero.wingGroup.visible = wingLvl >= 2
      aero.lipGroup.visible = wingLvl === 1
    } else {
      aero.wingGroup.visible = false
      aero.lipGroup.visible = false
    }

    // Match body-colored wing endplates/blades to current paint color (or Blacklist livery base)
    if (aero.bodyPaint) {
      const hex =
        setup.vinyl === 3 && car.sp.id === 'mustang' ? 0x16181e
          : setup.vinyl === 3 && car.sp.id === 'gti' ? 0x1c46b8
            : setup.vinyl === 3 && car.sp.id === 'a80' ? 0x2a4088
              : setup.vinyl === 3 && car.sp.id === 'p997' ? 0x264838
                : (car.sp.color || 0x1e2430)
      aero.bodyPaint.color.setHex(hex)
    }
  }

  // Animate active aero (SLR McLaren Airbrake rises smoothly under braking!)
  Street.updateCarUpgrade = (car, p, dt) => {
    const up = car?.upgrade
    if (!up?.aero?.activeBrakeWing) return
    const braking = (p.v > 6 && (p.braking || (p.brakePull || 0) > 0.3 || window.__g?.keys?.KeyS || window.__g?.keys?.ArrowDown))
    const target = braking ? -0.58 : 0.0
    up.airbrakeAngle += (target - up.airbrakeAngle) * min(1, dt * 11)
    up.aero.activeBrakeWing.rotation.z = up.airbrakeAngle
  }
})()
