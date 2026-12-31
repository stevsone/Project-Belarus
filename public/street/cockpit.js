// Ultra-Detailed 1st-Person Interior / Cockpit (Alcantara & Carbon Dashboard, High-DPI Digital+Analog Cluster,
// Live Infotainment Minimap + Radio Visualizer, Rotating 3-Spoke Sport Wheel + Paddle Shifters, Ambient LEDs!)
;(() => {
  const clamp = (v, l = 0, h = 1) => Math.min(h, Math.max(l, v))

  function makeCarbonTex(T) {
    const c = document.createElement('canvas')
    c.width = c.height = 128
    const g = c.getContext('2d')
    g.fillStyle = '#151922'
    g.fillRect(0, 0, 128, 128)
    for (let y = 0; y < 128; y += 8) {
      for (let x = 0; x < 128; x += 8) {
        const odd = ((x + y) / 8) % 2
        g.fillStyle = odd ? '#202633' : '#10141c'
        g.fillRect(x, y, 7, 7)
        g.fillStyle = odd ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.22)'
        g.fillRect(x, y, 7, 2)
      }
    }
    const tex = new T.CanvasTexture(c)
    tex.wrapS = tex.wrapT = T.RepeatWrapping
    tex.repeat.set(8, 3)
    return tex
  }

  function makeLeatherTex(T) {
    const c = document.createElement('canvas')
    c.width = c.height = 128
    const g = c.getContext('2d')
    g.fillStyle = '#171a21'
    g.fillRect(0, 0, 128, 128)
    for (let i = 0; i < 1600; i++) {
      const v = 18 + Math.floor(Math.random() * 18)
      g.fillStyle = `rgb(${v},${v + 2},${v + 6})`
      g.fillRect(Math.random() * 128, Math.random() * 128, 2, 2)
    }
    const tex = new T.CanvasTexture(c)
    tex.wrapS = tex.wrapT = T.RepeatWrapping
    tex.repeat.set(6, 6)
    return tex
  }

  let sharedCarbon = null, sharedLeather = null

  Street.buildCockpit = (car) => {
    const T = window.__g?.THREE
    if (!T || !car?.body) return null
    if (car.richCockpit) {
      car.body.remove(car.richCockpit.group)
      car.richCockpit = null
    }
    if (!sharedCarbon) {
      sharedCarbon = makeCarbonTex(T)
      sharedLeather = makeLeatherTex(T)
    }

    const spec = car.sp
    const [ex, ey, ez] = spec.eye || [-0.02, 1.0, -0.365]
    // Eye sits at (ex, ey, ez) looking toward +X!
    const root = new T.Group()
    root.name = 'streetRichCockpit'

    const alcantara = new T.MeshStandardMaterial({
      color: 0x1a1e26, map: sharedLeather, roughness: 0.88, metalness: 0.06,
    })
    const carbonMat = new T.MeshStandardMaterial({
      color: 0x262c38, map: sharedCarbon, roughness: 0.28, metalness: 0.42,
    })
    const brushedAlu = new T.MeshStandardMaterial({
      color: 0xc2cbd6, roughness: 0.22, metalness: 0.88,
    })
    const pianoBlack = new T.MeshStandardMaterial({
      color: 0x0a0d14, roughness: 0.12, metalness: 0.35,
    })
    const stitchRed = new T.MeshStandardMaterial({
      color: 0xff2842, roughness: 0.5, metalness: 0.1, emissive: 0x660a14, emissiveIntensity: 0.45,
    })
    const ambLedMat = new T.MeshStandardMaterial({
      color: 0x00e8ff, emissive: 0x00e8ff, emissiveIntensity: 2.2, roughness: 0.15,
    })
    const headliner = new T.MeshStandardMaterial({
      color: 0x13161d, roughness: 0.95, metalness: 0.02,
    })
    const mirrorGlass = new T.MeshStandardMaterial({
      color: 0x1f2d3e, roughness: 0.05, metalness: 0.92,
    })

    const add = (geo, mat, x, y, z, rx = 0, ry = 0, rz = 0, parent = root) => {
      const m = new T.Mesh(geo, mat)
      m.position.set(x, y, z)
      m.rotation.set(rx, ry, rz)
      m.layers.enable(1)
      m.frustumCulled = false
      parent.add(m)
      return m
    }

    const dx = ex + 0.56 // dashboard front face X
    const dy = ey - 0.27 // dashboard main height

    // 1. Sculpted Multi-Tier Alcantara Dashboard Deck + Contrast Stitching
    add(new T.BoxGeometry(0.46, 0.26, 1.48), alcantara, dx + 0.16, dy - 0.11, 0)
    // Angled upper soft-touch dash pad sloping toward windshield
    add(new T.BoxGeometry(0.42, 0.055, 1.46), alcantara, dx + 0.20, dy + 0.025, 0, 0, 0, -0.09)
    // Contrast red sport stitching line across the entire dash!
    add(new T.BoxGeometry(0.01, 0.008, 1.42), stitchRed, dx - 0.015, dy + 0.018, 0)
    // Glowing Ambient Interior LED Light Strip (syncs with car's neon!)
    add(new T.BoxGeometry(0.012, 0.011, 1.38), ambLedMat, dx - 0.042, dy - 0.045, 0)
    // Sculpted Carbon Fiber Trim Fascia across passenger + center dash
    add(new T.BoxGeometry(0.03, 0.095, 1.38), carbonMat, dx - 0.032, dy - 0.095, 0)

    // 2. Sculpted Instrument Binnacle Hood over Driver's Gauges
    add(new T.BoxGeometry(0.24, 0.035, 0.42), alcantara, dx + 0.04, dy + 0.118, ez)
    add(new T.BoxGeometry(0.22, 0.15, 0.035), alcantara, dx + 0.04, dy + 0.045, ez - 0.21, 0.12, 0, 0)
    add(new T.BoxGeometry(0.22, 0.15, 0.035), alcantara, dx + 0.04, dy + 0.045, ez + 0.21, -0.12, 0, 0)
    add(new T.BoxGeometry(0.02, 0.145, 0.40), pianoBlack, dx + 0.08, dy + 0.045, ez, 0, 0, -0.18)

    // High-DPI 1024×384 Animated Instrument Cluster Canvas!
    const clusterCv = document.createElement('canvas')
    clusterCv.width = 1024
    clusterCv.height = 384
    const clusterTex = new T.CanvasTexture(clusterCv)
    clusterTex.anisotropy = 4
    const clusterMat = new T.MeshBasicMaterial({ map: clusterTex })
    const clusterPlane = new T.Mesh(new T.PlaneGeometry(0.37, 0.138), clusterMat)
    clusterPlane.position.set(dx + 0.065, dy + 0.045, ez)
    clusterPlane.rotation.set(0, -Math.PI / 2, 0)
    clusterPlane.rotateX(-0.18)
    clusterPlane.layers.enable(1)
    clusterPlane.frustumCulled = false
    root.add(clusterPlane)

    // Brushed aluminum gauge bezel rings framing the cluster
    for (const zo of [-0.11, 0.11]) {
      const ring = new T.Mesh(new T.TorusGeometry(0.056, 0.0045, 10, 28), brushedAlu)
      ring.position.set(dx + 0.060, dy + 0.044, ez + zo)
      ring.rotation.y = -Math.PI / 2
      ring.layers.enable(1)
      root.add(ring)
    }

    // 3. Angled Center Console + Carbon Tunnel + Live Infotainment Touchscreen!
    add(new T.BoxGeometry(0.58, 0.24, 0.28), alcantara, dx - 0.14, dy - 0.28, 0.04)
    add(new T.BoxGeometry(0.54, 0.025, 0.22), carbonMat, dx - 0.14, dy - 0.155, 0.04)

    // Infotainment Screen (512×320 Live Street, Radio Track, Visualizer & Clock!)
    const screenCv = document.createElement('canvas')
    screenCv.width = 512
    screenCv.height = 320
    const screenTex = new T.CanvasTexture(screenCv)
    const screenMat = new T.MeshBasicMaterial({ map: screenTex })
    add(new T.BoxGeometry(0.024, 0.145, 0.245), pianoBlack, dx + 0.02, dy + 0.025, 0.06, 0, -0.18, -0.12)
    const screenPlane = new T.Mesh(new T.PlaneGeometry(0.225, 0.126), screenMat)
    screenPlane.position.set(dx + 0.006, dy + 0.025, 0.058)
    screenPlane.rotation.set(0, -Math.PI / 2 - 0.18, 0)
    screenPlane.rotateX(-0.12)
    screenPlane.layers.enable(1)
    screenPlane.frustumCulled = false
    root.add(screenPlane)

    // Recessed Air Vents with Chrome Louvers + Red Push Start Button
    for (const vz of [-0.62, -0.06, 0.18, 0.58]) {
      add(new T.BoxGeometry(0.022, 0.046, 0.095), pianoBlack, dx - 0.036, dy - 0.088, vz)
      add(new T.BoxGeometry(0.026, 0.007, 0.086), brushedAlu, dx - 0.039, dy - 0.088, vz)
    }
    const startBtn = add(new T.CylinderGeometry(0.015, 0.015, 0.014, 16), stitchRed, dx - 0.042, dy - 0.11, ez + 0.24, 0, 0, Math.PI / 2)
    startBtn.layers.enable(1)

    // Short-Throw Titanium Gear Shifter (tilts when changing gears!)
    const shifterGroup = new T.Group()
    shifterGroup.position.set(dx - 0.22, dy - 0.145, 0.04)
    add(new T.CylinderGeometry(0.036, 0.056, 0.06, 14), alcantara, 0, 0.02, 0, 0, 0, 0, shifterGroup)
    add(new T.CylinderGeometry(0.009, 0.011, 0.11, 10), brushedAlu, 0, 0.075, 0, 0, 0, 0, shifterGroup)
    add(new T.SphereGeometry(0.024, 16, 12), carbonMat, 0, 0.135, 0, 0, 0, 0, shifterGroup)
    root.add(shifterGroup)

    // 4. Sculpted 3-Spoke D-Shaped Racing Steering Wheel + Metallic Paddle Shifters!
    const wheelPivot = new T.Group()
    wheelPivot.position.set(ex + 0.36, ey - 0.215, ez)
    wheelPivot.rotation.set(0, -Math.PI / 2, 0)
    wheelPivot.rotateX(-0.28)
    // Steering column stalk behind wheel
    add(new T.CylinderGeometry(0.038, 0.045, 0.22, 16), pianoBlack, 0, 0, -0.11, Math.PI / 2, 0, 0, wheelPivot)
    const wheelSpin = new T.Group()
    wheelPivot.add(wheelSpin)
    // Thick ergonomic Alcantara rim
    add(new T.TorusGeometry(0.168, 0.0195, 16, 56), alcantara, 0, 0, 0, 0, 0, 0, wheelSpin)
    // Iconic Red 12-o'clock Motorsports Center Stripe!
    add(new T.TorusGeometry(0.168, 0.0205, 10, 12, 0.16), stitchRed, 0, 0, 0, 0, 0, Math.PI / 2 - 0.08, wheelSpin)
    // 3 Brushed Aluminum & Carbon Spokes
    for (const ang of [0.16, Math.PI - 0.16, -Math.PI / 2]) {
      const spk = new T.Group()
      spk.rotation.z = ang
      add(new T.BoxGeometry(0.135, 0.034, 0.018), carbonMat, 0.095, 0, -0.008, 0, 0, 0, spk)
      add(new T.BoxGeometry(0.125, 0.014, 0.022), brushedAlu, 0.095, 0, -0.003, 0, 0, 0, spk)
      wheelSpin.add(spk)
    }
    // Sculpted Center Airbag Hub + Metallic Badge Ring
    add(new T.CylinderGeometry(0.064, 0.068, 0.044, 24), alcantara, 0, 0, 0.008, Math.PI / 2, 0, 0, wheelSpin)
    add(new T.TorusGeometry(0.044, 0.0035, 10, 24), brushedAlu, 0, 0, 0.031, 0, 0, 0, wheelSpin)
    add(new T.CircleGeometry(0.022, 18), ambLedMat, 0, 0, 0.032, 0, 0, 0, wheelSpin)
    // Metallic F1 Paddle Shifters (- / +) behind wheel!
    for (const ps of [-1, 1]) {
      add(new T.BoxGeometry(0.034, 0.095, 0.008), brushedAlu, ps * 0.105, 0.02, -0.028, 0, 0, -ps * 0.12, wheelSpin)
    }
    root.add(wheelPivot)

    // 5. Cabin Framing: Angled A-Pillars, Roof Visor, Side Door Sills & Floating Rear-View Mirror!
    const roofY = ey + 0.30
    // Roof header bar
    add(new T.BoxGeometry(0.32, 0.055, 1.32), headliner, ex + 0.24, roofY, 0)
    // Left & Right A-pillars angling forward to the dash corners
    for (const s of [-1, 1]) {
      add(new T.BoxGeometry(0.068, 0.68, 0.072), headliner, ex + 0.56, ey + 0.01, s * 0.67, s * 0.14, 0, -0.78)
      // Door upper armrest bolster & glowing ambient side strip
      add(new T.BoxGeometry(0.86, 0.26, 0.08), alcantara, ex + 0.12, dy - 0.08, s * 0.72)
      add(new T.BoxGeometry(0.76, 0.011, 0.012), ambLedMat, ex + 0.14, dy + 0.02, s * 0.678)
    }
    // Floating Sleek Rear-View Mirror with Stalk
    add(new T.CylinderGeometry(0.009, 0.012, 0.09, 10), pianoBlack, ex + 0.42, roofY - 0.05, 0.02, 0, 0, -0.3)
    add(new T.BoxGeometry(0.024, 0.068, 0.23), pianoBlack, ex + 0.39, roofY - 0.095, 0.02)
    add(new T.PlaneGeometry(0.215, 0.056), mirrorGlass, ex + 0.376, roofY - 0.095, 0.02, 0, -Math.PI / 2, 0)

    // Sculpted visible hood silhouette through the windshield (so you feel the car's nose!)
    const hoodMat = new T.MeshStandardMaterial({
      color: spec.color || 0x1e2530, roughness: 0.16, metalness: 0.42,
    })
    const hoodMesh = add(new T.BoxGeometry(1.15, 0.05, 1.24), hoodMat, dx + 0.92, dy - 0.04, 0, 0, 0, -0.06)

    // Interior soft ambient illumination so materials show depth at night!
    const cabinLight = new T.PointLight(0x88ccff, 0.55, 2.2, 2.0)
    cabinLight.position.set(ex + 0.15, ey + 0.22, 0)
    root.add(cabinLight)

    root.visible = false
    car.body.add(root)

    car.richCockpit = {
      group: root,
      wheelSpin,
      shifterGroup,
      ambLedMat,
      hoodMat,
      hoodMesh,
      cabinLight,
      clusterCv,
      clusterCtx: clusterCv.getContext('2d'),
      clusterTex,
      screenCv,
      screenCtx: screenCv.getContext('2d'),
      screenTex,
      timer: 0,
    }
    return car.richCockpit
  }

  function drawCluster(ck, p) {
    const g = ck.clusterCtx
    const W = 1024, H = 384
    g.fillStyle = '#050812'
    g.fillRect(0, 0, W, H)

    // Subtle carbon grid background
    const grad = g.createRadialGradient(W / 2, H / 2, 20, W / 2, H / 2, 520)
    grad.addColorStop(0, 'rgba(0, 210, 255, 0.14)')
    grad.addColorStop(1, 'rgba(4, 7, 16, 0.98)')
    g.fillStyle = grad
    g.fillRect(0, 0, W, H)

    const kmh = Math.round(Math.abs(p.v || 0) * 3.6)
    const rpm = clamp(p.rpm || 0.14, 0.1, 1)
    const voice = Street.voices?.[p.sp.eng] || { red: 8000 }
    const maxRpm = Math.ceil(voice.red / 1000)
    const maxSpd = Math.max(280, Math.ceil((p.sp.max || 300) / 40) * 40)
    const now = performance.now() * 0.001
    const blinkOn = Math.floor(now * 2.6) % 2 === 0
    const opt = Street.optics || {}

    const drawDial = (cx, cy, r, val, maxVal, unit, redFrom, accent) => {
      g.save()
      g.translate(cx, cy)
      g.beginPath()
      g.strokeStyle = 'rgba(255,255,255,0.12)'
      g.lineWidth = 14
      g.arc(0, 0, r, 0.75 * Math.PI, 2.25 * Math.PI)
      g.stroke()

      const frac = clamp(val / maxVal, 0, 1.02)
      const endA = (0.75 + 1.5 * frac) * Math.PI
      g.beginPath()
      g.strokeStyle = frac > redFrom ? '#ff2455' : accent
      g.shadowColor = frac > redFrom ? '#ff2455' : accent
      g.shadowBlur = 18
      g.lineWidth = 12
      g.arc(0, 0, r, 0.75 * Math.PI, endA)
      g.stroke()
      g.shadowBlur = 0

      // Ticks & Numbers
      const steps = maxVal <= 10 ? maxVal : 8
      g.font = '800 22px Unbounded, Arial, sans-serif'
      g.textAlign = 'center'
      g.textBaseline = 'middle'
      for (let i = 0; i <= steps; i++) {
        const a = (0.75 + (1.5 * i) / steps) * Math.PI
        const isRed = i / steps >= redFrom
        g.strokeStyle = isRed ? '#ff3355' : '#dff6ff'
        g.lineWidth = 4
        g.beginPath()
        g.moveTo(Math.cos(a) * (r - 12), Math.sin(a) * (r - 12))
        g.lineTo(Math.cos(a) * (r - 28), Math.sin(a) * (r - 28))
        g.stroke()
        g.fillStyle = isRed ? '#ff4466' : '#e8f7ff'
        const lbl = Math.round((maxVal * i) / steps)
        g.fillText(String(lbl), Math.cos(a) * (r - 50), Math.sin(a) * (r - 50))
      }

      // Glowing needle
      g.rotate(endA)
      g.fillStyle = '#ffffff'
      g.shadowColor = accent
      g.shadowBlur = 14
      g.beginPath()
      g.moveTo(-24, -4)
      g.lineTo(r - 18, -2)
      g.lineTo(r - 18, 2)
      g.lineTo(-24, 4)
      g.closePath()
      g.fill()
      g.shadowBlur = 0
      g.fillStyle = '#111828'
      g.beginPath()
      g.arc(0, 0, 22, 0, Math.PI * 2)
      g.fill()
      g.strokeStyle = accent
      g.lineWidth = 3
      g.stroke()
      g.restore()

      g.font = '700 16px Manrope, Arial, sans-serif'
      g.fillStyle = 'rgba(180,220,255,0.75)'
      g.textAlign = 'center'
      g.fillText(unit, cx, cy + 72)
    }

    // Left: RPM Tachometer | Right: Speedometer
    drawDial(215, 206, 148, rpm * maxRpm, maxRpm, 'RPM ×1000', 0.82, '#00e8ff')
    drawDial(809, 206, 148, kmh, maxSpd, 'КМ/Ч', 0.88, '#a2ff00')

    // Center OLED Telemetry Panel
    g.fillStyle = 'rgba(8, 16, 34, 0.92)'
    g.strokeStyle = 'rgba(0, 232, 255, 0.45)'
    g.lineWidth = 3
    g.beginPath()
    g.roundRect(388, 34, 248, 316, 18)
    g.fill()
    g.stroke()

    // Turn Signal Arrows + High Beam Indicator + PDD Speed Limit!
    const leftSig = (opt.left || opt.hazard) && blinkOn
    const rightSig = (opt.right || opt.hazard) && blinkOn
    g.font = '800 32px Arial, sans-serif'
    g.textAlign = 'center'
    g.fillStyle = leftSig ? '#22ff66' : 'rgba(255,255,255,0.12)'
    g.fillText('◀', 426, 72)
    g.fillStyle = rightSig ? '#22ff66' : 'rgba(255,255,255,0.12)'
    g.fillText('▶', 598, 72)

    g.fillStyle = Street.highBeam ? '#00d8ff' : 'rgba(255,255,255,0.14)'
    g.font = '800 18px Manrope, sans-serif'
    g.fillText(Street.highBeam ? '💡 ДАЛЬНИЙ' : '💡 БЛИЖНИЙ', 512, 70)

    // Big Digital Speed & Gear
    g.font = '800 74px Unbounded, Arial, sans-serif'
    g.fillStyle = p.boosting ? '#70f8ff' : '#ffffff'
    g.fillText(String(kmh), 512, 164)

    g.font = '800 34px Unbounded, Arial, sans-serif'
    g.fillStyle = p.gear === 'R' ? '#ff3366' : '#a2ff00'
    g.fillText('GEAR  ' + String(p.gear || 1), 512, 224)

    // NOS & Turbo Bars inside OLED
    const nos = clamp(p.charge ?? 1, 0, 1)
    const psi = clamp(p.pressure ?? 0, 0, 1)
    g.font = '700 15px Manrope, sans-serif'
    g.textAlign = 'left'
    g.fillStyle = '#00e8ff'
    g.fillText('NOS', 412, 272)
    g.fillStyle = 'rgba(255,255,255,0.12)'
    g.fillRect(462, 260, 150, 14)
    g.fillStyle = p.boosting ? '#66ffff' : '#a2ff00'
    g.fillRect(462, 260, 150 * nos, 14)

    g.fillStyle = '#ffb800'
    g.fillText('BAR', 412, 306)
    g.fillStyle = 'rgba(255,255,255,0.12)'
    g.fillRect(462, 294, 150, 14)
    g.fillStyle = '#ffb800'
    g.fillRect(462, 294, 150 * psi, 14)

    // Active PDD speed limit pill
    if (Street.realism?.pdd) {
      g.fillStyle = '#fff'
      g.beginPath()
      g.arc(512, 332, 16, 0, Math.PI * 2)
      g.fill()
      g.strokeStyle = '#e02020'
      g.lineWidth = 4
      g.stroke()
      g.fillStyle = '#111'
      g.font = '800 15px Arial, sans-serif'
      g.textAlign = 'center'
      g.fillText(String(Street.pddLimit || 60), 512, 337)
    }
    ck.clusterTex.needsUpdate = true
  }

  function drawInfotainment(ck, p) {
    const g = ck.screenCtx
    const W = 512, H = 320
    g.fillStyle = '#070e1e'
    g.fillRect(0, 0, W, H)

    // Top status bar
    g.fillStyle = 'rgba(0, 232, 255, 0.14)'
    g.fillRect(0, 0, W, 44)
    g.font = '800 18px Unbounded, Arial, sans-serif'
    g.fillStyle = '#00e8ff'
    g.textAlign = 'left'
    g.fillText('BELARUS OS', 18, 29)

    const d = new Date()
    g.textAlign = 'right'
    g.fillStyle = '#eef8ff'
    g.fillText(`${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`, W - 18, 29)

    // Current Street & District
    const stName = document.querySelector('#st b')?.textContent || 'Минск'
    const stSub = document.querySelector('#st span')?.textContent || 'Беларусь 1:1'
    g.textAlign = 'left'
    g.font = '800 24px Manrope, Arial, sans-serif'
    g.fillStyle = '#ffffff'
    g.fillText(stName.slice(0, 28), 20, 92)
    g.font = '600 17px Manrope, Arial, sans-serif'
    g.fillStyle = '#89b4dc'
    g.fillText(stSub.slice(0, 34), 20, 120)

    // Radio Now Playing Box + Animated Audio Bars
    g.fillStyle = 'rgba(255, 255, 255, 0.06)'
    g.beginPath()
    g.roundRect(18, 146, W - 36, 152, 14)
    g.fill()
    g.strokeStyle = 'rgba(162, 255, 0, 0.35)'
    g.lineWidth = 2
    g.stroke()

    const rInfo = Street.radio?.getCurrent?.() || { title: 'NFS Underground Radio', artist: 'Нажмите [R] для музыки', playing: false }
    g.font = '700 15px Manrope, Arial, sans-serif'
    g.fillStyle = '#a2ff00'
    g.fillText(rInfo.playing ? '♪ EA TRAX · ИГРАЕТ' : '♪ РАДИО · ПАУЗА', 34, 176)
    g.font = '800 22px Manrope, Arial, sans-serif'
    g.fillStyle = '#ffffff'
    g.fillText((rInfo.title || '').slice(0, 26), 34, 210)
    g.font = '600 16px Manrope, Arial, sans-serif'
    g.fillStyle = '#9ac6ea'
    g.fillText((rInfo.artist || '').slice(0, 30), 34, 236)

    // Animated equalizer bars
    const t = performance.now() * 0.008
    for (let i = 0; i < 16; i++) {
      const h = rInfo.playing ? 8 + Math.abs(Math.sin(t * 1.4 + i * 0.85)) * 32 : 4
      g.fillStyle = i % 2 ? '#00e8ff' : '#a2ff00'
      g.fillRect(34 + i * 27, 286 - h, 18, h)
    }
    ck.screenTex.needsUpdate = true
  }

  Street.updateCockpit = (car, p, dt) => {
    const api = window.__g
    if (!car || !api) return
    const show = api.S.mode === 'play' && api.S.view === 1 && !Street.onFoot?.active
    if (!show) {
      if (car.richCockpit) car.richCockpit.group.visible = false
      return
    }
    if (!car.richCockpit) Street.buildCockpit(car)
    const ck = car.richCockpit
    if (!ck) return

    // Hide old boxy fallback cockpit whenever our sculpted cockpit is active
    if (car.ck?.g) car.ck.g.visible = false
    ck.group.visible = true

    // Smooth steering wheel rotation (approx 1.45 full turns lock-to-lock)
    const targetRot = (p.st || 0) * 2.55
    ck.wheelSpin.rotation.z += (targetRot - ck.wheelSpin.rotation.z) * Math.min(1, dt * 16)

    // Subtle shifter tilt per gear
    const gNum = typeof p.gear === 'number' ? p.gear : 0
    const sx = gNum === 0 ? -0.18 : gNum % 2 ? 0.14 : -0.14
    const sz = gNum === 0 ? -0.14 : (Math.floor((gNum - 1) / 2) - 1) * 0.12
    ck.shifterGroup.rotation.z += (sx - ck.shifterGroup.rotation.z) * Math.min(1, dt * 12)
    ck.shifterGroup.rotation.x += (sz - ck.shifterGroup.rotation.x) * Math.min(1, dt * 12)

    // Sync ambient LEDs & visible hood paint color
    const nc = Street.neons[car.sp.setup.neon || 0]
    const ledHex = nc?.hex || 0x00e8ff
    ck.ambLedMat.color.setHex(ledHex)
    ck.ambLedMat.emissive.setHex(ledHex)
    ck.cabinLight.color.setHex(ledHex)
    ck.cabinLight.intensity = 0.35 + (api.U?.uNight?.value || 0) * 0.65
    ck.hoodMat.color.setHex(car.sp.color || 0x222834)
    ck.hoodMesh.visible = !Street.carState?.hood

    ck.timer += dt
    if (ck.timer >= 0.05) {
      ck.timer = 0
      drawCluster(ck, p)
      drawInfotainment(ck, p)
    }
  }
})()
