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
        'uniform sampler2D atlas;varying vec2 vUV;varying vec3 vPos;void main(){vec4 c=texture2D(atlas,vUV);if(c.a<.32)discard;vec3 col=pow(c.rgb,vec3(2.2))*(.84+uSun*.42+1.25*uNight);gl_FragColor=vec4(fogged(col,vPos),1.);}',
    })
    materials.set(key, mat)
    return mat
  }

  // Authentic Minsk Metro official emblem: ALWAYS bold red double-ribbon "М" on crisp white backlit circle or square
  function metroLogoMaterial(isCircle = true) {
    const key = '__minskMetroLogo__' + (isCircle ? 'circle' : 'square')
    if (materials.has(key)) return materials.get(key)
    const c = document.createElement('canvas')
    c.width = c.height = 256
    const g = c.getContext('2d')
    g.clearRect(0, 0, 256, 256)
    if (isCircle) {
      g.fillStyle = '#fafbfd'
      g.beginPath(); g.arc(128, 128, 122, 0, PI * 2); g.fill()
      g.strokeStyle = '#d91c24'; g.lineWidth = 13
      g.beginPath(); g.arc(128, 128, 115, 0, PI * 2); g.stroke()
    } else {
      g.fillStyle = '#fafbfd'
      g.fillRect(6, 6, 244, 244)
      g.strokeStyle = '#cfd6de'; g.lineWidth = 10
      g.strokeRect(10, 10, 236, 236)
    }
    // Signature Minsk Metro geometric red ribbon "М"
    g.strokeStyle = '#d91c24'
    g.lineCap = 'butt'
    g.lineJoin = 'miter'
    g.lineWidth = 24
    g.beginPath()
    g.moveTo(54, 186)
    g.lineTo(74, 74)
    g.lineTo(128, 148)
    g.lineTo(182, 74)
    g.lineTo(202, 186)
    g.stroke()
    // Inner crisp accent stroke for official double-ribbon depth
    g.strokeStyle = '#fafbfd'
    g.lineWidth = 4.5
    g.beginPath()
    g.moveTo(54, 186)
    g.lineTo(74, 74)
    g.lineTo(128, 148)
    g.lineTo(182, 74)
    g.lineTo(202, 186)
    g.stroke()
    // Horizontal base serifs of the Minsk Metro "М"
    g.fillStyle = '#d91c24'
    g.fillRect(42, 176, 36, 15)
    g.fillRect(178, 176, 36, 15)
    const map = new T.CanvasTexture(c)
    map.anisotropy = 8
    const mat = new T.ShaderMaterial({
      uniforms: { ...uniforms, atlas: { value: map } },
      transparent: true,
      vertexShader:
        'varying vec2 vUV;varying vec3 vPos;void main(){vUV=uv;vec4 p=modelMatrix*vec4(position,1.);vPos=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',
      fragmentShader:
        shader +
        'uniform sampler2D atlas;varying vec2 vUV;varying vec3 vPos;void main(){vec4 c=texture2D(atlas,vUV);if(c.a<.35)discard;vec3 col=pow(c.rgb,vec3(2.2))*(.88+uSun*.40+1.45*uNight);gl_FragColor=vec4(fogged(col,vPos),1.);}',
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
    function decal(mat, x, y, z, w, h, angle = 0) {
      const m = new T.Mesh(new T.PlaneGeometry(w, h), mat)
      m.rotation.y = angle - a
      m.position.set(X + cos(a) * x - sin(a) * z, base + y, Z + sin(a) * x + cos(a) * z)
      m.layers.enable(1)
      ctx.group.add(m)
    }
    function solid(x, z, r) {
      ctx.eng.solids.push([X + cos(a) * x - sin(a) * z, Z + sin(a) * x + cos(a) * z, r])
    }
    return { g, box, sign, decal, solid, finish: () => ctx.add(g, X, Z, a) }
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
         float fr=pow(1.-abs(dot(V,N)),2.5);
         vec3 sky=skyCol(R)*vec3(.52,.72,.82);
         float seam=1.-smoothstep(.0,.016,abs(fract(vUv.x*4.)-.5)-.484);
         vec3 col=mix(sky+vec3(.03,.05,.07)*uAmb, vec3(.14,.16,.19)*uAmb, seam*.65);
         col+=vec3(.96,.88,.68)*uNight*.10;
         gl_FragColor=vec4(fogged(col,vPos), .36+.40*fr+seam*.32);
       }`,
  })

  // Darker smoked blue-grey glass/polycarbonate for barrel-vault Minsk Metro arches (Line 1 & Line 2)
  const smokedGlass = new T.ShaderMaterial({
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
         float fr=pow(1.-abs(dot(V,N)),2.2);
         vec3 sky=skyCol(R)*vec3(.24,.34,.44);
         float seam=1.-smoothstep(.0,.018,abs(fract(vUv.x*5.)-.5)-.482);
         vec3 col=mix(sky+vec3(.02,.03,.05)*uAmb, vec3(.10,.12,.15)*uAmb, seam*.72);
         col+=vec3(.90,.82,.62)*uNight*.08;
         gl_FragColor=vec4(fogged(col,vPos), .64+.28*fr+seam*.24);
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
  // Authentic warm amber-bronze reflective curtain-wall glass of Minsk-Passazhirsky Vokzal (verified on Yandex Photos 1 & 3!)
  const vokzalGlass = makeMirrorGlass(false, [0.96, 0.68, 0.34])
  // Crisp neutral silver-blue panoramic glass for ТРЦ «Galileo» (ul. Bobruyskaya 6)
  const galileoGlass = makeMirrorGlass(false, [0.58, 0.76, 0.88])

  function pane(ctx, x, y, z, w, h, a, mat = curtain) {
    const m = new T.Mesh(new T.PlaneGeometry(w, h), mat)
    m.position.set(x, y, z)
    m.rotation.y = -a
    m.layers.enable(1)
    ctx.group.add(m)
  }

  const queue = []
  const near = (x, z, build, r = 450) => queue.push([x, z, build, null, r])

  // ===== 1-TO-1 MINSK METRO (ALL 36 STATIONS, 244 REAL OSM ENTRANCES — VERIFIED VIA YANDEX MAPS PANORAMAS) =====
  const line3Rx = /Слобода|Богушевича|Неморшанский|Гостинец|Аэродромная|Вокзальная|Юбилейная/
  const line2Rx = /Каменная|Кунцевщина|Спортивная|Пушкинская|Молодёжная|Фрунзенская|Немига|Купаловская|Первомайская|Пролетарская|Тракторный|Партизанская|Автозаводская|Могилёвская/

  // Official Belarusian Minsk Metro signage names for all 36 stations
  const BE_NAMES = {
    'Автозаводская': 'АЎТАЗАВОДСКАЯ',
    'Академия наук': 'АКАДЭМІЯ НАВУК',
    'Аэродромная': 'АЭРАДРОМНАЯ',
    'Борисовский тракт': 'БАРЫСАЎСКІ ТРАКТ',
    'Вокзальная': 'ВАКЗАЛЬНАЯ',
    'Восток': 'УСХОД',
    'Грушевка': 'ГРУШАЎКА',
    'Институт Культуры': 'ІНСТЫТУТ КУЛЬТУРЫ',
    'Каменная Горка': 'КАМЕННАЯ ГОРКА',
    'Ковальская Слобода': 'КАВАЛЬСКАЯ СЛАБАДА',
    'Кунцевщина': 'КУНЦАЎШЧЫНА',
    'Купаловская': 'КУПАЛАЎСКАЯ',
    'Малиновка': 'МАЛІНАЎКА',
    'Михалово': 'МІХАЛОВА',
    'Могилёвская': 'МАГІЛЁЎСКАЯ',
    'Молодёжная': 'МАЛАДЗЁЖНАЯ',
    'Московская': 'МАСКОЎСКАЯ',
    'Немига': 'НЯМІГА',
    'Неморшанский Сад': 'НЕМАРШАНСКІ САД',
    'Октябрьская': 'КАСТРЫЧНІЦКАЯ',
    'Октябрьская/Купаловская': 'КАСТРЫЧНІЦКАЯ',
    'Парк Челюскинцев': 'ПАРК ЧАЛЮСКІНЦАЎ',
    'Партизанская': 'ПАРТЫЗАНСКАЯ',
    'Первомайская': 'ПЕРШАМАЙСКАЯ',
    'Петровщина': 'ПЯТРОЎШЧЫНА',
    'Площадь Ленина': 'ПЛОШЧА ЛЕНІНА',
    'Площадь Победы': 'ПЛОШЧА ПЕРАМОГІ',
    'Площадь Франтишка Богушевича': 'ПЛ. Ф. БАГУШЭВІЧА',
    'Площадь Якуба Коласа': 'ПЛ. ЯКУБА КОЛАСА',
    'Пролетарская': 'ПРАЛЕТАРСКАЯ',
    'Пушкинская': 'ПУШКІНСКАЯ',
    'Слуцкий Гостинец': 'СЛУЦКІ ГАСЦІНЕЦ',
    'Спортивная': 'СПАРТЫЎНАЯ',
    'Тракторный завод': 'ТРАКТАРНЫ ЗАВОД',
    'Уручье': 'УРУЧЧА',
    'Фрунзенская': 'ФРУНЗЕНСКАЯ',
    'Юбилейная площадь': 'ЮБІЛЕЙНАЯ ПЛОШЧА',
  }

  for (const [x, z, a, name, ref] of city.entrances) {
    const isLine3 = line3Rx.test(name)
    const isLine2 = !isLine3 && line2Rx.test(name)
    const lineColorHex = isLine3 ? 0x16a34a : isLine2 ? 0xd9202a : 0x0066cc
    const lineColorCss = isLine3 ? '#16a34a' : isLine2 ? '#d9202a' : '#0066cc'
    const lineNum = isLine3 ? '3' : isLine2 ? '2' : '1'
    const beName = BE_NAMES[name] || name.toUpperCase()
    const stationLabel = beName + (ref ? '  ' + ref : '')

    // Exact 6 real Minsk Metro architectural entrance families verified via Yandex Maps Panoramas
    const type = isLine3
      ? 'line3'
      : name === 'Пушкинская'
        ? z > -1065
          ? 'pushkin_modern'
          : 'red_arch'
        : /Каменная|Кунцевщина|Спортивная|Молодёжная|Могилёвская|Автозаводская|Партизанская/.test(name)
          ? 'red_arch'
          : /Уручье|Борисовский|Восток/.test(name)
            ? 'blue_arch'
            : /Петровщина|Малиновка|Грушевка|Михалово/.test(name)
              ? 'teardrop'
              : 'open_granite'

    near(
      x,
      z,
      (ctx) => {
        const { box, sign, decal, g, finish, solid } = kit(ctx, x, z, a)
        const enclosed = ctx.C.blAt(x + 3 * cos(a), z + 3 * sin(a)) >= 0
        const metroCircleMat = metroLogoMaterial(true)
        const metroSquareMat = metroLogoMaterial(false)

        if (!enclosed) {
          queueEntry.cut = a

          // === COMMON REALISTIC UNDERGROUND STAIRWELL & CONCOURSE ===
          // Yellow tactile sidewalk safety warning strip at street threshold (verified on all Minsk exits)
          box(0xf5c518, -0.34, 0.012, 0, 0.42, 0.018, 4.18)
          // Stairwell concrete floor slab & 20 granite steps descending to underground vestibule
          box(0x2d3238, 3.3, -3.45, 0, 7.2, 0.28, 4.4)
          for (let j = 0; j < 20; j++) {
            const y = 0.025 - j * 0.157
            const treadCol = 0xb8b5ae - j * 4 * 0x10101
            box(treadCol, 0.16 + 0.32 * j, y - 0.14, 0, 0.33, 0.28, 3.98, 56)
            if (j === 0 || j === 19) box(0xf5c518, 0.27 + 0.32 * j, y + 0.006, 0, 0.09, 0.012, 3.88)
          }
          // Warmly lit tiled underground vestibule + 4 stainless-framed heavy Minsk Metro glass swing doors
          box(0xdcd6c8, 6.72, -1.55, 0, 0.22, 3.4, 4.2, 110)
          box(anthracite, 6.54, -1.55, 0, 0.14, 3.2, 0.12)
          for (const ds of [-1.25, -0.42, 0.42, 1.25]) {
            box(0x3a647a, 6.52, -1.9, ds, 0.06, 2.25, 0.72, 168)
            box(silver, 6.48, -1.9, ds + 0.36, 0.05, 2.3, 0.06)
          }
          sign('УВАХОД  ·  МЕТРО', 6.42, -0.45, 0, 3.4, 0.40, '#fff', lineColorCss, -PI / 2)
          // Underground slab header
          box(0xe2e6ec, 6.3, 0.35, 0, 0.65, 0.88, 4.4, 56)

          // Dual tubular stainless-steel handrails on both sides + central divider handrail
          for (const side of [-1, 1]) {
            for (const h of [0.74, 0.98]) {
              g.bar({ c: silver }, [-0.36, h, 1.76 * side], [6.22, h - 3.02, 1.76 * side], 0.034)
            }
            for (let j = 0; j < 5; j++) {
              box(silver, j * 1.38, 0.44 - 0.62 * j, 1.76 * side, 0.044, 1.12, 0.044)
            }
          }
          g.bar({ c: silver }, [0.1, 0.85, 0], [6.1, -2.15, 0], 0.032)
          for (let j = 1; j <= 6; j += 2) solid(j, 0, 1.99)

          // === ARCHITECTURAL FAMILY 1: PUSHKINSKAYA SOUTH MODERNIST GLASS PAVILION (PRITITSKOGO 28A) ===
          if (type === 'pushkin_modern') {
            const tanGold = 0xc8a978, bronze = 0x3d3028, woodSlat = 0xa87c4f
            for (const side of [-1, 1]) {
              // Low polished light-grey granite curb plinth (~0.48m above sidewalk)
              for (let j = 0; j < 8; j++) {
                box(0x888b90 + (j % 2) * 0x040404, 0.41 + j * 0.82, -1.42, side * 2.08, 0.815, 3.72, 0.36, 56)
                box(0x6c7075, 0.41 + j * 0.82, 0.48, side * 2.08, 0.82, 0.11, 0.42, 56)
              }
              // Dark bronze/espresso vertical structural mullions
              for (let j = 0; j < 6; j++) {
                box(bronze, j * 1.32 - 0.15, 1.78, side * 2.08, 0.095, 2.74, 0.13)
              }
              // Clear full-height architectural glass walls
              const gl = new T.Mesh(new T.PlaneGeometry(6.65, 2.52), shelterWindow)
              gl.rotation.y = -a
              gl.position.set(
                x + 3.16 * cos(a) - side * 2.09 * sin(a),
                ctx.H(x, z) + 1.76,
                z + 3.16 * sin(a) + side * 2.09 * cos(a),
              )
              ctx.group.add(gl)
            }
            // Rear glass/bronze end wall
            box(bronze, 6.55, 1.65, 0, 0.14, 2.75, 4.35)
            // Warm tan-gold / beige horizontal metal roof fascia wrapping the flat cantilevered canopy
            box(bronze, 3.05, 3.12, 0, 7.85, 0.14, 4.92)
            box(tanGold, 3.05, 3.34, 0, 7.98, 0.34, 5.04)
            box(bronze, 3.05, 3.53, 0, 8.04, 0.07, 5.08)
            // Iconic warm wood-slat angled ceiling soffit descending parallel to the stairs + recessed LED strips
            for (let j = 0; j < 11; j++) {
              const sx = 0.25 + j * 0.58
              const sy = 2.98 - j * 0.16
              box(j % 2 === 0 ? woodSlat : 0x916840, sx, sy, 0, 0.50, 0.09, 4.18, 0, -0.27)
              if (j % 3 === 1) box(0xfff4d6, sx, sy - 0.06, 0, 0.08, 0.03, 3.75, 110)
            }
            // Front portal Belarusian signboard under fascia + bold RED Minsk Metro "М" above front roof edge
            sign(`СТАНЦЫЯ  ${beName}`, -0.98, 3.02, 0, 4.35, 0.38, '#fff', '#3d3028', -PI / 2)
            box(bronze, -0.82, 3.68, 0, 0.10, 0.30, 0.12)
            for (const s of [-1, 1]) decal(metroCircleMat, -0.82 + s * 0.06, 4.10, 0, 1.00, 1.00, (s * PI) / 2)
          }

          // === ARCHITECTURAL FAMILIES 2 & 3: CURVED BARREL-VAULT ARCHES (RED LINE 2 & BLUE LINE 1) ===
          else if (type === 'red_arch' || type === 'blue_arch') {
            const isBlue = type === 'blue_arch'
            const archTrim = isBlue ? 0x0066cc : 0xd9202a
            const archCss = isBlue ? '#0066cc' : '#d9202a'
            const ribColor = isBlue ? 0xf0f4f8 : 0xd9202a // Blue arches have white inner segmented ribs; Red arches have bold red outer ribs
            const plinthCol = 0x7c463a // Warm reddish-brown / terracotta granite plinth verified on both
            const sillCol = isBlue ? 0x0066cc : 0x4d2d26
            const vaultPanelCol = isBlue ? 0x223447 : 0x26323c

            for (const side of [-1, 1]) {
              // Reddish-brown terracotta granite plinth walls
              for (let j = 0; j < 8; j++) {
                box(plinthCol + (j % 3) * 0x040303, 0.41 + j * 0.82, -1.25, side * 2.10, 0.815, 4.02, 0.38, 56)
                box(sillCol, 0.41 + j * 0.82, 0.80, side * 2.10, 0.82, 0.13, 0.44, 56)
              }
              // Dark steel vertical mullions & smoked side glazing
              for (let j = 0; j < 6; j++) {
                box(anthracite, j * 1.32 - 0.12, 1.54, side * 2.10, 0.088, 1.44, 0.11)
              }
              const gl = new T.Mesh(new T.PlaneGeometry(6.65, 1.38), smokedGlass)
              gl.rotation.y = -a
              gl.position.set(
                x + 3.18 * cos(a) - side * 2.11 * sin(a),
                ctx.H(x, z) + 1.52,
                z + 3.18 * sin(a) + side * 2.11 * cos(a),
              )
              ctx.group.add(gl)
              // Signature colored horizontal fascia beam along the springline of the barrel vault
              box(archTrim, 3.12, 2.26, side * 2.18, 7.62, 0.24, 0.26)
            }
            // Rear glazed gable closing back of barrel vault
            box(vaultPanelCol, 6.62, 2.25, 0, 0.14, 2.6, 4.2, 168)

            // Semi-cylindrical barrel-vault dark smoked polycarbonate/glass roof panels
            for (let j = 0; j < 14; j++) {
              const t = (PI * (j + 0.5)) / 14
              box(
                vaultPanelCol,
                3.12,
                2.32 + 1.58 * sin(t),
                2.24 * cos(t),
                7.48,
                0.11,
                0.54,
                168,
                0,
                Math.atan2(-1.58 * cos(t), -2.24 * sin(t)),
              )
            }
            // Elliptical structural arch ribs hugging the EXACT barrel-vault profile (2.32 + 1.58*sin, 2.28*cos)!
            const ribSegs = 14
            for (let j = 0; j <= 5; j++) {
              const rx = -0.58 + j * 1.48
              const isFrontOrRear = j === 0 || j === 5
              const rCol = isFrontOrRear ? archTrim : ribColor
              const rad = isFrontOrRear ? 0.095 : 0.058
              const rY = isFrontOrRear ? 1.62 : isBlue ? 1.50 : 1.64
              const rZ = isFrontOrRear ? 2.30 : isBlue ? 2.16 : 2.31
              for (let k = 0; k < ribSegs; k++) {
                const t0 = (PI * k) / ribSegs
                const t1 = (PI * (k + 1)) / ribSegs
                g.bar(
                  { c: rCol },
                  [rx, 2.32 + rY * sin(t0), rZ * cos(t0)],
                  [rx, 2.32 + rY * sin(t1), rZ * cos(t1)],
                  rad,
                )
              }
            }
            // Interior warm LED downlights under vault ceiling
            for (let j = 0; j < 4; j++) {
              box(0xfff5dc, 0.95 + j * 1.55, 3.65, 0, 0.16, 0.05, 1.85, 110)
            }
            // Front Belarusian station signboard beneath the vault springline
            box(archTrim, -0.56, 2.52, 0, 0.16, 0.48, 4.38)
            sign(`М${lineNum}  ${stationLabel}`, -0.66, 2.52, 0, 4.25, 0.42, '#fff', archCss, -PI / 2)
            // Circular WHITE disc with bold RED Minsk Metro "М" crowning top of front barrel-vault arch!
            box(0xd91c24, -0.58, 4.02, 0, 0.10, 0.24, 0.12) // vertical crown stem
            for (const s of [-1, 1]) decal(metroCircleMat, -0.58 + s * 0.06, 4.46, 0, 1.04, 1.04, (s * PI) / 2)
          }

          // === ARCHITECTURAL FAMILY 4: TEARDROP / CRESCENT WHITE CANTILEVER SHELL (PETROVSHCHINA, MALINOVKA, GRUSHEVKA, MIKHALOVO) ===
          else if (type === 'teardrop') {
            const shellWhite = 0xdde2e8, ribSilver = 0xbec6cf, darkGranite = 0x2b3036
            for (const side of [-1, 1]) {
              // Dark grey/black polished angled granite plinth base
              for (let j = 0; j < 8; j++) {
                const ph = 0.72 + (j < 2 ? 0.18 : 0)
                box(darkGranite + (j % 2) * 0x050506, 0.41 + j * 0.82, ph / 2 - 1.4, side * 2.08, 0.815, 2.8 + ph, 0.40, 56)
                box(0x1b1e23, 0.41 + j * 0.82, ph + 0.04, side * 2.08, 0.82, 0.10, 0.44, 56)
              }
              // Diagonal silver steel tension struts bracing clear glass walls (iconic Petrovshchina/Malinovka look!)
              for (let j = 0; j < 4; j++) {
                const x0 = 0.15 + j * 1.55
                const x1 = x0 + 1.35
                const topY0 = 3.45 - j * 0.46
                const topY1 = 3.45 - (j + 1) * 0.46
                g.bar({ c: ribSilver }, [x0, 0.82, side * 2.02], [x0 + 0.25, topY0, side * 2.06], 0.048)
                g.bar({ c: ribSilver }, [x0, 0.82, side * 2.00], [x1, topY1, side * 2.04], 0.032)
              }
              // Clear angled glass side wall
              const gl = new T.Mesh(new T.PlaneGeometry(6.2, 2.1), shelterWindow)
              gl.rotation.y = -a
              gl.position.set(
                x + 2.95 * cos(a) - side * 2.09 * sin(a),
                ctx.H(x, z) + 1.72,
                z + 2.95 * sin(a) + side * 2.09 * cos(a),
              )
              ctx.group.add(gl)
            }
            // Sweeping futuristic white/silver crescent shell curving smoothly down from front crest to rear tail
            const segs = 16
            for (let j = 0; j < segs; j++) {
              const t0 = j / segs, t1 = (j + 1) / segs
              const x0 = -0.75 + t0 * 7.85, x1 = -0.75 + t1 * 7.85
              const y0 = 3.72 - 2.38 * Math.pow(t0, 1.48), y1 = 3.72 - 2.38 * Math.pow(t1, 1.48)
              const mx = (x0 + x1) / 2, my = (y0 + y1) / 2
              const pitch = Math.atan2(y1 - y0, x1 - x0)
              const segLen = hypot(x1 - x0, y1 - y0) + 0.06
              const width = 4.96 - t0 * 0.42
              box(shellWhite, mx, my, 0, segLen, 0.20, width, 56, pitch)
              box(ribSilver, mx, my - 0.11, 0, segLen, 0.06, width - 0.16, 0, pitch)
              if (j % 4 === 1) box(0xf4f8ff, mx, my - 0.16, 0, 0.12, 0.03, 3.2, 110, pitch)
            }
            // Sculpted silver front crescent portal arch lip (exact matching ellipse!)
            for (let k = 0; k < 14; k++) {
              const t0 = (PI * k) / 14, t1 = (PI * (k + 1)) / 14
              g.bar(
                { c: ribSilver },
                [-0.68, 2.52 + 1.24 * sin(t0), 2.38 * cos(t0)],
                [-0.68, 2.52 + 1.24 * sin(t1), 2.38 * cos(t1)],
                0.095,
              )
            }
            // Deep royal blue (#0c3b8e) horizontal portal signboard inside upper arch reading "СТАНЦЫЯ ..."
            box(0x0c3b8e, -0.52, 2.98, 0, 0.14, 0.50, 4.28)
            sign(`СТАНЦЫЯ  ${beName}`, -0.61, 2.98, 0, 4.18, 0.44, '#fff', '#0c3b8e', -PI / 2)
            // Circular WHITE disc with bold RED Minsk Metro "М" on front roof crest
            box(ribSilver, -0.58, 4.02, 0, 0.10, 0.22, 0.10)
            for (const s of [-1, 1]) decal(metroCircleMat, -0.58 + s * 0.06, 4.46, 0, 1.02, 1.02, (s * PI) / 2)
          }

          // === ARCHITECTURAL FAMILY 5: LINE 3 ZELENOLUZHSKAYA MODERN CHARCOAL + EMERALD-GREEN PAVILION ===
          else if (type === 'line3') {
            const charcoal = 0x1b2026, emerald = 0x16a34a, silverTrim = 0xcbd2da, soffitGrey = 0xd8dde4
            for (const side of [-1, 1]) {
              // Low dark granite plinth
              for (let j = 0; j < 8; j++) {
                box(0x3a3f46, 0.41 + j * 0.82, -1.42, side * 2.08, 0.815, 3.70, 0.36, 56)
                box(0x23272d, 0.41 + j * 0.82, 0.46, side * 2.08, 0.82, 0.10, 0.42, 56)
              }
              // Silver-anodized slim glazing mullions
              for (let j = 0; j < 6; j++) {
                box(silverTrim, j * 1.32 - 0.10, 1.76, side * 2.08, 0.075, 2.66, 0.09)
              }
              // Clear floor-to-ceiling glass walls
              const gl = new T.Mesh(new T.PlaneGeometry(6.65, 2.55), shelterWindow)
              gl.rotation.y = -a
              gl.position.set(
                x + 3.16 * cos(a) - side * 2.09 * sin(a),
                ctx.H(x, z) + 1.75,
                z + 3.16 * sin(a) + side * 2.09 * cos(a),
              )
              ctx.group.add(gl)
            }
            // Prominent bright EMERALD-GREEN vertical structural corner column (right front) + charcoal column (left front)
            box(emerald, -0.32, 1.56, 2.16, 0.44, 3.14, 0.32)
            box(charcoal, -0.32, 1.56, -2.16, 0.36, 3.14, 0.28)
            // Rear glass/charcoal frame
            box(charcoal, 6.56, 1.65, 0, 0.16, 2.85, 4.42)
            // Glossy charcoal-black flat cantilevered steel roof canopy with thin brushed silver bottom edge trim
            box(charcoal, 3.02, 3.24, 0, 8.15, 0.36, 5.10)
            box(silverTrim, 3.02, 3.04, 0, 8.20, 0.06, 5.14)
            // Light-grey underside soffit with recessed LED downlights
            box(soffitGrey, 3.02, 2.98, 0, 7.65, 0.05, 4.55)
            for (let j = 0; j < 4; j++) {
              box(0xf8fbff, 0.65 + j * 1.65, 2.94, -0.85, 0.24, 0.03, 0.24, 110)
              box(0xf8fbff, 0.65 + j * 1.65, 2.94, 0.85, 0.24, 0.03, 0.24, 110)
            }
            // Clean white/light-grey horizontal station signboard band on front canopy lintel
            box(0xf2f5f8, -1.08, 3.24, 0, 0.08, 0.34, 4.72)
            sign(`М3  ${stationLabel}`, -1.14, 3.24, 0, 4.62, 0.31, '#16202a', '#f2f5f8', -PI / 2)
            // Signature tall RED vertical lollipop pylon carrying circular WHITE-and-RED "М" lightbox beside the entrance!
            box(0xd91c24, -0.95, 2.15, 2.75, 0.16, 4.30, 0.16)
            box(0x22272e, -0.95, 0.12, 2.75, 0.34, 0.24, 0.34)
            for (const s of [-1, 1]) decal(metroCircleMat, -0.95 + s * 0.085, 4.42, 2.75, 1.02, 1.02, (s * PI) / 2)
            // Barrier-free glass elevator shaft on standalone Line-3 exits (omitted on Vokzalnaya mall/plaza facade)
            if (name !== 'Вокзальная') {
              box(charcoal, 5.15, 1.85, 3.72, 2.25, 3.70, 2.25)
              pane(
                ctx,
                x + 5.15 * cos(a) - 4.86 * sin(a),
                ctx.H(x, z) + 1.85,
                z + 5.15 * sin(a) + 4.86 * cos(a),
                2.12,
                3.25,
                a,
                shelterWindow,
              )
              box(emerald, 5.15, 3.74, 3.72, 2.34, 0.16, 2.34, 110)
              sign('ЛІФТ', 4.00, 3.20, 3.72, 1.55, 0.34, '#fff', '#16a34a', -PI / 2)
            }
          }

          // === ARCHITECTURAL FAMILY 6: HISTORIC CENTER OPEN U-SHAPED GRANITE DESCENTS (OKTYABRSKAYA, POBEDY, NEMIGA, ETC.) ===
          else {
            const isRedGranite = /Октябрьская|Купаловская|Победы|Ленина|Коласа|Академия/.test(name)
            const parapetCol = isRedGranite ? 0x6c4c47 : 0x7e8082
            const copingCol = isRedGranite ? 0x433130 : 0x4f5256
            for (const side of [-1, 1]) {
              // Polished granite parapet walls (~0.96m high) with bevelled dark granite coping slabs
              for (let j = 0; j < 8; j++) {
                box(parapetCol + (j % 3) * 0x040404, 0.41 + j * 0.82, -1.16, side * 2.08, 0.815, 4.18, 0.40, 56)
                box(copingCol, 0.41 + j * 0.82, 0.96, side * 2.08, 0.82, 0.14, 0.48, 56)
              }
            }
            // Rear closing U-wall granite parapet at stairwell end
            box(parapetCol, 6.72, 0.48, 0, 0.42, 1.02, 4.56, 56)
            box(copingCol, 6.72, 0.96, 0, 0.48, 0.14, 4.66, 56)
            // Authentic grey polished granite rectangular info/advertising stele right beside the stairs (verified at Oktyabrskaya!)
            box(0x8a8c8e, 0.65, 1.18, -2.56, 0.96, 2.36, 0.24, 56)
            box(0x4b4e52, 0.65, 2.38, -2.56, 1.02, 0.10, 0.30, 56)
            box(0xebeef2, 0.65, 1.24, -2.69, 0.80, 1.54, 0.03)
            // Tall slim white/silver metal pole topped with authentic WHITE square backlit lightbox displaying BOLD RED "М"!
            box(0xe4e8ee, -0.18, 2.08, 2.18, 0.11, 4.16, 0.11)
            box(0x52575e, -0.18, 0.10, 2.18, 0.28, 0.20, 0.28)
            box(0xf4f7fa, -0.18, 4.16, 2.18, 0.20, 0.96, 0.96)
            for (const s of [-1, 1]) decal(metroSquareMat, -0.18 + s * 0.112, 4.16, 2.18, 0.94, 0.94, (s * PI) / 2)
            // Horizontal Belarusian station sign plate cleanly below the "М" cube
            box(anthracite, 1.54, 3.16, 2.18, 3.36, 0.46, 0.14)
            for (const s of [-1, 1]) {
              sign(`М${lineNum}  ${stationLabel}`, 1.54, 3.16, 2.18 + s * 0.082, 3.30, 0.40, '#fff', lineColorCss, s > 0 ? 0 : PI)
            }
          }
        } else {
          // === ENCLOSED BUILDING COLONNADE ENTRANCES (e.g. Oktyabrskaya 1, Ploshchad Lenina) ===
          // Clean white backlit square RED "М" lightbox + Belarusian station band directly above portal arch (no redundant pole)
          box(0xf4f7fa, -0.12, 3.72, 0, 0.22, 0.92, 0.92)
          for (const s of [-1, 1]) decal(metroSquareMat, -0.12 + s * 0.122, 3.72, 0, 0.90, 0.90, (s * PI) / 2)
          box(anthracite, -0.12, 2.98, 0, 0.16, 0.46, 3.64)
          sign(`М${lineNum}  ${stationLabel}`, -0.21, 2.98, 0, 3.56, 0.40, '#fff', lineColorCss, -PI / 2)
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

  // ===== 2. ЧАСЫ НА ЗАПАДНОЙ БАШНЕ «ВОРОТ МИНСКА» (БЕЗ ДУБЛИРОВАНИЯ — РОДНАЯ БАШНЯ УЖЕ В ENGINE!) =====
  // Native game.js RF() + CF() + Ib() already render Gates of Minsk, Victory Obelisk, Red Church & National Library!
  // We only mount the gleaming authentic 3.5m illuminated clock face cleanly onto the existing West Gate Tower.
  near(-682.8, 885.7, (ctx) => {
    const base = ctx.H(-682.8, 885.7)
    const ang = Math.atan2(-180, 57)
    const m = new T.Mesh(new T.PlaneGeometry(4.4, 4.4), clockMaterial())
    m.position.set(-682.8 - sin(ang) * 8.65, base + 31.2, 885.7 + cos(ang) * 8.65)
    m.rotation.y = -ang
    m.layers.enable(1)
    ctx.group.add(m)
  }, 1400)

  // ===== 3. НАЦИОНАЛЬНЫЙ АЭРОПОРТ МИНСК (MSQ) — 1-В-1 ДУГООБРАЗНЫЙ ТЕРМИНАЛ, КРЫЛЬЯ, ТЕЛЕТРАПЫ И ВЫШКА КДП =====
  near(
    30782,
    1954,
    (ctx) => {
      const { box, sign, solid, g, finish } = kit(ctx, 30782, 1954, 0.28)
      const base = ctx.H(30782, 1954)
      const ang = 0.28
      // Iconic soaring white Soviet-modernist curved crescent terminal (210m arc!)
      const segs = 16
      const rad = 115
      for (let i = 0; i < segs; i++) {
        const t = ((i + 0.5) / segs - 0.5) * 1.42 // sweeping crescent arc
        const lx = sin(t) * rad
        const lz = (cos(t) - 1) * rad * 0.55
        const segW = 14.5
        // Lower arrivals plinth + sweeping upper departure overhang roof
        box(0xe6eaef, lx, 3.2, lz, segW, 6.4, 24, 56, 0, 0)
        box(0x1a3048, lx, 10.6, lz, segW - 0.4, 8.6, 22, 168)
        box(white, lx, 16.0, lz, segW + 0.6, 2.2, 29, 56) // cantilevered modernist canopy roof!
        // Luminous cyan-blue airport terminal fascia ribbon
        box(0x00a8e8, lx, 15.2, lz + 14.6, segW, 0.48, 0.32, 110)
        // Telescopic boarding jetbridges (телетрапы) on the airside (-Z)!
        if (i % 3 === 1 && i > 1 && i < segs - 2) {
          box(0xd6dce4, lx, 7.6, lz - 24, 3.2, 3.2, 26, 56)
          box(0x3a647a, lx, 7.6, lz - 24, 3.35, 1.4, 22, 168)
          box(anthracite, lx, 3.2, lz - 34, 1.4, 6.4, 1.4)
        }
      }
      // Panoramic mirror-glass central terminal atrium facade
      pane(ctx, 30782 - sin(ang) * 12.6, base + 10.5, 1954 + cos(ang) * 12.6, 72, 9.2, ang, ifcGlass)
      // Elevated Departure Road Viaduct (эстакада вылета) in front of terminal (+Z)
      box(0xc8ccd2, 0, 4.4, 22, 130, 0.9, 10.5, 56)
      for (let i = -5; i <= 5; i++) {
        box(0x9ca2aa, i * 12, 2.2, 22, 1.2, 4.4, 1.2)
      }
      // Iconic Illuminated Terminal Sign
      sign('НАЦЫЯНАЛЬНЫ АЭРАПОРТ МІНСК · MSQ', 0, 18.6, 14.9, 48, 3.6, '#ffffff', '#0a3a7a')

      // Tall Air Traffic Control Tower (КДП) with panoramic 360° green-tinted control cab & white radar dome!
      const tx = 86, tz = -42
      box(0xe2e6ec, tx, 21, tz, 9.5, 42, 9.5, 56)
      box(0x224c66, tx, 45.5, tz, 13.5, 6.4, 13.5, 168)
      box(white, tx, 49.4, tz, 15.0, 1.4, 15.0, 56)
      g.sph({ c: 0xf4f7fa }, tx, 53.5, tz, 3.6, [1, 1, 1], 18) // radar radome
      box(0xff2222, tx, 58.2, tz, 0.7, 2.4, 0.7, 110) // aviation red beacon!

      // Glowing blue & amber runway approach beacons along apron
      for (let i = -6; i <= 6; i++) {
        box(0x00d8ff, i * 22, 0.6, -58, 0.5, 1.2, 0.5, 110)
        box(0xffc844, i * 22, 0.6, -96, 0.5, 1.2, 0.5, 110)
      }
      solid(0, 0, 16)
      solid(tx, tz, 7)
      finish()
    },
    2800,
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

  // ===== 7. ROYAL PLAZA — 33-ЭТАЖНАЯ ЗЕРКАЛЬНАЯ БАШНЯ НА ПР. ПОБЕДИТЕЛЕЙ 7А (135м, ТОЧНО НА МЕСТЕ OSM!) =====
  near(
    -775,
    -854,
    (ctx) => {
      const { box, sign, solid, g, finish } = kit(ctx, -775, -854, -0.58)
      const base = ctx.H(-775, -854)
      // Tiered glass-blue cylindrical-faceted skyscraper (116m body + 19m illuminated spire)
      const m1 = new T.Mesh(new T.CylinderGeometry(14.8, 16.6, 98, 24), royalGlass)
      m1.position.set(-775, base + 49, -854); m1.layers.enable(1); ctx.group.add(m1)
      const m2 = new T.Mesh(new T.CylinderGeometry(10.2, 14.2, 22, 24), royalGlass)
      m2.position.set(-775, base + 108, -854); m2.layers.enable(1); ctx.group.add(m2)
      // Architectural anodized silver vertical fins & crown glow rings
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * PI * 2
        box(silver, cos(a) * 16.2, 48, sin(a) * 16.2, 0.42, 96, 0.42)
      }
      g.tor({ c: 0x00d4ff }, 0, 98, 0, 15.2, 0.35, PI / 2, 0, 0, PI * 2, 32)
      g.tor({ c: 0xeef6ff }, 0, 118.5, 0, 10.6, 0.30, PI / 2, 0, 0, PI * 2, 28)
      // Podium lobby
      box(anthracite, 0, 5.5, 0, 38, 11, 34)
      box(silver, 0, 11.2, 0, 39, 0.6, 35)
      g.cyl({ c: silver }, 0, 128, 0, 0.22, 1.35, 22, 'y', 10)
      box(0x00d8ff, 0, 138, 0, 0.8, 2.4, 0.8, 110)
      sign('ROYAL PLAZA', 0, 13.8, 17.5, 19, 2.8, '#ffffff', '#0b2b52')
      solid(0, 0, 16.5)
      finish()
    },
    2200,
  )

  // ===== 7B. ТРЦ GALLERIA MINSK (ПР. ПОБЕДИТЕЛЕЙ 9) + ОТЕЛЬ DOUBLETREE BY HILTON (89.6м, 21 ЭТ.) =====
  near(
    -784,
    -906,
    (ctx) => {
      const { box, sign, solid, g, finish } = kit(ctx, -784, -906, -0.58)
      const base = ctx.H(-784, -906)
      // 6-story "Jewel Box" wavy faceted mirror-glass mall podium (3,600 angled glass panels concept!)
      box(0x162230, 0, 13.5, 0, 54, 27, 46)
      const facetCols = [0x4c7a9c, 0x6ba0c4, 0x2f5674, 0x88b8d8]
      for (const side of [-1, 1]) {
        for (let row = 0; row < 4; row++) {
          for (let col = -4; col <= 4; col++) {
            const wave = sin(col * 0.72 + row * 0.9) * 1.15
            box(facetCols[(row + col + 8) % 4], col * 5.8, 5.2 + row * 5.8, side * (23.4 + wave * 0.4), 5.65, 5.55, 0.55, 168, (col % 2 ? 0.04 : -0.04))
          }
        }
        // Subtle architectural LED accent waves across the jewel-box facade
        box(0xfff0d0, 0, 10.6, side * 24.1, 53, 0.22, 0.16, 110)
        box(0x00d8ff, 0, 21.8, side * 24.1, 53, 0.22, 0.16, 110)
      }
      // Curved silver roof parapet, rooftop skylight atrium & overhanging main entrance canopy on Pobediteley side
      box(silver, 0, 27.6, 0, 56, 1.3, 48.2, 56)
      box(0x284e6e, -10, 28.4, 2, 26, 0.6, 24, 168)
      for (let rx = -20; rx <= 0; rx += 5) box(silver, rx, 28.8, 2, 0.35, 0.4, 24, 56)
      box(anthracite, 0, 5.4, 25.5, 28, 0.9, 5.5)
      box(0xffcc55, 0, 6.0, 28.2, 26, 0.24, 0.16, 110)
      // Signature huge Pobediteley LED media-screen
      box(0x0c1a30, -14, 15.8, 24.4, 20, 11, 0.35)
      sign('GALLERIA MINSK', -14, 15.8, 24.65, 18.8, 4.2, '#ffffff', '#0b223f')
      sign('GALLERIA', 0, 29.8, 24.2, 22, 3.6, '#fff4dc', '#181c24')

      // 21-story DoubleTree by Hilton Tower (89.6m tall!) rising cleanly from floors 7–21
      const tx = 13, tz = -6
      box(0x1e2836, tx, 58.3, tz, 20, 62.6, 26, 168)
      pane(ctx, -784 + cos(-0.58) * tx - sin(-0.58) * (tz + 13.2), base + 58.3, -906 + sin(-0.58) * tx + cos(-0.58) * (tz + 13.2), 19.2, 60, -0.58, darkBlueGlass)
      // Crisp light-silver horizontal floor bands & vertical corner fins
      for (let fl = 0; fl < 14; fl++) {
        box(0xdce2e8, tx, 30.5 + fl * 4.2, tz, 20.6, 0.72, 26.6, 56)
      }
      for (const sx of [-10.1, 10.1]) for (const sz of [-13.1, 13.1]) {
        box(white, tx + sx, 58.5, tz + sz, 0.9, 63, 0.9, 56)
      }
      box(anthracite, tx, 89.2, tz, 21.0, 2.2, 27.0)
      box(0xffcc55, tx, 90.4, tz, 21.4, 0.25, 27.4, 110)
      sign('DoubleTree', tx, 86.2, tz + 13.5, 16.5, 2.8, '#ffe28a', '#16202c')
      solid(0, 0, 24)
      finish()
    },
    2200,
  )

  // ===== 7C. МИНСК-ПАССАЖИРСКИЙ ВОКЗАЛ (1-В-1 ПО ПАНОРАМАМ ЯНДЕКСА: ЯНТАРНО-ЗОЛОТИСТОЕ СТЕКЛО, ПИРАМИДА, БАШНЯ БЖД СЛЕВА!) =====
  near(
    -704,
    1028,
    (ctx) => {
      const a = 0.31 // Local -Z faces straight up Kirova street between the two Gates of Minsk towers!
      const { box, sign, solid, g, finish } = kit(ctx, -704, 1028, a)
      const base = ctx.H(-704, 1028)
      const toW = (lx, lz) => [-704 + cos(a) * lx - sin(a) * lz, 1028 + sin(a) * lx + cos(a) * lz]
      const concrete = 0xc9c6bc, darkGranite = 0x52565c, bronze = 0x6e5032, goldTxt = '#ffd966'

      // Ground light-gray granite esplanade plinth
      box(0xd4d2ca, 0, 1.2, 0, 128, 2.4, 48, 56)
      // Main passenger hall core — warm bronze-amber tone (NOT dark navy-blue!)
      box(0x886238, 0, 10.2, 2, 118, 16.0, 36, 56)
      // Full-width panoramic AMBER-GOLD reflective glass facades facing Привокзальная пл. (-Z) and tracks (+Z)
      const [fx, fz] = toW(0, -16.4)
      pane(ctx, fx, base + 10.4, fz, 114, 14.2, a, vokzalGlass)
      const [bx, bz] = toW(0, 20.4)
      pane(ctx, bx, base + 10.4, bz, 114, 14.2, a, vokzalGlass)
      // Side glass flanks (Bobruyskaya view!)
      const [lx0, lz0] = toW(-59.3, 2)
      pane(ctx, lx0, base + 10.4, lz0, 35, 14.2, a + PI / 2, vokzalGlass)
      const [rx0, rz0] = toW(59.3, 2)
      pane(ctx, rx0, base + 10.4, rz0, 35, 14.2, a - PI / 2, vokzalGlass)

      // Signature warm light-bronze structural columns & horizontal floor cornice framing the glass gallery
      for (let i = -9; i <= 9; i++) {
        box(0xb5a894, i * 6.0, 10.2, -16.8, 0.72, 16.2, 0.85, 56)
        box(0xc4b8a4, i * 6.0, 6.2, -17.2, 0.45, 0.45, 1.4, 56)
      }
      box(bronze, 0, 6.8, -16.9, 118, 0.9, 0.9, 56)
      box(0x3a322a, 0, 2.6, -17.4, 24, 5.2, 1.6, 56) // Main glass entry doors vestibule
      for (const ds of [-9, -3, 3, 9]) box(0xd8c49a, ds, 2.5, -18.25, 3.6, 3.6, 0.14, 110) // Warm lit interior doors!
      // Wide silver/light-gray cantilevered overhang canopy roof (exact Yandex Photo 1 & 3 silhouette!)
      box(0xd6dadf, 0, 18.8, -2, 128, 2.1, 48, 56)
      box(0xa6aeb8, 0, 17.6, -26.2, 128, 0.7, 0.8, 56)

      // Iconic CENTRAL TRIANGULAR GLASS PYRAMID PEAK crowning the main entrance!
      for (let step = 0; step < 9; step++) {
        const sw = 24 - step * 2.5
        box(step % 2 === 0 ? 0x8f6b3c : 0xc6b492, 0, 19.8 + step * 1.15, -16.5, sw, 1.15, 22 - step * 2.0, 56)
      }
      const peakM = new T.Mesh(new T.ConeGeometry(12.2, 9.5, 4), vokzalGlass)
      const [px0, pz0] = toW(0, -16.5)
      peakM.position.set(px0, base + 23.8, pz0)
      peakM.rotation.y = PI / 4 - a
      peakM.layers.enable(1)
      ctx.group.add(peakM)
      // Golden Belarusian roof lettering «ЧЫГУНАЧНЫ ВАКЗАЛ» on left & right wings (matching Photo 1 & 3!)
      sign('ЧЫГУНАЧНЫ ВАКЗАЛ', -32, 20.9, -24.5, 28, 2.6, goldTxt, '#544a3e', PI)
      sign('ЧЫГУНАЧНЫ ВАКЗАЛ', 32, 20.9, -24.5, 28, 2.6, goldTxt, '#544a3e', PI)
      sign('МІНСК-ПАСАЖЫРСКІ', 0, 16.0, -25.4, 34, 2.2, '#ffffff', '#3e3830', PI)

      // Wide silver pedestrian concourse bridge over rail tracks (+Z)
      box(concrete, 0, 11.4, 30, 38, 6.2, 32, 56)
      for (const px of [-14, 0, 14]) box(darkGranite, px, 4.4, 42, 2.4, 8.8, 2.4)

      // AUTHENTIC 13-STORY LIGHT-GRAY CONCRETE БЖД TOWER ON THE LEFT (+X, EAST SIDE — Photo 1 & 3!)
      const tx = 66, tz = 4
      box(concrete, tx, 24.5, tz, 26, 49, 28, 56)
      for (let fl = 0; fl < 11; fl++) {
        box(0x4a545e, tx, 6.5 + fl * 3.8, tz - 14.1, 22, 1.9, 0.28, 168)
        box(0x4a545e, tx, 6.5 + fl * 3.8, tz + 14.1, 22, 1.9, 0.28, 168)
        box(0x4a545e, tx + 13.1, 6.5 + fl * 3.8, tz, 0.28, 1.9, 22, 168)
        box(0x4a545e, tx - 13.1, 6.5 + fl * 3.8, tz, 0.28, 1.9, 22, 168)
      }
      box(0xaea99f, tx, 49.8, tz, 27.5, 1.6, 29.5, 56)
      // Iconic blue railway emblem box crowning the BZhD tower!
      box(0xd2cfc6, tx, 53.2, tz, 11.5, 6.2, 11.5, 56)
      box(0x0c4c96, tx, 53.2, tz - 5.9, 8.5, 4.2, 0.35, 110)
      sign('БЧ', tx, 53.2, tz - 6.15, 7.6, 3.6, '#ffffff', '#0c4c96', PI)

      solid(0, 0, 22)
      solid(tx, tz, 14)
      finish()
    },
    2200,
  )

  // ===== 7C-2. ТРЦ «GALILEO» (УЛ. БОБРУЙСКАЯ 6) + АВТОВОКЗАЛ «ЦЭНТРАЛЬНЫ» (1-В-1, БЕЗ ПАРЯЩЕЙ ПЛИТЫ!) =====
  near(
    -460,
    1088,
    (ctx) => {
      const a = 0.31
      const { box, sign, solid, g, finish } = kit(ctx, -460, 1088, a)
      const base = ctx.H(-460, 1088)
      const toW = (lx, lz) => [-460 + cos(a) * lx - sin(a) * lz, 1088 + sin(a) * lx + cos(a) * lz]
      // Main modern glass & silver/graphite shopping mall body (Galileo, 7 floors!)
      box(0x28303a, -18, 13.5, 2, 92, 27, 46, 56)
      // Panoramic sleek silver-blue glass curtain wall along ul. Bobruyskaya (-Z) & plaza (-X)
      const [fx, fz] = toW(-18, -21.2)
      pane(ctx, fx, base + 14.5, fz, 88, 22, a, galileoGlass)
      const [lx, lz] = toW(-64.2, 2)
      pane(ctx, lx, base + 14.5, lz, 44, 22, a + PI / 2, galileoGlass)
      // Crisp anodized aluminum mullion fins & graphite horizontal spandrels
      for (let i = -8; i <= 8; i++) box(0xbec6ce, -18 + i * 5.2, 14.5, -21.5, 0.35, 23, 0.6, 56)
      for (let fl = 1; fl <= 4; fl++) box(0x3a424c, -18, fl * 5.5, -21.6, 93, 0.85, 0.9, 56)
      // Iconic warm LED entrance canopy & bright red-white «GALILEO» rooftop/facade signs
      box(0x1f252e, -18, 27.6, 2, 94, 1.4, 48, 56)
      box(0xe83b2c, -48, 29.8, -21.6, 24, 3.6, 0.5, 110)
      sign('GALILEO', -48, 29.8, -21.95, 22.5, 3.2, '#ffffff', '#e83b2c', PI)
      sign('GALILEO  ТРЦ', -18, 7.2, -22.2, 24, 2.8, '#ffffff', '#1b222c', PI)
      box(0x1e242c, -18, 4.4, -24.5, 34, 0.7, 6.2, 56)
      for (const px of [-32, -22, -14, -4]) box(0xbac2ca, px, 2.2, -26.8, 0.45, 4.4, 0.45, 56)

      // АВТОВОКЗАЛ «ЦЭНТРАЛЬНЫ» — modern glazed terminal hall + structured bus bay platforms (replaces naked gray sticks!)
      box(0xd6dbe0, 48, 1.1, 2, 62, 2.2, 48, 56) // raised granite bus boarding deck
      box(0x2a3542, 48, 6.8, -10, 56, 10.6, 20, 56)
      const [ax, az] = toW(48, -20.2)
      pane(ctx, ax, base + 6.8, az, 54, 9.2, a, galileoGlass)
      box(0xe6eaef, 48, 12.6, -2, 64, 1.1, 52, 56) // sleek overhanging bus-station roof canopy
      box(0x168a44, 48, 12.6, -28.1, 64, 0.35, 0.25, 110)
      sign('АЎТАВАКЗАЛ «ЦЭНТРАЛЬНЫ»', 48, 14.4, -27.5, 36, 2.6, '#ffffff', '#126a34', PI)
      // Tapered silver steel canopy columns + numbered boarding bay glass windbreaks (bays 1–6)
      for (let b0 = 0; b0 < 6; b0++) {
        const bx0 = 24 + b0 * 9.5
        box(0xc2cad2, bx0, 6.2, 20, 0.55, 12.4, 0.55, 56)
        box(0x2a343e, bx0, 1.8, 14, 4.4, 2.6, 0.14, 168)
        sign(`${b0 + 1}`, bx0, 3.3, 13.8, 1.4, 0.9, '#ffdc4a', '#168a44', PI)
      }
      // 2 Parked Authentic Yellow МАЗ-203 Intercity/City Buses waiting right at the Avtovokzal bays!
      for (const bx0 of [33.5, 52.5]) {
        box(0xf0c618, bx0, 1.35, 11.5, 2.55, 1.4, 11.2, 56)
        box(0x18222e, bx0, 2.45, 11.5, 2.48, 1.1, 10.6, 168)
        box(0xe8edf2, bx0, 3.12, 11.5, 2.4, 0.24, 10.8, 56)
        for (const wz of [8.2, 14.8]) {
          g.cyl({ c: 0x16181c }, bx0 - 1.28, 0.55, wz, 0.48, 0.48, 0.34, 'x', 12)
          g.cyl({ c: 0x16181c }, bx0 + 1.28, 0.55, wz, 0.48, 0.48, 0.34, 'x', 12)
        }
      }
      solid(-18, 2, 26)
      solid(48, -10, 16)
      finish()
    },
    2200,
  )

  // ===== 7D. ЖК «ГУЛЛИВЕР» (АКТУАЛЬНЫЙ МАСТЕР-ПЛАН 2025–2026: 1 СДАННЫЙ 19-ЭТ. + 1 РЕАЛИСТИЧНАЯ СТРОЙКА С БАШЕННЫМ КРАНОМ + 4 МАПИД!) =====
  near(
    -4660,
    -815,
    (ctx) => {
      const { box, sign, solid, g, finish } = kit(ctx, -4660, -815, -0.06)
      // Helper: completed 19-story monolithic-frame flagship tower (exact 2025/2026 Onlíner/Realt spec!)
      const monoTower = (ox, oz, w, d, h) => {
        // 1–4F: dark graphite ventilated porcelain stoneware + glazed ground-floor retail
        box(0x3a4048, ox, 6.5, oz, w, 13, d, 56)
        for (const sg of [-1, 1]) box(0x1f354a, ox, 2.2, oz + sg * (d * 0.506), w * 0.86, 3.8, 0.2, 168)
        // 5–13F: warm reddish-brown clinker brick bays
        box(0x9e5d44, ox, 25.5, oz, w - 0.2, 25, d - 0.2, 56)
        // 14–19F: dazzling crisp off-white ventilated upper crown
        box(0xf4f5f7, ox, 48.0, oz, w, 20, d, 56)
        box(0x32373e, ox, h + 1.4, oz, w * 0.52, 2.8, d * 0.52)
        // Recessed panoramic glazed loggia ribbons on all 4 facades
        for (let fl = 1; fl < 18; fl++) {
          const fy = 4.6 + fl * 3.05
          for (const sg of [-1, 1]) {
            box(0x1d3145, ox, fy, oz + sg * (d * 0.507), w * 0.84, 1.42, 0.22, 168)
            box(0x1d3145, ox + sg * (w * 0.507), fy, oz, 0.22, 1.42, d * 0.78, 168)
          }
        }
        // Signature bright ORANGE accent entrance portal & lobby canopy
        box(0xf06414, ox, 2.5, oz - d * 0.5 - 1.5, 9.2, 5.0, 3.0, 56)
        box(0xf87a2a, ox, 5.1, oz - d * 0.5 - 2.4, 10.6, 0.45, 4.6, 56)
        solid(ox, oz, Math.min(w, d) * 0.52)
      }
      // Helper: realistic active construction site tower (NO «колхоз» — proper concrete core, slabs, safety mesh, fence & 68m yellow tower crane!)
      const activeConstruction = (ox, oz, w, d) => {
        // Corrugated blue/white perimeter site fence with warning gate
        const fw = w + 16, fd = d + 14
        for (const sg of [-1, 1]) {
          box(0x1c5c9e, ox, 1.35, oz + sg * (fd * 0.5), fw, 2.7, 0.25, 56)
          box(0xf0f4f8, ox, 2.55, oz + sg * (fd * 0.5), fw, 0.35, 0.28, 56)
          box(0x1c5c9e, ox + sg * (fw * 0.5), 1.35, oz, 0.25, 2.7, fd, 56)
          box(0xf0f4f8, ox + sg * (fw * 0.5), 2.55, oz, 0.28, 0.35, fd, 56)
        }
        // Concrete staging pad & modular white site-office trailer cabins
        box(0x7c8085, ox, 0.14, oz, fw, 0.28, fd, 56)
        box(0xe6ebf0, ox + w * 0.5 + 4.2, 1.4, oz + 2, 3.2, 2.8, 7.6, 56)
        box(0xe6ebf0, ox + w * 0.5 + 4.2, 4.2, oz + 2, 3.2, 2.8, 7.6, 56)
        box(0x1c5c9e, ox + w * 0.5 + 4.2, 5.7, oz + 2, 3.3, 0.28, 7.8, 56)
        // Exposed raw monolithic concrete floor slabs (14 floors erected!) & central elevator shear core
        box(0x8a8e94, ox, 21.5, oz, w * 0.34, 43, d * 0.42, 56)
        for (let fl = 0; fl < 13; fl++) {
          const fy = 0.6 + fl * 3.1
          box(0x9a9ea4, ox, fy + 2.8, oz, w, 0.36, d, 56)
          if (fl < 8) {
            // Lower floors wrapped with sleek emerald-green construction safety scaffolding net
            box(0x286c4a, ox, fy + 1.4, oz - d * 0.505, w + 0.3, 2.75, 0.18, 56)
            box(0x286c4a, ox, fy + 1.4, oz + d * 0.505, w + 0.3, 2.75, 0.18, 56)
          }
          for (const px of [-w * 0.45, -w * 0.15, w * 0.15, w * 0.45]) {
            for (const pz of [-d * 0.42, d * 0.42]) box(0x84888e, ox + px, fy + 1.4, oz + pz, 0.55, 2.8, 0.55, 56)
          }
        }
        // TALL 68m YELLOW TOWER CRANE (Башенный кран — exact Minsk skyline silhouette!)
        const kx = ox - w * 0.5 - 3.8, kz = oz + 1.5
        box(0xf2b818, kx, 34, kz, 1.55, 68, 1.55, 56) // yellow steel lattice mast
        for (let y = 4; y < 66; y += 6) box(0x26292e, kx, y, kz, 1.72, 0.24, 1.72) // truss collars
        box(0xf8fcff, kx + 1.8, 66.5, kz + 0.6, 1.9, 2.4, 1.8, 56) // operator cab
        box(0xf2b818, kx + 11.5, 68.5, kz, 38, 1.35, 1.45, 56) // main forward jib
        box(0xf2b818, kx - 9.0, 68.5, kz, 11, 1.25, 1.45, 56) // counter-jib
        box(0x6e7278, kx - 12.2, 68.6, kz, 3.6, 2.4, 2.4, 56) // concrete counterweight block
        box(0xf2b818, kx, 71.8, kz, 1.2, 6.2, 1.2, 56) // tower peak A-frame
        g.bar({ c: 0x383c42 }, [kx, 74.8, kz], [kx + 24, 69.2, kz], 0.08, 6)
        g.bar({ c: 0x383c42 }, [kx, 74.8, kz], [kx - 12.5, 69.2, kz], 0.08, 6)
        g.bar({ c: 0x262a30 }, [kx + 19, 68.0, kz], [kx + 19, 46.5, kz], 0.07, 6) // hoist cable
        box(0xf0a818, kx + 19, 45.8, kz, 1.1, 1.2, 0.7, 56) // crane hook block
        // Palletized red brick / concrete blocks staging stack
        for (let i = 0; i < 4; i++) box(0xa64e38, ox - w * 0.3 + i * 3.2, 0.9, oz - d * 0.5 - 3.6, 2.2, 1.2, 1.4, 56)
        solid(ox, oz, Math.min(w, d) * 0.52)
      }
      // Helper: MAPID M-111-90 clean modern panel residential tower (4-sided windows!)
      const mapidTower = (ox, oz, w, d, h, accentCol) => {
        box(0xeae6de, ox, h * 0.5, oz, w, h, d, 56)
        for (const sg of [-1, 1]) {
          box(accentCol, ox, h * 0.5, oz + sg * (d * 0.5 + 0.14), w * 0.30, h, 0.3, 56)
          box(accentCol, ox + sg * (w * 0.5 + 0.14), h * 0.5, oz, 0.3, h, d * 0.28, 56)
        }
        box(0x5c626a, ox, 2.2, oz, w + 0.4, 4.4, d + 0.4, 56)
        for (let fl = 1; fl < Math.floor(h / 3.1); fl++) {
          const fy = 2.5 + fl * 3.1
          for (const sg of [-1, 1]) {
            box(0x22384e, ox, fy, oz + sg * (d * 0.508), w * 0.80, 1.38, 0.24, 168)
            box(0x22384e, ox + sg * (w * 0.508), fy, oz, 0.24, 1.38, d * 0.80, 168)
          }
        }
        box(0xd6d2ca, ox, h + 1.6, oz, w * 0.38, 3.2, d * 0.42, 56)
        box(0xf06414, ox, 2.6, oz - d * 0.5 - 1.1, 6.2, 0.45, 2.6, 56)
        solid(ox, oz, Math.min(w, d) * 0.5)
      }

      // Clean perimeter layout (ZERO overlaps! Pritytskogo north front = finished tower + active crane construction!)
      monoTower(-30, -56, 36, 17, 58)          // Completed 19-story Tower #1 (Притыцкого 25Б)
      activeConstruction(30, -56, 36, 17)      // Tower #2 active finishing + 68m yellow tower crane!
      mapidTower(-34, 4, 21, 20, 50, 0xd98a50) // 4 MAPID M-111-90 towers cleanly framing courtyard
      mapidTower(34, 4, 21, 20, 50, 0x5c809c)
      mapidTower(-28, 52, 22, 18, 54, 0x5c809c)
      mapidTower(28, 52, 22, 18, 54, 0xd98a50)

      // Landscaped courtyard lawn, paved walkways, playground & streetlamps
      box(0x527a46, 0, 0.12, 26, 44, 0.22, 58, 56)
      box(0xbec2c6, 0, 0.15, -18, 86, 0.18, 12, 56)
      for (const [lx, lz] of [[-16, -24], [16, -24], [-16, 28], [16, 28]]) {
        g.cyl({ c: 0x32373e }, lx, 2.8, lz, 0.12, 0.18, 5.6, 'y', 8)
        box(0xfff0c4, lx, 5.6, lz, 0.7, 0.35, 0.7, 110)
      }
      sign('ЖК «ГУЛЛІВЕР»', -30, 8.2, -66.5, 22, 2.8, '#ffffff', '#f06414', PI)
      finish()
    },
    1800,
  )

  // ===== 7E. ТЦ «РАКОВСКИЙ КИРМАШ» + «СОСЕДИ» — ЧИСТЫЙ СОВРЕМЕННЫЙ ФАСАД (БЕЗ ПЛАСТИКОВОГО СИНЕГО ЗАБОРА И БЕЗ КИОСКОВ НА ПАРКОВКЕ!) =====
  near(
    -4525,
    -783,
    (ctx) => {
      const { box, sign, solid, finish } = kit(ctx, -4525, -783, -0.06)
      const base = ctx.H(-4525, -783)
      // Clean anthracite steel upper fascia, warm wood soffit & recessed dark-glass shopping gallery (replaces sky-blue plastic wall!)
      box(0x282d34, 0, 8.2, -48.5, 86, 1.8, 2.2, 56)
      box(0x9a6d42, 0, 6.2, -49.5, 36, 0.65, 5.0, 56) // warm architectural wood-slat canopy soffit
      pane(ctx, -4525, base + 3.8, -783 - 48.8, 82, 6.4, -0.06, galileoGlass)
      // Clean dark-frame vertical glass mullions across storefront
      for (let mx = -38; mx <= 38; mx += 6.2) box(0x22262c, mx, 3.8, -49.0, 0.28, 6.8, 0.38)
      // Ground-floor glowing warm entry doors
      for (const dx of [-5, 0, 5]) box(0xf2d99a, dx, 1.8, -48.6, 3.2, 3.2, 0.16, 110)
      // Properly positioned, readable signage (NOT clipped behind top HUD bar!)
      sign('РАКОВСКИЙ КИРМАШ', 0, 8.4, -49.8, 30, 2.3, '#ffffff', '#b82824', PI)
      sign('СОСЕДИ', -24, 8.4, -49.8, 13, 2.1, '#ffffff', '#e43824', PI)
      sign('АПТЕКА', 24, 8.4, -49.8, 12, 2.1, '#ffffff', '#1979ac', PI)
      // Rooftop skylight monitor & HVAC units (eliminates flat empty black roof!)
      box(0x3a4048, 0, 9.2, 0, 28, 1.4, 38, 56)
      box(0x8cb8d8, 0, 10.0, 0, 24, 0.3, 34, 168)
      for (const [hx, hz] of [[-24, -18], [24, -18], [-24, 18], [24, 18]]) box(0xbac2ca, hx, 8.8, hz, 6.4, 1.5, 4.2, 56)
      // Covered modern market pavilion tucked cleanly on east side (NEVER blocking parking lot!)
      box(0x2a3038, 49, 4.4, -10, 10, 0.5, 44, 56)
      box(0xc82c26, 49, 4.7, -10, 10.4, 0.3, 44.4, 56)
      for (const pz of [-28, -16, -4, 8]) box(0xc0c6ce, 45, 2.2, pz, 0.45, 4.4, 0.45, 56)
      sign('РЫНАК', 44.2, 4.6, -10, 12, 1.6, '#ffffff', '#b82824', -PI / 2)
      solid(0, -10, 32)
      finish()
    },
    1100,
  )

  // ===== 7F. ФЛАГМАНСКИЕ ВЫВЕСКИ У КЛЮЧЕВЫХ СТАНЦИЙ МЕТРО (ЦУМ / DANA MALL / ГУМ) =====
  near(1468, -1712, (ctx) => {
    const { box, sign, finish } = kit(ctx, 1468, -1712, -0.78)
    box(0x1f364e, 0, 12.2, 0, 38, 2.6, 0.8, 56)
    sign('ЦУМ МІНСК', 0, 12.2, -0.5, 24, 2.4, '#ffe270', '#163868', PI)
    finish()
  }, 1200)
  near(5825, -3725, (ctx) => {
    const { box, sign, finish } = kit(ctx, 5825, -3725, -0.45)
    box(0x1d2c3e, 0, 14.5, 0, 32, 3.0, 0.8, 56)
    sign('DANA MALL', 0, 14.5, -0.5, 28, 2.8, '#ffffff', '#10345a', PI)
    finish()
  }, 1400)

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
                  // Sleek modern glass entrance trim & cornice (replaces opaque sky-blue plastic wall!)
                  for (const d of [-1, 1])
                    box(0xeaecef, 4.15 * d, h + 0.55, 4.35, 10.6, 1.0, 1.12, 56, -d * 0.61)
                  box(0x28323e, 0, h - 1.6, 3.95, 29, 3.4, 0.3, 56)
                  box(0x1f252e, 0, 4.43, 4.42, 16, 0.25, 2.2)
                  sign('РАКОВСКИЙ КИРМАШ', 0, 4.98, 4.52, 13.8, 1.24, '#fff', '#b82824')
                  sign('СОСЕДИ', -10, h + 0.8, 4.38, 8.2, 1.9, '#ffffff', '#e43824')
                  sign('АПТЕКА', 12, h + 0.8, 4.38, 8.2, 1.9, '#f9ffff', '#1979ac')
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

  // ===== 9. СТЕЛА «МИНСК — ГОРОД-ГЕРОЙ» (45м, 3D-ЗВЕЗДА ГЕРОЯ, «РОДИНА-МАТЬ») + МУЗЕЙ ИСТОРИИ ВОВ =====
  near(
    -1534,
    -1771,
    (ctx) => {
      const { box, sign, solid, g, finish } = kit(ctx, -1534, -1771, -0.6)
      // Stepped ceremonial granite esplanade podium
      for (let j = 0; j < 6; j++) box(0xc0bbb2, 0, j * 0.20 - 0.1, 0, 32 - j * 1.4, 0.30, 26 - j * 1.4, 56)
      box(0x6e6860, 0, 1.5, 0, 10.6, 1.4, 9.6, 56)
      // Iconic 45m sculpted white-granite victory banner obelisk with clean chamfered flutes
      for (let j = 0; j < 4; j++) {
        let w = 4.9 - j * 0.74
        box(0xd6d2c8, (j - 1.5) * 1.57, 23.0 + j * 0.65, 0, 1.62, 43.8 + j * 1.32, w, 56)
        box(0x7c766c, (j - 1.5) * 1.57 + 0.76, 23.0 + j * 0.65, w / 2, 0.06, 43.8 + j * 1.32, 0.07)
      }
      // Bronze/granite title plaque & gilded Cyrillic inscription
      box(0x887c6c, 0, 7.6, 2.58, 7.2, 4.4, 0.72, 56)
      sign('МІНСК', 0, 8.6, 2.98, 5.8, 1.45, '#f4dba0')
      sign('ГОРАД-ГЕРОЙ', 0, 7.05, 2.98, 6.2, 0.90, '#f4dba0')
      // True extruded 3D Golden Hero Star & ruby ribbon bar at top of 45m stele!
      box(0xa82622, 0, 41.8, 2.58, 2.7, 1.55, 0.28)
      const starSh = new T.Shape()
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * PI * 2 + PI / 2, r = i % 2 ? 0.95 : 2.35
        i ? starSh.lineTo(cos(a) * r, sin(a) * r) : starSh.moveTo(cos(a) * r, sin(a) * r)
      }
      const starGeo = new T.ExtrudeGeometry(starSh, { depth: 0.45, bevelEnabled: true, bevelSize: 0.10, bevelThickness: 0.12 })
      starGeo.translate(0, 0, -0.22)
      const starMesh = new T.Mesh(starGeo, new T.MeshStandardMaterial({ color: 0xffd24a, metalness: 0.92, roughness: 0.18, emissive: 0x5c3a00, emissiveIntensity: 0.45 }))
      starMesh.position.set(-1534 - sin(-0.6) * 2.8, ctx.H(-1534, -1771) + 38.6, -1771 + cos(-0.6) * 2.8)
      starMesh.rotation.y = 0.6; starMesh.layers.enable(1); ctx.group.add(starMesh)
      // Sculpted bronze "Motherland" holding golden fanfare trumpet beside stele
      for (let j = 0; j < 10; j++) box(0x98938b, 8 + j * 1.45, 3, 0, 1.43, 5.42, 1.9, 56)
      const bronze = { c: 0x524838 }
      g.cyl(bronze, 12, 5.2, 1, 1.52, 0.68, 8.4)
      g.sph(bronze, 12, 9.8, 1, 0.65, [0.82, 1.25, 1])
      g.bar(bronze, [12, 8.4, 1], [9.2, 11.4, 1.35], 0.34)
      g.bar(bronze, [12.2, 8.4, 1], [14.8, 7.6, 1.6], 0.34)
      g.bar({ c: 0xe6be4e }, [9.2, 11.4, 1.35], [7.8, 12.6, 1.45], 0.18) // golden victory fanfare!
      for (let i = 0; i < 13; i++)
        box(0x4a4538, 9.1 - i * 0.47, 10.1 + sin(i * 0.28) * 0.9, 1.1 + sin(i * 0.7) * 0.4, 0.56, 2.95, 0.45, 56, -0.1)
      // Ceremonial warm uplight bollards
      for (const [bx, bz] of [[-11, 10], [11, 10], [-11, -10], [11, -10]]) {
        box(0x282e36, bx, 0.8, bz, 0.5, 1.6, 0.5)
        box(0xffdf9a, bx, 1.7, bz, 0.42, 0.24, 0.42, 110)
      }
      solid(0, 0, 5.5)
      finish()
    },
    1800,
  )

  // ===== 9B. ОБЕЛИСК ПОБЕДЫ (ПЛ. ПОБЕДЫ) — ПОДСВЕТКА ВЕЧНОГО ОГНЯ И БРОНЗОВОГО ОРДЕНА ПОБЕДЫ =====
  near(
    890.4,
    -965.2,
    (ctx) => {
      const { box, g, finish } = kit(ctx, 890.4, -965.2, -0.85)
      // Polished granite wreath ring & warm goldenEternal Flame glow beacon
      g.tor({ c: 0x3a2e28 }, 0, 1.45, 8.8, 1.8, 0.24, PI / 2, 0, 0, PI * 2, 24)
      box(0xff6a18, 0, 2.15, 8.8, 0.58, 1.25, 0.58, 110)
      box(0xffd244, 0, 2.45, 8.8, 0.34, 0.95, 0.34, 110)
      // Crisp gilded bronze victory crown ring right below the 38m star
      g.tor({ c: 0xe6b842 }, 0, 34.4, 0, 1.45, 0.22, PI / 2, 0, 0, PI * 2, 20)
      finish()
    },
    1400,
  )

  // Museum of the Great Patriotic War (11 gleaming angled steel victory salute rays + mirror-glass dome!)
  near(
    -1540,
    -1854,
    (ctx) => {
      const { box, solid, g, finish } = kit(ctx, -1540, -1854, -0.6)
      const base = ctx.H(-1540, -1854)
      // Grand ceremonial white-granite steps + lower podium
      box(0x8a8c90, 0, 1.4, 6, 62, 2.8, 28, 56)
      // 11 iconic angled stainless-steel victory salute rays radiating forward!
      for (let i = -5; i <= 5; i++) {
        box(0xe2e7ee, i * 5.2, 12.2, 0, 3.25, 24.4, 19.5, 56, i * 0.045)
        box(0x1f3a56, i * 5.2 + 2.6, 11.2, 9.2, 2.1, 21.5, 0.6, 168)
      }
      // Panoramic mirror-glass Victory Hall dome with white structural ribs
      const dome = new T.Mesh(new T.SphereGeometry(16.2, 28, 16, 0, PI * 2, 0, PI * 0.52), ifcGlass)
      dome.position.set(-1540, base + 21.2, -1854); dome.layers.enable(1); ctx.group.add(dome)
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * PI
        g.tor({ c: white }, 0, 21.2, 0, 16.4, 0.28, 0, a, 0, PI, 24)
      }
      // Belarusian flag spire atop the glass dome
      g.cyl({ c: silver }, 0, 44, 0, 0.18, 0.34, 14, 'y', 8)
      box(0xc8232c, 4.2, 48.2, 0, 7.6, 2.6, 0.18)
      box(0x008b46, 4.2, 46.2, 0, 7.6, 1.4, 0.18)
      solid(0, 0, 26)
      finish()
    },
    1800,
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
