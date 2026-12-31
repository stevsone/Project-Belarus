// Russia Expansion (Phase 6 HD Overhaul):
// - Real-world sunlit directional + hemisphere lighting rig synced with game time-of-day
// - Terrain-conforming paved asphalt M1 «Беларусь» (E30) highway deck aligned to real OSM tangent (never buried!)
// - Detailed procedural PBR textures: horizontal-lane asphalt, red brick, emerald copper roof, limestone Stalinist bays,
//   Beaux-Arts GUM arcades, 4 sky-reflecting curtain-wall glass types, dark granite Red Square cobbles, realistic aerial urban ground
// - 1:1 Moscow Landmarks: Kremlin walls w/ merlons, Spasskaya clock & ruby stars, St. Basil's ribbed spiral onion domes,
//   GUM w/ glass barrel vault, Historical Museum, Mausoleum, Zaryadye & Floating Bridge,
//   Moscow-City mirror skyscrapers (Federation, Mercury Gold, Oko, twisted helix Evolution, City of Capitals, Imperia, Eurasia, Bagration w/ piers!),
//   MSU 240m, Ostankino 540m w/ 10-leg skirt & observation rings, VDNH 107m titanium rocket, Christ the Savior, Bolshoi, Gorky Park + Crimean Bridge, Luzhniki, MID, Ukraine, Novy Arbat + 45 context skyline blocks!
// - Zero Z-fighting (polygonOffset + clean height layering) & zero road-blocking podiums!
;(() => {
  const { cos, sin, PI, hypot, atan2, max, min, abs } = Math

  const POIS = [
    { id: 'border',     cat: 'm1',     name: 'Граница РБ–РФ · Красная Горка', sub: 'МАПП · Трасса М1 / Е30',       x: 223620, z: -86905,  a: -0.25 },
    { id: 'orsha_m1',   cat: 'm1',     name: 'Орша (Развязка М1)',            sub: 'РБ · Витебская обл. · 195 км', x: 187861, z: -67802,  a: -0.22 },
    { id: 'borisov_m1', cat: 'm1',     name: 'Борисов (Трасса М1)',           sub: 'РБ · Минская обл. · 72 км',    x: 61877,  z: -36018,  a: -0.28 },
    { id: 'smolensk',   cat: 'm1',     name: 'Смоленск · Успенский собор',    sub: 'РФ · Смоленская обл. · 310 км',x: 294083, z: -98085,  a: -0.15 },
    { id: 'vyazma',     cat: 'm1',     name: 'Вязьма (Трасса М1)',            sub: 'РФ · 465 км от Минска',        x: 441646, z: -145627, a: -0.25 },
    { id: 'mozhaisk',   cat: 'm1',     name: 'Можайск (Трасса М1)',           sub: 'РФ · Московская обл.',         x: 555397, z: -178133, a: -0.25 },
    { id: 'odintsovo',  cat: 'm1',     name: 'Одинцово (М1 → МКАД)',          sub: 'РФ · 10 км до Москвы',         x: 636367, z: -197693, a: -0.24 },
    { id: 'mkad_w',     cat: 'moscow', name: 'МКАД · Запад (Можайское ш.)',   sub: 'Въезд в Москву с М1',          x: 644061, z: -201827, a: -0.24 },
    { id: 'kremlin',    cat: 'moscow', name: 'Кремль и Красная площадь',      sub: 'Москва · Спасская башня, ГУМ', x: 659776, z: -206028, a: -1.1 },
    { id: 'mcity',      cat: 'moscow', name: 'Москва-Сити (ММДЦ)',            sub: 'Федерация · Око · Эволюция',   x: 654286, z: -205539, a: 0.35 },
    { id: 'msu',        cat: 'moscow', name: 'МГУ · Воробьёвы горы',          sub: 'Москва · Главное здание 240 м',x: 653873, z: -200360, a: -0.6 },
    { id: 'ostankino',  cat: 'moscow', name: 'Останкинская телебашня',        sub: 'Москва · 540 м, Седьмое небо', x: 659179, z: -213340, a: 0.0 },
    { id: 'vdnh',       cat: 'moscow', name: 'ВДНХ · Покорителям космоса',    sub: 'Москва · Ракета 107 м + Арка', x: 660603, z: -214474, a: 0.0 },
    { id: 'hhs',        cat: 'moscow', name: 'Храм Христа Спасителя',         sub: 'Москва · Пречистенская наб.',  x: 658740, z: -204770, a: 0.3 },
    { id: 'bolshoi',    cat: 'moscow', name: 'Большой театр',                 sub: 'Москва · Театральная пл.',     x: 659630, z: -206860, a: 1.57 },
    { id: 'gorky_m',    cat: 'moscow', name: 'Парк Горького и Крымский мост', sub: 'Москва · Садовое кольцо',      x: 658628, z: -203516, a: -0.4 },
    { id: 'luzhniki',   cat: 'moscow', name: 'Стадион «Лужники»',             sub: 'Москва · Лужнецкая наб.',      x: 655580, z: -201620, a: 0.4 },
    { id: 'mid',        cat: 'moscow', name: 'Высотка МИД и Новый Арбат',     sub: 'Москва · Смоленская пл.',      x: 657450, z: -205310, a: 0.0 },
    { id: 'ukraine',    cat: 'moscow', name: 'Гостиница «Украина»',           sub: 'Москва · Кутузовский пр.',     x: 656220, z: -205720, a: 0.0 },
  ]
  Street.russiaPOIs = POIS

  const texCache = {}
  const rng = (s) => { let x = Math.sin(s * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x) }

  function mkTex(T, k, w, h, drawFn, rx = 1, ry = 1) {
    if (texCache[k]) return texCache[k]
    const c = document.createElement('canvas'); c.width = w; c.height = h
    drawFn(c.getContext('2d'), w, h)
    const tx = new T.CanvasTexture(c)
    tx.wrapS = tx.wrapT = T.RepeatWrapping
    tx.repeat.set(rx, ry)
    tx.anisotropy = 8
    return (texCache[k] = tx)
  }

  function makeSignTex(T, text, fg = '#fff', bg = '#0e4a8c', sub = '') {
    return mkTex(T, `sig|${text}|${fg}|${bg}|${sub}`, 1024, sub ? 256 : 192, (g, w, h) => {
      g.fillStyle = bg; g.fillRect(0, 0, w, h)
      const gr = g.createLinearGradient(0, 0, 0, h)
      gr.addColorStop(0, 'rgba(255,255,255,0.12)'); gr.addColorStop(1, 'rgba(0,0,0,0.18)')
      g.fillStyle = gr; g.fillRect(0, 0, w, h)
      g.strokeStyle = 'rgba(255,255,255,0.92)'; g.lineWidth = 10; g.strokeRect(10, 10, w - 20, h - 20)
      g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle'
      g.font = '900 66px Unbounded, Arial, sans-serif'
      g.fillText(text, w / 2, sub ? 92 : h / 2 + 4, w - 64)
      if (sub) {
        g.font = '700 40px Manrope, Arial, sans-serif'
        g.fillStyle = 'rgba(255,255,255,0.95)'
        g.fillText(sub, w / 2, 184, w - 80)
      }
    })
  }

  function makeClockTex(T) {
    return mkTex(T, '__kClock', 512, 512, (g) => {
      g.fillStyle = '#0d1016'; g.beginPath(); g.arc(256, 256, 248, 0, PI * 2); g.fill()
      g.strokeStyle = '#f2c84e'; g.lineWidth = 22; g.beginPath(); g.arc(256, 256, 232, 0, PI * 2); g.stroke()
      g.strokeStyle = '#c89a28'; g.lineWidth = 6; g.beginPath(); g.arc(256, 256, 150, 0, PI * 2); g.stroke()
      const rn = ['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI']
      for (let i = 0; i < 12; i++) {
        const a = (i * PI) / 6 - PI / 2
        g.fillStyle = '#ffdc70'; g.font = '800 38px Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'
        g.fillText(rn[i], 256 + cos(a) * 184, 256 + sin(a) * 184)
      }
      g.strokeStyle = '#ffe070'; g.lineWidth = 14; g.lineCap = 'round'
      g.beginPath(); g.moveTo(256, 256); g.lineTo(185, 196); g.stroke()
      g.lineWidth = 9; g.beginPath(); g.moveTo(256, 256); g.lineTo(352, 168); g.stroke()
      g.fillStyle = '#ffe070'; g.beginPath(); g.arc(256, 256, 18, 0, PI * 2); g.fill()
    })
  }

  // Asphalt texture with HORIZONTAL lanes along +X (matching PlaneGeometry(len, width) UV!)
  function makeRoadTex(T) {
    return mkTex(T, '__ruRoadH', 512, 256, (g, w, h) => {
      g.fillStyle = '#2a2f36'; g.fillRect(0, 0, w, h)
      for (let i = 0; i < 5200; i++) {
        const v = 34 + rng(i * 1.37) * 32
        g.fillStyle = `rgb(${v|0},${(v+2)|0},${(v+5)|0})`
        g.fillRect(rng(i * 2.13) * w, rng(i * 3.71) * h, 3, 2)
      }
      // Subtle tire wear tracks
      g.fillStyle = 'rgba(18,20,24,0.28)'
      for (const ty of [46, 86, 170, 210]) g.fillRect(0, ty, w, 14)
      // Solid outer edge lines
      g.fillStyle = '#edf2f7'; g.fillRect(0, 8, w, 7); g.fillRect(0, h - 15, w, 7)
      // Double yellow center median line
      g.fillStyle = '#f2be32'; g.fillRect(0, 121, w, 5); g.fillRect(0, 130, w, 5)
      // Dashed white lane dividers
      g.fillStyle = 'rgba(242,246,252,0.92)'
      for (let x = 20; x < w; x += 128) { g.fillRect(x, 64, 62, 5); g.fillRect(x, 187, 62, 5) }
    })
  }

  // Naturalistic aerial Moscow urban ground (NO harsh checkerboard!)
  function makeCityGroundTex(T) {
    return mkTex(T, '__mGroundV2', 512, 512, (g, w, h) => {
      g.fillStyle = '#5a6358'; g.fillRect(0, 0, w, h)
      // Soft blended green parks & granite urban quarters
      for (let i = 0; i < 160; i++) {
        const x = rng(i * 5.1) * w, y = rng(i * 7.3) * h
        const rw = 28 + rng(i * 2.9) * 90, rh = 28 + rng(i * 3.1) * 90
        const pick = rng(i * 11.7)
        g.fillStyle = pick < 0.34 ? 'rgba(68,94,58,0.42)' : pick < 0.68 ? 'rgba(96,99,98,0.42)' : 'rgba(84,82,76,0.36)'
        g.fillRect(x - rw / 2, y - rh / 2, rw, rh)
      }
      // Subtle organic street micro-network & trees
      g.strokeStyle = 'rgba(54,58,64,0.35)'; g.lineWidth = 3
      for (let i = 0; i < 14; i++) {
        const p = rng(i * 17.3) * w
        g.beginPath(); g.moveTo(p, 0); g.lineTo(p + (rng(i) - 0.5) * 40, h); g.stroke()
        g.beginPath(); g.moveTo(0, p); g.lineTo(w, p + (rng(i + 5) - 0.5) * 40); g.stroke()
      }
      for (let i = 0; i < 2400; i++) {
        const v = 70 + rng(i * 4.1) * 34
        g.fillStyle = rng(i * 9.3) < 0.45 ? `rgba(${(v-12)|0},${(v+10)|0},${(v-16)|0},0.22)` : `rgba(${v|0},${v|0},${(v+3)|0},0.16)`
        g.fillRect(rng(i * 1.7) * w, rng(i * 2.3) * h, 4, 4)
      }
    }, 38, 38)
  }

  function makeBrickTex(T, base = '#a63326', mortar = '#d8cec0', rx = 4, ry = 2) {
    return mkTex(T, `brk_${base}_${rx}_${ry}`, 256, 256, (g, w, h) => {
      g.fillStyle = mortar; g.fillRect(0, 0, w, h)
      for (let row = 0; row < 16; row++) {
        const y = row * 16, off = row % 2 ? 16 : 0
        for (let col = -1; col < 9; col++) {
          const d = (rng(row * 31 + col * 17) - 0.5) * 26
          const r = parseInt(base.slice(1, 3), 16) + d
          const gg = parseInt(base.slice(3, 5), 16) + d * 0.6
          const b = parseInt(base.slice(5, 7), 16) + d * 0.5
          g.fillStyle = `rgb(${max(40,min(240,r))|0},${max(20,min(220,gg))|0},${max(15,min(200,b))|0})`
          g.fillRect(col * 32 + off + 1, y + 1, 30, 14)
        }
      }
    }, rx, ry)
  }

  function makeCobbleTex(T) {
    return mkTex(T, '__cobbleV2', 256, 256, (g, w, h) => {
      g.fillStyle = '#343230'; g.fillRect(0, 0, w, h)
      for (let y = 0; y < h; y += 16) {
        for (let x = 0; x < w; x += 24) {
          const v = 64 + rng(x * 3.1 + y * 5.7) * 32
          g.fillStyle = `rgb(${(v+4)|0},${v|0},${(v-3)|0})`
          g.fillRect(x + (y % 32 ? 0 : 12) + 1, y + 1, 21, 13)
        }
      }
    }, 18, 7)
  }

  function makeCurtainWallTex(T, cTop, cBot, mullion = '#dce8f4', glow = '#ffe3a8', rx = 1, ry = 1) {
    return mkTex(T, `cw_${cTop}_${cBot}_${rx}_${ry}`, 256, 512, (g, w, h) => {
      const gr = g.createLinearGradient(0, 0, w * 0.6, h)
      gr.addColorStop(0, cTop); gr.addColorStop(0.52, cBot); gr.addColorStop(1, '#122238')
      g.fillStyle = gr; g.fillRect(0, 0, w, h)
      // Diagonal sky specular sheen
      const sh = g.createLinearGradient(0, 0, w, h * 0.7)
      sh.addColorStop(0.28, 'rgba(255,255,255,0)'); sh.addColorStop(0.45, 'rgba(255,255,255,0.22)'); sh.addColorStop(0.62, 'rgba(255,255,255,0)')
      g.fillStyle = sh; g.fillRect(0, 0, w, h)
      // Horizontal floor spandrels & varied interior panes
      const cols = 8, rows = 24, cw = w / cols, ch = h / rows
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const n = rng(r * 19 + c * 7)
          if (n > 0.80) { g.fillStyle = glow; g.globalAlpha = 0.24; g.fillRect(c * cw + 2, r * ch + 3, cw - 4, ch - 6); g.globalAlpha = 1 }
          else if (n < 0.25) { g.fillStyle = 'rgba(0,12,28,0.28)'; g.fillRect(c * cw + 2, r * ch + 3, cw - 4, ch - 6) }
        }
        g.fillStyle = 'rgba(15,24,36,0.68)'; g.fillRect(0, r * ch, w, 4)
        g.fillStyle = 'rgba(255,255,255,0.12)'; g.fillRect(0, r * ch + 4, w, 1.5)
      }
      g.fillStyle = mullion; g.globalAlpha = 0.45
      for (let c = 0; c < cols; c++) g.fillRect(c * cw, 0, 2, h)
      g.globalAlpha = 1
    }, rx, ry)
  }

  function makeFacadeTex(T, baseHex, winHex, rows = 9, cols = 6, arch = false, rx = 1, ry = 1) {
    return mkTex(T, `facV2_${baseHex}_${winHex}_${rows}_${cols}_${arch}_${rx}_${ry}`, 256, 256, (g, w, h) => {
      g.fillStyle = baseHex; g.fillRect(0, 0, w, h)
      // Subtle plaster noise
      for (let i = 0; i < 600; i++) {
        g.fillStyle = i % 2 ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.04)'
        g.fillRect(rng(i * 3) * w, rng(i * 7) * h, 6, 4)
      }
      const cw = w / cols, ch = h / rows
      for (let r = 0; r < rows; r++) {
        // Stringcourse cornice between floors
        g.fillStyle = 'rgba(255,255,255,0.28)'; g.fillRect(0, r * ch, w, 3)
        g.fillStyle = 'rgba(0,0,0,0.14)'; g.fillRect(0, r * ch + 3, w, 2)
        for (let c = 0; c < cols; c++) {
          const x = c * cw + cw * 0.18, y = r * ch + ch * 0.24, ww = cw * 0.64, wh = ch * 0.58
          g.fillStyle = 'rgba(255,255,255,0.34)'; g.fillRect(x - 2, y - 2, ww + 4, wh + 4)
          g.fillStyle = rng(r * 13 + c * 29) > 0.78 ? '#f5dca4' : winHex
          if (arch) {
            g.beginPath(); g.arc(x + ww / 2, y + ww / 2, ww / 2, PI, 0); g.lineTo(x + ww, y + wh); g.lineTo(x, y + wh); g.closePath(); g.fill()
          } else {
            g.fillRect(x, y, ww, wh)
          }
          // Window mullions
          g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(x + ww / 2 - 1, y, 2, wh); g.fillRect(x, y + wh * 0.45, ww, 2)
        }
      }
    }, rx, ry)
  }

  function makeSpiralDomeTex(T, c1, c2) {
    return mkTex(T, `spd_${c1}_${c2}`, 256, 256, (g, w, h) => {
      g.fillStyle = c1; g.fillRect(0, 0, w, h)
      g.fillStyle = c2
      for (let i = -8; i < 16; i++) {
        g.beginPath(); g.moveTo(i * 32, 0); g.lineTo(i * 32 + 16, 0); g.lineTo(i * 32 + 144, h); g.lineTo(i * 32 + 128, h); g.closePath(); g.fill()
      }
    })
  }

  function makeGlassMat(T, tex, tint, metal = 0.68, rough = 0.14, env = null, em = 0, ei = 0) {
    const m = new T.MeshStandardMaterial({
      color: tint, map: tex, metalness: metal, roughness: rough, envMap: env, envMapIntensity: 1.5,
    })
    if (em) { m.emissive = new T.Color(em); m.emissiveIntensity = ei }
    return m
  }

  function helper(T, group, ox, oz, baseY) {
    const matCache = new Map()
    const mat = (col, r = 0.58, m = 0.10, em = 0, ei = 0) => {
      const k = `${col}_${r}_${m}_${em}_${ei}`
      if (matCache.has(k)) return matCache.get(k)
      const mm = new T.MeshStandardMaterial({ color: col, roughness: r, metalness: m })
      if (em) { mm.emissive = new T.Color(em); mm.emissiveIntensity = ei }
      matCache.set(k, mm)
      return mm
    }
    const g = new T.Group()
    g.position.set(ox, baseY, oz)
    group.add(g)
    const add = (geo, material, x, y, z, rx = 0, ry = 0, rz = 0, parent = g) => {
      const mesh = new T.Mesh(geo, material)
      mesh.position.set(x, y, z); mesh.rotation.set(rx, ry, rz)
      mesh.layers.enable(1); parent.add(mesh); return mesh
    }
    const box = (w, h, d, x, y, z, c, r = 0.58, m = 0.10, ry = 0, parent = g) =>
      add(new T.BoxGeometry(w, h, d), typeof c === 'number' ? mat(c, r, m) : c, x, y, z, 0, ry, 0, parent)
    const cyl = (rt, rb, h, seg, x, y, z, c, r = 0.45, m = 0.22, parent = g) =>
      add(new T.CylinderGeometry(rt, rb, h, seg), typeof c === 'number' ? mat(c, r, m) : c, x, y, z, 0, 0, 0, parent)
    const onionDome = (x, y, z, rad, hScale, colOrMat, stripeCol = null, parent = g) => {
      const dm = typeof colOrMat === 'number' ? mat(colOrMat, 0.20, colOrMat === 0xffd24a ? 0.9 : 0.28) : colOrMat
      const sp = new T.Mesh(new T.SphereGeometry(rad, 18, 14), dm)
      sp.position.set(x, y, z); sp.scale.set(1, hScale, 1); sp.layers.enable(1); parent.add(sp)
      const tip = new T.Mesh(new T.ConeGeometry(rad * 0.65, rad * 1.48, 16), typeof colOrMat === 'number' ? mat(stripeCol || colOrMat, 0.24, 0.35) : dm)
      tip.position.set(x, y + rad * hScale * 0.92, z); tip.layers.enable(1); parent.add(tip)
      cyl(rad * 0.05, rad * 0.07, rad * 0.9, 6, x, y + rad * hScale * 1.88, z, 0xffd654, 0.15, 0.92, parent)
      box(rad * 0.38, rad * 0.08, rad * 0.08, x, y + rad * hScale * 2.08, z, 0xffd654, 0.15, 0.92, 0, parent)
    }
    const tree = (tx, tz, sc = 1.0, ty = 0) => {
      cyl(0.24 * sc, 0.42 * sc, 3.8 * sc, 6, tx, ty + 1.9 * sc, tz, 0x563f2a, 0.92, 0.02)
      const cols = [0x2e6429, 0x3f7832, 0x538638, 0x678834]
      for (let i = 0; i < 3; i++) {
        const a = (i * 2.1) + (tx + tz) * 0.13
        const cr = new T.Mesh(new T.DodecahedronGeometry((2.1 - i * 0.25) * sc, 1), mat(cols[(abs((tx|0) + i)) % cols.length], 0.94, 0.02))
        cr.position.set(tx + cos(a) * 0.9 * sc, ty + (4.2 + i * 1.05) * sc, tz + sin(a) * 0.9 * sc)
        cr.scale.set(1.08, 0.88, 1.02); cr.layers.enable(1); g.add(cr)
      }
    }
    return {
      g, add, box, cyl, tree, onionDome, mat,
      sign: (t, w, h, x, y, z, ry, fg = '#fff', bg = '#0e4a8c', sub = '') => {
        const sm = new T.MeshBasicMaterial({ map: makeSignTex(T, t, fg, bg, sub), side: T.FrontSide })
        const back = new T.MeshBasicMaterial({ color: 0x262c34, side: T.FrontSide })
        const f = add(new T.PlaneGeometry(w, h), sm, x, y, z, 0, ry, 0, g)
        add(new T.PlaneGeometry(w, h), back, x - sin(ry) * 0.08, y, z - cos(ry) * 0.08, 0, ry + PI, 0, g)
        return f
      },
    }
  }

  // Build terrain-conforming M1 road strip along heading `yaw` so hills NEVER swallow the asphalt!
  function buildTerrainRoad(T, C, cx, cz, yaw, len, width, segs = 60, yOff = 0.32) {
    const pos = [], uvs = [], idx = []
    const fx = cos(yaw), fz = sin(yaw)
    const rx = -fz, rz = fx
    for (let i = 0; i <= segs; i++) {
      const s = (i / segs - 0.5) * len
      const wx = cx + fx * s, wz = cz + fz * s
      const lx = wx - rx * width / 2, lz = wz - rz * width / 2
      const rxp = wx + rx * width / 2, rzp = wz + rz * width / 2
      const hL = (C?.H ? C.H(lx - C.ox, lz - C.oz) : 0) + yOff
      const hR = (C?.H ? C.H(rxp - C.ox, rzp - C.oz) : 0) + yOff
      pos.push(lx - cx, hL, lz - cz, rxp - cx, hR, rzp - cz)
      const u = (s + len / 2) / 28
      uvs.push(u, 0, u, 1)
      if (i < segs) {
        const b = i * 2
        idx.push(b, b + 1, b + 2, b + 1, b + 3, b + 2)
      }
    }
    const geo = new T.BufferGeometry()
    geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
    geo.setAttribute('uv', new T.Float32BufferAttribute(uvs, 2))
    geo.setIndex(idx)
    geo.computeVertexNormals()
    const mat = new T.MeshStandardMaterial({
      map: makeRoadTex(T), roughness: 0.88, metalness: 0.03, side: T.DoubleSide,
      polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
    })
    const m = new T.Mesh(geo, mat)
    m.layers.enable(1)
    return m
  }

  function nearestM1Angle(wx, wz) {
    const segs = Street.moscowData?.m1
    if (!segs) return -0.25
    let best = 1e12, ang = -0.25
    for (const seg of segs) {
      const pts = Array.isArray(seg[0]) ? seg : seg[2]
      if (!pts || pts.length < 2) continue
      for (let i = 0; i < pts.length - 1; i++) {
        const mx = (pts[i][0] + pts[i + 1][0]) * 0.5, mz = (pts[i][1] + pts[i + 1][1]) * 0.5
        const d = hypot(mx - wx, mz - wz)
        if (d < best) { best = d; ang = atan2(pts[i + 1][1] - pts[i][1], pts[i + 1][0] - pts[i][0]) }
      }
    }
    return ang
  }

  // ===== 1. BELARUS–RUSSIA BORDER CHECKPOINT «МАПП КРАСНАЯ ГОРКА / РЕДЬКИ» (M1 / E30) =====
  function buildBorderCheckpoint(T, root, wx, wz, C, env) {
    const roadAng = nearestM1Angle(wx, wz)
    const baseY = C?.H ? C.H(wx - C.ox, wz - C.oz) : 0
    const container = new T.Group()
    container.position.set(wx, 0, wz)
    root.add(container)
    // Conforming M1 highway ribbon sits flush over real Belarus/Smolensk terrain!
    container.add(buildTerrainRoad(T, C, wx, wz, roadAng, 2200, 26, 72, 0.34))

    const h = helper(T, container, 0, 0, baseY + 0.12)
    h.g.rotation.y = -roadAng
    // Wide concrete border plaza apron
    const apronMat = new T.MeshStandardMaterial({ color: 0x3a3f46, roughness: 0.88, polygonOffset: true, polygonOffsetFactor: -1 })
    h.box(88, 0.36, 46, 0, 0.05, 0, apronMat)
    h.box(88, 0.08, 1.0, 0, 0.25, 0, 0xf2c832, 0.5, 0.0)
    // Customs canopies (Belarus emerald green / Russia federal blue)
    for (const side of [-1, 1]) {
      const cz = side * 12
      h.box(26, 1.0, 17, 0, 6.2, cz, 0xecf1f7, 0.32, 0.35)
      h.box(26.4, 0.44, 17.4, 0, 6.9, cz, side < 0 ? 0x1656b8 : 0x168a44, 0.35, 0.22)
      // Lane status LED bars
      for (const lx of [-8.5, 0, 8.5]) {
        h.box(1.4, 0.5, 0.15, lx, 5.5, cz + 8.55, 0x18e060, 0.3, 0.1)
      }
      for (const px of [-9, 0, 9]) {
        h.box(0.9, 6.2, 0.9, px, 3.1, cz - 5.5, 0xd4dce4, 0.38, 0.45)
        h.box(0.9, 6.2, 0.9, px, 3.1, cz + 5.5, 0xd4dce4, 0.38, 0.45)
      }
      for (const bx of [-4.5, 4.5]) {
        h.box(2.2, 2.8, 5.6, bx, 1.5, cz, 0xf2f6fa, 0.4, 0.18)
        h.box(2.3, 1.15, 3.2, bx, 1.85, cz, makeGlassMat(T, null, 0x24567e, 0.72, 0.12, env))
        h.box(0.18, 0.14, 3.8, bx + 2.2, 1.1, cz - 1.2, 0xe02828, 0.35, 0.1)
      }
    }
    h.sign('РОССИЯ · СМОЛЕНСКАЯ ОБЛАСТЬ', 23, 4.4, -18, 8.3, 0, -PI / 2, '#fff', '#0e48a0', 'МАПП КРАСНАЯ ГОРКА · M1 / E30 · МОСКВА 445 км')
    h.sign('БЕЛАРУСЬ · ВІЦЕБСКАЯ ВОБЛАСЦЬ', 23, 4.4, 18, 8.3, 0, PI / 2, '#fff', '#147a42', 'РЭДЗЬКІ · M1 / E30 · МІНСК 242 км')
    for (const [fx, fz, stripes] of [
      [-16, -24, [0xc8232c, 0xc8232c, 0x008b46]],
      [16, -24,  [0xf6f8fc, 0x104eb4, 0xd42228]],
      [-16, 24,  [0xc8232c, 0xc8232c, 0x008b46]],
      [16, 24,   [0xf6f8fc, 0x104eb4, 0xd42228]],
    ]) {
      h.cyl(0.12, 0.2, 17, 10, fx, 8.5, fz, 0xdce4ee, 0.25, 0.72)
      stripes.forEach((col, si) => h.box(0.14, 0.92, 4.8, fx, 16.0 - si * 0.92, fz + 2.4, col, 0.68, 0.04))
    }
    // Rosneft fuel station + store + pumps
    h.box(18, 0.7, 11, 52, 5.6, -25, 0xf5b818, 0.28, 0.22)
    h.box(18.2, 0.35, 11.2, 52, 6.05, -25, 0x181c22, 0.4, 0.2)
    for (const px of [45, 59]) { h.cyl(0.32, 0.36, 5.4, 10, px, 2.7, -21, 0xd8dfe6); h.cyl(0.32, 0.36, 5.4, 10, px, 2.7, -29, 0xd8dfe6) }
    for (const fx of [48, 52, 56]) h.box(0.8, 2.2, 1.3, fx, 1.1, -25, 0xf5b818, 0.35, 0.2)
    h.sign('РОСНЕФТЬ · АЗС', 13, 1.9, 52, 5.7, -19.3, 0, '#181c22', '#f5b818')
    h.box(12, 4.4, 8, 52, 2.2, -35, new T.MeshStandardMaterial({ map: makeFacadeTex(T, '#eef2f6', '#2a4a6a', 1, 4), roughness: 0.42 }))
    // Roadside forest sampling exact local terrain height
    for (let s = -260; s <= 260; s += 26) {
      if (abs(s) < 42) continue
      for (const sd of [-1, 1]) {
        const lx = s * cos(roadAng) - (sd * 28) * sin(roadAng)
        const lz = s * sin(roadAng) + (sd * 28) * cos(roadAng)
        const ty = (C?.H ? C.H(wx + lx - C.ox, wz + lz - C.oz) : baseY) - baseY
        h.tree(s, sd * (27 + (abs(s) % 9)), 1.25 + (abs(s) % 3) * 0.15, ty)
      }
    }
    return container
  }

  // ===== 2. SMOLENSK (TERRAIN-CONFORMING AVENUE + DETAILED УСПЕНСКИЙ СОБОР + КРЕПОСТНАЯ СТЕНА) =====
  function buildSmolensk(T, root, wx, wz, C) {
    const baseY = C?.H ? C.H(wx - C.ox, wz - C.oz) : 0
    const container = new T.Group()
    container.position.set(wx, 0, wz)
    root.add(container)
    // Conforming paved boulevard running right beneath the car (z + 58)
    const smRoad = buildTerrainRoad(T, C, wx, wz + 58, 0, 1800, 26, 56, 0.36)
    smRoad.position.set(0, 0, 58)
    container.add(smRoad)

    const h = helper(T, container, 0, 0, baseY)
    const emTex = makeFacadeTex(T, '#2aa87e', '#1a2f3a', 3, 6, true)
    const cathWall = new T.MeshStandardMaterial({ map: emTex, roughness: 0.56, metalness: 0.06 })
    const brkMat = new T.MeshStandardMaterial({ map: makeBrickTex(T, '#7c1e15', '#b8aba0', 6, 2), roughness: 0.88, metalness: 0.02 })

    // Baroque Emerald-Green Assumption Cathedral on raised limestone plinth
    h.box(46, 3.0, 34, 0, 1.5, 0, 0xeae4d6, 0.72, 0.04)
    h.box(40, 22, 28, 0, 14, 0, cathWall)
    for (let i = -3; i <= 3; i++) h.box(1.1, 23.4, 29.0, i * 5.6, 14.2, 0, 0xf6f6f0, 0.5, 0.05)
    h.box(43, 2.0, 31, 0, 25.4, 0, 0xf6f6f0, 0.48, 0.05)
    h.box(42, 1.2, 30, 0, 26.8, 0, 0x267e4c, 0.45, 0.15)
    h.cyl(6.4, 6.4, 13, 20, 0, 33, 0, cathWall)
    h.onionDome(0, 42.5, 0, 7.2, 1.08, 0xffd24a)
    for (const [dx, dz] of [[-12, -7], [12, -7], [-12, 7], [12, 7]]) {
      h.cyl(3.2, 3.2, 10, 16, dx, 30.5, dz, 0xf4f2ec, 0.5, 0.06)
      h.onionDome(dx, 37.5, dz, 3.8, 1.15, 0xffd24a)
    }
    // Red-brick Smolensk Fortress Wall with merlons & tent towers
    h.box(122, 12.5, 4.8, 0, 6.25, 34, brkMat)
    for (let m = -58; m <= 58; m += 5.5) h.box(2.8, 2.8, 1.8, m, 13.8, 35.4, brkMat)
    h.box(12, 8.2, 5.4, 0, 4.1, 34, 0x1e1b18) // Arched fortress gate
    for (const tx of [-56, 0, 56]) {
      h.cyl(6.4, 7.2, 21, 16, tx, 10.5, 34, brkMat)
      h.box(14.5, 1.4, 14.5, tx, 21.4, 34, 0x423026)
      h.add(new T.ConeGeometry(8.2, 12.5, 16), h.mat(0x3a2a24, 0.72, 0.1), tx, 28, 34)
    }
    h.sign('СМОЛЕНСК · ГОРОД-ГЕРОЙ', 23, 3.6, 0, 16.0, 37.0, 0, '#fff', '#9a2420', 'УСПЕНСКИЙ СОБОР · М1 / Е30')
    // Varied historic terracotta & ochre blocks (NO plain white boxes!)
    const f1 = new T.MeshStandardMaterial({ map: makeFacadeTex(T, '#d8be98', '#22344a', 5, 6), roughness: 0.76 })
    const f2 = new T.MeshStandardMaterial({ map: makeFacadeTex(T, '#c89b82', '#1e2f42', 4, 5), roughness: 0.78 })
    const f3 = new T.MeshStandardMaterial({ map: makeFacadeTex(T, '#cfd4cf', '#25394f', 6, 7), roughness: 0.74 })
    for (const [bx, bz, bw, bd, bh, fm] of [
      [-98, -18, 44, 18, 19, f1], [98, -18, 44, 18, 19, f2],
      [-92, 92, 50, 17, 17, f3], [92, 92, 50, 17, 17, f1],
      [0, -78, 58, 19, 17, f2], [-152, 86, 46, 17, 20, f1], [152, 86, 46, 17, 16, f3],
    ]) {
      h.box(bw, bh, bd, bx, bh / 2, bz, fm)
      h.box(bw + 1.2, 1.2, bd + 1.2, bx, bh + 0.6, bz, 0x4b5158, 0.8)
    }
    for (let i = -5; i <= 5; i++) {
      const tx = i * 24
      if (abs(tx) < 12) continue
      const tyF = (C?.H ? C.H(wx + tx - C.ox, wz + 44 - C.oz) : baseY) - baseY
      const tyB = (C?.H ? C.H(wx + tx - C.ox, wz - 40 - C.oz) : baseY) - baseY
      h.tree(tx, 44, 1.25, tyF); h.tree(tx, -40, 1.35, tyB)
    }
    return container
  }

  // ===== 3. MOSCOW CORE: FULL SUNLIT TEXTURED 1-TO-1 CAPITAL =====
  function buildMoscow(T, root, env) {
    const cx = 659776, cz = -206028
    const h = helper(T, root, cx, cz, 0)
    const rel = (wx, wz) => [wx - cx, wz - cz]

    // 1. Blended aerial Moscow urban terrain (richer contrast, NO glare!)
    const groundMat = new T.MeshStandardMaterial({
      map: makeCityGroundTex(T), color: 0xb8beb4, roughness: 0.96, metalness: 0.0,
      polygonOffset: true, polygonOffsetFactor: 2,
    })
    h.add(new T.PlaneGeometry(36000, 36000), groundMat, -1800, 0.02, 800, -PI / 2, 0, 0)

    // 2. Real OSM Moskva River with crisp sapphire water & granite embankments
    const waterMat = new T.MeshStandardMaterial({
      color: 0x0f3e6e, metalness: 0.25, roughness: 0.30, envMap: env, envMapIntensity: 0.45,
      polygonOffset: true, polygonOffsetFactor: 1,
    })
    const quayMat = new T.MeshStandardMaterial({ color: 0x8a847a, roughness: 0.88, polygonOffset: true, polygonOffsetFactor: -1 })
    const data = Street.moscowData
    if (data?.river) {
      for (const seg of data.river) {
        for (let i = 0; i < seg.length - 1; i++) {
          const [x1, z1] = rel(seg[i][0], seg[i][1]), [x2, z2] = rel(seg[i + 1][0], seg[i + 1][1])
          const len = hypot(x2 - x1, z2 - z1), ang = atan2(z2 - z1, x2 - x1)
          const mx = (x1 + x2) / 2, mz = (z1 + z2) / 2
          h.add(new T.PlaneGeometry(len + 26, 148), quayMat, mx, 0.08, mz, -PI / 2, 0, -ang)
          h.add(new T.PlaneGeometry(len + 22, 128), waterMat, mx, 0.12, mz, -PI / 2, 0, -ang)
        }
      }
    }

    // 3. Real OSM Moscow avenues + M1 approach (with HORIZONTAL lanes repeated accurately!)
    const baseRoadTex = makeRoadTex(T)
    const roadMatPool = new Map()
    const getRoadMat = (rep) => {
      const k = Math.max(1, Math.round(rep))
      if (roadMatPool.has(k)) return roadMatPool.get(k)
      const tx = baseRoadTex.clone()
      tx.needsUpdate = true
      tx.repeat.set(k, 1)
      const rm = new T.MeshStandardMaterial({
        map: tx, roughness: 0.84, metalness: 0.04,
        polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
      })
      roadMatPool.set(k, rm)
      return rm
    }
    const drawRoads = (segs, width = 22) => {
      for (const seg of segs) {
        const pts = Array.isArray(seg[0]) ? seg : seg[2]
        if (!pts || pts.length < 2) continue
        for (let i = 0; i < pts.length - 1; i++) {
          const [x1, z1] = rel(pts[i][0], pts[i][1]), [x2, z2] = rel(pts[i + 1][0], pts[i + 1][1])
          if (abs(x1) > 18000 && abs(x2) > 18000) continue
          const len = hypot(x2 - x1, z2 - z1); if (len < 3) continue
          const ang = atan2(z2 - z1, x2 - x1)
          const rm = new T.Mesh(new T.PlaneGeometry(len + 4, width), getRoadMat(len / 34))
          rm.position.set((x1 + x2) / 2, 0.22, (z1 + z2) / 2)
          rm.rotation.set(-PI / 2, 0, -ang); rm.layers.enable(1); h.g.add(rm)
        }
      }
    }
    if (data?.mscRoads) drawRoads(data.mscRoads, 22)
    if (data?.m1) drawRoads(data.m1, 28)

    // 4. Red Square Dark Granite Cobblestones
    const plazaMat = new T.MeshStandardMaterial({
      map: makeCobbleTex(T), color: 0xa49e96, roughness: 0.90, metalness: 0.02,
      polygonOffset: true, polygonOffsetFactor: -3,
    })
    h.add(new T.PlaneGeometry(340, 128), plazaMat, 118, 0.27, -30, -PI / 2, 0, 0)

    // ===== 3A. МОСКОВСКИЙ КРЕМЛЬ И КРАСНАЯ ПЛОЩАДЬ =====
    const brickMat = new T.MeshStandardMaterial({ map: makeBrickTex(T, '#7e1e15', '#b8aca0', 8, 2), roughness: 0.88, metalness: 0.02 })
    const towerBrick = new T.MeshStandardMaterial({ map: makeBrickTex(T, '#852017', '#beb2a4', 2, 4), roughness: 0.86, metalness: 0.02 })
    const greenRoof = h.mat(0x135a33, 0.48, 0.2)
    const rubyMat = new T.MeshStandardMaterial({ color: 0xff2228, emissive: 0xff121a, emissiveIntensity: 2.3, roughness: 0.15, metalness: 0.3 })
    const palaceMat = new T.MeshStandardMaterial({ map: makeFacadeTex(T, '#f0d884', '#263442', 3, 12, true), roughness: 0.56, metalness: 0.05 })
    const gumMat = new T.MeshStandardMaterial({ map: makeFacadeTex(T, '#ebe0cc', '#2a3848', 4, 14, true), roughness: 0.62, metalness: 0.05 })
    const whiteTrim = h.mat(0xf4f0e6, 0.56, 0.04)

    const kWall = (x1, z1, x2, z2) => {
      const len = hypot(x2 - x1, z2 - z1), ang = atan2(z2 - z1, x2 - x1)
      const wg = new T.Group(); wg.position.set((x1 + x2) / 2, 0, (z1 + z2) / 2); wg.rotation.y = -ang
      h.box(len, 14.5, 5.2, 0, 7.25, 0, brickMat, 0.82, 0.04, 0, wg)
      h.box(len + 0.5, 0.9, 5.8, 0, 14.7, 0, whiteTrim, 0.6, 0.04, 0, wg)
      for (let m = -len / 2 + 4; m < len / 2 - 2; m += 5.4) h.box(2.6, 3.0, 1.5, m, 16.4, 1.85, towerBrick, 0.82, 0.04, 0, wg)
      h.g.add(wg)
    }
    const corners = [[-220, 190], [220, 190], [90, -210], [-190, -80]]
    for (let i = 0; i < corners.length; i++) kWall(corners[i][0], corners[i][1], corners[(i+1)%4][0], corners[(i+1)%4][1])

    const kremlinTower = (tx, tz, height, hasClock = false) => {
      h.box(16.5, height * 0.46, 16.5, tx, height * 0.23, tz, towerBrick)
      h.box(19.0, 2.2, 19.0, tx, height * 0.46, tz, whiteTrim)
      h.box(17.5, 1.4, 17.5, tx, height * 0.31, tz, whiteTrim)
      // Corner gothic turrets
      for (const [dx, dz] of [[-7, -7], [7, -7], [-7, 7], [7, 7]]) {
        h.cyl(0.8, 1.1, 7, 6, tx + dx, height * 0.49, tz + dz, whiteTrim)
        h.add(new T.ConeGeometry(1.1, 3.5, 6), greenRoof, tx + dx, height * 0.56, tz + dz)
      }
      if (hasClock) {
        const cm = new T.MeshBasicMaterial({ map: makeClockTex(T) })
        for (const [dx, dz, ry] of [[8.35, 0, PI/2], [-8.35, 0, -PI/2], [0, 8.35, 0], [0, -8.35, PI]]) {
          h.add(new T.PlaneGeometry(7.6, 7.6), cm, tx + dx, height * 0.39, tz + dz, 0, ry, 0)
        }
      }
      h.cyl(6.2, 7.8, height * 0.19, 8, tx, height * 0.56, tz, towerBrick)
      h.cyl(6.6, 6.6, 1.4, 8, tx, height * 0.65, tz, whiteTrim)
      h.add(new T.ConeGeometry(7.4, height * 0.32, 8), greenRoof, tx, height * 0.81, tz)
      const star = h.add(new T.OctahedronGeometry(2.6, 0), rubyMat, tx, height * 1.01, tz)
      star.scale.set(1, 1, 0.38)
    }
    kremlinTower(98, -28, 71, true) // Spasskaya
    kremlinTower(90, -180, 62, false) // Nikolskaya
    kremlinTower(-220, 190, 61, false) // Vodovzvodnaya
    kremlinTower(220, 190, 56, false) // Beklemishevskaya
    kremlinTower(-190, -80, 60, false) // Troitskaya

    // Grand Kremlin Palace + Ivan the Great Bell Tower
    h.box(128, 24, 34, -40, 12, 110, palaceMat)
    h.box(131, 2.2, 36.5, -40, 24.5, 110, greenRoof)
    h.box(46, 3.0, 38, -40, 26.8, 110, 0xf2c852, 0.25, 0.78)
    h.cyl(9.2, 10.6, 32, 8, 10, 16, 45, whiteTrim)
    h.cyl(7.6, 8.8, 24, 8, 10, 44, 45, whiteTrim)
    h.cyl(6.2, 7.2, 16, 8, 10, 64, 45, whiteTrim)
    h.cyl(6.5, 6.5, 3.5, 12, 10, 73.5, 45, 0xffd048, 0.2, 0.9)
    h.onionDome(10, 79, 45, 7.6, 1.04, 0xffd24a)

    // St. Basil's Cathedral — terracotta brick + white kokoshniks + spiral striped onion domes!
    const sbBrick = new T.MeshStandardMaterial({ map: makeBrickTex(T, '#8a2417', '#ded6ca', 3, 2), roughness: 0.84 })
    h.box(42, 4.0, 42, 156, 2.0, 105, whiteTrim)
    h.box(38, 15, 38, 156, 11.5, 105, sbBrick)
    h.box(40, 2.2, 40, 156, 19.2, 105, whiteTrim)
    h.add(new T.ConeGeometry(9.6, 28, 8), sbBrick, 156, 34, 105)
    h.onionDome(156, 50, 105, 4.0, 1.25, 0xffd24a)
    const domePairs = [
      ['#1a9c4f', '#f4f4ee'], ['#d82a26', '#f4f4ee'], ['#1e5ecc', '#ffd43c'], ['#18a888', '#ffd43c'],
      ['#cc388c', '#f4f4ee'], ['#e8681c', '#1c884c'], ['#246ae2', '#f2f6fa'], ['#1ca858', '#d82824'],
    ]
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * PI * 2, rad = i % 2 === 0 ? 15.5 : 11
      const dx = 156 + cos(a) * rad, dz = 105 + sin(a) * rad
      h.cyl(3.8, 4.3, 18, 10, dx, 22, dz, sbBrick)
      h.cyl(4.4, 4.4, 2.0, 10, dx, 30.8, dz, whiteTrim)
      const sm = new T.MeshStandardMaterial({ map: makeSpiralDomeTex(T, domePairs[i][0], domePairs[i][1]), roughness: 0.25, metalness: 0.25 })
      h.onionDome(dx, 33.8, dz, i % 2 === 0 ? 5.0 : 3.7, 1.18, sm)
    }

    // GUM (Beaux-Arts arcade + arched glass skylight), Historical Museum, Mausoleum, Zaryadye
    h.box(24, 22, 198, 218, 11, -30, gumMat)
    h.cyl(9.5, 9.5, 198, 16, 218, 22, -30, makeGlassMat(T, null, 0xa8d0ea, 0.55, 0.14, env)).rotation.x = PI / 2
    h.box(74, 24, 26, 112, 12, -195, brickMat)
    h.box(76, 1.8, 28, 112, 24.5, -195, whiteTrim)
    h.add(new T.ConeGeometry(8.5, 22, 4), h.mat(0xd4dee8, 0.45, 0.3), 82, 35, -195, 0, PI/4, 0)
    h.add(new T.ConeGeometry(8.5, 22, 4), h.mat(0xd4dee8, 0.45, 0.3), 142, 35, -195, 0, PI/4, 0)
    // Stepped porphyry Lenin's Mausoleum
    h.box(24, 4.2, 20, 116, 2.1, -18, 0x4e1418, 0.38, 0.25)
    h.box(17, 3.6, 15, 116, 6.0, -18, 0x1e1818, 0.28, 0.38)
    h.box(11, 2.4, 9.5, 116, 9.0, -18, 0x5c181c, 0.35, 0.25)
    // Zaryadye Concert Hall & curved Floating Bridge over Moskva River
    h.box(82, 6, 26, 245, 3, 165, makeGlassMat(T, null, 0x8cc2e6, 0.62, 0.14, env))
    h.box(14, 1.6, 96, 250, 10, 245, 0xa8b2be, 0.38, 0.45)
    h.box(1.2, 1.6, 96, 243.5, 11.4, 245, makeGlassMat(T, null, 0xaed4ec, 0.5, 0.1, env))
    h.box(1.2, 1.6, 96, 256.5, 11.4, 245, makeGlassMat(T, null, 0xaed4ec, 0.5, 0.1, env))
    for (let i = -5; i <= 5; i++) { h.tree(-252, i * 24, 1.45); h.tree(268, 125 + i * 16, 1.2) }

    // ===== 3B. МОСКВА-СИТИ (CURTAIN-WALL SKYSCRAPERS — CLEAR STREET CORRIDOR!) =====
    const [mcx, mcz] = rel(654286, -205539)
    const blueCW = makeGlassMat(T, makeCurtainWallTex(T, '#52a4e0', '#184b82', '#d2e8ff'), 0xffffff, 0.72, 0.12, env, 0x0c2c48, 0.14)
    const silverCW = makeGlassMat(T, makeCurtainWallTex(T, '#b8d4ec', '#466a8e', '#eef6ff'), 0xffffff, 0.76, 0.10, env, 0x102438, 0.10)
    const goldCW = makeGlassMat(T, makeCurtainWallTex(T, '#ffce6e', '#a85a12', '#fff0be', '#fff4cc'), 0xffffff, 0.78, 0.12, env, 0x622e00, 0.22)
    const darkCW = makeGlassMat(T, makeCurtainWallTex(T, '#346496', '#0e2848', '#8ab4e0'), 0xffffff, 0.78, 0.11, env, 0x0a1c32, 0.16)

    // Federation East (374m) & West (242m)
    h.cyl(22, 34, 374, 24, mcx + 55, 187, mcz - 55, blueCW)
    h.cyl(23, 23, 8, 24, mcx + 55, 374, mcz - 55, 0xd8e8f8, 0.25, 0.85)
    h.cyl(17, 27, 242, 24, mcx - 12, 121, mcz - 35, blueCW)
    // Mercury City Gold (339m)
    h.box(46, 220, 42, mcx + 150, 110, mcz - 90, goldCW)
    h.box(38, 80, 34, mcx + 150, 260, mcz - 90, goldCW)
    h.box(26, 42, 26, mcx + 150, 320, mcz - 90, goldCW)
    // Oko Towers (354m / 245m)
    h.box(38, 354, 42, mcx - 135, 177, mcz - 65, darkCW, 0.1, 0.8, 0.35)
    h.box(32, 245, 34, mcx - 185, 122, mcz - 10, darkCW, 0.1, 0.8, 0.35)
    // Evolution Tower — smooth 32-tier twisted double-helix glass ribbon!
    for (let s = 0; s < 32; s++) h.box(40, 8.2, 40, mcx + 68, 4.1 + s * 7.8, mcz + 92, silverCW, 0.1, 0.8, s * 0.095)
    // City of Capitals — iconic shifted cantilevered cubes!
    h.box(44, 96, 44, mcx - 55, 48, mcz + 82, silverCW)
    h.box(42, 92, 42, mcx - 42, 142, mcz + 94, silverCW)
    h.box(40, 110, 40, mcx - 56, 243, mcz + 80, silverCW)
    // Imperia (239m) & Eurasia (309m)
    h.cyl(24, 28, 239, 20, mcx + 165, 119, mcz + 65, silverCW)
    h.box(48, 309, 32, mcx - 215, 154, mcz - 140, blueCW)
    // Bagration Bridge with twin concrete piers grounded IN THE RIVER (zero floating slab!)
    h.box(22, 11, 218, mcx + 60, 16, mcz + 260, silverCW)
    h.box(24, 2.2, 220, mcx + 60, 10, mcz + 260, 0xc2cbd4, 0.5, 0.25)
    for (const pz of [185, 335]) h.box(16, 18, 12, mcx + 60, 8, mcz + pz, 0xb8c0c8, 0.72, 0.08)
    // Afimall tucked NORTH of the road so car spawns on clear Presnenskaya Embankment!
    h.box(165, 28, 92, mcx, 14, mcz - 165, darkCW)

    // ===== 3C. МГУ (240м — DETAILED STALINIST LIMESTONE + COLONNADE + REFLECTION POOL) =====
    const [mx, mz] = rel(653873, -200360)
    const msuMat = new T.MeshStandardMaterial({ map: makeFacadeTex(T, '#e6d8bc', '#1e3044', 12, 10), roughness: 0.62, metalness: 0.06 })
    h.box(192, 46, 48, mx, 23, mz, msuMat)
    h.box(94, 126, 56, mx, 63, mz, msuMat)
    h.box(50, 180, 48, mx, 90, mz, msuMat)
    h.box(28, 206, 28, mx, 103, mz, msuMat)
    h.add(new T.ConeGeometry(13.5, 40, 4), h.mat(0xf2c852, 0.22, 0.85), mx, 226, mz, 0, PI/4, 0)
    h.add(new T.OctahedronGeometry(3.6, 0), h.mat(0xffda58, 0.14, 0.9, 0xaa7000, 0.85), mx, 249, mz)
    for (const sx of [-84, 84]) {
      h.box(28, 78, 32, mx + sx, 39, mz + 10, msuMat)
      h.add(new T.ConeGeometry(8.5, 24, 4), h.mat(0x888074), mx + sx, 90, mz + 10, 0, PI/4, 0)
    }
    // Forecourt granite pool + Sparrow Hills park avenue
    h.box(130, 0.35, 36, mx, 0.22, mz + 52, waterMat)
    for (let i = -5; i <= 5; i++) h.tree(mx + i * 24, mz + 82, 1.75)

    // ===== 3D. ОСТАНКИНСКАЯ ТЕЛЕБАШНЯ (540м) И ВДНХ (107м РАКЕТА) =====
    const [ox, oz] = rel(659179, -213340)
    // 10-leg flared skirt base
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * PI * 2
      const leg = h.cyl(2.6, 4.4, 68, 8, ox + cos(a) * 20, 32, oz + sin(a) * 20, 0xe4e8ef, 0.55, 0.15)
      leg.rotation.z = cos(a) * 0.28; leg.rotation.x = -sin(a) * 0.28
    }
    h.cyl(3.8, 17, 385, 24, ox, 192.5, oz, 0xedf0f5, 0.52, 0.15)
    h.cyl(16.5, 16.5, 26, 28, ox, 344, oz, blueCW)
    h.cyl(19.5, 19.5, 3.0, 28, ox, 330, oz, 0x8d97a4, 0.4, 0.5)
    h.cyl(19.5, 19.5, 3.0, 28, ox, 358, oz, 0x8d97a4, 0.4, 0.5)
    // Red-white striped antenna mast
    for (let s = 0; s < 6; s++) h.cyl(3.8 - s * 0.42, 4.2 - s * 0.42, 26, 12, ox, 398 + s * 26, oz, s % 2 ? 0xf6f8fc : 0xde2c2c, 0.35, 0.35)
    for (const by of [360, 440, 540]) h.add(new T.SphereGeometry(2.8, 10, 10), rubyMat, ox, by, oz)

    const [vx, vz] = rel(660603, -214474)
    const titan = h.mat(0xdce6f0, 0.18, 0.88)
    h.box(14, 112, 10, vx, 52, vz, titan).rotation.z = -0.32
    h.cyl(0.6, 2.8, 18, 12, vx + 18, 108, vz, 0xf2f6fa, 0.16, 0.92).rotation.z = -0.32
    h.box(48, 30, 12, vx + 58, 15, vz + 22, new T.MeshStandardMaterial({ map: makeFacadeTex(T, '#f0e2c0', '#3a4654', 2, 5), roughness: 0.6 }))
    h.box(12, 20, 14, vx + 58, 10, vz + 22, 0x222a34)
    h.cyl(3, 5, 18, 8, vx + 58, 39, vz + 22, 0xffd04a, 0.2, 0.9)

    // ===== 3E. ХРАМ ХРИСТА СПАСИТЕЛЯ, БОЛЬШОЙ, ПАРК ГОРЬКОГО, ЛУЖНИКИ, МИД, УКРАИНА =====
    const [hx, hz] = rel(658740, -204770)
    const hhsMat = new T.MeshStandardMaterial({ map: makeFacadeTex(T, '#f6f2e8', '#2a3848', 3, 6, true), roughness: 0.56 })
    h.box(68, 36, 68, hx, 18, hz, hhsMat)
    h.cyl(16, 16, 26, 24, hx, 49, hz, 0xf8f6f0)
    h.onionDome(hx, 69, hz, 17, 0.88, 0xffd24a)
    for (const [dx, dz] of [[-24, -24], [24, -24], [-24, 24], [24, 24]]) h.onionDome(hx + dx, 46, hz + dz, 7.6, 0.9, 0xffd24a)

    const [bx, bz] = rel(659630, -206860)
    h.box(74, 28, 52, bx, 14, bz, palaceMat)
    for (let i = -3; i <= 3; i++) h.cyl(1.4, 1.5, 22, 12, bx + i * 6.5, 11, bz + 27, whiteTrim)
    h.box(50, 5, 10, bx, 24.5, bz + 27, whiteTrim)
    h.box(8, 5, 4, bx, 29.5, bz + 27, 0xffd048, 0.2, 0.9)

    const [gx, gz] = rel(658628, -203516)
    h.box(68, 22, 14, gx, 11, gz, new T.MeshStandardMaterial({ map: makeFacadeTex(T, '#f2e8d2', '#283444', 2, 8), roughness: 0.6 }))
    h.box(22, 16, 16, gx, 8, gz, 0x202830)
    for (const py of [-60, 60]) {
      h.box(10, 46, 10, gx - 240, 23, gz + py, 0x6c88a4)
      h.box(10, 46, 10, gx - 110, 23, gz + py, 0x6c88a4)
    }

    const [lx, lz] = rel(655580, -201620)
    h.cyl(126, 134, 34, 36, lx, 17, lz, new T.MeshStandardMaterial({ map: makeFacadeTex(T, '#eae0cf', '#2a3644', 3, 18, true), roughness: 0.68 }))
    h.cyl(96, 96, 35, 32, lx, 17.5, lz, 0x2b7a40)

    for (const [tx, tz, ht] of [[657450, -205310, 172], [656220, -205720, 206]]) {
      const [rx, rz] = rel(tx, tz)
      h.box(74, ht * 0.42, 42, rx, ht * 0.21, rz, msuMat)
      h.box(38, ht * 0.72, 34, rx, ht * 0.36, rz, msuMat)
      h.add(new T.ConeGeometry(11, ht * 0.28, 4), h.mat(0xd8ccb4), rx, ht * 0.86, rz, 0, PI/4, 0)
    }

    // 45+ varied Moscow skyline context blocks (Stalinist ochre, terracotta, modern glass!)
    const stMat = new T.MeshStandardMaterial({ map: makeFacadeTex(T, '#e2cfb0', '#203248', 9, 8), roughness: 0.70, metalness: 0.06 })
    const tcMat = new T.MeshStandardMaterial({ map: makeFacadeTex(T, '#c89b82', '#1e3044', 7, 7), roughness: 0.74, metalness: 0.05 })
    const mdMat = new T.MeshStandardMaterial({ map: makeCurtainWallTex(T, '#8db4d8', '#2a4d72', '#d2e6f8'), roughness: 0.28, metalness: 0.55, envMap: env })
    for (let i = 0; i < 4; i++) h.box(22, 86, 62, -1650 - i * 195, 43, -180, mdMat, 0.3, 0.5, 0.14)
    ;[
      [-600, -520, 95, 36, 48], [-450, -680, 74, 42, 46], [-280, -820, 82, 46, 48],
      [-740, -140, 110, 34, 42], [-960, -280, 92, 48, 52], [-1120, 220, 88, 36, 48],
      [-1360, 420, 120, 38, 52], [440, -480, 90, 36, 48], [620, -240, 110, 34, 56],
      [680, 180, 95, 32, 48], [460, 560, 110, 38, 48], [-320, 620, 120, 40, 46],
      [-720, 580, 100, 34, 48], [-1520, -520, 110, 42, 52], [-1850, -620, 95, 36, 46],
      [-2320, -140, 130, 46, 58], [-2760, 120, 120, 38, 56], [-3240, 200, 140, 44, 54],
      [-3780, -120, 110, 52, 60], [-4240, 280, 130, 42, 50], [-4900, 420, 115, 48, 52],
      [340, -780, 86, 42, 52], [860, -540, 105, 46, 48], [1080, -120, 120, 38, 58],
      [980, 360, 110, 32, 52], [320, 820, 128, 44, 56], [-120, 920, 105, 38, 50],
      [-980, 820, 116, 40, 54], [-1480, 920, 130, 42, 48], [-2040, 840, 112, 48, 52],
      [-2560, 640, 124, 36, 58], [-3480, -480, 118, 46, 52], [-4180, -420, 128, 54, 54],
      [-4720, -540, 120, 48, 52], [-5120, -180, 104, 64, 50], [-5680, 120, 120, 48, 56],
      [-5840, 820, 110, 52, 48], [-5180, 1120, 135, 46, 54], [-4420, 1260, 124, 40, 50],
    ].forEach(([bx0, bz0, bw, bh, bd], i) => h.box(bw, bh, bd, bx0, bh / 2, bz0, i % 3 === 0 ? mdMat : i % 3 === 1 ? tcMat : stMat))

    return h.g
  }

  function buildM1Hub(T, root, wx, wz, C, title, sub, isMkad = false) {
    const roadAng = nearestM1Angle(wx, wz)
    const baseY = C?.H ? C.H(wx - C.ox, wz - C.oz) : 0
    const container = new T.Group(); container.position.set(wx, 0, wz); root.add(container)
    container.add(buildTerrainRoad(T, C, wx, wz, roadAng, 1800, 28, 52, 0.34))
    const h = helper(T, container, 0, 0, baseY)
    h.g.rotation.y = -roadAng
    h.cyl(0.45, 0.52, 9.5, 10, 0, 4.75, -14, 0xd8dfe8, 0.3, 0.7)
    h.cyl(0.45, 0.52, 9.5, 10, 0, 4.75, 14, 0xd8dfe8, 0.3, 0.7)
    h.box(0.55, 0.55, 29, 0, 9.0, 0, 0xd8dfe8, 0.3, 0.7)
    h.sign(title, 20, 4.0, 0, 8.8, 0, -PI / 2, '#fff', isMkad ? '#0e4fa8' : '#18723a', sub)
    return container
  }

  let rusRoot = null, sunLight = null, hemiLight = null
  let built = {}, lastToastZone = ''

  function ensureLights(T, scene) {
    if (sunLight) return
    hemiLight = new T.HemisphereLight(0xb8d8f8, 0x3b4438, 0.58)
    sunLight = new T.DirectionalLight(0xfff0d6, 1.38)
    sunLight.position.set(-2200, 2600, 1800)
    scene.add(hemiLight, sunLight)
  }

  function updateRussianHud(wx, wz) {
    const stB = document.querySelector('#st b'), stS = document.querySelector('#st span')
    if (!stB || !stS || wx < 221000) return
    let best = null, bd = 1e9
    for (const p of POIS) {
      const d = hypot(p.x - wx, p.z - wz)
      if (d < bd) { bd = d; best = p }
    }
    if (best && bd < 6000) {
      stB.textContent = best.name
      stS.textContent = best.sub
    } else if (wx > 642000) {
      stB.textContent = 'Москва'
      stS.textContent = 'Россия · Столица'
    } else {
      stB.textContent = 'Трасса М1 «Беларусь»'
      stS.textContent = `Россия · ${Math.round(hypot(659776 - wx, -206028 - wz) / 1000)} км до Кремля`
    }
  }

  Street.updateRussia = (p, C) => {
    const api = window.__g
    if (!api?.THREE || !api?.scene) return
    const T = api.THREE
    if (!rusRoot) {
      rusRoot = new T.Group(); rusRoot.name = 'russiaWorld'; api.scene.add(rusRoot)
    }
    const wx = p.x + C.ox, wz = p.z + C.oz
    const inRussia = wx > 218000
    rusRoot.position.set(-C.ox, 0, -C.oz)

    if (inRussia) {
      ensureLights(T, api.scene)
      const night = api.U?.uNight?.value ?? 0
      if (sunLight && hemiLight) {
        sunLight.visible = hemiLight.visible = true
        sunLight.intensity = 0.2 + (1 - night) * 1.18
        hemiLight.intensity = 0.26 + (1 - night) * 0.34
        hemiLight.color.setHex(night > 0.6 ? 0x486488 : 0xb8d8f8)
      }
      updateRussianHud(wx, wz)
    } else if (sunLight) {
      sunLight.visible = hemiLight.visible = false
    }

    const env = api.scene.environment || null
    if (!built.border && hypot(wx - 223620, wz + 86905) < 3500)
      built.border = buildBorderCheckpoint(T, rusRoot, 223620, -86905, C, env)
    if (!built.smolensk && hypot(wx - 294083, wz + 98085) < 3800)
      built.smolensk = buildSmolensk(T, rusRoot, 294083, -98085, C)
    if (!built.vyazma && hypot(wx - 441646, wz + 145627) < 3800)
      built.vyazma = buildM1Hub(T, rusRoot, 441646, -145627, C, 'ВЯЗЬМА · М1 «БЕЛАРУСЬ»', 'МОСКВА 218 км · СМОЛЕНСК 165 км')
    if (!built.mozhaisk && hypot(wx - 555397, wz + 178133) < 3800)
      built.mozhaisk = buildM1Hub(T, rusRoot, 555397, -178133, C, 'МОЖАЙСК · МОСКОВСКАЯ ОБЛ.', 'МОСКВА 102 км · ВЯЗЬМА 116 км')
    if (!built.odintsovo && hypot(wx - 636367, wz + 197693) < 3800)
      built.odintsovo = buildM1Hub(T, rusRoot, 636367, -197693, C, 'ОДИНЦОВО → МКАД', 'ДО МОСКВЫ 8 км · МОЖАЙСКОЕ ШОССЕ')
    if (!built.mkad && hypot(wx - 644061, wz + 201827) < 4200)
      built.mkad = buildM1Hub(T, rusRoot, 644061, -201827, C, 'МОСКВА · МКАД 55 км', 'КУТУЗОВСКИЙ → МОСКВА-СИТИ → КРЕМЛЬ', true)
    if (!built.moscow && hypot(wx - 658000, wz + 205000) < 28000)
      built.moscow = buildMoscow(T, rusRoot, env)

    if (wx > 402000 && p.y < 0.05) p.y = 0.05

    let zone = ''
    if (wx > 642000) zone = '🇷🇺 МОСКВА'
    else if (wx > 224200 && wx < 229000) zone = '🇷🇺 РОССИЯ · ГРАНИЦА'
    else if (wx > 290000 && wx < 299000) zone = '🇷🇺 СМОЛЕНСК'
    else if (wx < 222500 && wx > 218000) zone = '🇧🇾 БЕЛАРУСЬ'
    if (zone && zone !== lastToastZone) {
      lastToastZone = zone
      api.toast?.(
        zone,
        zone === '🇷🇺 МОСКВА' ? 'Столица России · Кремль, Москва-Сити, МГУ, Останкино'
          : zone === '🇷🇺 РОССИЯ · ГРАНИЦА' ? 'МАПП Красная Горка · Добро пожаловать в РФ!'
          : zone === '🇷🇺 СМОЛЕНСК' ? 'Успенский собор · Трасса М1 «Беларусь»'
          : 'Добро пожаловать в Республику Беларусь!',
        3.2,
      )
    }
  }
})()
