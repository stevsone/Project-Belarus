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

  function makeGtiTartanTex(T) {
    if (Street._gtiTartanTex) return Street._gtiTartanTex
    const c = document.createElement('canvas')
    c.width = c.height = 256
    const g = c.getContext('2d')
    g.fillStyle = '#1d2026'; g.fillRect(0, 0, 256, 256)
    // Classic VW Golf Mk5 GTI Interlagos grey/black/red/white tartan plaid!
    for (let i = 0; i < 256; i += 64) {
      g.fillStyle = 'rgba(72,78,88,0.52)'; g.fillRect(i, 0, 26, 256); g.fillRect(0, i, 256, 26)
      g.fillStyle = 'rgba(18,20,24,0.65)'; g.fillRect(i + 26, 0, 14, 256); g.fillRect(0, i + 26, 256, 14)
      g.fillStyle = '#c81c24'; g.fillRect(i + 44, 0, 5, 256); g.fillRect(0, i + 44, 256, 5)
      g.fillStyle = 'rgba(220,226,234,0.55)'; g.fillRect(i + 52, 0, 2, 256); g.fillRect(0, i + 52, 256, 2)
    }
    const tx = new T.CanvasTexture(c)
    tx.wrapS = tx.wrapT = T.RepeatWrapping
    tx.repeat.set(3, 3)
    return (Street._gtiTartanTex = tx)
  }

  // ===== 1. SMOOTH SCULPTED INTERIOR CABIN (STRICTLY CONTAINED INSIDE GLASS — ZERO WINDSHIELD PROTRUSION!) =====
  function buildExteriorCabin(T, spec) {
    const g = new T.Group()
    g.name = 'extCabinFull'
    const id = spec.id
    if (!CARS_NEED_EXT_CABIN.has(id)) return g

    const H = spec.h || 1.32
    const W = spec.body?.W || 1.84
    const isHatch = id === 'gti'
    const isLowExotic = id === 'gallardo' || id === 'slr'

    // Realistic automotive materials (SLR crimson leather, Golf GTI iconic Interlagos red tartan plaid!)
    const tubMat = mkMat(T, 0x0a0c10, 0.94, 0.03)
    const dashMat = mkMat(T, 0x161920, 0.76, 0.08)
    const seatMat = isHatch
      ? mkMat(T, 0xffffff, 0.84, 0.03, { map: makeGtiTartanTex(T) })
      : mkMat(T, id === 'slr' ? 0x62151b : 0x171a22, 0.80, 0.05)
    const stitchTrim = mkMat(T, id === 'slr' ? 0x7c1c24 : isHatch ? 0x1a1d24 : 0x222630, 0.74, 0.06)
    const darkAlu = mkMat(T, 0x6c7482, 0.32, 0.80)
    const redAccent = mkMat(T, 0xd41c24, 0.35, 0.25)

    const cabW = min(W * 0.68, 1.24)
    const floorY = 0.27
    // Strictly below windshield cowl slope on EVERY car (zero clipping out front glass!)
    const dashY = clampVal(H * 0.56, 0.66, isHatch ? 0.82 : 0.74)

    // Sealed dark floorpan + lower firewall + curved transmission tunnel (zero sky bleed through underside!)
    box(T, g, tubMat, -0.14, floorY, 0, isHatch ? 1.64 : 1.50, 0.05, cabW)
    box(T, g, tubMat, 0.58, floorY + 0.20, 0, 0.06, 0.40, cabW * 0.94)
    cyl(T, g, dashMat, -0.06, floorY + 0.13, 0, 0.13, 0.15, 1.32, 'x', 14)

    // Smooth curved dashboard cowl + instrument binnacle strictly behind windshield base
    const dashX = isHatch ? 0.46 : isLowExotic ? 0.30 : 0.42
    const cowl = cyl(T, g, dashMat, dashX, dashY - 0.05, 0, 0.105, 0.105, cabW * 0.88, 'z', 18)
    cowl.scale.set(1.30, 1.0, 0.68)
    const hoodArch = cyl(T, g, dashMat, dashX - 0.05, dashY + 0.01, -0.32, 0.065, 0.065, 0.30, 'z', 16)
    hoodArch.scale.set(1.15, 1.0, 0.68)
    // Center console stack + gear shifter knob
    box(T, g, dashMat, dashX - 0.12, floorY + 0.28, 0, 0.16, 0.30, 0.22, 0, 0, -0.18)
    if (isHatch) box(T, g, redAccent, dashX - 0.20, floorY + 0.40, 0, 0.02, 0.02, 0.18)
    cyl(T, g, darkAlu, dashX - 0.32, floorY + 0.24, 0, 0.012, 0.014, 0.14, 'y', 10)
    const knob = new T.Mesh(new T.SphereGeometry(0.026, 12, 10), isHatch ? redAccent : darkAlu)
    knob.position.set(dashX - 0.32, floorY + 0.32, 0); knob.layers.enable(1); g.add(knob)

    // Smooth 3-spoke steering wheel
    const wheelGroup = new T.Group()
    wheelGroup.position.set(dashX - 0.22, dashY - 0.01, -0.32)
    wheelGroup.rotation.z = -0.30
    const rim = new T.Mesh(new T.TorusGeometry(0.148, 0.018, 12, 28), dashMat)
    rim.rotation.y = PI / 2; rim.layers.enable(1); wheelGroup.add(rim)
    cyl(T, wheelGroup, darkAlu, 0, 0, 0, 0.014, 0.014, 0.26, 'z', 10)
    cyl(T, wheelGroup, dashMat, 0.05, 0, 0, 0.040, 0.044, 0.12, 'x', 14)
    if (isHatch) box(T, wheelGroup, redAccent, -0.01, -0.13, 0, 0.024, 0.026, 0.05)
    g.add(wheelGroup)

    // Smooth contoured Recaro / GTI Interlagos bucket seats (strictly contained inside cabW & below roofline!)
    const seatX = isHatch ? -0.18 : isLowExotic ? -0.28 : -0.22
    const seatH = clampVal(H * 0.44, 0.50, isHatch ? 0.62 : 0.58)
    for (const sz of [-0.31, 0.31]) {
      const seat = new T.Group()
      seat.position.set(seatX, floorY + 0.06, sz)
      const cush = cyl(T, seat, seatMat, 0.11, 0.065, 0, 0.070, 0.070, 0.36, 'z', 14)
      cush.scale.set(2.3, 1.0, 0.72)
      for (const b of [-0.185, 0.185]) {
        cyl(T, seat, stitchTrim, 0.11, 0.095, b, 0.044, 0.048, 0.38, 'x', 12)
      }
      const back = new T.Group()
      back.position.set(-0.08, 0.11, 0)
      back.rotation.z = 0.22
      const shell = cyl(T, back, seatMat, 0, seatH * 0.45, 0, 0.058, 0.068, seatH * 0.86, 'y', 14)
      shell.scale.set(0.84, 1.0, 2.45)
      for (const b of [-0.175, 0.175]) {
        cyl(T, back, stitchTrim, 0.022, seatH * 0.43, b, 0.044, 0.050, seatH * 0.76, 'y', 12)
      }
      const hr = new T.Mesh(new T.SphereGeometry(0.092, 16, 12), stitchTrim)
      hr.position.set(0.0, seatH + 0.03, 0)
      hr.scale.set(0.55, 0.86, 1.04)
      hr.layers.enable(1); back.add(hr)
      seat.add(back)
      g.add(seat)
    }

    // Rear contoured bench & dark rear bulkhead (strictly inside cabin shell!)
    if (isHatch || id === 'is300' || id === 'mustang') {
      const rearX = isHatch ? -0.92 : -0.82
      box(T, g, seatMat, rearX - 0.04, floorY + 0.34, 0, 0.13, seatH * 0.70, cabW * 0.84, 0, 0, 0.18)
      for (const hz of [-0.29, 0.29]) {
        const rhr = new T.Mesh(new T.SphereGeometry(0.078, 14, 10), stitchTrim)
        rhr.position.set(rearX - 0.06, floorY + 0.60, hz)
        rhr.scale.set(0.56, 0.76, 1.02); rhr.layers.enable(1); g.add(rhr)
      }
      box(T, g, tubMat, rearX - 0.26, dashY - 0.10, 0, 0.38, 0.045, cabW * 0.84)
      box(T, g, tubMat, rearX - 0.42, floorY + 0.22, 0, 0.06, 0.44, cabW * 0.84)
    } else {
      box(T, g, tubMat, -0.74, floorY + 0.26, 0, 0.06, 0.50, cabW * 0.84)
    }

    // Lower dark door sills ONLY (NO roof slab — prevents black rectangle ever poking out sloped windshields!)
    for (const s of [-1, 1]) {
      box(T, g, tubMat, -0.14, floorY + 0.20, s * (cabW * 0.49), isHatch ? 1.54 : 1.34, 0.36, 0.045)
    }
    return g
  }

  // Measure exact rear trunk deck height, rear edge & lower sill from actual GLB geometry (zero floating aero!)
  function measureGlbBounds(T, root, spec) {
    const L = spec.body?.L || 4.5
    const W = spec.body?.W || 1.86
    const H = spec.h || 1.32
    let maxX = L * 0.49, minX = -L * 0.49, halfW = W * 0.48, deckY = min(H * 0.72, 0.94), sillY = 0.165
    if (root) {
      let gx0 = Infinity, gx1 = -Infinity, gzMax = 0, gyMin = Infinity
      let deckBest = 0, deckCnt = 0
      const rearCut = -L * 0.34
      root.traverse((o) => {
        if (!o.isMesh || !o.geometry?.attributes?.position) return
        if (/spoiler|soiler|aleron|wing/i.test((o.material?.name || '') + ' ' + (o.name || ''))) return
        const pos = o.geometry.attributes.position
        const ox = o.position.x, oy = o.position.y, oz = o.position.z
        const step = max(1, Math.floor(pos.count / 1200))
        for (let i = 0; i < pos.count; i += step) {
          const x = pos.getX(i) + ox
          const y = pos.getY(i) + oy
          const z = abs(pos.getZ(i) + oz)
          if (x < gx0) gx0 = x
          if (x > gx1) gx1 = x
          if (z > gzMax) gzMax = z
          if (y > 0.08 && y < gyMin) gyMin = y
          if (x < rearCut && x > -L * 0.52 && z < 0.42 && y > 0.62 && y < H * 0.88) {
            if (y > deckBest) deckBest = y
            deckCnt++
          }
        }
      })
      if (Number.isFinite(gx0) && Number.isFinite(gx1)) {
        minX = clampVal(gx0, -L * 0.58, -1.45)
        maxX = clampVal(gx1, 1.45, L * 0.58)
      }
      if (gzMax > 0.70 && gzMax < 1.35) halfW = gzMax
      if (Number.isFinite(gyMin) && gyMin > 0.10 && gyMin < 0.32) sillY = gyMin
      if (deckCnt > 2 && deckBest > 0.64) deckY = clampVal(deckBest, 0.74, H - 0.12)
    }
    const rearX = minX + 0.14
    const span = clampVal(halfW * 1.72, 1.32, 1.76)
    return { minX, maxX, halfW, deckY, rearX, span, sillY }
  }

  // ===== 2. BESPOKE 3D SCULPTED BLACKLIST & AFTERMARKET SPOILERS + BODYKIT =====
  function buildAeroPack(T, spec, root) {
    const g = new T.Group()
    g.name = 'carAeroPack'
    const id = spec.id
    const b = measureGlbBounds(T, root, spec)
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
    const redTrim = mkMat(T, 0xd81e28, 0.28, 0.32)
    const titanium = mkMat(T, 0x9aa8bc, 0.18, 0.90)

    const wingGroup = new T.Group()
    wingGroup.name = 'factoryWing'
    const lipGroup = new T.Group()
    lipGroup.name = 'lipWing'
    const gtWingGroup = new T.Group()
    gtWingGroup.name = 'gtWingCustom'
    const taWingGroup = new T.Group()
    taWingGroup.name = 'timeAttackWing'
    const duckGroup = new T.Group()
    duckGroup.name = 'ducktailWing'
    const kitStreet = new T.Group()
    kitStreet.name = 'kitStreet'
    const kitPro = new T.Group()
    kitPro.name = 'kitPro'
    let activeBrakeWing = null

    const addGTWing = (target, wx, wy, span, height, chord = 0.24, matBlade = carbon, endCol = carbon, swanNeck = false) => {
      box(T, target, matBlade, wx, wy + height, 0, chord, 0.026, span, 0, 0, 0.10)
      box(T, target, matBlade, wx - chord * 0.44, wy + height + 0.022, 0, 0.036, 0.022, span * 0.99, 0, 0, 0.22)
      const strutZ = span * (swanNeck ? 0.26 : 0.30)
      for (const s of [-1, 1]) {
        if (swanNeck) {
          // Swan-neck top-mount race pylons curving over the leading edge
          box(T, target, darkMetal, wx + 0.06, wy + height * 0.56, s * strutZ, 0.10, height + 0.08, 0.020, 0, 0, -0.22)
          box(T, target, darkMetal, wx + 0.02, wy + height + 0.035, s * strutZ, 0.18, 0.028, 0.024, 0, 0, 0.14)
          box(T, target, redTrim, wx + 0.02, wy + height + 0.048, s * strutZ, 0.10, 0.010, 0.028)
        } else {
          box(T, target, darkMetal, wx + 0.03, wy + height * 0.48, s * strutZ, 0.13, height + 0.03, 0.024, 0, 0, -0.16)
        }
        box(T, target, darkMetal, wx + 0.06, wy + 0.008, s * strutZ, 0.16, 0.020, 0.062)
        box(T, target, endCol, wx - 0.01, wy + height - 0.008, s * (span * 0.505), chord + 0.09, swanNeck ? 0.18 : 0.14, 0.016, 0, 0, 0.06)
        box(T, target, endCol, wx + 0.04, wy + height - 0.055, s * (span * 0.505), chord * 0.56, 0.075, 0.016, 0, 0, -0.12)
        if (swanNeck) {
          box(T, target, redTrim, wx - 0.01, wy + height + 0.076, s * (span * 0.507), chord + 0.09, 0.014, 0.018, 0, 0, 0.06)
        }
      }
    }

    const addLipWing = (target, wx, wy, span) => {
      box(T, target, carbon, wx, wy + 0.028, 0, 0.11, 0.030, span, 0, 0, 0.28)
      box(T, target, carbon, wx - 0.04, wy + 0.042, 0, 0.045, 0.018, span * 0.96, 0, 0, 0.42)
    }

    const addDucktail = (target, wx, wy, span) => {
      box(T, target, bodyPaint, wx + 0.01, wy + 0.052, 0, 0.17, 0.046, span * 0.94, 0, 0, 0.44)
      box(T, target, carbon, wx - 0.055, wy + 0.090, 0, 0.065, 0.022, span * 0.92, 0, 0, 0.52)
      for (const s of [-1, 1]) {
        box(T, target, bodyPaint, wx + 0.04, wy + 0.038, s * (span * 0.465), 0.16, 0.062, 0.030, 0, 0, 0.34)
      }
    }

    // Build origin-centered universal aftermarket spoilers (workshop.js mounts them dead-flush on exact trunk bounds!)
    const isHatch = id === 'gti'
    const fallbackDeckY = Array.isArray(spec.body?.hood?.[0]) ? (spec.body.hood[0][1] + (spec.body.hood[1]?.[1] ?? spec.body.hood[0][1])) * 0.5 : min(spec.h * 0.68, 0.90)
    const uWx = isHatch ? -1.70 : id === 'mustang' ? -2.14 : id === 'a80' ? -2.02 : id === 'is300' ? -2.02 : id === 'slr' ? -1.76 : b.rearX
    const uWy = isHatch ? 1.365 : id === 'mustang' ? 0.94 : id === 'a80' ? 0.86 : id === 'is300' ? 0.91 : id === 'slr' ? 0.865 : clampVal(fallbackDeckY, 0.78, 0.96)
    const uSpan = isHatch ? 1.28 : id === 'slr' ? 1.38 : clampVal(b.span, 1.36, 1.66)
    if (!CARS_MISSING_GLB_WING.has(id)) {
      addLipWing(lipGroup, 0, 0, uSpan * 0.88)
      lipGroup.position.set(uWx - 0.02, uWy, 0)
    }
    addGTWing(gtWingGroup, 0, 0, uSpan, isHatch ? 0.14 : 0.19, 0.22, carbon, carbon, false)
    gtWingGroup.position.set(uWx, uWy, 0)
    addGTWing(taWingGroup, 0, 0, min(1.76, uSpan * 1.04), isHatch ? 0.18 : 0.25, 0.26, carbon, carbon, true)
    taWingGroup.position.set(uWx - 0.01, uWy, 0)
    addDucktail(duckGroup, 0, 0, uSpan * 0.90)
    duckGroup.position.set(uWx, uWy, 0)

    // Build sculpted 3D Street & Blacklist Pro Bodykit tucked strictly FLUSH under bumper & sills!
    const fw = min(b.halfW * 1.82, (spec.body?.W || 1.86) * 0.94)
    const frontEdge = min(b.maxX, (spec.len?.[0] || 2.25) + 0.03)
    const rearEdge = max(b.minX, (spec.len?.[1] || -2.25) - 0.03)
    const skLen = clampVal((frontEdge - rearEdge) * 0.42, 1.55, 2.05)
    // Street Kit (kit >= 1): flush carbon front lip splitter tucked under bumper + low side skirts
    box(T, kitStreet, carbon, frontEdge - 0.12, b.sillY + 0.008, 0, 0.22, 0.022, fw * 0.92)
    box(T, kitStreet, redTrim, frontEdge - 0.008, b.sillY + 0.010, 0, 0.014, 0.012, fw * 0.86)
    for (const s of [-1, 1]) {
      box(T, kitStreet, carbon, -0.04, b.sillY + 0.010, s * (b.halfW - 0.06), skLen, 0.022, 0.12)
      box(T, kitStreet, carbon, -0.04 - skLen * 0.45, b.sillY + 0.046, s * (b.halfW - 0.01), 0.18, 0.072, 0.016)
    }
    // Pro Blacklist Kit (kit >= 2): tucked bumper-corner canards + aggressive rear carbon diffuser + twin titanium tips
    for (const s of [-1, 1]) {
      box(T, kitPro, carbon, frontEdge - 0.30, b.sillY + 0.18, s * (b.halfW - 0.02), 0.18, 0.014, 0.06, s * 0.16, s * -0.22, 0.18)
      box(T, kitPro, carbon, frontEdge - 0.34, b.sillY + 0.27, s * (b.halfW - 0.03), 0.15, 0.012, 0.05, s * 0.14, s * -0.20, 0.22)
      cyl(T, kitPro, titanium, frontEdge - 0.03, b.sillY + 0.075, s * 0.30, 0.005, 0.005, 0.13, 'y', 8)
    }
    box(T, kitPro, carbon, rearEdge + 0.08, b.sillY + 0.055, 0, 0.16, 0.10, fw * 0.68)
    for (const dz of [-0.42, -0.21, 0, 0.21, 0.42]) {
      box(T, kitPro, darkMetal, rearEdge + 0.04, b.sillY + 0.050, dz, 0.14, 0.105, 0.016)
    }
    for (const s of [-1, 1]) {
      cyl(T, kitPro, titanium, rearEdge + 0.01, b.sillY + 0.075, s * 0.52, 0.040, 0.040, 0.12, 'x', 16)
      cyl(T, kitPro, darkMetal, rearEdge - 0.045, b.sillY + 0.075, s * 0.52, 0.032, 0.032, 0.035, 'x', 14)
    }

    if (id === 'mustang') {
      // #1 RAZOR FORD MUSTANG GT — Iconic Twin-Post Carbon GT Wing (native GLB taillights only — zero floating blocks!)
      addGTWing(wingGroup, -2.14, 0.95, 1.66, 0.23, 0.25, carbon, bodyPaint)
      addLipWing(lipGroup, -2.18, 0.94, 1.56)
    } else if (id === 'gti') {
      // #15 SONNY VW GOLF GTI Mk5 — Sleek Flush OEM Roof-Edge GTI Spoiler + Rear Carbon Diffuser
      const rx = -1.70, ry = 1.375
      box(T, wingGroup, bodyPaint, rx, ry, 0, 0.21, 0.036, 1.30, 0, 0, 0.12)
      box(T, wingGroup, carbon, rx - 0.095, ry + 0.016, 0, 0.06, 0.022, 1.32, 0, 0, 0.20)
      for (const s of [-1, 1]) {
        box(T, wingGroup, carbon, rx - 0.01, ry - 0.052, s * 0.65, 0.16, 0.12, 0.022, 0, 0, 0.24)
      }
      box(T, lipGroup, carbon, rx + 0.03, ry - 0.008, 0, 0.13, 0.028, 1.26, 0, 0, 0.10)
      box(T, g, carbon, -2.04, 0.22, 0, 0.11, 0.12, 1.20)
      for (const dz of [-0.36, -0.14, 0.14, 0.36]) box(T, g, darkMetal, -2.08, 0.21, dz, 0.06, 0.10, 0.018)
    } else if (id === 'a80') {
      // #13 VIC TOYOTA SUPRA RZ — Sleek Tapered High-Arch Supra Wing
      const sx = -2.00, sy = 0.86, span = 1.54
      box(T, wingGroup, bodyPaint, sx, sy + 0.21, 0, 0.20, 0.032, span, 0, 0, 0.07)
      box(T, wingGroup, carbon, sx - 0.085, sy + 0.228, 0, 0.048, 0.018, span * 0.96, 0, 0, 0.16)
      for (const s of [-1, 1]) {
        box(T, wingGroup, bodyPaint, sx + 0.035, sy + 0.10, s * (span * 0.475), 0.22, 0.21, 0.042, s * 0.12, 0, -0.16)
      }
      addLipWing(lipGroup, -2.06, 0.86, 1.48)
      box(T, g, carbon, -2.16, 0.22, 0, 0.12, 0.12, 1.14)
    } else if (id === 'is300') {
      // #14 TAZ LEXUS IS 300 — Sleek Low-Profile Carbon GT Wing
      addGTWing(wingGroup, -2.02, 0.92, 1.50, 0.16, 0.21, carbon, carbon)
      addLipWing(lipGroup, -2.06, 0.91, 1.40)
    } else if (id === 'slr') {
      // #2 BULL MERCEDES-BENZ SLR MCLAREN — Narrow Recessed OEM Active Carbon Airbrake (ZERO rear taillight overhang!)
      const airbrakePivot = new T.Group()
      airbrakePivot.position.set(-1.74, 0.865, 0)
      box(T, airbrakePivot, carbon, -0.08, 0.012, 0, 0.22, 0.022, 0.92, 0, 0, 0.05)
      for (const s of [-1, 1]) box(T, airbrakePivot, darkMetal, -0.03, -0.022, s * 0.30, 0.08, 0.048, 0.024)
      airbrakePivot.visible = false // sits flush recessed inside trunk until braking or high speed!
      wingGroup.add(airbrakePivot)
      activeBrakeWing = airbrakePivot
      addLipWing(lipGroup, -1.80, 0.865, 0.90)
    } else if (id === 'charger70') {
      // DOM TORETTO'S 1970 DODGE CHARGER R/T — Sleek Mirror-Chrome 8-71 Supercharger Blower & Red Butterfly Flaps!
      const blower = new T.Group()
      blower.name = 'hemiBlower'
      const chrome = mkMat(T, 0xf2f6fc, 0.06, 0.96, { name: '__blowerChrome', envMapIntensity: 2.6 })
      const brushed = mkMat(T, 0xc8d0dc, 0.18, 0.88, { name: '__blowerChrome', envMapIntensity: 2.0 })
      const beltRubber = mkMat(T, 0x101216, 0.90, 0.02, { name: '__blowerRubber' })
      const butterflyRed = mkMat(T, 0xd81820, 0.22, 0.38, { name: '__blowerRed', emissive: 0x540608, emissiveIntensity: 0.65 })
      // Sleeker low-slung hood seating with zero gap
      blower.position.set(1.28, 0.865, 0)
      blower.scale.set(1.0, 0.78, 0.94)
      box(T, blower, beltRubber, 0, -0.01, 0, 0.56, 0.08, 0.36)
      box(T, blower, brushed, 0, 0.09, 0, 0.50, 0.16, 0.32)
      for (let i = -2; i <= 2; i++) {
        box(T, blower, chrome, i * 0.09, 0.09, 0, 0.022, 0.165, 0.355)
      }
      cyl(T, blower, brushed, 0.30, 0.08, 0, 0.048, 0.052, 0.16, 'x', 16)
      cyl(T, blower, chrome, 0.40, 0.08, 0, 0.068, 0.068, 0.055, 'x', 20)
      cyl(T, blower, beltRubber, 0.40, -0.02, 0, 0.072, 0.072, 0.048, 'x', 18)
      box(T, blower, beltRubber, 0.40, 0.03, -0.064, 0.046, 0.14, 0.014)
      box(T, blower, beltRubber, 0.40, 0.03, 0.064, 0.046, 0.14, 0.014)
      box(T, blower, chrome, -0.01, 0.21, 0, 0.44, 0.08, 0.28)
      box(T, blower, chrome, -0.02, 0.295, 0, 0.48, 0.11, 0.33, 0, 0, -0.04)
      cyl(T, blower, chrome, -0.25, 0.295, 0, 0.055, 0.055, 0.33, 'z', 14)
      box(T, blower, beltRubber, 0.215, 0.295, 0, 0.04, 0.088, 0.29)
      for (const bz of [-0.095, 0, 0.095]) {
        const ring = new T.Mesh(new T.TorusGeometry(0.038, 0.007, 10, 20), chrome)
        ring.position.set(0.236, 0.295, bz)
        ring.rotation.y = PI / 2
        ring.layers.enable(1); blower.add(ring)
        cyl(T, blower, butterflyRed, 0.230, 0.295, bz, 0.033, 0.033, 0.010, 'x', 16)
      }
      g.add(blower)
      // Subtle recessed crimson rear tail-bar optics slotted straight INSIDE Charger R/T upper chrome tail panel!
      const tailRed = mkMat(T, 0xc80a10, 0.08, 0.14, { name: '__chargerTailRed', emissive: 0xff161c, emissiveIntensity: 1.25 })
      for (const tz of [-0.50, -0.26, 0.26, 0.50]) {
        box(T, g, tailRed, -2.53, 0.805, tz, 0.05, 0.088, 0.20)
      }
    }

    g.add(wingGroup, lipGroup, gtWingGroup, taWingGroup, duckGroup, kitStreet, kitPro)

    return {
      group: g,
      wingGroup,
      lipGroup,
      gtWingGroup,
      taWingGroup,
      duckGroup,
      kitStreet,
      kitPro,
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

    const aero = buildAeroPack(T, car.sp, root)
    root.add(aero.group)

    car.upgrade = { cabin, aero, nativeWings: [], airbrakeAngle: 0 }
    Street.syncCarUpgrade(car)
    return car.upgrade
  }

  Street.syncCarUpgrade = (car) => {
    if (!car?.upgrade || !car?.sp) return
    const { aero, nativeWings = [] } = car.upgrade
    const setup = car.sp.setup || {}
    const wingLvl = setup.wing ?? 2 // 0=Нет, 1=Карбон-лип, 2=Заводской MW/Форсаж, 3=GT-крыло, 4=Time Attack, 5=Ducktail
    const kitLvl = setup.kit ?? 0

    // Toggle native GLB spoiler (only shown when wingLvl === 2 Factory MW/F&F!)
    for (const nw of nativeWings) {
      if (nw) nw.visible = wingLvl === 2
    }

    aero.wingGroup.visible = aero.hasCustomWing && wingLvl === 2
    aero.lipGroup.visible = wingLvl === 1
    if (aero.gtWingGroup) aero.gtWingGroup.visible = wingLvl === 3
    if (aero.taWingGroup) aero.taWingGroup.visible = wingLvl === 4
    if (aero.duckGroup) aero.duckGroup.visible = wingLvl === 5

    if (aero.kitStreet) aero.kitStreet.visible = kitLvl >= 1
    if (aero.kitPro) aero.kitPro.visible = kitLvl >= 2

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
    const speed = Math.abs(p.v || 0)
    const active = Street.activeAero !== false
    const braking = active && speed > 7 && (p.braking || (p.brakePull || 0) > 0.3 || window.__g?.keys?.KeyS || window.__g?.keys?.ArrowDown)
    const fast = active && speed > 28
    const targetAng = braking ? -0.56 : fast ? -0.18 : 0.0
    const targetY = braking ? 0.93 : fast ? 0.90 : 0.855
    up.airbrakeAngle += (targetAng - up.airbrakeAngle) * min(1, dt * 11)
    up.aero.activeBrakeWing.rotation.z = up.airbrakeAngle
    up.aero.activeBrakeWing.position.y += (targetY - up.aero.activeBrakeWing.position.y) * min(1, dt * 11)
    up.aero.activeBrakeWing.visible = active && (braking || fast || Math.abs(up.airbrakeAngle) > 0.03)
  }
})()
