// Car dimensions are in metres, nose +X, driver -Z. Keep model-space UV and vinyl
// coordinates intact when attaching meshes to moving parts.
;(() => {
  const cache = new Map()
  function texture(T, key, size, draw, linear = false) {
    if (cache.has(key)) return cache.get(key)
    const c = document.createElement('canvas')
    c.width = c.height = size
    const g = c.getContext('2d')
    draw(g, size)
    const t = new T.CanvasTexture(c)
    if (!linear) t.colorSpace = T.SRGBColorSpace
    t.anisotropy = 4
    t.wrapS = t.wrapT = T.RepeatWrapping
    cache.set(key, t)
    return t
  }

  function grain(T, kind) {
    return texture(
      T,
      kind,
      256,
      (g, n) => {
        const img = g.createImageData(n, n)
        let seed = 812
        for (let y = 0; y < n; y++)
          for (let x = 0; x < n; x++) {
            seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
            let v = 92 + (seed >>> 25)
            if (kind === 'weave') v = ((x >> 2) + (y >> 2)) & 2 ? 85 + 34 * (x % 4) : 30 + 30 * (y % 4)
            if (kind === 'leather' && x % 8 === 0 && y % 8 === (x & 8) >> 1) v = 5
            const i = (y * n + x) * 4
            img.data[i] = img.data[i + 1] = img.data[i + 2] = v
            img.data[i + 3] = 255
          }
        g.putImageData(img, 0, 0)
      },
      true,
    )
  }

  function material(T, color, roughness, metalness = 0, kind) {
    const m = new T.MeshStandardMaterial({ color, roughness, metalness, side: T.DoubleSide })
    if (kind) {
      m.bumpMap = grain(T, kind)
      m.bumpScale = kind === 'weave' ? 0.002 : 0.001
    }
    m.userData.workshop = true
    return m
  }
  function mesh(T, parent, geometry, mat, x, y, z) {
    const o = new T.Mesh(geometry, mat)
    o.position.set(x, y, z)
    o.layers.enable(1)
    parent.add(o)
    return o
  }
  // Rounded panels with continuous normals on the rolled edges.
  function pad(T, parent, mat, x, y, z, l, h, w, r = 0.015) {
    r = Math.min(r, l * 0.49, h * 0.49, w * 0.49)
    const geo = new T.BoxGeometry(l, h, w, 6, 6, 6)
    const a = geo.attributes.position,
      b = geo.attributes.normal
    const half = new T.Vector3(l * 0.5 - r, h * 0.5 - r, w * 0.5 - r),
      lo = half.clone().negate()
    const v = new T.Vector3(),
      c = new T.Vector3()
    for (let i = 0; i < a.count; i++) {
      v.fromBufferAttribute(a, i)
      for (const k of ['x', 'y', 'z']) {
        const u = Math.abs(v[k]) / (half[k] + r)
        v[k] = Math.sign(v[k]) * (u < 0.1 ? 0 : half[k] + (u * 3 - 2) * r)
      }
      c.copy(v).clamp(lo, half)
      v.sub(c).normalize()
      b.setXYZ(i, v.x, v.y, v.z)
      c.addScaledVector(v, r)
      a.setXYZ(i, c.x, c.y, c.z)
    }
    return mesh(T, parent, geo, mat, x, y, z)
  }

  // Split a packed multi-wheel mesh without discarding vertex colours, tangents or UVs.
  function partition(T, obj, classify) {
    const geo = obj.geometry,
      p = geo.attributes.position,
      idx = geo.index
    const bins = new Map(),
      a = new T.Vector3(),
      b = new T.Vector3(),
      c = new T.Vector3()
    for (let i = 0; i < (idx?.count || p.count); i += 3) {
      const x = idx ? idx.getX(i) : i,
        y = idx ? idx.getX(i + 1) : i + 1,
        z = idx ? idx.getX(i + 2) : i + 2
      a.fromBufferAttribute(p, x)
        .add(b.fromBufferAttribute(p, y))
        .add(c.fromBufferAttribute(p, z))
        .multiplyScalar(1 / 3)
      const key = classify(a)
      if (!bins.has(key)) bins.set(key, [])
      bins.get(key).push(x, y, z)
    }
    if (bins.size === 1) return [[bins.keys().next().value, obj]]
    const parts = []
    for (const [key, indices] of bins) {
      const g = new T.BufferGeometry(),
        o = obj.clone(false)
      const used = [...new Set(indices)],
        map = new Map(used.map((i, j) => [i, j]))
      for (const [name, attr] of Object.entries(geo.attributes)) {
        const sz = attr.itemSize,
          arr = new attr.array.constructor(used.length * sz)
        used.forEach((v, j) => {
          for (let k = 0; k < sz; k++)
            arr[j * sz + k] = attr.isInterleavedBufferAttribute
              ? attr.array[v * attr.data.stride + attr.offset + k]
              : attr.array[v * sz + k]
        })
        g.setAttribute(name, new T.BufferAttribute(arr, sz, attr.normalized))
      }
      g.setIndex(indices.map((v) => map.get(v)))
      o.geometry = g
      obj.parent.add(o)
      parts.push([key, o])
    }
    obj.removeFromParent()
    return parts
  }

  Street.shapeGSX = (parts) => {
    // Donor Eclipse. Lower the canopy and tail, draw out the nose, retain circular wheel arches.
    for (const { q } of parts) {
      const p = q.attributes.position
      for (let i = 0; i < p.count; i++) {
        const x = p.getX(i),
          y = p.getY(i),
          z = p.getZ(i)
        const roof = Math.max(0, y - 0.8),
          tip = Math.max(0, Math.abs(x) - 1.77)
        p.setXYZ(
          i,
          x - 0.22 * roof + 0.14 * tip,
          y - 0.22 * roof - 0.075 * tip * Math.min(y, 1),
          z * (1 - 0.09 * roof),
        )
      }
      q.computeVertexNormals()
      q.computeBoundingBox()
      q.computeBoundingSphere()
    }
  }

  Street.rigChassis = (car) => {
    const T = __g.THREE,
      { root, wheels } = car.model,
      id = car.sp.id
    if (!wheels.length) return
    for (const obj of [...root.children]) {
      if (!obj.isMesh) continue
      const tag = obj.userData.pbPart || '',
        m = obj.material,
        n = m.name || ''
      if (obj.geometry.attributes.uv) {
        for (const map of [m.map, m.normalMap, m.roughnessMap]) if (map) map.anisotropy = 4
        if (!m.bumpMap && !m.normalMap && /skin|leather|alcantara|carbon|tela|fabric|asiento|carpet/i.test(n)) {
          m.bumpMap = grain(T, /carbon/i.test(n) ? 'weave' : 'leather')
          m.bumpScale = 0.0008
        }
      }
      if (id === 'p997') {
        // The donor labels both halves of the front luggage lid as engine panels.
        if (tag === '__PB_HOOD__') obj.userData.pbPart = '__PB_TRUNK__'
        if (/GEO_Wing|GEO_Body_SUB2001/.test(obj.name)) obj.userData.pbPart = '__PB_HOOD__'
        if (!tag && /^EXT_Carpaint\.004$/.test(n) && /GEO_Body_SUB0001/.test(obj.name)) {
          for (const [rear, o] of partition(T, obj, (v) => v.x < -1.53 && v.y > 0.76 && Math.abs(v.z) < 0.55)) {
            if (rear) o.userData.pbPart = '__PB_HOOD__'
          }
        }
        // Keep the dashboard and tunnel fixed, move the actual inner panels.
        if (/^INT_/.test(n) && /GEO_Door/.test(obj.name)) {
          const bb = obj.geometry.boundingBox
          if (bb.min.z > 0.5 || bb.max.z < -0.5)
            obj.userData.pbPart = bb.min.z > 0.5 ? '__PB_DOOR_R__' : '__PB_DOOR_L__'
        }
      }
      if (tag.includes('DOOR') && (id === 'p997' || id === 'z350')) {
        const side = tag.includes('_L__') ? -1 : 1
        for (const [moving, o] of partition(T, obj, (v) => v.z * side > 0.52 && v.x > -0.68)) {
          if (!moving) {
            o.name = o.name.replace(/__PB_DOOR_[LR]__/gi, '')
            delete o.userData.pbPart
          }
        }
      }
      if ((id === 'eclipse95' || id === 'eclipse') && n === 'spopiler') obj.userData.pbPart = '__PB_TRUNK__'
      if (n === 'Material.015' && id === 'r34ff') {
        m.userData.caliperMat = true
        m.userData._origCaliperHex = 0xd81820
      }
      if (!/caliper|pinza|brembo|plaquette_de_frein|brake_disc|ext_disc|tire_valve|^frenos$/i.test(n)) continue
      const fixed = /caliper|pinza|brembo|plaquette_de_frein/i.test(n)
      if (fixed) {
        m.userData.caliperMat = true
        if (m.userData._origCaliperHex === undefined && m.color) m.userData._origCaliperHex = m.color.getHex()
      }
      for (const [w, o] of partition(T, obj, (v) =>
        wheels.find(
          (w) => w.f === +(v.x > 0) && w.z * v.z > 0 && Math.abs(v.x - w.x) < 0.36 && Math.abs(v.z - w.z) < 0.23,
        ),
      )) {
        if (!w) continue
        o.position.set(-w.x, -w.h.position.y, -w.z)
        ;(fixed ? w.h : w.m).add(o)
        if (fixed) w.caliper = true
        else if (!/valve/i.test(n)) w.rotor = true
      }
    }
    for (const w of wheels) wheelDetail(T, w, id)
  }

  function wheelDetail(T, w, id) {
    const s = Math.sign(w.z),
      r = w.r
    let edge = 0,
      smooth = false
    for (const m of w.m.children) {
      const g = m.geometry
      g.computeBoundingBox()
      const box = g.boundingBox
      if (/frenos|brake_disc|ext_disc|rotor/i.test(m.material.name)) {
        w.rotor = true
        continue
      }
      if (id === 'e46' && /1_car_paint\.00[45]/i.test(m.material?.name || '')) {
        // E46's factory red caliper mesh inside wheel — hide so Codex's tuned Brembo caliper sits cleanly with zero overlap!
        m.visible = false
        continue
      }
      const radius = (box.max.y - box.min.y) * 0.5
      if (radius < r * 0.93 || Math.abs(box.max.y + box.min.y) > 0.045) continue
      edge = Math.max(edge, s > 0 ? box.max.z : -box.min.z)
      // Some donors call both rubber and metal "Material.00x". A tyre has
      // an empty centre. Don't darken integrated wheel meshes or their hubs.
      const a = g.attributes.position
      let tyreOnly = true
      for (let i = 0; i < a.count; i++) {
        if (a.getX(i) ** 2 + a.getY(i) ** 2 < (r * 0.55) ** 2) {
          tyreOnly = false
          break
        }
      }
      if (tyreOnly) {
        const rubber = material(T, m.material.map ? 0x55575a : 0x212327, 0.81, 0.015)
        rubber.map = m.material.map
        rubber.normalMap = m.material.normalMap
        rubber.name = 'Road tyre'
        m.material = rubber
      }
      if (!m.material.normalMap && g.attributes.uv) {
        m.material.bumpMap = grain(T, 'rubber')
        m.material.bumpScale = 0.00065
        smooth = !m.material.map || g.attributes.position.count < 1600
      }
    }
    edge = Math.min(0.18, edge || w.w * 0.5)
    if (smooth) {
      const tyre = material(T, 0x26272a, 0.84, 0.025)
      tyre.bumpMap = texture(
        T,
        'tread',
        512,
        (g, n) => {
          g.fillStyle = '#c2c2c2'
          g.fillRect(0, 0, n, n)
          g.fillStyle = '#101010'
          for (let i = 1; i <= 4; i++) g.fillRect(0, (i * n) / 5 - 7, n, 14)
          g.lineWidth = 7
          g.strokeStyle = '#222'
          for (let i = -1; i < 10; i++)
            for (let j = 0; j < 5; j++) {
              g.beginPath()
              g.moveTo(i * 64, (j * n) / 5)
              g.lineTo(i * 64 + (j < 2 ? 36 : -36), ((j + 1) * n) / 5)
              g.stroke()
            }
        },
        true,
      )
      tyre.bumpMap.repeat.x = 9
      tyre.bumpScale = 0.003
      tyre.roughnessMap = tyre.bumpMap
      const ring = mesh(
        T,
        w.m,
        new T.CylinderGeometry(r + 0.0007, r + 0.0007, edge * 1.52, 96, 1, true),
        tyre,
        0,
        0,
        0,
      )
      ring.rotation.x = Math.PI / 2
    }
    const diskZ = s * Math.min(0.042, edge * 0.32)
    if (!w.rotor) {
      const steel = material(T, 0xe2e1de, 0.37, 0.69)
      steel.map = texture(T, 'rotor', 512, (g, n) => {
        g.translate(n / 2, n / 2)
        g.fillStyle = '#484b4f'
        g.fillRect(-256, -256, n, n)
        for (let i = 105; i < 257; i++) {
          let l = 58 + 8 * Math.sin(i * 1.05) + 5 * Math.cos(i * 0.32)
          g.strokeStyle = 'hsl(35 4% ' + l + '%)'
          g.lineWidth = 1.6
          g.beginPath()
          g.arc(0, 0, i, 0, Math.PI * 2)
          g.stroke()
        }
        g.fillStyle = '#161519'
        for (let j = 0; j < 28; j++) {
          g.rotate(Math.PI / 14)
          for (let k = 0; k < 4; k++) {
            g.beginPath()
            g.arc(144 + 30 * k, 2 * k * k, 5, 0, Math.PI * 2)
            g.fill()
          }
        }
      })
      mesh(T, w.m, new T.RingGeometry(r * 0.13, r * (w.f ? 0.57 : 0.52), 56), steel, 0, 0, diskZ)
    }
    if (!w.caliper && id !== 'z350') {
      const baseHex = id === 'gallardo' || id === 'p997' ? 0xf1af13 : 0xc9281a
      const enamel = material(T, baseHex, 0.27, 0.39)
      enamel.userData.caliperMat = true
      enamel.userData._origCaliperHex = baseHex
      pad(
        T,
        w.h,
        enamel,
        (w.f ? -1 : 1) * r * 0.466,
        0.014,
        diskZ + s * 0.013,
        0.082,
        r * 0.59,
        0.05,
        0.024,
      ).rotation.z = w.f ? -0.09 : 0.09
    }
    if (id === 'e46' || id === 'z350') {
      const steel = material(T, 0xc0c5cd, 0.26, 0.81)
      const charcoal = material(T, 0x15181c, 0.32, 0.55)
      const rim = w.m.children.find((m) => m.material.name === (id === 'e46' ? 'Material.008' : 'Material.002'))
      if (rim) {
        const pos = rim.geometry.attributes.position
        let outer = 0
        for (let i = 0; i < pos.count; i++) {
          if (Math.hypot(pos.getX(i), pos.getY(i)) < 0.075) outer = Math.max(outer, pos.getZ(i) * s)
        }
        if (outer > 0) {
          mesh(
            T,
            w.m,
            new T.CylinderGeometry(0.061, 0.061, 0.024, 36),
            charcoal,
            0,
            0,
            (outer - 0.01) * s,
          ).rotation.x = Math.PI / 2
          mesh(T, w.m, new T.TorusGeometry(0.026, 0.002, 6, 36), steel, 0, 0, (outer + 0.003) * s)
          for (let j = 0; j < 5; j++) {
            const angle = j * Math.PI * 0.4
            mesh(
              T,
              w.m,
              new T.CylinderGeometry(0.009, 0.009, 0.012, 6),
              steel,
              0.044 * Math.cos(angle),
              0.044 * Math.sin(angle),
              (outer + 0.005) * s,
            ).rotation.x = Math.PI / 2
          }
        }
      }
    }
    // Shallow moulded lettering. The annulus follows the outer shoulder of each tyre.
    const side = material(T, 0xffffff, 0.82)
    side.map = texture(T, 'sidewall', 1024, (g, n) => {
      g.translate(n / 2, n / 2)
      g.strokeStyle = '#36383c'
      g.lineWidth = 2
      for (const r of [424, 429, 481, 486]) {
        g.beginPath()
        g.arc(0, 0, r, 0, Math.PI * 2)
        g.stroke()
      }
      g.font = '900 30px sans-serif'
      g.textAlign = 'center'
      for (const text of ['S P O R T   •   R S', 'R A D I A L   XL']) {
        g.save()
        g.rotate(-text.length * 0.031)
        for (const a of text) {
          g.fillStyle = '#121316'
          g.fillText(a, 1, -440)
          g.fillStyle = '#525356'
          g.fillText(a, 0, -442)
          g.rotate(0.062)
        }
        g.restore()
        g.rotate(Math.PI)
      }
      for (let k = 0; k < 88; k++) {
        g.rotate(Math.PI / 44)
        if (Math.abs(Math.cos((k * Math.PI) / 44)) < 0.32) g.fillRect(-1, -470, 3, 28)
      }
    })
    side.alphaTest = 0.4
    const letters = mesh(T, w.m, new T.RingGeometry(r * 0.82, r * 0.965, 84), side, 0, 0, s * (edge + 0.001))
    if (s < 0) letters.rotation.y = Math.PI
  }

  Street.rollWheels = (wheels, steer, speed, dt, spin = 0, spec = {}, damage) => {
    if (!wheels.length) return
    const base = Math.abs((wheels.find((w) => w.f)?.x ?? 1.3) - (wheels.find((w) => !w.f)?.x ?? -1.3))
    const turn = Math.tan(steer),
      k = turn / Math.max(1, base)
    for (const w of wheels) {
      const track = 1 - w.z * k,
        front = w.f ? turn : 0
      w.h.rotation.y = -Math.atan2(front, track) - (damage?.(w) || 0)
      const driven = spec.awd || !!w.f !== !!spec.rwd
      const slip = driven ? spin * 11 * (speed < -0.3 || spec.rv ? -1 : 1) : 0
      w.m.rotation.z =
        (w.m.rotation.z - ((speed * Math.hypot(track, front)) / Math.max(0.05, w.r) + slip) * dt) % (2 * Math.PI)
    }
  }
  function tube(T, group, m, points, r) {
    const curve = new T.CatmullRomCurve3(points.map((p) => new T.Vector3(...p)))
    return mesh(T, group, new T.TubeGeometry(curve, 22, r, 6, false), m, 0, 0, 0)
  }
  function cockpit(T, g, car, trim) {
    const { hide, metal, piping, alcantara, carbon } = trim,
      id = car.sp.id
    const cushion = material(T, id === 'slr' ? 0x781820 : id === 'db9' ? 0x60392a : 0x282932, 0.65, 0.02, 'leather')
    const floor = material(T, 0x141418, 0.97, 0, 'felt')
    pad(T, g, floor, -0.05, 0.2, 0, 1.66, 0.08, 1.4)
    pad(T, g, hide, -0.04, 0.335, 0, 1.3, 0.24, 0.255, 0.04)
    pad(T, g, carbon, 0.12, 0.459, 0, 0.49, 0.018, 0.193)
    pad(T, g, hide, -0.23, 0.46, 0, 0.28, 0.08, 0.23, 0.033)
    pad(T, g, metal, 0.105, 0.48, 0, 0.145, 0.024, 0.15)
    mesh(T, g, new T.CylinderGeometry(0.017, 0.065, 0.09, 24), hide, 0.105, 0.53, 0)
    mesh(T, g, new T.CylinderGeometry(0.012, 0.012, 0.075, 18), metal, 0.105, 0.61, 0)
    mesh(T, g, new T.SphereGeometry(0.037, 20, 16), hide, 0.105, 0.65, 0)
    pad(T, g, metal, 0.105, 0.685, 0, 0.035, 0.005, 0.035)
    for (const z of [-0.35, 0.35]) {
      const seat = new T.Group()
      seat.position.set(-0.18, 0.32, z)
      g.add(seat)
      pad(T, seat, hide, 0.05, 0, 0, 0.54, 0.128, 0.448, 0.058)
      pad(T, seat, cushion, 0.072, 0.054, 0, 0.465, 0.064, 0.3, 0.027)
      const back = new T.Group()
      back.position.set(-0.163, 0.057, 0)
      back.rotation.z = 0.235
      seat.add(back)
      pad(T, back, carbon, -0.026, 0.255, 0, 0.088, 0.582, 0.426, 0.04)
      pad(T, back, cushion, 0.008, 0.256, 0, 0.087, 0.518, 0.314, 0.04)
      for (let j = 0; j < 5; j++) {
        pad(T, back, alcantara, 0.049, 0.071 + j * 0.082, 0, 0.025, 0.078, 0.28, 0.012)
      }
      pad(T, back, hide, -0.01, 0.59, 0, 0.13, 0.19, 0.26, 0.06)
      for (const s of [-1, 1]) {
        pad(T, seat, hide, 0.046, 0.078, s * 0.184, 0.46, 0.115, 0.084, 0.04).rotation.z = 0.04
        pad(T, back, hide, 0.071, 0.232, s * 0.169, 0.155, 0.456, 0.086, 0.04).rotation.y = -s * 0.18
        tube(
          T,
          back,
          piping,
          [
            [0.12, 0.025, s * 0.15],
            [0.149, 0.16, s * 0.168],
            [0.148, 0.38, s * 0.178],
            [0.11, 0.45, s * 0.165],
            [0.036, 0.53, s * 0.116],
          ],
          0.0033,
        )
        tube(
          T,
          seat,
          piping,
          [
            [0.24, 0.123, s * 0.178],
            [0.133, 0.14, s * 0.178],
            [-0.12, 0.128, s * 0.178],
          ],
          0.0028,
        )
        pad(T, back, metal, 0.06, 0.465, s * 0.08, 0.018, 0.052, 0.098)
        pad(T, back, hide, 0.073, 0.465, s * 0.08, 0.014, 0.036, 0.08)
      }
      pad(T, seat, piping, -0.045, 0.145, -Math.sign(z) * 0.228, 0.055, 0.092, 0.03).rotation.z = 0.28
    }
    pad(T, g, hide, 0.55, 0.64, 0, 0.39, 0.255, 1.39, 0.077)
    pad(T, g, carbon, 0.355, 0.665, 0, 0.024, 0.112, 1.28)
    pad(T, g, hide, 0.43, 0.773, -0.35, 0.28, 0.144, 0.43, 0.056)
    const instruments = material(T, 0xffffff, 0.41)
    instruments.map = texture(T, 'gauges', 256, (ctx, n) => {
      ctx.fillStyle = '#101216'
      ctx.fillRect(0, 0, n, n)
      ctx.translate(128, 128)
      ctx.textAlign = 'center'
      ctx.font = 'bold 23px sans-serif'
      for (let i = 0; i < 41; i++) {
        ctx.save()
        ctx.rotate((i - 20) * 0.117)
        ctx.fillStyle = i > 32 ? '#ee4322' : 'white'
        ctx.fillRect(-2, -117, 4, i % 5 ? 8 : 17)
        if (i % 5 === 0) ctx.fillText(String(i / 5), 0, -73)
        ctx.restore()
      }
      ctx.rotate(-1.72)
      ctx.fillStyle = '#f64114'
      ctx.fillRect(-4, -91, 8, 105)
    })
    for (let i = -1; i <= 1; i++) {
      const radius = i ? 0.048 : 0.069,
        z = -0.35 + i * 0.124
      mesh(T, g, new T.CircleGeometry(radius, 36), instruments, 0.28, 0.743, z).rotation.y = -Math.PI / 2
      mesh(T, g, new T.TorusGeometry(radius, 0.004, 6, 36), metal, 0.279, 0.743, z).rotation.y = -Math.PI / 2
    }
    const column = new T.Group(),
      wheel = new T.Group()
    column.position.set(0.149, 0.676, -0.35)
    column.rotation.z = -0.29
    column.add(wheel)
    g.add(column)
    mesh(T, wheel, new T.TorusGeometry(0.164, 0.019, 12, 56), hide, 0, 0, 0).rotation.y = Math.PI / 2
    pad(T, wheel, metal, 0, 0, 0, 0.025, 0.051, 0.32)
    pad(T, wheel, metal, 0, -0.093, 0, 0.028, 0.13, 0.045)
    pad(T, wheel, hide, -0.017, 0, 0, 0.059, 0.111, 0.14, 0.026)
    pad(T, wheel, piping, 0, 0.164, 0, 0.04, 0.04, 0.018)
    pad(T, g, metal, 0.327, 0.61, 0, 0.053, 0.224, 0.247)
    pad(T, g, hide, 0.293, 0.647, 0, 0.025, 0.103, 0.208)
    for (let i = -1; i <= 1; i++)
      mesh(T, g, new T.CylinderGeometry(0.024, 0.024, 0.028, 24), carbon, 0.286, 0.548, i * 0.072).rotation.z =
        Math.PI / 2
    for (const z of [-0.574, 0.567, 0.282]) {
      pad(T, g, metal, 0.34, 0.694, z, 0.041, 0.09, 0.121)
      for (let j = 0; j < 5; j++) pad(T, g, hide, 0.317, 0.662 + 0.016 * j, z, 0.013, 0.012, 0.105)
    }
    const low = car.sp.h < 1.26
    g.scale.y = low ? 0.9 : 1
    return wheel
  }

  // Several donor shells contain a second, unsplit door lining behind the
  // animated skin. Clip those triangles to the aperture and hinge them too.
  function hingeLining(T, root, pivot, side) {
    const { x0, x1, y0, y1 } = pivot.userData.bounds
    const left = Math.max(x0, -0.7),
      right = Math.min(0.91, x1)
    const bottom = Math.max(0.199, y0 + 0.018),
      top = Math.min(0.91, y1 - 0.05)
    const planes = [
      (v) => v[2] * side - 0.591,
      (v) => v[0] - left,
      (v) => right - v[0],
      (v) => v[1] - bottom,
      (v) => top - v[1],
    ]
    for (const obj of [...root.children]) {
      if (!obj.isMesh || obj.userData.pbPart || obj.userData._panelPart) continue
      const g = obj.geometry
      if (!g.boundingBox) g.computeBoundingBox()
      const { min, max } = g.boundingBox
      if (
        max.x <= left ||
        min.x >= right ||
        max.y <= bottom ||
        min.y >= top ||
        (side > 0 ? max.z : -min.z) <= 0.591
      )
        continue
      const names = ['position', ...Object.keys(g.attributes).filter((n) => n !== 'position')]
      const attrs = names.map((n) => g.attributes[n])
      if (attrs.some((a) => a.isInterleavedBufferAttribute)) continue
      const pos = attrs[0],
        index = g.index,
        keep = [],
        move = []
      const coords = (i) => [pos.getX(i), pos.getY(i), pos.getZ(i)]
      const vertex = (i) => attrs.flatMap((a) => Array.from(a.array.subarray(i * a.itemSize, (i + 1) * a.itemSize)))
      const emit = (out, poly) => {
        for (let i = 1; i < poly.length - 1; i++) out.push(poly[0], poly[i], poly[i + 1])
      }
      for (let j = 0; j < (index?.count || pos.count); j += 3) {
        const ids = index ? [index.getX(j), index.getX(j + 1), index.getX(j + 2)] : [j, j + 1, j + 2]
        const vertices = ids.map(coords)
        if (planes.some((f) => vertices.every((v) => f(v) <= 0))) {
          keep.push(...ids)
          continue
        }
        let poly = ids.map(vertex)
        for (const plane of planes) {
          if (!poly.length) break
          const inside = [],
            outside = []
          let a = poly.at(-1),
            d = plane(a)
          for (const b of poly) {
            const e = plane(b)
            if (d >= 0 !== e >= 0) {
              const t = d / (d - e),
                cut = a.map((v, k) => v + t * (b[k] - v))
              inside.push(cut)
              outside.push(cut)
            }
            ;(e >= 0 ? inside : outside).push(b)
            a = b
            d = e
          }
          emit(keep, outside)
          poly = inside
        }
        emit(move, poly)
      }
      if (!move.length) continue
      function geometry(list) {
        const geo = new T.BufferGeometry()
        let offset = 0
        attrs.forEach((a, i) => {
          const size = a.itemSize,
            arr = new a.array.constructor(list.length * size)
          list.forEach((v, j) => {
            for (let k = 0; k < size; k++)
              arr[j * size + k] = typeof v === 'number' ? a.array[v * size + k] : v[offset + k]
          })
          geo.setAttribute(names[i], new T.BufferAttribute(arr, size, a.normalized))
          offset += size
        })
        geo.computeBoundingBox()
        return geo
      }
      const inner = obj.clone(false)
      inner.geometry = geometry(move)
      inner.position.copy(pivot.position).negate()
      inner.userData._panelPart = true
      pivot.add(inner)
      if (keep.length) obj.geometry = geometry(keep)
      else obj.removeFromParent()
    }
  }

  function detailEngine(T, bay, trim) {
    const { metal, hide, carbon } = trim,
      { group: g, cx, cy } = bay
    const metalDark = material(T, 0x53545b, 0.36, 0.78)
    const rubber = material(T, 0x18191a, 0.66, 0.08, 'rubber')
    const warm = material(T, 0xe68c16, 0.38, 0.42)
    for (const s of [-1, 1]) {
      const z = s * 0.345
      tube(
        T,
        g,
        rubber,
        [
          [cx - 0.35, cy + 0.05, z],
          [cx - 0.29, cy + 0.121, z],
          [cx + 0.06, cy + 0.14, z],
          [cx + 0.26, cy + 0.099, z],
          [cx + 0.37, cy + 0.084, z * 0.58],
        ],
        0.027,
      )
      for (const x of [-0.225, 0.023, 0.163]) {
        mesh(T, g, new T.CylinderGeometry(0.029, 0.029, 0.014, 16), metal, cx + x, cy + 0.129, z).rotation.z =
          Math.PI / 2
      }
      for (let j = 0; j < 6; j++) {
        const a = (j * Math.PI) / 3
        mesh(
          T,
          g,
          new T.CylinderGeometry(0.009, 0.009, 0.012, 6),
          metalDark,
          cx - 0.12 + Math.sin(a) * 0.063,
          cy + 0.168,
          s * 0.46 + Math.cos(a) * 0.063,
        )
      }
      const cable = material(T, 0x303138, 0.73, 0.11, 'weave')
      tube(
        T,
        g,
        cable,
        [
          [cx - 0.43, cy + 0.065, z],
          [cx - 0.35, cy + 0.16, z * 0.8],
          [cx - 0.29, cy + 0.16, z * 0.65],
          [cx - 0.27, cy + 0.124, z * 0.65],
        ],
        0.014,
      )
      for (let i = 0; i < 5; i++) {
        const x = cx - 0.21 + i * 0.104
        mesh(T, g, new T.CylinderGeometry(0.009, 0.009, 0.015, 6), metal, x, cy + 0.163, s * 0.151)
      }
    }
    pad(T, g, carbon, cx + 0.377, cy + 0.087, 0.01, 0.095, 0.065, 0.692, 0.021)
    for (let i = 0; i < 17; i++)
      pad(T, g, metalDark, cx + 0.377, cy + 0.12, -0.295 + i * 0.038, 0.072, 0.009, 0.012, 0.003)
    mesh(T, g, new T.CylinderGeometry(0.045, 0.047, 0.035, 24), hide, cx + 0.217, cy + 0.15, -0.199)
    pad(T, g, warm, cx + 0.217, cy + 0.17, -0.199, 0.055, 0.01, 0.012)
  }
  Street.finishCabin = (car) => {
    const T = __g.THREE,
      it = car.interact,
      R = it.real,
      id = car.sp.id
    const trim = {
      hide: material(T, 0x1d1e22, 0.64, 0.04, 'leather'),
      metal: material(T, 0xc3c6c5, 0.29, 0.8),
      carbon: material(T, 0x272932, 0.34, 0.48, 'weave'),
      alcantara: material(T, 0x313034, 0.91, 0.01, 'felt'),
      piping: material(
        T,
        { e46: 0x2483ed, r34: 0x358dea, eclipse95: 0x9fe531, db9: 0xe6b987, gallardo: 0xf5c345 }[id] || 0xd53525,
        0.52,
      ),
    }
    if (!['p997', 'db9', 'rx7veil', 'se3p', 'e46'].includes(id))
      it.steerWheel = cockpit(T, it.cabinGroup, car, trim)
    it.glassCabin = car.upgrade?.cabin
    if (it.glassCabin) it.glassCabin.visible = true
    if (!R) return
    const { hide, metal, piping, carbon } = trim
    const root = car.model.root,
      aero = car.upgrade?.aero
    const rear = it.engineBay.isRearMid ? R.hood : R.trunk
    if (rear) {
      const parts = [...root.children].filter((o) => {
        if (!o.isMesh || o.userData.pbPart) return false
        const bb = o.geometry.boundingBox
        return (
          bb &&
          bb.max.x < -0.96 &&
          bb.min.y > 0.59 &&
          (/spoiler|soiler|aleron|wing/i.test(o.material.name + ' ' + o.name) ||
            (bb.min.y > 0.91 && bb.max.x < -1.57 && bb.max.y > 1.0 && bb.max.z - bb.min.z > 0.9))
        )
      })
      // Also collect native spoilers that were already tagged as part of the trunk (e.g. Eclipse spopiler)
      const trunkNative = [...rear.children].filter((o) =>
        o.isMesh && /spoiler|soiler|aleron|wing/i.test((o.material?.name || '') + ' ' + (o.name || ''))
      )
      if (car.upgrade) car.upgrade.nativeWings = [...parts, ...trunkNative]
      if (aero) {
        if (aero.hasCustomWing && aero.wingGroup) parts.push(aero.wingGroup)
        if (aero.hasCustomWing && aero.lipGroup) parts.push(aero.lipGroup)
      }
      for (const part of parts) {
        part.position.sub(rear.position)
        rear.add(part)
      }
      // Mount origin-centered aftermarket spoilers flush onto the exact measured rear trunk lid bounds!
      if (aero && rear.userData.bounds && id !== 'gti') {
        const rb = rear.userData.bounds
        const deckX = rb.x0 + Math.min(0.20, Math.max(0.10, (rb.x1 - rb.x0) * 0.24))
        const deckY = rb.y1 - 0.014
        const aftermarket = [aero.gtWingGroup, aero.taWingGroup, aero.duckGroup]
        if (!aero.hasCustomWing && aero.lipGroup) aftermarket.push(aero.lipGroup)
        for (const wg of aftermarket) {
          if (!wg) continue
          wg.position.set(deckX - rear.position.x, deckY - rear.position.y, 0)
          rear.add(wg)
        }
      }
      Street.syncCarUpgrade?.(car)
    }
    detailEngine(T, it.engineBay, trim)
    const speaker = material(T, 0x181a1d, 0.52, 0.35, 'weave')
    for (const { pivot, side: s } of R.doors) {
      if (id === 'p997') continue
      hingeLining(T, root, pivot, s)
      const { x0, x1, y0, y1, z0, z1 } = pivot.userData.bounds
      const w = Math.min(x1 - x0 - 0.09, 1.26),
        h = Math.min(0.53, y1 - y0 - 0.08, (car.sp.body.belt || 0.84) - y0 - 0.06)
      if (w < 0.35 || h < 0.19) continue
      const panel = new T.Group()
      panel.name = 'Door trim'
      panel.position.set(x1 - w / 2 - 0.055, y0 + h / 2 + 0.055, (s > 0 ? z1 : z0) - s * 0.2).sub(pivot.position)
      pivot.add(panel)
      pad(T, panel, hide, 0, 0, 0, w, h, 0.067, 0.032)
      pad(T, panel, carbon, 0, h * 0.25, -s * 0.039, w * 0.92, h * 0.23, 0.017)
      pad(T, panel, metal, 0.13 * w, h * 0.246, -s * 0.059, 0.166, 0.023, 0.039).rotation.z = 0.14
      pad(T, panel, hide, -0.07 * w, 0.005, -s * 0.051, 0.57 * w, 0.063, 0.109, 0.029)
      pad(T, panel, piping, -0.07 * w, 0.024, -s * 0.105, 0.51 * w, 0.004, 0.004)
      pad(T, panel, metal, 0.12 * w, 0.038, -s * 0.071, 0.058, 0.007, 0.035)
      const r = Math.min(h * 0.18, 0.091)
      mesh(T, panel, new T.CircleGeometry(r, 36), speaker, w * 0.33, -h * 0.22, -s * 0.036)
      mesh(T, panel, new T.TorusGeometry(r, 0.004, 6, 36), metal, w * 0.33, -h * 0.22, -s * 0.04)
      panel.visible = false
      it.doorCards.push(panel)
    }
    for (const [bay, pivot, isMotor] of [
      [it.engineBay, R.hood, true],
      [it.trunkBay, R.trunk, false],
    ]) {
      if (!pivot) continue
      const { x0, x1, y0, y1, z0, z1 } = pivot.userData.bounds
      const x = (x0 + x1) / 2 + car.model.root.position.x
      const reference = isMotor ? bay.cx : bay.tx
      const len = Math.max(0.36, Math.min(isMotor ? 1.04 : 0.75, (x1 - x0) * 0.78))
      const scale = bay.group.scale
      scale.x = len / (isMotor ? 1.12 : 0.74)
      scale.z = Math.min(1, ((z1 - z0) * 0.85) / (isMotor ? 1.15 : 1.09))
      scale.y = isMotor ? 0.82 : 0.94
      // Some clamshells extend down to the sill. Locate the engine relative to the upper deck.
      const lip = isMotor
        ? Math.min(y1 - 0.045, Math.max(y0 + 0.12, y1 - 0.21), 0.83)
        : Math.min(y1 - 0.05, y0 + 0.11, 0.86)
      bay.group.position.set(
        x - reference * scale.x,
        lip - (isMotor ? bay.cy + 0.205 : bay.ty + 0.055) * scale.y,
        0,
      )
      bay.fitted = true
      bay.group.traverse((o) => {
        const m = o.material
        if (m?.isMeshStandardMaterial && !m.map && m.roughness > 0.62 && !m.bumpMap) {
          m.bumpMap = grain(T, isMotor ? 'weave' : 'felt')
          m.bumpScale = 0.0015
        }
      })
      // Two telescoping stays. Both ends are in pivot space at rest.
      for (const s of [-1, 1]) {
        const direction = pivot.position.x < x0 + (x1 - x0) * 0.5 ? 1 : -1
        const reach = x1 - x0,
          z = s * (z1 - z0) * 0.32
        const base = new T.Vector3(direction * reach * 0.17, -0.135, z)
        const top = new T.Vector3(direction * reach * 0.57, -0.035, z)
        const stay = new T.Group()
        mesh(T, stay, new T.CylinderGeometry(0.012, 0.012, 0.49, 10), hide, 0, 0.245, 0)
        mesh(T, stay, new T.CylinderGeometry(0.005, 0.005, 0.51, 10), metal, 0, 0.745, 0)
        stay.visible = false
        stay.position.copy(pivot.position).add(base)
        car.model.root.add(stay)
        it.stays.push({ stay, pivot, base, top, isMotor })
      }
    }
  }

  const up = [0, 1, 0]
  Street.poseDetails = (T, it, steer = 0) => {
    if (it.glassCabin) it.glassCabin.visible = it.doorsAmt < 0.015
    if (it.steerWheel) it.steerWheel.rotation.x = steer * 2.55
    for (const card of it.doorCards) card.visible = it.doorsAmt > 0.012
    for (const { stay, pivot, base, top, isMotor } of it.stays) {
      stay.visible = (isMotor ? it.hoodAmt : it.trunkAmt) > 0.02
      if (!stay.visible) continue
      const delta = top.clone().applyQuaternion(pivot.quaternion).sub(base)
      stay.scale.y = delta.length()
      stay.quaternion.setFromUnitVectors(new T.Vector3(...up), delta.normalize())
    }
  }
})()
