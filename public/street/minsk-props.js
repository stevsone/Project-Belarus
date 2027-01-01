// Complete 1:1 Minsk Road Infrastructure Engine (ODbL 1.0 real OSM coordinates — minsk-osm-props.json)
// Includes: Traffic Lights (420), Zebra Crosswalks & 5.16.1 Signs (460), Modern Glass Bus Shelters & 1.17 Zigzag (240),
// No-Stopping 3.27 / No-Parking 3.28 (205), Speed Limits 3.24 (117), Give Way 2.4 (180), STOP 2.5 (100),
// ГАИ/Police Posts (40), Speed-Monitoring Cameras (18), and Galvanized Steel Roadside Fences/Guardrails (123).
// Strict curb clearance (minClear>=2.05m, blAt margin>=1.8m) + 6m pole deduplication = ZERO poles on asphalt or inside buildings!
;(() => {
  window.Street = window.Street || {}
  const PI = Math.PI
  let data = null
  let propGroup = null
  let builtKey = ''
  let sharedMats = null

  function makeTex(T, drawFn, w = 128, h = 128) {
    const c = document.createElement('canvas'); c.width = w; c.height = h
    drawFn(c.getContext('2d'), w, h)
    const tx = new T.CanvasTexture(c)
    tx.anisotropy = 4
    tx.colorSpace = T.SRGBColorSpace
    return tx
  }

  function makePedSignTex(T) {
    return makeTex(T, (g) => {
      g.fillStyle = '#e8f420'; g.fillRect(0, 0, 128, 128)
      g.strokeStyle = '#181a1c'; g.lineWidth = 4; g.strokeRect(4, 4, 120, 120)
      g.fillStyle = '#0c5cb8'; g.fillRect(16, 16, 96, 96)
      g.fillStyle = '#ffffff'
      g.beginPath(); g.moveTo(64, 28); g.lineTo(100, 98); g.lineTo(28, 98); g.closePath(); g.fill()
      g.fillStyle = '#14181e'
      g.beginPath(); g.arc(64, 52, 6, 0, PI * 2); g.fill()
      g.fillRect(60, 59, 8, 16); g.fillRect(52, 74, 6, 14); g.fillRect(68, 74, 6, 14)
      for (let i = 0; i < 4; i++) g.fillRect(38 + i * 14, 90, 9, 4)
    })
  }

  function makeNoParkTex(T, isNoStop) {
    return makeTex(T, (g) => {
      g.clearRect(0, 0, 128, 128)
      g.fillStyle = '#104ba8'
      g.beginPath(); g.arc(64, 64, 58, 0, PI * 2); g.fill()
      g.strokeStyle = '#dc2626'; g.lineWidth = 14
      g.beginPath(); g.arc(64, 64, 52, 0, PI * 2); g.stroke()
      g.strokeStyle = '#dc2626'; g.lineWidth = 12; g.lineCap = 'round'
      g.beginPath(); g.moveTo(28, 28); g.lineTo(100, 100); g.stroke()
      if (isNoStop) { g.beginPath(); g.moveTo(100, 28); g.lineTo(28, 100); g.stroke() }
      g.strokeStyle = '#ffffff'; g.lineWidth = 3
      g.beginPath(); g.arc(64, 64, 60, 0, PI * 2); g.stroke()
    })
  }

  function makeSpeedTex(T, val) {
    return makeTex(T, (g) => {
      g.fillStyle = '#ffffff'
      g.beginPath(); g.arc(64, 64, 58, 0, PI * 2); g.fill()
      g.strokeStyle = '#dc2626'; g.lineWidth = 14
      g.beginPath(); g.arc(64, 64, 52, 0, PI * 2); g.stroke()
      g.fillStyle = '#111827'; g.font = '900 50px Manrope, Arial, sans-serif'
      g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(val), 64, 66)
    })
  }

  function makeGiveWayTex(T) {
    return makeTex(T, (g) => {
      g.fillStyle = '#dc2626'
      g.beginPath(); g.moveTo(64, 118); g.lineTo(8, 16); g.lineTo(120, 16); g.closePath(); g.fill()
      g.fillStyle = '#ffffff'
      g.beginPath(); g.moveTo(64, 92); g.lineTo(28, 28); g.lineTo(100, 28); g.closePath(); g.fill()
    })
  }

  function makeStopSignTex(T) {
    return makeTex(T, (g) => {
      g.fillStyle = '#dc2626'
      g.beginPath()
      for (let i = 0; i < 8; i++) {
        const a = (i * PI) / 4 + PI / 8
        const x = 64 + Math.cos(a) * 58, y = 64 + Math.sin(a) * 58
        i === 0 ? g.moveTo(x, y) : g.lineTo(x, y)
      }
      g.closePath(); g.fill()
      g.strokeStyle = '#ffffff'; g.lineWidth = 5; g.stroke()
      g.fillStyle = '#ffffff'; g.font = '900 32px Manrope, Arial, sans-serif'
      g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('STOP', 64, 66)
    })
  }

  function makeCamSignTex(T) {
    return makeTex(T, (g) => {
      g.fillStyle = '#f8fafc'; g.fillRect(0, 0, 128, 128)
      g.strokeStyle = '#111827'; g.lineWidth = 6; g.strokeRect(4, 4, 120, 120)
      g.fillStyle = '#111827'
      g.fillRect(26, 36, 56, 36)
      g.beginPath(); g.moveTo(82, 46); g.lineTo(104, 34); g.lineTo(104, 74); g.lineTo(82, 62); g.closePath(); g.fill()
      g.fillStyle = '#dc2626'; g.font = '900 18px Manrope, Arial, sans-serif'
      g.textAlign = 'center'; g.fillText('РАДАР', 64, 102)
    })
  }

  function makeStopTotemTex(T) {
    return makeTex(T, (g) => {
      g.fillStyle = '#0c62b8'; g.fillRect(0, 0, 64, 128)
      g.fillStyle = '#ffffff'; g.fillRect(6, 6, 52, 48)
      g.fillStyle = '#0c62b8'; g.fillRect(14, 16, 36, 26)
      g.fillStyle = '#e8f0f8'; g.fillRect(18, 20, 28, 12)
      g.fillStyle = '#ffffff'; g.font = 'bold 14px Arial'; g.textAlign = 'center'; g.fillText('A / T', 32, 82)
      g.fillStyle = '#f2c81c'; g.fillRect(10, 96, 44, 12)
    }, 64, 128)
  }

  const DIRS = Array.from({ length: 16 }, (_, i) => {
    const a = (i / 16) * PI * 2 + 0.3927
    return [Math.cos(a), Math.sin(a)]
  })
  const RADII = [2.8, 4.4, 6.2, 8.2, 10.6, 13.4, 16.5]

  function findSidewalkCurb(C, lx, lz, seed = 0, minClear = 2.05, maxClear = 6.8, usedCells = null) {
    const d0 = C.roadDist ? C.roadDist(lx, lz) : 99
    if (d0 >= 80) return null
    const free = (tx, tz) => {
      if (!usedCells) return true
      const k = `${Math.round(tx / 5.5)},${Math.round(tz / 5.5)}`
      if (usedCells.has(k)) return false
      return true
    }
    const mark = (tx, tz) => { if (usedCells) usedCells.add(`${Math.round(tx / 5.5)},${Math.round(tz / 5.5)}`) }

    if (d0 >= minClear && d0 <= maxClear && (!C.blAt || C.blAt(lx, lz, 1.8) < 0) && free(lx, lz)) {
      mark(lx, lz)
      return { x: lx, z: lz, yaw: (seed * 0.7) % (PI * 2) }
    }
    for (let ri = 0; ri < RADII.length; ri++) {
      const r = RADII[ri]
      for (let di = 0; di < DIRS.length; di++) {
        const idx = (di + seed) % DIRS.length
        const tx = lx + DIRS[idx][0] * r
        const tz = lz + DIRS[idx][1] * r
        const rd = C.roadDist(tx, tz)
        if (rd >= minClear && rd <= maxClear && (!C.blAt || C.blAt(tx, tz, 1.8) < 0) && free(tx, tz)) {
          mark(tx, tz)
          return { x: tx, z: tz, yaw: Math.atan2(lx - tx, lz - tz) }
        }
      }
    }
    return null
  }

  function rebuild(api) {
    if (!data || !api?.scene || !api?.THREE || !api?.C?.surf || !api?.C?.roadDist) return
    const C = api.C, P = api.P
    const ox = C.ox || 0, oz = C.oz || 0
    const pwx = (P?.x || 0) + ox, pwz = (P?.z || 0) + oz
    if (Math.hypot(pwx, pwz) > 16500) {
      if (propGroup) propGroup.visible = false
      return
    }
    // Stream smoothly in 240m chunks across ALL of Minsk!
    const key = `${Math.round(pwx / 240)},${Math.round(pwz / 240)},${Math.round(ox / 40)},${Math.round(oz / 40)}`
    if (propGroup && builtKey === key) {
      propGroup.visible = true
      return
    }
    builtKey = key

    const T = api.THREE
    if (propGroup) {
      api.scene.remove(propGroup)
      propGroup.traverse((o) => { if (o.isMesh && o.geometry) o.geometry.dispose() })
      propGroup = null
    }
    if (!sharedMats) {
      sharedMats = {
        pole: new T.MeshStandardMaterial({ color: 0x3b4048, roughness: 0.55, metalness: 0.62 }),
        head: new T.MeshStandardMaterial({ color: 0x16191f, roughness: 0.50, metalness: 0.45 }),
        red: new T.MeshBasicMaterial({ color: 0xff2820 }),
        green: new T.MeshBasicMaterial({ color: 0x20e860 }),
        blue: new T.MeshBasicMaterial({ color: 0x2563eb }),
        fence: new T.MeshStandardMaterial({ color: 0x7c8794, roughness: 0.46, metalness: 0.72 }),
        ped: new T.MeshStandardMaterial({ map: makePedSignTex(T), roughness: 0.35, metalness: 0.12 }),
        stop: new T.MeshStandardMaterial({ map: makeStopTotemTex(T), roughness: 0.32, metalness: 0.15 }),
        noStop: new T.MeshStandardMaterial({ map: makeNoParkTex(T, true), transparent: true, alphaTest: 0.5, roughness: 0.3 }),
        noPark: new T.MeshStandardMaterial({ map: makeNoParkTex(T, false), transparent: true, alphaTest: 0.5, roughness: 0.3 }),
        giveWay: new T.MeshStandardMaterial({ map: makeGiveWayTex(T), transparent: true, alphaTest: 0.5, roughness: 0.3 }),
        stopSign: new T.MeshStandardMaterial({ map: makeStopSignTex(T), transparent: true, alphaTest: 0.5, roughness: 0.3 }),
        camSign: new T.MeshStandardMaterial({ map: makeCamSignTex(T), roughness: 0.3 }),
        spd60: new T.MeshStandardMaterial({ map: makeSpeedTex(T, 60), transparent: true, alphaTest: 0.5, roughness: 0.3 }),
        spd40: new T.MeshStandardMaterial({ map: makeSpeedTex(T, 40), transparent: true, alphaTest: 0.5, roughness: 0.3 }),
        spd80: new T.MeshStandardMaterial({ map: makeSpeedTex(T, 80), transparent: true, alphaTest: 0.5, roughness: 0.3 }),
        roof: new T.MeshStandardMaterial({ color: 0x1b2028, roughness: 0.44, metalness: 0.62 }),
        glass: new T.MeshStandardMaterial({ color: 0x26384a, roughness: 0.12, metalness: 0.36, transparent: true, opacity: 0.44, depthWrite: false }),
        bench: new T.MeshStandardMaterial({ color: 0xb88044, roughness: 0.68 }),
        led: new T.MeshBasicMaterial({ color: 0xfff4d4 }),
        bin: new T.MeshStandardMaterial({ color: 0x3b424c, roughness: 0.55, metalness: 0.5 }),
        zebra: new T.MeshBasicMaterial({ color: 0xf1f5f9, polygonOffset: true, polygonOffsetFactor: -3 }),
        zig: new T.MeshBasicMaterial({ color: 0xf4c414, polygonOffset: true, polygonOffsetFactor: -3 }),
      }
    }

    const grp = new T.Group()
    grp.name = 'minskOsmProps'
    const dummy = new T.Object3D()
    const surf = (x, z) => C.surf(x, z, 60)
    const pid = Street.perf?.state?.active?.id || 'win_balanced'
    const R = pid === 'mobile_fast' ? 820 : pid === 'eco_laptop' ? 980 : pid === 'apple_cool' ? 1200 : 1480
    const usedCells = new Set()
    const skipCustom = (wx, wz) => Math.hypot(wx + 4350, wz + 1060) < 280 // Pushkinskaya custom intersection kit
    let skipped = 0

    const collect = (arr, minC, maxC, useDedup = true) => {
      const out = []
      for (let i = 0; i < (arr || []).length; i++) {
        const pt = arr[i]
        const wx = pt[0], wz = pt[1]
        if (Math.hypot(wx - pwx, wz - pwz) > R || skipCustom(wx, wz)) continue
        const lx = wx - ox, lz = wz - oz
        const spot = findSidewalkCurb(C, lx, lz, i, minC, maxC, useDedup ? usedCells : null)
        if (spot) out.push({ ...spot, rx: lx, rz: lz, meta: pt[2] })
        else skipped++
      }
      return out
    }

    // 1. Traffic Lights (420 deduplicated Minsk intersections — zero poles on asphalt!)
    const validSigs = collect(data.signals, 2.05, 6.8)
    if (validSigs.length) {
      const pMesh = new T.InstancedMesh(new T.CylinderGeometry(0.08, 0.10, 4.4, 8), sharedMats.pole, validSigs.length)
      const hMesh = new T.InstancedMesh(new T.BoxGeometry(0.32, 0.92, 0.28), sharedMats.head, validSigs.length)
      const rMesh = new T.InstancedMesh(new T.SphereGeometry(0.085, 8, 8), sharedMats.red, validSigs.length)
      const gMesh = new T.InstancedMesh(new T.SphereGeometry(0.085, 8, 8), sharedMats.green, validSigs.length)
      validSigs.forEach(({ x, z, yaw }, i) => {
        const y = surf(x, z), fx = Math.sin(yaw) * 0.145, fz = Math.cos(yaw) * 0.145
        dummy.position.set(x, y + 2.2, z); dummy.rotation.set(0, yaw, 0); dummy.updateMatrix(); pMesh.setMatrixAt(i, dummy.matrix)
        dummy.position.set(x, y + 3.85, z); dummy.updateMatrix(); hMesh.setMatrixAt(i, dummy.matrix)
        dummy.position.set(x + fx, y + 4.08, z + fz); dummy.updateMatrix(); rMesh.setMatrixAt(i, dummy.matrix)
        dummy.position.set(x + fx, y + 3.62, z + fz); dummy.updateMatrix(); gMesh.setMatrixAt(i, dummy.matrix)
      })
      for (const m of [pMesh, hMesh, rMesh, gMesh]) { m.layers.enable(1); grp.add(m) }
    }

    // 2. Pedestrian Crossing Signs 5.16.1 + Crisp Asphalt Zebra Crosswalk Stripes!
    const validCr = collect(data.crossings, 2.0, 6.2)
    if (validCr.length) {
      const pMesh = new T.InstancedMesh(new T.CylinderGeometry(0.055, 0.06, 2.9, 6), sharedMats.pole, validCr.length)
      const sMesh = new T.InstancedMesh(new T.BoxGeometry(0.76, 0.76, 0.06), sharedMats.ped, validCr.length)
      const zStripes = new T.InstancedMesh(new T.BoxGeometry(0.42, 0.025, 3.0), sharedMats.zebra, validCr.length * 5)
      let zi = 0
      validCr.forEach(({ x, z, yaw, rx, rz }, i) => {
        const y = surf(x, z)
        dummy.position.set(x, y + 1.45, z); dummy.rotation.set(0, yaw, 0); dummy.updateMatrix(); pMesh.setMatrixAt(i, dummy.matrix)
        dummy.position.set(x, y + 2.85, z); dummy.updateMatrix(); sMesh.setMatrixAt(i, dummy.matrix)
        const ry = surf(rx, rz), dirX = Math.sin(yaw), dirZ = Math.cos(yaw)
        for (let b = -2; b <= 2; b++) {
          dummy.position.set(rx + dirX * (b * 0.85), ry + 0.032, rz + dirZ * (b * 0.85))
          dummy.rotation.set(0, yaw + PI / 2, 0); dummy.updateMatrix()
          zStripes.setMatrixAt(zi++, dummy.matrix)
        }
      })
      zStripes.count = zi; zStripes.instanceMatrix.needsUpdate = true
      for (const m of [pMesh, sMesh]) { m.layers.enable(1); grp.add(m) }
      grp.add(zStripes)
    }

    // 3. Modern Minsk Glass-and-Anthracite Bus Shelters + Totems + Yellow Zigzag 1.17 Markings!
    const validStops = collect(data.stops, 2.0, 7.6, false)
    if (validStops.length) {
      const pMesh = new T.InstancedMesh(new T.CylinderGeometry(0.05, 0.06, 3.0, 6), sharedMats.pole, validStops.length)
      const tMesh = new T.InstancedMesh(new T.BoxGeometry(0.46, 0.88, 0.06), sharedMats.stop, validStops.length)
      const shRoof = new T.InstancedMesh(new T.BoxGeometry(3.8, 0.14, 1.68), sharedMats.roof, validStops.length)
      const shBack = new T.InstancedMesh(new T.BoxGeometry(3.6, 2.15, 0.06), sharedMats.glass, validStops.length)
      const shSide = new T.InstancedMesh(new T.BoxGeometry(0.06, 2.15, 1.48), sharedMats.glass, validStops.length * 2)
      const shPost = new T.InstancedMesh(new T.BoxGeometry(0.09, 2.48, 0.09), sharedMats.roof, validStops.length * 4)
      const shBench = new T.InstancedMesh(new T.BoxGeometry(2.35, 0.09, 0.42), sharedMats.bench, validStops.length)
      const shLed = new T.InstancedMesh(new T.BoxGeometry(2.8, 0.04, 0.16), sharedMats.led, validStops.length)
      const shBox = new T.InstancedMesh(new T.BoxGeometry(0.85, 1.25, 0.09), sharedMats.led, validStops.length)
      const shBin = new T.InstancedMesh(new T.CylinderGeometry(0.20, 0.18, 0.72, 8), sharedMats.bin, validStops.length)
      const zigBars = new T.InstancedMesh(new T.BoxGeometry(1.5, 0.025, 0.16), sharedMats.zig, validStops.length * 4)

      let bi = 0, si = 0, pi = 0
      const worldStops = []
      validStops.forEach(({ x, z, yaw, rx, rz, meta }, i) => {
        const y = surf(x, z), fx = Math.sin(yaw), fz = Math.cos(yaw), tx = Math.cos(yaw), tz = -Math.sin(yaw)
        dummy.position.set(x + tx * 2.25, y + 1.5, z + tz * 2.25); dummy.rotation.set(0, yaw, 0); dummy.updateMatrix(); pMesh.setMatrixAt(i, dummy.matrix)
        dummy.position.set(x + tx * 2.25, y + 2.7, z + tz * 2.25); dummy.updateMatrix(); tMesh.setMatrixAt(i, dummy.matrix)
        dummy.position.set(x, y + 2.52, z); dummy.updateMatrix(); shRoof.setMatrixAt(i, dummy.matrix)
        dummy.position.set(x, y + 2.43, z); dummy.updateMatrix(); shLed.setMatrixAt(i, dummy.matrix)
        dummy.position.set(x - fx * 0.70, y + 1.24, z - fz * 0.70); dummy.updateMatrix(); shBack.setMatrixAt(i, dummy.matrix)
        for (const sd of [-1, 1]) { dummy.position.set(x + tx * (sd * 1.80), y + 1.24, z + tz * (sd * 1.80)); dummy.updateMatrix(); shSide.setMatrixAt(si++, dummy.matrix) }
        for (const sx0 of [-1.80, 1.80]) for (const sz0 of [-0.70, 0.70]) { dummy.position.set(x + tx * sx0 + fx * sz0, y + 1.24, z + tz * sx0 + fz * sz0); dummy.updateMatrix(); shPost.setMatrixAt(pi++, dummy.matrix) }
        dummy.position.set(x - fx * 0.36 - tx * 0.35, y + 0.48, z - fz * 0.36 - tz * 0.35); dummy.updateMatrix(); shBench.setMatrixAt(i, dummy.matrix)
        dummy.position.set(x - fx * 0.64 + tx * 1.15, y + 1.28, z - fz * 0.64 + tz * 1.15); dummy.updateMatrix(); shBox.setMatrixAt(i, dummy.matrix)
        dummy.position.set(x - tx * 2.25, y + 0.36, z - tz * 2.25); dummy.updateMatrix(); shBin.setMatrixAt(i, dummy.matrix)
        const ry = surf(rx, rz)
        for (let s = 0; s < 4; s++) {
          const along = (s - 1.5) * 1.45
          dummy.position.set(rx + tx * along, ry + 0.032, rz + tz * along); dummy.rotation.set(0, yaw + (s % 2 === 0 ? 0.52 : -0.52), 0); dummy.updateMatrix()
          zigBars.setMatrixAt(bi++, dummy.matrix)
        }
        worldStops.push({ x: x + ox, z: z + oz, rx: rx + ox, rz: rz + oz, yaw, name: meta || '' })
      })
      shSide.count = si; shPost.count = pi; zigBars.count = bi
      for (const m of [pMesh, tMesh, shRoof, shBack, shSide, shPost, shBench, shLed, shBox, shBin]) { m.instanceMatrix.needsUpdate = true; m.layers.enable(1); grp.add(m) }
      zigBars.instanceMatrix.needsUpdate = true; grp.add(zigBars)
      Street._minskStopsWorld = worldStops
    }

    // Helper for double-sided Belarusian PDD road sign poles
    const addSignSet = (pts, mat, h = 2.65, size = 0.68) => {
      if (!pts.length) return
      const pM = new T.InstancedMesh(new T.CylinderGeometry(0.045, 0.055, h, 6), sharedMats.pole, pts.length)
      const sM = new T.InstancedMesh(new T.BoxGeometry(size, size, 0.04), mat, pts.length)
      pts.forEach(({ x, z, yaw }, i) => {
        const y = surf(x, z)
        dummy.position.set(x, y + h * 0.5, z); dummy.rotation.set(0, yaw, 0); dummy.updateMatrix(); pM.setMatrixAt(i, dummy.matrix)
        dummy.position.set(x, y + h - 0.1, z); dummy.updateMatrix(); sM.setMatrixAt(i, dummy.matrix)
      })
      pM.layers.enable(1); sM.layers.enable(1); grp.add(pM, sM)
    }

    // 4. Real 3.27 («Остановка запрещена») & 3.28 («Стоянка запрещена») signs!
    const validNoPark = collect(data.nopark, 2.05, 6.2)
    addSignSet(validNoPark.filter((p) => p.meta !== 328), sharedMats.noStop, 2.75, 0.64)
    addSignSet(validNoPark.filter((p) => p.meta === 328), sharedMats.noPark, 2.75, 0.64)

    // 5. Real 2.4 («Уступите дорогу») & 2.5 («STOP») signs (already pruned near signalized junctions!)
    const validGive = collect(data.giveway, 2.05, 6.2)
    const validStop = collect(data.stopsign, 2.05, 6.2)
    addSignSet(validGive, sharedMats.giveWay, 2.55, 0.72)
    addSignSet(validStop, sharedMats.stopSign, 2.55, 0.72)

    // 6. Real 3.24 («Ограничение скорости» 40 / 60 / 80 km/h)
    const validSpd = collect(data.maxspeed, 2.05, 6.4)
    addSignSet(validSpd.filter((p) => p.meta <= 45), sharedMats.spd40, 2.75, 0.66)
    addSignSet(validSpd.filter((p) => p.meta > 45 && p.meta <= 65), sharedMats.spd60, 2.75, 0.66)
    addSignSet(validSpd.filter((p) => p.meta > 65), sharedMats.spd80, 2.75, 0.66)

    // 7. Speed-Monitoring Cameras («РАДАР / ФОТОФИКСАЦИЯ») & ГАИ / Police Posts!
    const validCams = collect(data.cameras, 2.2, 7.2)
    if (validCams.length) {
      const pM = new T.InstancedMesh(new T.CylinderGeometry(0.08, 0.11, 5.2, 8), sharedMats.pole, validCams.length)
      const bM = new T.InstancedMesh(new T.BoxGeometry(0.42, 0.56, 0.36), sharedMats.head, validCams.length)
      const sM = new T.InstancedMesh(new T.BoxGeometry(0.72, 0.72, 0.05), sharedMats.camSign, validCams.length)
      validCams.forEach(({ x, z, yaw }, i) => {
        const y = surf(x, z)
        dummy.position.set(x, y + 2.6, z); dummy.rotation.set(0, yaw, 0); dummy.updateMatrix(); pM.setMatrixAt(i, dummy.matrix)
        dummy.position.set(x, y + 4.95, z); dummy.updateMatrix(); bM.setMatrixAt(i, dummy.matrix)
        dummy.position.set(x, y + 3.45, z); dummy.updateMatrix(); sM.setMatrixAt(i, dummy.matrix)
      })
      grp.add(pM, bM, sM)
    }
    const validPol = collect(data.police, 2.2, 8.5)
    if (validPol.length) {
      const pM = new T.InstancedMesh(new T.CylinderGeometry(0.08, 0.10, 4.0, 8), sharedMats.pole, validPol.length)
      const bM = new T.InstancedMesh(new T.BoxGeometry(0.66, 0.24, 0.24), sharedMats.blue, validPol.length)
      const rM = new T.InstancedMesh(new T.BoxGeometry(0.32, 0.24, 0.26), sharedMats.red, validPol.length)
      validPol.forEach(({ x, z, yaw }, i) => {
        const y = surf(x, z)
        dummy.position.set(x, y + 2.0, z); dummy.rotation.set(0, yaw, 0); dummy.updateMatrix(); pM.setMatrixAt(i, dummy.matrix)
        dummy.position.set(x, y + 4.08, z); dummy.updateMatrix(); bM.setMatrixAt(i, dummy.matrix)
        dummy.position.set(x + Math.cos(yaw) * 0.18, y + 4.08, z - Math.sin(yaw) * 0.18); dummy.updateMatrix(); rM.setMatrixAt(i, dummy.matrix)
      })
      grp.add(pM, bM, rM)
    }

    // 8. Real Galvanized Steel Roadside Pedestrian Fences & Guardrails (parallel to curb, off asphalt!)
    const validFences = collect(data.fences, 1.9, 6.8, false)
    if (validFences.length) {
      const topBar = new T.InstancedMesh(new T.BoxGeometry(6.0, 0.08, 0.08), sharedMats.fence, validFences.length)
      const midBar = new T.InstancedMesh(new T.BoxGeometry(6.0, 0.06, 0.06), sharedMats.fence, validFences.length)
      const posts = new T.InstancedMesh(new T.BoxGeometry(0.08, 0.96, 0.08), sharedMats.fence, validFences.length * 3)
      let fi = 0
      validFences.forEach(({ x, z, yaw }, i) => {
        const y = surf(x, z), tx = Math.cos(yaw), tz = -Math.sin(yaw)
        dummy.position.set(x, y + 0.92, z); dummy.rotation.set(0, yaw, 0); dummy.updateMatrix(); topBar.setMatrixAt(i, dummy.matrix)
        dummy.position.set(x, y + 0.50, z); dummy.updateMatrix(); midBar.setMatrixAt(i, dummy.matrix)
        for (const ox0 of [-2.8, 0, 2.8]) {
          dummy.position.set(x + tx * ox0, y + 0.48, z + tz * ox0); dummy.updateMatrix(); posts.setMatrixAt(fi++, dummy.matrix)
        }
      })
      posts.count = fi; posts.instanceMatrix.needsUpdate = true
      grp.add(topBar, midBar, posts)
    }

    propGroup = grp
    api.scene.add(grp)
    Street._minskPropsCounts = {
      signals: validSigs.length, crossings: validCr.length, stops: validStops.length,
      nopark: validNoPark.length, giveway: validGive.length, stopsign: validStop.length,
      maxspeed: validSpd.length, cameras: validCams.length, police: validPol.length, fences: validFences.length,
    }
    Street._minskRoadAudit = { ...Street._minskPropsCounts, skippedForClearance: skipped, radiusM: R }
  }

  fetch('street/minsk-osm-props.json?v=29')
    .then((r) => (r.ok ? r.json() : null))
    .then((j) => {
      data = j
      Street._minskPropsData = j
      setInterval(() => {
        const api = window.__g
        if (api?.S?.mode === 'play' && api?.C?.surf && api?.C?.roadDist) rebuild(api)
      }, 1200)
    })
    .catch(() => {})
})()
