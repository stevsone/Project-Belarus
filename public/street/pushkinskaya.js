// 1-to-1 Reconstruction of Pushkinskaya Square & Roundabout (пр. Пушкина × ул. Притыцкого, Минск)
// Verified against 2026 Yandex Maps Panoramas:
// - SW (Притыцкого 21/23): Terraced grassy hillside, walkable multi-flight GYM24 staircase (Street.pushkinStep),
//   2-story dark-graphite GYM24 + COLIZEUM commercial podium, juniper mounds, floral carpet, billboards & Hotel Orbita banners.
// - NW (Притыцкого 30А/32/34): Beige tiled pedestrian plaza, Doner King / Атом Донер / Papa Doner / Маранита pavilion,
//   Белфармация pharmacy wing with glowing green cross, brick-curbed billboard planter, Аптека бережливых & bus shelter.
// - NE (пр. Пушкина 28/28А): Мак.by restaurant + МакДрайв, iconic 11.8m Мак.by heart totem pylon,
//   modern dark glass bus shelter «Станцыя метро «Пушкінская» / Ст.м. «Пушкинская»», dome kiosk, benches & tiled plaza.
// - SE + Full Signalized Roundabout: 12 live-animated LED traffic light poles (vehicle + pedestrian),
//   zebra crosswalks, yellow zigzag bus-bay road markings, galvanized pedestrian guardrails,
//   overhead trolleybus contact wires + cross-spans, and Belarusian road signs.
;(() => {
  const { cos, sin, PI, hypot, abs, min, max, floor } = Math

  // ===== WALKABLE PEDESTRIAN COLLISION FOR THE GYM24 HILLSIDE STAIRCASE & UPPER TERRACE =====
  // Anchor: X0 = -4422.5, Z0 = -982.5, local axis aligned with Prytytskogo / GYM24 podium (a = -0.098 rad)
  // Local +Z goes South into GYM24 podium; Local -Z goes North down the hillside stairs to Prytytskogo sidewalk!
  const GX0 = -4422.5,
    GZ0 = -982.5,
    GA = -0.098,
    GCA = cos(GA),
    GSA = sin(GA)
  Street.pushkinGymTopY = 30.52
  Street.pushkinGymBotY = 26.42

  Street.pushkinStep = (wx, wz, ground) => {
    // 1. Walkable Green (пр. Пушкина, 37) entrance stairs: (-4353.8, -820.7) top -> (-4329.5, -822.2) bottom!
    if (wx >= -4355.5 && wx <= -4327.5 && wz >= -824.8 && wz <= -817.8) {
      const f = min(1, max(0, (-4329.5 - wx) / 24.3))
      const topLift = Street.greenDeckLift ?? 1.25
      return max(ground, ground + f * topLift)
    }
    // 2. Walkable пр. Пушкина, 33 fieldstone-wall stairs («ЦирюльникЪ» terrace): x in [-4316..-4308], z in [-580..-571] & [-552..-543]
    if (wx >= -4316.5 && wx <= -4308.0 && ((wz >= -580.5 && wz <= -571.0) || (wz >= -552.5 && wz <= -543.0))) {
      const f = min(1, max(0, (-4309.0 - wx) / 6.2))
      return max(ground, ground + f * 1.38)
    }
    // 3. Walkable ул. Дунина-Марцинкевича, 10 hillside stairs: x in [-4356..-4344], z in [-708..-698]
    if (wx >= -4356.0 && wx <= -4344.0 && wz >= -708.5 && wz <= -698.0) {
      const f = min(1, max(0, (wz - -708.0) / 9.5))
      return max(ground, ground + f * 1.45)
    }
    const dx = wx - GX0,
      dz = wz - GZ0
    if (abs(dx) > 72 || abs(dz) > 68) return ground
    // Transform world delta into GYM24 local frame (inverse of kit transform: wx = X + c*x - s*z, wz = Z + s*x + c*z)
    const lx = GCA * dx + GSA * dz
    const lz = -GSA * dx + GCA * dz
    // Solid building footprint of GYM24 + COLIZEUM podium (lx in [-57.5, +2.5], lz in [0.2, 34.5])
    if (lx >= -57.5 && lx <= 2.5 && lz >= 0.2 && lz <= 34.5) return Infinity
    // Upper paved terrace promenade right in front of GYM24 & COLIZEUM (lz in [-6.8, 0.3], lx in [-57.5, 4.5])
    if (lx >= -57.5 && lx <= 4.5 && lz >= -6.8 && lz <= 0.3) {
      return max(ground, Street.pushkinGymTopY)
    }
    // Wide 3-flight concrete/granite GYM24 staircase descending from lz = -6.8 down to lz = -36.8 (lx in [-8.0, -1.0])
    if (lx >= -8.0 && lx <= -1.0 && lz >= -37.2 && lz <= -6.8) {
      const topY = Street.pushkinGymTopY
      const botY = Street.pushkinGymBotY
      const span = max(0.5, topY - botY)
      const d = -lz - 6.8 // 0 at top terrace -> 30.0 at bottom apron
      let frac = 0
      if (d <= 8.0) {
        // Flight 1 (8 steps)
        frac = floor((d / 8.0) * 8) / 24
      } else if (d <= 11.2) {
        // Upper landing
        frac = 8 / 24
      } else if (d <= 19.2) {
        // Flight 2 (8 steps)
        frac = (8 + floor(((d - 11.2) / 8.0) * 8)) / 24
      } else if (d <= 22.4) {
        // Lower landing
        frac = 16 / 24
      } else if (d <= 30.0) {
        // Flight 3 (8 steps)
        frac = (16 + min(8, floor(((d - 22.4) / 7.6) * 8))) / 24
      } else {
        frac = 1
      }
      return max(ground, topY - frac * span)
    }
    return ground
  }

  Street.registerPushkinskaya = ({
    near,
    kit,
    pane,
    Geometry,
    T,
    uniforms,
    shader,
    shelterWindow,
    smokedGlass,
    galileoGlass,
  }) => {
    const texCache = new Map()
    const matCache = new Map()

    function makeShaderMat(key, canvas, opts = {}) {
      if (matCache.has(key)) return matCache.get(key)
      const map = new T.CanvasTexture(canvas)
      map.anisotropy = 8
      if (opts.repeat) {
        map.wrapS = map.wrapT = T.RepeatWrapping
        map.repeat.set(opts.repeat[0], opts.repeat[1])
      }
      const nightGlow = opts.nightGlow ?? 1.15
      const sunMul = opts.sunMul ?? 0.44
      const mat = new T.ShaderMaterial({
        uniforms: { ...uniforms, atlas: { value: map } },
        transparent: !!opts.transparent,
        polygonOffset: !!opts.polygonOffset,
        polygonOffsetFactor: opts.polygonOffset ? -2 : 0,
        polygonOffsetUnits: opts.polygonOffset ? -2 : 0,
        side: opts.doubleSide ? T.DoubleSide : T.FrontSide,
        vertexShader:
          'varying vec2 vUV;varying vec3 vPos;void main(){vUV=uv;vec4 p=modelMatrix*vec4(position,1.);vPos=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',
        fragmentShader:
          shader +
          `uniform sampler2D atlas;varying vec2 vUV;varying vec3 vPos;void main(){vec4 c=texture2D(atlas,vUV);if(c.a<.25)discard;vec3 col=pow(c.rgb,vec3(2.2))*(.84+uSun*${sunMul.toFixed(2)}+${nightGlow.toFixed(2)}*uNight);gl_FragColor=vec4(fogged(col,vPos),${opts.transparent ? 'c.a' : '1.'});}`,
      })
      matCache.set(key, mat)
      texCache.set(key, map)
      return mat
    }

    // Crisp custom canvas sign helper
    function richSign(key, w, h, drawFn, opts = {}) {
      if (matCache.has(key)) return matCache.get(key)
      const c = document.createElement('canvas')
      c.width = w
      c.height = h
      drawFn(c.getContext('2d'), w, h)
      return makeShaderMat(key, c, opts)
    }

    // Shared procedural Minsk warm-grey/beige weathered brick-paver sidewalk tile texture (Matches Photos 2, 3, 6!)
    function getPaverMaterial() {
      if (matCache.has('__pkPaver__')) return matCache.get('__pkPaver__')
      const c = document.createElement('canvas')
      c.width = c.height = 512
      const g = c.getContext('2d')
      g.fillStyle = '#8b8273'
      g.fillRect(0, 0, 512, 512)
      let seed = 42
      const rnd = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0), seed / 4294967296)
      const bw = 32,
        bh = 16
      for (let row = 0; row < 512 / bh; row++) {
        const off = (row % 2) * (bw / 2)
        for (let col = -1; col <= 512 / bw; col++) {
          const x = col * bw + off,
            y = row * bh
          const v = rnd()
          const r = (146 + v * 26) | 0,
            gr = (138 + v * 24) | 0,
            b = (120 + v * 20) | 0
          g.fillStyle = `rgb(${r},${gr},${b})`
          g.fillRect(x + 1.5, y + 1.5, bw - 3, bh - 3)
          g.strokeStyle = 'rgba(42,38,32,0.52)'
          g.lineWidth = 1.4
          g.strokeRect(x + 0.7, y + 0.7, bw - 1.4, bh - 1.4)
        }
      }
      const map = new T.CanvasTexture(c)
      map.wrapS = map.wrapT = T.RepeatWrapping
      map.anisotropy = 8
      const mat = new T.ShaderMaterial({
        uniforms: { ...uniforms, atlas: { value: map } },
        polygonOffset: true,
        polygonOffsetFactor: -2,
        polygonOffsetUnits: -2,
        vertexShader:
          'varying vec2 vUV;varying vec3 vPos;void main(){vUV=uv;vec4 p=modelMatrix*vec4(position,1.);vPos=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',
        fragmentShader:
          shader +
          'uniform sampler2D atlas;varying vec2 vUV;varying vec3 vPos;void main(){vec3 t=pow(texture2D(atlas,vUV).rgb,vec3(2.2));vec3 col=t*(uAmb*.55+sunL(vPos,vec3(0.,1.,0.),.25)*.58+.10*uNight);gl_FragColor=vec4(fogged(col,vPos),1.);}',
      })
      matCache.set('__pkPaver__', mat)
      return mat
    }

    // Terrain-hugging tiled plaza sheet mesh (samples exact ctx.H(wx,wz) at every grid vertex — ZERO floating!)
    function addTiledPlaza(ctx, cx, cz, width, depth, angle, yLift = 0.055, segX = 14, segZ = 10) {
      const ca = cos(angle),
        sa = sin(angle)
      const pos = [],
        uvs = [],
        idx = []
      for (let iz = 0; iz <= segZ; iz++) {
        const vz = (iz / segZ - 0.5) * depth
        for (let ix = 0; ix <= segX; ix++) {
          const vx = (ix / segX - 0.5) * width
          const wx = cx + ca * vx - sa * vz
          const wz = cz + sa * vx + ca * vz
          const wy = ctx.H(wx, wz) + yLift
          pos.push(wx, wy, wz)
          uvs.push(vx / 3.2, vz / 3.2)
        }
      }
      const stride = segX + 1
      for (let iz = 0; iz < segZ; iz++) {
        for (let ix = 0; ix < segX; ix++) {
          const a = iz * stride + ix,
            b = a + 1,
            c = a + stride,
            d = c + 1
          idx.push(a, c, b, b, c, d)
        }
      }
      const geo = new T.BufferGeometry()
      geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
      geo.setAttribute('uv', new T.Float32BufferAttribute(uvs, 2))
      geo.setIndex(idx)
      geo.computeVertexNormals()
      const mesh = new T.Mesh(geo, getPaverMaterial())
      mesh.layers.enable(1)
      ctx.group.add(mesh)
    }

    // Custom Mak.by Heart Logo Material (Photo 6 iconic dark-brown plate with glowing yellow-green heart!)
    function getMakHeartMat() {
      return richSign(
        '__makHeart__',
        512,
        512,
        (g, w, h) => {
          g.fillStyle = '#241c18'
          g.fillRect(0, 0, w, h)
          g.strokeStyle = '#6c5a44'
          g.lineWidth = 14
          g.strokeRect(10, 10, w - 20, h - 20)
          // Stylized Mak.by golden-yellow & emerald-green ribbon heart emblem!
          g.lineCap = 'round'
          g.lineJoin = 'round'
          g.lineWidth = 34
          const grad = g.createLinearGradient(80, 80, 430, 430)
          grad.addColorStop(0, '#f4cc24')
          grad.addColorStop(0.55, '#c6df2a')
          grad.addColorStop(1, '#30b848')
          g.strokeStyle = grad
          g.beginPath()
          g.moveTo(256, 405)
          g.bezierCurveTo(118, 308, 78, 198, 134, 132)
          g.bezierCurveTo(176, 84, 240, 108, 256, 166)
          g.bezierCurveTo(272, 108, 336, 84, 378, 132)
          g.bezierCurveTo(434, 198, 394, 308, 256, 405)
          g.stroke()
          // Inner warm leaf accent
          g.fillStyle = '#2fb64a'
          g.beginPath()
          g.arc(322, 166, 22, 0, PI * 2)
          g.fill()
        },
        { nightGlow: 1.85 },
      )
    }

    function getMakWordmarkMat() {
      return richSign(
        '__makWordmark__',
        768,
        224,
        (g, w, h) => {
          g.fillStyle = '#231c18'
          g.fillRect(0, 0, w, h)
          // Mini heart left
          g.lineWidth = 14
          g.strokeStyle = '#e8cf28'
          g.beginPath()
          g.moveTo(106, 162)
          g.bezierCurveTo(54, 122, 42, 74, 68, 52)
          g.bezierCurveTo(86, 36, 102, 52, 106, 74)
          g.bezierCurveTo(110, 52, 126, 36, 144, 52)
          g.bezierCurveTo(170, 74, 158, 122, 106, 162)
          g.stroke()
          g.fillStyle = '#f8f5ee'
          g.font = '900 116px Unbounded, Arial, sans-serif'
          g.textBaseline = 'middle'
          g.fillText('Мак', 194, 118)
          g.fillStyle = '#36c252'
          g.fillText('.by', 488, 118)
        },
        { nightGlow: 1.75 },
      )
    }

    function getMak24Mat() {
      return richSign(
        '__mak24__',
        384,
        256,
        (g, w, h) => {
          g.fillStyle = '#221c18'
          g.fillRect(0, 0, w, h)
          g.fillStyle = '#e8c426'
          g.beginPath()
          g.arc(w / 2, h / 2, 92, 0, PI * 2)
          g.fill()
          g.fillStyle = '#1d1916'
          g.font = '900 84px Arial, sans-serif'
          g.textAlign = 'center'
          g.textBaseline = 'middle'
          g.fillText('24ч', w / 2, h / 2 + 4)
        },
        { nightGlow: 1.6 },
      )
    }

    // Modern Minsk Bus Shelter Bilingual Fascia (Photo 6: "Станцыя метро «Пушкінская»" | "Ст.м. «Пушкинская»")
    function getBusFasciaMat(leftText, rightText) {
      const key = '__busFascia__' + leftText + rightText
      return richSign(
        key,
        1536,
        160,
        (g, w, h) => {
          g.fillStyle = '#272a2e'
          g.fillRect(0, 0, w, h)
          g.fillStyle = '#474c52'
          g.fillRect(0, h - 10, w, 10)
          g.fillStyle = '#f2f4f6'
          g.textBaseline = 'middle'
          g.font = '700 58px Manrope, Arial, sans-serif'
          g.textAlign = 'left'
          g.fillText(leftText, 44, h * 0.5)
          g.font = '600 44px Manrope, Arial, sans-serif'
          g.textAlign = 'right'
          g.fillStyle = '#d6dce2'
          g.fillText(rightText, w - 44, h * 0.5)
        },
        { nightGlow: 1.05 },
      )
    }

    // Road Sign Materials (Pedestrian 5.16.1, Give Way 2.4, Roundabout 4.3, Bus Stop 5.12.1)
    function getRoadSignMat(kind) {
      const key = '__rsign__' + kind
      return richSign(
        key,
        256,
        256,
        (g, w, h) => {
          g.clearRect(0, 0, w, h)
          if (kind === 'ped') {
            // Belarusian neon-yellow backing square + blue pedestrian crossing sign!
            g.fillStyle = '#d8f018'
            g.fillRect(6, 6, 244, 244)
            g.fillStyle = '#1256a8'
            g.fillRect(28, 28, 200, 200)
            g.strokeStyle = '#fff'
            g.lineWidth = 7
            g.strokeRect(34, 34, 188, 188)
            g.fillStyle = '#fff'
            g.beginPath()
            g.moveTo(128, 56)
            g.lineTo(206, 202)
            g.lineTo(50, 202)
            g.closePath()
            g.fill()
            // Walking figure silhouette + zebra bars
            g.fillStyle = '#181c22'
            g.beginPath()
            g.arc(132, 108, 11, 0, PI * 2)
            g.fill()
            g.lineWidth = 10
            g.strokeStyle = '#181c22'
            g.beginPath()
            g.moveTo(130, 120)
            g.lineTo(124, 154)
            g.lineTo(108, 186)
            g.moveTo(124, 154)
            g.lineTo(146, 184)
            g.moveTo(128, 130)
            g.lineTo(106, 148)
            g.moveTo(128, 130)
            g.lineTo(152, 144)
            g.stroke()
            for (let i = 0; i < 5; i++) g.fillRect(72 + i * 24, 190, 14, 8)
          } else if (kind === 'giveway') {
            // Inverted red-white triangle (Уступи дорогу)
            g.fillStyle = '#fff'
            g.beginPath()
            g.moveTo(18, 26)
            g.lineTo(238, 26)
            g.lineTo(128, 232)
            g.closePath()
            g.fill()
            g.strokeStyle = '#d42028'
            g.lineWidth = 26
            g.lineJoin = 'round'
            g.stroke()
          } else if (kind === 'roundabout') {
            g.fillStyle = '#1256a8'
            g.beginPath()
            g.arc(128, 128, 116, 0, PI * 2)
            g.fill()
            g.strokeStyle = '#fff'
            g.lineWidth = 10
            g.stroke()
            g.lineWidth = 18
            for (let i = 0; i < 3; i++) {
              const a0 = (i * PI * 2) / 3 + 0.25
              g.beginPath()
              g.arc(128, 128, 62, a0, a0 + 1.35)
              g.stroke()
            }
          } else if (kind === 'bus') {
            // Tall blue Belarusian bus-stop sign (Photo 3!)
            g.fillStyle = '#1458a8'
            g.fillRect(36, 12, 184, 232)
            g.strokeStyle = '#fff'
            g.lineWidth = 8
            g.strokeRect(42, 18, 172, 220)
            g.fillStyle = '#fff'
            g.fillRect(62, 46, 132, 118)
            g.fillStyle = '#182230'
            g.fillRect(78, 68, 100, 62)
            g.fillStyle = '#90c8f0'
            g.fillRect(86, 76, 84, 28)
            g.fillStyle = '#182230'
            g.beginPath()
            g.arc(98, 134, 11, 0, PI * 2)
            g.arc(158, 134, 11, 0, PI * 2)
            g.fill()
            g.fillStyle = '#fff'
            g.font = 'bold 26px Arial'
            g.textAlign = 'center'
            g.fillText('А · Т', 128, 206)
          }
        },
        { transparent: true, doubleSide: true, nightGlow: 0.7 },
      )
    }

    // Billboard ad artwork textures (Photos 2 & 4!)
    function getBillboardMat(variant) {
      const key = '__pkBill__' + variant
      return richSign(
        key,
        512,
        256,
        (g, w, h) => {
          if (variant === 0) {
            const gr = g.createLinearGradient(0, 0, w, h)
            gr.addColorStop(0, '#102446')
            gr.addColorStop(1, '#d62448')
            g.fillStyle = gr
            g.fillRect(0, 0, w, h)
            g.fillStyle = '#fff'
            g.font = '900 46px Unbounded, Arial'
            g.fillText('GYM24', 36, 92)
            g.fillStyle = '#e4f028'
            g.font = '700 32px Manrope, Arial'
            g.fillText('ФИТНЕС 24/7 · ПРИТЫЦКОГО 23', 36, 152)
            g.fillStyle = '#ffffffcc'
            g.font = '600 24px Manrope, Arial'
            g.fillText('ПЕРВАЯ ТРЕНИРОВКА БЕСПЛАТНО', 36, 206)
          } else if (variant === 1) {
            const gr = g.createLinearGradient(0, 0, w, h)
            gr.addColorStop(0, '#0d365c')
            gr.addColorStop(1, '#1b88a8')
            g.fillStyle = gr
            g.fillRect(0, 0, w, h)
            g.fillStyle = '#ffdf46'
            g.font = '900 44px Unbounded, Arial'
            g.fillText('МИНСК · 2026', 36, 96)
            g.fillStyle = '#fff'
            g.font = '700 30px Manrope, Arial'
            g.fillText('ГОСТИНИЦА ОРБИТА · К/Т АВРОРА', 36, 162)
          } else if (variant === 2) {
            const gr = g.createLinearGradient(0, 0, w, h)
            gr.addColorStop(0, '#181828')
            gr.addColorStop(1, '#3c1e5c')
            g.fillStyle = gr
            g.fillRect(0, 0, w, h)
            g.fillStyle = '#ff3640'
            g.font = '900 50px Unbounded, Arial'
            g.fillText('COLIZEUM', 36, 96)
            g.fillStyle = '#fff'
            g.font = '700 28px Manrope, Arial'
            g.fillText('КИБЕРСПОРТИВНАЯ АРЕНА · 24/7', 36, 162)
          } else {
            // Vertical silver-frame billboard (Photo 2!)
            const gr = g.createLinearGradient(0, 0, 0, h)
            gr.addColorStop(0, '#1d324c')
            gr.addColorStop(1, '#265c78')
            g.fillStyle = gr
            g.fillRect(0, 0, w, h)
            g.fillStyle = '#ffd238'
            g.font = '900 48px Unbounded, Arial'
            g.fillText('DONER KING', 28, 96)
            g.fillStyle = '#fff'
            g.font = '700 30px Manrope, Arial'
            g.fillText('ПРИТЫЦКОГО 30А · 24ч', 28, 166)
          }
        },
        { nightGlow: 1.2 },
      )
    }

    // Live-Animated Synchronized 3-Aspect Vehicle & Pedestrian LED Traffic Light Shaders (reads uniforms.uTime!)
    // phaseShift: 0 for N–S (пр. Пушкина), 0.5 for E–W (ул. Притыцкого)
    function getTrafficHeadMat(phaseShift, isPed = false) {
      const key = `__tfc__${phaseShift}_${isPed ? 'p' : 'v'}`
      if (matCache.has(key)) return matCache.get(key)
      const mat = new T.ShaderMaterial({
        uniforms: { ...uniforms, uPhase: { value: phaseShift } },
        vertexShader:
          'varying vec2 vUV;varying vec3 vPos;void main(){vUV=uv;vec4 p=modelMatrix*vec4(position,1.);vPos=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',
        fragmentShader:
          shader +
          `uniform float uPhase;
           varying vec2 vUV;varying vec3 vPos;
           void main(){
             float cyc = fract(uTime / 24.0 + uPhase);
             vec3 col = vec3(0.035, 0.038, 0.042);
             ${
               isPed
                 ? `
             float greenOn = step(0.04, cyc) * step(cyc, 0.40);
             float blink = cyc > 0.34 && cyc < 0.40 ? step(0.5, fract(uTime * 3.0)) : 1.0;
             float redOn = 1.0 - greenOn;
             float dTop = length((vUV - vec2(0.5, 0.72)) * vec2(1.0, 2.0));
             float dBot = length((vUV - vec2(0.5, 0.28)) * vec2(1.0, 2.0));
             float mTop = smoothstep(0.38, 0.24, dTop);
             float mBot = smoothstep(0.38, 0.24, dBot);
             col += vec3(1.9, 0.14, 0.10) * mTop * (0.08 + 1.15 * redOn);
             col += vec3(0.10, 1.85, 0.55) * mBot * (0.08 + 1.15 * greenOn * blink);
             `
                 : `
             float greenOn = step(0.0, cyc) * step(cyc, 0.42);
             float gBlink = cyc > 0.36 && cyc < 0.42 ? step(0.5, fract(uTime * 3.0)) : 1.0;
             float amberOn = (step(0.42, cyc) * step(cyc, 0.49)) + (step(0.95, cyc) * step(cyc, 1.0));
             float redOn = step(0.49, cyc);
             float dR = length((vUV - vec2(0.5, 0.81)) * vec2(1.0, 2.9));
             float dY = length((vUV - vec2(0.5, 0.50)) * vec2(1.0, 2.9));
             float dG = length((vUV - vec2(0.5, 0.19)) * vec2(1.0, 2.9));
             col += vec3(2.1, 0.15, 0.10) * smoothstep(0.39, 0.22, dR) * (0.07 + 1.25 * redOn);
             col += vec3(2.0, 1.35, 0.08) * smoothstep(0.39, 0.22, dY) * (0.07 + 1.25 * amberOn);
             col += vec3(0.10, 2.0, 0.48) * smoothstep(0.39, 0.22, dG) * (0.07 + 1.25 * greenOn * gBlink);
             `
             }
             gl_FragColor = vec4(fogged(col * (1.0 + uNight * 0.55), vPos), 1.0);
           }`,
      })
      matCache.set(key, mat)
      return mat
    }

    // Reusable modern Minsk dark-graphite glass bus/trolleybus shelter (Photo 6!)
    function addBusShelter(ctx, wx, wz, angle, leftTitle, rightTitle) {
      const { box, decal, g, solid, finish } = kit(ctx, wx, wz, angle)
      const base = ctx.H(wx, wz)
      const dark = 0x24272c,
        steel = 0x5c626a,
        wood = 0x8b623c
      // Dark cantilevered roof fascia (9.0m wide along local X, 2.2m deep along local Z, open toward +Z road!)
      box(dark, 0, 2.74, 0.18, 9.2, 0.36, 2.38, 56)
      box(0x3a3f46, 0, 2.54, 0.18, 9.24, 0.05, 2.42)
      // Underside light soffit & warm LED bar
      box(0xd8dde2, 0, 2.53, 0.15, 8.7, 0.04, 1.95)
      box(0xfff4d8, 0, 2.50, 0.15, 7.6, 0.03, 0.14, 110)
      // Bilingual fascia sign facing the road (+Z) and sidewalk (-Z)
      const fasciaMat = getBusFasciaMat(leftTitle, rightTitle)
      decal(fasciaMat, 0, 2.74, 1.39, 9.0, 0.34, 0)
      decal(fasciaMat, 0, 2.74, -1.03, 9.0, 0.34, PI)
      // Rear vertical structural posts + glass panels
      for (const px of [-4.2, -2.1, 0, 2.1, 4.2]) {
        box(dark, px, 1.32, -0.90, 0.12, 2.64, 0.14)
      }
      // Clear back glass wall & right-side ad lightbox citylight (Photo 6!)
      const ca = cos(angle),
        sa = sin(angle)
      const bk = new T.Mesh(new T.PlaneGeometry(8.2, 2.15), shelterWindow)
      bk.rotation.y = -angle
      bk.position.set(wx + sa * 0.88, base + 1.34, wz - ca * 0.88)
      ctx.group.add(bk)
      // Side citylight enclosure on right (-X or +X end)
      box(dark, 4.28, 1.32, 0.15, 0.24, 2.52, 1.65)
      decal(getBillboardMat(1), 4.42, 1.35, 0.15, 1.48, 2.08, PI / 2)
      decal(getBillboardMat(0), 4.14, 1.35, 0.15, 1.48, 2.08, -PI / 2)
      // Left side glass windscreen
      const sd = new T.Mesh(new T.PlaneGeometry(1.55, 2.15), shelterWindow)
      sd.rotation.y = -angle + PI / 2
      sd.position.set(wx - ca * 4.22 - sa * 0.12, base + 1.34, wz - sa * 4.22 + ca * 0.12)
      ctx.group.add(sd)
      // Dark slatted wooden passenger waiting bench + stainless litter bin
      for (const bx of [-3.1, -1.1, 0.9, 2.6]) box(steel, bx, 0.24, -0.45, 0.10, 0.46, 0.46)
      for (let s = -2; s <= 2; s++) box(wood, -0.25, 0.49, -0.45 + s * 0.085, 6.2, 0.06, 0.072)
      g.cyl({ c: 0x9aa2aa }, 3.45, 0.40, -0.30, 0.22, 0.20, 0.78, 'y', 10)
      // Yellow tactile warning edge tiles along the curb in front of shelter (+Z = 2.05)
      box(0xe6be32, 0, 0.065, 2.05, 14.5, 0.03, 0.56)
      solid(0, -0.8, 1.2)
      finish()
    }

    // Reusable Synchronized Minsk Cantilevered L-Arm Traffic Light Pole (Vehicle + Pedestrian LEDs!)
    function addTrafficLightPole(ctx, wx, wz, angle, phaseShift, armLen = 5.4, withPed = true) {
      const { box, decal, g, solid, finish } = kit(ctx, wx, wz, angle)
      const galv = 0x5c6268,
        visor = 0x16191e
      // Vertical galvanized steel mast (h = 6.2m) + base flange (flag 56 = matte galvanized steel!)
      let s0 = g.c.length
      g.cyl({ c: 0x484d54 }, 0, 0.20, 0, 0.24, 0.28, 0.40, 'y', 10)
      g.cyl({ c: galv }, 0, 3.15, 0, 0.11, 0.16, 6.2, 'y', 10)
      // Overhead horizontal L-cantilever arm extending along local +X over traffic lanes!
      g.cyl({ c: galv }, armLen * 0.5, 5.95, 0, 0.075, 0.10, armLen, 'x', 8)
      g.bar({ c: galv }, [0.05, 5.15, 0], [1.35, 5.95, 0], 0.045, 6) // diagonal gusset brace
      ctx.flags(g, s0, 56)

      const vehMat = getTrafficHeadMat(phaseShift, false)
      const pedMat = getTrafficHeadMat(phaseShift, true)

      // Overhead 3-aspect vehicle signal head hanging at end of cantilever arm (faces oncoming traffic along -Z & +Z!)
      for (const hx of [armLen - 0.65, armLen * 0.52]) {
        box(visor, hx, 5.42, 0, 0.36, 1.04, 0.28)
        for (const ly of [5.72, 5.42, 5.12]) {
          box(visor, hx, ly + 0.09, -0.19, 0.34, 0.04, 0.18) // matte top visor hood
          box(visor, hx, ly + 0.09, 0.19, 0.34, 0.04, 0.18)
        }
        decal(vehMat, hx, 5.42, -0.155, 0.30, 0.96, PI)
        decal(vehMat, hx, 5.42, 0.155, 0.30, 0.96, 0)
      }
      // Secondary lower roadside vehicle head on mast (y = 3.15m)
      box(visor, 0.26, 3.15, 0, 0.34, 0.98, 0.26)
      decal(vehMat, 0.26, 3.15, -0.145, 0.28, 0.90, PI)
      decal(vehMat, 0.26, 3.15, 0.145, 0.28, 0.90, 0)

      // Pedestrian 2-aspect walk/stop signal head facing across the crosswalk (+X / -X!)
      if (withPed) {
        box(visor, -0.24, 2.55, 0, 0.26, 0.62, 0.30)
        decal(pedMat, -0.38, 2.55, 0, 0.26, 0.56, -PI / 2)
        decal(pedMat, -0.10, 2.55, 0, 0.26, 0.56, PI / 2)
      }
      // Blue pedestrian crossing sign (5.16.1) mounted cleanly on the mast!
      decal(getRoadSignMat('ped'), 0, 4.35, -0.16, 0.82, 0.82, PI)
      decal(getRoadSignMat('ped'), 0, 4.35, 0.16, 0.82, 0.82, 0)
      solid(0, 0, 0.35)
      finish()
    }

    // Terrain-hugging road marking strip (white zebra crosswalk / yellow bus-bay zigzag!)
    function addZebraCrosswalk(ctx, cx, cz, width, length, angle) {
      const ca = cos(angle),
        sa = sin(angle)
      const g = new Geometry()
      const base = ctx.H(cx, cz)
      const stripes = max(4, Math.round(width / 1.15))
      for (let i = 0; i < stripes; i++) {
        const vx = ((i + 0.5) / stripes - 0.5) * width
        const wx = cx + ca * vx,
          wz = cz + sa * vx
        const dy = ctx.H(wx, wz) - base
        // Alternating Minsk white & yellow high-visibility crosswalk stripes!
        g.box({ c: i % 2 === 0 ? 0xf2f4f6 : 0xf2c622 }, vx, dy + 0.055, 0, 0.52, 0.025, length)
      }
      // Stop line 2.4m before crosswalk
      const sx = cx - sa * (length * 0.5 + 2.2),
        sz = cz + ca * (length * 0.5 + 2.2)
      g.box({ c: 0xf0f2f4 }, 0, ctx.H(sx, sz) - base + 0.055, length * 0.5 + 2.2, width, 0.025, 0.42)
      ctx.add(g, cx, cz, angle)
    }

    function addYellowBusZigzag(ctx, cx, cz, length, angle) {
      const ca = cos(angle),
        sa = sin(angle)
      const g = new Geometry()
      const base = ctx.H(cx, cz)
      const zigs = max(4, Math.round(length / 3.4))
      const step = length / zigs
      const yCol = 0xf2c21c
      // Outer bus-bay boundary dashed border + crisp bright yellow 1.17 zigzag segments!
      for (let i = 0; i < zigs; i++) {
        const x0 = -length * 0.5 + i * step
        const xm = x0 + step * 0.5
        const x1 = x0 + step
        const wx0 = cx + ca * x0,
          wz0 = cz + sa * x0
        const wxm = cx + ca * xm,
          wzm = cz + sa * xm
        const wx1 = cx + ca * x1,
          wz1 = cz + sa * x1
        const y0 = ctx.H(wx0, wz0) - base + 0.06
        const ym = ctx.H(wxm, wzm) - base + 0.06
        const y1 = ctx.H(wx1, wz1) - base + 0.06
        g.bar({ c: yCol }, [x0, y0, -1.15], [xm, ym, 1.15], 0.12, 4)
        g.bar({ c: yCol }, [xm, ym, 1.15], [x1, y1, -1.15], 0.12, 4)
      }
      ctx.add(g, cx, cz, angle)
    }

    // Galvanized Minsk steel pedestrian guardrail segment (Photos 2, 3, 4, 6!)
    function addGuardrailRun(ctx, x1, z1, x2, z2) {
      const len = hypot(x2 - x1, z2 - z1)
      if (len < 1.5) return
      const ang = Math.atan2(z2 - z1, x2 - x1)
      const cx = (x1 + x2) * 0.5,
        cz = (z1 + z2) * 0.5
      const ca = cos(ang),
        sa = sin(ang)
      const g = new Geometry()
      const base = ctx.H(cx, cz)
      const galv = 0x666c72
      const panels = max(1, Math.round(len / 2.0))
      const pw = len / panels
      for (let i = 0; i <= panels; i++) {
        const lx = -len * 0.5 + i * pw
        const wx = cx + ca * lx,
          wz = cz + sa * lx
        const dy = ctx.H(wx, wz) - base
        g.box({ c: galv }, lx, dy + 0.48, 0, 0.055, 0.96, 0.055)
        if (i < panels) {
          const lxNext = lx + pw
          const wyNext = ctx.H(cx + ca * lxNext, cz + sa * lxNext) - base
          const ym = (dy + wyNext) * 0.5
          g.bar({ c: galv }, [lx, dy + 0.92, 0], [lxNext, wyNext + 0.92, 0], 0.032, 4)
          g.bar({ c: galv }, [lx, dy + 0.22, 0], [lxNext, wyNext + 0.22, 0], 0.026, 4)
          // Signature vertical picket bars inside Minsk roadside guardrail panel
          for (let p = 1; p <= 4; p++) {
            const t = p / 5
            const px = lx + pw * t
            const py = dy + (wyNext - dy) * t
            g.box({ c: 0x565c62 }, px, py + 0.57, 0, 0.022, 0.68, 0.022)
          }
          void ym
        }
      }
      ctx.flags(g, 0, 56)
      ctx.add(g, cx, cz, ang)
    }

    // =========================================================================
    // 1. SW QUADRANT: TERRACED GRASSY HILLSIDE + WALKABLE GYM24 STAIRCASE +
    //    2-STORY GYM24 & COLIZEUM PODIUM + HOTEL ORBITA BANNERS (Photo 4!)
    // =========================================================================
    near(
      -4435,
      -985,
      (ctx) => {
        const toW = (lx, lz) => [GX0 + GCA * lx - GSA * lz, GZ0 + GSA * lx + GCA * lz]
        // Measure exact real terrain at staircase foot & podium center so ZERO floating ledge can ever occur!
        const [botWX, botWZ] = toW(-4.5, -36.8)
        const botY = ctx.H(botWX, botWZ)
        const centerGroundY = ctx.H(GX0, GZ0)
        const topY = (Street.pushkinGymTopY = max(centerGroundY + 0.35, botY + 3.05))
        Street.pushkinGymBotY = botY
        const drop = max(0.8, topY - botY)
        const { box, sign, decal, g, solid, finish } = kit(ctx, GX0, GZ0, GA, topY)

        // --- A. 1-TO-1 2-STORY DARK-GRAPHITE COMMERCIAL PODIUM (GYM24 + COLIZEUM, grounded deeply into terrain!) ---
        const darkWall = 0x26292e,
          darkTrim = 0x1b1e23,
          midGrey = 0x3b4048,
          silver = 0xc2c7cc
        // Deep foundation plinth extending 3.6m below topY so zero gap ever shows on any slope!
        box(darkTrim, -27.5, -1.5, 16.9, 58.6, 3.8, 33.4, 56)
        // Main 2-story dark commercial podium massing (lx: -56.5 .. +1.5, lz: 0.4 .. 33.4, height 10.2m above topY)
        box(darkWall, -27.5, 5.1, 16.9, 58.2, 10.2, 33.0, 56)
        box(midGrey, -27.5, 10.35, 16.9, 58.8, 0.55, 33.6, 56)
        box(darkTrim, -27.5, 5.35, 0.12, 58.5, 0.72, 0.52)
        box(darkTrim, -27.5, 9.35, 0.12, 58.5, 1.65, 0.56)

        // Panoramic tinted glass storefront bays across BOTH floors facing Prytytskogo (lz = 0.2)!
        const [winWX, winWZ] = toW(-27.5, 0.08)
        pane(ctx, winWX, topY + 2.85, winWZ, 55.6, 4.0, GA, shelterWindow)
        pane(ctx, winWX, topY + 7.15, winWZ, 55.6, 2.7, GA, shelterWindow)
        // Vertical dark-graphite & silver structural mullions + warm interior fitness/cyber glow!
        for (let i = 0; i <= 16; i++) {
          const mx = -55.3 + (i / 16) * 55.6
          box(darkTrim, mx, 5.1, 0.06, 0.34, 9.6, 0.38)
          if (i < 16) {
            const warmCol = mx > -22 ? 0xffe49a : 0xff5a66
            box(warmCol, mx + 1.72, 2.85, 0.65, 2.85, 3.1, 0.14, 110)
            box(mx > -22 ? 0xfff0c0 : 0x5878ff, mx + 1.72, 7.25, 0.65, 2.85, 2.1, 0.14, 110)
          }
        }
        // Projecting East-North corner architectural entrance frame for GYM24 (right at top of staircase!)
        box(darkTrim, -4.5, 2.8, -0.45, 7.8, 5.6, 1.4, 56)
        box(0xe2f028, -4.5, 5.55, -1.16, 7.6, 0.18, 0.16, 110) // signature GYM24 neon lime-yellow LED bar!
        box(0x284256, -4.5, 2.1, -1.08, 4.4, 3.8, 0.12, 168) // glazed double entry doors
        box(silver, -4.5, 2.1, -1.15, 0.08, 3.8, 0.12)

        // Iconic Glowing Signage matching Photo 4: GYM24 (east/left of podium) + COLIZEUM (west/right of podium)!
        const gymMat = richSign(
          '__gym24Sign__',
          768,
          192,
          (c, w, h) => {
            c.fillStyle = '#1b1e23'
            c.fillRect(0, 0, w, h)
            c.fillStyle = '#e6f428'
            c.font = '900 128px Unbounded, Arial, sans-serif'
            c.textAlign = 'center'
            c.textBaseline = 'middle'
            c.fillText('GYM24', w * 0.44, h * 0.54)
            c.fillStyle = '#ffffff'
            c.font = '800 42px Manrope, Arial'
            c.fillText('24/7', w * 0.86, h * 0.54)
          },
          { nightGlow: 1.75 },
        )
        const colizeumMat = richSign(
          '__colizeumSign__',
          768,
          192,
          (c, w, h) => {
            c.fillStyle = '#191b20'
            c.fillRect(0, 0, w, h)
            c.fillStyle = '#ff2834'
            c.fillRect(28, 44, 62, 104)
            c.fillStyle = '#ffffff'
            c.font = '900 84px Unbounded, Arial, sans-serif'
            c.textAlign = 'left'
            c.textBaseline = 'middle'
            c.fillText('COLIZEUM', 112, h * 0.54)
          },
          { nightGlow: 1.75 },
        )
        decal(gymMat, -7.2, 9.55, -0.22, 13.5, 1.85, PI)
        decal(gymMat, 1.75, 9.55, 8.5, 11.5, 1.75, PI / 2) // east return facing пр. Пушкина roundabout!
        decal(colizeumMat, -35.5, 9.55, -0.22, 15.2, 1.85, PI)
        // Red accent stripe & lower entrance portal for COLIZEUM + ХИТ!
        box(0xe6242e, -35.5, 5.45, -0.24, 15.5, 0.20, 0.16, 110)
        sign('ХИТ!  ·  КАФЕ', -20.5, 5.45, -0.26, 9.2, 0.85, '#ffe038', '#1b1e23', PI)

        // East facade facing пр. Пушкина (Yandex 2026 step_22.png & step_28_shot_1.png: framed dark glass + mullions + РЕСТОРАН ЛАГУНА / Хит!, NOT a bright-blue square!)
        const [ewX, ewZ] = toW(1.68, 16.5)
        pane(ctx, ewX, topY + 2.7, ewZ, 29.0, 3.6, GA - PI / 2, shelterWindow)
        pane(ctx, ewX, topY + 6.9, ewZ, 29.0, 2.4, GA - PI / 2, shelterWindow)
        box(darkTrim, 1.72, 5.0, 16.5, 0.38, 0.65, 30.2, 56)
        for (let mz = 2.5; mz <= 30.5; mz += 3.5) {
          box(darkTrim, 1.74, 5.0, mz, 0.32, 9.4, 0.30)
          if (mz < 29) box(0xffdfa0, 1.25, 2.7, mz + 1.75, 0.12, 2.6, 2.4, 110)
        }
        sign('РЕСТОРАН ЛАГУНА  ·  Хит!', 1.92, 5.05, 18.0, 16.5, 0.85, '#ffd54a', '#1e2126', PI / 2)

        // --- B. UPPER PAVED PROMENADE TERRACE + DARK TERRACE RAILINGS ---
        box(0x9a968c, -26.5, -0.35, -3.4, 63.0, 0.72, 7.2, 56)
        box(0x7c8084, -26.5, -1.85, -6.95, 63.2, 3.5, 0.55, 56)
        // East terrace promenade alongside GYM24 east wall (for the real pr. Pushkina bus-stop staircase in step_22.png!)
        box(0x9a968c, 4.2, -0.35, 9.5, 5.4, 0.72, 32.0, 56)
        box(0x7c8084, 6.8, -1.85, 9.5, 0.55, 3.5, 32.2, 56)
        // Sleek dark-steel terrace railing overlooking Prytytskogo (with 6.8m clean opening at GYM24 stairs lx in [-8.0, -1.0]!)
        for (const [rx0, rx1] of [
          [-57.5, -8.1],
          [-0.9, 5.0],
        ]) {
          const rlen = rx1 - rx0,
            rmid = (rx0 + rx1) * 0.5
          box(0x2c3036, rmid, 1.02, -6.78, rlen, 0.06, 0.06)
          box(0x2c3036, rmid, 0.52, -6.78, rlen, 0.04, 0.04)
          for (let px = rx0; px <= rx1 + 0.05; px += 2.1) box(0x2c3036, px, 0.52, -6.78, 0.055, 1.05, 0.055)
        }

        // --- C. WALKABLE WIDE 3-FLIGHT CONCRETE/GRANITE GYM24 STAIRCASE (Photo 4 centerpiece!) ---
        const stairX = -4.5,
          stairW = 6.8
        const buildFlight = (zStart, zEnd, yStartRel, yEndRel, steps) => {
          const len = abs(zEnd - zStart)
          const dzStep = len / steps
          const dyStep = (yStartRel - yEndRel) / steps
          for (let i = 0; i < steps; i++) {
            const zc = zStart - (i + 0.5) * dzStep
            const yt = yStartRel - i * dyStep
            const col = i % 2 === 0 ? 0xb4b1a8 : 0xa8a59d
            // Solid deep concrete step riser going well into hillside so zero gaps underneath!
            box(col, stairX, yt - 1.35, zc, stairW, 2.7, dzStep + 0.04, 56)
            box(0x52555a, stairX, yt + 0.008, zc - dzStep * 0.44, stairW - 0.1, 0.02, 0.05) // anti-slip tread nosing
          }
        }
        // Yellow tactile warning strips at top & bottom of staircase
        box(0xe8be2e, stairX, 0.02, -6.55, stairW - 0.4, 0.025, 0.48)
        // Flight 1 (lz: -6.8 .. -14.8)
        buildFlight(-6.8, -14.8, 0, -drop / 3, 8)
        // Upper flat landing (lz: -14.8 .. -18.0)
        box(0xbab7ae, stairX, -drop / 3 - 1.35, -16.4, stairW + 0.2, 2.7, 3.25, 56)
        // Flight 2 (lz: -18.0 .. -26.0)
        buildFlight(-18.0, -26.0, -drop / 3, (-2 * drop) / 3, 8)
        // Lower flat landing (lz: -26.0 .. -29.2)
        box(0xbab7ae, stairX, (-2 * drop) / 3 - 1.35, -27.6, stairW + 0.2, 2.7, 3.25, 56)
        // Flight 3 (lz: -29.2 .. -36.8)
        buildFlight(-29.2, -36.8, (-2 * drop) / 3, -drop, 8)
        // Paved entry apron at bottom of stairs connecting cleanly to Prytytskogo sidewalk
        box(0xb8b3a8, stairX, -drop - 0.18, -39.4, stairW + 3.4, 0.42, 5.4, 56)
        box(0xe8be2e, stairX, -drop + 0.04, -37.0, stairW - 0.4, 0.025, 0.48)

        // Concrete sloped side parapet cheek walls & 3 parallel brushed stainless handrails (left, center, right — exact Photo 4!)
        for (const sx of [stairX - stairW * 0.5 - 0.22, stairX + stairW * 0.5 + 0.22]) {
          // Continuous stepped cheek wall following the 3 flights
          const segs = [
            [-6.8, -14.8, 0, -drop / 3],
            [-14.8, -18.0, -drop / 3, -drop / 3],
            [-18.0, -26.0, -drop / 3, (-2 * drop) / 3],
            [-26.0, -29.2, (-2 * drop) / 3, (-2 * drop) / 3],
            [-29.2, -36.8, (-2 * drop) / 3, -drop],
          ]
          for (const [z0, z1, y0, y1] of segs) {
            const zm = (z0 + z1) * 0.5,
              ym = (y0 + y1) * 0.5
            const slen = hypot(z1 - z0, y1 - y0)
            const pitch = Math.atan2(y1 - y0, z0 - z1)
            box(0x9a9ea2, sx, ym - 0.45, zm, 0.42, 1.55, slen + 0.12, 56, 0, pitch)
            box(0x787c80, sx, ym + 0.34, zm, 0.48, 0.09, slen + 0.14, 56, 0, pitch)
          }
        }
        // 3 stainless-steel tubular handrails (left, center, right) with vertical balusters!
        const nodes = [
          [-6.8, 0],
          [-14.8, -drop / 3],
          [-18.0, -drop / 3],
          [-26.0, (-2 * drop) / 3],
          [-29.2, (-2 * drop) / 3],
          [-36.8, -drop],
        ]
        for (const hx of [stairX - stairW * 0.5 + 0.12, stairX, stairX + stairW * 0.5 - 0.12]) {
          for (let n = 0; n < nodes.length - 1; n++) {
            const [z0, y0] = nodes[n],
              [z1, y1] = nodes[n + 1]
            g.bar({ c: silver }, [hx, y0 + 0.98, z0], [hx, y1 + 0.98, z1], 0.042, 6)
            g.bar({ c: silver }, [hx, y0 + 0.56, z0], [hx, y1 + 0.56, z1], 0.028, 6)
          }
          for (const [zn, yn] of nodes) box(silver, hx, yn + 0.48, zn, 0.055, 1.02, 0.055)
        }

        // --- D. SMOOTH SCULPTED GREEN GRASSY HILLSIDE EMBANKMENT FLANKING BOTH SIDES OF STAIRS (Photo 4!) ---
        const hillMat =
          matCache.get('__pkHillGrass__') ||
          (() => {
            const m = new T.ShaderMaterial({
              uniforms,
              side: T.DoubleSide,
              vertexShader:
                'attribute vec3 color;varying vec3 vCol,vPos,vN;void main(){vCol=color;vec4 p=modelMatrix*vec4(position,1.);vPos=p.xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*p;}',
              fragmentShader:
                shader +
                'varying vec3 vCol,vPos,vN;void main(){vec3 N=normalize(vN);if(N.y<0.)N=-N;float gr=.88+.24*ns(vPos.xz*.28).r;vec3 col=vCol*gr*(uAmb*.68+sunL(vPos,N,.22)*.82+.08*uNight);gl_FragColor=vec4(fogged(col,vPos),1.);}',
            })
            matCache.set('__pkHillGrass__', m)
            return m
          })()
        const buildHillSlope = (xMin, xMax, eastTaper = false) => {
          const sx = 22,
            sz = eastTaper ? 20 : 12
          const zTop = eastTaper ? 24.5 : -6.8
          const zBot = -41.5
          const pos = [],
            col = [],
            idx = []
          for (let iz = 0; iz <= sz; iz++) {
            const uz = iz / sz
            const lz = zTop + (zBot - zTop) * uz
            // North taper down to Prytytskogo sidewalk (lz: -6.8 -> -41.5)
            const tNorth = min(1, max(0, (-6.8 - lz) / 34.7))
            const sNorth = tNorth * tNorth * (3 - 2 * tNorth)
            // South taper down to Orbita/Green courtyard driveway (lz: +10 -> +24.5) so ZERO open/floating back edge!
            const tSouth = eastTaper ? min(1, max(0, (lz - 10.0) / 14.5)) : 0
            const sSouth = tSouth * tSouth * (3 - 2 * tSouth)
            for (let ix = 0; ix <= sx; ix++) {
              const tx = ix / sx
              const lx = xMin + tx * (xMax - xMin)
              const [wx, wz] = toW(lx, lz)
              const gY = ctx.H(wx, wz)
              // Smooth east taper all the way from terrace edge (lx=6.8) down to pr. Pushkina sidewalk (lx=50)
              const tEast = eastTaper ? min(1, max(0, (lx - 6.8) / max(1, xMax - 6.8))) : 0
              const sEast = tEast * tEast * (3 - 2 * tEast)
              const keepTop = (1 - sNorth) * (1 - sSouth) * (1 - sEast)
              const lift = max(0, topY - 0.12 - gY) * keepTop
              const wy = gY + 0.02 + lift
              pos.push(wx, wy, wz)
              // Natural muted Belarusian lawn green matching native terrain grass shader (no neon lime!)
              const shade = 0.84 + 0.12 * keepTop + 0.05 * sin(lx * 0.28 + lz * 0.22)
              col.push(0.086 * shade, 0.156 * shade, 0.052 * shade)
            }
          }
          const stride = sx + 1
          for (let iz = 0; iz < sz; iz++) {
            for (let ix = 0; ix < sx; ix++) {
              const a = iz * stride + ix,
                b = a + 1,
                c = a + stride,
                d = c + 1
              idx.push(a, b, c, b, d, c)
            }
          }
          const geo = new T.BufferGeometry()
          geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
          geo.setAttribute('color', new T.Float32BufferAttribute(col, 3))
          geo.setIndex(idx)
          geo.computeVertexNormals()
          const m = new T.Mesh(geo, hillMat)
          m.layers.enable(1)
          ctx.group.add(m)
        }
        buildHillSlope(-57.5, -8.1, false) // West grassy slope toward Aurora (under COLIZEUM!)
        buildHillSlope(6.6, 51.5, true) // Completely closed 3D east grassy hill tapering smoothly down to pr. Pushkina & Orbita driveway!

        // Real East Concrete Staircase climbing from pr. Pushkina bus-stop sidewalk up to GYM24/Laguna terrace (Yandex 2026 step_22.png!)
        {
          const eStZ = 4.5, eStW = 4.4, eSteps = 22
          const [ebWX, ebWZ] = toW(48.0, eStZ)
          const ebY = ctx.H(ebWX, ebWZ) - topY
          for (let si = 0; si < eSteps; si++) {
            const f = si / eSteps
            const sx = 7.2 + (si + 0.5) * ((48.0 - 7.2) / eSteps)
            const sy = -f * abs(ebY)
            box(si % 2 ? 0xa8a59d : 0xb6b3ab, sx, sy - 0.6, eStZ, 1.92, 1.25, eStW, 56)
          }
          for (const hz of [eStZ - eStW * 0.48, eStZ + eStW * 0.48]) {
            g.bar({ c: silver }, [7.0, 0.92, hz], [48.0, ebY + 0.92, hz], 0.036, 6)
          }
        }

        // Exact matching local height on the closed 3D hillside slope (so bushes & billboards NEVER float!)
        const hillY = (lx, lz) => {
          const [wx, wz] = toW(lx, lz)
          const gY = ctx.H(wx, wz)
          const tNorth = min(1, max(0, (-6.8 - lz) / 34.7))
          const sNorth = tNorth * tNorth * (3 - 2 * tNorth)
          const isEast = lx >= 0
          const tSouth = isEast ? min(1, max(0, (lz - 10.0) / 14.5)) : 0
          const sSouth = tSouth * tSouth * (3 - 2 * tSouth)
          const tEast = isEast ? min(1, max(0, (lx - 6.8) / (51.5 - 6.8))) : 0
          const sEast = tEast * tEast * (3 - 2 * tEast)
          const keepTop = (1 - sNorth) * (1 - sSouth) * (1 - sEast)
          return gY + max(0, topY - 0.14 - gY) * keepTop - topY
        }

        // --- E. MANICURED LOW FLAT EVERGREEN JUNIPER CUSHIONS ON EAST SLOPE (matte flag 56 — exact Yandex 2026!) ---
        {
          // g.sph lives in ctx.H(GX0,GZ0) frame while hillY is relative to topY => add dyBase so bushes sit FLUSH ON slope!
          const dyBase = topY - ctx.H(GX0, GZ0)
          const js0 = g.c.length
          for (const [jx, jz, rx, rz, jh] of [
            [7.5, -16.5, 4.4, 2.6, 0.85],
            [15.8, -23.5, 5.2, 2.9, 0.92],
            [24.2, -17.0, 4.6, 2.7, 0.88],
            [32.0, -25.0, 5.0, 2.8, 0.86],
            [10.5, -31.2, 3.8, 2.3, 0.78],
            [26.5, -31.0, 4.2, 2.4, 0.82],
            [39.5, -20.0, 4.4, 2.5, 0.85],
            [44.5, -27.5, 3.8, 2.2, 0.76],
            [5.0, -11.5, 3.6, 2.3, 0.95],
          ]) {
            const y0 = hillY(jx, jz) + dyBase
            g.sph({ c: 0x1a3b1b }, jx, y0 + jh * 0.35, jz, 1.0, [rx, jh, rz], 14)
            g.sph({ c: 0x265024 }, jx + rx * 0.22, y0 + jh * 0.48, jz - rz * 0.14, 1.0, [rx * 0.70, jh * 0.76, rz * 0.72], 12)
          }
          ctx.flags(g, js0, 56)
        }

        // --- F. CONTINUOUS DIAGONAL NATURAL FLORAL CARPET («КЛУМБА») ON WEST SLOPE (exact Yandex 2026!) ---
        for (let strip = 0; strip < 7; strip++) {
          const fCol = strip % 3 === 0 ? 0xa62c2e : strip % 3 === 1 ? 0xcba22c : 0x2a5a26
          const baseLx = -49.5 + strip * 5.0
          for (let seg = 0; seg < 14; seg++) {
            const tz = seg / 13
            const lx = baseLx + tz * 7.8
            const lz = -14.2 - tz * 18.6
            if (lx > -11.0 || lx < -53.0) continue
            const fy = hillY(lx, lz)
            box(fCol, lx, fy + 0.06, lz, 3.8, 0.14, 2.35, 56, 0, -0.18)
          }
        }

        // --- G. 3 ROADSIDE STEEL-COLUMN BILLBOARDS ALONG THE HILLSIDE + PARK GLOBE LAMPS (Photo 4!) ---
        for (const [bx, bz, varIdx, bAng] of [
          [-16.5, -24.5, 2, 0.18], // Right of stairs (below COLIZEUM!)
          [34.5, -21.5, 0, -0.22], // Left of stairs (east slope!)
          [46.5, -27.0, 1, -0.35], // Corner near Pushkina roundabout!
        ]) {
          const by = hillY(bx, bz)
          g.cyl({ c: 0x8e959c }, bx, by + 3.2, bz, 0.28, 0.34, 6.4, 'y', 10)
          box(0x282d34, bx, by + 6.9, bz, 6.4, 3.3, 0.42, 0, 0, 0)
          decal(getBillboardMat(varIdx), bx, by + 6.9, bz - 0.24, 6.1, 3.0, PI)
          decal(getBillboardMat((varIdx + 1) % 3), bx, by + 6.9, bz + 0.24, 6.1, 3.0, 0)
        }
        // Pedestrian white-globe park lamps lining lower Prytytskogo sidewalk along the grassy hill (Photo 4!)
        for (const lx of [-38, -26, -14, 10, 22, 34, 46]) {
          const ly = hillY(lx, -39.5)
          g.cyl({ c: 0x363b42 }, lx, ly + 1.5, -39.5, 0.06, 0.08, 3.0, 'y', 8)
          g.sph({ c: 0xfff4d6 }, lx, ly + 3.18, -39.5, 0.26, [1, 1, 1], 10)
        }

        // --- H. HOTEL «ОРБИТА» TWIN YELLOW VERTICAL BANNERS ON UPPER NORTH TOWER WALL (Photo 4!) ---
        // Hotel Orbita north wall is right behind GYM24 around lx = -12, lz = 28..30, y_top = 34..74m
        for (const yOff of [26.5, 31.8]) {
          box(0xd8dcd8, -11.5, yOff, 28.4, 5.2, 4.4, 0.45)
          box(0xebbc18, -11.5, yOff, 28.12, 4.2, 3.4, 0.16, 110)
        }
        // Rooftop hotel mast
        g.cyl({ c: silver }, -11.5, 45.5, 34.0, 0.12, 0.22, 8.5, 'y', 8)

        solid(-27.5, 16.9, 16.0)
        finish()
      },
      1500,
    )

    // =========================================================================
    // 2. NW QUADRANT: WIDE BEIGE TILED PLAZA + DONER KING / АТОМ ДОНЕР / PAPA DONER
    //    (Притыцкого 30А) + БЕЛФАРМАЦИЯ (Притыцкого 32) + BILLBOARD PLANTER +
    //    АПТЕКА БЕРЕЖЛИВЫХ & BUS SHELTER (Притыцкого 34) (Photos 1, 2, 3!)
    // =========================================================================
    near(
      -4405,
      -1112,
      (ctx) => {
        const aPrit = -0.115
        // Continuous terrain-hugging beige brick-paver plaza replacing plain grass from curb to buildings!
        addTiledPlaza(ctx, -4412, -1104, 116, 56, aPrit, 0.055, 18, 10)
        addTiledPlaza(ctx, -4496, -1082, 72, 20, aPrit, 0.055, 12, 4)

        // --- A. 1-TO-1 DONER KING / АТОМ ДОНЕР / PAPA DONER / МАРАНИТА PAVILION (Притыцкого 30А — replaces wooden hut 16640!) ---
        {
          const DX = -4388.5,
            DZ = -1118.5
          const { box, sign, decal, g, solid, finish } = kit(ctx, DX, DZ, aPrit)
          const base = ctx.H(DX, DZ)
          const dark = 0x202226,
            wood = 0xb87c3e,
            woodDark = 0x98622c,
            silver = 0xc2c8ce
          // Sleek modern matte dark-graphite fast-food pavilion (19.5m × 9.2m × 4.15m — exact Yandex 2026 step_52_shot_1.png, ZERO wide yellow hazard stripes!)
          const graphitePanel = 0x282b30, trimBronze = 0x6e5438
          box(graphitePanel, 0, 2.05, 0, 19.6, 4.1, 9.2, 56)
          box(0x1b1d22, 0, 4.22, 0.25, 20.4, 0.56, 10.2, 56) // matte charcoal roof fascia
          box(0xd99b26, 0, 3.94, 5.38, 20.2, 0.06, 0.06, 110) // subtle warm amber trim line
          // Subtle slim dark-walnut/bronze architectural mullions (0.07m thin — NEVER wide yellow jail bars!)
          for (const px0 of [-9.7, -3.2, 3.2, 9.7]) {
            box(trimBronze, px0, 2.0, 4.64, 0.18, 3.8, 0.12, 56)
          }
          for (const sd of [-1, 1]) {
            for (const pz0 of [-4.5, 0, 4.5]) box(trimBronze, sd * 9.84, 2.0, pz0, 0.12, 3.8, 0.18, 56)
          }
          // Floor-to-ceiling panoramic storefront glazing on BOTH South (+Z) and East (+X facing Pushkinskaya roundabout!)
          const [gwX, gwZ] = [DX - sin(aPrit) * 4.66, DZ + cos(aPrit) * 4.66]
          pane(ctx, gwX, base + 1.92, gwZ, 17.6, 3.05, aPrit, shelterWindow)
          const [ewX2, ewZ2] = [DX + cos(aPrit) * 9.86, DZ + sin(aPrit) * 9.86]
          pane(ctx, ewX2, base + 1.92, ewZ2, 7.8, 3.05, aPrit + PI / 2, shelterWindow)
          for (const wx of [-5.8, -0.8, 4.8]) {
            box(0xffe6b8, wx, 2.05, 4.25, 3.4, 2.2, 0.12, 110)
            box(0x2c221b, wx, 0.80, 4.35, 3.4, 1.0, 0.35)
          }

          // Hero Illuminated Fascia Signs: DONER KING + АТОМ ДОНЕР + PAPA DONER + МАРАНИТА (Photo 2 + user request!)
          const dkMat = richSign(
            '__donerKing__',
            768,
            192,
            (c, w, h) => {
              c.fillStyle = '#181412'
              c.fillRect(0, 0, w, h)
              c.strokeStyle = '#ffaa18'
              c.lineWidth = 10
              c.strokeRect(8, 8, w - 16, h - 16)
              // Golden crown icon left
              c.fillStyle = '#ffb81c'
              c.beginPath()
              c.moveTo(46, 134)
              c.lineTo(38, 62)
              c.lineTo(74, 96)
              c.lineTo(100, 48)
              c.lineTo(126, 96)
              c.lineTo(162, 62)
              c.lineTo(154, 134)
              c.closePath()
              c.fill()
              c.fillStyle = '#ffb81c'
              c.font = '900 76px Unbounded, Arial'
              c.textAlign = 'left'
              c.textBaseline = 'middle'
              c.fillText('DONER KING', 184, h * 0.54)
            },
            { nightGlow: 1.8 },
          )
          const atomMat = richSign(
            '__atomDoner__',
            512,
            160,
            (c, w, h) => {
              c.fillStyle = '#1c1816'
              c.fillRect(0, 0, w, h)
              c.fillStyle = '#f24824'
              c.fillRect(0, 0, w, 16)
              c.fillStyle = '#ffffff'
              c.font = '900 56px Unbounded, Arial'
              c.textAlign = 'center'
              c.textBaseline = 'middle'
              c.fillText('АТОМ ДОНЕР', w / 2, h * 0.56)
            },
            { nightGlow: 1.65 },
          )
          // Front facing Prytytskogo (+Z) — prominent glowing signage visible from entire roundabout & Prytytskogo!
          decal(dkMat, 0.2, 4.35, 5.70, 7.8, 1.45, 0)
          decal(atomMat, 6.7, 4.35, 5.70, 4.9, 1.25, 0)
          sign('PAPA DONER  ·  МАРАНИТА', -6.7, 4.35, 5.70, 5.5, 1.18, '#ffcb42', '#1d1917', 0)
          // Bold rooftop neon crown sign «DONER KING» angled toward Photo 2 (West) & Roundabout (East)!
          box(0x181412, 0, 5.35, 2.2, 8.8, 1.48, 0.38)
          decal(dkMat, 0, 5.35, 2.42, 8.5, 1.38, 0)
          decal(dkMat, 0, 5.35, 1.98, 8.5, 1.38, PI)
          // West facade facing Photo 2 camera (-X) & East facade facing Pushkina roundabout (+X)
          decal(dkMat, -10.35, 4.35, 0.2, 7.4, 1.38, -PI / 2)
          decal(dkMat, 10.35, 4.35, 0.2, 7.4, 1.38, PI / 2)
          // Blue Minsk oval address plate "30А" above roof (Photo 2!)
          sign('30А', 0, 6.45, 2.2, 1.85, 0.78, '#ffffff', '#1868c8', 0)

          // Outdoor bistro tables, benches & litter bins on the tiled forecourt (matte flag 56!)
          for (const tx of [-6.2, -2.2, 2.2, 6.2]) {
            const ts0 = g.c.length
            g.cyl({ c: 0x383d44 }, tx, 0.42, 7.4, 0.08, 0.10, 0.84, 'y', 8)
            ctx.flags(g, ts0, 56)
            box(wood, tx, 0.86, 7.4, 1.25, 0.08, 1.25, 56)
            for (const sz of [-0.78, 0.78]) box(0x3a3e44, tx, 0.44, 7.4 + sz, 1.1, 0.08, 0.34, 56)
          }
          // Pedestrian metal bollards along plaza edge
          const bs0 = g.c.length
          for (let bx = -9; bx <= 9; bx += 3) g.cyl({ c: 0x626870 }, bx, 0.42, 9.8, 0.06, 0.07, 0.84, 'y', 8)
          ctx.flags(g, bs0, 56)
          solid(0, 0, 5.2)
          finish()
        }

        // --- B. 1-TO-1 «БЕЛФАРМАЦИЯ» PHARMACY WING (Притыцкого 32 — replaces ugly orange box 16582!) ---
        {
          const BX = -4412.5,
            BZ = -1111.8
          const { box, sign, solid, finish } = kit(ctx, BX, BZ, aPrit)
          const base = ctx.H(BX, BZ)
          const wallGrey = 0xd2d5d3,
            plinth = 0x5c6064,
            pharmGreen = 0x168c48
          // Clean 1-story flat-roofed commercial wing (28.4m × 15.8m × 4.9m) — ZERO orange color!
          box(wallGrey, 0, 2.45, 0, 28.4, 4.9, 15.8, 56)
          box(plinth, 0, 0.42, 0, 28.6, 0.9, 16.0, 56)
          box(0x888d92, 0, 5.0, 0, 28.8, 0.28, 16.2, 56)
          // Signature vivid emerald-green pharmacy canopy fascia wrapping front & east side (Photo 2!)
          box(pharmGreen, 0, 4.25, 8.25, 29.2, 0.95, 1.35, 56)
          box(pharmGreen, 14.4, 4.25, 0, 0.65, 0.95, 16.8, 56)
          // Crisp dark-glass pharmacy storefront & recessed glazed entrance with granite steps
          const [px, pz] = [BX - sin(aPrit) * 7.98, BZ + cos(aPrit) * 7.98]
          pane(ctx, px, base + 2.05, pz, 24.5, 3.1, aPrit, smokedGlass)
          for (let mx = -12; mx <= 12; mx += 3) box(0x282c32, mx, 2.05, 8.02, 0.14, 3.2, 0.16)
          box(0xaba9a2, 0, 0.18, 8.85, 5.2, 0.36, 1.85, 56) // entry step platform
          // Glowing green pharmacy sign & illuminated projecting green cross («+» — exact Photo 2!)
          sign('БЕЛФАРМАЦИЯ  ·  АПТЕКА', 0, 4.28, 8.98, 18.5, 0.82, '#ffffff', '#168c48', 0)
          box(0x1ce068, 11.8, 4.28, 9.25, 1.15, 0.34, 0.16, 110)
          box(0x1ce068, 11.8, 4.28, 9.25, 0.34, 1.15, 0.16, 110)
          solid(0, 0, 8.2)
          finish()
        }

        // --- C. RAISED RED-BRICK GRASS PLANTER + TALL SILVER BILLBOARD COLUMN (Photo 2 foreground!) ---
        {
          const PX = -4433.5,
            PZ = -1091.0
          const { box, decal, g, solid, finish } = kit(ctx, PX, PZ, aPrit)
          // Stepped red-brick masonry border + manicured green lawn bed
          box(0x8e4a3b, 0, 0.24, 0, 12.6, 0.48, 5.6, 56)
          box(0x4a7a32, 0, 0.50, 0, 11.8, 0.16, 4.8, 56)
          // Tall brushed galvanized steel cylindrical billboard column facing Prytytskogo (matte flag 56 — Photo 2!)
          const ps0 = g.c.length
          g.cyl({ c: 0x626870 }, -1.2, 4.8, 0, 0.34, 0.40, 9.2, 'y', 14)
          ctx.flags(g, ps0, 56)
          box(0x282d34, -1.2, 7.6, 0, 0.48, 4.8, 2.1, 56)
          decal(getBillboardMat(3), -1.46, 7.6, 0, 1.95, 4.5, -PI / 2)
          decal(getBillboardMat(0), -0.94, 7.6, 0, 1.95, 4.5, PI / 2)
          solid(-1.2, 0, 0.7)
          finish()
        }

        // --- D. «АПТЕКА БЕРЕЖЛИВЫХ» + ПРИТЫЦКОГО 34 BUS STOP SHELTER & SIGN (Photo 3!) ---
        {
          // Green pharmacy fascia mounted cleanly on Przytytskogo 34 south arcade (OSM 16733)
          const { box, sign, finish } = kit(ctx, -4486, -1080.5, aPrit)
          box(0x1b8a4e, 0, 3.85, 0, 15.5, 1.05, 1.1, 56)
          sign('АПТЕКА БЕРЕЖЛИВЫХ', 0, 3.88, 0.62, 14.5, 0.85, '#ffffff', '#1b8a4e', 0)
          finish()
        }
        // Modern glass bus shelter facing south toward Prytytskogo westbound lane (Photo 3!)
        addBusShelter(ctx, -4476, -1075.5, aPrit, 'Станцыя метро «Пушкінская»', 'Ст.м. «Пушкинская»')
        // Concrete lamppost with blue Belarusian bus-stop sign right beside Притыцкого 34 curb (Photo 3 foreground!)
        {
          const { decal, g, finish } = kit(ctx, -4465.5, -1074.5, aPrit)
          g.cyl({ c: 0x9ca2a8 }, 0, 4.4, 0, 0.16, 0.22, 8.8, 'y', 10)
          decal(getRoadSignMat('bus'), 0, 3.1, 0.26, 0.62, 0.78, 0)
          decal(getRoadSignMat('bus'), 0, 3.1, -0.26, 0.62, 0.78, PI)
          finish()
        }
      },
      1500,
    )

    // =========================================================================
    // 3. NE QUADRANT: 1-TO-1 «МАК.BY» + «МАКДРАЙВ» (пр. Пушкина 28) +
    //    TALL «МАК.BY» HEART PYLON TOTEM + MODERN GLASS BUS SHELTER
    //    «Станцыя метро «Пушкінская»» + DOME KIOSK & BENCHES (Photo 6!)
    // =========================================================================
    near(
      -4274,
      -1142,
      (ctx) => {
        const aPush = 0.08 // пр. Пушкина runs N–S sloping slightly east (+0.08 rad)
        // Neat beige tiled pedestrian promenade along пр. Пушкина bus stop & NE metro forecourt (keeps curb crisp!)
        addTiledPlaza(ctx, -4291, -1134, 34, 76, -0.08, 0.055, 10, 14)
        // Paved dark asphalt МакДрайв apron & tidy green lawn hedge framing Мак.by (exact Photo 6, no shiny lollipop spheres!)
        {
          const { box, finish } = kit(ctx, -4255, -1148, -0.10)
          box(0x34373c, 1.5, 0.03, 0, 32, 0.08, 34, 56) // matte dark asphalt drive-thru & parking pad
          box(0x345224, -16.8, 0.42, 0, 1.2, 0.85, 22, 56) // manicured evergreen border hedge separating patio & sidewalk
          finish()
        }

        // --- A. 1-TO-1 «МАК.BY» RESTAURANT PAVILION + «МАКДРАЙВ» (replaces OSM 16241 at -4252.9, -1147.5!) ---
        {
          const MX = -4252.9,
            MZ = -1147.5,
            mAng = -0.10
          const { box, sign, decal, g, solid, finish } = kit(ctx, MX, MZ, mAng)
          const base = ctx.H(MX, MZ)
          const brickDark = 0x2d241f,
            anthracite = 0x1e2126,
            cedar = 0xb4793c,
            cedarDark = 0x925f2c
          // Main contemporary dark-brick & cedar restaurant massing (19.6m wide × 23.8m deep × 5.2m tall)
          box(brickDark, 0, 2.55, 0, 19.6, 5.1, 23.8, 56)
          // Deep overhanging cantilevered matte-charcoal architectural fascia roof
          box(anthracite, 0, 5.22, 0, 21.4, 0.92, 25.4, 56)
          // Glowing Mak.by lime-yellow / green accent strip wrapping roof canopy!
          box(0xc8df2a, 0, 4.78, 0, 21.55, 0.12, 25.55, 110)
          // Warm vertical cedar wood-slat architectural entrance portals (matte flag 56!)
          for (let j = -5; j <= 5; j++) {
            box(j % 2 ? cedar : cedarDark, -9.95, 2.5, j * 1.1, 0.28, 4.6, 0.56, 56)
            box(j % 2 ? cedar : cedarDark, j * 1.1, 2.5, 12.05, 0.56, 4.6, 0.28, 56)
          }
          // Floor-to-ceiling warm-lit dining hall panoramic glazing on West (-X) & South (+Z) walls!
          const [wxW, wzW] = [MX - cos(mAng) * 9.92, MZ - sin(mAng) * 9.92]
          pane(ctx, wxW, base + 2.35, wzW, 17.8, 3.8, mAng + PI / 2, shelterWindow)
          const [wxS, wzS] = [MX - sin(mAng) * 12.02, MZ + cos(mAng) * 12.02]
          pane(ctx, wxS, base + 2.35, wzS, 15.2, 3.8, mAng, shelterWindow)
          // Cozy glowing interior dining room light walls visible through glass!
          box(0xffe4aa, -9.15, 2.3, 0, 0.25, 3.2, 16.5, 110)
          box(0xffe4aa, 0, 2.3, 11.25, 14.5, 3.2, 0.25, 110)

          // Crisp Glowing «Мак.by» Heart + Wordmark Rooftop Fascia Signs on West, South & North faces!
          const wm = getMakWordmarkMat()
          decal(wm, -10.82, 5.26, 0, 7.6, 2.05, -PI / 2)
          decal(wm, 0, 5.26, 12.82, 7.6, 2.05, 0)
          decal(wm, 0, 5.26, -12.82, 7.2, 1.95, PI)

          // «МакДрайв» (Drive-Thru) Canopy & Illuminated Menu Totem on East/North side!
          box(anthracite, 12.2, 3.9, 2.0, 5.2, 0.48, 12.5, 56)
          box(0x36c252, 14.85, 3.9, 2.0, 0.14, 0.24, 12.5, 110)
          for (const pz of [-3.4, 7.4]) box(anthracite, 14.3, 1.95, pz, 0.34, 3.9, 0.34)
          sign('МакДрайв  ·  24ч', 12.2, 4.15, 8.32, 4.6, 0.92, '#ffffff', '#1b7a38', 0)
          // Glowing drive-thru menu totem board
          box(0x1b1e24, 13.8, 1.45, -7.8, 0.45, 2.4, 2.2)
          box(0xffe8a8, 13.52, 1.62, -7.8, 0.08, 1.65, 1.85, 110)

          // Outdoor dining terrace on West side facing пр. Пушкина (wooden tables + cream umbrellas, matte flag 56!)
          box(0x282d34, -14.8, 0.55, 0, 0.14, 1.1, 14.5, 56) // sleek dark patio fence
          for (const uz of [-4.5, 0, 4.5]) {
            const us0 = g.c.length
            g.cyl({ c: 0x42474e }, -12.6, 1.3, uz, 0.05, 0.06, 2.6, 'y', 8)
            ctx.flags(g, us0, 56)
            box(cedar, -12.6, 0.82, uz, 1.35, 0.08, 1.35, 56)
            box(0xede6d6, -12.6, 2.65, uz, 2.8, 0.14, 2.8, 56) // patio umbrella canopy
          }
          solid(0, 0, 10.5)
          finish()
        }

        // --- B. ICONIC TALL «МАК.BY» ROADSIDE PYLON TOTEM (Photo 6 center!) ---
        {
          const TX = -4298.5,
            TZ = -1134.0
          const { box, sign, decal, solid, finish } = kit(ctx, TX, TZ, aPush)
          // Slim dark-espresso vertical totem shaft (11.8m tall!) with subtle warm brass trim
          box(0x28201b, 0, 5.4, 0, 0.65, 10.8, 1.35, 56)
          box(0xb89648, 0, 5.4, 0.70, 0.70, 10.6, 0.06)
          box(0xb89648, 0, 5.4, -0.70, 0.70, 10.6, 0.06)
          box(0x4a4e54, 0, 0.35, 0, 1.15, 0.72, 1.75, 56) // concrete plinth base
          // Top backlit dark square lightbox with iconic glowing yellow-green Mak.by HEART emblem!
          box(0x221b17, 0, 10.45, 0, 0.82, 2.45, 2.45)
          const hMat = getMakHeartMat()
          decal(hMat, -0.44, 10.45, 0, 2.32, 2.32, -PI / 2)
          decal(hMat, 0.44, 10.45, 0, 2.32, 2.32, PI / 2)
          decal(hMat, 0, 10.45, 1.26, 2.32, 2.32, 0)
          decal(hMat, 0, 10.45, -1.26, 2.32, 2.32, PI)
          // Circular glowing «24ч» badge right under the heart lightbox (exact Photo 6!)
          box(0x221b17, 0, 8.25, 0, 0.76, 1.35, 1.85)
          const m24 = getMak24Mat()
          decal(m24, -0.41, 8.25, 0, 1.65, 1.20, -PI / 2)
          decal(m24, 0.41, 8.25, 0, 1.65, 1.20, PI / 2)
          // «МакДрайв» green-dark panel underneath
          box(0x1f2428, 0, 6.75, 0, 0.74, 0.92, 1.95)
          sign('МакДрайв →', -0.40, 6.75, 0, 1.84, 0.78, '#c8df2a', '#1d2226', -PI / 2)
          sign('← МакДрайв', 0.40, 6.75, 0, 1.84, 0.78, '#c8df2a', '#1d2226', PI / 2)
          solid(0, 0, 0.9)
          finish()
        }

        // --- C. MODERN DARK-GRAPHITE GLASS BUS/TROLLEYBUS SHELTER «Станцыя метро «Пушкінская»» (Photo 6 foreground!) ---
        // Positioned on East curb of пр. Пушкина northbound lane facing WEST toward the road (-X -> angle = -PI/2 + aPush!)
        addBusShelter(
          ctx,
          -4304.8,
          -1158.0,
          -PI / 2 + aPush,
          'Станцыя метро «Пушкінская»',
          'Ст.м. «Пушкинская»',
        )

        // Round silver-grey poster kiosk with light-grey dome cap + blue «28» address plate + stone street benches (Photo 6!)
        {
          const KX = -4302.5,
            KZ = -1149.2
          const { box, sign, g, solid, finish } = kit(ctx, KX, KZ, aPush)
          g.cyl({ c: 0x9aa2aa }, 0, 1.35, 0, 0.68, 0.72, 2.7, 'y', 16) // cylindrical poster drum
          g.cyl({ c: 0x385878 }, 0, 1.45, 0, 0.71, 0.71, 1.65, 'y', 16) // colorful wrapped ad poster band
          g.sph({ c: 0xd8dde2 }, 0, 2.72, 0, 0.76, [1, 0.58, 1], 14) // iconic silver-white dome cap!
          // Blue «28» address badge right above kiosk (Photo 6!)
          sign('28', 0, 3.65, 0, 1.05, 0.55, '#ffffff', '#1866c6', -PI / 2)
          // Modern stone/wood rectangular street benches right beside the tiled plaza (Photo 6!)
          for (const [bx, bz] of [
            [2.4, 3.5],
            [2.4, 7.2],
            [5.8, 5.2],
          ]) {
            box(0x8a8c8e, bx, 0.24, bz - 0.85, 0.65, 0.48, 0.26, 56)
            box(0x8a8c8e, bx, 0.24, bz + 0.85, 0.65, 0.48, 0.26, 56)
            box(0x7c593c, bx, 0.51, bz, 0.68, 0.10, 2.15, 56)
          }
          solid(0, 0, 0.85)
          finish()
        }
      },
      1500,
    )

    // =========================================================================
    // 4. SE CORNER + COMPLETE SIGNALIZED ROUNDABOUT, 12 LIVE TRAFFIC LIGHTS,
    //    ZEBRA CROSSWALKS, YELLOW BUS ZIGZAGS, GUARDRAILS, ROAD SIGNS &
    //    OVERHEAD TROLLEYBUS CONTACT WIRES!
    // =========================================================================
    near(
      -4325,
      -1065,
      (ctx) => {
        const aPrit = -0.115,
          aPush = 0.08
        // Clean beige tiled pedestrian plazas on SE & SW roundabout corners strictly around metro entrances (leaving GYM24 hill lush green!)
        addTiledPlaza(ctx, -4268, -1028, 48, 36, aPrit, 0.055, 10, 8)
        addTiledPlaza(ctx, -4362, -1016, 26, 22, aPrit, 0.055, 6, 6)
        // Modern Minsk glass bus shelter on SE Prytytskogo eastbound stop
        addBusShelter(ctx, -4255, -1049.5, PI + aPrit, 'Станцыя метро «Пушкінская»', 'Ст.м. «Пушкинская»')

        // --- A. 12 LIVE-ANIMATED SYNCHRONIZED TRAFFIC LIGHT POLES (Vehicle + Pedestrian LEDs!) ---
        // Phase 0.0 = пр. Пушкина (N-S); Phase 0.5 = ул. Притыцкого (E-W)
        // пр. Пушкина North approach (z ≈ -1118)
        addTrafficLightPole(ctx, -4355.5, -1116.5, 0.08, 0.0, 5.6, true) // West curb arm over southbound lanes
        addTrafficLightPole(ctx, -4306.5, -1114.5, PI + 0.08, 0.0, 5.6, true) // East curb arm over northbound lanes
        // пр. Пушкина South approach (z ≈ -1012)
        addTrafficLightPole(ctx, -4342.0, -1011.5, 0.08, 0.0, 5.4, true) // West curb arm over southbound lanes
        addTrafficLightPole(ctx, -4295.0, -1010.0, PI + 0.08, 0.0, 5.4, true) // East curb arm over northbound lanes
        // ул. Притыцкого West approach (x ≈ -4384)
        addTrafficLightPole(ctx, -4384.0, -1077.5, PI / 2 + aPrit, 0.5, 5.6, true) // North curb arm over westbound lanes
        addTrafficLightPole(ctx, -4380.0, -1028.5, -PI / 2 + aPrit, 0.5, 5.6, true) // South curb arm over eastbound lanes
        // ул. Притыцкого East approach (x ≈ -4264)
        addTrafficLightPole(ctx, -4264.0, -1093.5, PI / 2 + aPrit, 0.5, 5.6, true) // North curb arm over westbound lanes
        addTrafficLightPole(ctx, -4261.0, -1046.0, -PI / 2 + aPrit, 0.5, 5.6, true) // South curb arm over eastbound lanes
        // Mid-block signalized pedestrian crossing at GYM24 / Притыцкого 32 (x ≈ -4442)
        addTrafficLightPole(ctx, -4442.0, -1073.0, PI / 2 + aPrit, 0.5, 5.2, true)
        addTrafficLightPole(ctx, -4438.0, -1024.0, -PI / 2 + aPrit, 0.5, 5.2, true)
        // Roundabout inner directional traffic signals (N & S median islands)
        addTrafficLightPole(ctx, -4330.0, -1104.0, 0.08, 0.0, 3.8, false)
        addTrafficLightPole(ctx, -4318.0, -1026.0, PI + 0.08, 0.0, 3.8, false)

        // --- B. ZEBRA CROSSWALKS + STOP LINES AT ALL APPROACHES ---
        // пр. Пушкина North & South approaches (each split into two carriageways!)
        addZebraCrosswalk(ctx, -4345.0, -1118.0, 11.5, 4.2, aPush)
        addZebraCrosswalk(ctx, -4316.0, -1116.0, 11.5, 4.2, aPush)
        addZebraCrosswalk(ctx, -4332.5, -1009.0, 11.5, 4.2, aPush)
        addZebraCrosswalk(ctx, -4304.0, -1007.5, 11.5, 4.2, aPush)
        // ул. Притыцкого West & East approaches + GYM24 mid-block crossing
        addZebraCrosswalk(ctx, -4385.0, -1069.5, 11.5, 4.2, PI / 2 + aPrit)
        addZebraCrosswalk(ctx, -4381.5, -1039.5, 11.5, 4.2, PI / 2 + aPrit)
        addZebraCrosswalk(ctx, -4264.0, -1085.5, 11.5, 4.2, PI / 2 + aPrit)
        addZebraCrosswalk(ctx, -4261.0, -1056.5, 11.5, 4.2, PI / 2 + aPrit)
        addZebraCrosswalk(ctx, -4441.5, -1064.0, 11.0, 4.0, PI / 2 + aPrit)
        addZebraCrosswalk(ctx, -4438.5, -1036.0, 11.0, 4.0, PI / 2 + aPrit)

        // --- C. BRIGHT YELLOW ZIGZAG BUS-BAY ASPHALT MARKINGS (1.17 — strictly ON asphalt right-hand bus lanes, Photos 3 & 6!) ---
        addYellowBusZigzag(ctx, -4316.2, -1158.0, 26.0, PI / 2 + aPush) // NE пр. Пушкина northbound right lane (Photo 6!)
        addYellowBusZigzag(ctx, -4476.0, -1068.5, 26.0, aPrit) // NW ул. Притыцкого 34 westbound right lane (Photo 3!)
        addYellowBusZigzag(ctx, -4424.0, -1034.5, 24.0, aPrit) // SW ул. Притыцкого GYM24 eastbound right lane
        addYellowBusZigzag(ctx, -4254.0, -1058.5, 24.0, aPrit) // SE ул. Притыцкого eastbound right lane

        // --- D. GALVANIZED MINSK PEDESTRIAN ROADSIDE GUARDRAILS ALONG ALL 4 CORNERS (Photos 2, 3, 4, 6!) ---
        // NW corner (Притыцкого north curb & Пушкина west curb)
        addGuardrailRun(ctx, -4460, -1073.5, -4390, -1081.5)
        addGuardrailRun(ctx, -4355.5, -1125, -4359.5, -1178)
        // NE corner (Пушкина east curb & Притыцкого north curb)
        addGuardrailRun(ctx, -4306.5, -1122, -4308.0, -1140)
        addGuardrailRun(ctx, -4256, -1096.5, -4200, -1102.5)
        // SW corner (Притыцкого south curb & Пушкина west curb)
        addGuardrailRun(ctx, -4488, -1021.5, -4445, -1026.5)
        addGuardrailRun(ctx, -4432, -1028.0, -4388, -1033.0)
        addGuardrailRun(ctx, -4341.5, -1002, -4338.0, -952)
        // SE corner (Притыцкого south curb & Пушкина east curb)
        addGuardrailRun(ctx, -4295.0, -1002, -4292.0, -952)
        addGuardrailRun(ctx, -4240, -1051.5, -4190, -1057.0)

        // --- E. ROUNDABOUT GIVE-WAY (2.4) & ROUNDABOUT (4.3) ROAD SIGNS AT ALL 4 ENTRIES ---
        const addSignPost = (wx, wz, ang, topKind, botKind) => {
          const { decal, g, finish } = kit(ctx, wx, wz, ang)
          g.cyl({ c: 0xaab0b6 }, 0, 1.75, 0, 0.045, 0.05, 3.5, 'y', 8)
          decal(getRoadSignMat(topKind), 0, 3.15, 0.06, 0.78, 0.78, 0)
          if (botKind) decal(getRoadSignMat(botKind), 0, 2.30, 0.06, 0.76, 0.76, 0)
          finish()
        }
        addSignPost(-4355.0, -1102.0, 0.08, 'giveway', 'roundabout')
        addSignPost(-4296.0, -1026.0, PI + 0.08, 'giveway', 'roundabout')
        addSignPost(-4372.0, -1029.5, -PI / 2 + aPrit, 'giveway', 'roundabout')
        addSignPost(-4274.0, -1092.0, PI / 2 + aPrit, 'giveway', 'roundabout')

        // --- F. OVERHEAD TROLLEYBUS CONTACT WIRES, TRANSVERSE CROSS-SPANS & GALVANIZED POLES (Photos 2, 3, 4, 6!) ---
        {
          const g = new Geometry()
          const cx = -4325,
            cz = -1065
          const base = ctx.H(cx, cz)
          const wireCol = 0x262a30,
            poleCol = 0x6a7076,
            armCol = 0x7c8288
          const wireY = (wx, wz) => ctx.H(wx, wz) - base + 5.95
          const addWireSpan = (ax, az, bx, bz, yAdd = 0) => {
            g.bar(
              { c: wireCol },
              [ax - cx, wireY(ax, az) + yAdd, az - cz],
              [bx - cx, wireY(bx, bz) + yAdd, bz - cz],
              0.026,
              4,
            )
          }
          // Twin parallel trolleybus contact wires along ул. Притыцкого (both carriageways, from -4530 to -4175!)
          for (const lat of [-13.5, -14.2, 13.5, 14.2]) {
            let px0 = null,
              pz0 = null
            for (let t = -205; t <= 150; t += 25) {
              const wx = cx + cos(aPrit) * t - sin(aPrit) * lat
              const wz = cz + sin(aPrit) * t + cos(aPrit) * lat
              if (px0 !== null) addWireSpan(px0, pz0, wx, wz)
              px0 = wx
              pz0 = wz
            }
          }
          // Twin parallel trolleybus contact wires along пр. Пушкина (both carriageways, from -1205 to -925!)
          for (const lat of [-14.2, -14.9, 14.2, 14.9]) {
            let px0 = null,
              pz0 = null
            for (let t = -140; t <= 140; t += 28) {
              const wx = cx + sin(aPush) * t + cos(aPush) * lat
              const wz = cz + cos(aPush) * t - sin(aPush) * lat
              if (px0 !== null) addWireSpan(px0, pz0, wx, wz)
              px0 = wx
              pz0 = wz
            }
          }
          // Circular trolleybus catenary ring around Pushkinskaya roundabout (r = 32m!)
          const rSegs = 24
          for (const rRing of [31.2, 31.9]) {
            for (let i = 0; i < rSegs; i++) {
              const a0 = (i / rSegs) * PI * 2,
                a1 = ((i + 1) / rSegs) * PI * 2
              addWireSpan(
                cx + cos(a0) * rRing,
                cz + sin(a0) * rRing,
                cx + cos(a1) * rRing,
                cz + sin(a1) * rRing,
              )
            }
          }
          // Transverse catenary suspension cross-wires & galvanized streetlamp poles along Prytytskogo (every 32m!)
          for (let t = -188; t <= 132; t += 32) {
            if (abs(t) < 42) continue
            const wxN = cx + cos(aPrit) * t - sin(aPrit) * -23.5
            const wzN = cz + sin(aPrit) * t + cos(aPrit) * -23.5
            const wxS = cx + cos(aPrit) * t - sin(aPrit) * 23.5
            const wzS = cz + sin(aPrit) * t + cos(aPrit) * 23.5
            // Cross-wire + 2 galvanized poles + curved lighting brackets
            addWireSpan(wxN, wzN, wxS, wzS, 0.55)
            for (const [px, pz, sgn] of [
              [wxN, wzN, 1],
              [wxS, wzS, -1],
            ]) {
              const py = ctx.H(px, pz) - base
              g.cyl({ c: poleCol }, px - cx, py + 4.4, pz - cz, 0.11, 0.17, 8.8, 'y', 8)
              // Curved lamp bracket extending toward road
              const ax = px - sin(aPrit) * sgn * 2.1,
                az = pz + cos(aPrit) * sgn * 2.1
              g.bar({ c: armCol }, [px - cx, py + 8.5, pz - cz], [ax - cx, py + 9.0, az - cz], 0.05, 5)
              g.box({ c: 0xfff3d4 }, ax - cx, py + 8.95, az - cz, 0.72, 0.12, 0.28)
            }
          }
          // Transverse catenary cross-wires & poles along пр. Пушкина (N & S!)
          for (let t = -126; t <= 126; t += 32) {
            if (abs(t) < 46) continue
            const wxW = cx + sin(aPush) * t - cos(aPush) * 23.5
            const wzW = cz + cos(aPush) * t + sin(aPush) * 23.5
            const wxE = cx + sin(aPush) * t + cos(aPush) * 23.5
            const wzE = cz + cos(aPush) * t - sin(aPush) * 23.5
            addWireSpan(wxW, wzW, wxE, wzE, 0.55)
            for (const [px, pz, sgn] of [
              [wxW, wzW, 1],
              [wxE, wzE, -1],
            ]) {
              // Skip East curb pole right inside the NE bus shelter bay!
              if (sgn < 0 && pz < -1145 && pz > -1172) continue
              const py = ctx.H(px, pz) - base
              g.cyl({ c: poleCol }, px - cx, py + 4.4, pz - cz, 0.11, 0.17, 8.8, 'y', 8)
              const ax = px + cos(aPush) * sgn * 2.1,
                az = pz - sin(aPush) * sgn * 2.1
              g.bar({ c: armCol }, [px - cx, py + 8.5, pz - cz], [ax - cx, py + 9.0, az - cz], 0.05, 5)
              g.box({ c: 0xfff3d4 }, ax - cx, py + 8.95, az - cz, 0.28, 0.12, 0.72)
            }
          }
          ctx.flags(g, 0, 56)
          ctx.add(g, cx, cz, 0)
        }
      },
      1500,
    )
  }
})()
