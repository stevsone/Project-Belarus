// 1-to-1 Belarusian City Transit (Minsktrans):
// - ZERO Z-fighting (strictly separated panels, inset transparent glass, real recessed wheel-well cutouts so tires NEVER clip body!)
// - Smooth lookahead curve steering, pitch-to-terrain alignment, and REAL hinged articulation on БКМ E433 / 43303A!
// - Smart tram/bus anti-bunching & headway spacing + short 2.6s stop dwell with distance cooldown (zero tram pile-ups or stalls!)
;(() => {
  const LAT0 = 53.90005, LON0 = 27.56148, KY = 111320.0, KX = 111320.0 * Math.cos((53.9 * Math.PI) / 180)
  const gps = (lat, lon) => [(lon - LON0) * KX, -(lat - LAT0) * KY]
  const PI = Math.PI

  const FALLBACK_ROUTES = [
    {
      num: '100', type: 'maz203', title: 'ДС СЛАВІНСКАГА — МІНСК-ПАЎДНЁВЫ',
      color: 0xf2c81c, accent: 0x161a20, count: 3, fleet: '2041',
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
      color: 0xf4c918, accent: 0x14181e, count: 2, fleet: '4331',
      pts: [
        [53.8909, 27.5512, 'Вокзал · Ворота Минска'], [53.8962, 27.5490, 'пл. Независимости'],
        [53.9052, 27.5528, 'ст. м. Немига'], [53.9078, 27.5490, 'Дворец спорта'],
        [53.9156, 27.5385, 'Стела «Минск — город-герой»'], [53.9262, 27.5150, 'Дворец Независимости'],
        [53.9354, 27.4840, 'Минск-Арена'], [53.9380, 27.4720, 'ДС Веснянка'],
      ],
    },
    {
      num: '46', type: 'maz303', title: 'ВАКЗАЛ — ЗЯЛЁНЫ ЛУГ-6',
      color: 0xb0d892, accent: 0x15191f, count: 2, fleet: '3032',
      pts: [
        [53.8908, 27.5515, 'Вокзал · Бобруйская'], [53.8934, 27.5582, 'ул. Свердлова'],
        [53.9022, 27.5618, 'Октябрьская'], [53.9086, 27.5750, 'пл. Победы'],
        [53.9218, 27.5992, 'Академия наук'], [53.9344, 27.6512, 'Восток'],
      ],
    },
    {
      num: '3', type: 'bkm433', title: 'ВАКЗАЛ — ДС АНГАРСКАЯ-4',
      color: 0xaed4b0, accent: 0x14181e, count: 2, fleet: '3676',
      pts: [
        [53.8907, 27.5510, 'Вокзал · Бобруйская'], [53.8938, 27.5590, 'ул. Свердлова'],
        [53.8895, 27.5835, 'ст. м. Пролетарская'], [53.8748, 27.6295, 'ст. м. Партизанская'],
        [53.8688, 27.6485, 'ст. м. Автозаводская'], [53.8620, 27.6745, 'ст. м. Могилёвская'],
      ],
    },
    {
      num: '1', type: 'tram', title: 'ПЛОШЧА МЯСНІКОВА — ЗЯЛЁНЫ ЛУГ',
      color: 0x26b2be, accent: 0xf4f8fa, count: 2, fleet: '124',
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

  const texCache = {}
  function makeLedTexture(T, num, title, badgeTxt) {
    const k = `led|${num}|${title}|${badgeTxt}`
    if (texCache[k]) return texCache[k]
    const c = document.createElement('canvas'); c.width = 512; c.height = 96
    const g = c.getContext('2d')
    g.fillStyle = '#0c0f12'; g.fillRect(0, 0, 512, 96)
    g.fillStyle = '#ffaa24'; g.font = '900 62px Unbounded, Arial Black, sans-serif'
    g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillText(num, 14, 52, 125)
    g.fillStyle = '#ffd25a'; g.font = '700 26px Manrope, Arial, sans-serif'
    g.fillText(title, 148, 34, 352)
    g.fillStyle = '#d4e2ee'; g.font = '600 18px Manrope, Arial, sans-serif'
    g.fillText(badgeTxt, 148, 68, 352)
    const tex = new T.CanvasTexture(c); tex.anisotropy = 4
    return (texCache[k] = tex)
  }

  function makeNumPlate(T, text, fg = '#111') {
    const k = `np|${text}|${fg}`
    if (texCache[k]) return texCache[k]
    const c = document.createElement('canvas'); c.width = 256; c.height = 96
    const g = c.getContext('2d')
    g.fillStyle = fg; g.font = '900 68px Manrope, Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'
    g.fillText(text, 128, 50)
    return (texCache[k] = new T.CanvasTexture(c))
  }

  // Visible Interior (floor, seats, yellow handrails, ceiling LEDs & driver cab) — strictly inset from outer skin!
  function addInterior(T, grp, x0, x1, W, floorY, seatCol) {
    const floorMat = new T.MeshStandardMaterial({ color: 0x343940, roughness: 0.92 })
    const seatMat = new T.MeshStandardMaterial({ color: seatCol, roughness: 0.68 })
    const poleMat = new T.MeshStandardMaterial({ color: 0xf4c81c, roughness: 0.28, metalness: 0.45 })
    const dashMat = new T.MeshStandardMaterial({ color: 0x1c2026, roughness: 0.72 })
    const ceilLed = new T.MeshBasicMaterial({ color: 0xfff6dc })

    const len = Math.max(1, x1 - x0), cx = (x0 + x1) * 0.5
    const floor = new T.Mesh(new T.BoxGeometry(len, 0.12, W - 0.56), floorMat)
    floor.position.set(cx, floorY, 0); grp.add(floor)

    for (const sz of [-0.46, 0.46]) {
      const strip = new T.Mesh(new T.BoxGeometry(Math.max(0.5, len - 0.7), 0.04, 0.11), ceilLed)
      strip.position.set(cx, 2.54, sz); grp.add(strip)
    }

    for (let sx = x0 + 0.85; sx < x1 - 1.35; sx += 0.92) {
      for (const sd of [-1, 1]) {
        if (sd > 0 && (Math.abs(sx - (x1 - 1.4)) < 0.7 || Math.abs(sx - cx) < 0.65)) continue
        const base = new T.Mesh(new T.BoxGeometry(0.40, 0.32, 0.42), seatMat)
        base.position.set(sx, floorY + 0.30, sd * (W * 0.5 - 0.44)); grp.add(base)
        const back = new T.Mesh(new T.BoxGeometry(0.09, 0.54, 0.40), seatMat)
        back.position.set(sx - 0.15, floorY + 0.62, sd * (W * 0.5 - 0.44)); grp.add(back)
      }
    }

    for (let sx = x0 + 1.1; sx < x1 - 1.0; sx += 1.75) {
      for (const sd of [-0.36, 0.36]) {
        const vp = new T.Mesh(new T.CylinderGeometry(0.022, 0.022, 1.98, 6), poleMat)
        vp.position.set(sx, floorY + 1.02, sd); grp.add(vp)
      }
    }
    for (const sd of [-0.36, 0.36]) {
      const hp = new T.Mesh(new T.CylinderGeometry(0.022, 0.022, Math.max(0.5, len - 1.5), 6), poleMat)
      hp.rotation.z = PI / 2; hp.position.set(cx, 2.34, sd); grp.add(hp)
    }

    if (x1 > 3.2) {
      const dash = new T.Mesh(new T.BoxGeometry(0.72, 0.80, W - 0.54), dashMat)
      dash.position.set(x1 - 0.50, floorY + 0.46, 0); grp.add(dash)
      const wheel = new T.Mesh(new T.TorusGeometry(0.22, 0.028, 8, 16), dashMat)
      wheel.position.set(x1 - 0.94, floorY + 0.94, -0.66); wheel.rotation.y = PI / 2; wheel.rotation.x = 0.35; grp.add(wheel)
      const drvSeat = new T.Mesh(new T.BoxGeometry(0.44, 0.88, 0.46), seatMat)
      drvSeat.position.set(x1 - 1.24, floorY + 0.54, -0.66); grp.add(drvSeat)
      const part = new T.Mesh(new T.BoxGeometry(0.06, 1.82, 0.82), dashMat)
      part.position.set(x1 - 1.72, floorY + 0.94, -0.74); grp.add(part)
    }
  }

  // Build ZERO-Z-FIGHTING section with real recessed wheel-arch cutouts!
  function buildVehicleSection(T, opts) {
    const { L, W, paintMat, blackMat, glassMat, roofMat, darkWellMat, seatCol, isFront, isRear, type, route, localAxles = [] } = opts
    const sec = new T.Group()
    const halfL = L * 0.5, halfW = W * 0.5

    // 1. LOWER BODY SKIRT WITH REAL WHEEL-WELL CUTOUTS (prevents wheels EVER clipping through flat side walls!)
    const sortedAx = [...localAxles].sort((a, b) => a - b)
    const wheelHalf = type === 'tram' ? 0.52 : 0.62
    const archTop = type === 'tram' ? 0.88 : 1.04
    const skirtBot = 0.38, skirtTop = 1.26

    // Inner recessed chassis core (strictly narrower than wheel track so tires NEVER touch it!)
    const core = new T.Mesh(new T.BoxGeometry(L - 0.16, skirtTop - skirtBot, W - 0.84), darkWellMat)
    core.position.set(0, (skirtBot + skirtTop) * 0.5, 0); sec.add(core)

    // Side skirt strips split cleanly around every wheel arch + solid painted upper wheelbrow above each wheel!
    const spans = []
    let cursor = -halfL
    for (const ax of sortedAx) {
      const a0 = Math.max(-halfL, ax - wheelHalf)
      const a1 = Math.min(halfL, ax + wheelHalf)
      if (a0 - cursor > 0.06) spans.push([cursor, a0, false])
      spans.push([a0, a1, true])
      cursor = a1
    }
    if (halfL - cursor > 0.06) spans.push([cursor, halfL, false])

    const wallThick = 0.10
    for (const sd of [-1, 1]) {
      const sideZ = sd * (halfW - wallThick * 0.5)
      for (const [s0, s1, isArch] of spans) {
        const sl = s1 - s0, sc = (s0 + s1) * 0.5
        if (!isArch) {
          const panel = new T.Mesh(new T.BoxGeometry(sl, skirtTop - skirtBot, wallThick), paintMat)
          panel.position.set(sc, (skirtBot + skirtTop) * 0.5, sideZ); sec.add(panel)
        } else {
          // Painted body strip ABOVE the wheel well + recessed dark arch backing + rubber flare lip
          const browH = skirtTop - archTop
          if (browH > 0.04) {
            const brow = new T.Mesh(new T.BoxGeometry(sl, browH, wallThick), paintMat)
            brow.position.set(sc, archTop + browH * 0.5, sideZ); sec.add(brow)
          }
          const flare = new T.Mesh(new T.BoxGeometry(sl + 0.04, 0.06, 0.04), blackMat)
          flare.position.set(sc, archTop + 0.02, sd * (halfW + 0.02)); sec.add(flare)
        }
      }
    }

    // 2. NON-OVERLAPPING UPPER CANTRAIL & ROOF (strictly separated Y bands: 1.26..1.35 botTrim, 1.35..2.51 windows, 2.51..2.60 topTrim, 2.60..2.92 cantrail, 2.92..3.04 roof!)
    const upper = new T.Mesh(new T.BoxGeometry(L - 0.04, 0.32, W - 0.04), paintMat)
    upper.position.set(0, 2.76, 0); sec.add(upper)
    const roof = new T.Mesh(new T.BoxGeometry(L - 0.20, 0.12, W - 0.22), roofMat)
    roof.position.set(0, 2.98, 0); sec.add(roof)

    // 3. SIDE WINDOW FRAMES, INSET TRANSPARENT GLASS & PILLARS (zero overlapping faces!)
    const stripeWhite = type === 'tram' ? new T.MeshStandardMaterial({ color: 0xf4f8fa, roughness: 0.4, polygonOffset: true, polygonOffsetFactor: -2 }) : null
    const stripeRed = type === 'maz303' ? new T.MeshBasicMaterial({ color: 0xd9252d, polygonOffset: true, polygonOffsetFactor: -2 }) : null

    for (const sd of [-1, 1]) {
      // Strictly separated horizontal frame bands (no overlap with lower skirt or upper cantrail!)
      const topTrim = new T.Mesh(new T.BoxGeometry(L - 0.02, 0.10, 0.08), blackMat)
      topTrim.position.set(0, 2.55, sd * (halfW - 0.02)); sec.add(topTrim)
      const botTrim = new T.Mesh(new T.BoxGeometry(L - 0.02, 0.09, 0.08), blackMat)
      botTrim.position.set(0, 1.305, sd * (halfW - 0.02)); sec.add(botTrim)

      // Transparent glass recessed cleanly 4.5cm inside outer skin (ZERO Z-fighting with pillars!)
      const gl = new T.Mesh(new T.PlaneGeometry(L - 0.24, 1.15), glassMat)
      gl.position.set(0, 1.925, sd * (halfW - 0.065))
      if (sd < 0) gl.rotation.y = PI
      gl.renderOrder = 4
      sec.add(gl)

      // Slim vertical window pillars clearly outside the glass plane!
      const step = type === 'maz303' ? 1.85 : 1.55
      for (let px = -halfL + 0.85; px <= halfL - 0.70; px += step) {
        const p = new T.Mesh(new T.BoxGeometry(0.09, 1.16, 0.045), blackMat)
        p.position.set(px, 1.925, sd * (halfW - 0.02)); sec.add(p)
      }

      // Clean exterior accent stripe with 3.5cm clearance outside skirt!
      if (stripeWhite) {
        for (const [s0, s1, isArch] of spans) {
          if (isArch) continue
          const tr = new T.Mesh(new T.BoxGeometry(s1 - s0, 0.16, 0.03), stripeWhite)
          tr.position.set((s0 + s1) * 0.5, 0.72, sd * (halfW + 0.02)); sec.add(tr)
        }
      } else if (stripeRed) {
        const sw = new T.Mesh(new T.BoxGeometry(L * 0.42, 0.055, 0.03), stripeRed)
        sw.position.set(L * 0.16, 1.18, sd * (halfW + 0.02)); sec.add(sw)
      }
    }

    // Visible Interior strictly inside!
    addInterior(T, sec, -halfL + 0.18, halfL - 0.18, W, 0.44, seatCol)

    // 4. FRONT FACE (strictly separated planes in X!)
    if (isFront) {
      const fx = halfL
      const bumper = new T.Mesh(new T.BoxGeometry(0.16, 0.84, W - 0.04), blackMat)
      bumper.position.set(fx + 0.02, 0.82, 0); sec.add(bumper)
      const ws = new T.Mesh(new T.PlaneGeometry(W - 0.28, 1.32), glassMat)
      ws.position.set(fx + 0.04, 1.92, 0); ws.rotation.y = PI / 2; ws.renderOrder = 4; sec.add(ws)
      for (const sd of [-1, 1]) {
        const ap = new T.Mesh(new T.BoxGeometry(0.18, 1.44, 0.14), type === 'bkm433' ? paintMat : blackMat)
        ap.position.set(fx + 0.02, 1.94, sd * (halfW - 0.08)); sec.add(ap)
        const stalk = new T.Mesh(new T.BoxGeometry(0.42, 0.055, 0.055), blackMat)
        stalk.position.set(fx + 0.22, 2.38, sd * (halfW + 0.10)); sec.add(stalk)
        const mir = new T.Mesh(new T.BoxGeometry(0.10, 0.42, 0.15), blackMat)
        mir.position.set(fx + 0.40, 2.15, sd * (halfW + 0.20)); sec.add(mir)
      }
      const hlMat = new T.MeshBasicMaterial({ color: 0xfff8e2 })
      for (const sd of [-1, 1]) {
        if (type === 'e433' || type === 'bkm433') {
          const pod = new T.Mesh(new T.CylinderGeometry(0.18, 0.18, 0.06, 14), blackMat)
          pod.rotation.z = PI / 2; pod.position.set(fx + 0.12, 0.68, sd * 0.86); sec.add(pod)
          for (const [oy, oz] of [[0.06, -0.06], [0.06, 0.06], [-0.07, 0]]) {
            const led = new T.Mesh(new T.SphereGeometry(0.044, 8, 8), hlMat)
            led.position.set(fx + 0.15, 0.68 + oy, sd * 0.86 + oz); sec.add(led)
          }
        } else {
          const hl = new T.Mesh(new T.BoxGeometry(0.06, 0.15, 0.34), hlMat)
          hl.position.set(fx + 0.11, 0.72, sd * 0.90); sec.add(hl)
        }
      }
      if (route.fleet) {
        const nf = new T.Mesh(new T.PlaneGeometry(0.66, 0.24), new T.MeshBasicMaterial({
          map: makeNumPlate(T, route.fleet, '#ffffff'), transparent: true, polygonOffset: true, polygonOffsetFactor: -3,
        }))
        nf.position.set(fx + 0.13, 0.86, 0); nf.rotation.y = PI / 2; sec.add(nf)
      }
      const badge = type === 'tram' ? 'МІНСКТРАНС · ТРАМВАЙ' : type === 'bkm433' ? 'МІНСКТРАНС · БКМ 43303A' : type === 'e433' ? 'ЭЛЕКТРАБУС · БКМ E433' : type === 'maz303' ? 'МІНСКТРАНС · МАЗ-303' : 'МІНСКТРАНС · МАЗ-203'
      const ledMat = new T.MeshBasicMaterial({ map: makeLedTexture(T, route.num, route.title, badge) })
      const fLed = new T.Mesh(new T.PlaneGeometry(1.86, 0.28), ledMat)
      fLed.position.set(fx + 0.05, 2.75, 0); fLed.rotation.y = PI / 2; sec.add(fLed)
    }

    // 5. REAR FACE (strictly separated planes in -X!)
    if (isRear) {
      const rx = -halfL
      const tailMat = new T.MeshBasicMaterial({ color: 0xff2218 })
      const rearPanel = new T.Mesh(new T.BoxGeometry(0.14, 1.10, W - 0.10), paintMat)
      rearPanel.position.set(rx - 0.01, 0.94, 0); sec.add(rearPanel)
      const rw = new T.Mesh(new T.PlaneGeometry(W - 0.42, 0.92), glassMat)
      rw.position.set(rx - 0.04, 2.02, 0); rw.rotation.y = -PI / 2; rw.renderOrder = 4; sec.add(rw)
      for (const sd of [-1, 1]) {
        const tl = new T.Mesh(new T.BoxGeometry(0.06, 0.30, 0.20), tailMat)
        tl.position.set(rx - 0.10, 0.96, sd * 0.96); sec.add(tl)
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

    const paintMat = new T.MeshStandardMaterial({ color: route.color, roughness: 0.28, metalness: 0.14 })
    const blackMat = new T.MeshStandardMaterial({ color: 0x15191f, roughness: 0.32, metalness: 0.22 })
    const darkWellMat = new T.MeshStandardMaterial({ color: 0x12151a, roughness: 0.92, metalness: 0.05 })
    const roofMat = new T.MeshStandardMaterial({ color: isTrolley ? 0xdde8dd : route.type === 'e433' ? 0xf2c818 : 0xe4e8ea, roughness: 0.45 })
    // Clean FrontSide glass (NO DoubleSide sorting flicker!)
    const glassMat = new T.MeshStandardMaterial({
      color: 0x1e3244, roughness: 0.08, metalness: 0.30,
      transparent: true, opacity: 0.34, depthWrite: false, side: T.FrontSide,
    })
    const seatCol = route.type === 'e433' ? 0x1c5c9e : route.type === 'bkm433' ? 0x266c58 : route.type === 'tram' ? 0x1c526e : 0x1f4f8e

    const wheels = [], blinkers = []
    const wR = isTram ? 0.36 : 0.47
    const wGeo = new T.CylinderGeometry(wR, wR, 0.28, 16)
    wGeo.rotateX(PI / 2)
    const rGeo = new T.CylinderGeometry(isTram ? 0.20 : 0.28, isTram ? 0.20 : 0.28, 0.30, 12)
    rGeo.rotateX(PI / 2)
    const wMat = new T.MeshStandardMaterial({ color: 0x16181c, roughness: 0.88 })
    const rMat = new T.MeshStandardMaterial({ color: 0xcbd2da, metalness: 0.82, roughness: 0.22 })
    const addAxleTo = (parent, ax) => {
      for (const sd of [-1, 1]) {
        const wg = new T.Group()
        wg.add(new T.Mesh(wGeo, wMat), new T.Mesh(rGeo, rMat))
        // Tires sit cleanly inside the carved wheel wells (zero intersection with skirt!)
        wg.position.set(ax, wR, sd * (W * 0.5 - 0.19))
        parent.add(wg); wheels.push(wg)
      }
    }

    let rearPivot = null
    if (isArtic) {
      // 18m TRUE ARTICULATED front + flexible bellows + hinged rear trailer!
      const frontSec = buildVehicleSection(T, {
        L: 9.2, W, paintMat, blackMat, glassMat, roofMat, darkWellMat, seatCol,
        isFront: true, isRear: false, type: route.type, route, localAxles: [2.0, -3.4],
      })
      frontSec.position.x = 3.2; group.add(frontSec)
      addAxleTo(frontSec, 2.0); addAxleTo(frontSec, -3.4)

      // Articulated pivot right at accordion joint x = -2.05
      rearPivot = new T.Group()
      rearPivot.position.set(-2.05, 0, 0)
      group.add(rearPivot)

      const bellow = new T.Mesh(new T.BoxGeometry(1.36, 2.48, W - 0.24), new T.MeshStandardMaterial({ color: 0x20242a, roughness: 0.92 }))
      bellow.position.set(0, 1.66, 0); rearPivot.add(bellow)
      for (let rx = -0.52; rx <= 0.52; rx += 0.26) {
        const rib = new T.Mesh(new T.BoxGeometry(0.055, 2.54, W - 0.16), blackMat)
        rib.position.set(rx, 1.66, 0); rearPivot.add(rib)
      }

      const rearSec = buildVehicleSection(T, {
        L: 6.4, W, paintMat, blackMat, glassMat, roofMat, darkWellMat, seatCol,
        isFront: false, isRear: true, type: route.type, route, localAxles: [-0.55],
      })
      rearSec.position.x = -3.85; rearPivot.add(rearSec)
      addAxleTo(rearSec, -0.55)
    } else {
      const len = isTram ? 13.8 : 11.8
      const axList = isTram ? [4.6, 3.2, -3.2, -4.6] : [3.2, -2.9]
      const body = buildVehicleSection(T, {
        L: len, W, paintMat, blackMat, glassMat, roofMat, darkWellMat, seatCol,
        isFront: true, isRear: true, type: route.type, route, localAxles: axList,
      })
      group.add(body)
      for (const ax of axList) addAxleTo(body, ax)
    }

    // Roof HVAC / battery fairing / trolleybus booms / tram pantograph (sitting cleanly above roof y=3.04!)
    const hvac = new T.Mesh(new T.BoxGeometry(3.2, 0.30, 1.52), roofMat)
    hvac.position.set(isArtic ? 3.8 : 1.0, 3.19, 0); group.add(hvac)
    if (route.type === 'e433') {
      const bat = new T.Mesh(new T.BoxGeometry(6.6, 0.28, 2.08), paintMat)
      bat.position.set(3.2, 3.18, 0); group.add(bat)
    } else if (isTrolley) {
      const poleMat = new T.MeshStandardMaterial({ color: 0xc2ccd4, metalness: 0.72, roughness: 0.3 })
      for (const s of [-0.34, 0.34]) {
        const base = new T.Mesh(new T.CylinderGeometry(0.11, 0.14, 0.24, 8), blackMat)
        base.position.set(1.2, 3.16, s); group.add(base)
        const pole = new T.Mesh(new T.CylinderGeometry(0.025, 0.036, 5.4, 6), poleMat)
        pole.position.set(-1.1, 4.48, s); pole.rotation.z = 1.08; group.add(pole)
      }
    } else if (isTram) {
      const pm = new T.MeshStandardMaterial({ color: 0xd0d6dc, metalness: 0.8 })
      const pBase = new T.Mesh(new T.BoxGeometry(1.2, 0.14, 0.9), blackMat); pBase.position.set(0.6, 3.11, 0); group.add(pBase)
      const arm1 = new T.Mesh(new T.BoxGeometry(0.08, 1.75, 0.08), pm); arm1.position.set(0.2, 3.92, 0); arm1.rotation.z = -0.5; group.add(arm1)
      const arm2 = new T.Mesh(new T.BoxGeometry(0.08, 1.75, 0.08), pm); arm2.position.set(1.0, 3.92, 0); arm2.rotation.z = 0.5; group.add(arm2)
      const bar = new T.Mesh(new T.BoxGeometry(0.12, 0.08, 1.4), blackMat); bar.position.set(0.6, 4.65, 0); group.add(bar)
    }

    const amberMat = new T.MeshBasicMaterial({ color: 0xffa614 })
    const bFront = new T.Mesh(new T.BoxGeometry(0.12, 0.15, 0.14), amberMat)
    bFront.position.set(isArtic ? 7.6 : 5.7, 0.68, W * 0.5 + 0.04); bFront.visible = false
    group.add(bFront); blinkers.push(bFront)

    const bRearParent = rearPivot || group
    const bRear = new T.Mesh(new T.BoxGeometry(0.12, 0.15, 0.14), amberMat)
    bRear.position.set(isArtic ? -6.9 : -5.7, 0.68, W * 0.5 + 0.04); bRear.visible = false
    bRearParent.add(bRear); blinkers.push(bRear)

    group.traverse((o) => { if (o.isMesh) { o.layers.enable(1); o.frustumCulled = false } })
    return { group, wheels, blinkers, glassMat, rearPivot }
  }

  let fleet = [], transitGroup = null, initialized = false

  function preprocessRoute(pts, stops, oneWay) {
    // Filter micro-jitter vertices (< 2.5m apart) so headings NEVER twitch!
    const clean = []
    for (const pt of pts) {
      if (!clean.length || Math.hypot(pt[0] - clean[clean.length - 1][0], pt[1] - clean[clean.length - 1][1]) >= 2.5) {
        clean.push([pt[0], pt[1]])
      }
    }
    if (clean.length < 2) return null
    const nodes = clean.map((pt) => ({ pt, stop: false }))
    const segLens = [], cumDist = [0]
    let totalLen = 0
    const segCount = oneWay ? nodes.length - 1 : nodes.length
    for (let i = 0; i < segCount; i++) {
      const a = nodes[i].pt, b = nodes[(i + 1) % nodes.length].pt
      const d = Math.max(0.5, Math.hypot(b[0] - a[0], b[1] - a[1]))
      segLens.push(d); totalLen += d; cumDist.push(totalLen)
    }
    // Map stop positions to exact route distances (with >= 180m spacing so stops NEVER cluster!)
    const stopDists = []
    for (const s of (stops || [])) {
      const sx = s[0], sz = s[1]
      let bi = 0, bd = 999
      for (let i = 0; i < nodes.length; i++) {
        const d = Math.hypot(nodes[i].pt[0] - sx, nodes[i].pt[1] - sz)
        if (d < bd) { bd = d; bi = i }
      }
      if (bd < 45) {
        const sd = cumDist[bi] || 0
        if (!stopDists.some((x) => Math.abs(x - sd) < 180)) {
          stopDists.push(sd)
          nodes[bi].stop = true
        }
      }
    }
    stopDists.sort((a, b) => a - b)
    return { nodes, segLens, cumDist, stopDists, total: Math.max(120, totalLen), oneWay }
  }

  function samplePoint(route, dist) {
    const tot = route._total
    const d0 = ((dist % tot) + tot) % tot
    const nodes = route._nodes, cum = route._cumDist
    // Binary search segment index O(log N)
    let lo = 0, hi = route._segLens.length - 1
    while (lo < hi) {
      const mid = (lo + hi) >> 1
      if (cum[mid + 1] < d0) lo = mid + 1
      else hi = mid
    }
    const idx = lo
    const a = nodes[idx].pt, b = nodes[(idx + 1) % nodes.length].pt
    const len = route._segLens[idx] || 1
    const t = Math.max(0, Math.min(1, (d0 - cum[idx]) / len))
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
  }

  // Smooth curve position + lookahead heading (eliminates sharp angular snaps at OSM nodes!)
  function sampleSmooth(route, dist) {
    const tot = route._total
    const d = ((dist % tot) + tot) % tot
    // Clamp lookahead near open ends of one-way routes so vehicles don't whip at wrap seam!
    const dBack = route._oneWay ? Math.max(0, d - 5.0) : d - 5.0
    const dFwd = route._oneWay ? Math.min(tot - 0.2, d + 6.5) : d + 6.5
    const pMid = samplePoint(route, d)
    const pBack = samplePoint(route, dBack)
    const pFwd = samplePoint(route, dFwd)
    // Blended smooth point (gentle corner rounding!)
    const sx = pMid[0] * 0.64 + (pBack[0] + pFwd[0]) * 0.18
    const sz = pMid[1] * 0.64 + (pBack[1] + pFwd[1]) * 0.18
    const ang = Math.atan2(pFwd[1] - pBack[1], pFwd[0] - pBack[0])
    const off = route._oneWay ? (route.type === 'tram' ? 0 : 1.6) : 3.4
    const rx = -Math.sin(ang) * off, rz = Math.cos(ang) * off
    return { x: sx + rx, z: sz + rz, a: ang, d }
  }

  function wrapAngle(a) {
    while (a > PI) a -= PI * 2
    while (a < -PI) a += PI * 2
    return a
  }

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
      let tramPhaseIdx = 0
      for (const sr of srcRoutes) {
        if (!sr.pts || sr.pts.length < 10) continue
        const type = sr.vtype || (sr.mode === 'tram' ? 'tram' : sr.mode === 'trolleybus' ? 'bkm433' : 'maz203')
        const color = type === 'tram' ? 0x26b2be : type === 'bkm433' ? 0xaed4b0 : type === 'e433' ? 0xf4c918 : type === 'maz303' ? 0xb0d892 : 0xf2c81c
        const fleetNum = type === 'tram' ? String(120 + (tramPhaseIdx % 30)) : type === 'bkm433' ? '3676' : type === 'e433' ? '4331' : '3032'
        const pre = preprocessRoute(sr.pts, sr.stops, true)
        if (!pre) continue
        const routeObj = {
          num: sr.num, type, title: sr.title || '', color, accent: 0x15191f, fleet: fleetNum, sched: sr.sched, id: sr.id,
          _nodes: pre.nodes, _segLens: pre.segLens, _cumDist: pre.cumDist, _stopDists: pre.stopDists, _total: pre.total, _oneWay: true,
        }
        // Balanced fleet count: max 2 per tram branch (prevents 15-tram pile-up on Bobruyskaya!), 1-2 per bus/trolleybus!
        const peakMin = sr.sched?.peak || 12
        const cnt = type === 'tram'
          ? (pre.total > 7500 ? 2 : 1)
          : Math.max(1, Math.min(2, Math.round(18 / peakMin)))
        // Golden-ratio stagger across routes so shared corridors have evenly spaced vehicles!
        const baseOff = ((tramPhaseIdx++ * 0.381966) % 1) * routeObj._total
        for (let k = 0; k < cnt; k++) {
          const vis = buildTransitMesh(T, routeObj)
          transitGroup.add(vis.group)
          const initD = (baseOff + (routeObj._total * k) / cnt) % routeObj._total
          const sm = sampleSmooth(routeObj, initD)
          fleet.push({
            route: routeObj, vis, dist: initD,
            speed: type === 'tram' ? 10.4 : 11.4,
            stopTimer: 0, stopCooldown: 0, waitTimer: 0,
            x: sm.x, y: 0, z: sm.z, a: sm.a, pitch: 0, hinge: 0, initPos: false,
          })
        }
      }
      Street.transitFleet = fleet
      return
    }
    for (const route of FALLBACK_ROUTES) {
      const fwd = route.pts.map(([lat, lon]) => gps(lat, lon))
      const rev = [...fwd].reverse().slice(1, -1)
      const allPts = [...fwd, ...rev]
      const stops = route.pts.map(([lat, lon]) => gps(lat, lon))
      const pre = preprocessRoute(allPts, stops, false)
      if (!pre) continue
      route._nodes = pre.nodes; route._segLens = pre.segLens; route._cumDist = pre.cumDist
      route._stopDists = pre.stopDists; route._total = pre.total; route._oneWay = false

      for (let k = 0; k < route.count; k++) {
        const vis = buildTransitMesh(T, route)
        transitGroup.add(vis.group)
        const initD = (route._total * k) / route.count
        const sm = sampleSmooth(route, initD)
        fleet.push({
          route, vis, dist: initD, speed: 10.8,
          stopTimer: 0, stopCooldown: 0, waitTimer: 0,
          x: sm.x, y: 0, z: sm.z, a: sm.a, pitch: 0, hinge: 0, initPos: false,
        })
      }
    }
    Street.transitFleet = fleet
  }

  let blinkClock = 0
  Street.updateTransit = (dt) => {
    const api = window.__g
    if (!initialized || !api?.C || !api?.P) return
    const C = api.C, P = api.P
    const inMinsk = Math.abs(C.ox || 0) < 25000 && Math.abs(C.oz || 0) < 25000
    if (transitGroup) transitGroup.visible = inMinsk
    if (!inMinsk) return

    const cdt = Math.min(0.05, dt || 0.016)
    const night = api.U?.uNight?.value ?? 0
    blinkClock += cdt

    for (let i = 0; i < fleet.length; i++) {
      const v = fleet[i]
      const isTram = v.route.type === 'tram'
      const cruise = isTram ? 10.6 : v.route.type === 'bkm433' ? 11.2 : 12.2

      // Wrap smoothly at end of one-way route (reset initPos so it doesn't lerp 10km across the city!)
      const prevDist = v.dist
      const sm = sampleSmooth(v.route, v.dist)
      const lx = sm.x - (C.ox || 0), lz = sm.z - (C.oz || 0)
      const dPlayer = Math.hypot(lx - P.x, lz - P.z)
      const visible = dPlayer < 680

      // 1. Stop detection with strict distance cooldown (2.6s crisp boarding dwell, NEVER infinite!)
      if (v.stopCooldown > 0) v.stopCooldown -= cdt
      let targetSpeed = cruise
      if (v.stopTimer > 0) {
        v.stopTimer -= cdt
        targetSpeed = 0
        if (v.stopTimer <= 0) v.stopCooldown = 14.0
      } else if (v.stopCooldown <= 0 && v.route._stopDists.length) {
        for (let si = 0; si < v.route._stopDists.length; si++) {
          const sd = v.route._stopDists[si]
          const delta = sd - sm.d
          if (delta > 0 && delta < 18) targetSpeed = Math.min(targetSpeed, Math.max(2.6, cruise * (delta / 18)))
          if (Math.abs(delta) < 3.2) { v.stopTimer = 2.6; targetSpeed = 0; break }
        }
      }

      // 2. Anti-bunching headway spacing against other transit vehicles moving in the SAME direction!
      let blocked = false
      const ca0 = Math.cos(sm.a), sa0 = Math.sin(sm.a)
      if (targetSpeed > 0) {
        for (let j = 0; j < fleet.length; j++) {
          if (i === j) continue
          const o = fleet[j]
          if (!o.initPos) continue
          // Only check same category (trams space from trams; buses/trolleys from road transit)
          if ((o.route.type === 'tram') !== isTram) continue
          const dx = o.x - lx, dz = o.z - lz
          if (dx * dx + dz * dz > 1600) continue
          // Must be traveling roughly same heading (dot > 0.65)
          if (ca0 * Math.cos(o.a) + sa0 * Math.sin(o.a) < 0.65) continue
          const fwd = dx * ca0 + dz * sa0
          const lat = Math.abs(-dx * sa0 + dz * ca0)
          if (fwd > 0 && fwd < 34 && lat < 3.2) {
            if (fwd < 20) {
              // If stuck behind another vehicle for > 3.5s, softly stagger forward/bypass instead of gridlocking!
              if (v.waitTimer < 3.5) { targetSpeed = 0; blocked = true }
            } else {
              targetSpeed = Math.min(targetSpeed, Math.max(2.5, (o.speed || 4) * ((fwd - 18) / 16)))
            }
            break
          }
        }
      }

      // 3. Yield politely to player car directly in front (with 3.5s anti-deadlock timeout so trams never stall forever!)
      if (targetSpeed > 0 && dPlayer < 24) {
        const dx = P.x - lx, dz = P.z - lz
        const fwd = dx * ca0 + dz * sa0
        const lat = Math.abs(-dx * sa0 + dz * ca0)
        if (fwd > 2.5 && fwd < 19 && lat < 2.9) {
          if (v.waitTimer < 3.5) { targetSpeed = 0; blocked = true }
          else targetSpeed = Math.min(targetSpeed, 4.5)
        }
      }
      v.waitTimer = blocked ? v.waitTimer + cdt : Math.max(0, v.waitTimer - cdt * 2)

      // 4. Smooth acceleration / braking physics
      const rate = targetSpeed < v.speed ? 3.4 : 1.75
      v.speed += (targetSpeed - v.speed) * Math.min(1, cdt * rate)
      if (targetSpeed === 0 && v.speed < 0.12) v.speed = 0
      v.dist += v.speed * cdt
      if (v.dist >= v.route._total) {
        v.dist %= v.route._total
        v.initPos = false // clean teleport to route start out of sight
      }

      v.vis.group.visible = visible
      if (!visible) {
        v.x = lx; v.z = lz; v.a = sm.a; v.initPos = true
        continue
      }

      // 5. Smoothly filtered position, heading & terrain-following pitch (ZERO snapping or jumping!)
      const yNow = C.surf(lx, lz)
      const yFront = C.surf(lx + ca0 * 4.5, lz + sa0 * 4.5)
      const yRear = C.surf(lx - ca0 * 4.5, lz - sa0 * 4.5)
      const targetPitch = Math.max(-0.14, Math.min(0.14, Math.atan2(yFront - yRear, 9.0)))

      if (!v.initPos || Math.hypot(lx - v.x, lz - v.z) > 40 || prevDist > v.dist) {
        v.x = lx; v.y = yNow; v.z = lz; v.a = sm.a; v.pitch = targetPitch; v.hinge = 0; v.initPos = true
      } else {
        const posAlpha = 1 - Math.exp(-14 * cdt)
        const angAlpha = 1 - Math.exp(-7.5 * cdt)
        v.x += (lx - v.x) * posAlpha
        v.z += (lz - v.z) * posAlpha
        v.y += (yNow - v.y) * (1 - Math.exp(-12 * cdt))
        v.a = wrapAngle(v.a + wrapAngle(sm.a - v.a) * angAlpha)
        v.pitch += (targetPitch - v.pitch) * (1 - Math.exp(-6 * cdt))
      }

      v.vis.group.position.set(v.x, v.y, v.z)
      v.vis.group.rotation.order = 'YXZ'
      v.vis.group.rotation.set(0, -v.a, v.pitch)

      // 6. Real hinged articulation angle on 18m buses & trolleybuses!
      if (v.vis.rearPivot) {
        const rearSm = sampleSmooth(v.route, Math.max(0, v.dist - 7.4))
        const targetHinge = Math.max(-0.48, Math.min(0.48, -wrapAngle(rearSm.a - v.a)))
        v.hinge += (targetHinge - v.hinge) * (1 - Math.exp(-8 * cdt))
        v.vis.rearPivot.rotation.y = v.hinge
      }

      // Spin wheels smoothly
      const wRad = isTram ? 0.36 : 0.47
      const wStep = (v.speed / wRad) * cdt
      for (let wi = 0; wi < v.vis.wheels.length; wi++) v.vis.wheels[wi].rotation.z -= wStep

      const blinkOn = v.stopTimer > 0 && Math.floor(blinkClock * 2.4) % 2 === 0
      for (let bi = 0; bi < v.vis.blinkers.length; bi++) v.vis.blinkers[bi].visible = blinkOn

      if (night > 0.35 && dPlayer < 170 && api.li) {
        const ca = Math.cos(v.a), sa = Math.sin(v.a)
        api.li.head(v.x + ca * 6.2, v.z + sa * 6.2, v.a, 26, 0.9)
      }
    }
  }
})()
