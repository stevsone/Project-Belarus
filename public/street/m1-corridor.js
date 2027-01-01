// Complete Minsk <-> Border <-> Moscow M1 / E30 Scenic Corridor Engine
// 1) Adaptive Instanced Forests (Birches, Scots Pines, Golden Maples, Spruces) flanking BOTH sides of M1
// 2) Authentic Branded Gas Stations (А-100, Белоруснефть, Роснефть, Лукойл, Газпромнефть) with canopies, pumps, price totems & shops
// 3) Parallel Double-Track 1520mm Minsk <-> Moscow 25 kV AC Railway (ballast, sleepers, catenary H-gantries, carrier+contact wires, droppers)
// 4) Live Passing High-Speed Trains («Ласточка» ЭС1П & Stadler ЭПр/ЭПм) racing right beside M1!
// 5) Highway km distance signs & device-adaptive draw distance (mobile_fast / apple_cool / win_balanced / win_ultra).
;(() => {
  window.Street = window.Street || {}
  const PI = Math.PI

  // Real M1 gas station placements (wx along Minsk->Moscow M1 corridor)
  const GAS_STATIONS = [
    { wx: 28000,  side:  1, brand: 'a100',     name: 'А-100',          sub: 'СМОЛЕВИЧИ · АИ-95 / ДТ',  col: 0x22a84a, acc: 0xf4f7fb, fg: '#ffffff', bg: '#1e9e44', prices: '95 2.46 · 98 2.68 · ДТ 2.46' },
    { wx: 63200,  side: -1, brand: 'belneft',  name: 'БЕЛОРУСНЕФТЬ',   sub: 'БОРИСОВ · КОФЕ / WC',     col: 0x16803c, acc: 0xf2c818, fg: '#f2c818', bg: '#0f6a30', prices: '95 2.46 · ДТ 2.46 · ЭКО' },
    { wx: 185100, side:  1, brand: 'belneft',  name: 'БЕЛОРУСНЕФТЬ',   sub: 'ОРША · М1 / Е30',         col: 0x16803c, acc: 0xf2c818, fg: '#f2c818', bg: '#0f6a30', prices: '95 2.46 · ДТ 2.46 · ГАЗ' },
    { wx: 222400, side: -1, brand: 'belneft',  name: 'БЕЛОРУСНЕФТЬ',   sub: 'РЭДЗЬКІ · ПОСЛЕДНЯЯ В РБ', col: 0x16803c, acc: 0xf2c818, fg: '#f2c818', bg: '#0f6a30', prices: '95 2.46 · 98 2.68 · ДТ 2.46' },
    { wx: 292500, side:  1, brand: 'rosneft',  name: 'РОСНЕФТЬ',       sub: 'СМОЛЕНСК ЗАПАД · КАФЕ',   col: 0xf5b818, acc: 0x181c22, fg: '#181c22', bg: '#f5b818', prices: '95 58.9 · 100 71.2 · ДТ 64.5' },
    { wx: 368200, side: -1, brand: 'lukoil',   name: 'ЛУКОЙЛ',         sub: 'ЯРЦЕВО · ЭКТО 95 / 100',  col: 0xd92028, acc: 0xf8fafc, fg: '#ffffff', bg: '#cc1b24', prices: '95 59.8 · 100 73.5 · ДТ 65.8' },
    { wx: 443200, side:  1, brand: 'lukoil',   name: 'ЛУКОЙЛ',         sub: 'ВЯЗЬМА · М1 «БЕЛАРУСЬ»', col: 0xd92028, acc: 0xf8fafc, fg: '#ffffff', bg: '#cc1b24', prices: '95 59.8 · 100 73.5 · ДТ 65.8' },
    { wx: 554200, side: -1, brand: 'gazprom',  name: 'ГАЗПРОМНЕФТЬ',   sub: 'МОЖАЙСК · G-DRIVE',       col: 0x0b66c3, acc: 0x38bdf8, fg: '#ffffff', bg: '#0a5eb8', prices: '95 59.2 · G95 61.8 · ДТ 65.1' },
    { wx: 635200, side:  1, brand: 'gazprom',  name: 'ГАЗПРОМНЕФТЬ',   sub: 'ОДИНЦОВО · МОСКВА 8 км',  col: 0x0b66c3, acc: 0x38bdf8, fg: '#ffffff', bg: '#0a5eb8', prices: '95 59.9 · G95 62.4 · ДТ 66.0' },
  ]

  const texCache = {}
  function signTex(T, k, text, sub, fg, bg, w = 512, h = 128) {
    if (texCache[k]) return texCache[k]
    const c = document.createElement('canvas'); c.width = w; c.height = h
    const g = c.getContext('2d')
    g.fillStyle = bg; g.fillRect(0, 0, w, h)
    g.fillStyle = fg; g.font = '900 44px Unbounded, Arial Black, sans-serif'
    g.textAlign = 'center'; g.textBaseline = 'middle'
    g.fillText(text, w * 0.5, sub ? h * 0.39 : h * 0.52, w - 24)
    if (sub) {
      g.font = '700 22px Manrope, Arial, sans-serif'
      g.fillText(sub, w * 0.5, h * 0.76, w - 24)
    }
    const tx = new T.CanvasTexture(c); tx.anisotropy = 4; tx.colorSpace = T.SRGBColorSpace
    return (texCache[k] = tx)
  }

  function getPerfTier() {
    const pid = Street.perf?.state?.active?.id || 'win_balanced'
    if (pid === 'mobile_fast') return { forestR: 950, step: 38, railR: 900, rows: 2 }
    if (pid === 'eco_laptop')  return { forestR: 1250, step: 30, railR: 1150, rows: 3 }
    if (pid === 'apple_cool')  return { forestR: 1700, step: 24, railR: 1600, rows: 3 }
    return { forestR: 2250, step: 20, railR: 2050, rows: 4 }
  }

  function centerZAt(wx) {
    if (Street.m1CenterZ) {
      const z = Street.m1CenterZ(wx)
      if (Number.isFinite(z)) return z
    }
    // Linear interpolation fallback matching worldmap M1_CORRIDOR
    const t = Math.max(0, Math.min(1, (wx - 0) / 659776))
    return -t * 206028
  }

  function groundY(C, wx, wz) {
    const b = C?.H ? C.H(wx - (C.ox || 0), wz - (C.oz || 0)) : 0
    return Street.russiaSurf ? Street.russiaSurf(wx, wz, b) : b
  }

  function hash(n) {
    const s = Math.sin(n * 127.1 + 311.7) * 43758.5453
    return s - Math.floor(s)
  }

  let rootGrp = null
  let forestGrp = null, railGrp = null, gasBuilt = new Set(), signGrp = null
  let lastForestKey = '', lastRailKey = ''
  let trains = []

  function buildGasStation(T, parent, st, C) {
    const cz = centerZAt(st.wx)
    const dz = centerZAt(st.wx + 12) - cz
    const ang = Math.atan2(dz, 12)
    const wz = cz + st.side * 28.5
    const y0 = groundY(C, st.wx, wz)

    const g = new T.Group()
    g.position.set(st.wx, y0, wz)
    g.rotation.y = -ang
    const darkMat = new T.MeshStandardMaterial({ color: 0x1b2028, roughness: 0.65 })
    const asphMat = new T.MeshStandardMaterial({ color: 0x333942, roughness: 0.92, polygonOffset: true, polygonOffsetFactor: -1 })
    const colMat = new T.MeshStandardMaterial({ color: st.col, roughness: 0.34, metalness: 0.16 })
    const accMat = new T.MeshStandardMaterial({ color: st.acc, roughness: 0.38, metalness: 0.12 })
    const whiteMat = new T.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.42 })
    const ledMat = new T.MeshBasicMaterial({ color: 0xfff8dc })
    const glassMat = new T.MeshStandardMaterial({ color: 0x1e3448, roughness: 0.14, metalness: 0.48 })

    // Wide paved turn-in forecourt connecting smoothly to M1 shoulder
    const pad = new T.Mesh(new T.BoxGeometry(58, 0.24, 28), asphMat)
    pad.position.set(0, -0.02, -st.side * 3.5); g.add(pad)

    // Illuminated cantilevered fuel canopy
    const canopy = new T.Mesh(new T.BoxGeometry(24, 0.72, 13.5), whiteMat)
    canopy.position.set(0, 5.5, 0); g.add(canopy)
    const fascia = new T.Mesh(new T.BoxGeometry(24.4, 0.96, 13.9), colMat)
    fascia.position.set(0, 5.95, 0); g.add(fascia)
    const stripe = new T.Mesh(new T.BoxGeometry(24.5, 0.22, 14.0), accMat)
    stripe.position.set(0, 5.52, 0); g.add(stripe)
    // Bright under-canopy LED panels
    for (const lx of [-7, 0, 7]) {
      const lm = new T.Mesh(new T.BoxGeometry(3.6, 0.06, 8.2), ledMat)
      lm.position.set(lx, 5.10, 0); g.add(lm)
    }
    // 4 steel support columns + 4 fuel pump islands
    for (const px of [-8.5, 8.5]) {
      for (const pz of [-4.2, 4.2]) {
        const col = new T.Mesh(new T.CylinderGeometry(0.30, 0.34, 5.3, 10), whiteMat)
        col.position.set(px, 2.65, pz); g.add(col)
      }
    }
    for (const fx of [-5.4, 0, 5.4]) {
      const isl = new T.Mesh(new T.BoxGeometry(1.4, 0.26, 5.4), darkMat)
      isl.position.set(fx, 0.13, 0); g.add(isl)
      const pump = new T.Mesh(new T.BoxGeometry(0.95, 2.15, 1.3), colMat)
      pump.position.set(fx, 1.25, 0); g.add(pump)
      const disp = new T.Mesh(new T.BoxGeometry(0.98, 0.55, 0.85), ledMat)
      disp.position.set(fx, 1.65, 0); g.add(disp)
    }
    // Canopy fascia brand sign facing M1 road!
    const fSign = new T.Mesh(new T.PlaneGeometry(14.5, 1.15), new T.MeshBasicMaterial({ map: signTex(T, `gs_${st.brand}_${st.wx}`, st.name, '', st.fg, st.bg, 512, 96) }))
    fSign.position.set(0, 5.95, -st.side * 7.0); if (st.side > 0) fSign.rotation.y = PI; g.add(fSign)

    // Convenience store shop pavilion behind canopy
    const shop = new T.Mesh(new T.BoxGeometry(16, 4.2, 7.6), whiteMat)
    shop.position.set(0, 2.1, st.side * 12.2); g.add(shop)
    const sRoof = new T.Mesh(new T.BoxGeometry(16.6, 0.65, 8.2), colMat)
    sRoof.position.set(0, 4.45, st.side * 12.2); g.add(sRoof)
    const sGlass = new T.Mesh(new T.BoxGeometry(12.2, 2.6, 0.18), glassMat)
    sGlass.position.set(0, 1.6, st.side * 8.35); g.add(sGlass)

    // Tall illuminated LED fuel price totem beside highway turn-in!
    const totem = new T.Mesh(new T.BoxGeometry(2.6, 8.4, 0.72), darkMat)
    totem.position.set(-18.5, 4.2, -st.side * 9.5); g.add(totem)
    const tCap = new T.Mesh(new T.BoxGeometry(2.8, 1.9, 0.82), colMat)
    tCap.position.set(-18.5, 7.5, -st.side * 9.5); g.add(tCap)
    const tPrice = new T.Mesh(
      new T.PlaneGeometry(2.45, 4.8),
      new T.MeshBasicMaterial({ map: signTex(T, `gp_${st.wx}`, st.name, st.prices, '#ffb81c', '#0b0e14', 256, 384) })
    )
    tPrice.position.set(-18.5, 4.3, -st.side * 9.9); if (st.side > 0) tPrice.rotation.y = PI; g.add(tPrice)
    const tPrice2 = tPrice.clone(); tPrice2.rotation.y = st.side > 0 ? 0 : PI; tPrice2.position.z = -st.side * 9.1; g.add(tPrice2)

    parent.add(g)
  }

  function makeQuickTrain(T, isLastochka) {
    const grp = new T.Group()
    const bodyCol = isLastochka ? 0xcfd6de : 0xf4f7fb
    const stripeCol = isLastochka ? 0xd81f26 : 0x0b74d6
    const bMat = new T.MeshStandardMaterial({ color: bodyCol, roughness: 0.25, metalness: 0.25 })
    const sMat = new T.MeshStandardMaterial({ color: stripeCol, roughness: 0.28, metalness: 0.20 })
    const wMat = new T.MeshStandardMaterial({ color: 0x162230, roughness: 0.14, metalness: 0.55 })
    const dMat = new T.MeshStandardMaterial({ color: 0x1b2028, roughness: 0.72 })
    const hlMat = new T.MeshBasicMaterial({ color: 0xfff8dc })
    const tlMat = new T.MeshBasicMaterial({ color: 0xff2222 })
    for (let i = 0; i < 4; i++) {
      const cx = (1.5 - i) * 18.2
      const car = new T.Mesh(new T.BoxGeometry(17.4, 3.2, 3.25), bMat)
      car.position.set(cx, 2.55, 0); grp.add(car)
      const st = new T.Mesh(new T.BoxGeometry(17.45, 0.55, 3.28), sMat)
      st.position.set(cx, 1.55, 0); grp.add(st)
      const wn = new T.Mesh(new T.BoxGeometry(15.6, 1.15, 3.30), wMat)
      wn.position.set(cx, 2.95, 0); grp.add(wn)
      const bog = new T.Mesh(new T.BoxGeometry(15.4, 0.65, 2.4), dMat)
      bog.position.set(cx, 0.62, 0); grp.add(bog)
      if (i === 1 || i === 2) {
        const p = new T.Mesh(new T.BoxGeometry(0.12, 1.8, 0.9), sMat)
        p.position.set(cx, 4.95, 0); grp.add(p)
      }
    }
    for (const lz of [-0.95, 0.95]) {
      const hl = new T.Mesh(new T.BoxGeometry(0.18, 0.24, 0.42), hlMat); hl.position.set(36.2, 1.65, lz); grp.add(hl)
      const tl = new T.Mesh(new T.BoxGeometry(0.18, 0.24, 0.42), tlMat); tl.position.set(-36.2, 1.65, lz); grp.add(tl)
    }
    grp.traverse((o) => { if (o.isMesh) o.frustumCulled = false })
    return grp
  }

  function rebuildForestAndSigns(T, wx, C, tier) {
    if (forestGrp) { rootGrp.remove(forestGrp); forestGrp.traverse((o) => { if (o.isMesh && o.geometry) o.geometry.dispose() }); forestGrp = null }
    if (signGrp) { rootGrp.remove(signGrp); signGrp.traverse((o) => { if (o.isMesh && o.geometry) o.geometry.dispose() }); signGrp = null }

    const x0 = Math.max(18000, wx - tier.forestR)
    const x1 = Math.min(646000, wx + tier.forestR)
    if (x1 <= x0) return

    const birchTrunks = [], pineTrunks = [], coniferCrowns = [], leafCrowns = [], autumnCrowns = []
    const dummy = new T.Object3D()

    for (let x = Math.floor(x0 / tier.step) * tier.step; x <= x1; x += tier.step) {
      // Clear border plaza & gas station forecourts cleanly
      if (Math.abs(x - 223620) < 120) continue
      const nearGas = GAS_STATIONS.some((gs) => Math.abs(x - gs.wx) < 58)
      const cz = centerZAt(x)
      for (const sd of [-1, 1]) {
        for (let row = 0; row < tier.rows; row++) {
          const r1 = hash(x * 0.013 + sd * 7.1 + row * 19.3)
          const r2 = hash(x * 0.029 + sd * 13.7 + row * 5.9)
          const off = 22 + row * 14 + r1 * 12
          // Keep parallel railway track corridor (Δz = +42..+56m) clear of trees!
          if (sd > 0 && off > 33 && off < 60) continue
          if (nearGas && off < 46) continue
          const tz = cz + sd * off
          const ty = groundY(C, x, tz)
          const sc = 0.85 + r2 * 0.65
          if (r1 < 0.36) {
            pineTrunks.push([x, ty, tz, sc]); coniferCrowns.push([x, ty, tz, sc])
          } else if (r1 < 0.72) {
            birchTrunks.push([x, ty, tz, sc]); leafCrowns.push([x, ty, tz, sc])
          } else {
            birchTrunks.push([x, ty, tz, sc]); autumnCrowns.push([x, ty, tz, sc])
          }
        }
      }
    }

    const fg = new T.Group()
    fg.name = 'm1Forests'
    const addInst = (geo, mat, arr, yMul, sx, sy, sz) => {
      if (!arr.length) return
      const m = new T.InstancedMesh(geo, mat, arr.length)
      arr.forEach(([x, y, z, s], i) => {
        dummy.position.set(x, y + yMul * s, z)
        dummy.rotation.set(0, (i * 1.7) % (PI * 2), 0)
        dummy.scale.set(sx * s, sy * s, sz * s)
        dummy.updateMatrix()
        m.setMatrixAt(i, dummy.matrix)
      })
      m.instanceMatrix.needsUpdate = true
      m.frustumCulled = false
      fg.add(m)
    }

    addInst(new T.CylinderGeometry(0.18, 0.28, 7.6, 6), new T.MeshStandardMaterial({ color: 0x563924, roughness: 0.94 }), pineTrunks, 3.8, 1, 1.08, 1)
    addInst(new T.CylinderGeometry(0.14, 0.20, 6.6, 6), new T.MeshStandardMaterial({ color: 0xe6e4de, roughness: 0.88 }), birchTrunks, 3.3, 1, 1.06, 1)
    addInst(new T.ConeGeometry(2.9, 9.6, 8), new T.MeshStandardMaterial({ color: 0x214a2c, roughness: 0.90 }), coniferCrowns, 8.2, 1.06, 1.08, 1.06)
    addInst(new T.DodecahedronGeometry(3.1, 1), new T.MeshStandardMaterial({ color: 0x36642e, roughness: 0.90 }), leafCrowns, 7.1, 1.05, 1.18, 1.05)
    addInst(new T.DodecahedronGeometry(3.0, 1), new T.MeshStandardMaterial({ color: 0xa46c26, roughness: 0.90 }), autumnCrowns, 7.1, 1.04, 1.15, 1.04)
    forestGrp = fg
    rootGrp.add(fg)

    // Highway km distance signs every 1500m
    const sg = new T.Group()
    sg.name = 'm1KmSigns'
    const poleMat = new T.MeshStandardMaterial({ color: 0x626b75, roughness: 0.55, metalness: 0.65 })
    for (let x = Math.floor(x0 / 1500) * 1500; x <= x1; x += 1500) {
      const kmMsk = Math.max(1, Math.round((659776 - x) / 1000))
      const kmMskBy = Math.max(1, Math.round(x / 1000))
      const cz = centerZAt(x)
      const tz = cz + 17.2
      const ty = groundY(C, x, tz)
      const p = new T.Mesh(new T.CylinderGeometry(0.08, 0.09, 4.2, 6), poleMat)
      p.position.set(x, ty + 2.1, tz); sg.add(p)
      const isRU = x > 223620
      const bd = new T.Mesh(
        new T.BoxGeometry(3.4, 1.35, 0.14),
        new T.MeshBasicMaterial({ map: signTex(T, `km_${kmMsk}_${isRU}`, isRU ? `МОСКВА ${kmMsk} км` : `МИНСК ${kmMskBy} км`, isRU ? `СМОЛЕНСК ← → МОЖАЙСК` : `ГРАНИЦА РФ ${Math.max(1, Math.round((223620 - x) / 1000))} км`, '#ffffff', '#0b52a8', 384, 144) })
      )
      bd.position.set(x, ty + 3.6, tz); bd.rotation.y = -PI / 2; sg.add(bd)
    }
    signGrp = sg
    rootGrp.add(sg)
    Street._m1ForestStats = { pines: pineTrunks.length, birches: birchTrunks.length, tier: Street.perf?.state?.active?.id || 'default' }
  }

  function rebuildParallelRail(T, wx, C, tier) {
    if (railGrp) { rootGrp.remove(railGrp); railGrp.traverse((o) => { if (o.isMesh && o.geometry) o.geometry.dispose() }); railGrp = null; trains = [] }
    const x0 = Math.max(18000, wx - tier.railR)
    const x1 = Math.min(646000, wx + tier.railR)
    if (x1 <= x0) return

    const rg = new T.Group()
    rg.name = 'm1ParallelRailway'
    const ballastMat = new T.MeshStandardMaterial({ color: 0x57544c, roughness: 0.98 })
    const sleeperMat = new T.MeshStandardMaterial({ color: 0x8d8a83, roughness: 0.92 })
    const railMat = new T.MeshStandardMaterial({ color: 0xc2cbd4, roughness: 0.28, metalness: 0.86 })
    const mastMat = new T.MeshStandardMaterial({ color: 0x4b545e, roughness: 0.52, metalness: 0.65 })
    const wireMat = new T.MeshBasicMaterial({ color: 0x161c24 })
    const dummy = new T.Object3D()

    const step = 48
    const segs = []
    for (let x = Math.floor(x0 / step) * step; x < x1; x += step) {
      const z0 = centerZAt(x) + 46
      const z1 = centerZAt(x + step) + 46
      const y0 = groundY(C, x, z0) + 0.34
      const y1 = groundY(C, x + step, z1) + 0.34
      segs.push([x, y0, z0, x + step, y1, z1])
    }

    const bedArr = [], railArr = [], wireArr = [], mastArr = [], sleeperArr = []
    for (let i = 0; i < segs.length; i++) {
      const [ax, ay, az, bx, by, bz] = segs[i]
      const mx = (ax + bx) * 0.5, my = (ay + by) * 0.5, mz = (az + bz) * 0.5
      const dx = bx - ax, dz = bz - az, dy = by - ay
      const len = Math.hypot(dx, dz)
      const yaw = Math.atan2(-dz, dx)
      const pitch = Math.atan2(dy, len)
      const fullL = Math.hypot(len, dy) + 0.35
      const rx = -dz / len, rz = dx / len
      bedArr.push([mx, my + 0.05, mz, fullL, yaw, pitch])
      for (const tzOff of [-3.2, 3.2]) {
        for (const sd of [-0.76, 0.76]) {
          railArr.push([mx + rx * (tzOff + sd), my + 0.24, mz + rz * (tzOff + sd), fullL, yaw, pitch])
        }
        // Contact wire + upper messenger/carrier cable (25 kV AC!)
        wireArr.push([mx + rx * tzOff, my + 5.95, mz + rz * tzOff, fullL, yaw, pitch])
        wireArr.push([mx + rx * tzOff, my + 6.88, mz + rz * tzOff, fullL, yaw, pitch])
      }
      if (i % 2 === 0) {
        mastArr.push([mx, my, mz, yaw, rx, rz])
      }
      for (let s = 0; s < 5; s++) {
        const f = (s + 0.5) / 5
        sleeperArr.push([ax + dx * f, ay + dy * f + 0.14, az + dz * f, yaw])
      }
    }

    const pushBox = (geo, mat, list, fn) => {
      if (!list.length) return
      const m = new T.InstancedMesh(geo, mat, list.length)
      list.forEach((it, i) => { fn(it, dummy); dummy.updateMatrix(); m.setMatrixAt(i, dummy.matrix) })
      m.instanceMatrix.needsUpdate = true; m.frustumCulled = false; rg.add(m)
    }

    pushBox(new T.BoxGeometry(1, 0.24, 12.2), ballastMat, bedArr, ([x, y, z, l, yaw, pitch], d) => {
      d.position.set(x, y, z); d.rotation.order = 'YXZ'; d.rotation.set(0, yaw, pitch); d.scale.set(l, 1, 1)
    })
    pushBox(new T.BoxGeometry(1, 0.14, 0.12), railMat, railArr, ([x, y, z, l, yaw, pitch], d) => {
      d.position.set(x, y, z); d.rotation.order = 'YXZ'; d.rotation.set(0, yaw, pitch); d.scale.set(l, 1, 1)
    })
    pushBox(new T.BoxGeometry(1, 0.036, 0.036), wireMat, wireArr, ([x, y, z, l, yaw, pitch], d) => {
      d.position.set(x, y, z); d.rotation.order = 'YXZ'; d.rotation.set(0, yaw, pitch); d.scale.set(l, 1, 1)
    })
    pushBox(new T.BoxGeometry(0.34, 0.10, 9.2), sleeperMat, sleeperArr, ([x, y, z, yaw], d) => {
      d.position.set(x, y, z); d.rotation.set(0, yaw, 0); d.scale.set(1, 1, 1)
    })
    // H-gantries across double track
    if (mastArr.length) {
      const mP = new T.InstancedMesh(new T.BoxGeometry(0.38, 7.6, 0.38), mastMat, mastArr.length * 2)
      const mB = new T.InstancedMesh(new T.BoxGeometry(0.36, 0.42, 13.4), mastMat, mastArr.length)
      let mi = 0
      mastArr.forEach(([x, y, z, yaw, rx, rz], i) => {
        for (const sd of [-6.4, 6.4]) {
          dummy.position.set(x + rx * sd, y + 3.8, z + rz * sd); dummy.rotation.set(0, yaw, 0); dummy.scale.set(1, 1, 1); dummy.updateMatrix()
          mP.setMatrixAt(mi++, dummy.matrix)
        }
        dummy.position.set(x, y + 7.2, z); dummy.rotation.set(0, yaw, 0); dummy.scale.set(1, 1, 1); dummy.updateMatrix()
        mB.setMatrixAt(i, dummy.matrix)
      })
      mP.count = mi; mP.instanceMatrix.needsUpdate = true; mB.instanceMatrix.needsUpdate = true
      mP.frustumCulled = false; mB.frustumCulled = false; rg.add(mP, mB)
    }

    // 2 Live Racing Intercity Trains alongside M1 («Ласточка» ЭС1П eastbound & Stadler ЭПр westbound!)
    for (const [isLast, dir, zOff, offX] of [[true, 1, -3.2, -260], [false, -1, 3.2, 340]]) {
      const mesh = makeQuickTrain(T, isLast)
      rg.add(mesh)
      trains.push({ mesh, dir, zOff, wx: wx + offX, speed: isLast ? 36.0 : 32.0 }) // 115-130 km/h!
    }

    railGrp = rg
    rootGrp.add(rg)
  }

  Street.initM1Corridor = () => {}
  Street.updateM1Corridor = (dt) => {
    const api = window.__g
    if (!api?.THREE || !api?.scene || !api?.C || !api?.P) return
    const T = api.THREE, C = api.C, P = api.P
    const ox = C.ox || 0, oz = C.oz || 0
    const wx = P.x + ox
    const active = wx > 18000 && wx < 648000
    if (!rootGrp) {
      rootGrp = new T.Group()
      rootGrp.name = 'm1CorridorRoot'
      api.scene.add(rootGrp)
    }
    rootGrp.visible = active
    if (!active) return
    rootGrp.position.set(-ox, 0, -oz)

    const tier = getPerfTier()
    const fKey = `${Math.round(wx / 650)},${tier.forestR}`
    if (fKey !== lastForestKey) {
      lastForestKey = fKey
      rebuildForestAndSigns(T, wx, C, tier)
    }
    const rKey = `${Math.round(wx / 650)},${tier.railR}`
    if (rKey !== lastRailKey) {
      lastRailKey = rKey
      rebuildParallelRail(T, wx, C, tier)
    }
    for (const st of GAS_STATIONS) {
      if (!gasBuilt.has(st.wx) && Math.abs(wx - st.wx) < 3200) {
        gasBuilt.add(st.wx)
        buildGasStation(T, rootGrp, st, C)
      }
    }

    // Animate live «Ласточка» & Stadler trains parallel to player's car!
    const cdt = Math.min(0.05, dt || 0.016)
    for (const tr of trains) {
      tr.wx += tr.dir * tr.speed * cdt
      if (Math.abs(tr.wx - wx) > tier.railR * 0.92) {
        tr.wx = wx + (tr.dir > 0 ? -tier.railR * 0.85 : tier.railR * 0.85)
      }
      const cz0 = centerZAt(tr.wx) + 46
      const cz1 = centerZAt(tr.wx + tr.dir * 12) + 46
      const ang = Math.atan2(cz1 - cz0, tr.dir * 12)
      const rx = -Math.sin(ang), rz = Math.cos(ang)
      const px = tr.wx, pz = cz0 + rz * tr.zOff * (tr.dir > 0 ? 1 : -1)
      const py = groundY(C, px, pz)
      tr.mesh.position.set(px, py, pz)
      tr.mesh.rotation.y = -ang + (tr.dir < 0 ? PI : 0)
    }
  }
})()
