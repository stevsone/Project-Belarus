// NFS Underground 2 Cyber-Garage 3D Showroom — renders the REAL GLB car models with PBR clearcoat,
// PMREM studio reflections, glowing xenon headlights, underglow neon, and wet reflective floor!
Street.studio = function (canvas) {
  const { THREE: T } = window.__g
  const renderer = new T.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: 'high-performance',
  })
  renderer.toneMapping = T.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.24
  renderer.outputColorSpace = T.SRGBColorSpace

  const scene = new T.Scene()
  const camera = new T.PerspectiveCamera(32, 1, 0.1, 120)

  // Procedural neon cyber-garage environment map for crisp automotive clearcoat & chrome reflections!
  function buildStudioEnv() {
    const envScene = new T.Scene()
    envScene.background = new T.Color(0x060b16)
    const addPanel = (color, pos, size, rot = [0, 0, 0]) => {
      const m = new T.Mesh(
        new T.PlaneGeometry(size[0], size[1]),
        new T.MeshBasicMaterial({ color, side: T.DoubleSide }),
      )
      m.position.set(...pos)
      m.rotation.set(...rot)
      envScene.add(m)
    }
    // Clean neutral luxury automotive showroom softboxes (zero harsh neon-green/pink glare on hoods!)
    addPanel(0xffffff, [0, 6.4, 0], [14, 2.2], [Math.PI / 2, 0, 0])
    addPanel(0xe2eefc, [0, 5.8, -4.6], [16, 1.1], [Math.PI / 2, 0, 0])
    addPanel(0xe8f2ff, [0, 5.8, 4.6], [16, 1.1], [Math.PI / 2, 0, 0])
    addPanel(0xd8e6f8, [-7.8, 3.3, 0], [10, 1.2], [0, Math.PI / 2, 0])
    addPanel(0xfff4e6, [7.8, 3.2, -2.0], [9, 1.0], [0, -Math.PI / 2, 0])
    addPanel(0xdce8fa, [5.8, 4.4, 5.5], [6, 1.8], [0, -Math.PI * 0.75, 0])
    addPanel(0x141b28, [0, -1.5, 0], [26, 26], [-Math.PI / 2, 0, 0])

    const pmrem = new T.PMREMGenerator(renderer)
    pmrem.compileEquirectangularShader()
    const rt = pmrem.fromScene(envScene, 0.02)
    pmrem.dispose()
    return rt.texture
  }
  const studioEnv = buildStudioEnv()
  scene.environment = studioEnv

  // Balanced street-integrated lighting (dynamically adapts to evening / day / golden / night!)
  const hemi = new T.HemisphereLight(0x8aa8d8, 0x161922, 0.88)
  scene.add(hemi)
  const keyLight = new T.DirectionalLight(0xeef4ff, 2.1)
  keyLight.position.set(5.2, 6.8, 6.4)
  scene.add(keyLight)
  const cyanRim = new T.DirectionalLight(0xffc078, 1.75) // warm sodium streetlamp rim from towers behind
  cyanRim.position.set(-6.5, 4.4, -5.2)
  scene.add(cyanRim)
  const warmFill = new T.DirectionalLight(0x8eb8f5, 0.85) // cool twilight bounce from wet street
  warmFill.position.set(6.5, 2.2, -5.8)
  scene.add(warmFill)
  const underLight = new T.PointLight(0x00e8ff, 0.0, 6.5, 1.8)
  underLight.position.set(0, 0.22, 0)
  scene.add(underLight)

  // ===== AAA SHOWROOM ROTATING TURNTABLE PODIUM (Forza / GT / NFS style!) =====
  // Rotates car + shadows + headlight cones + machined circular slate/metal deck in locked harmony!
  const stageGroup = new T.Group()
  scene.add(stageGroup)

  function buildPodiumDeckTexture() {
    const c = document.createElement('canvas')
    c.width = c.height = 1024
    const g = c.getContext('2d')
    const cx = 512, cy = 512
    g.clearRect(0, 0, 1024, 1024)
    // Smoked dark obsidian wet-glass disc with subtle translucent center so Minsk/Moscow asphalt glimmers through!
    const bg = g.createRadialGradient(cx, cy, 40, cx, cy, 508)
    bg.addColorStop(0, 'rgba(12, 15, 22, 0.56)')
    bg.addColorStop(0.58, 'rgba(10, 13, 19, 0.48)')
    bg.addColorStop(0.86, 'rgba(12, 16, 24, 0.68)')
    bg.addColorStop(0.96, 'rgba(20, 26, 36, 0.84)')
    bg.addColorStop(1, 'rgba(8, 10, 15, 0.0)')
    g.fillStyle = bg
    g.beginPath(); g.arc(cx, cy, 508, 0, Math.PI * 2); g.fill()

    // Subtle concentric machined grooves & radial streaks so smooth rotation reads effortlessly
    for (let r = 110; r < 498; r += 8) {
      g.strokeStyle = r % 32 === 0 ? 'rgba(255,255,255,0.085)' : 'rgba(255,255,255,0.022)'
      g.lineWidth = r % 32 === 0 ? 1.5 : 0.8
      g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.stroke()
    }
    for (let i = 0; i < 144; i++) {
      const a = (i / 144) * Math.PI * 2
      g.strokeStyle = i % 6 === 0 ? 'rgba(230,242,255,0.065)' : 'rgba(0,0,0,0.08)'
      g.lineWidth = i % 6 === 0 ? 1.8 : 0.9
      g.beginPath()
      g.moveTo(cx + Math.cos(a) * 190, cy + Math.sin(a) * 190)
      g.lineTo(cx + Math.cos(a) * 494, cy + Math.sin(a) * 494)
      g.stroke()
    }
    // Clean recessed ring bands & degree ticks near outer edge
    g.strokeStyle = 'rgba(255,255,255,0.22)'
    g.lineWidth = 2.6
    g.beginPath(); g.arc(cx, cy, 456, 0, Math.PI * 2); g.stroke()
    g.strokeStyle = 'rgba(255,255,255,0.11)'
    g.lineWidth = 1.6
    g.beginPath(); g.arc(cx, cy, 404, 0, Math.PI * 2); g.stroke()
    for (let deg = 0; deg < 360; deg += 5) {
      const a = (deg * Math.PI) / 180
      const major = deg % 90 === 0
      const mid = deg % 30 === 0
      const r0 = major ? 424 : mid ? 436 : 444
      const r1 = 458
      g.strokeStyle = major ? 'rgba(255,255,255,0.72)' : mid ? 'rgba(255,255,255,0.36)' : 'rgba(255,255,255,0.15)'
      g.lineWidth = major ? 4.2 : mid ? 2.4 : 1.2
      g.beginPath()
      g.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0)
      g.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1)
      g.stroke()
    }
    for (const ang of [0, Math.PI]) {
      g.save(); g.translate(cx, cy); g.rotate(ang)
      g.strokeStyle = 'rgba(255,255,255,0.58)'
      g.lineWidth = 5
      g.beginPath(); g.arc(0, 0, 474, -0.20, 0.20); g.stroke()
      g.restore()
    }
    const tx = new T.CanvasTexture(c)
    tx.colorSpace = T.SRGBColorSpace
    tx.anisotropy = 8
    return tx
  }

  const podiumDeckTex = buildPodiumDeckTexture()
  // Flat road-embedded smoked wet-glass circular pad (flush on wet Minsk/Moscow asphalt — ZERO floating slab!)
  const podiumDeck = new T.Mesh(
    new T.CircleGeometry(2.74, 96),
    new T.MeshPhysicalMaterial({
      map: podiumDeckTex, roughness: 0.26, metalness: 0.28, clearcoat: 0.72, clearcoatRoughness: 0.18,
      envMap: studioEnv, envMapIntensity: 0.85, transparent: true, opacity: 0.92, depthWrite: false,
    }),
  )
  podiumDeck.rotation.x = -Math.PI / 2
  podiumDeck.position.y = -0.002
  podiumDeck.renderOrder = -1
  stageGroup.add(podiumDeck)

  // Hairline brushed steel inlay ring rotating flush on the asphalt
  const deckTrim = new T.Mesh(
    new T.RingGeometry(2.69, 2.735, 96),
    new T.MeshStandardMaterial({ color: 0x8a95a8, roughness: 0.28, metalness: 0.78, envMap: studioEnv, envMapIntensity: 1.15, transparent: true, opacity: 0.56, depthWrite: false }),
  )
  deckTrim.rotation.x = -Math.PI / 2
  deckTrim.position.y = 0.001
  stageGroup.add(deckTrim)

  // Stationary flat recessed asphalt-blended outer halo
  const podiumBase = new T.Group()
  const outerLip = new T.Mesh(
    new T.RingGeometry(2.735, 2.92, 96),
    new T.MeshBasicMaterial({ color: 0x06080c, transparent: true, opacity: 0.36, depthWrite: false }),
  )
  outerLip.rotation.x = -Math.PI / 2
  outerLip.position.y = -0.003
  podiumBase.add(outerLip)

  // Thin flush LED inlay strip embedded cleanly in the wet street ring
  const podiumLedMat = new T.ShaderMaterial({
    uniforms: {
      uColor: { value: new T.Color(0xdce6f5) },
      uTime: { value: 0 },
      uPulse: { value: 1.0 },
    },
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    vertexShader: 'varying vec3 vPos;void main(){vPos=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `
      uniform vec3 uColor;
      uniform float uTime;
      uniform float uPulse;
      varying vec3 vPos;
      void main() {
        float a = atan(vPos.y, vPos.x);
        float sweep = 0.52 + 0.48 * pow(0.5 + 0.5 * sin(a * 2.0 - uTime * 1.15), 2.4);
        float glow = (0.68 + 0.32 * sweep) * uPulse;
        gl_FragColor = vec4(uColor * glow * 1.08, 0.78);
      }
    `,
  })
  const podiumLedRing = new T.Mesh(new T.RingGeometry(2.725, 2.775, 96), podiumLedMat)
  podiumLedRing.rotation.x = -Math.PI / 2
  podiumLedRing.position.y = 0.002
  podiumBase.add(podiumLedRing)

  const podiumGlowMat = new T.ShaderMaterial({
    uniforms: {
      uColor: { value: new T.Color(0xdce6f5) },
      uTime: { value: 0 },
      uPulse: { value: 1.0 },
    },
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    vertexShader: 'varying vec2 vUv;void main(){vUv=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `
      uniform vec3 uColor;
      uniform float uTime;
      uniform float uPulse;
      varying vec2 vUv;
      void main() {
        float r = length(vUv);
        float a = atan(vUv.y, vUv.x);
        float outerRing = smoothstep(0.58, 0.67, r) * smoothstep(0.98, 0.68, r);
        float sweep = 0.65 + 0.35 * sin(a * 2.0 - uTime * 1.15);
        float alpha = outerRing * sweep * 0.16 * uPulse;
        if (alpha < 0.004) discard;
        gl_FragColor = vec4(uColor * 1.02, alpha);
      }
    `,
  })
  const podiumGlowDisc = new T.Mesh(new T.PlaneGeometry(8.1, 8.1), podiumGlowMat)
  podiumGlowDisc.rotation.x = -Math.PI / 2
  podiumGlowDisc.position.y = -0.004
  podiumGlowDisc.renderOrder = -2
  podiumBase.add(podiumGlowDisc)

  // Soft wide feather shadow blending the circular inlay seamlessly into wet asphalt
  const pAoCv = document.createElement('canvas'); pAoCv.width = pAoCv.height = 256
  const pax = pAoCv.getContext('2d')
  const pag = pax.createRadialGradient(128, 128, 48, 128, 128, 126)
  pag.addColorStop(0, 'rgba(0,0,0,0.62)')
  pag.addColorStop(0.66, 'rgba(0,0,0,0.38)')
  pag.addColorStop(0.86, 'rgba(0,0,0,0.12)')
  pag.addColorStop(1, 'rgba(0,0,0,0)')
  pax.fillStyle = pag; pax.fillRect(0, 0, 256, 256)
  const podiumGroundAo = new T.Mesh(
    new T.PlaneGeometry(7.7, 7.7),
    new T.MeshBasicMaterial({ map: new T.CanvasTexture(pAoCv), transparent: true, depthWrite: false, opacity: 0.72 }),
  )
  podiumGroundAo.rotation.x = -Math.PI / 2
  podiumGroundAo.position.y = -0.006
  podiumGroundAo.renderOrder = -3
  podiumBase.add(podiumGroundAo)
  scene.add(podiumBase)

  // Keep subtle rotating outer holographic tick ring optional for cyber tune mode
  const ringMat = new T.ShaderMaterial({
    uniforms: {
      uColor: { value: new T.Color(0xc8ff00) },
      uTime: { value: 0 },
    },
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    vertexShader: 'varying vec2 vUv;void main(){vUv=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `
      uniform vec3 uColor;
      uniform float uTime;
      varying vec2 vUv;
      void main() {
        float r = length(vUv);
        float a = atan(vUv.y, vUv.x);
        float outer = smoothstep(0.96, 0.93, r) * smoothstep(0.88, 0.91, r);
        float inner = smoothstep(0.76, 0.74, r) * smoothstep(0.71, 0.73, r) * 0.45;
        float sweep = 0.55 + 0.45 * sin(a * 3.0 - uTime * 2.2);
        float ticks = step(0.55, sin(a * 36.0)) * smoothstep(0.88, 0.85, r) * smoothstep(0.79, 0.82, r) * 0.35;
        float disc = (1.0 - smoothstep(0.0, 0.92, r)) * 0.14;
        float alpha = (outer * sweep + inner + ticks + disc);
        if (alpha < 0.004) discard;
        gl_FragColor = vec4(uColor * (1.2 + outer * 0.8), alpha * 0.85);
      }
    `,
  })
  const turntable = new T.Mesh(new T.PlaneGeometry(6.6, 6.6), ringMat)
  turntable.rotation.x = -Math.PI / 2
  turntable.position.y = 0.012
  turntable.renderOrder = 2
  turntable.visible = false
  scene.add(turntable)

  // Hardened grounded underbody + smooth centered oval AO shadow (zero rectangular clipping edge!)
  const aoCanvas = document.createElement('canvas')
  aoCanvas.width = 256; aoCanvas.height = 128
  const aox = aoCanvas.getContext('2d')
  aox.clearRect(0, 0, 256, 128)
  aox.save()
  aox.translate(128, 64)
  aox.scale(1.0, 0.48)
  const gAo = aox.createRadialGradient(0, 0, 14, 0, 0, 122)
  gAo.addColorStop(0, 'rgba(2, 4, 8, 0.96)')
  gAo.addColorStop(0.58, 'rgba(2, 4, 8, 0.82)')
  gAo.addColorStop(0.82, 'rgba(2, 4, 8, 0.34)')
  gAo.addColorStop(1, 'rgba(2, 4, 8, 0)')
  aox.fillStyle = gAo
  aox.beginPath()
  aox.arc(0, 0, 122, 0, Math.PI * 2)
  aox.fill()
  aox.restore()
  const aoTex = new T.CanvasTexture(aoCanvas)
  const bodyAoMat = new T.MeshBasicMaterial({ map: aoTex, transparent: true, depthWrite: false, depthTest: true, opacity: 0.96 })
  const shadow = new T.Mesh(new T.PlaneGeometry(5.6, 2.8), bodyAoMat)
  shadow.rotation.x = -Math.PI / 2
  shadow.position.y = 0.002
  shadow.renderOrder = 1
  stageGroup.add(shadow)

  // Keep subtle optional neon uniform holder for compatibility
  const shadowMat = new T.ShaderMaterial({
    uniforms: { uNeon: { value: new T.Color(0x00e8ff) }, uNeonOn: { value: 0.0 } },
    transparent: true, depthWrite: false,
    vertexShader: 'varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'uniform vec3 uNeon;uniform float uNeonOn;varying vec2 v;void main(){if(uNeonOn<0.01)discard;float d=length(pow(abs(v),vec2(2.4)));float ng=uNeonOn*0.26*(1.-smoothstep(0.32,0.96,d))*smoothstep(0.22,0.52,d);if(ng<0.005)discard;gl_FragColor=vec4(uNeon,ng);}',
  })
  const neonPlane = new T.Mesh(new T.PlaneGeometry(6.0, 3.2), shadowMat)
  neonPlane.rotation.x = -Math.PI / 2
  neonPlane.position.y = 0.001
  neonPlane.renderOrder = 1
  stageGroup.add(neonPlane)

  // 4 Tight Dark Per-Wheel Tire Contact-AO Ovals (directly under every wheel's tread!)
  const tireAoCanvas = document.createElement('canvas')
  tireAoCanvas.width = tireAoCanvas.height = 128
  const tactx = tireAoCanvas.getContext('2d')
  const tag = tactx.createRadialGradient(64, 64, 8, 64, 64, 60)
  tag.addColorStop(0, 'rgba(0,0,0,1.0)')
  tag.addColorStop(0.55, 'rgba(0,0,0,0.88)')
  tag.addColorStop(0.82, 'rgba(0,0,0,0.38)')
  tag.addColorStop(1, 'rgba(0,0,0,0)')
  tactx.fillStyle = tag
  tactx.fillRect(0, 0, 128, 128)
  const tireAoTex = new T.CanvasTexture(tireAoCanvas)
  const tireAoMat = new T.MeshBasicMaterial({ map: tireAoTex, transparent: true, depthWrite: false, depthTest: true, opacity: 1.0 })
  const tireShadowGroup = new T.Group()
  const tirePatches = [0, 1, 2, 3].map(() => {
    const m = new T.Mesh(new T.PlaneGeometry(1.15, 0.72), tireAoMat)
    m.rotation.x = -Math.PI / 2
    m.position.y = 0.004
    m.renderOrder = 2
    tireShadowGroup.add(m)
    return m
  })
  stageGroup.add(tireShadowGroup)

  // Soft wet-asphalt headlight beam pool stretching ahead of the car
  const hlPoolMat = new T.ShaderMaterial({
    uniforms: {
      uColor: { value: new T.Color(0xdcf0ff) },
      uPower: { value: 0.62 },
    },
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    vertexShader: 'varying vec2 vUv;varying vec2 vLocal;void main(){vUv=uv;vec4 lp=modelMatrix*vec4(position,1.);vLocal=lp.xz;gl_Position=projectionMatrix*viewMatrix*lp;}',
    fragmentShader: `
      uniform vec3 uColor;
      uniform float uPower;
      varying vec2 vUv;
      varying vec2 vLocal;
      void main() {
        // Clip cleanly to rotating circular turntable radius (2.88m) so beams never float off-edge!
        float podMask = smoothstep(2.90, 2.30, length(vLocal));
        float fwd = smoothstep(0.0, 0.12, vUv.x) * pow(1.0 - vUv.x, 1.45);
        float w = 0.16 + vUv.x * 0.34;
        float beamL = exp(-pow((vUv.y - 0.62) / w, 2.0) * 2.2);
        float beamR = exp(-pow((vUv.y - 0.38) / w, 2.0) * 2.2);
        float a = fwd * clamp(beamL + beamR, 0.0, 1.25) * uPower * 0.44 * podMask;
        if (a < 0.003) discard;
        gl_FragColor = vec4(uColor * (1.05 + (1.0 - vUv.x) * 0.5), a);
      }
    `,
  })
  const hlPool = new T.Mesh(new T.PlaneGeometry(5.4, 3.6), hlPoolMat)
  hlPool.rotation.x = -Math.PI / 2
  hlPool.position.set(4.1, 0.008, 0)
  hlPool.renderOrder = 3
  stageGroup.add(hlPool)

  // TRUE LIVE PLANAR REFLECTION MIRROR FLOOR (WebGLRenderTarget mirrored camera!)
  const reflRT = new T.WebGLRenderTarget(768, 768, {
    minFilter: T.LinearFilter,
    magFilter: T.LinearFilter,
  })
  const reflCam = new T.PerspectiveCamera(32, 1, 0.1, 120)
  const reflMatrix = new T.Matrix4()
  const biasMatrix = new T.Matrix4().set(
    0.5, 0, 0, 0.5,
    0, 0.5, 0, 0.5,
    0, 0, 0.5, 0.5,
    0, 0, 0, 1,
  )
  const reflFloorMat = new T.ShaderMaterial({
    uniforms: {
      uRefl: { value: reflRT.texture },
      uReflM: { value: reflMatrix },
      uNeon: { value: new T.Color(0x00e8ff) },
      uTime: { value: 0 },
    },
    transparent: true,
    depthWrite: false,
    vertexShader: `
      uniform mat4 uReflM;
      varying vec4 vReflUv;
      varying vec3 vWorld;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorld = wp.xyz;
        vReflUv = uReflM * wp;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform sampler2D uRefl;
      uniform vec3 uNeon;
      uniform float uTime;
      uniform float uStreetMode;
      varying vec4 vReflUv;
      varying vec3 vWorld;
      void main() {
        float dist = length(vWorld.xz);
        // Clip planar reflection cleanly to the circular glossy turntable deck radius (2.92m)!
        float fade = 1.0 - smoothstep(2.40, 2.92, dist);
        if (fade < 0.004) discard;
        vec2 uv = vReflUv.xy / max(vReflUv.w, 0.001);
        // Subtle wet-pavement ripple distortion on mirrored car reflection
        float rip = sin(vWorld.x * 16.0 + uTime * 1.1) * cos(vWorld.z * 21.0 - uTime * 0.7) * 0.0012 * uStreetMode;
        vec2 px = vec2(0.0032);
        vec4 s0 = texture2D(uRefl, clamp(uv + vec2(rip, 0.0), 0.002, 0.998));
        vec4 s1 = texture2D(uRefl, clamp(uv + vec2(px.x, px.y), 0.002, 0.998));
        vec4 s2 = texture2D(uRefl, clamp(uv + vec2(-px.x, px.y), 0.002, 0.998));
        vec4 s3 = texture2D(uRefl, clamp(uv + vec2(px.x, -px.y), 0.002, 0.998));
        vec4 s4 = texture2D(uRefl, clamp(uv + vec2(-px.x, -px.y), 0.002, 0.998));
        vec4 refl = s0 * 0.36 + (s1 + s2 + s3 + s4) * 0.16;
        // Street mode: pure transparent wet reflection over Minsk/Moscow asphalt! (No blue grid!)
        if (uStreetMode > 0.5) {
          float ra = clamp(refl.a * 0.54 * fade, 0.0, 0.62);
          if (ra < 0.008) discard;
          gl_FragColor = vec4(refl.rgb * 0.92, ra);
          return;
        }
        vec2 g = abs(fract(vWorld.xz * 0.65) - 0.5);
        float grid = (1.0 - smoothstep(0.47, 0.50, max(g.x, g.y))) * 0.07;
        vec3 baseFloor = vec3(0.014, 0.022, 0.042) + uNeon * grid * (0.65 + 0.35 * sin(uTime * 1.4));
        vec3 col = mix(baseFloor, refl.rgb * 0.92 + baseFloor * 0.35, clamp(refl.a * 0.85, 0.0, 0.82));
        float alpha = clamp(max(0.55 * fade, refl.a * 0.82 * fade), 0.0, 0.88);
        gl_FragColor = vec4(col, alpha);
      }
    `,
  })
  reflFloorMat.uniforms.uStreetMode = { value: 1.0 }
  const reflFloor = new T.Mesh(new T.PlaneGeometry(24, 24), reflFloorMat)
  reflFloor.rotation.x = -Math.PI / 2
  reflFloor.position.y = 0.0
  reflFloor.renderOrder = 0
  scene.add(reflFloor)

  // Volumetric Overhead Showroom Spotlight Cones (adds dramatic AAA studio atmosphere!)
  const volBeamMat = new T.ShaderMaterial({
    uniforms: {
      uColor: { value: new T.Color(0x8cd8ff) },
      uTime: { value: 0 },
    },
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
    blending: T.AdditiveBlending,
    vertexShader: `
      varying vec2 vUv;
      varying vec3 vN;
      varying vec3 vV;
      void main() {
        vUv = uv;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vN = normalize(normalMatrix * normal);
        vV = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: `
      uniform vec3 uColor;
      uniform float uTime;
      varying vec2 vUv;
      varying vec3 vN;
      varying vec3 vV;
      void main() {
        float along = smoothstep(0.0, 0.72, vUv.y) * smoothstep(1.0, 0.85, vUv.y);
        float edge = pow(abs(dot(normalize(vN), normalize(vV))), 1.7);
        float shimmer = 0.88 + 0.12 * sin(uTime * 0.9 + vUv.x * 6.28);
        float a = along * edge * 0.075 * shimmer;
        if (a < 0.002) discard;
        gl_FragColor = vec4(uColor, a);
      }
    `,
  })
  const volBeams = new T.Group()
  const beamGeo = new T.CylinderGeometry(0.45, 3.8, 7.6, 24, 1, true)
  for (const [bx, bz, rx, rz] of [[-2.6, -2.2, 0.18, -0.18], [2.6, -2.2, 0.18, 0.18], [0, 2.8, -0.22, 0]]) {
    const bm = new T.Mesh(beamGeo, volBeamMat)
    bm.position.set(bx, 3.8, bz)
    bm.rotation.set(rx, 0, rz)
    bm.renderOrder = 5
    volBeams.add(bm)
  }
  scene.add(volBeams)

  // Floating Showroom Atmospheric Dust Motes
  const motePos = new Float32Array(70 * 3)
  for (let i = 0; i < 70; i++) {
    motePos[i * 3] = (Math.random() - 0.5) * 10
    motePos[i * 3 + 1] = 0.3 + Math.random() * 4.4
    motePos[i * 3 + 2] = (Math.random() - 0.5) * 10
  }
  const moteGeo = new T.BufferGeometry()
  moteGeo.setAttribute('position', new T.BufferAttribute(motePos, 3))
  const motes = new T.Points(
    moteGeo,
    new T.PointsMaterial({ color: 0xb8ecff, size: 0.045, transparent: true, opacity: 0.45, blending: T.AdditiveBlending, depthWrite: false }),
  )
  scene.add(motes)

  const carContainer = new T.Group()
  stageGroup.add(carContainer)

  // Headlight glow sprites in showroom
  const glowCanvas = document.createElement('canvas')
  glowCanvas.width = glowCanvas.height = 128
  const gctx = glowCanvas.getContext('2d')
  const ggrad = gctx.createRadialGradient(64, 64, 0, 64, 64, 64)
  ggrad.addColorStop(0, 'rgba(255,255,255,1)')
  ggrad.addColorStop(0.25, 'rgba(210,242,255,0.75)')
  ggrad.addColorStop(0.6, 'rgba(90,195,255,0.2)')
  ggrad.addColorStop(1, 'rgba(0,0,0,0)')
  gctx.fillStyle = ggrad
  gctx.fillRect(0, 0, 128, 128)
  const glowTex = new T.CanvasTexture(glowCanvas)

  // Crisp Optical Projector Headlight Coronas + Thin Horizontal Flare (no giant white blobs!)
  const hlSpriteMat = new T.SpriteMaterial({
    map: glowTex,
    color: 0xe6f4ff,
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    opacity: 0.68,
  })
  const flareCanvas = document.createElement('canvas')
  flareCanvas.width = 256; flareCanvas.height = 64
  const fctx = flareCanvas.getContext('2d')
  const fgrad = fctx.createRadialGradient(128, 32, 1, 128, 32, 124)
  fgrad.addColorStop(0, 'rgba(255,255,255,0.95)')
  fgrad.addColorStop(0.25, 'rgba(180,225,255,0.48)')
  fgrad.addColorStop(1, 'rgba(90,175,255,0)')
  fctx.fillStyle = fgrad
  fctx.fillRect(0, 0, 256, 64)
  const flareTex = new T.CanvasTexture(flareCanvas)
  const hlStreakMat = new T.SpriteMaterial({
    map: flareTex,
    color: 0xd8efff,
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    opacity: 0.34,
  })
  const hlSprites = [-1, 1].map(() => {
    const s = new T.Sprite(hlSpriteMat)
    s.scale.set(0.42, 0.24, 1)
    s.renderOrder = 10
    stageGroup.add(s)
    return s
  })
  const hlStreaks = [-1, 1].map(() => {
    const s = new T.Sprite(hlStreakMat)
    s.scale.set(0.95, 0.11, 1)
    s.renderOrder = 10
    stageGroup.add(s)
    return s
  })

  // Fallback material when GLB is still loading (~100ms)
  const fallbackMat = new T.MeshStandardMaterial({
    color: 0x00d4ff,
    roughness: 0.2,
    metalness: 0.5,
    envMap: studioEnv,
    envMapIntensity: 1.4,
  })

  let transition = 0,
    swapStart = 0,
    spinAngle = 0.0,
    angle = -0.68,
    height = 0.14,
    dist = 1.18,
    drag = null,
    autoSpin = true,
    lastCar = null,
    lastModel = null,
    lastTime = performance.now()
  const accentColor = new T.Color(0xdce6f5)

  let inspection = null, studioMaterials = new Set(), focusX = 0, focusY = .64, focusZ = 0, viewName = 'all'
  const inspect = { steer: 0, spin: false }
  function cloneForShowroom(src) {
    inspection = null
    for (const m of studioMaterials) m.dispose()
    studioMaterials.clear()
    // CRITICAL: zero stageGroup rotation while measuring wheel/badge boxes so tire contact-AO ovals stay dead-center under every tire!
    const prevRotY = stageGroup.rotation.y
    stageGroup.rotation.y = 0
    stageGroup.updateMatrixWorld(true)
    carContainer.clear()
    const spec = src.sp
    const setup = spec.setup
    const paintCol = new T.Color(spec.color)
    const vinylMode = setup.vinyl ?? 3
    const fin = Street.finishes?.[setup.finish || 0] || { roughness: 0.14, metalness: 0.34, clearcoat: 1.0, ccRough: 0.045, env: 1.95 }
    const decalCode = Street.resolveDecalUniform ? Street.resolveDecalUniform(spec.id, vinylMode) : 0
    const isChameleon = fin.iridescence && vinylMode !== 3 ? 1 : 0
    const rimList = Street.rimColors || [null, 0x2c3038, 0xc48b35, 0xf8f6ec, 0xd8a832, 0xe8eef6]
    const rimHex = rimList[setup.rim || 0]
    const calCfg = Street.calipers?.[setup.caliper || 0]
    const tintOp = Street.tints?.[setup.tint ?? 1] ?? 0.56
    const lc = Street.lampColors[setup.lamps || 0] || Street.lampColors[0]
    const nc = Street.neons[setup.neon || 0] || Street.neons[0]

  // Update showroom neon & lamp lighting colors (OFF unless player equips neon!)
    const neonOn = (setup.neon || 0) > 0 && (!!nc.hex || !!nc.rainbow)
    const neonHex = nc.hex || 0x00e8ff
    underLight.color.setHex(neonHex)
    underLight.intensity = neonOn ? 2.8 : 0.0
    shadowMat.uniforms.uNeon.value.setHex(neonHex)
    shadowMat.uniforms.uNeonOn.value = neonOn ? 1.0 : 0.0
    ringMat.uniforms.uColor.value.setHex(neonOn ? neonHex : 0x00e5ff)
    reflFloorMat.uniforms.uNeon.value.setHex(neonHex)
    volBeamMat.uniforms.uColor.value.setHex(neonOn ? neonHex : 0x8cd8ff)
    hlSpriteMat.color.setHex(lc.hex)
    hlStreakMat.color.setHex(lc.hex)
    hlPoolMat.uniforms.uColor.value.setHex(lc.hex)
    let replacedFactoryLogo = false

    const drop = (setup.stance || 0) * 0.032

    if (src.model) {
      // Render REAL high-detail GLB model with crisp projector headlights, taillights & brand emblems!
      const matMap = new Map()
      const makeStudioMat = (origMat) => {
        if (matMap.has(origMat)) return matMap.get(origMat)
        const name = origMat.name || ''
        const nl = name.toLowerCase()
        const isHead = Street.badges?.isHeadlightMat
          ? Street.badges.isHeadlightMat(spec.id, name)
          : ((/head.?l(ight|amp)|drl|front.?l(ight|amp)|faro(?!_tras)|faros|foquito/i.test(nl) &&
              !/base|fondo|tras|rear|brake|stop|rojo|dullplastic|moldings|glass|cristal/i.test(nl)) ||
              name === '__db9_head')
        const isTail = Street.badges?.isTaillightMat
          ? Street.badges.isTaillightMat(spec.id, name)
          : (/(?<!e)tail|rear.?l(ight|amp)|brake.?l(ight|amp)|stop.?l(ight|amp)|faro.?_?tras|luz_caj|rojo.?_?faro/i.test(nl) ||
              (spec.id === 'slr' && name === 'Material.002') ||
              name === '__db9_tail')
        const isLampLens = !isHead && !isTail && (Street.badges?.isLampLensMat ? Street.badges.isLampLensMat(name) : /faros.?_?glass|cristal.*faro|lights_glass|ext_glass_light/i.test(nl))
        const isGlass = !isHead && !isTail && !isLampLens && (
          (/glass|glace|vitre|steklo|window|ventana|cristal|parabris|parabria/i.test(nl) && !/faro|light|lamp|brake/i.test(nl)) ||
          name === '__db9_glass' ||
          (spec.id === 'rx7veil' && /^(matte__cd1|matte__1|matte__c1)$/i.test(nl)) ||
          (spec.id === 'gtr35' && /^(material\.004|material\.006)$/i.test(nl)) ||
          (spec.id === 'r34ff' && /^material\.006$/i.test(nl)) ||
          (spec.id === 'charger70' && /^window_glass$/i.test(nl))
        )
        const isLogo = Street.badges?.isLogoMat ? Street.badges.isLogoMat(name) : false
        const isSlrSeat = spec.id === 'slr' && name === 'Material.007'
        const isGrille = name === '__db9_grille' || /parrilla|reja|rejilla|grille/i.test(nl)
        const isMustangBase = spec.id === 'mustang' && /base.?faro/i.test(nl)
        const isPaint = !isLogo && !isHead && !isTail && !isLampLens && (
          (src.model.paint || []).includes(origMat) ||
          (spec.id === 'e46' && /^(Material\.016|caroceria)$/i.test(name)) ||
          (spec.id === 'charger70' && name === 'CAR_BODY_PAINT') ||
          (spec.id === 'r34ff' && name === 'Material.001') ||
          (spec.id === 'eclipse95' && name === 'carroceria') ||
          (spec.id === 'gti' && name === 'Material') ||
          (spec.id === 'gtr35' && name === 'material_17') ||
          (spec.id === 'is300' && name === 'Material.006') ||
          (spec.id === 'r34' && name === 'Material.005') ||
          (spec.id === 'se3p' && /^carriceria$/i.test(name)) ||
          (spec.id === 'challenger' && /^Carosserie$/i.test(name))
        ) && name !== '__db9_glass' && name !== '__db9_grille'
        const isRim = (src.model.rimMats || []).includes(origMat) ||
          (spec.id === 'e46' && name === 'Material.008') ||
          (spec.id === 'z350' && name === 'Material.003') ||
          (spec.id === 'db9' && name === 'Rim_White') ||
          (spec.id === 'gallardo' && name === 'RINES') ||
          (spec.id === 'charger70' && name === 'TARMAC_WHEEL') ||
          (spec.id === 'rx7veil' && (name === 'wheel1__spec_1' || name === 'e7f7c111__spec_1')) ||
          (spec.id === 'eclipse95' && name === 'RINES') ||
          (spec.id === 'r34ff' && name === 'Material.012') ||
          (spec.id === 'r34' && name === 'Material.002') ||
          (spec.id === 'is300' && name === 'Material.001') ||
          (spec.id === 'p997' && /^EXT_Rim/i.test(name)) ||
          (spec.id === 'gti' && /jante/i.test(name)) ||
          /^rines$/i.test(name)
        const isChrome = !isLogo && /chrome|cromo|espejo|mirror/i.test(nl)

        const isTire = /tire|tyre|neumat|rubber|goma|llanta_g|caucho|conti1|conti-sc1|tarmac_tyre/i.test(nl) || (spec.id === 'r34ff' && name === 'Material.010')
        const isBrake = /caliper|brake|freno|pinza|disco|rotor/i.test(nl) && !isTail
        const isPlastic = /plastic|dullplastic|matte|negro|black_mat|grille|parrilla|reja/i.test(nl) && !isPaint && !isChrome && !isGlass && !isTail && !isHead

        const dropMaps = (spec.id === 'challenger' && (isPaint || isGlass)) || (isPaint && (spec.id === 'eclipse95' || spec.id === 'r34ff' || spec.id === 'charger70'))
        const m = new T.MeshPhysicalMaterial({
          color: origMat.color ? origMat.color.clone() : new T.Color(0xffffff),
          map: dropMaps ? null : (origMat.map || null),
          bumpMap: origMat.bumpMap || null,
          bumpScale: origMat.bumpScale ?? 1,
          normalMap: dropMaps ? null : (origMat.normalMap || null),
          roughnessMap: dropMaps ? null : (origMat.roughnessMap || null),
          metalnessMap: dropMaps ? null : (origMat.metalnessMap || null),
          roughness: isTire ? 0.86 : isPlastic ? 0.62 : (origMat.roughness ?? 0.32),
          metalness: isTire ? 0.04 : isBrake ? 0.78 : isPlastic ? 0.14 : (origMat.metalness ?? 0.18),
          clearcoat: isPaint ? 1.0 : isGlass || isLampLens ? 0.98 : isChrome ? 0.55 : isHead || isTail ? 0.92 : 0.0,
          clearcoatRoughness: isPaint ? 0.05 : isGlass || isLampLens ? 0.03 : 0.09,
          reflectivity: isPaint || isGlass || isLampLens || isChrome ? 0.96 : 0.45,
          ior: isGlass || isLampLens ? 1.54 : 1.50,
          transparent: origMat.transparent || isGlass || isLampLens,
          opacity: isLampLens ? 0.16 : isGlass ? tintOp : (origMat.opacity ?? 1.0),
          side: T.DoubleSide,
          envMap: studioEnv,
          envMapIntensity: isPaint ? 1.85 : isGlass || isLampLens ? 2.35 : isChrome ? 2.1 : isRim ? 2.0 : 1.35,
        })
        if (m.map) m.map.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy?.() || 4)
        if (m.normalMap) m.normalMap.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy?.() || 4)
        if (m.normalMap && isPaint) {
          m.normalScale = new T.Vector2(0.03, 0.03)
        }
        if (spec.id === 'challenger') {
          m.normalMap = null
          m.bumpMap = null
          if (isPaint) { m.roughness = 0.14; m.metalness = 0.42; m.clearcoat = 1.0; m.clearcoatRoughness = 0.04 }
          if (isGlass) { m.roughness = 0.04; m.metalness = 0.18; m.opacity = 0.56 }
        }

        if (isLampLens) {
          // Crystal-clear polycarbonate headlight/taillight lens cover so optics shine through cleanly!
          m.color.setHex(0xeef6ff)
          m.map = null
          m.roughness = 0.04
          m.metalness = 0.12
          m.opacity = 0.16
          m.depthWrite = false
        } else if (isGlass) {
          m.color.setHex(0x0a121c)
          m.roughness = 0.05
          m.metalness = 0.25
          m.envMapIntensity = 2.2
          m.depthWrite = false
        } else if (isSlrSeat) {
          m.color.setHex(0x5a1216)
          m.roughness = 0.72
          m.metalness = 0.02
          m.envMapIntensity = 0.4
          m.emissive.setHex(0x000000)
        } else if (isGrille || isMustangBase) {
          m.color.setHex(0x14171c)
          m.roughness = 0.62
          m.metalness = 0.28
          m.envMapIntensity = 0.6
          m.emissive.setHex(0x000000)
        } else if (spec.id === 'slr' && name === 'Material') {
          m.color.setHex(0xd2dce8)
          m.metalness = 0.85
          m.roughness = 0.14
          m.envMapIntensity = 1.8
          m.emissive.setHex(0x000000)
        } else if (isLogo && Street.badges?.getBadgeTexture) {
          // Viper's factory logo UV is a tiny 4-dot atlas — hide replacement & use crisp dedicated front/rear badge!
          if (spec.id === 'viper') {
            m.visible = false
          } else {
            replacedFactoryLogo = true
            m.map = Street.badges.getBadgeTexture(T, spec.id)
            m.color.setHex(0xffffff)
            m.metalness = 0.65
            m.roughness = 0.16
            m.envMapIntensity = 1.6
            m.transparent = true
            m.alphaTest = 0.08
            m.emissive.setHex(0x000000)
          }
        } else if (isHead) {
          // Crisp glossy projector headlight optics (procedural dual-ring lens texture when no factory map!)
          if (origMat.map) {
            m.map = origMat.map
            m.color.setHex(0xe8f2ff)
            m.emissiveIntensity = 0.48
          } else {
            m.color.setHex(0x1f2b3a)
            m.emissiveIntensity = 0.58
          }
          m.emissive = new T.Color(lc.hex)
          m.metalness = 0.35
          m.roughness = 0.06
          m.envMapIntensity = 2.2
        } else if (spec.id === 'rx7veil' && /^(matte__ff8e040c1|matte__ff880d0d1)$/i.test(nl)) {
          // Authentic Han's VeilSide Fortune RX-7 burnt metallic orange (or tuned custom color/finish/decal!)
          m.map = null
          if (vinylMode === 3) {
            m.color.setHex(0xea5b0c)
            m.roughness = 0.13
            m.metalness = 0.36
            m.clearcoat = 1.0
            m.clearcoatRoughness = 0.045
            m.envMapIntensity = 1.95
          } else {
            m.color.copy(paintCol)
            m.roughness = fin.roughness
            m.metalness = fin.metalness
            m.clearcoat = fin.clearcoat
            m.clearcoatRoughness = fin.ccRough
            m.envMapIntensity = fin.env
            if ((decalCode > 0 || isChameleon > 0) && Street.installPaintDecalShader) {
              Street.installPaintDecalShader(m, decalCode, isChameleon)
            }
          }
        } else if (spec.id === 'rx7veil' && nl === 'vehiclelights1') {
          m.color.setHex(0xb81018)
          m.emissive = new T.Color(0xd81018)
          m.emissiveIntensity = 0.72
          m.transparent = true
          m.opacity = 0.42
          m.roughness = 0.06
          m.depthWrite = false
        } else if (spec.id === 'rx7veil' && /^(matte__ff0c0c0c1|matte__ff1|cb11f04b1|d4ac1)$/i.test(nl)) {
          m.color.setHex(0x101216)
          m.roughness = 0.28
          m.metalness = 0.25
          m.clearcoat = 0.65
          m.envMapIntensity = 1.15
        } else if (spec.id === 'rx7veil' && /^edge_color/i.test(nl)) {
          m.visible = false
        } else if (spec.id === 'r34ff' && name === 'Material') {
          // Crystal clear R34 projector headlight outer glass
          m.color.setHex(0xeef6ff)
          m.map = null
          m.transparent = true
          m.opacity = 0.18
          m.roughness = 0.04
          m.metalness = 0.12
          m.depthWrite = false
        } else if (spec.id === 'r34ff' && name === 'Material.009') {
          // Vivid glowing twin round Skyline GT-R taillights!
          m.color.setHex(0xc80a10)
          m.emissive = new T.Color(0xff141c)
          m.emissiveIntensity = 1.35
          m.roughness = 0.08
          m.metalness = 0.14
        } else if (spec.id === 'r34ff' && name === 'Material.015') {
          // Vivid Brembo brake calipers (respects tuned caliper color!)
          m.color.setHex(calCfg?.hex ?? 0xd81820)
          m.roughness = 0.24
          m.metalness = 0.45
        } else if (spec.id === 'charger70' && name === 'SHINY_METAL') {
          m.map = null
          m.color.setHex(0xdde4ee)
          m.metalness = 0.96
          m.roughness = 0.08
          m.envMapIntensity = 2.3
        } else if (spec.id === 'charger70' && name === 'MATT') {
          m.map = null
          m.color.setHex(0x14171c)
          m.metalness = 0.12
          m.roughness = 0.72
          m.envMapIntensity = 0.55
        } else if (name === '__blowerChrome') {
          m.map = null
          m.color.setHex(0xeef3fa)
          m.emissive = new T.Color(0x3a424d)
          m.emissiveIntensity = 0.42
          m.metalness = 0.74
          m.roughness = 0.16
          m.clearcoat = 1.0
          m.clearcoatRoughness = 0.04
          m.envMap = studioEnv
          m.envMapIntensity = 3.2
        } else if (name === '__blowerRed') {
          m.map = null
          m.color.setHex(0xe41820)
          m.emissive = new T.Color(0x520608)
          m.emissiveIntensity = 0.78
          m.metalness = 0.42
          m.roughness = 0.18
          m.envMapIntensity = 1.8
        } else if (name === '__blowerRubber') {
          m.map = null
          m.color.setHex(0x101216)
          m.metalness = 0.02
          m.roughness = 0.92
          m.envMapIntensity = 0.35
        } else if (name === '__chargerTailRed') {
          m.map = null
          m.color.setHex(0xc80a10)
          m.emissive = new T.Color(0xff161c)
          m.emissiveIntensity = 1.35
          m.metalness = 0.14
          m.roughness = 0.08
          m.clearcoat = 1.0
          m.envMapIntensity = 1.8
        } else if (spec.id === 'rx7veil' && (nl === 'conti1' || nl === 'conti-sc1')) {
          m.color.setHex(0x0d0f13)
          m.roughness = 0.96
          m.metalness = 0.0
          m.clearcoat = 0.0
          m.envMapIntensity = 0.12
        } else if (spec.id === 'rx7veil' && (nl === 'e7f7c111__spec_1' || nl === '98245ec6__spec_1')) {
          m.color.setHex(rimHex || 0x3a404a)
          m.metalness = setup.rim === 5 ? 0.96 : 0.86
          m.roughness = setup.rim === 5 ? 0.06 : 0.18
          m.clearcoat = 0.55
          m.envMapIntensity = 1.9
        } else if (spec.id === 'rx7veil' && nl === 'matte__ffb9b9b1') {
          m.color.setHex(0x9ca6b4)
          m.metalness = 0.92
          m.roughness = 0.18
          m.envMapIntensity = 2.0
        } else if (spec.id === 'rx7veil' && nl === 'rx7_kit00_brake1') {
          m.color.setHex(0xc80a10)
          m.emissive = new T.Color(0xff141c)
          m.emissiveIntensity = 1.5
          m.roughness = 0.08
          m.metalness = 0.14
        } else if (spec.id === 'rx7veil' && nl === 'wheel1__spec_1') {
          m.color.setHex(rimHex || 0x262930)
          m.metalness = setup.rim === 5 ? 0.96 : 0.86
          m.roughness = setup.rim === 5 ? 0.06 : 0.18
          m.clearcoat = 0.52
          m.envMapIntensity = 1.95
        } else if (spec.id === 'eclipse95' && name === 'spopiler') {
          m.color.setHex(0x16191f)
          m.metalness = 0.42
          m.roughness = 0.24
          m.clearcoat = 0.95
        } else if (spec.id === 'eclipse95' && name === 'RINES') {
          m.color.setHex(rimHex || 0x3b4048)
          m.metalness = setup.rim === 5 ? 0.96 : 0.86
          m.roughness = setup.rim === 5 ? 0.06 : 0.18
          m.clearcoat = 0.55
          m.envMapIntensity = 2.1
        } else if (isTail) {
          const clearTailMap = !origMat.map || /^(is300|z350|eclipse|mustang|gti|r34|slr|db9|p997)$/.test(spec.id)
          if (clearTailMap) {
            m.map = null
            m.color.setHex(0x9a080e)
          }
          m.transparent = false
          m.opacity = 1.0
          m.emissive = new T.Color(0xe4141c)
          m.emissiveIntensity = clearTailMap ? 1.15 : 0.72
          m.roughness = 0.09
          m.metalness = 0.14
          m.envMapIntensity = 1.9
        } else if (isChrome) {
          m.metalness = 0.92
          m.roughness = 0.08
          m.envMapIntensity = 2.0
        } else if (isPaint) {
          const origMap = origMat._origMap !== undefined ? origMat._origMap : origMat.map
          if (vinylMode === 3 && (spec.id === 'r34ff' || spec.id === 'eclipse95') && Street.applyFFLiveryStudio) {
            Street.applyFFLiveryStudio(m, spec.id, vinylMode, 0)
            m.roughness = 0.13
            m.metalness = spec.id === 'r34ff' ? 0.56 : 0.36
            m.clearcoat = 1.0
            m.clearcoatRoughness = 0.045
            m.envMapIntensity = 2.0
          } else if (vinylMode === 3 && spec.id === 'charger70') {
            m.map = null
            m.color.setHex(0x0b0d11)
            m.roughness = 0.12
            m.metalness = 0.44
            m.clearcoat = 1.0
            m.clearcoatRoughness = 0.04
            m.envMapIntensity = 2.1
          } else if (vinylMode === 3 && origMap) {
            m.map = origMap
            m.color.setHex(0xffffff)
            m.roughness = spec.id === 'slr' ? 0.28 : 0.15
            m.metalness = spec.id === 'slr' ? 0.26 : 0.22
            m.envMapIntensity = spec.id === 'slr' ? 1.15 : 1.65
          } else {
            m.map = null
            m.color.copy(paintCol)
            m.roughness = spec.id === 'slr' && fin.roughness < 0.22 ? 0.24 : fin.roughness
            m.metalness = fin.metalness
            m.clearcoat = fin.clearcoat
            m.clearcoatRoughness = fin.ccRough
            m.envMapIntensity = fin.env
            if ((decalCode > 0 || isChameleon > 0) && Street.installPaintDecalShader) {
              Street.installPaintDecalShader(m, decalCode, isChameleon)
            }
          }
        } else if (origMat.userData?.caliperMat) {
          m.color.setHex(calCfg?.hex ?? origMat.userData._origCaliperHex ?? 0xc9281a)
          m.roughness = 0.26
          m.metalness = 0.42
        } else if (spec.id === 'db9' && name === 'lambert1') {
          m.color.setHex(0x1b1e24)
          m.roughness = 0.65
          m.metalness = 0.28
        } else if (isTire) {
          m.color.setHex(0x131519)
          m.roughness = 0.88
          m.metalness = 0.03
          m.envMapIntensity = 0.55
        } else if (isRim) {
          if (rimHex) m.color.setHex(rimHex)
          else if (m.color.r > 0.88 && m.color.g > 0.88 && m.color.b > 0.88) m.color.setHex(0xc4ccd6)
          else if (spec.id === 'z350') m.color.setHex(0x9aa3b0)
          m.metalness = setup.rim === 5 ? 0.96 : 0.88
          m.roughness = setup.rim === 5 ? 0.06 : 0.15
          m.clearcoat = 0.48
          m.clearcoatRoughness = 0.08
          m.envMapIntensity = 2.15
        }

        matMap.set(origMat, m)
        return m
      }

      // The inspection rig has its own joints. Share vertex data and textures with the
      // road model, never its transforms or animation state.
      const copies = new Map()
      function copyNode(node, detail = false) {
        const original = node.material
        let mat
        if (node.isMesh) {
          if (detail || original.userData.workshop) {
            if (!matMap.has(original)) {
              const m = original.clone()
              if (m.isMeshStandardMaterial) m.envMap = studioEnv
              if (original.userData.caliperMat) {
                m.color.setHex(calCfg?.hex ?? original.userData._origCaliperHex ?? 0xc9281a)
              }
              matMap.set(original, m)
            }
            mat = matMap.get(original)
          } else mat = makeStudioMat(original)
        }
        const target = node.isMesh ? new T.Mesh(node.geometry, mat) : new T.Group()
        copies.set(node, target)
        target.position.copy(node.position)
        target.quaternion.copy(node.quaternion)
        target.scale.copy(node.scale)
        target.visible = node.visible
        target.name = node.name
        target.renderOrder = node.renderOrder
        for (const child of node.children) {
          if (child.isSkinnedMesh || child.isBone || child.isLight) continue
          if (!detail && child.geometry?.type === 'PlaneGeometry') continue
          target.add(copyNode(child, detail))
        }
        return target
      }
      const bodyGroup = copyNode(src.model.root)
      bodyGroup.visible = true
      bodyGroup.position.y = -drop
      carContainer.add(bodyGroup)
      const wheelBoxes = []
      const wheels = src.model.wheels.map(w => {
        const h = copyNode(w.h), m = copies.get(w.m)
        h.visible = true
        h.rotation.order = 'YXZ'
        h.rotation.set(Math.sign(w.z) * (setup.stance || 0) * 0.032, 0, 0)
        m.rotation.z = 0
        carContainer.add(h)
        h.updateWorldMatrix(true, true)
        const box = new T.Box3().setFromObject(h)
        if (!box.isEmpty()) wheelBoxes.push(box)
        return { ...w, h, m }
      })
      const it = src.interact
      if (it?.real) {
        const R = it.real
        const joint = o => copies.get(o)
        const real = { ...R, hood: joint(R.hood), trunk: joint(R.trunk),
          doors: R.doors.map(d => ({ side: d.side, pivot: joint(d.pivot) })) }
        for (const obj of [real.hood, real.trunk, ...real.doors.map(d => d.pivot)]) obj?.rotation.set(0, 0, 0)
        for (const o of [...it.doorCards, ...it.stays.map(d => d.stay)]) joint(o).visible = false
        if (canvas.parentElement.dataset.screen === 'inspect') {
          const group = copyNode(it.group, true)
          group.position.y = -drop
          carContainer.add(group)
          const mirror = record => Object.fromEntries(Object.entries(record).map(([k, v]) =>
            [k, copies.get(v) || matMap.get(v) || v]))
          const trunkBay = mirror(it.trunkBay)
          trunkBay.subCones = it.trunkBay.subCones?.map(joint)
          const panels = mirror(it.panels)
          panels.doors = it.panels.doors.map(mirror)
          const interact = {
            real, group, panels, engineBay: mirror(it.engineBay), trunkBay,
            glassCabin: joint(it.glassCabin), steerWheel: joint(it.steerWheel), cabinGroup: joint(it.cabinGroup),
            doorCards: it.doorCards.map(joint), stays: it.stays.map(mirror),
            nativeHoods: [], hoodAmt: 0, trunkAmt: 0, doorsAmt: 0,
          }
          inspection = { sp: spec, interact, wheels }
          if (lastCar !== src && viewName !== 'all') Street.studioInstance?.inspectView(viewName)
        }
      }
      studioMaterials = new Set(matMap.values())

      // GROUNDING FIX: snap carContainer mathematically so the LOWEST tire tread kisses y = 0.000!
      carContainer.position.y = 0
      carContainer.updateMatrixWorld(true)
      let minWheelY = Infinity
      for (const wb of wheelBoxes) minWheelY = Math.min(minWheelY, wb.min.y)
      if (!Number.isFinite(minWheelY)) {
        const cb = new T.Box3().setFromObject(carContainer)
        minWheelY = cb.isEmpty() ? 0 : cb.min.y
      }
      carContainer.position.y = -minWheelY
      carContainer.updateMatrixWorld(true)

      // Update 4 tight per-wheel tire contact-AO ovals flush on y = 0.003 directly under each wheel!
      for (let i = 0; i < tirePatches.length; i++) {
        const wb = wheelBoxes[i]
        if (wb) {
          const cx = (wb.min.x + wb.max.x) * 0.5
          const cz = (wb.min.z + wb.max.z) * 0.5
          const wLen = Math.max(0.65, (wb.max.x - wb.min.x) * 1.15)
          const wWid = Math.max(0.32, (wb.max.z - wb.min.z) * 1.45)
          tirePatches[i].position.set(cx, 0.003, cz)
          tirePatches[i].scale.set(wLen / 0.92, wWid / 0.54, 1)
          tirePatches[i].visible = true
        } else {
          tirePatches[i].visible = false
        }
      }

      // Attach crisp front/rear brand emblem if factory GLB had no dedicated logo material (or Viper UV atlas!)
      if (!replacedFactoryLogo && Street.badges?.buildCarBadgeMeshes) {
        const bBox = new T.Box3().setFromObject(bodyGroup)
        if (!bBox.isEmpty()) {
          const bm = Street.badges.buildCarBadgeMeshes(T, spec.id, bBox, studioEnv)
          if (bm) {
            carContainer.add(bm)
            if (inspection) {
              const { real, engineBay } = inspection.interact
              const front = engineBay.isRearMid ? real.trunk : real.hood
              if (front) {
                const badge = bm.children[0]
                badge.position.sub(bodyGroup.position).sub(front.position)
                front.add(badge)
              }
            }
          }
        }
      }
    } else {
      // Quick placeholder while GLB finishes downloading (~100ms)
      carContainer.position.y = 0
      fallbackMat.color.copy(paintCol)
      for (const node of src.body.children) {
        if (node.isMesh && node.geometry?.attributes?.position && node !== src.kit) {
          carContainer.add(new T.Mesh(node.geometry, fallbackMat))
        }
      }
      for (const w of src.wheels) {
        const mesh = new T.Mesh(w.m.geometry, fallbackMat)
        mesh.position.set(w.x, w.r, w.z)
        carContainer.add(mesh)
      }
      tirePatches.forEach((tp) => { tp.visible = false })
    }

    // Position crisp headlight glow coronas + horizontal flares + ground light pool
    const lamps = src.lamps || { h: [spec.len[0] - 0.12, 0.65, spec.wid * 0.68] }
    const ly = Math.max(0.42, lamps.h[1] - drop + carContainer.position.y)
    const lx = lamps.h[0] + 0.05
    const lz = Math.max(0.42, lamps.h[2])
    hlSprites[0].position.set(lx, ly, lz)
    hlSprites[1].position.set(lx, ly, -lz)
    hlStreaks[0].position.set(lx + 0.02, ly, lz)
    hlStreaks[1].position.set(lx + 0.02, ly, -lz)
    hlPool.position.set(lx + 1.45, 0.006, 0)
    shadow.scale.set(spec.body.L / 4.5, spec.body.W / 1.9, 1)
    stageGroup.rotation.y = prevRotY
    stageGroup.updateMatrixWorld(true)
    lastCar = src
    lastModel = src.model || null
  }

  function update() {
    const src = window.__g.car()
    if (!src) return
    cloneForShowroom(src)
  }

  let dprCap = Math.min(1.5, devicePixelRatio)
  function size() {
    const w = canvas.clientWidth || 1,
      h = canvas.clientHeight || 1
    const cap = Street.perf?.getShowroomDpr ? Street.perf.getShowroomDpr() : dprCap
    renderer.setPixelRatio(Math.min(cap, devicePixelRatio))
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
  }
  new ResizeObserver(size).observe(canvas)

  let mode = '',
    curMood = 'evening',
    baseZoom = 1.12,
    baseAngle = -0.58,
    basePitch = 0.085,
    streetMode = true

  function setMood(m) {
    curMood = m || 'evening'
    if (curMood === 'day') {
      hemi.color.setHex(0xeef5ff); hemi.groundColor.setHex(0x2e343e); hemi.intensity = 1.25
      keyLight.color.setHex(0xfff6e8); keyLight.intensity = 2.45
      cyanRim.color.setHex(0xd4e8ff); cyanRim.intensity = 1.15
      warmFill.color.setHex(0xfff0da); warmFill.intensity = 0.7
      hlPoolMat.uniforms.uPower.value = 0.18
      hlSpriteMat.opacity = 0.35
      renderer.toneMappingExposure = 1.18
    } else if (curMood === 'golden') {
      hemi.color.setHex(0xffe0c4); hemi.groundColor.setHex(0x1f181c); hemi.intensity = 0.95
      keyLight.color.setHex(0xffd2a0); keyLight.intensity = 2.35
      cyanRim.color.setHex(0xffaa58); cyanRim.intensity = 1.9
      warmFill.color.setHex(0x88aae8); warmFill.intensity = 0.85
      hlPoolMat.uniforms.uPower.value = 0.55
      hlSpriteMat.opacity = 0.78
      renderer.toneMappingExposure = 1.22
    } else if (curMood === 'night' || curMood === 'nightFog' || curMood === 'neon') {
      hemi.color.setHex(0x5272b0); hemi.groundColor.setHex(0x0c1018); hemi.intensity = 0.58
      keyLight.color.setHex(0xdbe8ff); keyLight.intensity = 1.75
      cyanRim.color.setHex(0xffb862); cyanRim.intensity = 2.15
      warmFill.color.setHex(0x5c96ff); warmFill.intensity = 0.95
      hlPoolMat.uniforms.uPower.value = 0.95
      hlSpriteMat.opacity = 1.0
      renderer.toneMappingExposure = 1.28
    } else if (curMood === 'dawn') {
      hemi.color.setHex(0xd8d6ec); hemi.groundColor.setHex(0x1d1e28); hemi.intensity = 1.02
      keyLight.color.setHex(0xffe4cc); keyLight.intensity = 1.95
      cyanRim.color.setHex(0xffbf8c); cyanRim.intensity = 1.5
      warmFill.color.setHex(0xa8c4f4); warmFill.intensity = 0.8
      hlPoolMat.uniforms.uPower.value = 0.42
      hlSpriteMat.opacity = 0.62
      renderer.toneMappingExposure = 1.20
    } else if (curMood === 'blizzard') {
      hemi.color.setHex(0xd8e8ff); hemi.groundColor.setHex(0x323b4a); hemi.intensity = 1.2
      keyLight.color.setHex(0xeaf4ff); keyLight.intensity = 1.85
      cyanRim.color.setHex(0xa6cbff); cyanRim.intensity = 1.35
      warmFill.color.setHex(0xd6e6ff); warmFill.intensity = 0.85
      hlPoolMat.uniforms.uPower.value = 0.58
      hlSpriteMat.opacity = 0.72
      renderer.toneMappingExposure = 1.18
    } else {
      // Iconic wet blue-hour evening matching reference!
      hemi.color.setHex(0x8aa8d8); hemi.groundColor.setHex(0x161922); hemi.intensity = 0.88
      keyLight.color.setHex(0xeef4ff); keyLight.intensity = 2.1
      cyanRim.color.setHex(0xffc078); cyanRim.intensity = 1.75
      warmFill.color.setHex(0x8eb8f5); warmFill.intensity = 0.85
      hlPoolMat.uniforms.uPower.value = 0.74
      hlSpriteMat.opacity = 0.92
      renderer.toneMappingExposure = 1.24
    }
  }
  setMood('evening')

  function draw() {
    const now = performance.now()
    const dt = Math.min(0.05, (now - lastTime) * 0.001)
    lastTime = now
    const page = canvas.parentElement?.dataset?.screen || 'home'
    const isHome = page === 'home'
    streetMode = isHome || page === 'fleet' || page === 'tune'
    if (mode !== page) {
      mode = page
      autoSpin = false
      baseAngle = isHome ? -0.56 : page === 'tune' ? -0.78 : page === 'fleet' ? -0.56 : -0.72
      basePitch = isHome ? 0.056 : page === 'tune' ? 0.11 : page === 'inspect' ? 0.23 : 0.085
      baseZoom = isHome ? 1.32 : page === 'tune' ? 1.18 : page === 'inspect' ? 1.19 : 1.24
      if (page !== 'inspect' || viewName === 'all') {
        angle = baseAngle
        height = basePitch
        dist = baseZoom
      }
    }

    const src = window.__g.car()
    if (src && (lastCar !== src || lastModel !== (src.model || null) || (page === 'inspect' && src.model && !inspection))) {
      cloneForShowroom(src)
    }

    if (inspection && page === 'inspect') {
      Street.updateCarInteract(inspection, { st: inspect.steer, v: 0, rpm: inspect.spin ? .48 : .12 }, dt, inspect)
      Street.rollWheels(inspection.wheels, inspect.steer, inspect.spin ? 1.55 : 0, dt)
    }
    const sec = now * 0.001
    // Live RGB Pulse underglow neon animation inside Showroom / Tuning / Inspect
    const activeNeon = Street.neons?.[lastCar?.sp?.setup?.neon || 0]
    if (activeNeon?.rainbow) {
      const hue = (sec * 0.24) % 1
      underLight.color.setHSL(hue, 0.96, 0.56)
      shadowMat.uniforms.uNeon.value.setHSL(hue, 0.96, 0.56)
      ringMat.uniforms.uColor.value.setHSL(hue, 0.96, 0.56)
      reflFloorMat.uniforms.uNeon.value.setHSL(hue, 0.96, 0.56)
    }
    // Smooth, weighted showroom turntable rotation (stops only in manual tune/inspect drag mode!)
    const spinning = isHome || page === 'fleet'
    let swapBoost = 0
    let pulse = 1.0
    if (swapStart > 0) {
      const u = Math.min(1, (now - swapStart) / 680)
      if (u >= 1) swapStart = 0
      else {
        swapBoost = Math.pow(1 - u, 2.2) * 1.45
        pulse = 1.0 + Math.sin(u * Math.PI) * 1.35
      }
    }
    if (spinning) {
      spinAngle += (0.18 + swapBoost) * dt
      stageGroup.rotation.y = spinAngle
    } else if (page === 'tune' || page === 'inspect') {
      stageGroup.rotation.y = 0
    }

    // Live style accent color sync (subtle platinum in Realism, restrained tint per aesthetic)
    const stAcc = Street.styles?.get?.()?.accent || '#dce6f5'
    accentColor.set(stAcc)
    podiumLedMat.uniforms.uColor.value.copy(accentColor)
    podiumLedMat.uniforms.uTime.value = sec
    podiumLedMat.uniforms.uPulse.value = pulse
    podiumGlowMat.uniforms.uColor.value.copy(accentColor)
    podiumGlowMat.uniforms.uTime.value = sec
    podiumGlowMat.uniforms.uPulse.value = pulse

    ringMat.uniforms.uTime.value = sec
    reflFloorMat.uniforms.uTime.value = sec
    reflFloorMat.uniforms.uStreetMode.value = streetMode ? 1.0 : 0.0
    volBeamMat.uniforms.uTime.value = sec
    motes.rotation.y = sec * 0.035

    const lockedStatic = isHome || page === 'fleet'
    const blend = lockedStatic ? 0 : Math.max(0, (transition - now) / 420) ** 3
    if (!blend) transition = 0
    // Camera stays rock-solid while the car gracefully rotates on the 3D showroom turntable!
    const azimuth = lockedStatic ? baseAngle : angle - 0.45 * blend
    const useDist = lockedStatic ? baseZoom : dist
    const carLen = (lastCar?.sp?.body?.L || 4.5) / 4.5
    const portrait = camera.aspect < 0.92
    const overview = page === 'inspect' && viewName === 'all'
    const shortView = overview && canvas.clientHeight < 540
    const aspect = Math.max(overview ? .37 : .68, camera.aspect)
    const rad = useDist * Math.max(portrait ? 8.2 : shortView ? 6.75 : 6.0, (isHome ? (portrait ? 9.4 : 7.8) : 8.4) / aspect) * carLen

    // Camera-matched low eye-level perspective: horizon line at ~62% viewport height matches bg_minsk.webp & bg_moscow.webp,
    // planting the flush rotating turntable DOWN ON THE FOREGROUND WET ASPHALT while Minsk/Moscow tower behind!
    const fwdX = -Math.cos(azimuth)
    const fwdZ = -Math.sin(azimuth)
    const rightX = -fwdZ
    const rightZ = fwdX
    const leftOffset = isHome && camera.aspect >= 1.18 ? 0.96 * carLen : (page === 'fleet' && camera.aspect >= 1.2 ? 0.76 * carLen : 0)
    const tgtX = page === 'inspect' ? focusX : -rightX * leftOffset
    const tgtZ = page === 'inspect' ? focusZ : -rightZ * leftOffset
    const tgtY = isHome ? (portrait ? 1.38 : 1.32) : page === 'inspect' ? focusY - (shortView ? .2 : 0) : 0.88
    const camY = isHome ? (portrait ? 0.88 : 0.90) : 0.48 + height * rad
    camera.position.set(tgtX + Math.cos(azimuth) * rad, camY, tgtZ + Math.sin(azimuth) * rad)
    camera.lookAt(tgtX, tgtY, tgtZ)
    camera.updateMatrixWorld()

    const showCyber = false // physical 3D turntable podium replaces flat holographic ring

    // PASS 1: Render REAL mirrored Planar Reflection of the rotating 3D car onto reflRT!
    reflCam.copy(camera)
    reflCam.position.y = -camera.position.y
    reflCam.up.set(0, -1, 0)
    reflCam.lookAt(tgtX, -tgtY, tgtZ)
    reflCam.updateMatrixWorld()
    reflMatrix.copy(biasMatrix).multiply(reflCam.projectionMatrix).multiply(reflCam.matrixWorldInverse)
    reflFloor.visible = false
    podiumDeck.visible = false
    deckTrim.visible = false
    podiumBase.visible = false
    shadow.visible = false
    neonPlane.visible = false
    tireShadowGroup.visible = false
    hlPool.visible = false
    turntable.visible = false
    volBeams.visible = false
    motes.visible = false
    renderer.setRenderTarget(reflRT)
    renderer.setClearColor(0x000000, 0)
    renderer.clear()
    renderer.render(scene, reflCam)
    renderer.setRenderTarget(null)
    reflFloor.visible = true
    podiumDeck.visible = true
    deckTrim.visible = true
    podiumBase.visible = true
    shadow.visible = true
    neonPlane.visible = true
    tireShadowGroup.visible = true
    hlPool.visible = true
    turntable.visible = showCyber
    volBeams.visible = showCyber
    motes.visible = showCyber

    // PASS 2: Render final hero frame with transparent wet asphalt reflection + headlight beams!
    renderer.setClearColor(0x000000, 0)
    renderer.render(scene, camera)
  }

  // Strictly disable orbit/drag/zoom on Home & Fleet so the hero car NEVER moves, tilts, or floats!
  canvas.onpointerdown = (e) => {
    const p = canvas.parentElement?.dataset?.screen || 'home'
    if (p === 'home' || p === 'fleet') return
    drag = [e.clientX, e.clientY]
    autoSpin = false
    canvas.setPointerCapture(e.pointerId)
  }
  canvas.onpointermove = (e) => {
    const p = canvas.parentElement?.dataset?.screen || 'home'
    if (!drag || p === 'home' || p === 'fleet') return
    angle += (e.clientX - drag[0]) * 0.0085
    height = Math.min(0.62, Math.max(0.03, height + (e.clientY - drag[1]) * 0.003))
    drag = [e.clientX, e.clientY]
  }
  canvas.onpointerup = canvas.onlostpointercapture = () => (drag = null)
  canvas.onwheel = (e) => {
    const p = canvas.parentElement?.dataset?.screen || 'home'
    if (p === 'home' || p === 'fleet') return
    e.preventDefault()
    dist = Math.max(p === 'inspect' ? .34 : .72, Math.min(2.1, dist + e.deltaY * 0.0007))
  }
  canvas.ondblclick = () => {
    const p = canvas.parentElement?.dataset?.screen || 'home'
    if (p === 'home' || p === 'fleet') return
    focusX = 0; focusY = .64; focusZ = 0; viewName = 'all'
    angle = baseAngle
    dist = baseZoom
    height = basePitch
  }

  size()
  update()
  return {
    update,
    draw,
    setMood,
    resize: size,
    reveal() {
      transition = performance.now() + 420
      swapStart = performance.now()
    },
    inspect,
    inspectView(view) {
      viewName = view
      focusZ = 0
      if (view === 'wheel') {
        const wheel = inspection?.wheels.find(w => w.f && w.z < 0)
        focusX = wheel?.h.position.x ?? 1.3
        focusZ = wheel?.h.position.z ?? -.8
        focusY = (wheel?.r ?? .33) - .08
        angle = -1.26
        height = .04
        dist = .34
        transition = 0
        return
      }
      const rear = inspection?.interact.engineBay.isRearMid
      const end = view === 'hood' ? (rear ? -1 : 1) : view === 'trunk' ? (rear ? 1 : -1) : 0
      focusX = end * 1.28
      focusY = end ? .68 : view === 'all' ? .64 : .62
      angle = end ? (end > 0 ? -.48 : -2.66) : view === 'left' ? -1.81 : view === 'right' ? 1.81 : -.72
      height = end ? .75 : view === 'all' ? .23 : .33
      dist = end ? .57 : view === 'all' ? 1.19 : .54
      transition = 0
    },
    rotate(delta) {
      angle += delta
    },
  }
}
