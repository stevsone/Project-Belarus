// 1-to-1 Minsk Metro (all 36 stations, 244 OSM entrances across Lines 1, 2, 3)
// and Belarus's Iconic Architectural Landmarks (Minsk-Mir IFC, Avia Mall, Gates of Minsk,
// Victory Obelisk, Red Church, Minsk-Arena, Palace of Independence, Royal Plaza, Stella + WWII Museum, Gorky Park).
Street.registerMinsk = (register, Geometry, T, uniforms, shader) => {
  const { cos, sin, PI, hypot, abs, min, max } = Math,
    city = Street.minsk

  const silver = 0xd2d6d4,
    steel = 0x3b444f,
    anthracite = 0x20262e,
    white = 0xf4eee0,
    cream = 0xe8ddc6,
    black = 0x151a20,
    red = 0xc9252d,
    gold = 0xdcb14a,
    graniteRed = 0x6b4541,
    graniteGrey = 0x8e8d88,
    terracotta = 0x9c3d2d

  const materials = new Map()
  function lettering(label, fg, bg, bold = true) {
    const key = label + fg + bg + bold
    if (materials.has(key)) return materials.get(key)
    const canvas = document.createElement('canvas'),
      ctx = canvas.getContext('2d')
    const w = (canvas.width = label.length === 1 ? 256 : 768),
      h = (canvas.height = 192)
    if (bg) {
      ctx.fillStyle = bg
      ctx.fillRect(0, 0, w, h)
      // subtle architectural border bezel
      ctx.strokeStyle = 'rgba(255,255,255,0.22)'
      ctx.lineWidth = 6
      ctx.strokeRect(4, 4, w - 8, h - 8)
    }
    ctx.fillStyle = fg
    ctx.font = (bold ? '900 ' : '700 ') + (label.length === 1 ? '148px ' : '118px ') + 'Unbounded, Arial, sans-serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(label, w / 2, h * 0.53, w * 0.92)
    const map = new T.CanvasTexture(canvas)
    map.anisotropy = 8
    const mat = new T.ShaderMaterial({
      uniforms: { ...uniforms, atlas: { value: map } },
      vertexShader:
        'varying vec2 vUV;varying vec3 vPos;void main(){vUV=uv;vec4 p=modelMatrix*vec4(position,1.);vPos=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',
      fragmentShader:
        shader +
        'uniform sampler2D atlas;varying vec2 vUV;varying vec3 vPos;void main(){vec4 c=texture2D(atlas,vUV);if(c.a<.32)discard;vec3 col=pow(c.rgb,vec3(2.2))*(.82+uSun*.42+.62*uNight);gl_FragColor=vec4(fogged(col,vPos),1.);}',
    })
    materials.set(key, mat)
    return mat
  }

  // Clock face canvas for Gates of Minsk West Tower
  function clockMaterial() {
    const key = '__gatesClock__'
    if (materials.has(key)) return materials.get(key)
    const c = document.createElement('canvas')
    c.width = c.height = 512
    const g = c.getContext('2d')
    g.fillStyle = '#182334'
    g.beginPath(); g.arc(256, 256, 246, 0, PI * 2); g.fill()
    g.strokeStyle = '#e6c269'; g.lineWidth = 18
    g.beginPath(); g.arc(256, 256, 236, 0, PI * 2); g.stroke()
    g.strokeStyle = '#f2d98c'; g.lineWidth = 8
    for (let i = 0; i < 12; i++) {
      const a = (i * PI) / 6
      g.beginPath()
      g.moveTo(256 + cos(a) * 175, 256 + sin(a) * 175)
      g.lineTo(256 + cos(a) * 218, 256 + sin(a) * 218)
      g.stroke()
    }
    // Classic hands at 10:10
    g.strokeStyle = '#ffdf85'; g.lineWidth = 16; g.lineCap = 'round'
    g.beginPath(); g.moveTo(256, 256); g.lineTo(175, 195); g.stroke()
    g.lineWidth = 11
    g.beginPath(); g.moveTo(256, 256); g.lineTo(355, 155); g.stroke()
    g.fillStyle = '#ffdf85'; g.beginPath(); g.arc(256, 256, 18, 0, PI * 2); g.fill()
    const map = new T.CanvasTexture(c)
    map.anisotropy = 8
    const mat = new T.ShaderMaterial({
      uniforms: { ...uniforms, atlas: { value: map } },
      transparent: true,
      vertexShader:
        'varying vec2 vUV;varying vec3 vPos;void main(){vUV=uv;vec4 p=modelMatrix*vec4(position,1.);vPos=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',
      fragmentShader:
        shader +
        'uniform sampler2D atlas;varying vec2 vUV;varying vec3 vPos;void main(){vec2 d=vUV*2.-1.;if(length(d)>1.)discard;vec4 c=texture2D(atlas,vUV);vec3 col=pow(c.rgb,vec3(2.2))*(.85+uSun*.4+.75*uNight);gl_FragColor=vec4(fogged(col,vPos),1.);}',
    })
    materials.set(key, mat)
    return mat
  }

  function kit(ctx, X, Z, a = 0, base = ctx.H(X, Z)) {
    const g = new Geometry()
    function box(c, x, y, z, w, h, d, f = 0, roll = 0, pitch = 0) {
      let start = g.c.length
      g.box({ c }, x, y + base - ctx.H(X, Z), z, w, h, d, pitch, 0, roll)
      if (f) ctx.flags(g, start, f)
    }
    function sign(label, x, y, z, w, h, fg = '#fff', bg = null, angle = 0) {
      const m = new T.Mesh(new T.PlaneGeometry(w, h), lettering(label, fg, bg))
      m.rotation.y = angle - a
      m.position.set(X + cos(a) * x - sin(a) * z, base + y, Z + sin(a) * x + cos(a) * z)
      m.layers.enable(1)
      ctx.group.add(m)
    }
    function solid(x, z, r) {
      ctx.eng.solids.push([X + cos(a) * x - sin(a) * z, Z + sin(a) * x + cos(a) * z, r])
    }
    return { g, box, sign, solid, finish: () => ctx.add(g, X, Z, a) }
  }

  // Architectural tinted reflective shelter glass for Minsk Metro pavilions
  const shelterWindow = new T.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
    vertexShader:
      'varying vec3 vPos,vNormal;varying vec2 vUv;void main(){vUv=uv;vec4 p=modelMatrix*vec4(position,1.);vPos=p.xyz;vNormal=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*p;}',
    fragmentShader:
      shader +
      `varying vec3 vPos,vNormal;varying vec2 vUv;
       void main(){
         vec3 N=normalize(vNormal), V=normalize(uCam-vPos), R=reflect(-V,N);
         R.y=abs(R.y);
         float fr=pow(1.-abs(dot(V,N)),2.6);
         vec3 sky=skyCol(R)*vec3(.34,.62,.76);
         float seam=1.-smoothstep(.0,.018,abs(fract(vUv.x*4.)-.5)-.48);
         vec3 col=mix(sky+vec3(.02,.04,.06)*uAmb, vec3(.14,.18,.22)*uAmb, seam*.65);
         col+=vec3(.95,.85,.62)*uNight*.08;
         gl_FragColor=vec4(fogged(col,vPos), .44+.42*fr+seam*.32);
       }`,
  })

  // True Mirror-Glass Curtain Wall Shader (Minsk-Mir IFC, Royal Plaza, Minsk-Arena, Palace of Independence)
  // Features sharp Fresnel sky reflection, city horizon reflection, anodized mullions, lit offices & synchronized evening media-facade!
  function makeMirrorGlass(mediaFacade = false, tintRGB = [0.42, 0.72, 0.94]) {
    return new T.ShaderMaterial({
      uniforms: { ...uniforms, uTint: { value: new T.Vector3(...tintRGB) }, uMedia: { value: mediaFacade ? 1 : 0 } },
      side: T.DoubleSide,
      vertexShader: `
        varying vec3 vPos,vNormal,vLocal;varying vec2 vMeters;
        void main(){
          vec4 p=modelMatrix*vec4(position,1.);
          vPos=p.xyz;
          vLocal=position;
          vNormal=normalize(mat3(modelMatrix)*normal);
          vMeters=vec2(position.x + position.z, position.y);
          gl_Position=projectionMatrix*viewMatrix*p;
        }`,
      fragmentShader:
        shader +
        `
        uniform vec3 uTint;
        uniform float uMedia;
        varying vec3 vPos,vNormal,vLocal;
        varying vec2 vMeters;
        void main(){
          vec2 cell = vMeters / vec2(1.52, 3.65);
          vec2 q = fract(cell), d = min(q, 1. - q);
          float r = h21(floor(cell));
          float officeLit = h21(floor(cell * vec2(.38, 1.)));
          vec3 V = normalize(uCam - vPos);
          vec3 N = normalize(vNormal + vec3(r - .5, .16 - r * .32, .5 - r) * .022);
          vec3 R = reflect(-V, N);
          float nv = max(dot(N, V), 0.);
          float fres = 0.24 + 0.76 * pow(1. - nv, 3.2);

          // Crisp mirrored sky + reflected Minsk skyline horizon + sun specular flash
          vec3 refl = skyCol(vec3(R.x, abs(R.y), R.z));
          float horizonBand = .06 + .20 * ns(vec2(atan(R.x, R.z) * 1.8, .35)).r;
          vec3 cityRefl = mix(uAmbG * .42 + vec3(.08,.11,.15), vec3(.95,.72,.42) * .28 * uNight, .45);
          refl = mix(cityRefl, refl, smoothstep(horizonBand - .04, horizonBand + .03, R.y));
          float sunGlint = pow(max(dot(R, uSunD), 0.), 260.) * 4.2 * uSun;

          vec3 glass = refl * uTint * (.68 + .32 * fres) * (.86 + .24 * r) + vec3(.02, .05, .09) * uAmb + vec3(1.,.94,.82) * sunGlint;
          // Warm interior office windows glowing at evening/night
          glass += uNight * step(.66, officeLit) * vec3(.95, .74, .44) * (.32 + .45 * r);
          // Structural slab floor shadow bands
          glass *= 1. - .26 * (1. - smoothstep(0., .16, d.y));
          // Brushed silver aluminum curtain-wall mullions
          vec2 frame = 1. - smoothstep(vec2(.022, .014), vec2(.032, .024) + fwidth(cell), d);
          vec3 col = mix(glass, vec3(.58, .64, .70) * (uAmb + sunL(vPos, N, .2) * .6), max(frame.x, frame.y) * .88);

          // Synchronized Minsk-Mir IFC architectural LED media-facade wave at night!
          if (uMedia > .5 && uNight > .25) {
            float wave = .5 + .5 * sin(vPos.y * .055 - uTime * 1.45 + vPos.x * .018);
            float stripe = smoothstep(.78, .98, sin(vPos.y * .85)) * .65;
            vec3 ledA = vec3(.02, .78, 1.0);
            vec3 ledB = vec3(1.0, .78, .25);
            vec3 ledC = vec3(.92, .12, .36);
            float mode = fract(uTime * .035);
            vec3 ledCol = mix(ledA, mode < .5 ? ledB : ledC, wave);
            col += ledCol * (.24 + .52 * wave + stripe * .45) * uNight;
          }
          gl_FragColor = vec4(fogged(col, vPos), 1.);
        }`,
    })
  }

  const curtain = makeMirrorGlass(false, [0.40, 0.70, 0.92])
  const ifcGlass = makeMirrorGlass(true, [0.54, 0.80, 0.98])
  const royalGlass = makeMirrorGlass(true, [0.32, 0.68, 0.96])
  const darkBlueGlass = makeMirrorGlass(false, [0.22, 0.45, 0.72])

  function pane(ctx, x, y, z, w, h, a, mat = curtain) {
    const m = new T.Mesh(new T.PlaneGeometry(w, h), mat)
    m.position.set(x, y, z)
    m.rotation.y = -a
    m.layers.enable(1)
    ctx.group.add(m)
  }

  const queue = []
  const near = (x, z, build, r = 450) => queue.push([x, z, build, null, r])

  // ===== 1-TO-1 MINSK METRO (ALL 36 STATIONS, 244 REAL OSM ENTRANCES) =====
  const line3Rx = /Слобода|Богушевича|Неморшанский|Гостинец|Аэродромная|Вокзальная|Юбилейная/
  const line2Rx = /Каменная|Кунцевщина|Спортивная|Пушкинская|Молодёжная|Фрунзенская|Немига|Купаловская|Первомайская|Пролетарская|Тракторный|Партизанская|Автозаводская|Могилёвская/

  for (const [x, z, a, name, ref] of city.entrances) {
    const isLine3 = line3Rx.test(name)
    const isLine2 = !isLine3 && line2Rx.test(name)
    const lineColorHex = isLine3 ? 0x009846 : isLine2 ? 0xd9202a : 0x0068b8
    const lineColorCss = isLine3 ? '#009846' : isLine2 ? '#d9202a' : '#0068b8'
    const lineNum = isLine3 ? '3' : isLine2 ? '2' : '1'

    const type = isLine3
      ? 'line3'
      : name === 'Пушкинская' && x < -4200
        ? 'tealGlass'
        : /Уручье|Могилёвская|Борисовский/.test(name)
          ? 'arch'
          : /Грушевка|Малиновка|Михалово|Петровщина/.test(name)
            ? 'slope'
            : /Горка|Кунцевщина|Спортивная/.test(name)
              ? 'redGlass'
              : 'openGranite'

    near(
      x,
      z,
      (ctx) => {
        const { box, sign, g, finish, solid } = kit(ctx, x, z, a)
        const enclosed = ctx.C.blAt(x + 3 * cos(a), z + 3 * sin(a)) >= 0
        const fasciaColor = type === 'tealGlass' ? 0x0e7c71 : type === 'redGlass' ? red : lineColorHex
        const stationLabel = name.toUpperCase() + (ref ? '  ' + ref : '')

        if (!enclosed) {
          queueEntry.cut = a
          // Descending underground granite stairwell + visible warmly lit tiled vestibule concourse!
          box(0x2d3238, 3.3, -3.45, 0, 7.2, 0.28, 4.4)
          for (let j = 0; j < 20; j++) {
            const y = 0.025 - j * 0.157
            const treadCol = 0xb5b2ac - j * 4 * 0x10101
            box(treadCol, 0.16 + 0.32 * j, y - 0.14, 0, 0.33, 0.28, 3.98, 56)
            // Authentic yellow tactile safety edge on top & bottom steps
            if (j === 0 || j === 19) box(0xffcc22, 0.27 + 0.32 * j, y + 0.006, 0, 0.085, 0.012, 3.84)
          }
          // Illuminated underground vestibule glass entry doors & backlit interior walls!
          box(0xd8d2c5, 6.72, -1.55, 0, 0.22, 3.4, 4.2, 110) // glowing warm concourse backdrop
          box(anthracite, 6.54, -1.55, 0, 0.14, 3.2, 0.12)
          for (const ds of [-1.25, -0.42, 0.42, 1.25]) {
            box(0x3a647a, 6.52, -1.9, ds, 0.06, 2.25, 0.72, 168)
            box(silver, 6.48, -1.9, ds + 0.36, 0.05, 2.3, 0.06)
          }
          // Backlit "ВХОД" / "МЕТРО" transom above underground doors
          sign('ВХОД  ·  МЕТРО', 6.42, -0.45, 0, 3.4, 0.42, '#fff', lineColorCss, -PI / 2)
          // Underground ceiling soffit & LED strip lights
          box(0xe2e6ec, 6.3, 0.35, 0, 0.65, 0.88, 4.4, 56)
          for (let j = 0; j < 4; j++) {
            box(0xfff5dc, 1.0 + j * 1.45, 2.94, 0, 0.16, 0.04, 3.7, 110)
          }

          // Granite retaining parapets (red-brown Belarusian granite for center stations, light grey for modern)
          const parapetBase = type === 'openGranite' ? graniteRed : graniteGrey
          const copingCol = type === 'openGranite' ? 0x4b2f2d : 0x5c6066
          for (const side of [-1, 1]) {
            for (let j = 0; j < 8; j++) {
              box(parapetBase + (j % 3) * 0x050505, 0.41 + j * 0.82, -1.28, side * 2.08, 0.815, 4.05, 0.38, 56)
              box(copingCol, 0.41 + j * 0.82, 0.78, side * 2.08, 0.82, 0.14, 0.46, 56)
            }
            // Stainless steel double handrails + center divider rail
            for (const h of [0.74, 0.98]) {
              g.bar({ c: silver }, [-0.42, h, 1.78 * side], [6.22, h - 3.02, 1.78 * side], 0.036)
            }
            for (let j = 0; j < 5; j++) {
              box(silver, j * 1.38, 0.44 - 0.62 * j, 1.78 * side, 0.048, 1.12, 0.048)
            }
            // Glass pavilion walls & structural steel mullions
            if (type !== 'openGranite') {
              for (let j = 0; j < 5; j++) {
                box(
                  type === 'line3' ? anthracite : steel,
                  1.54 * j,
                  0.96,
                  side * 2.08,
                  0.092,
                  type === 'slope' ? 4.35 - j * 0.88 : 4.28,
                  0.12,
                )
              }
              if (type !== 'slope') {
                const gl = new T.Mesh(new T.PlaneGeometry(6.24, 2.2), shelterWindow)
                gl.rotation.y = -a
                gl.position.set(
                  x + 3.12 * cos(a) - side * 2.09 * sin(a),
                  ctx.H(x, z) + 1.9,
                  z + 3.12 * sin(a) + side * 2.09 * cos(a),
                )
                ctx.group.add(gl)
              }
              box(fasciaColor, 3.1, 0.84, side * 2.12, 6.65, 0.22, 0.46)
            }
          }
          // Center chrome handrail
          g.bar({ c: silver }, [0.1, 0.85, 0], [6.1, -2.15, 0], 0.034)
          for (let j = 1; j <= 6; j += 2) solid(j, 0, 1.99)

          // Pavilion roof architecture per real station group
          if (type === 'arch') {
            for (let j = 0; j < 14; j++) {
              const t = (PI * (j + 0.5)) / 14
              box(
                0x5a7f94,
                3.05,
                2.82 + 1.26 * sin(t),
                2.36 * cos(t),
                7.48,
                0.13,
                0.56,
                168,
                0,
                Math.atan2(-1.26 * cos(t), -2.36 * sin(t)),
              )
            }
            for (let j = 0; j <= 4; j++) {
              g.tor({ c: silver }, j * 1.75 - 0.55, 2.14, 0, 2.35, 0.065, 0, PI / 2, 0, PI)
            }
          } else if (type === 'slope') {
            box(silver, 0.6, 3.32, 0, 3.2, 0.22, 4.96, 56)
            box(lineColorHex, 0.6, 3.45, 0, 3.24, 0.12, 5.02)
            for (let j = 0; j < 14; j++) {
              box(0xc0bcb2, 2.2 + j * 0.326, 3.28 - j * 0.175, 0, 0.36, 0.22, 4.96, 56, -0.49)
            }
          } else if (type === 'line3') {
            // Sleek Line-3 Зеленолужская modern anthracite & green LED cantilevered canopy + glass elevator shaft!
            box(anthracite, 3.0, 3.12, 0, 7.8, 0.26, 4.9)
            box(0x00a850, 3.0, 3.30, 0, 7.88, 0.16, 4.98, 110)
            // Barrier-free glass elevator pavilion beside the stairwell
            box(anthracite, 5.2, 1.85, 3.65, 2.25, 3.7, 2.25)
            pane(ctx, x + 5.2 * cos(a) - 4.79 * sin(a), ctx.H(x, z) + 1.85, z + 5.2 * sin(a) + 4.79 * cos(a), 2.15, 3.3, a, shelterWindow)
            box(0x00a850, 5.2, 3.74, 3.65, 2.36, 0.18, 2.36, 110)
            sign('ЛИФТ', 4.05, 3.18, 3.65, 1.6, 0.38, '#fff', '#008c42', -PI / 2)
          } else if (type !== 'openGranite') {
            box(steel, 3.0, 3.08, 0, 7.56, 0.22, 4.78)
            box(fasciaColor, 3.0, 3.25, 0, 7.66, 0.20, 4.88)
          }
        }

        // Authentic Illuminated Minsk Metro Vertical Totem Pylon + "М" Lightbox!
        const open = type === 'openGranite' || enclosed
        if (open) {
          // Modern dark-steel totem pylon with glowing line stripe & illuminated "M" cube
          box(anthracite, -0.1, 2.15, 2.22, 0.36, 4.3, 0.24)
          box(lineColorHex, -0.1, 2.15, 2.22, 0.39, 4.1, 0.08, 110)
        }
        const u = open ? -0.1 : -0.92,
          v = open ? 2.22 : 0,
          h = open ? 3.85 : type === 'arch' ? 4.32 : 3.74
        box(anthracite, u, h, v, 0.22, 0.96, 1.02)
        for (const side of [-1, 1]) {
          sign('М', u + side * 0.125, h, v, 0.94, 0.90, lineColorCss, '#f8fbff', (side * PI) / 2)
        }
        if (open) {
          box(anthracite, 1.62, 3.02, 2.22, 3.44, 0.48, 0.16)
          for (const side of [-1, 1]) {
            sign(`(${lineNum}) ${stationLabel}`, 1.62, 3.02, 2.22 + side * 0.09, 3.38, 0.42, '#fff', lineColorCss, side > 0 ? 0 : PI)
          }
        } else {
          sign(`М${lineNum}  ${stationLabel}`, -1.04, 2.95, 0, 4.64, 0.50, '#fff', lineColorCss, -PI / 2)
        }
        finish()
      },
      360,
    )
    const queueEntry = queue[queue.length - 1]
  }

  let lastX = Infinity,
    lastZ = Infinity
  Street.updateMinsk = (p, C, ready, build) => {
    const x = p.x + C.ox,
      z = p.z + C.oz
    if (hypot(lastX - x, lastZ - z) < 1.8) return
    lastX = x
    lastZ = z
    const cuts = []
    for (const e of queue) {
      const d = hypot(e[0] - x, e[1] - z)
      if (e[3]) e[3].visible = d < e[4] + 50
      if (d > e[4]) continue
      if (!e[3]) {
        if (!ready(e[0] - C.ox, e[1] - C.oz)) {
          lastX = Infinity
          continue
        }
        build(e)
      }
      if (e.cut != null && d < 105) cuts.push([d, e])
    }
    const active = cuts.sort((a, b) => a[0] - b[0]).slice(0, 8)
    active.forEach(([, e], i) =>
      uniforms.uEntrances.value[i].set(e[0] - C.ox, e[1] - C.oz, cos(e.cut), sin(e.cut)),
    )
    uniforms.uEntranceCount.value = active.length
  }

  Street.resetMinsk = (dispose) => {
    lastX = Infinity
    uniforms.uEntranceCount.value = 0
    for (const e of queue) {
      if (e[3]) dispose(e[3])
      e[3] = null
      delete e.cut
    }
  }

  // ===== 1. МИНСК-МИР: МЕЖДУНАРОДНЫЙ ФИНАНСОВЫЙ ЦЕНТР (МФЦ) — 5 ЗЕРКАЛЬНЫХ БАШЕН 1-В-1 =====
  // Curved rounded-chamfer mirror-glass skyscrapers with waist taper, rooftop helipad crown,
  // shared glass stylobate & synchronized evening LED media-facade!
  function buildMirrorTower(ctx, x, z, rx, rz, h, a, isCentral = false) {
    const { box, sign, solid, g, finish } = kit(ctx, x, z, a)
    const base = ctx.H(x, z)
    // Smooth elliptical / chamfered skyscraper mirror-glass shell with gentle Minsk-Mir IFC waist taper
    const segs = 28,
      tiers = isCentral ? 16 : 8
    const pos = [],
      nrm = [],
      idx = []
    for (let t = 0; t <= tiers; t++) {
      const v = t / tiers
      const y = base + v * h
      // Signature subtle architectural waist & top crown chamfer on the 42-story main tower
      const waist = isCentral ? 1.0 - 0.08 * sin(v * PI) - (v > 0.88 ? (v - 0.88) * 1.15 : 0) : 1.0 - (v > 0.92 ? (v - 0.92) * 0.6 : 0)
      for (let i = 0; i <= segs; i++) {
        const ang = (i / segs) * PI * 2
        // Superellipse (rounded rectangle with smooth curved corners, exact IFC Minsk-World geometry!)
        const ca = cos(ang),
          sa = sin(ang)
        const sx = Math.sign(ca) * Math.pow(abs(ca), 0.58) * rx * waist
        const sz = Math.sign(sa) * Math.pow(abs(sa), 0.58) * rz * waist
        const wx = x + cos(a) * sx - sin(a) * sz
        const wz = z + sin(a) * sx + cos(a) * sz
        pos.push(wx, y, wz)
        const nx = cos(a) * ca - sin(a) * sa
        const nz = sin(a) * ca + cos(a) * sa
        nrm.push(nx, 0, nz)
      }
    }
    const stride = segs + 1
    for (let t = 0; t < tiers; t++) {
      for (let i = 0; i < segs; i++) {
        const p0 = t * stride + i,
          p1 = p0 + 1,
          p2 = p0 + stride,
          p3 = p2 + 1
        idx.push(p0, p2, p1, p1, p2, p3)
      }
    }
    const geo = new T.BufferGeometry()
    geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
    geo.setAttribute('normal', new T.Float32BufferAttribute(nrm, 3))
    geo.setIndex(idx)
    const mesh = new T.Mesh(geo, ifcGlass)
    mesh.layers.enable(1)
    ctx.group.add(mesh)

    // Brushed aluminum vertical architectural fins & luminous crown rings
    for (let i = 0; i < 12; i++) {
      const ang = (i / 12) * PI * 2
      const sx = Math.sign(cos(ang)) * Math.pow(abs(cos(ang)), 0.58) * (rx + 0.25)
      const sz = Math.sign(sin(ang)) * Math.pow(abs(sin(ang)), 0.58) * (rz + 0.25)
      box(silver, sx, h * 0.5, sz, 0.36, h, 0.36)
    }
    // Roof parapet, glowing crown halo & central tower helipad + laser spire
    g.cyl({ c: silver }, 0, h + 0.6, 0, rx * 0.92, rx * 0.88, 1.4, 'y', 24)
    g.tor({ c: 0x00d8ff }, 0, h + 1.2, 0, rx * 0.84, 0.28, Math.PI / 2, 0, 0, PI * 2, 32)
    if (isCentral) {
      g.cyl({ c: 0x263140 }, 0, h + 1.6, 0, 9.5, 9.5, 0.4, 'y', 24)
      g.tor({ c: 0xffd24a }, 0, h + 1.85, 0, 7.6, 0.22, Math.PI / 2, 0, 0, PI * 2, 28)
      // Twin illuminated crown fins
      box(0x8beaff, 0, h + 6.5, 0, 1.2, 11.5, 1.2, 110)
      sign('MINSK WORLD', 0, 10.5, rz + 1.2, 22, 3.2, '#ffffff', '#082442')
    }
    // Shared glass entrance podium
    box(anthracite, 0, 3.8, 0, rx * 2.35, 7.6, rz * 2.35)
    box(silver, 0, 7.7, 0, rx * 2.42, 0.55, rz * 2.42)
    solid(0, 0, Math.min(rx, rz) * 0.95)
    finish()
  }

  for (const [x, z, rx, rz, h, a, central] of [
    [-910, 3772, 17.5, 19.0, 172, -0.16, true],   // Central 42-floor IFC Tower (172m!)
    [-971, 3779, 12.0, 18.5, 102, -0.22, false],  // 26-floor West Tower
    [-888, 3830, 18.5, 12.0, 106, -0.17, false],  // 26-floor South Tower
    [-1009, 3787, 12.0, 18.0, 52, 0.20, false],   // 14-floor Tower
    [-876, 3869, 18.0, 12.0, 58, -0.74, false],   // 14-floor Tower
  ]) {
    near(x, z, (ctx) => buildMirrorTower(ctx, x, z, rx, rz, h, a, central), 2400)
  }

  // ===== 2. ВОРОТА МИНСКА (ПРИВОКЗАЛЬНАЯ ПЛОЩАДЬ — 1-В-1 СТАЛИНСКИЕ БАШНИ С ЧАСАМИ И ГЕРБОМ) =====
  function buildGateTower(ctx, x, z, a, isClockTower) {
    const { box, sign, solid, g, finish } = kit(ctx, x, z, a)
    const base = ctx.H(x, z)
    // Rusticated limestone 11-story main tower (36m tall)
    box(cream, 0, 18, 0, 18.5, 36, 18.5, 56)
    // Dark granite 2-story plinth base
    box(graniteGrey, 0, 3.6, 0, 19.4, 7.2, 19.4, 56)
    // Classical corner pilasters & horizontal cornices
    for (const sx of [-9.4, -4.2, 4.2, 9.4]) {
      for (const sz of [-9.4, 9.4]) {
        box(white, sx, 19, sz, 0.9, 29, 0.9, 56)
        box(white, sz, 19, sx, 0.9, 29, 0.9, 56)
      }
    }
    for (const y of [7.4, 24.5, 34.8, 36.2]) {
      box(white, 0, y, 0, 20.2, 0.95, 20.2, 56)
    }
    // Deep recessed classical arched windows with warm night glow
    for (let fl = 2; fl < 10; fl++) {
      const fy = fl * 3.1 + 2.2
      for (const pos of [-6.0, -2.0, 2.0, 6.0]) {
        box(0x283546, pos, fy, 9.35, 1.8, 2.1, 0.2, 110)
        box(0x283546, pos, fy, -9.35, 1.8, 2.1, 0.2, 110)
        box(0x283546, 9.35, fy, pos, 0.2, 2.1, 1.8, 110)
        box(0x283546, -9.35, fy, pos, 0.2, 2.1, 1.8, 110)
      }
    }
    // Upper pediment & crowning turret lantern (43m total)
    box(cream, 0, 39.2, 0, 12.2, 6.2, 12.2, 56)
    box(white, 0, 42.6, 0, 13.0, 0.9, 13.0, 56)
    // Iconic 4 rooftop corner sculptures (partisan, worker, kolkhoznitsa, engineer)
    for (const sx of [-8.2, 8.2]) {
      for (const sz of [-8.2, 8.2]) {
        box(white, sx, 37.2, sz, 1.6, 1.8, 1.6, 56)
        g.cyl({ c: 0xd9d2c2 }, sx, 39.6, sz, 0.55, 0.42, 3.4, 'y', 10)
        g.sph({ c: 0xd9d2c2 }, sx, 41.6, sz, 0.36)
      }
    }
    // Iconic 3.5m Clock (West Tower) or BSSR Wreath Emblem (East Tower) facing Privokzalnaya Square!
    if (isClockTower) {
      const m = new T.Mesh(new T.PlaneGeometry(5.2, 5.2), clockMaterial())
      m.position.set(x - sin(a) * 9.85, base + 31.0, z + cos(a) * 9.85)
      m.rotation.y = -a
      m.layers.enable(1)
      ctx.group.add(m)
      // Golden laurel ring frame
      g.tor({ c: gold }, 0, 31.0, 9.7, 2.75, 0.24, 0, 0, 0, PI * 2, 24)
    } else {
      g.tor({ c: gold }, 0, 31.0, 9.7, 2.6, 0.34, 0, 0, 0, PI * 2, 24)
      sign('★', 0, 31.0, 9.82, 4.2, 4.2, '#ffd86b', '#8e1b1e')
    }
    solid(0, 0, 10.5)
    finish()
  }
  near(-710.3, 890.6, (ctx) => buildGateTower(ctx, -710.3, 890.6, 0.65, true), 1600)
  near(-651.3, 946.2, (ctx) => buildGateTower(ctx, -651.3, 946.2, 0.65, false), 1600)

  // ===== 3. ОБЕЛИСК «ПЛОЩАДЬ ПОБЕДЫ» (38м ГРАНИТ + ОРДЕН ПОБЕДЫ + ВЕЧНЫЙ ОГОНЬ) =====
  near(
    875.0,
    -942.9,
    (ctx) => {
      const { box, sign, solid, g, finish } = kit(ctx, 875.0, -942.9, -0.75)
      // Circular granite plaza podium
      g.cyl({ c: graniteGrey }, 0, 0.35, 0, 16, 16.6, 0.7, 'y', 32)
      // Stepped dark grey granite base pedestal
      box(0x4c4e52, 0, 2.4, 0, 8.2, 4.2, 8.2, 56)
      box(0x3a3b3e, 0, 5.2, 0, 6.4, 1.8, 6.4, 56)
      // 4 Bronze Victory Bas-relief panels
      for (const ang of [0, PI / 2, PI, -PI / 2]) {
        box(0x5b4a33, sin(ang) * 4.18, 2.8, cos(ang) * 4.18, 4.4, 2.6, 0.25, 0, 0, 0)
      }
      // 38-meter tapered grey granite obelisk shaft (with 4 corner bronze swords)
      g.cyl({ c: 0xbcb9b0 }, 0, 22.0, 0, 1.65, 3.05, 32.0, 'y', 4)
      // Crown Order of Victory golden star at top (38m!)
      box(gold, 0, 38.6, 0, 1.6, 2.6, 1.6, 110)
      for (const side of [-1, 1]) {
        sign('★', 0, 40.4, side * 0.4, 4.4, 4.4, '#ffda5c', null, side > 0 ? 0 : PI)
      }
      // Eternal Flame bronze star pedestal in front of the obelisk
      g.cyl({ c: 0x3b352e }, 0, 0.9, 9.6, 2.4, 2.8, 0.65, 'y', 8)
      g.sph({ c: 0xff8818 }, 0, 1.55, 9.6, 0.68, [0.8, 1.6, 0.8], 12)
      box(0xffcc44, 0, 1.7, 9.6, 0.55, 1.25, 0.55, 110)
      solid(0, 0, 6.5)
      finish()
    },
    1600,
  )

  // ===== 4. КРАСНЫЙ КОСТЁЛ (КОСТЁЛ СВ. СИМЕОНА И ЕЛЕНЫ НА ПЛ. НЕЗАВИСИМОСТИ) =====
  near(
    -913.7,
    395.2,
    (ctx) => {
      const { box, solid, g, finish } = kit(ctx, -913.7, 395.2, 0.35)
      // Main neo-Romanesque red-brick nave
      box(terracotta, 0, 9.5, 0, 22, 19, 34, 52)
      // Pitched terracotta-copper roof
      box(0x52312a, 0, 21.5, 0, 18, 6.2, 34.4, 24)
      // Iconic 50-meter tall central bell tower with spire
      box(terracotta, 0, 24.5, -14.5, 8.6, 49, 8.6, 52)
      box(white, 0, 38.0, -14.5, 9.0, 1.0, 9.0, 56)
      g.cyl({ c: 0x452d26 }, 0, 53.5, -14.5, 0.4, 5.4, 10.5, 'y', 4)
      box(gold, 0, 59.5, -14.5, 0.35, 3.2, 0.35, 110)
      // Twin smaller front corner towers (28m each)
      for (const sx of [-9.2, 9.2]) {
        box(terracotta, sx, 14.5, 15.2, 5.8, 29, 5.8, 52)
        g.cyl({ c: 0x452d26 }, sx, 32.5, 15.2, 0.3, 3.8, 7.6, 'y', 4)
      }
      // Glowing stained-glass rose window on main facade
      g.cyl({ c: 0xffc864 }, 0, 13.5, 17.2, 3.2, 3.2, 0.4, 'z', 20)
      box(0xffd27a, 0, 13.5, 17.4, 4.4, 4.4, 0.15, 110)
      solid(0, 0, 15)
      finish()
    },
    1500,
  )

  // ===== 5. МИНСК-АРЕНА (ФУТУРИСТИЧНЫЙ ОВАЛЬНЫЙ ДВОРЕЦ СПОРТА НА ПР. ПОБЕДИТЕЛЕЙ) =====
  near(
    -5216.3,
    -4057.6,
    (ctx) => {
      const { box, sign, solid, g, finish } = kit(ctx, -5216.3, -4057.6, -0.52)
      const base = ctx.H(-5216.3, -4057.6)
      // Iconic sweeping elliptical mirror-glass drum + gleaming silver-blue domed roof (118m × 92m)
      const segs = 36
      const pos = [], nrm = [], idx = []
      for (let t = 0; t <= 1; t++) {
        const y = base + t * 24
        const scale = t === 0 ? 1.0 : 1.09 // signature outward-flared glass curtain wall!
        for (let i = 0; i <= segs; i++) {
          const ang = (i / segs) * PI * 2
          const sx = cos(ang) * 56 * scale, sz = sin(ang) * 44 * scale
          const wx = -5216.3 + cos(-0.52) * sx - sin(-0.52) * sz
          const wz = -4057.6 + sin(-0.52) * sx + cos(-0.52) * sz
          pos.push(wx, y, wz)
          nrm.push(cos(ang), -0.1, sin(ang))
        }
      }
      for (let i = 0; i < segs; i++) {
        const a0 = i, b0 = i + 1, c0 = i + segs + 1, d0 = c0 + 1
        idx.push(a0, c0, b0, b0, c0, d0)
      }
      const geo = new T.BufferGeometry()
      geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
      geo.setAttribute('normal', new T.Float32BufferAttribute(nrm, 3))
      geo.setIndex(idx)
      const drum = new T.Mesh(geo, royalGlass)
      drum.layers.enable(1)
      ctx.group.add(drum)

      // Silver-white sculpted stadium dome + exterior structural white truss ribs
      g.sph({ c: 0xd8e4ee }, 0, 22, 0, 1, [62, 13.5, 49], 28)
      for (let i = 0; i < 18; i++) {
        const ang = (i / 18) * PI * 2
        g.bar({ c: white }, [cos(ang) * 56, 0, sin(ang) * 44], [cos(ang) * 61.5, 24.5, sin(ang) * 48.5], 0.52, 6)
      }
      // Illuminated blue arena fascia ring + sign
      g.tor({ c: 0x00b4ff }, 0, 24.4, 0, 56, 0.7, PI / 2, 0, 0, PI * 2, 36)
      sign('МИНСК-АРЕНА', 0, 26.5, 48.5, 36, 5.2, '#ffffff', '#0a3a7a')
      solid(0, 0, 48)
      finish()
    },
    2200,
  )

  // ===== 6. ДВОРЕЦ НЕЗАВИСИМОСТИ И ПЛОЩАДЬ ГОСУДАРСТВЕННОГО ФЛАГА =====
  near(
    -3212.6,
    -3027.9,
    (ctx) => {
      const { box, sign, solid, g, finish } = kit(ctx, -3212.6, -3027.9, -0.55)
      const base = ctx.H(-3212.6, -3027.9)
      // Monumental symmetrical white-granite & reflective mirror-blue glass palace (110m wide)
      box(0x16283e, 0, 12, 0, 108, 24, 42)
      pane(ctx, -3212.6 - sin(-0.55) * 21.4, base + 12, -3027.9 + cos(-0.55) * 21.4, 106, 22, -0.55, darkBlueGlass)
      // Tall vertical white Belarusian limestone colonnade piers
      for (let i = -11; i <= 11; i++) {
        box(white, i * 4.7, 12.5, 21.6, 1.35, 25, 1.8, 56)
      }
      // Crown entablature & central ceremonial portico with golden crest frieze
      box(white, 0, 25.2, 0, 112, 2.2, 44.5, 56)
      box(white, 0, 15.0, 23.4, 28, 30, 4.5, 56)
      box(gold, 0, 28.4, 25.8, 12, 1.6, 0.4, 110)
      sign('ДВОРЕЦ НЕЗАВИСИМОСТИ', 0, 25.2, 25.9, 26, 2.4, '#ffdf85', '#152538')
      // State Flag Square 70m steel flagpole nearby
      g.cyl({ c: silver }, 68, 35, 38, 0.35, 0.9, 70, 'y', 12)
      box(0xc8232c, 74, 65.5, 38, 12, 4.4, 0.25)
      box(0x008b46, 74, 62.2, 38, 12, 2.2, 0.25)
      solid(0, 0, 28)
      finish()
    },
    2000,
  )

  // ===== 7. ROYAL PLAZA — 33-ЭТАЖНАЯ ЗЕРКАЛЬНАЯ БАШНЯ НА ПР. ПОБЕДИТЕЛЕЙ (135м) =====
  near(
    -808.7,
    -807.1,
    (ctx) => {
      const { box, sign, solid, g, finish } = kit(ctx, -808.7, -807.1, -0.58)
      const base = ctx.H(-808.7, -807.1)
      // Tiered glass-blue cylindrical-faceted skyscraper (116m body + 19m illuminated spire)
      const geo1 = new T.CylinderGeometry(14.5, 16.5, 96, 16)
      const m1 = new T.Mesh(geo1, royalGlass)
      m1.position.set(-808.7, base + 48, -807.1)
      m1.layers.enable(1)
      ctx.group.add(m1)
      const geo2 = new T.CylinderGeometry(9.5, 13.8, 22, 16)
      const m2 = new T.Mesh(geo2, royalGlass)
      m2.position.set(-808.7, base + 107, -807.1)
      m2.layers.enable(1)
      ctx.group.add(m2)
      g.cyl({ c: silver }, 0, 126, 0, 0.25, 1.4, 22, 'y', 10)
      box(0x00d8ff, 0, 136, 0, 0.7, 2.2, 0.7, 110)
      sign('ROYAL PLAZA', 0, 16, 16.8, 18, 2.6, '#ffffff', '#0b2b52')
      solid(0, 0, 16)
      finish()
    },
    2200,
  )

  // ===== 8. ОБЛИЦОВКА И ВЫВЕСКИ ТЦ (АВИА МОЛЛ, GREEN, РАКОВСКИЙ КИРМАШ, ОРБИТА, КИНОТЕАТРЫ) =====
  function facade(X, Z, name, style, dx, dz) {
    near(
      X,
      Z,
      (ctx) => {
        const C = ctx.C
        let best,
          score = 50
        for (let i = 0; i < C.blds.length; i++) {
          const k = i * 4,
            bb = C.bb,
            x = (bb[k] + bb[k + 2]) * 0.5 + C.ox,
            z = (bb[k + 1] + bb[k + 3]) * 0.5 + C.oz
          const d = hypot(X - x, Z - z)
          if (d < score && C.blds[i][2] > 44) {
            best = i
            score = d
          }
        }
        if (best == null) return
        const b = C.blds[best],
          outline = b[11],
          h = b[2] / 10,
          base = C.bgy[best * 2] / 100
        const pts = Array.from({ length: outline.length / 2 }, (_, i) => [
          outline[i * 2] / 10 + C.ox,
          outline[i * 2 + 1] / 10 + C.oz,
        ])
        const winding = Math.sign(
          pts.reduce((s, [x, z], i) => {
            const [u, v] = pts[(i + 1) % pts.length]
            return s + x * v - z * u
          }, 0),
        )
        const faces = []
        for (let i = 0; i < pts.length; i++) {
          let [x, z] = pts[i],
            [u, v] = pts[(i + 1) % pts.length]
          const len = hypot(u - x, v - z)
          if (len < 3) continue
          const a = Math.atan2((z - v) * winding, (x - u) * winding)
          x = (x + u) / 2
          z = (z + v) / 2
          const dot = dx == null ? 1 : max(0, dz * cos(a) - dx * sin(a))
          faces.push({ x, z, len, a, weight: len * dot ** 3 })
        }
        faces.sort((a, b) => b.weight - a.weight)
        for (const [idx, { x, z, len: w, a }] of faces.entries()) {
          if (idx && style === 'cinema' && w < 16) continue
          const { box, sign, finish } = kit(ctx, x, z, a, base)
          if (style === 'mall') {
            // Upgraded Avia Mall: sleek architectural metallic louver panels + mirror-glass atrium + glowing cyan trim!
            const palette = [0x4c545e, 0x7b838c, 0x2c323b, 0x3b414a, 0x9aa2ab, 0x565e68]
            const count = Math.ceil(w / 1.53)
            for (let j = 0; j < count; j++) {
              const p = w * ((j + 0.5) / count - 0.5)
              box(
                palette[Math.floor(32 * abs(sin(j * 26.7))) % 6],
                p,
                h * 0.49,
                0.29,
                w / count - 0.024,
                h * 1.04,
                0.47,
              )
            }
            for (let j = 0; j < 4; j++) box(silver, 0, (j * h) / 3, 0.56, w, 0.24, 0.14)
            box(0x00c8d8, 0, h - 0.4, 0.66, w, 0.28, 0.18, 110)
            if (idx < 4 && w > 48) {
              box(anthracite, 0, 4.2, 0.64, min(w, 28), 8.6, 0.2)
              pane(ctx, x - sin(a) * 0.84, base + 4.2, z + cos(a) * 0.84, min(w, 27), 8.4, a, ifcGlass)
              for (let j = -6; j <= 6; j++) box(silver, j * 2.1, 2.8, 0.92, 0.09, 5.6, 0.2)
              box(anthracite, 0, 5.6, 1.85, 27, 0.34, 3.2)
              box(0x00e0ee, 0, 5.8, 3.45, 27, 0.14, 0.16, 110)
              sign('GREEN', 0, 10.6, 0.94, 16, 3.2, '#06a044', '#f4f2ec')
              sign('✿', -9.6, 10.6, 0.94, 3.3, 3.2, '#ef4e2d', '#ffe852')
              sign('АВИА МОЛЛ', -w * 0.27, h + 2.1, 0.86, min(34, w * 0.41), 4.9, '#00e6f2')
            }
          } else if (style === 'hotel') {
            box(0xe4ddca, 0, h * 0.5, 0.34, w, h, 0.51, 56)
            if (w > 12) {
              pane(ctx, x - sin(a) * 0.65, base + h * 0.5, z + cos(a) * 0.65, w - 0.7, h - 1, a)
              for (let j = 1; j < 13; j++) box(white, 0, (j * h) / 13, 0.88, w, 0.82, 0.67)
              for (let j = 0; j <= 21; j++) box(silver, (j / 21 - 0.5) * w, h * 0.5, 0.84, 0.19, h, 0.42)
              sign('ОРБИТА', 0, h + 1.45, 0.95, 21, 3.65, '#ed3c36')
            }
          } else {
            const cinema = style === 'cinema',
              rak = style === 'rak'
            box(rak ? 0xcabab0 : cinema ? 0xe0d4bc : 0x5b625b, 0, h * 0.49, 0.32, w, h * 1.04, 0.38, 56)
            box(steel, 0, h, 0.55, w, 0.31, 0.7)
            if (w > 7) {
              const fh = min(h * 0.68, 5.5)
              pane(ctx, x - sin(a) * 0.58, base + fh * 0.5, z + cos(a) * 0.58, w - 0.45, fh, a)
              for (let j = 0; j < w / 2; j++)
                box(silver, j * 2 - w * 0.5 + 0.35, fh * 0.5, 0.69, 0.095, fh, 0.19)
              box(silver, 0, fh, 0.87, w, 0.27, 1.47)
              if (!idx || w > 21) {
                const fg = style === 'green' ? '#009550' : rak ? '#c73b32' : '#ffe6a4'
                if (!rak)
                  sign(
                    name.toUpperCase(),
                    0,
                    (h + fh) * 0.5,
                    0.78,
                    min(w * 0.92, 25),
                    min(3.82, h - fh),
                    fg,
                    style === 'green' ? '#f7f5e8' : cinema ? '#342e2c' : '#f5e9d8',
                  )
                if (cinema)
                  for (const d of [-1, 1]) {
                    box(steel, d * w * 0.34, fh * 0.5, 0.88, w * 0.21, fh, 0.22)
                    sign(
                      d === 1 ? 'СЕАНСЫ' : 'КИНО',
                      d * w * 0.34,
                      fh * 0.53,
                      1.02,
                      w * 0.195,
                      fh * 0.8,
                      '#faf1d4',
                      d === 1 ? '#942b28' : '#245270',
                    )
                  }
                if (rak && idx === 0) {
                  for (const d of [-1, 1])
                    box(white, 4.15 * d, h + 0.55, 4.35, 10.6, 1.2, 1.32, 56, -d * 0.61)
                  for (let j = -7; j <= 7; j++)
                    box(0x567984, j, 5.35 + (7 - abs(j)) * 0.346, 4.26, 0.96, 2 + (7 - abs(j)) * 0.692, 0.15, 168)
                  box(0xc5b6a1, 0, h - 1.6, 3.95, 29, 3.6, 0.3, 56)
                  box(steel, 0, 4.43, 4.42, 16, 0.23, 2.1)
                  for (let j = -3; j <= 3; j++) {
                    box(0x567984, j * 1.76, 2.1, 4.12, 1.71, 4.2, 0.11, 168)
                    box(silver, j * 1.76 + 0.84, 2.1, 4.2, 0.076, 4.2, 0.077)
                  }
                  sign('РАКОВСКИЙ КИРМАШ', 0, 4.98, 4.46, 13.2, 1.19, '#fff', '#763632')
                  sign('СОСЕДИ', -10, h + 1.1, 4.33, 7.8, 2.2, '#e43824')
                  sign('АПТЕКА', 16, h + 1.2, 4.33, 9, 2.6, '#f9ffff', '#1979ac')
                }
              }
            }
          }
          finish()
        }
      },
      900,
    )
  }

  facade(-846, 3670, 'Авиа Молл', 'mall', 0.45, -0.89)
  facade(-4393, -790, 'GREEN', 'green', 1, -0.15)
  facade(-4525, -783, 'Раковский Кирмаш', 'rak', 0, 1)
  facade(-4435, -920, 'Орбита', 'hotel', 1, 0)
  city.cinemas.push([-4514, -961, 'Аврора'], [-910, -1080, 'Москва'], [-1222, -559, 'Беларусь'])
  for (const [x, z, n] of city.cinemas) facade(x, z, n, 'cinema')

  // ===== 9. СТЕЛА «МИНСК — ГОРОД-ГЕРОЙ» + МУЗЕЙ ИСТОРИИ ВОВ =====
  near(
    -1534,
    -1771,
    (ctx) => {
      const { box, sign, solid, g, finish } = kit(ctx, -1534, -1771, -0.6)
      for (let j = 0; j < 5; j++) box(0xbcb7ae, 0, j * 0.18 - 0.1, 0, 29 - j, 0.28, 23 - j, 56)
      box(steel, 0, 1.3, 0, 10, 1.2, 9, 56)
      for (let j = 0; j < 4; j++) {
        let w = 4.8 - j * 0.74
        box(0xc5c1b5, (j - 1.5) * 1.57, 22.72 + j * 0.63, 0, 1.58, 43 + j * 1.28, w, 56)
        box(0x736d63, (j - 1.5) * 1.57 + 0.75, 22.7 + j * 0.63, w / 2, 0.055, 43 + j * 1.28, 0.06)
      }
      box(0x948978, 0, 7.5, 2.52, 6.6, 4, 0.65, 56)
      sign('МИНСК', 0, 8.35, 2.86, 5.63, 1.39, '#e7d3a8')
      sign('ГОРОД-ГЕРОЙ', 0, 6.98, 2.86, 6, 0.86, '#e7d3a8')
      box(0x923c32, 0, 41, 2.51, 2.38, 1.37, 0.19)
      sign('★', 0, 38.16, 2.73, 5.5, 5.7, '#ebbc52')
      for (let j = 0; j < 10; j++) box(0x98938b, 8 + j * 1.45, 3, 0, 1.43, 5.42, 1.9, 56)
      const bronze = { c: 0x544e42 }
      g.cyl(bronze, 12, 5, 1, 1.48, 0.65, 8)
      g.sph(bronze, 12, 9.52, 1, 0.61, [0.81, 1.25, 1])
      g.bar(bronze, [12, 8.2, 1], [9.2, 11, 1.35], 0.32)
      g.bar(bronze, [12.2, 8.2, 1], [14.5, 7.5, 1.6], 0.33)
      for (let i = 0; i < 13; i++)
        box(0x4a4941, 9.1 - i * 0.47, 10.05 + sin(i * 0.28) * 0.88, 1.1 + sin(i * 0.7) * 0.4, 0.53, 2.87, 0.42, 56, -0.1)
      solid(0, 0, 5)
      finish()
    },
    1500,
  )

  // Museum of the Great Patriotic War (gleaming steel ray facade + iconic glass dome right behind Stella!)
  near(
    -1540,
    -1854,
    (ctx) => {
      const { box, solid, g, finish } = kit(ctx, -1540, -1854, -0.6)
      const base = ctx.H(-1540, -1854)
      // 11 iconic angled stainless-steel victory rays
      for (let i = -5; i <= 5; i++) {
        box(0xd6dce2, i * 5.2, 11.5, 0, 3.2, 23, 18, 56)
        box(0x28435e, i * 5.2 + 2.6, 10.5, 8.6, 2.0, 20, 0.5, 168)
      }
      // Panoramic mirror-glass Victory Hall dome
      const dome = new T.Mesh(new T.SphereGeometry(15.5, 24, 14, 0, PI * 2, 0, PI * 0.52), ifcGlass)
      dome.position.set(-1540, base + 20.5, -1854)
      dome.layers.enable(1)
      ctx.group.add(dome)
      g.cyl({ c: silver }, 0, 42, 0, 0.2, 0.35, 14, 'y', 8)
      solid(0, 0, 24)
      finish()
    },
    1600,
  )

  // ===== 10. ПАРК ГОРЬКОГО И КОЛЕСО ОБОЗРЕНИЯ =====
  near(
    757,
    -752,
    (ctx) => {
      const { g, box, sign, solid, finish } = kit(ctx, 757, -752, -2.27)
      const stone = { c: 0xfff3d9 }
      for (const side of [-1, 1]) {
        for (let j = 0; j < 5; j++) {
          const x = side * (5.6 + j * 2.85)
          for (let z of [-1, 1]) {
            g.cyl(stone, x, 3.54, z, 0.51, 0.38, 6.7, 'y', 18)
            for (let y of [0.23, 0.68, 6.72, 7.08]) box(white, x, y, z, 1.15, 0.34, 1.15, 56)
          }
          solid(x, 0, 0.8)
        }
        box(white, side * 11.1, 7.46, 0, 13, 0.83, 3.6, 56)
        box(silver, side * 11.1, 8, 0, 13.43, 0.22, 4)
        for (let j = 0; j < 8; j++) {
          const t = (j * PI) / 4,
            x = side * 25.55 + 3 * cos(t),
            z = 3 * sin(t)
          g.cyl(stone, x, 3.5, z, 0.36, 0.33, 7)
        }
        g.cyl(stone, side * 25.55, 7.37, 0, 4.32, 4.25, 0.84)
        g.cyl({ c: 0x516063 }, side * 25.55, 8.21, 0, 4.32, 0.42, 1.01)
      }
      for (let i = 0; i < 25; i++) {
        const x = (i - 12) * 0.446,
          low = 4.46 + Math.sqrt(max(0, 25 - x * x))
        box(white, x, (low + 11.45) / 2, 0, 0.45, 11.45 - low, 3.65, 56)
      }
      g.tor(stone, 0, 4.46, 1.83, 5.06, 0.22, 0, 0, 0, PI)
      box(white, 0, 11.56, 0, 11.85, 0.47, 4.35, 56)
      box(white, 0, 9.98, 0, 11.33, 2.31, 3.98, 56)
      sign('ПАРК ГОРЬКОГО', 0, 10.15, 2.02, 10.5, 1.54, '#a73025')
      finish()
    },
    950,
  )

  near(
    841,
    -377,
    (ctx) => {
      const { g, box, finish, solid } = kit(ctx, 841, -377, 0.61)
      for (let z of [-1.25, 1.25]) {
        for (let r of [21.8, 23.1, 5.4]) g.tor({ c: white }, 0, 27, z, r, 0.16, 0, 0, 0, PI * 2, 72)
        for (let i = 0; i < 36; i++) {
          let t = (i * PI) / 18,
            x = cos(t) * 23,
            y = 27 + sin(t) * 23
          g.bar({ c: white }, [0, 27, z], [x, y, z], 0.072, 5)
          g.bar({ c: silver }, [cos(t + 0.175) * 21.8, 27 + sin(t + 0.175) * 21.8, z], [x, y, z], 0.11, 5)
          if (z < 0) {
            let c = [red, 0x2084b8, 0xffcb43, 0x258475][i % 4]
            box(c, x, y - 1.64, 0, 1.86, 0.85, 2.18)
            box(0x51697c, x, y - 0.71, 0, 1.65, 1.14, 1.94, 168)
            box(c, x, y - 0.14, 0, 1.94, 0.18, 2.25)
          }
        }
        for (const side of [-1, 1]) g.bar({ c: white }, [side * 11, 0, 3 * z], [0, 27, z], 0.62)
      }
      g.cyl({ c: red }, 0, 27, 0, 2.6, 2.6, 4.8, 'z')
      solid(0, 0, 9)
      finish()
    },
    1350,
  )
}
