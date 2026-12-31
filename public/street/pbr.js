// Procedural PBR Texture Suite (Diffuse + Tangent-Space Sobel Normal Map + Roughness Map)
// Powers Minsk 1:1 landmarks, Moscow 1:1, Showroom, and all 19 photorealistic car cockpits at 0 KB disk overhead!
;(() => {
  const { max, min, floor, sin, cos, PI } = Math
  const cache = new Map()
  const rng = (s) => {
    const x = sin(s * 12.9898 + 78.233) * 43758.5453
    return x - floor(x)
  }

  function makeCanvas(w, h) {
    const c = document.createElement('canvas')
    c.width = w
    c.height = h
    return c
  }

  // True Sobel tangent-space Normal Map generator from grayscale height canvas
  function heightCanvasToNormal(T, hCanvas, strength = 2.6, rx = 1, ry = 1) {
    const w = hCanvas.width, h = hCanvas.height
    const src = hCanvas.getContext('2d').getImageData(0, 0, w, h).data
    const outCv = makeCanvas(w, h)
    const outCtx = outCv.getContext('2d')
    const out = outCtx.createImageData(w, h)
    const dst = out.data

    const sample = (x, y) => {
      const xx = ((x % w) + w) % w
      const yy = ((y % h) + h) % h
      return src[(yy * w + xx) * 4] / 255
    }

    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const tl = sample(x - 1, y - 1), t = sample(x, y - 1), tr = sample(x + 1, y - 1)
        const l = sample(x - 1, y),                             r = sample(x + 1, y)
        const bl = sample(x - 1, y + 1), b = sample(x, y + 1), br = sample(x + 1, y + 1)

        const dx = (tr + 2 * r + br - (tl + 2 * l + bl)) * strength
        const dy = (bl + 2 * b + br - (tl + 2 * t + tr)) * strength
        const dz = 1.0
        const inv = 1 / Math.hypot(dx, dy, dz)

        const idx = (y * w + x) * 4
        dst[idx]     = floor((-dx * inv * 0.5 + 0.5) * 255)
        dst[idx + 1] = floor((-dy * inv * 0.5 + 0.5) * 255)
        dst[idx + 2] = floor((dz * inv * 0.5 + 0.5) * 255)
        dst[idx + 3] = 255
      }
    }
    outCtx.putImageData(out, 0, 0)
    const tx = new T.CanvasTexture(outCv)
    tx.wrapS = tx.wrapT = T.RepeatWrapping
    tx.repeat.set(rx, ry)
    tx.anisotropy = 8
    return tx
  }

  function finishTex(T, cv, rx = 1, ry = 1, isColor = true) {
    const tx = new T.CanvasTexture(cv)
    tx.wrapS = tx.wrapT = T.RepeatWrapping
    tx.repeat.set(rx, ry)
    tx.anisotropy = 8
    if (isColor && T.SRGBColorSpace) tx.colorSpace = T.SRGBColorSpace
    return tx
  }

  function buildSet(T, key, w, h, drawFn, { rx = 1, ry = 1, normalStrength = 2.4 } = {}) {
    const fullKey = `${key}|${rx}|${ry}`
    if (cache.has(fullKey)) return cache.get(fullKey)
    const colCv = makeCanvas(w, h)
    const hCv = makeCanvas(w, h)
    const rCv = makeCanvas(w, h)
    const cg = colCv.getContext('2d')
    const hg = hCv.getContext('2d')
    const rg = rCv.getContext('2d')
    hg.fillStyle = '#808080'; hg.fillRect(0, 0, w, h)
    rg.fillStyle = '#c0c0c0'; rg.fillRect(0, 0, w, h)
    drawFn(cg, hg, rg, w, h)
    const set = {
      map: finishTex(T, colCv, rx, ry, true),
      normalMap: heightCanvasToNormal(T, hCv, normalStrength, rx, ry),
      roughnessMap: finishTex(T, rCv, rx, ry, false),
    }
    cache.set(fullKey, set)
    return set
  }

  const pbr = {
    heightCanvasToNormal,

    // 1. High-detail Manhattan/Minsk asphalt (inspired by Prithvi-Web/cinematic-city-blender street.py:
    //    multi-scale world blotches + Voronoi stone aggregate + lane-aligned tire polish sheen + tar repair patches & map cracks!)
    asphalt(T, rx = 1, ry = 1, withLanes = true) {
      return buildSet(T, `asph_v2_${withLanes ? 1 : 0}`, 512, 256, (cg, hg, rg, w, h) => {
        cg.fillStyle = '#252930'; cg.fillRect(0, 0, w, h)
        hg.fillStyle = '#787878'; hg.fillRect(0, 0, w, h)
        rg.fillStyle = '#d8d8d8'; rg.fillRect(0, 0, w, h)
        // Large-scale organic wear blotches (cinematic-city-blender macro variation kills tiling!)
        for (let i = 0; i < 38; i++) {
          const bx = rng(i * 11.3) * w, by = rng(i * 7.9) * h
          const br = 24 + rng(i * 5.1) * 58
          const dark = i % 2 === 0
          const gr = cg.createRadialGradient(bx, by, 2, bx, by, br)
          gr.addColorStop(0, dark ? 'rgba(14,16,20,0.22)' : 'rgba(62,66,74,0.16)')
          gr.addColorStop(1, 'rgba(0,0,0,0)')
          cg.fillStyle = gr; cg.fillRect(bx - br, by - br, br * 2, br * 2)
          const rgr = rg.createRadialGradient(bx, by, 2, bx, by, br)
          rgr.addColorStop(0, dark ? 'rgba(110,110,110,0.26)' : 'rgba(235,235,235,0.22)')
          rgr.addColorStop(1, 'rgba(0,0,0,0)')
          rg.fillStyle = rgr; rg.fillRect(bx - br, by - br, br * 2, br * 2)
        }
        // Dense mineral stone aggregate micro-pebbles (gives real specular sparkle in sunlight!)
        for (let i = 0; i < 12000; i++) {
          const x = rng(i * 1.93) * w, y = rng(i * 3.17) * h
          const v = 26 + rng(i * 5.41) * 52
          const warm = (rng(i * 8.3) - 0.5) * 10
          const sz = rng(i * 7.1) > 0.74 ? 3 : 2
          cg.fillStyle = `rgb(${max(15, v + warm) | 0},${max(15, v + 1) | 0},${max(18, v + 4 - warm * 0.5) | 0})`
          cg.fillRect(x, y, sz, sz)
          const hv = 85 + rng(i * 9.7) * 105
          hg.fillStyle = `rgb(${hv | 0},${hv | 0},${hv | 0})`
          hg.fillRect(x, y, sz, sz)
        }
        // Subtle darker polished tire tracks (lower roughness -> realistic grazing sunlight sheen!)
        for (const ty of [44, 88, 168, 212]) {
          cg.fillStyle = 'rgba(12,15,20,0.34)'; cg.fillRect(0, ty, w, 17)
          rg.fillStyle = 'rgba(98,98,98,0.62)'; rg.fillRect(0, ty, w, 17)
          hg.fillStyle = 'rgba(100,100,100,0.38)'; hg.fillRect(0, ty, w, 17)
        }
        // Glossy tar-sealed repair cracks & rectangular cold-patch asphalt repairs (signature cinematic-city-blender detail!)
        cg.fillStyle = 'rgba(18,20,24,0.45)'; cg.fillRect(110, 140, 74, 38)
        rg.fillStyle = 'rgba(85,85,85,0.55)'; rg.fillRect(110, 140, 74, 38)
        cg.strokeStyle = 'rgba(8,10,13,0.72)'; cg.lineWidth = 2.4
        rg.strokeStyle = 'rgba(42,42,42,0.88)'; rg.lineWidth = 2.4
        hg.strokeStyle = 'rgba(32,32,32,0.78)'; hg.lineWidth = 2.4
        for (let c = 0; c < 6; c++) {
          let sx = rng(c * 31) * w, sy = rng(c * 47) * h
          cg.beginPath(); rg.beginPath(); hg.beginPath()
          cg.moveTo(sx, sy); rg.moveTo(sx, sy); hg.moveTo(sx, sy)
          for (let s = 0; s < 7; s++) {
            sx += 16 + rng(c * 9 + s) * 28; sy += (rng(c * 13 + s) - 0.5) * 26
            cg.lineTo(sx, sy); rg.lineTo(sx, sy); hg.lineTo(sx, sy)
          }
          cg.stroke(); rg.stroke(); hg.stroke()
        }
        if (withLanes) {
          // Slightly weathered painted road lines (real chipped paint micro-mask!)
          const paintLine = (x, y, lw, lh, col) => {
            cg.fillStyle = col; cg.fillRect(x, y, lw, lh)
            hg.fillStyle = '#a8a8a8'; hg.fillRect(x, y, lw, lh)
            rg.fillStyle = '#929292'; rg.fillRect(x, y, lw, lh)
          }
          paintLine(0, 8, w, 7, '#eaeff6')
          paintLine(0, h - 15, w, 7, '#eaeff6')
          paintLine(0, 121, w, 5, '#efb928')
          paintLine(0, 130, w, 5, '#efb928')
          for (let x = 20; x < w; x += 128) {
            paintLine(x, 64, 62, 5, 'rgba(240,245,252,0.92)')
            paintLine(x, 187, 62, 5, 'rgba(240,245,252,0.92)')
          }
        }
      }, { rx, ry, normalStrength: 2.5 })
    },

    // 1B. Ultra-Fine Automotive Metallic Flake Normal Map (Blender Cycles Clearcoat Micro-Sparkle!)
    carFlakeNormal(T) {
      const key = 'car_flake_nrm'
      if (cache.has(key)) return cache.get(key)
      const hCv = makeCanvas(128, 128)
      const hg = hCv.getContext('2d')
      hg.fillStyle = '#808080'; hg.fillRect(0, 0, 128, 128)
      for (let i = 0; i < 6500; i++) {
        const x = rng(i * 4.31) * 128, y = rng(i * 7.87) * 128
        const v = 96 + rng(i * 2.19) * 64
        hg.fillStyle = `rgb(${v | 0},${v | 0},${v | 0})`
        hg.fillRect(x, y, 1, 1)
      }
      const nrm = heightCanvasToNormal(T, hCv, 0.42, 18, 18)
      cache.set(key, nrm)
      return nrm
    },

    // 2. Granite Cobblestones (Red Square / Minsk Historic Old Town / Plazas)
    cobble(T, rx = 14, ry = 7) {
      return buildSet(T, 'cobble_granite', 256, 256, (cg, hg, rg, w, h) => {
        cg.fillStyle = '#252321'; cg.fillRect(0, 0, w, h)
        hg.fillStyle = '#202020'; hg.fillRect(0, 0, w, h)
        rg.fillStyle = '#f2f2f2'; rg.fillRect(0, 0, w, h)
        for (let y = 0; y < h; y += 16) {
          const off = (y % 32) ? 0 : 12
          for (let x = -12; x < w; x += 24) {
            const n = rng(x * 3.1 + y * 5.7)
            const v = 64 + n * 38
            cg.fillStyle = `rgb(${(v + 5) | 0},${(v + 1) | 0},${(v - 3) | 0})`
            cg.fillRect(x + off + 2, y + 2, 20, 12)
            // Beveled granite dome top in heightmap
            const hv = 175 + n * 60
            hg.fillStyle = `rgb(${hv | 0},${hv | 0},${hv | 0})`
            hg.fillRect(x + off + 3, y + 3, 18, 10)
            // Smooth worn stone sheen vs rough mortar
            const rv = 78 + n * 58
            rg.fillStyle = `rgb(${rv | 0},${rv | 0},${rv | 0})`
            rg.fillRect(x + off + 2, y + 2, 20, 12)
          }
        }
      }, { rx, ry, normalStrength: 3.4 })
    },

    // 3. Historic Red Brick (Kremlin / Minsk Red Church / Old Industrial)
    brick(T, baseHex = '#8a251a', mortarHex = '#c8bfb2', rx = 4, ry = 2) {
      return buildSet(T, `brick_${baseHex}_${mortarHex}`, 256, 256, (cg, hg, rg, w, h) => {
        cg.fillStyle = mortarHex; cg.fillRect(0, 0, w, h)
        hg.fillStyle = '#2a2a2a'; hg.fillRect(0, 0, w, h)
        rg.fillStyle = '#efefef'; rg.fillRect(0, 0, w, h)
        const r0 = parseInt(baseHex.slice(1, 3), 16)
        const g0 = parseInt(baseHex.slice(3, 5), 16)
        const b0 = parseInt(baseHex.slice(5, 7), 16)
        for (let row = 0; row < 16; row++) {
          const y = row * 16, off = row % 2 ? 16 : 0
          for (let col = -1; col < 9; col++) {
            const d = (rng(row * 31 + col * 17) - 0.5) * 30
            cg.fillStyle = `rgb(${max(35, min(235, r0 + d)) | 0},${max(18, min(215, g0 + d * 0.6)) | 0},${max(14, min(200, b0 + d * 0.5)) | 0})`
            cg.fillRect(col * 32 + off + 1.5, y + 1.5, 29, 13)
            const hv = 178 + (rng(row * 19 + col * 23) - 0.5) * 44
            hg.fillStyle = `rgb(${hv | 0},${hv | 0},${hv | 0})`
            hg.fillRect(col * 32 + off + 2, y + 2, 28, 12)
            const rv = 175 + (rng(row * 7 + col * 11) - 0.5) * 40
            rg.fillStyle = `rgb(${rv | 0},${rv | 0},${rv | 0})`
            rg.fillRect(col * 32 + off + 1.5, y + 1.5, 29, 13)
          }
        }
      }, { rx, ry, normalStrength: 3.1 })
    },

    // 4. Stalinist Limestone / Classic Facade (recessed reflective glass windows + carved stone cornices!)
    facade(T, baseHex = '#e6d8bc', winHex = '#1d324a', rows = 9, cols = 6, arch = false, rx = 1, ry = 1) {
      return buildSet(T, `fac_${baseHex}_${winHex}_${rows}_${cols}_${arch ? 1 : 0}`, 256, 256, (cg, hg, rg, w, h) => {
        cg.fillStyle = baseHex; cg.fillRect(0, 0, w, h)
        hg.fillStyle = '#c4c4c4'; hg.fillRect(0, 0, w, h)
        rg.fillStyle = '#d6d6d6'; rg.fillRect(0, 0, w, h)
        for (let i = 0; i < 850; i++) {
          const x = rng(i * 3.7) * w, y = rng(i * 7.1) * h
          cg.fillStyle = i % 2 ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.05)'
          cg.fillRect(x, y, 6, 4)
          hg.fillStyle = i % 2 ? 'rgba(215,215,215,0.35)' : 'rgba(165,165,165,0.35)'
          hg.fillRect(x, y, 5, 4)
        }
        const cw = w / cols, ch = h / rows
        for (let r = 0; r < rows; r++) {
          // Raised limestone cornice band
          cg.fillStyle = 'rgba(255,255,255,0.34)'; cg.fillRect(0, r * ch, w, 3.5)
          cg.fillStyle = 'rgba(0,0,0,0.16)'; cg.fillRect(0, r * ch + 3.5, w, 2)
          hg.fillStyle = '#f8f8f8'; hg.fillRect(0, r * ch, w, 4)
          for (let c = 0; c < cols; c++) {
            const x = c * cw + cw * 0.17, y = r * ch + ch * 0.22, ww = cw * 0.66, wh = ch * 0.60
            // Stone window surround frame (raised in heightmap)
            cg.fillStyle = 'rgba(255,255,255,0.38)'; cg.fillRect(x - 2, y - 2, ww + 4, wh + 4)
            hg.fillStyle = '#e6e6e6'; hg.fillRect(x - 2, y - 2, ww + 4, wh + 4)
            // Deep recessed glass window pane (dark in heightmap, VERY LOW roughness = shiny!)
            const lit = rng(r * 13 + c * 29) > 0.78
            cg.fillStyle = lit ? '#f6dca0' : winHex
            hg.fillStyle = '#2c2c2c'
            rg.fillStyle = '#1a1a1a' // mirror-gloss glass pane!
            const drawPane = (ctx) => {
              if (arch) {
                ctx.beginPath()
                ctx.arc(x + ww / 2, y + ww / 2, ww / 2, PI, 0)
                ctx.lineTo(x + ww, y + wh)
                ctx.lineTo(x, y + wh)
                ctx.closePath()
                ctx.fill()
              } else {
                ctx.fillRect(x, y, ww, wh)
              }
            }
            drawPane(cg); drawPane(hg); drawPane(rg)
            // Window mullions (raised slightly, satin roughness)
            cg.fillStyle = 'rgba(245,248,252,0.42)'
            cg.fillRect(x + ww / 2 - 1, y, 2, wh)
            cg.fillRect(x, y + wh * 0.44, ww, 2)
            hg.fillStyle = '#888888'
            hg.fillRect(x + ww / 2 - 1, y, 2, wh)
            hg.fillRect(x, y + wh * 0.44, ww, 2)
            rg.fillStyle = '#999999'
            rg.fillRect(x + ww / 2 - 1, y, 2, wh)
            rg.fillRect(x, y + wh * 0.44, ww, 2)
          }
        }
      }, { rx, ry, normalStrength: 3.0 })
    },

    // 5. Reflective Curtain-Wall Glass Skyscraper (Minsk-Mir & Moscow-City!)
    curtainWall(T, cTop = '#52a4e0', cBot = '#184b82', mullion = '#dce8f4', glow = '#ffe3a8', rx = 1, ry = 1) {
      return buildSet(T, `cw_${cTop}_${cBot}_${mullion}`, 256, 512, (cg, hg, rg, w, h) => {
        const gr = cg.createLinearGradient(0, 0, w * 0.6, h)
        gr.addColorStop(0, cTop); gr.addColorStop(0.52, cBot); gr.addColorStop(1, '#102036')
        cg.fillStyle = gr; cg.fillRect(0, 0, w, h)
        const sh = cg.createLinearGradient(0, 0, w, h * 0.72)
        sh.addColorStop(0.24, 'rgba(255,255,255,0)')
        sh.addColorStop(0.45, 'rgba(255,255,255,0.24)')
        sh.addColorStop(0.64, 'rgba(255,255,255,0)')
        cg.fillStyle = sh; cg.fillRect(0, 0, w, h)

        hg.fillStyle = '#606060'; hg.fillRect(0, 0, w, h)
        rg.fillStyle = '#181818'; rg.fillRect(0, 0, w, h) // ultra-glossy architectural glass!

        const cols = 8, rows = 24, cw = w / cols, ch = h / rows
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const n = rng(r * 19 + c * 7)
            if (n > 0.79) {
              cg.fillStyle = glow; cg.globalAlpha = 0.28
              cg.fillRect(c * cw + 2, r * ch + 3, cw - 4, ch - 6)
              cg.globalAlpha = 1
            } else if (n < 0.26) {
              cg.fillStyle = 'rgba(0,12,28,0.32)'
              cg.fillRect(c * cw + 2, r * ch + 3, cw - 4, ch - 6)
            }
            // Subtle glass panel oil-canning height variation
            const hv = 88 + (n - 0.5) * 18
            hg.fillStyle = `rgb(${hv | 0},${hv | 0},${hv | 0})`
            hg.fillRect(c * cw + 2, r * ch + 3, cw - 4, ch - 6)
          }
          // Floor spandrel beams (raised aluminum caps, medium roughness)
          cg.fillStyle = 'rgba(14,22,36,0.72)'; cg.fillRect(0, r * ch, w, 4.5)
          cg.fillStyle = 'rgba(255,255,255,0.16)'; cg.fillRect(0, r * ch + 4.5, w, 1.5)
          hg.fillStyle = '#e0e0e0'; hg.fillRect(0, r * ch, w, 4)
          rg.fillStyle = '#6c6c6c'; rg.fillRect(0, r * ch, w, 4.5)
        }
        cg.fillStyle = mullion; cg.globalAlpha = 0.52
        hg.fillStyle = '#f2f2f2'
        rg.fillStyle = '#5a5a5a'
        for (let c = 0; c < cols; c++) {
          cg.fillRect(c * cw, 0, 2.5, h)
          hg.fillRect(c * cw, 0, 2.5, h)
          rg.fillRect(c * cw, 0, 2.5, h)
        }
        cg.globalAlpha = 1
      }, { rx, ry, normalStrength: 2.5 })
    },

    // 6. Automotive Leather / Alcantara PBR (for ALL 19 car interiors!)
    leather(T, hexInt = 0x1a1d22, grain = 18, suede = false) {
      return buildSet(T, `lth_${hexInt}_${grain}_${suede ? 1 : 0}`, 256, 256, (cg, hg, rg, w, h) => {
        const hex = '#' + hexInt.toString(16).padStart(6, '0')
        cg.fillStyle = hex; cg.fillRect(0, 0, w, h)
        hg.fillStyle = '#707070'; hg.fillRect(0, 0, w, h)
        rg.fillStyle = suede ? '#ececec' : '#a8a8a8'; rg.fillRect(0, 0, w, h)
        const count = suede ? 5200 : 2800
        for (let i = 0; i < count; i++) {
          const x = rng(i * 3.13) * w, y = rng(i * 5.71) * h
          const r = suede ? 1.1 : (1.2 + rng(i * 7.3) * 2.1)
          const bright = rng(i * 11.7)
          cg.fillStyle = bright > 0.5 ? `rgba(255,255,255,${suede ? 0.045 : 0.032})` : `rgba(0,0,0,${suede ? 0.07 : 0.06})`
          cg.beginPath(); cg.arc(x, y, r, 0, PI * 2); cg.fill()
          const hv = bright > 0.5 ? 168 : 68
          hg.fillStyle = `rgba(${hv},${hv},${hv},0.58)`
          hg.beginPath(); hg.arc(x, y, r, 0, PI * 2); hg.fill()
          if (!suede && bright > 0.65) {
            rg.fillStyle = 'rgba(128,128,128,0.45)'
            rg.beginPath(); rg.arc(x, y, r * 0.8, 0, PI * 2); rg.fill()
          }
        }
      }, { rx: 3, ry: 3, normalStrength: suede ? 1.6 : 2.3 })
    },

    // 7. 2x2 Twill Carbon Fiber PBR
    carbon(T, rx = 6, ry = 6) {
      return buildSet(T, 'carbon_twill', 128, 128, (cg, hg, rg, w, h) => {
        cg.fillStyle = '#101216'; cg.fillRect(0, 0, w, h)
        hg.fillStyle = '#404040'; hg.fillRect(0, 0, w, h)
        rg.fillStyle = '#484848'; rg.fillRect(0, 0, w, h)
        const s = 16
        for (let y = 0; y < h; y += s) {
          for (let x = 0; x < w; x += s) {
            const p = ((x / s + y / s) % 4 + 4) % 4
            const light = p < 2
            const gr = cg.createLinearGradient(x, y, light ? x + s : x, light ? y : y + s)
            gr.addColorStop(0, light ? '#1c2028' : '#12151a')
            gr.addColorStop(0.5, light ? '#343b47' : '#242932')
            gr.addColorStop(1, light ? '#161920' : '#0f1116')
            cg.fillStyle = gr; cg.fillRect(x, y, s, s)
            hg.fillStyle = light ? '#d8d8d8' : '#7a7a7a'
            hg.fillRect(x + 1, y + 1, s - 2, s - 2)
            rg.fillStyle = light ? '#282828' : '#565656'
            rg.fillRect(x + 1, y + 1, s - 2, s - 2)
          }
        }
      }, { rx, ry, normalStrength: 2.2 })
    },

    // 8. Brushed Aluminum / Titanium PBR
    brushedAlu(T, hex = '#c8d0da', rx = 2, ry = 2) {
      return buildSet(T, `alu_${hex}`, 256, 256, (cg, hg, rg, w, h) => {
        cg.fillStyle = hex; cg.fillRect(0, 0, w, h)
        hg.fillStyle = '#808080'; hg.fillRect(0, 0, w, h)
        rg.fillStyle = '#4c4c4c'; rg.fillRect(0, 0, w, h)
        for (let y = 0; y < h; y++) {
          const n = (rng(y * 13.7) - 0.5) * 28
          cg.fillStyle = n > 0 ? `rgba(255,255,255,${n / 130})` : `rgba(0,0,0,${-n / 130})`
          cg.fillRect(0, y, w, 1)
          const hv = 128 + n * 2.2
          hg.fillStyle = `rgb(${hv | 0},${hv | 0},${hv | 0})`
          hg.fillRect(0, y, w, 1)
          const rv = 72 + absClamp(n * 1.6)
          rg.fillStyle = `rgb(${rv | 0},${rv | 0},${rv | 0})`
          rg.fillRect(0, y, w, 1)
        }
      }, { rx, ry, normalStrength: 1.5 })
    },

    // 9. Granite Plaza / Sidewalk Tiles PBR (for Minsk & Moscow squares!)
    plazaGranite(T, rx = 8, ry = 8) {
      return buildSet(T, 'plaza_granite', 256, 256, (cg, hg, rg, w, h) => {
        cg.fillStyle = '#8e8a82'; cg.fillRect(0, 0, w, h)
        hg.fillStyle = '#282828'; hg.fillRect(0, 0, w, h)
        rg.fillStyle = '#e4e4e4'; rg.fillRect(0, 0, w, h)
        const s = 32
        for (let y = 0; y < h; y += s) {
          for (let x = 0; x < w; x += s) {
            const n = rng(x * 7.1 + y * 13.3)
            const v = 132 + (n - 0.5) * 28
            cg.fillStyle = `rgb(${(v + 3) | 0},${v | 0},${(v - 4) | 0})`
            cg.fillRect(x + 1.5, y + 1.5, s - 3, s - 3)
            hg.fillStyle = `rgb(${(178 + n * 35) | 0},${(178 + n * 35) | 0},${(178 + n * 35) | 0})`
            hg.fillRect(x + 2, y + 2, s - 4, s - 4)
            const rv = 112 + n * 65
            rg.fillStyle = `rgb(${rv | 0},${rv | 0},${rv | 0})`
            rg.fillRect(x + 1.5, y + 1.5, s - 3, s - 3)
          }
        }
      }, { rx, ry, normalStrength: 2.6 })
    },
  }

  function absClamp(v) { return max(0, min(140, Math.abs(v))) }

  window.Street = window.Street || {}
  Street.pbr = pbr
})()
