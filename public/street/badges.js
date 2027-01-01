// High-Resolution Procedural Brand Badges & Emblems (256x256 CanvasTexture) for all 19 Blacklist / Hero cars!
// Used cleanly in BOTH the wet-asphalt Hero Showroom (studio.js) and the live 3D world (game.js)!
;(() => {
  window.Street = window.Street || {}
  const cache = new Map()

  const CAR_BRAND = {
    e46: 'bmw',
    mustang: 'mustang',
    jewels: 'mustang',
    slr: 'mercedes',
    c209: 'mercedes',
    db9: 'aston',
    viper: 'viper',
    corvette: 'corvette',
    gallardo: 'lamborghini',
    evo: 'mitsubishi',
    eclipse: 'mitsubishi',
    cayman: 'porsche',
    p997: 'porsche',
    se3p: 'mazda',
    a80: 'toyota',
    is300: 'lexus',
    gti: 'vw',
    r34: 'nissan',
    z350: 'nissan',
    charger70: 'dodge',
    challenger: 'dodge',
    rx7veil: 'mazda',
    gtr35: 'nissan',
    r34ff: 'nissan',
    eclipse95: 'mitsubishi',
  }

  function drawChromeRing(ctx, cx, cy, r, thickness = 16) {
    const g = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r)
    g.addColorStop(0, '#ffffff')
    g.addColorStop(0.28, '#cbd4e0')
    g.addColorStop(0.52, '#5a6370')
    g.addColorStop(0.75, '#eef3fa')
    g.addColorStop(1, '#7a8494')
    ctx.fillStyle = g
    ctx.beginPath()
    ctx.arc(cx, cy, r, 0, Math.PI * 2)
    ctx.fill()
    ctx.strokeStyle = 'rgba(0,0,0,0.45)'
    ctx.lineWidth = 3
    ctx.stroke()
    ctx.fillStyle = '#0c1016'
    ctx.beginPath()
    ctx.arc(cx, cy, r - thickness, 0, Math.PI * 2)
    ctx.fill()
  }

  function makeBadgeCanvas(brand) {
    const cv = document.createElement('canvas')
    cv.width = 256
    cv.height = 256
    const ctx = cv.getContext('2d')
    ctx.clearRect(0, 0, 256, 256)
    const cx = 128, cy = 128

    if (brand === 'bmw') {
      drawChromeRing(ctx, cx, cy, 114, 10)
      // Black ring with BMW letters
      ctx.fillStyle = '#090c12'
      ctx.beginPath(); ctx.arc(cx, cy, 104, 0, Math.PI * 2); ctx.fill()
      ctx.strokeStyle = '#dde6f2'; ctx.lineWidth = 4
      ctx.beginPath(); ctx.arc(cx, cy, 68, 0, Math.PI * 2); ctx.stroke()
      // Quadrants
      const r = 66
      const quads = [
        [Math.PI, Math.PI * 1.5, '#0066b1'],
        [Math.PI * 1.5, Math.PI * 2, '#f5f8fc'],
        [0, Math.PI * 0.5, '#0066b1'],
        [Math.PI * 0.5, Math.PI, '#f5f8fc'],
      ]
      for (const [a0, a1, col] of quads) {
        ctx.fillStyle = col
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, r, a0, a1); ctx.closePath(); ctx.fill()
      }
      // White B M W lettering
      ctx.fillStyle = '#ffffff'; ctx.font = '800 32px Arial, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(-0.78); ctx.fillText('B', 0, -84); ctx.restore()
      ctx.fillText('M', cx, cy - 85)
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(0.78); ctx.fillText('W', 0, -84); ctx.restore()
    } else if (brand === 'mercedes') {
      drawChromeRing(ctx, cx, cy, 112, 14)
      ctx.fillStyle = '#0b1018'
      ctx.beginPath(); ctx.arc(cx, cy, 98, 0, Math.PI * 2); ctx.fill()
      const grad = ctx.createLinearGradient(40, 40, 210, 210)
      grad.addColorStop(0, '#ffffff'); grad.addColorStop(0.5, '#b8c4d4'); grad.addColorStop(1, '#ffffff')
      ctx.fillStyle = grad
      for (let i = 0; i < 3; i++) {
        ctx.save()
        ctx.translate(cx, cy)
        ctx.rotate((i * Math.PI * 2) / 3 - Math.PI / 2)
        ctx.beginPath()
        ctx.moveTo(0, 0); ctx.lineTo(14, -14); ctx.lineTo(100, 0); ctx.lineTo(14, 14); ctx.closePath()
        ctx.fill()
        ctx.restore()
      }
      ctx.fillStyle = '#6c7686'; ctx.beginPath(); ctx.arc(cx, cy, 10, 0, Math.PI * 2); ctx.fill()
    } else if (brand === 'viper') {
      // Classic red & silver Dodge Viper shield emblem!
      ctx.save()
      ctx.beginPath()
      ctx.moveTo(cx, 18)
      ctx.quadraticCurveTo(222, 24, 218, 96)
      ctx.quadraticCurveTo(212, 186, cx, 238)
      ctx.quadraticCurveTo(44, 186, 38, 96)
      ctx.quadraticCurveTo(34, 24, cx, 18)
      ctx.closePath()
      const border = ctx.createLinearGradient(30, 20, 226, 236)
      border.addColorStop(0, '#ffffff'); border.addColorStop(0.5, '#7e8999'); border.addColorStop(1, '#e8eef6')
      ctx.fillStyle = border; ctx.fill()
      ctx.lineWidth = 4; ctx.strokeStyle = '#181818'; ctx.stroke()
      ctx.scale(0.84, 0.84); ctx.translate(24.5, 24.5)
      ctx.fillStyle = '#b4121b'; ctx.fill()
      // Stylized viper cobra silhouette
      ctx.fillStyle = '#f2f5fa'
      ctx.beginPath()
      ctx.moveTo(128, 42); ctx.lineTo(174, 72); ctx.lineTo(164, 128); ctx.lineTo(142, 152)
      ctx.lineTo(148, 198); ctx.lineTo(128, 216); ctx.lineTo(108, 198); ctx.lineTo(114, 152)
      ctx.lineTo(92, 128); ctx.lineTo(82, 72); ctx.closePath(); ctx.fill()
      ctx.fillStyle = '#0d1016'
      ctx.beginPath(); ctx.moveTo(100, 88); ctx.lineTo(120, 100); ctx.lineTo(104, 106); ctx.closePath(); ctx.fill()
      ctx.beginPath(); ctx.moveTo(156, 88); ctx.lineTo(136, 100); ctx.lineTo(152, 106); ctx.closePath(); ctx.fill()
      // Fangs
      ctx.fillStyle = '#ffffff'
      ctx.beginPath(); ctx.moveTo(116, 134); ctx.lineTo(122, 152); ctx.lineTo(126, 134); ctx.closePath(); ctx.fill()
      ctx.beginPath(); ctx.moveTo(140, 134); ctx.lineTo(134, 152); ctx.lineTo(130, 134); ctx.closePath(); ctx.fill()
      ctx.restore()
    } else if (brand === 'lamborghini') {
      ctx.beginPath()
      ctx.moveTo(cx, 16); ctx.lineTo(220, 56); ctx.lineTo(208, 162); ctx.lineTo(cx, 240); ctx.lineTo(48, 162); ctx.lineTo(36, 56); ctx.closePath()
      const gold = ctx.createLinearGradient(36, 20, 220, 236)
      gold.addColorStop(0, '#ffe47a'); gold.addColorStop(0.5, '#c28d22'); gold.addColorStop(1, '#ffdf66')
      ctx.fillStyle = gold; ctx.fill()
      ctx.lineWidth = 4; ctx.strokeStyle = '#181308'; ctx.stroke()
      ctx.beginPath()
      ctx.moveTo(cx, 32); ctx.lineTo(204, 66); ctx.lineTo(194, 156); ctx.lineTo(cx, 222); ctx.lineTo(62, 156); ctx.lineTo(52, 66); ctx.closePath()
      ctx.fillStyle = '#0e0e10'; ctx.fill()
      // Charging golden bull silhouette
      ctx.fillStyle = gold
      ctx.beginPath()
      ctx.ellipse(126, 140, 44, 24, -0.22, 0, Math.PI * 2); ctx.fill()
      ctx.beginPath(); ctx.moveTo(156, 118); ctx.lineTo(186, 102); ctx.lineTo(174, 128); ctx.closePath(); ctx.fill()
      ctx.beginPath(); ctx.moveTo(100, 152); ctx.lineTo(80, 186); ctx.lineTo(96, 186); ctx.closePath(); ctx.fill()
      ctx.beginPath(); ctx.moveTo(146, 152); ctx.lineTo(166, 190); ctx.lineTo(150, 188); ctx.closePath(); ctx.fill()
      ctx.font = '800 18px Arial, sans-serif'; ctx.textAlign = 'center'
      ctx.fillText('LAMBORGHINI', cx, 82)
    } else if (brand === 'porsche') {
      ctx.beginPath()
      ctx.moveTo(cx, 20); ctx.lineTo(212, 54); ctx.lineTo(204, 156); ctx.lineTo(cx, 238); ctx.lineTo(52, 156); ctx.lineTo(44, 54); ctx.closePath()
      ctx.fillStyle = '#d4a638'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = '#18130a'; ctx.stroke()
      ctx.fillStyle = '#b4191e'; ctx.fillRect(62, 68, 66, 48); ctx.fillRect(128, 116, 66, 54)
      ctx.fillStyle = '#101012'; ctx.fillRect(128, 68, 66, 48); ctx.fillRect(62, 116, 66, 54)
      ctx.fillStyle = '#e6c052'
      for (const y of [82, 100]) ctx.fillRect(62, y, 66, 8)
      for (const y of [130, 148]) ctx.fillRect(128, y, 66, 8)
      ctx.fillStyle = '#d4a638'; ctx.beginPath(); ctx.arc(cx, 128, 28, 0, Math.PI * 2); ctx.fill()
      ctx.fillStyle = '#141414'; ctx.beginPath(); ctx.ellipse(cx, 128, 12, 18, 0.25, 0, Math.PI * 2); ctx.fill()
      ctx.font = '800 20px Arial, sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = '#111'
      ctx.fillText('PORSCHE', cx, 56)
    } else if (brand === 'vw') {
      drawChromeRing(ctx, cx, cy, 112, 16)
      ctx.fillStyle = '#0d3d8c'; ctx.beginPath(); ctx.arc(cx, cy, 96, 0, Math.PI * 2); ctx.fill()
      ctx.strokeStyle = '#e8eff8'; ctx.lineWidth = 18; ctx.lineCap = 'round'; ctx.lineJoin = 'round'
      ctx.beginPath(); ctx.moveTo(82, 62); ctx.lineTo(128, 146); ctx.lineTo(174, 62); ctx.stroke()
      ctx.beginPath(); ctx.moveTo(74, 130); ctx.lineTo(106, 198); ctx.lineTo(128, 152); ctx.lineTo(150, 198); ctx.lineTo(182, 130); ctx.stroke()
    } else if (brand === 'nissan') {
      drawChromeRing(ctx, cx, cy, 104, 18)
      const g = ctx.createLinearGradient(0, 104, 0, 152)
      g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#9ea8b8')
      ctx.fillStyle = g; ctx.fillRect(14, 102, 228, 52)
      ctx.strokeStyle = '#202630'; ctx.lineWidth = 4; ctx.strokeRect(14, 102, 228, 52)
      ctx.fillStyle = '#0d121a'; ctx.font = '900 34px Arial, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
      ctx.fillText('NISSAN', cx, cy + 2)
    } else if (brand === 'mitsubishi') {
      ctx.fillStyle = '#dc1420'
      for (let i = 0; i < 3; i++) {
        ctx.save(); ctx.translate(cx, 156); ctx.rotate((i * Math.PI * 2) / 3)
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-28, -52); ctx.lineTo(0, -104); ctx.lineTo(28, -52); ctx.closePath(); ctx.fill()
        ctx.restore()
      }
    } else if (brand === 'mazda') {
      ctx.strokeStyle = '#dce4ee'; ctx.lineWidth = 18
      ctx.beginPath(); ctx.ellipse(cx, cy, 108, 86, 0, 0, Math.PI * 2); ctx.stroke()
      ctx.beginPath(); ctx.moveTo(54, 112); ctx.quadraticCurveTo(96, 104, cx, 154); ctx.quadraticCurveTo(160, 104, 202, 112); ctx.stroke()
    } else if (brand === 'toyota') {
      ctx.strokeStyle = '#dce4ee'; ctx.lineWidth = 14
      ctx.beginPath(); ctx.ellipse(cx, cy, 110, 74, 0, 0, Math.PI * 2); ctx.stroke()
      ctx.beginPath(); ctx.ellipse(cx, cy, 34, 70, 0, 0, Math.PI * 2); ctx.stroke()
      ctx.beginPath(); ctx.ellipse(cx, 104, 86, 30, 0, 0, Math.PI * 2); ctx.stroke()
    } else if (brand === 'lexus') {
      ctx.strokeStyle = '#dce4ee'; ctx.lineWidth = 15
      ctx.beginPath(); ctx.ellipse(cx, cy, 112, 76, 0, 0, Math.PI * 2); ctx.stroke()
      ctx.beginPath(); ctx.moveTo(116, 70); ctx.lineTo(94, 168); ctx.quadraticCurveTo(94, 178, 120, 178); ctx.lineTo(188, 178); ctx.stroke()
    } else if (brand === 'corvette') {
      // Crossed flags iconic emblem!
      ctx.lineWidth = 8; ctx.strokeStyle = '#dfe7f2'
      ctx.beginPath(); ctx.moveTo(42, 76); ctx.lineTo(128, 200); ctx.lineTo(214, 76); ctx.stroke()
      ctx.fillStyle = '#cf1420'
      ctx.beginPath(); ctx.moveTo(42, 76); ctx.lineTo(118, 126); ctx.lineTo(106, 166); ctx.lineTo(26, 114); ctx.closePath(); ctx.fill()
      ctx.fillStyle = '#11161e'
      ctx.beginPath(); ctx.moveTo(214, 76); ctx.lineTo(138, 126); ctx.lineTo(150, 166); ctx.lineTo(230, 114); ctx.closePath(); ctx.fill()
      ctx.fillStyle = '#f4f7fc'
      for (let i = 0; i < 3; i++) { ctx.fillRect(156 + i * 20, 108 - i * 8, 12, 12) }
    } else if (brand === 'mustang') {
      // Chrome running Mustang pony silhouette inside subtle oval!
      ctx.fillStyle = 'rgba(12,16,24,0.6)'; ctx.beginPath(); ctx.ellipse(cx, cy, 118, 52, 0, 0, Math.PI * 2); ctx.fill()
      ctx.strokeStyle = '#e6eef8'; ctx.lineWidth = 8; ctx.stroke()
      ctx.fillStyle = '#f2f6fc'
      ctx.beginPath()
      ctx.moveTo(52, 128); ctx.quadraticCurveTo(94, 96, 152, 108); ctx.lineTo(188, 92); ctx.lineTo(202, 106)
      ctx.lineTo(178, 122); ctx.lineTo(192, 156); ctx.lineTo(174, 156); ctx.lineTo(158, 134); ctx.lineTo(104, 134)
      ctx.lineTo(78, 158); ctx.lineTo(64, 154); ctx.lineTo(86, 130); ctx.closePath(); ctx.fill()
    } else if (brand === 'aston') {
      // Silver Aston Martin wings
      const g = ctx.createLinearGradient(0, 88, 0, 168)
      g.addColorStop(0, '#ffffff'); g.addColorStop(0.5, '#b6c0ce'); g.addColorStop(1, '#eef3fa')
      ctx.fillStyle = g
      ctx.beginPath(); ctx.moveTo(12, 104); ctx.lineTo(244, 104); ctx.lineTo(196, 148); ctx.lineTo(60, 148); ctx.closePath(); ctx.fill()
      ctx.strokeStyle = '#182028'; ctx.lineWidth = 3; ctx.stroke()
      for (const y of [116, 128, 138]) { ctx.beginPath(); ctx.moveTo(30, y); ctx.lineTo(226, y); ctx.stroke() }
      ctx.fillStyle = '#0d4029'; ctx.fillRect(88, 108, 80, 26)
      ctx.fillStyle = '#fff'; ctx.font = '800 13px Arial, sans-serif'; ctx.textAlign = 'center'; ctx.fillText('ASTON MARTIN', cx, 125)
    } else if (brand === 'dodge') {
      // Classic Dodge red twin-slash performance badge
      ctx.fillStyle = '#0d1016'
      ctx.beginPath(); ctx.roundRect(22, 74, 212, 108, 16); ctx.fill()
      ctx.strokeStyle = '#d6dde8'; ctx.lineWidth = 6; ctx.stroke()
      ctx.fillStyle = '#f2f6fc'; ctx.font = '900 44px Arial Black, Arial, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
      ctx.fillText('DODGE', cx - 18, cy + 2)
      ctx.fillStyle = '#e01e26'
      ctx.beginPath(); ctx.moveTo(192, 92); ctx.lineTo(206, 92); ctx.lineTo(190, 164); ctx.lineTo(176, 164); ctx.closePath(); ctx.fill()
      ctx.beginPath(); ctx.moveTo(212, 92); ctx.lineTo(226, 92); ctx.lineTo(210, 164); ctx.lineTo(196, 164); ctx.closePath(); ctx.fill()
    } else {
      drawChromeRing(ctx, cx, cy, 104, 14)
    }
    return cv
  }

  function getBadgeTexture(T, carId) {
    const brand = CAR_BRAND[carId] || 'bmw'
    const key = brand
    if (cache.has(key)) return cache.get(key)
    const tex = new T.CanvasTexture(makeBadgeCanvas(brand))
    tex.colorSpace = T.SRGBColorSpace
    tex.anisotropy = 8
    cache.set(key, tex)
    return tex
  }

  // Exact per-car front/rear emblem dimensions & material match helpers
  const BADGE_SIZES = {
    aston: [0.16, 0.056],
    mustang: [0.14, 0.062],
    corvette: [0.13, 0.072],
    mazda: [0.105, 0.082],
    toyota: [0.105, 0.074],
    lexus: [0.105, 0.074],
    lamborghini: [0.076, 0.086],
    porsche: [0.076, 0.086],
    viper: [0.086, 0.094],
    dodge: [0.15, 0.068],
  }

  function isLampLensMat(matName) {
    const nl = String(matName || '').toLowerCase()
    if (/brakelight.?glass|glass_red/i.test(nl)) return false
    return /faros.?_?glass|cristal.*faro|crsitaes_faros|lights_glass|ext_glass_light|glass_light/i.test(nl)
  }

  function isHeadlightMat(carId, matName) {
    const nl = String(matName || '').toLowerCase()
    if (/wheel|tire|tyre|rim|llanta|rueda|caliper|disc|rotor|seat|door|mirror|windshield|defroster/i.test(nl)) return false
    if ((carId === 'eclipse' || carId === 'eclipse95') && matName === 'Material') return true
    if (carId === 'z350' && /^headlight_headlight/i.test(nl)) return true
    if (carId === 'rx7veil' && /^(hdlightbulbs|vehiclelights[23])/i.test(nl)) return true
    if (carId === 'challenger' && /^material\.003$/i.test(nl)) return true
    if (carId === 'r34ff' && /^material\.008$/i.test(nl)) return true
    if (carId === 'charger70' && /^lights_pod$/i.test(nl)) return true
    if (/base|fondo|dullplastic|plastic|molding|chrome|cromo|borde|lateral|reflector|interior|rear|tras|brake|stop|rojo|red|reverse|tail|back_light|glass|cristal|ventan|parabris|grille|reja|parrilla/i.test(nl)) {
      if (carId === 'db9' && /^(low_beams|high_beams|day_lights)$/i.test(matName)) return true
      if (carId === 'p997' && /^(ext_front_light|ext_flat_light|ext_at_light)/i.test(matName)) return true
      if (carId === 'mustang' && /^kit00_left_headlight/i.test(matName)) return false
      if ((carId === 'r34' || carId === 'e46' || carId === 'gallardo' || carId === 'is300' || carId === 'corvette' || carId === 'viper') && /^headlightreflector/i.test(nl)) return true
      return false
    }
    return /^(faros|faritos|foquito|foquitos|luces_front|luces_blancas|focos_faros|headlight|low_beams|high_beams|day_lights|ext_front_light|ext_flat_light|ext_at_light|flasssss)/i.test(nl)
      || /head.?l(ight|amp)|front.?l(ight|amp)|farodel_imagen/i.test(nl)
      || matName === '__db9_head'
  }

  function isTaillightMat(carId, matName) {
    const nl = String(matName || '').toLowerCase()
    if (/wheel|tire|tyre|rim|llanta|rueda|caliper|disc|rotor|interior|seat|door|mirror|windshield|defroster|chrome|cromo|molding|housing|base|fondo|dullplastic/i.test(nl)) return false
    if ((carId === 'eclipse' || carId === 'eclipse95') && matName === 'Material.004') return true
    if (carId === 'z350' && (/brakelightglass/i.test(nl) || /^sy_basic_plastic(_dull)?_red$/i.test(nl))) return true
    if (carId === 'slr' && matName === 'Material.002') return true
    if (carId === 'challenger' && /^(light_red|material\.004|material\.015)$/i.test(nl)) return true
    if (carId === 'gtr35' && /^material\.008$/i.test(nl)) return true
    if (carId === 'r34ff' && /^material\.009$/i.test(nl)) return true
    if (carId === 'rx7veil' && /^rx7_kit00_brake/i.test(nl)) return true
    return /(?<!e)tail|rear.?l(ight|amp)|brake.?l(ight|amp)|stop.?l(ight|amp)|faro.?_?tras|faros_tras|rojo_faros_tras|rojo_luces_tras|luces_traseras|luces_trras|luz_caj|luz_cjuela|luztras|back_light|glass_red/i.test(nl)
      || matName === '__db9_tail'
  }

  function isLogoMat(matName) {
    return /logo|badge|meche_logo|lamborghini_letra|ext_logos/i.test(String(matName || ''))
  }

  // Attach crisp chromed front & rear brand badges onto any car container based on its real body Box3!
  function buildCarBadgeMeshes(T, carId, bodyBox, envMap) {
    const brand = CAR_BRAND[carId]
    if (!brand) return null
    const tex = getBadgeTexture(T, carId)
    const [bw, bh] = BADGE_SIZES[brand] || [0.092, 0.092]
    const g = new T.Group()
    g.name = '__pb_badges'
    const mat = new T.MeshStandardMaterial({
      map: tex,
      transparent: true,
      alphaTest: 0.08,
      metalness: 0.72,
      roughness: 0.16,
      envMap: envMap || null,
      envMapIntensity: 1.5,
      side: T.DoubleSide,
    })
    const cx = (bodyBox.min.x + bodyBox.max.x) * 0.5
    const cz = (bodyBox.min.z + bodyBox.max.z) * 0.5
    const h = bodyBox.max.y - bodyBox.min.y
    // Front hood/nose emblem slightly sloped forward
    const fMesh = new T.Mesh(new T.PlaneGeometry(bw, bh), mat)
    if (carId === 'viper') {
      fMesh.position.set(bodyBox.max.x - 0.16, bodyBox.min.y + h * 0.56, cz)
      fMesh.rotation.set(0, Math.PI / 2, 0)
      fMesh.rotation.order = 'YXZ'
      fMesh.rotateX(-1.12)
    } else {
      fMesh.position.set(bodyBox.max.x - 0.14, bodyBox.min.y + h * 0.49, cz)
      fMesh.rotation.set(0, Math.PI / 2, 0)
      fMesh.rotation.order = 'YXZ'
      fMesh.rotateX(-0.92)
    }
    fMesh.renderOrder = 6
    g.add(fMesh)

    // Rear trunk emblem
    const rMesh = new T.Mesh(new T.PlaneGeometry(bw * 0.92, bh * 0.92), mat)
    rMesh.position.set(bodyBox.min.x + 0.04, bodyBox.min.y + h * 0.58, cz)
    rMesh.rotation.set(0, -Math.PI / 2, 0)
    rMesh.renderOrder = 6
    g.add(rMesh)
    return g
  }

  Street.badges = {
    CAR_BRAND,
    getBadgeTexture,
    isLampLensMat,
    isHeadlightMat,
    isTaillightMat,
    isLogoMat,
    buildCarBadgeMeshes,
  }
})()
