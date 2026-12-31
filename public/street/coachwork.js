// Coordinates in metres, +X forward, +Y up, +Z right.
// The hull, apertures and trim use the same local surface functions in both scenes.
;(() => {
  const { sin, cos, abs, sqrt, PI, exp, pow, min, max } = Math
  const mix = (a, b, t) => a + (b - a) * t,
    clamp = (x) => max(0, min(1, x)),
    gauss = (x) => exp(-x * x)
  const smooth = (x) => clamp(x) ** 2 * (3 - 2 * clamp(x)),
    tau = PI * 2
  const black = { c: 0x101215, r: 0.35, m: 0.31 },
    rubber = { c: 0x161717, r: 0.78 },
    voidM = { c: 0x050607, r: 0.82 },
    alloy = { c: 0xabafb1, m: 0.8, r: 0.17 },
    carbon = { c: 0x1d2124, r: 0.295, m: 0.53 },
    chrome = { c: 0xe9ecef, r: 0.13, m: 0.95 },
    ceramic = { c: 0xf2eee3, r: 0.17 },
    red = { c: 0xa70c11, r: 0.17 },
    amber = { c: 0xf08713, r: 0.18 },
    ice = { c: 0x293d54, m: 0.75, r: 0.09 },
    glass = { c: 0x13181d, m: 0.29, r: 0.054 },
    tail = { c: 0xe92b21, r: 0.17, e: 20 },
    light = { c: 0xc2dcff, r: 0.15, e: 10 }
  function spline(arr, x) {
    let i = 0
    while (i < arr.length - 2 && x > arr[i + 1][0]) i++
    const a = arr[i],
      b = arr[i + 1],
      p = arr[i - 1] || a,
      q = arr[i + 2] || b,
      d = b[0] - a[0],
      t = clamp((x - a[0]) / d)
    const l = ((b[1] - p[1]) / (b[0] - p[0])) * d,
      r = ((q[1] - a[1]) / (q[0] - a[0])) * d
    return mix(a[1], b[1], smooth(t)) + t * (1 - t) * ((1 - t) * l - t * r)
  }
  // Order vertices for the road renderer's one-sided materials.
  function sheet(g, m, n, k, fn, normal) {
    const v = [],
      idx = []
    for (let i = 0; i <= n; i++) for (let j = 0; j <= k; j++) v.push(...fn(i / n, j / k))
    const a = 3 * (Math.floor(n * 0.53) * (k + 1) + Math.floor(k * 0.52)),
      b = a + 3 * (k + 1),
      c = a + 3
    const x = v[b] - v[a],
      y = v[b + 1] - v[a + 1],
      z = v[b + 2] - v[a + 2],
      X = v[c] - v[a],
      Y = v[c + 1] - v[a + 1],
      Z = v[c + 2] - v[a + 2]
    const rev = (y * Z - z * Y) * normal[0] + (z * X - x * Z) * normal[1] + (x * Y - y * X) * normal[2] < 0
    for (let i = 0; i < n; i++)
      for (let j = 0; j < k; j++) {
        const p = i * (k + 1) + j,
          q = p + k + 1
        if (rev) idx.push(p, p + 1, q, q, p + 1, q + 1)
        else idx.push(p, q, p + 1, q, q + 1, p + 1)
      }
    g.raw(m, v, null, idx)
  }
  function line(g, m, r, n, fn) {
    let prev = fn(0)
    for (let i = 1; i <= n; i++) {
      const p = fn(i / n)
      g.bar(m, prev, p, r, 5)
      prev = p
    }
  }
  function frame(c) {
    const A = c.body,
      x = A.L / 2,
      w = A.W / 2,
      R = A.R,
      id = c.id
    const p = id === 'p997'||id==='cayman',
      b = id === 'e46',
      m = id === 'c209',
      s = id === 'a80',
      r = id === 'se3p'
    const flare = (t) => gauss((t - A.ax[0]) / 0.48) + gauss((t - A.ax[1]) / 0.5)
    const width = (t) => w * (1 - (p ? 0.06 : r ? 0.053 : 0.035) * (1 - min(1, flare(t))))
    const curve = (u, bend) => bend * (0.25 * u * u + 0.38 * u ** 6 + 0.37 * (1 - sqrt(max(0, 1 - u * u))))
    const wrap = (t, u) =>
      t -
      curve(abs(u), A.front) * smooth((t - x + 0.89) / 0.89) +
      curve(abs(u), A.tail) * smooth((-t - x + 0.8) / 0.8)
    const hood = (t) => spline(A.hood, t)
    function deck(t, u) {
      const k = abs(u),
        f = smooth((t - 0.55) / 0.76),
        bulge =
          A.bulge *
          (f * (0.36 + 0.65 * gauss((t - (p ? 1.69 : 1.41)) / 0.57)) + 0.21 * gauss((t + 1.29) / 0.58))
      return (
        hood(t) +
        (p ? 0.084 * gauss((t - 1.76) / 0.36) * gauss((k - 0.73) / 0.18) : 0) -
        0.016 * k * k +
        0.081 * smooth((k - 0.85) / 0.15) * gauss((t - A.ax[0]) / 0.392) +
        bulge * gauss((k - 0.76) / 0.192) +
        0.014 * gauss((k - 0.56) / 0.043) * f +
        (b ? 0.031 * f * gauss(k / 0.347) * gauss((t - 1.42) / 0.55) : 0) -
        0.044 * smooth((k - 0.91) / 0.09)
      )
    }
    const top = (t, u) => [wrap(t, u), deck(t, u), width(t) * u]
    function side(t, y, d, pad = 0) {
      const ratio = clamp((y - 0.14) / (deck(t, 1) - 0.14))
      const lip = 0.011 * gauss((ratio - 0.82) / 0.079)
      const corner = smooth((abs(t) - x + 0.34) / 0.34)
      const bulge = lip - 0.049 * (1 - ratio) ** 4 - 0.013 * gauss((ratio - 0.39) / 0.233)
      return [wrap(t, 1), y, d * (width(t) + bulge * (1 - corner) * smooth((1 - ratio) * 10) + pad)]
    }
    function end(d, z, y, pad = 0) {
      const t = x * d,
        u = z / width(t),
        k = abs(u)
      return [
        wrap(t, u) +
          d *
            (pad -
              (1 - k ** 4) * (y < 0.22 ? 0.033 * smooth((0.22 - y) / 0.091) : 0) +
              0.033 * gauss((y - 0.413) / 0.108) * (1 - k ** 4) -
              0.012 * gauss((y - 0.497) / 0.034) * (1 - k ** 4)),
        y,
        z,
      ]
    }
    return { A, x, w, R, p, b, m, s, r, width, wrap, top, deck, hood, side, end }
  }
  Street.shell = (g, win, c, Z, inner = false) => {
    const f = frame(c),
      { A, x, w, R, p, b, m, s, r, width, wrap, top, deck, hood, side, end } = f
    const paint = Z.paint
    const grid = (mat, n, k, fn, normal) => sheet(mat === glass ? win : g, mat, n, k, fn, normal)
    const stroke = (mat, size, n, fn) => line(g, mat, size, n, fn)
    const [back, rb, rf, front] = A.roof.map((row) => row[0])
    const roofline = [
      [back, hood(back)],
      [mix(back, rb, 0.48), mix(hood(back), A.roof[1][1], p ? 0.62 : 0.495)],
      [rb, A.roof[1][1]],
      [mix(rb, rf, 0.56), A.rh],
      [rf, A.roof[2][1]],
      [mix(rf, front, 0.45), mix(A.roof[2][1], hood(front), 0.403)],
      [front, hood(front)],
    ]
    function canopy(t, u) {
      const a = abs(u),
        tall = clamp((spline(roofline, t) - hood(t)) / (A.rh - hood(t)))
      const zHalf = mix(w * 0.875, A.roofWidth, tall)
      return [
        t + 0.104 * (1 - a * a) * (smooth((t - rf) / (front - rf)) - smooth((rb - t) / (rb - back))),
        spline(roofline, t) - 0.046 * tall * a ** 2 - 0.036 * tall * a ** 8 - 0.014 * a * a,
        zHalf * u,
      ]
    }
    function windowPt(t, h, d) {
      const pt = canopy(t, d),
        low = top(t, d * 0.91)
      return [
        mix(low[0], pt[0], h),
        mix(low[1], pt[1], h),
        mix(low[2], pt[2], h) + 0.019 * d * sin(PI * h),
      ]
    }
    // Bonnet and boot lid. Avoid any hidden deck crossing the driver's view.
    for (const [a, b0] of [
      [-x, back],
      [front, x],
    ])
      grid(paint, 37, 48, (i, j) => top(mix(a, b0, i), j * 2 - 1), [0, 1, 0])
    for (const d of [-1, 1]) {
      grid(paint, 72, 7, (i, j) => top(mix(back, front, i), d * (0.91 + 0.09 * j)), [0, 1, 0])
      // curved roof gutters, A and C pillars
      const splits = [
        back,
        back + 0.063,
        rb - 0.028,
        rb + 0.03,
        rf - 0.028,
        rf + 0.033,
        front - 0.039,
        front,
      ]
      for (let l = 0; l < splits.length - 1; l++) {
        const wind = l === 1 || l === 5
        const slice = (a, h, mat) =>
          grid(
            mat,
            wind ? 26 : 14,
            10,
            (i, j) => canopy(mix(splits[l], splits[l + 1], i), mix(a, h, j) * d),
            [0, 1, 0],
          )
        if (wind) {
          const limit = l === 1 ? (p ? 0.71 : 0.767) : 0.907
          slice(0, limit, glass)
          slice(limit, limit + 0.024, black)
          slice(limit + 0.024, 1, paint)
        } else slice(0, 1, l === 3 ? (b ? carbon : paint) : l === 0 || l === 6 ? black : paint)
      }
      const C = back + (c.id==='gti'?.217:p ? 0.57 : s ? 0.56 : 0.4),
        B = c.id==='evo'?-.201:b ? -0.388 : m ? -0.49 : r ? -0.363 : s ? -0.541 : -0.443
      const cuts = [back, C, C + 0.033, B - 0.03, B + 0.025, front - 0.154, front - 0.087, front]
      for (let i = 0; i < cuts.length - 1; i++) {
        const lo = cuts[i],
          hi = cuts[i + 1],
          mat = [paint, black, glass, black, glass, black, paint][i]
        const panel = (a, z, material) =>
          grid(material, 14, 4, (u, v) => windowPt(mix(lo, hi, u), mix(a, z, v), d), [0, 0, d])
        if (mat === glass) {
          panel(0, 0.039, black)
          panel(0.039, 0.958, glass)
          panel(0.958, 1, black)
        } else panel(0, 1, mat)
      }
      if (!inner) {
        stroke(m ? chrome : black, 0.01, 36, (t) => windowPt(mix(C, front - 0.087, t), 0.029, d))
        stroke(m ? alloy : black, 0.008, 36, (t) => windowPt(mix(C, front - 0.087, t), 0.974, d))
      }
      // Body sides include actual wheel openings.
      const rad = R + 0.024
      const floor = (t) => {
        const dx = min(...A.ax.map((a) => abs(t - a)))
        if (dx <= rad) return R + sqrt(max(0, rad * rad - dx * dx))
        return 0.143 + 0.025 * (abs(t) > 1.64 ? 1 : 0) + (R - 0.14) * (1 - smooth((dx - rad) / 0.044))
      }
      const wall = (t, h) => side(t, mix(floor(t), deck(t, 1), h), d)
      const stations = [
        -x,
        ...A.ax.flatMap((a) => [a - rad - 0.045, a - rad, a + rad, a + rad + 0.045]),
        x,
      ].sort((a, b) => a - b)
      for (let k = 1; k < stations.length; k++) {
        let l = stations[k - 1],
          h = stations[k]
        grid(
          paint,
          max(4, Math.ceil((h - l) * 40)),
          10,
          (i, j) => wall(mix(l, h, (1 - cos(i * PI)) / 2), j),
          [0, 0, d],
        )
      }
      for (const a of A.ax) {
        const rim = (u, l) => side(a + (rad + l) * cos(PI * u), R + (rad + l) * sin(PI * u), d, 0.008)
        grid(
          paint,
          40,
          4,
          (u, v) => {
            let pt = rim(u, v * 0.032)
            pt[2] += d * 0.009 * sin(v * PI)
            return pt
          },
          [0, 0, d],
        )
        grid(
          rubber,
          38,
          2,
          (u, v) => {
            let pt = rim(u, 0)
            pt[2] -= 0.298 * d * v
            return pt
          },
          [0, -1, 0],
        )
        g.cyl(voidM, a, R, d * (w - 0.315), R + 0.015, R + 0.015, 0.045, 'z', 34)
      }
      if (inner) continue
      for (const seam of A.seams)
        stroke(black, 0.0038, 14, (u) =>
          side(seam + 0.037 * sin(u * PI), mix(floor(seam) + 0.047, deck(seam, 1), u), d, 0.002),
        )
      stroke(paint, 0.006, 45, (u) =>
        side(mix(-1.85, 1.77, u), deck(mix(-1.85, 1.77, u), 1) - 0.036, d, 0.001),
      )
      const door = A.seams[1] + 0.144
      const lip = deck(door, 1) - 0.087
      g.rb(black, door, lip, d * (width(door) + 0.009), 0.187, 0.04, 0.019, 0.009)
      g.rb(m ? chrome : paint, door, lip + 0.007, d * (width(door) + 0.026), 0.164, 0.029, 0.031, 0.011)
      const mx = front - 0.279,
        my = hood(mx) + 0.044
      g.bar(black, [mx + 0.075, my - 0.057, d * (w - 0.112)], [mx, my + 0.01, d * (w + 0.037)], 0.029)
      g.sph(paint, mx, my + 0.038, d * (w + 0.056), 0.1, [0.745, 0.603, 1.226], 22)
      g.sph(black, mx - 0.044, my + 0.028, d * (w + 0.06), 0.099, [0.461, 0.526, 1.116], 19)
      g.sph(alloy, mx - 0.066, my + 0.032, d * (w + 0.06), 0.096, [0.31, 0.453, 0.962], 16)
      // Recessed shut lines and a pressed sill.
      stroke(black, 0.003, 29, (u) => top(mix(front, x - 0.06, u), (0.559 + 0.063 * u) * d))
      const mid = (A.ax[0] + A.ax[1]) / 2,
        length = c.wb - 0.7
      g.rb(paint, mid, 0.183, d * (w - 0.046), length, 0.097, 0.097, 0.033)
      g.rb(rubber, mid, 0.139, d * (w - 0.048), length, 0.027, 0.101, 0.01)
    }
    for (const d of [-1, 1]) {
      grid(
        paint,
        58,
        18,
        (i, j) => {
          const u = i * 2 - 1
          return end(d, u * width(d * x), mix(0.165, deck(d * x, u), j))
        },
        [d, 0, 0],
      )
    }
    g.rb(rubber, 0, 0.179, 0, A.L - 0.4, 0.073, A.W - 0.47, 0.03)
    if (inner) return
    Street.trim(g, c, Z, f)
  }
  Street.trim = (g, c, Z, f) => {
    const { A, x, w, p, b, m, s, r, width, wrap, top, deck, hood, side, end } = f,
      paint = Z.paint
    const rim = (mat, size, n, fn) => line(g, mat, size, n, fn)
    // Project lamp lenses, grilles and trim along the local bumper curvature.
    const face = (d, z, y, pad = 0) => {
      const u = abs(z) / width(d * x),
        cut = deck(d * x, u) - 0.028,
        dy = max(0, y - cut),
        recede = dy * (d < 0 ? 0.42 : p ? 1.32 : b ? 0.29 : m ? 0.59 : s ? 1.03 : 0.78)
      const pos = end(d, z, y, pad)
      pos[0] -= d * recede
      return pos
    }
    function patch(
      d,
      mat,
      z,
      y,
      a,
      h,
      pad = 0,
      shape = 0.32,
      tilt = 0,
      skew = 0,
      border = null,
      depth = 0.002,
    ) {
      const pt = (t, l) => {
        const sn = sin(t),
          cs = cos(t),
          u = Math.sign(cs) * abs(cs) ** shape * l,
          v = Math.sign(sn) * abs(sn) ** shape * l
        return face(d, z + u * a * (1 + skew * v), y + v * h + tilt * u, pad + depth * (1 - l * l))
      }
      sheet(g, mat, 44, 5, (i, j) => pt(i * tau, 0.001 + 0.999 * j), [d, 0, 0])
      if (border) rim(border, 0.0056, 44, (t) => pt(t * tau, 1))
    }
    const oval = (d, mat, z, y, a, h, pad, border) =>
      patch(d, mat, z, y, a, h, pad, 1, 0, 0, border, 0.009)
    const strip = (d, mat, x1, y1, x2, y2, offset, size) =>
      rim(mat, size, 12, (t) => face(d, mix(x1, x2, t), mix(y1, y2, t), offset))
    const intake = (z, y, a, h, skew = 0.04) => {
      patch(1, voidM, z, y, a, h, 0.007, 0.32, 0, skew, black)
      for (let j = -2; j <= 2; j++)
        strip(1, carbon, z - a * 0.925, y + j * h * 0.34, z + a * 0.925, y + j * h * 0.34, 0.012, 0.005)
      for (let j = -Math.trunc(a / 0.027); j <= Math.trunc(a / 0.027); j++) {
        const u = z + j * 0.024
        strip(1, rubber, u, y - h * 0.89, u, y + h * 0.89, 0.009, 0.0023)
      }
    }
    const projector = (z, y, R, h = 1, halo = false) => {
      oval(1, alloy, z, y, R, R * h, 0.032, black)
      oval(1, ice, z, y, R * 0.824, R * h * 0.824, 0.044, halo ? light : chrome)
      oval(1, black, z, y, R * 0.586, R * h * 0.586, 0.055)
      oval(1, light, z - 0.01, y + 0.012, R * 0.245, R * h * 0.22, 0.066)
    }
    const emblem = (d, z, y, R) => {
      oval(d, black, z, y, R, R, 0.035, chrome)
      for (let k = 0; k < 4; k++)
        sheet(
          g,
          k % 2 ? ceramic : { c: 0x1862bb, m: 0.27 },
          7,
          1,
          (i, j) =>
            face(
              d,
              z + R * 0.736 * j * cos(((k + i) * PI) / 2),
              y + R * 0.736 * j * sin(((k + i) * PI) / 2),
              0.049,
            ),
          [d, 0, 0],
        )
    }
    const star = (d, y, R) => {
      oval(d, voidM, 0, y, R, R, 0.034, chrome)
      for (let k = 0; k < 3; k++) {
        let a = (tau * k) / 3
        strip(d, chrome, 0, y, R * sin(a), y + R * cos(a), 0.058, 0.009)
      }
    }
    const rings = (d, y) => {
      oval(d, black, 0, y, 0.048, 0.031, 0.023, chrome)
      rim(chrome, 0.0035, 24, (t) => face(d, 0.016 * cos(t * tau), y + 0.029 * sin(t * tau), 0.035))
      rim(chrome, 0.003, 24, (t) => face(d, 0.041 * cos(t * tau), y + 0.01 + 0.011 * sin(t * tau), 0.035))
    }
    function exhaust(z, r) {
      g.cyl(alloy, -x + 0.011, 0.237, z, r, r, 0.227, 'x', 25)
      g.cyl(voidM, -x - 0.105, 0.237, z, r * 0.846, r * 0.846, 0.01, 'x', 25)
      g.tor(chrome, -x - 0.109, 0.237, z, r * 0.893, 0.004, 0, PI / 2)
    }
    // Rear bumper shut line and shaped side returns.
    for (const d of [-1, 1]) {
      const y = d === 1 ? (b ? 0.464 : m ? 0.44 : 0.418) : 0.448
      rim(d < 0 || b ? black : paint, 0.0045, 50, (t) => end(d, width(x * d) * (t * 2 - 1), y, 0.003))
      for (const sign of [-1, 1]) {
        const finish = d > 0 ? A.ax[0] + A.R + 0.025 : A.ax[1] - A.R - 0.025
        rim(black, 0.004, 20, (t) => side(mix(d * x, finish, t), y + 0.025 * t, sign, 0.002))
        const shade = d > 0 ? paint : carbon
        rim(shade, 0.017, 24, (t) => side(mix(d * x, finish, t), 0.21, sign, -0.005))
      }
    }
    // Rear number plate recess and lower diffuser.
    patch(-1, rubber, 0, 0.55, 0.278, 0.081, 0.008, 0.236, 0, -0.076, black)
    patch(-1, carbon, 0, 0.244, w * 0.882, 0.076, 0.008, 0.37, 0, 0.03, black)
    for (let j = -3; j <= 3; j++)
      g.rb(black, -x + 0.018, 0.196, j * 0.098, 0.162, 0.09, 0.015, 0.006, 0, 0, 0.23)
    if (['gti','evo','eclipse'].includes(c.id)){
      const golf=c.id==='gti',evo=c.id==='evo'
      const symbol=(sign,y)=>{
        if(golf){
          oval(sign,black,0,y,.077,.077,.049,chrome)
          for(const d of [-1,1]){
            strip(sign,chrome,0,y+.004,d*.032,y+.067,.071,.008)
            strip(sign,chrome,0,y-.012,d*.023,y-.06,.071,.008)
            strip(sign,chrome,d*.023,y-.06,d*.067,y+.035,.071,.008)
          }
        }else for(let j=0;j<3;j++){
          const a=j*tau/3, q=(i,k)=>face(sign,.056*((i+k)*sin(a)+.575*(i-k)*cos(a)),y+.056*((i+k)*cos(a)-.575*(i-k)*sin(a)),.049)
          sheet(g,chrome,3,3,q,[sign,0,0])
        }
      }
      if(golf){
        patch(1,black,0,.517,.406,.224,.015,.27,0,.083,carbon)
        patch(1,voidM,0,.627,.376,.095,.025,.27,0,.103,red)
        for(let j=0;j<3;j++)strip(1,alloy,-.384,.273+j*.041,.384,.273+j*.041,.026,.008)
        symbol(1,.626);symbol(-1,.739)
        g.rb(paint,-1.77,1.406,0,.32,.052,1.291,.021)
        exhaust(-.52,.045);exhaust(-.621,.045)
      }else if(evo){
        for (const d of [-1,1]){
          intake(d*.167,.595,.125,.076,.25)
          g.rb(black,1.467,.837,d*.24,.338,.023,.24,.011,0,0,-.139)
          for(let j=0;j<6;j++)g.rb(carbon,1.315+j*.056,.875-j*.009,d*.24,.025,.023,.24,.008,0,0,-.32)
          g.rb(paint,-.897,.841,d*(width(-.897)+.018),.155,.032,.022,.008)
        }
        intake(0,.334,.455,.12,.19)
        symbol(1,.596);symbol(-1,.733);exhaust(-.622,.071)
      }else{
        intake(0,.329,.51,.127,-.12)
        intake(0,.55,.321,.047,-.2)
        symbol(1,.538);symbol(-1,.767);exhaust(.567,.064)
        for(const d of [-1,1])g.bar(chrome,[x+.101,.127,d*.49],[x+.027,.42,d*.48],.008)
      }
      for(const d of [-1,1]){
        const Y=golf?.626:evo?.606:.558,Z=golf?.593:.565
        patch(1,ice,d*Z,Y,golf?.195:.242,golf?.099:.081,.024,golf?.681:evo?.24:.74,d*(golf?.011:evo?.033:.071),evo?.07:-.11,carbon)
        projector(d*(Z-.092),Y-.018,.057,.96)
        projector(d*(Z+.047),Y+.014,golf?.076:.058,.95)
        strip(1,evo||!golf?amber:chrome,d*(Z+.132),Y+.015,d*(Z+.176),Y+.076,.044,.022)
        intake(d*.646,.321,golf?.144:.126,.094,.084)
        if(golf)oval(1,alloy,d*.675,.324,.049,.048,.035,black)
        patch(-1,golf?red:ice,.603*d,golf?.739:.72,.214,golf?.109:.092,.02,golf?.58:.46,.024*d,-.16,black)
        for (let j=0;j<2;j++){
          const z=d*(.49+j*.168)
          oval(-1,red,z,.723+j*.016,.078,.073,.04,chrome)
          oval(-1,tail,z,.723+j*.016,.063,.056,.052)
          oval(-1,j?red:alloy,z,.723+j*.016,.032,.03,.066)
        }
      }
    } else if (b) {
      intake(0, 0.348, 0.451, 0.108, 0.13)
      emblem(1, 0, 0.71, 0.036)
      emblem(-1, 0, 0.743, 0.036)
      strip(-1, red, -0.23, 0.826, 0.23, 0.826, 0.007, 0.007)
      for (const d of [-1, 1]) {
        // E46 paired kidneys, individual reflectors, bonnet louvres and wing vents.
        patch(1, voidM, d * 0.145, 0.607, 0.123, 0.082, 0.009, 0.51, d * 0.004, 0.076, chrome)
        for (let j = -4; j <= 4; j++)
          strip(1, carbon, d * (0.145 + j * 0.021), 0.539, d * (0.152 + j * 0.022), 0.67, 0.019, 0.004)
        patch(1, black, d * 0.544, 0.614, 0.248, 0.082, 0.011, 0.436, d * 0.009, 0.046, alloy)
        for (const z of [0.398, 0.582]) projector(d * z, 0.61, 0.067, 0.948, true)
        patch(1, alloy, d * 0.733, 0.619, 0.047, 0.061, 0.027, 0.41, 0.018 * d, 0.038)
        oval(1, amber, d * 0.743, 0.615, 0.023, 0.032, 0.039)
        strip(1, black, 0.46 * d, 0.43, 0.815 * d, 0.44, 0.011, 0.016)
        intake(0.635 * d, 0.33, 0.111, 0.066)
        oval(1, alloy, d * 0.637, 0.333, 0.052, 0.049, 0.022, black)
        for (let j = 0; j < 6; j++) {
          const t = 1.145 + j * 0.071
          rim(black, 0.015, 8, (v) => {
            let pt = top(t + 0.018 * v, d * (0.257 + v * 0.214))
            pt[1] += 0.008
            return pt
          })
        }
        const vent = 0.976
        g.rb(black, vent, 0.679, d * (width(vent) + 0.006), 0.189, 0.081, 0.021, 0.013)
        for (let j = -1; j < 2; j++)
          g.rb(alloy, vent, 0.679 + j * 0.022, d * (width(vent) + 0.023), 0.161, 0.007, 0.016, 0.003)
        for (let j = 0; j < 3; j++)
          g.box(
            [{ c: 0x1199ee }, { c: 0x1d3b88 }, red][j],
            0.932 + 0.014 * j,
            0.676,
            d * (width(vent) + 0.034),
            0.014,
            0.028,
            0.004,
            0,
            0,
            -0.18,
          )
        rim(black, 0.011, 30, (t) => side(mix(-0.83, 1, t), 0.466, d, 0.003))
        patch(-1, red, d * 0.593, 0.719, 0.229, 0.096, 0.018, 0.27, -d * 0.011, 0.086, black)
        patch(-1, ceramic, d * 0.659, 0.761, 0.157, 0.028, 0.028, 0.24, -d * 0.008)
        for (let k = 0; k < 3; k++)
          strip(-1, tail, 0.396 * d, 0.658 + k * 0.021, 0.792 * d, 0.648 + k * 0.021, 0.033, 0.005)
        exhaust(0.344 * d, 0.046)
        exhaust(0.447 * d, 0.046)
      }
    } else if (p) {
      intake(0, 0.297, 0.337,.092, -0.095)
      const crest = top(x - 0.138, 0)
      g.rb({ c: 0xb89047, m: 0.8 }, crest[0], crest[1] + 0.008, 0, 0.069, 0.009, 0.05, 0.004, 0, 0, -0.416)
      for (let i = 0; i < (c.id==="cayman"?0:5); i++) {
        const X = -1.847 - i * 0.04
        rim(black, 0.011, 24, (t) => {
          const q = top(X, (t - 0.5) * 0.995)
          q[1] += 0.012
          return q
        })
      }
      for (const d of [-1, 1]) {
        // Raised fender pods with raked oval projector faces.
        const lens = (a, h, L, mat) => {
          const at = (t, j) => {
            let z = 0.635 + a * cos(t) * j,
              y = 0.637 + h * sin(t) * j
            return [
              x - 0.182 - (y - 0.637) * 0.844 - (z - 0.635) * 0.425 + L + 0.018 * (1 - j * j),
              y,
              d * z,
            ]
          }
          if (mat === black)
            sheet(
              g,
              paint,
              48,
              10,
              (u, v) => {
                const q = at(u * tau, 1)
                q[0] -= 0.32 * v
                q[1] -= 0.078 * v * v
                q[2] -= d * 0.038 * v * v
                return q
              },
              [0, 1, 0],
            )
          sheet(g, mat, 48, 8, (u, v) => at(u * tau, v), [1, 1, 0])
          rim(mat === black ? chrome : black, 0.005, 48, (u) => at(u * tau, 1))
        }
        g.sph(paint, x - 0.405, 0.572, d * 0.634, 0.208, [1.097, 0.933, 0.865], 32)
        lens(0.157, 0.137, 0.002, black)
        lens(0.142, 0.125, 0.012, alloy)
        lens(0.132, 0.115, 0.02, ice)
        for (const [Y, Z0, rad] of [
          [0.674, 0.64, 0.071],
          [0.577, 0.631, 0.045],
        ]) {
          const proj = (t, a, L) => {
            const y = Y + sin(t) * rad * a * 0.74,
              z = Z0 + cos(t) * rad * a
            return [x - 0.182 - (y - 0.637) * 0.844 - (z - 0.635) * 0.425 + L, y, z * d]
          }
          sheet(g, black, 32, 1, (u, v) => proj(u * tau, v, 0.052), [1, 1, 0])
          rim(chrome, 0.009, 30, (u) => proj(u * tau, 1, 0.057))
          rim(light, 0.005, 28, (u) => proj(u * tau, 0.71, 0.061))
        }
        if(c.id==='cayman'){
          intake(d*.587,.306,.191,.117,.037)
          const mouth=(u,h,offset)=>{
            const a=tau*u, v=sin(a)*h
            return side(-.659-.054*v+.142*cos(a)*h*(1+.18*v),.491+.195*v,d,offset)
          }
          sheet(g,voidM,42,10,(u,h)=>mouth(u,h,.018),[0,0,d])
          rim(carbon,.009,42,u=>mouth(u,1,.022))
          for(let j=-4;j<=4;j++)rim(alloy,.0016,7,t=>{
            const v=j/5
            return side(-.659-.054*v+.14*(2*t-1)*sqrt(1-v*v),.491+.195*v,d,.021)
          })
          patch(-1,red,d*.621,.655,.198,.087,.019,.665,.035*d,.105,black)
          patch(-1,tail,d*.621,.647,.182,.056,.033,.665,.034*d,.1)
          strip(-1,ceramic,d*.465,.667,d*.765,.721,.043,.019)
          patch(-1,black,d*.592,.342,.152,.04,.021,.34)
          if(d===1){
            patch(-1,chrome,0,.225,.139,.058,.068,.37)
            patch(-1,black,0,.225,.123,.042,.078,.37)
          }
          continue
        }
        intake(0.582 * d, 0.307, 0.174, 0.099, 0.109)
        for(let l=0;l<4;l++){
          rim(carbon,.013,10,u=>{const a=top(1.217+l*.056,d*(.19+u*.247));a[1]+=.012;return a})
        }
        for(const axle of A.ax)for(let l=0;l<11;l++){
          const a=Math.PI*l/10,point=side(axle+(A.R+.054)*cos(a),A.R+(A.R+.054)*sin(a),d,.014)
          g.sph(alloy,...point,.005,[1,1,1],6)
        }
        strip(1, ceramic, 0.436 * d, 0.413, 0.734 * d, 0.433, 0.017, 0.021)
        strip(1, amber, 0.697 * d, 0.418, 0.742 * d, 0.426, 0.027, 0.012)
        patch(-1, red, 0.605 * d, 0.632, 0.224, 0.08, 0.019, 0.583, -d * 0.015, -0.09, black)
        strip(-1, tail, 0.413 * d, 0.658, 0.791 * d, 0.631, 0.032, 0.018)
        strip(-1, chrome, 0.486 * d, 0.618, 0.798 * d, 0.592, 0.034, 0.011)
        exhaust(0.492 * d, 0.049)
        exhaust(0.602 * d, 0.049)
      }
    } else if (r) {
      patch(1, voidM, 0, 0.338, 0.406, 0.129, 0.011, 0.36, 0, -0.265, black)
      for (let i = -5; i <= 5; i++)
        strip(
          1,
          carbon,
          -0.31 - i * 0.013,
          0.34 - i * 0.019,
          0.31 + i * 0.013,
          0.34 - i * 0.019,
          0.018,
          0.005,
        )
      oval(1, black, 0, 0.548, 0.059, 0.036, 0.03, alloy)
      for (const d of [-1, 1]) {
        strip(1, chrome, 0, 0.53, 0.049 * d, 0.56, 0.05, 0.006)
        patch(1, black, 0.599 * d, 0.571, 0.213, 0.077, 0.02, 0.649, 0.064 * d, -0.16, alloy)
        projector(0.595 * d, 0.58, 0.051)
        projector(0.48 * d, 0.536, 0.037)
        strip(1, amber, 0.716 * d, 0.598, 0.783 * d, 0.652, 0.041, 0.013)
        intake(d * 0.65, 0.337, 0.093, 0.104, -0.209)
        oval(1, chrome, d * 0.645, 0.305, 0.046, 0.048, 0.029, black)
        for (let j = 0; j < 3; j++)
          g.rb(
            alloy,
            0.879 + j * 0.038,
            0.565,
            d * (width(0.883) + 0.016),
            0.021,
            0.18,
            0.021,
            0.008,
            0,
            0,
            -0.196,
          )
        patch(-1, black, 0.604 * d, 0.695, 0.226, 0.103, 0.015, 0.68, 0.007 * d, 0, alloy)
        for (const [z, y, R] of [
          [0.64, 0.703, 0.087],
          [0.482, 0.685, 0.055],
        ]) {
          oval(-1, red, d * z, y, R, R, 0.036, chrome)
          oval(-1, tail, d * z, y, R * 0.766, R * 0.766, 0.052)
          oval(-1, ice, d * z, y, R * 0.535, R * 0.535, 0.068)
        }
        exhaust(0.572 * d, 0.067)
      }
    } else if (m) {
      intake(0, 0.325, 0.428, 0.079, 0.087)
      patch(1, black, 0, 0.608, 0.372, 0.128, 0.011, 0.37, 0, 0.188, chrome)
      for (let i = -2; i <= 2; i++)
        strip(
          1,
          alloy,
          -0.328 - i * 0.014,
          0.608 + 0.041 * i,
          0.328 + i * 0.014,
          0.608 + 0.041 * i,
          0.022,
          0.009,
        )
      star(1, 0.603, 0.095)
      star(-1, 0.74, 0.05)
      for (const d of [-1, 1]) {
        for (const [z, y, h] of [
          [0.467, 0.619, 0.093],
          [0.681, 0.654, 0.119],
        ]) {
          oval(1, alloy, z * d, y, h * 1.126, h, 0.01, black)
          projector(z * d, y, h * 0.767, 0.97)
        }
        intake(0.629 * d, 0.332, 0.123, 0.069, 0.065)
        oval(1, chrome, 0.628 * d, 0.332, 0.048, 0.042, 0.037)
        strip(1, alloy, 0.407 * d, 0.446, 0.768 * d, 0.446, 0.021, 0.009)
        rim(alloy, 0.008, 22, (t) => side(mix(-0.888, 0.982, t), 0.406, d, 0.005))
        patch(-1, red, 0.58 * d, 0.692, 0.2, 0.107, 0.022, 0.45, 0.041 * d, -0.248, black)
        for (let k = -1; k <= 1; k++)
          strip(
            -1,
            k === 0 ? ceramic : tail,
            0.439 * d,
            0.665 + k * 0.041,
            0.773 * d,
            0.717 + k * 0.041,
            0.042,
            0.012,
          )
        exhaust(0.51 * d, 0.047)
        exhaust(0.615 * d, 0.047)
      }
    } else {
      rings(1, 0.486)
      rings(-1, 0.753)
      intake(0, 0.302, 0.473, 0.101, -0.156)
      for (const d of [-1, 1]) {
        patch(1, black, 0.557 * d, 0.555, 0.244, 0.078, 0.016, 0.677, 0.044 * d, 0, alloy)
        for (const [z, y, R] of [
          [0.408, 0.53, 0.047],
          [0.546, 0.548, 0.062],
          [0.692, 0.586, 0.049],
        ])
          projector(d * z, y, R)
        intake(0.674 * d, 0.314, 0.087, 0.062)
        patch(1, amber, 0.679 * d, 0.414, 0.123, 0.022, 0.011, 0.396, 0.012 * d)
        g.rb(black, -0.731, 0.336, d * (width(-0.731) - 0.01), 0.232, 0.162, 0.023, 0.01, 0, 0, -0.184)
        g.rb(paint, -0.69, 0.404, d * (width(-0.76) + 0.004), 0.218, 0.066, 0.029, 0.012, 0, 0, -0.29)
        patch(-1, black, 0.505 * d, 0.681, 0.314, 0.11, 0.015, 0.615, 0, 0, black)
        for (let i = 0; i < 4; i++) {
          const z = d * (0.287 + i * 0.143)
          oval(-1, i === 3 ? amber : i === 0 ? ceramic : red, z, 0.691, 0.068, 0.071, 0.032, carbon)
          oval(-1, i === 3 ? amber : i === 0 ? alloy : tail, z, 0.691, 0.053, 0.056, 0.046)
        }
      }
      exhaust(-0.597, 0.076)
    }
  }
  Street.mods = (g, c, Z) => {
    const { A, x, w, p, b, m, s, r, width, wrap, top, deck, hood, side, end } = frame(c),
      o = c.setup,
      paint = Z.paint
    const rib = (mat, size, n, fn) => line(g, mat, size, n, fn)
    const box = (mat, X, Y, z, l, h, a, rz = 0) => g.rb(mat, X, Y, z, l, h, a, 0.008, 0, 0, rz)
    // Internal mount keeps the accessory buffer valid on stock cars.
    box(black, 0, 0.199, 0, 0.058, 0.022, 0.035)
    if (o.wing) {
      const high = o.wing === 2,
        pos = -x + (p ? 0.309 : 0.194),
        base = hood(pos),
        Y = base + (high ? (s||p||c.id==='evo' ? 0.33 : 0.265) : 0.073)
      for (const d of [-1, 1]) {
        if (s && high && !c.wrap) {
          const root = (u, v) => [
            pos + 0.23 * (1 - u) ** 2 - 0.18 * (1 - v) + 0.029 * cos(u * PI),
            base - 0.055 + u * (Y - base + 0.053),
            d * (0.668 + 0.071 * sin(u * PI)),
          ]
          sheet(
            g,
            paint,
            26,
            20,
            (u, t) => {
              const a = root(u, 0.5 + 0.51 * cos(t * tau))
              a[2] += 0.041 * sin(t * tau)
              return a
            },
            [0, 0, -1],
          )
        } else {
          box(
            high ? carbon : paint,
            pos,
            base + (Y - base) / 2 - 0.024,
            d * (high ? (c.id==='evo'?.73:.523) : 0.58),
            0.075,
            Y - base + 0.097,
            0.037,
            0.29,
          )
          if(high&&p)g.bar(carbon,[pos-.049,Y-.015,d*.518],[pos+.178,base+.009,d*.521],.023,8)
          if (high) box(carbon, pos - 0.055, Y, d * w * 0.93, 0.257, 0.117, 0.014, 0.032)
        }
      }
      if (s && high && !c.wrap)
        rib(paint, 0.054, 32, (t) => [pos - 0.074, Y + 0.037 * sin(t * PI), mix(-0.704, 0.704, t)])
      else {
        box(high ? carbon : paint, pos - 0.03, Y, 0, 0.207, 0.04, w * (high ? 1.88 : 1.55), -0.077)
        box(high ? black : paint, pos - 0.131, Y + 0.022, 0, 0.016, 0.034, w * (high ? 1.878 : 1.547))
      }
    }
    if (o.kit) {
      sheet(
        g,
        carbon,
        64,
        5,
        (u, v) => {
          const z = (u * 2 - 1) * width(x)
          return [wrap(x, z / width(x)) + 0.081 - 0.222 * v, 0.137 - 0.012 * sin(v * PI), z]
        },
        [0, 1, 0],
      )
      rib(carbon, 0.017, 52, (t) => {
        const u = t * 2 - 1
        return [wrap(x, u) + 0.072, 0.141, width(x) * u]
      })
      for (const d of [-1, 1]) {
        box(carbon, (A.ax[0] + A.ax[1]) / 2, 0.124, d * (w - 0.036), c.wb - 0.71, 0.037, 0.139)
        if (o.kit === 2) {
          for (let i = 0; i < 2; i++)
            box(
              carbon,
              x - A.front * 0.8,
              0.258 + i * 0.066,
              d * (width(x) - 0.042),
              0.219,
              0.02,
              0.162,
              -0.21,
            )
          for (const a of A.ax)
            rib(paint, 0.033, 48, (t) =>
              side(a + (A.R + 0.054) * cos(PI * t), A.R + (A.R + 0.054) * sin(PI * t), d, 0.023),
            )
        }
      }
    }
    if(o.vinyl===3 && ['cayman','evo','eclipse','gti'].includes(c.id)){
      const h=A.rh
      box(carbon,-.266,h+.039,0,.39,.066,.519,.063)
      box(black,-.067,h+.035,0,.013,.043,.46)
      box(paint,-.263,h+.068,0,.389,.021,.525,.05)
    }
    if (o.vinyl===1||o.vinyl===2) {
      const mat = o.vinyl === 1 ? black : ceramic
      for (const d of [-1, 1]) {
        for (const [a, q] of [
          [0.039, 0.181],
          [0.204, 0.234],
        ])
          sheet(
            g,
            mat,
            45,
            5,
            (u, v) => {
              const pt = top(mix(A.roof[3][0] + 0.13, x - 0.03, u), mix(a, q, v) * d)
              pt[1] += 0.004
              return pt
            },
            [0, 1, 0],
          )
        sheet(
          g,
          mat,
          40,
          5,
          (u, v) => side(mix(A.ax[1] + 0.405, A.ax[0] - 0.405, u), 0.341 + 0.088 * v - 0.05 * u, d, 0.006),
          [0, 0, d],
        )
      }
    }
  }
})()
