// Modern Belarusian Railway (БЧ) & Minsk-Moscow (РЖД) Trains + Station Yard Infrastructure
// Authentic rolling stock liveries verified via Belarusian Railway specs:
// - Stadler FLIRT ЭПг («Городские линии», «Астра»): White + Bright Orange (4 cars)
// - Stadler FLIRT ЭПр («Региональные бизнес-класс», «Крокус»): White + Sky Blue / Cobalt (5 cars)
// - Stadler FLIRT ЭПм (InterCity, wide FLIRT 3): White + Deep Crimson-Red & Charcoal (5 cars)
// - «Ласточка» ЭС1П (РЖД/БЧ Minsk <-> Moscow): Metallic Silver-Grey + Signature RZD Red Stripe (5 cars)
;(() => {
  window.Street = window.Street || {}
  const PI = Math.PI

  // Global deduplicated OBB collision barriers: { key, x, z, a, hl, hw, maxY }
  // Prevents cars from EVER driving onto active railway tracks or clipping into station terminals/malls!
  Street.barriers = Street.barriers || []
  const barrierMap = new Map()
  Street.addBarrier = (key, x, z, a, hl, hw, maxY = Infinity) => {
    const rec = { key, x, z, a, hl, hw, maxY }
    if (barrierMap.has(key)) {
      const idx = barrierMap.get(key)
      Street.barriers[idx] = rec
    } else {
      barrierMap.set(key, Street.barriers.length)
      Street.barriers.push(rec)
    }
  }

  // Exposes live intercity rail trains for the fullscreen M-map (worldmap.js)
  Street.mapTrains = [
    { id: 'es1p', short: 'ЭС1П', name: 'Ласточка Минск–Москва', railIdx: 0, phase: 0.14, mapSpeed: 0.0085, col: '#dc2626' },
    { id: 'epr_orsha', short: 'ЭПр', name: 'Stadler ЭПр Минск–Орша', railIdx: 0, phase: 0.72, mapSpeed: 0.0068, col: '#0284c7' },
    { id: 'epr_brest', short: 'ЭПр', name: 'Stadler ЭПр Минск–Брест', railIdx: 1, phase: 0.25, mapSpeed: 0.0072, col: '#0284c7' },
    { id: 'epr_grodno', short: 'ЭПр', name: 'Stadler ЭПр Минск–Гродно', railIdx: 2, phase: 0.45, mapSpeed: 0.0064, col: '#0284c7' },
    { id: 'epm_gomel', short: 'ЭПм', name: 'Stadler ЭПм Минск–Гомель', railIdx: 3, phase: 0.30, mapSpeed: 0.0078, col: '#be123c' },
    { id: 'epg_vit', short: 'ЭПг', name: 'Stadler БЧ Витебск', railIdx: 4, phase: 0.55, mapSpeed: 0.009, col: '#ea580c' },
    { id: 'epg_mog', short: 'ЭПг', name: 'Stadler БЧ Могилёв', railIdx: 5, phase: 0.18, mapSpeed: 0.009, col: '#ea580c' },
  ]

  const TRAIN_SPECS = {
    epg: {
      label: 'ЭПг', dest: 'МІНСК — ЗАСЛАЎЕ', cars: 4, carLen: 16.4, bodyH: 3.12, bodyW: 3.22,
      base: 0xf4f6f9, stripe: 0xf26419, nose: 0xf26419, skirt: 0x3b424c, roof: 0xd9e0e8, seat: 0xd95f18,
    },
    epr: {
      label: 'ЭПр', dest: 'МІНСК — БРЭСТ', cars: 5, carLen: 16.8, bodyH: 3.16, bodyW: 3.26,
      base: 0xf4f7fb, stripe: 0x0b74d6, nose: 0x0b74d6, skirt: 0x323b46, roof: 0xdbe4ef, seat: 0x0f5ca8,
    },
    epm: {
      label: 'ЭПм', dest: 'МІНСК — ГОМЕЛЬ', cars: 5, carLen: 17.6, bodyH: 3.24, bodyW: 3.38,
      base: 0xf1f3f6, stripe: 0xb91c2c, nose: 0x22262e, skirt: 0x262a32, roof: 0x333842, seat: 0x991b2b,
    },
    lastochka: {
      label: 'ЭС1П', dest: 'МІНСК — МАСКВА', cars: 5, carLen: 18.2, bodyH: 3.26, bodyW: 3.36,
      base: 0xcbd3dc, stripe: 0xd81f26, nose: 0xd81f26, skirt: 0x3a4048, roof: 0x8b95a2, seat: 0xb82428,
    },
  }

  const texCache = {}
  function makeSignTex(T, text, fg, bg, w = 512, h = 96, font = '800 42px Manrope, Arial, sans-serif') {
    const k = `${text}|${fg}|${bg}|${w}|${h}`
    if (texCache[k]) return texCache[k]
    const c = document.createElement('canvas'); c.width = w; c.height = h
    const g = c.getContext('2d')
    g.fillStyle = bg; g.fillRect(0, 0, w, h)
    g.fillStyle = fg; g.font = font; g.textAlign = 'center'; g.textBaseline = 'middle'
    g.fillText(text, w * 0.5, h * 0.53, w - 24)
    const tx = new T.CanvasTexture(c)
    tx.anisotropy = 4
    tx.colorSpace = T.SRGBColorSpace
    return (texCache[k] = tx)
  }

  function makeTrainSideTex(T, spec) {
    const k = `side_${spec.label}`
    if (texCache[k]) return texCache[k]
    const c = document.createElement('canvas'); c.width = 1024; c.height = 256
    const g = c.getContext('2d')
    const toHex = (n) => '#' + n.toString(16).padStart(6, '0')
    // Main upper white/silver body
    g.fillStyle = toHex(spec.base); g.fillRect(0, 0, 1024, 256)
    // Lower skirt band
    g.fillStyle = toHex(spec.skirt); g.fillRect(0, 212, 1024, 44)
    // Corporate bold Stadler/Lastochka horizontal accent stripe
    g.fillStyle = toHex(spec.stripe)
    if (spec.label === 'ЭС1П') {
      g.fillRect(0, 166, 1024, 28)
      g.fillStyle = '#e5252c'
      g.beginPath(); g.moveTo(0, 166); g.lineTo(140, 118); g.lineTo(185, 118); g.lineTo(65, 166); g.closePath(); g.fill()
      g.fillStyle = '#181c22'; g.fillRect(0, 46, 1024, 108)
    } else if (spec.label === 'ЭПм') {
      g.fillRect(0, 152, 1024, 52)
      g.fillStyle = '#242932'; g.fillRect(0, 38, 1024, 114)
      g.fillStyle = toHex(spec.stripe); g.fillRect(0, 22, 1024, 16)
    } else {
      g.fillRect(0, 162, 1024, 44)
      g.fillStyle = toHex(spec.stripe); g.fillRect(0, 18, 1024, 14)
      g.fillStyle = '#1c2430'; g.fillRect(0, 48, 1024, 102)
    }
    // Warm softly-lit passenger windows with seat silhouettes inside dark ribbon
    for (let wx = 44; wx < 980; wx += 116) {
      if (wx > 390 && wx < 560) continue // double-leaf passenger boarding doors
      const grad = g.createLinearGradient(wx, 54, wx, 148)
      grad.addColorStop(0, '#182433'); grad.addColorStop(0.55, '#2b3e52'); grad.addColorStop(1, '#585244')
      g.fillStyle = grad
      g.beginPath(); g.roundRect(wx, 56, 98, 92, 8); g.fill()
      // Subtle interior warm lamp glow reflection at top of window
      g.fillStyle = 'rgba(255, 240, 200, 0.42)'
      g.fillRect(wx + 8, 60, 82, 10)
    }
    // Sliding passenger doors with vertical glass panes & yellow wheelchair accessibility icon
    for (const dx of [405, 482]) {
      g.fillStyle = toHex(spec.stripe)
      g.fillRect(dx, 44, 72, 174)
      g.fillStyle = '#233244'; g.beginPath(); g.roundRect(dx + 14, 58, 44, 92, 6); g.fill()
      g.strokeStyle = '#11161c'; g.lineWidth = 3; g.strokeRect(dx, 44, 72, 174)
    }
    // BCh / RZD badge text
    g.fillStyle = spec.label === 'ЭС1П' ? '#ffffff' : '#111827'
    g.font = '900 22px Unbounded, Arial Black, sans-serif'
    g.textAlign = 'left'; g.fillText(spec.label === 'ЭС1П' ? 'РЖД · БЧ  ЛАСТОЧКА' : `БЧ · STADLER ${spec.label}`, 24, 240)
    const tx = new T.CanvasTexture(c)
    tx.anisotropy = 4
    tx.colorSpace = T.SRGBColorSpace
    return (texCache[k] = tx)
  }

  function buildTrainMesh(T, specKey) {
    const spec = TRAIN_SPECS[specKey]
    const group = new T.Group()
    const env = window.__g?.scene?.environment || null
    const baseMat = new T.MeshStandardMaterial({ color: spec.base, roughness: 0.24, metalness: 0.22, envMap: env })
    const sideMat = new T.MeshStandardMaterial({ map: makeTrainSideTex(T, spec), roughness: 0.22, metalness: 0.26, envMap: env })
    const noseMat = new T.MeshStandardMaterial({ color: spec.nose, roughness: 0.22, metalness: 0.28, envMap: env })
    const roofMat = new T.MeshStandardMaterial({ color: spec.roof, roughness: 0.42, metalness: 0.30 })
    const darkMat = new T.MeshStandardMaterial({ color: 0x161a22, roughness: 0.72, metalness: 0.30 })
    const glassMat = new T.MeshStandardMaterial({ color: 0x0f1a26, roughness: 0.08, metalness: 0.65, envMap: env })
    const hlMat = new T.MeshBasicMaterial({ color: 0xfff8e6 })
    const tailMat = new T.MeshBasicMaterial({ color: 0xff2222 })
    const pantoMat = new T.MeshStandardMaterial({ color: specKey === 'lastochka' ? 0xd81f26 : 0xe52528, roughness: 0.32, metalness: 0.55 })
    const ledMat = new T.MeshBasicMaterial({ map: makeSignTex(T, spec.dest, '#ffd15c', '#0b0e14', 512, 80, '800 34px Manrope, Arial, sans-serif') })
    const wheels = []
    const wGeo = new T.CylinderGeometry(0.42, 0.42, 0.18, 12); wGeo.rotateX(PI / 2)
    const wMat = new T.MeshStandardMaterial({ color: 0x262c34, roughness: 0.55, metalness: 0.78 })

    const gap = 0.78
    const totalLen = spec.cars * spec.carLen + (spec.cars - 1) * gap
    const matsCar = [baseMat, baseMat, roofMat, darkMat, sideMat, sideMat]

    for (let i = 0; i < spec.cars; i++) {
      const cx = totalLen * 0.5 - spec.carLen * 0.5 - i * (spec.carLen + gap)
      const isLead = i === 0
      const isTail = i === spec.cars - 1
      const car = new T.Group()
      car.position.set(cx, 0, 0)

      // Main sculpted carbody shell (above floor y=0.92, rail top at y=0.22)
      const body = new T.Mesh(new T.BoxGeometry(spec.carLen, spec.bodyH, spec.bodyW), matsCar)
      body.position.set(0, 0.92 + spec.bodyH * 0.5, 0)
      car.add(body)

      // Curved aerodynamic roof fairing + HVAC pods
      const rCap = new T.Mesh(new T.CylinderGeometry(spec.bodyW * 0.49, spec.bodyW * 0.49, spec.carLen - 0.12, 12, 1, false, 0, PI), roofMat)
      rCap.rotation.z = PI / 2; rCap.rotation.x = -PI / 2
      rCap.scale.set(1, 1, 0.24)
      rCap.position.set(0, 0.92 + spec.bodyH - 0.04, 0)
      car.add(rCap)
      for (const hx of [-spec.carLen * 0.28, spec.carLen * 0.26]) {
        const pod = new T.Mesh(new T.BoxGeometry(2.6, 0.34, 2.0), roofMat)
        pod.position.set(hx, 0.92 + spec.bodyH + 0.32, 0); car.add(pod)
      }

      // Pantograph on car 1 & car (n-2)
      if (i === 1 || (spec.cars >= 5 && i === spec.cars - 2)) {
        const pb = new T.Mesh(new T.BoxGeometry(1.4, 0.16, 1.3), darkMat)
        pb.position.set(0, 0.92 + spec.bodyH + 0.36, 0); car.add(pb)
        const a1 = new T.Mesh(new T.BoxGeometry(0.09, 1.55, 0.09), pantoMat)
        a1.position.set(-0.35, 0.92 + spec.bodyH + 1.02, 0); a1.rotation.z = -0.46; car.add(a1)
        const a2 = new T.Mesh(new T.BoxGeometry(0.09, 1.55, 0.09), pantoMat)
        a2.position.set(0.35, 0.92 + spec.bodyH + 1.02, 0); a2.rotation.z = 0.46; car.add(a2)
        const bar = new T.Mesh(new T.BoxGeometry(0.14, 0.08, 1.9), darkMat)
        bar.position.set(0, 0.92 + spec.bodyH + 1.72, 0); car.add(bar)
      }

      // Accordion flexible gangway bellows between cars
      if (i < spec.cars - 1) {
        const blw = new T.Mesh(new T.BoxGeometry(gap + 0.12, spec.bodyH - 0.34, spec.bodyW - 0.36), darkMat)
        blw.position.set(-(spec.carLen * 0.5 + gap * 0.5), 0.92 + (spec.bodyH - 0.14) * 0.5, 0)
        car.add(blw)
      }

      // Sleek aerodynamic sloped driver cab nose on lead (+X) & rear (-X) cars
      const addCabNose = (dir) => {
        const nx = dir * (spec.carLen * 0.5 + 0.95)
        const nose = new T.Mesh(new T.BoxGeometry(2.1, spec.bodyH * 0.72, spec.bodyW - 0.12), noseMat)
        nose.position.set(nx - dir * 0.25, 0.92 + spec.bodyH * 0.38, 0)
        car.add(nose)
        const slope = new T.Mesh(new T.BoxGeometry(2.4, 1.6, spec.bodyW - 0.18), glassMat)
        slope.position.set(nx - dir * 0.55, 0.92 + spec.bodyH * 0.68, 0)
        slope.rotation.z = dir * 0.54
        car.add(slope)
        const snowplow = new T.Mesh(new T.BoxGeometry(1.4, 0.52, spec.bodyW - 0.28), darkMat)
        snowplow.position.set(nx + dir * 0.15, 0.62, 0)
        snowplow.rotation.z = dir * -0.32
        car.add(snowplow)
        // Scharfenberg automatic coupler
        const coup = new T.Mesh(new T.BoxGeometry(0.95, 0.28, 0.36), darkMat)
        coup.position.set(nx + dir * 0.92, 0.96, 0); car.add(coup)
        // LED destination board above windshield
        const led = new T.Mesh(new T.PlaneGeometry(1.85, 0.28), ledMat)
        led.position.set(nx - dir * 0.08, 0.92 + spec.bodyH * 0.88, 0)
        led.rotation.y = dir > 0 ? PI / 2 : -PI / 2
        car.add(led)
        // Recessed anthracite headlamp bezel, bright LED clusters, front series badge & twin grab handles
        const bezel = new T.Mesh(new T.BoxGeometry(0.16, 0.44, spec.bodyW - 0.34), darkMat)
        bezel.position.set(nx + dir * 0.72, 1.40, 0); car.add(bezel)
        const noseBadge = new T.Mesh(
          new T.PlaneGeometry(1.18, 0.28),
          new T.MeshBasicMaterial({ map: makeSignTex(T, spec.label, '#ffffff', '#141920', 256, 64, '900 38px Unbounded, Arial Black, sans-serif') })
        )
        noseBadge.position.set(nx + dir * 0.82, 1.40, 0)
        noseBadge.rotation.y = dir > 0 ? PI / 2 : -PI / 2
        car.add(noseBadge)
        const lMat = dir > 0 ? hlMat : tailMat
        for (const lz of [-0.98, 0.98]) {
          const lm = new T.Mesh(new T.BoxGeometry(0.12, 0.16, 0.38), lMat)
          lm.position.set(nx + dir * 0.80, 1.40, lz); car.add(lm)
          const hi = new T.Mesh(new T.BoxGeometry(0.10, 0.08, 0.28), dir > 0 ? hlMat : darkMat)
          hi.position.set(nx + dir * 0.81, 1.24, lz); car.add(hi)
        }
        // Subtle lower white/silver fairing apron wrapping around coupler
        const lip = new T.Mesh(new T.BoxGeometry(0.32, 0.16, spec.bodyW - 0.42), roofMat)
        lip.position.set(nx + dir * 0.76, 1.88, 0); car.add(lip)
        if (dir > 0) {
          const topHl = new T.Mesh(new T.BoxGeometry(0.12, 0.16, 0.34), hlMat)
          topHl.position.set(nx - 0.05, 0.92 + spec.bodyH + 0.14, 0); car.add(topHl)
        }
      }
      if (isLead) addCabNose(1)
      if (isTail) addCabNose(-1)

      // Bogies + spinning steel rail wheels (1520 mm broad gauge)
      for (const bx of [-spec.carLen * 0.36, spec.carLen * 0.36]) {
        const frame = new T.Mesh(new T.BoxGeometry(2.6, 0.34, 2.15), darkMat)
        frame.position.set(bx, 0.56, 0); car.add(frame)
        for (const ax of [-0.88, 0.88]) {
          for (const sz of [-0.76, 0.76]) {
            const wh = new T.Mesh(wGeo, wMat)
            wh.position.set(bx + ax, 0.52, sz)
            car.add(wh); wheels.push(wh)
          }
        }
      }
      group.add(car)
    }

    group.traverse((o) => { if (o.isMesh) { o.layers.enable(1); o.frustumCulled = false } })
    return { group, wheels, totalLen }
  }

  // Build authentic railway corridor (ballast bed, twin 1520mm steel rails, instanced concrete sleepers, catenary H-gantries, passenger platforms!)
  function buildStationYard(T, cx, cz, angle, halfLen, trackOffsets, platOffsets, stationTitle, fenceZBounds = null) {
    const grp = new T.Group()
    grp.rotation.y = -angle
    const ballastMat = new T.MeshStandardMaterial({ color: 0x56544e, roughness: 0.98, polygonOffset: true, polygonOffsetFactor: -1 })
    const sleeperMat = new T.MeshStandardMaterial({ color: 0x8b8982, roughness: 0.92 })
    const railMat = new T.MeshStandardMaterial({ color: 0xbac2cc, roughness: 0.28, metalness: 0.86 })
    const mastMat = new T.MeshStandardMaterial({ color: 0x4b525a, roughness: 0.55, metalness: 0.65 })
    const wireMat = new T.MeshBasicMaterial({ color: 0x1b2028 })
    const platMat = new T.MeshStandardMaterial({ color: 0x9fa3a8, roughness: 0.86 })
    const edgeMat = new T.MeshStandardMaterial({ color: 0xf0c419, roughness: 0.55 })
    const glassMat = new T.MeshStandardMaterial({ color: 0x7fb4d8, roughness: 0.14, metalness: 0.35, transparent: true, opacity: 0.42, depthWrite: false })

    const len = halfLen * 2
    const minT = Math.min(...trackOffsets) - 4.5
    const maxT = Math.max(...trackOffsets) + 4.5

    // 1. Gravel Ballast Bed
    const bed = new T.Mesh(new T.BoxGeometry(len, 0.24, maxT - minT), ballastMat)
    bed.position.set(0, -0.02, (minT + maxT) * 0.5)
    grp.add(bed)

    // 2. Twin Steel Rails (1.52m broad gauge) + Instanced Concrete Sleepers along all tracks
    const sleeperCount = trackOffsets.length * Math.floor(len / 4.2)
    const slGeo = new T.BoxGeometry(0.32, 0.10, 2.45)
    const slMesh = new T.InstancedMesh(slGeo, sleeperMat, sleeperCount)
    const dummy = new T.Object3D()
    let si = 0
    for (const tz of trackOffsets) {
      for (const sd of [-0.76, 0.76]) {
        const rail = new T.Mesh(new T.BoxGeometry(len, 0.14, 0.11), railMat)
        rail.position.set(0, 0.16, tz + sd)
        grp.add(rail)
      }
      for (let x = -halfLen + 2; x < halfLen - 2 && si < sleeperCount; x += 4.2) {
        dummy.position.set(x, 0.08, tz); dummy.updateMatrix()
        slMesh.setMatrixAt(si++, dummy.matrix)
      }
      // Overhead 25 kV AC railway catenary: lower contact wire + upper messenger/carrier cable + vertical droppers!
      const wire = new T.Mesh(new T.BoxGeometry(len, 0.04, 0.04), wireMat)
      wire.position.set(0, 5.95, tz); grp.add(wire)
      const carrier = new T.Mesh(new T.BoxGeometry(len, 0.032, 0.032), wireMat)
      carrier.position.set(0, 6.88, tz); grp.add(carrier)
    }
    const dropGeo = new T.BoxGeometry(0.025, 0.96, 0.025)
    const dropCount = trackOffsets.length * Math.floor(len / 22)
    const dropMesh = new T.InstancedMesh(dropGeo, wireMat, dropCount)
    let di = 0
    for (const tz of trackOffsets) {
      for (let x = -halfLen + 11; x < halfLen - 11 && di < dropCount; x += 22) {
        dummy.position.set(x, 6.42, tz); dummy.updateMatrix()
        dropMesh.setMatrixAt(di++, dummy.matrix)
      }
    }
    dropMesh.count = di; dropMesh.instanceMatrix.needsUpdate = true
    grp.add(dropMesh)
    slMesh.instanceMatrix.needsUpdate = true
    grp.add(slMesh)

    // 3. Steel Catenary H-Gantries spanning the yard
    for (let x = -halfLen + 40; x <= halfLen - 40; x += 110) {
      for (const gz of [minT - 0.6, maxT + 0.6]) {
        const mast = new T.Mesh(new T.BoxGeometry(0.42, 7.6, 0.42), mastMat)
        mast.position.set(x, 3.8, gz); grp.add(mast)
      }
      const beam = new T.Mesh(new T.BoxGeometry(0.36, 0.46, maxT - minT + 1.8), mastMat)
      beam.position.set(x, 7.15, (minT + maxT) * 0.5); grp.add(beam)
    }

    // 4. Raised Concrete Passenger Platforms + Yellow Tactile Stripes + Glass Canopies + LED Track Boards!
    for (const p of platOffsets) {
      const pLen = p.len || 240
      const slab = new T.Mesh(new T.BoxGeometry(pLen, 1.04, p.w || 5.2), platMat)
      slab.position.set(0, 0.48, p.z); grp.add(slab)
      for (const sd of [-1, 1]) {
        const stripe = new T.Mesh(new T.BoxGeometry(pLen - 2, 0.04, 0.34), edgeMat)
        stripe.position.set(0, 1.02, p.z + sd * ((p.w || 5.2) * 0.5 - 0.42)); grp.add(stripe)
      }
      // Modern canopy over central 110m of platform
      const can = new T.Mesh(new T.BoxGeometry(110, 0.18, (p.w || 5.2) - 0.4), glassMat)
      can.position.set(0, 4.35, p.z); grp.add(can)
      for (let px = -46; px <= 46; px += 18.4) {
        const col = new T.Mesh(new T.CylinderGeometry(0.14, 0.16, 3.4, 8), mastMat)
        col.position.set(px, 2.7, p.z); grp.add(col)
      }
      if (p.label) {
        const board = new T.Mesh(
          new T.BoxGeometry(5.6, 0.85, 0.24),
          new T.MeshBasicMaterial({ map: makeSignTex(T, `${stationTitle} · ${p.label}`, '#ffffff', '#0b3c7c', 512, 84, '800 32px Manrope, Arial, sans-serif') })
        )
        board.position.set(0, 3.45, p.z); grp.add(board)
      }
    }

    // 5. Authentic Railway Perimeter Safety Fencing (grounded concrete skirt + galvanized steel posts & mesh panels)
    // Buried bottom skirt (-3.2m) hugs sloped terrain seamlessly with zero floating gap anywhere along the yard!
    const fPlinthMat = new T.MeshStandardMaterial({ color: 0x6c7076, roughness: 0.92 })
    const fSteelMat = new T.MeshStandardMaterial({ color: 0x4b525c, roughness: 0.48, metalness: 0.62 })
    const fPanelMat = new T.MeshStandardMaterial({ color: 0x8b949e, roughness: 0.42, metalness: 0.55, transparent: true, opacity: 0.44 })
    const fMinZ = fenceZBounds ? fenceZBounds[0] : (minT - 0.5)
    const fMaxZ = fenceZBounds ? fenceZBounds[1] : (maxT + 0.5)
    // Keep fence span strictly clear of station/service buildings (Minsk south fence stops cleanly along rail yard edge)
    const fSpans = fenceZBounds
      ? [{ z: fMinZ, x0: -440, x1: 440 }, { z: fMaxZ, x0: -250, x1: 280 }]
      : [{ z: fMinZ, x0: -440, x1: 440 }, { z: fMaxZ, x0: -440, x1: 440 }]
    const postGeo = new T.BoxGeometry(0.11, 2.25, 0.11)
    let totalPosts = 0
    for (const sp of fSpans) totalPosts += Math.floor((sp.x1 - sp.x0) / 6.0) + 1
    const postMesh = new T.InstancedMesh(postGeo, fSteelMat, totalPosts)
    let pi = 0
    for (const sp of fSpans) {
      const segLen = sp.x1 - sp.x0
      const segCx = (sp.x0 + sp.x1) * 0.5
      // Grounded vertical skirt (top at +0.46, buried down to -3.14 — eliminates ANY floating gap on slopes!)
      const plinth = new T.Mesh(new T.BoxGeometry(segLen, 3.60, 0.30), fPlinthMat)
      plinth.position.set(segCx, -1.34, sp.z); grp.add(plinth)
      const topRail = new T.Mesh(new T.BoxGeometry(segLen, 0.08, 0.10), fSteelMat)
      topRail.position.set(segCx, 2.04, sp.z); grp.add(topRail)
      const midRail = new T.Mesh(new T.BoxGeometry(segLen, 0.05, 0.08), fSteelMat)
      midRail.position.set(segCx, 1.24, sp.z); grp.add(midRail)
      const panel = new T.Mesh(new T.BoxGeometry(segLen, 1.54, 0.04), fPanelMat)
      panel.position.set(segCx, 1.25, sp.z); grp.add(panel)
      for (let fx = sp.x0; fx <= sp.x1 && pi < totalPosts; fx += 6.0) {
        dummy.position.set(fx, 0.96, sp.z); dummy.updateMatrix()
        postMesh.setMatrixAt(pi++, dummy.matrix)
      }
    }
    postMesh.count = pi; postMesh.instanceMatrix.needsUpdate = true
    grp.add(postMesh)

    grp.traverse((o) => { if (o.isMesh) o.frustumCulled = false })
    return { group: grp, cx, cz, angle, minT, maxT }
  }

  let initialized = false
  let minskYard = null, moscowYard = null
  const activeTrains = []

  Street.initTrains = () => {
    const api = window.__g
    if (initialized || !api?.THREE || !api?.scene) return
    initialized = true
    const T = api.THREE

    // 1. MINSK-PASSAZHIRSKY 4-TRACK CORRIDOR (aligned 1:1 behind terminal glass facade at (-704, 1028), a = 0.31 rad!)
    const mA = 0.31, mCx = -704, mCz = 1028
    const mTracks = [34, 44.5, 57, 67.5]
    const mPlats = [
      { z: 39.25, w: 5.0, len: 260, label: 'ПУТЬ 1–2' },
      { z: 62.25, w: 5.0, len: 260, label: 'ПУТЬ 3–4' },
    ]
    minskYard = buildStationYard(T, mCx, mCz, mA, 1500, mTracks, mPlats, 'МІНСК', [29.0, 148.0])
    api.scene.add(minskYard.group)
    // Hard OBB barrier covering ALL 13 real OSM railway tracks (z_local 28..148.5 — stops cars at concrete/steel fence on BOTH sides!)
    {
      const fMin = 28.0, fMax = 148.5
      const midZ = (fMin + fMax) * 0.5
      const hw = (fMax - fMin) * 0.5
      const ca = Math.cos(mA), sa = Math.sin(mA)
      // Segment 1: main station yard from west (-460) to east toward Sverdlova (+510)
      const segCx = 25
      Street.addBarrier('rail_minsk_main', mCx + ca * segCx - sa * midZ, mCz + sa * segCx + ca * midZ, mA, 485, hw, 5.2)
      // Segment 2: west outbound tracks beyond Nezavisimosti viaduct (-1500 .. -580)
      const segWx = -1040
      Street.addBarrier('rail_minsk_w', mCx + ca * segWx - sa * (minskYard.minT + minskYard.maxT) * 0.5, mCz + sa * segWx + ca * (minskYard.minT + minskYard.maxT) * 0.5, mA, 460, (minskYard.maxT - minskYard.minT) * 0.5 + 1.0, 5.2)
      // Segment 3: east outbound tracks (+580 .. +1500)
      const segEx = 1040
      Street.addBarrier('rail_minsk_e', mCx + ca * segEx - sa * (minskYard.minT + minskYard.maxT) * 0.5, mCz + sa * segEx + ca * (minskYard.minT + minskYard.maxT) * 0.5, mA, 460, (minskYard.maxT - minskYard.minT) * 0.5 + 1.0, 5.2)
    }

    const mSpecs = [
      { key: 'epg',       track: 0, dir:  1, pos: -22,  speed: 19.5, dwellLen: 12, pause: 4 },
      { key: 'epr',       track: 1, dir: -1, pos:  380, speed: 22.0, dwellLen: 11, pause: 0 },
      { key: 'epm',       track: 2, dir:  1, pos: -520, speed: 24.5, dwellLen: 13, pause: 0 },
      { key: 'lastochka', track: 3, dir: -1, pos:  12,  speed: 26.0, dwellLen: 14, pause: 6 },
    ]
    for (const s of mSpecs) {
      const vis = buildTrainMesh(T, s.key)
      if (s.dir < 0) vis.group.rotation.y = PI
      minskYard.group.add(vis.group)
      activeTrains.push({
        city: 'minsk', vis, zOff: mTracks[s.track], dir: s.dir,
        pos: s.pos, cruise: s.speed, speed: s.pause > 0 ? 0 : s.speed,
        dwell: s.pause, dwellLen: s.dwellLen, halfLen: 1460, stoppedOnce: s.pause > 0,
      })
    }

    // 2. MOSCOW BELORUSSKY STATION 2-TRACK CORRIDOR (near (657226, -208875))
    const rCx = 657226, rCz = -208875, rA = -0.18
    const rTracks = [0, 11.5]
    const rPlats = [{ z: 5.75, w: 5.2, len: 260, label: 'БЕЛОРУССКИЙ' }]
    moscowYard = buildStationYard(T, rCx, rCz, rA, 1100, rTracks, rPlats, 'МОСКВА')
    api.scene.add(moscowYard.group)
    {
      const midZ = (moscowYard.minT + moscowYard.maxT) * 0.5
      const hw = (moscowYard.maxT - moscowYard.minT) * 0.5 + 0.6
      const ca = Math.cos(rA), sa = Math.sin(rA)
      Street.addBarrier('rail_moscow_main', rCx + ca * 0 - sa * midZ, rCz + sa * 0 + ca * midZ, rA, 1080, hw, 5.5)
    }
    for (const [key, track, dir, pos, pause] of [['lastochka', 0, 1, -18, 5], ['epm', 1, -1, 340, 0]]) {
      const vis = buildTrainMesh(T, key)
      if (dir < 0) vis.group.rotation.y = PI
      moscowYard.group.add(vis.group)
      activeTrains.push({
        city: 'moscow', vis, zOff: rTracks[track], dir,
        pos, cruise: 25.0, speed: pause > 0 ? 0 : 25.0,
        dwell: pause, dwellLen: 12, halfLen: 1060, stoppedOnce: pause > 0,
      })
    }
  }

  Street.updateTrains = (dt) => {
    const api = window.__g
    if (!initialized || !api?.C || !api?.P) return
    const C = api.C, P = api.P
    const ox = C.ox || 0, oz = C.oz || 0
    const px = P.x + ox, pz = P.z + oz
    const cdt = Math.min(0.05, dt || 0.016)

    if (minskYard) {
      const inMinsk = Math.hypot(px - minskYard.cx, pz - minskYard.cz) < 3600
      minskYard.group.visible = inMinsk
      if (inMinsk) {
        const lx = minskYard.cx - ox, lz = minskYard.cz - oz
        const y0 = C.surf ? C.surf(lx, lz) : 0
        minskYard.group.position.set(lx, y0, lz)
        const baseMaxY = y0 + 5.2
        for (const B of Street.barriers || []) {
          if (B.key.startsWith('rail_minsk')) B.maxY = baseMaxY
        }
      }
    }
    if (moscowYard) {
      const inMsc = Math.hypot(px - moscowYard.cx, pz - moscowYard.cz) < 3600
      moscowYard.group.visible = inMsc
      if (inMsc) {
        const lx = moscowYard.cx - ox, lz = moscowYard.cz - oz
        const baseY = C.surf ? C.surf(lx, lz) : 0
        const y0 = Street.russiaSurf ? Street.russiaSurf(moscowYard.cx, moscowYard.cz, baseY) : baseY
        moscowYard.group.position.set(lx, y0, lz)
        const baseMaxY = y0 + 5.5
        for (const B of Street.barriers || []) {
          if (B.key.startsWith('rail_moscow')) B.maxY = baseMaxY
        }
      }
    }

    for (const tr of activeTrains) {
      const yard = tr.city === 'minsk' ? minskYard : moscowYard
      if (!yard || !yard.group.visible) continue
      let targetSpeed = tr.cruise
      // Smooth realistic station approach, stop right at platform center (pos ≈ 0), dwell & depart!
      if (tr.dwell > 0) {
        tr.dwell -= cdt
        targetSpeed = 0
      } else {
        const distToStop = tr.dir > 0 ? -tr.pos : tr.pos
        if (!tr.stoppedOnce && distToStop > -3 && distToStop < 190) {
          targetSpeed = Math.max(0, tr.cruise * Math.min(1, distToStop / 170))
          if (Math.abs(distToStop) < 3.5) {
            tr.dwell = tr.dwellLen
            tr.stoppedOnce = true
            targetSpeed = 0
          }
        }
      }
      tr.speed += (targetSpeed - tr.speed) * Math.min(1, cdt * (targetSpeed < tr.speed ? 1.8 : 0.72))
      if (tr.dwell > 0 && tr.speed < 0.25) tr.speed = 0
      tr.pos += tr.dir * tr.speed * cdt
      if (tr.pos > tr.halfLen) { tr.pos = -tr.halfLen; tr.stoppedOnce = false }
      if (tr.pos < -tr.halfLen) { tr.pos = tr.halfLen; tr.stoppedOnce = false }
      tr.vis.group.position.set(tr.pos, 0.0, tr.zOff)
      const wStep = (tr.speed / 0.42) * cdt
      for (let i = 0; i < tr.vis.wheels.length; i++) tr.vis.wheels[i].rotation.z -= wStep
    }
  }
})()
