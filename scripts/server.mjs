import { createServer } from 'node:http'
import { createReadStream, statSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { networkInterfaces } from 'node:os'
import { resolve, sep, extname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../public/', import.meta.url))
const PORT = Number(process.env.PORT || 5188)
const HOST = process.env.HOST || '0.0.0.0'

const types = {
  '.html': 'text/html;charset=utf-8',
  '.js': 'text/javascript;charset=utf-8',
  '.css': 'text/css;charset=utf-8',
  '.json': 'application/json;charset=utf-8',
  '.webp': 'image/webp',
  '.glb': 'model/gltf-binary',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.m4a': 'audio/mp4',
  '.mp3': 'audio/mpeg',
  '.ogg': 'audio/ogg',
  '.wav': 'audio/wav',
}

// ===== Zero-dependency RFC 6455 WebSocket Multiplayer Server =====
const rooms = new Map() // roomName -> Map<id, client>
let nextClientId = 1

function wsSendFrame(socket, text) {
  if (socket.destroyed || !socket.writable) return
  const payload = Buffer.from(text, 'utf8')
  const len = payload.length
  let header
  if (len < 126) {
    header = Buffer.from([0x81, len])
  } else if (len < 65536) {
    header = Buffer.alloc(4)
    header[0] = 0x81
    header[1] = 126
    header.writeUInt16BE(len, 2)
  } else {
    header = Buffer.alloc(10)
    header[0] = 0x81
    header[1] = 127
    header.writeBigUInt64BE(BigInt(len), 2)
  }
  try {
    socket.write(Buffer.concat([header, payload]))
  } catch {}
}

function broadcast(roomName, msgObj, exceptId = null) {
  const room = rooms.get(roomName)
  if (!room) return
  const data = JSON.stringify(msgObj)
  for (const [id, c] of room) {
    if (id !== exceptId) wsSendFrame(c.socket, data)
  }
}

function roomRoster(roomName) {
  const room = rooms.get(roomName)
  if (!room) return []
  return [...room.values()].map((c) => ({
    id: c.id,
    nick: c.nick,
    car: c.state?.car || 'e46',
    x: c.state?.x || 0,
    z: c.state?.z || 0,
    ox: c.state?.ox || 0,
    oz: c.state?.oz || 0,
  }))
}

function removeClient(client) {
  if (!client.room) return
  const room = rooms.get(client.room)
  if (room) {
    room.delete(client.id)
    broadcast(client.room, { t: 'leave', id: client.id, nick: client.nick, players: roomRoster(client.room) })
    if (room.size === 0) rooms.delete(client.room)
  }
  client.room = null
}

function handleMessage(client, raw) {
  let msg
  try {
    msg = JSON.parse(raw)
  } catch {
    return
  }
  if (msg.t === 'join') {
    removeClient(client)
    const rname = String(msg.room || 'minsk-1').trim().slice(0, 24) || 'minsk-1'
    client.nick = String(msg.nick || 'Игрок').trim().slice(0, 18) || 'Игрок'
    client.room = rname
    if (!rooms.has(rname)) rooms.set(rname, new Map())
    rooms.get(rname).set(client.id, client)
    wsSendFrame(
      client.socket,
      JSON.stringify({ t: 'welcome', id: client.id, room: rname, players: roomRoster(rname) }),
    )
    broadcast(
      rname,
      { t: 'join', id: client.id, nick: client.nick, players: roomRoster(rname) },
      client.id,
    )
  } else if (msg.t === 'state' && client.room) {
    client.state = msg
    broadcast(client.room, { ...msg, id: client.id, nick: client.nick }, client.id)
  } else if (msg.t === 'chat' && client.room) {
    const text = String(msg.text || '').trim().slice(0, 120)
    if (!text) return
    broadcast(client.room, { t: 'chat', id: client.id, nick: client.nick, text })
  } else if (msg.t === 'ping') {
    wsSendFrame(client.socket, '{"t":"pong"}')
  }
}

const server = createServer((req, res) => {
  try {
    const urlPath = decodeURIComponent(new URL(req.url, 'http://127.0.0.1').pathname)
    if (urlPath === '/api/health') {
      const online = [...rooms.values()].reduce((a, r) => a + r.size, 0)
      const body = JSON.stringify({ ok: true, rooms: rooms.size, online })
      res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' })
      res.end(body)
      return
    }
    const f = resolve(root, '.' + urlPath.replace(/^\/$/, '/index.html'))
    if (!f.startsWith(root)) throw Error()
    const st = statSync(f)
    if (!st.isFile()) throw Error()
    const mime = types[extname(f)] || 'application/octet-stream'
    const cache = f.includes(sep + 'data' + sep) || f.includes(sep + 'blacklist' + sep) || f.includes(sep + 'audio' + sep) || f.includes(sep + 'load' + sep)
      ? 'public,max-age=86400'
      : 'no-store'
    const range = req.headers.range
    if (range) {
      const m = /^bytes=(\d*)-(\d*)$/.exec(range)
      if (!m) {
        res.writeHead(416, { 'Content-Range': `bytes */${st.size}` })
        res.end()
        return
      }
      const start = m[1] ? Number(m[1]) : Math.max(0, st.size - Number(m[2]))
      const end = m[1] && m[2] ? Math.min(st.size - 1, Number(m[2])) : st.size - 1
      if (isNaN(start) || isNaN(end) || start > end || start >= st.size) {
        res.writeHead(416, { 'Content-Range': `bytes */${st.size}` })
        res.end()
        return
      }
      res.writeHead(206, {
        'Content-Type': mime,
        'Cache-Control': cache,
        'Accept-Ranges': 'bytes',
        'Content-Range': `bytes ${start}-${end}/${st.size}`,
        'Content-Length': end - start + 1,
        'X-Content-Type-Options': 'nosniff',
      })
      if (req.method === 'HEAD') { res.end(); return }
      createReadStream(f, { start, end }).on('error', () => res.destroy()).pipe(res)
      return
    }
    res.writeHead(200, {
      'Content-Type': mime,
      'Cache-Control': cache,
      'Accept-Ranges': 'bytes',
      'X-Content-Type-Options': 'nosniff',
      'Content-Length': st.size,
    })
    if (req.method === 'HEAD') {
      res.end()
      return
    }
    createReadStream(f)
      .on('error', () => res.destroy())
      .pipe(res)
  } catch {
    res.writeHead(404)
    res.end()
  }
})

server.on('upgrade', (req, socket) => {
  const path = (req.url || '/').split('?')[0]
  if (path !== '/ws' && path !== '/') {
    socket.destroy()
    return
  }
  const key = req.headers['sec-websocket-key']
  if (!key) {
    socket.destroy()
    return
  }
  socket.setNoDelay(true)
  const accept = createHash('sha1')
    .update(key + '258EAFA5-E914-47DA-95CA-C5AB0DC85B11')
    .digest('base64')
  socket.write(
    'HTTP/1.1 101 Switching Protocols\r\n' +
      'Upgrade: websocket\r\n' +
      'Connection: Upgrade\r\n' +
      `Sec-WebSocket-Accept: ${accept}\r\n\r\n`,
  )
  const client = { id: nextClientId++, nick: 'Игрок', room: null, socket, state: null }
  const keepalive = setInterval(() => {
    if (socket.destroyed) return clearInterval(keepalive)
    try {
      socket.write(Buffer.from([0x89, 0]))
    } catch {}
  }, 30000)
  const cleanup = () => {
    clearInterval(keepalive)
    removeClient(client)
  }
  let buf = Buffer.alloc(0)

  socket.on('data', (chunk) => {
    buf = Buffer.concat([buf, chunk])
    while (buf.length >= 2) {
      const opcode = buf[0] & 0x0f
      const masked = (buf[1] & 0x80) !== 0
      let len = buf[1] & 0x7f
      let off = 2
      if (len === 126) {
        if (buf.length < 4) return
        len = buf.readUInt16BE(2)
        off = 4
      } else if (len === 127) {
        if (buf.length < 10) return
        len = Number(buf.readBigUInt64BE(2))
        off = 10
      }
      const need = off + (masked ? 4 : 0) + len
      if (buf.length < need) return
      let payload = buf.subarray(off + (masked ? 4 : 0), need)
      if (masked) {
        const mask = buf.subarray(off, off + 4)
        const unmasked = Buffer.alloc(len)
        for (let i = 0; i < len; i++) unmasked[i] = payload[i] ^ mask[i & 3]
        payload = unmasked
      }
      buf = buf.subarray(need)
      if (opcode === 0x8) {
        cleanup()
        socket.end()
        return
      }
      if (opcode === 0x9) {
        try {
          socket.write(Buffer.from([0x8a, 0]))
        } catch {}
        continue
      }
      if (opcode === 0xa) continue
      if (opcode === 0x1) {
        handleMessage(client, payload.toString('utf8'))
      }
    }
  })

  socket.on('close', cleanup)
  socket.on('error', cleanup)
})

server.listen(PORT, HOST, () => {
  console.log(`\nPROJECT BELARUS  http://127.0.0.1:${PORT}/`)
  const nets = networkInterfaces()
  for (const list of Object.values(nets)) {
    for (const info of list || []) {
      if (info.family === 'IPv4' && !info.internal) {
        console.log(`На телефоне (Wi-Fi): http://${info.address}:${PORT}/`)
      }
    }
  }
  console.log(`Онлайн мультиплеер (WebSocket): ws://127.0.0.1:${PORT}/ws\n`)
})
