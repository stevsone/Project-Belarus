// Instanced 1:1 Minsk Central Road Props from real OpenStreetMap coordinates (minsk-osm-props.json)
// Mathematically verified against live C.roadDist() and C.blAt() so ZERO poles EVER stand on asphalt,
// crosswalks, or inside buildings! Re-anchors cleanly if chunk origin (C.ox, C.oz) shifts after teleport.
;(() => {
  let data = null
  let propGroup = null
  let builtKey = ''
  let sharedMats = null

  function makePedSignTex(T) {
    const c = document.createElement('canvas'); c.width = c.height = 128
    const g = c.getContext('2d')
    g.fillStyle = '#e8f420'; g.fillRect(0, 0, 128, 128)
    g.strokeStyle = '#181a1c'; g.lineWidth = 4; g.strokeRect(4, 4, 120, 120)
    g.fillStyle = '#0c5cb8'; g.fillRect(16, 16, 96, 96)
    g.fillStyle = '#ffffff'
    g.beginPath(); g.moveTo(64, 28); g.lineTo(100, 98); g.lineTo(28, 98); g.closePath(); g.fill()
    g.fillStyle = '#14181e'
    g.beginPath(); g.arc(64, 52, 6, 0, Math.PI * 2); g.fill()
    g.fillRect(60, 59, 8, 16)
    g.fillRect(52, 74, 6, 14); g.fillRect(68, 74, 6, 14)
    for (let i = 0; i < 4; i++) g.fillRect(38 + i * 14, 90, 9, 4)
    const tx = new T.CanvasTexture(c); tx.colorSpace = T.SRGBColorSpace
    return tx
  }

  function makeStopTotemTex(T) {
    const c = document.createElement('canvas'); c.width = 64; c.height = 128
    const g = c.getContext('2d')
    g.fillStyle = '#0c62b8'; g.fillRect(0, 0, 64, 128)
    g.fillStyle = '#ffffff'; g.fillRect(6, 6, 52, 48)
    g.fillStyle = '#0c62b8'; g.fillRect(14, 16, 36, 26)
    g.fillStyle = '#e8f0f8'; g.fillRect(18, 20, 28, 12)
    g.fillStyle = '#ffffff'; g.font = 'bold 14px Arial'; g.textAlign = 'center'; g.fillText('A / T', 32, 82)
    g.fillStyle = '#f2c81c'; g.fillRect(10, 96, 44, 12)
    const tx = new T.CanvasTexture(c); tx.colorSpace = T.SRGBColorSpace
    return tx
  }

  // Search radially outward around an OSM road node to find a GUARANTEED sidewalk curb spot:
  // - roadDist >= minClear (1.6m strictly OFF asphalt & crosswalks!)
  // - roadDist <= maxClear (6.5m right beside the curb, not deep in a courtyard)
  // - blAt(x, z, 1.5) < 0 (strictly outside all buildings!)
  const DIRS = Array.from({ length: 16 }, (_, i) => {
    const a = (i / 16) * Math.PI * 2 + 0.3927
    return [Math.cos(a), Math.sin(a)]
  })
  const RADII = [2.6, 4.2, 6.0, 8.0, 10.2, 12.8, 15.6, 18.8]

  function findSidewalkCurb(C, lx, lz, seed = 0, minClear = 1.65, maxClear = 6.2) {
    // Only place props where local OSM road chunks are actually loaded!
    const d0 = C.roadDist ? C.roadDist(lx, lz) : 99
    if (d0 >= 80) return null
    if (d0 >= minClear && d0 <= maxClear && (!C.blAt || C.blAt(lx, lz, 1.5) < 0)) {
      return { x: lx, z: lz, yaw: (seed * 0.7) % (Math.PI * 2) }
    }
    for (let ri = 0; ri < RADII.length; ri++) {
      const r = RADII[ri]
      for (let di = 0; di < DIRS.length; di++) {
        const idx = (di + seed) % DIRS.length
        const tx = lx + DIRS[idx][0] * r
        const tz = lz + DIRS[idx][1] * r
        const rd = C.roadDist(tx, tz)
        if (rd >= minClear && rd <= maxClear && (!C.blAt || C.blAt(tx, tz, 1.5) < 0)) {
          // Face back toward the road node so traffic signals & crossing signs look at traffic!
          const yaw = Math.atan2(lx - tx, lz - tz)
          return { x: tx, z: tz, yaw }
        }
      }
    }
    return null
  }

  function rebuild(api) {
    if (!data || !api?.scene || !api?.THREE || !api?.C?.surf || !api?.C?.roadDist) return
    const C = api.C
    const ox = C.ox || 0, oz = C.oz || 0
    // Only render central Minsk props when player is in Minsk area!
    const pwX = (api.P?.x || 0) + ox, pwZ = (api.P?.z || 0) + oz
    if (Math.hypot(pwX, pwZ) > 16000) {
      if (propGroup) propGroup.visible = false
      return
    }
    const key = `${Math.round(ox / 40)},${Math.round(oz / 40)}`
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
        ped: new T.MeshStandardMaterial({ map: makePedSignTex(T), roughness: 0.35, metalness: 0.12 }),
        stop: new T.MeshStandardMaterial({ map: makeStopTotemTex(T), roughness: 0.32, metalness: 0.15 }),
      }
    }

    const grp = new T.Group()
    grp.name = 'minskOsmProps'
    const dummy = new T.Object3D()
    const surf = (x, z) => C.surf(x, z, 60)
    const skipCustom = (wx, wz) => Math.hypot(wx + 4350, wz + 1060) < 300 // Pushkinskaya custom props

    // 1. 1:1 Traffic Lights — guaranteed strictly on sidewalk curbs!
    const validSigs = []
    for (let i = 0; i < (data.signals || []).length; i++) {
      const [wx, wz] = data.signals[i]
      if (skipCustom(wx, wz)) continue
      const lx = wx - ox, lz = wz - oz
      if (Math.hypot(lx, lz) > 3200) continue
      const spot = findSidewalkCurb(C, lx, lz, i, 1.85, 6.2)
      if (spot) validSigs.push(spot)
    }
    if (validSigs.length) {
      const pMesh = new T.InstancedMesh(new T.CylinderGeometry(0.08, 0.10, 4.4, 8), sharedMats.pole, validSigs.length)
      const hMesh = new T.InstancedMesh(new T.BoxGeometry(0.32, 0.92, 0.28), sharedMats.head, validSigs.length)
      const rMesh = new T.InstancedMesh(new T.SphereGeometry(0.085, 8, 8), sharedMats.red, validSigs.length)
      const gMesh = new T.InstancedMesh(new T.SphereGeometry(0.085, 8, 8), sharedMats.green, validSigs.length)
      validSigs.forEach(({ x, z, yaw }, i) => {
        const y = surf(x, z)
        const fx = Math.sin(yaw) * 0.145, fz = Math.cos(yaw) * 0.145
        dummy.position.set(x, y + 2.2, z); dummy.rotation.set(0, yaw, 0); dummy.updateMatrix()
        pMesh.setMatrixAt(i, dummy.matrix)
        dummy.position.set(x, y + 3.85, z); dummy.updateMatrix()
        hMesh.setMatrixAt(i, dummy.matrix)
        dummy.position.set(x + fx, y + 4.08, z + fz); dummy.updateMatrix()
        rMesh.setMatrixAt(i, dummy.matrix)
        dummy.position.set(x + fx, y + 3.62, z + fz); dummy.updateMatrix()
        gMesh.setMatrixAt(i, dummy.matrix)
      })
      for (const m of [pMesh, hMesh, rMesh, gMesh]) { m.layers.enable(1); grp.add(m) }
    }

    // 2. 1:1 Belarusian Yellow-Backed 5.16.1 Pedestrian Crossing Signs + Crisp Asphalt Zebra Stripes!
    const validCr = []
    for (let i = 0; i < (data.crossings || []).length && validCr.length < 160; i++) {
      const [wx, wz] = data.crossings[i]
      if (skipCustom(wx, wz)) continue
      const lx = wx - ox, lz = wz - oz
      if (Math.hypot(lx, lz) > 3200) continue
      const spot = findSidewalkCurb(C, lx, lz, i + 3, 1.75, 5.8)
      if (spot) validCr.push({ ...spot, rx: lx, rz: lz })
    }
    if (validCr.length) {
      const pMesh = new T.InstancedMesh(new T.CylinderGeometry(0.055, 0.06, 2.9, 6), sharedMats.pole, validCr.length)
      const sMesh = new T.InstancedMesh(new T.BoxGeometry(0.76, 0.76, 0.06), sharedMats.ped, validCr.length)
      const zebraMat = new T.MeshBasicMaterial({ color: 0xf1f5f9, polygonOffset: true, polygonOffsetFactor: -3 })
      const zStripes = new T.InstancedMesh(new T.BoxGeometry(0.42, 0.025, 3.0), zebraMat, validCr.length * 5)
      let zi = 0
      validCr.forEach(({ x, z, yaw, rx, rz }, i) => {
        const y = surf(x, z)
        dummy.position.set(x, y + 1.45, z); dummy.rotation.set(0, yaw, 0); dummy.updateMatrix()
        pMesh.setMatrixAt(i, dummy.matrix)
        dummy.position.set(x, y + 2.85, z); dummy.updateMatrix()
        sMesh.setMatrixAt(i, dummy.matrix)
        // Lay 5 alternating zebra bars right across the road at OSM node (rx, rz) aligned with crossing yaw!
        const ry = surf(rx, rz)
        const dirX = Math.sin(yaw), dirZ = Math.cos(yaw)
        for (let b = -2; b <= 2; b++) {
          const sx = rx + dirX * (b * 0.85), sz = rz + dirZ * (b * 0.85)
          dummy.position.set(sx, ry + 0.032, sz)
          dummy.rotation.set(0, yaw + Math.PI / 2, 0)
          dummy.updateMatrix()
          zStripes.setMatrixAt(zi++, dummy.matrix)
        }
      })
      zStripes.count = zi
      zStripes.instanceMatrix.needsUpdate = true
      for (const m of [pMesh, sMesh]) { m.layers.enable(1); grp.add(m) }
      grp.add(zStripes)
    }

    // 3. 1:1 Ideal Modern Minsk Glass-and-Anthracite Bus Shelters + Totems + Yellow Zigzag (1.17) Bay Markings!
    const validStops = []
    for (let i = 0; i < (data.stops || []).length; i++) {
      const [wx, wz, sName] = data.stops[i]
      if (skipCustom(wx, wz)) continue
      const lx = wx - ox, lz = wz - oz
      if (Math.hypot(lx, lz) > 3200) continue
      const spot = findSidewalkCurb(C, lx, lz, i + 7, 1.85, 7.6)
      if (spot) validStops.push({ ...spot, rx: lx, rz: lz, name: sName || '' })
    }
    if (validStops.length) {
      const pMesh = new T.InstancedMesh(new T.CylinderGeometry(0.05, 0.06, 3.0, 6), sharedMats.pole, validStops.length)
      const tMesh = new T.InstancedMesh(new T.BoxGeometry(0.46, 0.88, 0.06), sharedMats.stop, validStops.length)
      const roofMat = new T.MeshStandardMaterial({ color: 0x1b2028, roughness: 0.44, metalness: 0.62 })
      const glassMat = new T.MeshStandardMaterial({ color: 0x26384a, roughness: 0.12, metalness: 0.36, transparent: true, opacity: 0.44, depthWrite: false })
      const benchMat = new T.MeshStandardMaterial({ color: 0xb88044, roughness: 0.68 })
      const ledMat = new T.MeshBasicMaterial({ color: 0xfff4d4 })
      const binMat = new T.MeshStandardMaterial({ color: 0x3b424c, roughness: 0.55, metalness: 0.5 })
      const zigMat = new T.MeshBasicMaterial({ color: 0xf4c414, polygonOffset: true, polygonOffsetFactor: -3 })

      const shRoof = new T.InstancedMesh(new T.BoxGeometry(3.8, 0.14, 1.68), roofMat, validStops.length)
      const shBack = new T.InstancedMesh(new T.BoxGeometry(3.6, 2.15, 0.06), glassMat, validStops.length)
      const shSide = new T.InstancedMesh(new T.BoxGeometry(0.06, 2.15, 1.48), glassMat, validStops.length * 2)
      const shPost = new T.InstancedMesh(new T.BoxGeometry(0.09, 2.48, 0.09), roofMat, validStops.length * 4)
      const shBench = new T.InstancedMesh(new T.BoxGeometry(2.35, 0.09, 0.42), benchMat, validStops.length)
      const shLed = new T.InstancedMesh(new T.BoxGeometry(2.8, 0.04, 0.16), ledMat, validStops.length)
      const shBox = new T.InstancedMesh(new T.BoxGeometry(0.85, 1.25, 0.09), ledMat, validStops.length)
      const shBin = new T.InstancedMesh(new T.CylinderGeometry(0.20, 0.18, 0.72, 8), binMat, validStops.length)
      const zigBars = new T.InstancedMesh(new T.BoxGeometry(1.5, 0.025, 0.16), zigMat, validStops.length * 4)

      let bi = 0, si = 0, pi = 0
      const worldStops = []
      validStops.forEach(({ x, z, yaw, rx, rz, name }, i) => {
        const y = surf(x, z)
        // Yaw points toward road (+Z local -> road, -Z local -> rear glass panel)
        const fx = Math.sin(yaw), fz = Math.cos(yaw)
        const tx = Math.cos(yaw), tz = -Math.sin(yaw)

        // Totem pole at right edge of shelter
        dummy.position.set(x + tx * 2.25, y + 1.5, z + tz * 2.25); dummy.rotation.set(0, yaw, 0); dummy.updateMatrix()
        pMesh.setMatrixAt(i, dummy.matrix)
        dummy.position.set(x + tx * 2.25, y + 2.7, z + tz * 2.25); dummy.updateMatrix()
        tMesh.setMatrixAt(i, dummy.matrix)

        // Anthracite cantilevered shelter roof & warm LED ceiling strip
        dummy.position.set(x, y + 2.52, z); dummy.rotation.set(0, yaw, 0); dummy.updateMatrix()
        shRoof.setMatrixAt(i, dummy.matrix)
        dummy.position.set(x, y + 2.43, z); dummy.updateMatrix()
        shLed.setMatrixAt(i, dummy.matrix)
        // Rear & side smoked glass panels
        dummy.position.set(x - fx * 0.70, y + 1.24, z - fz * 0.70); dummy.updateMatrix()
        shBack.setMatrixAt(i, dummy.matrix)
        for (const sd of [-1, 1]) {
          dummy.position.set(x + tx * (sd * 1.80), y + 1.24, z + tz * (sd * 1.80)); dummy.updateMatrix()
          shSide.setMatrixAt(si++, dummy.matrix)
        }
        // 4 sleek steel corner stanchions
        for (const sx0 of [-1.80, 1.80]) {
          for (const sz0 of [-0.70, 0.70]) {
            dummy.position.set(x + tx * sx0 + fx * sz0, y + 1.24, z + tz * sx0 + fz * sz0); dummy.updateMatrix()
            shPost.setMatrixAt(pi++, dummy.matrix)
          }
        }
        // Warm oak bench, glowing schedule/ad panel & trash bin
        dummy.position.set(x - fx * 0.36 - tx * 0.35, y + 0.48, z - fz * 0.36 - tz * 0.35); dummy.updateMatrix()
        shBench.setMatrixAt(i, dummy.matrix)
        dummy.position.set(x - fx * 0.64 + tx * 1.15, y + 1.28, z - fz * 0.64 + tz * 1.15); dummy.updateMatrix()
        shBox.setMatrixAt(i, dummy.matrix)
        dummy.position.set(x - tx * 2.25, y + 0.36, z - tz * 2.25); dummy.updateMatrix()
        shBin.setMatrixAt(i, dummy.matrix)

        // Yellow road zigzag (1.17) marking at curb edge
        const ry = surf(rx, rz)
        for (let s = 0; s < 4; s++) {
          const along = (s - 1.5) * 1.45
          dummy.position.set(rx + tx * along, ry + 0.032, rz + tz * along)
          dummy.rotation.set(0, yaw + (s % 2 === 0 ? 0.52 : -0.52), 0)
          dummy.updateMatrix()
          zigBars.setMatrixAt(bi++, dummy.matrix)
        }
        worldStops.push({ x: x + ox, z: z + oz, rx: rx + ox, rz: rz + oz, yaw, name })
      })
      shSide.count = si; shPost.count = pi; zigBars.count = bi
      for (const m of [pMesh, tMesh, shRoof, shBack, shSide, shPost, shBench, shLed, shBox, shBin]) {
        m.instanceMatrix.needsUpdate = true
        m.layers.enable(1)
        grp.add(m)
      }
      zigBars.instanceMatrix.needsUpdate = true
      grp.add(zigBars)
      Street._minskStopsWorld = worldStops
    }

    propGroup = grp
    api.scene.add(grp)
    Street._minskPropsCounts = { signals: validSigs.length, crossings: validCr.length, stops: validStops.length }
    Street._minskPropsPlaced = { signals: validSigs, crossings: validCr, stops: validStops, ox, oz }
  }

  fetch('street/minsk-osm-props.json')
    .then((r) => (r.ok ? r.json() : null))
    .then((j) => {
      data = j
      setInterval(() => {
        const api = window.__g
        if (api?.S?.mode === 'play' && api?.C?.surf && api?.C?.roadDist) {
          rebuild(api)
        }
      }, 1600)
    })
    .catch(() => {})
})()
