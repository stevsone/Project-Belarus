// Interactive Car Parts: Openable Hood, Trunk & Doors + Detailed Per-Engine 3D Engine Bay & NOS Audio Trunk!
// Controls: [7] Капот · [8] Багажник · [9] Двери (works in driving, showroom & on-foot walk mode!)
;(() => {
  const clamp = (v, l = 0, h = 1) => Math.min(h, Math.max(l, v))
  const damp = (a, b, r, dt) => a + (b - a) * (1 - Math.exp(-r * dt))

  Street.carState = { hood: false, trunk: false, doors: false }

  function matStd(T, color, roughness = 0.35, metalness = 0.25, emissive = 0, ei = 0) {
    const m = new T.MeshStandardMaterial({
      color,
      roughness,
      metalness,
      side: T.DoubleSide,
    })
    if (emissive) {
      m.emissive = new T.Color(emissive)
      m.emissiveIntensity = ei
    }
    if (window.__g?.scene?.environment) m.envMap = window.__g.scene.environment
    return m
  }

  function addBox(T, parent, mat, x, y, z, w, h, d, rx = 0, ry = 0, rz = 0) {
    const m = new T.Mesh(new T.BoxGeometry(w, h, d), mat)
    m.position.set(x, y, z)
    m.rotation.set(rx, ry, rz)
    m.layers.enable(1)
    m.frustumCulled = false
    parent.add(m)
    return m
  }

  function addCyl(T, parent, mat, x, y, z, rt, rb, h, axis = 'y', seg = 16) {
    const m = new T.Mesh(new T.CylinderGeometry(rt, rb, h, seg), mat)
    m.position.set(x, y, z)
    if (axis === 'x') m.rotation.z = Math.PI / 2
    else if (axis === 'z') m.rotation.x = Math.PI / 2
    m.layers.enable(1)
    m.frustumCulled = false
    parent.add(m)
    return m
  }

  // Build bespoke 3D Engine Bay tailored to each Blacklist car's real engine architecture!
  function buildEngineBay(T, spec) {
    const g = new T.Group()
    g.name = 'streetEngineBay'
    const eng = spec.eng || 'p60'
    const isRearMid = spec.id === 'gallardo' || spec.id === 'cayman' || spec.id === 'p997'
    const isSuper = eng === 'v8muscle' || eng === 'slrV8'
    const isV10V12 = eng === 'v10' || eng === 'v10lambo' || eng === 'v12aston'
    const isI6 = eng === 'jz' || eng === 'rb26' || eng === 'is6'
    const isRotary = eng === 'rotor'
    const isI4 = eng === 'fourG' || eng === 'fsi'

    // Bay center in car coordinates (+X forward, +Y up, +Z right)
    const cx = isRearMid ? spec.len[1] * 0.54 : spec.len[0] * 0.56
    const cy = Math.min(0.68, (spec.body?.belt || 0.84) * 0.72)

    const darkBay = matStd(T, 0x11151c, 0.78, 0.22)
    const carbon = matStd(T, 0x1b2029, 0.28, 0.48)
    const alu = matStd(T, 0xcfd6de, 0.22, 0.88)
    const chrome = matStd(T, 0xeef4fa, 0.08, 0.96)
    const iron = matStd(T, 0x3b414a, 0.52, 0.72)
    const redCover = matStd(T, 0xd41c24, 0.25, 0.35)
    const goldCover = matStd(T, 0xd8a836, 0.24, 0.76)
    const blueHose = matStd(T, 0x0088ff, 0.32, 0.12)
    const ledWhite = matStd(T, 0xeef8ff, 0.1, 0.1, 0xd8f4ff, 2.2)

    const accentCover =
      spec.id === 'e46' ? carbon
        : spec.id === 'db9' || spec.id === 'gallardo' ? goldCover
          : spec.id === 'r34' || spec.id === 'evo' || spec.id === 'viper' || spec.id === 'corvette' ? redCover
            : spec.id === 'a80' ? chrome
              : redCover

    // Deep dark engine bay tub + structural shock towers
    addBox(T, g, darkBay, cx, cy - 0.14, 0, 1.08, 0.30, 1.12)
    for (const s of [-1, 1]) {
      addCyl(T, g, darkBay, cx - 0.12, cy + 0.02, s * 0.46, 0.14, 0.16, 0.24, 'y', 14)
      addCyl(T, g, alu, cx - 0.12, cy + 0.15, s * 0.46, 0.085, 0.085, 0.025, 'y', 12)
    }
    // Carbon & billet Strut Tower Brace across engine bay
    addBox(T, g, carbon, cx - 0.12, cy + 0.175, 0, 0.065, 0.028, 0.96)
    addBox(T, g, alu, cx - 0.12, cy + 0.18, 0, 0.085, 0.032, 0.16)

    // Aluminum radiator & spinning cooling fan at front of bay
    addBox(T, g, alu, cx + 0.46, cy - 0.03, 0, 0.055, 0.34, 0.78)
    const fanGroup = new T.Group()
    fanGroup.position.set(cx + 0.41, cy - 0.03, 0)
    addCyl(T, fanGroup, iron, 0, 0, 0, 0.05, 0.05, 0.04, 'x', 12)
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3
      const blade = addBox(T, fanGroup, carbon, 0, Math.sin(a) * 0.11, Math.cos(a) * 0.11, 0.014, 0.12, 0.036, a, 0.25, 0)
      blade.layers.enable(1)
    }
    g.add(fanGroup)

    // Spinning crank / supercharger pulley
    const pulleyGroup = new T.Group()
    pulleyGroup.position.set(cx + 0.28, cy + (isSuper ? 0.16 : 0.03), 0)
    addCyl(T, pulleyGroup, chrome, 0, 0, 0, 0.068, 0.068, 0.035, 'x', 16)
    addBox(T, pulleyGroup, redCover, 0.02, 0, 0, 0.01, 0.11, 0.02)
    addBox(T, pulleyGroup, redCover, 0.02, 0, 0, 0.01, 0.02, 0.11)
    g.add(pulleyGroup)

    // Main Engine Block Architecture
    const vibGroup = new T.Group()
    g.add(vibGroup)
    addBox(T, vibGroup, iron, cx, cy - 0.07, 0, 0.66, 0.26, 0.42)

    if (isI6) {
      // Iconic 2JZ-GTE / RB26DETT Twin-Turbo Inline-6!
      addBox(T, vibGroup, accentCover, cx, cy + 0.09, -0.05, 0.68, 0.10, 0.12)
      addBox(T, vibGroup, accentCover, cx, cy + 0.09, 0.08, 0.68, 0.10, 0.11)
      addBox(T, vibGroup, chrome, cx, cy + 0.135, 0.015, 0.64, 0.03, 0.05) // center spark plug cover
      // 6 intake runners curving to intake plenum
      for (let i = 0; i < 6; i++) {
        addCyl(T, vibGroup, alu, cx - 0.25 + i * 0.1, cy + 0.08, -0.22, 0.024, 0.024, 0.24, 'z', 10)
      }
      addCyl(T, vibGroup, alu, cx, cy + 0.07, -0.32, 0.065, 0.065, 0.60, 'x', 14)
      // Twin gleaming Chrome Turbocharger Snails on exhaust side!
      for (const tx of [-0.14, 0.14]) {
        addCyl(T, vibGroup, chrome, cx + tx, cy + 0.06, 0.27, 0.085, 0.085, 0.08, 'x', 16)
        addCyl(T, vibGroup, iron, cx + tx - 0.06, cy + 0.06, 0.27, 0.07, 0.07, 0.06, 'x', 14)
      }
      // Intercooler charge pipe + blue silicone couplers + cone air filter
      addCyl(T, vibGroup, chrome, cx + 0.26, cy + 0.09, 0.25, 0.032, 0.032, 0.34, 'x', 12)
      addCyl(T, vibGroup, blueHose, cx + 0.34, cy + 0.09, 0.25, 0.038, 0.038, 0.07, 'x', 12)
      addCyl(T, vibGroup, redCover, cx + 0.36, cy + 0.05, -0.30, 0.04, 0.075, 0.15, 'x', 14)
    } else if (isI4 || isRotary) {
      // 4G63 Red-Top Turbo / 13B Rotary
      addBox(T, vibGroup, accentCover, cx, cy + 0.08, 0, isRotary ? 0.34 : 0.42, 0.11, isRotary ? 0.34 : 0.56)
      for (let i = 0; i < 4; i++) {
        addCyl(T, vibGroup, chrome, cx - 0.12 + i * 0.08, cy + 0.145, 0, 0.02, 0.02, 0.46, 'z', 10)
      }
      // Big front turbo snail & BOV + blue silicone piping
      addCyl(T, vibGroup, chrome, cx + 0.24, cy + 0.06, 0.12, 0.09, 0.09, 0.09, 'z', 16)
      addCyl(T, vibGroup, blueHose, cx + 0.26, cy + 0.09, -0.18, 0.036, 0.036, 0.22, 'z', 12)
      addCyl(T, vibGroup, redCover, cx + 0.34, cy + 0.06, -0.34, 0.04, 0.07, 0.14, 'x', 12)
    } else {
      // V8 / Supercharged V8 / V10 / V12 / Flat-6 Twin-Bank Powerhouse!
      const bankLen = isV10V12 ? 0.74 : 0.62
      const cylPerBank = isV10V12 ? 5 : 4
      for (const s of [-1, 1]) {
        // Angled valve cover bank
        addBox(T, vibGroup, accentCover, cx, cy + 0.06, s * 0.22, bankLen, 0.095, 0.18, s * 0.44, 0, 0)
        // Individual chrome ignition coils / intake runners
        for (let i = 0; i < cylPerBank; i++) {
          const rx = cx - bankLen * 0.38 + (i / Math.max(1, cylPerBank - 1)) * bankLen * 0.76
          addCyl(T, vibGroup, chrome, rx, cy + 0.12, s * 0.15, 0.022, 0.022, 0.16, 'z', 10)
        }
        // Exhaust header manifolds
        addCyl(T, vibGroup, alu, cx, cy - 0.02, s * 0.36, 0.032, 0.032, bankLen * 0.9, 'x', 10)
      }
      if (isSuper) {
        // Massive ribbed chrome/black Whipple Supercharger Blower right on top of the V8!
        addBox(T, vibGroup, chrome, cx + 0.02, cy + 0.165, 0, 0.56, 0.13, 0.24)
        for (let i = -3; i <= 3; i++) {
          addBox(T, vibGroup, carbon, cx + 0.02 + i * 0.07, cy + 0.235, 0, 0.025, 0.014, 0.23)
        }
        addCyl(T, vibGroup, chrome, cx + 0.32, cy + 0.16, 0, 0.042, 0.042, 0.16, 'x', 12)
      } else {
        // Twin carbon airbox intake plenum (BMW M3 GTR P60B40 / Gallardo V10 / Viper V10 / Aston V12)
        addBox(T, vibGroup, carbon, cx, cy + 0.145, 0, bankLen * 0.88, 0.09, 0.24)
        addBox(T, vibGroup, alu, cx, cy + 0.195, 0, bankLen * 0.5, 0.014, 0.10)
        addCyl(T, vibGroup, blueHose, cx + 0.34, cy + 0.12, -0.14, 0.036, 0.036, 0.16, 'x', 12)
        addCyl(T, vibGroup, blueHose, cx + 0.34, cy + 0.12, 0.14, 0.036, 0.036, 0.16, 'x', 12)
      }
    }

    // Coolant expansion tank, billet cap, braided fuel rails, alternator belt, battery & warm LED under-hood light strips!
    addBox(T, g, matStd(T, 0x161920, 0.6, 0.2), cx - 0.34, cy - 0.02, 0.38, 0.22, 0.18, 0.18)
    addBox(T, g, redCover, cx - 0.30, cy + 0.075, 0.42, 0.045, 0.025, 0.045) // + terminal
    addCyl(T, g, matStd(T, 0xdfe6ee, 0.25, 0.1), cx - 0.34, cy + 0.01, -0.36, 0.075, 0.075, 0.14, 'y', 14)
    addCyl(T, g, goldCover, cx + 0.46, cy + 0.15, -0.22, 0.032, 0.032, 0.028, 'y', 12) // anodized billet radiator cap
    // Braided stainless fuel rails + AN red/blue fittings + alternator pulley & serpentine belt
    for (const fs of [-0.28, 0.28]) {
      addCyl(T, vibGroup, chrome, cx - 0.02, cy + 0.15, fs, 0.011, 0.011, 0.56, 'x', 10)
      addCyl(T, vibGroup, redCover, cx + 0.26, cy + 0.15, fs, 0.018, 0.018, 0.034, 'x', 10)
      addCyl(T, vibGroup, blueHose, cx - 0.30, cy + 0.15, fs, 0.018, 0.018, 0.034, 'x', 10)
    }
    addCyl(T, g, chrome, cx + 0.28, cy + 0.02, -0.18, 0.044, 0.044, 0.036, 'x', 14) // alternator pulley
    addBox(T, g, matStd(T, 0x101216, 0.85, 0.1), cx + 0.28, cy + 0.06, -0.09, 0.026, 0.02, 0.24, 0.48, 0, 0) // serpentine belt
    addBox(T, g, ledWhite, cx, cy + 0.28, -0.36, 0.62, 0.018, 0.022)
    addBox(T, g, ledWhite, cx, cy + 0.28, 0.36, 0.62, 0.018, 0.022)

    g.visible = false
    return { group: g, fan: fanGroup, pulley: pulleyGroup, vib: vibGroup, cx, cy, isRearMid }
  }

  // Build NFS Underground 2 Trunk Setup: Twin Anodized NOS Bottles + Dual Glowing Subwoofers + Amp!
  function buildTrunkBay(T, spec) {
    const g = new T.Group()
    g.name = 'streetTrunkBay'
    const tx = spec.len[1] + 0.56
    const ty = Math.min(0.68, (spec.body?.belt || 0.84) * 0.72)

    const carpet = matStd(T, 0x151820, 0.92, 0.05)
    const carbon = matStd(T, 0x1d232d, 0.26, 0.48)
    const nosBlue = matStd(T, 0x00a8ff, 0.16, 0.75, 0x005599, 0.45)
    const chrome = matStd(T, 0xe8f0f8, 0.08, 0.95)
    const neonRing = matStd(T, 0x00e8ff, 0.1, 0.1, 0x00e8ff, 2.4)
    const subCone = matStd(T, 0x1c2028, 0.45, 0.35)

    // Trunk floor & angled subwoofer enclosure
    addBox(T, g, carpet, tx, ty - 0.15, 0, 0.68, 0.05, 1.06)
    addBox(T, g, carbon, tx + 0.16, ty + 0.02, 0, 0.24, 0.32, 0.96, 0, 0, -0.22)

    // Dual 12" Glowing Subwoofers (animated bass excursion!)
    const subCones = []
    for (const s of [-0.26, 0.26]) {
      const cone = addCyl(T, g, subCone, tx + 0.04, ty + 0.02, s, 0.14, 0.09, 0.06, 'x', 20)
      subCones.push(cone)
      const ring = new T.Mesh(new T.TorusGeometry(0.145, 0.014, 10, 24), neonRing)
      ring.position.set(tx + 0.03, ty + 0.02, s)
      ring.rotation.y = Math.PI / 2
      ring.layers.enable(1)
      g.add(ring)
      addCyl(T, g, chrome, tx + 0.01, ty + 0.02, s, 0.045, 0.045, 0.02, 'x', 14)
    }

    // Twin Anodized Blue NOS Bottles with pressure gauge dials & braided stainless purge lines!
    for (const s of [-0.22, 0.22]) {
      const bottle = new T.Group()
      bottle.position.set(tx - 0.16, ty - 0.05, s)
      bottle.rotation.z = 0.25
      addCyl(T, bottle, nosBlue, 0, 0, 0, 0.072, 0.072, 0.42, 'x', 18)
      addCyl(T, bottle, chrome, 0.23, 0, 0, 0.022, 0.03, 0.07, 'x', 12)
      addCyl(T, bottle, matStd(T, 0xf2f6fa, 0.2, 0.3), 0.25, 0.042, 0, 0.024, 0.024, 0.014, 'z', 14) // NOS pressure gauge dial!
      addCyl(T, bottle, chrome, -0.10, 0, 0, 0.078, 0.078, 0.03, 'x', 16)
      addCyl(T, bottle, chrome, 0.10, 0, 0, 0.078, 0.078, 0.03, 'x', 16)
      g.add(bottle)
    }

    // Center Chrome Power Amplifier + LED VU Equalizer Bars + RCA Harness
    addBox(T, g, chrome, tx - 0.16, ty - 0.11, 0, 0.26, 0.045, 0.24)
    for (let bi = -2; bi <= 2; bi++) {
      addBox(T, g, neonRing, tx - 0.16, ty - 0.084, bi * 0.036, 0.18, 0.008, 0.016)
    }

    g.visible = false
    return { group: g, neonRing, subCones, tx, ty }
  }

  // Build sculpted hinged cutaway Hood, Trunk Lid & Doors (with hydraulic struts & interior door panels!)
  function buildHingedPanels(T, spec, engineInfo, trunkInfo) {
    const paintHex = spec.color || 0x1e2530
    const bodyPaint = matStd(T, paintHex, 0.16, 0.36)
    const carbon = matStd(T, 0x1a1f28, 0.24, 0.48)
    const darkTrim = matStd(T, 0x141820, 0.72, 0.22)
    const chrome = matStd(T, 0xe0e8f0, 0.12, 0.92)
    const glass = new T.MeshStandardMaterial({
      color: 0x0b1624, roughness: 0.08, metalness: 0.25, transparent: true, opacity: 0.48, side: T.DoubleSide,
    })

    // 1. Hinged Hood Lid (pivots around cowl at rear of hood)
    const hoodPivot = new T.Group()
    const hx = engineInfo.isRearMid ? engineInfo.cx + 0.56 : engineInfo.cx - 0.56
    const hy = engineInfo.cy + 0.22
    hoodPivot.position.set(hx, hy, 0)
    const dir = engineInfo.isRearMid ? -1 : 1
    const hoodLid = addBox(T, hoodPivot, carbon, dir * 0.56, 0.02, 0, 1.12, 0.038, 1.16)
    // Aggressive carbon hood vents
    addBox(T, hoodPivot, darkTrim, dir * 0.46, 0.042, -0.28, 0.32, 0.015, 0.22)
    addBox(T, hoodPivot, darkTrim, dir * 0.46, 0.042, 0.28, 0.32, 0.015, 0.22)
    hoodPivot.visible = false

    // 2. Hinged Trunk Lid (pivots near rear window)
    const trunkPivot = new T.Group()
    trunkPivot.position.set(trunkInfo.tx + 0.36, trunkInfo.ty + 0.24, 0)
    const trunkLid = addBox(T, trunkPivot, bodyPaint, -0.34, 0.02, 0, 0.68, 0.038, 1.08)
    // GT Carbon wing mounted on trunk lid
    addBox(T, trunkPivot, carbon, -0.60, 0.16, 0, 0.18, 0.024, 1.24)
    addBox(T, trunkPivot, darkTrim, -0.58, 0.09, -0.38, 0.12, 0.13, 0.025)
    addBox(T, trunkPivot, darkTrim, -0.58, 0.09, 0.38, 0.12, 0.13, 0.025)
    trunkPivot.visible = false

    // 3. Hinged Left & Right Sculpted Doors (with inner leather cards, armrest, speaker, window & butterfly/scissor mode for SLR/Gallardo!)
    const doors = []
    const doorStyle = spec.body?.doors || 'standard'
    const doorPivotX = 0.62
    const doorY = 0.54
    const halfW = spec.wid * 0.96
    for (const side of [-1, 1]) {
      const pivot = new T.Group()
      pivot.position.set(doorPivotX, doorY, side * halfW)
      // Outer painted door skin
      addBox(T, pivot, bodyPaint, -0.52, 0.04, side * 0.025, 1.06, 0.52, 0.055)
      // Inner Alcantara door card + carbon trim + speaker grille
      addBox(T, pivot, darkTrim, -0.52, 0.04, -side * 0.025, 1.02, 0.48, 0.045)
      addBox(T, pivot, carbon, -0.50, 0.12, -side * 0.052, 0.72, 0.06, 0.025)
      addBox(T, pivot, chrome, -0.22, 0.12, -side * 0.06, 0.14, 0.032, 0.025) // door handle
      addCyl(T, pivot, chrome, -0.18, -0.09, -side * 0.052, 0.085, 0.085, 0.015, 'z', 14) // speaker
      // Frameless tinted side glass
      addBox(T, pivot, glass, -0.56, 0.44, 0, 0.88, 0.34, 0.014)
      pivot.visible = false
      doors.push({ pivot, side, style: doorStyle })
    }

    return { hoodPivot, hoodLid, trunkPivot, trunkLid, doors, bodyPaint, dir }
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
    const trunkBay = buildTrunkBay(T, spec)
    const panels = buildHingedPanels(T, spec, engineBay, trunkBay)

    group.add(engineBay.group)
    group.add(trunkBay.group)
    group.add(panels.hoodPivot)
    group.add(panels.trunkPivot)
    for (const d of panels.doors) group.add(d.pivot)

    // Detect any native separated GLB hood / trunk / door meshes so we lift them smoothly too!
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

    // Subtle interior cabin seats & glowing sill strip visible when doors open
    const cabinMat = matStd(T, 0x161a24, 0.78, 0.15)
    const seatRed = matStd(T, 0x991822, 0.65, 0.12)
    const cabinGroup = new T.Group()
    for (const s of [-0.36, 0.36]) {
      // Bucket racing seats visible inside cabin
      addBox(T, cabinGroup, cabinMat, -0.18, 0.34, s, 0.48, 0.12, 0.42)
      addBox(T, cabinGroup, seatRed, -0.36, 0.62, s, 0.12, 0.56, 0.38, 0, 0, 0.22)
      addBox(T, cabinGroup, cabinMat, -0.38, 0.94, s, 0.10, 0.16, 0.20, 0, 0, 0.18)
    }
    cabinGroup.visible = false
    group.add(cabinGroup)

    car.body.add(group)
    car.interact = {
      group,
      engineBay,
      trunkBay,
      panels,
      nativeHoods,
      cabinGroup,
      hoodAmt: 0,
      trunkAmt: 0,
      doorsAmt: 0,
    }
  }

  Street.toggleCarPart = (part) => {
    const api = window.__g
    Street.carState[part] = !Street.carState[part]
    const on = Street.carState[part]
    const names = {
      hood: [on ? 'Капот открыт' : 'Капот закрыт', on ? `Двигатель ${api?.P?.sp?.kind || 'V8'} на виду` : 'Капот защёлкнут'],
      trunk: [on ? 'Багажник открыт' : 'Багажник закрыт', on ? 'Баллоны NOS и сабвуферы' : 'Багажник закрыт'],
      doors: [on ? 'Двери открыты' : 'Двери закрыты', on ? 'Осмотр салона' : 'Двери закрыты'],
    }
    const [t, s] = names[part] || [part, '']
    api?.toast?.(t, s, 1.6)
    document.querySelector(`[data-part="${part}"]`)?.classList.toggle('on', on)
    return on
  }

  Street.updateCarInteract = (car, p, dt) => {
    if (!car) return
    if (!car.interact && car.body) Street.attachCarInteract(car)
    const it = car.interact
    if (!it) return

    const inCockpit = window.__g?.S?.view === 1
    // Auto-close open doors/hood gently if player rockets past 95 km/h
    if (Math.abs(p.v || 0) * 3.6 > 95) {
      if (Street.carState.doors) Street.carState.doors = false
      if (Street.carState.hood) Street.carState.hood = false
      if (Street.carState.trunk) Street.carState.trunk = false
    }

    const st = Street.carState
    it.hoodAmt = damp(it.hoodAmt, st.hood ? 1 : 0, 7.5, dt)
    it.trunkAmt = damp(it.trunkAmt, st.trunk ? 1 : 0, 7.5, dt)
    it.doorsAmt = damp(it.doorsAmt, st.doors ? 1 : 0, 7.0, dt)

    // Keep painted panels synced with car color & neon
    it.panels.bodyPaint.color.setHex(car.sp.color || 0x1e2530)
    const nc = Street.neons[car.sp.setup.neon || 0]
    if (nc && nc.hex) {
      it.trunkBay.neonRing.color.setHex(nc.hex)
      it.trunkBay.neonRing.emissive.setHex(nc.hex)
    }

    // 1. Hood + Live Spinning Engine Bay
    const hoodVis = !inCockpit && it.hoodAmt > 0.015
    it.engineBay.group.visible = hoodVis
    it.panels.hoodPivot.visible = hoodVis
    if (hoodVis) {
      const openAngle = it.hoodAmt * 0.86 * it.panels.dir
      it.panels.hoodPivot.rotation.z = openAngle
      // Lift engine bay slightly into crisp inspection view above merged GLB hood surfaces
      it.engineBay.group.position.y = 0.04 + it.hoodAmt * 0.14
      const rpm = (p.rpm || 0.15) * 28 + 5
      it.engineBay.fan.rotation.x += dt * rpm * 1.4
      it.engineBay.pulley.rotation.x += dt * rpm * 2.1
      const t = performance.now() * 0.001
      const vib = 0.0025 + (p.throttle || 0) * 0.004
      it.engineBay.vib.position.y = Math.sin(t * 62) * vib
      it.engineBay.vib.rotation.x = Math.sin(t * 48) * vib * 1.6
    }
    // Also hinge any native separated GLB hood mesh cleanly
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

    // 2. Trunk + Twin NOS Bottles & Live Bass-Pulsing Glowing Subwoofers
    const trunkVis = !inCockpit && it.trunkAmt > 0.015
    it.trunkBay.group.visible = trunkVis
    it.panels.trunkPivot.visible = trunkVis
    if (trunkVis) {
      it.panels.trunkPivot.rotation.z = -it.trunkAmt * 0.95
      it.trunkBay.group.position.y = 0.06 + it.trunkAmt * 0.16
      if (it.trunkBay.subCones) {
        const beat = Math.pow(Math.abs(Math.sin(performance.now() * 0.0085)), 4) * 0.014
        for (const sc of it.trunkBay.subCones) sc.position.x = it.trunkBay.tx + 0.04 - beat
      }
    }

    // 3. Doors (Standard Swing, Scissor on Gallardo, Butterfly on SLR McLaren!)
    const doorsVis = !inCockpit && it.doorsAmt > 0.015
    it.cabinGroup.visible = doorsVis
    for (const d of it.panels.doors) {
      d.pivot.visible = doorsVis
      if (doorsVis) {
        if (d.style === 'scissor') {
          d.pivot.rotation.set(0, -d.side * it.doorsAmt * 0.16, -it.doorsAmt * 0.92)
        } else if (d.style === 'butterfly') {
          d.pivot.rotation.set(d.side * it.doorsAmt * 0.52, -d.side * it.doorsAmt * 0.55, -it.doorsAmt * 0.62)
        } else {
          d.pivot.rotation.set(0, -d.side * it.doorsAmt * 1.08, 0)
        }
      }
    }
  }
})()
