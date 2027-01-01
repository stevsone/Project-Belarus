;(() => {
  const LINE1 = [
    'Малиновка',
    'Петровщина',
    'Михалово',
    'Грушевка',
    'Институт Культуры',
    'Площадь Ленина',
    'Октябрьская',
    'Площадь Победы',
    'Площадь Якуба Коласа',
    'Академия наук',
    'Парк Челюскинцев',
    'Московская',
    'Восток',
    'Борисовский тракт',
    'Уручье',
  ]
  const LINE2 = [
    'Каменная Горка',
    'Кунцевщина',
    'Спортивная',
    'Пушкинская',
    'Молодёжная',
    'Фрунзенская',
    'Немига',
    'Купаловская',
    'Первомайская',
    'Пролетарская',
    'Тракторный завод',
    'Партизанская',
    'Автозаводская',
    'Могилёвская',
  ]
  const LINE3 = [
    'Слуцкий Гостинец',
    'Неморшанский Сад',
    'Аэродромная',
    'Ковальская Слобода',
    'Вокзальная',
    'Площадь Франтишка Богушевича',
    'Юбилейная площадь',
  ]

  function getLine(st) {
    const clean = (st || '').split('/')[0]
    if (LINE3.includes(clean)) return { id: 3, list: LINE3, col: 0x16a34a, css: '#16a34a', name: 'Зеленалужская (М3)' }
    if (LINE2.includes(clean)) return { id: 2, list: LINE2, col: 0xd9202a, css: '#d9202a', name: 'Аўтазаводская (М2)' }
    return { id: 1, list: LINE1, col: 0x0066cc, css: '#0066cc', name: 'Маскоўская (М1)' }
  }

  let active = false,
    nearby = null,
    curStation = 'Площадь Ленина',
    curLine = getLine(curStation)
  let promptEl = null,
    wrapEl = null,
    cvEl = null,
    hudEl = null
  let renderer = null,
    scene = null,
    camera = null,
    animId = 0
  let px = 0,
    pz = 0,
    yaw = -Math.PI / 2,
    pitch = 0,
    dragging = false
  let trainX = -72,
    trainVel = 0,
    trainState = 'approach',
    doorAmt = 0,
    dwell = 0,
    riding = false,
    rideTimer = 0
  let trainGrp = null,
    leftDoors = [],
    rightDoors = [],
    clockTex = null,
    clockCv = null,
    clockCtx = null,
    hall,
    mirror,
    reflectedCamera,
    entry,
    lastTime,
    destination,
    clockValue
  const keys = {}

  function ensurePrompt() {
    if (promptEl) return promptEl
    promptEl = document.createElement('div')
    promptEl.id = 'uMetroPrompt'
    promptEl.style.cssText =
      'position:fixed;left:50%;bottom:112px;transform:translateX(-50%);z-index:45;padding:10px 18px;border-radius:14px;background:rgba(10,16,30,.92);border:1.5px solid #00e8ff;color:#fff;font:800 14px Manrope,sans-serif;display:none;gap:10px;align-items:center;box-shadow:0 8px 28px #000a;cursor:pointer;backdrop-filter:blur(10px)'
    promptEl.onclick = () => {
      if (nearby) enterMetro(nearby[3])
    }
    document.body.appendChild(promptEl)
    return promptEl
  }

  function playChime(open = true) {
    try {
      const ac = new (window.AudioContext || window.webkitAudioContext)()
      const o = ac.createOscillator(),
        g = ac.createGain()
      o.type = 'sine'
      o.frequency.setValueAtTime(open ? 523 : 392, ac.currentTime)
      o.frequency.exponentialRampToValueAtTime(open ? 659 : 311, ac.currentTime + 0.18)
      g.gain.setValueAtTime(0.08, ac.currentTime)
      g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 0.35)
      o.onended = () => ac.close()
      o.connect(g)
      g.connect(ac.destination)
      o.start()
      o.stop(ac.currentTime + 0.36)
    } catch {}
  }

  function buildScene() {
    const T = window.__g.THREE
    if (!wrapEl) {
      wrapEl = document.createElement('div')
      wrapEl.id = 'uMetroWorld'
      wrapEl.style.cssText = 'position:fixed;inset:0;z-index:60;background:#080c14;display:none'
      cvEl = document.createElement('canvas')
      cvEl.style.cssText = 'width:100%;height:100%;display:block;touch-action:none'
      hudEl = document.createElement('div')
      hudEl.style.cssText = 'position:fixed;inset:0;pointer-events:none;font-family:Manrope,sans-serif;color:#fff'
      hudEl.innerHTML = `
        <div style="position:absolute;left:22px;top:18px;background:rgba(10,16,30,.88);padding:10px 18px;border-radius:14px;border:1px solid rgba(255,255,255,.18);backdrop-filter:blur(10px)">
          <div id="umLine" style="font:800 11px Manrope;color:#00e8ff;letter-spacing:.08em"></div>
          <div id="umTitle" style="font:900 22px Unbounded"></div>
        </div>
        <div style="position:absolute;right:22px;top:18px;display:flex;gap:8px;pointer-events:auto;flex-wrap:wrap;justify-content:flex-end;max-width:65vw">
          <button id="umPrev" style="padding:10px 14px;border-radius:12px;background:rgba(15,24,44,.9);border:1px solid rgba(255,255,255,.22);color:#fff;font:800 13px Manrope;cursor:pointer">← Пред. ст.</button>
          <button id="umNext" style="padding:10px 14px;border-radius:12px;background:rgba(15,24,44,.9);border:1px solid rgba(255,255,255,.22);color:#fff;font:800 13px Manrope;cursor:pointer">След. ст. →</button>
          <button id="umExit" style="padding:10px 16px;border-radius:12px;background:#e02a2a;color:#fff;font:800 13px Manrope;cursor:pointer">Выйти на улицу [Esc]</button>
        </div>
        <div id="umHint" style="position:absolute;left:50%;bottom:24px;transform:translateX(-50%);background:rgba(10,16,30,.88);padding:10px 20px;border-radius:14px;font:700 14px Manrope;border:1px solid rgba(0,232,255,.45);pointer-events:auto;cursor:pointer"></div>
      `
      const exits = document.createElement('select')
      exits.id = 'umExits'
      exits.setAttribute('aria-label', 'Выход на улицу')
      exits.onchange = () => exits.blur()
      hudEl.querySelector('#umExit').before(exits)
      const picker = document.createElement('select')
      picker.id = 'umPicker'
      picker.setAttribute('aria-label', 'Перейти на станцию')
      for (const list of [LINE1, LINE2, LINE3]) {
        const section = document.createElement('optgroup')
        section.label = getLine(list[0]).name
        for (const n of list) section.append(new Option(n, n))
        picker.append(section)
      }
      picker.onchange = () => {
        picker.blur()
        enterMetro(picker.value)
      }
      const transfer = document.createElement('button')
      transfer.id = 'umTransfer'
      transfer.onclick = () => enterMetro(transfer.dataset.station)
      hudEl.querySelector('#umPrev').before(picker, transfer)
      wrapEl.append(cvEl, hudEl)
      document.body.appendChild(wrapEl)

      hudEl.querySelector('#umExit').onclick = exitMetro
      hudEl.querySelector('#umPrev').onclick = () => rideToStep(-1)
      hudEl.querySelector('#umNext').onclick = () => rideToStep(1)
      hudEl.querySelector('#umHint').onclick = () => {
        if (Math.abs(px) > 35) exitMetro()
        else if (trainState === 'open' && !riding) rideToStep(hall.dir)
      }

      cvEl.addEventListener('pointerdown', () => (dragging = true))
      addEventListener('pointerup', () => (dragging = false))
      addEventListener('pointermove', (e) => {
        if (!active || !dragging) return
        yaw += e.movementX * 0.0045
        pitch = Math.max(-0.35, Math.min(0.45, pitch - e.movementY * 0.0035))
      })
    }

    renderer = new T.WebGLRenderer({ canvas: cvEl, antialias: true })
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5))
    renderer.toneMapping = T.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.15
    scene = new T.Scene()
    scene.background = new T.Color(0x0b0e16)
    scene.fog = new T.FogExp2(0x101420, 0.0085)
    camera = new T.PerspectiveCamera(64, innerWidth / innerHeight, 0.1, 180)

    const hemi = new T.HemisphereLight(0xf6f0e4, 0xd3d9ec, 2.08)
    scene.add(hemi)
    for (let lx = -36; lx <= 36; lx += 18) {
      const pl = new T.PointLight(0xfff4df, 32, 24, 1.5)
      pl.position.set(lx, 3.98, 0)
      scene.add(pl)
    }
    // Warm lighting for Pushkinskaya underground ticket vestibules & pedestrian underpass corridors
    for (const sx of [-1, 1]) {
      for (const [lx, lz] of [
        [50, 0],
        [58.5, -7],
        [58.5, 7],
      ]) {
        const pl = new T.PointLight(0xfff3db, 28, 22, 1.4)
        pl.position.set(sx * lx, 6.65, lz)
        scene.add(pl)
      }
    }

    clockCv = document.createElement('canvas')
    clockCv.width = 256
    clockCv.height = 96
    clockCtx = clockCv.getContext('2d')
    clockTex = new T.CanvasTexture(clockCv)
    mirror = new T.WebGLRenderTarget(640, 360)
    mirror.viewportSize = new T.Vector2()
    reflectedCamera = camera.clone()

    // ===== REAL 4-CAR MINSK METRO TRAIN (STADLER M110 / 81-717) WITH LIT INTERIOR & SLIDING DOORS! =====
    trainGrp = new T.Group()
    trainGrp.position.set(trainX, 0.05, -7.1)
    scene.add(trainGrp)
    const bodyMat = new T.MeshStandardMaterial({ color: 0x1654a8, roughness: 0.25, metalness: 0.35 })
    const stripeMat = new T.MeshStandardMaterial({ color: 0xe8edf2, roughness: 0.25 })
    const redTrim = new T.MeshStandardMaterial({ color: 0xc9222a, roughness: 0.28 })
    const intFloor = new T.MeshStandardMaterial({ color: 0x484e56 })
    const intSeat = new T.MeshStandardMaterial({ color: 0x2c6eb8, roughness: 0.6 })
    const intLight = new T.MeshBasicMaterial({ color: 0xfff8e8 })
    const doorMat = new T.MeshStandardMaterial({ color: 0xd0d6de, roughness: 0.25, metalness: 0.45 })
    const winGlass = new T.MeshStandardMaterial({
      color: 0x8cb8dc,
      transparent: true,
      opacity: 0.26,
      depthWrite: false,
      side: T.DoubleSide,
    })

    leftDoors = []
    rightDoors = []
    for (let c = 0; c < 4; c++) {
      const car = new T.Group()
      car.position.x = -24 + c * 15.8
      // Floor, roof & bright interior ceiling LEDs
      const fl = new T.Mesh(new T.BoxGeometry(15.2, 0.22, 2.7), intFloor)
      fl.position.y = 0.05
      car.add(fl)
      const rf = new T.Mesh(new T.BoxGeometry(15.2, 0.22, 2.7), stripeMat)
      rf.position.y = 3.18
      car.add(rf)
      const cl = new T.Mesh(new T.BoxGeometry(14.2, 0.06, 0.7), intLight)
      cl.position.y = 3.04
      car.add(cl)
      // Back wall (-Z) & blue/red Minsk Metro exterior stripes
      const backW = new T.Mesh(new T.BoxGeometry(15.2, 3.0, 0.16), bodyMat)
      backW.position.set(0, 1.62, -1.28)
      car.add(backW)
      // Front platform-facing lower skirt (+Z) & transparent panoramic windows!
      for (const bx of [-5.2, 0, 5.2]) {
        const panel = new T.Mesh(new T.BoxGeometry(3.54, 1.15, 0.16), bodyMat)
        panel.position.set(bx, 0.7, 1.28)
        car.add(panel)
        const str = new T.Mesh(new T.BoxGeometry(3.42, 0.24, 0.18), stripeMat)
        str.position.set(bx, 1.05, 1.29)
        car.add(str)
        const rd = new T.Mesh(new T.BoxGeometry(3.42, 0.12, 0.19), redTrim)
        rd.position.set(bx, 1.22, 1.3)
        car.add(rd)
        const win = new T.Mesh(new T.PlaneGeometry(3.54, 1.35), winGlass)
        win.position.set(bx, 1.98, 1.29)
        car.add(win)
        const top = new T.Mesh(new T.BoxGeometry(3.54, 0.56, 0.16), bodyMat)
        top.position.set(bx, 2.86, 1.28)
        car.add(top)
        // Interior bench seats along back wall clearly visible from platform!
        const seat = new T.Mesh(new T.BoxGeometry(3.1, 0.42, 0.52), intSeat)
        seat.position.set(bx, 0.42, -0.92)
        car.add(seat)
        const sback = new T.Mesh(new T.BoxGeometry(3.1, 0.58, 0.12), intSeat)
        sback.position.set(bx, 0.88, -1.14)
        car.add(sback)
      }
      for (const q of [-1, 1]) {
        for (const x of [3.8, 6.6]) {
          const rail = new T.Mesh(new T.CylinderGeometry(0.026, 0.026, 2.88, 10), doorMat)
          rail.position.set(q * x, 1.61, -0.58)
          car.add(rail)
        }
        for (const x of [1.71, 3.49, 6.94, 7.26]) {
          const stile = new T.Mesh(new T.BoxGeometry(x > 7 ? 0.59 : 0.12, 2.97, 0.145), bodyMat)
          stile.position.set(q * x, 1.64, 1.28)
          car.add(stile)
        }
        const lintel = new T.Mesh(new T.BoxGeometry(1.76, 0.7, 0.15), stripeMat)
        lintel.position.set(q * 2.6, 2.78, 1.28)
        car.add(lintel)
      }
      // 2 Sliding double doors per car facing the platform (+Z)!
      for (const dx of [-2.6, 2.6]) {
        const dl = new T.Mesh(new T.BoxGeometry(0.76, 2.25, 0.09), doorMat)
        dl.position.set(dx - 0.39, 1.32, 1.42)
        dl.userData.baseX = dx - 0.39
        car.add(dl)
        leftDoors.push(dl)
        const dr = new T.Mesh(new T.BoxGeometry(0.76, 2.25, 0.09), doorMat)
        dr.position.set(dx + 0.39, 1.32, 1.42)
        dr.userData.baseX = dx + 0.39
        car.add(dr)
        rightDoors.push(dr)
      }
      // Solid front & rear end bulkhead walls + sleek cab windshields & accordion couplers!
      for (const ex of [-7.58, 7.58]) {
        const endWall = new T.Mesh(new T.BoxGeometry(0.18, 2.95, 2.66), bodyMat)
        endWall.position.set(ex, 1.56, 0)
        car.add(endWall)
        const endBand = new T.Mesh(new T.BoxGeometry(0.2, 0.24, 2.68), stripeMat)
        endBand.position.set(ex, 1.05, 0)
        car.add(endBand)
        const endRed = new T.Mesh(new T.BoxGeometry(0.22, 0.12, 2.68), redTrim)
        endRed.position.set(ex, 1.22, 0)
        car.add(endRed)
      }
      // Headlights & panoramic cab windshield on leading car (+X nose)
      if (c === 3) {
        const cabWin = new T.Mesh(
          new T.BoxGeometry(0.22, 1.15, 2.15),
          new T.MeshStandardMaterial({ color: 0x0e1824, roughness: 0.08, metalness: 0.4 }),
        )
        cabWin.position.set(7.62, 2.02, 0)
        car.add(cabWin)
        for (const sz of [-0.82, 0.82]) {
          const hl = new T.Mesh(new T.BoxGeometry(0.24, 0.28, 0.42), intLight)
          hl.position.set(7.64, 0.72, sz)
          car.add(hl)
        }
        const beam = new T.PointLight(0xfff4d6, 28, 34, 1.2)
        beam.position.set(9.2, 1.4, 0)
        car.add(beam)
      }
      trainGrp.add(car)
    }
  }

  const interchanges = [
    ['Купаловская', 'Октябрьская'],
    ['Вокзальная', 'Площадь Ленина'],
    ['Юбилейная площадь', 'Фрунзенская'],
  ]
  function setStation(name) {
    const T = window.__g.THREE
    curStation = name
    curLine = getLine(name)
    hall?.dispose()
    hall = Street.buildStation(T, name, curLine, clockTex, mirror)
    scene.add(hall.group)
    trainGrp.position.z = hall.track
    px = -28.3
    pz = hall.signZ || 1.46
    yaw = hall.signZ ? -0.037 : -0.092
    pitch = 0.083
    trainX = -79
    trainState = 'approach'
    doorAmt = 0
    dwell = 0
    const index = curLine.list.indexOf(name)
    const transfer = interchanges.find((pair) => pair.includes(name))?.find((n) => n !== name)
    const button = hudEl.querySelector('#umTransfer')
    button.hidden = !transfer
    button.dataset.station = transfer || ''
    button.textContent = '⇄ ' + (transfer || '')
    hudEl.querySelector('#umPicker').value = name
    const exits = hudEl.querySelector('#umExits')
    const list = Street.minsk.entrances.filter((e) => e[3].split('/').includes(name))
    const cx = list.reduce((sum, e) => sum + e[0], 0) / list.length
    const cz = list.reduce((sum, e) => sum + e[1], 0) / list.length
    exits.replaceChildren()
    const sides = ['В', 'ЮВ', 'Ю', 'ЮЗ', 'З', 'СЗ', 'С', 'СВ']
    list.forEach((ent, i) => {
      const [x, z, , , ref] = ent
      const compass = sides[(8 + Math.round((Math.atan2(z - cz, x - cx) * 4) / Math.PI)) % 8]
      let label = (ref ? 'Выход ' + ref : 'Выход ' + (i + 1)) + ' · ' + compass
      if (name === 'Пушкинская') {
        if (x > -4220) label = (z < -1085 ? 'Мак.by / Восточный' : 'Сквер Притыцкого') + ' · ' + compass
        else if (x < -4330 && z < -1065) label = 'Doner King · Притыцкого 30А'
        else if (x < -4330 && z >= -1065) label = 'GYM24 · Орбита · Аврора'
        else if (x >= -4330 && z < -1065) label = 'Мак.by · пр. Пушкина 28'
        else label = 'пр. Пушкина · ЮВ'
      }
      exits.add(new Option(label, Street.minsk.entrances.indexOf(ent), false, ent === entry))
    })
    exits.hidden = list.length < 2
    hudEl.querySelector('#umPrev').disabled = index === 0
    hudEl.querySelector('#umNext').disabled = index === curLine.list.length - 1
    hudEl.querySelector('#umLine').textContent = curLine.name
    hudEl.querySelector('#umTitle').textContent = name
    cvEl.style.opacity = 1
  }
  function resize() {
    renderer.setSize(innerWidth, innerHeight)
    camera.aspect = innerWidth / innerHeight
    camera.updateProjectionMatrix()
    renderer.getDrawingBufferSize(mirror.viewportSize)
    mirror.setSize(640, Math.round(640 / camera.aspect))
  }
  function enterMetro(stName) {
    const name = (stName || 'Площадь Ленина').split('/')[0]
    if (!getLine(name).list.includes(name)) return
    if (!active) entry = nearby?.[3].split('/').includes(name) ? nearby : null
    if (!scene) buildScene()
    cancelAnimationFrame(animId)
    active = true
    riding = false
    rideTimer = 0
    dragging = false
    setStation(name)
    wrapEl.style.display = 'block'
    if (promptEl) promptEl.style.display = 'none'
    resize()
    lastTime = performance.now()
    tick()
  }

  function exitMetro() {
    if (!active) return
    active = false
    dragging = false
    cancelAnimationFrame(animId)
    for (const k in keys) keys[k] = false
    wrapEl.style.display = 'none'
    const api = window.__g
    const ent = Street.minsk.entrances[hudEl.querySelector('#umExits').value]
    nearby = null
    if (!ent) return
    const [x, z, a] = ent
    const emerge = () => {
      if (active || api.S.mode !== 'play') return
      if (!Street.onFoot.active) Street.onFoot.toggle()
      Street.onFoot.relocate(x - 1.7 * Math.cos(a), z - 1.7 * Math.sin(a), a + Math.PI)
    }
    if (ent === entry && Street.onFoot.active) emerge()
    else api.travel(x, z, { name: 'М. ' + curStation, snap: true }).then(emerge)
  }

  function rideToStep(dir) {
    if (!active || riding || Math.abs(dir) !== 1) return
    destination = curLine.list[curLine.list.indexOf(curStation) + dir]
    if (!destination) return
    riding = true
    rideTimer = 2.6
    trainState = 'depart'
    playChime(false)
  }
  function tick() {
    if (!active) return
    const now = performance.now(),
      dt = Math.min(0.09, (now - lastTime) / 1000)
    lastTime = now
    // Player movement along platform & INSIDE the open metro train!
    const fwd = (keys.KeyW || keys.ArrowUp ? 1 : 0) - (keys.KeyS || keys.ArrowDown ? 1 : 0)
    const str = (keys.KeyD || keys.ArrowRight ? 1 : 0) - (keys.KeyA || keys.ArrowLeft ? 1 : 0)
    const sp = keys.ShiftLeft || keys.ShiftRight ? 7.2 : 4.2
    const fx = Math.cos(yaw),
      fz = Math.sin(yaw),
      rx = -fz,
      rz = fx
    const distance = (sp * dt) / Math.max(1, Math.hypot(fwd, str))
    const blocked = (x, z) => hall.blocks.some(([a, b, w, d]) => Math.abs(a - x) < w && Math.abs(b - z) < d)
    const allowed = (x, z) => {
      const ax = Math.abs(x)
      // Walkable Pushkinskaya platform stairs -> ticket vestibule -> pedestrian underpass!
      if (hall.hasUnderpass && ax > 38.3) {
        if (ax <= 45.6) return Math.abs(z) < 1.95 // platform staircase
        if (ax <= 54.8) return Math.abs(z) < 5.2 && !(ax > 49.6 && ax < 51.5 && Math.abs(z) > 3.6) // ticket vestibule
        if (ax <= 61.6) return Math.abs(z) < 14.2 // pedestrian underpass corridor!
        return false
      }
      if (ax > 38.3 || z > (hall.axis ? 8.82 : 4.89) || blocked(x, z)) return false
      if (z >= hall.edge + 0.37) return true
      if (doorAmt < 0.8 || z < hall.track - 0.34) return false
      if (z > hall.track + 0.89) return hall.gates.some((g) => Math.abs(x - g) < 0.53)
      return trainGrp.children.some((car) => Math.abs(car.position.x - x) < 7.17)
    }
    const nx = px + (fx * fwd + rx * str) * distance,
      nz = pz + (fz * fwd + rz * str) * distance
    if (!riding && allowed(nx, pz)) px = nx
    if (!riding && allowed(px, nz)) pz = nz
    // Auto-select matching Pushkinskaya corner exit when walking into one of the 4 underpass exit stairwells!
    if (hall.hasUnderpass && Math.abs(px) > 55.2 && Math.abs(pz) > 13.0) {
      const wantWest = px < 0,
        wantNorth = pz < 0
      const exitsSel = hudEl.querySelector('#umExits')
      const match = [...exitsSel.options].find((o) => {
        const ent = Street.minsk.entrances[o.value]
        if (!ent) return false
        return (ent[0] < -4325) === wantWest && (ent[1] < -1065) === wantNorth
      })
      if (match) exitsSel.value = match.value
      exitMetro()
      return
    }
    if (riding) {
      rideTimer -= dt
      doorAmt = Math.max(0, doorAmt - 1.75 * dt)
      cvEl.style.opacity = Math.max(0, rideTimer - 1.13)
      if (!doorAmt) {
        trainX += dt * 22
        if (pz < hall.edge) px += dt * 22
      }
      hudEl.querySelector('#umHint').textContent = 'Следующая станция · ' + destination
      if (rideTimer <= 0) {
        riding = false
        setStation(destination)
      }
    } else if (trainState === 'approach') {
      const target = 0
      trainVel = Math.max(2.0, (target - trainX) * 0.65)
      trainX += Math.min(trainVel, 18) * dt
      if (trainX >= target - 0.15) {
        trainX = target
        trainState = 'open'
        dwell = 11.0
        playChime(true)
      }
    } else if (trainState === 'open') {
      doorAmt = Math.min(1, doorAmt + dt * 1.4)
      dwell -= dt
      if (dwell <= 0 && pz < hall.edge + 0.37) rideToStep(hall.dir)
      else if (dwell <= 0) {
        trainState = 'depart'
        playChime(false)
      }
    } else if (trainState === 'depart') {
      doorAmt = Math.max(0, doorAmt - dt * 1.6)
      if (doorAmt <= 0.05) {
        trainX += 16 * dt
        if (trainX > 92) {
          trainX = -82
          trainState = 'approach'
        }
      }
    }
    trainGrp.position.x = trainX
    for (const d of leftDoors) d.position.x = d.userData.baseX - doorAmt * 0.68
    for (const d of rightDoors) d.position.x = d.userData.baseX + doorAmt * 0.68

    for (const [leaf, x, dir] of hall.doors) leaf.position.x = x + dir * doorAmt * 0.81
    // Countdown LED clock
    const sec = trainState === 'open' ? Math.max(0, Math.ceil(dwell)) : Math.round(Math.abs(trainX) / 8)
    if (clockValue !== sec) {
      clockValue = sec
      clockCtx.fillStyle = '#0c0d10'
      clockCtx.fillRect(0, 0, 256, 96)
      clockCtx.fillStyle = '#ff2820'
      clockCtx.font = '900 54px monospace'
      clockCtx.textAlign = 'center'
      clockCtx.textBaseline = 'middle'
      clockCtx.fillText('00:' + String(sec).padStart(2, '0'), 128, 48)
      clockTex.needsUpdate = true
    }

    if (!riding) {
      const hEl = hudEl.querySelector('#umHint')
      if (hall.hasUnderpass && Math.abs(px) > 55)
        hEl.textContent = 'Подземный переход · Идите по лестнице наверх (←/→) или [E] выйти на улицу'
      else if (hall.hasUnderpass && Math.abs(px) > 38.3)
        hEl.textContent = 'Вестибюль м. Пушкинская · Идите вперёд в подземный переход или [E] на улицу'
      else if (Math.abs(px) > 35) hEl.textContent = '[E] Подняться на улицу к выходу метро'
      else if (trainState === 'open')
        hEl.textContent = '[E] Ехать · ' + curLine.list[curLine.list.indexOf(curStation) + hall.dir]
      else hEl.textContent = 'WASD ходить · Поднимитесь по лестнице в подземку · [Esc] выйти на улицу'
    }

    // Smooth vertical elevation climbing the Pushkinskaya platform stairs into the underground vestibule & underpass!
    let eyeY = 1.72
    if (hall.hasUnderpass) {
      const ax = Math.abs(px)
      if (ax > 38.6) {
        const stairY = Math.min(3.784, Math.max(0, ((ax - 38.6) / 6.7) * 3.784))
        const exitStairY = ax > 55 && Math.abs(pz) > 11.4 ? Math.min(2.4, ((Math.abs(pz) - 11.4) / 3.2) * 2.4) : 0
        eyeY = 1.72 + stairY + exitStairY
      }
    }
    camera.position.set(px, eyeY, pz)
    camera.lookAt(px + Math.cos(yaw) * 10, eyeY + Math.sin(pitch) * 10, pz + Math.sin(yaw) * 10)
    reflectedCamera.copy(camera)
    reflectedCamera.position.y *= -1
    reflectedCamera.lookAt(px + Math.cos(yaw) * 10, -eyeY - Math.sin(pitch) * 10, pz + Math.sin(yaw) * 10)
    hall.floors.forEach((f) => (f.visible = false))
    renderer.setRenderTarget(mirror)
    renderer.render(scene, reflectedCamera)
    renderer.setRenderTarget(null)
    hall.floors.forEach((f) => (f.visible = true))
    renderer.render(scene, camera)
    animId = requestAnimationFrame(tick)
  }

  addEventListener(
    'keydown',
    (e) => {
      if (active) {
        if (e.target.tagName === 'SELECT' && e.code !== 'Escape') {
          e.stopPropagation()
          return
        }
        e.stopImmediatePropagation()
        if (e.repeat) return
        keys[e.code] = true
        if (e.code === 'Escape') {
          e.preventDefault()
          e.stopImmediatePropagation()
          exitMetro()
        } else if (e.code === 'KeyE') {
          e.preventDefault()
          e.stopImmediatePropagation()
          if (Math.abs(px) > 35) exitMetro()
          else if (trainState === 'open' && !riding) rideToStep(hall.dir)
        }
        return
      }
      if (!e.repeat && e.code === 'KeyE' && nearby && Street.onFoot?.active) {
        e.preventDefault()
        e.stopImmediatePropagation()
        enterMetro(nearby[3])
      }
    },
    true,
  )
  addEventListener('keyup', (e) => {
    keys[e.code] = false
  })
  addEventListener('resize', () => {
    if (active) resize()
  })
  addEventListener('blur', () => {
    dragging = false
    for (const k in keys) keys[k] = false
  })

  // Periodic proximity check when player walks on foot near ANY Minsk Metro entrance!
  setInterval(() => {
    if (active || Street.worldMap?.state.open || !Street.onFoot?.active || !window.__g?.C || !Street.minsk?.entrances) {
      if (promptEl) promptEl.style.display = 'none'
      nearby = null
      return
    }
    const [wx, wz] = Street.onFoot.position
    let best = null,
      bd = 7.5
    for (const e of Street.minsk.entrances) {
      const d = Math.hypot(e[0] - wx, e[1] - wz)
      if (d < bd) {
        bd = d
        best = e
      }
    }
    nearby = best
    const p = ensurePrompt()
    if (best) {
      const ln = getLine(best[3])
      p.style.display = 'flex'
      p.innerHTML = `<span style="background:${ln.css};padding:2px 8px;border-radius:8px">М${ln.id}</span> <span><b>[E]</b> Спуститься в метро «${best[3].split('/')[0]}»</span>`
    } else {
      p.style.display = 'none'
    }
  }, 220)

  // Both the city map and a bookmarked platform use the same entrance.
  Street.metroSim = {
    openFromMap(name) {
      if (!getLine(name).list.includes(name)) return
      if (window.__g.S.mode === 'menu') document.querySelector('#go').click()
      enterMetro(name)
    },
    enter: enterMetro,
    exit: exitMetro,
    get active() {
      return active
    },
    rideToStep,
    _setCam(x, z, yw, pt) {
      px = x; pz = z; if (yw != null) yaw = yw; if (pt != null) pitch = pt
    },
  }
})()
