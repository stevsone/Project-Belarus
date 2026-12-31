// NFS: Most Wanted Inspired Belarusian Police (ГАИ / МІЛІЦЫЯ) Pursuit & Heat 1–5 System
// Features:
// - Crisp 3D Belarusian patrol interceptors (white body + emerald/blue ГАИ stripes + roof LED red/blue lightbar + headlights)
// - Dynamic red/blue strobe ground lightmap reflections at evening/night/fog!
// - Heat escalation (1..5) from high speed / collisions / red lights -> backup units spawn automatically
// - Smart chase & flank AI with obstacle/wall bounce safety + Cooldown / Evade mechanic + live Pursuit Banner HUD!
;(() => {
  const clamp = (v, l = 0, h = 1) => Math.min(h, Math.max(l, v))
  const MAX_UNITS = 5
  const state = {
    enabled: (() => {
      try { return localStorage.byPolice !== '0' } catch { return true }
    })(),
    active: false,
    heat: 0,       // 0..5
    score: 0,      // bounty accumulated during pursuit
    evadeProg: 0,  // 0..1 cooldown bar when far from cruisers
    bustedProg: 0, // 0..1 busted bar if pinned slow right beside cops
    units: [],
    lastAlert: 0,
    group: null,
  }
  Street.police = state
  Street._heat = 0
  Street._sirenLevel = 0

  function makeSideStripeTex(T) {
    const c = document.createElement('canvas')
    c.width = 512; c.height = 128
    const g = c.getContext('2d')
    g.fillStyle = '#f2f5f8'; g.fillRect(0, 0, 512, 128)
    g.fillStyle = '#0e52a8'; g.fillRect(0, 58, 512, 22)
    g.fillStyle = '#d91e26'; g.fillRect(0, 80, 512, 6)
    g.fillStyle = '#0e52a8'; g.font = '900 34px Arial, sans-serif'; g.textAlign = 'center'
    g.fillText('М І Л І Ц Ы Я  ·  ДАІ', 256, 48)
    g.fillStyle = '#182432'; g.font = '800 22px monospace'; g.fillText('102', 256, 112)
    const tx = new T.CanvasTexture(c)
    tx.anisotropy = 4
    return tx
  }

  let cachedStripe = null

  let cachedCopTemplate = null
  let loadingCop = false

  function loadCopSedan(T) {
    if (cachedCopTemplate || loadingCop || !window.__g?.GLTF) return
    loadingCop = true
    window.__g.GLTF.loadAsync('models/blacklist/is300.glb')
      .then((gltf) => {
        const sc = gltf.scene
        sc.updateMatrixWorld(true)
        const b = new T.Box3().setFromObject(sc)
        const sz = b.getSize(new T.Vector3())
        const wrap = new T.Group()
        if (sz.z > sz.x) sc.rotation.y = Math.PI / 2
        wrap.add(sc)
        wrap.updateMatrixWorld(true)
        const b2 = new T.Box3().setFromObject(wrap)
        const sz2 = b2.getSize(new T.Vector3())
        const ctr = b2.getCenter(new T.Vector3())
        const s = 4.65 / (sz2.x || 4.5)
        sc.scale.multiplyScalar(s)
        sc.position.set(-ctr.x * s, -b2.min.y * s, -ctr.z * s)
        const whiteMat = new T.MeshStandardMaterial({ color: 0xf0f4f8, roughness: 0.22, metalness: 0.25 })
        const darkGlass = new T.MeshStandardMaterial({ color: 0x0a1220, roughness: 0.06, metalness: 0.55 })
        sc.traverse((o) => {
          if (!o.isMesh) return
          const mn = (o.material?.name || '').toLowerCase()
          const nm = (o.name || '').toLowerCase()
          if (/glass|window|windshield/i.test(mn + nm)) o.material = darkGlass
          else if (/body|paint|material\.001/i.test(mn) && !/interior|tire|wheel|brake|chrome/i.test(mn + nm)) o.material = whiteMat
          o.layers.enable(1); o.frustumCulled = false
        })
        cachedCopTemplate = wrap
        // Hot-upgrade any already-spawned cruisers
        for (const u of state.units) {
          if (u.boxBody) { u.group.remove(u.boxBody); u.boxBody = null }
          const clone = wrap.clone(true)
          u.group.add(clone)
          u.sedanMesh = clone
        }
      })
      .catch(() => { loadingCop = false })
  }

  function createCruiserMesh(T) {
    if (!cachedStripe) cachedStripe = makeSideStripeTex(T)
    loadCopSedan(T)
    const g = new T.Group()
    const bodyMat = new T.MeshStandardMaterial({ color: 0xf0f4f8, roughness: 0.24, metalness: 0.22 })
    const stripeMat = new T.MeshStandardMaterial({ map: cachedStripe, roughness: 0.26, metalness: 0.16 })
    const darkMat = new T.MeshStandardMaterial({ color: 0x161a20, roughness: 0.55, metalness: 0.3 })
    const glassMat = new T.MeshStandardMaterial({ color: 0x0c1420, roughness: 0.08, metalness: 0.45 })
    const redMat = new T.MeshBasicMaterial({ color: 0xff1e24 })
    const blueMat = new T.MeshBasicMaterial({ color: 0x1888ff })

    const add = (geo, mat, x, y, z, rx = 0, ry = 0, rz = 0, parent = g) => {
      const m = new T.Mesh(geo, mat)
      m.position.set(x, y, z); m.rotation.set(rx, ry, rz)
      m.layers.enable(1); m.frustumCulled = false
      parent.add(m); return m
    }

    let boxBody = null
    if (cachedCopTemplate) {
      g.add(cachedCopTemplate.clone(true))
    } else {
      boxBody = new T.Group()
      add(new T.BoxGeometry(4.55, 0.58, 1.84), bodyMat, 0, 0.56, 0, 0, 0, 0, boxBody)
      add(new T.BoxGeometry(2.15, 0.50, 1.54), glassMat, -0.15, 1.05, 0, 0, 0, 0, boxBody)
      add(new T.BoxGeometry(1.92, 0.09, 1.52), bodyMat, -0.15, 1.32, 0, 0, 0, 0, boxBody)
      g.add(boxBody)
    }

    // Authentic Belarusian ДАІ blue/red livery stripes along doors
    add(new T.PlaneGeometry(3.2, 0.38), stripeMat, 0, 0.58, 0.96)
    add(new T.PlaneGeometry(3.2, 0.38), stripeMat, 0, 0.58, -0.96, 0, Math.PI, 0)
    // Heavy Interceptor Front Push-Bar Bumper
    add(new T.BoxGeometry(0.14, 0.40, 0.88), darkMat, 2.34, 0.44, 0)
    // Roof Red & Blue LED Lightbar
    add(new T.BoxGeometry(0.24, 0.07, 1.12), darkMat, -0.10, 1.48, 0)
    const barR = add(new T.BoxGeometry(0.16, 0.11, 0.46), redMat, -0.10, 1.54, -0.30)
    const barB = add(new T.BoxGeometry(0.16, 0.11, 0.46), blueMat, -0.10, 1.54, 0.30)

    // Flashing glow sprites
    const glowCv = document.createElement('canvas'); glowCv.width = glowCv.height = 64
    const gg = glowCv.getContext('2d')
    const gr = gg.createRadialGradient(32, 32, 0, 32, 32, 32)
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.35, 'rgba(255,255,255,0.6)'); gr.addColorStop(1, 'rgba(0,0,0,0)')
    gg.fillStyle = gr; gg.fillRect(0, 0, 64, 64)
    const tx = new T.CanvasTexture(glowCv)
    const sprR = new T.Sprite(new T.SpriteMaterial({ map: tx, color: 0xff2020, transparent: true, blending: T.AdditiveBlending, depthWrite: false }))
    const sprB = new T.Sprite(new T.SpriteMaterial({ map: tx, color: 0x1888ff, transparent: true, blending: T.AdditiveBlending, depthWrite: false }))
    sprR.position.set(-0.10, 1.58, -0.32); sprR.scale.set(2.2, 2.2, 1)
    sprB.position.set(-0.10, 1.58, 0.32); sprB.scale.set(2.2, 2.2, 1)
    g.add(sprR, sprB)

    return { group: g, boxBody, barR, barB, sprR, sprB, redMat, blueMat }
  }

  function ensureHUD() {
    let el = document.getElementById('uPursuitHud')
    if (el) return el
    el = document.createElement('div')
    el.id = 'uPursuitHud'
    el.innerHTML = `
      <div class="up-top">
        <span class="up-siren">🚨 ПОГОНЯ · ДАІ МІНСКА</span>
        <b class="up-heat" id="upHeat">HEAT x1</b>
      </div>
      <div class="up-bars">
        <div class="up-bar evade"><i id="upEvade"></i><span>СКРЫТЬСЯ</span></div>
        <div class="up-bar bust"><i id="upBust"></i><span>АРЕСТ</span></div>
      </div>
      <div class="up-meta"><span id="upUnits">Патрулей: 1</span><span id="upBounty">Рейтинг: 0</span></div>
    `
    document.getElementById('hud')?.appendChild(el)
    return el
  }

  function syncHUD(closestDist) {
    const el = ensureHUD()
    el.classList.toggle('open', state.active && state.enabled)
    if (!state.active || !state.enabled) return
    const h = el.querySelector('#upHeat')
    if (h) h.textContent = `HEAT ×${state.heat} ${'★'.repeat(state.heat)}`
    const ev = el.querySelector('#upEvade')
    if (ev) ev.style.width = Math.round(state.evadeProg * 100) + '%'
    const bs = el.querySelector('#upBust')
    if (bs) bs.style.width = Math.round(state.bustedProg * 100) + '%'
    const un = el.querySelector('#upUnits')
    if (un) un.textContent = `Патрулей: ${state.units.length} · ${Math.round(closestDist)} м`
    const bt = el.querySelector('#upBounty')
    if (bt) bt.textContent = `Bounty: ${Math.floor(state.score)}`
  }

  function spawnUnit(api, player, idx) {
    if (!state.group) {
      state.group = new api.THREE.Group()
      state.group.name = 'belarusPolice'
      api.scene.add(state.group)
    }
    const vis = createCruiserMesh(api.THREE)
    const ang = player.a + Math.PI + (idx - 1) * 0.35
    const dist = 62 + idx * 24
    const x = player.x + Math.cos(ang) * dist
    const z = player.z + Math.sin(ang) * dist
    const y = api.C?.surf ? api.C.surf(x, z, player.y + 3) : player.y
    state.group.add(vis.group)
    return { x, y, z, a: player.a, v: 26, ...vis, phase: idx * 1.3 }
  }

  function clearUnits() {
    for (const u of state.units) state.group?.remove(u.group)
    state.units = []
  }

  Street.startPursuit = (heatLvl = 1) => {
    if (!state.enabled) return
    const api = window.__g
    if (!api?.P || !api?.THREE || !api?.scene) return
    state.heat = Math.max(state.heat, clamp(Math.round(heatLvl), 1, 5))
    if (!state.active) {
      state.active = true
      state.evadeProg = 0
      state.bustedProg = 0
    }
    const targetCount = Math.min(MAX_UNITS, 1 + Math.floor(state.heat * 0.85))
    while (state.units.length < targetCount) {
      state.units.push(spawnUnit(api, api.P, state.units.length))
    }
    Street._heat = state.heat
  }

  Street.stopPursuit = (evaded = false) => {
    const api = window.__g
    if (evaded && state.active) {
      api?.toast?.('🏁 ПОГОНЯ СБРОШЕНА!', `+${Math.floor(state.score)} Bounty`, 3.0)
    }
    state.active = false
    state.heat = 0
    state.evadeProg = 0
    state.bustedProg = 0
    Street._heat = 0
    Street._sirenLevel = 0
    clearUnits()
    const el = document.getElementById('uPursuitHud')
    if (el) el.classList.remove('open')
  }

  Street.setPoliceEnabled = (on) => {
    state.enabled = !!on
    try { localStorage.byPolice = on ? '1' : '0' } catch {}
    if (!on) Street.stopPursuit(false)
    window.__g?.toast?.(on ? 'Полиция / ДАІ ВКЛ' : 'Полиция / ДАІ ВЫКЛ', on ? 'Высокая скорость запускает погоню' : 'Свободная езда без погонь', 1.8)
  }

  const prevOnCol = Street.onCollision
  Street.onCollision = (impact) => {
    prevOnCol?.(impact)
    if (state.enabled && impact > 5.5) Street.startPursuit(Math.min(5, Math.max(1, state.heat + (impact > 11 ? 1 : 0))))
  }

  Street.updatePolice = (p, dt) => {
    const api = window.__g
    if (!api || api.S.mode !== 'play' || !state.enabled || Street.onFoot?.active) {
      Street._sirenLevel = 0
      return
    }
    const kmh = Math.abs(p.v || 0) * 3.6
    // Escalate Heat naturally from high-speed street racing (just like NFS: Most Wanted!)
    if (!state.active && kmh > 145) {
      state.lastAlert += dt
      if (state.lastAlert > 2.2) { state.lastAlert = 0; Street.startPursuit(1) }
    } else if (state.active) {
      state.score += dt * (18 + state.heat * 28 + kmh * 0.4)
      if (state.score > 9000 && state.heat < 5) Street.startPursuit(5)
      else if (state.score > 5000 && state.heat < 4) Street.startPursuit(4)
      else if (state.score > 2500 && state.heat < 3) Street.startPursuit(3)
      else if (state.score > 900 && state.heat < 2) Street.startPursuit(2)
    }

    if (!state.active) { Street._sirenLevel = 0; return }

    const now = performance.now() * 0.001
    let closest = 1e9
    const topCopSpeed = 42 + state.heat * 7.5 // ~150 -> ~285 km/h at Heat 5!

    for (let i = 0; i < state.units.length; i++) {
      const u = state.units[i]
      // Smart flank target slightly offset left/right behind player
      const flankOff = i === 0 ? 0 : (i % 2 ? 1 : -1) * 4.5
      const tx = p.x - Math.sin(p.a) * flankOff
      const tz = p.z + Math.cos(p.a) * flankOff
      const dx = tx - u.x, dz = tz - u.z
      const dist = Math.hypot(dx, dz)
      if (dist < closest) closest = dist

      const desiredA = Math.atan2(dz, dx)
      let da = desiredA - u.a
      while (da > Math.PI) da -= Math.PI * 2
      while (da < -Math.PI) da += Math.PI * 2
      u.a += clamp(da, -2.6 * dt, 2.6 * dt)

      const targetV = dist > 90 ? topCopSpeed * 1.15 : dist < 9 ? Math.max(8, Math.abs(p.v || 0) * 0.92) : topCopSpeed
      u.v += (targetV - u.v) * Math.min(1, dt * 1.8)
      u.x += Math.cos(u.a) * u.v * dt
      u.z += Math.sin(u.a) * u.v * dt
      u.y = api.C?.surf ? api.C.surf(u.x, u.z, p.y + 4) : p.y

      // Teleport distant lagging backup smoothly behind player if > 290m away
      if (dist > 290 && state.evadeProg < 0.85) {
        const ang = p.a + Math.PI + (i - 1) * 0.45
        u.x = p.x + Math.cos(ang) * 145
        u.z = p.z + Math.sin(ang) * 145
      }

      // Solid separation + ramming bump physics so cruisers NEVER clip inside player's body!
      if (dist < 5.0 && !Street.onFoot?.active) {
        const nx = (u.x - p.x) / Math.max(0.4, dist)
        const nz = (u.z - p.z) / Math.max(0.4, dist)
        const push = 5.0 - dist
        u.x += nx * push * 0.85
        u.z += nz * push * 0.85
        p.vx -= nx * 9 * dt
        p.vz -= nz * 9 * dt
      }

      u.group.position.set(u.x, u.y, u.z)
      u.group.rotation.set(0, -u.a, 0)

      // Alternating high-intensity Red/Blue strobe lightbar + ground reflection!
      const redOn = Math.floor(now * 9 + u.phase) % 2 === 0
      u.redMat.color.setHex(redOn ? 0xff1e24 : 0x3a080a)
      u.blueMat.color.setHex(!redOn ? 0x1888ff : 0x061c3a)
      u.sprR.visible = redOn
      u.sprB.visible = !redOn
      if (api.li && dist < 130) {
        const flashR = redOn ? 2.2 : 0.15
        const flashB = !redOn ? 2.2 : 0.15
        api.li.add(u.x, u.z, u.a, 8.5, 8.5, 0, flashR, 0.25, flashB)
      }
    }

    Street._sirenLevel = clamp(1 - closest / 150, 0, 1)

    // Evade / Busted logic matching NFS: Most Wanted!
    if (closest > 115) {
      state.evadeProg = Math.min(1, state.evadeProg + dt * 0.14)
      state.bustedProg = Math.max(0, state.bustedProg - dt * 0.5)
      if (state.evadeProg >= 1) Street.stopPursuit(true)
    } else if (closest < 11 && kmh < 18) {
      state.bustedProg = Math.min(1, state.bustedProg + dt * 0.30)
      state.evadeProg = Math.max(0, state.evadeProg - dt * 0.4)
      if (state.bustedProg >= 1) {
        api.toast?.('🚨 ЗАДЕРЖАН ДАІ!', `Погоня окончена · Штраф ${Math.floor(state.score * 0.2)} BYN`, 3.5)
        state.score = 0
        Street.stopPursuit(false)
      }
    } else {
      state.evadeProg = Math.max(0, state.evadeProg - dt * 0.18)
      state.bustedProg = Math.max(0, state.bustedProg - dt * 0.4)
    }
    syncHUD(closest)
  }
})()
