// 1-to-1 Belarusian City Transit (Photos 5, 12, 13, 14) with TRANSPARENT GLASS & VISIBLE INTERIORS:
// - БКМ E433 «Vitovt Max Electro» (articulated canary-yellow + glossy black curved panoramic mask, 3-LED pods, accordion bellows)
// - БКМ 43303A / 321 (mint-green trolleybus + overhead poles, fleet number, accordion joint, twin LED headlight pods)
// - МАЗ-303Т20 / 303 («Горбатый МАЗ» lime-mint green + black swept arc, transparent side glass showing seats & handrails!)
// - Classic yellow МАЗ-203 Minsktrans bus
// - Turquoise БКМ Tram #124 running right along Bobruyskaya street (ul. Bobruyskaya!)
;(() => {
  const LAT0 = 53.90005, LON0 = 27.56148, KY = 111320.0, KX = 111320.0 * Math.cos((53.9 * Math.PI) / 180)
  const gps = (lat, lon) => [(lon - LON0) * KX, -(lat - LAT0) * KY]

  const FALLBACK_ROUTES = [
    {
      num: '100', type: 'maz203', title: 'ДС СЛАВІНСКАГА — МІНСК-ПАЎДНЁВЫ',
      color: 0xf2c81c, accent: 0x161a20, count: 4, fleet: '2041',
      pts: [
        [53.9438, 27.6562, 'ДС Славинского'], [53.9344, 27.6512, 'ст. м. Восток'],
        [53.9310, 27.6435, 'Национальная библиотека'], [53.9278, 27.6275, 'ст. м. Московская'],
        [53.9242, 27.6135, 'ст. м. Парк Челюскинцев'], [53.9218, 27.5992, 'ст. м. Академия наук'],
        [53.9156, 27.5832, 'пл. Якуба Коласа'], [53.9086, 27.5750, 'пл. Победы'],
        [53.9022, 27.5618, 'Октябрьская пл.'], [53.8962, 27.5490, 'пл. Независимости'],
        [53.8906, 27.5512, 'Вокзал · Бобруйская'], [53.8860, 27.5390, 'Институт Культуры'],
        [53.8765, 27.5438, 'ул. Чкалова'], [53.8685, 27.5485, 'Аэродромная · Минск-Мир'],
      ],
    },
    {
      num: '1', type: 'e433', title: 'ВАКЗАЛ — ДС ВЯСНЯНКА',
      color: 0xf4c918, accent: 0x14181e, count: 3, fleet: '4331',
      pts: [
        [53.8909, 27.5512, 'Вокзал · Ворота Минска'], [53.8962, 27.5490, 'пл. Независимости'],
        [53.9052, 27.5528, 'ст. м. Немига'], [53.9078, 27.5490, 'Дворец спорта'],
        [53.9156, 27.5385, 'Стела «Минск — город-герой»'], [53.9262, 27.5150, 'Дворец Независимости'],
        [53.9354, 27.4840, 'Минск-Арена'], [53.9380, 27.4720, 'ДС Веснянка'],
      ],
    },
    {
      num: '46', type: 'maz303', title: 'ВАКЗАЛ — ЗЯЛЁНЫ ЛУГ-6',
      color: 0xb0d892, accent: 0x15191f, count: 3, fleet: '3032',
      pts: [
        [53.8908, 27.5515, 'Вокзал · Бобруйская'], [53.8934, 27.5582, 'ул. Свердлова'],
        [53.9022, 27.5618, 'Октябрьская'], [53.9086, 27.5750, 'пл. Победы'],
        [53.9218, 27.5992, 'Академия наук'], [53.9344, 27.6512, 'Восток'],
      ],
    },
    {
      num: '69', type: 'maz303', title: 'ВАКЗАЛ — МАСЮКОЎШЧЫНА',
      color: 0xb4da96, accent: 0x14181e, count: 2, fleet: '3038',
      pts: [
        [53.8911, 27.5516, 'Вокзал'], [53.9052, 27.5528, 'Немига'],
        [53.9150, 27.5388, 'пр. Победителей'], [53.9110, 27.4968, 'пр. Пушкина · Орбита'],
        [53.9095, 27.4955, 'ст. м. Пушкинская'], [53.9340, 27.4685, 'Масюковщина'],
      ],
    },
    {
      num: '3', type: 'bkm433', title: 'ВАКЗАЛ — ДС АНГАРСКАЯ-4',
      color: 0xaed4b0, accent: 0x14181e, count: 3, fleet: '3676',
      pts: [
        [53.8907, 27.5510, 'Вокзал · Бобруйская'], [53.8938, 27.5590, 'ул. Свердлова'],
        [53.8895, 27.5835, 'ст. м. Пролетарская'], [53.8748, 27.6295, 'ст. м. Партизанская'],
        [53.8688, 27.6485, 'ст. м. Автозаводская'], [53.8620, 27.6745, 'ст. м. Могилёвская'],
      ],
    },
    {
      num: '53', type: 'bkm433', title: 'ДС МАЛІНАЎКА-4 — ЗЯЛЁНЫ ЛУГ-6',
      color: 0xaed4b0, accent: 0x14181e, count: 3, fleet: '3661',
      pts: [
        [53.8495, 27.4745, 'ст. м. Малиновка'], [53.8645, 27.4858, 'ст. м. Петровщина'],
        [53.8768, 27.4968, 'ст. м. Михалово'], [53.8866, 27.5146, 'ст. м. Грушевка'],
        [53.9095, 27.4960, 'ст. м. Пушкинская'], [53.9308, 27.5775, 'пл. Бангалор'],
      ],
    },
    {
      num: '36', type: 'bkm433', title: 'ДС ПАЎДНЁВЫ ЗАХАД — СЕРЭБРАНКА',
      color: 0xaed4b0, accent: 0x14181e, count: 2, fleet: '3680',
      pts: [
        [53.8645, 27.4858, 'Петровщина'], [53.8866, 27.5146, 'Грушевка'],
        [53.8908, 27.5515, 'Вокзал · Бобруйская'], [53.8825, 27.5750, 'ул. Маяковского'],
        [53.8645, 27.6020, 'Серебрянка'],
      ],
    },
    {
      num: '1', type: 'tram', title: 'ПЛОШЧА МЯСНІКОВА — ЗЯЛЁНЫ ЛУГ',
      color: 0x26b2be, accent: 0xf4f8fa, count: 3, fleet: '124',
      pts: [
        [53.8950, 27.5415, 'пл. Мясникова'],
        [53.8914, 27.5490, 'Бобруйская · Вокзал'],
        [53.8895, 27.5578, 'Бобруйская · Galileo'],
        [53.8938, 27.5625, 'ул. Ульяновская'],
        [53.9012, 27.5735, 'ул. Первомайская'],
        [53.9135, 27.5818, 'пл. Якуба Коласа'],
        [53.9380, 27.6115, 'Зелёный Луг'],
      ],
    },
  ]

  function makeLedTexture(T, num, title, badgeTxt) {
    const c = document.createElement('canvas'); c.width = 512; c.height = 96
    const g = c.getContext('2d')
    g.fillStyle = '#0c0f12'; g.fillRect(0, 0, 512, 96)
    g.fillStyle = '#ffaa24'; g.font = '900 62px Unbounded, Arial Black, sans-serif'
    g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillText(num, 14, 52, 125)
    g.fillStyle = '#ffd25a'; g.font = '700 26px Manrope, Arial, sans-serif'
    g.fillText(title, 148, 34, 352)
    g.fillStyle = '#d4e2ee'; g.font = '600 18px Manrope, Arial, sans-serif'
    g.fillText(badgeTxt, 148, 68, 352)
    const tex = new T.CanvasTexture(c); tex.anisotropy = 4; return tex
  }

  function makeNumPlate(T, text, fg = '#111', bg = 'transparent') {
    const c = document.createElement('canvas'); c.width = 256; c.height = 96
    const g = c.getContext('2d')
    if (bg !== 'transparent') { g.fillStyle = bg; g.fillRect(0, 0, 256, 96) }
    g.fillStyle = fg; g.font = '900 68px Manrope, Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'
    g.fillText(text, 128, 50)
    const tx = new T.CanvasTexture(c); return tx
  }

  // Build detailed hollow shell with TRANSPARENT GLASS & FULL VISIBLE INTERIOR (seats, yellow handrails, driver cab, steering wheel, glowing LED strip!)
  function addInterior(T, grp, x0, x1, W, floorY, seatCol) {
    const floorMat = new T.MeshStandardMaterial({ color: 0x3a3f46, roughness: 0.9 })
    const seatMat = new T.MeshStandardMaterial({ color: seatCol, roughness: 0.65 })
    const poleMat = new T.MeshStandardMaterial({ color: 0xf4c81c, roughness: 0.28, metalness: 0.45 })
    const dashMat = new T.MeshStandardMaterial({ color: 0x1e2228, roughness: 0.7 })
    const ceilLed = new T.MeshBasicMaterial({ color: 0xfff6dc })

    const len = x1 - x0, cx = (x0 + x1) * 0.5
    const floor = new T.Mesh(new T.BoxGeometry(len, 0.14, W - 0.16), floorMat)
    floor.position.set(cx, floorY, 0); grp.add(floor)

    // Warm interior LED ceiling diffuser strips (clearly readable through windows day & night!)
    for (const sz of [-0.46, 0.46]) {
      const strip = new T.Mesh(new T.BoxGeometry(len - 0.6, 0.04, 0.12), ceilLed)
      strip.position.set(cx, 2.66, sz); grp.add(strip)
    }

    // Passenger seat rows on left & right sides leaving a visible center aisle
    const rowStep = 0.88
    for (let sx = x0 + 0.85; sx < x1 - 1.35; sx += rowStep) {
      for (const sd of [-1, 1]) {
        // Leave space for right-side door wells
        if (sd > 0 && (Math.abs(sx - (x1 - 1.4)) < 0.7 || Math.abs(sx - cx) < 0.65)) continue
        const base = new T.Mesh(new T.BoxGeometry(0.42, 0.34, 0.44), seatMat)
        base.position.set(sx, floorY + 0.32, sd * (W * 0.5 - 0.38)); grp.add(base)
        const back = new T.Mesh(new T.BoxGeometry(0.1, 0.56, 0.42), seatMat)
        back.position.set(sx - 0.16, floorY + 0.66, sd * (W * 0.5 - 0.38)); grp.add(back)
      }
    }

    // Signature bright yellow vertical & overhead passenger grab handrails!
    for (let sx = x0 + 1.1; sx < x1 - 1.0; sx += 1.65) {
      for (const sd of [-0.36, 0.36]) {
        const vp = new T.Mesh(new T.CylinderGeometry(0.022, 0.022, 2.05, 6), poleMat)
        vp.position.set(sx, floorY + 1.05, sd); grp.add(vp)
      }
    }
    for (const sd of [-0.36, 0.36]) {
      const hp = new T.Mesh(new T.CylinderGeometry(0.022, 0.022, len - 1.5, 6), poleMat)
      hp.rotation.z = Math.PI / 2; hp.position.set(cx, 2.38, sd); grp.add(hp)
    }

    // Driver cab bulkhead & steering wheel inside the front windshield!
    if (x1 > 3.5) {
      const dash = new T.Mesh(new T.BoxGeometry(0.75, 0.85, W - 0.45), dashMat)
      dash.position.set(x1 - 0.52, floorY + 0.48, 0); grp.add(dash)
      const wheel = new T.Mesh(new T.TorusGeometry(0.22, 0.028, 8, 16), dashMat)
      wheel.position.set(x1 - 0.96, floorY + 0.96, -0.68); wheel.rotation.y = Math.PI / 2; wheel.rotation.x = 0.35; grp.add(wheel)
      const drvSeat = new T.Mesh(new T.BoxGeometry(0.45, 0.9, 0.48), seatMat)
      drvSeat.position.set(x1 - 1.25, floorY + 0.55, -0.68); grp.add(drvSeat)
      const part = new T.Mesh(new T.BoxGeometry(0.06, 1.85, 0.85), dashMat)
      part.position.set(x1 - 1.75, floorY + 0.95, -0.78); grp.add(part)
    }
  }

  function buildVehicleSection(T, opts) {
    const { L, W, paintMat, blackMat, glassMat, roofMat, seatCol, isFront, isRear, type, route } = opts
    const sec = new T.Group()

    // Lower solid body skirt + wheel arch cutout tone
    const lower = new T.Mesh(new T.BoxGeometry(L, 0.92, W), paintMat)
    lower.position.set(0, 0.82, 0); sec.add(lower)
    // Upper painted roofline cantrail
    const upper = new T.Mesh(new T.BoxGeometry(L - 0.04, 0.36, W - 0.04), paintMat)
    upper.position.set(0, 2.74, 0); sec.add(upper)
    // Roof panel + HVAC unit
    const roof = new T.Mesh(new T.BoxGeometry(L - 0.16, 0.14, W - 0.18), roofMat)
    roof.position.set(0, 2.94, 0); sec.add(roof)

    // Sleek glossy black upper side window surround (signature Vitovt / MAZ-303 look!)
    for (const sd of [-1, 1]) {
      const topTrim = new T.Mesh(new T.BoxGeometry(L, 0.14, 0.04), blackMat)
      topTrim.position.set(0, 2.58, sd * (W * 0.5 + 0.005)); sec.add(topTrim)
      const botTrim = new T.Mesh(new T.BoxGeometry(L, 0.12, 0.04), blackMat)
      botTrim.position.set(0, 1.32, sd * (W * 0.5 + 0.005)); sec.add(botTrim)
      // Transparent panoramic side windows — INTERIOR CLEARLY VISIBLE!
      const gl = new T.Mesh(new T.PlaneGeometry(L - 0.14, 1.24), glassMat)
      gl.position.set(0, 1.95, sd * (W * 0.5 - 0.01))
      if (sd < 0) gl.rotation.y = Math.PI
      sec.add(gl)
      // Slim vertical dark window pillars
      const step = type === 'maz303' ? 1.85 : 1.55
      for (let px = -L / 2 + 0.8; px <= L / 2 - 0.6; px += step) {
        const p = new T.Mesh(new T.BoxGeometry(0.10, 1.26, 0.06), blackMat)
        p.position.set(px, 1.95, sd * (W * 0.5 - 0.005)); sec.add(p)
      }
      // Subtle red/green МАЗ-303 swoop accent or white tram skirt stripe
      if (type === 'tram') {
        const tr = new T.Mesh(new T.BoxGeometry(L + 0.02, 0.18, 0.04), new T.MeshStandardMaterial({ color: 0xf4f8fa }))
        tr.position.set(0, 0.72, sd * (W * 0.5 + 0.015)); sec.add(tr)
      } else if (type === 'maz303') {
        const sw = new T.Mesh(new T.BoxGeometry(L * 0.45, 0.06, 0.04), new T.MeshBasicMaterial({ color: 0xd9252d }))
        sw.position.set(L * 0.18, 1.22, sd * (W * 0.5 + 0.015)); sec.add(sw)
      }
    }

    // VISIBLE INTERIOR: floor, rows of seats, yellow grab poles, ceiling LEDs & driver cab!
    addInterior(T, sec, -L * 0.5 + 0.14, L * 0.5 - 0.14, W, 0.42, seatCol)

    // Front face tailored to EXACT Belarusian model!
    if (isFront) {
      const fx = L * 0.5
      // Sleek dark panoramic mask + huge transparent windshield showing driver wheel & cabin seats!
      const mask = new T.Mesh(new T.BoxGeometry(0.16, 0.68, W - 0.04), blackMat)
      mask.position.set(fx - 0.02, 0.68, 0); sec.add(mask)
      const ws = new T.Mesh(new T.PlaneGeometry(W - 0.18, 1.56), glassMat)
      ws.position.set(fx + 0.04, 1.88, 0); ws.rotation.y = Math.PI / 2; sec.add(ws)
      // Side framing A-pillars curving around the front mask
      for (const sd of [-1, 1]) {
        const ap = new T.Mesh(new T.BoxGeometry(0.24, 1.72, 0.18), type === 'bkm433' ? paintMat : blackMat)
        ap.position.set(fx - 0.04, 1.84, sd * (W * 0.5 - 0.09)); sec.add(ap)
        // Side mirrors on sleek curved stalks
        const stalk = new T.Mesh(new T.BoxGeometry(0.45, 0.06, 0.06), blackMat)
        stalk.position.set(fx + 0.18, 2.38, sd * (W * 0.5 + 0.12)); sec.add(stalk)
        const mir = new T.Mesh(new T.BoxGeometry(0.12, 0.44, 0.16), blackMat)
        mir.position.set(fx + 0.36, 2.15, sd * (W * 0.5 + 0.22)); sec.add(mir)
      }
      // Iconic round twin/triple LED headlight pods (E433 / 43303A!) or horizontal LEDs (MAZ-303!)
      const hlMat = new T.MeshBasicMaterial({ color: 0xfff8e2 })
      for (const sd of [-1, 1]) {
        if (type === 'e433' || type === 'bkm433') {
          const pod = new T.Mesh(new T.CylinderGeometry(0.19, 0.19, 0.08, 16), blackMat)
          pod.rotation.z = Math.PI / 2; pod.position.set(fx + 0.05, 0.68, sd * 0.88); sec.add(pod)
          for (const [oy, oz] of [[0.06, -0.06], [0.06, 0.06], [-0.07, 0]]) {
            const led = new T.Mesh(new T.SphereGeometry(0.048, 8, 8), hlMat)
            led.position.set(fx + 0.09, 0.68 + oy, sd * 0.88 + oz); sec.add(led)
          }
        } else {
          const hl = new T.Mesh(new T.BoxGeometry(0.08, 0.16, 0.36), hlMat)
          hl.position.set(fx + 0.04, 0.72, sd * 0.92); sec.add(hl)
        }
      }
      // Fleet number decal on front nose (3676, 124, etc.)
      if (route.fleet) {
        const nf = new T.Mesh(new T.PlaneGeometry(0.68, 0.26), new T.MeshBasicMaterial({ map: makeNumPlate(T, route.fleet, type === 'bkm433' ? '#111' : '#fff'), transparent: true }))
        nf.position.set(fx + 0.07, 0.76, 0); nf.rotation.y = Math.PI / 2; sec.add(nf)
      }
      // Glowing Minsktrans LED route board
      const badge = type === 'tram' ? 'МІНСКТРАНС · ТРАМВАЙ' : type === 'bkm433' ? 'МІНСКТРАНС · БКМ 43303A' : type === 'e433' ? 'ЭЛЕКТРАБУС · БКМ E433' : type === 'maz303' ? 'МІНСКТРАНС · МАЗ-303' : 'МІНСКТРАНС · МАЗ-203'
      const ledMat = new T.MeshBasicMaterial({ map: makeLedTexture(T, route.num, route.title, badge) })
      const fLed = new T.Mesh(new T.PlaneGeometry(1.88, 0.32), ledMat)
      fLed.position.set(fx + 0.06, 2.74, 0); fLed.rotation.y = Math.PI / 2; sec.add(fLed)
    }

    if (isRear) {
      const rx = -L * 0.5
      const tailMat = new T.MeshBasicMaterial({ color: 0xff1e16 })
      const rearPanel = new T.Mesh(new T.BoxGeometry(0.12, 1.35, W - 0.16), paintMat)
      rearPanel.position.set(rx + 0.02, 1.05, 0); sec.add(rearPanel)
      const rw = new T.Mesh(new T.PlaneGeometry(W - 0.45, 0.92), glassMat)
      rw.position.set(rx - 0.03, 2.02, 0); rw.rotation.y = -Math.PI / 2; sec.add(rw)
      for (const sd of [-1, 1]) {
        const tl = new T.Mesh(new T.BoxGeometry(0.08, 0.32, 0.22), tailMat)
        tl.position.set(rx - 0.04, 0.96, sd * 0.98); sec.add(tl)
      }
    }

    return sec
  }

  function buildTransitMesh(T, route) {
    const group = new T.Group()
    const isArtic = route.type === 'e433' || route.type === 'bkm433'
    const isTrolley = route.type === 'bkm433'
    const isTram = route.type === 'tram'
    const W = isTram ? 2.48 : 2.55

    const paintMat = new T.MeshStandardMaterial({ color: route.color, roughness: 0.26, metalness: 0.14 })
    const blackMat = new T.MeshStandardMaterial({ color: 0x15191f, roughness: 0.28, metalness: 0.24 })
    const roofMat = new T.MeshStandardMaterial({ color: isTrolley ? 0xdde8dd : route.type === 'e433' ? 0xf2c818 : 0xe4e8ea, roughness: 0.45 })
    // TRUE TRANSPARENT GLASS — passenger seats, yellow grab poles & driver cab clearly visible from street!
    const glassMat = new T.MeshStandardMaterial({
      color: 0x1e3040, roughness: 0.06, metalness: 0.32,
      transparent: true, opacity: 0.36, depthWrite: false, side: T.DoubleSide,
    })
    const seatCol = route.type === 'e433' ? 0x1c5c9e : route.type === 'bkm433' ? 0x266c58 : route.type === 'tram' ? 0x1c526e : 0x1f4f8e

    const wheels = [], blinkers = []
    const wGeo = new T.CylinderGeometry(isTram ? 0.38 : 0.48, isTram ? 0.38 : 0.48, 0.32, 16)
    wGeo.rotateX(Math.PI / 2)
    const rGeo = new T.CylinderGeometry(isTram ? 0.22 : 0.29, isTram ? 0.22 : 0.29, 0.34, 12)
    rGeo.rotateX(Math.PI / 2)
    const wMat = new T.MeshStandardMaterial({ color: 0x16181c, roughness: 0.85 })
    const rMat = new T.MeshStandardMaterial({ color: 0xcbd2da, metalness: 0.82, roughness: 0.22 })
    const addAxle = (ax) => {
      for (const sd of [-1, 1]) {
        const wg = new T.Group()
        wg.add(new T.Mesh(wGeo, wMat), new T.Mesh(rGeo, rMat))
        wg.position.set(ax, isTram ? 0.38 : 0.48, sd * (W * 0.5 - 0.12))
        group.add(wg); wheels.push(wg)
      }
    }

    if (isArtic) {
      // 18m ARTICULATED front + accordion bellows + rear section (БКМ E433 / 43303A!)
      const frontSec = buildVehicleSection(T, { L: 9.2, W, paintMat, blackMat, glassMat, roofMat, seatCol, isFront: true, isRear: false, type: route.type, route })
      frontSec.position.x = 3.2; group.add(frontSec)
      // Pleated dark accordion bellows joint
      const bellow = new T.Mesh(new T.BoxGeometry(1.45, 2.52, W - 0.18), new T.MeshStandardMaterial({ color: 0x22262c, roughness: 0.9 }))
      bellow.position.set(-2.05, 1.66, 0); group.add(bellow)
      for (let rx = -2.6; rx <= -1.5; rx += 0.22) {
        const rib = new T.Mesh(new T.BoxGeometry(0.06, 2.56, W - 0.12), new T.MeshStandardMaterial({ color: 0x14171c }))
        rib.position.set(rx, 1.66, 0); group.add(rib)
      }
      const rearSec = buildVehicleSection(T, { L: 6.4, W, paintMat, blackMat, glassMat, roofMat, seatCol, isFront: false, isRear: true, type: route.type, route })
      rearSec.position.x = -5.9; group.add(rearSec)
      addAxle(5.2); addAxle(-0.2); addAxle(-6.4)
    } else {
      const len = isTram ? 13.8 : 11.8
      const body = buildVehicleSection(T, { L: len, W, paintMat, blackMat, glassMat, roofMat, seatCol, isFront: true, isRear: true, type: route.type, route })
      group.add(body)
      if (isTram) { addAxle(4.6); addAxle(3.2); addAxle(-3.2); addAxle(-4.6) }
      else { addAxle(3.2); addAxle(-2.9) }
    }

    // Authentic roof battery packs / HVAC / Trolleybus collector poles (штанги!) / Tram pantograph!
    const hvac = new T.Mesh(new T.BoxGeometry(3.2, 0.34, 1.55), roofMat)
    hvac.position.set(isArtic ? 3.8 : 1.0, 3.12, 0); group.add(hvac)
    if (route.type === 'e433') {
      // Sleek yellow battery aerodynamic fairing on roof (Photo 12!)
      const bat = new T.Mesh(new T.BoxGeometry(6.8, 0.32, 2.15), paintMat)
      bat.position.set(3.2, 3.10, 0); group.add(bat)
    } else if (isTrolley) {
      // Twin angled trolleybus collector boom poles reaching overhead contact wire height!
      const poleMat = new T.MeshStandardMaterial({ color: 0xc2ccd4, metalness: 0.72, roughness: 0.3 })
      for (const s of [-0.34, 0.34]) {
        const base = new T.Mesh(new T.CylinderGeometry(0.11, 0.14, 0.28, 8), blackMat)
        base.position.set(1.2, 3.16, s); group.add(base)
        const pole = new T.Mesh(new T.CylinderGeometry(0.025, 0.036, 5.4, 6), poleMat)
        pole.position.set(-1.1, 4.48, s); pole.rotation.z = 1.08; group.add(pole)
      }
    } else if (isTram) {
      // Diamond tram pantograph on roof
      const pm = new T.MeshStandardMaterial({ color: 0xd0d6dc, metalness: 0.8 })
      const pBase = new T.Mesh(new T.BoxGeometry(1.2, 0.15, 0.9), blackMat); pBase.position.set(0.6, 3.08, 0); group.add(pBase)
      const arm1 = new T.Mesh(new T.BoxGeometry(0.08, 1.8, 0.08), pm); arm1.position.set(0.2, 3.9, 0); arm1.rotation.z = -0.5; group.add(arm1)
      const arm2 = new T.Mesh(new T.BoxGeometry(0.08, 1.8, 0.08), pm); arm2.position.set(1.0, 3.9, 0); arm2.rotation.z = 0.5; group.add(arm2)
      const bar = new T.Mesh(new T.BoxGeometry(0.12, 0.08, 1.4), blackMat); bar.position.set(0.6, 4.65, 0); group.add(bar)
    }

    const amberMat = new T.MeshBasicMaterial({ color: 0xffa614 })
    for (const bx of [isArtic ? 7.6 : 5.7, isArtic ? -8.9 : -5.7]) {
      const bl = new T.Mesh(new T.BoxGeometry(0.12, 0.16, 0.18), amberMat)
      bl.position.set(bx, 0.68, W * 0.5 + 0.04); bl.visible = false
      group.add(bl); blinkers.push(bl)
    }

    group.traverse((o) => { if (o.isMesh) { o.layers.enable(1); o.frustumCulled = false } })
    return { group, wheels, blinkers, glassMat }
  }

  let fleet = [], transitGroup = null, initialized = false

  Street.initTransit = () => {
    const api = window.__g
    if (initialized || !api?.THREE || !api?.scene) return
    initialized = true
    const T = api.THREE
    transitGroup = new T.Group()
    transitGroup.name = 'minsktransFleet'
    api.scene.add(transitGroup)

    const srcRoutes = (Street.transitRoutes && Street.transitRoutes.length) ? Street.transitRoutes : null
    if (srcRoutes) {
      for (const sr of srcRoutes) {
        if (!sr.pts || sr.pts.length < 10) continue
        const type = sr.vtype || (sr.mode === 'tram' ? 'tram' : sr.mode === 'trolleybus' ? 'bkm433' : 'maz203')
        const color = type === 'tram' ? 0x26b2be : type === 'bkm433' ? 0xaed4b0 : type === 'e433' ? 0xf4c918 : type === 'maz303' ? 0xb0d892 : 0xf2c81c
        const fleetNum = type === 'tram' ? '124' : type === 'bkm433' ? '3676' : type === 'e433' ? '4331' : '3032'
        const routeObj = { num: sr.num, type, title: sr.title || '', color, accent: 0x15191f, fleet: fleetNum, sched: sr.sched, id: sr.id }
        // Exact one-way stitched road-following centerline (ZERO diagonal building clipping!)
        const nodes = sr.pts.map(([x, z]) => ({ pt: [x, z], stop: false }))
        const segLens = []; let totalLen = 0
        for (let i = 0; i < nodes.length - 1; i++) {
          const a = nodes[i].pt, b = nodes[i + 1].pt
          const d = Math.hypot(b[0] - a[0], b[1] - a[1])
          segLens.push(d); totalLen += d
        }
        // Mark real OSM stops onto nearest route vertex
        for (const [sx, sz, sname] of (sr.stops || [])) {
          let bi = 0, bd = 999
          for (let i = 0; i < nodes.length; i++) {
            const d = Math.hypot(nodes[i].pt[0] - sx, nodes[i].pt[1] - sz)
            if (d < bd) { bd = d; bi = i }
          }
          if (bd < 45) { nodes[bi].stop = sname || true }
        }
        routeObj._nodes = nodes; routeObj._segLens = segLens; routeObj._total = Math.max(100, totalLen)
        routeObj._oneWay = true
        // Scale live fleet density by real Minsktrans peak headway interval!
        const peakMin = sr.sched?.peak || 12
        const cnt = Math.max(1, Math.min(3, Math.round(24 / peakMin)))
        for (let k = 0; k < cnt; k++) {
          const vis = buildVehicleOrWrap(T, routeObj)
          transitGroup.add(vis.group)
          fleet.push({ route: routeObj, vis, dist: (routeObj._total * k) / cnt, speed: 10.5, stopTimer: 0, lastStopIdx: -1, x: 0, y: 0, z: 0, a: 0 })
        }
      }
      Street.transitFleet = fleet
      return
    }
    for (const route of FALLBACK_ROUTES) {
      const fwd = route.pts.map(([lat, lon, stop]) => ({ pt: gps(lat, lon), stop }))
      const rev = [...fwd].reverse().slice(1, -1)
      const nodes = [...fwd, ...rev]
      const segLens = []; let totalLen = 0
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i].pt, b = nodes[(i + 1) % nodes.length].pt
        const d = Math.hypot(b[0] - a[0], b[1] - a[1])
        segLens.push(d); totalLen += d
      }
      route._nodes = nodes; route._segLens = segLens; route._total = totalLen

      for (let k = 0; k < route.count; k++) {
        const vis = buildVehicleOrWrap(T, route)
        transitGroup.add(vis.group)
        fleet.push({ route, vis, dist: (totalLen * k) / route.count, speed: 10.5, stopTimer: 0, lastStopIdx: -1, x: 0, y: 0, z: 0, a: 0 })
      }
    }
    Street.transitFleet = fleet
  }
  const buildVehicleOrWrap = (T, r) => buildTransitMesh(T, r)

  function sampleRoute(route, dist) {
    let d = ((dist % route._total) + route._total) % route._total
    const nodes = route._nodes, lens = route._segLens
    let idx = 0
    while (idx < lens.length - 1 && d > lens[idx]) { d -= lens[idx]; idx++ }
    const a = nodes[idx].pt, b = nodes[Math.min(idx + 1, nodes.length - 1)].pt
    const len = lens[idx] || 1, t = Math.min(1, d / len), ang = Math.atan2(b[1] - a[1], b[0] - a[0])
    const off = route._oneWay ? (route.type === 'tram' ? 0 : 2.8) : 3.6
    const rx = -Math.sin(ang) * off, rz = Math.cos(ang) * off
    return { x: a[0] + (b[0] - a[0]) * t + rx, z: a[1] + (b[1] - a[1]) * t + rz, a: ang, idx, nearStop: d < 10 && nodes[idx].stop }
  }

  let blinkClock = 0
  Street.updateTransit = (dt) => {
    const api = window.__g
    if (!initialized || !api?.C || !api?.P) return
    const C = api.C, P = api.P
    const inMinsk = Math.abs(C.ox || 0) < 25000 && Math.abs(C.oz || 0) < 25000
    if (transitGroup) transitGroup.visible = inMinsk
    if (!inMinsk) return

    const night = api.U?.uNight?.value ?? 0
    blinkClock += dt
    for (const v of fleet) {
      const sample = sampleRoute(v.route, v.dist)
      const lx = sample.x - (C.ox || 0), lz = sample.z - (C.oz || 0)
      const dPlayer = Math.hypot(lx - P.x, lz - P.z)
      const visible = dPlayer < 650

      let targetSpeed = v.route.type === 'tram' ? 10.2 : v.route.type === 'bkm433' ? 10.6 : 11.8
      if (sample.nearStop && v.lastStopIdx !== sample.idx) { v.lastStopIdx = sample.idx; v.stopTimer = 6.0 }
      if (v.stopTimer > 0) { v.stopTimer -= dt; targetSpeed = 0 }
      else if (dPlayer < 26) {
        const dx = P.x - lx, dz = P.z - lz
        const fwd = dx * Math.cos(sample.a) + dz * Math.sin(sample.a)
        const lat = Math.abs(-dx * Math.sin(sample.a) + dz * Math.cos(sample.a))
        if (fwd > 0 && fwd < 22 && lat < 3.1) targetSpeed = 0
      }

      v.speed += (targetSpeed - v.speed) * Math.min(1, dt * (targetSpeed < v.speed ? 4.2 : 1.6))
      v.dist = (v.dist + v.speed * dt) % v.route._total
      v.vis.group.visible = visible
      if (!visible) continue

      const snapped = dPlayer < 320 ? api.toRoad?.(lx, lz, 5, sample.a) : null
      const wx = snapped && Math.hypot(snapped.x - lx, snapped.z - lz) < 28 ? snapped.x : lx
      const wz = snapped && Math.hypot(snapped.x - lx, snapped.z - lz) < 28 ? snapped.z : lz
      const wa = snapped && Math.hypot(snapped.x - lx, snapped.z - lz) < 28 ? snapped.a : sample.a
      const y = C.surf(wx, wz)
      v.x = wx; v.y = y; v.z = wz; v.a = wa
      v.vis.group.position.set(wx, y, wz)
      v.vis.group.rotation.set(0, -wa, 0)

      for (const w of v.vis.wheels) w.rotation.z -= (v.speed / (v.route.type === 'tram' ? 0.38 : 0.48)) * dt
      const blinkOn = v.stopTimer > 0 && Math.floor(blinkClock * 2.4) % 2 === 0
      for (const bl of v.vis.blinkers) bl.visible = blinkOn
      if (night > 0.35 && dPlayer < 170 && api.li) {
        const ca = Math.cos(wa), sa = Math.sin(wa)
        api.li.head(wx + ca * 6.2, wz + sa * 6.2, wa, 26, 0.9)
      }
    }
  }
})()
