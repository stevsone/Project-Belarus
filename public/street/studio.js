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

  // Balanced 3-point luxury showroom lighting
  const hemi = new T.HemisphereLight(0xdce8f8, 0x181f2c, 0.92)
  scene.add(hemi)
  const keyLight = new T.DirectionalLight(0xfff8ef, 2.15)
  keyLight.position.set(5.5, 8.2, 6.0)
  scene.add(keyLight)
  const cyanRim = new T.DirectionalLight(0xaad4ff, 1.15)
  cyanRim.position.set(-7.0, 4.2, -5.5)
  scene.add(cyanRim)
  const warmFill = new T.DirectionalLight(0xffe0bc, 0.72)
  warmFill.position.set(6.5, 2.5, -6.5)
  scene.add(warmFill)
  const underLight = new T.PointLight(0x00e8ff, 2.2, 6.5, 1.8)
  underLight.position.set(0, 0.22, 0)
  scene.add(underLight)

  // Glowing NFS Underground 2 holographic turntable ring on garage floor
  const ringMat = new T.ShaderMaterial({
    uniforms: {
      uColor: { value: new T.Color(0x00e8ff) },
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
  scene.add(turntable)

  // Ground contact shadow + underglow pool
  const shadowMat = new T.ShaderMaterial({
    uniforms: {
      uNeon: { value: new T.Color(0x00e8ff) },
      uNeonOn: { value: 1.0 },
    },
    transparent: true,
    depthWrite: false,
    vertexShader: 'varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `
      uniform vec3 uNeon;
      uniform float uNeonOn;
      varying vec2 v;
      void main() {
        float d = length(pow(abs(v), vec2(2.6)));
        float sh = 0.88 * (1.0 - smoothstep(0.08, 0.68, d));
        float ng = uNeonOn * 0.64 * (1.0 - smoothstep(0.28, 0.95, d)) * smoothstep(0.18, 0.52, d);
        vec3 col = mix(vec3(0.004, 0.008, 0.016), uNeon * 1.45, clamp(ng * 1.8, 0.0, 1.0));
        gl_FragColor = vec4(col, clamp(max(sh, ng), 0.0, 0.92));
      }
    `,
  })
  const shadow = new T.Mesh(new T.PlaneGeometry(6.8, 3.6), shadowMat)
  shadow.rotation.x = -Math.PI / 2
  shadow.position.y = 0.006
  shadow.renderOrder = 2
  scene.add(shadow)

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
      varying vec4 vReflUv;
      varying vec3 vWorld;
      void main() {
        float dist = length(vWorld.xz);
        float fade = 1.0 - smoothstep(2.6, 10.5, dist);
        if (fade < 0.004) discard;
        vec2 uv = vReflUv.xy / max(vReflUv.w, 0.001);
        // Subtle polished-epoxy 5-tap blur for hyper-realistic automotive showroom floor reflection
        vec2 px = vec2(0.0032);
        vec4 s0 = texture2D(uRefl, clamp(uv, 0.002, 0.998));
        vec4 s1 = texture2D(uRefl, clamp(uv + vec2(px.x, px.y), 0.002, 0.998));
        vec4 s2 = texture2D(uRefl, clamp(uv + vec2(-px.x, px.y), 0.002, 0.998));
        vec4 s3 = texture2D(uRefl, clamp(uv + vec2(px.x, -px.y), 0.002, 0.998));
        vec4 s4 = texture2D(uRefl, clamp(uv + vec2(-px.x, -px.y), 0.002, 0.998));
        vec4 refl = s0 * 0.36 + (s1 + s2 + s3 + s4) * 0.16;
        // Subtle brushed architectural showroom grid etched into epoxy
        vec2 g = abs(fract(vWorld.xz * 0.65) - 0.5);
        float grid = (1.0 - smoothstep(0.47, 0.50, max(g.x, g.y))) * 0.07;
        vec3 baseFloor = vec3(0.014, 0.022, 0.042) + uNeon * grid * (0.65 + 0.35 * sin(uTime * 1.4));
        vec3 col = mix(baseFloor, refl.rgb * 0.92 + baseFloor * 0.35, clamp(refl.a * 0.85, 0.0, 0.82));
        float alpha = clamp(max(0.55 * fade, refl.a * 0.82 * fade), 0.0, 0.88);
        gl_FragColor = vec4(col, alpha);
      }
    `,
  })
  const reflFloor = new T.Mesh(new T.PlaneGeometry(24, 24), reflFloorMat)
  reflFloor.rotation.x = -Math.PI / 2
  reflFloor.position.y = -0.003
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
  scene.add(carContainer)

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

  const hlSpriteMat = new T.SpriteMaterial({
    map: glowTex,
    color: 0xdcf0ff,
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    opacity: 0.85,
  })
  const hlSprites = [-1, 1].map(() => {
    const s = new T.Sprite(hlSpriteMat)
    s.scale.set(0.95, 0.52, 1)
    s.renderOrder = 10
    scene.add(s)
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
    angle = -0.68,
    height = 0.14,
    dist = 1.18,
    drag = null,
    autoSpin = true,
    lastCar = null,
    lastModel = null,
    lastTime = performance.now()

  function cloneForShowroom(src) {
    carContainer.clear()
    const spec = src.sp
    const setup = spec.setup
    const paintCol = new T.Color(spec.color)
    const vinylMode = setup.vinyl ?? 3
    const rimHex = [0xd4dae2, 0x2c3038, 0xc48b35, 0xf8f6ec][setup.rim || 0]
    const lc = Street.lampColors[setup.lamps || 0] || Street.lampColors[0]
    const nc = Street.neons[setup.neon || 0] || Street.neons[0]

    // Update showroom neon & lamp lighting colors
    const neonHex = nc.hex || 0x00e8ff
    underLight.color.setHex(neonHex)
    underLight.intensity = nc.hex ? 3.2 : 0.8
    shadowMat.uniforms.uNeon.value.setHex(neonHex)
    shadowMat.uniforms.uNeonOn.value = nc.hex ? 1.0 : 0.0
    ringMat.uniforms.uColor.value.setHex(nc.hex || 0x00e5ff)
    reflFloorMat.uniforms.uNeon.value.setHex(nc.hex || 0x00e5ff)
    volBeamMat.uniforms.uColor.value.setHex(nc.hex || 0x8cd8ff)
    hlSpriteMat.color.setHex(lc.hex)

    const drop = (setup.stance || 0) * 0.032

    if (src.model) {
      // Render REAL high-detail GLB model with clean studio PBR materials!
      const matMap = new Map()
      const makeStudioMat = (origMat) => {
        if (matMap.has(origMat)) return matMap.get(origMat)
        const name = origMat.name || ''
        const nl = name.toLowerCase()
        const isGlass =
          (/glass|steklo|window|ventana|cristal|parabris|parabria/i.test(nl) && !/faro|light|lamp|brake/i.test(nl)) ||
          name === '__db9_glass'
        const isHead =
          (/head.?l|drl|front.?l|faro(?!_tras)|faros|foquito/i.test(nl) &&
            !/base|fondo|tras|rear|brake|stop|rojo|dullplastic|moldings|glass|cristal/i.test(nl)) ||
          name === '__db9_head'
        const isTail =
          /(?<!e)tail|rear.?l|brake.?l|stop.?l|faro.?_?tras|luz_caj|rojo.?_?faro/i.test(nl) ||
          (spec.id === 'slr' && name === 'Material.002') ||
          name === '__db9_tail'
        const isSlrSeat = spec.id === 'slr' && name === 'Material.007'
        const isGrille = name === '__db9_grille' || /parrilla|reja|rejilla|grille/i.test(nl)
        const isMustangBase = spec.id === 'mustang' && /base.?faro/i.test(nl)
        const isPaint = (src.model.paint || []).includes(origMat) && name !== '__db9_glass' && name !== '__db9_grille' && name !== '__db9_head' && name !== '__db9_tail'
        const isRim = (src.model.rimMats || []).includes(origMat)
        const isChrome = /chrome|cromo|espejo|mirror/i.test(nl)

        const m = new T.MeshStandardMaterial({
          color: origMat.color ? origMat.color.clone() : new T.Color(0xffffff),
          map: origMat.map || null,
          normalMap: origMat.normalMap || null,
          roughnessMap: origMat.roughnessMap || null,
          metalnessMap: origMat.metalnessMap || null,
          roughness: origMat.roughness ?? 0.35,
          metalness: origMat.metalness ?? 0.15,
          transparent: origMat.transparent || isGlass,
          opacity: isGlass ? 0.56 : (origMat.opacity ?? 1.0),
          side: T.DoubleSide,
          envMap: studioEnv,
          envMapIntensity: 1.5,
        })

        if (isGlass) {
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
        } else if (isHead) {
          m.color.setHex(0xdceeff)
          m.emissive = new T.Color(lc.hex)
          m.emissiveIntensity = name === '__db9_head' ? 0.95 : 1.75
          m.roughness = 0.08
        } else if (isTail) {
          m.color.setHex(0xb8080c)
          m.emissive = new T.Color(0xd81010)
          m.emissiveIntensity = 1.35
          m.roughness = 0.12
        } else if (isChrome) {
          m.metalness = 0.92
          m.roughness = 0.08
          m.envMapIntensity = 2.0
        } else if (isPaint) {
          const origMap = origMat._origMap !== undefined ? origMat._origMap : origMat.map
          if (vinylMode === 3 && origMap) {
            m.map = origMap
            m.color.setHex(0xffffff)
            m.roughness = spec.id === 'slr' ? 0.28 : 0.15
            m.metalness = spec.id === 'slr' ? 0.26 : 0.22
            m.envMapIntensity = spec.id === 'slr' ? 1.15 : 1.65
          } else if (vinylMode === 2) {
            m.map = null
            m.color.copy(paintCol)
            m.roughness = 0.55
            m.metalness = 0.3
            m.envMapIntensity = 0.75
          } else if (vinylMode === 1) {
            m.map = null
            m.color.copy(paintCol)
            m.roughness = spec.id === 'slr' ? 0.26 : 0.12
            m.metalness = spec.id === 'slr' ? 0.48 : 0.62
            m.envMapIntensity = spec.id === 'slr' ? 1.25 : 1.85
          } else {
            m.map = null
            m.color.copy(paintCol)
            m.roughness = spec.id === 'slr' ? 0.28 : 0.16
            m.metalness = spec.id === 'slr' ? 0.30 : 0.36
            m.envMapIntensity = spec.id === 'slr' ? 1.15 : 1.7
          }
        } else if (spec.id === 'db9' && name === 'lambert1') {
          m.color.setHex(0x1b1e24)
          m.roughness = 0.65
          m.metalness = 0.28
        } else if (isRim) {
          if (setup.rim > 0) m.color.setHex(rimHex)
          m.metalness = 0.82
          m.roughness = 0.18
          m.envMapIntensity = 1.9
        }

        matMap.set(origMat, m)
        return m
      }

      const bodyGroup = new T.Group()
      bodyGroup.position.copy(src.model.root.position)
      bodyGroup.position.y = -drop
      src.model.root.updateMatrixWorld(true)
      const rootInv = new T.Matrix4().copy(src.model.root.matrixWorld).invert()
      const relMat = new T.Matrix4()
      const posV = new T.Vector3(), quatV = new T.Quaternion(), sclV = new T.Vector3()
      const isVisibleBranch = (node, stopAt) => {
        for (let cur = node; cur && cur !== stopAt; cur = cur.parent) {
          if (cur.visible === false) return false
        }
        return true
      }
      src.model.root.traverse((obj) => {
        if (!obj.isMesh || !obj.geometry) return
        if (!isVisibleBranch(obj, src.model.root)) return
        if (obj.geometry.type === 'PlaneGeometry') return // skip license plate custom ShaderMaterial in studio
        const mesh = new T.Mesh(obj.geometry, makeStudioMat(obj.material))
        relMat.multiplyMatrices(rootInv, obj.matrixWorld)
        relMat.decompose(posV, quatV, sclV)
        mesh.position.copy(posV)
        mesh.quaternion.copy(quatV)
        mesh.scale.copy(sclV)
        bodyGroup.add(mesh)
      })
      carContainer.add(bodyGroup)

      for (const w of src.model.wheels) {
        const wg = new T.Group()
        wg.position.copy(w.h.position)
        w.m.updateMatrixWorld(true)
        const wInv = new T.Matrix4().copy(w.m.matrixWorld).invert()
        w.m.traverse((obj) => {
          if (!obj.isMesh || !obj.geometry) return
          if (!isVisibleBranch(obj, w.m)) return
          const mesh = new T.Mesh(obj.geometry, makeStudioMat(obj.material))
          relMat.multiplyMatrices(wInv, obj.matrixWorld)
          relMat.decompose(posV, quatV, sclV)
          mesh.position.copy(posV)
          mesh.quaternion.copy(quatV)
          mesh.scale.copy(sclV)
          wg.add(mesh)
        })
        carContainer.add(wg)
      }
    } else {
      // Quick placeholder while GLB finishes downloading (~100ms)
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
    }

    // Position headlight glow coronas
    const lamps = src.lamps || { h: [spec.len[0] - 0.12, 0.65, spec.wid * 0.68] }
    hlSprites[0].position.set(lamps.h[0] + 0.08, Math.max(0.45, lamps.h[1] - drop), Math.max(0.42, lamps.h[2]))
    hlSprites[1].position.set(lamps.h[0] + 0.08, Math.max(0.45, lamps.h[1] - drop), -Math.max(0.42, lamps.h[2]))
    shadow.scale.set(spec.body.L / 4.5, spec.body.W / 1.9, 1)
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
    baseZoom = 1.18,
    baseAngle = -0.68,
    basePitch = 0.14

  function draw() {
    const now = performance.now()
    const dt = Math.min(0.05, (now - lastTime) * 0.001)
    lastTime = now
    const page = canvas.parentElement?.dataset?.screen || 'home'
    if (mode !== page) {
      mode = page
      autoSpin = page !== 'inspect'
      baseAngle = page === 'home' ? -0.62 : page === 'tune' ? -0.78 : page === 'fleet' ? -0.58 : -0.72
      basePitch = page === 'home' ? 0.11 : page === 'tune' ? 0.15 : 0.13
      baseZoom = page === 'home' ? 1.24 : page === 'tune' ? 1.12 : page === 'inspect' ? 1.02 : 1.18
      angle = baseAngle
      height = basePitch
      dist = baseZoom
    }

    const src = window.__g.car()
    if (src && (lastCar !== src || lastModel !== (src.model || null))) {
      cloneForShowroom(src)
    }

    const sec = now * 0.001
    ringMat.uniforms.uTime.value = sec
    reflFloorMat.uniforms.uTime.value = sec
    volBeamMat.uniforms.uTime.value = sec
    motes.rotation.y = sec * 0.035
    if (autoSpin && !drag) {
      angle += dt * (page === 'home' ? 0.18 : 0.12)
    }

    const blend = Math.max(0, (transition - now) / 420) ** 3
    if (!blend) transition = 0
    const azimuth = angle - 0.45 * blend
    const carLen = (lastCar?.sp?.body?.L || 4.5) / 4.5
    const rad = dist * Math.max(5.6, 8.6 / Math.max(0.7, camera.aspect)) * carLen
    camera.position.set(Math.cos(azimuth) * rad, 0.56 + height * rad, Math.sin(azimuth) * rad)
    camera.lookAt(0, 0.56, 0)
    camera.updateMatrixWorld()

    // PASS 1: Render REAL mirrored Planar Reflection of the 3D car onto reflRT!
    reflCam.copy(camera)
    reflCam.position.y = -camera.position.y
    reflCam.up.set(0, -1, 0)
    reflCam.lookAt(0, -0.56, 0)
    reflCam.updateMatrixWorld()
    reflMatrix.copy(biasMatrix).multiply(reflCam.projectionMatrix).multiply(reflCam.matrixWorldInverse)
    reflFloor.visible = false
    shadow.visible = false
    turntable.visible = false
    volBeams.visible = false
    renderer.setRenderTarget(reflRT)
    renderer.setClearColor(0x000000, 0)
    renderer.clear()
    renderer.render(scene, reflCam)
    renderer.setRenderTarget(null)
    reflFloor.visible = true
    shadow.visible = true
    turntable.visible = true
    volBeams.visible = true

    // PASS 2: Render final Showroom frame with live floor reflection + volumetric beams!
    renderer.render(scene, camera)
  }

  canvas.onpointerdown = (e) => {
    drag = [e.clientX, e.clientY]
    autoSpin = false
    canvas.setPointerCapture(e.pointerId)
  }
  canvas.onpointermove = (e) => {
    if (!drag) return
    angle += (e.clientX - drag[0]) * 0.0085
    height = Math.min(0.62, Math.max(0.03, height + (e.clientY - drag[1]) * 0.003))
    drag = [e.clientX, e.clientY]
  }
  canvas.onpointerup = canvas.onlostpointercapture = () => (drag = null)
  canvas.onwheel = (e) => {
    e.preventDefault()
    dist = Math.max(0.72, Math.min(2.1, dist + e.deltaY * 0.0007))
  }
  canvas.ondblclick = () => {
    angle = baseAngle
    dist = baseZoom
    height = basePitch
    autoSpin = true
  }

  size()
  update()
  return {
    update,
    draw,
    resize: size,
    reveal() {
      transition = performance.now() + 420
    },
    rotate(delta) {
      angle += delta
    },
  }
}
