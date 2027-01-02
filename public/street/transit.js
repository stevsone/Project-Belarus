// Photo 9 1-to-1 Belarusian City Transit (Minsktrans) + Articulated Heavy Semi-Trucks («ФУРЫ»):
// - Yellow МАЗ-303 city bus (100 Минск) with modern black wrap-around face, angled LED DRLs, МАЗ emblem & wheelchair decals
// - White & Turquoise МАЗ-303Т20 trolleybus (2 Минск) with roof pods & twin overhead collector poles
// - Red & Black 3-section articulated БКМ Т856 «Метелица» tram (1 Минск) with TWO hinged accordion bellows & red pantograph
// - Blue МАЗ-5440 Tractor + White Refrigerated Semi-Trailer (diagonal blue stripe, triple rear axles, hinged fifth-wheel!)
// - Charcoal-Grey Tractor + Mirror-Chrome Cylindrical Fuel Tanker Semi-Trailer (safety-orange stripe, catwalk, rear ladder, triple axles!)
// - Drives smoothly on real Minsk routes AND along the entire M1 Highway corridor to Moscow (zero Z-fighting, zero wheel clipping, zero stalls!)
;(() => {
  const LAT0 = 53.90005, LON0 = 27.56148, KY = 111320.0, KX = 111320.0 * Math.cos((53.9 * Math.PI) / 180)
  const gps = (lat, lon) => [(lon - LON0) * KX, -(lat - LAT0) * KY]
  const PI = Math.PI

  const FALLBACK_ROUTES = [
    {
      num: '100', type: 'maz303', title: 'Мінск · пр. Незалежнасці',
      color: 0xf4c414, upperColor: 0xf4c414, accent: 0x161a20, count: 3, fleet: '3031',
      pts: [
        [53.9438, 27.6562], [53.9344, 27.6512], [53.9310, 27.6435], [53.9278, 27.6275],
        [53.9242, 27.6135], [53.9218, 27.5992], [53.9156, 27.5832], [53.9086, 27.5750],
        [53.9022, 27.5618], [53.8962, 27.5490], [53.8906, 27.5512], [53.8860, 27.5390],
        [53.8765, 27.5438], [53.8685, 27.5485],
      ],
    },
    {
      num: '2', type: 'bkm433', title: 'Мінск · Вакзал — Уручча',
      color: 0x18a89d, upperColor: 0xf0f4f8, accent: 0x14181e, count: 3, fleet: '303Т',
      pts: [
        [53.8907, 27.5510], [53.8938, 27.5590], [53.8895, 27.5835],
        [53.8748, 27.6295], [53.8688, 27.6485], [53.8620, 27.6745],
      ],
    },
    {
      num: '1', type: 'tram', title: 'Мінск · Зялёны Луг — Мяснікова',
      color: 0xd81c24, upperColor: 0xd81c24, accent: 0x11141a, count: 3, fleet: '856',
      pts: [
        [53.8950, 27.5415], [53.8914, 27.5490], [53.8895, 27.5578], [53.8938, 27.5625],
        [53.9012, 27.5735], [53.9135, 27.5818], [53.9380, 27.6115],
      ],
    },
  ]

  // Heavy Articulated Semi-Trucks («ФУРЫ») in Minsk strictly follow REAL graph-stitched OSM arterial routes
  // from Street.transitRoutes (ZERO synthetic straight-line polygons cutting across city blocks/buildings!)
  const MINSK_TRUCK_ARTERY_IDS = [
    { routeId: 'bus:100:A', num: 'МАЗ', type: 'semi_reefer', title: 'ФУРА · ПР. НЕЗАЛЕЖНАСЦІ' },
    { routeId: 'bus:100:B', num: 'БНХ', type: 'semi_tanker', title: 'АВТОЦИСТЕРНА · ПР. НЕЗАЛЕЖНАСЦІ' },
    { routeId: 'trolleybus:10:A', num: 'МАЗ', type: 'semi_reefer', title: 'ФУРА · ПР. ПУШКІНА — ПРЫТЫЦКАГА' },
    { routeId: 'trolleybus:10:B', num: 'БНХ', type: 'semi_tanker', title: 'АВТОЦИСТЕРНА · ПРЫТЫЦКАГА' },
    { routeId: 'trolleybus:3:A', num: 'МАЗ', type: 'semi_reefer', title: 'ФУРА · ПАРТЫЗАНСКІ ПР.' },
    { routeId: 'bus:1:A', num: 'БНХ', type: 'semi_tanker', title: 'АВТОЦИСТЕРНА · ПР. ПЕРАМОЖЦАЎ' },
  ]

  const texCache = {}
  function makeLedTexture(T, num, title, badgeTxt) {
    const k = `led9|${num}|${title}`
    if (texCache[k]) return texCache[k]
    const c = document.createElement('canvas'); c.width = 512; c.height = 96
    const g = c.getContext('2d')
    g.fillStyle = '#090c10'; g.fillRect(0, 0, 512, 96)
    g.fillStyle = '#ffaa20'; g.font = '800 58px Unbounded, Arial Black, sans-serif'
    g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillText(num, 18, 50, 145)
    g.fillStyle = '#ffc94a'; g.font = '700 40px Manrope, Arial, sans-serif'
    g.fillText('Минск', 176, 50, 320)
    const tex = new T.CanvasTexture(c); tex.anisotropy = 4
    return (texCache[k] = tex)
  }

  function makeBadgeTex(T, text, fg = '#eef4fa') {
    const k = `bg9|${text}|${fg}`
    if (texCache[k]) return texCache[k]
    const c = document.createElement('canvas'); c.width = 256; c.height = 84
    const g = c.getContext('2d')
    g.fillStyle = fg; g.font = 'italic 900 54px Unbounded, Arial Black, sans-serif'
    g.textAlign = 'center'; g.textBaseline = 'middle'
    g.fillText(text, 128, 44)
    return (texCache[k] = new T.CanvasTexture(c))
  }

  function makeAccessDecalTex(T) {
    if (texCache.access9) return texCache.access9
    const c = document.createElement('canvas'); c.width = 128; c.height = 128
    const g = c.getContext('2d')
    g.fillStyle = '#1868c8'; g.beginPath(); g.roundRect(8, 8, 112, 112, 16); g.fill()
    g.strokeStyle = '#ffffff'; g.lineWidth = 8
    g.beginPath(); g.arc(58, 82, 22, 0.2, Math.PI * 1.45); g.stroke()
    g.fillStyle = '#ffffff'; g.beginPath(); g.arc(62, 34, 10, 0, PI * 2); g.fill()
    g.beginPath(); g.moveTo(62, 46); g.lineTo(62, 72); g.lineTo(86, 72); g.lineTo(94, 96); g.stroke()
    return (texCache.access9 = new T.CanvasTexture(c))
  }

  function makeReeferSideTex(T) {
    if (texCache.reefer9) return texCache.reefer9
    const c = document.createElement('canvas'); c.width = 1024; c.height = 256
    const g = c.getContext('2d')
    // Clean white corrugated reefer side panel with signature diagonal blue stripes at rear (Photo 9!)
    const bg = g.createLinearGradient(0, 0, 0, 256)
    bg.addColorStop(0, '#eef2f6'); bg.addColorStop(0.5, '#e2e8ef'); bg.addColorStop(1, '#cfd7e0')
    g.fillStyle = bg; g.fillRect(0, 0, 1024, 256)
    g.strokeStyle = 'rgba(130, 145, 165, 0.16)'; g.lineWidth = 2
    for (let x = 24; x < 1024; x += 28) { g.beginPath(); g.moveTo(x, 12); g.lineTo(x, 244); g.stroke() }
    // Bold diagonal blue + bright cobalt stripes at rear third (matching Photo 9!)
    g.fillStyle = '#1b50a8'
    g.beginPath(); g.moveTo(760, 256); g.lineTo(945, 0); g.lineTo(1024, 0); g.lineTo(1024, 256); g.closePath(); g.fill()
    g.fillStyle = '#2472d8'
    g.beginPath(); g.moveTo(718, 256); g.lineTo(902, 0); g.lineTo(936, 0); g.lineTo(752, 256); g.closePath(); g.fill()
    g.fillStyle = '#f2f6fa'
    g.beginPath(); g.moveTo(748, 256); g.lineTo(932, 0); g.lineTo(944, 0); g.lineTo(760, 256); g.closePath(); g.fill()
    const tx = new T.CanvasTexture(c); tx.anisotropy = 4
    return (texCache.reefer9 = tx)
  }

  // ===== INTERNATIONAL & INTERCITY COACH LIVERIES (Автовокзал «Центральный» · BY / RU / PL / LT / LV / DE) =====
  const COACH_CARRIERS = {
    flixbus:    { name: 'FlixBus',     plate: 'D',   bg: '#6ac428', accent: '#ff7800', fg: '#ffffff', dest: 'МІНСК — ВАРШАВА — БЕРЛІН',   seat: 0x265c2c },
    ecolines:   { name: 'ECOLINES',    plate: 'LV',  bg: '#f4efe2', accent: '#0e2c64', fg: '#d49d1e', dest: 'МІНСК — ВІЛЬНЮС — РЫГА',     seat: 0x1e3562 },
    lux:        { name: 'LUX EXPRESS', plate: 'EST', bg: '#e3e8ee', accent: '#b91c2c', fg: '#b91c2c', dest: 'МІНСК — ВІЛЬНЮС — ТАЛІН',    seat: 0x4b1d26 },
    kautra:     { name: 'KAUTRA',      plate: 'LT',  bg: '#f4f6f9', accent: '#16a34a', fg: '#15803d', dest: 'ВІЛЬНЮС — КАЎНАС — МІНСК',   seat: 0x166534 },
    minsktrans: { name: 'МІНСК ТРАНС', plate: 'BY',  bg: '#0f4c9c', accent: '#f4f7fb', fg: '#ffd224', dest: 'МІНСК — МАСКВА · СМАЛЕНСК',  seat: 0x1a3f78 },
    ruexpress:  { name: 'РФ-ЭКСПРЕСС', plate: 'RUS', bg: '#f2f5f9', accent: '#1d4ed8', fg: '#dc2626', dest: 'МАСКВА — МІНСК · ЭКСПРЭС',   seat: 0x1f3a70 },
    polonus:    { name: 'POLONUS',     plate: 'PL',  bg: '#f4f4f6', accent: '#dc2626', fg: '#b91c1c', dest: 'ВАРШАВА — БРЭСТ — МІНСК',    seat: 0x6b1d22 },
  }

  function makeCoachSideTex(T, spec) {
    const k = `coach9|${spec.name}|${spec.plate}`
    if (texCache[k]) return texCache[k]
    const c = document.createElement('canvas'); c.width = 1024; c.height = 256
    const g = c.getContext('2d')
    g.fillStyle = spec.bg; g.fillRect(0, 0, 1024, 256)
    // Dynamic diagonal corporate wave band
    g.fillStyle = spec.accent
    g.beginPath(); g.moveTo(0, 182); g.lineTo(1024, 152); g.lineTo(1024, 256); g.lineTo(0, 256); g.closePath(); g.fill()
    // Subtle luggage bay panel seams
    g.strokeStyle = 'rgba(0,0,0,0.22)'; g.lineWidth = 2
    for (let x = 220; x < 790; x += 140) { g.strokeRect(x, 158, 128, 78) }
    // Smoked panoramic window band
    g.fillStyle = '#111924'; g.fillRect(28, 28, 968, 96)
    // Warm softly-lit passenger headrests inside coach windows
    for (let sx = 64; sx < 960; sx += 58) {
      g.fillStyle = 'rgba(255, 240, 204, 0.24)'
      g.fillRect(sx, 40, 32, 12)
      g.fillStyle = 'rgba(255,255,255,0.08)'
      g.fillRect(sx + 4, 72, 24, 42)
    }
    // Crisp carrier brand logo on flanks
    g.fillStyle = spec.fg
    g.font = 'italic 900 44px Unbounded, Arial Black, sans-serif'
    g.textAlign = 'center'; g.textBaseline = 'middle'
    g.fillText(spec.name, 512, 198)
    // Country oval code badge near front door
    g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(910, 198, 36, 22, 0, 0, PI * 2); g.fill()
    g.strokeStyle = '#111827'; g.lineWidth = 3; g.stroke()
    g.fillStyle = '#111827'; g.font = '900 20px Manrope, Arial, sans-serif'; g.fillText(spec.plate, 910, 199)
    const tx = new T.CanvasTexture(c); tx.anisotropy = 4; tx.colorSpace = T.SRGBColorSpace
    return (texCache[k] = tx)
  }

  function makePlateLedTex(T, num, title, bg = '#0b0f16', fg = '#ffb320') {
    const k = `mled|${num}|${title}|${bg}`
    if (texCache[k]) return texCache[k]
    const c = document.createElement('canvas'); c.width = 512; c.height = 96
    const g = c.getContext('2d')
    g.fillStyle = bg; g.fillRect(0, 0, 512, 96)
    g.fillStyle = fg; g.font = '900 46px Unbounded, Arial Black, sans-serif'
    g.textAlign = 'center'; g.textBaseline = 'middle'
    g.fillText(`${num}`, 256, 36, 480)
    g.fillStyle = '#f8fafc'; g.font = '700 24px Manrope, Arial, sans-serif'
    g.fillText(title, 256, 74, 480)
    const tx = new T.CanvasTexture(c); tx.anisotropy = 4; tx.colorSpace = T.SRGBColorSpace
    return (texCache[k] = tx)
  }

  function buildCoachMesh(T, carrierKey = 'ecolines') {
    const spec = COACH_CARRIERS[carrierKey] || COACH_CARRIERS.ecolines
    const group = new T.Group()
    const env = window.__g?.scene?.environment || null
    const W = 2.54, L = 12.6, H = 3.16
    const bodyMat = new T.MeshStandardMaterial({ color: spec.bg, roughness: 0.24, metalness: 0.16, envMap: env })
    const sideMat = new T.MeshStandardMaterial({ map: makeCoachSideTex(T, spec), roughness: 0.22, metalness: 0.18, envMap: env })
    const accentMat = new T.MeshStandardMaterial({ color: spec.accent, roughness: 0.28, metalness: 0.20 })
    const darkMat = new T.MeshStandardMaterial({ color: 0x151920, roughness: 0.55, metalness: 0.30 })
    const glassMat = new T.MeshStandardMaterial({ color: 0x122232, roughness: 0.08, metalness: 0.45, transparent: true, opacity: 0.46, depthWrite: false, envMap: env })
    const hlMat = new T.MeshBasicMaterial({ color: 0xf6fbff })
    const tailMat = new T.MeshBasicMaterial({ color: 0xff2218 })
    const wheels = []
    const wGeo = new T.CylinderGeometry(0.49, 0.49, 0.30, 16); wGeo.rotateX(PI / 2)
    const rGeo = new T.CylinderGeometry(0.28, 0.28, 0.32, 12); rGeo.rotateX(PI / 2)
    const wMat = new T.MeshStandardMaterial({ color: 0x14171c, roughness: 0.88 })
    const rMat = new T.MeshStandardMaterial({ color: 0xd0d8e2, metalness: 0.84, roughness: 0.22 })
    for (const ax of [3.5, -2.6, -4.0]) {
      for (const sd of [-1, 1]) {
        const wg = new T.Group()
        wg.add(new T.Mesh(wGeo, wMat), new T.Mesh(rGeo, rMat))
        wg.position.set(ax, 0.49, sd * (W * 0.5 - 0.18))
        group.add(wg); wheels.push(wg)
      }
    }
    const mats = [bodyMat, bodyMat, bodyMat, darkMat, sideMat, sideMat]
    const shell = new T.Mesh(new T.BoxGeometry(L, H, W), mats)
    shell.position.set(0, 0.42 + H * 0.5, 0); group.add(shell)
    // Roof AC pods & front curved crown
    const ac = new T.Mesh(new T.BoxGeometry(3.6, 0.32, 1.72), bodyMat)
    ac.position.set(0.5, 0.42 + H + 0.16, 0); group.add(ac)
    const skirt = new T.Mesh(new T.BoxGeometry(L - 0.12, 0.14, W + 0.02), accentMat)
    skirt.position.set(0, 0.52, 0); group.add(skirt)
    // Panoramic front windshield + dual sweeping coach mirrors
    const ws = new T.Mesh(new T.PlaneGeometry(W - 0.22, 1.92), glassMat)
    ws.position.set(L * 0.5 + 0.02, 2.38, 0); ws.rotation.y = PI / 2; group.add(ws)
    for (const sd of [-1, 1]) {
      const stalk = new T.Mesh(new T.BoxGeometry(0.62, 0.06, 0.06), darkMat)
      stalk.position.set(L * 0.5 + 0.26, 2.66, sd * (W * 0.5 + 0.14)); group.add(stalk)
      const mir = new T.Mesh(new T.BoxGeometry(0.14, 0.52, 0.16), darkMat)
      mir.position.set(L * 0.5 + 0.54, 2.40, sd * (W * 0.5 + 0.24)); group.add(mir)
      const hl = new T.Mesh(new T.BoxGeometry(0.08, 0.18, 0.44), hlMat)
      hl.position.set(L * 0.5 + 0.04, 0.86, sd * 0.92); group.add(hl)
      const tl = new T.Mesh(new T.BoxGeometry(0.08, 0.28, 0.32), tailMat)
      tl.position.set(-L * 0.5 - 0.04, 0.98, sd * 0.96); group.add(tl)
    }
    const fLed = new T.Mesh(new T.PlaneGeometry(1.96, 0.34), new T.MeshBasicMaterial({ map: makePlateLedTex(T, spec.name, spec.dest) }))
    fLed.position.set(L * 0.5 + 0.04, 3.24, 0); fLed.rotation.y = PI / 2; group.add(fLed)
    group.traverse((o) => { if (o.isMesh) { o.layers.enable(1); o.frustumCulled = false } })
    return { group, wheels, blinkers: [], isCoach: true }
  }
  Street.buildCoachMesh = buildCoachMesh

  // ===== SCULPTED HIGH-ROOF CITY MARSHRUTKA (Mercedes Sprinter / Ford Transit · White & Yellow!) =====
  function buildMarshrutkaMesh(T, route) {
    const group = new T.Group()
    const env = window.__g?.scene?.environment || null
    const W = 2.02, L = 6.25
    const whiteMat = new T.MeshStandardMaterial({ color: 0xf4f6f8, roughness: 0.26, metalness: 0.14, envMap: env })
    const yelMat = new T.MeshStandardMaterial({ color: 0xf5b818, roughness: 0.28, metalness: 0.12 })
    const darkMat = new T.MeshStandardMaterial({ color: 0x161a20, roughness: 0.70, metalness: 0.25 })
    const glassMat = new T.MeshStandardMaterial({ color: 0x152534, roughness: 0.08, metalness: 0.38, transparent: true, opacity: 0.40, depthWrite: false })
    const hlMat = new T.MeshBasicMaterial({ color: 0xf8fbff })
    const tailMat = new T.MeshBasicMaterial({ color: 0xff2218 })
    const wheels = []
    const wGeo = new T.CylinderGeometry(0.37, 0.37, 0.22, 14); wGeo.rotateX(PI / 2)
    const rGeo = new T.CylinderGeometry(0.22, 0.22, 0.24, 10); rGeo.rotateX(PI / 2)
    const wMat = new T.MeshStandardMaterial({ color: 0x14171c, roughness: 0.88 })
    const rMat = new T.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.8, roughness: 0.24 })
    for (const ax of [1.95, -1.78]) {
      for (const sd of [-1, 1]) {
        const wg = new T.Group()
        wg.add(new T.Mesh(wGeo, wMat), new T.Mesh(rGeo, rMat))
        wg.position.set(ax, 0.37, sd * (W * 0.5 - 0.14))
        group.add(wg); wheels.push(wg)
      }
    }
    // Lower white passenger van shell + iconic Minsk yellow belt stripe
    const lower = new T.Mesh(new T.BoxGeometry(L - 0.7, 1.02, W), whiteMat)
    lower.position.set(-0.35, 0.86, 0); group.add(lower)
    const stripe = new T.Mesh(new T.BoxGeometry(L - 0.68, 0.22, W + 0.03), yelMat)
    stripe.position.set(-0.35, 1.08, 0); group.add(stripe)
    // Upper high-roof crown + dark pillars around panoramic side glass
    const roof = new T.Mesh(new T.BoxGeometry(L - 0.85, 0.44, W - 0.08), whiteMat)
    roof.position.set(-0.42, 2.38, 0); group.add(roof)
    const core = new T.Mesh(new T.BoxGeometry(L - 1.2, 0.86, W - 0.36), darkMat)
    core.position.set(-0.45, 1.72, 0); group.add(core)
    for (const sd of [-1, 1]) {
      const gl = new T.Mesh(new T.PlaneGeometry(L - 1.35, 0.80), glassMat)
      gl.position.set(-0.45, 1.76, sd * (W * 0.5 - 0.02))
      if (sd < 0) gl.rotation.y = PI
      group.add(gl)
      const hl = new T.Mesh(new T.BoxGeometry(0.08, 0.18, 0.32), hlMat)
      hl.position.set(L * 0.5 - 0.04, 0.90, sd * 0.68); group.add(hl)
      const tl = new T.Mesh(new T.BoxGeometry(0.06, 0.38, 0.22), tailMat)
      tl.position.set(-L * 0.5 + 0.04, 1.20, sd * 0.80); group.add(tl)
    }
    // Sloped Sprinter front hood & windshield
    const hood = new T.Mesh(new T.BoxGeometry(0.95, 0.66, W - 0.08), whiteMat)
    hood.position.set(L * 0.5 - 0.46, 0.82, 0); hood.rotation.z = -0.18; group.add(hood)
    const grille = new T.Mesh(new T.BoxGeometry(0.08, 0.36, 1.15), darkMat)
    grille.position.set(L * 0.5 - 0.02, 0.82, 0); group.add(grille)
    const ws = new T.Mesh(new T.PlaneGeometry(W - 0.18, 0.88), glassMat)
    ws.position.set(L * 0.5 - 0.96, 1.76, 0); ws.rotation.y = PI / 2; ws.rotation.z = 0.26; group.add(ws)
    // Interior warm ceiling lamp strip visible through smoked glass!
    const lamp = new T.Mesh(new T.BoxGeometry(3.8, 0.04, 0.32), new T.MeshBasicMaterial({ color: 0xfff3d0 }))
    lamp.position.set(-0.5, 2.12, 0); group.add(lamp)
    // Bright front & side Minsk route placard (e.g. «1053-ТК»)
    const placardMat = new T.MeshBasicMaterial({ map: makePlateLedTex(T, route.num, 'МАРШРУТКА', '#f5b818', '#111827') })
    const fp = new T.Mesh(new T.PlaneGeometry(1.16, 0.30), placardMat)
    fp.position.set(L * 0.5 - 0.88, 2.34, 0); fp.rotation.y = PI / 2; group.add(fp)
    const sp = new T.Mesh(new T.PlaneGeometry(1.12, 0.28), placardMat)
    sp.position.set(0.4, 1.48, W * 0.5 + 0.02); group.add(sp)
    // Small roof yellow taxi beacon
    const beacon = new T.Mesh(new T.BoxGeometry(0.26, 0.12, 0.54), new T.MeshBasicMaterial({ color: 0xffd224 }))
    beacon.position.set(1.2, 2.66, 0); group.add(beacon)
    group.traverse((o) => { if (o.isMesh) { o.layers.enable(1); o.frustumCulled = false } })
    return { group, wheels, blinkers: [], isMarshrutka: true }
  }

  // Visible Passenger Cabin Interior (seats, yellow handrails, ceiling LEDs & driver cab)
  function addInterior(T, grp, x0, x1, W, floorY, seatCol) {
    const floorMat = new T.MeshStandardMaterial({ color: 0x2e333a, roughness: 0.92 })
    const seatMat = new T.MeshStandardMaterial({ color: seatCol, roughness: 0.68 })
    const poleMat = new T.MeshStandardMaterial({ color: 0xf4c81c, roughness: 0.28, metalness: 0.45 })
    const dashMat = new T.MeshStandardMaterial({ color: 0x1a1e24, roughness: 0.72 })
    const ceilLed = new T.MeshBasicMaterial({ color: 0xfff6dc })

    const len = Math.max(1, x1 - x0), cx = (x0 + x1) * 0.5
    const floor = new T.Mesh(new T.BoxGeometry(len, 0.12, W - 0.56), floorMat)
    floor.position.set(cx, floorY, 0); grp.add(floor)
    for (const sz of [-0.46, 0.46]) {
      const strip = new T.Mesh(new T.BoxGeometry(Math.max(0.5, len - 0.7), 0.04, 0.11), ceilLed)
      strip.position.set(cx, 2.54, sz); grp.add(strip)
    }
    for (let sx = x0 + 0.85; sx < x1 - 1.35; sx += 0.96) {
      for (const sd of [-1, 1]) {
        if (sd > 0 && Math.abs(sx - cx) < 0.75) continue
        const base = new T.Mesh(new T.BoxGeometry(0.40, 0.30, 0.40), seatMat)
        base.position.set(sx, floorY + 0.28, sd * (W * 0.5 - 0.44)); grp.add(base)
        const back = new T.Mesh(new T.BoxGeometry(0.09, 0.52, 0.38), seatMat)
        back.position.set(sx - 0.15, floorY + 0.60, sd * (W * 0.5 - 0.44)); grp.add(back)
      }
    }
    for (let sx = x0 + 1.1; sx < x1 - 1.0; sx += 1.80) {
      for (const sd of [-0.36, 0.36]) {
        const vp = new T.Mesh(new T.CylinderGeometry(0.022, 0.022, 1.98, 6), poleMat)
        vp.position.set(sx, floorY + 1.02, sd); grp.add(vp)
      }
    }
    for (const sd of [-0.36, 0.36]) {
      const hp = new T.Mesh(new T.CylinderGeometry(0.022, 0.022, Math.max(0.5, len - 1.5), 6), poleMat)
      hp.rotation.z = PI / 2; hp.position.set(cx, 2.34, sd); grp.add(hp)
    }
    if (x1 > 2.8) {
      const dash = new T.Mesh(new T.BoxGeometry(0.68, 0.78, W - 0.54), dashMat)
      dash.position.set(x1 - 0.48, floorY + 0.44, 0); grp.add(dash)
      const wheel = new T.Mesh(new T.TorusGeometry(0.22, 0.026, 8, 16), dashMat)
      wheel.position.set(x1 - 0.88, floorY + 0.92, -0.64); wheel.rotation.y = PI / 2; wheel.rotation.x = 0.35; grp.add(wheel)
    }
  }

  // Build ZERO-Z-FIGHTING Modern Photo 9 Bus / Trolleybus / Tram Section with Recessed Wheel Wells
  function buildVehicleSection(T, opts) {
    const { L, W, lowerMat, upperMat, blackMat, glassMat, roofMat, darkWellMat, seatCol, isFront, isRear, type, route, localAxles = [] } = opts
    const sec = new T.Group()
    const halfL = L * 0.5, halfW = W * 0.5
    const sortedAx = [...localAxles].sort((a, b) => a - b)
    const wheelHalf = type === 'tram' ? 0.52 : 0.62
    const archTop = type === 'tram' ? 0.84 : 1.04
    const skirtBot = 0.36, skirtTop = 1.24

    // Inner recessed chassis core (narrower than wheel track -> zero tire clipping!)
    const core = new T.Mesh(new T.BoxGeometry(L - 0.16, skirtTop - skirtBot, W - 0.86), darkWellMat)
    core.position.set(0, (skirtBot + skirtTop) * 0.5, 0); sec.add(core)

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
          const panel = new T.Mesh(new T.BoxGeometry(sl, skirtTop - skirtBot, wallThick), lowerMat)
          panel.position.set(sc, (skirtBot + skirtTop) * 0.5, sideZ); sec.add(panel)
        } else {
          const browH = skirtTop - archTop
          if (browH > 0.04) {
            const brow = new T.Mesh(new T.BoxGeometry(sl, browH, wallThick), lowerMat)
            brow.position.set(sc, archTop + browH * 0.5, sideZ); sec.add(brow)
          }
          const flare = new T.Mesh(new T.BoxGeometry(sl + 0.04, 0.055, 0.035), blackMat)
          flare.position.set(sc, archTop + 0.02, sd * (halfW + 0.015)); sec.add(flare)
        }
      }
    }

    // Two-tone White+Turquoise separator line on МАЗ-303Т20 trolleybus (Photo 9!)
    const whiteMat = new T.MeshStandardMaterial({ color: 0xf2f6fa, roughness: 0.30, metalness: 0.10 })
    const upper = new T.Mesh(new T.BoxGeometry(L - 0.04, 0.34, W - 0.04), upperMat)
    upper.position.set(0, 2.75, 0); sec.add(upper)
    const roof = new T.Mesh(new T.BoxGeometry(L - 0.20, 0.12, W - 0.22), roofMat)
    roof.position.set(0, 2.98, 0); sec.add(roof)

    const accessMat = new T.MeshBasicMaterial({ map: makeAccessDecalTex(T), polygonOffset: true, polygonOffsetFactor: -2 })
    for (const sd of [-1, 1]) {
      const topTrim = new T.Mesh(new T.BoxGeometry(L - 0.02, 0.10, 0.08), blackMat)
      topTrim.position.set(0, 2.53, sd * (halfW - 0.02)); sec.add(topTrim)
      const botTrim = new T.Mesh(new T.BoxGeometry(L - 0.02, 0.09, 0.08), type === 'bkm433' ? whiteMat : blackMat)
      botTrim.position.set(0, 1.285, sd * (halfW - 0.02)); sec.add(botTrim)

      const gl = new T.Mesh(new T.PlaneGeometry(L - 0.22, 1.15), glassMat)
      gl.position.set(0, 1.91, sd * (halfW - 0.065))
      if (sd < 0) gl.rotation.y = PI
      gl.renderOrder = 4; sec.add(gl)

      const step = 1.68
      for (let px = -halfL + 0.85; px <= halfL - 0.70; px += step) {
        const p = new T.Mesh(new T.BoxGeometry(0.085, 1.16, 0.045), blackMat)
        p.position.set(px, 1.91, sd * (halfW - 0.02)); sec.add(p)
      }
      // Blue wheelchair/stroller accessibility decals on passenger doors (Photo 9!)
      if (sd > 0 && L >= 5.5) {
        const d1 = new T.Mesh(new T.PlaneGeometry(0.24, 0.24), accessMat)
        d1.position.set(0.2, 0.92, halfW + 0.018); sec.add(d1)
      }
    }

    addInterior(T, sec, -halfL + 0.18, halfL - 0.18, W, 0.44, seatCol)

    // Modern Sculpted Photo 9 Front Mask (Black wrap-around fascia, angled LED DRL headlights, МАЗ/БКМ badge, amber LED matrix!)
    if (isFront) {
      const fx = halfL
      const maskMat = blackMat
      const bumper = new T.Mesh(new T.BoxGeometry(0.18, 0.86, W - 0.04), maskMat)
      bumper.position.set(fx + 0.03, 0.82, 0); sec.add(bumper)
      // Painted lower corner cheeks matching Photo 9 МАЗ-303 & БКМ Т856!
      for (const sd of [-1, 1]) {
        const cheek = new T.Mesh(new T.BoxGeometry(0.14, 0.46, 0.44), lowerMat)
        cheek.position.set(fx + 0.06, 0.62, sd * (halfW - 0.24)); sec.add(cheek)
      }
      // Sloped panoramic front windshield
      const ws = new T.Mesh(new T.PlaneGeometry(W - 0.24, 1.34), glassMat)
      ws.position.set(fx + 0.04, 1.92, 0); ws.rotation.y = PI / 2; ws.renderOrder = 4; sec.add(ws)
      for (const sd of [-1, 1]) {
        const ap = new T.Mesh(new T.BoxGeometry(0.18, 1.44, 0.14), blackMat)
        ap.position.set(fx + 0.02, 1.94, sd * (halfW - 0.08)); sec.add(ap)
        const stalk = new T.Mesh(new T.BoxGeometry(0.42, 0.05, 0.05), blackMat)
        stalk.position.set(fx + 0.22, 2.36, sd * (halfW + 0.10)); sec.add(stalk)
        const mir = new T.Mesh(new T.BoxGeometry(0.10, 0.42, 0.15), blackMat)
        mir.position.set(fx + 0.40, 2.13, sd * (halfW + 0.20)); sec.add(mir)
      }
      // Crisp angled white LED DRL light bars (Photo 9 signature!)
      const hlMat = new T.MeshBasicMaterial({ color: 0xf4fbff })
      for (const sd of [-1, 1]) {
        const drl = new T.Mesh(new T.BoxGeometry(0.05, 0.09, 0.36), hlMat)
        drl.position.set(fx + 0.13, 0.78, sd * 0.88)
        drl.rotation.x = sd * 0.22
        sec.add(drl)
        const fog = new T.Mesh(new T.SphereGeometry(0.045, 8, 8), hlMat)
        fog.position.set(fx + 0.13, 0.54, sd * 0.96); sec.add(fog)
      }
      // Silver МАЗ / БКМ badge right in center of black front fascia!
      const brandTxt = type === 'tram' ? 'БКМ' : 'МАЗ'
      const bMesh = new T.Mesh(new T.PlaneGeometry(0.56, 0.18), new T.MeshBasicMaterial({
        map: makeBadgeTex(T, brandTxt, '#eef4fa'), transparent: true, polygonOffset: true, polygonOffsetFactor: -3,
      }))
      bMesh.position.set(fx + 0.135, 0.82, 0); bMesh.rotation.y = PI / 2; sec.add(bMesh)

      const ledMat = new T.MeshBasicMaterial({ map: makeLedTexture(T, route.num, route.title, brandTxt) })
      const fLed = new T.Mesh(new T.PlaneGeometry(1.92, 0.30), ledMat)
      fLed.position.set(fx + 0.05, 2.75, 0); fLed.rotation.y = PI / 2; sec.add(fLed)
    }

    if (isRear) {
      const rx = -halfL
      const tailMat = new T.MeshBasicMaterial({ color: 0xff2218 })
      const rearPanel = new T.Mesh(new T.BoxGeometry(0.14, 1.10, W - 0.10), lowerMat)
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

  // ===== BUILD PHOTO 9 ARTICULATED HEAVY SEMI-TRUCK («ФУРА»: BLUE МАЗ-5440 REEFER OR CHROME FUEL TANKER!) =====
  function buildSemiTruckMesh(T, isTanker) {
    const group = new T.Group()
    const env = window.__g?.scene?.environment || null
    const W = 2.52

    const cabMat = new T.MeshStandardMaterial({
      color: isTanker ? 0x3b424c : 0x1e4a96,
      roughness: 0.24, metalness: isTanker ? 0.52 : 0.38, envMap: env, envMapIntensity: 1.25,
    })
    const darkMat = new T.MeshStandardMaterial({ color: 0x161920, roughness: 0.55, metalness: 0.28 })
    const aluMat = new T.MeshStandardMaterial({ color: 0xd0d8e2, roughness: 0.22, metalness: 0.85, envMap: env })
    const chromeMat = new T.MeshStandardMaterial({ color: 0xeef5fc, roughness: 0.08, metalness: 0.96, envMap: env, envMapIntensity: 1.9 })
    const glassMat = new T.MeshStandardMaterial({ color: 0x121e2c, roughness: 0.06, metalness: 0.45, envMap: env })
    const hlMat = new T.MeshBasicMaterial({ color: 0xf4fbff })
    const tailMat = new T.MeshBasicMaterial({ color: 0xff2218 })
    const amberMat = new T.MeshBasicMaterial({ color: 0xff9c14 })
    const orangeBandMat = new T.MeshStandardMaterial({ color: 0xf26414, roughness: 0.28, metalness: 0.25 })

    const wheels = []
    const wR = 0.52
    const wGeo = new T.CylinderGeometry(wR, wR, 0.32, 18); wGeo.rotateX(PI / 2)
    const rGeo = new T.CylinderGeometry(0.29, 0.29, 0.34, 14); rGeo.rotateX(PI / 2)
    const wMat = new T.MeshStandardMaterial({ color: 0x14171c, roughness: 0.88 })
    const addAxle = (parent, ax, halfTrack = 1.06) => {
      for (const sd of [-1, 1]) {
        const wg = new T.Group()
        wg.add(new T.Mesh(wGeo, wMat), new T.Mesh(rGeo, aluMat))
        wg.position.set(ax, wR, sd * halfTrack)
        parent.add(wg); wheels.push(wg)
      }
    }

    // 1. TRACTOR UNIT (Front cab + sleeper + aero roof fairing + chassis frame + fuel tanks!)
    const cab = new T.Group()
    // Chassis frame rails
    const frame = new T.Mesh(new T.BoxGeometry(6.2, 0.28, 1.04), darkMat)
    frame.position.set(1.2, 0.82, 0); cab.add(frame)
    // Fifth-wheel coupling plate at x = -0.85
    const fifth = new T.Mesh(new T.CylinderGeometry(0.42, 0.44, 0.14, 14), darkMat)
    fifth.position.set(-0.85, 1.02, 0); cab.add(fifth)

    // Main high-roof sleeper cab (x = 1.2..4.1)
    const cabBody = new T.Mesh(new T.BoxGeometry(2.70, 2.38, W - 0.08), cabMat)
    cabBody.position.set(2.65, 2.12, 0); cab.add(cabBody)
    // Aerodynamic roof spoiler / wind deflector
    const roofCap = new T.Mesh(new T.BoxGeometry(2.45, 0.44, W - 0.24), cabMat)
    roofCap.position.set(2.50, 3.48, 0); roofCap.rotation.z = -0.10; cab.add(roofCap)
    // Front black stepped grille + headlights + bumper
    const bumper = new T.Mesh(new T.BoxGeometry(0.30, 0.62, W), cabMat)
    bumper.position.set(3.98, 0.78, 0); cab.add(bumper)
    const grille = new T.Mesh(new T.BoxGeometry(0.14, 1.18, W - 0.56), darkMat)
    grille.position.set(3.98, 1.66, 0); cab.add(grille)
    for (let gi = 0; gi < 5; gi++) {
      const slat = new T.Mesh(new T.BoxGeometry(0.06, 0.045, W - 0.74 - gi * 0.08), isTanker ? chromeMat : aluMat)
      slat.position.set(4.06, 1.28 + gi * 0.20, 0); cab.add(slat)
    }
    const badge = new T.Mesh(new T.PlaneGeometry(0.68, 0.22), new T.MeshBasicMaterial({
      map: makeBadgeTex(T, isTanker ? 'V' : 'МАЗ', '#eef5fc'), transparent: true, polygonOffset: true, polygonOffsetFactor: -3,
    }))
    badge.position.set(4.08, 2.02, 0); badge.rotation.y = PI / 2; cab.add(badge)

    // Panoramic windshield + sun visor + side windows + mirrors
    const ws = new T.Mesh(new T.BoxGeometry(0.10, 0.92, W - 0.26), glassMat)
    ws.position.set(3.98, 2.74, 0); cab.add(ws)
    const visor = new T.Mesh(new T.BoxGeometry(0.34, 0.16, W - 0.14), darkMat)
    visor.position.set(4.08, 3.24, 0); visor.rotation.z = -0.22; cab.add(visor)
    for (const sd of [-1, 1]) {
      const sw = new T.Mesh(new T.BoxGeometry(1.15, 0.86, 0.06), glassMat)
      sw.position.set(3.18, 2.72, sd * (W * 0.5 - 0.03)); cab.add(sw)
      const mir = new T.Mesh(new T.BoxGeometry(0.12, 0.58, 0.16), darkMat)
      mir.position.set(3.86, 2.52, sd * (W * 0.5 + 0.22)); cab.add(mir)
      const hl = new T.Mesh(new T.BoxGeometry(0.08, 0.20, 0.42), hlMat)
      hl.position.set(4.12, 0.84, sd * 0.92); cab.add(hl)
      // Cylindrical aluminum fuel tank between tractor axles!
      const tank = new T.Mesh(new T.CylinderGeometry(0.30, 0.30, 1.48, 14), aluMat)
      tank.rotation.z = PI / 2; tank.position.set(0.75, 0.72, sd * 0.96); cab.add(tank)
    }
    addAxle(cab, 2.85, 1.08)
    addAxle(cab, -0.75, 1.08)
    group.add(cab)

    // 2. HINGED SEMI-TRAILER PIVOTING CLEANLY AT FIFTH-WHEEL KINGPIN (x = -0.85)!
    const rearPivot = new T.Group()
    rearPivot.position.set(-0.85, 0, 0)
    group.add(rearPivot)

    // Trailer chassis beam + side under-run guards + TRIPLE REAR AXLES (Photo 9!)
    const tFrame = new T.Mesh(new T.BoxGeometry(11.6, 0.26, 1.24), darkMat)
    tFrame.position.set(-4.8, 1.08, 0); rearPivot.add(tFrame)
    for (const sd of [-1, 1]) {
      const guard = new T.Mesh(new T.BoxGeometry(5.2, 0.32, 0.05), aluMat)
      guard.position.set(-3.4, 0.76, sd * 1.12); rearPivot.add(guard)
    }
    addAxle(rearPivot, -6.9, 1.08)
    addAxle(rearPivot, -8.1, 1.08)
    addAxle(rearPivot, -9.3, 1.08)

    if (isTanker) {
      // PHOTO 9 BOTTOM-RIGHT: GLEAMING MIRROR-CHROME CYLINDRICAL FUEL TANKER + SAFETY-ORANGE STRIPE + CATWALK + REAR LADDER!
      const tLen = 11.4, tRad = 1.14, tY = 2.42, tCx = -4.8
      const cyl = new T.Mesh(new T.CylinderGeometry(tRad, tRad, tLen, 26), chromeMat)
      cyl.rotation.z = PI / 2; cyl.position.set(tCx, tY, 0); rearPivot.add(cyl)
      // Safety-orange horizontal hazard band along tank sides!
      const band = new T.Mesh(new T.CylinderGeometry(tRad + 0.015, tRad + 0.015, tLen - 0.16, 26, 1, true, 0, PI * 2), orangeBandMat)
      band.rotation.z = PI / 2; band.position.set(tCx, tY, 0); band.scale.set(0.24, 1, 1.005); rearPivot.add(band)
      // Rounded stainless front & rear tank end-domes
      for (const ex of [tCx + tLen * 0.5, tCx - tLen * 0.5]) {
        const dome = new T.Mesh(new T.SphereGeometry(tRad, 22, 14), chromeMat)
        dome.scale.set(0.32, 1, 1); dome.position.set(ex, tY, 0); rearPivot.add(dome)
      }
      // Top aluminum catwalk + twin safety handrails + 4 manhole domes
      const walk = new T.Mesh(new T.BoxGeometry(tLen - 0.8, 0.06, 0.72), aluMat)
      walk.position.set(tCx, tY + tRad + 0.08, 0); rearPivot.add(walk)
      for (const sd of [-0.40, 0.40]) {
        const rail = new T.Mesh(new T.CylinderGeometry(0.022, 0.022, tLen - 0.8, 8), chromeMat)
        rail.rotation.z = PI / 2; rail.position.set(tCx, tY + tRad + 0.36, sd); rearPivot.add(rail)
      }
      // Chrome rear access ladder
      for (const sd of [-0.22, 0.22]) {
        const lPole = new T.Mesh(new T.CylinderGeometry(0.022, 0.022, 2.35, 8), chromeMat)
        lPole.position.set(tCx - tLen * 0.5 - 0.34, 2.45, sd); rearPivot.add(lPole)
      }
      for (let ry = 1.45; ry <= 3.55; ry += 0.32) {
        const rung = new T.Mesh(new T.BoxGeometry(0.03, 0.03, 0.46), chromeMat)
        rung.position.set(tCx - tLen * 0.5 - 0.34, ry, 0); rearPivot.add(rung)
      }
    } else {
      // PHOTO 9 BOTTOM-LEFT: WHITE REFRIGERATED SEMI-TRAILER WITH DIAGONAL BLUE STRIPES!
      const reeferTex = makeReeferSideTex(T)
      const sideMat = new T.MeshStandardMaterial({ map: reeferTex, roughness: 0.34, metalness: 0.14 })
      const whiteMat = new T.MeshStandardMaterial({ color: 0xeaf0f6, roughness: 0.36, metalness: 0.12 })
      const mats = [whiteMat, whiteMat, whiteMat, darkMat, sideMat, sideMat]
      const box = new T.Mesh(new T.BoxGeometry(12.2, 2.66, W), mats)
      box.position.set(-4.9, 2.55, 0); rearPivot.add(box)
      // Front Thermo-King refrigeration unit above fifth wheel
      const fridge = new T.Mesh(new T.BoxGeometry(0.42, 1.15, 1.64), whiteMat)
      fridge.position.set(1.32, 3.16, 0); rearPivot.add(fridge)
      const fGrille = new T.Mesh(new T.BoxGeometry(0.08, 0.72, 1.24), darkMat)
      fGrille.position.set(1.54, 3.16, 0); rearPivot.add(fGrille)
    }

    // Rear bumper & crisp red taillights + amber side markers
    const rBump = new T.Mesh(new T.BoxGeometry(0.18, 0.24, W - 0.10), aluMat)
    rBump.position.set(-10.85, 0.68, 0); rearPivot.add(rBump)
    for (const sd of [-1, 1]) {
      const tl = new T.Mesh(new T.BoxGeometry(0.08, 0.18, 0.44), tailMat)
      tl.position.set(-10.94, 0.72, sd * 0.92); rearPivot.add(tl)
      for (let mx = -1.5; mx >= -9.5; mx -= 2.6) {
        const mk = new T.Mesh(new T.BoxGeometry(0.12, 0.06, 0.04), amberMat)
        mk.position.set(mx, 1.16, sd * (W * 0.5 + 0.01)); rearPivot.add(mk)
      }
    }

    group.traverse((o) => { if (o.isMesh) { o.layers.enable(1); o.frustumCulled = false } })
    return { group, wheels, blinkers: [], rearPivot, isSemi: true }
  }

  function buildTransitMesh(T, route) {
    if (route.type === 'semi_reefer' || route.type === 'semi_tanker') {
      return buildSemiTruckMesh(T, route.type === 'semi_tanker')
    }
    if (route.type === 'marshrutka') {
      return buildMarshrutkaMesh(T, route)
    }
    if (route.type === 'coach') {
      return buildCoachMesh(T, route.carrier || 'ecolines')
    }

    const group = new T.Group()
    const isTrolley = route.type === 'bkm433'
    const isTram = route.type === 'tram'
    const isArticBus = route.type === 'e433'
    const W = isTram ? 2.48 : 2.55

    // Photo 9 Exact Minsk Livery Palette!
    const lowerHex = isTram ? 0xd81c24 : isTrolley ? 0x18a89d : 0xf4c414
    const upperHex = isTram ? 0xd81c24 : isTrolley ? 0xf2f6fa : 0xf4c414
    const lowerMat = new T.MeshStandardMaterial({ color: lowerHex, roughness: 0.26, metalness: 0.16 })
    const upperMat = new T.MeshStandardMaterial({ color: upperHex, roughness: 0.26, metalness: 0.14 })
    const blackMat = new T.MeshStandardMaterial({ color: 0x14181e, roughness: 0.30, metalness: 0.24 })
    const darkWellMat = new T.MeshStandardMaterial({ color: 0x101318, roughness: 0.92, metalness: 0.05 })
    const roofMat = new T.MeshStandardMaterial({ color: isTram ? 0x242830 : isTrolley ? 0xe8eff5 : 0xf2c818, roughness: 0.42 })
    const redPantoMat = new T.MeshStandardMaterial({ color: 0xd81c24, roughness: 0.32, metalness: 0.45 })
    const glassMat = new T.MeshStandardMaterial({
      color: 0x1a2c3d, roughness: 0.08, metalness: 0.32,
      transparent: true, opacity: 0.34, depthWrite: false, side: T.FrontSide,
    })
    const seatCol = isTram ? 0x5c2028 : isTrolley ? 0x1d5866 : 0x224c82

    const wheels = [], blinkers = []
    const wR = isTram ? 0.36 : 0.47
    const wGeo = new T.CylinderGeometry(wR, wR, 0.28, 16); wGeo.rotateX(PI / 2)
    const rGeo = new T.CylinderGeometry(isTram ? 0.20 : 0.28, isTram ? 0.20 : 0.28, 0.30, 12); rGeo.rotateX(PI / 2)
    const wMat = new T.MeshStandardMaterial({ color: 0x15181c, roughness: 0.88 })
    const rMat = new T.MeshStandardMaterial({ color: 0xcfd6de, metalness: 0.84, roughness: 0.20 })
    const addAxleTo = (parent, ax) => {
      for (const sd of [-1, 1]) {
        const wg = new T.Group()
        wg.add(new T.Mesh(wGeo, wMat), new T.Mesh(rGeo, rMat))
        wg.position.set(ax, wR, sd * (W * 0.5 - 0.19))
        parent.add(wg); wheels.push(wg)
      }
    }

    const addBellows = (parent, W0) => {
      const bellow = new T.Mesh(new T.BoxGeometry(1.18, 2.48, W0 - 0.22), new T.MeshStandardMaterial({ color: 0x20242c, roughness: 0.90 }))
      bellow.position.set(0, 1.66, 0); parent.add(bellow)
      for (let rx = -0.46; rx <= 0.46; rx += 0.23) {
        const rib = new T.Mesh(new T.BoxGeometry(0.055, 2.54, W0 - 0.14), blackMat)
        rib.position.set(rx, 1.66, 0); parent.add(rib)
      }
    }

    let rearPivot = null, midPivot = null
    if (isTram) {
      // PHOTO 9 CENTER: RED & BLACK 3-SECTION ARTICULATED БКМ Т856 «МЕТЕЛИЦА» TRAM!
      const frontSec = buildVehicleSection(T, {
        L: 7.4, W, lowerMat, upperMat, blackMat, glassMat, roofMat, darkWellMat, seatCol,
        isFront: true, isRear: false, type: 'tram', route, localAxles: [1.6, -1.6],
      })
      frontSec.position.x = 4.2; group.add(frontSec)
      addAxleTo(frontSec, 1.6); addAxleTo(frontSec, -1.6)

      midPivot = new T.Group(); midPivot.position.set(0.1, 0, 0); group.add(midPivot)
      addBellows(midPivot, W)
      const midSec = buildVehicleSection(T, {
        L: 5.6, W, lowerMat, upperMat, blackMat, glassMat, roofMat, darkWellMat, seatCol,
        isFront: false, isRear: false, type: 'tram', route, localAxles: [0.0],
      })
      midSec.position.x = -3.2; midPivot.add(midSec)
      addAxleTo(midSec, 0.0)

      rearPivot = new T.Group(); rearPivot.position.set(-6.4, 0, 0); midPivot.add(rearPivot)
      addBellows(rearPivot, W)
      const rearSec = buildVehicleSection(T, {
        L: 6.6, W, lowerMat, upperMat, blackMat, glassMat, roofMat, darkWellMat, seatCol,
        isFront: false, isRear: true, type: 'tram', route, localAxles: [1.2, -1.4],
      })
      rearSec.position.x = -3.7; rearPivot.add(rearSec)
      addAxleTo(rearSec, 1.2); addAxleTo(rearSec, -1.4)

      // Signature Crimson-Red Diamond Roof Pantograph (Photo 9!)
      const pBase = new T.Mesh(new T.BoxGeometry(1.1, 0.14, 0.9), blackMat); pBase.position.set(4.8, 3.11, 0); group.add(pBase)
      const arm1 = new T.Mesh(new T.BoxGeometry(0.08, 1.72, 0.08), redPantoMat); arm1.position.set(4.4, 3.88, 0); arm1.rotation.z = -0.52; group.add(arm1)
      const arm2 = new T.Mesh(new T.BoxGeometry(0.08, 1.72, 0.08), redPantoMat); arm2.position.set(5.2, 3.88, 0); arm2.rotation.z = 0.52; group.add(arm2)
      const bar = new T.Mesh(new T.BoxGeometry(0.12, 0.08, 1.45), blackMat); bar.position.set(4.8, 4.60, 0); group.add(bar)
    } else if (isArticBus) {
      const frontSec = buildVehicleSection(T, {
        L: 9.2, W, lowerMat, upperMat, blackMat, glassMat, roofMat, darkWellMat, seatCol,
        isFront: true, isRear: false, type: route.type, route, localAxles: [2.0, -3.4],
      })
      frontSec.position.x = 3.2; group.add(frontSec)
      addAxleTo(frontSec, 2.0); addAxleTo(frontSec, -3.4)
      rearPivot = new T.Group(); rearPivot.position.set(-2.05, 0, 0); group.add(rearPivot)
      addBellows(rearPivot, W)
      const rearSec = buildVehicleSection(T, {
        L: 6.4, W, lowerMat, upperMat, blackMat, glassMat, roofMat, darkWellMat, seatCol,
        isFront: false, isRear: true, type: route.type, route, localAxles: [-0.55],
      })
      rearSec.position.x = -3.85; rearPivot.add(rearSec)
      addAxleTo(rearSec, -0.55)
    } else {
      // PHOTO 9 TOP-LEFT (Yellow МАЗ-303) & TOP-RIGHT (White & Turquoise МАЗ-303Т20 Trolleybus)
      const body = buildVehicleSection(T, {
        L: 12.0, W, lowerMat, upperMat, blackMat, glassMat, roofMat, darkWellMat, seatCol,
        isFront: true, isRear: true, type: route.type, route, localAxles: [3.2, -2.9],
      })
      group.add(body)
      addAxleTo(body, 3.2); addAxleTo(body, -2.9)
    }

    // Roof HVAC pods + Trolleybus Twin Collector Booms
    const hvac = new T.Mesh(new T.BoxGeometry(3.2, 0.28, 1.54), roofMat)
    hvac.position.set(isTram ? -2.8 : isArticBus ? 3.8 : 1.0, 3.18, 0); group.add(hvac)
    if (isTrolley) {
      const pod2 = new T.Mesh(new T.BoxGeometry(2.4, 0.26, 1.48), roofMat)
      pod2.position.set(-2.6, 3.17, 0); group.add(pod2)
      const poleMat = new T.MeshStandardMaterial({ color: 0xc2ccd4, metalness: 0.72, roughness: 0.3 })
      for (const s of [-0.34, 0.34]) {
        const base = new T.Mesh(new T.CylinderGeometry(0.11, 0.14, 0.24, 8), blackMat)
        base.position.set(0.8, 3.16, s); group.add(base)
        const pole = new T.Mesh(new T.CylinderGeometry(0.025, 0.036, 5.4, 6), poleMat)
        pole.position.set(-1.5, 4.48, s); pole.rotation.z = 1.08; group.add(pole)
      }
    }

    const amberMat = new T.MeshBasicMaterial({ color: 0xffa614 })
    const bFront = new T.Mesh(new T.BoxGeometry(0.12, 0.15, 0.14), amberMat)
    bFront.position.set(isTram ? 7.6 : isArticBus ? 7.6 : 5.8, 0.68, W * 0.5 + 0.04); bFront.visible = false
    group.add(bFront); blinkers.push(bFront)

    group.traverse((o) => { if (o.isMesh) { o.layers.enable(1); o.frustumCulled = false } })
    return { group, wheels, blinkers, glassMat, rearPivot, midPivot }
  }
  Street.buildTransitMesh = buildTransitMesh

  let fleet = [], m1Trucks = [], transitGroup = null, m1Group = null, initialized = false

  function preprocessRoute(pts, stops, oneWay) {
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
          stopDists.push(sd); nodes[bi].stop = true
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

  function sampleSmooth(route, dist) {
    const tot = route._total
    const d = ((dist % tot) + tot) % tot
    // Tight tangent window (±2.2m) on exact OSM centerline pMid -> ZERO corner-cutting across curbs or buildings!
    const dBack = route._oneWay ? Math.max(0, d - 2.2) : d - 2.2
    const dFwd = route._oneWay ? Math.min(tot - 0.1, d + 2.5) : d + 2.5
    const pMid = samplePoint(route, d)
    const pBack = samplePoint(route, dBack)
    const pFwd = samplePoint(route, dFwd)
    const ang = Math.atan2(pFwd[1] - pBack[1], pFwd[0] - pBack[0])
    // Trams ride strictly on exact OSM rail centerline (0 offset); buses/trolleybuses/trucks snap dynamically in updateTransit!
    const off = route.type === 'tram' ? 0 : 1.1
    const rx = -Math.sin(ang) * off, rz = Math.cos(ang) * off
    return { x: pMid[0] + rx, z: pMid[1] + rz, cx: pMid[0], cz: pMid[1], a: ang, d }
  }

  // Dynamically project every bus, trolleybus & semi-truck strictly onto the nearest loaded OSM asphalt road lane
  // so NO transit vehicle can EVER touch sidewalks, grass, or buildings!
  function snapTransitToRoad(C, lx, lz, ang, isSemi) {
    if (!C?.nearRoad || !C?.edges?.length) return { x: lx, z: lz, a: ang, ok: true }
    const nr = C.nearRoad(lx, lz, 24, 5)
    if (!nr) return { x: lx, z: lz, a: ang, ok: false }
    const e = C.edges[nr.e]
    if (!e || e[0] > 5) return { x: lx, z: lz, a: ang, ok: false }
    const x0 = C.X[nr.a], z0 = C.Z[nr.a]
    const dx = C.X[nr.b] - x0, dz = C.Z[nr.b] - z0
    const L = Math.hypot(dx, dz) || 1
    const t = Math.max(0, Math.min(1, ((lx - x0) * dx + (lz - z0) * dz) / (L * L)))
    const px = x0 + dx * t, pz = z0 + dz * t
    let ux = dx / L, uz = dz / L
    // Orient road tangent to match vehicle's travel direction
    if (ux * Math.cos(ang) + uz * Math.sin(ang) < 0) { ux = -ux; uz = -uz }
    const hw = e[1] / 20
    const oneway = !!(e[3] & 1)
    const halfVeh = isSemi ? 1.42 : 1.38
    const desiredOff = oneway ? 0 : Math.min(1.85, Math.max(0, hw * 0.5))
    const clampedOff = Math.max(0, Math.min(desiredOff, Math.max(0, hw - halfVeh)))
    let sx = px - uz * clampedOff
    let sz = pz + ux * clampedOff
    // Final building safety net: if shifted right-lane touches a tight corner building, use road centerline!
    if (C.blAt && C.blAt(sx, sz, 1.15) >= 0) {
      sx = px; sz = pz
    }
    const ok = (!C.blAt || C.blAt(sx, sz, 0.9) < 0) && (!C.roadDist || C.roadDist(sx, sz) <= 0.8)
    return { x: sx, z: sz, a: Math.atan2(uz, ux), ok }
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

    // 1. Minsk Buses (Yellow МАЗ-303), Trolleybuses (White/Turquoise МАЗ-303Т20) & 3-Section Red/Black БКМ Trams!
    const srcRoutes = (Street.transitRoutes && Street.transitRoutes.length) ? Street.transitRoutes : null
    if (srcRoutes) {
      let idx = 0
      for (const sr of srcRoutes) {
        if (!sr.pts || sr.pts.length < 10) continue
        const type = sr.mode === 'tram' ? 'tram' : sr.mode === 'trolleybus' ? 'bkm433' : (sr.vtype === 'e433' ? 'e433' : 'maz303')
        const pre = preprocessRoute(sr.pts, sr.stops, true)
        if (!pre) continue
        const routeObj = {
          num: sr.num, type, title: sr.title || '', id: sr.id, sched: sr.sched,
          _nodes: pre.nodes, _segLens: pre.segLens, _cumDist: pre.cumDist, _stopDists: pre.stopDists, _total: pre.total, _oneWay: true,
        }
        const peakMin = sr.sched?.peak || 12
        const cnt = type === 'tram' ? (pre.total > 7500 ? 2 : 1) : Math.max(1, Math.min(2, Math.round(18 / peakMin)))
        const baseOff = ((idx++ * 0.381966) % 1) * routeObj._total
        for (let k = 0; k < cnt; k++) {
          const vis = buildTransitMesh(T, routeObj)
          transitGroup.add(vis.group)
          const initD = (baseOff + (routeObj._total * k) / cnt) % routeObj._total
          const sm = sampleSmooth(routeObj, initD)
          fleet.push({
            route: routeObj, vis, dist: initD, speed: type === 'tram' ? 10.4 : 11.4,
            stopTimer: 0, stopCooldown: 0, waitTimer: 0,
            x: sm.x, y: 0, z: sm.z, a: sm.a, pitch: 0, hinge: 0, hinge2: 0, initPos: false,
          })
        }
      }
    } else {
      for (const route of FALLBACK_ROUTES) {
        const fwd = route.pts.map(([lat, lon]) => gps(lat, lon))
        const allPts = [...fwd, ...[...fwd].reverse().slice(1, -1)]
        const pre = preprocessRoute(allPts, fwd, false)
        if (!pre) continue
        Object.assign(route, { _nodes: pre.nodes, _segLens: pre.segLens, _cumDist: pre.cumDist, _stopDists: pre.stopDists, _total: pre.total, _oneWay: false })
        for (let k = 0; k < route.count; k++) {
          const vis = buildTransitMesh(T, route)
          transitGroup.add(vis.group)
          const initD = (route._total * k) / route.count
          const sm = sampleSmooth(route, initD)
          fleet.push({
            route, vis, dist: initD, speed: 10.8, stopTimer: 0, stopCooldown: 0, waitTimer: 0,
            x: sm.x, y: 0, z: sm.z, a: sm.a, pitch: 0, hinge: 0, hinge2: 0, initPos: false,
          })
        }
      }
    }

    // 1b. Extra Exact OSM-Stitched Minsk Tram Lines (#5, #7, #9, #11) + 6 City Marshrutkas + 6 International Coaches!
    if (srcRoutes) {
      const byId = new Map(srcRoutes.map((r) => [r.id, r]))
      const t1 = byId.get('tram:1:A')?.pts || []
      const t3 = byId.get('tram:3:A')?.pts || []
      const t6 = byId.get('tram:6:A')?.pts || []
      const extras = []
      if (t1.length > 198 && t3.length > 284 && t6.length > 199) {
        extras.push({ id: 'tram:5:A', mode: 'tram', num: '5', vtype: 'tram', title: 'ДС Зелёный Луг — Дворец детей и молодёжи', pts: [...t1.slice(0, 171), ...t3.slice(284)] })
        extras.push({ id: 'tram:7:A', mode: 'tram', num: '7', vtype: 'tram', title: 'ДС Серебрянка — пл. Мясникова', pts: [...t6.slice(199).reverse(), ...t1.slice(198)] })
        extras.push({ id: 'tram:9:A', mode: 'tram', num: '9', vtype: 'tram', title: 'ДС Серебрянка — Тракторный завод', pts: [...t3.slice(0, 173), ...t3.slice(0, 173).reverse()] })
        extras.push({ id: 'tram:11:A', mode: 'tram', num: '11', vtype: 'tram', title: 'ДС Зелёный Луг — пр. Независимости', pts: [...t1.slice(0, 199), ...t1.slice(0, 199).reverse()] })
      }
      const mkSpecs = [
        ['bus:100:A', '1053', '1053-ТК · Малиновка — Экспобел'],
        ['bus:1:A',   '1056', '1056-ТК · Ждановичи — Чижовка'],
        ['trolleybus:10:A', '1119', '1119-ТК · Степянка — Ждановичи'],
        ['trolleybus:22:A', '1152', '1152-ТК · Лошица — Новая Боровая'],
        ['trolleybus:33:A', '1183', '1183-ТК · Ждановичи — Автозаводская'],
        ['trolleybus:44:A', '1212', '1212-ТК · Сухарево — Чижовка'],
      ]
      for (const [srcId, num, title] of mkSpecs) {
        const sr = byId.get(srcId)
        if (sr?.pts?.length > 15) extras.push({ id: `mk:${num}:A`, mode: 'marshrutka', num, vtype: 'marshrutka', title, pts: sr.pts, stops: sr.stops || [] })
      }
      const coachSpecs = [
        ['bus:1:A',         'FLX', 'flixbus',    'FlixBus · Минск — Варшава — Берлин'],
        ['trolleybus:3:A',  'ECO', 'ecolines',   'Ecolines · Минск — Вильнюс — Рига'],
        ['bus:69:A',        'LUX', 'lux',        'Lux Express · Минск — Вильнюс — Таллин'],
        ['bus:100:B',       'BY',  'minsktrans', 'Минсктранс · Минск — Москва'],
        ['trolleybus:36:A', 'RUS', 'ruexpress',  'РФ-Экспресс · Москва — Минск'],
        ['bus:73:A',        'PL',  'polonus',    'Polonus · Варшава — Минск'],
        ['bus:40:A',        'LT',  'kautra',     'Kautra · Вильнюс — Минск'],
      ]
      for (const [srcId, num, carrier, title] of coachSpecs) {
        const sr = byId.get(srcId)
        if (sr?.pts?.length > 15) extras.push({ id: `coach:${carrier}:A`, mode: 'coach', num, carrier, vtype: 'coach', title, pts: sr.pts, stops: [] })
      }
      let eIdx = 0
      for (const er of extras) {
        if (!srcRoutes.some((r) => r.id === er.id)) srcRoutes.push(er)
        const extraStops = er.stops || (er.mode === 'tram' ? (byId.get('tram:1:A')?.stops || []).concat(byId.get('tram:3:A')?.stops || [], byId.get('tram:6:A')?.stops || []) : [])
        const pre = preprocessRoute(er.pts, extraStops, true)
        if (!pre) continue
        const rObj = {
          num: er.num, type: er.mode, carrier: er.carrier, title: er.title, id: er.id,
          _nodes: pre.nodes, _segLens: pre.segLens, _cumDist: pre.cumDist, _stopDists: er.mode === 'coach' ? [] : pre.stopDists, _total: pre.total, _oneWay: true,
        }
        const vis = buildTransitMesh(T, rObj)
        transitGroup.add(vis.group)
        const initD = (rObj._total * (((eIdx++ * 0.417) % 0.86) + 0.07)) % rObj._total
        const sm = sampleSmooth(rObj, initD)
        fleet.push({
          route: rObj, vis, dist: initD, speed: er.mode === 'marshrutka' ? 13.8 : er.mode === 'coach' ? 12.6 : 10.6,
          stopTimer: 0, stopCooldown: 6, waitTimer: 0,
          x: sm.x, y: 0, z: sm.z, a: sm.a, pitch: 0, hinge: 0, hinge2: 0, initPos: false,
        })
      }
    }

    // 2. Heavy Articulated Belarusian Semi-Trucks («ФУРЫ») strictly on REAL OSM Minsk arterial avenues!
    if (srcRoutes) {
      const byId = new Map(srcRoutes.map((r) => [r.id, r]))
      let tIdx = 0
      for (const spec of MINSK_TRUCK_ARTERY_IDS) {
        const sr = byId.get(spec.routeId)
        if (!sr || !sr.pts || sr.pts.length < 20) continue
        const pre = preprocessRoute(sr.pts, [], true)
        if (!pre) continue
        const rObj = {
          num: spec.num, type: spec.type, title: spec.title,
          _nodes: pre.nodes, _segLens: pre.segLens, _cumDist: pre.cumDist, _stopDists: [], _total: pre.total, _oneWay: true,
        }
        const vis = buildTransitMesh(T, rObj)
        transitGroup.add(vis.group)
        const initD = (rObj._total * (((tIdx++ * 0.618033) % 0.8) + 0.1)) % rObj._total
        const sm = sampleSmooth(rObj, initD)
        fleet.push({
          route: rObj, vis, dist: initD, speed: 13.5, stopTimer: 0, stopCooldown: 99, waitTimer: 0,
          x: sm.x, y: 0, z: sm.z, a: sm.a, pitch: 0, hinge: 0, hinge2: 0, initPos: false,
        })
      }
    }

    // 3. Dedicated M1 Highway Freight Convoy & International Coaches (Minsk <-> Border <-> Smolensk <-> Moscow!)
    m1Group = new T.Group()
    m1Group.name = 'm1SemiTrucks'
    api.scene.add(m1Group)
    const m1Coaches = ['ecolines', 'flixbus', 'minsktrans', 'ruexpress', 'kautra', 'polonus']
    for (let i = 0; i < 10; i++) {
      const isCoach = i >= 4
      const vis = isCoach ? buildCoachMesh(T, m1Coaches[i - 4]) : buildSemiTruckMesh(T, i % 2 === 1)
      m1Group.add(vis.group)
      const dir = i % 2 === 0 ? 1 : -1
      m1Trucks.push({
        vis, dir, laneZ: dir > 0 ? 4.2 : -4.2,
        speed: (isCoach ? 26.5 : 22.5) + (i % 3) * 1.8,
        offsetX: (i % 4 - 1.5) * 190,
        wx: 240000 + i * 180,
      })
    }

    Street.transitFleet = fleet
  }

  let blinkClock = 0
  Street.updateTransit = (dt) => {
    const api = window.__g
    if (!initialized || !api?.C || !api?.P) return
    const C = api.C, P = api.P
    const ox = C.ox || 0, oz = C.oz || 0
    const playerWX = P.x + ox, playerWZ = P.z + oz
    const inMinsk = Math.abs(ox) < 25000 && Math.abs(oz) < 25000
    const onM1 = playerWX > 224000 && playerWX < 642000 && Street.m1CenterZ

    const cdt = Math.min(0.05, dt || 0.016)
    const night = api.U?.uNight?.value ?? 0
    blinkClock += cdt

    // Update M1 Highway Semi-Trucks («Фуры» streaming smoothly along Minsk <-> Moscow highway!)
    if (m1Group) {
      m1Group.visible = !!onM1
      if (onM1) {
        const initOffsets = [65, 220, -140, 110, 290, -210]
        for (let ti = 0; ti < m1Trucks.length; ti++) {
          const tr = m1Trucks[ti]
          if (Math.abs(tr.wx - playerWX) > 900) {
            tr.wx = playerWX + initOffsets[ti % initOffsets.length]
          }
          tr.wx += tr.dir * tr.speed * cdt
          // Recycle smoothly ahead/behind player so M1 always feels alive with passing Belarusian & Russian freight trucks!
          if (Math.abs(tr.wx - playerWX) > 460) {
            tr.wx = playerWX + (tr.dir > 0 ? -360 : 360) + (Math.random() - 0.5) * 90
          }
          const cz0 = Street.m1CenterZ(tr.wx)
          const cz1 = Street.m1CenterZ(tr.wx + tr.dir * 8)
          const ang = Math.atan2(cz1 - cz0, tr.dir * 8)
          const wz = cz0 + tr.laneZ
          const lx = tr.wx - ox, lz = wz - oz
          const baseY = C.surf ? C.surf(lx, lz) : 0
          const y0 = Street.russiaSurf ? Street.russiaSurf(tr.wx, wz, baseY) : baseY
          tr.vis.group.position.set(lx, y0, lz)
          tr.vis.group.rotation.order = 'YXZ'
          tr.vis.group.rotation.set(0, -ang, 0)
          if (tr.vis.rearPivot) {
            const czB = Street.m1CenterZ(tr.wx - tr.dir * 10)
            const angB = Math.atan2(cz0 - czB, tr.dir * 10)
            tr.vis.rearPivot.rotation.y = Math.max(-0.32, Math.min(0.32, -wrapAngle(angB - ang)))
          }
          const wStep = (tr.speed / 0.52) * cdt
          for (let wi = 0; wi < tr.vis.wheels.length; wi++) tr.vis.wheels[wi].rotation.z -= wStep
          if (night > 0.35 && Math.hypot(lx - P.x, lz - P.z) < 220 && api.li) {
            api.li.head(lx + Math.cos(ang) * 4.5, lz + Math.sin(ang) * 4.5, ang, 30, 0.95)
          }
        }
      }
    }

    if (transitGroup) transitGroup.visible = inMinsk
    if (!inMinsk) return

    for (let i = 0; i < fleet.length; i++) {
      const v = fleet[i]
      const isTram = v.route.type === 'tram'
      const isSemi = v.vis.isSemi
      const isMk = v.route.type === 'marshrutka'
      const isCoach = v.route.type === 'coach'
      const cruise = isSemi ? 14.2 : isMk ? 14.0 : isCoach ? 12.6 : isTram ? 10.6 : v.route.type === 'bkm433' ? 11.2 : 12.2

      const prevDist = v.dist
      const sm = sampleSmooth(v.route, v.dist)
      let lx = sm.x - ox, lz = sm.z - oz, targetAng = sm.a
      const dPlayer = Math.hypot(lx - P.x, lz - P.z)
      let visible = dPlayer < 680

      // Snap ALL rubber-tired transit (buses, trolleybuses, semi-trucks) strictly onto loaded OSM asphalt road lanes!
      if (visible && !isTram) {
        const snapped = snapTransitToRoad(C, sm.cx - ox, sm.cz - oz, sm.a, isSemi)
        lx = snapped.x
        lz = snapped.z
        // Blend tangent smoothly with road segment direction so turns never jerk
        const diffA = wrapAngle(snapped.a - sm.a)
        targetAng = Math.abs(diffA) < 0.7 ? wrapAngle(sm.a + diffA * 0.65) : sm.a
        if (!snapped.ok) visible = false
      } else if (visible && isTram && C.blAt && C.blAt(lx, lz, 0.8) >= 0) {
        visible = false
      }

      if (v.stopCooldown > 0) v.stopCooldown -= cdt
      let targetSpeed = cruise
      if (!isSemi && !isCoach) {
        if (v.stopTimer > 0) {
          v.stopTimer -= cdt; targetSpeed = 0
          if (v.stopTimer <= 0) v.stopCooldown = 12.0
        } else if (v.stopCooldown <= 0 && v.route._stopDists.length) {
          for (let si = 0; si < v.route._stopDists.length; si++) {
            const sd = v.route._stopDists[si]
            const delta = sd - sm.d
            if (delta > 0 && delta < 22) targetSpeed = Math.min(targetSpeed, Math.max(2.2, cruise * (delta / 22)))
            if (Math.abs(delta) < 3.6) {
              v.stopTimer = isTram ? 4.5 : isMk ? 3.2 : 4.2
              targetSpeed = 0
              break
            }
          }
        }
      }

      let blocked = false
      const ca0 = Math.cos(targetAng), sa0 = Math.sin(targetAng)
      if (targetSpeed > 0) {
        for (let j = 0; j < fleet.length; j++) {
          if (i === j) continue
          const o = fleet[j]
          if (!o.initPos || (o.route.type === 'tram') !== isTram) continue
          const dx = o.x - lx, dz = o.z - lz
          if (dx * dx + dz * dz > 1600) continue
          if (ca0 * Math.cos(o.a) + sa0 * Math.sin(o.a) < 0.65) continue
          const fwd = dx * ca0 + dz * sa0
          const lat = Math.abs(-dx * sa0 + dz * ca0)
          if (fwd > 0 && fwd < 36 && lat < 3.3) {
            if (fwd < 22) { if (v.waitTimer < 3.5) { targetSpeed = 0; blocked = true } }
            else targetSpeed = Math.min(targetSpeed, Math.max(2.5, (o.speed || 4) * ((fwd - 18) / 18)))
            break
          }
        }
      }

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

      const rate = targetSpeed < v.speed ? 3.4 : 1.75
      v.speed += (targetSpeed - v.speed) * Math.min(1, cdt * rate)
      if (targetSpeed === 0 && v.speed < 0.12) v.speed = 0
      v.dist += v.speed * cdt
      if (v.dist >= v.route._total) { v.dist %= v.route._total; v.initPos = false }

      v.vis.group.visible = visible
      if (!visible) { v.x = lx; v.z = lz; v.a = targetAng; v.initPos = true; continue }

      const yNow = C.surf(lx, lz)
      const yFront = C.surf(lx + ca0 * 4.5, lz + sa0 * 4.5)
      const yRear = C.surf(lx - ca0 * 4.5, lz - sa0 * 4.5)
      const targetPitch = Math.max(-0.14, Math.min(0.14, Math.atan2(yFront - yRear, 9.0)))

      if (!v.initPos || Math.hypot(lx - v.x, lz - v.z) > 32 || prevDist > v.dist) {
        v.x = lx; v.y = yNow; v.z = lz; v.a = targetAng; v.pitch = targetPitch; v.hinge = 0; v.hinge2 = 0; v.initPos = true
      } else {
        v.x += (lx - v.x) * (1 - Math.exp(-16 * cdt))
        v.z += (lz - v.z) * (1 - Math.exp(-16 * cdt))
        v.y += (yNow - v.y) * (1 - Math.exp(-12 * cdt))
        v.a = wrapAngle(v.a + wrapAngle(targetAng - v.a) * (1 - Math.exp(-9.0 * cdt)))
        v.pitch += (targetPitch - v.pitch) * (1 - Math.exp(-6 * cdt))
      }

      v.vis.group.position.set(v.x, v.y, v.z)
      v.vis.group.rotation.order = 'YXZ'
      v.vis.group.rotation.set(0, -v.a, v.pitch)

      // Smooth Hinged Articulation (3-section БКМ tram uses midPivot + rearPivot; 18m bus & semi-trucks use rearPivot!)
      if (v.vis.midPivot && v.vis.rearPivot) {
        const midSm = sampleSmooth(v.route, Math.max(0, v.dist - 6.8))
        const rearSm = sampleSmooth(v.route, Math.max(0, v.dist - 13.4))
        const t1 = Math.max(-0.42, Math.min(0.42, -wrapAngle(midSm.a - v.a)))
        const t2 = Math.max(-0.42, Math.min(0.42, -wrapAngle(rearSm.a - midSm.a)))
        v.hinge += (t1 - v.hinge) * (1 - Math.exp(-8 * cdt))
        v.hinge2 += (t2 - v.hinge2) * (1 - Math.exp(-8 * cdt))
        v.vis.midPivot.rotation.y = v.hinge
        v.vis.rearPivot.rotation.y = v.hinge2
      } else if (v.vis.rearPivot) {
        const rearSm = sampleSmooth(v.route, Math.max(0, v.dist - (isSemi ? 8.8 : 7.4)))
        const targetHinge = Math.max(-0.48, Math.min(0.48, -wrapAngle(rearSm.a - v.a)))
        v.hinge += (targetHinge - v.hinge) * (1 - Math.exp(-8 * cdt))
        v.vis.rearPivot.rotation.y = v.hinge
      }

      const wRad = isSemi ? 0.52 : isMk ? 0.37 : isCoach ? 0.49 : isTram ? 0.36 : 0.47
      const wStep = (v.speed / wRad) * cdt
      for (let wi = 0; wi < v.vis.wheels.length; wi++) v.vis.wheels[wi].rotation.z -= wStep

      const blinkOn = v.stopTimer > 0 && Math.floor(blinkClock * 2.4) % 2 === 0
      for (let bi = 0; bi < v.vis.blinkers.length; bi++) v.vis.blinkers[bi].visible = blinkOn

      if (night > 0.35 && dPlayer < 170 && api.li) {
        const ca = Math.cos(v.a), sa = Math.sin(v.a)
        api.li.head(v.x + ca * 6.2, v.z + sa * 6.2, v.a, 26, 0.9)
      }
    }

    // Animated Minsk Bus/Trolleybus/Tram Stop Passengers (wait under shelter, walk to door when transit stops, board & alight!)
    updateStopPassengers(api, C, P, ox, oz, cdt)
  }

  let paxGroup = null, paxEntries = [], paxBuiltKey = ''
  const COAT_COLS = [0x1e3a8a, 0x991b1b, 0x166534, 0x3f3f46, 0x9a3412, 0x4c1d95, 0x0f766e, 0x713f12]
  function makePassenger(T, coatHex) {
    const g = new T.Group()
    const legMat = new T.MeshStandardMaterial({ color: 0x1f2937, roughness: 0.85 })
    const coatMat = new T.MeshStandardMaterial({ color: coatHex, roughness: 0.72 })
    const skinMat = new T.MeshStandardMaterial({ color: 0xe6bfa0, roughness: 0.65 })
    const legL = new T.Mesh(new T.BoxGeometry(0.16, 0.76, 0.16), legMat); legL.position.set(-0.09, 0.38, 0); g.add(legL)
    const legR = new T.Mesh(new T.BoxGeometry(0.16, 0.76, 0.16), legMat); legR.position.set(0.09, 0.38, 0); g.add(legR)
    const torso = new T.Mesh(new T.BoxGeometry(0.38, 0.66, 0.24), coatMat); torso.position.set(0, 1.09, 0); g.add(torso)
    const head = new T.Mesh(new T.SphereGeometry(0.13, 8, 8), skinMat); head.position.set(0, 1.56, 0); g.add(head)
    g.userData = { legL, legR }
    return g
  }

  function updateStopPassengers(api, C, P, ox, oz, dt) {
    const stops = Street._minskStopsWorld
    if (!stops?.length || !api.THREE || !api.scene) return
    const pwx = P.x + ox, pwz = P.z + oz
    const key = `${Math.round(pwx / 100)},${Math.round(pwz / 100)},${Math.round(ox / 40)},${Math.round(oz / 40)}`
    if (key !== paxBuiltKey) {
      paxBuiltKey = key
      if (paxGroup) {
        api.scene.remove(paxGroup)
        paxGroup = null
        paxEntries = []
      }
      const T = api.THREE
      const nearStops = stops.filter((s) => Math.hypot(s.x - pwx, s.z - pwz) < 220).slice(0, 14)
      if (!nearStops.length) return
      paxGroup = new T.Group()
      paxGroup.name = 'stopPassengers'
      for (let si = 0; si < nearStops.length; si++) {
        const st = nearStops[si]
        const tx = Math.cos(st.yaw), tz = -Math.sin(st.yaw)
        const cnt = 2 + (si % 3)
        for (let k = 0; k < cnt; k++) {
          const m = makePassenger(T, COAT_COLS[(si * 3 + k) % COAT_COLS.length])
          const along = (k - (cnt - 1) * 0.5) * 0.95
          const hx = st.x - ox + tx * along, hz = st.z - oz + tz * along
          const hy = C.surf ? C.surf(hx, hz, 40) : 0
          m.position.set(hx, hy, hz)
          m.rotation.y = st.yaw
          paxGroup.add(m)
          paxEntries.push({
            mesh: m, hx, hz, hy, stop: st,
            progress: 0, phase: k * 0.7, boarding: false, alighting: k === cnt - 1,
          })
        }
      }
      api.scene.add(paxGroup)
    }
    if (!paxEntries.length) return
    const t = performance.now() * 0.006
    for (let i = 0; i < paxEntries.length; i++) {
      const pe = paxEntries[i]
      // Check if any bus/trolleybus/tram/marshrutka is currently stopped right beside this stop!
      let stoppedVeh = null
      for (let j = 0; j < fleet.length; j++) {
        const v = fleet[j]
        if (v.stopTimer <= 0 || v.vis.isSemi || v.vis.isCoach || !v.vis.group.visible) continue
        if (Math.hypot(v.x - (pe.stop.rx - ox), v.z - (pe.stop.rz - oz)) < 18) { stoppedVeh = v; break }
      }
      if (stoppedVeh) {
        // Right-hand door coordinate of the stopped vehicle
        const dxR = -Math.sin(stoppedVeh.a) * 1.35 + Math.cos(stoppedVeh.a) * 1.8
        const dzR =  Math.cos(stoppedVeh.a) * 1.35 + Math.sin(stoppedVeh.a) * 1.8
        const doorX = stoppedVeh.x + dxR, doorZ = stoppedVeh.z + dzR
        if (pe.alighting) {
          // Step OUT of the door toward the shelter
          pe.progress = Math.min(1, pe.progress + dt * 0.55)
          pe.mesh.visible = true
          const px = doorX + (pe.hx - doorX) * pe.progress
          const pz = doorZ + (pe.hz - doorZ) * pe.progress
          pe.mesh.position.set(px, C.surf(px, pz, 40), pz)
          pe.mesh.rotation.y = Math.atan2(pe.hx - doorX, pe.hz - doorZ)
        } else {
          // Walk FROM shelter TO door and board inside!
          pe.progress = Math.min(1, pe.progress + dt * 0.55)
          const px = pe.hx + (doorX - pe.hx) * pe.progress
          const pz = pe.hz + (doorZ - pe.hz) * pe.progress
          pe.mesh.position.set(px, C.surf(px, pz, 40), pz)
          pe.mesh.rotation.y = Math.atan2(doorX - pe.hx, doorZ - pe.hz)
          pe.mesh.visible = pe.progress < 0.92
        }
        const sw = Math.sin(t + pe.phase) * 0.35
        pe.mesh.userData.legL.rotation.x = sw
        pe.mesh.userData.legR.rotation.x = -sw
      } else {
        pe.progress = Math.max(0, pe.progress - dt * 0.8)
        pe.mesh.visible = true
        pe.mesh.position.set(pe.hx, pe.hy, pe.hz)
        pe.mesh.rotation.y = pe.stop.yaw
        pe.mesh.userData.legL.rotation.x = 0
        pe.mesh.userData.legR.rotation.x = 0
      }
    }
  }
})()
