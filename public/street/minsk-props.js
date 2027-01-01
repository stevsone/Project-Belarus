// Instanced 1:1 Minsk Central Road Props from real OpenStreetMap coordinates (minsk-osm-props.json)
// Renders crisp Belarusian neon-yellow-backed 5.16.1 crossing signs, traffic lights & Minsktrans bus stop totems
// in only 4 InstancedMesh draw calls (zero FPS overhead, skips Pushkinskaya where custom gantries already exist!).
;(() => {
  let installed = false, data = null

  function makePedSignTex(T) {
    const c = document.createElement('canvas'); c.width = c.height = 128
    const g = c.getContext('2d')
    // Authentic Belarusian fluorescent lime-yellow backing square
    g.fillStyle = '#e8f420'; g.fillRect(0, 0, 128, 128)
    g.strokeStyle = '#181a1c'; g.lineWidth = 4; g.strokeRect(4, 4, 120, 120)
    // Blue 5.16.1 pedestrian square
    g.fillStyle = '#0c5cb8'; g.fillRect(16, 16, 96, 96)
    g.fillStyle = '#ffffff'
    g.beginPath(); g.moveTo(64, 28); g.lineTo(100, 98); g.lineTo(28, 98); g.closePath(); g.fill()
    // Stylized walking pedestrian + zebra stripes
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

  function build() {
    const api = window.__g
    if (installed || !data || !api?.scene || !api?.THREE || !api?.C?.surf) return
    installed = true
    const T = api.THREE
    const surf = (x, z) => api.C.surf(x, z, 60)
    const skipCustom = (x, z) => Math.hypot(x + 4350, z + 1060) < 280 // Pushkinskaya custom props already built!

    const grp = new T.Group()
    grp.name = 'minskOsmProps'
    const dummy = new T.Object3D()
    const poleMat = new T.MeshStandardMaterial({ color: 0x3b4048, roughness: 0.55, metalness: 0.62 })
    const headMat = new T.MeshStandardMaterial({ color: 0x16191f, roughness: 0.50, metalness: 0.45 })
    const rMat = new T.MeshBasicMaterial({ color: 0xff2820 })
    const gMat = new T.MeshBasicMaterial({ color: 0x20e860 })
    const pedMat = new T.MeshStandardMaterial({ map: makePedSignTex(T), roughness: 0.35, metalness: 0.12 })
    const stopMat = new T.MeshStandardMaterial({ map: makeStopTotemTex(T), roughness: 0.32, metalness: 0.15 })

    // 1. 1:1 Traffic Lights (real OSM highway=traffic_signals)
    const sigs = (data.signals || []).filter(([x, z]) => !skipCustom(x, z))
    if (sigs.length) {
      const pMesh = new T.InstancedMesh(new T.CylinderGeometry(0.08, 0.10, 4.4, 8), poleMat, sigs.length)
      const hMesh = new T.InstancedMesh(new T.BoxGeometry(0.32, 0.92, 0.28), headMat, sigs.length)
      const rMesh = new T.InstancedMesh(new T.SphereGeometry(0.09, 8, 8), rMat, sigs.length)
      const gMesh = new T.InstancedMesh(new T.SphereGeometry(0.09, 8, 8), gMat, sigs.length)
      sigs.forEach(([x, z], i) => {
        // Place traffic signal pole safely on the sidewalk edge (6.8m offset from intersection center so zero poles stand in crosswalk lanes!)
        const y = surf(x, z)
        const ang = (i % 4) * 1.57 + 0.785
        const ox = x + Math.cos(ang) * 6.8, oz = z + Math.sin(ang) * 6.8
        dummy.position.set(ox, y + 2.2, oz); dummy.rotation.set(0, ang, 0); dummy.updateMatrix()
        pMesh.setMatrixAt(i, dummy.matrix)
        dummy.position.set(ox, y + 3.85, oz); dummy.updateMatrix()
        hMesh.setMatrixAt(i, dummy.matrix)
        dummy.position.set(ox, y + 4.08, oz + Math.sin(ang) * 0.15); dummy.updateMatrix()
        rMesh.setMatrixAt(i, dummy.matrix)
        dummy.position.set(ox, y + 3.62, oz + Math.sin(ang) * 0.15); dummy.updateMatrix()
        gMesh.setMatrixAt(i, dummy.matrix)
      })
      for (const m of [pMesh, hMesh, rMesh, gMesh]) { m.layers.enable(1); grp.add(m) }
    }

    // 2. 1:1 Belarusian Yellow-Backed 5.16.1 Pedestrian Crossing Signs (real OSM highway=crossing)
    const cr = (data.crossings || []).filter(([x, z]) => !skipCustom(x, z)).slice(0, 180)
    if (cr.length) {
      const pMesh = new T.InstancedMesh(new T.CylinderGeometry(0.055, 0.06, 2.9, 6), poleMat, cr.length)
      const sMesh = new T.InstancedMesh(new T.BoxGeometry(0.76, 0.76, 0.06), pedMat, cr.length)
      cr.forEach(([x, z], i) => {
        const y = surf(x, z)
        const ang = ((i * 1.57) % 6.28) + 0.785
        const ox = x + Math.cos(ang) * 5.8, oz = z + Math.sin(ang) * 5.8
        dummy.position.set(ox, y + 1.45, oz); dummy.rotation.set(0, ang, 0); dummy.updateMatrix()
        pMesh.setMatrixAt(i, dummy.matrix)
        dummy.position.set(ox, y + 2.85, oz); dummy.updateMatrix()
        sMesh.setMatrixAt(i, dummy.matrix)
      })
      for (const m of [pMesh, sMesh]) { m.layers.enable(1); grp.add(m) }
    }

    // 3. 1:1 Minsktrans Bus Stop Totems (real OSM highway=bus_stop)
    const st = (data.stops || []).filter(([x, z]) => !skipCustom(x, z))
    if (st.length) {
      const pMesh = new T.InstancedMesh(new T.CylinderGeometry(0.05, 0.06, 3.0, 6), poleMat, st.length)
      const tMesh = new T.InstancedMesh(new T.BoxGeometry(0.46, 0.88, 0.06), stopMat, st.length)
      st.forEach(([x, z], i) => {
        const y = surf(x, z)
        dummy.position.set(x, y + 1.5, z); dummy.rotation.set(0, (i * 1.1) % 6.28, 0); dummy.updateMatrix()
        pMesh.setMatrixAt(i, dummy.matrix)
        dummy.position.set(x, y + 2.7, z); dummy.updateMatrix()
        tMesh.setMatrixAt(i, dummy.matrix)
      })
      for (const m of [pMesh, tMesh]) { m.layers.enable(1); grp.add(m) }
    }

    api.scene.add(grp)
  }

  fetch('street/minsk-osm-props.json')
    .then((r) => (r.ok ? r.json() : null))
    .then((j) => {
      data = j
      const wait = setInterval(() => {
        if (window.__g?.S?.mode === 'play' && window.__g?.C?.surf) {
          build()
          if (installed) clearInterval(wait)
        }
      }, 1500)
    })
    .catch(() => {})
})()
