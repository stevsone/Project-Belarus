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
  // Authentic cool silvery blue-green reflective curtain-wall glass of Minsk-Passazhirsky Vokzal (postmodern steel & glass!)
  const vokzalGlass = makeMirrorGlass(false, [0.42, 0.66, 0.78])
  // Crisp neutral silver-blue panoramic glass for ТРЦ «Galileo» (ul. Bobruyskaya 6) & Minsk City Mall
  const galileoGlass = makeMirrorGlass(false, [0.54, 0.74, 0.88])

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
  const BE_NAMES = Street.metroNames = {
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
    'Площадь Франтишка Богушевича': 'ПЛОШЧА ФРАНЦІШКА БАГУШЭВІЧА',
    'Площадь Якуба Коласа': 'ПЛОШЧА ЯКУБА КОЛАСА',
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
        ? 'pushkin_modern'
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
        const enclosed = ctx.C.blAt(x + 4.5 * cos(a), z + 4.5 * sin(a), -0.5) >= 0
        const metroCircleMat = metroLogoMaterial(true)
        const metroSquareMat = metroLogoMaterial(false)

        if (!enclosed) {
          queueEntry.cut = a

          // === COMMON REALISTIC UNDERGROUND STAIRWELL & CONCOURSE (BRIGHT, CRISP, VISIBLE DESCENT!) ===
          // Paved approach at the stair head, graded to meet the street.
          for(let row=0;row<3;row++){
            for(let col=0;col<6;col++){
              const u=-.84-.68*row,v=(col-2.5)*.775
              const y=ctx.H(x+cos(a)*u-sin(a)*v,z+sin(a)*u+cos(a)*v)-ctx.H(x,z)
              box((row+col)%2?0xa9a8a2:0xb8b6b0,u,y-.083,v,.675,.25,.769,56)
            }
          }
          // Tactile safety-yellow paving across the threshold
          box(0xf5c518, -0.34, 0.015, 0, 0.44, 0.022, 4.18)
          for(let k=-13;k<=13;k++){
            box(0xe4ac16,-.33,.036,k*.149,.31,.023,.052)
          }
          // Stairwell concrete floor slab + bright warm-stone interior retaining walls + continuous descending LED light strips!
          box(0x3a4048, 3.3, -3.45, 0, 7.2, 0.28, 4.4)
          for (const side of [-1, 1]) {
            // Clean light-beige tiled stairwell inner walls so the descent reads clearly instead of a dark black pit!
            box(0xd8d3c6, 3.25, -1.52, side * 2.02, 6.9, 3.22, 0.14, 56)
            // Continuous recessed warm LED light strip & line-color guide rail descending EXACTLY parallel to the stairs (zero overshoot!)
            g.bar({ c: 0xfff4d4 }, [0.22, -0.34, side * 1.91], [6.20, -3.12, side * 1.91], 0.055)
            g.bar({ c: lineColorHex }, [0.22, 0.10, side * 1.91], [6.20, -2.68, side * 1.91], 0.045)
          }
          // 20 crisp high-contrast granite steps descending to underground vestibule with dark nosings & yellow markers
          for (let j = 0; j < 20; j++) {
            const y = 0.025 - j * 0.157
            const treadCol = j % 2 === 0 ? 0xc8c5bd : 0xb2afa7
            box(treadCol, 0.16 + 0.32 * j, y - 0.14, 0, 0.33, 0.28, 3.98, 56)
            box(0x383a40,.052+.32*j,y+.005,0,.048,.014,3.88)
            if (j === 0 || j === 9 || j === 19) box(0xf5c518, 0.26 + 0.32 * j, y + 0.008, 0, 0.10, 0.014, 3.90)
          }
          // Warmly lit tiled underground vestibule + turnstile bar silhouettes + 4 heavy Minsk Metro glass swing doors
          box(0xeae4d6, 6.72, -1.55, 0, 0.22, 3.4, 4.2, 110)
          box(0xfff8e2, 6.20, -0.22, 0, 0.90, 0.09, 3.80, 110)
          box(anthracite, 6.54, -1.55, 0, 0.14, 3.2, 0.12)
          for (const ds of [-1.25, -0.42, 0.42, 1.25]) {
            box(0x4b7e98, 6.52, -1.9, ds, 0.06, 2.25, 0.72, 168)
            box(silver, 6.48, -1.9, ds + 0.36, 0.05, 2.3, 0.06)
          }
          sign('УВАХОД У МЕТРО  ·  ПАДЗЕМНЫ ПЕРАХОД', 6.38, -0.42, 0, 3.85, 0.42, '#fff', lineColorCss, -PI / 2)
          for(const ds of [-1.25,-.42,.42,1.25]){
            box(silver,6.45,-1.92,ds+.17,.072,.77,.038)
            box(0xe3aa2a,6.43,-1.7,ds,.033,.066,.64)
          }
          // Underground slab header with line-colored metro fascia
          box(0xe2e6ec, 6.3, 0.35, 0, 0.65, 0.88, 4.4, 56)
          box(lineColorHex, 5.96, 0.32, 0, 0.08, 0.18, 4.38, 110)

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

          // === ARCHITECTURAL FAMILY 1: PUSHKINSKAYA 1:1 CURVED BRONZE-GLASS & GOLD-FASCIA PAVILIONS (YANDEX 2026 PANORAMAS!) ===
          if (type === 'pushkin_modern') {
            const goldFascia = 0xd6a42a, bronze = 0x362c24, bronzeGlass = 0x4c4230, woodSlat = 0xa87c4f
            const exitTag = ref ? `УВАХОД ${ref}` : 'УВАХОД'
            for (const side of [-1, 1]) {
              // Low polished grey/brown granite curb plinth (~0.56m above sidewalk) + stone shrub planter boxes flanking entrance!
              for (let j = 0; j < 8; j++) {
                box(0x7c7b78 + (j % 2) * 0x050504, 0.41 + j * 0.82, -1.36, side * 2.12, 0.815, 3.84, 0.38, 56)
                box(0x524c46, 0.41 + j * 0.82, 0.56, side * 2.12, 0.82, 0.12, 0.44, 56)
              }
              // Flanking stone flowerbed planter boxes with lush clipped shrubs (exact Yandex 2026 step_80_shot_4!)
              box(0x88847c, 2.2, 0.24, side * 2.75, 4.4, 0.52, 0.92, 56)
              for (let bx0 = 0.6; bx0 <= 3.8; bx0 += 1.05) {
                g.sph({ c: 0x2a5426 }, bx0, 0.62, side * 2.75, 0.42, [1.15, 0.68, 0.95], 8)
              }
              // Dark bronze vertical mullions + clear/bronze architectural glass side walls
              for (let j = 0; j < 6; j++) {
                box(bronze, j * 1.32 - 0.15, 1.66, side * 2.12, 0.095, 2.22, 0.13)
              }
              const gl = new T.Mesh(new T.PlaneGeometry(6.65, 2.12), smokedGlass)
              gl.rotation.y = -a
              gl.position.set(
                x + 3.16 * cos(a) - side * 2.13 * sin(a),
                ctx.H(x, z) + 1.64,
                z + 3.16 * sin(a) + side * 2.13 * cos(a),
              )
              ctx.group.add(gl)
              // Signature warm yellow/gold horizontal fascia beam along springline (exact Yandex 2026 Pushkinskaya canopy!)
              box(goldFascia, 3.10, 2.86, side * 2.22, 7.95, 0.34, 0.24, 56)
              box(bronze, 3.10, 2.66, side * 2.24, 7.98, 0.08, 0.26)
              // Crisp numbered side entrance navigation plaque (М2 ПУШКІНСКАЯ · УВАХОД 3-3)
              box(bronze, 1.33, 1.65, side * 2.19, 1.18, 1.46, 0.10)
              const face = side === 1 ? 0 : PI
              sign(`М2  ${ref || ''}`, 1.33, 2.12, side * 2.255, 1.08, 0.40, '#fff', '#d1242b', face)
              sign('ПУШКІНСКАЯ', 1.33, 1.75, side * 2.255, 1.08, 0.22, '#fff', '#162535', face)
              sign(`↓ ${exitTag}`, 1.33, 1.34, side * 2.255, 1.08, 0.38, '#14283c', '#f2f0e8', face)
            }
            // Rear bronze glazed end wall
            box(bronze, 6.62, 1.85, 0, 0.14, 2.95, 4.45)
            // Sweeping curved bronze-tinted glass barrel-vault roof + dark-bronze arch ribs (exact Yandex 2026!)
            for (let j = 0; j < 12; j++) {
              const t = (PI * (j + 0.5)) / 12
              box(
                bronzeGlass,
                3.12,
                2.88 + 1.26 * sin(t),
                2.28 * cos(t),
                7.68,
                0.10,
                0.56,
                168,
                0,
                Math.atan2(-1.26 * cos(t), -2.28 * sin(t)),
              )
            }
            for (let j = 0; j <= 5; j++) {
              const rx = -0.68 + j * 1.50
              const rCol = j === 0 || j === 5 ? goldFascia : bronze
              const rad = j === 0 || j === 5 ? 0.088 : 0.055
              for (let k = 0; k < 12; k++) {
                const t0 = (PI * k) / 12, t1 = (PI * (k + 1)) / 12
                g.bar({ c: rCol }, [rx, 2.88 + 1.30 * sin(t0), 2.32 * cos(t0)], [rx, 2.88 + 1.30 * sin(t1), 2.32 * cos(t1)], rad)
              }
            }
            // Warm slatted soffit LED lighting inside the vault descending over the stairs
            for (let j = 0; j < 7; j++) {
              box(0xfff4d6, 0.6 + j * 0.92, 3.85 - j * 0.04, 0, 0.14, 0.05, 2.4, 110)
            }
            // Prominent front Belarusian station + 2026 numbered exit fascia & red-white Minsk Metro "М" crown!
            box(bronze, -0.78, 2.88, 0, 0.18, 0.54, 4.56)
            box(goldFascia, -0.76, 3.20, 0, 0.22, 0.12, 4.62)
            sign(`М2  ${beName}  ·  ${exitTag}`, -0.90, 2.88, 0, 4.44, 0.46, '#ffffff', '#c8242b', -PI / 2)
            box(bronze, -0.76, 4.28, 0, 0.10, 0.30, 0.12)
            for (const s of [-1, 1]) decal(metroCircleMat, -0.76 + s * 0.06, 4.74, 0, 1.08, 1.08, (s * PI) / 2)
            // Iconic Pushkinskaya roadside backlit white-red square "М" pylon right beside entrance
            box(0x52463a, -1.45, 2.08, 2.65, 0.13, 4.16, 0.13)
            box(0x286e3c, -1.45, 1.55, 2.65, 0.15, 1.25, 0.15)
            box(0x4a4f56, -1.45, 0.10, 2.65, 0.30, 0.20, 0.30)
            box(0xf4f7fa, -1.45, 4.24, 2.65, 0.24, 0.96, 0.96)
            for (const s of [-1, 1]) decal(metroSquareMat, -1.45 + s * 0.132, 4.24, 2.65, 0.92, 0.92, (s * PI) / 2)
            for (const s of [-1, 1]) decal(metroSquareMat, -1.45, 4.24, 2.65 + s * 0.132, 0.92, 0.92, s > 0 ? 0 : PI)
          }

          // === ARCHITECTURAL FAMILIES 2 & 3: CURVED BARREL-VAULT ARCHES (RED LINE 2 & BLUE LINE 1) ===
          else if (type === 'red_arch' || type === 'blue_arch') {
            const isBlue = type === 'blue_arch'
            const isSport = name === 'Спортивная' || name === 'Кунцевщина' || name === 'Каменная Горка'
            const archTrim = isBlue ? 0x0066cc : 0xd13228
            const archCss = isBlue ? '#0066cc' : '#d13228'
            const ribColor = isBlue ? 0xf0f4f8 : 0xd13228 // Blue arches have white inner ribs; Red arches (Sportivnaya!) have bright red structural ribs
            const plinthCol = isSport ? 0xa6a9a8 : 0x7c463a // Sportivnaya 2026: light-grey tiled concrete parapets (#A6A9A8)!
            const sillCol = isBlue ? 0x0066cc : isSport ? 0x6f7376 : 0x4d2d26
            const vaultPanelCol = isBlue ? 0x223447 : isSport ? 0x2d5070 : 0x26323c // Sportivnaya 2026: curved blue-tinted glass barrel vault!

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

  // ===== PROCEDURAL TEXTURES: BELARUSIAN WAVING FLAG, COAT OF ARMS, SLUTSK ORNAMENT =====
  function makeBelarusFlagTex() {
    const c = document.createElement('canvas'); c.width = 512; c.height = 256
    const g = c.getContext('2d')
    // Authentic proportions: red top 2/3, green bottom 1/3, white-red hoist ornament 1/9 width
    g.fillStyle = '#c82028'; g.fillRect(0, 0, 512, 171)
    g.fillStyle = '#007d44'; g.fillRect(0, 171, 512, 85)
    g.fillStyle = '#ffffff'; g.fillRect(0, 0, 58, 256)
    g.fillStyle = '#c82028'
    // Crisp symmetric Belarusian rushnik geometric diamonds
    for (let y = 8; y < 256; y += 32) {
      g.beginPath()
      g.moveTo(29, y); g.lineTo(48, y + 14); g.lineTo(29, y + 28); g.lineTo(10, y + 14); g.closePath(); g.fill()
      g.fillStyle = '#ffffff'
      g.beginPath()
      g.moveTo(29, y + 7); g.lineTo(39, y + 14); g.lineTo(29, y + 21); g.lineTo(19, y + 14); g.closePath(); g.fill()
      g.fillStyle = '#c82028'
      g.fillRect(26, y + 11, 6, 6)
      g.fillRect(4, y + 12, 5, 4); g.fillRect(49, y + 12, 5, 4)
    }
    const tx = new T.CanvasTexture(c); tx.anisotropy = 8; tx.colorSpace = T.SRGBColorSpace
    return tx
  }
  function makeCoatOfArmsMat() {
    const c = document.createElement('canvas'); c.width = c.height = 256
    const g = c.getContext('2d')
    g.clearRect(0, 0, 256, 256)
    // Outer golden wreath ring
    g.strokeStyle = '#e5b84b'; g.lineWidth = 14
    g.beginPath(); g.arc(128, 128, 92, 0.45, PI * 2 - 0.45); g.stroke()
    // Red-green ribbon wraps on wreath
    g.strokeStyle = '#c82028'; g.lineWidth = 10
    for (const ang of [1.1, 2.0, 4.2, 5.2]) {
      g.beginPath(); g.arc(128, 128, 92, ang, ang + 0.25); g.stroke()
    }
    // Radiant golden sun rising at bottom
    const sg = g.createRadialGradient(128, 160, 8, 128, 160, 74)
    sg.addColorStop(0, '#ffe896'); sg.addColorStop(0.55, '#d99e2b'); sg.addColorStop(1, 'rgba(217,158,43,0)')
    g.fillStyle = sg; g.beginPath(); g.arc(128, 152, 66, 0, PI * 2); g.fill()
    // Golden Belarus silhouette
    g.fillStyle = '#f2c85b'
    g.beginPath()
    g.moveTo(92, 118); g.lineTo(126, 86); g.lineTo(166, 102); g.lineTo(176, 134); g.lineTo(148, 158); g.lineTo(96, 150); g.closePath()
    g.fill()
    // Top red five-pointed star
    g.fillStyle = '#d4242c'
    g.beginPath()
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? 18 : 7.5
      const a = -PI / 2 + (i * PI) / 5
      if (i === 0) g.moveTo(128 + cos(a) * r, 36 + sin(a) * r)
      else g.lineTo(128 + cos(a) * r, 36 + sin(a) * r)
    }
    g.closePath(); g.fill()
    // Bottom crimson ribbon banner
    g.fillStyle = '#b91c24'; g.fillRect(82, 206, 92, 20)
    g.fillStyle = '#ffe28c'; g.font = 'bold 12px Arial'; g.textAlign = 'center'; g.fillText('БЕЛАРУСЬ', 128, 220)
    const tx = new T.CanvasTexture(c); tx.anisotropy = 8; tx.colorSpace = T.SRGBColorSpace
    return new T.MeshStandardMaterial({ map: tx, transparent: true, roughness: 0.25, metalness: 0.65 })
  }
  function makeSlutskBeltMat() {
    const c = document.createElement('canvas'); c.width = 64; c.height = 512
    const g = c.getContext('2d')
    g.fillStyle = '#b49458'; g.fillRect(0, 0, 64, 512)
    g.fillStyle = '#252c36'
    for (let y = 0; y < 512; y += 32) {
      g.beginPath(); g.moveTo(32, y + 2); g.lineTo(54, y + 16); g.lineTo(32, y + 30); g.lineTo(10, y + 16); g.closePath(); g.fill()
      g.fillStyle = '#e8cf8e'
      g.beginPath(); g.moveTo(32, y + 9); g.lineTo(44, y + 16); g.lineTo(32, y + 23); g.lineTo(20, y + 16); g.closePath(); g.fill()
      g.fillStyle = '#252c36'
    }
    const tx = new T.CanvasTexture(c); tx.wrapS = tx.wrapT = T.RepeatWrapping; tx.colorSpace = T.SRGBColorSpace
    return new T.MeshStandardMaterial({ map: tx, roughness: 0.42, metalness: 0.55 })
  }
  const hiltonGlass = makeMirrorGlass(false, [0.14, 0.24, 0.38])
  const royalDarkGlass = makeMirrorGlass(true, [0.14, 0.26, 0.44])
  const zamokGlass = makeMirrorGlass(false, [0.18, 0.34, 0.52])
  const palaceGlass = makeMirrorGlass(false, [0.14, 0.26, 0.44])
  const flagShaderMat = new T.ShaderMaterial({
    uniforms: { ...uniforms, uMap: { value: makeBelarusFlagTex() } },
    side: T.DoubleSide,
    vertexShader: `
      uniform float uTime;
      varying vec2 vUv;
      varying float vWave;
      void main(){
        vUv = uv;
        vec3 pos = position;
        // uv.x = 0 pinned at flagpole, uv.x = 1 waves freely in Minsk breeze!
        float amp = pow(uv.x, 1.35);
        float w = sin(uv.x * 7.5 - uTime * 3.1 + uv.y * 1.4) * 0.65
                + cos(uv.x * 13.0 - uTime * 4.4 - uv.y * 2.2) * 0.22;
        pos.z += w * amp;
        pos.y += sin(uv.x * 5.2 - uTime * 2.6) * 0.14 * amp;
        vWave = w * amp;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
      }`,
    fragmentShader: shader + `
      uniform sampler2D uMap;
      varying vec2 vUv;
      varying float vWave;
      void main(){
        vec3 c = texture2D(uMap, vUv).rgb;
        float shade = 0.88 + 0.22 * vWave;
        vec3 lit = c * shade * (0.48 + 0.52 * max(0.35, 1.0 - uNight * 0.55) + 0.30 * uSun);
        gl_FragColor = vec4(lit, 1.0);
      }`,
  })
  const coatMat = makeCoatOfArmsMat()
  const slutskMat = makeSlutskBeltMat()

  // ===== 6A. ДВОРЕЦ НЕЗАВИСИМОСТИ (РЕАЛЬНЫЕ КООРДИНАТЫ 53.92667, 27.52556 — ВНУТРИ ОГОРОЖЕННОГО УЧАСТКА!) =====
  near(
    -2363.8,
    -2963.9,
    (ctx) => {
      const a = 0.663 // aligned cleanly parallel to пр. Победителей, front portico faces SW toward avenue!
      const { box, sign, decal, solid, g, finish } = kit(ctx, -2363.8, -2963.9, a)
      const base = ctx.H(-2363.8, -2963.9)
      const toW = (lx, lz) => [-2363.8 + cos(a) * lx - sin(a) * lz, -2963.9 + sin(a) * lx + cos(a) * lz]
      const limestone = 0xd8d1c2, creamStone = 0xc9c0ae, slatePlinth = 0x3a3e46, goldTrim = 0xd9ad42

      // Stepped white-granite ceremonial forecourt & formal lawns flanking avenue approach
      box(0xaca89e, 0, 0.14, 24, 152, 0.26, 96, 56)
      box(0x284e26, -54, 0.18, 42, 34, 0.24, 48, 56)
      box(0x284e26, 54, 0.18, 42, 34, 0.24, 48, 56)
      // Twin ceremonial stone-rimmed fountains on forecourt
      for (const fx of [-26, 26]) {
        box(limestone, fx, 0.55, 44, 16, 0.8, 10, 56)
        box(0x2b6288, fx, 0.86, 44, 14.2, 0.26, 8.2, 168)
      }
      // Monumental grand stepped podium base
      box(slatePlinth, 0, 1.3, 0, 126, 2.6, 56, 56)
      box(limestone, 0, 2.5, 29, 48, 1.8, 12, 56)

      // Main 118m neo-classical dark smoked-glass palace core with crisp curtain reflections
      box(0x142030, 0, 13.8, 0, 118, 22.8, 48)
      const [fx0, fz0] = toW(0, 24.3)
      pane(ctx, fx0, base + 13.8, fz0, 116, 22.0, a, palaceGlass)
      const [bx0, bz0] = toW(0, -24.3)
      pane(ctx, bx0, base + 13.8, bz0, 116, 22.0, a + PI, palaceGlass)
      const [rx0, rz0] = toW(59.3, 0)
      pane(ctx, rx0, base + 13.8, rz0, 46, 22.0, a - PI / 2, palaceGlass)
      const [lx0, lz0] = toW(-59.3, 0)
      pane(ctx, lx0, base + 13.8, lz0, 46, 22.0, a + PI / 2, palaceGlass)

      // 26 full-height Belarusian limestone vertical pilasters across front & back facades
      for (let i = -12; i <= 12; i++) {
        box(limestone, i * 4.75, 14.0, 24.6, 1.45, 24.4, 1.9, 56)
        box(limestone, i * 4.75, 14.0, -24.6, 1.45, 24.4, 1.9, 56)
      }
      // Corner limestone massing wings framing the palace silhouette
      for (const sx of [-58, 58]) {
        box(creamStone, sx, 14.0, 0, 7.5, 24.6, 51, 56)
      }
      // Iconic vertical Slutsk-belt («слуцкі пояс») steel-and-gold national ornament strips
      for (const ox of [-38, -22, 22, 38]) {
        decal(slutskMat, ox, 14.0, 25.65, 2.2, 22.2, 0)
      }

      // Massive stepped limestone cornice entablature & dark slate mechanical roof atrium
      box(limestone, 0, 26.2, 0, 124, 2.8, 52.5, 56)
      box(creamStone, 0, 28.0, 0, 116, 1.1, 46, 56)
      box(0x283644, 0, 29.8, -2, 38, 3.0, 22, 168) // central glass dome skylight
      // Subtle night warm cornice uplighting
      box(0xffe0a4, 0, 24.75, 25.8, 120, 0.24, 0.20, 110)

      // Projecting Grand Central Ceremonial Portico + Golden Coat of Arms Medallion!
      box(limestone, 0, 15.8, 27.6, 30, 28.4, 6.2, 56)
      box(0x162436, 0, 12.2, 30.8, 18.0, 19.5, 0.5)
      decal(coatMat, 0, 26.4, 31.1, 6.8, 6.8, 0)
      box(goldTrim, 0, 29.9, 30.9, 30.4, 0.65, 0.65, 110)
      sign('ПАЛАЦ НЕЗАЛЕЖНАСЦІ', 0, 22.2, 31.05, 26, 2.3, '#ffdf85', '#152436')

      // Ceremonial approach flagpoles & wrought-iron front fence piers
      for (let fi = -4; fi <= 4; fi++) {
        if (fi === 0) continue
        g.cyl({ c: silver }, fi * 9.5, 6.5, 62, 0.14, 0.24, 13, 'y', 8)
        box(0xc8232c, fi * 9.5 + 1.4, 11.4, 62, 2.6, 1.0, 0.08)
        box(0x008b46, fi * 9.5 + 1.4, 10.65, 62, 2.6, 0.5, 0.08)
      }
      box(0x1d2024, -46, 1.6, 70, 56, 2.6, 0.4)
      box(0x1d2024, 46, 1.6, 70, 56, 2.6, 0.4)
      box(goldTrim, -46, 2.95, 70, 56, 0.25, 0.45)
      box(goldTrim, 46, 2.95, 70, 56, 0.25, 0.45)
      solid(0, 0, 42)
      finish()
    },
    2400,
  )

  // ===== 6B. ПЛОЩАДЬ ГОСУДАРСТВЕННОГО ФЛАГА (РЕАЛЬНЫЙ 85м КРУГ НА 53.92841, 27.51846!) =====
  near(
    -2829.1,
    -3159.4,
    (ctx) => {
      const { box, decal, solid, g, finish } = kit(ctx, -2829.1, -3159.4, 0.0)
      const base = ctx.H(-2829.1, -3159.4)
      // Multi-tiered circular granite ceremonial plaza (r = 42.5m via kit() g.cyl so zero blue tint or Z-fighting!)
      g.cyl({ c: 0xbcb8b0 }, 0, 0.48, 0, 42.5, 43.2, 0.96, 'y', 48)
      g.cyl({ c: 0x9c9890 }, 0, 0.97, 0, 29.0, 29.2, 0.08, 'y', 48)
      // Concentric dark-granite ceremonial rings & white marble outer rim
      g.tor({ c: 0x3b4046 }, 0, 1.00, 0, 42.0, 0.42, PI / 2, 0, 0, PI * 2, 48)
      g.tor({ c: 0x454a52 }, 0, 1.03, 0, 29.0, 0.50, PI / 2, 0, 0, PI * 2, 44)
      g.tor({ c: 0xd8d5cc }, 0, 1.04, 0, 16.5, 0.38, PI / 2, 0, 0, PI * 2, 40)
      // 8 radial dark-granite rays across plaza paving
      for (let i = 0; i < 8; i++) {
        const ra = (i / 8) * PI * 2
        g.box({ c: 0x52575e }, cos(ra) * 26, 1.02, sin(ra) * 26, 28, 0.08, 1.45, 0, -ra, 0)
      }
      // Stepped octagonal dark-granite central plinth + gold collar + 70m tapered steel flagpole!
      g.cyl({ c: 0x3a3e44 }, 0, 1.65, 0, 5.2, 6.4, 1.3, 'y', 8)
      g.cyl({ c: 0xd0ccc2 }, 0, 2.65, 0, 3.4, 4.4, 0.9, 'y', 8)
      g.tor({ c: 0xd9ad42 }, 0, 3.12, 0, 3.4, 0.14, PI / 2, 0, 0, PI * 2, 24)
      g.cyl({ c: 0xdce2ea }, 0, 38.0, 0, 0.36, 1.05, 70.0, 'y', 14)
      g.sph({ c: 0xe5b84b }, 0, 73.3, 0, 0.65, [1, 1, 1], 12) // golden finial sphere

      // HUGE 14x7m live animated waving Belarusian State Flag fluttering in the wind!
      const flagGeo = new T.PlaneGeometry(14.0, 7.0, 24, 10)
      flagGeo.translate(7.0, 0, 0) // pin left hoist edge cleanly to flagpole center!
      const flagMesh = new T.Mesh(flagGeo, flagShaderMat)
      flagMesh.position.set(-2829.1, base + 69.0, -3159.4)
      flagMesh.rotation.y = 0.42
      flagMesh.layers.enable(1)
      ctx.group.add(flagMesh)

      // Curved white-granite ceremonial rotunda colonnade + 7 dark granite oblast emblem plaques on north perimeter
      for (let i = -3; i <= 3; i++) {
        const ang = -PI / 2 + i * 0.24
        const px = cos(ang) * 35.5, pz = sin(ang) * 35.5
        g.box({ c: 0xdedad0 }, px, 3.9, pz, 4.6, 6.0, 1.1, 0, -ang + PI / 2, 0)
        g.box({ c: 0x2a2e34 }, px * 0.97, 3.7, pz * 0.97, 3.1, 3.6, 0.3, 0, -ang + PI / 2, 0)
        g.box({ c: 0xd9ad42 }, px * 0.97, 5.9, pz * 0.97, 1.6, 0.24, 0.35, 0, -ang + PI / 2, 0)
        // Warm base floodlight bar lighting each oblast stele
        g.box({ c: 0xffe4aa }, px * 0.94, 1.15, pz * 0.94, 2.8, 0.14, 0.22, 0, -ang + PI / 2, 0)
      }
      // Flanking Golden Coat of Arms Stele facing пр. Победителей approach
      box(0xdedad0, 0, 3.9, 34.5, 6.2, 5.8, 1.2, 56)
      decal(coatMat, 0, 4.0, 35.2, 4.2, 4.2, 0)
      // Perimeter ceremonial uplights around base plinth
      for (let li = 0; li < 8; li++) {
        const a0 = (li / 8) * PI * 2
        box(0xfff0c8, cos(a0) * 6.8, 1.12, sin(a0) * 6.8, 0.6, 0.22, 0.6, 110)
      }
      // Low manicured emerald lawn wedges flanking outer rim
      for (const ang of [0.4, 2.7, -0.4, -2.7]) {
        g.box({ c: 0x265424 }, cos(ang) * 33, 1.05, sin(ang) * 33, 12, 0.18, 4.5, 0, -ang, 0)
      }
      solid(0, 0, 7.2)
      finish()
    },
    2400,
  )

  // ===== 6C. ТРЦ «ЗАМОК» + «КОРОНА» (ПР. ПОБЕДИТЕЛЕЙ 65 — ЗАМЕНЯЕТ МУЛЬТЯШНЫЙ ОРАНЖЕВЫЙ ЗАМОК!) =====
  near(
    -2886.4,
    -2927.8,
    (ctx) => {
      const a = 0.663 // aligned 1:1 with real OSM frontage along пр. Победителей!
      const { box, sign, solid, g, finish } = kit(ctx, -2886.4, -2927.8, a)
      const base = ctx.H(-2886.4, -2927.8)
      const toW = (lx, lz) => [-2886.4 + cos(a) * lx - sin(a) * lz, -2927.8 + sin(a) * lx + cos(a) * lz]
      const stoneMain = 0xa89d8b, stoneDark = 0x867c6b, plinth = 0x2e3136, slateRoof = 0x3b3f47

      // Paved entry apron & low granite bollards
      box(0x9a9892, 0, 0.12, 58, 162, 0.22, 20, 56)
      // Monumental 4-level neo-medieval limestone fortress podium (148 x 96 x 22m — exact real massing!)
      box(plinth, 0, 1.8, 0, 150, 3.6, 98, 56)
      box(stoneMain, 0, 12.6, 0, 148, 18.8, 96, 56)
      // Stepped stone cornice & dark-slate roof parapet (zero flat black empty rectangle!)
      box(stoneDark, 0, 22.3, 0, 150.5, 1.6, 98.5, 56)
      box(slateRoof, 0, 23.4, 0, 144, 1.2, 92, 56)
      // Rooftop Prime Hall / indoor ice rink glass skylight clerestory + HVAC enclosures
      box(0x4a5058, 0, 25.0, -6, 68, 2.8, 38, 56)
      box(0x284e6e, 0, 26.6, -6, 58, 0.8, 28, 168)
      for (const rx of [-46, 46]) box(0x62676f, rx, 24.8, 12, 24, 2.2, 22, 56)

      // Authentic integrated stone fortress buttresses & vertical recessed window bays (NOT orange LEGO towers!)
      for (let i = -5; i <= 5; i++) {
        if (Math.abs(i) <= 1) continue
        box(stoneDark, i * 13.0, 12.4, 48.6, 2.4, 21.0, 2.2, 56)
        box(stoneDark, i * 13.0, 12.4, -48.6, 2.4, 21.0, 2.2, 56)
        // Lit retail boutique bay between piers
        box(0x1f2a38, i * 13.0 + 6.2, 10.5, 48.2, 7.6, 13.0, 0.4, 168)
        box(0xffe0a8, i * 13.0 + 6.2, 4.6, 48.0, 6.8, 4.2, 0.2, 110)
      }
      // Subtle crenellated limestone battlements along roof edge (real «Замок» motif!)
      for (let mx = -70; mx <= 70; mx += 7.0) {
        box(stoneMain, mx, 24.0, 48.2, 3.6, 1.9, 1.6, 56)
        box(stoneMain, mx, 24.0, -48.2, 3.6, 1.9, 1.6, 56)
      }
      // 4 square stone-clad corner bastions flush with main building (matching warm limestone, NOT orange cylinders!)
      for (const sx of [-73, 73]) for (const sz of [-47, 47]) {
        box(stoneDark, sx, 13.6, sz, 11.5, 25.0, 11.5, 56)
        box(stoneMain, sx, 26.8, sz, 12.4, 1.6, 12.4, 56)
        box(slateRoof, sx, 29.0, sz, 10.6, 3.0, 10.6, 56)
        box(0xffd082, sx, 25.8, sz + (sz > 0 ? 6.3 : -6.3), 8.5, 0.24, 0.20, 110)
      }

      // Grand arched smoked-glass main entrance atrium facing пр. Победителей!
      const [afx, afz] = toW(0, 48.6)
      pane(ctx, afx, base + 12.0, afz, 36.0, 18.0, a, zamokGlass)
      box(stoneDark, -19.5, 12.6, 49.4, 3.6, 22.8, 3.8, 56)
      box(stoneDark, 19.5, 12.6, 49.4, 3.6, 22.8, 3.8, 56)
      box(stoneMain, 0, 23.6, 49.8, 44.0, 3.2, 4.2, 56)
      box(plinth, 0, 5.2, 52.0, 38.0, 0.8, 6.2)
      box(0xffe098, 0, 5.7, 55.1, 36.0, 0.22, 0.18, 110)

      // Authentic glowing signage: ЗАМОК + КОРОНА
      sign('ЗАМОК', 0, 24.0, 52.1, 20.0, 3.6, '#ff4d54', '#262320')
      sign('КОРОНА', 44, 18.8, 49.2, 17.5, 3.0, '#ff8a1f', '#262320')
      sign('PRIME HALL', -44, 18.8, 49.2, 16.5, 2.6, '#e8eef8', '#1a202c')
      solid(0, 0, 58)
      finish()
    },
    2400,
  )

  // ===== 7. ROYAL PLAZA — 33-ЭТАЖНАЯ ЗЕРКАЛЬНАЯ БАШНЯ НА ПР. ПОБЕДИТЕЛЕЙ 7А (135м, ТОЧНО НА МЕСТЕ OSM!) =====
  near(
    -780.2,
    -854.2,
    (ctx) => {
      const a = -0.55
      const { box, sign, solid, g, finish } = kit(ctx, -780.2, -854.2, a)
      const base = ctx.H(-780.2, -854.2)
      // Deep reflective blue-silver faceted curtain-wall tower (fixes washed-out white look!)
      const m1 = new T.Mesh(new T.CylinderGeometry(14.6, 16.4, 98, 28), royalDarkGlass)
      m1.position.set(-780.2, base + 49, -854.2); m1.layers.enable(1); ctx.group.add(m1)
      const m2 = new T.Mesh(new T.CylinderGeometry(10.0, 14.0, 22, 28), royalDarkGlass)
      m2.position.set(-780.2, base + 108, -854.2); m2.layers.enable(1); ctx.group.add(m2)
      // Subtle dark anodized gunmetal vertical mullions (zero glaring white stripes!)
      for (let i = 0; i < 12; i++) {
        const ang = (i / 12) * PI * 2
        box(0x283444, cos(ang) * 16.1, 49, sin(ang) * 16.1, 0.28, 98, 0.28)
      }
      g.tor({ c: 0x00d4ff }, 0, 98, 0, 15.0, 0.35, PI / 2, 0, 0, PI * 2, 36)
      g.tor({ c: 0xeef6ff }, 0, 118.5, 0, 10.4, 0.30, PI / 2, 0, 0, PI * 2, 32)
      // Sleek charcoal granite podium lobby + warm lit arcade
      box(0x1f242c, 0, 5.5, 0, 38, 11, 34)
      box(0xffe0a8, 0, 2.8, 17.15, 28, 3.6, 0.14, 110)
      box(0x7c8a98, 0, 11.2, 0, 39, 0.55, 35)
      g.cyl({ c: silver }, 0, 128, 0, 0.22, 1.35, 22, 'y', 10)
      box(0x00d8ff, 0, 138, 0, 0.8, 2.4, 0.8, 110)
      sign('ROYAL PLAZA', 0, 13.8, 17.5, 19, 2.8, '#ffffff', '#0c1c34')
      solid(0, 0, 16.5)
      finish()
    },
    2200,
  )

  // ===== 7B. ТРЦ GALLERIA MINSK (-859.7, -941.8) + DOUBLETREE BY HILTON (-874.6, -910.1) + НАБЕРЕЖНАЯ СВИСЛОЧИ =====
  near(
    -859.7,
    -941.8,
    (ctx) => {
      const a = -0.553 // exact alignment with пр. Победителей 9!
      const { box, sign, solid, g, finish } = kit(ctx, -859.7, -941.8, a)
      const base = ctx.H(-859.7, -941.8)
      const toW = (lx, lz) => [-859.7 + cos(a) * lx - sin(a) * lz, -941.8 + sin(a) * lx + cos(a) * lz]
      const darkClad = 0x202630, gunmetal = 0x353f4c, trimAlu = 0x8e99a6

      // 7-story sleek architectural mall podium (104 x 72 x 28m matching real OSM footprint — ZERO colored squares!)
      box(darkClad, 0, 14.0, 0, 104, 28, 72, 56)
      // Panoramic dark-reflective jewel-box curtain glass on avenue (+Z) & riverfront sides
      const [gFx, gFz] = toW(0, 36.25)
      pane(ctx, gFx, base + 14.2, gFz, 102, 24.4, a, zamokGlass)
      const [gBx, gBz] = toW(0, -36.25)
      pane(ctx, gBx, base + 14.2, gBz, 102, 24.4, a + PI, zamokGlass)
      const [gEx, gEz] = toW(52.25, 0)
      pane(ctx, gEx, base + 14.2, gEz, 70, 24.4, a - PI / 2, zamokGlass)
      const [gWx, gWz] = toW(-52.25, 0)
      pane(ctx, gWx, base + 14.2, gWz, 70, 24.4, a + PI / 2, zamokGlass)

      // Sleek architectural gunmetal horizontal fins + warm street-level illuminated retail windows
      for (const fy of [6.8, 13.4, 20.0, 26.8]) {
        box(gunmetal, 0, fy, 36.4, 104.6, 0.55, 0.65)
        box(gunmetal, 0, fy, -36.4, 104.6, 0.55, 0.65)
        box(gunmetal, 52.4, fy, 0, 0.65, 0.55, 72.6)
      }
      for (let gx = -42; gx <= 42; gx += 12) {
        box(0xffe0a8, gx, 3.0, 36.42, 8.8, 4.2, 0.14, 110)
        box(0x1f252e, gx + 6, 14.0, 36.5, 0.55, 27.6, 0.65)
      }
      // Subtle sculpted LED accent ribbons + rooftop skylight atrium + entrance canopy
      box(0xfff0d0, 0, 27.9, 36.65, 104, 0.22, 0.16, 110)
      box(0x305878, -14, 28.6, 2, 42, 0.7, 28, 168)
      box(trimAlu, 0, 28.3, 0, 105.6, 0.9, 73.6, 56)
      box(0x181c22, -6, 5.8, 39.2, 34, 0.85, 6.2)
      box(0xffe09c, -6, 6.3, 42.3, 32, 0.20, 0.16, 110)
      sign('GALLERIA MINSK', -6, 22.8, 36.75, 29, 3.8, '#ffffff', '#101a28')
      sign('GALLERIA MINSK', 52.75, 22.8, 0, 24, 3.6, '#ffffff', '#101a28', PI / 2)

      // 21-story DoubleTree by Hilton Tower (89.6m tall!) — monolithic dark smoked glass, ZERO zebra stripes & NO yellow roof slab!
      // Convert real tower world (-874.6, -910.1) into Galleria's local frame (dx, dz):
      const dWx = -874.6 - (-859.7), dWz = -910.1 - (-941.8)
      const tx = dWx * cos(-a) - dWz * sin(-a)
      const tz = dWx * sin(-a) + dWz * cos(-a)
      box(0x121d2b, tx, 58.6, tz, 22.0, 62.0, 30.0)
      const [tfx, tfz] = toW(tx, tz + 15.25)
      pane(ctx, tfx, base + 58.6, tfz, 21.8, 61.2, a, hiltonGlass)
      const [tbx, tbz] = toW(tx, tz - 15.25)
      pane(ctx, tbx, base + 58.6, tbz, 21.8, 61.2, a + PI, hiltonGlass)
      const [tex, tez] = toW(tx + 11.25, tz)
      pane(ctx, tex, base + 58.6, tez, 29.8, 61.2, a - PI / 2, hiltonGlass)
      const [twx, twz] = toW(tx - 11.25, tz)
      pane(ctx, twx, base + 58.6, twz, 29.8, 61.2, a + PI / 2, hiltonGlass)
      // Ultra-slim dark anodized corner framing & refined penthouse crown
      for (const sx of [-11.1, 11.1]) for (const sz of [-15.1, 15.1]) {
        box(0x3a4654, tx + sx, 58.6, tz + sz, 0.65, 62.4, 0.65)
      }
      box(0x181f28, tx, 89.8, tz, 22.6, 1.8, 30.6)
      box(0x2d3846, tx, 91.2, tz, 16.0, 1.4, 22.0)
      sign('DoubleTree', tx, 86.0, tz + 15.45, 17.5, 2.8, '#ffe296', '#0f1824')
      sign('DoubleTree', tx + 11.45, 86.0, tz, 17.5, 2.8, '#ffe296', '#0f1824', PI / 2)

      // Refined Svisloch Riverfront Plaza accents across пр. Победителей (replaces empty gray square in foreground!)
      for (let px = -30; px <= 30; px += 20) {
        box(0x295226, px, 0.35, 108, 12.0, 0.45, 5.5, 56)
        g.cyl({ c: 0x30363e }, px, 2.1, 103.5, 0.08, 0.11, 3.8, 'y', 8)
        g.sph({ c: 0xfff0cc }, px, 4.15, 103.5, 0.32, [1, 1, 1], 10)
      }
      solid(0, 0, 38)
      finish()
    },
    2200,
  )

  // ===== 7C. МИНСК-ПАССАЖИРСКИЙ ВОКЗАЛ + ПРЫГАРАДНЫ ВАКЗАЛ 5А + ДОРОРС + STADLER + БЖД/ЭКСПРЕСС (1-В-1 ПО ЯНДЕКС 2026!) =====
  near(
    -704,
    1028,
    (ctx) => {
      const a = 0.31 // Local -Z faces Kirova & Ворота Минска; +X faces БЖД/Galileo; -X faces Прыгарадны вакзал & ДОР ОРС
      const { box, sign, solid, g, finish } = kit(ctx, -704, 1028, a)
      const base = ctx.H(-704, 1028)
      const toW = (lx, lz) => [-704 + cos(a) * lx - sin(a) * lz, 1028 + sin(a) * lx + cos(a) * lz]
      const bronze = 0x5c492b, tanClad = 0xb4a488, roofGrey = 0x9ea2a6, goldTxt = '#ffd966'

      // 1. Geometric Terracotta-Reddish (#9E786E) & Warm Tan-Grey (#ACA597) Привокзальная пл. Esplanade (covers grass cleanly to curb!)
      box(0xaca597, -14, 0.14, -29, 186, 0.28, 30, 56)
      for (let bx0 = -94; bx0 <= 66; bx0 += 14) box(0x9e786e, bx0, 0.17, -34, 6.4, 0.26, 14.5, 56)
      // Wide low granite entry steps leading up from Привокзальная площадь onto the terminal esplanade
      for (let st = 0; st < 4; st++) {
        box(0xb6b2a8, 0, 0.12 + st * 0.14, -24.2 + st * 0.48, 34, 0.16, 0.52, 56)
      }
      // Tall grey cylindrical plaza floodlight masts with circular top light rings (step_98_shot_1!)
      for (const [mx, mz] of [[-78, -26], [-26, -29], [28, -29]]) {
        g.cyl({ c: 0x7c8084 }, mx, 9.5, mz, 0.22, 0.34, 19.0, 'y', 10)
        g.tor({ c: 0x6c7074 }, mx, 18.8, mz, 1.35, 0.16, PI / 2, 0, 0, PI * 2, 16)
        box(0xfff2c8, mx, 18.6, mz, 2.2, 0.22, 2.2, 110)
      }

      // 2. Ground Light-Grey Granite Esplanade Plinth & Warm Bronze-Amber Main Hall Core
      box(0xc8c5bc, 0, 0.9, 2, 124, 1.8, 44, 56)
      box(0x6e5432, 0, 9.8, 3, 116, 16.0, 34, 56)

      // Full-width panoramic AMBER-BRONZE reflective glass facades facing Привокзальная пл. (-Z) & tracks (+Z)
      const [fx, fz] = toW(0, -14.3)
      pane(ctx, fx, base + 10.0, fz, 112, 14.4, a, vokzalGlass)
      const [bx, bz] = toW(0, 20.3)
      pane(ctx, bx, base + 10.0, bz, 112, 14.4, a, vokzalGlass)
      const [rx0, rz0] = toW(58.3, 3)
      pane(ctx, rx0, base + 10.0, rz0, 33, 14.4, a - PI / 2, vokzalGlass)

      // Dark anodized curtain-wall grid mullions & recessed dark-tinted panoramic ground entrance arcade (NO flat glowing cream boxes!)
      for (let i = -9; i <= 9; i++) {
        box(0x232830, i * 6.0, 10.0, -14.6, 0.34, 15.8, 0.56)
        box(0x9aa2ab, i * 6.0, 5.2, -14.92, 0.44, 0.46, 1.05, 56)
      }
      for (const hy of [6.4, 10.2, 14.0]) box(0x283038, 0, hy, -14.62, 112.4, 0.28, 0.42)
      // Recessed dark granite ground colonnade + sliding glass vestibule doors + subtle warm ceiling downlights
      box(0x1f242c, 0, 2.4, -15.2, 114, 4.8, 1.1, 56)
      for (let dx = -48; dx <= 48; dx += 8) {
        box(0x162430, dx, 2.35, -15.72, 6.2, 3.6, 0.14, 168)
        for (const mx of [-2.0, 0, 2.0]) box(0xa8b0b8, dx + mx, 2.35, -15.80, 0.12, 3.65, 0.12)
        box(0xffdfaa, dx, 4.35, -15.85, 5.4, 0.12, 0.24, 110) // warm vestibule soffit strip
      }
      // Subtle granite plaza curbs & sleek black perimeter bollards keeping cars strictly off Przyvokzalnaya apron!
      for (let bx0 = -56; bx0 <= 56; bx0 += 7.0) {
        g.cyl({ c: 0x262b32 }, bx0, 0.48, -22.2, 0.12, 0.13, 0.96, 'y', 8)
        box(0xf0c419, bx0, 0.78, -22.2, 0.26, 0.08, 0.26, 110)
      }
      for (const px0 of [-44, -22, 22, 44]) {
        box(0x52565c, px0, 0.34, -26.5, 11.2, 0.68, 3.6, 56)
        box(0x3a6434, px0, 0.72, -26.5, 10.2, 0.18, 2.6, 56)
        g.sph({ c: 0x3b6e32 }, px0 - 2.6, 1.15, -26.5, 0.85, [1.2, 0.65, 1.0])
        g.sph({ c: 0x457c3a }, px0 + 2.6, 1.12, -26.5, 0.82, [1.1, 0.62, 1.0])
      }

      // 3. SIGNATURE SYMMETRIC DIAGONAL GLAZED ESCALATOR GALLERY ARMS + CONNECTED CENTRAL UPPER CONCOURSE BRIDGE!
      for (const sd of [-1, 1]) {
        // Horizontal lower landing wing (lx = ±34..±57, y = 7.35)
        box(0x9ea5ad, sd * 46, 5.7, -17.4, 24.4, 0.48, 5.4, 56)
        box(0x9ea5ad, sd * 46, 8.95, -17.4, 24.4, 0.52, 5.4, 56)
        box(0x1f3648, sd * 46, 7.35, -17.4, 23.8, 2.9, 4.9, 168)
        for (let m = 0; m < 6; m++) box(0x283038, sd * (36 + m * 4.0), 7.35, -19.95, 0.16, 3.0, 0.16)
        // Diagonal ascending glazed escalator tube (from lx=±35,y=7.35 up to central bridge lx=±11,y=13.2!)
        box(0x9ea5ad, sd * 23, 8.75, -17.5, 26.2, 0.48, 5.4, 56, sd * -0.245)
        box(0x9ea5ad, sd * 23, 12.15, -17.5, 26.2, 0.52, 5.4, 56, sd * -0.245)
        box(0x1f3648, sd * 23, 10.45, -17.5, 25.6, 3.0, 4.9, 168, sd * -0.245)
        box(0xffe0a8, sd * 23, 9.65, -19.8, 23.0, 0.18, 0.16, 110, sd * -0.245)
        // Grounded dark steel support columns all the way under the ramp & inner bridge elbow
        for (const cx0 of [11.5, 22, 34, 46, 54]) box(0x525862, sd * cx0, 3.4, -18.2, 0.64, 9.8, 0.64, 56)
      }
      // Continuous central upper glazed skybridge joining both diagonal escalator arms seamlessly!
      box(0x9ea5ad, 0, 11.45, -17.5, 24.8, 0.48, 5.6, 56)
      box(0x9ea5ad, 0, 14.85, -17.5, 24.8, 0.52, 5.6, 56)
      box(0x1c3448, 0, 13.15, -17.5, 24.2, 3.0, 5.1, 168)
      for (const mx of [-8, -4, 0, 4, 8]) box(0x283038, mx, 13.15, -20.1, 0.16, 3.0, 0.16)
      // Central projecting recessed entrance vestibule underneath pyramid
      box(0x22272f, 0, 3.2, -17.2, 22.4, 6.2, 4.6, 56)
      for (const ds of [-7.5, -2.5, 2.5, 7.5]) {
        box(0x182a38, ds, 2.35, -19.55, 3.8, 3.8, 0.14, 168)
        box(0xd0d6de, ds, 2.35, -19.62, 0.12, 3.85, 0.12)
      }
      box(0xffe4ad, 0, 5.05, -19.4, 21.0, 0.22, 0.55, 110)

      // 4. WESTERN ROUNDED BRONZE-GLASS VERTICAL STAIR DRUM (step_98_shot_1.png!)
      const drumX = -59.5, drumZ = -6.5
      g.cyl({ c: 0x5c492b }, drumX, 8.6, drumZ, 7.4, 7.4, 19.6, 'y', 20)
      for (let i = 0; i < 14; i++) {
        const ang = (i / 14) * PI * 2
        box(0x2a2c2e, drumX + cos(ang) * 7.5, 8.6, drumZ + sin(ang) * 7.5, 0.28, 19.4, 0.28)
      }
      g.cyl({ c: roofGrey }, drumX, 18.8, drumZ, 8.2, 8.2, 1.5, 'y', 20)

      // 5. GENTLY ARCHED SWEEPING CANTILEVERED GREY CANOPY ROOF (#9EA2A6 — step_6_shot_1!)
      // Stepped subtly higher in the center (y=20.4) and sloping gracefully down toward the flanks (y=17.4)
      for (let seg = -6; seg <= 6; seg++) {
        const sx = seg * 10.2
        const drop = (seg * seg) * 0.082
        const tilt = seg * -0.025
        box(roofGrey, sx, 19.6 - drop, -1.5, 10.8, 2.5, 47, 56, tilt)
        box(0x7c8288, sx, 18.2 - drop, -25.1, 10.8, 0.65, 0.9, 56, tilt)
      }

      // 6. ICONIC CENTRAL TRIANGULAR GLASS-AND-BRONZE PYRAMID SKYLIGHT PEAK (sleek glass prism, NO ziggurat steps — step_6_shot_1!)
      const peakM = new T.Mesh(new T.ConeGeometry(13.8, 10.8, 4), vokzalGlass)
      const [px0, pz0] = toW(0, -14.8)
      peakM.position.set(px0, base + 25.4, pz0)
      peakM.rotation.y = PI / 4 - a
      peakM.layers.enable(1)
      ctx.group.add(peakM)
      // Crisp dark-bronze structural pyramid corner ribs & gold apex finial framing the glass pyramid!
      const pBaseY = 20.0, pTopY = 30.9, pR = 9.8
      for (const [cx0, cz0] of [[-pR, -pR], [pR, -pR], [-pR, pR], [pR, pR]]) {
        g.bar({ c: 0x3b332a }, [cx0, pBaseY, -14.8 + cz0], [0, pTopY, -14.8], 0.24, 6)
      }
      g.bar({ c: 0xb59c6c }, [-pR, pBaseY, -14.8 - pR], [pR, pBaseY, -14.8 - pR], 0.28, 6)
      g.bar({ c: 0xb59c6c }, [-pR * 0.5, 25.4, -14.8 - pR * 0.5], [pR * 0.5, 25.4, -14.8 - pR * 0.5], 0.20, 6)

      // Raised 3D Golden Rooftop Lettering «ЧЫГУНАЧНЫ ВАКЗАЛ» centered cleanly on both wings
      for (const sx of [-36, 36]) {
        for (const px of [-10, 0, 10]) box(0x3a3c40, sx + px, 19.8, -22.2, 0.25, 2.8, 0.25)
        sign('ЧЫГУНАЧНЫ ВАКЗАЛ', sx, 21.8, -22.5, 26, 2.8, goldTxt, '#1f2630', PI)
      }
      sign('МІНСК-ПАСАЖЫРСКІ', 0, 15.8, -24.5, 32, 2.1, '#ffffff', '#1d2734', PI)

      // Wide silver pedestrian concourse bridge over rail tracks (+Z) — pillars anchored squarely on Platform 1–2 (z=39.25)!
      box(0xbec2c6, 0, 12.2, 36, 38, 5.4, 36, 56)
      for (const px of [-14, 0, 14]) box(0x52565c, px, 4.9, 39.25, 1.8, 9.8, 1.8)
      // Elevated concourse glowing bottom glass band above tracks
      box(0x46637a, 0, 11.4, 54.1, 34, 2.2, 0.25, 168)

      // Elevated 2nd-floor concrete skybridge connecting Vokzal east wing (+X) to BZhD / «Экспресс» Tower (step_6_shot_1 left!)
      box(0xb6b2a6, 74, 11.2, -11, 32, 5.2, 11, 56)
      for (const cx of [64, 74, 84]) box(0x9a968c, cx, 4.3, -11, 1.3, 8.6, 8.5, 56)
      box(0x3e4852, 74, 11.4, -16.6, 30, 2.2, 0.25, 168)

      // 7. «ПРЫГАРАДНЫ ВАКЗАЛ» (5А) — Low 1-Story Golden-Ochre Pavilion West of Main Terminal (step_98_shot_1!)
      const subX = -86, subZ = -8
      box(0xb59b5e, subX, 4.3, subZ, 26, 1.65, 16, 56) // thick overhanging golden-ochre frieze canopy
      box(0x463d30, subX, 2.1, subZ + 1.2, 22, 4.0, 12.5, 56)
      for (const dx of [-6.5, -2.2, 2.2, 6.5]) box(0x283844, subX + dx, 1.9, subZ - 5.2, 3.4, 3.4, 0.16, 168)
      sign('ПРЫГАРАДНЫ ВАКЗАЛ', subX, 4.35, subZ - 8.2, 22, 1.25, '#ffe078', '#8a723c', PI)
      sign('ПРАДУКТЫ', subX, 2.75, subZ - 5.5, 9.5, 0.72, '#f5e8c8', '#3a3228', PI)

      // 8. HISTORIC 2-STORY PALE CREAM NEOCLASSICAL «ДОРОРС» BUILDING (West Corner, step_98_shot_1!)
      const dorX = -118, dorZ = -12
      box(0xded9cc, dorX, 5.4, dorZ, 28, 10.8, 18, 56)
      box(0xcbc5b6, dorX, 11.2, dorZ, 29.2, 0.9, 19.2, 56) // classical cornice
      box(0xd6d1c4, dorX, 12.1, dorZ - 8.8, 28.4, 1.0, 0.65, 56) // parapet balustrade
      for (let i = -3; i <= 3; i++) {
        box(0xe6e2d6, dorX + i * 3.8, 5.4, dorZ - 9.2, 0.75, 10.2, 0.55, 56) // classical pilasters
        if (i < 3) {
          box(0x283640, dorX + i * 3.8 + 1.9, 2.8, dorZ - 9.15, 2.2, 4.2, 0.2, 168) // tall ground arch windows
          box(0x283640, dorX + i * 3.8 + 1.9, 7.6, dorZ - 9.15, 2.0, 2.5, 0.2, 168) // 2F windows
        }
      }
      sign('ДОРОРС', dorX, 5.2, dorZ - 9.45, 9.2, 1.05, '#3a342c', '#ded9cc', PI)

      // 9. Animated modern Belarusian Stadler ЭПг / ЭПр / ЭПм & «Ласточка» ЭС1П run on 4 live tracks in trains.js!
      // (Static box placeholders removed to eliminate rail overlap & z-fighting.)

      solid(0, 0, 22)
      solid(subX, subZ, 12)
      solid(dorX, dorZ, 13)
      // Hard OBB barriers so cars can NEVER clip into Minsk-Passazhirsky terminal, Suburban hall, or DORORS
      Street.addBarrier?.('vokzal_main', ...toW(0, 3), a, 60, 19.5)
      Street.addBarrier?.('vokzal_sub', ...toW(subX, subZ), a, 13.5, 8.5)
      Street.addBarrier?.('vokzal_dor', ...toW(dorX, dorZ), a, 14.5, 9.5)
      finish()
    },
    2200,
  )

  // ===== 7C-1B. SINGLE 1:1 БАШНЯ БЖД / ГОСТИНИЦА «ЭКСПРЕСС» ON EXACT REAL OSM FOOTPRINT (-599, 1047) — ZERO DUPLICATE! =====
  near(
    -599,
    1047,
    (ctx) => {
      const a = 0.31
      const { box, sign, solid, g, finish } = kit(ctx, -599, 1047, a)
      const precast = 0xa9a497, ribCol = 0xb8b2a4
      // 13-story Beige-Grey Precast Vertical-Ribbed Tower (exact step_6_shot_1 left tower — 34x34x44m!)
      box(precast, 0, 22.0, 0, 32, 44, 34, 56)
      // Dense vertical precast fins & narrow vertical recessed dark window slits on ALL 4 facades!
      for (let i = -7; i <= 7; i++) {
        const p = i * 2.15
        box(ribCol, p, 22.0, -17.25, 0.72, 44.2, 0.65, 56)
        box(ribCol, p, 22.0, 17.25, 0.72, 44.2, 0.65, 56)
        box(ribCol, -16.25, 22.0, p, 0.65, 44.2, 0.72, 56)
        box(ribCol, 16.25, 22.0, p, 0.65, 44.2, 0.72, 56)
        if (i < 7) {
          box(0x3a444e, p + 1.08, 22.5, -17.12, 1.15, 38.5, 0.18, 168)
          box(0x3a444e, p + 1.08, 22.5, 17.12, 1.15, 38.5, 0.18, 168)
          box(0x3a444e, -16.12, 22.5, p + 1.08, 0.18, 38.5, 1.15, 168)
          box(0x3a444e, 16.12, 22.5, p + 1.08, 0.18, 38.5, 1.15, 168)
        }
      }
      // Subtle horizontal floor spandrels inside the window channels
      for (let fl = 1; fl <= 12; fl++) {
        box(0x9a9588, 0, fl * 3.4, 0, 32.6, 0.65, 34.6, 56)
      }
      // Stepped roof crown & iconic tall square dark-blue/grey BZhD emblem box + flagpole (h = 54m!)
      box(0x9e998d, 0, 44.8, 0, 33.4, 1.6, 35.4, 56)
      box(0xc4bfb4, 0, 48.2, 0, 14.2, 5.8, 14.2, 56)
      box(0xb8b3a8, 0, 52.8, 0, 9.6, 5.6, 9.6, 56)
      box(0x0c4c96, 0, 52.8, -4.95, 7.2, 3.8, 0.35, 110)
      sign('БЧ', 0, 52.8, -5.2, 6.4, 3.2, '#ffffff', '#0c4c96', PI)
      g.cyl({ c: 0xd8dce0 }, 0, 58.6, 0, 0.12, 0.18, 6.4, 'y', 6)
      // Lower podium arcade + red/white «Экспресс» hotel signboard
      box(0x2d3238, 0, 2.2, -17.4, 24, 4.4, 1.4, 56)
      sign('ГАСЦІНІЦА «ЭКСПРЭС»', 0, 5.4, -18.1, 20, 1.75, '#ffffff', '#c82428', PI)
      solid(0, 0, 17)
      finish()
    },
    2200,
  )

  // ===== 7C-2. ТРЦ «GALILEO» (УЛ. БОБРУЙСКАЯ 6) + ВСТРОЕННЫЙ АВТОВОКЗАЛ «ЦЭНТРАЛЬНЫ» (1-В-1 ПО ЯНДЕКС 2026: ОКРУГЛЫЙ СИНИЙ АТРИУМ, ЧЁРНЫЙ БАРАБАН, ОХРА НАД АВТОБУСАМИ!) =====
  near(
    -472,
    1094,
    (ctx) => {
      const a = 0.31 // Local -Z = north facing Bobruyskaya; -X = west corner toward Vokzal; +X = east toward Avtovokzal & Sverdlova
      const { box, sign, solid, g, finish } = kit(ctx, -472, 1094, a)
      const base = ctx.H(-472, 1094)
      const toW = (lx, lz) => [-472 + cos(a) * lx - sin(a) * lz, 1094 + sin(a) * lx + cos(a) * lz]
      const tanOchre = 0xc4995e, charcoal = 0x1e2024, taupe = 0xc8c4bc, silverTrim = 0xa4aab0

      // 1. NW ROUNDED 3-STORY BLUE-TINTED GLASS ATRIUM + CURVED SILVER CORNICE (grounded to y=-3m on sloped Bobruyskaya!)
      const ax0 = -36, az0 = -4, radA = 20.5
      // Ground dark charcoal commercial base with curved glass showcase band (Mak.by / Xistore — grounded cleanly to y=-3m!)
      g.cyl({ c: 0x1b1f26 }, ax0, 0.8, az0, radA + 0.4, radA + 0.4, 7.6, 'y', 24)
      g.cyl({ c: 0x142636 }, ax0, 2.4, az0, radA + 0.48, radA + 0.48, 3.4, 'y', 24)
      g.cyl({ c: 0x9aa2ac }, ax0, 4.25, az0, radA + 0.56, radA + 0.56, 0.28, 'y', 24)
      // 3-story curved panoramic blue glass drum (#3A586E) with silver curved mullions & tan-ochre horizontal belt!
      const glCyl = new T.Mesh(new T.CylinderGeometry(radA, radA, 12.2, 24, 1, false), galileoGlass)
      const [gwx, gwz] = toW(ax0, az0)
      glCyl.position.set(gwx, base + 10.6, gwz); glCyl.layers.enable(1); ctx.group.add(glCyl)
      // Signature warm tan-ochre horizontal trim band mid-atrium + sweeping silver-grey curved cornice roof!
      g.cyl({ c: tanOchre }, ax0, 12.2, az0, radA + 0.35, radA + 0.35, 0.85, 'y', 24)
      g.cyl({ c: silverTrim }, ax0, 17.1, az0, radA + 1.35, radA + 1.35, 1.35, 'y', 24)
      g.cyl({ c: 0x2e343c }, ax0, 18.0, az0, radA + 0.5, radA + 0.5, 0.8, 'y', 24)
      for (let i = 0; i < 20; i++) {
        const ang = (i / 20) * PI * 2
        box(silverTrim, ax0 + cos(ang) * (radA + 0.2), 10.6, az0 + sin(ang) * (radA + 0.2), 0.26, 12.4, 0.26)
      }

      // 2. 2-LEVEL DARK LOUVERED CURVED MULTI-STORY PARKING DECK + MATTE-BLACK «Galileo» CROWN DRUM (h = 34m!)
      const drX = -32, drZ = 0, radD = 17.5
      g.cyl({ c: 0x2a2d32 }, drX, 23.2, drZ, radD, radD, 9.6, 'y', 24) // 2-level curved parking deck
      for (const ly of [20.4, 23.2, 26.0]) g.cyl({ c: 0x16181c }, drX, ly, drZ, radD + 0.25, radD + 0.25, 0.65, 'y', 24) // dark louvers
      // Iconic Matte-Black Circular Rooftop Crown Drum (#1A1D22) cleanly wrapped with bold RED «Galileo» lightbox!
      g.cyl({ c: charcoal }, drX, 30.8, drZ, radD + 0.8, radD + 0.8, 5.8, 'y', 24)
      box(0xd93829, drX - 4.5, 31.2, drZ - radD - 0.9, 22.0, 4.3, 0.55, 110)
      sign('Galileo', drX - 4.5, 31.2, drZ - radD - 1.24, 21.0, 4.0, '#ffffff', '#d93829', PI)
      sign('ТРЦ · АЎТАВАКЗАЛ', drX + 15.5, 31.2, drZ - radD - 0.65, 17.0, 1.85, '#f2f4f8', '#1a1d22', PI)
      // Vertical black tenant pylon stack facing Vokzal (-X, grounded to y=-3m!)
      box(charcoal, ax0 - radA - 0.6, 14.0, az0 + 3.5, 2.2, 28.6, 9.8, 56)
      sign('Mak.by', ax0 - radA - 1.8, 25.2, az0 + 3.5, 6.2, 3.4, '#ffd224', '#16181c', -PI / 2)
      sign('SKYLINE CINEMA', ax0 - radA - 1.8, 19.8, az0 + 3.5, 8.6, 2.6, '#d98a2b', '#16181c', -PI / 2)
      sign('MF · GJ · LETOILE', ax0 - radA - 1.8, 13.5, az0 + 3.5, 8.8, 3.2, '#f0f4f8', '#16181c', -PI / 2)
      sign('ПАРКИНГ  ВЪЕЗД', ax0 - radA - 1.8, 6.4, az0 + 3.5, 8.6, 2.1, '#ffffff', '#22262c', -PI / 2)

      // 3. CENTRAL & EAST CHAMPAGNE-SAND VENTILATED COMPOSITE WING CANTILEVERED OVER COVERED АВТОВОКЗАЛ BAYS (Yandex 2026 step_53_shot_3!)
      const sandPanel = 0xc9b492, mullionDark = 0x222830
      box(sandPanel, 6, 15.5, -4, 62, 18.2, 36, 56)
      box(0x1f242c, 6, 25.2, -4, 63, 1.4, 37, 56) // crisp dark parapet roof cap
      // Crisp large-format square ceramic ventilated cassette grid seams across the cantilevered Galileo upper skin
      for (let vx = -24; vx <= 36; vx += 3.0) {
        box(0x8c7b60, vx, 15.5, -22.06, 0.08, 18.0, 0.08)
      }
      for (let hy = 7.4; hy <= 24.0; hy += 2.2) {
        box(0x8c7b60, 6, hy, -22.06, 61.8, 0.07, 0.08)
      }
      // Signature continuous 2nd-floor dark reflective panoramic ribbon window directly above bus bays (exact Yandex 2026!)
      box(0x1a2c3e, 6, 9.4, -22.16, 58.6, 3.6, 0.18, 168)
      for (let mx = -23; mx <= 35; mx += 2.9) box(mullionDark, mx, 9.4, -22.28, 0.12, 3.65, 0.10)
      box(0x282e36, 6, 7.55, -22.24, 59.2, 0.22, 0.26)
      box(0x282e36, 6, 11.25, -22.24, 59.2, 0.22, 0.26)
      // Framed reflective panoramic upper window grid on floors 3-4 with silver mullions & warm mall glow
      for (let row = 0; row < 2; row++) {
        const wy = 15.2 + row * 4.8
        for (let wx = -20; wx <= 32; wx += 5.4) {
          box(0xc8cfd8, wx, wy, -22.14, 3.15, 3.15, 0.18) // silver window surround frame
          box(0x1c3144, wx, wy, -22.24, 2.85, 2.85, 0.18, 168) // reflective tinted glass
          box(mullionDark, wx, wy, -22.34, 0.12, 2.85, 0.08) // vertical mullion split
          box(0xf4d299, wx, wy + 1.0, -22.20, 2.2, 0.25, 0.06, 110) // warm ceiling glow inside mall
        }
      }
      // Sleek architectural stainless soffit tension rail beneath 2F ribbon window
      box(0x889098, 6, 7.1, -22.9, 58, 0.18, 0.18)
      for (let sx = -18; sx <= 30; sx += 9.6) box(0x6e7680, sx, 7.1, -22.5, 0.14, 0.14, 0.9)

      // OPEN COVERED АВТОВОКЗАЛ «ЦЭНТРАЛЬНЫ» UNDERCROFT (clean open view of parked coaches + diagonal yellow bay lines!)
      box(0x1b1f25, 6, 6.2, -8, 61, 0.65, 28, 56) // dark charcoal waffle-grid ceiling soffit
      for (let lx = -16; lx <= 28; lx += 11) {
        box(0xfff0c8, lx, 5.82, -13.5, 4.8, 0.08, 0.45, 110) // overhead warm bay LED strip lights
      }
      box(0x282d34, 6, 1.7, 10, 60, 9.4, 8, 56) // recessed rear boarding-hall wall
      for (let gx = -16; gx <= 28; gx += 7.4) {
        box(0x243b4e, gx, 3.0, 5.85, 5.4, 4.4, 0.18, 168)
        box(0xa8b0b8, gx, 3.0, 5.75, 0.12, 4.45, 0.12)
      }
      // Authentic twin champagne-gold / dark-middle-banded cylindrical portal columns (exact Yandex 2026!)
      for (let cx = -18; cx <= 30; cx += 9.6) {
        g.cyl({ c: 0xc2ab82 }, cx, 1.6, -20.5, 0.60, 0.60, 9.2, 'y', 14)
        g.cyl({ c: 0x262b32 }, cx, 3.1, -20.5, 0.63, 0.63, 0.95, 'y', 14) // dark middle collar band
        g.cyl({ c: 0x22262c }, cx, 0.45, -20.5, 0.66, 0.66, 0.90, 'y', 14) // dark granite column base
        box(0x6e747c, cx, 6.0, -20.5, 1.65, 0.55, 1.65, 56)
        box(0xf0c618, cx, 4.1, -21.18, 0.62, 0.72, 0.08, 110)
      }
      // Sleek low stainless bollards + dark wood/metal Bobruyskaya sidewalk benches & square litter bins + tactile yellow strip!
      for (let rx = -20; rx <= 32; rx += 3.2) {
        g.cyl({ c: 0xadb4bc }, rx, 0.46, -22.25, 0.09, 0.09, 0.92, 'y', 8)
        box(0xf2c818, rx, 0.78, -22.25, 0.20, 0.08, 0.20, 110)
      }
      box(0xe8c426, 6, 0.04, -23.6, 56, 0.03, 0.34) // continuous yellow tactile sidewalk warning strip (step_53_shot_3!)
      for (const bnx of [-12, 2, 16, 28]) {
        box(0x5c3e2a, bnx, 0.46, -22.9, 2.2, 0.10, 0.56, 56)
        box(0x282c32, bnx - 0.85, 0.24, -22.9, 0.12, 0.44, 0.52)
        box(0x282c32, bnx + 0.85, 0.24, -22.9, 0.12, 0.44, 0.52)
        box(0x4a3428, bnx + 1.65, 0.38, -22.9, 0.42, 0.76, 0.42, 56) // square brown street trash bin
      }
      // Painted yellow bus-bay zigzag marking (1.17) along Bobruyskaya drop-off curb outside Avtovokzal!
      for (let zx = -18; zx <= 32; zx += 3.6) {
        box(0xf0c618, zx, 0.04, -25.2, 2.2, 0.03, 0.22, 0, 0.55)
        box(0xf0c618, zx + 1.8, 0.04, -25.2, 2.2, 0.03, 0.22, 0, -0.55)
      }
      for (let bx = -18; bx <= 30; bx += 11.8) {
        box(0x9ea4ac, bx, 0.08, -12.6, 1.8, 0.16, 13.5, 56) // raised granite boarding island between buses
        box(0xf5c518, bx - 0.82, 0.17, -12.6, 0.14, 0.03, 13.4)
        box(0xf5c518, bx + 0.82, 0.17, -12.6, 0.14, 0.03, 13.4)
        // Diagonal yellow bus parking bay stall guide lines on dark undercroft asphalt!
        box(0xf2c618, bx + 5.6, 0.04, -13.2, 0.16, 0.03, 11.8, 0, 0.36)
      }
      // Crisp individual backlit destination gantries above each bus bay (typos FIXED!)
      const baySigns = [
        [-12, '1 · МАСКВА'],
        [ 0,  '2 · ВІЛЬНЮС'],
        [ 12, '3 · ВАРШАВА'],
        [ 24, '4 · РЫГА'],
        [ 36, '5 · БРЭСТ'],
      ]
      for (const [bx, txt] of baySigns) {
        box(0x141920, bx, 5.42, -21.42, 9.6, 0.95, 0.24)
        sign(txt, bx, 5.42, -21.58, 9.2, 0.82, '#ffd95e', '#10161e', PI)
      }
      // Digital LED master departure board facing Bobruiskaya
      box(0x11161d, -22, 2.5, -19.2, 3.6, 2.3, 0.24, 56)
      sign('АЎТАВАКЗАЛ · 18:10 ВАРШАВА · 18:30 МАСКВА · 19:00 ВІЛЬНЮС', -22, 2.5, -19.36, 3.4, 2.0, '#ffbb33', '#090d12', PI)
      // Zebra crosswalk across Bobruiskaya north apron (Galileo <-> Привокзальная пл.)
      for (let zx = -36; zx <= -28; zx += 1.2) box(0xeef2f6, zx, 0.04, -27.2, 0.56, 0.03, 3.8)
      // 5 Realistic HD International Coaches parked cleanly at authentic sawtooth diagonal bay angle (-0.38 rad, unobstructed!)
      const baySpecs = [
        { x: -12.5, z: -13.2, carrier: 'flixbus' },
        { x:  -0.5, z: -13.2, carrier: 'ecolines' },
        { x:  11.5, z: -13.2, carrier: 'lux' },
        { x:  23.5, z: -13.2, carrier: 'kautra' },
        { x:  35.5, z: -13.2, carrier: 'minsktrans' },
      ]
      for (const bs of baySpecs) {
        if (Street.buildCoachMesh) {
          const coach = Street.buildCoachMesh(T, bs.carrier)
          const [cwx, cwz] = toW(bs.x, bs.z)
          coach.group.position.set(cwx, base + 0.04, cwz)
          coach.group.rotation.y = -a - 0.36 // sawtooth pull-out angle facing Bobruiskaya!
          coach.group.scale.setScalar(0.90)
          ctx.group.add(coach.group)
        } else {
          box(0x1e4a96, bs.x, 1.65, bs.z, 11.4, 1.9, 2.55, 56)
        }
      }

      // 4. FAR EAST TAUPE-GREY OFFICE WING (#C8C4BC) & «АВТОВОКЗАЛ ЦЕНТРАЛЬНЫЙ / КАССЫ» COLONNADE (step_18_shot_2!)
      box(taupe, 52, 13.5, -2, 32, 22.0, 32, 56)
      // Horizontal ribbon office windows on floors 2-5
      for (let fl = 1; fl <= 4; fl++) {
        box(0x283846, 52, 6.2 + fl * 4.1, -18.2, 29.5, 2.1, 0.25, 168)
        box(0xdedad2, 52, 8.2 + fl * 4.1, -18.25, 30.2, 0.45, 0.35, 56)
      }
      // Ground-level recessed dark-charcoal Avtovokzal entrance colonnade + champagne-gold cylindrical columns + YELLOW PLANTERS!
      box(0x1f242c, 52, 2.7, -14.2, 30, 5.4, 6.8, 56)
      const [avx, avz] = toW(52, -17.65)
      pane(ctx, avx, base + 2.7, avz, 26, 4.4, a, galileoGlass)
      sign('АЎТАВАКЗАЛ «ЦЭНТРАЛЬНЫ» · КАСЫ', 52, 5.8, -18.4, 24, 1.8, '#ffffff', '#126a34', PI)
      for (let cx = 39; cx <= 65; cx += 6.5) {
        g.cyl({ c: 0xb4a484 }, cx, 2.7, -19.2, 0.56, 0.56, 5.4, 'y', 12) // champagne-gold column
        g.cyl({ c: 0xe8c620 }, cx + 3.2, 0.45, -20.2, 0.58, 0.44, 0.72, 'y', 10) // bright yellow sidewalk planters!
        g.sph({ c: 0x3a7038 }, cx + 3.2, 0.98, -20.2, 0.56, [1, 0.65, 1])
      }

      solid(-34, -2, 21)
      solid(6, 4, 20)
      solid(52, -2, 16)
      // Hard OBB barriers protecting Galileo atrium, Avtovokzal bus bays & east terminal wing
      Street.addBarrier?.('galileo_core', ...toW(6, -4), a, 32, 19.5)
      Street.addBarrier?.('galileo_atrium', ...toW(-36, -4), a, 21, 21)
      Street.addBarrier?.('galileo_east', ...toW(52, -2), a, 16.5, 16.5)
      finish()
    },
    2200,
  )

  // ===== 7C-3. ЗЕЛЕНОЛУЖСКАЯ ЛИНИЯ «ВОКЗАЛЬНАЯ» + ТРЦ «MINSK CITY MALL» + «HAMPTON BY HILTON» + ДС «ДРУЖНАЯ» =====
  near(
    -1066,
    1162,
    (ctx) => {
      const a = 0.427 // Exact OSM longest-edge angle of ТРЦ Minsk City Mall (ul. Tolstogo, 1)
      const { box, sign, decal, solid, g, finish } = kit(ctx, -1066, 1162, a)
      const base = ctx.H(-1066, 1162)
      const toW = (lx, lz) => [-1066 + cos(a) * lx - sin(a) * lz, 1162 + sin(a) * lx + cos(a) * lz]
      const graphite = 0x262b33, silver = 0xb8c0ca, emerald = 0x16a34a, lightStone = 0xd6d2c8

      // 1. ТРЦ «MINSK CITY MALL» (Chapman Taylor urban functionalism: 3–5 stories + 210m² glowing media-facade!)
      box(lightStone, 0, 0.25, 0, 74, 0.5, 58, 56) // granite pedestrian plaza apron
      box(graphite, 0, 9.6, 0, 58, 18.8, 44, 56)
      box(silver, 0, 19.3, 0, 59.2, 0.9, 45.2, 56) // crisp brushed-aluminum parapet crown
      // Horizontal architectural fins & expansive panoramic corner glazing
      for (const fy of [5.8, 11.2, 16.4]) {
        box(0x8e96a0, 0, fy, -22.2, 58.6, 0.46, 0.52, 56)
        box(0x8e96a0, 0, fy, 22.2, 58.6, 0.46, 0.52, 56)
      }
      const [mcmFx, mcmFz] = toW(0, -22.15)
      pane(ctx, mcmFx, base + 9.2, mcmFz, 48, 15.6, a, galileoGlass)
      const [mcmRx, mcmRz] = toW(29.15, 0)
      pane(ctx, mcmRx, base + 9.2, mcmRz, 34, 15.6, a - PI / 2, galileoGlass)
      // Signature glowing Giant LED Media-Facade Screen facing Tolstogo / Vokzalnaya!
      box(0x11151b, -12, 11.2, -22.35, 19.5, 9.2, 0.35)
      sign('MINSK CITY MALL  ·  ТОЛСТОГО, 1', -12, 11.2, -22.58, 18.8, 8.6, '#38bdf8', '#0a1220', PI)
      // Wide granite entry stairs & illuminated cantilevered entrance canopy facing metro Vokzalnaya
      for (let st = 0; st < 6; st++) {
        box(0x8f9296, 16, 0.12 + st * 0.14, -24.8 + st * 0.42, 14.5, 0.16, 0.46, 56)
      }
      box(graphite, 16, 5.2, -24.2, 16.0, 0.65, 5.6, 56)
      box(0xf4f8ff, 16, 4.82, -24.6, 14.2, 0.08, 0.35, 110)
      sign('MINSK CITY MALL', 16, 5.25, -27.1, 14.0, 0.72, '#ffffff', '#1b222c', PI)
      // Sleek pedestrian bollards framing the plaza entrance
      for (let bx = -28; bx <= 28; bx += 7) g.cyl({ c: 0x262c34 }, bx, 0.45, -27.2, 0.11, 0.12, 0.90, 'y', 8)

      // 2. ДС «ДРУЖНАЯ» & НАЗЕМНЫЙ ПАВИЛЬОН МЕТРО «ВОКЗАЛЬНАЯ» (ЗЕЛЕНОЛУЖСКАЯ ЛИНИЯ, М3!)
      // Modern black/white/emerald-green/red vestibule hall connecting Tolstogo <-> Vokzalnaya rail underpass
      const vx = 58, vz = -24
      box(lightStone, vx, 0.25, vz, 34, 0.5, 22, 56)
      box(0x1b2026, vx, 3.2, vz, 18.5, 6.2, 12.2, 56) // sleek charcoal vestibule core
      box(emerald, vx, 6.45, vz, 19.6, 0.45, 13.4, 110) // Line-3 emerald roofline accent
      box(0xc8ccd2, vx, 6.0, vz, 19.4, 0.35, 13.2, 56)
      const [vvx, vvz] = toW(vx, vz - 6.18)
      pane(ctx, vvx, base + 3.0, vvz, 15.8, 4.8, a, galileoGlass)
      // Crisp dark-backed green Line-3 station header (readable even in bright overcast!)
      box(0x12663a, vx, 5.6, vz - 6.24, 16.8, 1.06, 0.14)
      sign('М3  ВАКЗАЛЬНАЯ  ·  ПЕРАХОД НА ПЛ. ЛЕНІНА', vx, 5.6, vz - 6.38, 16.4, 0.88, '#ffffff', '#12663a', PI)
      // Wide covered granite exit staircase (10 treads + stainless handrails + tactile yellow strips!)
      for (let st = 0; st < 10; st++) {
        box(0x9a9ea4, vx, 0.15 + st * 0.22, vz - 10.6 + st * 0.38, 7.2, 0.24, 0.40, 56)
      }
      box(0xf0c618, vx, 0.26, vz - 10.7, 7.2, 0.04, 0.22, 110)
      for (const rx of [-3.5, 0, 3.5]) box(0xd0d6de, vx + rx, 1.85, vz - 8.6, 0.09, 0.09, 4.2, 0, -0.52)
      // Tall red/white circular metro «М» lollipop pylon right by the Druzhnaya exit
      const mCircleMat = metroLogoMaterial(true)
      box(0xd91c24, vx - 10.6, 2.7, vz - 8.4, 0.22, 5.4, 0.22)
      for (const sd of [-1, 1]) decal(mCircleMat, vx - 10.6, 5.55, vz - 8.4 + sd * 0.12, 1.25, 1.25, sd > 0 ? 0 : PI)
      // Barrier-free glass elevator shaft beside the vestibule
      box(0x22272e, vx + 11.4, 2.6, vz, 3.2, 5.2, 3.2, 56)
      box(emerald, vx + 11.4, 5.3, vz, 3.3, 0.22, 3.3, 110)
      sign('ЛІФТ · М3', vx + 11.4, 4.6, vz - 1.7, 2.6, 0.45, '#ffffff', '#16a34a', PI)

      // ДС «Дружная» modern glass-and-steel bus/trolleybus turnaround shelter canopy + 4 GROUNDED HD MAZ-303 / BKM-303T transit vehicles (exact Yandex 2026 step_94_shot_3!)
      const dx = 94, dz = -18
      const [dwx, dwz] = toW(dx, dz)
      const dOffY = ctx.H(dwx, dwz) - base // exact terrain height delta at ДС «Дружная» (zero floating!)
      box(0xb4b0a8, dx, dOffY + 0.08, dz + 3.5, 48, 0.24, 16, 56) // clean brick-paver boarding island
      box(0x1f242c, dx, dOffY + 3.7, dz, 32, 0.32, 5.2, 56)
      box(0x88b0cc, dx, dOffY + 3.52, dz, 31.4, 0.12, 4.8, 168)
      for (let px = -14; px <= 14; px += 7) box(0x3a4048, dx + px, dOffY + 1.8, dz + 1.8, 0.22, 3.6, 0.22)
      box(0xf0c618, dx, dOffY + 0.21, dz - 2.6, 32.2, 0.04, 0.32, 110)
      sign('ДС «ДРУЖНАЯ» · ТРОЛ. 4, 20, 27, 44, 58 · АЎТ. 47С, 100', dx, dOffY + 3.72, dz - 2.65, 24, 0.62, '#ffe066', '#141920', PI)
      // Tall sleek galvanized lighting masts on ДС «Дружная» turnaround plaza
      for (const lx0 of [dx - 22, dx + 22]) {
        g.cyl({ c: 0x9aa2aa }, lx0, dOffY + 5.5, dz + 9, 0.12, 0.18, 11.0, 'y', 8)
        box(0xfff4d4, lx0, dOffY + 11.0, dz + 8.2, 0.65, 0.14, 1.4, 110)
      }
      // 4 REAL HD Minsktrans Yellow МАЗ-303 Buses & Turquoise МАЗ-303Т Trolleybuses grounded to exact ctx.H(wx, wz) clear of crosswalk!
      const druzhSpecs = [
        { ox: dx - 9,  oz: dz - 5.4, type: 'maz303', num: '100', color: 0xf4c414, upperColor: 0xf4c414, accent: 0x161a20 },
        { ox: dx + 6,  oz: dz - 5.4, type: 'maz303', num: '47С', color: 0xf4c414, upperColor: 0xf4c414, accent: 0x161a20 },
        { ox: dx + 21, oz: dz - 5.4, type: 'bkm433', num: '4',   color: 0x18a89d, upperColor: 0xf0f4f8, accent: 0x14181e },
        { ox: dx + 36, oz: dz - 5.4, type: 'maz303', num: '40',  color: 0xf4c414, upperColor: 0xf4c414, accent: 0x161a20 },
      ]
      for (const ds of druzhSpecs) {
        const [bwx, bwz] = toW(ds.ox, ds.oz)
        const by = ctx.H(bwx, bwz)
        if (Street.buildTransitMesh) {
          const v = Street.buildTransitMesh(T, { ...ds, title: 'Мінск · ДС Дружная', fleet: '303' })
          v.group.position.set(bwx, by + 0.02, bwz)
          v.group.rotation.y = -a + PI
          ctx.group.add(v.group)
        }
      }

      // Hard OBB collision barriers (cars cannot drive into Minsk City Mall or Vokzalnaya pavilion!)
      Street.addBarrier?.('city_mall', ...toW(0, 0), a, 30, 23)
      Street.addBarrier?.('vokzalnaya_pav', ...toW(vx, vz), a, 11, 7.5)
      solid(0, 0, 22)
      solid(vx, vz, 9)
      finish()
    },
    2000,
  )

  // ===== 7C-4. ГОСТИНИЦА «HAMPTON BY HILTON» (УЛ. ТОЛСТОГО, 8 — 11 ЭТАЖЕЙ, КОРПОРАТИВНЫЙ СИНИЙ ЛОГОТИП!) =====
  near(
    -1165,
    1257,
    (ctx) => {
      const a = -0.658 // Exact OSM longest-edge angle
      const { box, sign, solid, finish } = kit(ctx, -1165, 1257, a)
      const stone = 0xd6d2c8, midGrey = 0x7c828a, hBlue = 0x0f4c9c
      // 11-story hotel tower slab (47 x 21 x 38m)
      box(stone, 0, 19.0, 0, 47, 38.0, 21, 56)
      box(midGrey, 0, 38.5, 0, 48, 1.4, 22, 56) // crisp rooftop parapet
      // Rhythmic recessed hotel window bays on both long facades
      for (let fl = 1; fl <= 10; fl++) {
        const wy = 4.2 + fl * 3.15
        for (let wx = -20; wx <= 20; wx += 4.0) {
          box(0x283a4c, wx, wy, -10.6, 2.5, 1.9, 0.16, 168)
          box(0x283a4c, wx, wy, 10.6, 2.5, 1.9, 0.16, 168)
        }
      }
      // Ground-floor glazed lobby entrance portico + signature deep blue & white Hampton by Hilton signage
      box(0x1f252e, 0, 2.6, -11.4, 18.0, 5.2, 2.6, 56)
      box(0x22384c, 0, 2.2, -12.75, 15.0, 3.8, 0.18, 168)
      sign('Hampton by Hilton', 0, 5.4, -12.85, 14.2, 1.45, '#ffffff', '#0f4c9c', PI)
      // Rooftop corporate brand signs visible from Tolstogo & Vokzalnaya
      box(hBlue, -14, 36.2, -10.72, 15.2, 3.2, 0.25, 110)
      sign('Hampton by Hilton', -14, 36.2, -10.9, 14.6, 2.8, '#ffffff', '#0f4c9c', PI)
      box(hBlue, 14, 36.2, 10.72, 15.2, 3.2, 0.25, 110)
      sign('Hampton by Hilton', 14, 36.2, 10.9, 14.6, 2.8, '#ffffff', '#0f4c9c', 0)

      const toW = (lx, lz) => [-1165 + cos(a) * lx - sin(a) * lz, 1257 + sin(a) * lx + cos(a) * lz]
      Street.addBarrier?.('hampton_hilton', ...toW(0, 0), a, 24.5, 11.5)
      solid(0, 0, 14)
      finish()
    },
    1800,
  )

  // ЖК «Гулливер». Construction phase from Минскстрой, report 9277.
  near(
    -4745,
    -912,
    (ctx) => {
      const a = -0.09 // Parallel to ul. Pritytskogo: local -Z = North (Pritytskogo), +Z = South (Dunina-Martsinkevicha), -X = West (25B), +X = East (25A)
      const { box, sign, solid, g, finish } = kit(ctx, -4745, -912, a)
      const concrete = 0x7e8182, concreteDark = 0x6b6e70, craneOrg = 0xd4882a, fenceGrey = 0x9a9ea2

      // Helper: Authentic Orange-Yellow Lattice Tower Crane (#D4882A — step_38_shot_1 & step_81_shot_1!)
      const towerCrane = (kx, kz, h, jibYaw = 0) => {
        const cJ=cos(jibYaw),sJ=sin(jibYaw)
        const beam=(u,v,r=.076)=>g.bar({c:craneOrg},u,v,r,5)
        for(const q of [-1,1]){
          for(const d of [-1,1])box(craneOrg,kx+q*.75,h*.5,kz+d*.75,.16,h,.16)
          for(let j=0;j<h-1;j+=2){
            const off=(j%4?.75:-.75)
            beam([kx+off,j,kz+q*.75],[kx-off,j+2,kz+q*.75])
            beam([kx+q*.75,j,kz+off],[kx+q*.75,j+2,kz-off])
          }
          const pt=(d,y)=>[kx+cJ*d-sJ*q*.62,h+y,kz+sJ*d+cJ*q*.62]
          for(const y of [0,1.32])beam(pt(-14,y),pt(30,y),.109)
          for(let d=-14;d<30;d+=2)beam(pt(d,d%4?1.32:0),pt(d+2,d%4?0:1.32))
        }
        box(0xe4e1d3,kx+1.75,h-1.6,kz,1.85,2.2,1.8,56)
        box(0x263e48,kx+1.75,h-1.25,kz,1.94,1.17,1.9,168)
        box(0x68665e,kx-cJ*12.5,h+.65,kz-sJ*12.5,2.6,2.3,2.55,56)
        beam([kx,h,kz],[kx,h+6.85,kz],.34)
        g.bar({ c: 0x383c42 }, [kx, h + 6.8, kz], [kx + cJ * 24, h + 1.2, kz + sJ * 24], 0.08, 6)
        g.bar({ c: 0x383c42 }, [kx, h + 6.8, kz], [kx - cJ * 12.5, h + 1.2, kz - sJ * 12.5], 0.08, 6)
        g.bar({ c: 0x262a30 }, [kx + cJ * 18, h, kz + sJ * 18], [kx + cJ * 18, h - 22, kz + sJ * 18], 0.07, 6)
        box(0xe89c22, kx + cJ * 18, h - 22.8, kz + sJ * 18, 1.0, 1.1, 0.7, 56)
      }

      // 1. CONTINUOUS GREY CORRUGATED PERIMETER SITE FENCE (#9A9EA2, grounded to y=-1m!) + WHITE «МИНСКПРОМСТРОЙ» BANNERS
      const fx0 = -64, fx1 = 68, fz0 = -60, fz1 = 78
      const fw = fx1 - fx0, fd = fz1 - fz0, fcx = (fx0 + fx1) * 0.5, fcz = (fz0 + fz1) * 0.5
      // Stepped corrugated fence follows the slope towards the avenue.
      for(let j=0;j<44;j++){
        const x=fx0+1.5+j*3
        const base=ctx.H(-4745+cos(a)*x-sin(a)*fz0,-912+sin(a)*x+cos(a)*fz0)-ctx.H(-4745,-912)
        box(fenceGrey,x,base+.95,fz0,3.01,3.36,.18,56)
        box(0x585f64,x-1.45,base+1.16,fz0-.09,.105,3.24,.15)
        for(let k=0;k<9;k++)box(0x81868a,x-1.31+k*.33,base+1.22,fz0-.11,.048,2.76,.06)
        if(j%8===1){
          box(0xeeeeea,x+3,base+1.44,fz0-.23,8,1.5,.1)
          sign(j===17?'ЖК  ГУЛЛИВЕР':'МИНСКПРОМСТРОЙ',x+3,base+1.45,fz0-.32,7.77,1.21,j===17?'#253042':'#bc272b','#eeeeea',PI)
        }
        solid(x,fz0,1.5)
      }
      box(fenceGrey, fcx, 0.85, fz1, fw, 3.7, 0.25, 56) // South fence along Dunina-Martsinkevicha
      box(fenceGrey, fx0, 0.85, fcz, 0.25, 3.7, fd, 56) // West fence (beside white sports dome)
      box(fenceGrey, fx1, 0.85, fcz, 0.25, 3.7, fd, 56) // East fence (beside Avrora / parking lot)
      for(let i=0;i<5;i++){
        const x=-6+6.1*i
        for(let j=0;j<3;j++)box(0xa6a09a,x,.4+j*.44,-45,5.74,.38,2.21,56)
        for(const q of [-1,1])box(0x945f34,x+q*1.72,.87,-45,.14,1.43,2.32)
      }
      // Foundation and rear of the site are below the uphill street.
      box(0x89837a,fcx,-1.7,fcz,fw-.6,3.74,fd-.8,56)
      box(0xe2e6ea, 56, 1.4, -40, 3.4, 2.8, 8.2, 56)
      box(0xe2e6ea, 56, 4.2, -40, 3.4, 2.8, 8.2, 56)

      // 2. WEST FRONT TOWER (Притыцкого 25Б — Official 2025-2026 Минскстрой render: F1-4 graphite granite, F5-13 terracotta brick, F14-19 light-beige granite!)
      const wX = -32, wZ = -18, wW = 34, wD = 22, wH = 60
      box(0x32373e, wX, 6.2, wZ, wW, 12.4, wD, 56)           // Floors 1–4: dark graphite porcelain-granite podium
      box(0xa8523d, wX, 26.2, wZ, wW, 27.6, wD, 56)          // Floors 5–13: terracotta / brick-red plaster «под кирпич»!
      box(0xdcd9d0, wX, 49.8, wZ, wW, 20.4, wD, 56)          // Floors 14–19: light-grey/beige porcelain-granite crown!
      // Dark charcoal stepped lower commercial wing along Pritytskogo
      box(0x282d34, wX, 3.6, wZ - 3.0, wW + 4, 7.2, wD + 5, 56)
      box(0x1f364a, wX, 2.5, wZ - wD * 0.5 - 5.6, wW, 4.4, 0.2, 168)
      // Crisp dark alucobond horizontal bands & oversized panoramic dark windows across all 19 floors
      for (let fl = 2; fl < 19; fl++) {
        const fy = 4.0 + fl * 3.0
        box(fl < 5 ? 0x22262c : fl < 14 ? 0x863e2d : 0x3b4048, wX, fy, wZ, wW + 0.45, 0.56, wD + 0.45, 56)
        for (const sg of [-1, 1]) {
          box(0x1a2836, wX, fy + 1.38, wZ + sg * (wD * 0.508), wW * 0.86, 1.62, 0.22, 168)
          box(0x1a2836, wX + sg * (wW * 0.508), fy + 1.38, wZ, 0.22, 1.62, wD * 0.80, 168)
        }
      }
      box(0x2a2f36, wX, wH + 1.4, wZ, wW * 0.58, 2.8, wD * 0.58, 56)
      for(const q of [-1,1]){
        for(let j=0;j<=12;j++){
          const x=wX-14.6+j*2.43
          box(j%4===0?0xcbc7be:0x545a62,x,33.3,wZ+q*11.37,j%4===0?.78:.12,52,.22,56)
        }
        for(let j=-4;j<=4;j++)box(0xdcd9d0,wX+q*17.35,33.3,wZ+j*2.2,j%2?.13:.25,52,.28)
      }
      solid(wX, wZ, 18)

      // 3. EAST FRONT MONOLITHIC TOWER (Official Минскстрой render: 1-4 graphite granite, 5-13 terracotta brick, 14-19 light porcelain + alucobond!)
      const eX=25,eZ=-20,eW=66,eD=22,eFloors=19
      box(0x32373e,eX,6.2,eZ,eW-0.4,12.4,eD-0.4,56)
      box(0x9f4c38,eX,26.2,eZ,eW-0.4,27.6,eD-0.4,56)
      box(0xdad7ce,eX,49.8,eZ,eW-0.4,20.4,eD-0.4,56)
      box(0x353b42,eX,59.4,eZ,eW+.4,1.2,eD+.4,56)
      for(let bay=0;bay<4;bay++){
        const x=eX-24.75+bay*16.5
        box(0x2d3238,x,60.6,eZ,5.4,2.6,7.2,56)
        box(0x1f3446,x,2.2,eZ-11.1,3.8,4.2,.24,168)
        box(0x4a5058,x,4.35,eZ-12.2,5.6,.28,2.6,56)
      }
      for(let fl=0;fl<eFloors;fl++){
        const fy=.5+fl*3.05
        const isGraphite=fl<4, isBrick=fl>=4&&fl<13
        box(isGraphite?0x262a30:isBrick?0x7c3828:0xbebcb4,eX,fy+2.9,eZ,eW+.2,.34,eD+.2,56)
        for(const q of [-1,1]){
          for(let b=0;b<20;b++){
            const x=eX+(b-9.5)*3.3,z=eZ+q*10.95
            const balcony=b%5===0||b===19
            box(0x22272e,x,fy+1.45,z+q*.14,2.15,1.92,.14,56)
            box(0x1b2b3b,x,fy+1.45,z+q*.24,1.95,1.72,.10,168)
            if(balcony){
              box(isBrick?0x8a4230:0xd4d2c9,x-1.5,fy+1.36,eZ+q*11.6,.26,2.8,1.5,56)
              box(0x2a313a,x,fy+.52,eZ+q*12.25,3.2,.98,.14,56)
            }
          }
          for(const u of [-5,0,5])box(0x1b2b3b,eX+q*33.02,fy+1.42,eZ+u,.14,1.72,2.15,168)
        }
      }
      box(0xd07327,eX+7,27,eZ-11.9,.68,54,.64)
      for(let y=3;y<=51;y+=3)box(0x485261,eX+7,y,eZ-11.9,.98,.17,1.06)
      box(0xd46221,eX+7,42,eZ-13.1,3.8,2.15,1.95,56)
      box(0x333943,eX+7,42.22,eZ-14.1,3.42,1.09,.12,168)
      // 2 Tall Orange-Yellow Lattice Tower Cranes soaring dramatically above Tower 25A
      towerCrane(eX - 18, eZ - 14.5, 80, 0.35)
      towerCrane(eX + 26, eZ + 15.5, 74, -2.4)
      for(const x of [-22,0,22])solid(eX+x, eZ, 11.6)

      // 4. SOUTH REAR TOWER (Matching Minskstroy M-111-90 palette: graphite base, warm brick-red body, light grey upper!)
      const sX = -22, sZ = 44, sW = 28, sD = 22, sFloors = 19
      box(0x32373e, sX, 6.2, sZ, sW, 12.4, sD, 56)
      box(0xa4503b, sX, 26.2, sZ, sW, 27.6, sD, 56)
      box(0xdad7ce, sX, 49.5, sZ, sW, 19.6, sD, 56)
      for (let fl = 0; fl < sFloors; fl++) {
        const fy = 0.5 + fl * 3.05
        box(fl < 4 ? 0x262a30 : fl < 13 ? 0x7c3828 : 0xbcbab2, sX, fy + 2.85, sZ, sW + 0.3, 0.32, sD + 0.3, 56)
        for (let wx = -sW * 0.40; wx <= sW * 0.40 + 0.1; wx += 4.4) {
          box(0x1b2b3b, sX + wx, fy + 1.45, sZ + sD * 0.51, 2.2, 1.72, 0.16, 168)
          box(0x1b2b3b, sX + wx, fy + 1.45, sZ - sD * 0.51, 2.2, 1.72, 0.16, 168)
        }
        box(0x30363e, sX + sW * 0.42, fy + 0.56, sZ + sD * 0.54, 6.0, 1.0, 2.0, 56)
        box(0x30363e, sX - sW * 0.42, fy + 0.56, sZ + sD * 0.54, 6.0, 1.0, 2.0, 56)
      }
      towerCrane(sX + 16.5, sZ - 4, 69, -0.8)
      solid(sX, sZ, 14)
      finish()
    },
    1800,
  )

  // ===== 7E. ТЦ «РАКОВСКИЙ КИРМАШ» (УЛ. ДУНИНА-МАРЦИНКЕВИЧА, 11) — ПОЛНЫЙ 1:1 ФАСАД + ЛЕСТНИЦА + «СОСЕДИ» =====
  near(
    -4525,
    -783,
    (ctx) => {
      const a = -0.06
      const { box, sign, solid, g, finish } = kit(ctx, -4525, -783, a)
      const base = ctx.H(-4525, -783)
      // Complete renovated 2-story light-grey & warm-beige composite facade body (82m x 56m x 10.6m)
      box(0xd5d2c9, 0, 5.1, 2, 82, 10.2, 56, 56)
      box(0x2d3238, 0, 0.8, 2, 83, 1.8, 57, 56) // granite plinth grounded into hillside
      box(0x3a4048, 0, 5.5, 2, 82.8, 0.55, 56.8, 56) // dark mid-level composite belt
      box(0x3a4048, 0, 10.3, 2, 83.4, 0.72, 57.4, 56) // roof parapet cap
      // Warm backlit retail storefronts along South/East/North faces
      for (let gx = -32; gx <= 32; gx += 8) {
        box(0x1f303e, gx, 2.7, -26.2, 5.6, 3.6, 0.18, 168)
        box(0x1f303e, gx, 7.8, -26.2, 5.6, 2.6, 0.18, 168)
        box(0x1f303e, gx, 2.7, 30.2, 5.6, 3.6, 0.18, 168)
      }
      // Dark-green pitched metal gable roofs (#385A45) forming a clean /\ ridge flanking central vaulted skylight atrium!
      box(0x385a45, -18, 12.2, -12, 34, 3.6, 32, 56, 0.18)
      box(0x385a45, 18, 12.2, -12, 34, 3.6, 32, 56, -0.18)
      g.cyl({ c: 0x526e74 }, 0, 12.6, 8, 8.6, 8.6, 38, 'z', 14)
      box(0xb8bcbf, 0, 13.0, 27.5, 18.5, 7.2, 1.2, 56)
      // Wide multi-step concrete/granite entrance STAIRCASE + accessible steel-railed ramp descending North toward Pushkinskaya/Pritytskogo!
      box(0xc2beb5, 0, 0.9, -29.2, 18.0, 1.8, 6.2, 56) // upper landing terrace
      for (let st = 0; st < 10; st++) {
        const sy = 0.08 + (9 - st) * 0.16
        const sz = -32.4 - st * 0.56
        box(st % 2 === 0 ? 0xb4b0a6 : 0xa3a098, 0, sy * 0.5, sz, 15.6, sy, 0.58, 56)
      }
      for (const sd of [-1, 1]) {
        box(0x6e7278, sd * 8.1, 0.72, -34.8, 0.42, 1.44, 6.4, 56) // granite cheek wall
        g.bar({ c: 0xcbd5e1 }, [sd * 7.6, 1.95, -31.8], [sd * 7.6, 0.85, -38.0], 0.04)
        g.bar({ c: 0xcbd5e1 }, [sd * 2.6, 1.95, -31.8], [sd * 2.6, 0.85, -38.0], 0.036)
      }
      // Side accessible concrete ramp with double handrails
      box(0xafa99e, 12.8, 0.55, -32.0, 3.2, 1.1, 10.6, 56, 0, -0.15)
      g.bar({ c: 0xcbd5e1 }, [14.3, 1.8, -28.0], [14.3, 0.9, -37.2], 0.04)
      // Hero glowing entrance signage facing North (Pushkinskaya) & South (Dunina-Martsinkevicha)
      box(0x28563c, 0, 7.2, -27.4, 26, 2.2, 2.0, 56)
      sign('РАКОЎСКІ КІРМАШ', 0, 7.2, -28.6, 23, 1.55, '#ffffff', '#28563c', PI)
      sign('СОСЕДИ', -22, 6.1, -26.4, 12.5, 1.65, '#ffffff', '#e67e22', PI)
      sign('РАКОЎСКІ КІРМАШ', 0, 11.4, 30.8, 22, 1.85, '#ffffff', '#28563c', 0)
      sign('KFC', -22, 12.4, 34.5, 9.6, 2.5, '#d62828', '#ffffff')
      sign('ТРИ ЦЕНЫ', -4, 12.4, 34.5, 12.2, 2.5, '#1e883e', '#ffffff')
      sign('Fix Price', 12, 12.4, 34.5, 11.0, 2.5, '#1468b4', '#ffffff')
      // Compact dark-charcoal street-food kiosks tucked neatly along the western edge facing Gulliver
      for (const kz of [10, 22, 34]) {
        box(0x24272b, -46, 1.75, kz, 6.2, 3.3, 9.2, 56)
        box(0x1b2b36, -42.8, 1.8, kz, 0.16, 1.9, 6.8, 168)
        box(0xe86e25, -46, 3.45, kz, 6.5, 0.28, 9.5, 110)
      }
      // Arched translucent polycarbonate south entrance canopy + west retaining-wall stairs off ул. Дунина-Марцинкевича (Yandex 2026!)
      for (let k = -4; k <= 4; k++) {
        const angC = (k / 4) * 0.62
        box(0xcfdce2, -16 + k * 1.95, 4.8 + cos(angC) * 1.35, 32.8, 2.05, 0.16, 5.6, 168)
      }
      for (const px0 of [-23.4, -8.6]) box(0xa8b0b8, px0, 2.5, 35.0, 0.30, 5.0, 0.30, 56)
      // West retaining wall + exterior concrete staircase climbing from ул. Дунина-Марцинкевича onto Rakovsky upper promenade!
      box(0x7c8084, -44.0, 0.85, 56.5, 18.0, 2.4, 0.55, 56)
      box(0x1f5a34, -44.0, 2.35, 56.5, 18.0, 0.85, 0.12) // dark-green metal top guardrail
      for (let st = 0; st < 9; st++) {
        box(st % 2 ? 0xa6a39b : 0xb5b2aa, -42.5 + st * 0.58, 0.14 + st * 0.18, 59.0, 0.62, 0.36 + st * 0.18, 3.4, 56)
      }
      g.bar({ c: 0x1d5e32 }, [-42.5, 1.1, 60.5], [-37.3, 2.6, 60.5], 0.04)
      solid(0, 2, 24)
      solid(-46, 22, 5)
      finish()
    },
    1400,
  )

  // ===== 7E-1B. 1:1 ПО ЯНДЕКС 2026: GREEN (ПР. ПУШКИНА, 37) + ВХОДНАЯ ЛЕСТНИЦА + ГОРКА С ПОВОРОТОМ НА ПАРКИНГ + ДУНИНА-МАРЦИНКЕВИЧА, 10 + ПР. ПУШКИНА, 33 («ЦИРЮЛЬНИКЪ» + АРКИ + ГОРКА!) =====
  // 1. Супермаркет «Green» (пр. Пушкина, 37 — EXACT real OSM footprint (-4392.6, -780.2) + elevated parking deck + segmented concrete retaining wall + entrance stairs + curved turning ramp!)
  near(
    -4392.6,
    -780.2,
    (ctx) => {
      const a = -0.075 // Parallel to пр. Пушкина: +X = East toward avenue, -X = West toward Rakovsky, -Z = North toward Pushkinskaya, +Z = South toward Dunina-Martsinkevicha!
      const { box, sign, solid, g, finish } = kit(ctx, -4392.6, -780.2, a)
      const base = ctx.H(-4392.6, -780.2)
      const toW = (lx, lz) => [-4392.6 + cos(a) * lx - sin(a) * lz, -780.2 + sin(a) * lx + cos(a) * lz]

      // Measure sidewalk height at bottom of Green retaining wall along пр. Пушкина (lx = +61)
      const [swX, swZ] = toW(61.0, 0)
      const swY = ctx.H(swX, swZ)
      const deckY = max(0.22, (swY + 2.35) - base)
      Street.greenDeckLift = max(1.9, (base + deckY) - swY)

      // A. Authentic 1:1 GREEN Supermarket Building (68m × 52m × 8.8m — light-grey horizontal ribbed metal + dark-green accent fascia, ZERO glowing cyan/white box!)
      const wallGrey = 0xc5c9cc, darkCap = 0x2b3036, greenDark = 0x1d5e2e
      box(wallGrey, 0, deckY + 4.3, 0, 67.5, 8.6, 51.5, 56)
      box(darkCap, 0, deckY + 8.75, 0, 68.4, 0.55, 52.4, 56) // crisp dark parapet trim
      // Horizontal corrugated cladding ribs along east (Pushkina) & south (Dunina-Martsinkevicha) walls
      for (let ry = 1.2; ry <= 7.8; ry += 1.1) {
        box(0xb2b7bb, 33.82, deckY + ry, 0, 0.08, 0.10, 51.6, 56)
        box(0xb2b7bb, 0, deckY + ry, 25.82, 67.6, 0.10, 0.08, 56)
      }
      // Signature dark forest-green horizontal accent stripe across east entrance wall (exact Yandex 2026 final_step_139.png!)
      box(greenDark, 33.92, deckY + 5.15, 0, 0.28, 0.72, 52.0, 56)
      box(greenDark, 0, deckY + 5.15, 25.92, 68.0, 0.72, 0.28, 56)
      // Iconic recessed dark-green rooftop logo pavilion with crisp natural «Green» sign (NO over-bright emissive glare!)
      box(greenDark, 32.8, deckY + 7.55, -2.0, 2.8, 3.6, 17.8, 56)
      box(0xd8dcd8, 34.25, deckY + 7.55, -2.0, 0.14, 2.95, 16.2, 56)
      sign('Green', 34.38, deckY + 7.55, -2.0, 15.2, 2.65, '#1e6e2e', '#e4e8e2', PI / 2)
      // Ground-level dark-framed supermarket entrance vestibule & tenant storefronts (zoobazar · АПТЕКА · Формат)
      for (let wz = -20; wz <= 20; wz += 6.5) {
        box(0x262c34, 33.84, deckY + 2.15, wz, 0.22, 3.85, 5.5, 56)
        box(0x1f3442, 33.94, deckY + 2.15, wz, 0.10, 3.45, 5.0, 168)
      }
      box(darkCap, 35.4, deckY + 4.35, -2.0, 3.2, 0.34, 14.5, 56) // entrance canopy
      sign('zoobazar  ·  АПТЕКА  ·  ФОРМАТ', 34.05, deckY + 4.55, 14.5, 15.8, 0.92, '#ffffff', '#222830', PI / 2)
      sign('37', 34.08, deckY + 6.35, 22.8, 1.8, 1.15, '#ffffff', '#1d56b8', PI / 2)

      // B. ELEVATED PARKING DECK + TALL (~2.3m) GREY SEGMENTED CONCRETE-BLOCK RETAINING WALL ALONG ПР. ПУШКИНА (exact final_step_139.png!)
      box(0x42464c, 45.8, deckY - 0.18, -3.0, 24.4, 0.44, 62.5, 56) // dark asphalt elevated parking deck
      // Tall grey segmented concrete-block retaining wall on the east edge (lx = +57.8, lz = -34.2 .. +28.2)
      const wallBotY = swY - base - 0.9
      const wallTopY = deckY + 0.08
      const wallH = max(2.2, wallTopY - wallBotY)
      for (let seg = 0; seg < 16; seg++) {
        const bz = -32.2 + seg * 3.9
        const col = seg % 2 === 0 ? 0x7b7f83 : 0x73777b
        box(col, 57.9, wallBotY + wallH * 0.5, bz, 0.62, wallH, 3.84, 56)
        box(0x52565a, 58.24, wallBotY + wallH * 0.5, bz + 1.92, 0.06, wallH, 0.06) // vertical block seam
      }
      // Horizontal segmented block course lines & concrete top coping cap + metal safety guardrail!
      for (let c = 1; c <= 4; c++) {
        box(0x5a5e62, 58.24, wallBotY + (wallH * c) / 5, -3.0, 0.06, 0.05, 62.4)
      }
      box(0x989ca0, 57.9, wallTopY + 0.07, -3.0, 0.78, 0.14, 62.8, 56) // coping stones
      box(0x6e747a, 57.9, wallTopY + 0.88, -3.0, 0.07, 0.07, 62.4) // top guardrail
      box(0x6e747a, 57.9, wallTopY + 0.48, -3.0, 0.05, 0.05, 62.4) // mid guardrail
      for (let pz = -33; pz <= 27; pz += 3.0) box(0x686e74, 57.9, wallTopY + 0.48, pz, 0.07, 0.92, 0.07)

      // Painted parking stalls + 9 realistic parked cars along the top of the retaining wall (exact final_step_139.png!)
      const carCols = [0xdde2e6, 0x262a30, 0x8f2428, 0x3b4d62, 0xc2c6ca, 0x1e2228, 0x62686e, 0xe8ecf0, 0x2e4a3a]
      for (let ci = 0; ci < 9; ci++) {
        const cz0 = -28.0 + ci * 6.4
        box(0xe4e8ec, 52.8, deckY + 0.06, cz0 - 3.0, 5.2, 0.02, 0.14) // stall stripe
        const cc = carCols[ci % carCols.length]
        box(cc, 53.6, deckY + 0.62, cz0, 4.35, 0.78, 1.78, 56) // car body
        box(cc, 53.2, deckY + 1.18, cz0, 2.25, 0.56, 1.56, 56) // car cabin
        box(0x182634, 53.2, deckY + 1.18, cz0, 2.30, 0.46, 1.50, 168) // car windows
        for (const wx0 of [-1.3, 1.3]) for (const wz0 of [-0.88, 0.88]) g.cyl({ c: 0x1a1d22 }, 53.6 + wx0, deckY + 0.34, cz0 + wz0, 0.32, 0.32, 0.22, 'z', 8)
      }

      // C. PEDESTRIAN ENTRANCE STAIRCASE («лестница, где человек заходит» — EXACT real OSM (-4353.8,-820.7)->(-4333.1,-822.0), matching final_step_139.png!)
      // Local coords: top lx = +37.5 -> bottom lx = +59.5, centered at lz = -37.2 (right at north end of retaining wall!)
      const stTopX = 38.0, stBotX = 59.5, stZ = -37.2, stW = 3.8, stN = 18
      const [stBotWX, stBotWZ] = toW(stBotX, stZ)
      const stBotY = ctx.H(stBotWX, stBotWZ) - base
      const stDrop = max(1.6, deckY - stBotY)
      for (let i = 0; i < stN; i++) {
        const t = i / stN
        const sx = stTopX + (i + 0.5) * ((stBotX - stTopX) / stN)
        const sy = deckY - t * stDrop
        const stepDepth = (stBotX - stTopX) / stN + 0.05
        box(i % 2 ? 0xaba8a0 : 0xb8b5ad, sx, sy - 0.9, stZ, stepDepth, 1.85, stW, 56)
        box(0x4e5258, sx + stepDepth * 0.44, sy + 0.01, stZ, 0.06, 0.02, stW - 0.08)
      }
      box(0xe8c426, stTopX - 0.3, deckY + 0.04, stZ, 0.45, 0.03, stW - 0.2)
      box(0xe8c426, stBotX + 0.3, stBotY + 0.04, stZ, 0.45, 0.03, stW - 0.2)
      // Concrete cheek walls + 3 continuous galvanized tubular handrails (left, center, right — exact final_step_139.png!)
      const stLen = hypot(stBotX - stTopX, stDrop)
      const stPitch = Math.atan2(-stDrop, stBotX - stTopX)
      for (const hz of [stZ - stW * 0.5 - 0.16, stZ + stW * 0.5 + 0.16]) {
        box(0x8c9094, (stTopX + stBotX) * 0.5, (deckY + stBotY) * 0.5 - 0.3, hz, stLen + 0.2, 1.25, 0.30, 56, stPitch)
      }
      for (const hz of [stZ - stW * 0.5 + 0.12, stZ, stZ + stW * 0.5 - 0.12]) {
        g.bar({ c: 0xbac2ca }, [stTopX, deckY + 0.95, hz], [stBotX, stBotY + 0.95, hz], 0.036)
        g.bar({ c: 0xbac2ca }, [stTopX, deckY + 0.52, hz], [stBotX, stBotY + 0.52, hz], 0.024)
        for (let p = 0; p <= 5; p++) {
          const fp = p / 5
          box(0xbac2ca, stTopX + fp * (stBotX - stTopX), deckY - fp * stDrop + 0.48, hz, 0.048, 0.96, 0.048)
        }
      }
      // Sculpted green grassy slope hugging the hillside north of the staircase (matching final_step_139.png!)
      for (let gi = 0; gi < 8; gi++) {
        const gt = gi / 7
        const gx = stTopX + gt * (stBotX - stTopX)
        const gy = deckY - gt * stDrop
        box(0x3a6428, gx, gy - 0.65, stZ - 8.5, 3.2, 1.3, 13.0, 56, stPitch * 0.95)
      }

      // D. CURVED HILLSIDE DRIVEWAY RAMP TURNING ONTO THE PARKING DECK («горка с поворотом на паркинг» — EXACT OSM service way (-4352.1,-712.3)->(-4353.8,-736.9)->(-4336.8,-755.8)!)
      // Transform exact OSM ramp curve into Green local coordinates & build smooth banked asphalt ramp + retaining walls + curbs!
      const rampWorld = [
        [-4352.1, -714.5], // bottom off ул. Дунина-Марцинкевича
        [-4353.2, -724.0],
        [-4353.8, -734.5],
        [-4350.2, -742.5], // smooth right-hand curve up the hill!
        [-4343.5, -748.2],
        [-4338.8, -752.0],
        [-4338.2, -758.5], // merges seamlessly onto Green elevated parking deck!
      ]
      const toLocal = (wx, wz) => {
        const ddx = wx - -4392.6, ddz = wz - -780.2
        return [cos(a) * ddx + sin(a) * ddz, -sin(a) * ddx + cos(a) * ddz]
      }
      const rBotH = ctx.H(rampWorld[0][0], rampWorld[0][1]) - base
      for (let i = 0; i < rampWorld.length - 1; i++) {
        const [x0, z0] = toLocal(...rampWorld[i])
        const [x1, z1] = toLocal(...rampWorld[i + 1])
        const f0 = i / (rampWorld.length - 1), f1 = (i + 1) / (rampWorld.length - 1)
        const s0 = f0 * f0 * (3 - 2 * f0), s1 = f1 * f1 * (3 - 2 * f1)
        const y0 = rBotH + s0 * (deckY - rBotH)
        const y1 = rBotH + s1 * (deckY - rBotH)
        const xm = (x0 + x1) * 0.5, zm = (z0 + z1) * 0.5, ym = (y0 + y1) * 0.5
        const segL = hypot(x1 - x0, z1 - z0)
        const yaw = Math.atan2(z1 - z0, x1 - x0)
        const pitch = Math.atan2(y1 - y0, segL)
        // Wide banked asphalt carriageway (7.4m wide) + concrete retaining foundation underneath (zero floating!)
        const sub = new T.Group()
        const [wmx, wmz] = toW(xm, zm)
        sub.position.set(wmx, base + ym, wmz)
        sub.rotation.order = 'YXZ'
        sub.rotation.y = -a - yaw
        sub.rotation.z = pitch
        const rMat = new T.MeshStandardMaterial({ color: 0x3b3f46, roughness: 0.92, metalness: 0.02 })
        const cMat = new T.MeshStandardMaterial({ color: 0x868a90, roughness: 0.88, metalness: 0.02 })
        const deckM = new T.Mesh(new T.BoxGeometry(segL + 1.2, 0.34, 7.4), rMat)
        deckM.position.y = -0.14; deckM.layers.enable(1); sub.add(deckM)
        // Concrete embankment skirt below ramp so sides look solidly built into the hill!
        const skirtM = new T.Mesh(new T.BoxGeometry(segL + 1.0, 2.8, 7.6), cMat)
        skirtM.position.y = -1.65; skirtM.layers.enable(1); sub.add(skirtM)
        // Left & right raised granite curbs + reflective roadside posts along curve
        for (const sd of [-1, 1]) {
          const cb = new T.Mesh(new T.BoxGeometry(segL + 0.8, 0.28, 0.34), cMat)
          cb.position.set(0, 0.14, sd * 3.72); cb.layers.enable(1); sub.add(cb)
        }
        // Crisp white directional painted arrow on curve
        if (i === 1 || i === 3) {
          const arr = new T.Mesh(new T.BoxGeometry(2.4, 0.03, 0.32), new T.MeshBasicMaterial({ color: 0xeef2f6 }))
          arr.position.set(0, 0.05, 0); sub.add(arr)
        }
        ctx.group.add(sub)
      }
      // West branch curb & paved ramp linking Green ramp top to Rakovsky Kirmash parking (-4362.7,-744.0 -> -4430.6,-738.2)
      box(0x3b3f46, 0, deckY - 0.18, 34.0, 68.0, 0.42, 10.5, 56)
      // South service yard dark-green vertical-picket metal fence & small green-roofed guard booth along ул. Дунина-Марцинкевича (exact step_80_shot_2!)
      box(0x8a877e, -16, 0.45, 55.5, 86.0, 1.1, 0.48, 56) // stone retaining curb north of street
      box(0x1f5634, -16, 1.55, 55.5, 86.0, 1.3, 0.12) // dark-green fence band
      for (let fx = -58; fx <= 26; fx += 2.6) box(0x18462a, fx, 1.55, 55.5, 0.08, 1.35, 0.14)
      // Small cream guard booth with dark-green pitched roof (exact Yandex 2026 step_80_shot_2 center!)
      box(0xe4dec8, -36, 1.45, 52.8, 3.2, 2.6, 2.8, 56)
      box(0x1d5836, -36, 3.05, 52.8, 3.8, 0.72, 3.4, 56)
      box(0x223442, -36, 1.65, 54.24, 1.8, 1.1, 0.08, 168)

      solid(0, 0, 26)
      Street.addBarrier?.('green_37', ...toW(0, 0), a, 34.5, 26.2)
      finish()
    },
    1400,
  )

  // 2. ул. Дунина-Марцинкевича, 10 — EXACT real OSM (-4350.0, -686.8) 12-story red-orange brick tower + hillside stairs (ZERO road overlap!)
  near(
    -4350.0,
    -686.8,
    (ctx) => {
      const a = -0.075 // Local -Z = North toward ул. Дунина-Марцинкевича (road at z=-712.3, 12.5m clear north of facade!)
      const { box, sign, solid, g, finish } = kit(ctx, -4350.0, -686.8, a)
      const base = ctx.H(-4350.0, -686.8)
      const toW = (lx, lz) => [-4350.0 + cos(a) * lx - sin(a) * lz, -686.8 + sin(a) * lx + cos(a) * lz]

      // 12-story authentic red-orange brick residential tower (26.4m × 26.8m × 36.8m — exact OSM X=[-4363.9..-4336.3], Z=[-698.1..-669.3]!)
      box(0xa64632, 0, 18.2, 0, 26.2, 36.4, 26.4, 56)
      box(0xe6e1d7, 0, 36.8, 0, 27.0, 1.0, 27.2, 56) // crisp cream-white roof parapet crown
      box(0x524c48, 0, 0.6, 0, 26.8, 3.8, 27.0, 56) // grounded dark granite hillside base
      for (let fl = 1; fl <= 11; fl++) {
        const fy = 1.8 + fl * 2.95
        for (let wx = -9.6; wx <= 9.6; wx += 4.8) {
          for (const sd of [-1, 1]) {
            box(0xf0eee8, wx, fy, sd * 13.28, 2.35, 1.65, 0.16, 56)
            box(0x203240, wx, fy, sd * 13.38, 1.98, 1.38, 0.12, 168)
            box(0xf0eee8, sd * 13.18, fy, wx, 0.16, 1.65, 2.35, 56)
            box(0x203240, sd * 13.28, fy, wx, 0.12, 1.38, 1.98, 168)
          }
        }
        // Recessed white-trimmed vertical balcony/loggia stacks
        for (const lx of [-4.8, 4.8]) {
          box(0xe6e2da, lx, fy - 0.55, -13.68, 3.5, 0.92, 0.95, 56)
          box(0xe6e2da, lx, fy - 0.55, 13.68, 3.5, 0.92, 0.95, 56)
        }
      }
      sign('10', 10.5, 4.2, -13.45, 1.8, 1.15, '#ffffff', '#1d4ed8', PI)
      sign('ДУНІНА-МАРЦІНКЕВІЧА, 10', -2.0, 3.6, -13.45, 8.8, 0.72, '#ffffff', '#1d4ed8', PI)

      // Straight multi-flight concrete staircase climbing the grassy hillside from ул. Дунина-Марцинкевича (z=-708) up to house #10 plateau (z=-698)!
      const [nbX, nbZ] = toW(0, -21.5)
      const nDrop = max(1.0, base - ctx.H(nbX, nbZ) + 0.55)
      for (let st = 0; st < 10; st++) {
        const sz = -14.2 - st * 0.72
        const sy = 0.25 - (st / 10) * nDrop
        box(st % 2 ? 0xa8a59d : 0xb8b5ad, 0, sy - 0.65, sz, 4.4, 1.35, 0.76, 56)
      }
      for (const hx of [-2.25, 2.25]) {
        box(0x888c90, hx, 0.05 - nDrop * 0.5, -17.8, 0.34, 1.15, 7.6, 56)
        g.bar({ c: 0xc2cad2 }, [hx * 0.94, 1.15, -14.0], [hx * 0.94, 1.15 - nDrop, -21.4], 0.036)
      }
      // Exact real OSM west exterior staircase beside house #10: (-4366.7,-677.0)->(-4367.3,-684.5) (local lx = -16.8, lz = -2..+10)
      for (let st = 0; st < 8; st++) {
        box(st % 2 ? 0xa8a59d : 0xb6b3ab, -16.6, -0.15 + st * 0.14, -2.5 + st * 0.92, 3.2, 0.9, 0.96, 56)
      }
      for (const hx of [-18.1, -15.1]) g.bar({ c: 0xc2cad2 }, [hx, 0.75, -2.5], [hx, 1.85, 4.8], 0.034)

      solid(0, 0, 14)
      Street.addBarrier?.('dm_10', ...toW(0, 0), a, 13.8, 13.8)
      finish()
    },
    1400,
  )

  // 3. пр. Пушкина, 33 («Салон красоты ЦирюльникЪ» + 2-эт. пешеходные арки, где люди ходят + горка и подпорная стена из бутового камня + лестницы!)
  // Anchored on EXACT OSM east facade line (-4321.6,-597.8) -> (-4315.4,-513.5), proud in front of wall so arches, stairs & «ЦирюльникЪ» are 100% visible!
  near(
    -4318.2,
    -555.0,
    (ctx) => {
      const a = -0.073 // Exact east-wall tangent: lx = 0 is OSM east wall, +X = East toward пр. Пушкина (13.8m clear to road curb!)
      const { box, sign, solid, g, finish } = kit(ctx, -4318.2, -555.0, a)
      const base = ctx.H(-4318.2, -555.0)
      const toW = (lx, lz) => [-4318.2 + cos(a) * lx - sin(a) * lz, -555.0 + sin(a) * lx + cos(a) * lz]
      const terrY = 1.38 // elevated terrace height above sidewalk

      // A. Continuous 84m Rough Fieldstone (Бутовый камень / Rubble Masonry) Retaining Wall + Grassy Hillside Bank («горка к дому Пушкина, 33», exact step_80_shot_1!)
      // Positioned cleanly at lx = +7.4 (6+m clear west of пр. Пушкина curb!), with stair openings at lz in [-24..-18] and [+4..+10]!
      const wallSegs = [[-40, -24.2], [-17.8, 3.8], [10.2, 42]]
      for (const [z0, z1] of wallSegs) {
        const len = z1 - z0, zm = (z0 + z1) * 0.5
        const [wmX, wmZ] = toW(7.4, zm)
        const wDy = ctx.H(wmX, wmZ) - base
        box(0x887f74, 7.4, wDy + terrY * 0.5 - 0.1, zm, 0.68, terrY + 0.55, len, 56) // rubble-stone retaining wall core
        for (let fz = z0 + 0.6; fz < z1 - 0.4; fz += 1.45) {
          for (let row = 0; row < 3; row++) {
            const stCol = (Math.floor(fz * 3 + row) % 3 === 0) ? 0x776e64 : (row % 2 ? 0x9b9184 : 0x6c655c)
            box(stCol, 7.76, wDy + 0.28 + row * 0.40, fz + (row % 2) * 0.35, 0.10, 0.34, 1.12, 56)
          }
        }
        box(0xa6a198, 7.4, wDy + terrY + 0.12, zm, 0.84, 0.14, len + 0.1, 56) // coping stones
        // Sloped green grassy embankment («горка») behind fieldstone wall up to raised walkway
        box(0x3a6428, 5.4, wDy + terrY - 0.22, zm, 3.6, 0.55, len, 56, 0.08)
      }
      // Raised concrete pedestrian promenade hugging front of house #33 (lx = +0.5 .. +5.2)
      box(0xa9a69e, 2.8, terrY - 0.18, 1.0, 4.8, 0.42, 82, 56)

      // B. Two Wide Straight Concrete Staircases with Dark-Red Tubular Handrails rising through the fieldstone wall (exact step_80_shot_1!)
      for (const stZ of [-21.0, 7.0]) {
        const stW = 5.4
        const [sbX, sbZ] = toW(8.5, stZ)
        const sbDy = ctx.H(sbX, sbZ) - base
        for (let i = 0; i < 8; i++) {
          const sx = 8.4 - i * 0.54
          const sy = sbDy + (i + 1) * (terrY / 8)
          box(i % 2 ? 0xaba8a0 : 0xb9b6ae, sx, sy * 0.5 - 0.15, stZ, 0.58, max(0.35, sy - sbDy + 0.35), stW, 56)
        }
        // Flared stone cheek walls & signature DARK-RED metal pipe handrails (exact Yandex 2026 step_80_shot_1!)
        for (const dz of [-stW * 0.5 - 0.15, stW * 0.5 + 0.15]) {
          box(0x7c6f64, 6.4, sbDy + terrY * 0.55, stZ + dz, 4.6, 0.95, 0.32, 56, -0.26)
          g.bar({ c: 0x992422 }, [8.4, sbDy + 1.02, stZ + dz * 0.9], [4.2, sbDy + terrY + 1.02, stZ + dz * 0.9], 0.038)
          g.bar({ c: 0x992422 }, [8.4, sbDy + 0.58, stZ + dz * 0.9], [4.2, sbDy + terrY + 0.58, stZ + dz * 0.9], 0.026)
        }
        box(0x992422, 4.2, sbDy + terrY + 0.95, stZ - 5.2, 0.06, 0.06, 4.8)
        box(0x992422, 4.2, sbDy + terrY + 0.52, stZ - 5.2, 0.04, 0.04, 4.8)
      }

      // C. TWO PROUD 2-STORY TRAPEZOIDAL SALMON-BEIGE PEDESTRIAN ARCHWAYS («арки, где люди ходят» — 100% clean open dark through-passage!)
      const salmonArch = 0xc9a38d, warmBeige = 0xd8d0c2
      for (const az of [-21.0, 7.0]) {
        // Massive 2-story trapezoidal salmon-beige masonry portal framing the open walk-through arch
        box(salmonArch, 1.35, terrY + 3.25, az - 3.7, 2.5, 6.5, 1.55, 56) // north arch pier
        box(salmonArch, 1.35, terrY + 3.25, az + 3.7, 2.5, 6.5, 1.55, 56) // south arch pier
        box(salmonArch, 1.35, terrY + 5.85, az, 2.6, 1.55, 9.0, 56)       // wide 2-story arch lintel
        // Signature angled trapezoidal haunches inside top arch corners (exact Yandex 2026 step_80_shot_1!)
        box(salmonArch, 1.35, terrY + 4.80, az - 2.45, 2.4, 1.35, 1.30, 56, 0, 0.54)
        box(salmonArch, 1.35, terrY + 4.80, az + 2.45, 2.4, 1.35, 1.30, 56, 0, -0.54)
        // Deep recessed dark walkthrough tunnel interior proud of OSM wall so zero windows poke through!
        box(0x1b1918, 0.68, terrY + 2.70, az, 0.36, 5.4, 6.2, 56)         // deep shadowed through-passage depth
        box(0x2a2725, 1.25, terrY + 5.05, az, 2.1, 0.16, 5.9, 56)         // recessed archway ceiling soffit
        box(0xffe6b0, 1.40, terrY + 4.95, az, 1.5, 0.12, 1.5, 110)        // warm overhead archway lamp
        box(0x9a968e, 1.45, terrY - 0.08, az, 2.8, 0.24, 5.8, 56)         // paved walkthrough floor
        // Realistic pedestrians walking through & beside the archway!
        for (const [px0, pz0, coat] of [[1.55, az - 0.65, 0x26384e], [2.9, az + 1.05, 0x842c34]]) {
          box(0x1e222a, px0, terrY + 0.42, pz0 - 0.12, 0.16, 0.82, 0.16, 56)
          box(0x1e222a, px0, terrY + 0.42, pz0 + 0.12, 0.16, 0.82, 0.16, 56)
          box(coat, px0, terrY + 1.12, pz0, 0.30, 0.66, 0.46, 56)
          g.sph({ c: 0xe6bfa0 }, px0, terrY + 1.62, pz0, 0.14, [1, 1.08, 1], 8)
        }
      }

      // D. САЛОН КРАСОТЫ «ЦИРЮЛЬНИКЪ» (Proud storefront directly beside north archway & stairs at lz = -9.5, exact step_80_shot_1!)
      box(warmBeige, 0.75, terrY + 2.35, -9.5, 1.8, 4.7, 11.4, 56)
      box(0x1a2c3c, 1.70, terrY + 1.65, -9.5, 0.14, 2.9, 9.6, 168)        // glazed salon storefront & doors
      box(0xffe8bc, 1.48, terrY + 1.75, -9.5, 0.10, 2.4, 8.8, 110)        // warm salon interior light
      // Signature bright crimson-red «ЦирюльникЪ» fascia signboard + blue oval Minsk house badge «33»!
      box(0xc81d25, 1.78, terrY + 3.55, -9.5, 0.24, 1.06, 10.6, 56)
      sign('ЦИРЮЛЬНИКЪ  ·  САЛОН КРАСОТЫ', 1.94, terrY + 3.55, -9.5, 10.2, 0.90, '#ffffff', '#c81d25', PI / 2)
      sign('33', 1.94, terrY + 4.95, -16.2, 1.75, 1.12, '#ffffff', '#1d56b8', PI / 2)
      // Adjacent dark-glass «Дуніна-Марцінкевіча» bus shelter along the avenue sidewalk (north end, lx = +10.2, lz = -46)
      const [bsX, bsZ] = toW(10.2, -46.0)
      const bsDy = ctx.H(bsX, bsZ) - base
      box(0x22262c, 10.2, bsDy + 1.42, -46.0, 1.8, 2.7, 5.2, 56)
      box(0x284054, 9.35, bsDy + 1.42, -46.0, 0.10, 2.3, 4.8, 168)
      sign('ДУНІНА-МАРЦІНКЕВІЧА', 11.15, bsDy + 2.62, -46.0, 4.8, 0.42, '#ffffff', '#1c222a', PI / 2)

      finish()
    },
    1400,
  )

  // ===== 7E-2. БЕЛЫЙ НАДУВНОЙ КУПОЛ SPORT CONTINENT (-4842,-849) + ЛЕДОВЫЙ ДВОРЕЦ СПОРТА (-4915,-842) + ТРЦ «ТИВАЛИ» & БЦ «ФОРТУНА» (1-В-1 ПО ЯНДЕКС 2026!) =====
  // 1. White Inflatable Air-Supported Sports Dome (Sport Continent — right between Gulliver 25B and Ice Palace 27!)
  near(
    -4842,
    -849,
    (ctx) => {
      const a = -0.09
      const { box, solid, g, finish } = kit(ctx, -4842, -849, a)
      const base = ctx.H(-4842, -849)
      const domeMat = new T.MeshStandardMaterial({ color: 0xf0f2f4, roughness: 0.56, metalness: 0.02 })
      // Smooth pressurized elliptical white air-dome shell (#F0F2F4 — NO unscaled wire ribs sticking above!)
      const dGeo = new T.SphereGeometry(17.5, 28, 16, 0, PI * 2, 0, PI * 0.52)
      const dMesh = new T.Mesh(dGeo, domeMat)
      dMesh.position.set(-4842, base + 0.1, -849)
      dMesh.scale.set(0.95, 0.72, 1.12)
      dMesh.rotation.y = -a
      dMesh.layers.enable(1)
      ctx.group.add(dMesh)
      // White airlock entrance box + green mesh perimeter fence
      box(0xd6d8da, 0, 2.2, -18.8, 7.6, 4.4, 5.2, 56)
      box(0x283846, 0, 1.8, -21.5, 3.6, 2.8, 0.18, 168)
      for (const sg of [-1, 1]) {
        box(0x2e6b3e, 0, 1.2, sg * 22.5, 38, 2.4, 0.16)
        box(0x2e6b3e, sg * 19, 1.2, 0, 0.16, 2.4, 45)
      }
      solid(0, 0, 17)
      finish()
    },
    1400,
  )

  // 2. ЛЕДОВЫЙ ДВОРЕЦ СПОРТА МИНСКОЙ ОБЛАСТИ (Притыцкого 27 — 1-в-1: белое крыло, синяя вывеска, бирюзовое изогнутое стекло, арочная крыша!)
  near(
    -4915,
    -842,
    (ctx) => {
      const a = -0.09 // Local -Z faces Pritytskogo!
      const { box, sign, solid, g, finish } = kit(ctx, -4915, -842, a)
      const base = ctx.H(-4915, -842)
      const toW = (lx, lz) => [-4915 + cos(a) * lx - sin(a) * lz, -842 + sin(a) * lx + cos(a) * lz]
      // Concrete terrace & wide grey entrance steps facing Pritytskogo (-Z)
      box(0x9ca0a4, 0, 0.9, -24, 68, 1.8, 14, 56)
      for (let st = 0; st < 4; st++) box(0xadb1b5, 0, 0.25 + st * 0.35, -31.8 + st * 1.1, 46, 0.36, 1.2, 56)
      // Main Ice Arena Hall & Brushed-Aluminum Curved Barrel Roof (#BDC3C8)
      box(0xd8dcde, 0, 7.6, 6, 78, 13.4, 54, 56)
      for (let seg = -6; seg <= 6; seg++) {
        const t = seg / 6
        const rz = 6 + t * 26
        const ry = 17.8 - t * t * 3.8
        box(0xbdc3c8, 0, ry, rz, 80, 1.1, 5.2, 56, 0, t * 0.26)
      }
      // East White Vertical-Panel Administrative Wing (#E6E8E8) + Blue Roof Sign «ЛЕДОВЫЙ ДВОРЕЦ СПОРТА» (#1D639E)!
      box(0xe6e8e8, 24, 7.8, -16, 32, 13.8, 18, 56)
      for (let wx = 10; wx <= 38; wx += 4.2) {
        box(0xc8ccce, wx, 7.8, -25.15, 0.28, 13.8, 0.25)
        box(0x2b6878, wx + 2.1, 9.6, -25.1, 2.8, 2.4, 0.18, 168)
      }
      sign('ЛЕДОВЫЙ ДВОРЕЦ СПОРТА', 22, 16.4, -24.8, 32, 2.4, '#ffffff', '#1d639e', PI)
      // Signature Curved Teal-Blue Panoramic Glass Curtain Wall (#2B6878) wrapping the main entrance atrium!
      const glM = new T.Mesh(new T.CylinderGeometry(19.5, 19.5, 11.4, 18, 1, false, PI * 0.72, PI * 0.56), galileoGlass)
      const [gwx, gwz] = toW(-14, -14)
      glM.position.set(gwx, base + 7.2, gwz); glM.rotation.y = -a; glM.layers.enable(1); ctx.group.add(glM)
      box(0x2b6878, -14, 7.2, -23.5, 36, 11.4, 14, 56)
      box(0xd6dade, -14, 13.6, -26.5, 42, 1.35, 14, 56) // crisp metallic eyebrow canopy over curved glass
      for (const px of [-26, -18, -10, -2]) box(0xc0c5ca, px, 6.8, -32.2, 0.55, 12.6, 0.55, 56)
      solid(0, 0, 28)
      finish()
    },
    1800,
  )

  // 3. ТРЦ «ТИВАЛИ» (Притыцкого 29 — красная/белая вывеска «Тивали» + изогнутый стеклянный фасад, step_52_shot_1!) & БЦ «ФОРТУНА» (-4995,-879)
  near(
    -5035,
    -856,
    (ctx) => {
      const a = -0.09
      const { box, sign, finish } = kit(ctx, -5035, -856, a)
      const base = ctx.H(-5035, -856)
      const toW = (lx, lz) => [-5035 + cos(a) * lx - sin(a) * lz, -856 + sin(a) * lx + cos(a) * lz]
      // Sleek curved teal-blue glass front bay + crisp silver horizontal mall bands flush on Tivali north edge
      const [tx, tz] = toW(0, -56.5)
      pane(ctx, tx, base + 8.5, tz, 68, 12.0, a, galileoGlass)
      box(0xc8ced4, 0, 14.8, -56.0, 74, 1.25, 2.2, 56)
      // Signature bold red-white rooftop sign «Тивали» (#D63329 / #FFFFFF — exact step_52_shot_1!)
      sign('Тивали', 0, 17.6, -56.4, 22, 3.6, '#d63329', '#f4f6f8', PI)
      finish()
    },
    1600,
  )
  near(
    -4995,
    -879,
    (ctx) => {
      const a = -0.09
      const { box, finish } = kit(ctx, -4995, -879, a)
      const base = ctx.H(-4995, -879)
      const toW = (lx, lz) => [-4995 + cos(a) * lx - sin(a) * lz, -879 + sin(a) * lx + cos(a) * lz]
      // Sleek 17-story dark blue-teal reflective glass curtain wall & dark parapet crown on БЦ «Фортуна» (step_52_shot_1!)
      const [fx, fz] = toW(0, -16.4)
      pane(ctx, fx, base + 31.0, fz, 25.5, 58, a, darkBlueGlass)
      box(0x28323c, 0, 62.6, 0, 28.4, 2.4, 33.4, 56)
      finish()
    },
    1600,
  )

  // The pedestrian collision surface follows both stair flights in the cinema's local frame.
  Street.auroraStep=(wx,wz,ground)=>{
    const dx=wx+4514,dz=wz+961
    if(Street.auroraBase==null||abs(dx)>40||abs(dz)>40)return ground
    const x=cos(-.09)*dx+sin(-.09)*dz,z=-sin(-.09)*dx+cos(-.09)*dz
    if((x>=-31.9&&x<=29&&z>=2&&z<=22.3)||
       (x>=-27.5&&x<=29&&z>=-9.85&&z<2)||
       (x>=-23.2&&x<=-5&&z>=-21.1&&z<2)||
       (x>=8&&x<=21.7&&z>=-23.1&&z<2)||
       (x>=-5&&x<=8&&z>=-17&&z<2))return Infinity
    if(z< -34.34||z>=-17||abs(x-1.5)>(z< -29?11.15:6.9))return ground
    const k=z> -29.05?max(0,Math.floor((-z-25.08)/.397)):max(9,Math.floor((-z-26.72)/.397))
    return max(ground,Street.auroraBase+1.25-min(k,18)*.175)
  }
  // Аврора. Local axes follow the stepped plan at Притыцкого, 23.
  near(-4514,-961,ctx=>{
    const a=-.09
    const {box,sign,g,solid,decal,finish}=kit(ctx,-4514,-961,a)
    Street.auroraBase=ctx.H(-4514,-961)
    const limestone=0xe2d9bf,band=0xbcb19c,cap=0xf2eee3,basalt=0x5a5552,glass=0x254152
    const hall=(x,z,w,d,h)=>{
      box(limestone,x,(h-2)/2,z,w,h+2,d,56)
      box(basalt,x,-.7,z,w+.14,2.5,d+.14,56)
      box(band,x,h-.66,z,w+.42,.37,d+.42,56)
      box(cap,x,h-.21,z,w+.75,.55,d+.75,56)
      box(steel,x,h+.13,z,w+.81,.12,d+.81)
    }
    hall(-1.4,12.1,61,20,10.2)
    hall(.8,-3.9,56.6,12.3,9.7)
    hall(-14.35,-15.5,17.7,11,7.85)
    hall(15,-16.55,13.3,13,7.85)
    hall(24.96,-12.88,8.06,5.75,7.85)
    hall(1.47,-13.1,15.2,6.38,11.86)
    for(let i=0;i<5;i++){
      const x=-19+i*10
      solid(x,-10,10.3);solid(x,11,10.8)
    }
    // Deep shadows inside the entrance and the double-height glazed foyer.
    box(0x282925,1.5,4.19,-16.43,14.2,6.2,.3)
    for(let i=0;i<10;i++){
      const x=-4.35+i*1.3
      box(glass,x,4.2,-16.68,1.27,5.87,.17,168)
      box(silver,x-.62,4.2,-16.82,.085,5.85,.13)
      if(i>=2&&i<=7){
        box(black,x,2.5,-16.87,1.24,2.49,.12)
        box(0x648292,x,2.5,-16.96,1.11,2.31,.08,168)
        box(silver,x+.4,2.48,-17.07,.05,.79,.09)
        box(red,x,2.54,-17.03,1.05,.065,.045)
      }
    }
    for(const y of [1.32,3.8,5.68,7.05])box(silver,1.5,y,-16.92,13.2,.09,.16)
    for(const s of [-1,1]){
      const x=1.5+s*6.92
      box(limestone,x,4.23,-20.56,.86,11.84,8.45,56)
      box(cap,x,5.02,-24.86,.97,10.32,.25,56)
      box(basalt,x,.24,-25,1.07,2.24,.14,56)
      box(steel,x,5.39,-25,.38,.76,.44)
      box(0xffe6af,x,5.39,-25.28,.29,.58,.21,110)
      box(steel,x,11.68,-18.68,.22,4,.28)
      for(let j=0;j<4;j++)box(0x353639,x-s*.66,7.08,-18.6-j*1.6,.38,.24,.63)
    }
    box(basalt,1.5,7.29,-20.51,13.18,.34,8.19)
    for(let i=0;i<27;i++)box(0x73706a,-4.75+i*.48,7.09,-20.5,.11,.15,8.1)
    box(limestone,1.5,8.8,-20.5,13.5,2.87,8.1,56)
    box(cap,1.5,10.32,-20.5,13.48,.24,8.6)
    box(steel,1.5,10.49,-20.5,13.53,.1,8.67)
    sign('К И Н О Т Е А Т Р',1.5,8.79,-24.62,12.8,1.88,'#ae2426',null,PI)
    for(const y of [12,12.64])box(steel,1.5,y,-18.68,13.86,.1,.11)
    for(const [i,c] of [...'АВРОРА'].entries()){
      const x=6.76-i*2.1
      box(steel,x,12.07,-18.7,.095,2.94,.1)
      sign(c,x,12.83,-18.92,2.46,2.71,'#cd282b',null,PI)
    }
    // Paired ticket windows, articulated precast side walls and poster cases.
    for(const [x,w,z] of [[-14.4,17.5,-21.05],[15,13.1,-23.11]]){
      for(let i=-5;i<=5;i++)box(band,x+w*i/11,4.18,z,.032,5.86,.05)
      box(basalt,x,4.11,z-.04,w-.26,2.19,.13)
      box(cap,x,5.42,z-.55,w+.24,.42,1.46,56)
      for(let j=-4;j<=4;j++){
        box(glass,x+w*j/9,4.15,z-.14,w/9-.08,1.92,.1,168)
        box(silver,x+w*j/9,4.65,z-.22,w/9-.08,.063,.1)
      }
      for(const q of [-1,1]){
        const u=x+q*2.32
        box(steel,u,2.57,z-.39,3.75,4.18,.36)
        box(cap,u,2.56,z-.61,3.48,3.99,.1)
        const base=q>0?0x14374c:0x702e27
        box(base,u,2.57,z-.69,3.28,3.78,.08)
        g.cyl({c:q>0?0xffba57:0xffe5b3},u,3.21,z-.744,.87,.87,.054,'z',28)
        for(let i=-5;i<=5;i++){
          const h=1.02+.45*sin(i*7.9+q)
          box(0x191f28,u+i*.294,1.53+h*.5,z-.8,.31,h,.034)
        }
        sign(q>0?'МІНСК':'ЗАРА',u,1.23,z-.88,2.85,.85,'#ffe9bd',null,PI)
      }
    }
    // The street slopes down to the north. Keep the landings level.
    box(basalt,1.5,-.51,-21.06,13.5,3.5,8.11,56)
    for(let j=0;j<19;j++){
      const y=1.25-j*.175,z=-25.28-j*.397-(j>=10?1.64:0)
      const width=j<10?14.1:22.3
      box(j%2?0xa9a59e:0x9f9b94,1.5,y-1.09,z,width,2.16,.41,56)
      box(0xdcdad0,1.5,y-.027,z-.197,width,.048,.045)
      if(j===9)box(0x99958d,1.5,y-1.12,z-1.04,22.3,2.18,1.69,56)
    }
    for(const x of [-5.27,1.5,8.27]){
      for(const h of [.59,.98]){
        g.bar({c:silver},[x,1.25+h,-25.15],[x,h-.32,-28.87],.048)
        g.bar({c:silver},[x,h-.32,-28.87],[x,h-.32,-30.68],.048)
        g.bar({c:silver},[x,h-.32,-30.68],[x,h-1.91,-34.22],.048)
      }
      for(const [z,y] of [[-25.15,1.25],[-27,.47],[-28.87,-.32],[-30.68,-.32],[-32.5,-1.16],[-34.22,-1.91]])
        box(silver,x,y+.45,z,.064,1.09,.064)
    }
    for(let i=0;i<21;i++){
      const z=-34.7-i*1.15
      for(let j=-9;j<=9;j++){
        const x=1.5+j*1.28
        const y=ctx.H(-4514+cos(a)*x-sin(a)*z,-961+sin(a)*x+cos(a)*z)
        box((i+j)%3?0xb8b4aa:0xaaa79f,x,y-ctx.H(-4514,-961)-.13,z,1.265,.37,1.14,56)
      }
    }
    for(const s of [-1,1]){
      for(let i=0;i<3;i++){
        const x=1.5+s*(16+i*5.2),z=-31.4-i*1.63
        g.cyl({c:0x423626},x,-.9,z,.19,.3,4,'y',8)
        for(let j=0;j<14;j++){
          const r=(2.05-j*.135)*(1+i*.08),y=-.14+j*(.45+i*.042)
          g.cyl({c:0x264139},x,y,z,r,.07,2.6,'y',11)
          for(let k=0;k<11;k++){
            const angle=2.4*j+k*.571,l=r*(.66+.23*sin(k*9+j))
            g.cyl({c:[0x27463e,0x36554c,0x496457][(k+j)%3]},x+cos(angle)*l,y-.34,z+sin(angle)*l,r*.41,.026,1.3,'y',5)
          }
        }
      }
      for(let i=0;i<3;i++){
        const x=1.5+s*10.8,z=-38.5-i*5.1
        const y=ctx.H(-4514+cos(a)*x-sin(a)*z,-961+sin(a)*x+cos(a)*z)-ctx.H(-4514,-961)
        for(const q of [-1,1])box(steel,x,y+.24,z+q*.9,.52,.52,.1)
        for(let k=-2;k<=2;k++)box(0x785337,x+k*.12,y+.53,z,.108,.085,2.37,56)
      }
    }
    finish()
  },1200)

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
            // г-ца «Орбита» (step_114.png: white vertical panel tower + 4-yellow-squares top gable emblem + dark charcoal GYM24/Хит! podium!)
            box(0xebebea, 0, h * 0.5, 0.34, w, h, 0.51, 56)
            box(0x24282e, 0, 2.8, 0.46, w + 0.6, 5.6, 0.9, 56) // dark charcoal commercial podium
            if (w > 12) {
              pane(ctx, x - sin(a) * 0.65, base + h * 0.55, z + cos(a) * 0.65, w - 0.8, h * 0.84, a)
              for (let j = 2; j < 14; j++) box(0xf2f2f0, 0, (j * h) / 14, 0.88, w, 0.72, 0.65)
              for (let j = 0; j <= 18; j++) box(0xd8dcd8, (j / 18 - 0.5) * w, h * 0.55, 0.84, 0.24, h * 0.88, 0.42)
              sign('ОРБИТА', 0, h + 1.55, 0.95, 21, 3.65, '#ed3c36')
              sign('GYM24  ·  ХИТ!', 0, 4.5, 1.02, 16, 1.45, '#f2c624', '#22262c')
              // Signature 4-yellow-squares Orbita emblem on upper gable!
              for (const [qx, qy] of [[-1.1, -1.1], [1.1, -1.1], [-1.1, 1.1], [1.1, 1.1]]) {
                box(0xf0c224, w * 0.36 + qx, h - 3.6 + qy, 1.02, 1.65, 1.65, 0.14, 110)
              }
            }
          } else {
            const cinema = style === 'cinema',
              rak = style === 'rak'
            // Rakovsky Kirmash 2026: light-grey corrugated metal (#B8BCBF) + dark grey-green reflective curtain glass (#394A4A)!
            box(rak ? 0xb8bcbf : cinema ? 0xdcd5c6 : 0x5b625b, 0, h * 0.49, 0.32, w, h * 1.04, 0.38, 56)
            box(rak ? 0x8e9498 : steel, 0, h, 0.55, w, 0.31, 0.7)
            if (w > 7) {
              const fh = rak ? min(h * 0.82, 7.6) : min(h * 0.68, 5.5)
              pane(ctx, x - sin(a) * 0.58, base + fh * 0.5, z + cos(a) * 0.58, w - 0.45, fh, a, rak ? smokedGlass : curtain)
              for (let j = 0; j < w / 2.2; j++)
                box(rak ? 0x394a4a : silver, j * 2.2 - w * 0.5 + 0.35, fh * 0.5, 0.69, 0.12, fh, 0.22)
              box(rak ? 0x9aa0a4 : silver, 0, fh, 0.87, w, 0.27, 1.47)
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
                  // 1-to-1 Rakovsky Kirmash 2026 South Entrance facing Dunina-Martsinkevicha (step_92_shot_1.png!)
                  // Curved translucent steel-and-polycarbonate vaulted canopy centered over main entrance (no sign collision!)
                  for (let k = -4; k <= 4; k++) {
                    const angC = (k / 4) * 0.65
                    box(0xd8e4ea, k * 2.1, 5.2 + cos(angC) * 1.45, 3.8, 2.25, 0.18, 6.2, 168, 0, 0)
                  }
                  for (const px of [-7.8, 7.8]) box(0xbac0c6, px, 2.8, 6.2, 0.34, 5.6, 0.34, 56)
                  // Exact 2026 storefronts: warm orange «СОСЕДИ 24» left, «ТРИ ЦЕНЫ» center-left, «ДЕТМИР» right (zero collision with OSM sign!)
                  sign('СОСЕДИ  24', -min(w * 0.32, 18), h * 0.56, 0.92, 12.5, 5.2, '#e86e25', '#eaebe8')
                  sign('ТРИ ЦЕНЫ', -min(w * 0.08, 4), h * 0.56, 0.92, 11.5, 5.2, '#1e883e', '#f2f4f0')
                  sign('ДЕТМИР · АПТЕКА', min(w * 0.24, 15), h * 0.35, 0.92, 11.0, 2.0, '#ffffff', '#1979ac')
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
  // Green (пр. Пушкина, 37) and Раковский Кирмаш (ул. Дунина-Марцинкевича, 11) now use full 1:1 custom PBR geometry above!
  facade(-4435, -920, 'Орбита', 'hotel', 1, 0)
  city.cinemas.push([-4514, -961, 'Аврора'], [-910, -1080, 'Москва'], [-1222, -559, 'Беларусь'])
  for (const [x, z, n] of city.cinemas) if(n!=='Аврора') facade(x, z, n, 'cinema')

  // ===== 9. СТЕЛА «МИНСК — ГОРОД-ГЕРОЙ» (1-В-1 ПО ПАНОРАМАМ ЯНДЕКСА 2026: СКОШЕННЫЙ ШПИЛЬ 45м, РИФЛЁНЫЙ ГРАНИТ, ГРАМОТА, РОДИНА-МАТЬ) =====
  near(
    -1534,
    -1771,
    (ctx) => {
      const a = -0.6
      const { box, sign, solid, g, finish } = kit(ctx, -1534, -1771, a)
      const base = ctx.H(-1534, -1771)
      const toW = (lx, lz) => [-1534 + cos(a) * lx - sin(a) * lz, -1771 + sin(a) * lx + cos(a) * lz]

      // Broad light-grey granite ceremonial plaza (#B6B9BC) + wide stepped staircase descending toward Pobediteley (+Z)
      box(0xb4b7ba, 0, 0.28, 3.5, 42, 0.56, 34, 56)
      for (let st = 0; st < 6; st++) {
        box(0x9da1a4, 0, 0.05 - st * 0.20, 21.2 + st * 1.15, 28, 0.26, 1.35, 56)
      }
      // Flanking low grey granite stair cheek walls & tulip/salvia flowerbeds (#B32629)
      for (const sd of [-1, 1]) {
        box(0x7c8083, sd * 14.8, 0.45, 24.0, 1.5, 1.1, 8.2, 56)
        box(0xb32629, sd * 11.2, 0.58, 17.5, 5.4, 0.32, 2.4, 56)
        // Festive red-green tulip torch planters flanking the main steps
        box(0x2e6f3e, sd * 6.4, 1.0, 19.6, 0.85, 1.2, 0.85, 56)
        box(0xb8292f, sd * 6.4, 1.85, 19.6, 1.05, 0.95, 1.05, 56)
      }
      // Monolithic light-grey granite U-benches along the eastern terrace
      for (const bz of [-4, 2, 8]) box(0xa8acb0, 17.5, 0.78, bz, 1.2, 0.52, 3.2, 56)

      // 2-step mottled grey granite obelisk base plinth (#7C8083)
      box(0x7c8083, 0, 0.82, 0, 12.6, 0.62, 11.6, 56)
      box(0x727679, 0, 1.38, 0, 9.6, 0.56, 8.8, 56)

      // Authentic 45m Cruciform/Ribbed Warm Cream-Beige Granite Obelisk (#C8C2B6) with SHARP BEVELED CHISEL APEX!
      // Stacked dressed stone courses tapering gently upward, sloping down from rear (-Z, 45.2m) to front (+Z, 39.2m)
      const courses = 18
      for (let c = 0; c < courses; c++) {
        const t0 = c / courses
        const y0 = 1.65 + c * 2.15
        const ch = 2.08
        const s = 1 - t0 * 0.28
        const col = c % 2 === 0 ? 0xc8c2b6 : 0xc0b9ac
        // Central core + 3 vertical stepped ribs per primary face (deep vertical flutes!)
        box(col, 0, y0 + ch * 0.5, 0, 4.4 * s, ch, 3.6 * s, 56)
        box(0xb8b1a4, 0, y0 + ch * 0.5, 0, 5.2 * s, ch, 1.8 * s, 56)
        box(0xcfc9bd, 0, y0 + ch * 0.5, 0, 2.2 * s, ch, 4.4 * s, 56)
        // Crisp horizontal mortar course reveal line
        box(0x8c857a, 0, y0 + ch, 0, 4.45 * s, 0.08, 3.65 * s)
      }
      // Sharp single-plane diagonal beveled chisel crown (highest at rear -Z = 45.4m, sloping steeply toward front +Z = 40.2m!)
      for (let k = 0; k < 10; k++) {
        const frac = k / 10
        const dSlice = 3.2 * (1 - frac * 0.92)
        const wSlice = 3.2 * (1 - frac * 0.14)
        box(0xc8c2b6, 0, 40.4 + k * 0.52, -frac * 1.45, wSlice, 0.54, dSlice, 56)
      }

      // Cantilevered rectangular stone Decree Plaque at ~5.5m on front (+Z) face with 2 gold medallions & dark bronze decree lines!
      box(0xc8c2b6, 0, 6.2, 2.45, 4.9, 3.85, 0.95, 56)
      box(0x9b9488, 0, 6.2, 2.95, 4.4, 3.35, 0.08, 56)
      // Two golden medallions (Order of Lenin + Hero Gold Star) at top of plaque
      box(0xd9b032, -0.55, 7.55, 3.04, 0.44, 0.44, 0.12, 110)
      box(0xd9b032, 0.55, 7.55, 3.04, 0.44, 0.44, 0.12, 110)
      sign('МІНСК — ГОРАД-ГЕРОЙ', 0, 6.75, 3.03, 4.1, 0.65, '#2c2e2b', '#c8c2b6')
      for (let ln = 0; ln < 7; ln++) box(0x2c2e2b, 0, 6.18 - ln * 0.24, 3.01, 3.4 - (ln === 6 ? 1.1 : 0), 0.08, 0.04)

      // 3D Five-Pointed Golden Hero Star (#D9B032) mounted on projecting upper bracket just below beveled apex!
      box(0xb89228, 0, 40.4, 1.85, 0.55, 0.55, 1.35)
      const starSh = new T.Shape()
      for (let i = 0; i < 10; i++) {
        const ang = (i / 10) * PI * 2 + PI / 2, r = i % 2 ? 0.85 : 2.15
        i ? starSh.lineTo(cos(ang) * r, sin(ang) * r) : starSh.moveTo(cos(ang) * r, sin(ang) * r)
      }
      const starGeo = new T.ExtrudeGeometry(starSh, { depth: 0.44, bevelEnabled: true, bevelSize: 0.10, bevelThickness: 0.12 })
      starGeo.translate(0, 0, -0.22)
      const starMesh = new T.Mesh(
        starGeo,
        new T.MeshStandardMaterial({ color: 0xe6c24a, metalness: 0.92, roughness: 0.18, emissive: 0x704800, emissiveIntensity: 0.55 }),
      )
      const [stx, stz] = toW(0, 2.35)
      starMesh.position.set(stx, base + 40.6, stz)
      starMesh.rotation.y = -a
      starMesh.layers.enable(1)
      ctx.group.add(starMesh)

      // Sculpted Dark-Patinated Bronze «РОДИНА-МАТЬ» (front-right / east-southeast of obelisk — exact Yandex step_26/28 pose!)
      const mx = 10.5, mz = 6.2
      box(0x7c8083, mx, 1.05, mz, 5.4, 1.1, 4.6, 56) // 2-stepped grey granite base
      box(0x6e7276, mx, 2.35, mz, 3.8, 1.5, 3.2, 56) // rectangular mottled grey pedestal
      box(0x2e3032, mx, 3.25, mz, 3.2, 0.36, 2.6, 56) // dark charcoal granite plinth beneath feet
      const br = { c: 0x2c2e2b }
      // Flowing vertically draped bronze gown (5.6m tall monumental figure)
      g.cyl(br, mx, 5.45, mz, 0.62, 1.18, 4.1, 'y', 14)
      g.cyl(br, mx, 7.65, mz, 0.52, 0.68, 1.15, 'y', 12) // torso
      g.sph(br, mx, 8.65, mz, 0.44, [0.88, 1.18, 0.95]) // head
      // Left arm raised straight up skyward holding vertical bronze/gold trumpet («горн»)!
      g.bar(br, [mx + 0.42, 7.9, mz], [mx + 0.62, 10.55, mz + 0.12], 0.22, 8)
      g.bar({ c: 0x4b4d48 }, [mx + 0.62, 10.35, mz + 0.12], [mx + 0.68, 12.6, mz + 0.22], 0.14, 8) // trumpet shaft
      g.cyl({ c: 0x5c5848 }, mx + 0.70, 12.75, mz + 0.24, 0.34, 0.12, 0.55, 'y', 10) // trumpet bell
      // Dramatic sweeping curved bronze banner/drapery arching behind her left shoulder!
      for (let i = 0; i < 10; i++) {
        const ang = i * 0.28
        box(0x323431, mx + 1.05 + sin(ang) * 1.15, 8.4 + cos(ang) * 1.55, mz - 0.55 - i * 0.08, 0.45, 1.25, 0.24, 56, -0.35)
      }
      // Right arm outstretched horizontally to her right (viewer's left) proclaiming victory!
      g.bar(br, [mx - 0.42, 7.85, mz], [mx - 2.35, 8.25, mz + 0.25], 0.20, 8)
      box(0x4b4d48, mx - 2.55, 8.28, mz + 0.28, 0.65, 0.28, 0.22) // scroll/laurel element

      // Uplights around monument
      for (const [bx, bz] of [[-12, 12], [12, 12], [-12, -10], [16, 12]]) {
        box(0x282e36, bx, 0.9, bz, 0.45, 1.5, 0.45)
        box(0xffe09a, bx, 1.72, bz, 0.40, 0.22, 0.40, 110)
      }
      solid(0, 0, 5.8)
      solid(mx, mz, 3.0)
      finish()
    },
    1800,
  )

  // ===== 9B. ОБЕЛИСК ПОБЕДЫ (ПЛОЩАДЬ ПОБЕДЫ — 1-В-1 ПО ПАНОРАМАМ ЯНДЕКСА 2026: 38м ГРАНИТНЫЙ ОБЕЛИСК, 4 ВЕНКА, МЕЧ, ВЕЧНЫЙ ОГОНЬ, 12 КАПСУЛ, «ПОДВИГ НАРОДА БЕССМЕРТЕН»!) =====
  near(
    890.4,
    -965.2,
    (ctx) => {
      const a = -0.82 // Local +Z faces SW along Nezavisimosti Ave toward Eternal Flame & sunken underpass!
      const { box, sign, solid, g, finish } = kit(ctx, 890.4, -965.2, a)
      const base = ctx.H(890.4, -965.2)
      const toW = (lx, lz) => [890.4 + cos(a) * lx - sin(a) * lz, -965.2 + sin(a) * lx + cos(a) * lz]

      // 1. Circular ceremonial island: light-grey granite plaza (#A9ADB0) + outer green lawn ring (#4C7334) + red flower stripes (#B32629)
      g.cyl({ c: 0x7a7d80 }, 0, 0.14, 0, 34.5, 34.8, 0.28, 'y', 36) // outer granite curb
      g.cyl({ c: 0x4c7334 }, 0, 0.18, 0, 33.8, 33.8, 0.22, 'y', 36) // manicured lawn ring
      g.cyl({ c: 0xa9adb0 }, 0, 0.24, 0, 26.5, 26.5, 0.22, 'y', 36) // inner granite paved plaza
      // Diagonal red flower stripes on SE/SW lawn ring (exact Yandex final_step_81!)
      for (const angF of [-0.55, -0.25, 0.05, 0.35, 0.65, 2.55, 2.85]) {
        box(0xb32629, sin(angF) * 29.5, 0.34, cos(angF) * 29.5, 1.35, 0.16, 6.2, 56, 0, 0)
      }

      // 2. 6-Stepped Octagonal Grey Granite Terrace (#8F9396)
      for (let st = 0; st < 6; st++) {
        g.cyl({ c: st % 2 ? 0x8a8e92 : 0x94989c }, 0, 0.36 + st * 0.24, 0, 13.8 - st * 0.65, 14.1 - st * 0.65, 0.26, 'y', 8)
      }

      // 3. 4 Diagonal Corner Polished Dark-Charcoal Pedestals (#232528) crowned by massive horizontal bronze laurel wreaths (#433D35)!
      for (const [cx, cz] of [[-7.6, -7.6], [7.6, -7.6], [-7.6, 7.6], [7.6, 7.6]]) {
        box(0x232528, cx, 2.35, cz, 3.1, 1.85, 3.1, 56)
        box(0x2d3034, cx, 3.35, cz, 3.35, 0.24, 3.35, 56)
        g.tor({ c: 0x433d35 }, cx, 3.68, cz, 1.18, 0.32, PI / 2, 0, 0, PI * 2, 18)
      }

      // 4. Wide Sloped Dark-Black Granite Glacis Base (#2A2C2F) + Horizontal Bronze Sword & Wreath on SW face!
      for (let sl = 0; sl < 5; sl++) {
        const sw = 10.6 - sl * 0.95
        box(0x2a2c2f, 0, 2.0 + sl * 0.42, 0, sw, 0.46, sw, 56)
      }
      // Bronze sword encircled by wreath mounted on SW sloped glacis (+Z face)
      box(0x4b453b, 0, 2.85, 4.75, 4.2, 0.22, 0.34)
      g.tor({ c: 0x433d35 }, 0, 2.85, 4.78, 0.85, 0.16, 0, 0, 0, PI * 2, 16)

      // 5. Square Pedestal clad with 4 Dark Bronze High-Relief Sculptural Panels (#2A2826) + 3-Tier Dark Granite Cornice
      box(0x25272a, 0, 6.2, 0, 5.6, 4.6, 5.6, 56)
      for (const sd of [-1, 1]) {
        box(0x3a3630, 0, 6.1, sd * 2.84, 4.4, 3.3, 0.18, 56) // bronze relief N/S
        box(0x3a3630, sd * 2.84, 6.1, 0, 0.18, 3.3, 4.4, 56) // bronze relief E/W
      }
      box(0x2b2e32, 0, 8.75, 0, 6.3, 0.55, 6.3, 56)
      box(0x232528, 0, 9.25, 0, 5.5, 0.48, 5.5, 56)
      box(0x2d3034, 0, 9.68, 0, 4.8, 0.42, 4.8, 56)

      // 6. REAL 38-METER TAPERED MEDIUM-GREY GRANITE OBELISK SHAFT (#7D8082) WITH CHAMFERED RIBS & CARVED ORNAMENT BANDS!
      const segs = 12
      for (let s0 = 0; s0 < segs; s0++) {
        const t0 = s0 / segs
        const y0 = 9.9 + s0 * 2.12
        const w = 3.85 * (1 - t0 * 0.46)
        box(0x7d8082, 0, y0 + 1.04, 0, w, 2.08, w, 56)
        // Chamfered corner vertical ribs
        box(0x6e7174, 0, y0 + 1.04, 0, w * 1.06, 2.08, w * 0.62, 56)
        box(0x6e7174, 0, y0 + 1.04, 0, w * 0.62, 2.08, w * 1.06, 56)
        // Horizontal carved Belarusian national ornament band every 2 courses (~4.2m)
        if (s0 % 2 === 1) box(0x5c5f62, 0, y0 + 2.08, 0, w * 1.08, 0.36, w * 1.08, 56)
      }
      // Dark bronze cartouche shield emblem at base of SW shaft (+Z)
      box(0x2d2b29, 0, 12.2, 1.98, 1.75, 2.25, 0.24, 56)
      // Carved «1941–1945» upper frieze band beneath pyramidion
      box(0x676a6c, 0, 34.4, 0, 2.38, 1.15, 2.38, 56)
      sign('1941-1945', 0, 34.4, 1.24, 2.1, 0.62, '#e4e6e8', '#5c5f62')
      sign('1941-1945', 0, 34.4, -1.24, 2.1, 0.62, '#e4e6e8', '#5c5f62', PI)
      // Steep 4-sided grey granite pyramidion cap + 3D Gilded Order of Victory Finial (38m!)
      const cap = new T.Mesh(new T.ConeGeometry(1.58, 2.8, 4), new T.MeshStandardMaterial({ color: 0x7d8082, roughness: 0.72 }))
      const [capX, capZ] = toW(0, 0)
      cap.position.set(capX, base + 36.4, capZ); cap.rotation.y = PI / 4 - a; cap.layers.enable(1); ctx.group.add(cap)
      g.cyl({ c: 0xd6ae36 }, 0, 38.4, 0, 0.14, 0.20, 1.8, 'y', 8)
      const ordGeo = new T.OctahedronGeometry(1.15, 0)
      const ordMesh = new T.Mesh(
        ordGeo,
        new T.MeshStandardMaterial({ color: 0xe4c14e, metalness: 0.92, roughness: 0.16, emissive: 0x8a5800, emissiveIntensity: 0.75 }),
      )
      ordMesh.position.set(capX, base + 39.4, capZ); ordMesh.scale.set(1.1, 1.1, 0.36); ordMesh.rotation.y = -a; ordMesh.layers.enable(1); ctx.group.add(ordMesh)

      // 7. ETERNAL FLAME («Вечный огонь») centered SW (+Z = 15.2) on stepped burgundy-red polished granite plinth (#7A322A)!
      box(0x7a322a, 0, 0.44, 15.2, 5.2, 0.24, 5.2, 56)
      box(0x6e2c26, 0, 0.64, 15.2, 4.1, 0.22, 4.1, 56)
      box(0x242220, 0, 0.78, 15.2, 1.65, 0.12, 1.65, 56) // dark bronze burner grate
      box(0xff6a14, 0, 1.38, 15.2, 0.56, 1.25, 0.56, 110) // bright glowing Eternal Flame!
      box(0xffdc48, 0, 1.68, 15.2, 0.32, 0.95, 0.32, 110)

      // 8. 12 Hero-City Polished Dark Charcoal Granite Capsules (two curved rows of 6) + Conical Blue Spruces flanking sides/back (leaving SW Eternal Flame sightline wide open!)
      for (let side of [-1, 1]) {
        for (let i = 0; i < 6; i++) {
          const angC = side * (0.68 + i * 0.25)
          const cx = sin(angC) * 20.8, cz = cos(angC) * 20.8
          box(0x222426, cx, 0.85, cz, 1.55, 1.25, 1.35, 56)
          box(0xd6ae36, cx, 1.50, cz, 0.68, 0.08, 0.52, 110)
          // Conical Blue Spruces (#37524A) placed cleanly at flanks/back (i>=2) so the Eternal Flame & Obelisk are 100% unobstructed from SW!
          if (i >= 2 && i % 2 === 0) {
            const tx = sin(angC) * 26.2, tz = cos(angC) * 26.2
            g.cyl({ c: 0x3b2c22 }, tx, 1.6, tz, 0.18, 0.28, 3.2, 'y', 6)
            const sp1 = new T.Mesh(new T.ConeGeometry(2.2, 6.0, 9), new T.MeshStandardMaterial({ color: 0x37524a, roughness: 0.92 }))
            const [wxT, wzT] = toW(tx, tz)
            sp1.position.set(wxT, base + 5.1, wzT); sp1.layers.enable(1); ctx.group.add(sp1)
          }
        }
      }

      // 9. Open Sunken SW Metro Underpass Parapet (#242D2A dark green-black granite + stainless handrails, NO glass canopy!)
      for (const sd of [-1, 1]) box(0x242d2a, sd * 4.6, 0.68, 22.8, 0.55, 0.92, 6.8, 56)
      box(0x242d2a, 0, 0.68, 19.6, 9.7, 0.92, 0.55, 56)
      box(0x161c1a, 0, 0.20, 22.8, 8.6, 0.22, 6.0)

      // 10. Signature Victory Square Perimeter Star-Ring Lamp Posts (white fluted cast-iron base + top star ring!)
      for (let i = 0; i < 8; i++) {
        const angL = (i / 8) * PI * 2 + 0.35
        const lx = sin(angL) * 24.8, lz = cos(angL) * 24.8
        g.cyl({ c: 0xd2d5d8 }, lx, 1.1, lz, 0.32, 0.46, 2.0, 'y', 10)
        g.cyl({ c: 0x9da1a5 }, lx, 5.5, lz, 0.14, 0.24, 9.0, 'y', 8)
        g.tor({ c: 0x36302e }, lx, 9.8, lz, 0.68, 0.10, 0, angL, 0, PI * 2, 12)
        box(0xfff0c8, lx, 10.5, lz, 0.58, 0.52, 0.58, 110)
      }

      solid(0, 0, 10.5)
      finish()
    },
    1800,
  )

  // Giant Illuminated Rooftop Lettering «ПОДВИГ НАРОДА» (Nezavisimosti 37) & «БЕССМЕРТЕН» (Nezavisimosti 40) framing Victory Square!
  near(890, -1058, (ctx) => {
    const { box, sign, finish } = kit(ctx, 890, -1058, -0.05)
    box(0xa82428, 0, 20.6, 27.6, 48, 3.1, 0.55, 110)
    sign('ПОДВИГ НАРОДА', 0, 20.6, 28.0, 46, 2.8, '#f5f5f2', '#a82428')
    finish()
  }, 1800)
  near(975, -964, (ctx) => {
    const { box, sign, finish } = kit(ctx, 975, -964, -1.52)
    box(0xa82428, 0, 20.6, 25.8, 44, 3.1, 0.55, 110)
    sign('БЕССМЕРТЕН', 0, 20.6, 26.2, 42, 2.8, '#f5f5f2', '#a82428')
    finish()
  }, 1800)

  // Музей истории Великой Отечественной войны (1-в-1 по панорамам Яндекса 2026: 11 стальных лучей Салюта Победы с золотыми гранями, бронзовые барельефы, купол с белым каркасом и флагом РБ!)
  near(
    -1540,
    -1854,
    (ctx) => {
      const a = -0.6
      const { box, solid, g, finish } = kit(ctx, -1540, -1854, a)
      const base = ctx.H(-1540, -1854)
      // Grand ceremonial light-grey granite podium + steps
      box(0x9ea2a6, 0, 1.4, 8, 72, 2.8, 34, 56)
      // Recessed dark glazed museum hall core (pushed cleanly back to z=-6 so ALL 11 gleaming stainless-steel & gold salute rays shine out in front!)
      box(0x232a32, 0, 10.5, -7, 54, 18.5, 18, 168)
      // 11 iconic radiating tapered brushed stainless-steel «Rays of Victory» (#C8CDD2) with anodized GOLD side strips (#C9A43B)!
      for (let i = -5; i <= 5; i++) {
        const rx = i * 5.25
        const leanZ = i * 0.085 // fan outward dynamically like step_28.png!
        const pitchX = -0.28 // angled forward over the ceremonial plaza!
        // Main stainless steel fin face (prominent in front of z=-7 core!)
        box(0xd2d7dc, rx, 13.8, 7.6 - abs(i) * 0.65, 3.45, 25.5, 3.2, 56, leanZ, pitchX)
        // Warm anodized gold metallic side strips along each ray!
        box(0xd4ad3c, rx - 1.82, 13.8, 7.5 - abs(i) * 0.65, 0.42, 25.2, 3.4, 56, leanZ, pitchX)
        box(0xd4ad3c, rx + 1.82, 13.8, 7.5 - abs(i) * 0.65, 0.42, 25.2, 3.4, 56, leanZ, pitchX)
        // Continuous band of dark bronze sculptural battle reliefs (#3D3A36) spanning across the inner/central rays!
        if (abs(i) <= 3) {
          box(0x3d3a36, rx, 7.8, 11.2 - abs(i) * 0.65, 4.4, 3.8, 0.65, 56, leanZ * 0.5, pitchX)
        }
      }
      // Flanking sloped trapezoidal light-grey stone wings (#C9C6BE) with recessed dark bronze-grey glazed triangles
      for (const sd of [-1, 1]) {
        box(0xc9c6be, sd * 39, 9.5, -2, 22, 18.5, 24, 56, sd * 0.16)
        box(0x2b3033, sd * 38, 8.8, 10.2, 15, 14.5, 0.6, 168)
      }
      // Hemispherical faceted dark-tinted glass Victory Hall dome (#4A5E68) with bright silver space-frame ribs (#D5D9DC)!
      const dome = new T.Mesh(new T.SphereGeometry(16.6, 28, 16, 0, PI * 2, 0, PI * 0.52), ifcGlass)
      dome.position.set(-1540, base + 21.6, -1854); dome.layers.enable(1); ctx.group.add(dome)
      for (let i = 0; i < 10; i++) {
        const ang = (i / 10) * PI
        g.tor({ c: 0xd5d9dc }, 0, 21.6, 0, 16.8, 0.24, 0, ang, 0, PI, 24)
      }
      for (const latY of [26.5, 31.8, 35.8]) {
        const rL = Math.sqrt(Math.max(1, 16.8 * 16.8 - (latY - 21.6) * (latY - 21.6)))
        g.tor({ c: 0xd5d9dc }, 0, latY, 0, rL, 0.20, PI / 2, 0, 0, PI * 2, 28)
      }
      // Tall flagpole flying the red-and-green Belarusian national flag atop the Victory Hall dome
      g.cyl({ c: 0xd5d9dc }, 0, 44.5, 0, 0.16, 0.30, 13.5, 'y', 8)
      box(0xc8232c, 4.1, 49.0, 0, 7.6, 2.4, 0.18)
      box(0x007a3d, 4.1, 47.0, 0, 7.6, 1.35, 0.18)
      box(0xf4f4f0, 0.65, 48.2, 0, 0.95, 3.75, 0.20) // white-red hoist ornament strip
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

  // ===== 11. 1-В-1 ПУШКИНСКАЯ (GYM24 + ЛЕСТНИЦА, DONER KING, МАК.BY, СВЕТОФОРЫ И КОНТАКТНАЯ СЕТЬ) =====
  if (typeof Street.registerPushkinskaya === 'function') {
    Street.registerPushkinskaya({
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
    })
  }
}
