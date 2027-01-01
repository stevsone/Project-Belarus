// Authentic Minsk MTZ-82 / 1221 «Беларус» Municipal Snowplow Tractors
// Automatically patrol & plow major Minsk avenues whenever snow/blizzard weather or road snowdrifts are active!
;(() => {
  const { hypot, cos, sin, atan2, PI, max, min } = Math

  const LAT0 = 53.90005, LON0 = 27.56148, KY = 111320.0
  const KX = 111320.0 * Math.cos((53.9 * PI) / 180)
  const ll = (lat, lon) => [(lon - LON0) * KX, -(lat - LAT0) * KY]

  // Real Minsk avenue snow-clearing loops (Независимости, Победителей, Притыцкого, Кирова/Бобруйская)
  const PLOW_ROUTES = [
    { name: 'пр. Независимости', pts: [ll(53.8962, 27.5490), ll(53.9022, 27.5618), ll(53.9085, 27.5748), ll(53.9162, 27.5844), ll(53.9085, 27.5748), ll(53.9022, 27.5618)], speed: 6.2 },
    { name: 'пр. Победителей',   pts: [ll(53.9062, 27.5495), ll(53.9135, 27.5370), ll(53.9245, 27.5230), ll(53.9310, 27.5080), ll(53.9245, 27.5230), ll(53.9135, 27.5370)], speed: 6.5 },
    { name: 'ул. Притыцкого',    pts: [ll(53.9084, 27.5045), ll(53.9082, 27.4930), ll(53.9078, 27.4810), ll(53.9082, 27.4930)], speed: 5.8 },
    { name: 'ул. Кирова / Бобруйская', pts: [ll(53.8915, 27.5472), ll(53.8926, 27.5565), ll(53.8902, 27.5588), ll(53.8915, 27.5472)], speed: 5.4 },
  ]

  let group = null, plows = []

  function makeMTZTractor(T, idx) {
    const g = new T.Group()
    const bodyCol = idx % 2 === 0 ? 0xc82026 : 0x1652a8 // authentic Belarus MTZ red & blue livery!
    const paint = new T.MeshStandardMaterial({ color: bodyCol, roughness: 0.34, metalness: 0.30 })
    const cabGlass = new T.MeshStandardMaterial({ color: 0x14202c, roughness: 0.08, metalness: 0.35, transparent: true, opacity: 0.72 })
    const darkMetal = new T.MeshStandardMaterial({ color: 0x1a1e24, roughness: 0.58, metalness: 0.55 })
    const tireMat = new T.MeshStandardMaterial({ color: 0x121418, roughness: 0.90, metalness: 0.04 })
    const rimMat = new T.MeshStandardMaterial({ color: 0xe6e8ea, roughness: 0.38, metalness: 0.45 })
    const yellowMat = new T.MeshStandardMaterial({ color: 0xf2b81c, roughness: 0.38, metalness: 0.25 })
    const beaconMat = new T.MeshBasicMaterial({ color: 0xff9810 })
    const headMat = new T.MeshBasicMaterial({ color: 0xfff4d6 })
    const tailMat = new T.MeshBasicMaterial({ color: 0xe82020 })

    const add = (geo, mat, x, y, z, rx = 0, ry = 0, rz = 0) => {
      const m = new T.Mesh(geo, mat)
      m.position.set(x, y, z); m.rotation.set(rx, ry, rz)
      m.layers.enable(1)
      g.add(m); return m
    }

    // Chassis + classic boxy MTZ hood & black front grille
    add(new T.BoxGeometry(3.2, 0.52, 1.35), darkMetal, 0.0, 0.95, 0)
    add(new T.BoxGeometry(1.75, 0.96, 1.10), paint, 0.88, 1.56, 0)
    add(new T.BoxGeometry(0.10, 0.82, 0.98), darkMetal, 1.78, 1.54, 0)
    // White side hood stripe + BELARUS badge feel
    add(new T.BoxGeometry(1.45, 0.14, 1.14), rimMat, 0.85, 1.78, 0)
    // Tall vertical exhaust stack
    add(new T.CylinderGeometry(0.055, 0.065, 1.35, 10), darkMetal, 1.25, 2.52, -0.44)
    add(new T.BoxGeometry(0.14, 0.08, 0.08), darkMetal, 1.22, 3.20, -0.44, 0, 0, -0.4)

    // Iconic tall boxy Minsk tractor cab + glass windows + roof cap
    add(new T.BoxGeometry(1.48, 0.55, 1.56), paint, -0.68, 1.46, 0)
    add(new T.BoxGeometry(1.38, 0.96, 1.46), cabGlass, -0.68, 2.22, 0)
    add(new T.BoxGeometry(1.56, 0.18, 1.66), rimMat, -0.68, 2.78, 0)
    for (const sx of [-1.36, -0.02]) for (const sz of [-0.73, 0.73]) {
      add(new T.BoxGeometry(0.08, 1.02, 0.08), darkMetal, sx, 2.22, sz)
    }

    // Flashing dual amber municipal beacons («мигалки») on cab roof!
    const beacons = []
    for (const bz of [-0.46, 0.46]) {
      add(new T.CylinderGeometry(0.08, 0.10, 0.08, 12), darkMetal, -0.42, 2.91, bz)
      const b = add(new T.CylinderGeometry(0.09, 0.10, 0.18, 12), beaconMat.clone(), -0.42, 3.04, bz)
      beacons.push(b)
    }

    // Headlights & red rear taillights
    for (const hz of [-0.52, 0.52]) {
      add(new T.BoxGeometry(0.08, 0.14, 0.18), headMat, 1.82, 1.38, hz)
      add(new T.BoxGeometry(0.08, 0.16, 0.22), tailMat, -1.44, 1.50, hz)
    }

    // Classic oversized rear wheels + smaller steerable front wheels
    const wheels = []
    for (const sz of [-0.94, 0.94]) {
      const rw = new T.Group(); rw.position.set(-0.72, 0.80, sz)
      rw.add(new T.Mesh(new T.CylinderGeometry(0.80, 0.80, 0.44, 20), tireMat)).rotation.x = PI / 2
      const rRim = new T.Mesh(new T.CylinderGeometry(0.46, 0.46, 0.46, 14), rimMat); rRim.rotation.x = PI / 2; rw.add(rRim)
      rw.children.forEach((c) => c.layers.enable(1)); g.add(rw); wheels.push({ g: rw, r: 0.80 })

      const fw = new T.Group(); fw.position.set(1.24, 0.48, sz * 0.88)
      fw.add(new T.Mesh(new T.CylinderGeometry(0.48, 0.48, 0.28, 16), tireMat)).rotation.x = PI / 2
      const fRim = new T.Mesh(new T.CylinderGeometry(0.27, 0.27, 0.30, 12), rimMat); fRim.rotation.x = PI / 2; fw.add(fRim)
      fw.children.forEach((c) => c.layers.enable(1)); g.add(fw); wheels.push({ g: fw, r: 0.48 })
    }

    // Heavy angled front municipal SNOWPLOW BLADE («отвал») pushing snow sideways!
    const plowGrp = new T.Group()
    plowGrp.position.set(2.35, 0.44, 0)
    plowGrp.rotation.y = 0.28 // angled to sweep snow to road shoulder!
    const blade = new T.Mesh(new T.BoxGeometry(0.18, 0.76, 2.82), yellowMat); blade.layers.enable(1); plowGrp.add(blade)
    const lip = new T.Mesh(new T.BoxGeometry(0.22, 0.14, 2.86), darkMetal); lip.position.y = -0.34; lip.layers.enable(1); plowGrp.add(lip)
    // Diagonal red/white municipal warning stripes
    for (let i = -3; i <= 3; i += 2) {
      const st = new T.Mesh(new T.BoxGeometry(0.21, 0.20, 0.28), new T.MeshBasicMaterial({ color: i % 4 === 1 ? 0xffffff : 0xd81820 }))
      st.position.set(0.02, 0.18, i * 0.36); st.layers.enable(1); plowGrp.add(st)
    }
    // Hydraulic push arms connecting blade to tractor nose
    for (const sz of [-0.48, 0.48]) {
      add(new T.BoxGeometry(0.72, 0.12, 0.12), darkMetal, 1.98, 0.56, sz)
    }
    g.add(plowGrp)

    // Rear yellow cylindrical road-salt / sand spreader + rotating orange hazard disc!
    add(new T.BoxGeometry(1.05, 0.92, 1.48), yellowMat, -2.02, 1.38, 0)
    const spinner = add(new T.CylinderGeometry(0.24, 0.24, 0.08, 12), darkMetal, -2.28, 0.62, 0)
    const plowSpray = new T.Mesh(
      new T.ConeGeometry(0.85, 2.4, 8),
      new T.MeshBasicMaterial({ color: 0xeef6ff, transparent: true, opacity: 0.32, depthWrite: false }),
    )
    plowSpray.position.set(2.55, 0.45, 1.35)
    plowSpray.rotation.set(0.2, 0, -PI / 2 - 0.15)
    plowSpray.layers.enable(1)
    g.add(plowSpray)

    return { g, wheels, beacons, spinner, plowSpray }
  }

  function ensure(api) {
    if (group || !api?.scene || !api?.THREE) return
    const T = api.THREE
    group = new T.Group()
    group.name = 'minskSnowplows'
    group.visible = false
    api.scene.add(group)
    plows = PLOW_ROUTES.map((route, i) => {
      const m = makeMTZTractor(T, i)
      group.add(m.g)
      let total = 0
      const segs = []
      for (let k = 0; k < route.pts.length; k++) {
        const a = route.pts[k], b = route.pts[(k + 1) % route.pts.length]
        const len = max(1, hypot(b[0] - a[0], b[1] - a[1]))
        segs.push({ a, b, len, start: total })
        total += len
      }
      return { ...m, route, segs, total, dist: i === 3 ? 28 : (i * 0.27) * total, wheelAng: 0 }
    })
  }

  let prevT = performance.now()
  function tick() {
    const api = window.__g
    const now = performance.now()
    const dt = min(0.08, (now - prevT) * 0.001)
    prevT = now
    if (api?.S?.mode === 'play' && api?.C?.surf) {
      ensure(api)
      const ws = Street.weather?.state
      const snowy = !!(ws && (ws.condition === 'snow' || ws.condition === 'blizzard' || (ws.drifts || 0) > 0.15))
      if (group) group.visible = snowy
      if (snowy && plows.length) {
        const sec = now * 0.001
        const C = api.C
        const ox = C.ox || 0, oz = C.oz || 0
        for (let i = 0; i < plows.length; i++) {
          const p = plows[i]
          p.dist = (p.dist + p.route.speed * dt) % p.total
          let seg = p.segs[0]
          for (const s of p.segs) { if (p.dist >= s.start) seg = s }
          const t = (p.dist - seg.start) / seg.len
          const dx = seg.b[0] - seg.a[0], dz = seg.b[1] - seg.a[1]
          let ang = atan2(dz, dx)
          let lx = seg.a[0] + dx * t - ox
          let lz = seg.a[1] + dz * t - oz
          // Project MTZ tractor strictly onto the nearest loaded OSM asphalt road right-hand lane!
          let onRoad = false
          if (C.nearRoad && C.edges?.length) {
            const nr = C.nearRoad(lx, lz, 32, 5)
            if (nr) {
              const e = C.edges[nr.e]
              if (e && e[0] <= 5) {
                const x0 = C.X[nr.a], z0 = C.Z[nr.a]
                const rdx = C.X[nr.b] - x0, rdz = C.Z[nr.b] - z0
                const L = hypot(rdx, rdz) || 1
                const proj = max(0, min(1, ((lx - x0) * rdx + (lz - z0) * rdz) / (L * L)))
                const px = x0 + rdx * proj, pz = z0 + rdz * proj
                let ux = rdx / L, uz = rdz / L
                if (ux * cos(ang) + uz * sin(ang) < 0) { ux = -ux; uz = -uz }
                const hw = e[1] / 20
                const off = max(0, min(min(2.2, hw * 0.45), max(0, hw - 1.55)))
                let sx = px - uz * off, sz = pz + ux * off
                if (C.blAt && C.blAt(sx, sz, 1.2) >= 0) { sx = px; sz = pz }
                if ((!C.blAt || C.blAt(sx, sz, 1.0) < 0) && (!C.roadDist || C.roadDist(sx, sz) <= 0.7)) {
                  lx = sx; lz = sz; ang = atan2(uz, ux); onRoad = true
                }
              }
            }
          }
          p.g.visible = onRoad
          if (!onRoad) continue
          const wy = C.surf(lx, lz, 60)
          p.g.position.set(lx, wy, lz)
          p.g.rotation.y = -ang
          p.wheelAng += p.route.speed * dt
          for (const w of p.wheels) w.g.rotation.z = -p.wheelAng / w.r
          p.spinner.rotation.y += dt * 12
          const flash = sin(sec * 11 + i * 2.1) > 0
          p.beacons[0].material.color.setHex(flash ? 0xffb81c : 0x553300)
          p.beacons[1].material.color.setHex(flash ? 0x553300 : 0xffb81c)
          p.plowSpray.scale.setScalar(0.8 + 0.35 * sin(sec * 16 + i))
        }
      }
    }
    requestAnimationFrame(tick)
  }

  Street.snowplows = { get active() { return !!group?.visible } }
  requestAnimationFrame(tick)
})()
