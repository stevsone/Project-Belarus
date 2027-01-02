// Interactive Car Parts & Authentic NFS-Garage.pdf Engine Bays + Trunks (All 19 Cars!)
// Controls: [K]/[7] Капот (Двигатель) · [T]/[8] Багажник · [9] Двери (works in driving & on-foot walk mode!)
;(() => {
  const clamp = (v, l = 0, h = 1) => Math.min(h, Math.max(l, v))
  const damp = (a, b, r, dt) => a + (b - a) * (1 - Math.exp(-r * dt))

  Street.carState = { hood: false, trunk: false, doors: false }

  const badgeTexCache = {}
  const ENGINE_BADGES = {
    e46:      { bg: '#161a20', fg: '#f0f5fc', acc: '#2878e0', top: 'BMW MOTORSPORT', main: 'P60B40 · 4.0 V8' },
    slr:      { bg: '#b8c2ce', fg: '#111418', acc: '#c81c24', top: 'MERCEDES-BENZ · McLAREN', main: 'AMG 5.4 V8' },
    db9:      { bg: '#c8d0da', fg: '#161a20', acc: '#1a6840', top: 'HAND BUILT IN ENGLAND', main: 'ASTON MARTIN 6.0 V12' },
    viper:    { bg: '#c61820', fg: '#ffffff', acc: '#e8eef6', top: 'DODGE SRT-10', main: 'VIPER 8.3L V10' },
    corvette: { bg: '#20242c', fg: '#f4f8fc', acc: '#d41c24', top: 'CHEVROLET PERFORMANCE', main: 'CORVETTE LS2 V8' },
    gallardo: { bg: '#26282e', fg: '#f2c844', acc: '#e8b024', top: 'AUTOMOBILI', main: 'Lamborghini V10' },
    c209:     { bg: '#22262e', fg: '#e8eff8', acc: '#b0bcc8', top: 'MERCEDES-BENZ', main: '5.0 V8 AMG' },
    mustang:  { bg: '#1a1e26', fg: '#eef4fc', acc: '#d82028', top: 'FORD RACING', main: '4.6L V8 SUPERCHARGED' },
    jewels:   { bg: '#1a1e26', fg: '#eef4fc', acc: '#d82028', top: 'FORD RACING', main: '4.6L 3V V8' },
    evo:      { bg: '#c4161e', fg: '#ffffff', acc: '#f0f4fa', top: 'MITSUBISHI MOTORS', main: 'DOHC 16 VALVE 4G63T' },
    p997:     { bg: '#20242a', fg: '#e8eef6', acc: '#d8a632', top: 'STUTTGART', main: 'PORSCHE 3.8 FLAT-6' },
    cayman:   { bg: '#20242a', fg: '#e8eef6', acc: '#d8a632', top: 'STUTTGART', main: 'PORSCHE 3.4 FLAT-6' },
    eclipse:  { bg: '#c4ccd6', fg: '#15181e', acc: '#d41c24', top: 'MITSUBISHI MIVEC', main: '3.8L V6' },
    se3p:     { bg: '#1c2028', fg: '#f0f4fa', acc: '#d41c24', top: 'MAZDA ROTARY', main: 'RENESIS 13B' },
    a80:      { bg: '#cfd6de', fg: '#141820', acc: '#d41c24', top: 'TOYOTA 3000 TWIN CAM 24', main: '2JZ-GTE TURBO' },
    is300:    { bg: '#242830', fg: '#eef4fa', acc: '#a0b0c0', top: 'LEXUS VVT-i', main: '2JZ-GE 3.0 I6' },
    gti:        { bg: '#1d2128', fg: '#f0f5fc', acc: '#d41c24', top: 'VOLKSWAGEN', main: '2.0T FSI' },
    r34:        { bg: '#b8141c', fg: '#ffffff', acc: '#e8eef6', top: 'NISSAN SKYLINE GT-R', main: 'RB26DETT TWIN TURBO' },
    z350:       { bg: '#c8d0da', fg: '#151920', acc: '#e05a14', top: 'NISSAN', main: 'V6 3.5 · VQ35DE' },
    charger70:  { bg: '#181a20', fg: '#f4f7fc', acc: '#d41c24', top: 'DODGE 1970 R/T · DOM', main: '426 HEMI SUPERCHARGED' },
    rx7veil:    { bg: '#1a1c22', fg: '#ff9020', acc: '#ff6a00', top: 'VEILSIDE FORTUNE · HAN', main: '13B-REW TWIN TURBO' },
    challenger: { bg: '#181b22', fg: '#f4f7fc', acc: '#d82028', top: 'DODGE SRT PERFORMANCE', main: '6.4L HEMI V8' },
    gtr35:      { bg: '#b61620', fg: '#ffffff', acc: '#e8eef6', top: 'NISSAN GT-R NISMO', main: 'VR38DETT 3.8 TWIN TURBO' },
    r34ff:      { bg: '#0a48d6', fg: '#ffffff', acc: '#d8e4f5', top: '2F2F SKYLINE · BRIAN', main: 'RB26DETT TWIN TURBO NOS' },
    eclipse95:  { bg: '#203216', fg: '#86ff34', acc: '#1a96ff', top: 'ECLIPSE GSX · BRIAN', main: '4G63T 2.0 TURBO NOS' },
  }

  function getEngineBadgeTex(T, id) {
    if (badgeTexCache[id]) return badgeTexCache[id]
    const b = ENGINE_BADGES[id] || { bg: '#20242c', fg: '#f0f4fa', acc: '#d41c24', top: 'PROJECT BELARUS', main: 'SPORT ENGINE' }
    const c = document.createElement('canvas')
    c.width = 512; c.height = 192
    const g = c.getContext('2d')
    g.fillStyle = b.bg; g.fillRect(0, 0, 512, 192)
    g.strokeStyle = b.acc; g.lineWidth = 8; g.strokeRect(8, 8, 496, 176)
    g.fillStyle = b.acc; g.fillRect(24, 24, 464, 12)
    g.fillStyle = b.fg; g.globalAlpha = 0.78
    g.font = '700 26px Manrope, Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'
    g.fillText(b.top, 256, 72, 460)
    g.globalAlpha = 1
    g.font = '900 42px Unbounded, Arial Black, sans-serif'
    g.fillText(b.main, 256, 132, 460)
    const tx = new T.CanvasTexture(c)
    tx.anisotropy = 4
    return (badgeTexCache[id] = tx)
  }

  function matStd(T, color, roughness = 0.35, metalness = 0.25, emissive = 0, ei = 0) {
    const m = new T.MeshStandardMaterial({ color, roughness, metalness, side: T.DoubleSide })
    if (emissive) { m.emissive = new T.Color(emissive); m.emissiveIntensity = ei }
    if (window.__g?.scene?.environment) m.envMap = window.__g.scene.environment
    return m
  }

  function addBox(T, parent, mat, x, y, z, w, h, d, rx = 0, ry = 0, rz = 0) {
    const m = new T.Mesh(new T.BoxGeometry(w, h, d), mat)
    m.position.set(x, y, z); m.rotation.set(rx, ry, rz)
    m.layers.enable(1); m.frustumCulled = false
    parent.add(m)
    return m
  }

  function addCyl(T, parent, mat, x, y, z, rt, rb, h, axis = 'y', seg = 16) {
    const m = new T.Mesh(new T.CylinderGeometry(rt, rb, h, seg), mat)
    m.position.set(x, y, z)
    if (axis === 'x') m.rotation.z = Math.PI / 2
    else if (axis === 'z') m.rotation.x = Math.PI / 2
    m.layers.enable(1); m.frustumCulled = false
    parent.add(m)
    return m
  }

  // ===== 1. PER-CAR AUTHENTIC 3D ENGINE BAY (MATCHING ALL 19 PAGES OF NFS-GARAGE.PDF!) =====
  function buildEngineBay(T, spec) {
    const g = new T.Group()
    g.name = 'streetEngineBay'
    const id = spec.id
    const eng = spec.eng || 'p60'
    const isRearMid = id === 'gallardo' || id === 'cayman' || id === 'p997'
    const isSuper = eng === 'v8muscle' || eng === 'slrV8'
    const isV10V12 = eng === 'v10' || eng === 'v10lambo' || eng === 'v12aston'
    const isI6 = eng === 'jz' || eng === 'rb26' || eng === 'is6'
    const isRotary = eng === 'rotor'
    const isI4 = eng === 'fourG' || eng === 'fsi'
    const isV6 = eng === 'mivec' || eng === 'vq35'

    const cx = isRearMid ? spec.len[1] * 0.54 : spec.len[0] * 0.55
    const cy = Math.min(0.68, (spec.body?.belt || 0.84) * 0.72)

    const darkBay = matStd(T, 0x101319, 0.82, 0.22)
    const carbon = matStd(T, 0x191e26, 0.24, 0.50)
    const alu = matStd(T, 0xd0d7e0, 0.20, 0.88)
    const chrome = matStd(T, 0xeef4fa, 0.08, 0.96)
    const iron = matStd(T, 0x383e48, 0.52, 0.72)
    const redCover = matStd(T, 0xcc1820, 0.24, 0.36)
    const goldCover = matStd(T, 0xd4a438, 0.24, 0.74)
    const blueHose = matStd(T, 0x0a78e8, 0.30, 0.14)
    const pinkCoolant = matStd(T, 0xe85a82, 0.26, 0.08)
    const ledWhite = matStd(T, 0xeef8ff, 0.1, 0.1, 0xd8f4ff, 1.9)

    const accentCover =
      id === 'e46' ? carbon
        : id === 'db9' || id === 'z350' || id === 'eclipse' || id === 'slr' ? alu
          : id === 'gallardo' ? goldCover
            : id === 'r34' || id === 'evo' || id === 'viper' || id === 'corvette' ? redCover
              : id === 'a80' ? chrome
                : darkBay

    // Deep recessed engine bay tub + structural shock towers
    addBox(T, g, darkBay, cx, cy - 0.14, 0, 1.10, 0.30, 1.14)
    for (const s of [-1, 1]) {
      addCyl(T, g, id === 'e46' ? alu : darkBay, cx - 0.12, cy + 0.02, s * 0.46, 0.14, 0.16, 0.24, 'y', 14)
      addCyl(T, g, alu, cx - 0.12, cy + 0.15, s * 0.46, 0.085, 0.085, 0.026, 'y', 12)
    }
    // Billet / Carbon Strut Tower Brace (iconic on M3 GTR, DB9, Evo, RX-8, R34, 350Z!)
    const braceMat = (id === 'r34' || id === 'z350' || id === 'db9' || id === 'e46') ? alu : carbon
    addBox(T, g, braceMat, cx - 0.12, cy + 0.185, 0, 0.062, 0.026, 0.96)
    addBox(T, g, alu, cx - 0.12, cy + 0.19, 0, 0.082, 0.030, 0.16)

    // Aluminum radiator + spinning cooling fan
    addBox(T, g, alu, cx + 0.46, cy - 0.03, 0, 0.055, 0.34, 0.78)
    const fanGroup = new T.Group()
    fanGroup.position.set(cx + 0.41, cy - 0.03, 0)
    addCyl(T, fanGroup, iron, 0, 0, 0, 0.05, 0.05, 0.04, 'x', 12)
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3
      addBox(T, fanGroup, carbon, 0, Math.sin(a) * 0.11, Math.cos(a) * 0.11, 0.014, 0.12, 0.036, a, 0.25, 0)
    }
    g.add(fanGroup)

    // Spinning crank / blower pulley
    const pulleyGroup = new T.Group()
    pulleyGroup.position.set(cx + 0.28, cy + (isSuper ? 0.16 : 0.03), 0)
    addCyl(T, pulleyGroup, chrome, 0, 0, 0, 0.068, 0.068, 0.035, 'x', 16)
    addBox(T, pulleyGroup, redCover, 0.02, 0, 0, 0.01, 0.11, 0.02)
    addBox(T, pulleyGroup, redCover, 0.02, 0, 0, 0.01, 0.02, 0.11)
    g.add(pulleyGroup)

    const vibGroup = new T.Group()
    g.add(vibGroup)
    addBox(T, vibGroup, iron, cx, cy - 0.07, 0, 0.68, 0.26, 0.44)

    // Per-Architecture Engine Block (matching NFS-Garage.pdf!)
    let badgeY = cy + 0.185, badgeW = 0.48, badgeD = 0.22
    if (isI6) {
      // Skyline R34 RB26DETT / Supra 2JZ-GTE / IS300 2JZ-GE
      addBox(T, vibGroup, accentCover, cx, cy + 0.09, -0.06, 0.70, 0.10, 0.13)
      addBox(T, vibGroup, accentCover, cx, cy + 0.09, 0.08, 0.70, 0.10, 0.12)
      addBox(T, vibGroup, chrome, cx, cy + 0.145, 0.01, 0.66, 0.028, 0.06)
      for (let i = 0; i < 6; i++) addCyl(T, vibGroup, alu, cx - 0.25 + i * 0.10, cy + 0.08, -0.22, 0.024, 0.024, 0.24, 'z', 10)
      addCyl(T, vibGroup, alu, cx, cy + 0.07, -0.32, 0.065, 0.065, 0.62, 'x', 14)
      if (id === 'a80') {
        // Huge single/twin chrome turbo on Supra RZ + red cone filter!
        addCyl(T, vibGroup, chrome, cx + 0.04, cy + 0.09, 0.28, 0.115, 0.115, 0.10, 'x', 18)
        addCyl(T, vibGroup, redCover, cx + 0.34, cy + 0.09, 0.28, 0.052, 0.082, 0.16, 'x', 14)
      } else if (id === 'r34') {
        for (const tx of [-0.14, 0.14]) addCyl(T, vibGroup, chrome, cx + tx, cy + 0.07, 0.27, 0.085, 0.085, 0.08, 'x', 16)
      }
      addCyl(T, vibGroup, chrome, cx + 0.26, cy + 0.09, 0.25, 0.032, 0.032, 0.34, 'x', 12)
      addCyl(T, vibGroup, blueHose, cx + 0.34, cy + 0.09, 0.25, 0.038, 0.038, 0.07, 'x', 12)
      badgeY = cy + 0.165; badgeW = 0.56; badgeD = 0.20
    } else if (isI4 || isRotary) {
      // Evo VIII 4G63T red-top / Golf GTI 2.0T FSI / RX-8 RENESIS
      addBox(T, vibGroup, accentCover, cx, cy + 0.09, 0, isRotary ? 0.38 : 0.46, 0.11, isRotary ? 0.38 : 0.58)
      for (let i = 0; i < 4; i++) addCyl(T, vibGroup, chrome, cx - 0.13 + i * 0.085, cy + 0.15, 0, 0.02, 0.02, 0.46, 'z', 10)
      if (id === 'evo') {
        addCyl(T, vibGroup, chrome, cx + 0.24, cy + 0.07, 0.14, 0.095, 0.095, 0.09, 'z', 16)
        addCyl(T, vibGroup, redCover, cx + 0.34, cy + 0.07, -0.32, 0.045, 0.078, 0.15, 'x', 14)
      }
      if (id === 'gti') {
        // VW Golf GTI signature round pink coolant orb + blue washer cap!
        const orb = new T.Mesh(new T.SphereGeometry(0.082, 16, 12), pinkCoolant)
        orb.position.set(cx + 0.12, cy + 0.06, -0.38); orb.layers.enable(1); g.add(orb)
        addCyl(T, g, blueHose, cx + 0.30, cy + 0.08, -0.40, 0.032, 0.032, 0.025, 'y', 12)
      }
      badgeY = cy + 0.165; badgeW = 0.40; badgeD = 0.24
    } else if (isV6) {
      // Eclipse GT 3.8L V6 6-runner silver manifold & Nissan 350Z VQ35DE V6 3.5!
      addBox(T, vibGroup, alu, cx, cy + 0.11, 0, 0.56, 0.10, 0.46)
      for (let i = 0; i < 6; i++) addCyl(T, vibGroup, chrome, cx - 0.20 + i * 0.08, cy + 0.135, 0, 0.022, 0.022, 0.44, 'z', 12)
      addCyl(T, vibGroup, chrome, cx + 0.28, cy + 0.08, -0.26, 0.038, 0.038, 0.26, 'x', 12)
      addCyl(T, vibGroup, redCover, cx + 0.38, cy + 0.08, -0.26, 0.045, 0.075, 0.15, 'x', 14)
      badgeY = cy + 0.17; badgeW = 0.46; badgeD = 0.22
    } else {
      // V8 / Supercharged V8 / V10 / V12 / Flat-6 Twin-Bank Powerhouse!
      const bankLen = isV10V12 ? 0.76 : 0.64
      const cylPerBank = isV10V12 ? 5 : 4
      for (const s of [-1, 1]) {
        addBox(T, vibGroup, accentCover, cx, cy + 0.06, s * 0.23, bankLen, 0.098, 0.19, s * 0.42, 0, 0)
        for (let i = 0; i < cylPerBank; i++) {
          const rx = cx - bankLen * 0.38 + (i / Math.max(1, cylPerBank - 1)) * bankLen * 0.76
          addCyl(T, vibGroup, chrome, rx, cy + 0.125, s * 0.15, 0.022, 0.022, 0.17, 'z', 10)
        }
        addCyl(T, vibGroup, alu, cx, cy - 0.02, s * 0.37, 0.032, 0.032, bankLen * 0.9, 'x', 10)
      }
      if (isSuper) {
        addBox(T, vibGroup, id === 'slr' ? alu : chrome, cx + 0.02, cy + 0.16, 0, 0.58, 0.125, 0.26)
        for (let i = -3; i <= 3; i++) addBox(T, vibGroup, carbon, cx + 0.02 + i * 0.072, cy + 0.228, 0, 0.024, 0.014, 0.25)
        if (id === 'slr') {
          // SLR Twin Carbon Ram-Air Intake Scoops!
          addCyl(T, vibGroup, carbon, cx + 0.34, cy + 0.14, -0.18, 0.048, 0.056, 0.26, 'x', 14)
          addCyl(T, vibGroup, carbon, cx + 0.34, cy + 0.14,  0.18, 0.048, 0.056, 0.26, 'x', 14)
        }
        badgeY = cy + 0.242; badgeW = 0.50; badgeD = 0.20
      } else {
        addBox(T, vibGroup, id === 'db9' || id === 'viper' ? alu : carbon, cx, cy + 0.145, 0, bankLen * 0.88, 0.09, 0.26)
        addCyl(T, vibGroup, blueHose, cx + 0.34, cy + 0.12, -0.14, 0.036, 0.036, 0.16, 'x', 12)
        addCyl(T, vibGroup, blueHose, cx + 0.34, cy + 0.12,  0.14, 0.036, 0.036, 0.16, 'x', 12)
        badgeY = cy + 0.198; badgeW = 0.54; badgeD = 0.22
      }
    }

    // Authentic Per-Car Badged Top Engine Cover Plate (readable in 3D!)
    const badgeMesh = new T.Mesh(
      new T.PlaneGeometry(badgeW, badgeD),
      new T.MeshBasicMaterial({ map: getEngineBadgeTex(T, id), side: T.DoubleSide }),
    )
    badgeMesh.position.set(cx, badgeY, 0)
    badgeMesh.rotation.x = -Math.PI / 2
    badgeMesh.layers.enable(1); badgeMesh.frustumCulled = false
    vibGroup.add(badgeMesh)

    // Battery, coolant reservoir, braided fuel rails, AN fittings & subtle under-hood inspection light
    addBox(T, g, matStd(T, 0x161920, 0.6, 0.2), cx - 0.34, cy - 0.02, 0.38, 0.22, 0.18, 0.18)
    addBox(T, g, redCover, cx - 0.30, cy + 0.075, 0.42, 0.045, 0.025, 0.045)
    addCyl(T, g, matStd(T, 0xdfe6ee, 0.25, 0.1), cx - 0.34, cy + 0.01, -0.36, 0.075, 0.075, 0.14, 'y', 14)
    addCyl(T, g, goldCover, cx + 0.46, cy + 0.15, -0.22, 0.032, 0.032, 0.028, 'y', 12)
    for (const fs of [-0.28, 0.28]) {
      addCyl(T, vibGroup, chrome, cx - 0.02, cy + 0.145, fs, 0.011, 0.011, 0.56, 'x', 10)
      addCyl(T, vibGroup, redCover, cx + 0.26, cy + 0.145, fs, 0.018, 0.018, 0.034, 'x', 10)
      addCyl(T, vibGroup, blueHose, cx - 0.30, cy + 0.145, fs, 0.018, 0.018, 0.034, 'x', 10)
    }
    addBox(T, g, ledWhite, cx, cy + 0.28, -0.36, 0.58, 0.016, 0.020)
    addBox(T, g, ledWhite, cx, cy + 0.28,  0.36, 0.58, 0.016, 0.020)

    g.visible = false
    return { group: g, fan: fanGroup, pulley: pulleyGroup, vib: vibGroup, cx, cy, isRearMid }
  }

  // ===== 2. AUTHENTIC PER-CAR TRUNK / FRUNK / M3 GTR RACE FUEL CELL (MATCHING NFS-GARAGE.PDF!) =====
  function buildTrunkBay(T, spec) {
    const g = new T.Group()
    g.name = 'streetTrunkBay'
    const id = spec.id
    const isFrunk = id === 'gallardo' || id === 'cayman' || id === 'p997'
    const tx = isFrunk ? spec.len[0] - 0.58 : spec.len[1] + 0.56
    const ty = Math.min(0.68, (spec.body?.belt || 0.84) * 0.72)

    const carpet = matStd(T, 0x161920, 0.94, 0.04)
    const trim = matStd(T, 0x222630, 0.82, 0.12)
    const alu = matStd(T, 0xd4dce6, 0.22, 0.88)
    const chrome = matStd(T, 0xeef4fa, 0.08, 0.95)
    const redAn = matStd(T, 0xd01822, 0.25, 0.65)
    const blueAn = matStd(T, 0x1668d8, 0.25, 0.65)
    const nosBlue = matStd(T, 0x00a8ff, 0.16, 0.75, 0x005599, 0.45)
    const neonRing = matStd(T, 0x00e8ff, 0.1, 0.1, 0x00e8ff, 2.2)
    const subCone = matStd(T, 0x1c2028, 0.45, 0.35)
    const domeLed = matStd(T, 0xfff6dc, 0.1, 0.1, 0xfff0c8, 1.8)

    // Deep carpeted OEM trunk / frunk tub with side wheel-well liners + trunk dome LED
    addBox(T, g, carpet, tx, ty - 0.18, 0, 0.72, 0.05, 1.08)
    addBox(T, g, trim, tx, ty - 0.04, -0.52, 0.70, 0.28, 0.05)
    addBox(T, g, trim, tx, ty - 0.04,  0.52, 0.70, 0.28, 0.05)
    addBox(T, g, trim, tx + (isFrunk ? -0.34 : 0.34), ty - 0.02, 0, 0.05, 0.32, 1.04)
    addBox(T, g, domeLed, tx, ty + 0.10, 0, 0.06, 0.02, 0.14)

    if (id === 'e46') {
      // BMW M3 GTR (PDF p. 1): Brushed Aluminum Race Fuel Cell + Welded Tubular X-Brace Rollcage!
      addBox(T, g, alu, tx - 0.02, ty - 0.04, 0, 0.46, 0.24, 0.66)
      addBox(T, g, trim, tx - 0.02, ty - 0.04, -0.20, 0.48, 0.25, 0.03) // mounting straps
      addBox(T, g, trim, tx - 0.02, ty - 0.04,  0.20, 0.48, 0.25, 0.03)
      // Red/Blue AN braided race fuel fittings & billet filler cap
      addCyl(T, g, chrome, tx - 0.02, ty + 0.095, 0, 0.062, 0.062, 0.03, 'y', 16)
      addCyl(T, g, redAn, tx + 0.08, ty + 0.09, -0.14, 0.022, 0.022, 0.05, 'y', 10)
      addCyl(T, g, blueAn, tx + 0.08, ty + 0.09, 0.14, 0.022, 0.022, 0.05, 'y', 10)
      // Tubular aluminum X-brace rollcage right behind rear bulkhead!
      addCyl(T, g, alu, tx + 0.22, ty + 0.02, 0, 0.022, 0.022, 0.96, 'z', 12)
      const x1 = addCyl(T, g, alu, tx + 0.22, ty + 0.02, 0, 0.018, 0.018, 0.88, 'z', 10); x1.rotation.y = 0.42
      const x2 = addCyl(T, g, alu, tx + 0.22, ty + 0.02, 0, 0.018, 0.018, 0.88, 'z', 10); x2.rotation.y = -0.42
    } else if (id === 'z350') {
      // Nissan 350Z (PDF p. 19): Signature Sculpted "Z" Rear Strut Tower Brace across hatchback bay!
      addBox(T, g, alu, tx + 0.04, ty + 0.04, 0, 0.11, 0.075, 1.02)
      addBox(T, g, trim, tx + 0.04, ty + 0.08, 0, 0.12, 0.012, 0.20)
    } else {
      // Realistic recessed spare-wheel mat pull-tab & clean OEM cargo bay (matches PDF stock trunks!)
      addBox(T, g, trim, tx - 0.04, ty - 0.15, 0, 0.50, 0.012, 0.72)
      addBox(T, g, chrome, tx - 0.26, ty - 0.14, 0, 0.04, 0.014, 0.12)
    }

    // Optional Underground 2 NOS Bottles & Glowing Subwoofers (auto-shown when player tunes Nitro Stage II+!)
    const tuneGroup = new T.Group()
    const subCones = []
    if (!isFrunk && id !== 'e46') {
      const carbon = matStd(T, 0x1d232d, 0.26, 0.48)
      addBox(T, tuneGroup, carbon, tx + 0.16, ty + 0.01, 0, 0.22, 0.28, 0.92, 0, 0, -0.22)
      for (const s of [-0.25, 0.25]) {
        const cone = addCyl(T, tuneGroup, subCone, tx + 0.05, ty + 0.01, s, 0.13, 0.085, 0.055, 'x', 20)
        subCones.push(cone)
        const ring = new T.Mesh(new T.TorusGeometry(0.135, 0.012, 10, 24), neonRing)
        ring.position.set(tx + 0.04, ty + 0.01, s); ring.rotation.y = Math.PI / 2; ring.layers.enable(1)
        tuneGroup.add(ring)
        addCyl(T, tuneGroup, chrome, tx + 0.02, ty + 0.01, s, 0.04, 0.04, 0.02, 'x', 14)
      }
      for (const s of [-0.22, 0.22]) {
        const bottle = new T.Group()
        bottle.position.set(tx - 0.15, ty - 0.06, s); bottle.rotation.z = 0.24
        addCyl(T, bottle, nosBlue, 0, 0, 0, 0.068, 0.068, 0.38, 'x', 16)
        addCyl(T, bottle, chrome, 0.21, 0, 0, 0.020, 0.028, 0.065, 'x', 12)
        addCyl(T, bottle, chrome, -0.09, 0, 0, 0.074, 0.074, 0.026, 'x', 14)
        addCyl(T, bottle, chrome,  0.09, 0, 0, 0.074, 0.074, 0.026, 'x', 14)
        tuneGroup.add(bottle)
      }
      addBox(T, tuneGroup, chrome, tx - 0.15, ty - 0.12, 0, 0.24, 0.04, 0.22)
    }
    g.add(tuneGroup)

    g.visible = false
    return { group: g, tuneGroup, neonRing, subCones, tx, ty, isFrunk }
  }

  // ===== 3. HINGED HOOD, TRUNK/FRUNK LID & DOORS (WITH HYDRAULIC LIFT STRUTS!) =====
  function buildHingedPanels(T, spec, engineInfo, trunkInfo) {
    const paintHex = spec.color || 0x1e2530
    const bodyPaint = matStd(T, paintHex, 0.16, 0.36)
    const carbon = matStd(T, 0x1a1f28, 0.24, 0.48)
    const darkTrim = matStd(T, 0x141820, 0.72, 0.22)
    const chrome = matStd(T, 0xe0e8f0, 0.12, 0.92)
    const glass = new T.MeshStandardMaterial({
      color: 0x0b1624, roughness: 0.08, metalness: 0.25, transparent: true, opacity: 0.48, side: T.DoubleSide,
    })

    // 1. Hinged Hood Lid
    const hoodPivot = new T.Group()
    const hx = engineInfo.isRearMid ? engineInfo.cx + 0.56 : engineInfo.cx - 0.56
    const hy = engineInfo.cy + 0.22
    hoodPivot.position.set(hx, hy, 0)
    const dir = engineInfo.isRearMid ? -1 : 1
    addBox(T, hoodPivot, spec.id === 'e46' ? bodyPaint : carbon, dir * 0.56, 0.02, 0, 1.12, 0.036, 1.16)
    addBox(T, hoodPivot, darkTrim, dir * 0.46, 0.040, -0.28, 0.30, 0.014, 0.20)
    addBox(T, hoodPivot, darkTrim, dir * 0.46, 0.040,  0.28, 0.30, 0.014, 0.20)
    for (const s of [-0.46, 0.46]) addCyl(T, hoodPivot, chrome, dir * 0.26, -0.18, s, 0.008, 0.008, 0.38, 'y', 8)
    hoodPivot.visible = false

    // 2. Hinged Trunk / Frunk Lid
    const trunkPivot = new T.Group()
    const tDir = trunkInfo.isFrunk ? 1 : -1
    trunkPivot.position.set(trunkInfo.tx - tDir * 0.36, trunkInfo.ty + 0.24, 0)
    addBox(T, trunkPivot, bodyPaint, tDir * 0.34, 0.02, 0, 0.68, 0.036, 1.08)
    for (const s of [-0.42, 0.42]) addCyl(T, trunkPivot, chrome, tDir * 0.16, -0.15, s, 0.007, 0.007, 0.30, 'y', 8)
    trunkPivot.visible = false

    // 3. Hinged Left & Right Doors (Standard / Scissor Gallardo / Butterfly SLR!)
    const doors = []
    const doorStyle = spec.body?.doors || 'standard'
    const doorPivotX = 0.62, doorY = 0.54, halfW = spec.wid * 0.96
    for (const side of [-1, 1]) {
      const pivot = new T.Group()
      pivot.position.set(doorPivotX, doorY, side * halfW)
      addBox(T, pivot, bodyPaint, -0.52, 0.04, side * 0.025, 1.06, 0.52, 0.055)
      addBox(T, pivot, darkTrim, -0.52, 0.04, -side * 0.025, 1.02, 0.48, 0.045)
      addBox(T, pivot, carbon, -0.50, 0.12, -side * 0.052, 0.72, 0.06, 0.025)
      addBox(T, pivot, chrome, -0.22, 0.12, -side * 0.06, 0.14, 0.032, 0.025)
      addCyl(T, pivot, chrome, -0.18, -0.09, -side * 0.052, 0.085, 0.085, 0.015, 'z', 14)
      addBox(T, pivot, glass, -0.56, 0.44, 0, 0.88, 0.34, 0.014)
      pivot.visible = false
      doors.push({ pivot, side, style: doorStyle })
    }

    return { hoodPivot, trunkPivot, doors, bodyPaint, dir, tDir }
  }

  // ===== 4. PRE-SPLIT REAL GLB PANELS: attach clean plane-clipped __PB_* nodes to calibrated hinge pivots =====
  function _measurePartBounds(T, meshes) {
    const bb = { x0: Infinity, x1: -Infinity, y0: Infinity, y1: -Infinity, z0: Infinity, z1: -Infinity }
    const v = new T.Vector3()
    const pts = []
    for (const m of meshes) {
      const p = m.geometry?.attributes?.position
      if (!p) continue
      for (let i = 0; i < p.count; i++) {
        v.fromBufferAttribute(p, i)
        if (v.x < bb.x0) bb.x0 = v.x
        if (v.x > bb.x1) bb.x1 = v.x
        if (v.y < bb.y0) bb.y0 = v.y
        if (v.y > bb.y1) bb.y1 = v.y
        if (v.z < bb.z0) bb.z0 = v.z
        if (v.z > bb.z1) bb.z1 = v.z
        pts.push(v.x, v.y, v.z)
      }
    }
    return { bb, pts }
  }

  function _edgeY(pts, xTarget, tol = 0.08, fallback = 0.72) {
    let sy = 0, cnt = 0
    for (let i = 0; i < pts.length; i += 3) {
      if (Math.abs(pts[i] - xTarget) <= tol) {
        sy += pts[i + 1]
        cnt++
      }
    }
    return cnt ? sy / cnt : fallback
  }

  function _frontDoorHingeZ(pts, xMax, side) {
    let maxAbs = 0, sum = 0, cnt = 0
    for (let i = 0; i < pts.length; i += 3) {
      if (pts[i] >= xMax - 0.14 && pts[i + 1] < 0.92) {
        const az = Math.abs(pts[i + 2])
        if (az > maxAbs) maxAbs = az
        sum += pts[i + 2]
        cnt++
      }
    }
    return cnt ? side * Math.max(0.62, maxAbs * 0.97) : side * 0.88
  }

  function attachPreSplitPanels(T, car, isRearMid, doorStyle) {
    const root = car.model?.root
    if (!root) return null
    if (root.userData._realPanels) return root.userData._realPanels

    const groups = { __PB_HOOD__: [], __PB_TRUNK__: [], __PB_DOOR_L__: [], __PB_DOOR_R__: [] }
    root.traverse((o) => {
      if (!o.isMesh) return
      const tag = o.userData?.pbPart || (/(__PB_(?:HOOD|TRUNK|DOOR_L|DOOR_R)__)/i.exec(o.name || '')?.[1]?.toUpperCase())
      if (tag && groups[tag]) groups[tag].push(o)
    })

    const hasAny = Object.values(groups).some((arr) => arr.length > 0)
    if (!hasAny) return null

    const cid = car.sp?.id || ''
    const isFrontHood = /^(viper|slr|corvette)$/.test(cid)

    const buildPivot = (key, meshes, calcPivot) => {
      if (!meshes.length) return null
      const { bb, pts } = _measurePartBounds(T, meshes)
      if (!Number.isFinite(bb.x0)) return null
      const { pos, rotScale } = calcPivot(bb, pts)
      const pivot = new T.Group()
      pivot.name = 'realPivot_' + key
      pivot.position.copy(pos)
      pivot.userData._panelPart = true
      for (const m of meshes) {
        if (m.parent) m.parent.remove(m)
        m.geometry = m.geometry.clone()
        m.geometry.translate(-pos.x, -pos.y, -pos.z)
        m.geometry.computeBoundingSphere()
        m.geometry.computeBoundingBox()
        m.position.set(0, 0, 0)
        m.rotation.set(0, 0, 0)
        m.scale.set(1, 1, 1)
        m.frustumCulled = false
        m.userData._panelPart = true
        pivot.add(m)
      }
      root.add(pivot)
      return { pivot, dir: rotScale }
    }

    const hoodData = buildPivot('hood', groups.__PB_HOOD__, (bb, pts) => {
      // Mid-engine rear engine bay cover & front-clamshell Viper/SLR/Corvette hinge at bb.x1; standard front hood hinges at cowl bb.x0
      const hingeAtMaxX = isRearMid || isFrontHood
      const hx = hingeAtMaxX ? bb.x1 - 0.025 : bb.x0 + 0.025
      const hy = _edgeY(pts, hx, 0.08, hingeAtMaxX ? (isRearMid ? bb.y1 - 0.02 : bb.y0 + 0.08) : bb.y1 - 0.02)
      return { pos: new T.Vector3(hx, hy, 0), rotScale: hingeAtMaxX ? -1 : 1 }
    })

    const trunkData = buildPivot('trunk', groups.__PB_TRUNK__, (bb, pts) => {
      // Mid-engine front frunk hinges at rear cowl (bb.x0); standard trunk / rear hatch hinges at top/front edge (bb.x1)
      const hingeAtMinX = isRearMid
      const tx = hingeAtMinX ? bb.x0 + 0.025 : bb.x1 - 0.025
      const ty = _edgeY(pts, tx, 0.08, bb.y1 - 0.02)
      return { pos: new T.Vector3(tx, ty, 0), rotScale: hingeAtMinX ? 1 : -1 }
    })

    const res = {
      hood: hoodData?.pivot || null,
      hoodDir: hoodData?.dir ?? 1,
      trunk: trunkData?.pivot || null,
      trunkDir: trunkData?.dir ?? -1,
      doors: [],
      style: doorStyle,
    }

    for (const [key, side] of [['__PB_DOOR_L__', -1], ['__PB_DOOR_R__', 1]]) {
      const dd = buildPivot(key, groups[key], (bb, pts) => {
        const dx = bb.x1 - 0.025
        const dz = _frontDoorHingeZ(pts, bb.x1, side)
        const dy = (bb.y0 + Math.min(bb.y1, bb.y0 + 0.56)) * 0.5
        return { pos: new T.Vector3(dx, dy, dz), rotScale: side }
      })
      if (dd) res.doors.push({ pivot: dd.pivot, side })
    }

    return (root.userData._realPanels = res)
  }

  Street.attachCarInteract = (car) => {
    const T = window.__g?.THREE
    if (!T || !car?.body) return
    if (car.interact) {
      car.body.remove(car.interact.group)
      car.interact = null
    }
    const spec = car.sp
    const group = new T.Group()
    group.name = 'streetCarInteract'

    const engineBay = buildEngineBay(T, spec)
    engineBay.group.position.y -= 0.045
    const trunkBay = buildTrunkBay(T, spec)
    trunkBay.group.position.y -= 0.025
    const panels = buildHingedPanels(T, spec, engineBay, trunkBay)

    group.add(engineBay.group, trunkBay.group, panels.hoodPivot, panels.trunkPivot)
    for (const d of panels.doors) group.add(d.pivot)

    const nativeHoods = []
    if (car.model?.root) {
      car.model.root.traverse((obj) => {
        if (obj.isMesh && obj.userData.part === 'hood') {
          if (!obj.userData._origPos) {
            obj.userData._origPos = obj.position.clone()
            obj.userData._origRot = obj.rotation.clone()
          }
          nativeHoods.push(obj)
        }
      })
    }

    const cabinMat = matStd(T, 0x151821, 0.78, 0.14)
    const carpetMat = matStd(T, 0x101218, 0.92, 0.04)
    const dashMat = matStd(T, 0x181c26, 0.72, 0.18)
    const metalMat = matStd(T, 0x8e96a6, 0.28, 0.86)
    const seatCol = spec.id === 'slr' ? matStd(T, 0x7c1820, 0.65, 0.12)
      : spec.id === 'db9' ? matStd(T, 0x3b2a1e, 0.68, 0.10)
      : matStd(T, 0x20242e, 0.70, 0.10)
    const seatStitch = matStd(T, spec.id === 'e46' ? 0x2266dd : 0xc82828, 0.62, 0.15)
    const cabinGroup = new T.Group()
    // Sealed lower tub floorpan & center transmission tunnel (eliminates see-through ground when doors open!)
    addBox(T, cabinGroup, carpetMat, -0.05, 0.19, 0, 1.38, 0.045, 1.24)
    addBox(T, cabinGroup, cabinMat, -0.02, 0.30, 0, 1.26, 0.18, 0.24)
    // Center console shifter + handbrake lever
    addBox(T, cabinGroup, metalMat, 0.24, 0.44, 0, 0.03, 0.14, 0.03, 0, 0, -0.15)
    addBox(T, cabinGroup, cabinMat, 0.04, 0.42, -0.05, 0.22, 0.04, 0.035, 0, 0, 0.22)
    // Sculpted sport bucket seats (seat base + side bolsters + contoured backrest + shoulder harness loops + headrests)
    for (const s of [-0.35, 0.35]) {
      addBox(T, cabinGroup, seatCol, -0.14, 0.29, s, 0.48, 0.10, 0.40)
      for (const bz of [-0.19, 0.19]) addBox(T, cabinGroup, cabinMat, -0.14, 0.34, s + bz, 0.44, 0.10, 0.07)
      addBox(T, cabinGroup, seatCol, -0.35, 0.56, s, 0.11, 0.54, 0.36, 0, 0, 0.22)
      for (const bz of [-0.17, 0.17]) addBox(T, cabinGroup, seatStitch, -0.33, 0.56, s + bz, 0.10, 0.46, 0.05, 0, 0, 0.22)
      addBox(T, cabinGroup, cabinMat, -0.40, 0.88, s, 0.09, 0.16, 0.20, 0, 0, 0.16)
    }
    // Cockpit dashboard + binnacle hood + dual gauges + sport steering wheel (driver left -Z)
    addBox(T, cabinGroup, dashMat, 0.52, 0.62, 0, 0.32, 0.22, 1.26)
    addBox(T, cabinGroup, cabinMat, 0.44, 0.74, -0.35, 0.22, 0.12, 0.36)
    const rimMesh = new T.Mesh(new T.TorusGeometry(0.165, 0.022, 10, 26), cabinMat)
    rimMesh.position.set(0.32, 0.72, -0.35)
    rimMesh.rotation.y = Math.PI / 2
    rimMesh.rotation.x = 0.26
    cabinGroup.add(rimMesh)
    addBox(T, cabinGroup, metalMat, 0.36, 0.70, -0.35, 0.16, 0.04, 0.04, 0, 0, -0.26)
    cabinGroup.visible = false
    Street.attachSeatDoberman?.(cabinGroup, -0.04, 0.34, 0.35)
    group.add(cabinGroup)

    const isRearMid = engineBay.isRearMid ?? /^(gallardo|cayman|p997)$/.test(spec.id)
    const doorStyle = spec.body?.doors || 'standard'
    let real = null
    try {
      real = attachPreSplitPanels(T, car, isRearMid, doorStyle)
    } catch (err) {
      console.warn('real panel attach failed', spec.id, err)
    }
    if (real) {
      if (real.hood) panels.hoodPivot.visible = false
      if (real.trunk) panels.trunkPivot.visible = false
      if (real.doors.length) for (const d of panels.doors) d.pivot.visible = false
    }

    car.body.add(group)
    car.interact = {
      group, engineBay, trunkBay, panels, nativeHoods: real?.hood ? [] : nativeHoods, cabinGroup, real,
      hoodAmt: 0, trunkAmt: 0, doorsAmt: 0,
    }
  }

  Street.toggleCarPart = (part) => {
    const api = window.__g
    Street.carState[part] = !Street.carState[part]
    const on = Street.carState[part]
    const sp = api?.P?.sp
    const names = {
      hood: [on ? 'Капот открыт' : 'Капот закрыт', on ? `Двигатель ${sp?.kind || 'V8'} на виду` : 'Капот защёлкнут'],
      trunk: [
        on ? 'Багажник открыт' : 'Багажник закрыт',
        on ? (sp?.id === 'e46' ? 'Гоночный бак и каркас X-Brace' : sp?.id === 'z350' ? 'Распорка Z и багажный отсек' : 'Осмотр багажного отсека') : 'Багажник закрыт',
      ],
      doors: [on ? 'Двери открыты' : 'Двери закрыты', on ? 'Осмотр салона' : 'Двери закрыты'],
    }
    const [t, s] = names[part] || [part, '']
    api?.toast?.(t, s, 1.6)
    document.querySelectorAll(`[data-part="${part}"]`).forEach((b) => b.classList.toggle('on', on))
    return on
  }

  Street.updateCarInteract = (car, p, dt) => {
    if (!car) return
    if (!car.interact && car.body) Street.attachCarInteract(car)
    const it = car.interact
    if (!it) return

    const inCockpit = window.__g?.S?.view === 1
    if (Math.abs(p.v || 0) * 3.6 > 95) {
      if (Street.carState.doors) Street.carState.doors = false
      if (Street.carState.hood) Street.carState.hood = false
      if (Street.carState.trunk) Street.carState.trunk = false
    }

    const st = Street.carState
    it.hoodAmt = damp(it.hoodAmt, st.hood ? 1 : 0, 7.5, dt)
    it.trunkAmt = damp(it.trunkAmt, st.trunk ? 1 : 0, 7.5, dt)
    it.doorsAmt = damp(it.doorsAmt, st.doors ? 1 : 0, 7.0, dt)

    it.panels.bodyPaint.color.setHex(car.sp.color || 0x1e2530)
    const nc = Street.neons[car.sp.setup.neon || 0]
    if (nc && nc.hex) {
      it.trunkBay.neonRing.color.setHex(nc.hex)
      it.trunkBay.neonRing.emissive.setHex(nc.hex)
    }
    if (it.trunkBay.tuneGroup) {
      it.trunkBay.tuneGroup.visible = (car.sp.setup?.nitro || 0) >= 2
    }

    // Real GLB panels swing on their hinges (placeholder lids stay hidden for pre-split panels)
    const R = it.real
    if (R) {
      const ease = (x) => x * x * (3 - 2 * x)
      if (R.hood) {
        it.panels.hoodPivot.visible = false
        R.hood.rotation.z = ease(it.hoodAmt) * 0.86 * R.hoodDir
      }
      if (R.trunk) {
        it.panels.trunkPivot.visible = false
        R.trunk.rotation.z = ease(it.trunkAmt) * 0.90 * R.trunkDir
      }
      if (R.doors.length) {
        for (const fd of it.panels.doors) fd.pivot.visible = false
      }
      for (const d of R.doors) {
        const k = ease(it.doorsAmt)
        if (R.style === 'scissor') d.pivot.rotation.set(0, d.side * k * 0.16, -k * 1.15)
        else if (R.style === 'butterfly') { d.pivot.rotation.order = 'YZX'; d.pivot.rotation.set(0, d.side * k * 0.54, -k * 0.86) }
        else d.pivot.rotation.set(0, d.side * k * 1.05, 0)
      }
    }

    const hoodVis = !inCockpit && it.hoodAmt > 0.015
    it.engineBay.group.visible = hoodVis
    it.panels.hoodPivot.visible = hoodVis && !R?.hood
    if (hoodVis) {
      it.panels.hoodPivot.rotation.z = it.hoodAmt * 0.86 * it.panels.dir
      it.engineBay.group.position.y = 0.04 + it.hoodAmt * 0.14
      const rpm = (p.rpm || 0.15) * 28 + 5
      it.engineBay.fan.rotation.x += dt * rpm * 1.4
      it.engineBay.pulley.rotation.x += dt * rpm * 2.1
      const t = performance.now() * 0.001
      const vib = Street.ignitionOff ? 0 : (0.0022 + (p.throttle || 0) * 0.0038)
      it.engineBay.vib.position.y = Math.sin(t * 62) * vib
      it.engineBay.vib.rotation.x = Math.sin(t * 48) * vib * 1.5
    }
    for (const nh of it.nativeHoods) {
      nh.visible = true
      nh.position.copy(nh.userData._origPos)
      nh.rotation.copy(nh.userData._origRot)
      if (it.hoodAmt > 0.01) {
        nh.position.y += it.hoodAmt * 0.42
        nh.position.x -= it.hoodAmt * 0.18
        nh.rotation.z += it.hoodAmt * 0.62
      }
    }

    const trunkVis = !inCockpit && it.trunkAmt > 0.015
    it.trunkBay.group.visible = trunkVis
    it.panels.trunkPivot.visible = trunkVis && !R?.trunk
    if (trunkVis) {
      it.panels.trunkPivot.rotation.z = it.panels.tDir * it.trunkAmt * 0.92
      it.trunkBay.group.position.y = 0.06 + it.trunkAmt * 0.15
      if (it.trunkBay.subCones?.length && it.trunkBay.tuneGroup?.visible) {
        const beat = Math.pow(Math.abs(Math.sin(performance.now() * 0.0085)), 4) * 0.012
        for (const sc of it.trunkBay.subCones) sc.position.x = it.trunkBay.tx + 0.05 - beat
      }
    }

    const doorsVis = !inCockpit && it.doorsAmt > 0.015
    it.cabinGroup.visible = doorsVis
    for (const d of it.panels.doors) {
      d.pivot.visible = doorsVis && !R?.doors?.length
      if (doorsVis) {
        if (d.style === 'scissor') d.pivot.rotation.set(0, -d.side * it.doorsAmt * 0.16, -it.doorsAmt * 0.92)
        else if (d.style === 'butterfly') d.pivot.rotation.set(d.side * it.doorsAmt * 0.52, -d.side * it.doorsAmt * 0.55, -it.doorsAmt * 0.62)
        else d.pivot.rotation.set(0, -d.side * it.doorsAmt * 1.08, 0)
      }
    }
  }
})()
