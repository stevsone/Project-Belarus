// Real-Time Online Free-Roam Multiplayer Client (WebSocket + 3D GLB Remote Cars + Chat + Teleport)
;(() => {
  let ws = null,
    myId = null,
    room = 'minsk-1',
    nick = 'Stevone',
    connected = false,
    sendAccum = 0

  const peers = new Map() // id -> { group, model, carId, nick, target, cur, tag }
  const glbCache = new Map()
  let peersGroup = null

  function makeTagSprite(T, text, rankColor = '#00e8ff') {
    const c = document.createElement('canvas')
    c.width = 512; c.height = 112
    const g = c.getContext('2d')
    g.fillStyle = 'rgba(6, 12, 26, 0.84)'
    g.strokeStyle = rankColor
    g.lineWidth = 5
    g.beginPath()
    g.roundRect(14, 16, 484, 80, 18)
    g.fill()
    g.stroke()
    g.fillStyle = '#ffffff'
    g.font = '800 42px Unbounded, Arial, sans-serif'
    g.textAlign = 'center'
    g.textBaseline = 'middle'
    g.fillText(text.slice(0, 18), 256, 58)
    const tex = new T.CanvasTexture(c)
    const sp = new T.Sprite(new T.SpriteMaterial({ map: tex, transparent: true, depthWrite: false }))
    sp.scale.set(2.8, 0.62, 1)
    sp.position.set(0, 2.15, 0)
    return sp
  }

  async function loadPeerCar(carId) {
    const api = window.__g
    if (!api?.GLTF || !api?.THREE) return null
    const T = api.THREE
    if (glbCache.has(carId)) return glbCache.get(carId).clone(true)
    const spec = Street.cars.find((c) => c.id === carId) || Street.cars[0]
    try {
      const gltf = await api.GLTF.loadAsync(spec.glb)
      const scene = gltf.scene
      scene.updateMatrixWorld(true)
      const box = new T.Box3().setFromObject(scene)
      const sz = box.getSize(new T.Vector3())
      const wrap = new T.Group()
      // Rotate +Z forward -> +X forward
      if (sz.z > sz.x) scene.rotation.y = Math.PI / 2
      wrap.add(scene)
      wrap.updateMatrixWorld(true)
      const box2 = new T.Box3().setFromObject(wrap)
      const sz2 = box2.getSize(new T.Vector3())
      const ctr = box2.getCenter(new T.Vector3())
      const sc = spec.body.L / (sz2.x || 4.5)
      scene.scale.multiplyScalar(sc)
      scene.position.set(-ctr.x * sc, -box2.min.y * sc, -ctr.z * sc)
      wrap.traverse((o) => {
        if (o.isMesh) {
          o.layers.enable(1)
          o.frustumCulled = false
        }
      })
      glbCache.set(carId, wrap)
      return wrap.clone(true)
    } catch {
      // Lightweight fallback box if GLB fails
      const m = new T.Mesh(
        new T.BoxGeometry(4.4, 1.25, 1.85),
        new T.MeshStandardMaterial({ color: spec.color, roughness: 0.25, metalness: 0.4 }),
      )
      m.position.y = 0.72
      return m
    }
  }

  function ensurePeer(id, peerNick, carId) {
    const api = window.__g
    if (!api?.THREE || !api?.scene) return null
    const T = api.THREE
    if (!peersGroup) {
      peersGroup = new T.Group()
      peersGroup.name = 'onlinePeers'
      api.scene.add(peersGroup)
    }
    let p = peers.get(id)
    if (!p) {
      const group = new T.Group()
      const tag = makeTagSprite(T, peerNick || 'Игрок')
      group.add(tag)
      peersGroup.add(group)
      p = {
        id,
        nick: peerNick || 'Игрок',
        carId: null,
        group,
        carNode: null,
        tag,
        cur: { x: 0, y: 0, z: 0, a: 0, ox: 0, oz: 0 },
        target: { x: 0, y: 0, z: 0, a: 0, ox: 0, oz: 0, neon: 0, br: 0 },
        ready: false,
      }
      peers.set(id, p)
    }
    if (carId && p.carId !== carId) {
      p.carId = carId
      loadPeerCar(carId).then((node) => {
        if (!node || !peers.has(id)) return
        if (p.carNode) p.group.remove(p.carNode)
        p.carNode = node
        p.group.add(node)
      })
    }
    return p
  }

  function removePeer(id) {
    const p = peers.get(id)
    if (!p) return
    peersGroup?.remove(p.group)
    peers.delete(id)
  }

  function appendChat(author, text, sys = false) {
    const log = document.querySelector('#uChatLog')
    if (!log) return
    const row = document.createElement('div')
    row.innerHTML = sys
      ? `<span style="color:var(--u-lime)">★ ${text}</span>`
      : `<b style="color:var(--u-cyan)">${author}:</b> <span></span>`
    if (!sys) row.querySelector('span').textContent = text
    log.append(row)
    while (log.children.length > 40) log.firstChild.remove()
    log.scrollTop = log.scrollHeight
  }

  function renderRoster(list = []) {
    const cnt = document.querySelector('#uPlayerCount')
    const box = document.querySelector('#uPlayerList')
    const lbl = document.querySelector('#uNetLbl')
    const dot = document.querySelector('#uNetDot')
    if (cnt) cnt.textContent = String(list.length)
    if (dot) dot.classList.toggle('on', connected)
    if (lbl) lbl.textContent = connected ? `Онлайн (${list.length})` : 'Онлайн'
    if (!box) return
    if (!list.length) {
      box.innerHTML = '<div style="color:var(--u-dim);font-size:13px">Никого нет в комнате — пригласите друзей по ссылке!</div>'
      return
    }
    box.innerHTML = list
      .map((pl) => {
        const carName = Street.cars.find((c) => c.id === pl.car)?.name || pl.car
        const isMe = pl.id === myId
        return `
          <div class="u-player-row">
            <div><b>${pl.nick}${isMe ? ' (Вы)' : ''}</b><div style="font-size:11.5px;color:var(--u-dim)">${carName}</div></div>
            ${isMe ? '<span style="color:var(--u-lime);font-size:12px">В сети</span>' : `<button class="u-mini-btn" style="flex:none;padding:6px 10px" data-tp="${pl.id}">Телепорт</button>`}
          </div>`
      })
      .join('')
    box.querySelectorAll('[data-tp]').forEach((btn) => {
      btn.onclick = () => {
        const target = peers.get(Number(btn.dataset.tp))
        const api = window.__g
        if (!target || !api?.travel) return
        const wx = target.target.x + (target.target.ox || 0)
        const wz = target.target.z + (target.target.oz || 0)
        api.travel(wx, wz, { name: 'К игроку ' + target.nick, snap: true })
        document.querySelector('#go')?.click()
      }
    })
  }

  function connect() {
    disconnect(false)
    const status = document.querySelector('#uNetStatus')
    const nickIn = document.querySelector('#uNick')
    const roomIn = document.querySelector('#uRoom')
    nick = (nickIn?.value || localStorage.byNick || 'Stevone').trim().slice(0, 18) || 'Stevone'
    room = (roomIn?.value || localStorage.byRoom || 'minsk-1').trim().slice(0, 20) || 'minsk-1'
    try {
      localStorage.byNick = nick
      localStorage.byRoom = room
    } catch {}
    const proto = location.protocol === 'https:' ? 'wss:' : 'ws:'
    const customWs = new URLSearchParams(location.search).get('ws')
    const wsUrl = customWs || `${proto}//${location.host}/ws`
    if (status) status.textContent = 'Подключение к ' + wsUrl + '...'
    try {
      ws = new WebSocket(wsUrl)
    } catch {
      if (status) status.textContent = 'Онлайн недоступен в автономном режиме (откройте через сервер).'
      return
    }
    ws.onopen = () => {
      connected = true
      ws.send(JSON.stringify({ t: 'join', nick, room }))
      if (status) status.textContent = `Подключено к комнате «${room}» как ${nick}`
      appendChat('', `Вы вошли в комнату «${room}»`, true)
    }
    ws.onmessage = (ev) => {
      let m
      try {
        m = JSON.parse(ev.data)
      } catch {
        return
      }
      if (m.t === 'welcome') {
        myId = m.id
        renderRoster(m.players || [])
      } else if (m.t === 'join') {
        renderRoster(m.players || [])
        appendChat('', `${m.nick} присоединился к заезду`, true)
      } else if (m.t === 'leave') {
        removePeer(m.id)
        renderRoster(m.players || [])
        appendChat('', `${m.nick} покинул город`, true)
      } else if (m.t === 'chat') {
        appendChat(m.nick, m.text, false)
      } else if (m.t === 'state') {
        const p = ensurePeer(m.id, m.nick, m.car)
        if (!p) return
        Object.assign(p.target, m)
        if (!p.ready) {
          Object.assign(p.cur, m)
          p.ready = true
        }
      }
    }
    ws.onclose = () => {
      connected = false
      for (const id of [...peers.keys()]) removePeer(id)
      renderRoster([])
      if (status) status.textContent = 'Отключено от сервера'
    }
    ws.onerror = () => {
      if (status) status.textContent = 'Сервер WebSocket не отвечает (запустите через Играть.command / server.mjs)'
    }
  }

  function disconnect(clearMsg = true) {
    if (ws) {
      try {
        ws.close()
      } catch {}
      ws = null
    }
    connected = false
    for (const id of [...peers.keys()]) removePeer(id)
    renderRoster([])
    const status = document.querySelector('#uNetStatus')
    if (clearMsg && status) status.textContent = 'Отключено'
  }

  Street.initMultiplayer = () => {
    const nickIn = document.querySelector('#uNick')
    const roomIn = document.querySelector('#uRoom')
    if (nickIn) nickIn.value = localStorage.byNick || 'Stevone'
    if (roomIn) roomIn.value = localStorage.byRoom || 'minsk-1'
    const btnJoin = document.querySelector('#uNetJoin')
    const btnLeave = document.querySelector('#uNetLeave')
    if (btnJoin) btnJoin.onclick = connect
    if (btnLeave) btnLeave.onclick = () => disconnect(true)

    const form = document.querySelector('#uChatForm')
    const input = document.querySelector('#uChatIn')
    if (form && input) {
      input.addEventListener('keydown', (e) => e.stopPropagation())
      form.onsubmit = (e) => {
        e.preventDefault()
        const text = input.value.trim()
        if (!text) return
        input.value = ''
        if (connected && ws?.readyState === 1) {
          ws.send(JSON.stringify({ t: 'chat', text }))
        } else {
          appendChat(nick, text + ' (локально — войдите в Онлайн)', false)
        }
      }
    }
    // Auto-connect silently if hosted via HTTP(S) server
    if (/^https?:/.test(location.protocol)) {
      setTimeout(() => {
        if (!connected && !ws) connect()
      }, 1500)
    }
  }

  Street.updateMultiplayer = (dt) => {
    const api = window.__g
    if (!api?.P || !api?.C) return
    const P = api.P,
      C = api.C
    if (connected && ws?.readyState === 1) {
      sendAccum += dt
      if (sendAccum >= 0.05) {
        sendAccum = 0
        ws.send(
          JSON.stringify({
            t: 'state',
            x: +P.x.toFixed(2),
            y: +P.y.toFixed(2),
            z: +P.z.toFixed(2),
            a: +P.a.toFixed(3),
            v: +(P.v || 0).toFixed(2),
            car: P.sp.id,
            paint: P.sp.setup.paint,
            neon: P.sp.setup.neon || 0,
            br: P.br ? 1 : 0,
            ox: C.ox || 0,
            oz: C.oz || 0,
          }),
        )
      }
    }

    // Smoothly interpolate all remote 3D peer cars in local coordinate frame
    const k = Math.min(1, dt * 11)
    const night = api.U?.uNight?.value ?? 0
    for (const p of peers.values()) {
      if (!p.ready) continue
      const tx = p.target.x + (p.target.ox || 0) - (C.ox || 0)
      const tz = p.target.z + (p.target.oz || 0) - (C.oz || 0)
      const ty = p.target.y
      p.cur.x += (tx - p.cur.x) * k
      p.cur.y += (ty - p.cur.y) * k
      p.cur.z += (tz - p.cur.z) * k
      // Shortest angle wrap
      let da = p.target.a - p.cur.a
      while (da > Math.PI) da -= Math.PI * 2
      while (da < -Math.PI) da += Math.PI * 2
      p.cur.a += da * k
      const dist = Math.hypot(p.cur.x - P.x, p.cur.z - P.z)
      p.group.visible = dist < 1200
      if (!p.group.visible) continue
      p.group.position.set(p.cur.x, p.cur.y, p.cur.z)
      p.group.rotation.set(0, -p.cur.a, 0)
      if (night > 0.35 && dist < 180 && api.li) {
        const ca = Math.cos(p.cur.a), sa = Math.sin(p.cur.a)
        api.li.head(p.cur.x + ca * 2.4, p.cur.z + sa * 2.4, p.cur.a, 34, 1.0)
      }
    }
  }
})()
