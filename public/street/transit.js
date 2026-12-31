// 1-to-1 Belarusian City Transit: МАЗ-203 Buses (Минсктранс yellow-green) & БКМ-321 Trolleybuses (mint-green / Е321 blue)
// operating along 14 REAL Minsktrans routes snapped to actual Minsk avenues, metro corridors & stops!
;(() => {
  // Exact Minsk GPS (lat, lon) -> engine metric coordinates (x East, z South)
  const LAT0 = 53.90005,
    LON0 = 27.56148,
    KY = 111320.0,
    KX = 111320.0 * Math.cos((53.9 * Math.PI) / 180)
  const gps = (lat, lon) => [(lon - LON0) * KX, -(lat - LAT0) * KY]

  // 14 Real Minsktrans Bus & Trolleybus Routes with authentic GPS corridor waypoints & real stop names
  const ROUTES = [
    {
      num: '100', type: 'bus', title: 'ДС СЛАВІНСКАГА — МІНСК-ПАЎДНЁВЫ',
      color: 0xcddc26, accent: 0x1e6b36, count: 4,
      pts: [
        [53.9438, 27.6562, 'ДС Славинского'],
        [53.9344, 27.6512, 'ст. м. Восток'],
        [53.9310, 27.6435, 'Национальная библиотека'],
        [53.9278, 27.6275, 'ст. м. Московская'],
        [53.9242, 27.6135, 'ст. м. Парк Челюскинцев'],
        [53.9218, 27.5992, 'ст. м. Академия наук'],
        [53.9156, 27.5832, 'пл. Якуба Коласа'],
        [53.9086, 27.5750, 'пл. Победы'],
        [53.9022, 27.5618, 'Октябрьская пл.'],
        [53.8962, 27.5490, 'пл. Независимости'],
        [53.8860, 27.5390, 'Институт Культуры'],
        [53.8765, 27.5438, 'ул. Чкалова'],
        [53.8685, 27.5485, 'Аэродромная · Минск-Мир'],
        [53.8595, 27.5472, 'ст. Минск-Южный'],
      ],
    },
    {
      num: '1', type: 'bus', title: 'ВАКЗАЛ — ДС ВЯСНЯНКА',
      color: 0xcddc26, accent: 0x1e6b36, count: 3,
      pts: [
        [53.8914, 27.5515, 'Вокзал · Ворота Минска'],
        [53.8962, 27.5490, 'пл. Независимости'],
        [53.9052, 27.5528, 'ст. м. Немига'],
        [53.9078, 27.5490, 'Дворец спорта · Royal Plaza'],
        [53.9156, 27.5385, 'Стела «Минск — город-герой»'],
        [53.9262, 27.5150, 'Дворец Независимости'],
        [53.9354, 27.4840, 'Минск-Арена'],
        [53.9380, 27.4720, 'ДС Веснянка'],
      ],
    },
    {
      num: '69', type: 'bus', title: 'ВАКЗАЛ — МАСЮКОЎШЧЫНА',
      color: 0xcddc26, accent: 0x1e6b36, count: 2,
      pts: [
        [53.8914, 27.5515, 'Вокзал'],
        [53.9052, 27.5528, 'Немига'],
        [53.9150, 27.5388, 'пр. Победителей'],
        [53.9188, 27.5230, 'пр. Машерова'],
        [53.9110, 27.4968, 'пр. Пушкина · Орбита'],
        [53.9095, 27.4955, 'ст. м. Пушкинская'],
        [53.9225, 27.4840, 'ул. Ольшевского'],
        [53.9340, 27.4685, 'Масюковщина'],
      ],
    },
    {
      num: '40', type: 'bus', title: 'ДС КУНЦАЎШЧЫНА — ЛАНДЭРА',
      color: 0xcddc26, accent: 0x1e6b36, count: 2,
      pts: [
        [53.9065, 27.4360, 'ст. м. Каменная Горка'],
        [53.9063, 27.4540, 'ст. м. Кунцевщина'],
        [53.9085, 27.4800, 'ст. м. Спортивная'],
        [53.9095, 27.4960, 'ст. м. Пушкинская'],
        [53.9055, 27.5385, 'ст. м. Фрунзенская'],
        [53.9042, 27.5530, 'Немига'],
        [53.8968, 27.5382, 'пл. Ф. Богушевича'],
        [53.8782, 27.5495, 'Ковальская Слобода'],
      ],
    },
    {
      num: '73', type: 'bus', title: 'ДС СЯРОВА — ДС ВЯСНЯНКА',
      color: 0xcddc26, accent: 0x1e6b36, count: 2,
      pts: [
        [53.8540, 27.5385, 'ДС Серова'],
        [53.8675, 27.5490, 'Авиа Молл · Минск-Мир'],
        [53.8775, 27.5495, 'Ковальская Слобода'],
        [53.8915, 27.5515, 'Вокзал'],
        [53.9052, 27.5528, 'Немига'],
        [53.9156, 27.5385, 'Стела'],
        [53.9354, 27.4840, 'Минск-Арена'],
      ],
    },
    {
      num: '115Э', type: 'bus', title: 'ВАКЗАЛ — ТУБДЫСПАНСЕР (ЭКСПРЭС)',
      color: 0xd8e030, accent: 0xc8232c, count: 2,
      pts: [
        [53.8914, 27.5515, 'Вокзал'],
        [53.9022, 27.5618, 'Октябрьская'],
        [53.9086, 27.5750, 'пл. Победы'],
        [53.9218, 27.5992, 'Академия наук'],
        [53.9310, 27.6435, 'Национальная библиотека'],
        [53.9388, 27.6665, 'Борисовский тракт'],
        [53.9455, 27.6880, 'ст. м. Уручье'],
      ],
    },
    {
      num: '53', type: 'trolley', title: 'ДС МАЛІНАЎКА-4 — ЗЯЛЁНЫ ЛУГ-6',
      color: 0x2fa86b, accent: 0xffffff, count: 3,
      pts: [
        [53.8495, 27.4745, 'ст. м. Малиновка'],
        [53.8645, 27.4858, 'ст. м. Петровщина'],
        [53.8768, 27.4968, 'ст. м. Михалово'],
        [53.8866, 27.5146, 'ст. м. Грушевка'],
        [53.8972, 27.5030, 'пр. Пушкина · юг'],
        [53.9095, 27.4960, 'ст. м. Пушкинская'],
        [53.9268, 27.5180, 'ул. Орловская'],
        [53.9308, 27.5775, 'пл. Бангалор'],
        [53.9480, 27.6120, 'ДС Зелёный Луг-6'],
      ],
    },
    {
      num: '33', type: 'trolley', title: 'ДС АДОЕЎСКАГА — ДС ДРАЖНЯ',
      color: 0x2fa86b, accent: 0xffffff, count: 3,
      pts: [
        [53.9005, 27.4820, 'ДС Одоевского'],
        [53.9095, 27.4960, 'ст. м. Пушкинская'],
        [53.9268, 27.5180, 'ул. Орловская'],
        [53.9308, 27.5775, 'пл. Бангалор'],
        [53.9218, 27.5992, 'ст. м. Академия наук'],
        [53.9145, 27.6245, 'ул. Сурганова / Филимонова'],
        [53.9020, 27.6380, 'ДС Дражня'],
      ],
    },
    {
      num: '10', type: 'trolley', title: 'ДС ВЯСНЯНКА — ДС МАЛІНАЎКА-4',
      color: 0x2fa86b, accent: 0xffffff, count: 2,
      pts: [
        [53.9354, 27.4840, 'Минск-Арена'],
        [53.9255, 27.5130, 'пр. Победителей'],
        [53.9095, 27.4960, 'ст. м. Пушкинская'],
        [53.8866, 27.5146, 'ст. м. Грушевка'],
        [53.8768, 27.4968, 'ст. м. Михалово'],
        [53.8645, 27.4858, 'ст. м. Петровщина'],
        [53.8495, 27.4745, 'ст. м. Малиновка'],
      ],
    },
    {
      num: '22', type: 'trolley', title: 'ДС КАРАСТАЯНАВАЙ — ЛОШЫЦА-2',
      color: 0x2fa86b, accent: 0xffffff, count: 2,
      pts: [
        [53.9360, 27.5680, 'ДС Карастояновой'],
        [53.9308, 27.5775, 'пл. Бангалор'],
        [53.9158, 27.5665, 'ул. Богдановича'],
        [53.9052, 27.5528, 'Немига'],
        [53.8968, 27.5382, 'пл. Богушевича'],
        [53.8782, 27.5495, 'Ковальская Слобода'],
        [53.8685, 27.5485, 'Аэродромная · Минск-Мир'],
        [53.8430, 27.5750, 'Лошица-2'],
      ],
    },
    {
      num: '3', type: 'trolley', title: 'ВАКЗАЛ — ДС АНГАРСКАЯ-4',
      color: 0x2fa86b, accent: 0xffffff, count: 2,
      pts: [
        [53.8914, 27.5515, 'Вокзал'],
        [53.8938, 27.5590, 'ул. Свердлова'],
        [53.8895, 27.5835, 'ст. м. Пролетарская'],
        [53.8748, 27.6295, 'ст. м. Партизанская'],
        [53.8688, 27.6485, 'ст. м. Автозаводская'],
        [53.8620, 27.6745, 'ст. м. Могилёвская'],
      ],
    },
    {
      num: '44', type: 'trolley', title: 'ДС ЗАХАД-3 — СТ. М. ФРУНЗЕНСКАЯ',
      color: 0x2fa86b, accent: 0xffffff, count: 2,
      pts: [
        [53.9065, 27.4360, 'Каменная Горка'],
        [53.9063, 27.4540, 'Кунцевщина'],
        [53.9085, 27.4800, 'Спортивная'],
        [53.9095, 27.4960, 'Пушкинская'],
        [53.9055, 27.5385, 'Фрунзенская'],
      ],
    },
    {
      num: '59', type: 'ebus', title: 'ДС СЯРОВА — ДАЎГІНАЎСКІ (ЭЛЕКТРАБУС Е321)',
      color: 0x38a6e8, accent: 0xf4f8ff, count: 2,
      pts: [
        [53.8540, 27.5385, 'ДС Серова'],
        [53.8685, 27.5485, 'Минск-Мир · Аэродромная'],
        [53.8860, 27.5390, 'Институт Культуры'],
        [53.8962, 27.5490, 'пл. Независимости'],
        [53.9052, 27.5528, 'Немига'],
        [53.9225, 27.5540, 'ул. Старовиленская'],
      ],
    },
    {
      num: '36', type: 'trolley', title: 'ДС ПАЎДНЁВЫ ЗАХАД — СЕРЭБРАНКА',
      color: 0x2fa86b, accent: 0xffffff, count: 2,
      pts: [
        [53.8645, 27.4858, 'Петровщина'],
        [53.8866, 27.5146, 'Грушевка'],
        [53.8968, 27.5382, 'пл. Богушевича'],
        [53.8914, 27.5515, 'Вокзал'],
        [53.8825, 27.5750, 'ул. Маяковского'],
        [53.8645, 27.6020, 'Серебрянка'],
      ],
    },
  ]

  // Build glowing Minsktrans LED route sign canvas texture
  function makeLedTexture(T, num, title, isBus) {
    const c = document.createElement('canvas')
    c.width = 512; c.height = 96
    const g = c.getContext('2d')
    g.fillStyle = '#0c0f12'
    g.fillRect(0, 0, 512, 96)
    // Route number box in bright Minsktrans amber-orange LED dots
    g.fillStyle = '#ff9d1a'
    g.font = '900 64px Unbounded, Arial Black, sans-serif'
    g.textBaseline = 'middle'
    g.textAlign = 'left'
    g.fillText(num, 14, 52, 130)
    // Destination scrolling marquee text
    g.fillStyle = isBus ? '#ffb838' : '#78ff98'
    g.font = '700 28px Manrope, Arial, sans-serif'
    g.fillText(title, 152, 36, 348)
    g.fillStyle = '#d8e4ef'
    g.font = '600 18px Manrope, Arial, sans-serif'
    g.fillText(isBus ? 'МІНСКТРАНС · МАЗ-203' : 'МІНСКТРАНС · БКМ-321', 152, 70, 348)
    const tex = new T.CanvasTexture(c)
    tex.anisotropy = 4
    return tex
  }

  // Build authentic 1-to-1 Belarusian МАЗ-203 / БКМ-321 low-floor transit mesh
  function buildTransitMesh(T, route) {
    const group = new T.Group()
    const isTrolley = route.type === 'trolley'
    const isEbus = route.type === 'ebus'
    const L = 12.0, W = 2.55, H = 2.95

    const paintMat = new T.MeshStandardMaterial({
      color: route.color,
      roughness: 0.28,
      metalness: 0.16,
    })
    const accentMat = new T.MeshStandardMaterial({
      color: route.accent,
      roughness: 0.35,
      metalness: 0.12,
    })
    const darkMat = new T.MeshStandardMaterial({ color: 0x161a20, roughness: 0.65, metalness: 0.2 })
    const glassMat = new T.MeshStandardMaterial({
      color: 0x152432,
      roughness: 0.08,
      metalness: 0.45,
      emissive: new T.Color(0x5a4c32),
      emissiveIntensity: 0.25,
    })
    const roofMat = new T.MeshStandardMaterial({ color: 0xe6eae8, roughness: 0.5 })
    const wheelMat = new T.MeshStandardMaterial({ color: 0x17181b, roughness: 0.85 })
    const rimMat = new T.MeshStandardMaterial({ color: 0xc2c8d0, roughness: 0.28, metalness: 0.8 })
    const headMat = new T.MeshBasicMaterial({ color: 0xfff5d8 })
    const tailMat = new T.MeshBasicMaterial({ color: 0xff2218 })
    const amberMat = new T.MeshBasicMaterial({ color: 0xffa614 })

    // Lower body skirt + upper cantrail
    const lower = new T.Mesh(new T.BoxGeometry(L, 1.05, W), paintMat)
    lower.position.set(0, 0.88, 0)
    group.add(lower)

    const upper = new T.Mesh(new T.BoxGeometry(L - 0.12, 0.46, W - 0.04), paintMat)
    upper.position.set(0, 2.74, 0)
    group.add(upper)

    // White/emerald Minsktrans side stripe & roof crown
    const stripe = new T.Mesh(new T.BoxGeometry(L + 0.02, 0.14, W + 0.02), accentMat)
    stripe.position.set(0, 1.24, 0)
    group.add(stripe)

    const roof = new T.Mesh(new T.BoxGeometry(L - 0.3, 0.14, W - 0.22), roofMat)
    roof.position.set(0, 2.98, 0)
    group.add(roof)

    // Panoramic dark tinted passenger window band + structural mullions
    const winBand = new T.Mesh(new T.BoxGeometry(L - 0.18, 1.22, W - 0.06), glassMat)
    winBand.position.set(0, 1.98, 0)
    group.add(winBand)

    for (let x = -4.8; x <= 4.8; x += 1.6) {
      const post = new T.Mesh(new T.BoxGeometry(0.11, 1.25, W + 0.01), darkMat)
      post.position.set(x, 1.98, 0)
      group.add(post)
    }

    // 3 Low-floor double doors on right side (+Z)
    for (const dx of [4.4, 0.2, -4.1]) {
      const door = new T.Mesh(new T.BoxGeometry(1.25, 2.1, 0.05), darkMat)
      door.position.set(dx, 1.44, W / 2 + 0.01)
      group.add(door)
      const doorGlass = new T.Mesh(new T.BoxGeometry(1.06, 1.78, 0.06), glassMat)
      doorGlass.position.set(dx, 1.54, W / 2 + 0.02)
      group.add(doorGlass)
    }

    // Front recessed black mask (iconic МАЗ-203 / БКМ-321 face) + panoramic windshield
    const frontMask = new T.Mesh(new T.BoxGeometry(0.12, 1.85, W - 0.12), darkMat)
    frontMask.position.set(L / 2 - 0.02, 1.78, 0)
    group.add(frontMask)
    const windshield = new T.Mesh(new T.BoxGeometry(0.14, 1.32, W - 0.24), glassMat)
    windshield.position.set(L / 2 + 0.01, 1.95, 0)
    group.add(windshield)

    // Front & side illuminated Minsktrans LED route destination boards!
    const ledTex = makeLedTexture(T, route.num, route.title, !isTrolley)
    const ledMat = new T.MeshBasicMaterial({ map: ledTex })
    const frontLed = new T.Mesh(new T.PlaneGeometry(1.85, 0.34), ledMat)
    frontLed.position.set(L / 2 + 0.06, 2.74, 0)
    frontLed.rotation.y = Math.PI / 2
    group.add(frontLed)

    const sideLed = new T.Mesh(new T.PlaneGeometry(1.45, 0.28), ledMat)
    sideLed.position.set(2.4, 2.68, W / 2 + 0.03)
    group.add(sideLed)

    const rearLed = new T.Mesh(new T.PlaneGeometry(0.75, 0.32), ledMat)
    rearLed.position.set(-L / 2 - 0.04, 2.68, 0)
    rearLed.rotation.y = -Math.PI / 2
    group.add(rearLed)

    // Headlights, taillights & right-turn blinker indicators
    const blinkers = []
    for (const s of [-1, 1]) {
      const hl = new T.Mesh(new T.BoxGeometry(0.08, 0.18, 0.36), headMat)
      hl.position.set(L / 2 + 0.03, 0.78, s * 0.94)
      group.add(hl)
      const tl = new T.Mesh(new T.BoxGeometry(0.08, 0.28, 0.24), tailMat)
      tl.position.set(-L / 2 - 0.03, 0.92, s * 1.02)
      group.add(tl)
      // Side mirrors on long stalks
      const mir = new T.Mesh(new T.BoxGeometry(0.14, 0.42, 0.18), darkMat)
      mir.position.set(L / 2 + 0.25, 2.08, s * (W / 2 + 0.16))
      group.add(mir)
    }
    for (const bx of [L / 2 - 0.05, -L / 2 + 0.05]) {
      const bl = new T.Mesh(new T.BoxGeometry(0.12, 0.16, 0.18), amberMat)
      bl.position.set(bx, 0.65, W / 2 + 0.04)
      bl.visible = false
      group.add(bl)
      blinkers.push(bl)
    }

    // Roof HVAC unit / battery pack (Е321) / authentic Trolleybus collector boom poles (штанги!)
    const hvac = new T.Mesh(new T.BoxGeometry(3.2, 0.32, 1.5), roofMat)
    hvac.position.set(isTrolley ? -0.4 : 1.0, 3.16, 0)
    group.add(hvac)

    if (isTrolley) {
      // BKM-321 traction inverter container + twin angled collector poles reaching 5.6m!
      const pod = new T.Mesh(new T.BoxGeometry(2.8, 0.38, 1.65), paintMat)
      pod.position.set(2.2, 3.2, 0)
      group.add(pod)
      const poleMat = new T.MeshStandardMaterial({ color: 0xc8d0d6, metalness: 0.7, roughness: 0.3 })
      for (const s of [-0.34, 0.34]) {
        // Pole base spring turret
        const base = new T.Mesh(new T.CylinderGeometry(0.11, 0.14, 0.28, 8), darkMat)
        base.position.set(0.35, 3.18, s)
        group.add(base)
        // 5.2m angled boom pole rising backward to contact wire height
        const pole = new T.Mesh(new T.CylinderGeometry(0.025, 0.036, 5.2, 6), poleMat)
        pole.position.set(-2.0, 4.45, s)
        pole.rotation.z = 1.08
        group.add(pole)
        // Collector shoe head
        const shoe = new T.Mesh(new T.BoxGeometry(0.24, 0.1, 0.12), darkMat)
        shoe.position.set(-4.3, 5.62, s)
        group.add(shoe)
      }
    } else if (isEbus) {
      // Е321 roof supercapacitor charging pantograph hood
      const cap = new T.Mesh(new T.BoxGeometry(4.4, 0.36, 1.85), accentMat)
      cap.position.set(0.6, 3.2, 0)
      group.add(cap)
    }

    // 4 Spinning wheels
    const wheels = []
    const wGeo = new T.CylinderGeometry(0.48, 0.48, 0.32, 18)
    wGeo.rotateX(Math.PI / 2)
    const rGeo = new T.CylinderGeometry(0.28, 0.28, 0.34, 12)
    rGeo.rotateX(Math.PI / 2)
    for (const ax of [3.35, -2.95]) {
      for (const s of [-1, 1]) {
        const wg = new T.Group()
        wg.add(new T.Mesh(wGeo, wheelMat))
        wg.add(new T.Mesh(rGeo, rimMat))
        wg.position.set(ax, 0.48, s * (W / 2 - 0.12))
        group.add(wg)
        wheels.push(wg)
      }
    }

    group.traverse((o) => {
      if (o.isMesh) {
        o.layers.enable(1)
        o.frustumCulled = false
      }
    })
    return { group, wheels, blinkers, glassMat }
  }

  let fleet = []
  let transitGroup = null
  let initialized = false

  Street.initTransit = () => {
    const api = window.__g
    if (initialized || !api?.THREE || !api?.scene) return
    initialized = true
    const T = api.THREE
    transitGroup = new T.Group()
    transitGroup.name = 'minsktransFleet'
    api.scene.add(transitGroup)

    for (const route of ROUTES) {
      // Build full loop path (forward + reverse return trip along Minsk avenues)
      const fwd = route.pts.map(([lat, lon, stop]) => ({ pt: gps(lat, lon), stop }))
      const rev = [...fwd].reverse().slice(1, -1)
      const nodes = [...fwd, ...rev]
      const segLens = []
      let totalLen = 0
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i].pt,
          b = nodes[(i + 1) % nodes.length].pt
        const d = Math.hypot(b[0] - a[0], b[1] - a[1])
        segLens.push(d)
        totalLen += d
      }
      route._nodes = nodes
      route._segLens = segLens
      route._total = totalLen

      for (let k = 0; k < route.count; k++) {
        const vis = buildTransitMesh(T, route)
        transitGroup.add(vis.group)
        fleet.push({
          route,
          vis,
          dist: (totalLen * k) / route.count,
          speed: 10.5,
          stopTimer: 0,
          lastStopIdx: -1,
          x: 0,
          y: 0,
          z: 0,
          a: 0,
        })
      }
    }
    Street.transitFleet = fleet
  }

  function sampleRoute(route, dist) {
    let d = ((dist % route._total) + route._total) % route._total
    const nodes = route._nodes,
      lens = route._segLens
    let idx = 0
    while (idx < lens.length - 1 && d > lens[idx]) {
      d -= lens[idx]
      idx++
    }
    const a = nodes[idx].pt,
      b = nodes[(idx + 1) % nodes.length].pt
    const len = lens[idx] || 1
    const t = d / len
    const ang = Math.atan2(b[1] - a[1], b[0] - a[0])
    // Offset slightly to right-hand transit lane (+3.6m right of avenue centerline)
    const rx = -Math.sin(ang) * 3.6,
      rz = Math.cos(ang) * 3.6
    return {
      x: a[0] + (b[0] - a[0]) * t + rx,
      z: a[1] + (b[1] - a[1]) * t + rz,
      a: ang,
      idx,
      nearStop: d < 10 && nodes[idx].stop,
    }
  }

  let blinkClock = 0
  Street.updateTransit = (dt) => {
    const api = window.__g
    if (!initialized || !api?.C || !api?.P) return
    const C = api.C,
      P = api.P
    // Only run Minsktrans routes when player is within Greater Minsk (ox/oz near 0)
    const inMinsk = Math.abs(C.ox || 0) < 25000 && Math.abs(C.oz || 0) < 25000
    if (transitGroup) transitGroup.visible = inMinsk
    if (!inMinsk) return

    const night = api.U?.uNight?.value ?? 0
    blinkClock += dt

    for (const v of fleet) {
      const sample = sampleRoute(v.route, v.dist)
      const lx = sample.x - (C.ox || 0),
        lz = sample.z - (C.oz || 0)
      const dPlayer = Math.hypot(lx - P.x, lz - P.z)
      const visible = dPlayer < 650

      // Yield smoothly if player car is directly ahead of the bus
      let targetSpeed = v.route.type === 'bus' ? 12.2 : 10.6
      if (sample.nearStop && v.lastStopIdx !== sample.idx) {
        v.lastStopIdx = sample.idx
        v.stopTimer = 6.5 // Dwell at real Minsk bus/trolleybus stop!
      }
      if (v.stopTimer > 0) {
        v.stopTimer -= dt
        targetSpeed = 0
      } else if (dPlayer < 26) {
        const dx = P.x - lx, dz = P.z - lz
        const fwd = dx * Math.cos(sample.a) + dz * Math.sin(sample.a)
        const lat = Math.abs(-dx * Math.sin(sample.a) + dz * Math.cos(sample.a))
        if (fwd > 0 && fwd < 22 && lat < 3.1) targetSpeed = 0
      }

      v.speed += (targetSpeed - v.speed) * Math.min(1, dt * (targetSpeed < v.speed ? 4.2 : 1.6))
      v.dist = (v.dist + v.speed * dt) % v.route._total

      v.vis.group.visible = visible
      if (!visible) continue

      // Snap cleanly to actual road surface height & road heading if nearby road exists
      const snapped = dPlayer < 320 ? api.toRoad?.(lx, lz, 5, sample.a) : null
      const wx = snapped && Math.hypot(snapped.x - lx, snapped.z - lz) < 28 ? snapped.x : lx
      const wz = snapped && Math.hypot(snapped.x - lx, snapped.z - lz) < 28 ? snapped.z : lz
      const wa = snapped && Math.hypot(snapped.x - lx, snapped.z - lz) < 28 ? snapped.a : sample.a

      const y = C.surf(wx, wz)
      v.x = wx; v.y = y; v.z = wz; v.a = wa
      v.vis.group.position.set(wx, y, wz)
      v.vis.group.rotation.set(0, -wa, 0)

      // Spin bus/trolleybus wheels & flash right blinker while stopping
      for (const w of v.vis.wheels) w.rotation.z -= (v.speed / 0.48) * dt
      const blinkOn = v.stopTimer > 0 && Math.floor(blinkClock * 2.4) % 2 === 0
      for (const bl of v.vis.blinkers) bl.visible = blinkOn
      v.vis.glassMat.emissiveIntensity = 0.12 + night * 0.78

      // Cast real warm bus headlights + cabin glow on wet Minsk asphalt at night
      if (night > 0.35 && dPlayer < 170 && api.li) {
        const ca = Math.cos(wa), sa = Math.sin(wa)
        api.li.head(wx + ca * 6.2, wz + sa * 6.2, wa, 26, 0.9)
        api.li.add(wx, wz, wa, 6.2, 2.2, 0, 0.65 * night, 0.55 * night, 0.35 * night)
      }
    }
  }
})()
