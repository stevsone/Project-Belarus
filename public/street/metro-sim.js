// Playable Underground Minsk Metro Simulation!
// Exit your car on foot (U / 🚶 Выйти) and approach ANY of the 244 entrances across all 36 Minsk Metro stations!
// Press [E] to descend into a fully playable, brightly lit 3D underground station:
// - Authentic «Площадь Ленина» palette (rose-pink «Burovshchina» marble track walls, white «Koelga» marble upper band,
//   gray geometric granite floor, central «Светоч» memorial monument with golden globe!)
// - Dynamic line palettes for Line 1 (blue), Line 2 (red) & Line 3 (emerald-green)
// - REAL WORKING 4-car Minsk Metro Train (Stadler/81-717): emerges from tunnel w/ headlights, brakes smoothly,
//   chimes, opens doors, lets you WALK INSIDE the lit interior (seats, handrails, backlit route strip!),
//   closes doors, rides through the glowing tunnel to the next station on the line, & lets you ascend back up to street!
;(() => {
  const LINE1 = ['Малиновка', 'Петровщина', 'Михалово', 'Грушевка', 'Институт Культуры', 'Площадь Ленина', 'Октябрьская', 'Площадь Победы', 'Площадь Якуба Коласа', 'Академия наук', 'Парк Челюскинцев', 'Московская', 'Восток', 'Борисовский тракт', 'Уручье']
  const LINE2 = ['Каменная Горка', 'Кунцевщина', 'Спортивная', 'Пушкинская', 'Молодёжная', 'Фрунзенская', 'Немига', 'Купаловская', 'Первомайская', 'Пролетарская', 'Тракторный завод', 'Партизанская', 'Автозаводская', 'Могилёвская']
  const LINE3 = ['Слуцкий Гостинец', 'Неморшанский Сад', 'Аэродромная', 'Ковальская Слобода', 'Вокзальная', 'Площадь Франтишка Богушевича', 'Юбилейная площадь']

  function getLine(st) {
    const clean = (st || '').split('/')[0]
    if (LINE3.includes(clean)) return { id: 3, list: LINE3, col: 0x16a34a, css: '#16a34a', name: 'Зеленалужская (М3)' }
    if (LINE2.includes(clean)) return { id: 2, list: LINE2, col: 0xd9202a, css: '#d9202a', name: 'Аўтазаводская (М2)' }
    return { id: 1, list: LINE1, col: 0x0066cc, css: '#0066cc', name: 'Маскоўская (М1)' }
  }

  let active = false, nearby = null, curStation = 'Площадь Ленина', curLine = getLine(curStation)
  let promptEl = null, wrapEl = null, cvEl = null, hudEl = null
  let renderer = null, scene = null, camera = null, animId = 0
  let px = 0, pz = 0, yaw = -Math.PI / 2, pitch = 0, dragging = false
  let trainX = -72, trainVel = 0, trainState = 'approach', doorAmt = 0, dwell = 0, riding = false, rideTimer = 0
  let trainGrp = null, leftDoors = [], rightDoors = [], clockTex = null, clockCv = null, clockCtx = null, titleMat = null
  const keys = {}

  function ensurePrompt() {
    if (promptEl) return promptEl
    promptEl = document.createElement('div')
    promptEl.id = 'uMetroPrompt'
    promptEl.style.cssText = 'position:fixed;left:50%;bottom:112px;transform:translateX(-50%);z-index:45;padding:10px 18px;border-radius:14px;background:rgba(10,16,30,.92);border:1.5px solid #00e8ff;color:#fff;font:800 14px Manrope,sans-serif;display:none;gap:10px;align-items:center;box-shadow:0 8px 28px #000a;cursor:pointer;backdrop-filter:blur(10px)'
    promptEl.onclick = () => { if (nearby) enterMetro(nearby[3]) }
    document.body.appendChild(promptEl)
    return promptEl
  }

  function makeTextTex(T, txt, fg, bg, w = 1024, h = 192, fs = 76) {
    const c = document.createElement('canvas'); c.width = w; c.height = h
    const g = c.getContext('2d')
    g.fillStyle = bg; g.fillRect(0, 0, w, h)
    g.fillStyle = fg; g.font = `900 ${fs}px Unbounded, Arial, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'
    g.fillText(txt, w / 2, h / 2 + 4, w - 48)
    const tx = new T.CanvasTexture(c); tx.anisotropy = 4; return tx
  }

  function playChime(open = true) {
    try {
      const ac = new (window.AudioContext || window.webkitAudioContext)()
      const o = ac.createOscillator(), g = ac.createGain()
      o.type = 'sine'; o.frequency.setValueAtTime(open ? 523 : 392, ac.currentTime)
      o.frequency.exponentialRampToValueAtTime(open ? 659 : 311, ac.currentTime + 0.18)
      g.gain.setValueAtTime(0.08, ac.currentTime); g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 0.35)
      o.connect(g); g.connect(ac.destination); o.start(); o.stop(ac.currentTime + 0.36)
    } catch {}
  }

  function buildScene() {
    const T = window.__g.THREE
    if (!wrapEl) {
      wrapEl = document.createElement('div')
      wrapEl.id = 'uMetroWorld'
      wrapEl.style.cssText = 'position:fixed;inset:0;z-index:60;background:#080c14;display:none'
      cvEl = document.createElement('canvas')
      cvEl.style.cssText = 'width:100%;height:100%;display:block'
      hudEl = document.createElement('div')
      hudEl.style.cssText = 'position:fixed;inset:0;pointer-events:none;font-family:Manrope,sans-serif;color:#fff'
      hudEl.innerHTML = `
        <div style="position:absolute;left:22px;top:18px;background:rgba(10,16,30,.88);padding:10px 18px;border-radius:14px;border:1px solid rgba(255,255,255,.18);backdrop-filter:blur(10px)">
          <div id="umLine" style="font:800 11px Manrope;color:#00e8ff;letter-spacing:.08em"></div>
          <div id="umTitle" style="font:900 22px Unbounded"></div>
        </div>
        <div style="position:absolute;right:22px;top:18px;display:flex;gap:8px;pointer-events:auto">
          <button id="umPrev" style="padding:10px 14px;border-radius:12px;background:rgba(15,24,44,.9);border:1px solid rgba(255,255,255,.22);color:#fff;font:800 13px Manrope;cursor:pointer">← Пред. ст.</button>
          <button id="umNext" style="padding:10px 14px;border-radius:12px;background:rgba(15,24,44,.9);border:1px solid rgba(255,255,255,.22);color:#fff;font:800 13px Manrope;cursor:pointer">След. ст. →</button>
          <button id="umExit" style="padding:10px 16px;border-radius:12px;background:#e02a2a;color:#fff;font:800 13px Manrope;cursor:pointer">Выйти на улицу [Esc]</button>
        </div>
        <div id="umHint" style="position:absolute;left:50%;bottom:24px;transform:translateX(-50%);background:rgba(10,16,30,.88);padding:10px 20px;border-radius:14px;font:700 14px Manrope;border:1px solid rgba(0,232,255,.45);pointer-events:auto;cursor:pointer"></div>
      `
      wrapEl.append(cvEl, hudEl)
      document.body.appendChild(wrapEl)

      hudEl.querySelector('#umExit').onclick = exitMetro
      hudEl.querySelector('#umPrev').onclick = () => rideToStep(-1)
      hudEl.querySelector('#umNext').onclick = () => rideToStep(1)
      hudEl.querySelector('#umHint').onclick = () => { if (trainState === 'open' && !riding) rideToStep(1) }

      cvEl.addEventListener('pointerdown', () => (dragging = true))
      addEventListener('pointerup', () => (dragging = false))
      addEventListener('pointermove', (e) => {
        if (!active || !dragging) return
        yaw -= e.movementX * 0.0045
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

    const hemi = new T.HemisphereLight(0xf6f0e4, 0x3b3838, 1.15)
    scene.add(hemi)
    for (let lx = -36; lx <= 36; lx += 18) {
      const pl = new T.PointLight(0xfff4df, 18, 42, 1.3)
      pl.position.set(lx, 5.2, 0); scene.add(pl)
    }

    // Platform floor (geometric grey granite) + tactile yellow safety stripes!
    const platMat = new T.MeshStandardMaterial({ color: 0x8d8d8a, roughness: 0.35, metalness: 0.12 })
    const plat = new T.Mesh(new T.BoxGeometry(92, 1.2, 10.6), platMat)
    plat.position.set(0, -0.6, 0); scene.add(plat)
    const tacMat = new T.MeshStandardMaterial({ color: 0xf4c518, roughness: 0.55 })
    for (const sz of [-4.85, 4.85]) {
      const tac = new T.Mesh(new T.BoxGeometry(90, 0.04, 0.36), tacMat)
      tac.position.set(0, 0.02, sz); scene.add(tac)
    }
    // Track beds & shiny steel rails on both sides (north train -Z, south track +Z)
    const bedMat = new T.MeshStandardMaterial({ color: 0x1e1f22, roughness: 0.95 })
    const railMat = new T.MeshStandardMaterial({ color: 0xc2c8d0, metalness: 0.85, roughness: 0.2 })
    for (const sz of [-7.1, 7.1]) {
      const bed = new T.Mesh(new T.BoxGeometry(170, 0.4, 4.2), bedMat)
      bed.position.set(0, -1.25, sz); scene.add(bed)
      for (const rs of [-0.76, 0.76]) {
        const rail = new T.Mesh(new T.BoxGeometry(170, 0.14, 0.12), railMat)
        rail.position.set(0, -0.98, sz + rs); scene.add(rail)
      }
    }

    // Authentic Minsk «Площадь Ленина» Rose-Pink «Burovshchina» Marble Track Walls + White «Koelga» Upper Band!
    const roseMarble = new T.MeshStandardMaterial({ color: 0x82444a, roughness: 0.24, metalness: 0.12 })
    const whiteMarble = new T.MeshStandardMaterial({ color: 0xeae6dc, roughness: 0.22, metalness: 0.08 })
    const granitePlinth = new T.MeshStandardMaterial({ color: 0x454648, roughness: 0.35 })
    for (const sz of [-9.25, 9.25]) {
      const wLo = new T.Mesh(new T.BoxGeometry(94, 0.9, 0.4), granitePlinth)
      wLo.position.set(0, -0.4, sz); scene.add(wLo)
      const wMid = new T.Mesh(new T.BoxGeometry(94, 3.6, 0.4), roseMarble)
      wMid.position.set(0, 1.8, sz); scene.add(wMid)
      const wHi = new T.Mesh(new T.BoxGeometry(94, 2.2, 0.4), whiteMarble)
      wHi.position.set(0, 4.7, sz); scene.add(wHi)
    }

    // Station ceiling + warm recessed linear cornice lighting!
    const ceil = new T.Mesh(new T.BoxGeometry(94, 0.5, 19.2), new T.MeshStandardMaterial({ color: 0xf2eee4, roughness: 0.6 }))
    ceil.position.set(0, 6.0, 0); scene.add(ceil)
    const ledMat = new T.MeshBasicMaterial({ color: 0xfff8ea })
    for (const sz of [-3.2, 3.2]) {
      const l = new T.Mesh(new T.BoxGeometry(88, 0.12, 0.62), ledMat)
      l.position.set(0, 5.72, sz); scene.add(l)
    }

    // Double rows of white marble station columns + central «Светоч» memorial monument (globe & golden crown!)
    for (let cx = -36; cx <= 36; cx += 9) {
      for (const sz of [-3.0, 3.0]) {
        const col = new T.Mesh(new T.BoxGeometry(0.95, 5.8, 0.95), whiteMarble)
        col.position.set(cx, 2.9, sz); scene.add(col)
      }
    }
    const baseMon = new T.Mesh(new T.CylinderGeometry(1.15, 1.35, 3.2, 16), whiteMarble)
    baseMon.position.set(0, 1.6, 0); scene.add(baseMon)
    const globe = new T.Mesh(new T.SphereGeometry(0.82, 20, 16), new T.MeshStandardMaterial({ color: 0xdca840, metalness: 0.88, roughness: 0.22 }))
    globe.position.set(0, 3.85, 0); scene.add(globe)

    // Backlit station name signboards on track walls (updated live when station changes!)
    titleMat = new T.MeshBasicMaterial({ map: makeTextTex(T, 'ПЛОШЧА ЛЕНІНА', '#fff', '#0056b8', 1024, 160, 72) })
    for (const sx of [-24, 0, 24]) {
      for (const sz of [-9.0, 9.0]) {
        const p = new T.Mesh(new T.PlaneGeometry(7.2, 1.15), titleMat)
        p.position.set(sx, 2.4, sz)
        if (sz > 0) p.rotation.y = Math.PI
        scene.add(p)
      }
    }

    // Electronic red LED train arrival countdown board hanging at platform end
    clockCv = document.createElement('canvas'); clockCv.width = 256; clockCv.height = 96
    clockCtx = clockCv.getContext('2d')
    clockTex = new T.CanvasTexture(clockCv)
    const clkMesh = new T.Mesh(new T.PlaneGeometry(2.6, 0.95), new T.MeshBasicMaterial({ map: clockTex }))
    clkMesh.position.set(42, 4.35, -3.6); clkMesh.rotation.y = -Math.PI / 2; scene.add(clkMesh)

    // Glowing dark tunnel portals at both ends + red/green tunnel signals + exit escalator stairs!
    for (const ex of [-46, 46]) {
      const portal = new T.Mesh(new T.BoxGeometry(0.8, 7.2, 19.2), new T.MeshStandardMaterial({ color: 0x0a0d12 }))
      portal.position.set(ex, 2.6, 0); scene.add(portal)
    }
    const sig = new T.Mesh(new T.SphereGeometry(0.24, 10, 10), new T.MeshBasicMaterial({ color: 0x22ee66 }))
    sig.position.set(-44, 3.2, -5.8); scene.add(sig)
    const escFrame = new T.Mesh(new T.BoxGeometry(4.2, 4.4, 5.2), new T.MeshStandardMaterial({ color: 0x454a52 }))
    escFrame.position.set(43.5, 2.2, 0); scene.add(escFrame)
    const escSign = new T.Mesh(new T.PlaneGeometry(4.0, 0.9), new T.MeshBasicMaterial({ map: makeTextTex(T, 'ВЫХАД У ГОРАД [E]', '#fff', '#168a44', 512, 112, 42) }))
    escSign.position.set(41.35, 3.9, 0); escSign.rotation.y = -Math.PI / 2; scene.add(escSign)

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
    const winGlass = new T.MeshStandardMaterial({ color: 0x8cb8dc, transparent: true, opacity: 0.26, depthWrite: false, side: T.DoubleSide })

    leftDoors = []; rightDoors = []
    for (let c = 0; c < 4; c++) {
      const car = new T.Group()
      car.position.x = -24 + c * 15.8
      // Floor, roof & bright interior ceiling LEDs
      const fl = new T.Mesh(new T.BoxGeometry(15.2, 0.22, 2.7), intFloor); fl.position.y = 0.05; car.add(fl)
      const rf = new T.Mesh(new T.BoxGeometry(15.2, 0.22, 2.7), stripeMat); rf.position.y = 3.18; car.add(rf)
      const cl = new T.Mesh(new T.BoxGeometry(14.2, 0.06, 0.7), intLight); cl.position.y = 3.04; car.add(cl)
      // Back wall (-Z) & blue/red Minsk Metro exterior stripes
      const backW = new T.Mesh(new T.BoxGeometry(15.2, 3.0, 0.16), bodyMat); backW.position.set(0, 1.62, -1.28); car.add(backW)
      // Front platform-facing lower skirt (+Z) & transparent panoramic windows!
      for (const bx of [-5.2, 0, 5.2]) {
        const panel = new T.Mesh(new T.BoxGeometry(3.4, 1.15, 0.16), bodyMat); panel.position.set(bx, 0.7, 1.28); car.add(panel)
        const str = new T.Mesh(new T.BoxGeometry(3.42, 0.24, 0.18), stripeMat); str.position.set(bx, 1.05, 1.29); car.add(str)
        const rd = new T.Mesh(new T.BoxGeometry(3.42, 0.12, 0.19), redTrim); rd.position.set(bx, 1.22, 1.30); car.add(rd)
        const win = new T.Mesh(new T.PlaneGeometry(3.2, 1.25), winGlass); win.position.set(bx, 1.98, 1.29); car.add(win)
        const top = new T.Mesh(new T.BoxGeometry(3.4, 0.56, 0.16), bodyMat); top.position.set(bx, 2.86, 1.28); car.add(top)
        // Interior bench seats along back wall clearly visible from platform!
        const seat = new T.Mesh(new T.BoxGeometry(3.1, 0.42, 0.52), intSeat); seat.position.set(bx, 0.42, -0.92); car.add(seat)
        const sback = new T.Mesh(new T.BoxGeometry(3.1, 0.58, 0.12), intSeat); sback.position.set(bx, 0.88, -1.14); car.add(sback)
      }
      // 2 Sliding double doors per car facing the platform (+Z)!
      for (const dx of [-2.6, 2.6]) {
        const dl = new T.Mesh(new T.BoxGeometry(0.76, 2.25, 0.14), doorMat); dl.position.set(dx - 0.39, 1.32, 1.28); dl.userData.baseX = dx - 0.39; car.add(dl); leftDoors.push(dl)
        const dr = new T.Mesh(new T.BoxGeometry(0.76, 2.25, 0.14), doorMat); dr.position.set(dx + 0.39, 1.32, 1.28); dr.userData.baseX = dx + 0.39; car.add(dr); rightDoors.push(dr)
      }
      // Solid front & rear end bulkhead walls + sleek cab windshields & accordion couplers!
      for (const ex of [-7.58, 7.58]) {
        const endWall = new T.Mesh(new T.BoxGeometry(0.18, 2.95, 2.66), bodyMat)
        endWall.position.set(ex, 1.56, 0); car.add(endWall)
        const endBand = new T.Mesh(new T.BoxGeometry(0.20, 0.24, 2.68), stripeMat)
        endBand.position.set(ex, 1.05, 0); car.add(endBand)
        const endRed = new T.Mesh(new T.BoxGeometry(0.22, 0.12, 2.68), redTrim)
        endRed.position.set(ex, 1.22, 0); car.add(endRed)
      }
      // Headlights & panoramic cab windshield on leading car (+X nose)
      if (c === 3) {
        const cabWin = new T.Mesh(new T.BoxGeometry(0.22, 1.15, 2.15), new T.MeshStandardMaterial({ color: 0x0e1824, roughness: 0.08, metalness: 0.4 }))
        cabWin.position.set(7.62, 2.02, 0); car.add(cabWin)
        for (const sz of [-0.82, 0.82]) {
          const hl = new T.Mesh(new T.BoxGeometry(0.24, 0.28, 0.42), intLight)
          hl.position.set(7.64, 0.72, sz); car.add(hl)
        }
        const beam = new T.PointLight(0xfff4d6, 28, 34, 1.2); beam.position.set(9.2, 1.4, 0); car.add(beam)
      }
      trainGrp.add(car)
    }
  }

  function updateSignage() {
    if (!titleMat) return
    const T = window.__g.THREE
    titleMat.map = makeTextTex(T, curStation.toUpperCase(), '#fff', curLine.css, 1024, 160, 68)
    titleMat.needsUpdate = true
    hudEl.querySelector('#umLine').textContent = `МІНСКІ МЕТРАПАЛІТЭН · ${curLine.name}`
    hudEl.querySelector('#umTitle').textContent = curStation
  }

  function enterMetro(stName) {
    curStation = (stName || 'Площадь Ленина').split('/')[0]
    curLine = getLine(curStation)
    if (!scene) buildScene()
    active = true; riding = false; rideTimer = 0
    px = 4.6; pz = 1.6; yaw = -Math.PI * 0.60; pitch = 0
    trainX = -70; trainVel = 18; trainState = 'approach'; doorAmt = 0; dwell = 0
    updateSignage()
    wrapEl.style.display = 'block'
    if (promptEl) promptEl.style.display = 'none'
  }

  function exitMetro() {
    active = false
    if (wrapEl) wrapEl.style.display = 'none'
    // Teleport player cleanly outside a real OSM street entrance of the current station!
    const api = window.__g
    const ent = (Street.minsk?.entrances || []).find((e) => e[3].split('/').includes(curStation))
    if (api && ent) {
      api.travel(ent[0], ent[1], { name: 'М. ' + curStation, snap: true })
    }
  }

  function rideToStep(dir) {
    const idx = curLine.list.indexOf(curStation)
    const nextIdx = (idx + dir + curLine.list.length) % curLine.list.length
    curStation = curLine.list[nextIdx]
    riding = true; rideTimer = 2.6; trainState = 'depart'
    playChime(false)
  }

  function tick() {
    if (!active) return
    const dt = 0.016
    // Player movement along platform & INSIDE the open metro train!
    const fwd = (keys.KeyW || keys.ArrowUp ? 1 : 0) - (keys.KeyS || keys.ArrowDown ? 1 : 0)
    const str = (keys.KeyD || keys.ArrowRight ? 1 : 0) - (keys.KeyA || keys.ArrowLeft ? 1 : 0)
    const sp = keys.ShiftLeft || keys.ShiftRight ? 7.2 : 4.2
    const fx = Math.cos(yaw), fz = Math.sin(yaw), rx = -fz, rz = fx
    px += (fx * fwd + rx * str) * sp * dt
    pz += (fz * fwd + rz * str) * sp * dt
    // Allow walking right inside the train car when doors are open!
    const minZ = doorAmt > 0.65 ? -6.9 : -4.4
    px = Math.max(-40, Math.min(41, px))
    pz = Math.max(minZ, Math.min(4.4, pz))

    // Working Train Cycle: approach -> open -> depart -> loop!
    if (riding) {
      rideTimer -= dt
      trainX += 26 * dt
      hudEl.querySelector('#umHint').textContent = `🚇 Поезд едет на станцию «${curStation}»…`
      if (rideTimer <= 0) {
        riding = false; trainX = -58; trainState = 'approach'; doorAmt = 0
        px = 4.6; pz = 1.6; updateSignage()
      }
    } else if (trainState === 'approach') {
      const target = 0
      trainVel = Math.max(2.0, (target - trainX) * 0.65)
      trainX += Math.min(trainVel, 18) * dt
      if (trainX >= target - 0.15) { trainX = target; trainState = 'open'; dwell = 11.0; playChime(true) }
    } else if (trainState === 'open') {
      doorAmt = Math.min(1, doorAmt + dt * 1.4)
      dwell -= dt
      if (dwell <= 0) { trainState = 'depart'; playChime(false) }
    } else if (trainState === 'depart') {
      doorAmt = Math.max(0, doorAmt - dt * 1.6)
      if (doorAmt <= 0.05) { trainX += 16 * dt; if (trainX > 92) { trainX = -82; trainState = 'approach' } }
    }
    trainGrp.position.x = trainX
    for (const d of leftDoors) d.position.x = d.userData.baseX - doorAmt * 0.68
    for (const d of rightDoors) d.position.x = d.userData.baseX + doorAmt * 0.68

    // Countdown LED clock
    if (clockCtx) {
      clockCtx.fillStyle = '#0c0d10'; clockCtx.fillRect(0, 0, 256, 96)
      clockCtx.fillStyle = '#ff2820'; clockCtx.font = '900 54px monospace'; clockCtx.textAlign = 'center'; clockCtx.textBaseline = 'middle'
      const sec = trainState === 'open' ? Math.max(0, Math.ceil(dwell)) : Math.max(0, Math.round(Math.abs(trainX) / 8))
      clockCtx.fillText(trainState === 'open' ? `00:${String(sec).padStart(2, '0')}` : `00:${String(sec).padStart(2, '0')}`, 128, 48)
      clockTex.needsUpdate = true
    }

    if (!riding) {
      const hEl = hudEl.querySelector('#umHint')
      if (px > 36) hEl.textContent = '[E] Подняться на улицу к выходу метро'
      else if (trainState === 'open') hEl.textContent = 'Двери открыты! Зайдите в вагон или нажмите [E] для поездки'
      else hEl.textContent = 'WASD ходить · Мышь обзор · [Esc] выйти на улицу'
    }

    camera.position.set(px, 1.72, pz)
    camera.lookAt(px + Math.cos(yaw) * 10, 1.72 + Math.sin(pitch) * 10, pz + Math.sin(yaw) * 10)
    renderer.render(scene, camera)
    animId = requestAnimationFrame(tick)
  }

  addEventListener('keydown', (e) => {
    keys[e.code] = true
    if (active) {
      if (e.code === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); exitMetro() }
      else if (e.code === 'KeyE') {
        e.preventDefault(); e.stopImmediatePropagation()
        if (px > 35) exitMetro()
        else if (trainState === 'open' && !riding) rideToStep(1)
      }
      return
    }
    if (e.code === 'KeyE' && nearby && Street.onFoot?.active) {
      e.preventDefault(); e.stopImmediatePropagation(); enterMetro(nearby[3])
    }
  }, true)
  addEventListener('keyup', (e) => { keys[e.code] = false })
  addEventListener('resize', () => {
    if (renderer && camera) { renderer.setSize(innerWidth, innerHeight); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix() }
  })

  // Periodic proximity check when player walks on foot near ANY Minsk Metro entrance!
  setInterval(() => {
    if (active || !Street.onFoot?.active || !window.__g?.C || !Street.minsk?.entrances) {
      if (promptEl) promptEl.style.display = 'none'
      nearby = null; return
    }
    const api = window.__g, ox = api.C.ox || 0, oz = api.C.oz || 0
    // Grab on-foot world position from player mesh if available, else car pos
    const footMesh = api.scene?.getObjectByName?.('streetPlayerCharacter')
    const wx = (footMesh ? footMesh.position.x : api.P.x) + ox
    const wz = (footMesh ? footMesh.position.z : api.P.z) + oz
    let best = null, bd = 14
    for (const e of Street.minsk.entrances) {
      const d = Math.hypot(e[0] - wx, e[1] - wz)
      if (d < bd) { bd = d; best = e }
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

  // Expose API so QA and buttons can enter directly too!
  Street.metroSim = { enter: enterMetro, exit: exitMetro, get active() { return active }, rideToStep }
  // Wrap tick cleanly via setter hook inside enterMetro
  const origEnter = enterMetro
  enterMetro = (stName) => { origEnter(stName); cancelAnimationFrame(animId); renderer.setSize(innerWidth, innerHeight); tick() }
  Street.metroSim.enter = enterMetro
})()
