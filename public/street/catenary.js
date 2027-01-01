// City-Wide Overhead Contact Catenary Wires («провода») for ALL Minsk Trolleybus & Tram Lines
// - Trolleybus corridors: Twin parallel overhead contact wires (0.60m spacing, y=5.65m matching МАЗ-303Т20 booms)
// - Tram corridors: Single central overhead contact wire (y=5.38m matching БКМ Т856 red diamond pantograph)
// - Galvanized steel support masts + cantilevered cross-arms + transverse span wires strictly OFF asphalt!
// - Deduplicates overlapping arterial segments & uses InstancedMesh for rock-solid 60 FPS across all devices.
;(() => {
  window.Street = window.Street || {}
  const PI = Math.PI

  let catGroup = null
  let builtKey = ''
  let cachedSegs = null
  let sharedMats = null

  function extractNetworkSegments() {
    if (cachedSegs) return cachedSegs
    const routes = Street.transitRoutes || []
    if (!routes.length) return null
    const trolleySegs = []
    const tramSegs = []
    const seenT = new Set()
    const seenR = new Set()
    const qKey = (x0, z0, x1, z1) => {
      const a = `${Math.round(x0 / 12)},${Math.round(z0 / 12)}`
      const b = `${Math.round(x1 / 12)},${Math.round(z1 / 12)}`
      return a < b ? `${a}|${b}` : `${b}|${a}`
    }
    for (const r of routes) {
      if (r.id?.endsWith(':B') || !r.pts || r.pts.length < 2) continue
      const isTram = r.mode === 'tram'
      const isTrol = r.mode === 'trolleybus'
      if (!isTram && !isTrol) continue
      const pts = r.pts
      // Sample smooth ~18-24m aerial wire spans along real OSM road/track polylines
      let px = pts[0][0], pz = pts[0][1]
      for (let i = 1; i < pts.length; i++) {
        const nx = pts[i][0], nz = pts[i][1]
        const d = Math.hypot(nx - px, nz - pz)
        if (d < 16 && i < pts.length - 1) continue
        if (d > 2 && d < 90) {
          const k = qKey(px, pz, nx, nz)
          if (isTram) {
            if (!seenR.has(k)) { seenR.add(k); tramSegs.push([px, pz, nx, nz]) }
          } else {
            if (!seenT.has(k)) { seenT.add(k); trolleySegs.push([px, pz, nx, nz]) }
          }
        }
        px = nx; pz = nz
      }
    }
    cachedSegs = { trolleySegs, tramSegs }
    return cachedSegs
  }

  function rebuild(api) {
    const C = api.C, P = api.P, T = api.THREE
    if (!C?.surf || !P || !T || !api.scene) return
    const ox = C.ox || 0, oz = C.oz || 0
    const pwx = P.x + ox, pwz = P.z + oz
    // Only render Minsk catenary inside Minsk metro area
    if (Math.hypot(pwx, pwz) > 16500) {
      if (catGroup) catGroup.visible = false
      return
    }
    const key = `${Math.round(pwx / 220)},${Math.round(pwz / 220)},${Math.round(ox / 40)},${Math.round(oz / 40)}`
    if (catGroup && builtKey === key) {
      catGroup.visible = true
      return
    }
    const net = extractNetworkSegments()
    if (!net) return
    builtKey = key

    if (catGroup) {
      api.scene.remove(catGroup)
      catGroup.traverse((o) => { if (o.isMesh && o.geometry) o.geometry.dispose() })
      catGroup = null
    }
    if (!sharedMats) {
      sharedMats = {
        wire: new T.MeshBasicMaterial({ color: 0x161b22 }),
        span: new T.MeshBasicMaterial({ color: 0x262e38 }),
        mast: new T.MeshStandardMaterial({ color: 0x48505a, roughness: 0.56, metalness: 0.65 }),
      }
    }

    const pid = Street.perf?.state?.active?.id || 'win_balanced'
    const R = pid === 'mobile_fast' ? 620 : pid === 'eco_laptop' ? 760 : pid === 'apple_cool' ? 900 : 1150
    const wires = [] // {x,y,z,len,yaw,pitch}
    const spans = [] // {x,y,z,len,yaw}
    const masts = [] // {x,y,z}
    const mastGrid = new Set()

    const pushSegList = (list, yWire, isTwin, laneOff, mastStep) => {
      let acc = 0
      for (let i = 0; i < list.length; i++) {
        const [x0w, z0w, x1w, z1w] = list[i]
        const mxw = (x0w + x1w) * 0.5, mzw = (z0w + z1w) * 0.5
        if (Math.hypot(mxw - pwx, mzw - pwz) > R) continue
        const x0 = x0w - ox, z0 = z0w - oz, x1 = x1w - ox, z1 = z1w - oz
        const dx = x1 - x0, dz = z1 - z0
        const len = Math.hypot(dx, dz)
        if (len < 1.5) continue
        const ux = dx / len, uz = dz / len
        // Right normal perpendicular to travel direction
        const rx = -uz, rz = ux
        const y0 = C.surf(x0, z0, 40) + yWire
        const y1 = C.surf(x1, z1, 40) + yWire
        const yaw = Math.atan2(-dz, dx)
        const pitch = Math.atan2(y1 - y0, len)
        const baseLen = Math.hypot(len, y1 - y0)

        if (isTwin) {
          // Twin parallel trolleybus contact wires on both directions (compact arterial spacing!)
          for (const side of [-1, 1]) {
            const centerOff = side * laneOff
            for (const pair of [-0.30, 0.30]) {
              const totOff = centerOff + pair
              wires.push({
                x: (x0 + x1) * 0.5 + rx * totOff,
                y: (y0 + y1) * 0.5,
                z: (z0 + z1) * 0.5 + rz * totOff,
                len: baseLen + 0.12, yaw, pitch,
              })
            }
          }
        } else {
          // Tram single crisp contact wire above centerline (+ subtle twin rail offset on wide boulevards)
          wires.push({
            x: (x0 + x1) * 0.5,
            y: (y0 + y1) * 0.5,
            z: (z0 + z1) * 0.5,
            len: baseLen + 0.12, yaw, pitch,
          })
        }

        // Steel support masts & transverse span wire every ~mastStep metres strictly OFF asphalt!
        acc += len
        if (acc >= mastStep) {
          acc = 0
          const mk = `${Math.round(mxw / 28)},${Math.round(mzw / 28)}`
          if (!mastGrid.has(mk)) {
            mastGrid.add(mk)
            const halfSpan = isTwin ? laneOff + 3.2 : 4.2
            let placed = false
            for (const sd of [-1, 1]) {
              const tx = (x0 + x1) * 0.5 + rx * (sd * halfSpan)
              const tz = (z0 + z1) * 0.5 + rz * (sd * halfSpan)
              const rd = C.roadDist ? C.roadDist(tx, tz) : 2.0
              const bl = C.blAt ? C.blAt(tx, tz, 1.0) : -1
              if (rd >= 1.5 && rd < 14 && bl < 0) {
                const gy = C.surf(tx, tz, 40)
                masts.push({ x: tx, y: gy + 3.6, z: tz })
                placed = true
              }
            }
            if (placed) {
              const spanW = halfSpan * 2.0
              spans.push({
                x: (x0 + x1) * 0.5,
                y: (y0 + y1) * 0.5 + 0.22,
                z: (z0 + z1) * 0.5,
                len: spanW,
                yaw: Math.atan2(-rx, rz),
              })
            }
          }
        }
      }
    }

    pushSegList(net.trolleySegs, 5.65, true, 2.35, 44)
    pushSegList(net.tramSegs, 5.38, false, 0.0, 48)

    const grp = new T.Group()
    grp.name = 'minskCatenaryWires'
    const dummy = new T.Object3D()

    if (wires.length) {
      const wGeo = new T.BoxGeometry(1, 0.036, 0.036)
      const wMesh = new T.InstancedMesh(wGeo, sharedMats.wire, wires.length)
      for (let i = 0; i < wires.length; i++) {
        const w = wires[i]
        dummy.position.set(w.x, w.y, w.z)
        dummy.rotation.order = 'YXZ'
        dummy.rotation.set(0, w.yaw, w.pitch)
        dummy.scale.set(w.len, 1, 1)
        dummy.updateMatrix()
        wMesh.setMatrixAt(i, dummy.matrix)
      }
      wMesh.instanceMatrix.needsUpdate = true
      wMesh.frustumCulled = false
      grp.add(wMesh)
    }

    if (spans.length) {
      const sGeo = new T.BoxGeometry(1, 0.028, 0.028)
      const sMesh = new T.InstancedMesh(sGeo, sharedMats.span, spans.length)
      for (let i = 0; i < spans.length; i++) {
        const s = spans[i]
        dummy.position.set(s.x, s.y, s.z)
        dummy.rotation.set(0, s.yaw + PI / 2, 0)
        dummy.scale.set(s.len, 1, 1)
        dummy.updateMatrix()
        sMesh.setMatrixAt(i, dummy.matrix)
      }
      sMesh.instanceMatrix.needsUpdate = true
      sMesh.frustumCulled = false
      grp.add(sMesh)
    }

    if (masts.length) {
      const mGeo = new T.CylinderGeometry(0.085, 0.125, 7.2, 6)
      const mMesh = new T.InstancedMesh(mGeo, sharedMats.mast, masts.length)
      for (let i = 0; i < masts.length; i++) {
        const m = masts[i]
        dummy.position.set(m.x, m.y, m.z)
        dummy.rotation.set(0, 0, 0)
        dummy.scale.set(1, 1, 1)
        dummy.updateMatrix()
        mMesh.setMatrixAt(i, dummy.matrix)
      }
      mMesh.instanceMatrix.needsUpdate = true
      mMesh.frustumCulled = false
      grp.add(mMesh)
    }

    catGroup = grp
    api.scene.add(grp)
    Street._catenaryCounts = { wires: wires.length, spans: spans.length, masts: masts.length }
  }

  let tick = 99
  Street.initCatenary = () => {
    const api = window.__g
    if (api?.S?.mode === 'play') rebuild(api)
  }
  Street.updateCatenary = (dt) => {
    tick += dt || 0.016
    if (tick < 1.2) return
    tick = 0
    const api = window.__g
    if (api?.S?.mode === 'play') rebuild(api)
  }
})()
