// Photorealistic Per-Car 3D Interior / Cockpit Engine (All 19 Blacklist & Underground Cars)
// Precision frustum-aligned cabin geometry (zero gauge occlusion, zero zebra-stitch artifacts, exact barBetween A-pillars & ALMS roll cage).
// Bespoke brand interiors matching every detail of all 5 reference cars:
// - e46 (BMW M3 GTR): Welded tubular silver roll cage + door X-bars, bare aluminum tunnel/bulkhead + braided looms + AN fittings,
//   green-backlit BMW Motorsport LCD + 7 shift LEDs, carbon toggle switch box (6 chrome toggles + red flip guard + red E button),
//   tall billet sequential shifter, suede wheel w/ yellow 12-o'clock band & BMW roundel, silver/blue louvered race hood.
// - viper (Dodge Viper SRT-10): Fine charcoal leather dash + VIPER badge, cream-white dials (VIPER tach + speedo w/ amber odometer + temp)
//   + 4 vertical stacked center white gauges (PSI/°F/V/FUEL), twin round chrome vents, radio/3-knob HVAC, 6-bolt chrome ring + metal shift ball,
//   leather handbrake, Viper fangs wheel.
// - db9 (Aston Martin DB9): Fine dark leather dash + DB9 badge, glossy burled walnut waterfall console, twin rectangular chrome vents,
//   5 round P·R·RED START·N·D buttons, FM1 98.7 radio, central analog clock + chrome climate dials, silver-ring dials w/ DB9 OLED, Aston wings wheel.
// - mustang / jewels (Ford Mustang GT S197): Full-width brushed aluminum dash fascia w/ MUSTANG GT badge, 4 circular chrome vents,
//   aqua-teal backlit retro twin pods + GT emblem, Shaker 500 stereo + 3-knob climate, aluminum 3-spoke Mustang pony tribar wheel.
// - slr (Mercedes-Benz SLR McLaren): Crimson stitched leather lower dash/bolsters + sculpted brushed silver aluminum waterfall w/ SLR badge,
//   twin arched top gauge domes above twin large round chrome vents, dual digital climate dials (22° AUTO), silver selector + flip-up red ENGINE START cap,
//   twin 340 km/h chrome dials, Mercedes 3-pointed star wheel w/ button pods.
;(() => {
  const clamp = (v, l = 0, h = 1) => Math.min(h, Math.max(l, v))
  const PI = Math.PI

  // ===== PROCEDURAL PHOTOREALISTIC PBR TEXTURE LIBRARY (ZERO REPEATING ZEBRA STITCHING!) =====
  const texCache = {}

  function getLeatherTex(T, key, baseHex, grainAmt = 15, suede = false) {
    const ck = `lth_${key}_${suede ? 's' : 'l'}`
    if (texCache[ck]) return texCache[ck]
    const c = document.createElement('canvas'), b = document.createElement('canvas')
    c.width = c.height = b.width = b.height = 256
    const g = c.getContext('2d'), bg = b.getContext('2d')
    const col = new T.Color(baseHex)
    const r0 = Math.round(col.r * 255), g0 = Math.round(col.g * 255), b0 = Math.round(col.b * 255)
    g.fillStyle = `rgb(${r0},${g0},${b0})`
    g.fillRect(0, 0, 256, 256)
    bg.fillStyle = '#808080'
    bg.fillRect(0, 0, 256, 256)
    const count = suede ? 14000 : 7500
    for (let i = 0; i < count; i++) {
      const x = Math.random() * 256, y = Math.random() * 256
      const rad = suede ? 0.5 + Math.random() * 1.1 : 0.7 + Math.random() * 1.7
      const d = (Math.random() - 0.5) * grainAmt
      g.fillStyle = `rgb(${clamp(r0 + d, 0, 255) | 0},${clamp(g0 + d, 0, 255) | 0},${clamp(b0 + d, 0, 255) | 0})`
      g.beginPath(); g.arc(x, y, rad, 0, PI * 2); g.fill()
      const bv = clamp(128 + d * (suede ? 6.0 : 4.2), 20, 235) | 0
      bg.fillStyle = `rgb(${bv},${bv},${bv})`
      bg.beginPath(); bg.arc(x, y, rad, 0, PI * 2); bg.fill()
    }
    const map = new T.CanvasTexture(c), bump = new T.CanvasTexture(b)
    for (const tx of [map, bump]) {
      tx.wrapS = tx.wrapT = T.RepeatWrapping
      tx.repeat.set(3, 3)
      tx.anisotropy = 4
    }
    return (texCache[ck] = { map, bump })
  }

  function getStitchTex(T, hex = 'rgba(225,220,210,0.68)') {
    const ck = `st_${hex}`
    if (texCache[ck]) return texCache[ck]
    const c = document.createElement('canvas')
    c.width = 256; c.height = 16
    const g = c.getContext('2d')
    g.clearRect(0, 0, 256, 16)
    g.strokeStyle = hex; g.lineWidth = 3; g.setLineDash([12, 10])
    g.beginPath(); g.moveTo(0, 8); g.lineTo(256, 8); g.stroke()
    const tx = new T.CanvasTexture(c)
    tx.wrapS = T.RepeatWrapping; tx.repeat.set(5, 1)
    return (texCache[ck] = tx)
  }

  function getBrushedAluTex(T, tint = '#bfc6cf') {
    const ck = `alu_${tint}`
    if (texCache[ck]) return texCache[ck]
    const c = document.createElement('canvas'), b = document.createElement('canvas')
    c.width = b.width = 512; c.height = b.height = 256
    const g = c.getContext('2d'), bg = b.getContext('2d')
    g.fillStyle = tint; g.fillRect(0, 0, 512, 256)
    bg.fillStyle = '#808080'; bg.fillRect(0, 0, 512, 256)
    for (let y = 0; y < 256; y++) {
      const v = (Math.random() - 0.5) * 28
      g.fillStyle = v > 0 ? `rgba(255,255,255,${v / 145})` : `rgba(0,0,0,${-v / 160})`
      g.fillRect(0, y, 512, 1)
      const bv = clamp(128 + v * 2.5, 50, 210) | 0
      bg.fillStyle = `rgb(${bv},${bv},${bv})`
      bg.fillRect(0, y, 512, 1)
    }
    const sheen = g.createLinearGradient(0, 0, 512, 256)
    sheen.addColorStop(0, 'rgba(255,255,255,0.16)')
    sheen.addColorStop(0.42, 'rgba(0,0,0,0.06)')
    sheen.addColorStop(0.72, 'rgba(255,255,255,0.14)')
    sheen.addColorStop(1, 'rgba(0,0,0,0.07)')
    g.fillStyle = sheen; g.fillRect(0, 0, 512, 256)
    const map = new T.CanvasTexture(c), bump = new T.CanvasTexture(b)
    for (const tx of [map, bump]) {
      tx.wrapS = tx.wrapT = T.RepeatWrapping
      tx.repeat.set(2, 2)
      tx.anisotropy = 4
    }
    return (texCache[ck] = { map, bump })
  }

  function getWalnutTex(T) {
    if (texCache.walnut) return texCache.walnut
    const c = document.createElement('canvas')
    c.width = c.height = 512
    const g = c.getContext('2d')
    const base = g.createLinearGradient(0, 0, 512, 512)
    base.addColorStop(0, '#3e1a07'); base.addColorStop(0.32, '#5c290c')
    base.addColorStop(0.68, '#281004'); base.addColorStop(1, '#4c2008')
    g.fillStyle = base; g.fillRect(0, 0, 512, 512)
    for (let i = 0; i < 75; i++) {
      const cx = Math.random() * 512, cy = Math.random() * 512
      const rx = 20 + Math.random() * 72, ry = 12 + Math.random() * 52
      const gr = g.createRadialGradient(cx, cy, 2, cx, cy, rx)
      gr.addColorStop(0, i % 2 === 0 ? 'rgba(198,112,42,0.44)' : 'rgba(24,9,2,0.58)')
      gr.addColorStop(0.55, i % 2 === 0 ? 'rgba(116,56,18,0.28)' : 'rgba(42,18,6,0.28)')
      gr.addColorStop(1, 'rgba(0,0,0,0)')
      g.save(); g.translate(cx, cy); g.rotate(Math.random() * PI); g.scale(1, ry / rx)
      g.fillStyle = gr; g.beginPath(); g.arc(0, 0, rx, 0, PI * 2); g.fill(); g.restore()
    }
    for (let i = 0; i < 190; i++) {
      g.strokeStyle = i % 3 ? 'rgba(20,7,1,0.18)' : 'rgba(218,136,56,0.15)'
      g.lineWidth = 1 + Math.random() * 2.2
      g.beginPath()
      const x0 = Math.random() * 512
      g.moveTo(x0, 0)
      g.bezierCurveTo(x0 + (Math.random() - 0.5) * 90, 170, x0 + (Math.random() - 0.5) * 90, 340, x0 + (Math.random() - 0.5) * 60, 512)
      g.stroke()
    }
    const map = new T.CanvasTexture(c)
    map.wrapS = map.wrapT = T.RepeatWrapping; map.anisotropy = 4
    return (texCache.walnut = { map })
  }

  function getCarbonTex(T) {
    if (texCache.carbon) return texCache.carbon
    const c = document.createElement('canvas'), b = document.createElement('canvas')
    c.width = c.height = b.width = b.height = 128
    const g = c.getContext('2d'), bg = b.getContext('2d')
    g.fillStyle = '#12151b'; g.fillRect(0, 0, 128, 128)
    bg.fillStyle = '#606060'; bg.fillRect(0, 0, 128, 128)
    for (let y = 0; y < 128; y += 8) {
      for (let x = 0; x < 128; x += 8) {
        const diag = ((x + y) / 8) % 2 === 0
        g.fillStyle = diag ? '#262c36' : '#12161d'
        g.fillRect(x, y, 7, 7)
        g.fillStyle = diag ? 'rgba(255,255,255,0.10)' : 'rgba(255,255,255,0.02)'
        g.fillRect(x, y, 7, 2)
        bg.fillStyle = diag ? '#bababa' : '#4e4e4e'
        bg.fillRect(x, y, 7, 7)
      }
    }
    const map = new T.CanvasTexture(c), bump = new T.CanvasTexture(b)
    for (const tx of [map, bump]) {
      tx.wrapS = tx.wrapT = T.RepeatWrapping; tx.repeat.set(5, 5); tx.anisotropy = 4
    }
    return (texCache.carbon = { map, bump })
  }

  function makeEmblemTex(T, id) {
    const ck = `emb_${id}`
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
      g.strokeStyle = '#e4ebf2'; g.lineWidth = 12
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
    tx.anisotropy = 4
    return (texCache[ck] = tx)
  }

  // ===== PER-CAR BESPOKE INTERIOR ARCHETYPES =====
  const PROFILES = {
    e46: {
      theme: 'race_m3', dashLeather: 0x1b1d22, lowerTrim: 0x9aa2ac, consoleMat: 'carbon',
      rollCage: true, suedeWheel: true, topStripe: 0xf2c81b, badgeText: '', modelText: 'M3 GTR',
      clusterStyle: 'm3_lcd', shifterStyle: 'race_seq', ventStyle: 'none', mirrorColor: 0xe4eaf2,
    },
    viper: {
      theme: 'viper', dashLeather: 0x1c1e23, lowerTrim: 0x181a1f, consoleMat: 'leather',
      topStripe: 0, badgeText: 'VIPER', modelText: 'SRT-10',
      clusterStyle: 'viper_white', shifterStyle: 'chrome_ball', ventStyle: 'round_twin', auxPods: 4, mirrorColor: 0x6ec41e,
    },
    db9: {
      theme: 'aston', dashLeather: 0x1d1e22, lowerTrim: 0x1a1b1f, consoleMat: 'walnut',
      topStripe: 0, badgeText: 'DB9', modelText: 'DB9',
      clusterStyle: 'aston_silver', shifterStyle: 'aston_gate', ventStyle: 'rect_chrome', mirrorColor: 0xe2e6ec,
    },
    mustang: {
      theme: 'mustang', dashLeather: 0x191b1f, lowerTrim: 0x15171c, consoleMat: 'brushed_dash',
      topStripe: 0, badgeText: 'MUSTANG GT', modelText: 'GT',
      clusterStyle: 'mustang_aqua', shifterStyle: 'chrome_ball', ventStyle: 'round_quad', mirrorColor: 0xc22222,
    },
    jewels: {
      theme: 'mustang', dashLeather: 0x191b1f, lowerTrim: 0x15171c, consoleMat: 'brushed_dash',
      topStripe: 0, badgeText: 'MUSTANG GT', modelText: 'GT',
      clusterStyle: 'mustang_aqua', shifterStyle: 'chrome_ball', ventStyle: 'round_quad', mirrorColor: 0xd01e2a,
    },
    slr: {
      theme: 'slr', dashLeather: 0x181a1f, accentLeather: 0x861e24, lowerTrim: 0x761a20, consoleMat: 'slr_alu',
      topStripe: 0, badgeText: 'SRS AIRBAG', modelText: 'SLR',
      clusterStyle: 'slr_twin', shifterStyle: 'slr_auto', ventStyle: 'slr_domed', mirrorColor: 0x16181c,
    },
    gallardo: {
      theme: 'exotic', dashLeather: 0x17181c, lowerTrim: 0x141519, consoleMat: 'carbon',
      topStripe: 0xffa814, badgeText: 'GALLARDO', modelText: 'V10',
      clusterStyle: 'lambo', shifterStyle: 'chrome_ball', ventStyle: 'rect_chrome', topPods: 3,
    },
    p997: {
      theme: 'porsche', dashLeather: 0x1b1c20, lowerTrim: 0x191a1e, consoleMat: 'alu',
      topStripe: 0xffb800, badgeText: '911 CARRERA S', modelText: '911',
      clusterStyle: 'porsche', shifterStyle: 'chrome_ball', ventStyle: 'rect_chrome', chronoPod: true,
    },
    cayman: {
      theme: 'porsche', dashLeather: 0x1b1c20, lowerTrim: 0x191a1e, consoleMat: 'alu',
      topStripe: 0xff8800, badgeText: 'CAYMAN S', modelText: '987',
      clusterStyle: 'porsche', shifterStyle: 'chrome_ball', ventStyle: 'rect_chrome', chronoPod: true,
    },
    r34: {
      theme: 'jdm', dashLeather: 0x181a1f, lowerTrim: 0x15171c, consoleMat: 'carbon',
      topStripe: 0xe62028, badgeText: 'SKYLINE GT-R', modelText: 'RB26',
      clusterStyle: 'nismo_white', shifterStyle: 'chrome_ball', ventStyle: 'rect_chrome', mfdPod: true,
    },
    a80: {
      theme: 'jdm', dashLeather: 0x18191e, lowerTrim: 0x15161a, consoleMat: 'carbon',
      topStripe: 0xff6b00, badgeText: 'SUPRA RZ', modelText: '2JZ',
      clusterStyle: 'supra_center', shifterStyle: 'chrome_ball', ventStyle: 'round_twin',
    },
    z350: {
      theme: 'jdm', dashLeather: 0x1a1c20, lowerTrim: 0x16181c, consoleMat: 'alu',
      topStripe: 0xff6b00, badgeText: '350Z', modelText: 'Z33',
      clusterStyle: 'z350_amber', shifterStyle: 'chrome_ball', ventStyle: 'round_twin', topPods: 3,
    },
    se3p: {
      theme: 'jdm', dashLeather: 0x18191e, accentLeather: 0x6e181e, lowerTrim: 0x16171c, consoleMat: 'piano',
      topStripe: 0xd82028, badgeText: 'RX-8', modelText: 'ROTARY',
      clusterStyle: 'rx8_rotary', shifterStyle: 'chrome_ball', ventStyle: 'round_twin',
    },
  }

  function getProfile(spec) {
    if (PROFILES[spec.id]) return PROFILES[spec.id]
    const isMerc = spec.id === 'c209'
    const isSport = spec.id === 'evo' || spec.id === 'gti' || spec.id === 'corvette'
    return {
      theme: isMerc ? 'aston' : 'sport',
      dashLeather: 0x191b1f, lowerTrim: 0x16181c,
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
      // Exact BMW M3 GTR Carbon Motorsport Switch Panel (`BMW Motorsport ///M3 GTR` + 6 Toggles + E Button!)
      ctx.fillStyle = '#0c0e12'; ctx.fillRect(0, 0, W, H)
      for (let y = 0; y < H; y += 10) {
        for (let x = 0; x < W; x += 10) {
          ctx.fillStyle = ((x + y) / 10) % 2 ? '#181d25' : '#0d1015'
          ctx.fillRect(x, y, 9, 9)
        }
      }
      ctx.strokeStyle = '#3a424d'; ctx.lineWidth = 6; ctx.strokeRect(8, 8, W - 16, H - 16)
      for (const [bx, by] of [[28, 28], [W - 28, 28], [28, H - 28], [W - 28, H - 28], [28, H / 2], [W - 28, H / 2]]) {
        ctx.fillStyle = '#b4bcc8'; ctx.beginPath(); ctx.arc(bx, by, 7, 0, PI * 2); ctx.fill()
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
        ctx.fillStyle = '#d8e0e8'; ctx.fillText(lb, lx, 248)
        ctx.fillStyle = i < 4 || (i === 4 && Street.highBeam) ? '#44ff66' : '#3a4048'
        ctx.beginPath(); ctx.arc(lx, 272, 6, 0, PI * 2); ctx.fill()
      })
      // Red E Fire Suppression Button
      ctx.fillStyle = '#c81c22'; ctx.beginPath(); ctx.arc(224, 466, 36, 0, PI * 2); ctx.fill()
      ctx.strokeStyle = '#dce2ea'; ctx.lineWidth = 4; ctx.stroke()
      ctx.fillStyle = '#fff'; ctx.font = '900 34px Arial, sans-serif'; ctx.fillText('E', 224, 478)
      return
    }

    if (prof.theme === 'aston') {
      // Transparent over glossy 3D burled walnut waterfall!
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
      ctx.strokeStyle = '#5c626c'; ctx.lineWidth = 3; ctx.stroke()
      ctx.fillStyle = '#0e1612'; ctx.fillRect(108, 212, W - 216, 62)
      const rInfo = Street.radio?.getCurrent?.()
      ctx.fillStyle = '#c0d6c4'; ctx.font = '700 24px monospace'; ctx.textAlign = 'center'
      ctx.fillText(rInfo?.playing ? (rInfo.title || 'FM1 98.7').slice(0, 15) : 'FM1   98.7', W / 2, 244)
      for (let i = 0; i < 6; i++) {
        ctx.fillStyle = '#242930'; ctx.fillRect(88 + i * 58, 290, 46, 20)
        ctx.fillStyle = '#bcc4cc'; ctx.font = '700 13px Arial'; ctx.fillText(String(i + 1), 111 + i * 58, 300)
      }
      // Iconic Central Analog Aston Clock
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
      // Mercedes SLR McLaren Sculpted Brushed Silver Waterfall: Hazard trio, raised "SLR", Dual Digital Climate Dials!
      ctx.fillStyle = '#22262c'; ctx.beginPath(); ctx.roundRect(198, 72, 116, 46, 8); ctx.fill()
      ctx.strokeStyle = '#ff3c3c'; ctx.lineWidth = 3.5
      ctx.beginPath(); ctx.moveTo(256, 82); ctx.lineTo(242, 108); ctx.lineTo(270, 108); ctx.closePath(); ctx.stroke()
      ctx.strokeStyle = 'rgba(40,46,54,0.35)'; ctx.lineWidth = 2
      ctx.beginPath(); ctx.moveTo(24, 152); ctx.lineTo(W - 24, 152); ctx.stroke()
      ctx.beginPath(); ctx.moveTo(24, 344); ctx.lineTo(W - 24, 344); ctx.stroke()

      ctx.fillStyle = '#1e2228'; ctx.font = 'italic 900 72px Arial, sans-serif'; ctx.textAlign = 'center'
      ctx.fillText('S L R', W / 2 + 3, 274)
      ctx.fillStyle = '#f2f6fc'; ctx.fillText('S L R', W / 2, 270)

      for (const kx of [118, W - 118]) {
        ctx.fillStyle = '#12151a'; ctx.beginPath(); ctx.arc(kx, 462, 62, 0, PI * 2); ctx.fill()
        ctx.strokeStyle = '#a8b2be'; ctx.lineWidth = 6; ctx.stroke()
        ctx.fillStyle = '#eef4fa'; ctx.font = '700 20px Arial'
        ctx.fillText('22°', kx, 424); ctx.fillText('20°', kx - 36, 466); ctx.fillText('24°', kx + 36, 466)
      }
      ctx.fillStyle = '#151920'; ctx.beginPath(); ctx.roundRect(194, 422, 124, 82, 10); ctx.fill()
      ctx.strokeStyle = '#707884'; ctx.lineWidth = 2; ctx.stroke()
      ctx.fillStyle = '#e6ecf4'; ctx.font = '800 22px Arial'; ctx.fillText('AUTO', W / 2, 470)
      return
    }

    // Viper / Mustang GT Shaker 500 / JDM / Sport Stereo & 3-Knob Climate Stack
    ctx.fillStyle = '#080a0e'; ctx.beginPath(); ctx.roundRect(22, 26, W - 44, 580, 14); ctx.fill()
    ctx.strokeStyle = '#1e232c'; ctx.lineWidth = 4; ctx.stroke()

    if (prof.theme === 'mustang') {
      ctx.fillStyle = '#22262e'
      ctx.fillRect(62, 46, 84, 30); ctx.fillRect(156, 46, 84, 30); ctx.fillRect(250, 46, 84, 30)
      ctx.fillStyle = '#d4dce4'; ctx.font = '700 13px Arial'; ctx.textAlign = 'center'
      ctx.fillText('INFO', 104, 66); ctx.fillText('SETUP', 198, 66); ctx.fillText('RESET', 292, 66)
      ctx.fillStyle = '#921c20'; ctx.fillRect(380, 46, 68, 30)
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 2
      ctx.beginPath(); ctx.moveTo(414, 52); ctx.lineTo(404, 70); ctx.lineTo(424, 70); ctx.closePath(); ctx.stroke()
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

    g.fillStyle = '#080a0e'; g.fillRect(0, 0, W, H)

    if (prof.clusterStyle === 'm3_lcd') {
      g.fillStyle = '#101419'; g.beginPath(); g.roundRect(120, 18, 784, 348, 34); g.fill()
      g.strokeStyle = '#323a46'; g.lineWidth = 8; g.stroke()
      const ledCols = ['#26e840', '#26e840', '#80f028', '#ffcf18', '#ff8810', '#ff2418', '#ff1820']
      for (let i = 0; i < 7; i++) {
        const lit = rpmFrac >= 0.42 + i * 0.088 && (i < 6 || Math.floor(now * 14) % 2 === 0)
        g.fillStyle = lit ? ledCols[i] : '#262b32'
        if (lit) { g.shadowColor = ledCols[i]; g.shadowBlur = 22 }
        g.beginPath(); g.arc(308 + i * 68, 56, 15, 0, PI * 2); g.fill(); g.shadowBlur = 0
      }
      const lcdGrad = g.createLinearGradient(0, 88, 0, 326)
      lcdGrad.addColorStop(0, '#a6c28f'); lcdGrad.addColorStop(1, '#7c9c6a')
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

    // Subtle glass reflection sheen across cluster face
    const sheen = g.createLinearGradient(0, 0, W, H * 0.65)
    sheen.addColorStop(0, 'rgba(255,255,255,0.06)')
    sheen.addColorStop(0.5, 'rgba(255,255,255,0.01)')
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
      for (let i = 0; i < cnt; i++) {
        drawAnalogDial(g, cnt === 1 ? 192 : 72 + i * 120, 72, 54, i === 0 ? (p.pressure || 0.3) * 1.8 : 0.65, i === 0 ? 2 : 1, {
          face: '#101318', ring: '#cfd6e0', tickCol: '#ffaa28', numCol: '#ffaa28', needleCol: '#ff2818', majorSteps: 4,
        })
      }
    }
    ck.auxTex.needsUpdate = true
  }

  // ===== FRUSTUM-ENGINEERED 3D COCKPIT BUILDER (ZERO CLIPPING, TRUE barBetween A-PILLARS & ROLL CAGE) =====
  Street.buildCockpit = (car) => {
    const T = window.__g?.THREE
    if (!T || !car?.body) return null
    if (car.richCockpit) { car.body.remove(car.richCockpit.group); car.richCockpit = null }

    const spec = car.sp
    const prof = getProfile(spec)
    const [ex, ey, ez] = spec.eye || [-0.02, 1.0, -0.365]
    const env = window.__g?.scene?.environment || null
    const root = new T.Group()
    root.name = 'streetRichCockpit'

    // Clean ZERO-ZEBRA fine automotive PBR materials
    const mainL = getLeatherTex(T, prof.theme, prof.dashLeather, 16, false)
    const leatherMat = new T.MeshStandardMaterial({
      color: 0xffffff, map: mainL.map, bumpMap: mainL.bump, bumpScale: 0.0035,
      roughness: 0.72, metalness: 0.05, envMap: env, envMapIntensity: 0.65,
    })
    const suedeL = getLeatherTex(T, prof.theme + '_suede', prof.dashLeather, 26, true)
    const wheelRimMat = prof.suedeWheel
      ? new T.MeshStandardMaterial({ color: 0xffffff, map: suedeL.map, bumpMap: suedeL.bump, bumpScale: 0.006, roughness: 0.96, metalness: 0.02, envMap: env, envMapIntensity: 0.3 })
      : leatherMat
    const accL = getLeatherTex(T, prof.theme + '_acc', prof.accentLeather || prof.dashLeather, 16, false)
    const accentLeatherMat = new T.MeshStandardMaterial({
      color: 0xffffff, map: accL.map, bumpMap: accL.bump, bumpScale: 0.004,
      roughness: 0.62, metalness: 0.08, envMap: env, envMapIntensity: 0.72,
    })
    const aluT = getBrushedAluTex(T, '#c8cfd8')
    const aluMat = new T.MeshStandardMaterial({
      color: 0xffffff, map: aluT.map, bumpMap: aluT.bump, bumpScale: 0.0028,
      roughness: 0.27, metalness: 0.85, envMap: env, envMapIntensity: 1.4,
    })
    const bareRaceAlu = new T.MeshStandardMaterial({
      color: 0xa4acb6, map: aluT.map, bumpMap: aluT.bump, bumpScale: 0.0035,
      roughness: 0.42, metalness: 0.78, envMap: env, envMapIntensity: 1.15,
    })
    const chromeMat = new T.MeshStandardMaterial({
      color: 0xeaf0f6, roughness: 0.11, metalness: 0.96, envMap: env, envMapIntensity: 1.7,
    })
    const darkMetal = new T.MeshStandardMaterial({
      color: 0x15181e, roughness: 0.38, metalness: 0.45, envMap: env, envMapIntensity: 0.75,
    })
    const walnutT = getWalnutTex(T)
    const walnutMat = new T.MeshStandardMaterial({
      color: 0xffffff, map: walnutT.map, roughness: 0.14, metalness: 0.08, envMap: env, envMapIntensity: 1.55,
    })
    const carbonT = getCarbonTex(T)
    const carbonMat = new T.MeshStandardMaterial({
      color: 0xffffff, map: carbonT.map, bumpMap: carbonT.bump, bumpScale: 0.003,
      roughness: 0.28, metalness: 0.38, envMap: env, envMapIntensity: 1.2,
    })
    const redCapMat = new T.MeshStandardMaterial({ color: 0xb81a20, roughness: 0.32, metalness: 0.2, envMap: env, envMapIntensity: 0.9 })
    const mirrorGlass = new T.MeshStandardMaterial({ color: 0x1e2c3a, roughness: 0.04, metalness: 0.96, envMap: env, envMapIntensity: 1.85 })
    const hoodPaintMat = new T.MeshStandardMaterial({ color: prof.mirrorColor || spec.color || 0x263040, roughness: 0.16, metalness: 0.42, envMap: env, envMapIntensity: 1.45 })
    const stitchMat = new T.MeshBasicMaterial({ map: getStitchTex(T, prof.theme === 'slr' ? 'rgba(240,185,180,0.28)' : 'rgba(218,214,206,0.22)'), transparent: true })

    const add = (geo, mat, x, y, z, rx = 0, ry = 0, rz = 0, parent = root) => {
      const m = new T.Mesh(geo, mat)
      m.position.set(x, y, z)
      m.rotation.set(rx, ry, rz)
      m.layers.enable(1)
      m.frustumCulled = false
      parent.add(m)
      return m
    }

    // Precision cylinder spanning EXACTLY between two 3D points (impossible to float or tilt wrong!)
    const UP = new T.Vector3(0, 1, 0)
    const barBetween = (p1, p2, rBot, rTop = rBot, mat = leatherMat, segs = 14, parent = root) => {
      const a = new T.Vector3(...p1), b = new T.Vector3(...p2)
      const dir = new T.Vector3().subVectors(b, a)
      const len = dir.length()
      const m = new T.Mesh(new T.CylinderGeometry(rTop, rBot, len, segs), mat)
      m.position.copy(a).add(b).multiplyScalar(0.5)
      m.quaternion.setFromUnitVectors(UP, dir.normalize())
      m.layers.enable(1)
      m.frustumCulled = false
      parent.add(m)
      return m
    }

    // Recessed circular 3D air vent with deep chrome bezel & horizontal louvers
    const addRoundVent = (x, y, z, r = 0.044, pitch = 0, yaw = 0) => {
      const vg = new T.Group()
      vg.position.set(x, y, z)
      vg.rotation.set(0, yaw, pitch)
      add(new T.CylinderGeometry(r, r * 0.96, 0.022, 24), darkMetal, 0, 0, 0, 0, 0, PI / 2, vg)
      add(new T.TorusGeometry(r, 0.0052, 10, 28), chromeMat, -0.011, 0, 0, 0, PI / 2, 0, vg)
      for (let i = -2; i <= 2; i++) add(new T.BoxGeometry(0.010, 0.0032, r * 1.66), darkMetal, -0.009, i * (r * 0.28), 0, 0, 0, 0, vg)
      add(new T.BoxGeometry(0.014, 0.011, 0.012), chromeMat, -0.010, 0, 0, 0, 0, 0, vg)
      root.add(vg)
    }

    // Rectangular chrome-framed air vent (Aston DB9, Porsche, Lambo, R34)
    const addRectVent = (x, y, z, w = 0.098, h = 0.048, pitch = 0) => {
      const vg = new T.Group()
      vg.position.set(x, y, z)
      vg.rotation.z = pitch
      add(new T.BoxGeometry(0.018, h + 0.009, w + 0.009), chromeMat, 0, 0, 0, 0, 0, 0, vg)
      add(new T.BoxGeometry(0.022, h, w), darkMetal, -0.002, 0, 0, 0, 0, 0, vg)
      for (let i = -2; i <= 2; i++) add(new T.BoxGeometry(0.026, 0.003, w - 0.008), aluMat, -0.004, i * (h * 0.18), 0, 0, 0, 0, vg)
      root.add(vg)
    }

    // ===== EXACT FRUSTUM-ANCHORED COORDINATES (cam sits at ex-0.22, ey+0.02, ez+0.22) =====
    const dx = ex + 0.56 // 0.54 (cluster plane — 0.78m ahead of eye!)
    const yTop = ey - 0.135 // clean sightline over cowl top showing wipers + hood + road
    const conZ = 0.075 // waterfall center between driver (-0.365) & passenger (+0.48)
    const conX = dx - 0.045 // sweeps cleanly down toward driver
    const roofY = ey + 0.285 // sits cleanly inside upper frame, not cropped!
    const cowlX = dx + 0.34 // windshield base meets hood

    // ===== 1. UPPER DASHBOARD DECK + SCULPTED HOLLOW CLUSTER BINNACLE (ZERO OCCLUSION!) =====
    // Upper flat curved deck behind the cluster & waterfall (from x=dx+0.03 forward to windshield cowl)
    add(new T.BoxGeometry(0.38, 0.048, 1.50), leatherMat, dx + 0.20, yTop - 0.024, 0, 0, 0, -0.06)
    // Smooth rounded leading lip ONLY on passenger side (NEVER blocking the driver cluster!)
    add(new T.CylinderGeometry(0.028, 0.028, 0.74, 18), leatherMat, dx + 0.02, yTop - 0.028, 0.37, PI / 2, 0, 0)
    // Delicate subtle stitched seam ONLY on luxury leather dashes (omitted on stripped race car!)
    if (prof.theme !== 'race_m3') add(new T.PlaneGeometry(0.70, 0.006), stitchMat, dx - 0.006, yTop - 0.018, 0.37, 0, -PI / 2, 0)

    // Left corner wing lip outside cluster
    add(new T.CylinderGeometry(0.028, 0.028, 0.24, 14), leatherMat, dx + 0.02, yTop - 0.028, ez - 0.29, PI / 2, 0, 0)

    // Molded arched eyebrow hood seated cleanly into the upper dash deck framing the gauges
    const archGeo = new T.TorusGeometry(0.185, 0.024, 14, 32, PI)
    const arch = new T.Mesh(archGeo, leatherMat)
    arch.position.set(dx + 0.015, yTop - 0.095, ez)
    arch.rotation.set(0, -PI / 2, 0)
    arch.scale.set(1.0, 0.44, 1.0)
    arch.layers.enable(1); arch.frustumCulled = false
    root.add(arch)
    // Dark recessed cowl shell backing the gauges so road never peeks around dial corners
    add(new T.BoxGeometry(0.18, 0.022, 0.39), leatherMat, dx + 0.08, yTop - 0.015, ez)
    add(new T.BoxGeometry(0.024, 0.175, 0.36), darkMetal, dx + 0.032, yTop - 0.088, ez)

    // LIVE 1024×384 INSTRUMENT CLUSTER PLANE — centered cleanly inside upper wheel opening!
    const clusterCv = document.createElement('canvas')
    clusterCv.width = 1024; clusterCv.height = 384
    const clusterTex = new T.CanvasTexture(clusterCv)
    clusterTex.anisotropy = 8
    const clusterPlane = new T.Mesh(new T.PlaneGeometry(0.34, 0.132), new T.MeshBasicMaterial({ map: clusterTex }))
    clusterPlane.position.set(dx + 0.016, yTop - 0.072, ez)
    clusterPlane.rotation.set(0, -PI / 2, 0)
    clusterPlane.rotateX(-0.08)
    clusterPlane.layers.enable(1); clusterPlane.frustumCulled = false
    root.add(clusterPlane)

    // ===== 2. LOWER DASH, PASSENGER GLOVEBOX, MUSTANG ALUMINUM FASCIA, OR M3 GTR STRIPPED BULKHEAD =====
    if (prof.theme === 'race_m3') {
      // Stripped BMW M3 GTR raw brushed aluminum firewall, tunnel & braided wiring looms!
      add(new T.BoxGeometry(0.24, 0.42, 1.48), bareRaceAlu, dx + 0.22, yTop - 0.28, 0)
      add(new T.BoxGeometry(0.76, 0.22, 0.30), bareRaceAlu, dx - 0.14, yTop - 0.42, conZ)
      add(new T.BoxGeometry(0.55, 0.02, 1.46), bareRaceAlu, dx - 0.02, yTop - 0.50, 0)
      // Braided black motorsport wiring looms curving cleanly along passenger tunnel side
      for (let i = 0; i < 3; i++) {
        barBetween([dx + 0.12, yTop - 0.18 - i * 0.03, conZ + 0.16 + i * 0.026], [dx - 0.34, yTop - 0.48, conZ + 0.18 + i * 0.028], 0.012, 0.012, darkMetal, 10)
      }
      // Red/Blue AN hose fitting on passenger floor
      add(new T.CylinderGeometry(0.012, 0.012, 0.045, 10), redCapMat, dx - 0.16, yTop - 0.46, 0.50, 0, 0, PI / 2)
      add(new T.CylinderGeometry(0.012, 0.012, 0.035, 10), new T.MeshStandardMaterial({ color: 0x1e58c8, metalness: 0.7, roughness: 0.28 }), dx - 0.13, yTop - 0.46, 0.50, 0, 0, PI / 2)
    } else {
      const lowerMat = prof.theme === 'slr' ? accentLeatherMat : leatherMat
      // Recessed lower passenger dash (placed cleanly behind Mustang aluminum fascia so full strip, badge & 4th vent shine unobstructed!)
      add(new T.BoxGeometry(0.30, 0.26, 1.48), lowerMat, dx + 0.17, yTop - 0.18, 0)
      if (prof.consoleMat === 'brushed_dash') {
        add(new T.BoxGeometry(0.18, 0.14, 0.58), lowerMat, dx + 0.08, yTop - 0.23, 0.47)
      } else {
        add(new T.BoxGeometry(0.18, 0.18, 0.58), lowerMat, dx + 0.04, yTop - 0.17, 0.47)
      }
      // Subtle seam strip across SLR / DB9 / Viper glovebox
      if (prof.theme === 'slr' || prof.theme === 'aston' || prof.theme === 'viper') {
        add(new T.PlaneGeometry(0.48, 0.012), stitchMat, dx - 0.052, yTop - 0.098, 0.47, 0, -PI / 2, 0)
      }
      // Full-width horizontal Brushed Aluminum Dash Fascia for Mustang GT S197 — split around cluster opening so aqua-teal GT dials are 100% visible!
      if (prof.consoleMat === 'brushed_dash') {
        add(new T.BoxGeometry(0.020, 0.125, 0.18), aluMat, dx + 0.008, yTop - 0.095, ez - 0.275) // left wing around far-left vent
        add(new T.BoxGeometry(0.020, 0.125, 0.88), aluMat, dx + 0.008, yTop - 0.095, 0.285)     // center + passenger brushed aluminum fascia!
      }
    }

    // Crisp Passenger Dash Emblem Plaque (`VIPER`, `DB9`, `MUSTANG GT`, `SRS AIRBAG`)
    if (prof.badgeText) {
      const bCv = document.createElement('canvas'); bCv.width = 256; bCv.height = 64
      const bg = bCv.getContext('2d')
      bg.fillStyle = prof.consoleMat === 'brushed_dash' ? '#20262e' : prof.theme === 'slr' ? 'rgba(42,10,14,0.85)' : '#e6ecf4'
      bg.font = 'italic 900 32px Arial, sans-serif'; bg.textAlign = 'center'; bg.textBaseline = 'middle'
      bg.fillText(prof.badgeText, 128, 34, 240)
      const bTex = new T.CanvasTexture(bCv); bTex.anisotropy = 4
      const bm = new T.Mesh(new T.PlaneGeometry(0.16, 0.04), new T.MeshBasicMaterial({ map: bTex, transparent: true }))
      bm.position.set(prof.consoleMat === 'brushed_dash' ? dx - 0.005 : dx - 0.053, prof.theme === 'mustang' ? yTop - 0.095 : yTop - 0.155, prof.theme === 'mustang' ? 0.42 : 0.43)
      bm.rotation.y = -PI / 2; bm.layers.enable(1)
      root.add(bm)
    }

    // ===== 3. UNOBSTRUCTED CENTER WATERFALL CONSOLE + VENTS + AUX PODS =====
    const conMat = prof.consoleMat === 'walnut' ? walnutMat
      : prof.consoleMat === 'slr_alu' ? aluMat
        : prof.consoleMat === 'carbon' ? carbonMat : leatherMat

    // Curved S-profile waterfall panel sweeping cleanly toward gear tunnel!
    const wfShape = new T.Shape()
    wfShape.moveTo(0.0, 0.0)
    wfShape.lineTo(0.075, 0.0)
    wfShape.lineTo(0.02, -0.34)
    wfShape.lineTo(-0.46, -0.38)
    wfShape.lineTo(-0.46, -0.44)
    wfShape.lineTo(0.08, -0.41)
    wfShape.lineTo(0.14, 0.0)
    wfShape.closePath()
    const wfGeo = new T.ExtrudeGeometry(wfShape, { depth: 0.28, bevelEnabled: true, bevelSize: 0.006, bevelThickness: 0.006, bevelSegments: 2 })
    wfGeo.translate(0, 0, -0.14)
    const wf = new T.Mesh(wfGeo, conMat)
    wf.position.set(conX - 0.02, yTop - 0.032, conZ)
    wf.layers.enable(1); wf.frustumCulled = false
    root.add(wf)

    // Stitched leather knee bolsters hugging the Aston / SLR waterfall sides
    if (prof.theme === 'aston' || prof.theme === 'slr') {
      const sideMat = prof.theme === 'slr' ? accentLeatherMat : leatherMat
      for (const s of [-0.156, 0.156]) {
        barBetween([conX + 0.01, yTop - 0.04, conZ + s], [conX - 0.04, yTop - 0.38, conZ + s], 0.018, 0.018, sideMat, 12)
        barBetween([conX - 0.04, yTop - 0.38, conZ + s], [conX - 0.44, yTop - 0.41, conZ + s], 0.020, 0.020, sideMat, 12)
      }
    }

    // Center Console Crisp Faceplate — shifted slightly FORWARD (-X) of the angled waterfall front face so 100% VISIBLE!
    const faceCv = document.createElement('canvas')
    faceCv.width = 512; faceCv.height = 640
    const faceTex = new T.CanvasTexture(faceCv); faceTex.anisotropy = 8
    const facePlane = new T.Mesh(new T.PlaneGeometry(0.255, 0.305), new T.MeshBasicMaterial({ map: faceTex, transparent: true }))
    facePlane.position.set(conX - 0.048, yTop - 0.205, conZ)
    facePlane.rotation.set(0, -PI / 2, 0)
    facePlane.rotateX(-0.16)
    facePlane.layers.enable(1); facePlane.frustumCulled = false
    root.add(facePlane)

    // Physical 3D Chrome Toggle Switches + Red Safety Guard on BMW M3 GTR Carbon Box!
    if (prof.theme === 'race_m3') {
      for (let i = 0; i < 6; i++) {
        const tz = conZ - 0.10 + i * 0.040
        add(new T.CylinderGeometry(0.005, 0.005, 0.012, 8), chromeMat, conX - 0.056, yTop - 0.222, tz, 0, 0, PI / 2)
        add(new T.CylinderGeometry(0.0028, 0.0036, 0.026, 8), chromeMat, conX - 0.068, yTop - 0.214, tz, 0, 0, PI / 2 - 0.42)
      }
      add(new T.BoxGeometry(0.024, 0.036, 0.020), redCapMat, conX - 0.062, yTop - 0.285, conZ - 0.082)
    }

    // Air Vents seated cleanly on the front face (ZERO overlap with dash roll!)
    if (prof.ventStyle === 'round_twin') {
      addRoundVent(conX - 0.024, yTop - 0.065, conZ - 0.062, 0.040, -0.14)
      addRoundVent(conX - 0.024, yTop - 0.065, conZ + 0.062, 0.040, -0.14)
      addRoundVent(dx - 0.056, yTop - 0.115, 0.61, 0.036, 0, -0.22)
    } else if (prof.ventStyle === 'round_quad') {
      addRoundVent(dx - 0.012, yTop - 0.095, ez - 0.275, 0.038)
      addRoundVent(conX - 0.022, yTop - 0.070, conZ - 0.085, 0.042)
      addRoundVent(conX - 0.022, yTop - 0.070, conZ + 0.092, 0.042)
      addRoundVent(dx - 0.012, yTop - 0.095, 0.60, 0.038)
    } else if (prof.ventStyle === 'rect_chrome') {
      addRectVent(conX - 0.022, yTop - 0.065, conZ - 0.066, 0.098, 0.046, -0.14)
      addRectVent(conX - 0.022, yTop - 0.065, conZ + 0.066, 0.098, 0.046, -0.14)
      addRectVent(dx - 0.054, yTop - 0.112, 0.60, 0.082, 0.042)
    } else if (prof.ventStyle === 'slr_domed') {
      addRoundVent(conX - 0.028, yTop - 0.078, conZ - 0.068, 0.048, -0.14)
      addRoundVent(conX - 0.028, yTop - 0.078, conZ + 0.068, 0.048, -0.14)
      addRoundVent(dx - 0.054, yTop - 0.115, 0.60, 0.040, 0, -0.22)
    }

    // Auxiliary Live Gauge Pods (Viper 4-stack · SLR twin arched domes · R34 MFD · Gallardo/350Z 3-pods · Porsche Chrono)
    let auxCv = null, auxCtx = null, auxTex = null
    if (prof.auxPods === 4) {
      auxCv = document.createElement('canvas'); auxCv.width = 160; auxCv.height = 512
      auxCtx = auxCv.getContext('2d'); auxTex = new T.CanvasTexture(auxCv); auxTex.anisotropy = 4
      add(new T.BoxGeometry(0.024, 0.27, 0.086), leatherMat, conX - 0.036, yTop - 0.175, conZ - 0.185, 0, -0.14, -0.16)
      const pod = new T.Mesh(new T.PlaneGeometry(0.080, 0.260), new T.MeshBasicMaterial({ map: auxTex }))
      pod.position.set(conX - 0.052, yTop - 0.175, conZ - 0.185)
      pod.rotation.set(0, -PI / 2 - 0.14, 0); pod.rotateX(-0.16); pod.layers.enable(1)
      root.add(pod)
    } else if (prof.ventStyle === 'slr_domed') {
      for (const s of [-0.064, 0.064]) {
        const dome = new T.Mesh(new T.CylinderGeometry(0.048, 0.052, 0.105, 22, 1, false, 0, PI), aluMat)
        dome.position.set(conX + 0.025, yTop - 0.006, conZ + s)
        dome.rotation.set(0, 0, PI / 2)
        dome.layers.enable(1); root.add(dome)
        add(new T.TorusGeometry(0.048, 0.004, 10, 24, PI), chromeMat, conX - 0.028, yTop - 0.006, conZ + s, 0, -PI / 2, 0)
      }
      auxCv = document.createElement('canvas'); auxCv.width = 384; auxCv.height = 160
      auxCtx = auxCv.getContext('2d'); auxTex = new T.CanvasTexture(auxCv); auxTex.anisotropy = 4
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
      add(new T.BoxGeometry(0.15, 0.075, 0.095), aluMat, 0, 0.03, 0, 0, 0, 0, shifterGroup)
      add(new T.BoxGeometry(0.11, 0.018, 0.032), darkMetal, 0, 0.072, 0, 0, 0, 0, shifterGroup)
      add(new T.CylinderGeometry(0.009, 0.011, 0.21, 12), chromeMat, 0, 0.17, 0, 0, 0, 0, shifterGroup)
      add(new T.CylinderGeometry(0.019, 0.017, 0.088, 16), aluMat, 0, 0.29, 0, 0, 0, 0, shifterGroup)
    } else if (prof.shifterStyle === 'slr_auto') {
      add(new T.BoxGeometry(0.16, 0.02, 0.095), aluMat, 0, 0.01, 0, 0, 0, 0, shifterGroup)
      add(new T.CylinderGeometry(0.016, 0.024, 0.12, 14), aluMat, 0, 0.08, 0, 0, 0, 0.16, shifterGroup)
      add(new T.SphereGeometry(0.028, 16, 12), aluMat, -0.012, 0.145, 0, 0, 0, 0, shifterGroup)
      add(new T.CylinderGeometry(0.022, 0.024, 0.018, 16), chromeMat, 0.055, 0.02, -0.078, 0, 0, 0, shifterGroup)
      add(new T.CylinderGeometry(0.022, 0.022, 0.007, 16), redCapMat, 0.072, 0.048, -0.078, 0, 0, 0.92, shifterGroup)
    } else {
      add(new T.TorusGeometry(0.062, 0.0095, 10, 28), chromeMat, 0, 0.012, 0, PI / 2, 0, 0, shifterGroup)
      add(new T.CylinderGeometry(0.024, 0.056, 0.078, 16), leatherMat, 0, 0.048, 0, 0, 0, 0, shifterGroup)
      add(new T.CylinderGeometry(0.008, 0.010, 0.068, 12), chromeMat, 0, 0.10, 0, 0, 0, 0, shifterGroup)
      add(new T.SphereGeometry(0.026, 18, 14), aluMat, 0, 0.142, 0, 0, 0, 0, shifterGroup)
    }
    root.add(shifterGroup)

    if (prof.theme !== 'race_m3' && prof.theme !== 'aston' && prof.theme !== 'slr') {
      barBetween([conX - 0.36, yTop - 0.39, conZ + 0.13], [conX - 0.18, yTop - 0.31, conZ + 0.13], 0.018, 0.022, leatherMat, 12)
    }
    for (const [pz, pw, ph] of [[ez - 0.11, 0.052, 0.088], [ez, 0.058, 0.088], [ez + 0.11, 0.048, 0.118]]) {
      add(new T.BoxGeometry(0.012, ph, pw), aluMat, dx + 0.10, yTop - 0.43, pz, 0, 0, -0.35)
    }

    // ===== 5. ERGONOMIC SCULPTED 3D STEERING WHEEL (CONTOURED SPOKES, THUMB RESTS, BRAND EMBLEM!) =====
    const wheelPivot = new T.Group()
    wheelPivot.position.set(ex + 0.28, ey - 0.225, ez)
    wheelPivot.rotation.set(0, -PI / 2, 0)
    wheelPivot.rotateX(-0.22)

    add(new T.CylinderGeometry(0.026, 0.032, 0.24, 16), darkMetal, 0, -0.012, -0.125, PI / 2, 0, 0, wheelPivot)
    add(new T.CylinderGeometry(0.008, 0.010, 0.14, 10), darkMetal, -0.115, 0.018, -0.055, 0, 0, PI / 2 - 0.18, wheelPivot)
    add(new T.CylinderGeometry(0.008, 0.010, 0.14, 10), darkMetal, 0.115, 0.018, -0.055, 0, 0, -PI / 2 + 0.18, wheelPivot)

    const wheelSpin = new T.Group()
    wheelPivot.add(wheelSpin)

    const rimR = 0.162
    add(new T.TorusGeometry(rimR, 0.018, 18, 64), wheelRimMat, 0, 0, 0, 0, 0, 0, wheelSpin)
    if (prof.topStripe) {
      add(new T.TorusGeometry(rimR, 0.0192, 12, 14, 0.18), new T.MeshStandardMaterial({ color: prof.topStripe, roughness: 0.52, metalness: 0.08 }), 0, 0, 0, 0, 0, PI / 2 - 0.09, wheelSpin)
    }

    // Tapered sculpted trapezoidal spokes (no plain flat rectangles!)
    const spokeMat = prof.theme === 'mustang' ? aluMat : prof.theme === 'race_m3' ? darkMetal : leatherMat
    const makeSpoke = (ang, innerW, outerW, len) => {
      const sh = new T.Shape()
      sh.moveTo(0.036, -innerW / 2); sh.lineTo(len, -outerW / 2); sh.lineTo(len, outerW / 2); sh.lineTo(0.036, innerW / 2); sh.closePath()
      const geo = new T.ExtrudeGeometry(sh, { depth: 0.018, bevelEnabled: true, bevelSize: 0.004, bevelThickness: 0.004, bevelSegments: 2 })
      geo.translate(0, 0, -0.009)
      const sp = new T.Mesh(geo, spokeMat)
      sp.rotation.z = ang; sp.position.z = -0.008; sp.layers.enable(1); wheelSpin.add(sp)
    }
    makeSpoke(0.05, 0.050, 0.032, rimR - 0.012)
    makeSpoke(PI - 0.05, 0.050, 0.032, rimR - 0.012)
    makeSpoke(-PI / 2, 0.068, 0.044, rimR - 0.012)

    if (prof.theme === 'slr') {
      for (const s of [-0.088, 0.088]) add(new T.BoxGeometry(0.034, 0.028, 0.012), aluMat, s, 0.005, 0.016, 0, 0, 0, wheelSpin)
    }

    // Rounded contoured airbag center pad + brand emblem
    const hubR = prof.theme === 'race_m3' ? 0.048 : 0.068
    const hub = add(new T.SphereGeometry(hubR, 28, 18), prof.theme === 'race_m3' ? darkMetal : leatherMat, 0, 0, 0.002, 0, 0, 0, wheelSpin)
    hub.scale.set(1.0, prof.theme === 'race_m3' ? 1.0 : 0.94, 0.44)
    if (prof.theme === 'aston') {
      add(new T.TorusGeometry(hubR * 0.86, 0.0048, 10, 32), chromeMat, 0, 0, 0.026, 0, 0, 0, wheelSpin)
    }
    const embSize = prof.theme === 'race_m3' ? 0.052 : 0.062
    const embPlane = new T.Mesh(new T.CircleGeometry(embSize * 0.52, 24), new T.MeshBasicMaterial({ map: makeEmblemTex(T, spec.id), transparent: true }))
    embPlane.position.set(0, 0, 0.033); embPlane.layers.enable(1); wheelSpin.add(embPlane)
    root.add(wheelPivot)

    // ===== 6. EXACT barBetween A-PILLARS, ROOF HEADER, ROLL CAGE (M3 GTR), DOORS, MIRRORS, WIPERS & HOOD =====
    // Windshield top edge connects seamlessly from Left A-pillar to Right A-pillar!
    barBetween([ex + 0.22, roofY + 0.012, -0.60], [ex + 0.22, roofY + 0.012, 0.60], 0.036, 0.036, leatherMat, 14)
    add(new T.BoxGeometry(0.18, 0.035, 1.24), leatherMat, ex + 0.14, roofY + 0.025, 0)

    for (const s of [-1, 1]) {
      // TRUE connected A-pillars sloping cleanly from fender cowl corners up to windshield roof corners!
      const pBot = [cowlX, yTop + 0.01, s * 0.72]
      const pTop = [ex + 0.22, roofY + 0.01, s * 0.58]
      barBetween(pBot, pTop, 0.038, 0.032, leatherMat, 14)

      // Sculpted lower door panels & chrome inner door handle
      const doorMat = prof.theme === 'race_m3' ? bareRaceAlu : prof.theme === 'slr' ? accentLeatherMat : leatherMat
      add(new T.BoxGeometry(0.92, 0.34, 0.075), doorMat, ex + 0.18, yTop - 0.24, s * 0.74)
      add(new T.BoxGeometry(0.085, 0.020, 0.024), chromeMat, ex + 0.24, yTop - 0.14, s * 0.695)

      // Exterior painted aerodynamic side mirrors mounted seamlessly outside lower A-pillar corner!
      const mGroup = new T.Group()
      mGroup.position.set(dx + 0.18, yTop + 0.038, s * 0.855)
      const cap = add(new T.SphereGeometry(0.068, 20, 14), hoodPaintMat, 0.012, 0, 0, 0, s * 0.22, 0, mGroup)
      cap.scale.set(0.72, 0.52, 1.18)
      add(new T.BoxGeometry(0.018, 0.062, 0.128), darkMetal, -0.024, 0, 0, 0, s * 0.22, 0, mGroup)
      add(new T.PlaneGeometry(0.112, 0.048), mirrorGlass, -0.036, 0, 0, 0, -PI / 2 + s * 0.22, 0, mGroup)
      root.add(mGroup)
    }

    // EXACT BMW M3 GTR ALMS WELDED SILVER TUBULAR ROLL CAGE!
    if (prof.rollCage) {
      const cageMat = aluMat
      for (const s of [-1, 1]) {
        barBetween([cowlX - 0.06, yTop - 0.02, s * 0.64], [ex + 0.22, roofY - 0.025, s * 0.54], 0.021, 0.021, cageMat, 14)
        barBetween([dx - 0.36, yTop - 0.48, s * 0.64], [ex + 0.02, roofY - 0.025, s * 0.56], 0.022, 0.022, cageMat, 14)
        // Side Door Cross-X Race Protection Bars inside passenger & driver doors!
        barBetween([dx - 0.36, yTop - 0.46, s * 0.65], [cowlX - 0.08, yTop - 0.06, s * 0.65], 0.019, 0.019, cageMat, 12)
        barBetween([dx - 0.36, yTop - 0.06, s * 0.65], [cowlX - 0.08, yTop - 0.46, s * 0.65], 0.019, 0.019, cageMat, 12)
      }
      // Top windshield header crossbar tying both A-pillar bars together!
      barBetween([ex + 0.22, roofY - 0.025, -0.54], [ex + 0.22, roofY - 0.025, 0.54], 0.022, 0.022, cageMat, 14)
    }

    // Sleek Floating Rearview Mirror cleanly framed top-center inside windshield (zero point-light hotspot!)
    const matteMirrorBody = new T.MeshStandardMaterial({ color: 0x101216, roughness: 0.82, metalness: 0.06 })
    barBetween([ex + 0.22, roofY, 0.02], [ex + 0.25, roofY - 0.072, 0.02], 0.006, 0.006, matteMirrorBody, 10)
    add(new T.BoxGeometry(0.020, 0.050, 0.185), matteMirrorBody, ex + 0.25, roofY - 0.088, 0.02)
    add(new T.PlaneGeometry(0.172, 0.040), mirrorGlass, ex + 0.238, roofY - 0.088, 0.02, 0, -PI / 2, 0)

    // Windshield Wiper Blades resting at cowl edge
    for (const wz of [-0.26, 0.24]) add(new T.BoxGeometry(0.014, 0.012, 0.46), darkMetal, cowlX + 0.04, yTop + 0.006, wz, 0, -0.14, 0)

    // Visible Painted Exterior Hood (with BMW M3 GTR signature silver+blue stripes & black louvers!)
    const hoodGroup = new T.Group()
    add(new T.BoxGeometry(1.18, 0.042, 1.32), hoodPaintMat, cowlX + 0.62, yTop - 0.042, 0, 0, 0, -0.05, hoodGroup)
    if (spec.id === 'e46') {
      const blueMat = new T.MeshStandardMaterial({ color: 0x1e4ea8, roughness: 0.16, metalness: 0.38, envMap: env })
      add(new T.BoxGeometry(1.14, 0.045, 0.44), blueMat, cowlX + 0.62, yTop - 0.038, 0, 0, 0, -0.05, hoodGroup)
      for (const s of [-0.39, 0.39]) for (let i = 0; i < 4; i++) {
        add(new T.BoxGeometry(0.06, 0.014, 0.20), darkMetal, cowlX + 0.38 + i * 0.11, yTop - 0.012 - i * 0.006, s, 0, 0, -0.05, hoodGroup)
      }
    }
    root.add(hoodGroup)

    // Balanced Natural Interior Daylight / Sunset Fill Lighting (positioned behind seats so zero mirror/hood hotspot!)
    const skyFill = new T.PointLight(0xfff4e2, 0.72, 3.2, 1.5)
    skyFill.position.set(ex - 0.12, ey + 0.16, 0.08)
    root.add(skyFill)
    const bounceLight = new T.PointLight(0xd8e4f4, 0.42, 2.5, 1.7)
    bounceLight.position.set(ex - 0.16, ey - 0.14, -0.05)
    root.add(bounceLight)

    root.visible = false
    car.body.add(root)

    car.richCockpit = {
      group: root, prof, wheelSpin, shifterGroup, hoodPaintMat, hoodGroup, skyFill, bounceLight,
      clusterCv, clusterCtx: clusterCv.getContext('2d'), clusterTex,
      faceCv, faceCtx: faceCv.getContext('2d'), faceTex,
      auxCv, auxCtx, auxTex, timer: 0,
    }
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

    ck.wheelSpin.rotation.z += ((p.st || 0) * 2.55 - ck.wheelSpin.rotation.z) * Math.min(1, dt * 16)
    const gNum = typeof p.gear === 'number' ? p.gear : 0
    const sx = gNum === 0 ? -0.14 : gNum % 2 ? 0.10 : -0.10
    const sz = ck.prof.shifterStyle === 'race_seq' ? 0 : gNum === 0 ? -0.09 : (Math.floor((gNum - 1) / 2) - 1) * 0.09
    ck.shifterGroup.rotation.z += (sx - ck.shifterGroup.rotation.z) * Math.min(1, dt * 12)
    ck.shifterGroup.rotation.x += (sz - ck.shifterGroup.rotation.x) * Math.min(1, dt * 12)

    const night = api.U?.uNight?.value ?? 0, sun = api.U?.uSun?.value ?? 0
    ck.skyFill.intensity = 0.48 + (1 - night) * 1.05 + sun * 0.35
    ck.skyFill.color.setHex(night > 0.6 ? 0xc2d4ec : sun > 0.5 ? 0xfff2dc : 0xffe4c2)
    ck.bounceLight.intensity = 0.34 + (1 - night) * 0.48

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
  }
})()
