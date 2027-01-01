// Plan, wall, piers, trim, ceiling / fixture family. Measured in game metres.
;(() => {
  const designs = {
    Малиновка: ['single', 0xe8dec6, 0xe2c993, 0x437044, 'grove'],
    Петровщина: ['vault', 0x85909b, 0x383e55, 0x0d2248, 'stars'],
    Михалово: ['single', 0xf3e7d8, 0xece1cb, 0x28252c, 'split'],
    Грушевка: ['single', 0xd1dad6, 0xd1dbdf, 0x356598, 'waves'],
    'Институт Культуры': ['vault', 0xe2d6d2, 0xcecbbe, 0x39383a, 'bands'],
    'Площадь Ленина': ['vault', 0xb07c77, 0xf6e9d8, 0x712e2e, 'globe'],
    Октябрьская: ['double', 0xd7d8d5, 0xd8d9d4, 0xb1843d, 'torch'],
    'Площадь Победы': ['double', 0xd2c3bd, 0xddd2ce, 0x916a45, 'fan'],
    'Площадь Якуба Коласа': ['double', 0xece4c9, 0xc89849, 0x7d4827, 'ceramic'],
    'Академия наук': ['double', 0xe7decf, 0x9a8b7b, 0x633f31, 'library'],
    'Парк Челюскинцев': ['vault', 0x344c42, 0xdedfdc, 0x272d2e, 'dishes'],
    Московская: ['double', 0xe2dcd5, 0xe1d7cc, 0x874645, 'relief'],
    Восток: ['vault', 0xd5cfb8, 0xe9e9d9, 0x9a864d, 'sunrise'],
    'Борисовский тракт': ['single', 0x94897c, 0xe2e1d9, 0x58312e, 'drums'],
    Уручье: ['single', 0x94adbf, 0x7297b4, 0x265079, 'sky'],
    'Каменная Горка': ['double', 0xd2d5d4, 0xe2e3dd, 0x776136, 'rock'],
    Кунцевщина: ['single', 0xdce1df, 0xfcf9f2, 0xf6b724, 'lemon'],
    Спортивная: ['double', 0xccd0d5, 0xd0d5db, 0x3e4555, 'spot'],
    Пушкинская: ['double', 0xe1dfd5, 0xe5cfaa, 0xb08a3b, 'lyre'],
    Молодёжная: ['vault', 0xefe9e2, 0xddd4cb, 0x713b40, 'folds'],
    Фрунзенская: ['vault', 0xcdbca8, 0xe9dcc9, 0x94702b, 'brass'],
    Немига: ['double', 0xe3ded9, 0xcdc6c1, 0x665334, 'river'],
    Купаловская: ['vault', 0x35744a, 0xd5dfc2, 0x214532, 'fern'],
    Первомайская: ['side', 0xe2d8d7, 0xc7bcca, 0x96383a, 'may'],
    Пролетарская: ['double', 0xd9d3c8, 0x657076, 0x8e3231, 'steel'],
    'Тракторный завод': ['vault', 0xe1ded4, 0xc1bdba, 0x656868, 'gears'],
    Партизанская: ['single', 0xe7e2db, 0x273342, 0xd2b568, 'blade'],
    Автозаводская: ['single', 0xefebe5, 0xe2e3df, 0x9b3630, 'piston'],
    Могилёвская: ['double', 0xd8dbdb, 0xe1e0d9, 0x172b6a, 'bridge'],
    'Слуцкий Гостинец': ['single', 0x636b7a, 0x9c9fa7, 0xe75742, 'loom'],
    'Неморшанский Сад': ['double', 0x2d3934, 0xf3eddd, 0x478251, 'leaves'],
    Аэродромная: ['vault', 0x8799ad, 0xd6dce5, 0x364871, 'flight'],
    'Ковальская Слобода': ['vault', 0x404552, 0xa3a5ab, 0x262a34, 'forge'],
    Вокзальная: ['double', 0x434044, 0xf2eee6, 0xe34c28, 'rails'],
    'Площадь Франтишка Богушевича': ['double', 0x31403c, 0xe1dfcb, 0x37a84c, 'verse'],
    'Юбилейная площадь': ['double', 0x383a42, 0xf2f2ef, 0xb92f21, 'portal'],
  }
  const tau = Math.PI * 2
  // Tileable mineral grain, veins and bevelled joints, shared by all stations.
  let stoneMaps
  function stone(T, granite) {
    const c = document.createElement('canvas'),
      n = (c.width = c.height = 512)
    const g = c.getContext('2d'),
      pixels = g.createImageData(n, n)
    let seed = 127
    function random() {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
      return seed / 4294967296
    }
    const field = new Float32Array(n * n)
    for (let k = 4; k <= 256; k *= 2) {
      const samples = Float32Array.from({ length: k * k }, () => random() - 0.5)
      const at = (x, y) => samples[(y % k) * k + (x % k)]
      for (let y = 0; y < n; y++)
        for (let x = 0; x < n; x++) {
          const a = (x * k) / n,
            b = (y * k) / n,
            i = a | 0,
            j = b | 0,
            u = a - i,
            v = b - j
          field[y * n + x] +=
            ((at(i, j) * (1 - u) + at(i + 1, j) * u) * (1 - v) + (at(i, j + 1) * (1 - u) + at(i + 1, j + 1) * u) * v) /
            Math.sqrt(k)
        }
    }
    for (let i = 0; i < field.length; i++) {
      const x = i % n,
        y = i >> 9,
        f = field[i],
        vein = Math.sin(tau * ((x + y * 2) / n + f * 1.6))
      const q = granite
        ? 217 + f * 58 + (random() - 0.5) * 68 - (random() < 0.08 ? 70 : 0)
        : 227 + f * 86 + random() * 11 - 42 * Math.pow(Math.abs(vein), 20)
      pixels.data.set([q, q, q - f * 14, 255], i * 4)
    }
    g.putImageData(pixels, 0, 0)
    for (let x = 0; x < n; x += 128)
      for (let y = 0; y < n; y += granite ? 128 : 256) {
        g.fillStyle = 'rgba(0,0,0,' + random() * 0.08 + ')'
        g.fillRect(x, y, 128, granite ? 128 : 256)
        g.strokeStyle = '#26232865'
        g.strokeRect(x, y, 128, granite ? 128 : 256)
        g.strokeStyle = '#ffffff78'
        g.strokeRect(x + 1, y + 1, 126, granite ? 126 : 254)
      }
    const map = new T.CanvasTexture(c)
    map.wrapS = map.wrapT = T.RepeatWrapping
    map.anisotropy = 8
    map.colorSpace = T.SRGBColorSpace
    return map
  }

  Street.buildStation = (T, station, line, clock, mirror) => {
    const [plan, wall, pier, trim, style] = designs[station]
    const group = new T.Group(),
      blocks = [],
      doors = [],
      batches = new Map(),
      maps = []
    const side = plan === 'side',
      vault = plan === 'vault',
      modern = line.id === 3,
      hasUnderpass = station === 'Пушкинская' && !side
    const axis = side ? 6.35 : 0,
      edge = side ? 3.5 : -5.3,
      track = edge - 1.8
    const unit = new T.BoxGeometry(),
      round = new T.CylinderGeometry(0.5, 0.5, 1, 24)
    const ball = new T.SphereGeometry(0.5, 16, 12),
      tmp = new T.Object3D()
    stoneMaps ??= [stone(T, false), stone(T, true)]
    const mats = new Map()
    function material(color, type = 'matte') {
      const key = color + type
      if (mats.has(key)) return mats.get(key)
      const mat =
        type === 'light'
          ? new T.MeshBasicMaterial({ color, toneMapped: false })
          : new T.MeshStandardMaterial({
              color,
              roughness: type === 'metal' ? 0.28 : 0.63,
              metalness: type === 'metal' ? 0.36 : 0,
            })
      mats.set(key, mat)
      return mat
    }
    function batch(geom, m, x, y, z, w, h, d, rx = 0, ry = 0, rz = 0) {
      const mat = typeof m === 'number' ? material(m) : m,
        key = geom.id + ':' + mat.id
      if (!batches.has(key)) batches.set(key, { geom, mat, items: [] })
      tmp.position.set(x, y, z)
      tmp.rotation.set(rx, ry, rz)
      tmp.scale.set(w, h, d)
      tmp.updateMatrix()
      batches.get(key).items.push(tmp.matrix.clone())
    }
    const box = (...args) => batch(unit, ...args)
    const cyl = (m, x, y, z, w, h) => batch(round, m, x, y, z, w, h, w)
    function mesh(geo, mat, x, y, z, ry = 0, rx = 0) {
      const obj = new T.Mesh(geo, mat)
      obj.position.set(x, y, z)
      obj.rotation.set(rx, ry, 0, 'YXZ')
      group.add(obj)
      return obj
    }
    function panel(map, x, y, z, w, h, angle) {
      mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map, toneMapped: false, transparent: true }), x, y, z, angle)
    }
    function text(str, fg, bg, width = 1024) {
      const c = document.createElement('canvas')
      c.width = width
      c.height = 128
      const g = c.getContext('2d')
      if (bg) {
        g.fillStyle = bg
        g.fillRect(0, 0, width, 128)
      }
      g.fillStyle = fg
      g.textAlign = 'center'
      g.textBaseline = 'middle'
      g.font = 'bold 80px Arial'
      g.fillText(str, width / 2, 68, width - 38)
      const map = new T.CanvasTexture(c)
      map.colorSpace = T.SRGBColorSpace
      map.anisotropy = 8
      maps.push(map)
      return map
    }
    function stoneMat(color, scaleX, scaleY, floor = false) {
      const map = stoneMaps[+floor].clone()
      map.repeat.set(scaleX, scaleY)
      map.needsUpdate = true
      maps.push(map)
      return new T.MeshStandardMaterial({ map, color, roughness: floor ? 0.32 : 0.54 })
    }
    const white = 0xeeeae4,
      black = 0x252731,
      metal = material(0xb9c0c6, 'metal'),
      accent = material(trim, 'metal')
    const led = material(modern ? 0xf9fcff : 0xfffaeb, 'light'),
      gold = material(0xffda81, 'light')
    const marble = stoneMat(pier, 0.36, 1.05),
      tiles = stoneMat(wall, 24, 1.3)
    const sides = [-1, 1],
      label = Street.metroNames[station]
    const name = text(label, modern || ['fern', 'dishes', 'stars'].includes(style) ? '#ffffff' : '#252935', null)
    const exit = text('↑   ВЫХАД У ГОРАД', '#fff', '#186249', 920)
    const stop = (x, z, w, d) => blocks.push([x, z, w / 2 + 0.24, d / 2 + 0.24])
    // Reflect the actual hall and moving train in a rough polished granite surface.
    const floor = stoneMat(
      style === 'ceramic' || style === 'leaves' ? 0xceb28e : style === 'lyre' ? 0xcac0b9 : 0xaaa9aa,
      34,
      side ? 2 : 4,
      true,
    )
    floor.onBeforeCompile = (shader) => {
      shader.uniforms.reflected = { value: mirror.texture }
      shader.uniforms.viewport = { value: mirror.viewportSize }
      shader.fragmentShader =
        'uniform sampler2D reflected;uniform vec2 viewport;\n' +
        shader.fragmentShader.replace(
          '#include <opaque_fragment>',
          `
        vec2 uvR=gl_FragCoord.xy/viewport;
        uvR.y=1.-uvR.y+(sampledDiffuseColor.r-.65)*.012;
        float shine=.06+.27*pow(1.-abs(normalize(vViewPosition).z),2.);
        shine+=.11*(1.-abs(dot(normal,normalize(vViewPosition))));
        outgoingLight=mix(outgoingLight,texture2D(reflected,uvR).rgb,shine);
        #include <opaque_fragment>`,
        )
    }
    const floors = []
    const shadeCanvas = document.createElement('canvas')
    shadeCanvas.width = shadeCanvas.height = 128
    const g = shadeCanvas.getContext('2d')
    const shade = g.createRadialGradient(64, 64, 3, 64, 64, 64)
    shade.addColorStop(0, '#1a1210dd')
    shade.addColorStop(0.4, '#1d151265')
    shade.addColorStop(1, '#00000000')
    g.fillStyle = shade
    g.fillRect(0, 0, 128, 128)
    const ao = new T.CanvasTexture(shadeCanvas)
    maps.push(ao)
    const shadow = new T.MeshBasicMaterial({ map: ao, transparent: true, depthWrite: false })
    const contact = (x, z, w, d) => batch(unit, shadow, x, 0.013, z, w, 0.001, d)

    for (const s of side ? sides : [1]) {
      const z = axis * s,
        w = side ? 5.7 : 10.6
      floors.push(mesh(new T.BoxGeometry(92, 1.12, w), material(black), 0, -0.58, z))
      floors.push(mesh(new T.PlaneGeometry(92, w), floor, 0, 0, z, 0, -Math.PI / 2))
      for (const q of sides) {
        box(black, 0, 0.005, z + q * (w / 2 - 0.91), 92, 0.008, 0.115)
        box(trim, 0, 0.005, z + q * (w / 2 - 1.05), 92, 0.008, 0.035)
      }
    }
    // Slender granite bands and recessed medallions set out on the column grid.
    const inset = style === 'lyre' ? 0x926b57 : modern ? 0x656369 : 0x585359
    for (const z of side ? [-6.35, 6.35] : [0]) {
      const span = side ? 1.67 : 2.17
      for (const q of sides) {
        box(inset, 0, 0.005, z + span * q, 92, 0.007, 0.077)
        box(inset, 0, 0.005, z + (span - 0.12) * q, 92, 0.007, 0.026)
      }
      if (!modern)
        for (let x = -33; x <= 33; x += 6) {
          if (plan === 'single' || style === 'lyre' || style === 'ceramic') {
            box(inset, x, 0.006, z, 1.08, 0.007, 1.08, 0, Math.PI / 4)
            box(pier, x, 0.011, z, 0.91, 0.006, 0.91, 0, Math.PI / 4)
            box(inset, x, 0.015, z, 0.64, 0.005, 0.64, 0, Math.PI / 4)
          } else for (const q of sides) box(inset, x + q * 0.17, 0.006, z, 0.057, 0.006, span * 2)
        }
    }
    for (const s of sides) {
      const z = s * Math.abs(track),
        lip = s * Math.abs(edge)
      box(0x17181c, 0, -1.34, z, 160, 0.45, 3.8)
      for (let x = -46; x < 46; x += 0.68) box(0x463c35, x, -1.07, z, 0.23, 0.14, 2.7)
      for (const q of sides) {
        box(metal, 0, -0.92, z + q * 0.76, 160, 0.18, 0.1)
        box(0x545153, 0, -1, z + q * 0.76, 160, 0.05, 0.22)
      }
      const stripe = lip + (side ? 1 : -1) * s * 0.45
      box(0xe4bd55, 0, 0.009, stripe, 92, 0.015, 0.29)
      for (let x = -45.95; x < 46; x += 0.14) box(0xf4ca6b, x, 0.021, stripe, 0.052, 0.014, 0.235)
      box(tiles, 0, 2.5, s * 9.39, 93, 6.6, 0.38)
      box(black, 0, -0.18, s * 9.13, 92, 1.22, 0.16)
      box(accent, 0, 0.49, s * 9.12, 92, 0.09, 0.16)
      box(trim, 0, 3.17, s * 9.12, 92, 0.12, 0.17)
      box(led, 0, 3.69, s * 8.95, 92, 0.09, 0.18)
      for (let x = -36; x <= 36; x += 12) {
        if (!modern) panel(name, x, 2.08, s * 9.09, 6.3, 0.76, s > 0 ? Math.PI : 0)
        if ((style === 'relief' || style === 'brass') && x !== -36 && x !== 12) {
          for (let k = -2; k <= 2; k++) box(accent, x + 5.9 + k * 0.19, 1.92, s * 9.09, 0.075, 1.7 - 0.37 * Math.abs(k), 0.13)
        }
      }
      if (hasUnderpass) {
        // Leave a 4.6m wide walkable portal open at the top of the platform staircase into the Pushkinskaya Vestibule & Underpass!
        box(0x10121a, s * 46, 2, -5.9, 0.32, 10, 7.2)
        box(0x10121a, s * 46, 2, 5.9, 0.32, 10, 7.2)
        box(0x10121a, s * 46, 1.85, 0, 0.32, 3.85, 4.8)
        box(0x10121a, s * 46, 7.6, 0, 0.32, 1.6, 4.8)
        box(marble, s * 45.75, 5.4, -2.42, 0.48, 3.25, 0.34)
        box(marble, s * 45.75, 5.4, 2.42, 0.48, 3.25, 0.34)
        box(accent, s * 45.75, 6.96, 0, 0.52, 0.22, 5.18)
      } else {
        box(0x10121a, s * 46, 2, 0, 0.32, 10, 19)
      }
      batch(ball, material(s === 1 ? 0xfd4831 : 0x36ff99, 'light'), s * 45.78, 2.8, track - 0.96, 0.21, 0.21, 0.21)
      for (const q of side ? sides : [1]) {
        const mid = axis * q
        for (let i = 0; i < 22; i++) {
          const h = (i + 1) * 0.172
          box(0x99978f, s * (38.8 + i * 0.31), h / 2, mid, 0.314, h, 4.35)
          box(metal, s * (38.66 + i * 0.31), h, mid, 0.045, 0.02, 4.35)
        }
        for (const k of [-2.16, 0, 2.16]) {
          box(metal, s * 42, 2.73, mid + k, 7.77, 0.075, 0.075, 0, 0, s * 0.508)
          for (let j = 0; j < 6; j++) box(metal, s * (38.77 + j * 1.28), 0.63 + j * 0.71, mid + k, 0.06, 1.15, 0.06)
        }
        panel(exit, s * 38.65, 3.34, mid, 3.9, 0.53, (-s * Math.PI) / 2)
        panel(clock, s * 38.62, 3.34, mid - 2.95, 1.42, 0.54, (-s * Math.PI) / 2)
      }
    }
    // Section through the vault, or beam-and-column structure.
    const H = modern ? 5.55 : 4.85
    if (vault) {
      const high = style === 'stars' ? 0x141d3b : white
      for (let j = 0; j < 36; j++) {
        const a = (j - 17.5) * 0.064
        const z = 9.95 * Math.sin(a),
          y = 1.94 + 4.72 * Math.cos(a)
        box(high, 0, y, z, 92, 0.18, 0.65, Math.atan(0.474 * Math.tan(a)))
        if (style === 'stars') {
          for (let n = 0; n < 26; n++) batch(ball, led, Math.sin(j * 35.2 + n * 13.7) * 45, y - 0.12, z, 0.061, 0.061, 0.061)
        }
        if (['gears', 'bands', 'dishes', 'folds', 'sunrise'].includes(style)) {
          const spacing = style === 'gears' ? 2 : 6
          for (let x = -42; x <= 42; x += spacing)
            box(
              style === 'bands' || style === 'dishes' ? trim : 0xccccce,
              x,
              y - 0.12,
              z,
              style === 'bands' ? 0.22 : 0.085,
              0.16,
              0.66,
              Math.atan(0.474 * Math.tan(a)),
            )
        }
      }
      for (const s of sides) {
        box(trim, 0, 3.98, s * 8.46, 92, 0.25, 1.48)
        box(led, 0, 4.14, s * 7.98, 92, 0.1, 0.56)
        if (style === 'stars' || style === 'forge') {
          box(black, 0, 6.17, s * 1.03, 92, 0.42, 1.97)
          box(led, 0, 5.93, s * 1.92, 92, 0.08, 0.23)
        }
      }
    } else {
      box(style === 'verse' || style === 'leaves' ? 0x25292c : white, 0, H + 0.15, 0, 92, 0.3, 18.6)
      const rows = plan === 'double' ? [-2.83, 2.83] : [0]
      for (const z of rows) {
        box(white, 0, H - 0.22, z, 92, 0.44, 0.99)
        for (let x = -36; x <= 36; x += 6) {
          const radius = style === 'piston' ? 1.68 : style === 'blade' ? 1.12 : 0.9
          const square = ['portal', 'may', 'blade', 'steel', 'ceramic', 'lyre', 'river', 'library', 'relief', 'fan'].includes(
            style,
          )
          const column = (m, y, d, h) => (square ? box(m, x, y, z, d, h, d) : cyl(m, x, y, z, d, h))
          column(marble, H / 2, radius, H)
          column(black, 0.1, radius + 0.07, 0.2)
          column(accent, 0.24, radius + 0.04, 0.08)
          column(accent, H - 0.55, radius + 0.08, 0.16)
          stop(x, z, radius, radius)
          contact(x, z, radius * 3.1, radius * 3.1)
          if (['lemon', 'rock', 'drums', 'library', 'grove'].includes(style)) column(accent, 0.65, radius + 0.02, 0.86)
          if (style === 'piston' || style === 'drums')
            for (const y of [0.65, 0.8, 3.66, 3.85]) column(accent, y, radius + 0.05, 0.095)
          if (style === 'lyre' || style === 'torch' || style === 'fan' || style === 'grove') {
            column(accent, 3.21, 1.04, 0.17)
            for (let k = 0; k < 8; k++) {
              const a = (k * tau) / 8
              const u = x + Math.sin(a) * 0.74,
                v = z + Math.cos(a) * 0.74
              box(accent, x + 0.38 * Math.sin(a), 3.22, z + 0.38 * Math.cos(a), 0.07, 0.08, 0.8, 0, a)
              cyl(accent, u, 3.36, v, 0.14, 0.31)
              cyl(style === 'lyre' ? led : gold, u, 3.72, v, 0.128, 0.51)
              cyl(accent, u, 4, v, 0.14, 0.06)
              if (style === 'grove' || style === 'fan') box(accent, u, 4, v, 0.095, 1.4, 0.11, 0.52, a)
            }
          }
          if (style === 'lyre') {
            for (const q of sides) for (const k of sides) box(accent, x + 0.43 * q, 1.73, z + 0.43 * k, 0.055, 2.86, 0.055)
            if (x < 36)
              for (let k = 0; k < 18; k++) {
                const a = ((k + 0.5) * Math.PI) / 18
                const y = 3.59 + Math.sin(a) * 0.96
                box(white, x + 3 - 2.85 * Math.cos(a), y, z, 0.51, 0.28, 1.04, 0, 0, Math.atan(0.34 / Math.tan(a)))
                box(white, x + 3 - 2.85 * Math.cos(a), (H + y) / 2, z, 0.49, H - y, 0.91)
              }
          }
          if (style === 'ceramic')
            for (let k = 0; k < 9; k++) {
              const y = 0.58 + k * 0.36
              box(accent, x, y, z, 0.918, 0.032, 0.918)
              for (const q of sides) box(0xe4c282, x + 0.46 * q, y + 0.16, z, 0.045, 0.19, 0.19, Math.PI / 4)
            }
          if (style === 'steel' || style === 'blade' || style === 'river')
            for (const q of sides) box(accent, x, 2.2, z + q * (radius / 2 + 0.01), 0.115, 4.1, 0.04)
        }
      }
      for (let x = -45; x <= 45; x += 1.5) {
        box(0xc8c9c7, x, H - 0.04, 0, 0.065, 0.09, 18)
        if (style === 'portal' || style === 'relief' || style === 'may' || style === 'ceramic')
          box(white, x, H - 0.16, 0, 0.36, 0.25, 18)
        if (style === 'sky' || style === 'waves')
          for (const s of sides) box(trim, x, H - 0.23, s * 4, 0.19, 0.29, 5.5, 0.065 * s)
      }
      for (const s of sides) {
        box(0x7d7e81, 0, H - 0.26, s * 4.86, 92, 0.23, 0.78)
        box(led, 0, H - 0.4, s * 4.86, 92, 0.08, 0.54)
        if (['lemon', 'river', 'bridge', 'split', 'sky', 'rails', 'drums'].includes(style))
          box(trim, 0, H - 0.26, s * 1.34, 92, 0.24, 2.58)
        if (style === 'verse' || style === 'rails')
          for (let j = 1; j <= 4; j++)
            box(
              material(style === 'verse' ? 0x8cffa6 : s > 0 ? 0xc1ebff : 0xff6935, 'light'),
              0,
              H - 0.425,
              s * j * 0.47,
              92,
              0.08,
              0.085,
            )
        if (style === 'loom')
          for (let j = 0; j < 16; j++)
            box(j % 3 === 0 ? led : j % 3 === 1 ? trim : 0x5274af, -45 + 6 * j, H - 0.52, 2 * s, 0.13, 0.09, 7, 0, s * 0.83)
      }
      if (style === 'bridge') for (const x of [-31, 31]) box(0xb9b6b0, x, 4, 0, 5, 0.96, 17)
      if (style === 'portal') box(trim, 45.68, 4.2, 0, 0.12, 3, 5.66)
    }
    for (let x = -36; x <= 36; x += 6) {
      if (style === 'dishes' || style === 'gears' || style === 'spot') {
        cyl(black, x, vault ? 5.76 : 4.23, 0, 0.07, vault ? 1.55 : 0.96)
        const y = vault ? 5.12 : 3.85,
          r = style === 'spot' ? 0.57 : 1.75
        cyl(accent, x, y, 0, r, 0.28)
        cyl(led, x, y - 0.16, 0, r * 0.91, 0.08)
        if (style === 'gears')
          for (let k = 0; k < 16; k++) cyl(led, x + Math.sin((k * tau) / 16), y - 0.08, Math.cos((k * tau) / 16), 0.14, 0.36)
      } else if (style === 'flight' || style === 'forge' || style === 'leaves') {
        for (const z of [-1.6, 1.6]) {
          const y = vault ? 5.87 : 4.8
          for (const s of sides)
            for (const q of sides) box(led, x + q * 0.5, y, z + s * 0.5, 1.47, 0.062, 0.082, 0, (s * q * Math.PI) / 4)
          if (style === 'leaves')
            for (let j = 0; j < 30; j++)
              batch(ball, j % 2 ? trim : 0x759553, x + 2.7 * Math.sin(j * 7), 5.18, z + Math.cos(j * 2.7), 0.7, 0.32, 0.6)
        }
      } else if (vault) {
        for (const s of sides) box(led, x, 5.92, s * 4.22, style === 'bands' ? 1.46 : 4.9, 0.09, 0.28, s * 0.21)
      } else if (!['verse', 'rails', 'loom'].includes(style))
        for (const s of sides) box(led, x, H - 0.46, side ? s * 6 : s * 1.89, 5.56, 0.075, style === 'lyre' ? 0.16 : 0.33)
    }
    // Longitudinal seats, central memorial and line-specific wayfinding.
    for (const x of [-30, -18, -6, 6, 18, 30]) {
      if (style === 'globe' && Math.abs(x) < 10) continue
      const z = side ? 8.47 : plan === 'single' ? -1.07 : 0
      for (const q of sides) box(metal, x + q * 0.98, 0.22, z, 0.12, 0.43, 0.54)
      for (let j = -3; j <= 3; j++) box(0x905b3d, x, 0.472, z + j * 0.081, 2.56, 0.085, 0.072)
      stop(x, z, 2.56, 0.57)
      contact(x, z, 4.76, 1.76)
    }
    if (style === 'globe') {
      cyl(marble, 0, 1.56, 0, 1.56, 3.12)
      cyl(accent, 0, 3.14, 0, 1.78, 0.11)
      batch(ball, material(0xd7a64e, 'metal'), 0, 4.03, 0, 1.77, 1.77, 1.77)
      for (let i = 0; i < 24; i++)
        box(accent, 1.07 * Math.sin((i * tau) / 24), 3.44, 1.07 * Math.cos((i * tau) / 24), 0.055, 1.28, 0.055)
      stop(0, 0, 2.2, 2.2)
      contact(0, 0, 5, 5)
    }
    const idx = line.list.indexOf(station),
      dir = idx === line.list.length - 1 ? -1 : 1
    const route = text('М' + line.id + '   ' + Street.metroNames[line.list[idx + dir]] + '   →', '#fff', line.css)
    const signZ = plan === 'single' ? 2.23 : axis
    for (const x of [-21, 15]) {
      for (const q of sides) {
        box(black, x, 3.78, signZ + q * 1.09, 0.042, 1.95, 0.042)
        panel(route, x + q * 0.063, 3.08, signZ, 3.01, 0.36, (q * Math.PI) / 2)
        panel(exit, x + q * 0.063, 3.46, signZ, 3.01, 0.36, (q * Math.PI) / 2)
      }
      box(black, x, 3.26, signZ, 0.117, 0.83, 3.12)
    }
    if (style === 'lyre') {
      // Recesses in the soffit of each arch.
      for (const z of [-2.83, 2.83])
        for (let x = -36; x < 36; x += 6)
          for (let k = 0; k < 18; k++) {
            const a = ((k + 0.5) * Math.PI) / 18
            box(
              0xc5c1ba,
              x + 3 - 2.85 * Math.cos(a),
              3.434 + Math.sin(a) * 0.96,
              z,
              0.51,
              0.04,
              0.68,
              0,
              0,
              Math.atan(0.34 / Math.tan(a)),
            )
          }
    }
    // Diagrams are drawn from the actual travel order and current stop.
    const planCv = document.createElement('canvas')
    planCv.width = 2048
    planCv.height = 432
    const p = planCv.getContext('2d')
    p.fillStyle = '#f3f1e9'
    p.fillRect(0, 0, 2048, 432)
    p.fillStyle = line.css
    p.fillRect(0, 0, 2048, 64)
    p.font = 'bold 34px Arial'
    p.fillStyle = '#fff'
    p.fillText(line.name.toUpperCase(), 36, 44)
    p.textAlign = 'right'
    p.fillText(label, 2010, 44)
    p.fillStyle = line.css
    p.fillRect(115, 350, 1818, 16)
    line.list.forEach((st, i) => {
      const x = 115 + (i * 1818) / (line.list.length - 1)
      p.fillStyle = i === idx ? '#151724' : line.css
      p.beginPath()
      p.arc(x, 358, i === idx ? 33 : 22, 0, tau)
      p.fill()
      p.fillStyle = i === idx ? '#ffcd3c' : '#fff'
      p.beginPath()
      p.arc(x, 358, i === idx ? 23 : 12, 0, tau)
      p.fill()
      p.save()
      p.translate(x - 6, 304)
      p.rotate(-1.12)
      p.textAlign = 'left'
      p.fillStyle = i === idx ? line.css : '#232534'
      p.font = 'bold 26px Arial'
      p.fillText(Street.metroNames[st], 0, 0, 230)
      p.restore()
    })
    const diagram = new T.CanvasTexture(planCv)
    diagram.colorSpace = T.SRGBColorSpace
    diagram.anisotropy = 8
    maps.push(diagram)
    for (const s of sides) {
      for (const x of [-30, 18]) panel(diagram, x, 1.98, s * 9.01, 5.23, 1.1, s > 0 ? Math.PI : 0)
      if (modern)
        for (const x of [-24, 0, 24]) {
          box(black, x, 3.48, s * 5.2, 6, 0.83, 0.14)
          panel(name, x, 3.48, s * 5.11, 5.6, 0.66, s > 0 ? Math.PI : 0)
        }
    }
    // Individual reliefs, metalwork and light fittings.
    if (style === 'lyre' || style === 'fern' || style === 'grove') {
      const art = document.createElement('canvas')
      art.width = 512
      art.height = 512
      const pen = art.getContext('2d')
      pen.lineWidth = 10
      pen.strokeStyle = style === 'lyre' ? '#906221' : style === 'fern' ? '#a7ca91' : '#6d8339'
      pen.shadowColor = '#08070085'
      pen.shadowOffsetY = 6
      pen.shadowBlur = 5
      if (style === 'lyre') {
        pen.stroke(
          new Path2D(
            'M106 70 C120 145 28 307 113 357 Q256 477 399 357 C484 307 392 145 406 70 M94 151 H418 M161 403 H351 M144 432 H368',
          ),
        )
        pen.lineWidth = 5
        for (let x = 162; x <= 350; x += 31) {
          pen.beginPath()
          pen.moveTo(x, 149)
          pen.lineTo(x, 375)
          pen.stroke()
        }
        for (const x of [112, 400]) {
          pen.beginPath()
          pen.arc(x, 69, 26, 0, tau)
          pen.stroke()
        }
      } else {
        pen.stroke(new Path2D('M243 459 Q222 139 288 59'))
        for (const s of sides)
          for (let k = 0; k < 8; k++) {
            const x = 240 + k * 3,
              y = 408 - k * 40
            pen.beginPath()
            pen.moveTo(x, y)
            pen.quadraticCurveTo(x + s * 99, y - 8, x + s * (160 - k * 12), y - 84)
            pen.quadraticCurveTo(x + s * 72, y - 94, x, y)
            pen.stroke()
          }
      }
      const artTex = new T.CanvasTexture(art)
      artTex.colorSpace = T.SRGBColorSpace
      maps.push(artTex)
      for (const s of sides) for (const x of [-18, -6, 6, 30]) panel(artTex, x, 1.9, s * 9.03, 1.85, 1.85, s > 0 ? Math.PI : 0)
    }
    if (style === 'river' || style === 'lemon' || style === 'portal' || style === 'spot') {
      for (let x = -42; x < 44; x += 3) {
        box(style === 'river' ? gold : led, x, H - 0.52, 0, 0.13, 0.09, 3.62)
        if (style === 'river') box(black, x, H - 0.46, 0, 0.21, 0.08, 4.35)
      }
    }
    if (style === 'stars')
      for (let x = -45; x < 45; x += 1.25) {
        for (const s of sides) box(metal, x, 5.94, 0.76 * s, 0.054, 0.072, 1.98, 0, s * 0.61)
      }
    if (style === 'sunrise' || style === 'folds')
      for (let x = -42; x <= 42; x += 3) {
        for (const s of sides) box(led, x, 4.63, s * 7.7, 0.32, 0.11, 1.41, s * 0.55)
      }
    if (style === 'loom' || style === 'rock' || style === 'sky') {
      for (let x = -36; x <= 36; x += 6)
        for (const z of plan === 'double' ? [-2.83, 2.83] : [0]) {
          for (let i = 0; i < 16; i++) {
            const a = (tau * i) / 16
            box(style === 'loom' ? metal : accent, x + 0.45 * Math.sin(a), 2.52, z + 0.45 * Math.cos(a), 0.024, 3.9, 0.024)
          }
        }
    }
    const gates = []
    for (let c = 0; c < 4; c++) for (const d of [-2.6, 2.6]) gates.push(-24 + c * 15.8 + d)
    if (modern) {
      const glass = new T.MeshStandardMaterial({
        color: 0x6397a8,
        transparent: true,
        opacity: 0.32,
        depthWrite: false,
        roughness: 0.19,
      })
      for (const s of sides) {
        const z = s * 5.19
        box(black, 0, 2.69, z, 92, 0.38, 0.24)
        box(led, 0, 2.92, z, 92, 0.045, 0.21)
        let last = -46
        for (const x of [...gates, 46.84]) {
          const length = x - 0.84 - last,
            middle = last + length * 0.5
          box(glass, middle, 1.3, z, length, 2.51, 0.055)
          box(black, middle, 0.24, z, length, 0.48, 0.12)
          box(trim, middle, 1.34, z, length, 0.067, 0.08)
          for (let j = 0; j <= Math.ceil(length / 1.53); j++)
            box(metal, last + (j * length) / Math.ceil(length / 1.53), 1.26, z, 0.08, 2.55, 0.14)
          last = x + 0.84
          if (x > 46) break
          for (const q of sides) {
            const leaf = new T.Group()
            leaf.position.set(x + q * 0.417, 0, z + s * 0.096)
            group.add(leaf)
            const pane = new T.Mesh(unit, glass)
            pane.scale.set(0.83, 2.48, 0.06)
            pane.position.y = 1.25
            leaf.add(pane)
            for (const [u, y, w, h] of [
              [q * 0.39, 1.25, 0.06, 2.5],
              [-q * 0.39, 1.25, 0.06, 2.5],
              [0, 0.17, 0.83, 0.34],
              [0, 1.34, 0.83, 0.1],
            ]) {
              const piece = new T.Mesh(unit, y === 1.34 ? accent : metal)
              piece.scale.set(w, h, 0.09)
              piece.position.set(u, y, 0)
              leaf.add(piece)
            }
            if (s < 0) doors.push([leaf, leaf.position.x, q])
          }
        }
      }
    }
    // ===== WALKABLE PUSHKINSKAYA UNDERGROUND VESTIBULE («ВЕСТИБЮЛЬ») & PEDESTRIAN UNDERPASS («ПОДЗЕМКА») =====
    if (hasUnderpass) {
      const uy = 3.784 // exact elevation of top platform stair landing
      const uH = 3.35 // vestibule & underpass ceiling height
      const glassMat = new T.MeshStandardMaterial({
        color: 0x6ea8bc,
        transparent: true,
        opacity: 0.34,
        roughness: 0.16,
      })
      const underTile = stoneMat(0xe6dfd0, 12, 1.4)
      const underFloor = stoneMat(0xbdb6ac, 14, 6, true)
      const daySky = material(0xdbf0ff, 'light')
      const turnGreen = material(0x28ee72, 'light')
      const turnRed = material(0xff3838, 'light')
      const warmShop = material(0xffe6b0, 'light')

      for (const s of sides) {
        const isWest = s < 0
        // 1. Ticket Vestibule Hall (|x| from 45.5 to 54.8, z from -6.6 to +6.6)
        const vx = s * 50.15
        box(underFloor, vx, uy - 0.14, 0, 9.4, 0.28, 13.4)
        box(white, vx, uy + uH + 0.14, 0, 9.5, 0.28, 13.4)
        // Side marble walls + warm recessed vestibule light strips
        for (const q of sides) {
          box(marble, vx, uy + uH * 0.5, q * 6.72, 9.4, uH, 0.26)
          box(led, vx, uy + uH - 0.06, q * 2.6, 8.2, 0.08, 0.32)
        }
        // Yellow tactile guide path leading straight from top of stairs through turnstiles into underpass
        box(0xe4bd55, s * 52.8, uy + 0.012, 0, 14.5, 0.018, 0.42)
        // Ticket Booth («КАСА · ЖЭТОНЫ») on north wall (z = -5.65)
        box(0x243446, s * 49.0, uy + 0.58, -5.65, 4.6, 1.16, 1.75)
        box(glassMat, s * 49.0, uy + 1.85, -4.82, 4.4, 1.42, 0.08)
        box(warmShop, s * 49.0, uy + 2.45, -5.75, 3.8, 0.16, 1.1)
        const kasaSign = text('КАСА  ·  ЖЭТОНЫ  ·  ПРАЯЗНЫЯ', '#fff', '#144c88', 1024)
        panel(kasaSign, s * 49.0, uy + 2.86, -4.74, 4.4, 0.44, 0)

        // Row of 5 Brushed Stainless Minsk Metro Turnstiles («Турникеты») across |x| = 50.6
        for (const tz of [-4.2, -2.1, 0, 2.1, 4.2]) {
          box(metal, s * 50.6, uy + 0.52, tz, 1.38, 1.04, 0.26)
          box(0x1b222c, s * 50.6, uy + 1.06, tz, 1.42, 0.06, 0.28)
          box(tz === -4.2 || tz === 4.2 ? turnRed : turnGreen, s * 49.9, uy + 0.88, tz, 0.06, 0.14, 0.14)
          box(turnGreen, s * 51.3, uy + 0.88, tz, 0.06, 0.14, 0.14)
          // Retractable clear glass wing paddles (left open for smooth walking!)
          box(glassMat, s * 50.6, uy + 0.62, tz + 0.34, 0.05, 0.72, 0.42)
        }
        // Overhead vestibule red Line 2 portal signboard
        const vestSign = text('М2  ПУШКІНСКАЯ  ·  ПАДЗЕМНЫ ПЕРАХОД', '#fff', line.css, 1280)
        panel(vestSign, s * 54.45, uy + 2.86, 0, 5.4, 0.48, (-s * Math.PI) / 2)
        panel(vestSign, s * 55.15, uy + 2.86, 0, 5.4, 0.48, (s * Math.PI) / 2)

        // 2. Wide Subterranean Pedestrian Underpass Corridor («Подземный переход», |x| in [54.8, 62.4], z in [-15.2, +15.2])
        const ux = s * 58.6
        box(underFloor, ux, uy - 0.14, 0, 7.8, 0.28, 30.8)
        box(white, ux, uy + uH + 0.14, 0, 7.8, 0.28, 30.8)
        // Far tiled retaining wall (|x| = 62.5) + inner transition wall (|x| = 54.7 outside z = ±6.6)
        box(underTile, s * 62.55, uy + uH * 0.5, 0, 0.26, uH, 30.8)
        for (const q of sides) {
          box(underTile, s * 54.7, uy + uH * 0.5, q * 11.0, 0.26, uH, 8.8)
          box(0xe4bd55, ux, uy + 0.012, q * 0.0, 0.38, 0.018, 28.0) // tactile strip along underpass axis!
          box(led, s * 58.6 + q * 1.65, uy + uH - 0.05, 0, 0.24, 0.08, 27.5)
        }
        // Central row of tiled underpass pillars
        for (const pz of [-8.4, 0, 8.4]) {
          box(marble, ux, uy + uH * 0.5, pz, 0.62, uH, 0.62)
          box(accent, ux, uy + 0.16, pz, 0.68, 0.32, 0.68)
        }

        // Illuminated Underpass Trade Kiosks embedded along the far wall (|x| = 61.7) with rich procedural shopfront displays!
        const shopCanvas = (kind) => {
          const c = document.createElement('canvas')
          c.width = 512; c.height = 224
          const g2 = c.getContext('2d')
          g2.fillStyle = kind === 'coffee' ? '#2c1e16' : kind === 'flowers' ? '#203324' : '#1e2b3a'
          g2.fillRect(0, 0, 512, 224)
          // Warm interior ceiling strip
          g2.fillStyle = '#fff1cc'; g2.fillRect(16, 12, 480, 14)
          if (kind === 'flowers') {
            // Colorful Minsk flower stall bouquets in buckets!
            const cols = ['#e63048', '#f5c224', '#ff7098', '#f8f8f0', '#b848e0', '#ff6428']
            for (let i = 0; i < 8; i++) {
              const bx = 42 + i * 58
              g2.fillStyle = '#365838'; g2.fillRect(bx - 12, 136, 24, 72)
              g2.fillStyle = cols[i % cols.length]
              for (let j = 0; j < 5; j++) {
                g2.beginPath(); g2.arc(bx + (j - 2) * 8, 122 + (j % 2) * 10, 13, 0, tau); g2.fill()
              }
            }
          } else if (kind === 'coffee') {
            // Cozy espresso bar: backlit menu board, chrome espresso machine & pastry showcase!
            g2.fillStyle = '#181412'; g2.fillRect(30, 38, 190, 76)
            g2.fillStyle = '#f4cc72'; g2.font = 'bold 20px Arial'; g2.fillText('ESPRESSO · LATTE', 44, 72); g2.fillText('CAPPUCCINO 24/7', 44, 100)
            g2.fillStyle = '#c4c9ce'; g2.fillRect(260, 88, 96, 62)
            g2.fillStyle = '#7c5434'; g2.fillRect(18, 152, 476, 68)
            g2.fillStyle = '#ffe4a8'; g2.fillRect(380, 96, 98, 56)
          } else if (kind === 'press') {
            // Белсоюзпечать colorful magazine & newspaper racks!
            const cols = ['#d8322c', '#2072c8', '#eab824', '#2aa454', '#e86828']
            for (let r = 0; r < 3; r++) {
              for (let k = 0; k < 10; k++) {
                g2.fillStyle = cols[(r * 3 + k) % cols.length]
                g2.fillRect(24 + k * 46, 42 + r * 54, 38, 46)
              }
            }
          } else {
            // Аптэка / Оптыка bright white pharmacy shelves + green glowing cross!
            g2.fillStyle = '#e8f4ee'; g2.fillRect(16, 32, 480, 180)
            g2.fillStyle = '#189a50'; g2.fillRect(228, 72, 56, 18); g2.fillRect(247, 53, 18, 56)
            for (let r = 0; r < 3; r++) {
              g2.fillStyle = '#b4c6be'; g2.fillRect(28, 126 + r * 28, 456, 6)
            }
          }
          // Subtle glass reflection diagonal
          g2.fillStyle = 'rgba(255,255,255,0.08)'; g2.beginPath(); g2.moveTo(0, 0); g2.lineTo(180, 0); g2.lineTo(80, 224); g2.lineTo(0, 224); g2.fill()
          const tex = new T.CanvasTexture(c); tex.colorSpace = T.SRGBColorSpace; tex.anisotropy = 8; maps.push(tex); return tex
        }
        const kiosks = isWest
          ? [
              [-6.2, 'КВЕТКІ  ·  ЦВЕТЫ', '#1b7a44', 'flowers'],
              [6.2, 'КАВА  ·  КОФЕ 24ч', '#5a321c', 'coffee'],
            ]
          : [
              [-6.2, 'БЕЛСАЮЗДРУК', '#184b9c', 'press'],
              [6.2, 'АПТЭКА  ·  ОПТИКА', '#168a4a', 'pharm'],
            ]
        for (const [kz, kLabel, kBg, kKind] of kiosks) {
          box(0x282d35, s * 61.75, uy + 1.45, kz, 1.4, 2.9, 5.4)
          panel(shopCanvas(kKind), s * 61.02, uy + 1.32, kz, 4.7, 1.92, (-s * Math.PI) / 2)
          const kTex = text(kLabel, '#ffffff', kBg, 768)
          panel(kTex, s * 60.95, uy + 2.58, kz, 4.8, 0.48, (-s * Math.PI) / 2)
        }

        // Authentic Backlit Green Pushkinskaya Exit Directional Lightboxes!
        const dirNorth = text(
          isWest ? '↑  1 · DONER KING · ПРИТЫЦКОГО 30А' : '↑  3 · МАК.BY · ПР. ПУШКИНА 28',
          '#ffffff',
          '#156847',
          1280,
        )
        const dirSouth = text(
          isWest ? '↑  2 · GYM24 · ОРБИТА · АВРОРА' : '↑  4 · СКВЕР ПРИТЫЦКОГО · ЧАС-ПИК',
          '#ffffff',
          '#156847',
          1280,
        )
        panel(dirNorth, ux, uy + 2.75, -10.8, 5.8, 0.56, 0)
        panel(dirSouth, ux, uy + 2.75, 10.8, 5.8, 0.56, Math.PI)

        // Daylight-Lit Street Exit Staircases climbing up at BOTH ends of each underpass (z = ±11.6 .. ±15.2)!
        for (const q of sides) {
          for (let st = 0; st < 10; st++) {
            const sh = (st + 1) * 0.24
            box(0xa6a39b, ux, uy + sh * 0.5, q * (11.6 + st * 0.34), 5.6, sh, 0.36)
          }
          // Bright natural daylight sky portal glowing at the top of the street stairs!
          box(daySky, ux, uy + 2.4, q * 15.2, 6.2, 4.2, 0.24)
          for (const rx of [-2.6, 0, 2.6]) {
            box(metal, ux + rx, uy + 2.25, q * 13.1, 0.06, 0.06, 3.8, q * -0.58)
          }
        }
      }
    }
    for (const { geom, mat, items } of batches.values()) {
      const batchMesh = new T.InstancedMesh(geom, mat, items.length)
      items.forEach((m, i) => batchMesh.setMatrixAt(i, m))
      group.add(batchMesh)
    }
    const geometries = new Set([unit, round, ball]),
      materials = new Set(mats.values())
    group.traverse((o) => {
      if (o.isMesh) {
        geometries.add(o.geometry)
        materials.add(o.material)
      }
    })
    return {
      group,
      blocks,
      doors,
      gates,
      track,
      axis,
      edge,
      dir,
      floors,
      signZ,
      hasUnderpass,
      dispose() {
        group.removeFromParent()
        group.traverse((o) => {
          if (o.isInstancedMesh) o.dispose()
        })
        for (const item of [...geometries, ...materials, ...maps]) item.dispose()
      },
    }
  }
})()
