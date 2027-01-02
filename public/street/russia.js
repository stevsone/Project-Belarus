// Russia & Moscow 1:1 Expansion (Phase 9 AAA Instanced PBR + Live Planar Reflection Overhaul):
// - TRUE THREE.InstancedMesh & merged BufferGeometry batching:
//   * 700+ Moscow OSM roads + M1 segments -> 1 merged BufferGeometry draw call w/ PBR asphalt normalMap + roughnessMap!
//   * Moskva River -> 1 merged water mesh w/ LIVE PLANAR REFLECTIONS (uRefl / uReflM) + animated waves + sun glint!
//   * Kremlin wall merlons (~180), Moscow street trees (~120 -> 480 parts), glowing streetlamps (64),
//     and 45+ context skyline blocks -> InstancedMesh batches!
// - Full Sobel PBR normalMap + roughnessMap materials from Street.pbr across Kremlin brick, Red Square granite cobbles,
//   Stalinist limestone (MSU, MID, Ukraine), GUM arcades, and Moscow-City mirror curtain walls!
// - Flush Красная Горка border apron (zero terrain seam) + glowing emissive Kremlin ruby stars & Moscow-City LEDs for Bloom!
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
    { id: 'kremlin',    cat: 'moscow', name: 'Кремль и Красная площадь',      sub: 'Москва · Спасская башня, ГУМ', x: 659930, z: -206010, a: -1.75 },
    { id: 'mcity',      cat: 'moscow', name: 'Москва-Сити (ММДЦ)',            sub: 'Федерация · Око · Эволюция',   x: 654375, z: -205495, a: -1.65 },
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
  const rng = (s) => { const x = Math.sin(s * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x) }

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
      gr.addColorStop(0, 'rgba(255,255,255,0.14)'); gr.addColorStop(1, 'rgba(0,0,0,0.22)')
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

  function makeCityGroundTex(T) {
    return mkTex(T, '__mGroundV3', 512, 512, (g, w, h) => {
      g.fillStyle = '#535c51'; g.fillRect(0, 0, w, h)
      for (let i = 0; i < 180; i++) {
        const x = rng(i * 5.1) * w, y = rng(i * 7.3) * h
        const rw = 26 + rng(i * 2.9) * 88, rh = 26 + rng(i * 3.1) * 88
        const pick = rng(i * 11.7)
        g.fillStyle = pick < 0.36 ? 'rgba(60,88,52,0.44)' : pick < 0.68 ? 'rgba(90,94,92,0.42)' : 'rgba(80,78,72,0.38)'
        g.fillRect(x - rw / 2, y - rh / 2, rw, rh)
      }
      g.strokeStyle = 'rgba(48,52,58,0.34)'; g.lineWidth = 3
      for (let i = 0; i < 14; i++) {
        const p = rng(i * 17.3) * w
        g.beginPath(); g.moveTo(p, 0); g.lineTo(p + (rng(i) - 0.5) * 40, h); g.stroke()
        g.beginPath(); g.moveTo(0, p); g.lineTo(w, p + (rng(i + 5) - 0.5) * 40); g.stroke()
      }
      for (let i = 0; i < 2600; i++) {
        const v = 66 + rng(i * 4.1) * 34
        g.fillStyle = rng(i * 9.3) < 0.45 ? `rgba(${(v-12)|0},${(v+10)|0},${(v-16)|0},0.22)` : `rgba(${v|0},${v|0},${(v+3)|0},0.16)`
        g.fillRect(rng(i * 1.7) * w, rng(i * 2.3) * h, 4, 4)
      }
    }, 38, 38)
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

  // PBR material constructors backed by Street.pbr Sobel normalMap + roughnessMap!
  function pbrBrickMat(T, base = '#822017', mortar = '#bfb3a6', rx = 6, ry = 2) {
    const s = Street.pbr?.brick(T, base, mortar, rx, ry)
    if (s) return new T.MeshStandardMaterial({ map: s.map, normalMap: s.normalMap, normalScale: new T.Vector2(1.1, 1.1), roughnessMap: s.roughnessMap, roughness: 0.92, metalness: 0.03 })
    return new T.MeshStandardMaterial({ color: base, roughness: 0.88 })
  }

  function pbrFacadeMat(T, baseHex, winHex, rows = 9, cols = 6, arch = false, rx = 1, ry = 1, env = null) {
    const s = Street.pbr?.facade(T, baseHex, winHex, rows, cols, arch, rx, ry)
    if (s) return new T.MeshStandardMaterial({ map: s.map, normalMap: s.normalMap, normalScale: new T.Vector2(0.95, 0.95), roughnessMap: s.roughnessMap, roughness: 0.95, metalness: 0.14, envMap: env, envMapIntensity: 0.9 })
    return new T.MeshStandardMaterial({ color: baseHex, roughness: 0.65 })
  }

  function pbrCurtainMat(T, cTop, cBot, mullion, glow, env, em = 0, ei = 0, rx = 2, ry = 3) {
    const s = Street.pbr?.curtainWall(T, cTop, cBot, mullion, glow, rx, ry)
    const m = new T.MeshStandardMaterial({
      color: 0xffffff,
      map: s?.map || null,
      normalMap: s?.normalMap || null,
      normalScale: new T.Vector2(0.85, 0.85),
      roughnessMap: s?.roughnessMap || null,
      metalness: 0.42, roughness: 0.34, envMap: env, envMapIntensity: 1.45,
    })
    if (em) { m.emissive = new T.Color(em); m.emissiveIntensity = ei }
    return m
  }

  function pbrAsphaltMat(T, rx = 1, ry = 1, withLanes = true) {
    const s = Street.pbr?.asphalt(T, rx, ry, withLanes)
    return new T.MeshStandardMaterial({
      map: s?.map || null,
      normalMap: s?.normalMap || null,
      normalScale: new T.Vector2(0.22, 0.22),
      roughnessMap: s?.roughnessMap || null,
      roughness: 0.96, metalness: 0.02, side: T.DoubleSide,
      polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3,
    })
  }

  function makeGlassMat(T, tint, metal = 0.70, rough = 0.12, env = null, em = 0, ei = 0) {
    const m = new T.MeshStandardMaterial({ color: tint, metalness: metal, roughness: rough, envMap: env, envMapIntensity: 1.55 })
    if (em) { m.emissive = new T.Color(em); m.emissiveIntensity = ei }
    return m
  }

  // TRUE Live Planar Reflection Water Shader for Moskva River & MSU Pool (samples live uRefl / uReflM!)
  function makeLivePlanarWaterMat(T) {
    const U = window.__g?.U
    return new T.ShaderMaterial({
      side: T.DoubleSide,
      uniforms: {
        uTime: U?.uTime || { value: 0 },
        uRefl: U?.uRefl || { value: null },
        uReflM: U?.uReflM || { value: new T.Matrix4() },
        uSunD: U?.uSunD || { value: new T.Vector3(-0.5, 0.5, 0.7).normalize() },
        uSun: U?.uSun || { value: 1.0 },
        uNight: U?.uNight || { value: 0.0 },
        uFog: U?.uFog || { value: 0.0008 },
        uSkyHor: U?.uSkyHor || { value: new T.Color(0x9ec0de) },
        uSkyTop: U?.uSkyTop || { value: new T.Color(0x285696) },
      },
      polygonOffset: true,
      polygonOffsetFactor: -1,
      vertexShader: `
        varying vec3 vWorldPos;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform float uTime, uSun, uNight, uFog;
        uniform sampler2D uRefl;
        uniform mat4 uReflM;
        uniform vec3 uSunD, uSkyHor, uSkyTop;
        varying vec3 vWorldPos;
        void main() {
          vec2 p = vWorldPos.xz;
          vec3 V = normalize(cameraPosition - vWorldPos);
          float d = length(cameraPosition - vWorldPos);
          // Multi-frequency animated river ripples
          float w1 = sin(p.x * 0.28 + uTime * 1.35 + sin(p.y * 0.19) * 1.4);
          float w2 = cos(p.y * 0.36 - uTime * 1.12 + cos(p.x * 0.22) * 1.2);
          float w3 = sin((p.x + p.y) * 0.62 + uTime * 2.1) * 0.5;
          vec3 N = normalize(vec3((w1 + w3) * 0.06, 1.0, (w2 - w3) * 0.06));
          float nv = max(dot(N, V), 0.0);
          float fres = clamp(0.14 + 0.86 * pow(1.0 - nv, 3.5), 0.0, 0.96);

          // Sample REAL live planar reflection buffer (buildings, Kremlin, Moscow-City, sky!)
          vec3 R = reflect(-V, N);
          R.y = abs(R.y) + 0.02;
          vec3 skyR = mix(uSkyHor, uSkyTop, smoothstep(0.0, 0.55, R.y));
          vec4 q = uReflM * vec4(vWorldPos + vec3(N.x * 16.0, 0.0, N.z * 16.0), 1.0);
          vec2 uv = q.xy / max(q.w, 0.01);
          float inBounds = smoothstep(0.0, 0.06, min(min(uv.x, 1.0 - uv.x), min(uv.y, 1.0 - uv.y))) * step(0.01, q.w);
          vec3 liveRefl = min(texture2D(uRefl, clamp(uv, 0.002, 0.998)).rgb, vec3(5.0));
          float hasRefl = smoothstep(0.02, 0.12, dot(liveRefl, vec3(0.33)));
          vec3 reflCol = mix(skyR, liveRefl, inBounds * hasRefl * 0.88);

          // Deep Moscow River sapphire body + sunlit specular sparkles
          vec3 deepCol = mix(vec3(0.025, 0.13, 0.30), vec3(0.010, 0.032, 0.075), uNight);
          vec3 col = mix(deepCol, reflCol, clamp(fres * 0.92, 0.0, 0.95));
          col += vec3(0.04, 0.09, 0.14) * max(0.0, w1 * w2) * (1.0 - uNight);
          if (uSun > 0.01) {
            vec3 H = normalize(V + normalize(uSunD));
            float spec = pow(max(dot(N, H), 0.0), 180.0);
            col += vec3(1.0, 0.90, 0.72) * spec * uSun * 2.8;
          }
          float fogF = 1.0 - exp(-d * uFog * 0.45);
          col = mix(col, uSkyHor, clamp(fogF, 0.0, 0.82));
          gl_FragColor = vec4(col, 1.0);
        }
      `,
    })
  }

  // Merge polyline strips (roads or river) into a SINGLE BufferGeometry (700+ draw calls -> 1!)
  function buildMergedRibbon(T, segList, relFn, width, yElev, uvLenScale, maxDist = 18500) {
    const pos = [], nrm = [], uvs = [], idx = []
    let vCount = 0
    for (const seg of segList) {
      const pts = Array.isArray(seg[0]) ? seg : seg[2]
      if (!pts || pts.length < 2) continue
      for (let i = 0; i < pts.length - 1; i++) {
        const [x1, z1] = relFn(pts[i][0], pts[i][1])
        const [x2, z2] = relFn(pts[i + 1][0], pts[i + 1][1])
        if (abs(x1) > maxDist && abs(x2) > maxDist) continue
        const dx = x2 - x1, dz = z2 - z1
        const len = hypot(dx, dz)
        if (len < 2.5) continue
        const fx = dx / len, fz = dz / len
        const rx = -fz * (width * 0.5), rz = fx * (width * 0.5)
        const pad = 2.2
        const ax = x1 - fx * pad, az = z1 - fz * pad
        const bx = x2 + fx * pad, bz = z2 + fz * pad
        const uLen = (len + pad * 2) / uvLenScale
        pos.push(
          ax - rx, yElev, az - rz,
          ax + rx, yElev, az + rz,
          bx - rx, yElev, bz - rz,
          bx + rx, yElev, bz + rz,
        )
        for (let k = 0; k < 4; k++) nrm.push(0, 1, 0)
        uvs.push(0, 0, 0, 1, uLen, 0, uLen, 1)
        // Correct CCW upward-facing (+Y) winding order!
        idx.push(vCount, vCount + 1, vCount + 2, vCount + 1, vCount + 3, vCount + 2)
        vCount += 4
      }
    }
    const geo = new T.BufferGeometry()
    geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
    geo.setAttribute('normal', new T.Float32BufferAttribute(nrm, 3))
    geo.setAttribute('uv', new T.Float32BufferAttribute(uvs, 2))
    geo.setIndex(idx)
    return geo
  }

  // Instanced Mesh Batch Helper (packs boxes / trees / lamps / merlons into single GPU InstancedMesh calls!)
  function createInstancer(T, parent) {
    const _m = new T.Matrix4()
    const _p = new T.Vector3()
    const _q = new T.Quaternion()
    const _e = new T.Euler()
    const _s = new T.Vector3()
    const _c = new T.Color()
    const buckets = new Map()
    return {
      push(key, geo, mat, x, y, z, sx = 1, sy = 1, sz = 1, ry = 0, colorHex = null) {
        let b = buckets.get(key)
        if (!b) { b = { geo, mat, items: [] }; buckets.set(key, b) }
        b.items.push([x, y, z, sx, sy, sz, ry, colorHex])
      },
      flush() {
        for (const b of buckets.values()) {
          if (!b.items.length) continue
          const inst = new T.InstancedMesh(b.geo, b.mat, b.items.length)
          let hasCol = false
          for (let i = 0; i < b.items.length; i++) {
            const [x, y, z, sx, sy, sz, ry, col] = b.items[i]
            _p.set(x, y, z); _e.set(0, ry, 0); _q.setFromEuler(_e); _s.set(sx, sy, sz)
            _m.compose(_p, _q, _s)
            inst.setMatrixAt(i, _m)
            if (col !== null) { hasCol = true; _c.setHex(col); inst.setColorAt(i, _c) }
          }
          inst.instanceMatrix.needsUpdate = true
          if (hasCol && inst.instanceColor) inst.instanceColor.needsUpdate = true
          inst.layers.enable(1)
          parent.add(inst)
        }
        buckets.clear()
      },
    }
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
    const inst = createInstancer(T, g)
    const trunkGeo = new T.CylinderGeometry(0.24, 0.42, 3.8, 6)
    const crownGeo = new T.DodecahedronGeometry(2.0, 1)
    const trunkMat = mat(0x563f2a, 0.92, 0.02)
    const crownMat = new T.MeshStandardMaterial({ color: 0xffffff, roughness: 0.92, metalness: 0.02 })
    const treeCols = [0x2e6429, 0x3f7832, 0x538638, 0x678834]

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
    // Instanced trees (1 draw call for all trunks + 1 draw call for all foliage crowns!)
    const tree = (tx, tz, sc = 1.0, ty = 0) => {
      inst.push('__trunks', trunkGeo, trunkMat, tx, ty + 1.9 * sc, tz, sc, sc, sc, 0, null)
      for (let i = 0; i < 3; i++) {
        const a = (i * 2.1) + (tx + tz) * 0.13
        const s = (1.05 - i * 0.12) * sc
        inst.push(
          '__crowns', crownGeo, crownMat,
          tx + cos(a) * 0.9 * sc, ty + (4.2 + i * 1.05) * sc, tz + sin(a) * 0.9 * sc,
          s * 1.08, s * 0.88, s * 1.02, a, treeCols[(abs((tx | 0) + i)) % treeCols.length],
        )
      }
    }
    return {
      g, add, box, cyl, tree, onionDome, mat, inst,
      sign: (t, w, h, x, y, z, ry, fg = '#fff', bg = '#0e4a8c', sub = '') => {
        const sm = new T.MeshBasicMaterial({ map: makeSignTex(T, t, fg, bg, sub), side: T.FrontSide })
        const back = new T.MeshBasicMaterial({ color: 0x262c34, side: T.FrontSide })
        const f = add(new T.PlaneGeometry(w, h), sm, x, y, z, 0, ry, 0, g)
        add(new T.PlaneGeometry(w, h), back, x - sin(ry) * 0.08, y, z - cos(ry) * 0.08, 0, ry + PI, 0, g)
        return f
      },
    }
  }

  function buildTerrainRoad(T, C, cx, cz, yaw, len, width, segs = 60, yOff = 0.34) {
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
    const m = new T.Mesh(geo, pbrAsphaltMat(T, 1, 1, true))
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

  // Exact M1 Highway Z coordinate lookup for any world X (used by M1 semi-truck convoy & road spawns!)
  Street.m1CenterZ = (wx) => {
    const segs = Street.moscowData?.m1
    if (segs) {
      let bestZ = null, bestDx = 1e12
      for (const seg of segs) {
        const pts = Array.isArray(seg[0]) ? seg : seg[2]
        if (!pts || pts.length < 2) continue
        for (let i = 0; i < pts.length - 1; i++) {
          const x0 = pts[i][0], z0 = pts[i][1], x1 = pts[i + 1][0], z1 = pts[i + 1][1]
          const lo = min(x0, x1), hi = max(x0, x1)
          if (wx >= lo && wx <= hi && hi - lo > 0.5) {
            const t = (wx - x0) / (x1 - x0)
            return z0 + (z1 - z0) * t
          }
          const dx = abs((x0 + x1) * 0.5 - wx)
          if (dx < bestDx) { bestDx = dx; bestZ = (z0 + z1) * 0.5 }
        }
      }
      if (bestZ !== null) return bestZ
    }
    const t = max(0, min(1, (wx - 223620) / (644061 - 223620)))
    return -86905 + (-201827 + 86905) * t
  }

  // ===== 1. BELARUS–RUSSIA BORDER CHECKPOINT «МАПП КРАСНАЯ ГОРКА / РЕДЬКИ» (FLUSH APRON — ZERO SEAM!) =====
  function buildBorderCheckpoint(T, root, wx, wz, C, env) {
    const roadAng = nearestM1Angle(wx, wz)
    const baseY = C?.H ? C.H(wx - C.ox, wz - C.oz) : 0
    const container = new T.Group()
    container.position.set(wx, 0, wz)
    root.add(container)
    // Conforming M1 highway ribbon + widened border plaza overlay smoothly conforming to terrain (zero dark seam!)
    container.add(buildTerrainRoad(T, C, wx, wz, roadAng, 2200, 26, 72, 0.34))
    const plazaRibbon = buildTerrainRoad(T, C, wx, wz, roadAng, 108, 48, 12, 0.28)
    plazaRibbon.material = pbrAsphaltMat(T, 3, 2, false)
    container.add(plazaRibbon)

    const h = helper(T, container, 0, 0, baseY + 0.30)
    h.g.rotation.y = -roadAng
    for (const side of [-1, 1]) {
      const cz = side * 12
      h.box(26, 1.0, 17, 0, 6.2, cz, 0xecf1f7, 0.32, 0.35)
      h.box(26.4, 0.44, 17.4, 0, 6.9, cz, side < 0 ? 0x1656b8 : 0x168a44, 0.35, 0.22)
      const ledM = h.mat(0x28ff78, 0.2, 0.1, 0x18f068, 2.2)
      for (const lx of [-8.5, 0, 8.5]) h.box(1.4, 0.5, 0.15, lx, 5.5, cz + 8.55, ledM)
      for (const px of [-9, 0, 9]) {
        h.box(0.9, 6.2, 0.9, px, 3.1, cz - 5.5, 0xd4dce4, 0.38, 0.45)
        h.box(0.9, 6.2, 0.9, px, 3.1, cz + 5.5, 0xd4dce4, 0.38, 0.45)
      }
      for (const bx of [-4.5, 4.5]) {
        h.box(2.2, 2.8, 5.6, bx, 1.5, cz, 0xf2f6fa, 0.4, 0.18)
        h.box(2.3, 1.15, 3.2, bx, 1.85, cz, makeGlassMat(T, 0x24567e, 0.72, 0.12, env))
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
    // Customs/Duty-Free pavilion, TIR truck customs lane & parked semi-trucks + Belarusian & Russian fuel stations!
    const glass = makeGlassMat(T, 0x24567e, 0.72, 0.12, env)
    // Belarus-side «БЕЛАРУСНЕФТЬ» АЗС (west of border arch, x=-56)
    h.box(18, 0.7, 11, -56, 5.6, 25, 0x16803c, 0.28, 0.22)
    h.box(18.2, 0.35, 11.2, -56, 6.05, 25, 0xf2c818, 0.4, 0.2)
    for (const px of [-63, -49]) { h.cyl(0.32, 0.36, 5.4, 10, px, 2.7, 21, 0xd8dfe6); h.cyl(0.32, 0.36, 5.4, 10, px, 2.7, 29, 0xd8dfe6) }
    for (const fx of [-60, -56, -52]) h.box(0.8, 2.2, 1.3, fx, 1.1, 25, 0x16803c, 0.35, 0.2)
    h.sign('БЕЛОРУСНЕФТЬ · АЗС', 13, 1.9, -56, 5.7, 19.3, PI, '#f2c818', '#0f6a30')
    h.box(12, 4.4, 8, -56, 2.2, 35, pbrFacadeMat(T, '#eef2f6', '#2a4a6a', 1, 4, false, 1, 1, env))
    // Customs / Duty Free / Café Pavilion between control islands
    h.box(22, 4.8, 9.5, 0, 2.4, -31, 0xf1f5f9, 0.4, 0.18)
    h.box(22.6, 0.65, 10.2, 0, 5.05, -31, 0x1656b8, 0.35, 0.22)
    h.box(18.0, 2.4, 0.22, 0, 1.9, -26.2, glass)
    h.sign('ТАМОЖНЯ · DUTY FREE · ОБМЕН ВАЛЮТ', 16, 1.6, 0, 5.15, -25.8, 0, '#ffffff', '#0e48a0')
    // TIR Freight Truck customs bay & 2 parked heavy semi-trucks waiting clearance
    for (const tx of [-28, 28]) {
      h.box(2.6, 2.5, 2.5, tx + 4.8, 1.8, 22, tx < 0 ? 0x1e4a96 : 0x3b424c, 0.3, 0.3)
      h.box(11.6, 2.8, 2.55, tx - 2.6, 2.2, 22, tx < 0 ? 0xf2f5f9 : 0xe2e8f0, 0.4, 0.15)
      h.box(14.5, 0.6, 2.2, tx - 0.8, 0.7, 22, 0x161a20, 0.85, 0.2)
    }
    // Tall border plaza floodlight masts
    for (const [mx, mz] of [[-38, -28], [38, -28], [-38, 28], [38, 28]]) {
      h.cyl(0.18, 0.26, 16, 8, mx, 8.0, mz, 0x94a3b8, 0.35, 0.65)
      h.box(2.4, 0.36, 0.8, mx, 16.0, mz, h.mat(0xfff6dc, 0.2, 0.1, 0xffe8a8, 1.8))
    }
    // Overhead lane control gantry (STOP / 20 km/h)
    h.sign('STOP · 20 км/ч · КОНТРОЛЬ', 11, 1.5, -24, 6.2, -12, -PI / 2, '#ffffff', '#dc2626')
    h.sign('STOP · 20 км/ч · КАНТРОЛЬ', 11, 1.5, 24, 6.2, 12, PI / 2, '#ffffff', '#dc2626')
    // Russia-side «РОСНЕФТЬ» АЗС
    h.box(18, 0.7, 11, 52, 5.6, -25, 0xf5b818, 0.28, 0.22)
    h.box(18.2, 0.35, 11.2, 52, 6.05, -25, 0x181c22, 0.4, 0.2)
    for (const px of [45, 59]) { h.cyl(0.32, 0.36, 5.4, 10, px, 2.7, -21, 0xd8dfe6); h.cyl(0.32, 0.36, 5.4, 10, px, 2.7, -29, 0xd8dfe6) }
    for (const fx of [48, 52, 56]) h.box(0.8, 2.2, 1.3, fx, 1.1, -25, 0xf5b818, 0.35, 0.2)
    h.sign('РОСНЕФТЬ · АЗС', 13, 1.9, 52, 5.7, -19.3, 0, '#181c22', '#f5b818')
    h.box(12, 4.4, 8, 52, 2.2, -35, pbrFacadeMat(T, '#eef2f6', '#2a4a6a', 1, 4, false, 1, 1, env))
    for (let s = -260; s <= 260; s += 26) {
      if (abs(s) < 42) continue
      for (const sd of [-1, 1]) {
        const lx = s * cos(roadAng) - (sd * 28) * sin(roadAng)
        const lz = s * sin(roadAng) + (sd * 28) * cos(roadAng)
        const ty = (C?.H ? C.H(wx + lx - C.ox, wz + lz - C.oz) : baseY) - (baseY + 0.30)
        h.tree(s, sd * (27 + (abs(s) % 9)), 1.25 + (abs(s) % 3) * 0.15, ty)
      }
    }
    h.inst.flush()
    return container
  }

  // ===== 2. SMOLENSK (PBR + INSTANCED TREES & FORTRESS MERLONS) =====
  function buildSmolensk(T, root, wx, wz, C, env) {
    const baseY = C?.H ? C.H(wx - C.ox, wz - C.oz) : 0
    const container = new T.Group()
    container.position.set(wx, 0, wz)
    root.add(container)
    const smRoad = buildTerrainRoad(T, C, wx, wz + 58, 0, 1800, 26, 56, 0.36)
    smRoad.position.set(0, 0, 58)
    container.add(smRoad)

    const h = helper(T, container, 0, 0, baseY)
    const cathWall = pbrFacadeMat(T, '#2aa87e', '#1a2f3a', 3, 6, true, 1, 1, env)
    const brkMat = pbrBrickMat(T, '#7c1e15', '#b8aba0', 6, 2)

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
    h.box(122, 12.5, 4.8, 0, 6.25, 34, brkMat)
    const merlonGeo = new T.BoxGeometry(2.8, 2.8, 1.8)
    for (let m = -58; m <= 58; m += 5.5) h.inst.push('smMerlon', merlonGeo, brkMat, m, 13.8, 35.4)
    h.box(12, 8.2, 5.4, 0, 4.1, 34, 0x1e1b18)
    for (const tx of [-56, 0, 56]) {
      h.cyl(6.4, 7.2, 21, 16, tx, 10.5, 34, brkMat)
      h.box(14.5, 1.4, 14.5, tx, 21.4, 34, 0x423026)
      h.add(new T.ConeGeometry(8.2, 12.5, 16), h.mat(0x3a2a24, 0.72, 0.1), tx, 28, 34)
    }
    h.sign('СМОЛЕНСК · ГОРОД-ГЕРОЙ', 23, 3.6, 0, 16.0, 37.0, 0, '#fff', '#9a2420', 'УСПЕНСКИЙ СОБОР · М1 / Е30')
    const f1 = pbrFacadeMat(T, '#d8be98', '#22344a', 5, 6, false, 1, 1, env)
    const f2 = pbrFacadeMat(T, '#c89b82', '#1e2f42', 4, 5, false, 1, 1, env)
    const f3 = pbrFacadeMat(T, '#cfd4cf', '#25394f', 6, 7, false, 1, 1, env)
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
    h.inst.flush()
    return container
  }

  // ===== CONTINUOUS M1 HIGHWAY SPINE + MOSCOW ARTERIALS + O(1) SPATIAL ROAD GRID =====
  // Bridges any OSM M1 gaps from Belarus Border (223620) -> Smolensk -> Vyazma -> Mozhaisk -> Odintsovo -> MKAD -> Kutuzovsky -> Moscow-City -> Kremlin!
  const M1_SPINE = [
    [220000, -86000], [223620, -86905], [238000, -89800], [252491, -93645],
    [267786, -102168], [282000, -101200], [294083, -98027], [312000, -112000],
    [336000, -130900], [358000, -135000], [392000, -142480], [418000, -144200],
    [441646, -145627], [468000, -162000], [488659, -177460], [522000, -177800],
    [555397, -178133], [596000, -188000], [636367, -197693], [641430, -199680],
    [644061, -201827], [648500, -203600], [652500, -205000], [654375, -205495],
    [656220, -205720], [657450, -205310], [659776, -205820],
  ]

  // Major wide Moscow arterial avenues guaranteeing 100% continuous drivable asphalt between EVERY Moscow landmark!
  const MOSCOW_ARTERIALS = [
    // Kutuzovsky -> New Arbat -> Vozdvizhenka -> Kremlin -> Tverskaya -> Pushkinskaya
    [[644061, -201827], [648500, -203600], [652500, -205000], [654375, -205495], [656220, -205720], [657450, -205310], [659100, -205850], [659930, -206010], [659630, -206860], [658400, -208200], [656200, -210500]],
    // Kremlin Ring & Red Square Perimeter -> Bolshoi -> Lubyanka -> Zaryadye -> Embankment
    [[659400, -206350], [660120, -206350], [660220, -205700], [659520, -205600], [659400, -206350]],
    // Kremlin Embankment -> Cathedral of Christ the Saviour -> Luzhniki -> Vorobyovy Gory / MSU
    [[660400, -205550], [659600, -205520], [658740, -204770], [657800, -203900], [656600, -202600], [655580, -201620], [654400, -200800], [653873, -200360]],
    // Moscow-City -> Presnenskaya Embankment -> White House -> Gorky Park -> Sadovoe Ring
    [[654375, -205495], [655600, -204600], [657450, -205310], [658628, -203516], [660600, -203600], [661800, -205600], [661400, -207800], [659630, -208400], [657200, -207800], [656600, -205800]],
    // Prospekt Mira -> Ostankino -> VDNH
    [[659630, -206860], [660600, -208600], [660900, -211200], [660603, -214474], [659179, -213340], [658400, -211200], [659630, -206860]],
    // MKAD West & North-South Ring Corridor around Moscow
    [[644061, -201827], [643800, -206500], [646500, -212000], [652000, -216500], [660000, -218000], [667500, -214500], [670500, -206500], [668000, -198000], [660000, -194500], [651000, -196000], [644061, -201827]],
  ]

  // ===== REAL 1:1 OSM DATA LOADER (M1 715km + 48,450 Moscow Streets + 11,750 Central Buildings) =====
  const ruCacheName = 'pb-ru-v1'
  async function loadRuGz(url) {
    try {
      if (window.caches) {
        const c = await caches.open(ruCacheName)
        const m = await c.match(url)
        if (m) return await m.json()
      }
    } catch {}
    const res = await fetch(url)
    if (!res.ok) return null
    const buf = await res.arrayBuffer()
    const dec = new Uint8Array(await new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer())
    const text = new TextDecoder().decode(dec)
    const obj = JSON.parse(text)
    try {
      if (window.caches) {
        caches.open(ruCacheName).then((c) => c.put(url, new Response(text, { headers: { 'Content-Type': 'application/json' } })).catch(() => {}))
      }
    } catch {}
    return obj
  }

  function decodeRoadWay(w) {
    // [cls, name, x0, z0, dx, dz, ...]
    const pts = [[w[2], w[3]]]
    let px = w[2], pz = w[3]
    for (let i = 4; i + 1 < w.length; i += 2) {
      px += w[i]; pz += w[i + 1]
      pts.push([px, pz])
    }
    return { cls: w[0], name: w[1] || '', pts }
  }

  let m1FullWays = null, m1FullLoading = false
  let ruIndex = null, ruIndexLoading = false
  let ruRivers = null
  const mscRoadTiles = new Map() // key -> { state: 'loading'|'ready', group, segs }
  const mscBldTiles = new Map()
  let mscTileRoot = null, mscRiverGroup = null

  const ROAD_WIDTH = { 0: 19, 1: 10.5, 2: 14.5, 3: 11.5, 4: 9.2, 5: 7.4, 6: 6.4, 7: 5.0 }

  let roadGrid = null
  const GRID_CELL = 500
  function addSegToGrid(x1, z1, x2, z2, halfW, name = '') {
    if (!roadGrid) ensureRoadGrid()
    const pad = halfW + 4
    const gx0 = Math.floor((min(x1, x2) - pad) / GRID_CELL)
    const gx1 = Math.floor((max(x1, x2) + pad) / GRID_CELL)
    const gz0 = Math.floor((min(z1, z2) - pad) / GRID_CELL)
    const gz1 = Math.floor((max(z1, z2) + pad) / GRID_CELL)
    const seg = [x1, z1, x2, z2, halfW, name]
    for (let gx = gx0; gx <= gx1; gx++) {
      for (let gz = gz0; gz <= gz1; gz++) {
        const k = gx * 65536 + gz
        let arr = roadGrid.get(k)
        if (!arr) { arr = []; roadGrid.set(k, arr) }
        arr.push(seg)
      }
    }
  }

  function ensureM1Full() {
    if (m1FullWays || m1FullLoading) return
    m1FullLoading = true
    loadRuGz('data/ru/m1_full.json.gz')
      .then((arr) => {
        if (!arr) { m1FullLoading = false; return }
        m1FullWays = arr.map(decodeRoadWay)
        ensureRoadGrid()
        for (const w of m1FullWays) {
          const hw = (ROAD_WIDTH[w.cls] || 14) * 0.5 + 1.5
          for (let i = 0; i < w.pts.length - 1; i++) {
            const a = w.pts[i], b = w.pts[i + 1]
            if (a[0] < 216000 && b[0] < 216000) continue
            addSegToGrid(a[0], a[1], b[0], b[1], hw, w.name || 'Трасса М1 «Беларусь»')
          }
        }
        m1LastX = -1e9 // force immediate rebuild of M1 stream with 1:1 OSM geometry!
        Street.m1FullWays = m1FullWays
      })
      .catch(() => { m1FullLoading = false })
  }

  function ensureRuIndex() {
    if (ruIndex || ruIndexLoading) return
    ruIndexLoading = true
    fetch('data/ru/index.json')
      .then((r) => (r.ok ? r.json() : null))
      .then((idx) => {
        if (idx) {
          idx.roadSet = new Set(idx.roads || [])
          idx.bldSet = new Set(idx.blds || [])
          ruIndex = idx
        } else {
          ruIndexLoading = false
        }
      })
      .catch(() => { ruIndexLoading = false })
    loadRuGz('data/ru/msc_rivers.json.gz')
      .then((r) => {
        if (!r) return
        ruRivers = r.map((arr) => {
          const pts = [[arr[0], arr[1]]]
          let px = arr[0], pz = arr[1]
          for (let i = 2; i + 1 < arr.length; i += 2) { px += arr[i]; pz += arr[i + 1]; pts.push([px, pz]) }
          return pts
        })
      })
      .catch(() => {})
  }

  // Expose lazy loader for worldmap.js GPS map (M1 715km + all 33,976 Moscow main/secondary/tertiary roads + rivers!)
  let mapRuLoading = false
  Street.loadRuMapData = () => {
    if (Street.ruMapReady || mapRuLoading) return
    mapRuLoading = true
    Promise.all([
      loadRuGz('data/ru/m1_full.json.gz').catch(() => null),
      loadRuGz('data/ru/msc_main.json.gz').catch(() => null),
      loadRuGz('data/ru/msc_rivers.json.gz').catch(() => null),
    ]).then(([m1, main, riv]) => {
      if (m1) Street.ruMapM1 = m1.map(decodeRoadWay)
      if (main) Street.ruMapMsc = main.map(decodeRoadWay)
      if (riv) {
        Street.ruMapRiv = riv.map((arr) => {
          const pts = [[arr[0], arr[1]]]
          let px = arr[0], pz = arr[1]
          for (let i = 2; i + 1 < arr.length; i += 2) { px += arr[i]; pz += arr[i + 1]; pts.push([px, pz]) }
          return pts
        })
      }
      Street.ruMapReady = true
    }).catch(() => { mapRuLoading = false })
  }

  let mscMajorMat = null, mscLocalMat = null, mscBldMat = null
  function buildTileRoadsMesh(T, ways, cx, cz) {
    const posM = [], nrmM = [], uvM = [], idxM = []
    const posL = [], nrmL = [], uvL = [], idxL = []
    let vm = 0, vl = 0
    for (const w of ways) {
      const major = w.cls <= 3
      const hw = (ROAD_WIDTH[w.cls] || 7) * 0.5
      const y = major ? 0.23 : 0.20
      const pts = w.pts
      const pos = major ? posM : posL, nrm = major ? nrmM : nrmL, uvs = major ? uvM : uvL, idx = major ? idxM : idxL
      for (let i = 0; i < pts.length - 1; i++) {
        const x1 = pts[i][0], z1 = pts[i][1], x2 = pts[i + 1][0], z2 = pts[i + 1][1]
        const len = hypot(x2 - x1, z2 - z1)
        if (len < 0.8) continue
        const fx = (x2 - x1) / len, fz = (z2 - z1) / len
        const rx = -fz * hw, rz = fx * hw
        const ax = x1 - cx, az = z1 - cz, bx = x2 - cx, bz = z2 - cz
        const base = major ? vm : vl
        const ul = len / (major ? 28 : 20)
        pos.push(ax - rx, y, az - rz, ax + rx, y, az + rz, bx - rx, y, bz - rz, bx + rx, y, bz + rz)
        for (let k = 0; k < 4; k++) nrm.push(0, 1, 0)
        uvs.push(0, 0, 0, 1, ul, 0, ul, 1)
        idx.push(base, base + 1, base + 2, base + 1, base + 3, base + 2)
        if (major) vm += 4; else vl += 4
      }
    }
    const g = new T.Group()
    g.position.set(cx, 0, cz)
    if (!mscMajorMat) mscMajorMat = pbrAsphaltMat(T, 1, 1, true)
    if (!mscLocalMat) mscLocalMat = pbrAsphaltMat(T, 1, 1, false)
    if (idxM.length) {
      const geo = new T.BufferGeometry()
      geo.setAttribute('position', new T.Float32BufferAttribute(posM, 3))
      geo.setAttribute('normal', new T.Float32BufferAttribute(nrmM, 3))
      geo.setAttribute('uv', new T.Float32BufferAttribute(uvM, 2))
      geo.setIndex(idxM)
      const mesh = new T.Mesh(geo, mscMajorMat)
      mesh.layers.enable(1); g.add(mesh)
    }
    if (idxL.length) {
      const geo = new T.BufferGeometry()
      geo.setAttribute('position', new T.Float32BufferAttribute(posL, 3))
      geo.setAttribute('normal', new T.Float32BufferAttribute(nrmL, 3))
      geo.setAttribute('uv', new T.Float32BufferAttribute(uvL, 2))
      geo.setIndex(idxL)
      const mesh = new T.Mesh(geo, mscLocalMat)
      mesh.layers.enable(1); g.add(mesh)
    }
    return g
  }

  function buildTileBldsMesh(T, blds, cx, cz) {
    const pos = [], nrm = [], col = [], idx = []
    let vc = 0
    const palette = [
      [0.84, 0.79, 0.70], [0.76, 0.72, 0.66], [0.80, 0.71, 0.58],
      [0.72, 0.74, 0.78], [0.68, 0.65, 0.60], [0.78, 0.62, 0.54],
    ]
    const tmpCol = new T.Color()
    for (let bi = 0; bi < blds.length; bi++) {
      const b = blds[bi]
      const h = b[0]
      let px = b[2], pz = b[3]
      // Skip hero landmark footprints (Kremlin/Red Square/St Basil's/Moscow-City) so zero Z-fighting!
      if (abs(px - 659776) < 280 && abs(pz + 206028) < 240) continue
      if (abs(px - 654286) < 240 && abs(pz + 205539) < 240) continue
      const pts = [[px, pz]]
      for (let i = 4; i + 1 < b.length; i += 2) { px += b[i]; pz += b[i + 1]; pts.push([px, pz]) }
      if (pts.length < 3) continue
      let rgb = palette[bi % palette.length]
      if (b[1]) {
        try { tmpCol.set(b[1]); rgb = [tmpCol.r, tmpCol.g, tmpCol.b] } catch {}
      }
      // Walls
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i], c = pts[(i + 1) % pts.length]
        const dx = c[0] - a[0], dz = c[1] - a[1]
        const len = hypot(dx, dz)
        if (len < 0.8) continue
        const nx = dz / len, nz = -dx / len
        const ax = a[0] - cx, az = a[1] - cz, bx = c[0] - cx, bz = c[1] - cz
        pos.push(ax, 0, az, bx, 0, bz, ax, h, az, bx, h, bz)
        for (let k = 0; k < 4; k++) {
          nrm.push(nx, 0, nz)
          const shade = k < 2 ? 0.72 : 1.0
          col.push(rgb[0] * shade, rgb[1] * shade, rgb[2] * shade)
        }
        idx.push(vc, vc + 1, vc + 2, vc + 1, vc + 3, vc + 2)
        vc += 4
      }
      // Flat roof fan from centroid (only convex-friendly simple cap)
      let sx = 0, sz = 0
      for (const p0 of pts) { sx += p0[0] - cx; sz += p0[1] - cz }
      sx /= pts.length; sz /= pts.length
      const centerIdx = vc
      pos.push(sx, h, sz); nrm.push(0, 1, 0); col.push(rgb[0] * 0.56, rgb[1] * 0.56, rgb[2] * 0.58); vc++
      for (const p0 of pts) {
        pos.push(p0[0] - cx, h, p0[1] - cz); nrm.push(0, 1, 0); col.push(rgb[0] * 0.56, rgb[1] * 0.56, rgb[2] * 0.58); vc++
      }
      for (let i = 0; i < pts.length; i++) {
        idx.push(centerIdx, centerIdx + 1 + i, centerIdx + 1 + ((i + 1) % pts.length))
      }
    }
    const g = new T.Group()
    g.position.set(cx, 0, cz)
    if (!mscBldMat) {
      mscBldMat = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.78, metalness: 0.08, side: T.DoubleSide })
    }
    if (idx.length) {
      const geo = new T.BufferGeometry()
      geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
      geo.setAttribute('normal', new T.Float32BufferAttribute(nrm, 3))
      geo.setAttribute('color', new T.Float32BufferAttribute(col, 3))
      geo.setIndex(idx)
      const mesh = new T.Mesh(geo, mscBldMat)
      mesh.layers.enable(1); g.add(mesh)
    }
    return g
  }

  function disposeGroup(g) {
    g?.traverse((o) => { if (o.geometry) o.geometry.dispose() })
  }

  function updateMoscowTiles(T, root, wx, wz) {
    if (wx < 626000 || wx > 690000 || wz < -240000 || wz > -170000) {
      if (mscTileRoot) mscTileRoot.visible = false
      return
    }
    if (!mscTileRoot) { mscTileRoot = new T.Group(); mscTileRoot.name = 'moscow1to1'; root.add(mscTileRoot) }
    mscTileRoot.visible = true
    ensureRuIndex()
    if (ruRivers && !mscRiverGroup) {
      mscRiverGroup = new T.Group()
      const waterMat = makeLivePlanarWaterMat(T)
      const mesh = new T.Mesh(buildMergedRibbon(T, ruRivers, (x, z) => [x - 659776, z + 206028], 130, 0.14, 60, 42000), waterMat)
      mscRiverGroup.position.set(659776, 0, -206028)
      mscRiverGroup.add(mesh)
      mscTileRoot.add(mscRiverGroup)
    }
    if (!ruIndex) return
    const CELL = ruIndex.cell || 4000
    const px = Math.floor(wx / CELL), pz = Math.floor(wz / CELL)
    const R = 2
    for (let dx = -R; dx <= R; dx++) {
      for (let dz = -R; dz <= R; dz++) {
        const cx = px + dx, cz = pz + dz
        const k = `${cx}_${cz}`
        if (ruIndex.roadSet.has(k) && !mscRoadTiles.has(k)) {
          mscRoadTiles.set(k, { state: 'loading', group: null })
          loadRuGz(`data/ru/tiles/r_${k}.json.gz`).then((arr) => {
            if (!arr || !mscRoadTiles.has(k)) return
            const ways = arr.map(decodeRoadWay)
            for (const w of ways) {
              const hw = (ROAD_WIDTH[w.cls] || 7) * 0.5 + 1.0
              for (let i = 0; i < w.pts.length - 1; i++) {
                addSegToGrid(w.pts[i][0], w.pts[i][1], w.pts[i + 1][0], w.pts[i + 1][1], hw, w.name)
              }
            }
            const g = buildTileRoadsMesh(T, ways, cx * CELL, cz * CELL)
            mscTileRoot.add(g)
            mscRoadTiles.set(k, { state: 'ready', group: g })
          }).catch(() => mscRoadTiles.delete(k))
        }
        if (ruIndex.bldSet.has(k) && !mscBldTiles.has(k) && abs(dx) <= 1 && abs(dz) <= 1) {
          mscBldTiles.set(k, { state: 'loading', group: null })
          loadRuGz(`data/ru/tiles/b_${k}.json.gz`).then((arr) => {
            if (!arr || !mscBldTiles.has(k)) return
            const g = buildTileBldsMesh(T, arr, cx * CELL, cz * CELL)
            mscTileRoot.add(g)
            mscBldTiles.set(k, { state: 'ready', group: g })
          }).catch(() => mscBldTiles.delete(k))
        }
      }
    }
    // Evict far tiles beyond ±3 cells (12km)
    for (const [k, v] of mscRoadTiles) {
      const [cx, cz] = k.split('_').map(Number)
      if (max(abs(cx - px), abs(cz - pz)) > 3) {
        if (v.group) { mscTileRoot.remove(v.group); disposeGroup(v.group) }
        mscRoadTiles.delete(k)
      }
    }
    for (const [k, v] of mscBldTiles) {
      const [cx, cz] = k.split('_').map(Number)
      if (max(abs(cx - px), abs(cz - pz)) > 2) {
        if (v.group) { mscTileRoot.remove(v.group); disposeGroup(v.group) }
        mscBldTiles.delete(k)
      }
    }
  }

  function ensureRoadGrid() {
    if (roadGrid) return roadGrid
    roadGrid = new Map()
    const indexPoly = (pts, halfW, name = '') => {
      for (let i = 0; i < pts.length - 1; i++) {
        if (pts[i][0] < 216000 && pts[i + 1][0] < 216000) continue
        addSegToGrid(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], halfW, name)
      }
    }
    indexPoly(M1_SPINE, 17, 'Трасса М1 «Беларусь»')
    for (const art of MOSCOW_ARTERIALS) indexPoly(art, 16, '')
    const data = Street.moscowData
    if (data?.m1) {
      for (const s of data.m1) {
        const pts = Array.isArray(s[0]) ? s : s[2]
        if (pts && pts.length >= 2) indexPoly(pts, 16, 'Трасса М1 «Беларусь»')
      }
    }
    if (data?.mscRoads) {
      for (const s of data.mscRoads) {
        const pts = Array.isArray(s[0]) ? s : s[2]
        if (pts && pts.length >= 2) indexPoly(pts, 14, '')
      }
    }
    return roadGrid
  }

  function nearestRoadName(wx, wz) {
    const g = ensureRoadGrid()
    const gx = Math.floor(wx / GRID_CELL), gz = Math.floor(wz / GRID_CELL)
    const list = g.get(gx * 65536 + gz)
    if (!list) return ''
    let bestD = 32, bestName = ''
    for (let i = 0; i < list.length; i++) {
      const [x1, z1, x2, z2, hw, nm] = list[i]
      if (!nm) continue
      const dx = x2 - x1, dz = z2 - z1, l2 = dx * dx + dz * dz || 1
      let t = ((wx - x1) * dx + (wz - z1) * dz) / l2
      if (t < 0) t = 0; else if (t > 1) t = 1
      const d = hypot(wx - (x1 + dx * t), wz - (z1 + dz * t)) - hw
      if (d < bestD) { bestD = d; bestName = nm }
    }
    return bestName
  }

  function distToRussiaRoad(wx, wz) {
    if (wx < 218000) return 999
    // Red Square granite plaza & border plaza are always paved!
    if (abs(wx - 659894) < 185 && abs(wz + 206023) < 120) return 0
    if (hypot(wx - 223620, wz + 86905) < 75) return 0
    const g = ensureRoadGrid()
    const gx = Math.floor(wx / GRID_CELL), gz = Math.floor(wz / GRID_CELL)
    const list = g.get(gx * 65536 + gz)
    if (!list) return 999
    let best = 999
    for (let i = 0; i < list.length; i++) {
      const [x1, z1, x2, z2, hw] = list[i]
      const dx = x2 - x1, dz = z2 - z1
      const l2 = dx * dx + dz * dz || 1
      let t = ((wx - x1) * dx + (wz - z1) * dz) / l2
      if (t < 0) t = 0; else if (t > 1) t = 1
      const d = hypot(wx - (x1 + dx * t), wz - (z1 + dz * t)) - hw
      if (d < best) { best = d; if (best <= 0) return 0 }
    }
    return best
  }

  Street.isOnRussiaRoad = (wx, wz) => wx > 218000 && distToRussiaRoad(wx, wz) <= 3.5

  // Snap teleport coordinates in Russia cleanly onto nearest M1 / Moscow OSM road if within 240m
  Street.snapRussiaRoad = (wx, wz, yaw = null) => {
    if (wx <= 220000) return null
    const g = ensureRoadGrid()
    const gx0 = Math.floor(wx / GRID_CELL), gz0 = Math.floor(wz / GRID_CELL)
    let bestD = 240, best = null
    for (let dx = -1; dx <= 1; dx++) {
      for (let dz = -1; dz <= 1; dz++) {
        const list = g.get((gx0 + dx) * 65536 + (gz0 + dz))
        if (!list) continue
        for (let i = 0; i < list.length; i++) {
          const [x1, z1, x2, z2] = list[i]
          const sdx = x2 - x1, sdz = z2 - z1, l2 = sdx * sdx + sdz * sdz || 1
          let t = ((wx - x1) * sdx + (wz - z1) * sdz) / l2
          if (t < 0) t = 0; else if (t > 1) t = 1
          const px = x1 + sdx * t, pz = z1 + sdz * t
          const d = hypot(wx - px, wz - pz)
          if (d < bestD) {
            bestD = d
            let a = atan2(sdz, sdx)
            if (yaw != null && cos(yaw - a) < 0) a += PI
            best = { x: px, z: pz, a }
          }
        }
      }
    }
    return best
  }

  // Authoritative unified physics/collision surface height for Russia, M1 Highway & Moscow!
  // Smooth 6km transition across wx = 332000..338000 eliminates any elevation step between Western M1 & Moscow plateau!
  function blendM1Y(wx, baseY) {
    const b = Number.isFinite(baseY) ? baseY : 0
    if (wx >= 338000) return 0.23
    if (wx <= 332000) return b + 0.34
    const u = (wx - 332000) / 6000
    const s = u * u * (3 - 2 * u)
    return (b + 0.34) * (1 - s) + 0.23 * s
  }

  Street.russiaSurf = (wx, wz, baseY) => {
    const b = Number.isFinite(baseY) ? baseY : 0
    if (wx < 218000) return b
    if (wx >= 338000) {
      if (abs(wx - 659894) < 175 && abs(wz + 206023) < 110) return 0.27 // Red Square
      if (distToRussiaRoad(wx, wz) <= 3.5) return 0.23 // Moscow avenues, MKAD & M1 asphalt
      return Math.max(0.04, b) // Moscow urban ground plane
    }
    if (distToRussiaRoad(wx, wz) <= 3.5) return blendM1Y(wx, b)
    return b
  }

  // Dynamic Streaming M1 Highway Corridor: continuous 4-lane PBR asphalt + guardrails all 425 km from Border to MKAD!
  let m1StreamMesh = null, m1StreamRail = null, m1LastX = -1e9, m1LastZ = -1e9
  function updateM1Stream(T, root, wx, wz, C) {
    if (wx < 219000 || wx > 650500) {
      if (m1StreamMesh) m1StreamMesh.visible = false
      if (m1StreamRail) m1StreamRail.visible = false
      return
    }
    if (m1StreamMesh) m1StreamMesh.visible = true
    if (m1StreamRail) m1StreamRail.visible = true
    if (hypot(wx - m1LastX, wz - m1LastZ) < 1600 && m1StreamMesh) return
    m1LastX = wx; m1LastZ = wz

    const R = 8200
    const segPolys = [M1_SPINE]
    if (m1FullWays && m1FullWays.length) {
      for (const w of m1FullWays) segPolys.push(w.pts)
    } else {
      const data = Street.moscowData
      if (data?.m1) {
        for (const s of data.m1) {
          const pts = Array.isArray(s[0]) ? s : s[2]
          if (pts && pts.length >= 2) segPolys.push(pts)
        }
      }
    }

    const pos = [], nrm = [], uvs = [], idx = []
    const rPos = [], rNrm = [], rIdx = []
    let vc = 0, rvc = 0
    const halfW = 14.5
    const hAt = (x, z) => {
      const b = C?.H ? C.H(x - C.ox, z - C.oz) : 0
      return blendM1Y(x, b)
    }

    for (const pts of segPolys) {
      for (let i = 0; i < pts.length - 1; i++) {
        const x1 = pts[i][0], z1 = pts[i][1], x2 = pts[i + 1][0], z2 = pts[i + 1][1]
        if (max(x1, x2) < 218000 || min(x1, x2) > 652000) continue
        const mx = (x1 + x2) * 0.5, mz = (z1 + z2) * 0.5
        const segL = hypot(x2 - x1, z2 - z1)
        if (segL < 2) continue
        if (hypot(mx - wx, mz - wz) > R + segL * 0.5) continue
        const fx = (x2 - x1) / segL, fz = (z2 - z1) / segL
        const rx = -fz, rz = fx
        // Subdivide long spine segments into <= 45m terrain-hugging quads lifted +0.36m above hills -> ZERO grass poking through M1!
        const steps = Math.max(1, Math.min(60, Math.ceil(segL / 45)))
        for (let st = 0; st < steps; st++) {
          const t0 = st / steps, t1 = (st + 1) / steps
          const ax = x1 + (x2 - x1) * t0 - (st === 0 ? fx * 3 : 0)
          const az = z1 + (z2 - z1) * t0 - (st === 0 ? fz * 3 : 0)
          const bx = x1 + (x2 - x1) * t1 + (st === steps - 1 ? fx * 3 : 0)
          const bz = z1 + (z2 - z1) * t1 + (st === steps - 1 ? fz * 3 : 0)
          if (hypot((ax + bx) * 0.5 - wx, (az + bz) * 0.5 - wz) > R) continue
          const subL = hypot(bx - ax, bz - az)
          const uLen = subL / 32
          const yAL = hAt(ax - rx * halfW, az - rz * halfW) + 0.36
          const yAR = hAt(ax + rx * halfW, az + rz * halfW) + 0.36
          const yBL = hAt(bx - rx * halfW, bz - rz * halfW) + 0.36
          const yBR = hAt(bx + rx * halfW, bz + rz * halfW) + 0.36
          pos.push(
            ax - rx * halfW, yAL, az - rz * halfW,
            ax + rx * halfW, yAR, az + rz * halfW,
            bx - rx * halfW, yBL, bz - rz * halfW,
            bx + rx * halfW, yBR, bz + rz * halfW,
          )
          for (let k = 0; k < 4; k++) nrm.push(0, 1, 0)
          uvs.push(0, 0, 0, 1, uLen, 0, uLen, 1)
          idx.push(vc, vc + 1, vc + 2, vc + 1, vc + 3, vc + 2)
          vc += 4
          // Add clean metallic highway guardrails along both shoulders of M1_SPINE
          if (pts === M1_SPINE) {
            for (const sd of [-1, 1]) {
              const gxA = ax + rx * (halfW + 0.6) * sd, gzA = az + rz * (halfW + 0.6) * sd
              const gxB = bx + rx * (halfW + 0.6) * sd, gzB = bz + rz * (halfW + 0.6) * sd
              const yA = sd < 0 ? yAL : yAR, yB = sd < 0 ? yBL : yBR
              rPos.push(gxA, yA + 0.25, gzA, gxA, yA + 0.92, gzA, gxB, yB + 0.25, gzB, gxB, yB + 0.92, gzB)
              for (let k = 0; k < 4; k++) rNrm.push(-rx * sd, 0.2, -rz * sd)
              rIdx.push(rvc, rvc + 1, rvc + 2, rvc + 1, rvc + 3, rvc + 2)
              rvc += 4
            }
          }
        }
      }
    }

    if (m1StreamMesh) {
      root.remove(m1StreamMesh); m1StreamMesh.geometry.dispose(); m1StreamMesh = null
    }
    if (m1StreamRail) {
      root.remove(m1StreamRail); m1StreamRail.geometry.dispose(); m1StreamRail = null
    }
    if (vc > 0) {
      const geo = new T.BufferGeometry()
      geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
      geo.setAttribute('normal', new T.Float32BufferAttribute(nrm, 3))
      geo.setAttribute('uv', new T.Float32BufferAttribute(uvs, 2))
      geo.setIndex(idx)
      m1StreamMesh = new T.Mesh(geo, pbrAsphaltMat(T, 1, 1, true))
      m1StreamMesh.layers.enable(1)
      m1StreamMesh.frustumCulled = false
      root.add(m1StreamMesh)
    }
    if (rvc > 0) {
      const rGeo = new T.BufferGeometry()
      rGeo.setAttribute('position', new T.Float32BufferAttribute(rPos, 3))
      rGeo.setAttribute('normal', new T.Float32BufferAttribute(rNrm, 3))
      rGeo.setIndex(rIdx)
      m1StreamRail = new T.Mesh(rGeo, new T.MeshStandardMaterial({ color: 0xc2cad4, roughness: 0.42, metalness: 0.72, side: T.DoubleSide }))
      m1StreamRail.layers.enable(1)
      m1StreamRail.frustumCulled = false
      root.add(m1StreamRail)
    }
  }

  // ===== 3. MOSCOW CORE: INSTANCED PBR + LIVE PLANAR REFLECTION WATER =====
  function buildMoscow(T, root, env) {
    const cx = 659776, cz = -206028
    const h = helper(T, root, cx, cz, 0)
    const rel = (wx, wz) => [wx - cx, wz - cz]

    // 1. Blended aerial Moscow urban ground (spans entire MKAD + approaches)
    const groundMat = new T.MeshStandardMaterial({
      map: makeCityGroundTex(T), color: 0xb8beb4, roughness: 0.96, metalness: 0.0,
      polygonOffset: true, polygonOffsetFactor: 2,
    })
    h.add(new T.PlaneGeometry(52000, 52000), groundMat, -2800, 0.02, 800, -PI / 2, 0, 0)

    // 2. MERGED Moskva River w/ TRUE LIVE PLANAR REFLECTION SHADER + granite embankments (2 draw calls total!)
    const waterMat = makeLivePlanarWaterMat(T)
    const quaySet = Street.pbr?.plazaGranite(T, 32, 3)
    const quayMat = new T.MeshStandardMaterial({
      color: 0x9c968c, side: T.DoubleSide,
      map: quaySet?.map || null, normalMap: quaySet?.normalMap || null, roughnessMap: quaySet?.roughnessMap || null,
      roughness: 0.90, metalness: 0.05, polygonOffset: true, polygonOffsetFactor: -1,
    })
    const data = Street.moscowData
    if (data?.river) {
      const quayMesh = new T.Mesh(buildMergedRibbon(T, data.river, rel, 148, 0.08, 40, 26000), quayMat)
      quayMesh.layers.enable(1); h.g.add(quayMesh)
      const waterMesh = new T.Mesh(buildMergedRibbon(T, data.river, rel, 128, 0.13, 60, 26000), waterMat)
      h.g.add(waterMesh) // water omits layer 1 so mirror camera doesn't self-reflect
    }

    // 3. MERGED OSM Moscow Roads + Wide Arterial Avenues + MKAD + M1 Approach (3 PBR DRAW CALLS!)
    const roadMat = pbrAsphaltMat(T, 1, 1, true)
    if (data?.mscRoads) {
      const m = new T.Mesh(buildMergedRibbon(T, data.mscRoads, rel, 22, 0.22, 34, 26000), roadMat)
      m.layers.enable(1); h.g.add(m)
    }
    {
      const artMesh = new T.Mesh(buildMergedRibbon(T, MOSCOW_ARTERIALS, rel, 26, 0.23, 34, 30000), roadMat)
      artMesh.layers.enable(1); h.g.add(artMesh)
    }
    if (data?.m1) {
      const m = new T.Mesh(buildMergedRibbon(T, data.m1, rel, 28, 0.23, 34, 26000), roadMat)
      m.layers.enable(1); h.g.add(m)
    }

    // 4. Red Square PBR Granite Cobblestones (fine realistic granite paving blocks!)
    const cobSet = Street.pbr?.cobble(T, 160, 100)
    const plazaMat = new T.MeshStandardMaterial({
      map: cobSet?.map || null, normalMap: cobSet?.normalMap || null, normalScale: new T.Vector2(1.2, 1.2),
      roughnessMap: cobSet?.roughnessMap || null, color: 0xb0aaa2, roughness: 0.88, metalness: 0.08,
      envMap: env, envMapIntensity: 0.8, polygonOffset: true, polygonOffsetFactor: -3,
    })
    h.add(new T.PlaneGeometry(340, 210), plazaMat, 118, 0.27, 5, -PI / 2, 0, 0)

    // ===== 3A. МОСКОВСКИЙ КРЕМЛЬ И КРАСНАЯ ПЛОЩАДЬ =====
    const brickMat = pbrBrickMat(T, '#822017', '#beb2a4', 8, 2)
    const towerBrick = pbrBrickMat(T, '#882218', '#c2b6a8', 2, 4)
    const greenRoof = h.mat(0x135a33, 0.44, 0.24)
    const rubyMat = new T.MeshStandardMaterial({ color: 0xff262c, emissive: 0xff141c, emissiveIntensity: 3.1, roughness: 0.14, metalness: 0.3 })
    const palaceMat = pbrFacadeMat(T, '#f0d884', '#243444', 3, 12, true, 1, 1, env)
    const gumMat = pbrFacadeMat(T, '#ebe0cc', '#283848', 4, 14, true, 1, 1, env)
    const whiteTrim = h.mat(0xf4f0e6, 0.56, 0.04)

    const merlonGeo = new T.BoxGeometry(2.6, 3.0, 1.5)
    const kWall = (x1, z1, x2, z2) => {
      const len = hypot(x2 - x1, z2 - z1), ang = atan2(z2 - z1, x2 - x1)
      const cxW = (x1 + x2) / 2, czW = (z1 + z2) / 2
      const fx = cos(ang), fz = sin(ang), nx = -fz, nz = fx
      const wg = new T.Group(); wg.position.set(cxW, 0, czW); wg.rotation.y = -ang
      h.box(len, 14.5, 5.2, 0, 7.25, 0, brickMat, 0.82, 0.04, 0, wg)
      h.box(len + 0.5, 0.9, 5.8, 0, 14.7, 0, whiteTrim, 0.6, 0.04, 0, wg)
      h.g.add(wg)
      // All ~180 Kremlin merlons batched into a single InstancedMesh!
      for (let m = -len / 2 + 4; m < len / 2 - 2; m += 5.4) {
        h.inst.push('kMerlon', merlonGeo, towerBrick, cxW + fx * m + nx * 1.85, 16.4, czW + fz * m + nz * 1.85, 1, 1, 1, -ang)
      }
    }
    const corners = [[-220, 190], [220, 190], [90, -210], [-190, -80]]
    for (let i = 0; i < corners.length; i++) kWall(corners[i][0], corners[i][1], corners[(i + 1) % 4][0], corners[(i + 1) % 4][1])

    const kremlinTower = (tx, tz, height, hasClock = false) => {
      h.box(16.5, height * 0.46, 16.5, tx, height * 0.23, tz, towerBrick)
      h.box(19.0, 2.2, 19.0, tx, height * 0.46, tz, whiteTrim)
      h.box(17.5, 1.4, 17.5, tx, height * 0.31, tz, whiteTrim)
      for (const [dx, dz] of [[-7, -7], [7, -7], [-7, 7], [7, 7]]) {
        h.cyl(0.8, 1.1, 7, 6, tx + dx, height * 0.49, tz + dz, whiteTrim)
        h.add(new T.ConeGeometry(1.1, 3.5, 6), greenRoof, tx + dx, height * 0.56, tz + dz)
      }
      if (hasClock) {
        const cm = new T.MeshBasicMaterial({ map: makeClockTex(T) })
        for (const [dx, dz, ry] of [[8.35, 0, PI / 2], [-8.35, 0, -PI / 2], [0, 8.35, 0], [0, -8.35, PI]]) {
          h.add(new T.PlaneGeometry(7.6, 7.6), cm, tx + dx, height * 0.39, tz + dz, 0, ry, 0)
        }
      }
      h.cyl(6.2, 7.8, height * 0.19, 8, tx, height * 0.56, tz, towerBrick)
      h.cyl(6.6, 6.6, 1.4, 8, tx, height * 0.65, tz, whiteTrim)
      h.add(new T.ConeGeometry(7.4, height * 0.32, 8), greenRoof, tx, height * 0.81, tz)
      const star = h.add(new T.OctahedronGeometry(2.6, 0), rubyMat, tx, height * 1.01, tz)
      star.scale.set(1, 1, 0.38)
    }
    kremlinTower(98, -28, 71, true)
    kremlinTower(90, -180, 62, false)
    kremlinTower(-220, 190, 61, false)
    kremlinTower(220, 190, 56, false)
    kremlinTower(-190, -80, 60, false)

    // Grand Kremlin Palace + Ivan the Great Bell Tower
    h.box(128, 24, 34, -40, 12, 110, palaceMat)
    h.box(131, 2.2, 36.5, -40, 24.5, 110, greenRoof)
    h.box(46, 3.0, 38, -40, 26.8, 110, 0xf2c852, 0.22, 0.84)
    h.cyl(9.2, 10.6, 32, 8, 10, 16, 45, whiteTrim)
    h.cyl(7.6, 8.8, 24, 8, 10, 44, 45, whiteTrim)
    h.cyl(6.2, 7.2, 16, 8, 10, 64, 45, whiteTrim)
    h.cyl(6.5, 6.5, 3.5, 12, 10, 73.5, 45, 0xffd048, 0.18, 0.92)
    h.onionDome(10, 79, 45, 7.6, 1.04, 0xffd24a)

    // St. Basil's Cathedral
    const sbBrick = pbrBrickMat(T, '#8a2417', '#ded6ca', 3, 2)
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
      const sm = new T.MeshStandardMaterial({ map: makeSpiralDomeTex(T, domePairs[i][0], domePairs[i][1]), roughness: 0.24, metalness: 0.28 })
      h.onionDome(dx, 33.8, dz, i % 2 === 0 ? 5.0 : 3.7, 1.18, sm)
    }

    // GUM + Historical Museum + Mausoleum + Zaryadye
    h.box(24, 22, 198, 218, 11, -30, gumMat)
    h.cyl(9.5, 9.5, 198, 16, 218, 22, -30, makeGlassMat(T, 0xa8d0ea, 0.58, 0.12, env)).rotation.x = PI / 2
    h.box(74, 24, 26, 112, 12, -195, brickMat)
    h.box(76, 1.8, 28, 112, 24.5, -195, whiteTrim)
    h.add(new T.ConeGeometry(8.5, 22, 4), h.mat(0xd4dee8, 0.45, 0.3), 82, 35, -195, 0, PI / 4, 0)
    h.add(new T.ConeGeometry(8.5, 22, 4), h.mat(0xd4dee8, 0.45, 0.3), 142, 35, -195, 0, PI / 4, 0)
    h.box(24, 4.2, 20, 116, 2.1, -18, 0x4e1418, 0.34, 0.28)
    h.box(17, 3.6, 15, 116, 6.0, -18, 0x1e1818, 0.24, 0.42)
    h.box(11, 2.4, 9.5, 116, 9.0, -18, 0x5c181c, 0.32, 0.28)
    h.box(82, 6, 26, 245, 3, 165, makeGlassMat(T, 0x8cc2e6, 0.64, 0.12, env))
    h.box(14, 1.6, 96, 250, 10, 245, 0xa8b2be, 0.38, 0.45)
    h.box(1.2, 1.6, 96, 243.5, 11.4, 245, makeGlassMat(T, 0xaed4ec, 0.5, 0.1, env))
    h.box(1.2, 1.6, 96, 256.5, 11.4, 245, makeGlassMat(T, 0xaed4ec, 0.5, 0.1, env))
    for (let i = -5; i <= 5; i++) { h.tree(-252, i * 24, 1.45); h.tree(268, 125 + i * 16, 1.2) }

    // Instanced glowing historic Moscow streetlamps along Red Square, Kremlin & Presnenskaya Embankment!
    const lampPoleGeo = new T.CylinderGeometry(0.14, 0.22, 8.5, 8)
    const lampBulbGeo = new T.SphereGeometry(0.55, 10, 8)
    const lampPoleMat = h.mat(0x1f242c, 0.42, 0.72)
    const lampGlowMat = new T.MeshStandardMaterial({ color: 0xffe4a8, emissive: 0xffc668, emissiveIntensity: 2.8, roughness: 0.2 })
    const addLamp = (lx, lz) => {
      h.inst.push('mLampPole', lampPoleGeo, lampPoleMat, lx, 4.25, lz)
      h.inst.push('mLampBulb', lampBulbGeo, lampGlowMat, lx, 8.75, lz)
    }
    for (let z = -150; z <= 90; z += 32) { addLamp(194, z); addLamp(136, z) }

    // ===== 3B. МОСКВА-СИТИ (PBR CURTAIN-WALL SKYSCRAPERS + INSTANCED HELIX) =====
    const [mcx, mcz] = rel(654286, -205539)
    const blueCW = pbrCurtainMat(T, '#4298dc', '#144478', '#d2e8ff', '#ffe3a8', env, 0x0e3458, 0.24, 2, 4)
    const silverCW = pbrCurtainMat(T, '#8cb8de', '#2d557e', '#eef6ff', '#fff0c4', env, 0x102840, 0.18, 2, 3)
    const bridgeCW = pbrCurtainMat(T, '#7cb0dc', '#244a72', '#e8f4ff', '#ffe8b8', env, 0x102840, 0.16, 12, 1)
    const goldCW = pbrCurtainMat(T, '#ffce6e', '#a85a12', '#fff0be', '#fff4cc', env, 0x7a3a00, 0.34, 2, 4)
    const darkCW = pbrCurtainMat(T, '#2c5e92', '#0c2444', '#8ab4e0', '#ffdc96', env, 0x0c2440, 0.24, 2, 4)

    h.cyl(22, 34, 374, 24, mcx + 55, 187, mcz - 55, blueCW)
    h.cyl(23, 23, 8, 24, mcx + 55, 374, mcz - 55, 0xd8e8f8, 0.22, 0.88)
    h.cyl(17, 27, 242, 24, mcx - 12, 121, mcz - 35, blueCW)
    h.box(46, 220, 42, mcx + 150, 110, mcz - 90, goldCW)
    h.box(38, 80, 34, mcx + 150, 260, mcz - 90, goldCW)
    h.box(26, 42, 26, mcx + 150, 320, mcz - 90, goldCW)
    h.box(38, 354, 42, mcx - 135, 177, mcz - 65, darkCW, 0.1, 0.8, 0.35)
    h.box(32, 245, 34, mcx - 185, 122, mcz - 10, darkCW, 0.1, 0.8, 0.35)
    // Evolution Tower — 32 twisted double-helix floors in 1 InstancedMesh!
    const evoGeo = new T.BoxGeometry(40, 8.2, 40)
    for (let s = 0; s < 32; s++) h.inst.push('evoHelix', evoGeo, silverCW, mcx + 68, 4.1 + s * 7.8, mcz + 92, 1, 1, 1, s * 0.095)
    h.box(44, 96, 44, mcx - 55, 48, mcz + 82, silverCW)
    h.box(42, 92, 42, mcx - 42, 142, mcz + 94, silverCW)
    h.box(40, 110, 40, mcx - 56, 243, mcz + 80, silverCW)
    h.cyl(24, 28, 239, 20, mcx + 165, 119, mcz + 65, silverCW)
    h.box(48, 309, 32, mcx - 215, 154, mcz - 140, blueCW)
    h.box(22, 11, 218, mcx + 60, 16, mcz + 260, bridgeCW)
    h.box(24, 2.2, 220, mcx + 60, 10, mcz + 260, 0xc2cbd4, 0.5, 0.25)
    for (const pz of [185, 335]) h.box(16, 18, 12, mcx + 60, 8, mcz + pz, 0xb8c0c8, 0.72, 0.08)
    h.box(165, 28, 92, mcx, 14, mcz - 165, darkCW)
    for (let lx = -160; lx <= 200; lx += 36) addLamp(mcx + lx, mcz + 28)

    // ===== 3C. МГУ (240м — PBR LIMESTONE + LIVE PLANAR REFLECTION POOL) =====
    const [mx, mz] = rel(653873, -200360)
    const msuMat = pbrFacadeMat(T, '#e6d8bc', '#1e3044', 12, 10, false, 1, 1, env)
    h.box(192, 46, 48, mx, 23, mz, msuMat)
    h.box(94, 126, 56, mx, 63, mz, msuMat)
    h.box(50, 180, 48, mx, 90, mz, msuMat)
    h.box(28, 206, 28, mx, 103, mz, msuMat)
    h.add(new T.ConeGeometry(13.5, 40, 4), h.mat(0xf2c852, 0.20, 0.88), mx, 226, mz, 0, PI / 4, 0)
    h.add(new T.OctahedronGeometry(3.6, 0), h.mat(0xffda58, 0.14, 0.9, 0xffaa20, 1.8), mx, 249, mz)
    for (const sx of [-84, 84]) {
      h.box(28, 78, 32, mx + sx, 39, mz + 10, msuMat)
      h.add(new T.ConeGeometry(8.5, 24, 4), h.mat(0x888074), mx + sx, 90, mz + 10, 0, PI / 4, 0)
    }
    h.add(new T.PlaneGeometry(130, 36), waterMat, mx, 0.34, mz + 52, -PI / 2, 0, 0)
    for (let i = -5; i <= 5; i++) h.tree(mx + i * 24, mz + 82, 1.75)

    // ===== 3D. ОСТАНКИНО (540м) И ВДНХ (107м) =====
    const [ox, oz] = rel(659179, -213340)
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * PI * 2
      const leg = h.cyl(2.6, 4.4, 68, 8, ox + cos(a) * 20, 32, oz + sin(a) * 20, 0xe4e8ef, 0.55, 0.15)
      leg.rotation.z = cos(a) * 0.28; leg.rotation.x = -sin(a) * 0.28
    }
    h.cyl(3.8, 17, 385, 24, ox, 192.5, oz, 0xedf0f5, 0.52, 0.15)
    h.cyl(16.5, 16.5, 26, 28, ox, 344, oz, blueCW)
    h.cyl(19.5, 19.5, 3.0, 28, ox, 330, oz, 0x8d97a4, 0.4, 0.5)
    h.cyl(19.5, 19.5, 3.0, 28, ox, 358, oz, 0x8d97a4, 0.4, 0.5)
    for (let s = 0; s < 6; s++) h.cyl(3.8 - s * 0.42, 4.2 - s * 0.42, 26, 12, ox, 398 + s * 26, oz, s % 2 ? 0xf6f8fc : 0xde2c2c, 0.35, 0.35)
    for (const by of [360, 440, 540]) h.add(new T.SphereGeometry(2.8, 10, 10), rubyMat, ox, by, oz)

    const [vx, vz] = rel(660603, -214474)
    const titan = h.mat(0xdce6f0, 0.16, 0.90)
    h.box(14, 112, 10, vx, 52, vz, titan).rotation.z = -0.32
    h.cyl(0.6, 2.8, 18, 12, vx + 18, 108, vz, 0xf2f6fa, 0.16, 0.92).rotation.z = -0.32
    h.box(48, 30, 12, vx + 58, 15, vz + 22, pbrFacadeMat(T, '#f0e2c0', '#3a4654', 2, 5, false, 1, 1, env))
    h.box(12, 20, 14, vx + 58, 10, vz + 22, 0x222a34)
    h.cyl(3, 5, 18, 8, vx + 58, 39, vz + 22, 0xffd04a, 0.2, 0.9)

    // ===== 3E. ХРАМ ХРИСТА СПАСИТЕЛЯ, БОЛЬШОЙ, ПАРК ГОРЬКОГО, ЛУЖНИКИ, МИД, УКРАИНА =====
    const [hx, hz] = rel(658740, -204770)
    h.box(68, 36, 68, hx, 18, hz, pbrFacadeMat(T, '#f6f2e8', '#2a3848', 3, 6, true, 1, 1, env))
    h.cyl(16, 16, 26, 24, hx, 49, hz, 0xf8f6f0)
    h.onionDome(hx, 69, hz, 17, 0.88, 0xffd24a)
    for (const [dx, dz] of [[-24, -24], [24, -24], [-24, 24], [24, 24]]) h.onionDome(hx + dx, 46, hz + dz, 7.6, 0.9, 0xffd24a)

    const [bx, bz] = rel(659630, -206860)
    h.box(74, 28, 52, bx, 14, bz, palaceMat)
    for (let i = -3; i <= 3; i++) h.cyl(1.4, 1.5, 22, 12, bx + i * 6.5, 11, bz + 27, whiteTrim)
    h.box(50, 5, 10, bx, 24.5, bz + 27, whiteTrim)
    h.box(8, 5, 4, bx, 29.5, bz + 27, 0xffd048, 0.2, 0.9)

    const [gx, gz] = rel(658628, -203516)
    h.box(68, 22, 14, gx, 11, gz, pbrFacadeMat(T, '#f2e8d2', '#283444', 2, 8, false, 1, 1, env))
    h.box(22, 16, 16, gx, 8, gz, 0x202830)
    for (const py of [-60, 60]) {
      h.box(10, 46, 10, gx - 240, 23, gz + py, 0x6c88a4)
      h.box(10, 46, 10, gx - 110, 23, gz + py, 0x6c88a4)
    }

    const [lx, lz] = rel(655580, -201620)
    h.cyl(126, 134, 34, 36, lx, 17, lz, pbrFacadeMat(T, '#eae0cf', '#2a3644', 3, 18, true, 1, 1, env))
    h.cyl(96, 96, 35, 32, lx, 17.5, lz, 0x2b7a40)

    for (const [tx, tz, ht] of [[657450, -205310, 172], [656220, -205720, 206]]) {
      const [rx, rz] = rel(tx, tz)
      h.box(74, ht * 0.42, 42, rx, ht * 0.21, rz, msuMat)
      h.box(38, ht * 0.72, 34, rx, ht * 0.36, rz, msuMat)
      h.add(new T.ConeGeometry(11, ht * 0.28, 4), h.mat(0xd8ccb4), rx, ht * 0.86, rz, 0, PI / 4, 0)
    }

    // 45+ Moscow Context Skyline Blocks — ALL batched into JUST 3 PBR InstancedMesh draw calls!
    const unitBox = new T.BoxGeometry(1, 1, 1)
    const stMat = pbrFacadeMat(T, '#e2cfb0', '#203248', 9, 8, false, 1, 1, env)
    const tcMat = pbrFacadeMat(T, '#c89b82', '#1e3044', 7, 7, false, 1, 1, env)
    const mdMat = pbrCurtainMat(T, '#8db4d8', '#2a4d72', '#d2e6f8', '#ffdfa0', env, 0x0a1c30, 0.14)
    for (let i = 0; i < 4; i++) h.inst.push('ctxMd', unitBox, mdMat, -1650 - i * 195, 43, -180, 22, 86, 62, 0.14)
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
    ].forEach(([bx0, bz0, bw, bh, bd], i) => {
      const k = i % 3 === 0 ? 'ctxMd' : i % 3 === 1 ? 'ctxTc' : 'ctxSt'
      const mt = i % 3 === 0 ? mdMat : i % 3 === 1 ? tcMat : stMat
      h.inst.push(k, unitBox, mt, bx0, bh / 2, bz0, bw, bh, bd, 0)
    })

    h.inst.flush()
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

  let rusRoot = null, sunLight = null, hemiLight = null, skyEnvTex = null, rusGround = null
  const built = {}
  let lastToastZone = ''

  function getSkyEnv(T) {
    if (skyEnvTex) return skyEnvTex
    const c = document.createElement('canvas'); c.width = 512; c.height = 256
    const g = c.getContext('2d')
    const gr = g.createLinearGradient(0, 0, 0, 256)
    gr.addColorStop(0.0, '#1c4d8e')
    gr.addColorStop(0.35, '#5ca0dc')
    gr.addColorStop(0.50, '#d8e8f8')
    gr.addColorStop(0.53, '#727b84')
    gr.addColorStop(1.0, '#2a3038')
    g.fillStyle = gr; g.fillRect(0, 0, 512, 256)
    // Bright sunlit reflection hotspot
    const s = g.createRadialGradient(130, 82, 4, 130, 82, 62)
    s.addColorStop(0, 'rgba(255,250,235,0.95)')
    s.addColorStop(0.4, 'rgba(255,232,190,0.35)')
    s.addColorStop(1, 'rgba(255,220,160,0)')
    g.fillStyle = s; g.fillRect(0, 0, 512, 256)
    skyEnvTex = new T.CanvasTexture(c)
    skyEnvTex.mapping = T.EquirectangularReflectionMapping
    if (T.SRGBColorSpace) skyEnvTex.colorSpace = T.SRGBColorSpace
    return skyEnvTex
  }

  function ensureLights(T, scene) {
    if (sunLight) return
    hemiLight = new T.HemisphereLight(0xb8d8f8, 0x3b4438, 0.58)
    sunLight = new T.DirectionalLight(0xfff0d6, 1.42)
    sunLight.position.set(-2200, 2600, 1800)
    scene.add(hemiLight, sunLight)
  }

  function updateRussianHud(wx, wz) {
    const stB = document.querySelector('#st b'), stS = document.querySelector('#st span')
    if (!stB || !stS || wx < 221000) return
    const liveRoad = nearestRoadName(wx, wz)
    let best = null, bd = 1e9
    for (const p of POIS) {
      const d = hypot(p.x - wx, p.z - wz)
      if (d < bd) { bd = d; best = p }
    }
    if (wx > 642000) {
      stB.textContent = liveRoad || (best && bd < 1800 ? best.name : 'Москва · 1:1 OSM')
      stS.textContent = best && bd < 2600 ? `Москва · ${best.name}` : 'Россия · Москва 1:1'
    } else if (best && bd < 5500) {
      stB.textContent = liveRoad && bd > 900 ? liveRoad : best.name
      stS.textContent = best.sub
    } else {
      stB.textContent = liveRoad || 'Трасса М1 «Беларусь»'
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
        sunLight.intensity = 0.22 + (1 - night) * 1.24
        hemiLight.intensity = 0.26 + (1 - night) * 0.36
        hemiLight.color.setHex(night > 0.6 ? 0x486488 : 0xb8d8f8)
      }
      // Keep a solid countryside ground plane following the car outside Belarus far-field (>335km) & outside central Moscow so zero void ever appears!
      if (wx > 334000 && hypot(wx - 659776, wz + 206028) > 22000) {
        if (!rusGround) {
          const gm = new T.MeshStandardMaterial({ map: makeCityGroundTex(T), color: 0x9aa494, roughness: 0.96, metalness: 0.0, polygonOffset: true, polygonOffsetFactor: 3 })
          rusGround = new T.Mesh(new T.PlaneGeometry(36000, 36000), gm)
          rusGround.rotation.x = -PI / 2
          rusGround.layers.enable(1)
          rusRoot.add(rusGround)
        }
        rusGround.visible = true
        rusGround.position.set(wx, -0.02, wz)
      } else if (rusGround) {
        rusGround.visible = false
      }
      updateRussianHud(wx, wz)
    } else if (sunLight) {
      sunLight.visible = hemiLight.visible = false
      if (rusGround) rusGround.visible = false
    }

    const env = api.scene.environment || getSkyEnv(T)
    if (!built.border && hypot(wx - 223620, wz + 86905) < 3500)
      built.border = buildBorderCheckpoint(T, rusRoot, 223620, -86905, C, env)
    if (!built.smolensk && hypot(wx - 294083, wz + 98085) < 3800)
      built.smolensk = buildSmolensk(T, rusRoot, 294083, -98085, C, env)
    if (!built.vyazma && hypot(wx - 441646, wz + 145627) < 3800)
      built.vyazma = buildM1Hub(T, rusRoot, 441646, -145627, C, 'ВЯЗЬМА · М1 «БЕЛАРУСЬ»', 'МОСКВА 218 км · СМОЛЕНСК 165 км')
    if (!built.mozhaisk && hypot(wx - 555397, wz + 178133) < 3800)
      built.mozhaisk = buildM1Hub(T, rusRoot, 555397, -178133, C, 'МОЖАЙСК · МОСКОВСКАЯ ОБЛ.', 'МОСКВА 102 км · ВЯЗЬМА 116 км')
    if (!built.odintsovo && hypot(wx - 636367, wz + 197693) < 3800)
      built.odintsovo = buildM1Hub(T, rusRoot, 636367, -197693, C, 'ОДИНЦОВО → МКАД', 'ДО МОСКВЫ 8 км · МОЖАЙСКОЕ ШОССЕ')
    if (!built.mkad && hypot(wx - 644061, wz + 201827) < 4200)
      built.mkad = buildM1Hub(T, rusRoot, 644061, -201827, C, 'МОСКВА · МКАД 55 км', 'КУТУЗОВСКИЙ → МОСКВА-СИТИ → КРЕМЛЬ', true)
    if (!built.moscow && hypot(wx - 658000, wz + 205000) < 32000)
      built.moscow = buildMoscow(T, rusRoot, env)

    // Stream 1:1 OSM M1 Highway + 48,450 real Moscow streets & 11,750 central buildings!
    if (wx > 200000) ensureM1Full()
    updateM1Stream(T, rusRoot, wx, wz, C)
    updateMoscowTiles(T, rusRoot, wx, wz)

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
