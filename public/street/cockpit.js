// Photorealistic Watertight Per-Car 3D Interior / Cockpit Engine (All 19 Blacklist & Underground Cars)
// Phase 5 Upgrade:
// - 100% SEALED cabin tub (floorpan, carpet/bare welded alu floor, floor mats, firewall, toe-board, wheel-well kick panels,
//   connected full-length transmission tunnel, full sealed door cards + armrests + switches + speakers, B-pillars,
//   rear bulkhead, headliner, sun visors, ceramic windshield frit edge, contoured driver & passenger bucket seats!)
//   => ZERO missing floor, ZERO road leaking under pedals or around doors!
// - High-DPI 512px PBR canvas textures (pebbled leather, Alcantara suede, ribbed carpet, burl walnut, 2x2 twill carbon,
//   brushed aluminum, drilled aluminum racing pedals with real dimple/hole cutouts!).
// - Physical 3D console hardware (knurled rotary HVAC dials, Aston DB9 raised P/R/START/N/D buttons,
//   SLR flip-up crimson ENGINE START cap & dual top domes, M3 GTR 6 chrome toggles + red missile guard + E button + gusseted roll cage).
;(() => {
  const clamp = (v, l = 0, h = 1) => Math.min(h, Math.max(l, v))
  const PI = Math.PI

  // ===== HIGH-DPI PROCEDURAL PHOTOREALISTIC PBR TEXTURE LIBRARY =====
  const texCache = {}

  function getLeatherTex(T, key, baseHex, grainAmt = 17, suede = false) {
    const ck = `lth5_${key}_${suede ? 's' : 'l'}`
    if (texCache[ck]) return texCache[ck]
    const S = 512
    const c = document.createElement('canvas'), b = document.createElement('canvas')
    c.width = c.height = b.width = b.height = S
    const g = c.getContext('2d'), bg = b.getContext('2d')
    const col = new T.Color(baseHex)
    const r0 = Math.round(col.r * 255), g0 = Math.round(col.g * 255), b0 = Math.round(col.b * 255)
    g.fillStyle = `rgb(${r0},${g0},${b0})`
    g.fillRect(0, 0, S, S)
    bg.fillStyle = '#808080'
    bg.fillRect(0, 0, S, S)
    const count = suede ? 26000 : 15000
    for (let i = 0; i < count; i++) {
      const x = Math.random() * S, y = Math.random() * S
      const rad = suede ? 0.6 + Math.random() * 1.3 : 0.9 + Math.random() * 2.2
      const d = (Math.random() - 0.5) * grainAmt
      g.fillStyle = `rgb(${clamp(r0 + d, 0, 255) | 0},${clamp(g0 + d, 0, 255) | 0},${clamp(b0 + d, 0, 255) | 0})`
      g.beginPath(); g.arc(x, y, rad, 0, PI * 2); g.fill()
      const bv = clamp(128 + d * (suede ? 5.6 : 4.5), 24, 232) | 0
      bg.fillStyle = `rgb(${bv},${bv},${bv})`
      bg.beginPath(); bg.arc(x, y, rad, 0, PI * 2); bg.fill()
    }
    if (!suede) {
      // Subtle organic leather micro-creases for authentic dash depth
      for (let i = 0; i < 42; i++) {
        g.strokeStyle = 'rgba(0,0,0,0.065)'
        g.lineWidth = 1.2 + Math.random() * 1.4
        bg.strokeStyle = 'rgba(60,60,60,0.35)'
        bg.lineWidth = 1.6
        const x0 = Math.random() * S, y0 = Math.random() * S
        const x1 = x0 + (Math.random() - 0.5) * 90, y1 = y0 + (Math.random() - 0.5) * 55
        g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo((x0 + x1) / 2 + 12, (y0 + y1) / 2 - 8, x1, y1); g.stroke()
        bg.beginPath(); bg.moveTo(x0, y0); bg.quadraticCurveTo((x0 + x1) / 2 + 12, (y0 + y1) / 2 - 8, x1, y1); bg.stroke()
      }
    }
    const map = new T.CanvasTexture(c), bump = new T.CanvasTexture(b)
    for (const tx of [map, bump]) {
      tx.wrapS = tx.wrapT = T.RepeatWrapping
      tx.repeat.set(3, 3)
      tx.anisotropy = 8
    }
    return (texCache[ck] = { map, bump })
  }

  function getCarpetTex(T, baseHex = 0x111318) {
    const ck = `crp_${baseHex}`
    if (texCache[ck]) return texCache[ck]
    const S = 256
    const c = document.createElement('canvas'), b = document.createElement('canvas')
    c.width = c.height = b.width = b.height = S
    const g = c.getContext('2d'), bg = b.getContext('2d')
    const col = new T.Color(baseHex)
    const r0 = Math.round(col.r * 255), g0 = Math.round(col.g * 255), b0 = Math.round(col.b * 255)
    g.fillStyle = `rgb(${r0},${g0},${b0})`; g.fillRect(0, 0, S, S)
    bg.fillStyle = '#707070'; bg.fillRect(0, 0, S, S)
    for (let y = 0; y < S; y += 3) {
      for (let x = 0; x < S; x += 3) {
        const d = (Math.random() - 0.5) * 18
        g.fillStyle = `rgb(${clamp(r0 + d, 0, 255) | 0},${clamp(g0 + d, 0, 255) | 0},${clamp(b0 + d, 0, 255) | 0})`
        g.fillRect(x, y, 2, 2)
        const bv = clamp(128 + d * 4.5, 40, 220) | 0
        bg.fillStyle = `rgb(${bv},${bv},${bv})`; bg.fillRect(x, y, 2, 2)
      }
    }
    const map = new T.CanvasTexture(c), bump = new T.CanvasTexture(b)
    for (const tx of [map, bump]) {
      tx.wrapS = tx.wrapT = T.RepeatWrapping
      tx.repeat.set(6, 6)
      tx.anisotropy = 4
    }
    return (texCache[ck] = { map, bump })
  }

  function getPerfSeatTex(T, baseHex = 0x1a1c22) {
    const ck = `psf_${baseHex}`
    if (texCache[ck]) return texCache[ck]
    const S = 256
    const c = document.createElement('canvas'), b = document.createElement('canvas')
    c.width = c.height = b.width = b.height = S
    const g = c.getContext('2d'), bg = b.getContext('2d')
    const col = new T.Color(baseHex)
    const r0 = Math.round(col.r * 255), g0 = Math.round(col.g * 255), b0 = Math.round(col.b * 255)
    g.fillStyle = `rgb(${r0},${g0},${b0})`; g.fillRect(0, 0, S, S)
    bg.fillStyle = '#a0a0a0'; bg.fillRect(0, 0, S, S)
    // Ribbed pleats
    for (let x = 0; x < S; x += 64) {
      g.fillStyle = 'rgba(0,0,0,0.38)'; g.fillRect(x, 0, 4, S)
      bg.fillStyle = '#202020'; bg.fillRect(x, 0, 5, S)
    }
    // Micro-perforation holes
    for (let y = 6; y < S; y += 10) {
      for (let x = 8; x < S; x += 10) {
        g.fillStyle = 'rgba(0,0,0,0.52)'; g.beginPath(); g.arc(x, y, 1.5, 0, PI * 2); g.fill()
        bg.fillStyle = '#303030'; bg.beginPath(); bg.arc(x, y, 1.7, 0, PI * 2); bg.fill()
      }
    }
    const map = new T.CanvasTexture(c), bump = new T.CanvasTexture(b)
    for (const tx of [map, bump]) {
      tx.wrapS = tx.wrapT = T.RepeatWrapping; tx.repeat.set(2, 2); tx.anisotropy = 4
    }
    return (texCache[ck] = { map, bump })
  }

  function getPedalTex(T) {
    if (texCache.pedal) return texCache.pedal
    const c = document.createElement('canvas')
    c.width = 128; c.height = 256
    const g = c.getContext('2d')
    const gr = g.createLinearGradient(0, 0, 128, 256)
    gr.addColorStop(0, '#cfd6de'); gr.addColorStop(0.5, '#9ea6b0'); gr.addColorStop(1, '#c4ccd6')
    g.fillStyle = gr; g.fillRect(0, 0, 128, 256)
    g.strokeStyle = '#505660'; g.lineWidth = 8; g.strokeRect(4, 4, 120, 248)
    for (let y = 30; y < 236; y += 34) {
      for (let x = 28; x < 108; x += 34) {
        g.fillStyle = '#181c22'; g.beginPath(); g.arc(x, y, 9.5, 0, PI * 2); g.fill()
        g.strokeStyle = '#e8eef6'; g.lineWidth = 2; g.stroke()
      }
    }
    const tx = new T.CanvasTexture(c)
    tx.anisotropy = 4
    return (texCache.pedal = tx)
  }

  function getStitchTex(T, hex = 'rgba(225,220,210,0.42)') {
    const ck = `st5_${hex}`
    if (texCache[ck]) return texCache[ck]
    const c = document.createElement('canvas')
    c.width = 256; c.height = 16
    const g = c.getContext('2d')
    g.clearRect(0, 0, 256, 16)
    g.strokeStyle = hex; g.lineWidth = 3; g.setLineDash([11, 11])
    g.beginPath(); g.moveTo(0, 8); g.lineTo(256, 8); g.stroke()
    const tx = new T.CanvasTexture(c)
    tx.wrapS = T.RepeatWrapping; tx.repeat.set(5, 1)
    return (texCache[ck] = tx)
  }

  function getBrushedAluTex(T, tint = '#c8cfd8') {
    const ck = `alu5_${tint}`
    if (texCache[ck]) return texCache[ck]
    const c = document.createElement('canvas'), b = document.createElement('canvas')
    c.width = b.width = 512; c.height = b.height = 256
    const g = c.getContext('2d'), bg = b.getContext('2d')
    g.fillStyle = tint; g.fillRect(0, 0, 512, 256)
    bg.fillStyle = '#808080'; bg.fillRect(0, 0, 512, 256)
    for (let y = 0; y < 256; y++) {
      const v = (Math.random() - 0.5) * 32
      g.fillStyle = v > 0 ? `rgba(255,255,255,${v / 135})` : `rgba(0,0,0,${-v / 145})`
      g.fillRect(0, y, 512, 1)
      const bv = clamp(128 + v * 2.8, 45, 215) | 0
      bg.fillStyle = `rgb(${bv},${bv},${bv})`
      bg.fillRect(0, y, 512, 1)
    }
    const sheen = g.createLinearGradient(0, 0, 512, 256)
    sheen.addColorStop(0, 'rgba(255,255,255,0.22)')
    sheen.addColorStop(0.38, 'rgba(0,0,0,0.08)')
    sheen.addColorStop(0.68, 'rgba(255,255,255,0.18)')
    sheen.addColorStop(1, 'rgba(0,0,0,0.09)')
    g.fillStyle = sheen; g.fillRect(0, 0, 512, 256)
    const map = new T.CanvasTexture(c), bump = new T.CanvasTexture(b)
    for (const tx of [map, bump]) {
      tx.wrapS = tx.wrapT = T.RepeatWrapping
      tx.repeat.set(2, 2)
      tx.anisotropy = 8
    }
    return (texCache[ck] = { map, bump })
  }

  function getWalnutTex(T) {
    if (texCache.walnut5) return texCache.walnut5
    const c = document.createElement('canvas')
    c.width = c.height = 512
    const g = c.getContext('2d')
    const base = g.createLinearGradient(0, 0, 512, 512)
    base.addColorStop(0, '#441d08'); base.addColorStop(0.32, '#642d0d')
    base.addColorStop(0.68, '#260e03'); base.addColorStop(1, '#522209')
    g.fillStyle = base; g.fillRect(0, 0, 512, 512)
    for (let i = 0; i < 95; i++) {
      const cx = Math.random() * 512, cy = Math.random() * 512
      const rx = 18 + Math.random() * 76, ry = 10 + Math.random() * 54
      const gr = g.createRadialGradient(cx, cy, 2, cx, cy, rx)
      gr.addColorStop(0, i % 2 === 0 ? 'rgba(212,120,44,0.48)' : 'rgba(20,7,1,0.62)')
      gr.addColorStop(0.55, i % 2 === 0 ? 'rgba(126,58,18,0.32)' : 'rgba(38,14,4,0.30)')
      gr.addColorStop(1, 'rgba(0,0,0,0)')
      g.save(); g.translate(cx, cy); g.rotate(Math.random() * PI); g.scale(1, ry / rx)
      g.fillStyle = gr; g.beginPath(); g.arc(0, 0, rx, 0, PI * 2); g.fill(); g.restore()
    }
    for (let i = 0; i < 220; i++) {
      g.strokeStyle = i % 3 ? 'rgba(18,6,1,0.22)' : 'rgba(228,144,60,0.18)'
      g.lineWidth = 1 + Math.random() * 2.4
      g.beginPath()
      const x0 = Math.random() * 512
      g.moveTo(x0, 0)
      g.bezierCurveTo(x0 + (Math.random() - 0.5) * 90, 170, x0 + (Math.random() - 0.5) * 90, 340, x0 + (Math.random() - 0.5) * 60, 512)
      g.stroke()
    }
    const map = new T.CanvasTexture(c)
    map.wrapS = map.wrapT = T.RepeatWrapping; map.anisotropy = 8
    return (texCache.walnut5 = { map })
  }

  function getCarbonTex(T) {
    if (texCache.carbon5) return texCache.carbon5
    const S = 256
    const c = document.createElement('canvas'), b = document.createElement('canvas')
    c.width = c.height = b.width = b.height = S
    const g = c.getContext('2d'), bg = b.getContext('2d')
    g.fillStyle = '#111419'; g.fillRect(0, 0, S, S)
    bg.fillStyle = '#606060'; bg.fillRect(0, 0, S, S)
    for (let y = 0; y < S; y += 8) {
      for (let x = 0; x < S; x += 8) {
        const diag = ((x + y) / 8) % 2 === 0
        g.fillStyle = diag ? '#29303b' : '#10141b'
        g.fillRect(x, y, 7, 7)
        g.fillStyle = diag ? 'rgba(255,255,255,0.14)' : 'rgba(255,255,255,0.03)'
        g.fillRect(x, y, 7, 2)
        bg.fillStyle = diag ? '#c8c8c8' : '#444444'
        bg.fillRect(x, y, 7, 7)
      }
    }
    const map = new T.CanvasTexture(c), bump = new T.CanvasTexture(b)
    for (const tx of [map, bump]) {
      tx.wrapS = tx.wrapT = T.RepeatWrapping; tx.repeat.set(4, 4); tx.anisotropy = 8
    }
    return (texCache.carbon5 = { map, bump })
  }

  function makeEmblemTex(T, id) {
    const ck = `emb5_${id}`
    if (texCache[ck]) return texCache[ck]
    const c = document.createElement('canvas')
    c.width = c.height = 256
    const g = c.getContext('2d')
    g.clearRect(0, 0, 256, 256)
    if (id === 'e46') {
      g.fillStyle = '#101216'; g.beginPath(); g.arc(128, 128, 120, 0, PI * 2); g.fill()
      g.strokeStyle = '#dce2ea'; g.lineWidth = 11; g.stroke()
      g.beginPath(); g.arc(128, 128, 76, 0, PI * 2); g.fillStyle = '#ffffff'; g.fill()
      g.fillStyle = '#1878da'
      g.beginPath(); g.moveTo(128, 128); g.arc(128, 128, 76, -PI, -PI / 2); g.closePath(); g.fill()
      g.beginPath(); g.moveTo(128, 128); g.arc(128, 128, 76, 0, PI / 2); g.closePath(); g.fill()
      g.strokeStyle = '#d4dce6'; g.lineWidth = 6
      g.beginPath(); g.arc(128, 128, 76, 0, PI * 2); g.stroke()
      g.fillStyle = '#f2f6fa'; g.font = '800 32px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'
      g.fillText('B', 72, 62); g.fillText('M', 128, 34); g.fillText('W', 186, 62)
    } else if (id === 'slr' || id === 'c209') {
      g.strokeStyle = '#e8eff6'; g.lineWidth = 12
      g.beginPath(); g.arc(128, 128, 108, 0, PI * 2); g.stroke()
      for (let i = 0; i < 3; i++) {
        const a = -PI / 2 + (i * PI * 2) / 3
        g.fillStyle = '#eef4fa'
        g.beginPath()
        g.moveTo(128, 128)
        g.lineTo(128 + Math.cos(a - 0.16) * 24, 128 + Math.sin(a - 0.16) * 24)
        g.lineTo(128 + Math.cos(a) * 105, 128 + Math.sin(a) * 105)
        g.lineTo(128 + Math.cos(a + 0.16) * 24, 128 + Math.sin(a + 0.16) * 24)
        g.closePath(); g.fill()
      }
    } else if (id === 'db9') {
      g.fillStyle = '#e6ecf2'
      g.beginPath(); g.moveTo(16, 108); g.lineTo(240, 108); g.lineTo(208, 154); g.lineTo(48, 154); g.closePath(); g.fill()
      g.strokeStyle = '#363e48'; g.lineWidth = 3.5
      for (let y = 118; y <= 146; y += 7) { g.beginPath(); g.moveTo(30, y); g.lineTo(226, y); g.stroke() }
      g.fillStyle = '#182420'; g.fillRect(68, 114, 120, 24)
      g.fillStyle = '#f4f8fc'; g.font = '800 15px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'
      g.fillText('ASTON MARTIN', 128, 127)
    } else if (id === 'mustang' || id === 'jewels') {
      g.fillStyle = '#14171d'; g.beginPath(); g.arc(128, 128, 116, 0, PI * 2); g.fill()
      g.strokeStyle = '#cfd6de'; g.lineWidth = 9; g.stroke()
      g.fillStyle = '#c82026'; g.fillRect(102, 46, 17, 164)
      g.fillStyle = '#f4f6fa'; g.fillRect(119, 46, 18, 164)
      g.fillStyle = '#1d4eb8'; g.fillRect(137, 46, 17, 164)
      g.fillStyle = '#f0f4fa'
      g.beginPath()
      g.moveTo(56, 120); g.lineTo(96, 100); g.lineTo(158, 98); g.lineTo(196, 112)
      g.lineTo(182, 132); g.lineTo(158, 128); g.lineTo(164, 160); g.lineTo(148, 160)
      g.lineTo(138, 132); g.lineTo(104, 132); g.lineTo(86, 160); g.lineTo(72, 155)
      g.lineTo(88, 126); g.lineTo(52, 132); g.closePath(); g.fill()
    } else if (id === 'viper') {
      g.fillStyle = '#20242c'
      g.beginPath(); g.moveTo(56, 40); g.lineTo(200, 40); g.lineTo(190, 170); g.lineTo(128, 226); g.lineTo(66, 170); g.closePath(); g.fill()
      g.strokeStyle = '#dce2ea'; g.lineWidth = 10; g.stroke()
      g.fillStyle = '#eef4fa'
      g.beginPath(); g.moveTo(80, 82); g.lineTo(118, 104); g.lineTo(88, 114); g.closePath(); g.fill()
      g.beginPath(); g.moveTo(176, 82); g.lineTo(138, 104); g.lineTo(168, 114); g.closePath(); g.fill()
      g.beginPath(); g.moveTo(102, 146); g.lineTo(114, 188); g.lineTo(122, 148); g.closePath(); g.fill()
      g.beginPath(); g.moveTo(154, 146); g.lineTo(142, 188); g.lineTo(134, 148); g.closePath(); g.fill()
    } else if (id === 'gallardo') {
      g.fillStyle = '#121214'
      g.beginPath(); g.moveTo(64, 40); g.lineTo(192, 40); g.lineTo(186, 168); g.lineTo(128, 222); g.lineTo(70, 168); g.closePath(); g.fill()
      g.strokeStyle = '#eab840'; g.lineWidth = 10; g.stroke()
      g.fillStyle = '#eab840'; g.font = '800 22px Arial'; g.textAlign = 'center'
      g.fillText('LAMBO', 128, 76); g.beginPath(); g.arc(128, 142, 34, 0, PI * 2); g.fill()
    } else if (id === 'p997' || id === 'cayman') {
      g.fillStyle = '#d4a63a'
      g.beginPath(); g.moveTo(68, 40); g.lineTo(188, 40); g.lineTo(180, 168); g.lineTo(128, 222); g.lineTo(76, 168); g.closePath(); g.fill()
      g.fillStyle = '#b41e22'; g.fillRect(128, 74, 52, 48); g.fillRect(76, 122, 52, 48)
      g.fillStyle = '#181818'; g.fillRect(76, 74, 52, 48); g.fillRect(128, 122, 52, 48)
      g.strokeStyle = '#f2d068'; g.lineWidth = 8; g.stroke()
    } else {
      const badgeTxt = { r34: 'GT-R', z350: 'Z', a80: 'SUPRA', evo: 'EVO', eclipse: 'GT', se3p: 'RX-8', corvette: 'C6', gti: 'GTI', is300: 'LEXUS' }[id] || id.toUpperCase()
      g.fillStyle = '#141820'; g.beginPath(); g.arc(128, 128, 110, 0, PI * 2); g.fill()
      g.strokeStyle = '#cfd6e0'; g.lineWidth = 9; g.stroke()
      g.fillStyle = id === 'r34' || id === 'gti' || id === 'evo' ? '#e8242c' : '#edf2f8'
      g.font = '900 54px Unbounded, Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'
      g.fillText(badgeTxt, 128, 132, 180)
    }
    const tx = new T.CanvasTexture(c)
    tx.anisotropy = 8
    return (texCache[ck] = tx)
  }

  // ===== PER-CAR BESPOKE INTERIOR ARCHETYPES =====
  const PROFILES = {
    e46: {
      theme: 'race_m3', dashLeather: 0x1a1c21, lowerTrim: 0x9aa2ac, seatCol: 0x181a1f, carpetCol: 0x8e96a0,
      consoleMat: 'carbon', rollCage: true, suedeWheel: true, topStripe: 0xf2c81b, badgeText: '', modelText: 'M3 GTR',
      clusterStyle: 'm3_lcd', shifterStyle: 'race_seq', ventStyle: 'none', mirrorColor: 0xe4eaf2,
    },
    viper: {
      theme: 'viper', dashLeather: 0x1a1c21, lowerTrim: 0x16181d, seatCol: 0x191b20, carpetCol: 0x0f1116,
      consoleMat: 'leather', topStripe: 0, badgeText: 'VIPER', modelText: 'SRT-10',
      clusterStyle: 'viper_white', shifterStyle: 'chrome_ball', ventStyle: 'round_twin', auxPods: 4, mirrorColor: 0x6ec41e,
    },
    db9: {
      theme: 'aston', dashLeather: 0x1b1c20, lowerTrim: 0x18191d, seatCol: 0x1b1d22, carpetCol: 0x121317,
      consoleMat: 'walnut', topStripe: 0, badgeText: 'DB9', modelText: 'DB9',
      clusterStyle: 'aston_silver', shifterStyle: 'aston_gate', ventStyle: 'rect_chrome', mirrorColor: 0xe2e6ec,
    },
    mustang: {
      theme: 'mustang', dashLeather: 0x181a1f, lowerTrim: 0x14161a, seatCol: 0x181a1e, carpetCol: 0x0e1014,
      consoleMat: 'brushed_dash', topStripe: 0, badgeText: 'MUSTANG GT', modelText: 'GT',
      clusterStyle: 'mustang_aqua', shifterStyle: 'chrome_ball', ventStyle: 'round_quad', mirrorColor: 0x1b1e24,
    },
    jewels: {
      theme: 'mustang', dashLeather: 0x181a1f, lowerTrim: 0x14161a, seatCol: 0x181a1e, carpetCol: 0x0e1014,
      consoleMat: 'brushed_dash', topStripe: 0, badgeText: 'MUSTANG GT', modelText: 'GT',
      clusterStyle: 'mustang_aqua', shifterStyle: 'chrome_ball', ventStyle: 'round_quad', mirrorColor: 0xd01e2a,
    },
    slr: {
      theme: 'slr', dashLeather: 0x181a1f, accentLeather: 0x861e24, lowerTrim: 0x761a20, seatCol: 0x7a1a20, carpetCol: 0x111216,
      consoleMat: 'slr_alu', topStripe: 0, badgeText: 'SRS AIRBAG', modelText: 'SLR',
      clusterStyle: 'slr_twin', shifterStyle: 'slr_auto', ventStyle: 'slr_domed', mirrorColor: 0x16181c,
    },
    gallardo: {
      theme: 'exotic', dashLeather: 0x17181c, lowerTrim: 0x141519, seatCol: 0x16181c, carpetCol: 0x0d0f12,
      consoleMat: 'carbon', topStripe: 0xffa814, badgeText: 'GALLARDO', modelText: 'V10',
      clusterStyle: 'lambo', shifterStyle: 'lambo_gate', ventStyle: 'round_triple', topPods: 3, podCol: '#ffbe34',
    },
    p997: {
      theme: 'porsche', dashLeather: 0x1b1c20, lowerTrim: 0x191a1e, seatCol: 0x191b20, carpetCol: 0x111216,
      consoleMat: 'alu', topStripe: 0xffb800, badgeText: '911 CARRERA S', modelText: '911',
      clusterStyle: 'porsche', shifterStyle: 'chrome_ball', ventStyle: 'rect_chrome', chronoPod: true,
    },
    cayman: {
      theme: 'porsche', dashLeather: 0x1b1c20, lowerTrim: 0x191a1e, seatCol: 0x191b20, carpetCol: 0x111216,
      consoleMat: 'alu', topStripe: 0xff8800, badgeText: 'CAYMAN S', modelText: '987',
      clusterStyle: 'porsche', shifterStyle: 'chrome_ball', ventStyle: 'rect_chrome', chronoPod: true,
    },
    r34: {
      theme: 'jdm', dashLeather: 0x181a1f, lowerTrim: 0x15171c, seatCol: 0x181b22, carpetCol: 0x0e1015,
      consoleMat: 'carbon', topStripe: 0xe62028, badgeText: 'SKYLINE GT-R', modelText: 'RB26',
      clusterStyle: 'nismo_white', shifterStyle: 'chrome_ball', ventStyle: 'rect_chrome', mfdPod: true,
    },
    r34ff: {
      theme: 'jdm', dashLeather: 0x161920, accentLeather: 0x0b48d4, lowerTrim: 0x13161d, seatCol: 0x14223a, carpetCol: 0x0c0e14,
      consoleMat: 'carbon', topStripe: 0x0a72ff, badgeText: 'SKYLINE 2F2F', modelText: 'RB26 NOS',
      clusterStyle: 'nismo_white', shifterStyle: 'chrome_ball', ventStyle: 'rect_chrome', mfdPod: true, topPods: 3, podCol: '#2498ff',
    },
    eclipse95: {
      theme: 'jdm', dashLeather: 0x171a20, accentLeather: 0x226814, lowerTrim: 0x14171d, seatCol: 0x181b22, carpetCol: 0x0d1014,
      consoleMat: 'carbon', topStripe: 0x62e818, badgeText: 'ECLIPSE GSX', modelText: '4G63T',
      clusterStyle: 'nismo_white', shifterStyle: 'chrome_ball', ventStyle: 'round_twin', topPods: 3, podCol: '#66f020',
    },
    a80: {
      theme: 'jdm', dashLeather: 0x18191e, lowerTrim: 0x15161a, seatCol: 0x17181d, carpetCol: 0x0e0f13,
      consoleMat: 'carbon', topStripe: 0xff6b00, badgeText: 'SUPRA RZ', modelText: '2JZ',
      clusterStyle: 'supra_center', shifterStyle: 'chrome_ball', ventStyle: 'round_twin',
    },
    z350: {
      theme: 'jdm', dashLeather: 0x1a1c20, lowerTrim: 0x16181c, seatCol: 0x181a1f, carpetCol: 0x101216,
      consoleMat: 'alu', topStripe: 0xff6b00, badgeText: '350Z', modelText: 'Z33',
      clusterStyle: 'z350_amber', shifterStyle: 'chrome_ball', ventStyle: 'round_twin', topPods: 3,
    },
    se3p: {
      theme: 'jdm', dashLeather: 0x18191e, accentLeather: 0x6e181e, lowerTrim: 0x16171c, seatCol: 0x6e181e, carpetCol: 0x0f1014,
      consoleMat: 'piano', topStripe: 0xd82028, badgeText: 'RX-8', modelText: 'ROTARY',
      clusterStyle: 'rx8_rotary', shifterStyle: 'chrome_ball', ventStyle: 'round_twin', topPods: 3, podCol: '#ff3232',
    },
    corvette: {
      theme: 'sport', dashLeather: 0x17191e, accentLeather: 0x6a161c, lowerTrim: 0x14161b, seatCol: 0x181a20, carpetCol: 0x0e1014,
      consoleMat: 'carbon', topStripe: 0xe62028, badgeText: 'CORVETTE C6', modelText: 'LS2 V8',
      clusterStyle: 'mustang_aqua', shifterStyle: 'chrome_ball', ventStyle: 'rect_chrome',
    },
    evo: {
      theme: 'jdm', dashLeather: 0x17191e, accentLeather: 0x7c161c, lowerTrim: 0x15171c, seatCol: 0x181b22, carpetCol: 0x0e1014,
      consoleMat: 'carbon', topStripe: 0xdc1e26, badgeText: 'LANCER EVO VIII', modelText: '4G63T',
      clusterStyle: 'nismo_white', shifterStyle: 'chrome_ball', ventStyle: 'rect_chrome', topPods: 3, podCol: '#ff4428',
    },
    eclipse: {
      theme: 'jdm', dashLeather: 0x191b22, lowerTrim: 0x16181e, seatCol: 0x1a1d24, carpetCol: 0x0f1116,
      consoleMat: 'alu', topStripe: 0x00d8ff, badgeText: 'ECLIPSE GT', modelText: 'V6 GT',
      clusterStyle: 'vw_blue', shifterStyle: 'chrome_ball', ventStyle: 'round_twin', topPods: 3, podCol: '#28c4ff',
    },
    gti: {
      theme: 'gti', dashLeather: 0x17191f, accentLeather: 0x7e161c, lowerTrim: 0x14161b, seatCol: 0x1a1c22, carpetCol: 0x0e1015,
      consoleMat: 'alu', topStripe: 0xe62028, badgeText: 'GOLF GTI', modelText: 'GTI', tartanSeats: true,
      clusterStyle: 'vw_blue', shifterStyle: 'chrome_ball', ventStyle: 'rect_chrome', mirrorColor: 0x1c46b8,
    },
    is300: {
      theme: 'sport', dashLeather: 0x1a1c22, lowerTrim: 0x17191e, seatCol: 0x1b1d24, carpetCol: 0x111318,
      consoleMat: 'alu', topStripe: 0, badgeText: 'LEXUS IS300', modelText: '2JZ-GE',
      clusterStyle: 'viper_white', shifterStyle: 'chrome_ball', ventStyle: 'rect_chrome',
    },
    c209: {
      theme: 'aston', dashLeather: 0x1a1c21, lowerTrim: 0x17191e, seatCol: 0x1a1c22, carpetCol: 0x111318,
      consoleMat: 'walnut', topStripe: 0, badgeText: 'CLK 500', modelText: 'V8',
      clusterStyle: 'slr_twin', shifterStyle: 'aston_gate', ventStyle: 'rect_chrome',
    },
  }

  function getProfile(spec) {
    if (PROFILES[spec.id]) return PROFILES[spec.id]
    const isMerc = spec.id === 'c209'
    const isSport = spec.id === 'evo' || spec.id === 'gti' || spec.id === 'corvette'
    return {
      theme: isMerc ? 'aston' : 'sport',
      dashLeather: 0x191b1f, lowerTrim: 0x16181c, seatCol: 0x191b20, carpetCol: 0x101216,
      consoleMat: isMerc ? 'walnut' : isSport ? 'carbon' : 'alu',
      topStripe: spec.id === 'gti' || spec.id === 'evo' ? 0xdc1e26 : 0,
      badgeText: (spec.edition || spec.name).toUpperCase(),
      modelText: spec.id.toUpperCase(),
      clusterStyle: spec.id === 'is300' ? 'viper_white' : isMerc ? 'slr_twin' : 'mustang_aqua',
      shifterStyle: 'chrome_ball', ventStyle: isSport ? 'round_twin' : 'rect_chrome',
    }
  }

  // ===== HIGH-DPI CENTER CONSOLE FACEPLATE PAINTER =====
  function paintConsoleFaceplate(ctx, prof, p) {
    const W = 512, H = 640
    ctx.clearRect(0, 0, W, H)

    if (prof.theme === 'race_m3') {
      ctx.fillStyle = '#0c0e12'; ctx.fillRect(0, 0, W, H)
      for (let y = 0; y < H; y += 10) {
        for (let x = 0; x < W; x += 10) {
          ctx.fillStyle = ((x + y) / 10) % 2 ? '#1c212b' : '#0c0f14'
          ctx.fillRect(x, y, 9, 9)
        }
      }
      ctx.strokeStyle = '#485260'; ctx.lineWidth = 6; ctx.strokeRect(8, 8, W - 16, H - 16)
      for (const [bx, by] of [[28, 28], [W - 28, 28], [28, H - 28], [W - 28, H - 28], [28, H / 2], [W - 28, H / 2]]) {
        ctx.fillStyle = '#c4ccd8'; ctx.beginPath(); ctx.arc(bx, by, 7, 0, PI * 2); ctx.fill()
      }
      ctx.fillStyle = '#eef2f6'; ctx.font = '700 30px Arial, sans-serif'; ctx.textAlign = 'center'
      ctx.fillText('BMW Motorsport', W / 2, 74)
      const sx = 114, sy = 108
      ctx.fillStyle = '#3898e8'; ctx.beginPath(); ctx.moveTo(sx, sy + 40); ctx.lineTo(sx + 18, sy); ctx.lineTo(sx + 34, sy); ctx.lineTo(sx + 16, sy + 40); ctx.fill()
      ctx.fillStyle = '#1e3c88'; ctx.beginPath(); ctx.moveTo(sx + 22, sy + 40); ctx.lineTo(sx + 40, sy); ctx.lineTo(sx + 56, sy); ctx.lineTo(sx + 38, sy + 40); ctx.fill()
      ctx.fillStyle = '#d82028'; ctx.beginPath(); ctx.moveTo(sx + 44, sy + 40); ctx.lineTo(sx + 62, sy); ctx.lineTo(sx + 78, sy); ctx.lineTo(sx + 60, sy + 40); ctx.fill()
      ctx.fillStyle = '#f6f9fc'; ctx.font = 'italic 900 48px Arial, sans-serif'; ctx.textAlign = 'left'
      ctx.fillText('M3 GTR', sx + 88, sy + 36)

      const labels = ['IGN', 'FUEL', 'PUMP', 'FAN', 'LIGHTS', 'AUX']
      ctx.font = '700 20px Arial, sans-serif'; ctx.textAlign = 'center'
      labels.forEach((lb, i) => {
        const lx = 56 + i * 80
        ctx.fillStyle = '#dce4ee'; ctx.fillText(lb, lx, 248)
        ctx.fillStyle = i < 4 || (i === 4 && Street.highBeam) ? '#44ff66' : '#3a4048'
        ctx.beginPath(); ctx.arc(lx, 272, 6, 0, PI * 2); ctx.fill()
      })
      ctx.fillStyle = '#c81c22'; ctx.beginPath(); ctx.arc(224, 466, 36, 0, PI * 2); ctx.fill()
      ctx.strokeStyle = '#dce2ea'; ctx.lineWidth = 4; ctx.stroke()
      ctx.fillStyle = '#fff'; ctx.font = '900 34px Arial, sans-serif'; ctx.fillText('E', 224, 478)
      return
    }

    if (prof.theme === 'aston') {
      const gear = p?.gear
      const btns = [
        ['P', Math.abs(p?.v || 0) < 0.2], ['R', gear === 'R'], ['START', true, '#c81e24'],
        ['N', false], ['D', typeof gear === 'number' && Math.abs(p?.v || 0) >= 0.2],
      ]
      btns.forEach(([txt, active, bg], i) => {
        const bx = 66 + i * 95, by = 112, rad = i === 2 ? 36 : 30
        ctx.fillStyle = bg || '#16191e'
        ctx.beginPath(); ctx.arc(bx, by, rad, 0, PI * 2); ctx.fill()
        ctx.strokeStyle = active && i !== 2 ? '#ffe4a8' : '#dde4ec'; ctx.lineWidth = 5; ctx.stroke()
        ctx.fillStyle = '#fff'; ctx.font = i === 2 ? '800 16px Arial' : '800 25px Arial'
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, bx, by + 1)
      })
      ctx.fillStyle = '#14171c'; ctx.beginPath(); ctx.roundRect(42, 194, W - 84, 134, 12); ctx.fill()
      ctx.strokeStyle = '#6c727c'; ctx.lineWidth = 3; ctx.stroke()
      ctx.fillStyle = '#0e1612'; ctx.fillRect(108, 212, W - 216, 62)
      const rInfo = Street.radio?.getCurrent?.()
      ctx.fillStyle = '#c0e4ca'; ctx.font = '700 24px monospace'; ctx.textAlign = 'center'
      ctx.fillText(rInfo?.playing ? (rInfo.title || 'FM1 98.7').slice(0, 15) : 'FM1   98.7', W / 2, 244)
      for (let i = 0; i < 6; i++) {
        ctx.fillStyle = '#242930'; ctx.fillRect(88 + i * 58, 290, 46, 20)
        ctx.fillStyle = '#bcc4cc'; ctx.font = '700 13px Arial'; ctx.fillText(String(i + 1), 111 + i * 58, 300)
      }
      const cx = W / 2, cy = 434, cr = 58
      ctx.fillStyle = '#14181e'; ctx.beginPath(); ctx.arc(cx, cy, cr, 0, PI * 2); ctx.fill()
      ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 6; ctx.stroke()
      const d = new Date()
      for (let i = 0; i < 12; i++) {
        const a = (i * PI) / 6
        ctx.strokeStyle = '#e4ebf2'; ctx.lineWidth = i % 3 === 0 ? 3.5 : 2
        ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * 40, cy + Math.sin(a) * 40); ctx.lineTo(cx + Math.cos(a) * 50, cy + Math.sin(a) * 50); ctx.stroke()
      }
      const ha = ((d.getHours() % 12 + d.getMinutes() / 60) / 12) * PI * 2 - PI / 2
      const ma = (d.getMinutes() / 60) * PI * 2 - PI / 2
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 4
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(ha) * 30, cy + Math.sin(ha) * 30); ctx.stroke()
      ctx.lineWidth = 2.5
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(ma) * 42, cy + Math.sin(ma) * 42); ctx.stroke()
      for (const kx of [112, W - 112]) {
        ctx.fillStyle = '#181c22'; ctx.beginPath(); ctx.arc(kx, 444, 46, 0, PI * 2); ctx.fill()
        ctx.strokeStyle = '#d4dce4'; ctx.lineWidth = 6; ctx.stroke()
      }
      ctx.fillStyle = '#201818'; ctx.beginPath(); ctx.arc(W / 2, 540, 24, 0, PI * 2); ctx.fill()
      ctx.strokeStyle = '#ff3838'; ctx.lineWidth = 3.5
      ctx.beginPath(); ctx.moveTo(W / 2, 526); ctx.lineTo(W / 2 - 12, 548); ctx.lineTo(W / 2 + 12, 548); ctx.closePath(); ctx.stroke()
      return
    }

    if (prof.theme === 'slr') {
      ctx.fillStyle = '#22262c'; ctx.beginPath(); ctx.roundRect(198, 72, 116, 46, 8); ctx.fill()
      ctx.strokeStyle = '#ff3c3c'; ctx.lineWidth = 3.5
      ctx.beginPath(); ctx.moveTo(256, 82); ctx.lineTo(242, 108); ctx.lineTo(270, 108); ctx.closePath(); ctx.stroke()
      ctx.strokeStyle = 'rgba(40,46,54,0.38)'; ctx.lineWidth = 2
      ctx.beginPath(); ctx.moveTo(24, 152); ctx.lineTo(W - 24, 152); ctx.stroke()
      ctx.beginPath(); ctx.moveTo(24, 344); ctx.lineTo(W - 24, 344); ctx.stroke()
      ctx.fillStyle = '#1a1f26'; ctx.font = 'italic 900 74px Arial, sans-serif'; ctx.textAlign = 'center'
      ctx.fillText('S L R', W / 2 + 3, 274)
      ctx.fillStyle = '#f2f6fc'; ctx.fillText('S L R', W / 2, 270)
      for (const kx of [118, W - 118]) {
        ctx.fillStyle = '#12151a'; ctx.beginPath(); ctx.arc(kx, 462, 62, 0, PI * 2); ctx.fill()
        ctx.strokeStyle = '#b4beca'; ctx.lineWidth = 6; ctx.stroke()
        ctx.fillStyle = '#eef4fa'; ctx.font = '700 20px Arial'
        ctx.fillText('22°', kx, 424); ctx.fillText('20°', kx - 36, 466); ctx.fillText('24°', kx + 36, 466)
      }
      ctx.fillStyle = '#151920'; ctx.beginPath(); ctx.roundRect(194, 422, 124, 82, 10); ctx.fill()
      ctx.strokeStyle = '#707884'; ctx.lineWidth = 2; ctx.stroke()
      ctx.fillStyle = '#e6ecf4'; ctx.font = '800 22px Arial'; ctx.fillText('AUTO', W / 2, 470)
      return
    }

    ctx.fillStyle = '#080a0e'; ctx.beginPath(); ctx.roundRect(22, 26, W - 44, 580, 14); ctx.fill()
    ctx.strokeStyle = '#222832'; ctx.lineWidth = 4; ctx.stroke()

    if (prof.theme === 'mustang') {
      ctx.fillStyle = '#22262e'
      ctx.fillRect(62, 46, 84, 30); ctx.fillRect(156, 46, 84, 30); ctx.fillRect(250, 46, 84, 30)
      ctx.fillStyle = '#d4dce4'; ctx.font = '700 13px Arial'; ctx.textAlign = 'center'
      ctx.fillText('INFO', 104, 66); ctx.fillText('SETUP', 198, 66); ctx.fillText('RESET', 292, 66)
      ctx.fillStyle = '#921c20'; ctx.fillRect(380, 46, 68, 30)
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 2
      ctx.beginPath(); ctx.moveTo(414, 52); ctx.lineTo(404, 70); ctx.lineTo(424, 70); ctx.closePath(); ctx.stroke()
      ctx.fillStyle = '#b8c4d0'; ctx.font = 'italic 800 16px Arial'; ctx.fillText('SHAKER 500', W / 2, 114)
    } else if (prof.theme === 'gti') {
      ctx.fillStyle = '#b81c22'; ctx.fillRect(54, 46, W - 108, 6)
      ctx.fillStyle = '#e8eef6'; ctx.font = 'italic 900 22px Arial'; ctx.textAlign = 'center'
      ctx.fillText('VOLKSWAGEN · GTI 2.0 TFSI', W / 2, 76)
    }

    ctx.fillStyle = '#0c1110'; ctx.beginPath(); ctx.roundRect(48, 96, W - 96, 178, 10); ctx.fill()
    ctx.strokeStyle = '#3a424c'; ctx.lineWidth = 3; ctx.stroke()
    ctx.fillStyle = '#081a11'; ctx.fillRect(114, 122, W - 228, 68)
    const rInfo = Street.radio?.getCurrent?.()
    const d = new Date()
    const tStr = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
    ctx.fillStyle = '#70f2a8'; ctx.font = '700 28px monospace'; ctx.textAlign = 'center'
    ctx.fillText(rInfo?.playing ? (rInfo.title || 'NFS RADIO').slice(0, 14) : `FM1  96.3  ${tStr}`, W / 2, 165)
    for (let i = 0; i < 6; i++) {
      ctx.fillStyle = '#242a32'; ctx.beginPath(); ctx.roundRect(68 + i * 64, 210, 52, 36, 5); ctx.fill()
      ctx.fillStyle = '#d4dce6'; ctx.font = '700 18px Arial'; ctx.fillText(String(i + 1), 94 + i * 64, 234)
    }

    const ky = 376
    for (let i = 0; i < 3; i++) {
      const kx = 114 + i * 142
      ctx.fillStyle = '#1c2129'; ctx.beginPath(); ctx.arc(kx, ky, 50, 0, PI * 2); ctx.fill()
      ctx.strokeStyle = '#4c5460'; ctx.lineWidth = 4; ctx.stroke()
      if (i === 1) {
        ctx.strokeStyle = '#2488e8'; ctx.lineWidth = 8
        ctx.beginPath(); ctx.arc(kx, ky, 58, PI * 0.85, PI * 1.48); ctx.stroke()
        ctx.strokeStyle = '#e82e24'; ctx.lineWidth = 8
        ctx.beginPath(); ctx.arc(kx, ky, 58, PI * 1.52, PI * 2.15); ctx.stroke()
      }
      ctx.fillStyle = '#dce4ee'; ctx.fillRect(kx - 4, ky - 40, 8, 22)
    }

    const opt = Street.optics || {}
    ctx.fillStyle = '#20252d'; ctx.beginPath(); ctx.roundRect(74, 492, 98, 58, 7); ctx.fill()
    ctx.fillStyle = Street.highBeam ? '#68d4ff' : '#c4ccd6'; ctx.font = '700 21px Arial'; ctx.fillText('A/C', 123, 528)
    ctx.fillStyle = opt.hazard ? '#e82020' : '#961b1e'; ctx.beginPath(); ctx.roundRect(206, 492, 98, 58, 7); ctx.fill()
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 3.5
    ctx.beginPath(); ctx.moveTo(255, 506); ctx.lineTo(239, 534); ctx.lineTo(271, 534); ctx.closePath(); ctx.stroke()
    ctx.fillStyle = '#20252d'; ctx.beginPath(); ctx.roundRect(338, 492, 98, 58, 7); ctx.fill()
    ctx.fillStyle = '#d4dce4'; ctx.font = '800 21px Arial'; ctx.fillText('TCS', 387, 528)
  }

  // ===== HIGH-DPI INSTRUMENT CLUSTER PAINTER =====
  function drawAnalogDial(g, cx, cy, r, val, maxVal, opts = {}) {
    const {
      face = '#12151a', ring = '#c8d0da', tickCol = '#eef4fa', numCol = '#eef4fa',
      redCol = '#e62424', needleCol = '#ff4418', unit = '', label = '',
      startDeg = 135, spanDeg = 270, redFrom = 0.82, counter = false, majorSteps = 8,
    } = opts
    g.save(); g.translate(cx, cy)
    const grad = g.createRadialGradient(0, -r * 0.22, r * 0.1, 0, 0, r)
    grad.addColorStop(0, face)
    grad.addColorStop(1, face === '#f0eee8' ? '#d4d0c6' : '#06080c')
    g.fillStyle = grad; g.beginPath(); g.arc(0, 0, r, 0, PI * 2); g.fill()
    g.strokeStyle = ring; g.lineWidth = Math.max(7, r * 0.072)
    g.beginPath(); g.arc(0, 0, r - g.lineWidth * 0.35, 0, PI * 2); g.stroke()

    g.textAlign = 'center'; g.textBaseline = 'middle'
    const totalTicks = majorSteps * 2
    for (let i = 0; i <= totalTicks; i++) {
      const f = i / totalTicks
      const deg = counter ? startDeg + spanDeg - f * spanDeg : startDeg + f * spanDeg
      const a = (deg * PI) / 180
      const isMajor = i % 2 === 0, isRed = f >= redFrom
      g.strokeStyle = isRed ? redCol : tickCol
      g.lineWidth = isMajor ? Math.max(3, r * 0.03) : Math.max(1.8, r * 0.016)
      const tLen = isMajor ? r * 0.14 : r * 0.08
      g.beginPath()
      g.moveTo(Math.cos(a) * (r * 0.87), Math.sin(a) * (r * 0.87))
      g.lineTo(Math.cos(a) * (r * 0.87 - tLen), Math.sin(a) * (r * 0.87 - tLen))
      g.stroke()
      if (isMajor) {
        g.fillStyle = isRed ? redCol : numCol
        g.font = `800 ${Math.round(r * 0.165)}px Arial, sans-serif`
        g.fillText(String(Math.round(maxVal * f * 10) / 10), Math.cos(a) * (r * 0.63), Math.sin(a) * (r * 0.63))
      }
    }
    if (label) { g.fillStyle = numCol; g.font = `italic 900 ${Math.round(r * 0.15)}px Arial`; g.fillText(label, 0, -r * 0.24) }
    if (unit) { g.fillStyle = numCol; g.globalAlpha = 0.78; g.font = `700 ${Math.round(r * 0.11)}px Arial`; g.fillText(unit, 0, r * 0.36); g.globalAlpha = 1 }

    const frac = clamp(val / maxVal, 0, 1.03)
    const nDeg = counter ? startDeg + spanDeg - frac * spanDeg : startDeg + frac * spanDeg
    g.rotate((nDeg * PI) / 180)
    g.fillStyle = needleCol; g.shadowColor = needleCol; g.shadowBlur = 12
    g.beginPath(); g.moveTo(-r * 0.18, -r * 0.038); g.lineTo(r * 0.80, -r * 0.014); g.lineTo(r * 0.80, r * 0.014); g.lineTo(-r * 0.18, r * 0.038); g.closePath(); g.fill()
    g.shadowBlur = 0
    g.fillStyle = '#181c22'; g.beginPath(); g.arc(0, 0, r * 0.13, 0, PI * 2); g.fill()
    g.strokeStyle = '#9aa4b0'; g.lineWidth = 2.5; g.stroke()
    g.restore()
  }

  function paintCluster(ck, p) {
    const g = ck.clusterCtx, W = 1024, H = 384, prof = ck.prof
    const kmh = Math.round(Math.abs(p.v || 0) * 3.6)
    const rpmFrac = clamp(p.rpm || 0.14, 0.1, 1)
    const voice = Street.voices?.[p.sp.eng] || { idle: 900, red: 8000 }
    const rpmVal = Math.round(voice.idle + (voice.red - voice.idle) * clamp((rpmFrac - 0.12) / 0.88, 0, 1))
    const maxK = Math.ceil(voice.red / 1000)
    const now = performance.now() * 0.001, blinkOn = Math.floor(now * 2.6) % 2 === 0
    const opt = Street.optics || {}

    g.fillStyle = '#06080c'; g.fillRect(0, 0, W, H)

    if (prof.clusterStyle === 'm3_lcd') {
      g.fillStyle = '#101419'; g.beginPath(); g.roundRect(120, 18, 784, 348, 34); g.fill()
      g.strokeStyle = '#363e4a'; g.lineWidth = 8; g.stroke()
      const ledCols = ['#26e840', '#26e840', '#80f028', '#ffcf18', '#ff8810', '#ff2418', '#ff1820']
      for (let i = 0; i < 7; i++) {
        const lit = rpmFrac >= 0.42 + i * 0.088 && (i < 6 || Math.floor(now * 14) % 2 === 0)
        g.fillStyle = lit ? ledCols[i] : '#262b32'
        if (lit) { g.shadowColor = ledCols[i]; g.shadowBlur = 22 }
        g.beginPath(); g.arc(308 + i * 68, 56, 15, 0, PI * 2); g.fill(); g.shadowBlur = 0
      }
      const lcdGrad = g.createLinearGradient(0, 88, 0, 326)
      lcdGrad.addColorStop(0, '#a8c690'); lcdGrad.addColorStop(1, '#7c9c6a')
      g.fillStyle = lcdGrad; g.beginPath(); g.roundRect(168, 88, 688, 238, 20); g.fill()
      g.strokeStyle = '#20281d'; g.lineWidth = 6; g.stroke()
      g.fillStyle = '#111a0e'; g.textAlign = 'center'
      g.font = '800 88px monospace'; g.fillText(String(kmh), 292, 198)
      g.font = '700 28px Arial'; g.fillText('km/h', 292, 238)
      g.font = '900 136px Arial'; g.fillText(kmh < 2 && p.gear !== 'R' ? 'N' : String(p.gear || 1), 512, 224)
      g.font = '800 76px monospace'; g.fillText(String(rpmVal), 736, 198)
      g.font = '700 28px Arial'; g.fillText('RPM', 736, 238)
      g.font = '700 32px monospace'
      g.fillText(`OIL ${(3.8 + rpmFrac * 2.4).toFixed(1)} bar   WATER ${Math.round(84 + rpmFrac * 11)}°C`, 512, 302)
      g.fillStyle = '#c4ccd6'; g.font = '700 22px Arial'; g.fillText('BMW Motorsport', 512, 354)
    } else if (prof.clusterStyle === 'viper_white') {
      drawAnalogDial(g, 224, 214, 96, 195 + rpmFrac * 25, 260, { face: '#f0eee8', ring: '#2b3038', tickCol: '#181a1e', numCol: '#181a1e', needleCol: '#ff4808', unit: '°F', majorSteps: 4, redFrom: 0.85 })
      drawAnalogDial(g, 512, 190, 162, rpmVal / 1000, Math.min(8, maxK), { face: '#f0eee8', ring: '#343a44', tickCol: '#181a1e', numCol: '#181a1e', needleCol: '#ff4808', label: 'VIPER', unit: 'RPM x1000', majorSteps: Math.min(8, maxK), redFrom: 0.82 })
      drawAnalogDial(g, 796, 210, 118, kmh, 340, { face: '#f0eee8', ring: '#2f353e', tickCol: '#181a1e', numCol: '#181a1e', needleCol: '#ff4808', unit: 'KM/H', majorSteps: 6, redFrom: 0.92 })
      g.fillStyle = '#241404'; g.fillRect(748, 268, 96, 26)
      g.fillStyle = '#ff9e24'; g.font = '800 20px monospace'; g.textAlign = 'center'; g.fillText('000928', 796, 289)
    } else if (prof.clusterStyle === 'aston_silver') {
      drawAnalogDial(g, 168, 240, 62, 0.78, 1, { face: '#14171c', ring: '#d4dce4', majorSteps: 2, needleCol: '#e82820', unit: 'F' })
      drawAnalogDial(g, 356, 192, 134, kmh, 320, { face: '#14171d', ring: '#dce4ec', tickCol: '#eaf0f6', numCol: '#f6f9fc', needleCol: '#e82820', unit: 'km/h', majorSteps: 8, redFrom: 0.92 })
      drawAnalogDial(g, 668, 192, 134, rpmVal / 1000, maxK, { face: '#14171d', ring: '#dce4ec', tickCol: '#eaf0f6', numCol: '#f6f9fc', needleCol: '#e82820', unit: 'RPM x1000', majorSteps: maxK, redFrom: 0.85, counter: true })
      drawAnalogDial(g, 856, 240, 62, 0.55, 1, { face: '#14171c', ring: '#d4dce4', majorSteps: 2, needleCol: '#e82820', unit: 'C' })
      g.fillStyle = '#0a0d12'; g.fillRect(468, 96, 88, 210)
      g.fillStyle = '#eef4fa'; g.font = 'italic 800 24px Arial'; g.textAlign = 'center'; g.fillText('DB9', 512, 142)
      g.fillStyle = '#ff9c38'; g.font = '800 42px monospace'; g.fillText(kmh < 2 && p.gear !== 'R' ? 'P' : String(p.gear || 'D'), 512, 222)
      g.fillStyle = '#cfd8e4'; g.font = '700 18px monospace'; g.fillText('003726', 512, 282)
    } else if (prof.clusterStyle === 'mustang_aqua') {
      drawAnalogDial(g, 296, 192, 148, rpmVal / 1000, 8, { face: '#0a1216', ring: '#d8e0e8', tickCol: '#28e6d6', numCol: '#42f8e8', needleCol: '#ff2818', unit: 'RPM x1000', majorSteps: 8, redFrom: 0.78 })
      drawAnalogDial(g, 728, 192, 148, kmh, 300, { face: '#0a1216', ring: '#d8e0e8', tickCol: '#28e6d6', numCol: '#42f8e8', needleCol: '#ff2818', unit: 'KM/H', majorSteps: 6, redFrom: 0.9 })
      drawAnalogDial(g, 468, 128, 42, 0.7, 1, { face: '#0c1216', ring: '#9aa4b0', tickCol: '#42f8e8', numCol: '#42f8e8', majorSteps: 2, needleCol: '#ff2818' })
      drawAnalogDial(g, 556, 128, 42, 0.52, 1, { face: '#0c1216', ring: '#9aa4b0', tickCol: '#42f8e8', numCol: '#42f8e8', majorSteps: 2, needleCol: '#ff2818' })
      g.fillStyle = '#42f8e8'; g.font = 'italic 900 42px Arial'; g.textAlign = 'center'; g.fillText(prof.modelText || 'GT', 512, 250)
    } else if (prof.clusterStyle === 'vw_blue') {
      // Iconic VW Golf Mk5 GTI Indigo-Blue Backlit Cluster + Crimson Needles + Red Multifunction MFA Center Display!
      drawAnalogDial(g, 274, 194, 150, rpmVal / 1000, 8, { face: '#081024', ring: '#d8e2ee', tickCol: '#3c88ff', numCol: '#5ca4ff', redCol: '#ff2428', needleCol: '#ff2020', label: 'GTI', unit: '1/min x1000', majorSteps: 8, redFrom: 0.80 })
      drawAnalogDial(g, 750, 194, 150, kmh, 300, { face: '#081024', ring: '#d8e2ee', tickCol: '#3c88ff', numCol: '#5ca4ff', redCol: '#ff2428', needleCol: '#ff2020', unit: 'km/h', majorSteps: 6, redFrom: 0.90 })
      drawAnalogDial(g, 464, 108, 44, 0.55, 1, { face: '#081024', ring: '#9aa4b4', tickCol: '#5ca4ff', numCol: '#5ca4ff', majorSteps: 2, needleCol: '#ff2020', unit: '90°' })
      drawAnalogDial(g, 560, 108, 44, 0.82, 1, { face: '#081024', ring: '#9aa4b4', tickCol: '#5ca4ff', numCol: '#5ca4ff', majorSteps: 2, needleCol: '#ff2020', unit: '1/1' })
      // Iconic VW Red Dot-Matrix MFA Display in center!
      g.fillStyle = '#180506'; g.beginPath(); g.roundRect(452, 174, 120, 146, 10); g.fill()
      g.strokeStyle = '#522024'; g.lineWidth = 3; g.stroke()
      g.fillStyle = '#ff3838'; g.textAlign = 'center'
      g.font = '800 44px monospace'; g.fillText(kmh < 2 && p.gear !== 'R' ? 'N' : String(p.gear || 1), 512, 226)
      g.font = '700 22px monospace'; g.fillText(`${kmh} km/h`, 512, 266)
      g.font = '700 18px monospace'; g.fillText(`+${((p.pressure || 0.2) * 1.4).toFixed(1)} BAR`, 512, 298)
    } else if (prof.clusterStyle === 'slr_twin') {
      drawAnalogDial(g, 304, 192, 152, kmh, 340, { face: '#0c1016', ring: '#dfe6f0', tickCol: '#f2f6fc', numCol: '#ffffff', needleCol: '#e82820', unit: 'km/h', majorSteps: 8, redFrom: 0.94 })
      drawAnalogDial(g, 720, 192, 152, rpmVal / 1000, 8, { face: '#0c1016', ring: '#dfe6f0', tickCol: '#f2f6fc', numCol: '#ffffff', needleCol: '#e82820', label: 'SLR', unit: 'x1000 r/min', majorSteps: 8, redFrom: 0.84 })
      g.fillStyle = '#0c182c'; g.fillRect(468, 96, 88, 210)
      g.fillStyle = '#eef6ff'; g.font = '800 42px Arial'; g.textAlign = 'center'; g.fillText(kmh < 2 && p.gear !== 'R' ? 'P' : String(p.gear || 'D'), 512, 160)
      g.font = 'italic 800 22px Arial'; g.fillStyle = '#92ceff'; g.fillText('SLR', 512, 214)
      g.font = '700 18px monospace'; g.fillStyle = '#d4e8ff'; g.fillText('22.0°C', 512, 270)
    } else {
      const isWhite = prof.clusterStyle === 'nismo_white'
      const isAmber = prof.clusterStyle === 'z350_amber' || prof.clusterStyle === 'lambo'
      const accent = isAmber ? '#ff9818' : prof.clusterStyle === 'rx8_rotary' ? '#ff2438' : '#eef4fa'
      const face = isWhite ? '#f0eee8' : '#101319', txt = isWhite ? '#14171c' : accent
      drawAnalogDial(g, 240, 200, 152, kmh, 340, { face, ring: '#cdd5df', tickCol: txt, numCol: txt, needleCol: '#ff2818', unit: 'KM/H', majorSteps: 8 })
      drawAnalogDial(g, 512, 192, 168, rpmVal / 1000, maxK, { face, ring: '#dfe6f0', tickCol: txt, numCol: txt, needleCol: '#ff2818', label: prof.modelText, unit: 'RPM x1000', majorSteps: maxK })
      drawAnalogDial(g, 784, 200, 152, (p.pressure || 0) * 2.0, 2.0, { face, ring: '#cdd5df', tickCol: txt, numCol: txt, needleCol: '#ff9818', unit: 'BOOST BAR', majorSteps: 4, redFrom: 0.8 })
    }

    const sheen = g.createLinearGradient(0, 0, W, H * 0.65)
    sheen.addColorStop(0, 'rgba(255,255,255,0.08)')
    sheen.addColorStop(0.5, 'rgba(255,255,255,0.015)')
    sheen.addColorStop(1, 'rgba(255,255,255,0.0)')
    g.fillStyle = sheen; g.fillRect(0, 0, W, H)

    g.font = '900 30px Arial'; g.textAlign = 'center'
    if ((opt.left || opt.hazard) && blinkOn) { g.fillStyle = '#24f058'; g.fillText('◀', 392, 30) }
    if ((opt.right || opt.hazard) && blinkOn) { g.fillStyle = '#24f058'; g.fillText('▶', 632, 30) }
    if (Street.highBeam) { g.fillStyle = '#2498ff'; g.fillText('≡D', 512, 30) }
    ck.clusterTex.needsUpdate = true
  }

  function paintAuxPods(ck, p) {
    if (!ck.auxCtx) return
    const g = ck.auxCtx, rpmFrac = clamp(p.rpm || 0.14, 0.1, 1)
    if (ck.prof.auxPods === 4) {
      g.fillStyle = '#181a1f'; g.fillRect(0, 0, 160, 512)
      ;[[45 + rpmFrac * 45, 100, 'PSI'], [180 + rpmFrac * 40, 300, '°F'], [14.1, 18, 'V'], [0.78, 1, 'FUEL']].forEach(([v, m, u], i) => {
        drawAnalogDial(g, 80, 68 + i * 124, 52, v, m, { face: '#f0eee8', ring: '#424852', tickCol: '#181a1e', numCol: '#181a1e', needleCol: '#ff4808', unit: u, majorSteps: 2, redFrom: 0.85 })
      })
    } else if (ck.prof.ventStyle === 'slr_domed') {
      g.clearRect(0, 0, 384, 160)
      drawAnalogDial(g, 96, 86, 68, 86 + rpmFrac * 24, 120, { face: '#11141a', ring: '#dfe6f0', tickCol: '#fff', numCol: '#fff', needleCol: '#ff3018', unit: '°C', majorSteps: 4 })
      drawAnalogDial(g, 288, 86, 68, 3.6 + rpmFrac * 2.2, 6, { face: '#11141a', ring: '#dfe6f0', tickCol: '#fff', numCol: '#fff', needleCol: '#ff3018', unit: 'BAR', majorSteps: 4 })
    } else if (ck.prof.mfdPod) {
      g.fillStyle = '#08121e'; g.fillRect(0, 0, 384, 220)
      g.strokeStyle = '#385878'; g.lineWidth = 4; g.strokeRect(4, 4, 376, 212)
      g.fillStyle = '#ff9824'; g.font = '800 22px monospace'; g.textAlign = 'left'; g.fillText('GT-R MFD TELEMETRY', 18, 34)
      ;[['BOOST', clamp(p.pressure || rpmFrac * 0.8, 0, 1), `${((p.pressure || 0.2) * 1.4).toFixed(2)} bar`],
        ['THROT', clamp(p.throttle || 0, 0, 1), `${Math.round((p.throttle || 0) * 100)}%`],
        ['TORQ', clamp(rpmFrac * 0.9, 0, 1), `${Math.round(rpmFrac * 50)}% F`],
        ['NOS', clamp(p.charge ?? 1, 0, 1), `${Math.round((p.charge ?? 1) * 100)}%`]].forEach(([lbl, val, txt], i) => {
        const y = 66 + i * 38
        g.fillStyle = '#9ac4e8'; g.font = '700 18px monospace'; g.fillText(lbl, 18, y)
        g.fillStyle = '#18283a'; g.fillRect(102, y - 16, 176, 18)
        g.fillStyle = i === 0 ? '#ff6420' : '#30c8ff'; g.fillRect(102, y - 16, 176 * val, 18)
        g.fillStyle = '#eef8ff'; g.fillText(txt, 288, y)
      })
    } else if (ck.prof.topPods === 3 || ck.prof.chronoPod) {
      g.fillStyle = '#14171c'; g.fillRect(0, 0, 384, 140)
      const cnt = ck.prof.chronoPod ? 1 : 3
      const pCol = ck.prof.podCol || '#ffaa28'
      for (let i = 0; i < cnt; i++) {
        drawAnalogDial(g, cnt === 1 ? 192 : 72 + i * 120, 72, 54, i === 0 ? (p.pressure || 0.3) * 1.8 : 0.65, i === 0 ? 2 : 1, {
          face: '#101318', ring: '#cfd6e0', tickCol: pCol, numCol: pCol, needleCol: '#ff2818', majorSteps: 4,
        })
      }
    }
    ck.auxTex.needsUpdate = true
  }

  // ===== WATERTIGHT PHOTOREALISTIC 3D COCKPIT BUILDER =====
  Street.buildCockpit = (car) => {
    const T = window.__g?.THREE
    if (!T || !car?.body) return null
    if (car.richCockpit) { car.body.remove(car.richCockpit.group); car.richCockpit = null }

    const spec = car.sp
    const prof = getProfile(spec)
    const [ex, eyRaw, ez] = spec.eye || [-0.02, 1.0, -0.365]
    // Clamp effective cabin eye height >= 0.96 so floorpan ALWAYS stays >= 0.30m above road on low supercars!
    const ey = Math.max(eyRaw, 0.96)
    const env = window.__g?.scene?.environment || null
    const root = new T.Group()
    root.name = 'streetRichCockpit'

    // Rich 512px PBR Material Palette with true Sobel Normal + Roughness maps (DoubleSide on tub liners!)
    const P = Street.pbr
    const mainPbr = P?.leather(T, prof.dashLeather, 18, false)
    const mainL = mainPbr || getLeatherTex(T, prof.theme, prof.dashLeather, 18, false)
    const leatherMat = new T.MeshStandardMaterial({
      color: 0xffffff, map: mainL.map,
      normalMap: mainPbr ? mainPbr.normalMap : null, normalScale: new T.Vector2(0.75, 0.75),
      bumpMap: mainPbr ? null : mainL.bump, bumpScale: 0.0042,
      roughnessMap: mainPbr ? mainPbr.roughnessMap : null,
      roughness: 0.72, metalness: 0.05, envMap: env, envMapIntensity: 0.68, side: T.DoubleSide,
    })
    const suedePbr = P?.leather(T, prof.dashLeather, 28, true)
    const suedeL = suedePbr || getLeatherTex(T, prof.theme + '_suede', prof.dashLeather, 28, true)
    const suedeMat = new T.MeshStandardMaterial({
      color: 0xffffff, map: suedeL.map,
      normalMap: suedePbr ? suedePbr.normalMap : null, normalScale: new T.Vector2(0.55, 0.55),
      bumpMap: suedePbr ? null : suedeL.bump, bumpScale: 0.006,
      roughnessMap: suedePbr ? suedePbr.roughnessMap : null,
      roughness: 0.96, metalness: 0.02, envMap: env, envMapIntensity: 0.28, side: T.DoubleSide,
    })
    const wheelRimMat = prof.suedeWheel ? suedeMat : leatherMat
    const accPbr = P?.leather(T, prof.accentLeather || prof.dashLeather, 17, false)
    const accL = accPbr || getLeatherTex(T, prof.theme + '_acc', prof.accentLeather || prof.dashLeather, 17, false)
    const accentLeatherMat = new T.MeshStandardMaterial({
      color: 0xffffff, map: accL.map,
      normalMap: accPbr ? accPbr.normalMap : null, normalScale: new T.Vector2(0.72, 0.72),
      bumpMap: accPbr ? null : accL.bump, bumpScale: 0.0044,
      roughnessMap: accPbr ? accPbr.roughnessMap : null,
      roughness: 0.62, metalness: 0.08, envMap: env, envMapIntensity: 0.76, side: T.DoubleSide,
    })
    const seatT = getPerfSeatTex(T, prof.seatCol || 0x181a1e)
    let gtiTartanMap = null
    if (prof.tartanSeats) {
      if (!texCache.gtiTartanCk) {
        const c = document.createElement('canvas'); c.width = c.height = 256
        const gg = c.getContext('2d')
        gg.fillStyle = '#1b1e24'; gg.fillRect(0, 0, 256, 256)
        for (let i = 0; i < 256; i += 64) {
          gg.fillStyle = 'rgba(72,78,88,0.52)'; gg.fillRect(i, 0, 26, 256); gg.fillRect(0, i, 256, 26)
          gg.fillStyle = 'rgba(18,20,24,0.68)'; gg.fillRect(i + 26, 0, 14, 256); gg.fillRect(0, i + 26, 256, 14)
          gg.fillStyle = '#cc1b22'; gg.fillRect(i + 44, 0, 5, 256); gg.fillRect(0, i + 44, 256, 5)
          gg.fillStyle = 'rgba(224,230,238,0.58)'; gg.fillRect(i + 52, 0, 2, 256); gg.fillRect(0, i + 52, 256, 2)
        }
        const tx = new T.CanvasTexture(c); tx.wrapS = tx.wrapT = T.RepeatWrapping; tx.repeat.set(3, 3)
        texCache.gtiTartanCk = tx
      }
      gtiTartanMap = texCache.gtiTartanCk
    }
    const seatMat = prof.theme === 'race_m3'
      ? suedeMat
      : gtiTartanMap
        ? new T.MeshStandardMaterial({
            color: 0xffffff, map: gtiTartanMap, bumpMap: seatT.bump, bumpScale: 0.004,
            roughness: 0.84, metalness: 0.03, envMap: env, envMapIntensity: 0.45,
          })
        : new T.MeshStandardMaterial({
            color: 0xffffff, map: seatT.map, bumpMap: seatT.bump, bumpScale: 0.0055,
            roughness: 0.66, metalness: 0.06, envMap: env, envMapIntensity: 0.68,
          })
    const aluPbr = P?.brushedAlu(T, '#c4ccd6')
    const aluT = aluPbr || getBrushedAluTex(T, '#ccd4de')
    const aluMat = new T.MeshStandardMaterial({
      color: 0xd0d7e0, map: null,
      roughness: 0.28, metalness: 0.86, envMap: env, envMapIntensity: 1.4, side: T.DoubleSide,
    })
    const bareRaceAlu = new T.MeshStandardMaterial({
      color: 0x262b34, map: null,
      normalMap: null, bumpMap: null,
      roughness: 0.46, metalness: 0.68, envMap: env, envMapIntensity: 1.1, side: T.DoubleSide,
    })
    const carpetT = getCarpetTex(T, prof.carpetCol || 0x101216)
    const carpetMat = prof.theme === 'race_m3'
      ? new T.MeshStandardMaterial({
          color: 0x1b2028, map: carpetT.map, bumpMap: carpetT.bump, bumpScale: 0.006,
          roughness: 0.82, metalness: 0.24, envMap: env, envMapIntensity: 0.8, side: T.DoubleSide,
        })
      : new T.MeshStandardMaterial({
          color: 0xffffff, map: carpetT.map, bumpMap: carpetT.bump, bumpScale: 0.008,
          roughness: 0.96, metalness: 0.02, side: T.DoubleSide,
        })
    const chromeMat = new T.MeshStandardMaterial({
      color: 0xcbd3de, roughness: 0.14, metalness: 0.94, envMap: env, envMapIntensity: 1.55,
    })
    const satinBezelMat = new T.MeshStandardMaterial({
      color: 0x3b424d, roughness: 0.26, metalness: 0.78, envMap: env, envMapIntensity: 1.15,
    })
    const darkMetal = new T.MeshStandardMaterial({
      color: 0x14171d, roughness: 0.44, metalness: 0.38, envMap: env, envMapIntensity: 0.65, side: T.DoubleSide,
    })
    const walnutT = getWalnutTex(T)
    const walnutMat = new T.MeshStandardMaterial({
      color: 0xffffff, map: walnutT.map, roughness: 0.12, metalness: 0.10, envMap: env, envMapIntensity: 1.65,
    })
    const carbonPbr = P?.carbon(T, 5, 5)
    const carbonT = carbonPbr || getCarbonTex(T)
    const carbonMat = new T.MeshStandardMaterial({
      color: 0xd0d6e0, map: carbonT.map,
      normalMap: carbonPbr ? carbonPbr.normalMap : null, normalScale: new T.Vector2(0.75, 0.75),
      bumpMap: carbonPbr ? null : carbonT.bump, bumpScale: 0.0036,
      roughnessMap: carbonPbr ? carbonPbr.roughnessMap : null,
      roughness: 0.32, metalness: 0.36, envMap: env, envMapIntensity: 1.05,
    })
    const pianoMat = new T.MeshStandardMaterial({
      color: 0x0c0e13, roughness: 0.08, metalness: 0.24, envMap: env, envMapIntensity: 1.65,
    })
    const pedalMat = new T.MeshStandardMaterial({
      map: getPedalTex(T), roughness: 0.26, metalness: 0.84, envMap: env, envMapIntensity: 1.35,
    })
    const redCapMat = new T.MeshStandardMaterial({ color: 0xb81a20, roughness: 0.30, metalness: 0.22, envMap: env, envMapIntensity: 0.95 })
    // Shared REAL LIVE WORKING REARVIEW MIRROR render target & camera (updates every 2 frames in 1st-person view!)
    let mirrorRT = Street._mirrorRT, mirrorCam = Street._mirrorCam
    if (!mirrorRT) {
      mirrorRT = Street._mirrorRT = new T.WebGLRenderTarget(320, 112, {
        minFilter: T.LinearFilter, magFilter: T.LinearFilter, depthBuffer: true, stencilBuffer: false,
      })
      mirrorCam = Street._mirrorCam = new T.PerspectiveCamera(56, 320 / 112, 0.4, 380)
      mirrorCam.layers.enableAll()
    }
    const liveMirrorMat = new T.MeshBasicMaterial({ map: mirrorRT.texture, color: 0xeef5fc })
    const mirrorGlass = new T.MeshStandardMaterial({ color: 0x243448, roughness: 0.04, metalness: 0.96, envMap: env, envMapIntensity: 1.95 })
    const hoodPaintMat = new T.MeshStandardMaterial({ color: prof.mirrorColor || spec.color || 0x263040, roughness: 0.14, metalness: 0.48, envMap: env, envMapIntensity: 1.65 })
    const stitchMat = new T.MeshBasicMaterial({ map: getStitchTex(T, prof.theme === 'slr' ? 'rgba(245,190,185,0.34)' : 'rgba(222,218,210,0.26)'), transparent: true })

    const add = (geo, mat, x, y, z, rx = 0, ry = 0, rz = 0, parent = root) => {
      const m = new T.Mesh(geo, mat)
      m.position.set(x, y, z)
      m.rotation.set(rx, ry, rz)
      m.layers.enable(1)
      m.frustumCulled = false
      parent.add(m)
      return m
    }

    const UP = new T.Vector3(0, 1, 0)
    const barBetween = (p1, p2, rBot, rTop = rBot, mat = leatherMat, segs = 14, parent = root) => {
      const a = new T.Vector3(...p1), b = new T.Vector3(...p2)
      const dir = new T.Vector3().subVectors(b, a)
      const len = dir.length()
      const m = new T.Mesh(new T.CylinderGeometry(rTop, rBot, len, segs), mat)
      m.position.copy(a).add(b).multiplyScalar(0.5)
      m.quaternion.setFromUnitVectors(UP, dir.normalize())
      m.layers.enable(1); m.frustumCulled = false
      parent.add(m)
      return m
    }

    const addRoundVent = (x, y, z, r = 0.038, pitch = 0, yaw = 0) => {
      const vg = new T.Group()
      vg.position.set(x, y, z); vg.rotation.set(0, yaw, pitch)
      const ringMat = (prof.theme === 'mustang' || prof.theme === 'slr') ? chromeMat : satinBezelMat
      add(new T.CylinderGeometry(r * 0.96, r * 0.92, 0.022, 28), darkMetal, 0, 0, 0, 0, 0, PI / 2, vg)
      add(new T.TorusGeometry(r, 0.0040, 12, 32), ringMat, -0.011, 0, 0, 0, PI / 2, 0, vg)
      for (let i = -2; i <= 2; i++) add(new T.BoxGeometry(0.010, 0.0028, r * 1.62), darkMetal, -0.008, i * (r * 0.26), 0, 0, 0, 0, vg)
      add(new T.BoxGeometry(0.012, 0.009, 0.010), satinBezelMat, -0.010, 0, 0, 0, 0, 0, vg)
      root.add(vg)
    }

    const addRectVent = (x, y, z, w = 0.094, h = 0.044, pitch = 0) => {
      const vg = new T.Group()
      vg.position.set(x, y, z); vg.rotation.z = pitch
      const ringMat = (prof.theme === 'aston' || prof.theme === 'slr') ? chromeMat : satinBezelMat
      add(new T.BoxGeometry(0.018, h + 0.008, w + 0.008), ringMat, 0, 0, 0, 0, 0, 0, vg)
      add(new T.BoxGeometry(0.022, h, w), darkMetal, -0.002, 0, 0, 0, 0, 0, vg)
      for (let i = -2; i <= 2; i++) add(new T.BoxGeometry(0.025, 0.0026, w - 0.008), satinBezelMat, -0.004, i * (h * 0.18), 0, 0, 0, 0, vg)
      root.add(vg)
    }

    // ===== EXACT FRUSTUM-ANCHORED COORDINATES =====
    const dx = ex + 0.56
    const yTop = ey - 0.135
    const yFloor = yTop - 0.52 // completely enclosed solid floor height
    const conZ = 0.075
    const conX = dx - 0.045
    const roofY = ey + 0.285
    const cowlX = dx + 0.34
    const rearX = ex - 0.94

    // ===== 0. 100% WATERTIGHT SEALED CABIN TUB (FIXES "ТО ПОЛ ЕСТЬ, ТО НЕТУ" ON ALL 19 CARS!) =====
    // Main solid floorpan spanning firewall all the way past the rear seats & sills!
    add(new T.BoxGeometry(2.02, 0.06, 1.72), carpetMat, (rearX + cowlX + 0.10) * 0.5, yFloor - 0.025, 0)
    // Tailored driver & passenger floor mats
    if (prof.theme !== 'race_m3') {
      const matEdge = prof.theme === 'slr' ? accentLeatherMat : darkMetal
      for (const mz of [ez, 0.44]) {
        add(new T.BoxGeometry(0.56, 0.009, 0.44), matEdge, dx - 0.12, yFloor + 0.008, mz)
        add(new T.BoxGeometry(0.52, 0.011, 0.40), darkMetal, dx - 0.12, yFloor + 0.009, mz)
      }
    }
    // Solid full-width vertical firewall bulkhead + angled toe-board sealing front footwells!
    const fwMat = prof.theme === 'race_m3' ? bareRaceAlu : darkMetal
    add(new T.BoxGeometry(0.08, 0.62, 1.72), fwMat, cowlX + 0.02, yFloor + 0.28, 0)
    add(new T.BoxGeometry(0.30, 0.05, 1.66), carpetMat, dx + 0.22, yFloor + 0.06, 0, 0, 0, 0.42)
    // Full-length sealed transmission tunnel connecting console cleanly all the way behind seats!
    const tunMat = prof.theme === 'race_m3' ? bareRaceAlu : prof.theme === 'slr' ? accentLeatherMat : leatherMat
    add(new T.BoxGeometry(1.76, 0.19, 0.34), tunMat, conX - 0.54, yFloor + 0.08, conZ)
    // Full sealed roof headliner (prevents sky leaking behind top windshield edge) + sun visors
    const headMat = prof.theme === 'race_m3' ? darkMetal : suedeMat
    add(new T.BoxGeometry(1.26, 0.04, 1.48), headMat, ex - 0.36, roofY + 0.036, 0)
    for (const s of [-0.30, 0.30]) {
      add(new T.BoxGeometry(0.14, 0.016, 0.34), leatherMat, ex + 0.10, roofY - 0.004, s, 0, 0, -0.08)
    }
    // Sealed Rear Bulkhead + Left/Right B-Pillars
    add(new T.BoxGeometry(0.06, roofY - yFloor + 0.10, 1.72), headMat, rearX, (roofY + yFloor) * 0.5, 0)
    for (const s of [-1, 1]) {
      // Full lower kick panel + sill step closing gap between floor, firewall & door card!
      add(new T.BoxGeometry(2.00, 0.12, 0.11), prof.theme === 'race_m3' ? bareRaceAlu : darkMetal, (rearX + cowlX) * 0.5, yFloor + 0.04, s * 0.78)
      add(new T.BoxGeometry(0.32, 0.58, 0.09), fwMat, cowlX - 0.10, yFloor + 0.25, s * 0.79)
      // B-pillar connecting roof seamlessly to lower sill
      barBetween([ex - 0.62, yFloor + 0.04, s * 0.77], [ex - 0.56, roofY + 0.02, s * 0.62], 0.046, 0.038, leatherMat, 12)
      // Thin black ceramic windshield frit border along A-pillar edge
      barBetween([cowlX - 0.01, yTop + 0.005, s * 0.69], [ex + 0.22, roofY + 0.005, s * 0.55], 0.012, 0.010, darkMetal, 8)
    }

    // ===== 0.5. CONTOURED DRIVER & PASSENGER BUCKET SEATS (visible at bottom corners just like reference photos!) =====
    for (const sz of [ez, 0.44]) {
      const sg = new T.Group()
      sg.position.set(ex - 0.26, yFloor + 0.08, sz)
      // Seat cushion + sculpted side thigh bolsters
      add(new T.BoxGeometry(0.46, 0.09, 0.36), seatMat, 0.08, 0.08, 0, 0, 0, 0.08, sg)
      for (const b of [-0.19, 0.19]) {
        const bol = add(new T.CylinderGeometry(0.052, 0.058, 0.46, 14), seatMat, 0.08, 0.11, b, 0, 0, PI / 2 + 0.08, sg)
        bol.scale.set(1.0, 1.0, 1.15)
        // Upper shoulder/torso bolster
        barBetween([-0.14, 0.14, b], [-0.28, 0.64, b * 0.88], 0.055, 0.044, seatMat, 12, sg)
      }
      // Sculpted backrest + integrated headrest
      add(new T.BoxGeometry(0.10, 0.54, 0.34), seatMat, -0.20, 0.38, 0, 0, 0, -0.24, sg)
      add(new T.BoxGeometry(0.09, 0.18, 0.22), seatMat, -0.27, 0.72, 0, 0, 0, -0.18, sg)
      root.add(sg)
    }

    // ===== 1. UPPER DASHBOARD DECK + SCULPTED HOLLOW CLUSTER BINNACLE =====
    add(new T.BoxGeometry(0.40, 0.052, 1.56), leatherMat, dx + 0.20, yTop - 0.024, 0, 0, 0, -0.06)
    add(new T.CylinderGeometry(0.028, 0.028, 0.76, 18), leatherMat, dx + 0.02, yTop - 0.028, 0.38, PI / 2, 0, 0)
    if (prof.theme !== 'race_m3') add(new T.PlaneGeometry(0.72, 0.006), stitchMat, dx - 0.006, yTop - 0.018, 0.38, 0, -PI / 2, 0)
    add(new T.CylinderGeometry(0.028, 0.028, 0.26, 14), leatherMat, dx + 0.02, yTop - 0.028, ez - 0.30, PI / 2, 0, 0)

    const arch = new T.Mesh(new T.TorusGeometry(0.185, 0.025, 16, 36, PI), leatherMat)
    arch.position.set(dx + 0.015, yTop - 0.095, ez)
    arch.rotation.set(0, -PI / 2, 0)
    arch.scale.set(1.0, 0.44, 1.0)
    arch.layers.enable(1); arch.frustumCulled = false
    root.add(arch)
    add(new T.BoxGeometry(0.20, 0.024, 0.40), leatherMat, dx + 0.08, yTop - 0.015, ez)
    add(new T.BoxGeometry(0.024, 0.18, 0.38), darkMetal, dx + 0.032, yTop - 0.088, ez)

    const clusterCv = document.createElement('canvas')
    clusterCv.width = 1024; clusterCv.height = 384
    const clusterTex = new T.CanvasTexture(clusterCv)
    clusterTex.anisotropy = 8
    const clusterPlane = new T.Mesh(new T.PlaneGeometry(0.34, 0.132), new T.MeshBasicMaterial({ map: clusterTex }))
    clusterPlane.position.set(dx - 0.012, yTop - 0.072, ez)
    clusterPlane.rotation.set(0, -PI / 2, 0)
    clusterPlane.rotateX(-0.08)
    clusterPlane.layers.enable(1); clusterPlane.frustumCulled = false
    root.add(clusterPlane)
    // Subtle anti-glare glass lens over gauges (cleanly in front of clusterPlane with zero opaque glare!)
    const glassPane = new T.Mesh(
      new T.PlaneGeometry(0.344, 0.134),
      new T.MeshStandardMaterial({ color: 0x0a1018, transparent: true, opacity: 0.08, roughness: 0.08, metalness: 0.15, envMap: env, envMapIntensity: 0.85, depthWrite: false }),
    )
    glassPane.position.set(dx - 0.016, yTop - 0.072, ez)
    glassPane.rotation.set(0, -PI / 2, 0); glassPane.rotateX(-0.08)
    glassPane.layers.enable(1); root.add(glassPane)

    // ===== 2. LOWER DASH, PASSENGER GLOVEBOX, MUSTANG ALUMINUM FASCIA, OR M3 GTR STRIPPED BULKHEAD =====
    if (prof.theme === 'race_m3') {
      add(new T.BoxGeometry(0.26, 0.50, 1.56), bareRaceAlu, dx + 0.22, yTop - 0.28, 0)
      add(new T.BoxGeometry(0.84, 0.24, 0.32), bareRaceAlu, dx - 0.14, yTop - 0.42, conZ)
      for (let i = 0; i < 4; i++) {
        barBetween([dx + 0.14, yTop - 0.16 - i * 0.032, conZ + 0.16 + i * 0.025], [dx - 0.36, yTop - 0.48, conZ + 0.19 + i * 0.026], 0.013, 0.013, darkMetal, 10)
      }
      add(new T.CylinderGeometry(0.014, 0.014, 0.050, 12), redCapMat, dx - 0.16, yTop - 0.47, 0.50, 0, 0, PI / 2)
      add(new T.CylinderGeometry(0.014, 0.014, 0.040, 12), new T.MeshStandardMaterial({ color: 0x1e58c8, metalness: 0.78, roughness: 0.24 }), dx - 0.125, yTop - 0.47, 0.50, 0, 0, PI / 2)
    } else {
      const lowerMat = prof.theme === 'slr' ? accentLeatherMat : leatherMat
      // Recessed well behind gauges (front face at dx + 0.08, leaving full 9cm clearance for cluster dials!)
      add(new T.BoxGeometry(0.32, 0.30, 1.56), lowerMat, dx + 0.24, yTop - 0.19, 0)
      if (prof.consoleMat === 'brushed_dash') {
        add(new T.BoxGeometry(0.18, 0.16, 0.62), lowerMat, dx + 0.08, yTop - 0.24, 0.47)
      } else {
        add(new T.BoxGeometry(0.18, 0.19, 0.62), lowerMat, dx + 0.04, yTop - 0.17, 0.47)
      }
      if (prof.theme === 'slr' || prof.theme === 'aston' || prof.theme === 'viper') {
        add(new T.PlaneGeometry(0.50, 0.012), stitchMat, dx - 0.052, yTop - 0.098, 0.47, 0, -PI / 2, 0)
      }
      if (prof.consoleMat === 'brushed_dash') {
        add(new T.BoxGeometry(0.022, 0.125, 0.20), aluMat, dx + 0.008, yTop - 0.095, ez - 0.285)
        add(new T.BoxGeometry(0.022, 0.125, 0.90), aluMat, dx + 0.008, yTop - 0.095, 0.295)
      }
    }

    if (prof.badgeText) {
      const bCv = document.createElement('canvas'); bCv.width = 256; bCv.height = 64
      const bg = bCv.getContext('2d')
      bg.fillStyle = prof.consoleMat === 'brushed_dash' ? '#1c222a' : prof.theme === 'slr' ? 'rgba(42,10,14,0.85)' : '#edf2f8'
      bg.font = 'italic 900 32px Arial, sans-serif'; bg.textAlign = 'center'; bg.textBaseline = 'middle'
      bg.fillText(prof.badgeText, 128, 34, 240)
      const bTex = new T.CanvasTexture(bCv); bTex.anisotropy = 8
      const bm = new T.Mesh(new T.PlaneGeometry(0.16, 0.04), new T.MeshBasicMaterial({ map: bTex, transparent: true }))
      bm.position.set(prof.consoleMat === 'brushed_dash' ? dx - 0.006 : dx - 0.053, prof.theme === 'mustang' ? yTop - 0.095 : yTop - 0.155, prof.theme === 'mustang' ? 0.42 : 0.43)
      bm.rotation.y = -PI / 2; bm.layers.enable(1)
      root.add(bm)
    }

    // ===== 3. SCULPTED CENTER WATERFALL CONSOLE + PHYSICAL 3D BUTTONS & KNOBS =====
    const conMat = prof.consoleMat === 'walnut' ? walnutMat
      : prof.consoleMat === 'slr_alu' || prof.consoleMat === 'alu' ? aluMat
        : prof.consoleMat === 'piano' ? pianoMat
          : prof.consoleMat === 'carbon' ? carbonMat : leatherMat

    const wfShape = new T.Shape()
    wfShape.moveTo(0.0, 0.0)
    wfShape.lineTo(0.072, 0.0)
    wfShape.lineTo(0.018, -0.35)
    wfShape.lineTo(-0.48, -0.39)
    wfShape.lineTo(-0.48, -0.45)
    wfShape.lineTo(0.08, -0.42)
    wfShape.lineTo(0.145, 0.0)
    wfShape.closePath()
    const wfGeo = new T.ExtrudeGeometry(wfShape, { depth: 0.275, bevelEnabled: true, bevelSize: 0.009, bevelThickness: 0.009, bevelSegments: 4 })
    wfGeo.translate(0, 0, -0.1375)
    const wf = new T.Mesh(wfGeo, conMat)
    wf.position.set(conX - 0.004, yTop - 0.044, conZ)
    wf.layers.enable(1); wf.frustumCulled = false
    root.add(wf)

    // Leather side bolsters framing center waterfall seamlessly into lower dash on EVERY street car!
    if (prof.theme !== 'race_m3') {
      const sideMat = prof.theme === 'slr' ? accentLeatherMat : leatherMat
      for (const s of [-0.154, 0.154]) {
        barBetween([conX + 0.015, yTop - 0.04, conZ + s], [conX - 0.035, yTop - 0.39, conZ + s], 0.020, 0.020, sideMat, 14)
        barBetween([conX - 0.035, yTop - 0.39, conZ + s], [conX - 0.46, yTop - 0.42, conZ + s], 0.022, 0.022, sideMat, 14)
      }
      // Subtle ambient LED cabin accent line (lights up smoothly at dusk/night!)
      const ledCol = prof.theme === 'slr' || prof.theme === 'sport' ? 0xff3b28 : prof.theme === 'aston' ? 0xffbe64 : 0x00d8ff
      const ledMat = new T.MeshBasicMaterial({ color: ledCol, transparent: true, opacity: 0.0 })
      const ledStrip = add(new T.BoxGeometry(0.004, 0.004, 0.56), ledMat, dx - 0.056, yTop - 0.072, 0.46)
      root.userData.ambientLed = ledMat
      void ledStrip
    }

    const faceCv = document.createElement('canvas')
    faceCv.width = 512; faceCv.height = 640
    const faceTex = new T.CanvasTexture(faceCv); faceTex.anisotropy = 8
    const facePlane = new T.Mesh(new T.PlaneGeometry(0.255, 0.305), new T.MeshBasicMaterial({ map: faceTex, transparent: true }))
    facePlane.position.set(conX - 0.048, yTop - 0.205, conZ)
    facePlane.rotation.set(0, -PI / 2, 0)
    facePlane.rotateX(-0.16)
    facePlane.layers.enable(1); facePlane.frustumCulled = false
    root.add(facePlane)

    // Physical 3D knobs / toggles / Aston glass buttons matching the references!
    if (prof.theme === 'race_m3') {
      for (let i = 0; i < 6; i++) {
        const tz = conZ - 0.10 + i * 0.040
        add(new T.CylinderGeometry(0.005, 0.005, 0.014, 10), chromeMat, conX - 0.056, yTop - 0.222, tz, 0, 0, PI / 2)
        add(new T.CylinderGeometry(0.0028, 0.0038, 0.028, 10), chromeMat, conX - 0.068, yTop - 0.214, tz, 0, 0, PI / 2 - 0.42)
      }
      add(new T.BoxGeometry(0.026, 0.038, 0.022), redCapMat, conX - 0.062, yTop - 0.285, conZ - 0.082)
      add(new T.CylinderGeometry(0.018, 0.018, 0.014, 18), redCapMat, conX - 0.068, yTop - 0.285, conZ - 0.015, 0, 0, PI / 2)
    } else if (prof.theme === 'aston') {
      // Physical 3D P / R / Red START / N / D raised bezel buttons + twin chrome rotary HVAC knobs!
      for (let i = 0; i < 5; i++) {
        const bz = conZ - 0.095 + i * 0.047
        add(new T.CylinderGeometry(i === 2 ? 0.017 : 0.014, i === 2 ? 0.017 : 0.014, 0.010, 18), i === 2 ? redCapMat : chromeMat, conX - 0.036, yTop - 0.108, bz, 0, 0, PI / 2 - 0.16)
      }
      for (const kz of [-0.072, 0.072]) {
        add(new T.CylinderGeometry(0.019, 0.020, 0.018, 22), chromeMat, conX - 0.058, yTop - 0.268, conZ + kz, 0, 0, PI / 2 - 0.16)
      }
    } else if (prof.theme === 'slr') {
      for (const kz of [-0.068, 0.068]) {
        add(new T.CylinderGeometry(0.024, 0.026, 0.018, 24), darkMetal, conX - 0.062, yTop - 0.278, conZ + kz, 0, 0, PI / 2 - 0.16)
        add(new T.TorusGeometry(0.024, 0.003, 10, 24), chromeMat, conX - 0.070, yTop - 0.278, conZ + kz, 0, PI / 2, 0)
      }
    } else {
      for (const kz of [-0.070, 0, 0.070]) {
        add(new T.CylinderGeometry(0.018, 0.020, 0.016, 20), darkMetal, conX - 0.058, yTop - 0.236, conZ + kz, 0, 0, PI / 2 - 0.16)
      }
    }

    if (prof.ventStyle === 'round_triple') {
      // Lamborghini Gallardo 3 sculpted center round vents!
      addRoundVent(conX - 0.022, yTop - 0.065, conZ - 0.078, 0.032, -0.14)
      addRoundVent(conX - 0.022, yTop - 0.065, conZ,         0.032, -0.14)
      addRoundVent(conX - 0.022, yTop - 0.065, conZ + 0.078, 0.032, -0.14)
      addRoundVent(dx - 0.056, yTop - 0.115, 0.62, 0.034, 0, -0.22)
    } else if (prof.ventStyle === 'round_twin') {
      addRoundVent(conX - 0.024, yTop - 0.065, conZ - 0.062, 0.040, -0.14)
      addRoundVent(conX - 0.024, yTop - 0.065, conZ + 0.062, 0.040, -0.14)
      addRoundVent(dx - 0.056, yTop - 0.115, 0.62, 0.036, 0, -0.22)
    } else if (prof.ventStyle === 'round_quad') {
      addRoundVent(dx - 0.012, yTop - 0.095, ez - 0.285, 0.038)
      addRoundVent(conX - 0.022, yTop - 0.070, conZ - 0.085, 0.042)
      addRoundVent(conX - 0.022, yTop - 0.070, conZ + 0.092, 0.042)
      addRoundVent(dx - 0.012, yTop - 0.095, 0.61, 0.038)
    } else if (prof.ventStyle === 'rect_chrome') {
      addRectVent(conX - 0.022, yTop - 0.065, conZ - 0.066, 0.098, 0.046, -0.14)
      addRectVent(conX - 0.022, yTop - 0.065, conZ + 0.066, 0.098, 0.046, -0.14)
      addRectVent(dx - 0.054, yTop - 0.112, 0.62, 0.082, 0.042)
    } else if (prof.ventStyle === 'slr_domed') {
      addRoundVent(conX - 0.028, yTop - 0.078, conZ - 0.068, 0.048, -0.14)
      addRoundVent(conX - 0.028, yTop - 0.078, conZ + 0.068, 0.048, -0.14)
      addRoundVent(dx - 0.054, yTop - 0.115, 0.62, 0.040, 0, -0.22)
    }

    let auxCv = null, auxCtx = null, auxTex = null
    if (prof.auxPods === 4) {
      auxCv = document.createElement('canvas'); auxCv.width = 160; auxCv.height = 512
      auxCtx = auxCv.getContext('2d'); auxTex = new T.CanvasTexture(auxCv); auxTex.anisotropy = 8
      add(new T.BoxGeometry(0.024, 0.27, 0.086), leatherMat, conX - 0.036, yTop - 0.175, conZ - 0.185, 0, -0.14, -0.16)
      const pod = new T.Mesh(new T.PlaneGeometry(0.080, 0.260), new T.MeshBasicMaterial({ map: auxTex }))
      pod.position.set(conX - 0.052, yTop - 0.175, conZ - 0.185)
      pod.rotation.set(0, -PI / 2 - 0.14, 0); pod.rotateX(-0.16); pod.layers.enable(1)
      root.add(pod)
    } else if (prof.ventStyle === 'slr_domed') {
      for (const s of [-0.064, 0.064]) {
        const dome = new T.Mesh(new T.CylinderGeometry(0.048, 0.052, 0.105, 24, 1, false, 0, PI), aluMat)
        dome.position.set(conX + 0.025, yTop - 0.006, conZ + s)
        dome.rotation.set(0, 0, PI / 2); dome.layers.enable(1); root.add(dome)
        add(new T.TorusGeometry(0.048, 0.0042, 12, 26, PI), chromeMat, conX - 0.028, yTop - 0.006, conZ + s, 0, -PI / 2, 0)
      }
      auxCv = document.createElement('canvas'); auxCv.width = 384; auxCv.height = 160
      auxCtx = auxCv.getContext('2d'); auxTex = new T.CanvasTexture(auxCv); auxTex.anisotropy = 8
      const pod = new T.Mesh(new T.PlaneGeometry(0.225, 0.094), new T.MeshBasicMaterial({ map: auxTex, transparent: true }))
      pod.position.set(conX - 0.032, yTop + 0.002, conZ)
      pod.rotation.set(0, -PI / 2, 0); pod.layers.enable(1)
      root.add(pod)
    } else if (prof.mfdPod) {
      add(new T.BoxGeometry(0.14, 0.11, 0.23), darkMetal, dx + 0.08, yTop + 0.045, conZ)
      auxCv = document.createElement('canvas'); auxCv.width = 384; auxCv.height = 220
      auxCtx = auxCv.getContext('2d'); auxTex = new T.CanvasTexture(auxCv)
      const pod = new T.Mesh(new T.PlaneGeometry(0.20, 0.106), new T.MeshBasicMaterial({ map: auxTex }))
      pod.position.set(dx + 0.006, yTop + 0.045, conZ)
      pod.rotation.set(0, -PI / 2 - 0.14, 0); pod.layers.enable(1); root.add(pod)
    } else if (prof.topPods === 3 || prof.chronoPod) {
      add(new T.BoxGeometry(0.12, 0.082, prof.chronoPod ? 0.10 : 0.24), leatherMat, dx + 0.07, yTop + 0.032, conZ)
      auxCv = document.createElement('canvas'); auxCv.width = 384; auxCv.height = 140
      auxCtx = auxCv.getContext('2d'); auxTex = new T.CanvasTexture(auxCv)
      const pod = new T.Mesh(new T.PlaneGeometry(prof.chronoPod ? 0.088 : 0.22, 0.072), new T.MeshBasicMaterial({ map: auxTex }))
      pod.position.set(dx + 0.006, yTop + 0.032, conZ)
      pod.rotation.set(0, -PI / 2 - 0.1, 0); pod.layers.enable(1); root.add(pod)
    }

    // ===== 4. SCULPTED 3D SHIFTER + HANDBRAKE + DRILLED ALUMINUM PEDALS =====
    const shifterGroup = new T.Group()
    shifterGroup.position.set(conX - 0.24, yTop - 0.405, conZ)
    if (prof.shifterStyle === 'race_seq') {
      add(new T.BoxGeometry(0.16, 0.08, 0.10), aluMat, 0, 0.03, 0, 0, 0, 0, shifterGroup)
      add(new T.BoxGeometry(0.115, 0.02, 0.034), darkMetal, 0, 0.074, 0, 0, 0, 0, shifterGroup)
      add(new T.CylinderGeometry(0.009, 0.011, 0.22, 14), chromeMat, 0, 0.175, 0, 0, 0, 0, shifterGroup)
      add(new T.CylinderGeometry(0.019, 0.017, 0.092, 18), aluMat, 0, 0.295, 0, 0, 0, 0, shifterGroup)
    } else if (prof.shifterStyle === 'lambo_gate') {
      // Lamborghini Gallardo Iconic Polished Aluminum Open-Gate 6-Speed Manual Shifter (NFS-Garage.pdf p. 6)!
      add(new T.BoxGeometry(0.145, 0.016, 0.115), chromeMat, 0, 0.014, 0, 0, 0, 0, shifterGroup)
      for (const gz of [-0.032, 0, 0.032]) add(new T.BoxGeometry(0.098, 0.018, 0.010), darkMetal, 0, 0.016, gz, 0, 0, 0, shifterGroup)
      add(new T.BoxGeometry(0.014, 0.018, 0.074), darkMetal, 0, 0.016, 0, 0, 0, 0, shifterGroup)
      add(new T.CylinderGeometry(0.008, 0.009, 0.135, 14), chromeMat, 0, 0.082, 0, 0, 0, 0, shifterGroup)
      add(new T.SphereGeometry(0.026, 20, 16), chromeMat, 0, 0.152, 0, 0, 0, 0, shifterGroup)
    } else if (prof.shifterStyle === 'slr_auto') {
      add(new T.BoxGeometry(0.17, 0.022, 0.10), aluMat, 0, 0.01, 0, 0, 0, 0, shifterGroup)
      add(new T.CylinderGeometry(0.016, 0.024, 0.125, 16), aluMat, 0, 0.08, 0, 0, 0, 0.16, shifterGroup)
      add(new T.SphereGeometry(0.028, 18, 14), aluMat, -0.012, 0.145, 0, 0, 0, 0, shifterGroup)
      add(new T.CylinderGeometry(0.022, 0.024, 0.018, 18), chromeMat, 0.055, 0.02, -0.078, 0, 0, 0, shifterGroup)
      add(new T.CylinderGeometry(0.022, 0.022, 0.007, 18), redCapMat, 0.072, 0.048, -0.078, 0, 0, 0.92, shifterGroup)
    } else {
      add(new T.TorusGeometry(0.062, 0.0098, 12, 32), chromeMat, 0, 0.012, 0, PI / 2, 0, 0, shifterGroup)
      add(new T.CylinderGeometry(0.024, 0.056, 0.078, 18), leatherMat, 0, 0.048, 0, 0, 0, 0, shifterGroup)
      add(new T.CylinderGeometry(0.008, 0.010, 0.068, 12), chromeMat, 0, 0.10, 0, 0, 0, 0, shifterGroup)
      add(new T.SphereGeometry(0.026, 20, 16), aluMat, 0, 0.142, 0, 0, 0, 0, shifterGroup)
    }
    root.add(shifterGroup)

    if (prof.theme !== 'race_m3' && prof.theme !== 'aston' && prof.theme !== 'slr') {
      barBetween([conX - 0.36, yTop - 0.39, conZ + 0.13], [conX - 0.18, yTop - 0.31, conZ + 0.13], 0.018, 0.022, leatherMat, 14)
    }
    // High-detail drilled metallic pedal plates with dark stalk arms!
    for (const [pz, pw, ph] of [[ez - 0.11, 0.052, 0.092], [ez, 0.058, 0.092], [ez + 0.11, 0.048, 0.125]]) {
      barBetween([dx + 0.14, yTop - 0.30, pz], [dx + 0.11, yTop - 0.43, pz], 0.006, 0.006, darkMetal, 8)
      add(new T.BoxGeometry(0.010, ph, pw), pedalMat, dx + 0.10, yTop - 0.43, pz, 0, 0, -0.35)
    }

    // ===== 5. ERGONOMIC SCULPTED 3D STEERING WHEEL =====
    const wheelPivot = new T.Group()
    wheelPivot.position.set(ex + 0.28, ey - 0.225, ez)
    wheelPivot.rotation.set(0, -PI / 2, 0)
    wheelPivot.rotateX(-0.22)

    add(new T.CylinderGeometry(0.028, 0.034, 0.26, 18), darkMetal, 0, -0.012, -0.13, PI / 2, 0, 0, wheelPivot)
    add(new T.CylinderGeometry(0.008, 0.010, 0.14, 10), darkMetal, -0.115, 0.018, -0.055, 0, 0, PI / 2 - 0.18, wheelPivot)
    add(new T.CylinderGeometry(0.008, 0.010, 0.14, 10), darkMetal, 0.115, 0.018, -0.055, 0, 0, -PI / 2 + 0.18, wheelPivot)

    const wheelSpin = new T.Group()
    wheelPivot.add(wheelSpin)

    const rimR = 0.162
    add(new T.TorusGeometry(rimR, 0.0185, 20, 72), wheelRimMat, 0, 0, 0, 0, 0, 0, wheelSpin)
    if (prof.topStripe) {
      add(new T.TorusGeometry(rimR, 0.0196, 12, 16, 0.18), new T.MeshStandardMaterial({ color: prof.topStripe, roughness: 0.50, metalness: 0.08 }), 0, 0, 0, 0, 0, PI / 2 - 0.09, wheelSpin)
    }
    // Sculpted ergonomic 10-and-2 thumb grips
    for (const ang of [0.55, PI - 0.55]) {
      const tb = add(new T.SphereGeometry(0.021, 14, 12), wheelRimMat, Math.cos(ang) * rimR, Math.sin(ang) * rimR, 0, 0, 0, ang, wheelSpin)
      tb.scale.set(0.85, 1.35, 1.0)
    }

    const spokeMat = prof.theme === 'mustang' ? aluMat : prof.theme === 'race_m3' ? darkMetal : leatherMat
    const makeSpoke = (ang, innerW, outerW, len) => {
      const sh = new T.Shape()
      sh.moveTo(0.036, -innerW / 2); sh.lineTo(len, -outerW / 2); sh.lineTo(len, outerW / 2); sh.lineTo(0.036, innerW / 2); sh.closePath()
      const geo = new T.ExtrudeGeometry(sh, { depth: 0.018, bevelEnabled: true, bevelSize: 0.004, bevelThickness: 0.004, bevelSegments: 2 })
      geo.translate(0, 0, -0.009)
      const sp = new T.Mesh(geo, spokeMat)
      sp.rotation.z = ang; sp.position.z = -0.008; sp.layers.enable(1); wheelSpin.add(sp)
    }
    makeSpoke(0.05, 0.052, 0.032, rimR - 0.012)
    makeSpoke(PI - 0.05, 0.052, 0.032, rimR - 0.012)
    makeSpoke(-PI / 2, 0.070, 0.044, rimR - 0.012)

    if (prof.theme === 'slr' || prof.theme === 'mustang' || prof.theme === 'aston') {
      for (const s of [-0.090, 0.090]) {
        add(new T.BoxGeometry(0.036, 0.028, 0.012), prof.theme === 'mustang' ? darkMetal : aluMat, s, 0.005, 0.016, 0, 0, 0, wheelSpin)
      }
    }

    const hubR = prof.theme === 'race_m3' ? 0.048 : 0.068
    const hub = add(new T.SphereGeometry(hubR, 30, 20), prof.theme === 'race_m3' ? darkMetal : leatherMat, 0, 0, 0.002, 0, 0, 0, wheelSpin)
    hub.scale.set(1.0, prof.theme === 'race_m3' ? 1.0 : 0.94, 0.44)
    if (prof.theme === 'aston') {
      add(new T.TorusGeometry(hubR * 0.86, 0.0050, 12, 36), chromeMat, 0, 0, 0.026, 0, 0, 0, wheelSpin)
    }
    const embSize = prof.theme === 'race_m3' ? 0.052 : 0.064
    const embPlane = new T.Mesh(new T.CircleGeometry(embSize * 0.52, 28), new T.MeshBasicMaterial({ map: makeEmblemTex(T, spec.id), transparent: true }))
    embPlane.position.set(0, 0, 0.034); embPlane.layers.enable(1); wheelSpin.add(embPlane)

    // ===== 5B. DRIVER HANDS (GRIPPING 9 & 3 ON WHEEL!), ARTICULATED ARMS, WATCH, BODY & LEGS =====
    // Dynamically re-skinned by Street.styles (GTA 6 / Cyberpunk chrome arm / Spider-Man / CJ / MW / U2)
    const isRaceCar = prof.theme === 'race_m3' || prof.theme === 'sport'
    const skinMat = new T.MeshStandardMaterial({ color: 0xc58d68, roughness: 0.62, metalness: 0.02, envMap: env, envMapIntensity: 0.45 })
    const handMat = new T.MeshStandardMaterial({ color: isRaceCar ? 0x16181e : 0xc58d68, roughness: 0.56, metalness: 0.06, envMap: env, envMapIntensity: 0.52 })
    const sleeveMat = new T.MeshStandardMaterial({ color: 0x262f3a, roughness: 0.84, metalness: 0.04, envMap: env, envMapIntensity: 0.35 })
    const leftForeMat = new T.MeshStandardMaterial({ color: isRaceCar ? 0x262f3a : 0xc58d68, roughness: 0.64, metalness: 0.04, envMap: env, envMapIntensity: 0.45 })
    const rightForeMat = new T.MeshStandardMaterial({ color: isRaceCar ? 0x262f3a : 0xc58d68, roughness: 0.64, metalness: 0.04, envMap: env, envMapIntensity: 0.55 })
    const cuffMat = new T.MeshStandardMaterial({ color: isRaceCar ? 0xcc2228 : 0xd9d2c5, roughness: 0.68, metalness: 0.12 })
    const jeansMat = new T.MeshStandardMaterial({ color: 0x2b3648, roughness: 0.90, metalness: 0.02 })
    const styleMats = { skin: skinMat, hand: handMat, sleeve: sleeveMat, leftFore: leftForeMat, rightFore: rightForeMat, cuff: cuffMat, jeans: jeansMat }

    // Wrist anchors inside wheelSpin so hands follow wheel rotation 1:1 while forearms stay anchored to shoulders!
    const wristAnchors = []
    for (const side of [-1, 1]) {
      const hg = new T.Group()
      // side = -1 => local -X (driver's LEFT hand, 9 o'clock), +1 => local +X (driver's RIGHT hand, 3 o'clock)
      hg.position.set(side * (rimR - 0.002), -0.008, 0.008)
      // Palm gripping outer rim side
      const palm = add(new T.BoxGeometry(0.032, 0.068, 0.048), handMat, side * 0.011, -0.004, 0.004, 0, 0, -side * 0.14, hg)
      palm.scale.set(0.95, 1.0, 0.92)
      // 4 wrapped curved fingers gripping over the steering wheel rim
      for (let fi = 0; fi < 4; fi++) {
        const fy = 0.024 - fi * 0.0165
        add(new T.CylinderGeometry(0.0072, 0.0066, 0.040, 10), handMat, -side * 0.004, fy, 0.021, 0, 0, PI / 2, hg)
        add(new T.CylinderGeometry(0.0064, 0.0056, 0.030, 8), handMat, -side * 0.022, fy, 0.006, PI / 2, 0, 0, hg)
      }
      // Thumb resting naturally across inner rim spoke
      add(new T.CylinderGeometry(0.0076, 0.0068, 0.034, 10), handMat, -side * 0.008, 0.026, 0.022, 0.45, 0, side * 0.65, hg)
      // Sleek tapered wrist cuff
      add(new T.CylinderGeometry(0.020, 0.022, 0.018, 14), cuffMat, side * 0.015, -0.042, 0.010, 0.15, 0, 0, hg)
      const wristTip = new T.Object3D()
      wristTip.position.set(side * 0.020, -0.046, 0.014)
      hg.add(wristTip)
      wheelSpin.add(hg)
      wristAnchors.push({ side, tip: wristTip })
    }
    root.add(wheelPivot)

    // Dynamic articulated forearms, elbows, upper arms & sport wristwatch in root space
    const roundForeGeo = new T.CylinderGeometry(0.024, 0.030, 1.0, 14)
    const roundUpperGeo = new T.CylinderGeometry(0.035, 0.042, 1.0, 14)
    const makeArmSegment = (geo, mat) => {
      const m = new T.Mesh(geo, mat)
      m.layers.enable(1); m.frustumCulled = false
      root.add(m)
      return m
    }
    const driverArms = wristAnchors.map(({ side, tip }) => {
      const fore = makeArmSegment(roundForeGeo, side === 1 ? rightForeMat : leftForeMat)
      const upper = makeArmSegment(roundUpperGeo, sleeveMat)
      const elbow = add(new T.SphereGeometry(0.033, 14, 12), sleeveMat, 0, 0, 0)
      const cuff = makeArmSegment(new T.CylinderGeometry(0.027, 0.031, 1.0, 14), cuffMat)
      let watch = null
      if (side === -1) {
        watch = new T.Group()
        add(new T.CylinderGeometry(0.021, 0.021, 0.009, 16), chromeMat, 0, 0, 0, 0, 0, 0, watch)
        add(new T.CylinderGeometry(0.017, 0.017, 0.010, 16), darkMetal, 0, 0, 0, 0, 0, 0, watch)
        add(new T.TorusGeometry(0.026, 0.0045, 8, 20), darkMetal, 0, -0.002, 0, PI / 2, 0, 0, watch)
        root.add(watch)
      }
      // Note: inside wheelSpin, side=-1 is world -Z (driver's LEFT).
      const shoulder = new T.Vector3(ex - 0.14, ey - 0.28, ez + side * 0.205)
      return { side, tip, fore, upper, elbow, cuff, watch, shoulder }
    })

    // Visible Driver Lower Torso, Jacket Shoulders, Thighs & Knees (safely below eye height so camera stays unobstructed!)
    const driverBody = new T.Group()
    driverBody.position.set(ex - 0.10, yFloor + 0.14, ez)
    add(new T.BoxGeometry(0.24, 0.28, 0.34), sleeveMat, -0.10, 0.18, 0, 0, 0, -0.18, driverBody)
    for (const s of [-0.175, 0.175]) {
      const sh = add(new T.SphereGeometry(0.068, 16, 12), sleeveMat, -0.06, 0.32, s, 0, 0, 0, driverBody)
      sh.scale.set(1.1, 0.9, 1.0)
    }
    // Thighs & calves reaching comfortably down toward the pedals
    for (const s of [-0.095, 0.095]) {
      barBetween([-0.02, 0.10, s], [0.34, 0.075, s * 1.12], 0.076, 0.060, jeansMat, 14, driverBody)
      barBetween([0.34, 0.075, s * 1.12], [0.58, -0.12, s * 1.18], 0.056, 0.044, jeansMat, 12, driverBody)
      add(new T.SphereGeometry(0.060, 12, 10), jeansMat, 0.34, 0.075, s * 1.12, 0, 0, 0, driverBody)
    }
    root.add(driverBody)

    // ===== 5C. ALIVE LYING RIGGED DOBERMAN CO-PILOT (real SkinnedMesh GLB lying naturally on passenger cushion) =====
    const dobeGroup = new T.Group()
    dobeGroup.name = 'dobeCoPilot'
    // Seated flush on passenger bucket cushion (ex - 0.16, yFloor + 0.194, z = 0.43) clear of rollcage strut
    dobeGroup.position.set(ex - 0.16, yFloor + 0.194, 0.43)
    dobeGroup.rotation.y = 0
    const dobeChest = new T.Group()
    const dobeHead = new T.Group()
    dobeGroup.add(dobeChest)
    dobeChest.add(dobeHead)
    let dobeRig = null

    function getShortFurBumpTex() {
      if (texCache.__dobeFurBump) return texCache.__dobeFurBump
      const S = 512
      const cv = document.createElement('canvas')
      cv.width = cv.height = S
      const g = cv.getContext('2d')
      g.fillStyle = '#808080'; g.fillRect(0, 0, S, S)
      // Ultra-short sleek Doberman micro-hairs laid uniformly along coat direction
      for (let i = 0; i < 24000; i++) {
        const x = Math.random() * S, y = Math.random() * S
        const len = 3.2 + Math.random() * 5.2
        const v = 96 + Math.floor(Math.random() * 68)
        g.strokeStyle = `rgba(${v},${v},${v},0.48)`
        g.lineWidth = 0.85
        g.beginPath()
        g.moveTo(x, y)
        g.lineTo(x + (Math.random() - 0.5) * 1.4, y + len)
        g.stroke()
      }
      const tx = new T.CanvasTexture(cv)
      tx.wrapS = tx.wrapT = T.RepeatWrapping
      tx.repeat.set(4, 4)
      tx.anisotropy = 8
      return (texCache.__dobeFurBump = tx)
    }

    function getCollarLeatherTex() {
      if (texCache.__dobeCollarTex2) return texCache.__dobeCollarTex2
      const cv = document.createElement('canvas')
      cv.width = 512; cv.height = 128
      const g = cv.getContext('2d')
      // Rich dark saddle-oxblood leather strap with fine natural pebbled grain
      g.fillStyle = '#331214'; g.fillRect(0, 0, 512, 128)
      for (let i = 0; i < 4200; i++) {
        const d = (Math.random() - 0.5) * 14
        g.fillStyle = `rgb(${clamp(51 + d, 0, 255) | 0},${clamp(18 + d * 0.4, 0, 255) | 0},${clamp(20 + d * 0.4, 0, 255) | 0})`
        g.fillRect(Math.random() * 512, Math.random() * 128, 2.2, 2.2)
      }
      // Subtle antique-gold edge saddle stitching
      g.fillStyle = '#b99352'
      for (let x = 6; x < 512; x += 22) {
        g.fillRect(x, 14, 11, 5)
        g.fillRect(x, 109, 11, 5)
      }
      const tx = new T.CanvasTexture(cv)
      tx.colorSpace = T.SRGBColorSpace
      tx.wrapS = T.RepeatWrapping; tx.wrapT = T.ClampToEdgeWrapping
      tx.repeat.set(4, 1); tx.anisotropy = 8
      return (texCache.__dobeCollarTex2 = tx)
    }

    function getIdTagTex() {
      if (texCache.__dobeTagTex2) return texCache.__dobeTagTex2
      const cv = document.createElement('canvas')
      cv.width = cv.height = 128
      const g = cv.getContext('2d')
      const gr = g.createRadialGradient(54, 48, 8, 64, 64, 62)
      gr.addColorStop(0, '#fae08a'); gr.addColorStop(1, '#aa7620')
      g.fillStyle = gr; g.fillRect(0, 0, 128, 128)
      g.strokeStyle = '#5c3d0c'; g.lineWidth = 6
      g.beginPath(); g.arc(64, 64, 54, 0, PI * 2); g.stroke()
      g.fillStyle = '#2d1a04'; g.font = '900 34px Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'
      g.fillText('REX', 64, 58)
      g.font = '700 13px Arial, sans-serif'
      g.fillText('MINSK', 64, 86)
      const tx = new T.CanvasTexture(cv)
      tx.colorSpace = T.SRGBColorSpace
      tx.anisotropy = 4
      return (texCache.__dobeTagTex2 = tx)
    }

    function cloneSkinnedDobe(src) {
      const clone = src.clone(true)
      const byName = new Map()
      clone.traverse((o) => { if (o.isBone && o.name) byName.set(o.name, o) })
      clone.traverse((o) => {
        if (o.isSkinnedMesh && o.skeleton) {
          const newBones = o.skeleton.bones.map((b) => byName.get(b.name) || b)
          const invs = o.skeleton.boneInverses.map((m) => m.clone())
          o.bind(new T.Skeleton(newBones, invs), o.bindMatrix.clone())
        }
      })
      return clone
    }

    function mountRealDoberman(gltf) {
      const model = cloneSkinnedDobe(gltf.scene)
      const furBump = getShortFurBumpTex()
      const bones = {}
      let eyeMesh = null
      model.traverse((o) => {
        if (o.isBone && o.name) bones[o.name] = o
        if (!o.isMesh) return
        o.frustumCulled = false
        o.layers.enable(1)
        const mn = (o.material?.name || '').toLowerCase()
        if (mn.includes('eye')) {
          eyeMesh = o
          o.material = new T.MeshPhysicalMaterial({
            color: 0x3b1b0a,
            emissive: new T.Color(0x1f0d04),
            emissiveIntensity: 0.42,
            roughness: 0.02,
            metalness: 0.16,
            clearcoat: 1.0,
            clearcoatRoughness: 0.015,
            envMap: env,
            envMapIntensity: 3.4,
            transparent: true,
            opacity: 0.92,
            depthWrite: false,
          })
        } else {
          const orig = o.material || {}
          if (orig.map) orig.map.anisotropy = 8
          o.material = new T.MeshPhysicalMaterial({
            color: 0xffffff,
            map: orig.map || null,
            normalMap: orig.normalMap || null,
            normalScale: new T.Vector2(0.45, 0.45),
            bumpMap: furBump,
            bumpScale: 0.0042,
            roughness: 0.62,
            metalness: 0.02,
            sheen: 0.85,
            sheenRoughness: 0.42,
            sheenColor: new T.Color(0x5c3820),
            clearcoat: 0.06,
            clearcoatRoughness: 0.65,
            envMap: env,
            envMapIntensity: 0.72,
          })
        }
      })

      // Scale & orient lying Doberman (+Z nose -> +X car forward angled ~17 deg toward driver -Z!)
      const align = new T.Group()
      align.add(model)
      align.scale.setScalar(0.60)
      align.rotation.y = Math.PI / 2 + 0.30
      align.position.set(-0.02, 0.0, 0.0)
      dobeHead.add(align)

      const collarMat = new T.MeshPhysicalMaterial({
        color: 0xffffff,
        map: getCollarLeatherTex(),
        roughness: 0.50,
        metalness: 0.06,
        clearcoat: 0.14,
        clearcoatRoughness: 0.58,
        envMap: env,
        envMapIntensity: 0.72,
      })
      const steelMat = new T.MeshStandardMaterial({ color: 0xd8e0ea, roughness: 0.16, metalness: 0.94, envMap: env, envMapIntensity: 1.9 })

      // Mount leather collar directly to the neck bone so it moves smoothly with head turns & breaths!
      const rx = 0.062, rz = 0.072
      const collarGroup = new T.Group()
      if (bones.neck) {
        collarGroup.position.set(0, 0.04, 0.015)
        collarGroup.rotation.x = 0.48
        bones.neck.add(collarGroup)
      } else {
        collarGroup.position.set(0.18, 0.36, -0.04)
        collarGroup.rotation.y = Math.PI / 2 + 0.38
        collarGroup.rotation.z = 0.48
        dobeHead.add(collarGroup)
      }
      const bandGeo = new T.CylinderGeometry(1.0, 1.03, 0.022, 32, 1, true)
      const band = new T.Mesh(bandGeo, collarMat)
      band.scale.set(rx, 1.0, rz)
      band.material.side = T.DoubleSide
      band.layers.enable(1); collarGroup.add(band)
      for (const dy of [-0.011, 0.011]) {
        const rim = new T.Mesh(new T.TorusGeometry(1.01, 0.026, 8, 32), collarMat)
        rim.rotation.x = PI / 2; rim.position.y = dy; rim.scale.set(rx, rz, 0.055)
        rim.layers.enable(1); collarGroup.add(rim)
      }
      // Front buckle & brass ID tag ("REX") facing forward (+Z along neck)
      const buckle = new T.Mesh(new T.BoxGeometry(0.020, 0.022, 0.006), steelMat)
      buckle.position.set(0, 0, rz + 0.003); buckle.layers.enable(1); collarGroup.add(buckle)
      const dring = new T.Mesh(new T.TorusGeometry(0.0075, 0.0018, 8, 16), steelMat)
      dring.position.set(0, -0.011, rz + 0.008); dring.layers.enable(1); collarGroup.add(dring)
      const tag = new T.Mesh(new T.CircleGeometry(0.0125, 22), new T.MeshStandardMaterial({ color: 0xffffff, map: getIdTagTex(), roughness: 0.22, metalness: 0.85, side: T.DoubleSide, envMap: env, envMapIntensity: 1.6 }))
      tag.position.set(0, -0.026, rz + 0.011); tag.layers.enable(1); collarGroup.add(tag)

      // Subtle upper fur eyelids parented to head bone for realistic organic blinking
      const lidMat = new T.MeshStandardMaterial({ color: 0x161210, roughness: 0.78 })
      const lidGeo = new T.SphereGeometry(0.015, 10, 8, 0, PI * 2, 0, PI * 0.55)
      const lids = []
      if (bones.head) {
        for (const sx of [-0.032, 0.032]) {
          const lid = new T.Mesh(lidGeo, lidMat)
          lid.position.set(sx, 0.030, 0.056)
          lid.scale.set(1.0, 0.08, 1.0)
          lid.layers.enable(1)
          bones.head.add(lid)
          lids.push(lid)
        }
      }

      const rest = {}
      for (const k of Object.keys(bones)) rest[k] = bones[k].rotation.clone()
      dobeRig = { bones, rest, lids, eyeMesh }
      if (car.richCockpit) car.richCockpit.dobeRig = dobeRig
    }

    if (Street._dobeLyingGLB) {
      mountRealDoberman(Street._dobeLyingGLB)
    } else {
      Street._dobeLyingGLBP ||= (window.__g?.loadGLB ? window.__g.loadGLB('models/dogs/doberman_lying.glb') : Promise.reject(new Error('no loader')))
      Street._dobeLyingGLBP.then((gltf) => {
        Street._dobeLyingGLB = gltf
        mountRealDoberman(gltf)
      }).catch((err) => console.warn('Lying Doberman GLB failed:', err))
    }
    root.add(dobeGroup)

    // Helper for 3rd-person cabin interior preview (when doors open!)
    Street.attachSeatDoberman ||= (targetGrp, xPos, yPos, zPos) => {
      if (!targetGrp || targetGrp.userData._hasDobe) return
      targetGrp.userData._hasDobe = true
      const apply = (gltf) => {
        const m = cloneSkinnedDobe(gltf.scene)
        m.traverse((o) => {
          if (o.isMesh) {
            o.frustumCulled = false
            const mn = (o.material?.name || '').toLowerCase()
            o.material = mn.includes('eye')
              ? new T.MeshStandardMaterial({ color: 0x2a1408, roughness: 0.08 })
              : new T.MeshStandardMaterial({ color: 0xffffff, map: o.material?.map || null, roughness: 0.72, metalness: 0.02 })
          }
        })
        m.scale.setScalar(0.60)
        m.rotation.y = Math.PI / 2 + 0.34
        m.position.set(xPos, yPos, zPos)
        targetGrp.add(m)
      }
      if (Street._dobeLyingGLB) apply(Street._dobeLyingGLB)
      else (Street._dobeLyingGLBP ||= window.__g?.loadGLB?.('models/dogs/doberman_lying.glb'))?.then?.(apply)?.catch?.(() => {})
    }

    // ===== 6. SEALED A-PILLARS, ROOF HEADER, ROLL CAGE, FULL DOOR CARDS, MIRRORS, WIPERS & HOOD =====
    barBetween([ex + 0.22, roofY + 0.012, -0.64], [ex + 0.22, roofY + 0.012, 0.64], 0.036, 0.036, leatherMat, 16)
    add(new T.BoxGeometry(0.18, 0.035, 1.32), leatherMat, ex + 0.14, roofY + 0.025, 0)

    for (const s of [-1, 1]) {
      const pBot = [cowlX, yTop + 0.01, s * 0.74]
      const pTop = [ex + 0.22, roofY + 0.01, s * 0.58]
      barBetween(pBot, pTop, 0.038, 0.032, leatherMat, 14)

      // Full SEALED inner door panel extending seamlessly from lower sill up to window beltline & back to B-pillar!
      const doorMat = prof.theme === 'race_m3' ? bareRaceAlu : prof.theme === 'slr' ? accentLeatherMat : leatherMat
      add(new T.BoxGeometry(1.52, 0.50, 0.09), doorMat, ex - 0.06, yFloor + 0.29, s * 0.77)
      // Sculpted padded armrest + window switch pod + speaker grille + chrome handle!
      add(new T.BoxGeometry(0.72, 0.055, 0.085), leatherMat, ex + 0.04, yTop - 0.22, s * 0.70)
      add(new T.BoxGeometry(0.16, 0.028, 0.05), darkMetal, ex + 0.16, yTop - 0.19, s * 0.69)
      add(new T.CylinderGeometry(0.082, 0.082, 0.018, 22), darkMetal, ex + 0.28, yTop - 0.34, s * 0.72, PI / 2, 0, 0)
      add(new T.TorusGeometry(0.082, 0.005, 8, 24), prof.theme === 'race_m3' ? darkMetal : aluMat, ex + 0.28, yTop - 0.34, s * 0.71, 0, 0, 0)
      add(new T.BoxGeometry(0.095, 0.022, 0.028), chromeMat, ex + 0.24, yTop - 0.12, s * 0.71)

      // Exterior painted aerodynamic wing mirror
      const mGroup = new T.Group()
      mGroup.position.set(dx + 0.18, yTop + 0.038, s * 0.855)
      const cap = add(new T.SphereGeometry(0.068, 22, 16), hoodPaintMat, 0.012, 0, 0, 0, s * 0.22, 0, mGroup)
      cap.scale.set(0.72, 0.52, 1.18)
      add(new T.BoxGeometry(0.018, 0.062, 0.128), darkMetal, -0.024, 0, 0, 0, s * 0.22, 0, mGroup)
      add(new T.PlaneGeometry(0.112, 0.048), mirrorGlass, -0.036, 0, 0, 0, -PI / 2 + s * 0.22, 0, mGroup)
      root.add(mGroup)
    }

    if (prof.rollCage) {
      const cageMat = aluMat
      for (const s of [-1, 1]) {
        barBetween([cowlX - 0.06, yTop - 0.02, s * 0.64], [ex + 0.22, roofY - 0.025, s * 0.54], 0.022, 0.022, cageMat, 14)
        barBetween([dx - 0.36, yTop - 0.48, s * 0.64], [ex + 0.02, roofY - 0.025, s * 0.56], 0.022, 0.022, cageMat, 14)
        barBetween([dx - 0.36, yTop - 0.46, s * 0.65], [cowlX - 0.08, yTop - 0.06, s * 0.65], 0.019, 0.019, cageMat, 12)
        barBetween([dx - 0.36, yTop - 0.06, s * 0.65], [cowlX - 0.08, yTop - 0.46, s * 0.65], 0.019, 0.019, cageMat, 12)
      }
      barBetween([ex + 0.22, roofY - 0.025, -0.54], [ex + 0.22, roofY - 0.025, 0.54], 0.022, 0.022, cageMat, 14)
    }

    // Sleek Rounded Auto-Dimming Rearview Mirror housing with REAL LIVE WORKING REAR CAMERA FEED!
    const matteMirrorBody = new T.MeshStandardMaterial({ color: 0x0f1216, roughness: 0.78, metalness: 0.08 })
    barBetween([ex + 0.22, roofY + 0.005, 0.02], [ex + 0.25, roofY - 0.072, 0.02], 0.006, 0.006, matteMirrorBody, 10)
    const mirCap = add(new T.BoxGeometry(0.022, 0.056, 0.206), matteMirrorBody, ex + 0.25, roofY - 0.088, 0.02)
    mirCap.scale.set(1, 0.94, 1)
    // Horizontally mirrored PlaneGeometry UVs so right-behind appears on right side of mirror!
    const mirGeo = new T.PlaneGeometry(0.190, 0.045)
    const mUv = mirGeo.attributes.uv
    for (let ui = 0; ui < mUv.count; ui++) mUv.setX(ui, 1 - mUv.getX(ui))
    const mirGlassMesh = add(mirGeo, liveMirrorMat, ex + 0.237, roofY - 0.088, 0.02, 0, -PI / 2, 0)
    // Tiny green auto-dim power LED on mirror bezel bottom edge
    add(new T.SphereGeometry(0.0024, 8, 8), new T.MeshBasicMaterial({ color: 0x22e858 }), ex + 0.236, roofY - 0.112, 0.08)
    void mirGlassMesh

    for (const wz of [-0.26, 0.24]) add(new T.BoxGeometry(0.014, 0.012, 0.46), darkMetal, cowlX + 0.04, yTop + 0.006, wz, 0, -0.14, 0)

    // Visible Painted Exterior Hood
    const hoodGroup = new T.Group()
    add(new T.BoxGeometry(1.22, 0.044, 1.38), hoodPaintMat, cowlX + 0.62, yTop - 0.042, 0, 0, 0, -0.05, hoodGroup)
    if (spec.id === 'e46') {
      const blueMat = new T.MeshStandardMaterial({ color: 0x1e4ea8, roughness: 0.14, metalness: 0.42, envMap: env })
      add(new T.BoxGeometry(1.18, 0.047, 0.44), blueMat, cowlX + 0.62, yTop - 0.038, 0, 0, 0, -0.05, hoodGroup)
      for (const s of [-0.39, 0.39]) for (let i = 0; i < 4; i++) {
        add(new T.BoxGeometry(0.06, 0.014, 0.20), darkMetal, cowlX + 0.38 + i * 0.11, yTop - 0.012 - i * 0.006, s, 0, 0, -0.05, hoodGroup)
      }
    }
    root.add(hoodGroup)

    // Balanced Natural Interior Illumination (behind seats — zero mirror/aluminum hotspot glare!)
    const skyFill = new T.PointLight(0xfff6e8, 0.58, 4.2, 1.4)
    skyFill.position.set(ex - 0.28, ey + 0.22, 0.06)
    root.add(skyFill)
    const footFill = new T.PointLight(0xdce8f8, 0.28, 3.2, 1.6)
    footFill.position.set(ex - 0.22, yFloor + 0.38, -0.06)
    root.add(footFill)

    root.visible = false
    car.body.add(root)

    car.richCockpit = {
      group: root, prof, wheelPivot, wheelSpin, shifterGroup, hoodPaintMat, hoodGroup, skyFill, footFill, liveMirrorMat,
      driverArms, styleMats, dobeChest, dobeHead, dobeRig,
      clusterCv, clusterCtx: clusterCv.getContext('2d'), clusterTex,
      faceCv, faceCtx: faceCv.getContext('2d'), faceTex,
      auxCv, auxCtx, auxTex, timer: 0, mirrorFrame: 0,
    }
    Street.styles?.applyDriverSkin?.(car)
    paintConsoleFaceplate(car.richCockpit.faceCtx, prof, window.__g?.P)
    car.richCockpit.faceTex.needsUpdate = true
    paintCluster(car.richCockpit, window.__g?.P || { sp: spec, v: 0, rpm: 0.16, gear: 1 })
    paintAuxPods(car.richCockpit, window.__g?.P || { sp: spec, v: 0, rpm: 0.16, gear: 1 })
    return car.richCockpit
  }

  Street.updateCockpit = (car, p, dt) => {
    const api = window.__g
    if (!car || !api) return
    const show = api.S.mode === 'play' && api.S.view === 1 && !Street.onFoot?.active
    if (!show) { if (car.richCockpit) car.richCockpit.group.visible = false; return }
    if (!car.richCockpit) Street.buildCockpit(car)
    const ck = car.richCockpit
    if (!ck) return
    if (car.ck?.g) car.ck.g.visible = false
    ck.group.visible = true

    // Correct steering direction: wheelPivot faces -X (toward driver), so +rotZ turns top of wheel LEFT.
    // p.st < 0 means pressing LEFT (KeyA); negating makes wheel match steering input 1:1!
    ck.wheelSpin.rotation.z += (-(p.st || 0) * 2.55 - ck.wheelSpin.rotation.z) * Math.min(1, dt * 16)

    // Update articulated driver arms, elbows, cuffs & wristwatch to follow the spinning wheel seamlessly!
    if (ck.driverArms && ck.group) {
      const T = api.THREE
      const upY = new T.Vector3(0, 1, 0)
      const rootInv = new T.Matrix4()
      const wPos = new T.Vector3()
      const elbowPos = new T.Vector3()
      const segDir = new T.Vector3()
      ck.group.updateMatrixWorld(true)
      rootInv.copy(ck.group.matrixWorld).invert()
      const placeSeg = (mesh, pA, pB) => {
        segDir.subVectors(pB, pA)
        const len = Math.max(0.001, segDir.length())
        mesh.position.copy(pA).add(pB).multiplyScalar(0.5)
        mesh.scale.set(1, len, 1)
        mesh.quaternion.setFromUnitVectors(upY, segDir.divideScalar(len))
      }
      for (const arm of ck.driverArms) {
        arm.tip.getWorldPosition(wPos).applyMatrix4(rootInv)
        // Natural anatomical elbow bend out & down from shoulder-to-wrist midpoint
        elbowPos.copy(arm.shoulder).lerp(wPos, 0.48)
        elbowPos.y -= 0.085
        elbowPos.z += arm.side * 0.075
        elbowPos.x -= 0.015
        arm.elbow.position.copy(elbowPos)
        placeSeg(arm.upper, arm.shoulder, elbowPos)
        placeSeg(arm.fore, elbowPos, wPos)
        const cuffStart = elbowPos.clone().lerp(wPos, 0.84)
        placeSeg(arm.cuff, cuffStart, wPos)
        if (arm.watch) {
          const wp = elbowPos.clone().lerp(wPos, 0.80)
          arm.watch.position.copy(wp)
          arm.watch.quaternion.copy(arm.fore.quaternion)
        }
      }
    }

    // Alive skeletal Doberman co-pilot: organic breathing, curious looks at driver & turns, ear twitches, tail wag, and natural blinking!
    if (ck.dobeChest && ck.dobeHead) {
      const t = api.U?.uTime?.value ?? performance.now() * 0.001
      const spd = Math.abs(p.v || 0)
      const stVal = p.st || 0
      const breathPhase = Math.sin(t * 2.1)
      const rig = ck.dobeRig
      if (rig?.bones) {
        const b = rig.bones, rs = rig.rest, k = Math.min(1, dt * 6)
        // Ribcage inhale/exhale
        if (b.chest) {
          const bs = 1 + breathPhase * 0.022
          b.chest.scale.set(bs, 1 + breathPhase * 0.018, 1)
        }
        // Curious gaze: turns occasionally toward driver (+Y left in dog +Z coords) or anticipates steering corner!
        const glanceDriver = Math.max(0, Math.sin(t * 0.31)) > 0.72 ? 0.38 : 0.0
        const targetYaw = stVal * 0.42 + glanceDriver + Math.sin(t * 0.63) * 0.10
        const targetPitch = breathPhase * 0.025 + Math.sin(t * 0.47) * 0.045 - Math.min(0.06, spd * 0.0014)
        const targetTilt = -stVal * 0.14 + (glanceDriver > 0 ? 0.08 : 0) + Math.sin(t * 0.41) * 0.035
        if (b.neck) {
          b.neck.rotation.y += ((rs.neck.y + targetYaw * 0.45) - b.neck.rotation.y) * k
          b.neck.rotation.x += ((rs.neck.x + targetPitch * 0.55) - b.neck.rotation.x) * k
        }
        if (b.head) {
          b.head.rotation.y += ((rs.head.y + targetYaw * 0.55) - b.head.rotation.y) * k
          b.head.rotation.x += ((rs.head.x + targetPitch * 0.45) - b.head.rotation.x) * k
          b.head.rotation.z += ((rs.head.z + targetTilt) - b.head.rotation.z) * k
        }
        // Perky staggered ear radar twitches (react to engine revs & road bumps!)
        const flickL = Math.pow(Math.max(0, Math.sin(t * 1.9 + 0.4)), 14) * 0.22 + Math.sin(t * 3.1) * 0.025
        const flickR = Math.pow(Math.max(0, Math.sin(t * 2.3 + 2.1)), 16) * 0.24 - Math.sin(t * 2.7) * 0.025
        if (b.ear_l) b.ear_l.rotation.z = rs.ear_l.z + flickL
        if (b.ear_r) b.ear_r.rotation.z = rs.ear_r.z - flickR
        // Happy relaxed tail wag on seat
        if (b.tail) {
          const wagFreq = 5.2 + Math.min(4.0, (p.rpm || 0) * 3.5)
          b.tail.rotation.y = rs.tail.y + Math.sin(t * wagFreq) * 0.26
          b.tail.rotation.x = rs.tail.x + Math.sin(t * wagFreq * 0.5) * 0.08
        }
        // Subtle gentle pant jaw bounce on warm revs or periodic idle breath
        if (b.jaw) {
          const pantAmt = Math.max(0, Math.sin(t * 0.22) - 0.65) * 2.8
          b.jaw.rotation.x = rs.jaw.x + pantAmt * (0.04 + Math.abs(Math.sin(t * 7.5)) * 0.045)
        }
        // Natural quick eyelid blink every ~4.2 seconds
        if (rig.lids?.length) {
          const bc = t % 4.3
          const closing = bc > 4.14 ? Math.sin(((bc - 4.14) / 0.16) * PI) : 0
          const lidY = 0.06 + closing * 0.96
          for (const lid of rig.lids) lid.scale.y = lidY
        }
      } else {
        const breath = 1 + breathPhase * 0.014
        ck.dobeChest.scale.set(1, 1 + (breath - 1) * 0.45, breath)
        ck.dobeHead.rotation.y += (-(stVal) * 0.28 + Math.sin(t * 0.55) * 0.055 - ck.dobeHead.rotation.y) * Math.min(1, dt * 5)
      }
    }
    const gNum = typeof p.gear === 'number' ? p.gear : 0
    const sx = gNum === 0 ? -0.14 : gNum % 2 ? 0.10 : -0.10
    const sz = ck.prof.shifterStyle === 'race_seq' ? 0 : gNum === 0 ? -0.09 : (Math.floor((gNum - 1) / 2) - 1) * 0.09
    ck.shifterGroup.rotation.z += (sx - ck.shifterGroup.rotation.z) * Math.min(1, dt * 12)
    ck.shifterGroup.rotation.x += (sz - ck.shifterGroup.rotation.x) * Math.min(1, dt * 12)

    const night = api.U?.uNight?.value ?? 0, sun = api.U?.uSun?.value ?? 0
    ck.skyFill.intensity = 0.36 + (1 - night) * 0.55 + sun * 0.16
    ck.skyFill.color.setHex(night > 0.6 ? 0xc2d6ee : sun > 0.5 ? 0xfff4e0 : 0xffe4c2)
    ck.footFill.intensity = 0.20 + (1 - night) * 0.26
    if (ck.group.userData.ambientLed) {
      ck.group.userData.ambientLed.opacity = night * 0.72 + (api.U?.uNeon?.value ?? 0) * 0.28
    }

    const paintHex = car.sp.id === 'e46' && car.sp.setup?.vinyl === 3 ? 0xe8edf4 : (car.sp.color || 0x222834)
    ck.hoodPaintMat.color.setHex(paintHex)
    ck.hoodGroup.visible = !Street.carState?.hood

    ck.timer += dt
    if (ck.timer >= 0.05) {
      ck.timer = 0
      paintCluster(ck, p)
      paintAuxPods(ck, p)
      ck._fc = ((ck._fc || 0) + 1) % 6
      if (ck._fc === 0) { paintConsoleFaceplate(ck.faceCtx, ck.prof, p); ck.faceTex.needsUpdate = true }
    }

    // LIVE WORKING REARVIEW MIRROR RENDER PASS (thermal-adaptive cadence via perf.js!)
    const renderer = api.renderer, scene = api.scene
    const mEvery = Street.perf?.getMirrorEvery ? Street.perf.getMirrorEvery() : 2
    if (renderer && scene && Street._mirrorRT && Street._mirrorCam && ((ck.mirrorFrame = (ck.mirrorFrame + 1) % mEvery) === 0)) {
      const mCam = Street._mirrorCam
      const ca = Math.cos(p.a || 0), sa = Math.sin(p.a || 0)
      const camH = (p.y || 0) + Math.max(1.30, (car.sp?.h || 1.32) + 0.08)
      mCam.position.set((p.x || 0) - ca * 1.75, camH, (p.z || 0) - sa * 1.75)
      mCam.lookAt((p.x || 0) - ca * 55, camH - 0.16, (p.z || 0) - sa * 55)
      mCam.layers.set(0)
      mCam.layers.enable(1)
      mCam.updateMatrixWorld()
      // Subtle green auto-dimming mirror glass tint at night!
      if (ck.liveMirrorMat) ck.liveMirrorMat.color.setHex(night > 0.55 ? 0xb8d4cc : 0xf4f8fc)
      const prevRT = renderer.getRenderTarget()
      const prevAutoClear = renderer.autoClear
      const prevTM = renderer.toneMapping
      const wasCarRoot = car.model?.root?.visible
      ck.group.visible = false
      if (car.model?.root) car.model.root.visible = false
      try {
        renderer.autoClear = true
        renderer.toneMapping = api.THREE.ACESFilmicToneMapping ?? prevTM
        renderer.setRenderTarget(Street._mirrorRT)
        renderer.setClearColor(night > 0.55 ? 0x0b1424 : 0x8bb6dc, 1)
        renderer.clear(true, true, false)
        renderer.render(scene, mCam)
      } finally {
        renderer.toneMapping = prevTM
        renderer.setRenderTarget(prevRT)
        renderer.autoClear = prevAutoClear
        ck.group.visible = true
        if (car.model?.root) car.model.root.visible = wasCarRoot
      }
    }
  }
})()
