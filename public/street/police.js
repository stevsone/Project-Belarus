// Belarusian Police (ДАІ / МІЛІЦЫЯ) System:
// 1. Ambient peaceful road patrols (3–4 IS300 interceptors with authentic white/blue/red livery cruising Minsk calmly)
// 2. Separate Pursuit Mode toggle (pursuitEnabled ON/OFF) — turn chases completely OFF for relaxed driving around police,
//    or turn chases ON for NFS: Most Wanted Heat ×1–×5 pursuits with flashing strobes, European siren, Evade/Busted HUD!
;(() => {
  const clamp = (v, l = 0, h = 1) => Math.min(h, Math.max(l, v))
  const MAX_PURSUIT_UNITS = 5
  const PATROL_COUNT = 3

  const state = {
    // Ambient patrolling cruisers driving calmly in city traffic
    enabled: (() => {
      try { return localStorage.byPolice !== '0' } catch { return true }
    })(),
    // Aggressive pursuit / chase mode — independent toggle! Defaults OFF so cops peacefully cruise unless user enables chases.
    pursuitEnabled: (() => {
      try { return localStorage.byPursuit === '1' } catch { return false }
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
        const whiteMat = new T.MeshStandardMaterial({ color: 0xf2f5f9, roughness: 0.18, metalness: 0.28 })
        const darkGlass = new T.MeshStandardMaterial({ color: 0x0a1424, roughness: 0.05, metalness: 0.55 })
        sc.traverse((o) => {
          if (!o.isMesh) return
          const mn = (o.material?.name || '').toLowerCase()
          const nm = (o.name || '').toLowerCase()
          if (/glass|window|windshield/i.test(mn + nm)) o.material = darkGlass
          else if (/body|paint|material\.001/i.test(mn) && !/interior|tire|wheel|brake|chrome/i.test(mn + nm)) o.material = whiteMat
          o.layers.enable(1); o.frustumCulled = false
        })
        cachedCopTemplate = wrap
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
    const bodyMat = new T.MeshStandardMaterial({ color: 0xf2f5f9, roughness: 0.20, metalness: 0.26 })
    const stripeMat = new T.MeshStandardMaterial({ map: cachedStripe, roughness: 0.26, metalness: 0.14 })
    const darkMat = new T.MeshStandardMaterial({ color: 0x161a20, roughness: 0.52, metalness: 0.3 })
    const glassMat = new T.MeshStandardMaterial({ color: 0x0c1420, roughness: 0.06, metalness: 0.45 })
    const redMat = new T.MeshBasicMaterial({ color: 0x550c10 })
    const blueMat = new T.MeshBasicMaterial({ color: 0x0e3a78 })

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
    add(new T.PlaneGeometry(3.0, 0.34), stripeMat, 0, 0.56, 0.96)
    add(new T.PlaneGeometry(3.0, 0.34), stripeMat, 0, 0.56, -0.96, 0, Math.PI, 0)
    // Heavy Interceptor Front Push-Bar Bumper
    add(new T.BoxGeometry(0.14, 0.38, 0.88), darkMat, 2.34, 0.44, 0)
    // Roof Red & Blue LED Lightbar
    add(new T.BoxGeometry(0.24, 0.07, 1.12), darkMat, -0.10, 1.48, 0)
    const barR = add(new T.BoxGeometry(0.16, 0.11, 0.46), redMat, -0.10, 1.54, -0.30)
    const barB = add(new T.BoxGeometry(0.16, 0.11, 0.46), blueMat, -0.10, 1.54, 0.30)

    const glowCv = document.createElement('canvas'); glowCv.width = glowCv.height = 64
    const gg = glowCv.getContext('2d')
    const gr = gg.createRadialGradient(32, 32, 0, 32, 32, 32)
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.35, 'rgba(255,255,255,0.55)'); gr.addColorStop(1, 'rgba(0,0,0,0)')
    gg.fillStyle = gr; gg.fillRect(0, 0, 64, 64)
    const tx = new T.CanvasTexture(glowCv)
    const sprR = new T.Sprite(new T.SpriteMaterial({ map: tx, color: 0xff2020, transparent: true, blending: T.AdditiveBlending, depthWrite: false }))
    const sprB = new T.Sprite(new T.SpriteMaterial({ map: tx, color: 0x1888ff, transparent: true, blending: T.AdditiveBlending, depthWrite: false }))
    sprR.position.set(-0.10, 1.58, -0.32); sprR.scale.set(2.0, 2.0, 1); sprR.visible = false
    sprB.position.set(-0.10, 1.58, 0.32); sprB.scale.set(2.0, 2.0, 1); sprB.visible = false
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
        <b class="up-heat" id="upHeat">HEAT ×1</b>
      </div>
      <div class="up-bars">
        <div class="up-bar evade"><i id="upEvade"></i><span>СКРЫТЬСЯ</span></div>
        <div class="up-bar bust"><i id="upBust"></i><span>АРЕСТ</span></div>
      </div>
      <div class="up-meta"><span id="upUnits">Патрулей: 1</span><span id="upBounty">Bounty: 0</span></div>
    `
    document.getElementById('hud')?.appendChild(el)
    return el
  }

  function syncHUD(closestDist) {
    const el = ensureHUD()
    el.classList.toggle('open', state.active && state.pursuitEnabled)
    if (!state.active || !state.pursuitEnabled) return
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

  // ===== STRICT OSM ROAD-GRAPH NAVIGATOR FOR POLICE CRUISERS (ZERO OFF-ROAD / ZERO BUILDING CLIPPING!) =====
  let _adjMap = new Map(), _adjEdgesLen = -1, _adjOX = 1e9, _adjOZ = 1e9
  const _lenCache = new Map()

  function ensureRoadGraph(C) {
    if (!C?.edges) return
    if (_adjEdgesLen === C.edges.length && _adjOX === C.ox && _adjOZ === C.oz) return
    _adjMap = new Map()
    _lenCache.clear()
    _adjEdgesLen = C.edges.length
    _adjOX = C.ox; _adjOZ = C.oz
    for (let i = 0; i < C.edges.length; i++) {
      const e = C.edges[i]
      if (!e || e[0] > 5 || e.length < 10) continue // only drivable car roads!
      for (const node of [e[8], e[e.length - 1]]) {
        let list = _adjMap.get(node)
        if (!list) { list = []; _adjMap.set(node, list) }
        list.push(i)
      }
    }
  }

  function edgeLen(C, idx) {
    let L = _lenCache.get(idx)
    if (L !== undefined) return L
    const e = C.edges[idx]
    if (!e) return 0
    L = 0
    for (let i = 9; i < e.length; i++) {
      L += Math.hypot(C.X[e[i]] - C.X[e[i - 1]], C.Z[e[i]] - C.Z[e[i - 1]])
    }
    _lenCache.set(idx, L)
    return L
  }

  function sampleEdgeLane(C, idx, dir, s, laneIdx = 0) {
    const e = C.edges[idx]
    if (!e || e.length < 10) return null
    const total = edgeLen(C, idx)
    let a = dir > 0 ? s : total - s
    a = Math.max(0, Math.min(total, a))
    let o = 9
    for (; o < e.length - 1; o++) {
      const seg = Math.hypot(C.X[e[o]] - C.X[e[o - 1]], C.Z[e[o]] - C.Z[e[o - 1]])
      if (a <= seg) break
      a -= seg
    }
    const x0 = C.X[e[o - 1]], z0 = C.Z[e[o - 1]]
    const dx = C.X[e[o]] - x0, dz = C.Z[e[o]] - z0
    const h = Math.hypot(dx, dz) || 1
    let ux = dx / h, uz = dz / h
    const px = x0 + ux * a, pz = z0 + uz * a
    if (dir < 0) { ux = -ux; uz = -uz }
    const oneway = !!(e[3] & 1)
    const lanes = oneway ? Math.max(1, e[2]) : Math.max(1, e[2] >> 1)
    const li = Math.max(0, Math.min(lanes - 1, laneIdx))
    const laneW = (e[1] / 10 - (e[0] < 5 ? 0.8 : 0.4)) / (oneway ? lanes : Math.max(2, e[2]))
    let off = oneway ? (-laneW * lanes) / 2 + laneW * (li + 0.5) : laneW * (li + 0.5)
    const maxOff = Math.max(0, e[1] / 20 - 1.15)
    off = Math.max(-maxOff, Math.min(maxOff, off))
    return { x: px - uz * off, z: pz + ux * off, a: Math.atan2(uz, ux), total, hw: e[1] / 20 }
  }

  function pickNextEdge(C, edgeIdx, dir, goalX = null, goalZ = null) {
    ensureRoadGraph(C)
    const e = C.edges[edgeIdx]
    if (!e) return null
    const endNode = dir > 0 ? e[e.length - 1] : e[8]
    const prevNode = dir > 0 ? e[e.length - 2] : e[9]
    const curAng = Math.atan2(C.Z[endNode] - C.Z[prevNode], C.X[endNode] - C.X[prevNode])
    const cand = (_adjMap.get(endNode) || []).filter((cid) => {
      if (cid === edgeIdx) return false
      const ce = C.edges[cid]
      if (!ce || ce[0] > 5) return false
      return ce[8] === endNode || !(ce[3] & 1)
    })
    if (!cand.length) return (e[3] & 1) ? null : [edgeIdx, -dir]

    const endX = C.X[endNode], endZ = C.Z[endNode]
    const goalAng = goalX != null ? Math.atan2(goalZ - endZ, goalX - endX) : null
    let best = null, bestScore = -1e9, totalW = 0
    const weighted = []
    for (const cid of cand) {
      const ce = C.edges[cid]
      const ndir = ce[8] === endNode ? 1 : -1
      const n0 = ndir > 0 ? ce[8] : ce[ce.length - 1]
      const n1 = ndir > 0 ? ce[9] : ce[ce.length - 2]
      const nang = Math.atan2(C.Z[n1] - C.Z[n0], C.X[n1] - C.X[n0])
      const align = Math.cos(nang - curAng)
      if (align < -0.62) continue // avoid sudden U-turns
      if (goalAng != null) {
        const gAlign = Math.cos(nang - goalAng) * 2.4 + align * 0.45 + (ce[0] <= 4 ? 0.25 : 0)
        if (gAlign > bestScore) { bestScore = gAlign; best = [cid, ndir] }
      } else {
        const w = Math.max(0.05, align + 0.55) * (ce[0] <= 4 ? 2.0 : 0.4)
        totalW += w
        weighted.push([cid, ndir, w])
      }
    }
    if (goalAng != null) return best || ((e[3] & 1) ? null : [edgeIdx, -dir])
    if (!weighted.length) return (e[3] & 1) ? null : [edgeIdx, -dir]
    let r = Math.random() * totalW
    for (const item of weighted) {
      r -= item[2]
      if (r <= 0) return [item[0], item[1]]
    }
    return [weighted[0][0], weighted[0][1]]
  }

  // Find a STRICTLY road-snapped OSM edge spawn point near the player (ZERO off-road / ZERO inside buildings!)
  function findRoadEdgeSpawn(api, px, pz, minDist, maxDist, fallbackAng) {
    const C = api.C
    if (!C?.nearRoad || !C?.edges?.length) return null
    ensureRoadGraph(C)
    for (let k = 0; k < 28; k++) {
      const ang = fallbackAng + (k - 14) * 0.26 + (Math.random() - 0.5) * 0.35
      const dist = minDist + Math.random() * (maxDist - minDist)
      const tx = px + Math.cos(ang) * dist
      const tz = pz + Math.sin(ang) * dist
      const nr = C.nearRoad(tx, tz, 32, 5)
      if (!nr) continue
      const e = C.edges[nr.e]
      if (!e || e[0] > 5) continue
      const L = edgeLen(C, nr.e)
      if (L < 14) continue
      const dir = (e[3] & 1) || Math.random() < 0.5 ? 1 : -1
      const s = Math.random() * L
      const pt = sampleEdgeLane(C, nr.e, dir, s, 0)
      if (!pt) continue
      if (C.blAt && C.blAt(pt.x, pt.z, 1.2) >= 0) continue
      if (C.roadDist && C.roadDist(pt.x, pt.z) > 0.5) continue
      if (Math.hypot(pt.x - px, pt.z - pz) < minDist * 0.65) continue
      return { x: pt.x, z: pt.z, a: pt.a, edgeIdx: nr.e, dir, s, lane: 0 }
    }
    return null
  }

  function spawnUnit(api, player, idx, chaseSpawn = false) {
    if (!state.group) {
      state.group = new api.THREE.Group()
      state.group.name = 'belarusPolice'
      api.scene.add(state.group)
    }
    const vis = createCruiserMesh(api.THREE)
    const pt = findRoadEdgeSpawn(
      api,
      player.x,
      player.z,
      chaseSpawn ? 55 + idx * 18 : 42 + idx * 28,
      chaseSpawn ? 110 + idx * 24 : 115 + idx * 32,
      chaseSpawn ? player.a + Math.PI + (idx - 1) * 0.35 : player.a + idx * 2.1,
    )
    const x = pt ? pt.x : player.x + Math.cos(player.a + Math.PI) * 50
    const z = pt ? pt.z : player.z + Math.sin(player.a + Math.PI) * 50
    const a = pt ? pt.a : player.a
    const v = chaseSpawn ? 22 : 11.5
    const y = api.C?.surf ? api.C.surf(x, z, player.y + 3) : player.y
    vis.group.position.set(x, y, z)
    vis.group.rotation.set(0, -a, 0)
    state.group.add(vis.group)
    return {
      x, y, z, a, v, ...vis,
      edgeIdx: pt ? pt.edgeIdx : -1,
      dir: pt ? pt.dir : 1,
      s: pt ? pt.s : 0,
      lane: pt ? pt.lane : 0,
      phase: idx * 1.7,
      turnCd: 2 + idx * 1.3,
      cruiseDir: idx % 2 === 0 ? 1 : -1,
    }
  }

  function clearUnits() {
    for (const u of state.units) state.group?.remove(u.group)
    state.units = []
  }

  function trimToPatrolCount() {
    while (state.units.length > PATROL_COUNT) {
      const u = state.units.pop()
      state.group?.remove(u.group)
    }
  }

  Street.startPursuit = (heatLvl = 1) => {
    if (!state.enabled || !state.pursuitEnabled) return
    const api = window.__g
    if (!api?.P || !api?.THREE || !api?.scene) return
    state.heat = Math.max(state.heat, clamp(Math.round(heatLvl), 1, 5))
    if (!state.active) {
      state.active = true
      state.evadeProg = 0
      state.bustedProg = 0
    }
    const targetCount = Math.min(MAX_PURSUIT_UNITS, 1 + Math.floor(state.heat * 0.85))
    while (state.units.length < targetCount) {
      state.units.push(spawnUnit(api, api.P, state.units.length, true))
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
    if (state.enabled) trimToPatrolCount()
    else clearUnits()
    const el = document.getElementById('uPursuitHud')
    if (el) el.classList.remove('open')
  }

  Street.setPoliceEnabled = (on) => {
    state.enabled = !!on
    try { localStorage.byPolice = on ? '1' : '0' } catch {}
    if (!on) {
      state.pursuitEnabled = false
      try { localStorage.byPursuit = '0' } catch {}
      Street.stopPursuit(false)
    }
    window.__g?.toast?.(
      on ? 'Патрули ДАІ: ВКЛ' : 'Патрули ДАІ: ВЫКЛ',
      on ? 'Патрули спокойно ездят по улицам Минска' : 'Машины ДАІ убраны с улиц',
      1.8,
    )
    Street.syncPoliceUI?.()
  }

  Street.setPursuitMode = (on) => {
    state.pursuitEnabled = !!on
    try { localStorage.byPursuit = on ? '1' : '0' } catch {}
    if (on && !state.enabled) {
      state.enabled = true
      try { localStorage.byPolice = '1' } catch {}
    }
    if (!on) {
      Street.stopPursuit(false)
      window.__g?.toast?.('Погоня ДАІ: ВЫКЛ', 'Полиция просто спокойно ездит по городу', 2.0)
    } else {
      window.__g?.toast?.('🚨 Погоня ДАІ: ВКЛ', 'Разгон >145 км/ч или ДТП запускают погоню', 2.2)
    }
    Street.syncPoliceUI?.()
  }

  Street.syncPoliceUI = () => {
    const b = document.getElementById('uPopCop')
    if (b) {
      b.textContent = state.pursuitEnabled ? '🚨 Погоня ДАІ: ВКЛ' : '🛡 Погоня ДАІ: ВЫКЛ'
      b.classList.toggle('on', state.pursuitEnabled)
    }
    const tc = document.getElementById('uTogCop')
    if (tc) {
      tc.textContent = state.enabled ? 'ВКЛ' : 'ВЫКЛ'
      tc.classList.toggle('on', state.enabled)
    }
    const tp = document.getElementById('uTogPursuit')
    if (tp) {
      tp.textContent = state.pursuitEnabled ? 'ВКЛ' : 'ВЫКЛ'
      tp.classList.toggle('on', state.pursuitEnabled)
    }
  }

  const prevOnCol = Street.onCollision
  Street.onCollision = (impact) => {
    prevOnCol?.(impact)
    if (state.enabled && state.pursuitEnabled && impact > 5.5) {
      Street.startPursuit(Math.min(5, Math.max(1, state.heat + (impact > 11 ? 1 : 0))))
    }
  }

  // Strict OSM road-graph patrolling AI: stays 100% glued to real paved road lanes (ZERO sidewalk/grass/building drift!)
  function stepCruiserPatrol(api, u, p, dt, now) {
    const C = api.C
    ensureRoadGraph(C)

    const relocate = () => {
      const pt = findRoadEdgeSpawn(api, p.x, p.z, 75, 165, p.a + (Math.random() - 0.5) * 2.6)
      if (!pt) { u.group.visible = false; return false }
      u.x = pt.x; u.z = pt.z; u.a = pt.a; u.edgeIdx = pt.edgeIdx; u.dir = pt.dir; u.s = pt.s; u.lane = pt.lane; u.v = 11.0
      u.y = C.surf(u.x, u.z, p.y + 4)
      u.group.visible = true
      return true
    }

    if (u.edgeIdx < 0 || !C?.edges?.[u.edgeIdx]) {
      if (!relocate()) return
    }

    // Check distance to player ahead to yield smoothly
    let targetV = 12.2 // ~44 km/h calm city patrol
    const dist = Math.hypot(u.x - p.x, u.z - p.z)
    if (dist < 24 && !Street.onFoot?.active) {
      const ca = Math.cos(u.a), sa = Math.sin(u.a)
      const dx = p.x - u.x, dz = p.z - u.z
      const fwd = dx * ca + dz * sa, lat = Math.abs(-dx * sa + dz * ca)
      if (fwd > 0 && fwd < 18 && lat < 2.6) targetV = fwd < 8 ? 0 : Math.min(targetV, (fwd - 6) * 0.9)
    }

    u.v += (targetV - u.v) * Math.min(1, dt * (targetV < u.v ? 4.2 : 1.6))
    if (targetV === 0 && u.v < 0.15) u.v = 0
    u.s += u.v * dt

    const curLen = edgeLen(C, u.edgeIdx)
    if (u.s >= curLen) {
      const nxt = pickNextEdge(C, u.edgeIdx, u.dir)
      if (!nxt) { if (!relocate()) return }
      else {
        u.s = Math.max(0, u.s - curLen)
        u.edgeIdx = nxt[0]
        u.dir = nxt[1]
        u.lane = 0
      }
    }

    const pt = sampleEdgeLane(C, u.edgeIdx, u.dir, u.s, u.lane)
    if (!pt || (C.blAt && C.blAt(pt.x, pt.z, 1.0) >= 0) || (C.roadDist && C.roadDist(pt.x, pt.z) > 1.2)) {
      if (!relocate()) return
    } else {
      const kPos = 1 - Math.exp(-14 * dt)
      u.x += (pt.x - u.x) * kPos
      u.z += (pt.z - u.z) * kPos
      // Hard clamp strictly onto asphalt lane
      if (Math.hypot(pt.x - u.x, pt.z - u.z) > Math.max(0.5, pt.hw - 1.05)) {
        u.x = pt.x; u.z = pt.z
      }
      let da = pt.a - u.a
      while (da > Math.PI) da -= Math.PI * 2
      while (da < -Math.PI) da += Math.PI * 2
      u.a += da * (1 - Math.exp(-10 * dt))
      u.y = C.surf(u.x, u.z, u.y + 2.5)
    }

    // Recycle smoothly onto another real road if player drove far away
    if (Math.hypot(u.x - p.x, u.z - p.z) > 270) {
      relocate()
    }

    u.group.visible = true
    u.group.position.set(u.x, u.y, u.z)
    u.group.rotation.set(0, -u.a, 0)

    // Peaceful cruising: gentle dim blue patrol beacon (no flashing red strobe, no siren!)
    const night = api.U?.uNight?.value ?? 0
    const pulse = night > 0.4 ? (Math.sin(now * 2.6 + u.phase) > 0.65) : false
    u.redMat.color.setHex(0x420a0d)
    u.blueMat.color.setHex(pulse ? 0x1878e8 : 0x0c2e64)
    u.sprR.visible = false
    u.sprB.visible = pulse
    if (api.li && night > 0.4 && dist < 110) {
      api.li.add(u.x, u.z, u.a, 5.2, 5.2, 0, 0.08, 0.16, 0.55)
    }
  }

  Street.updatePolice = (p, dt) => {
    const api = window.__g
    if (!api || api.S.mode !== 'play' || !state.enabled) {
      Street._sirenLevel = 0
      return
    }
    if (state.group) state.group.visible = true

    // Always maintain peaceful patrolling cruisers around the player
    if (!state.active) {
      while (state.units.length < PATROL_COUNT) {
        state.units.push(spawnUnit(api, p, state.units.length, false))
      }
      trimToPatrolCount()
    }

    const now = performance.now() * 0.001
    const kmh = Math.abs(p.v || 0) * 3.6

    // Only escalate into chase if Pursuit Mode is explicitly ENABLED!
    if (state.pursuitEnabled && !Street.onFoot?.active) {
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
    } else if (state.active) {
      Street.stopPursuit(false)
    }

    // Peaceful ambient patrol mode
    if (!state.active || !state.pursuitEnabled) {
      Street._sirenLevel = 0
      for (const u of state.units) stepCruiserPatrol(api, u, p, dt, now)
      syncHUD(999)
      return
    }

    // Active NFS: Most Wanted Pursuit Mode — strictly road-graph routed & building-safe (NEVER drives through buildings or off-road!)
    let closest = 1e9
    const topCopSpeed = 42 + state.heat * 7.5
    const C = api.C
    ensureRoadGraph(C)

    for (let i = 0; i < state.units.length; i++) {
      const u = state.units[i]
      const dist = Math.hypot(p.x - u.x, p.z - u.z)
      if (dist < closest) closest = dist

      const targetV = dist > 90 ? topCopSpeed * 1.1 : dist < 10 ? Math.max(8, Math.abs(p.v || 0) * 0.92) : topCopSpeed
      u.v += (targetV - u.v) * Math.min(1, dt * 2.2)

      // Follow real OSM road graph toward player (zero cutting through buildings or grass!)
      if (u.edgeIdx < 0 || !C?.edges?.[u.edgeIdx] || dist > 270) {
        const sp = findRoadEdgeSpawn(api, p.x, p.z, 75, 145, p.a + Math.PI + (i - 1) * 0.4)
        if (sp) {
          u.x = sp.x; u.z = sp.z; u.a = sp.a; u.edgeIdx = sp.edgeIdx; u.dir = sp.dir; u.s = sp.s; u.lane = 0
        }
      }

      if (u.edgeIdx >= 0 && C?.edges?.[u.edgeIdx]) {
        u.s += u.v * dt
        const curLen = edgeLen(C, u.edgeIdx)
        if (u.s >= curLen) {
          const nxt = pickNextEdge(C, u.edgeIdx, u.dir, p.x, p.z)
          if (nxt) {
            u.s = Math.max(0, u.s - curLen)
            u.edgeIdx = nxt[0]
            u.dir = nxt[1]
            u.lane = 0
          } else {
            u.s = Math.max(0, curLen - 1)
            u.dir = -u.dir
          }
        }
        const pt = sampleEdgeLane(C, u.edgeIdx, u.dir, u.s, u.lane)
        if (pt && (!C.blAt || C.blAt(pt.x, pt.z, 1.0) < 0)) {
          // Allow slight tactical lane-shift within the road width when closing in on player
          let tx = pt.x, tz = pt.z
          if (dist < 35 && C.roadDist && C.roadDist(p.x, p.z) < 2.5) {
            const flank = i === 0 ? 0 : (i % 2 ? 1 : -1) * Math.min(2.2, Math.max(0, pt.hw - 1.4))
            const candX = pt.x - Math.sin(pt.a) * flank, candZ = pt.z + Math.cos(pt.a) * flank
            if (C.roadDist(candX, candZ) <= 0.5 && C.blAt(candX, candZ, 1.0) < 0) { tx = candX; tz = candZ }
          }
          u.x += (tx - u.x) * (1 - Math.exp(-14 * dt))
          u.z += (tz - u.z) * (1 - Math.exp(-14 * dt))
          if (C.roadDist && C.roadDist(u.x, u.z) > 1.2) { u.x = pt.x; u.z = pt.z }
          let da = pt.a - u.a
          while (da > Math.PI) da -= Math.PI * 2
          while (da < -Math.PI) da += Math.PI * 2
          u.a += da * (1 - Math.exp(-10 * dt))
        }
      }
      u.y = C?.surf ? C.surf(u.x, u.z, p.y + 4) : p.y

      const curDist = Math.hypot(u.x - p.x, u.z - p.z)
      if (curDist < 5.2 && !Street.onFoot?.active) {
        const nx = (u.x - p.x) / Math.max(0.4, curDist)
        const nz = (u.z - p.z) / Math.max(0.4, curDist)
        const push = 5.2 - curDist
        const px2 = u.x + nx * push * 0.85, pz2 = u.z + nz * push * 0.85
        if (!C?.blAt || (C.blAt(px2, pz2, 1.0) < 0 && C.roadDist(px2, pz2) <= 1.2)) {
          u.x = px2; u.z = pz2
        }
        p.vx -= nx * 9 * dt
        p.vz -= nz * 9 * dt
      }

      u.group.visible = true
      u.group.position.set(u.x, u.y, u.z)
      u.group.rotation.set(0, -u.a, 0)

      const redOn = Math.floor(now * 9 + u.phase) % 2 === 0
      u.redMat.color.setHex(redOn ? 0xff1e24 : 0x3a080a)
      u.blueMat.color.setHex(!redOn ? 0x1888ff : 0x061c3a)
      u.sprR.visible = redOn
      u.sprB.visible = !redOn
      if (api.li && dist < 130) {
        api.li.add(u.x, u.z, u.a, 8.5, 8.5, 0, redOn ? 2.2 : 0.15, 0.25, !redOn ? 2.2 : 0.15)
      }
    }

    Street._sirenLevel = clamp(1 - closest / 150, 0, 1)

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
