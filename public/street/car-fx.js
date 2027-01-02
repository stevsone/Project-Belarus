// Full Car Optics & Visual FX:
// - Volumetric Xenon Headlight Cones (Low/High Beam + Fog Glare Boost)
// - Working Left/Right Turn Signals & Hazard Lights (Front & Rear Amber Halos)
// - Crisp Brake Light Intensification & Bright White Reverse Lights (Gear R)
// - NFS Underground 2 Underglow Neon + Wet Asphalt Projection
// - Dual NOS Cyan Jet Flames & Amber Decel Exhaust Backfire Pops
;(() => {
  let glowTex = null

  function getGlowTexture(T) {
    if (glowTex) return glowTex
    const c = document.createElement('canvas')
    c.width = c.height = 128
    const g = c.getContext('2d')
    const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64)
    gr.addColorStop(0.0, 'rgba(255,255,255,1)')
    gr.addColorStop(0.22, 'rgba(240,248,255,0.82)')
    gr.addColorStop(0.55, 'rgba(180,225,255,0.22)')
    gr.addColorStop(1.0, 'rgba(0,0,0,0)')
    g.fillStyle = gr
    g.fillRect(0, 0, 128, 128)
    glowTex = new T.CanvasTexture(c)
    return glowTex
  }

  function makeBeamMaterial(T) {
    return new T.ShaderMaterial({
      uniforms: {
        uColor: { value: new T.Color(0xdcf0ff) },
        uIntensity: { value: 0.45 },
      },
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      side: T.DoubleSide,
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vNormalV;
        varying vec3 vViewPos;
        void main() {
          vUv = uv;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vViewPos = -mv.xyz;
          vNormalV = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        uniform float uIntensity;
        varying vec2 vUv;
        varying vec3 vNormalV;
        varying vec3 vViewPos;
        void main() {
          float along = clamp(1.0 - vUv.y, 0.0, 1.0);
          float fadeDist = pow(1.0 - along, 1.75) * smoothstep(0.0, 0.06, along);
          vec3 V = normalize(vViewPos);
          float edge = pow(abs(dot(normalize(vNormalV), V)), 1.6);
          float alpha = fadeDist * edge * uIntensity;
          if (alpha < 0.002) discard;
          gl_FragColor = vec4(uColor * (1.15 - 0.35 * along), alpha);
        }
      `,
    })
  }

  function makeUnderglowMaterial(T) {
    return new T.ShaderMaterial({
      uniforms: {
        uColor: { value: new T.Color(0x00e8ff) },
        uOpacity: { value: 0.0 },
        uTime: { value: 0.0 },
      },
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      side: T.DoubleSide,
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        uniform float uOpacity;
        uniform float uTime;
        varying vec2 vUv;
        void main() {
          vec2 p = vUv * 2.0 - 1.0;
          vec2 q = abs(p) - vec2(0.42, 0.34);
          float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
          float core = 1.0 - smoothstep(-0.18, 0.56, d);
          float pulse = 0.92 + 0.08 * sin(uTime * 3.6);
          float a = core * core * uOpacity * pulse;
          if (a < 0.003) discard;
          gl_FragColor = vec4(uColor * (1.2 + 0.4 * core), a);
        }
      `,
    })
  }

  function makeFlameMaterial(T) {
    return new T.ShaderMaterial({
      uniforms: {
        uColorA: { value: new T.Color(0x4cf0ff) },
        uColorB: { value: new T.Color(0xffffff) },
        uPower: { value: 0.0 },
        uTime: { value: 0.0 },
      },
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      side: T.DoubleSide,
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 uColorA, uColorB;
        uniform float uPower, uTime;
        varying vec2 vUv;
        void main() {
          float along = clamp(1.0 - vUv.y, 0.0, 1.0);
          float flick = 0.8 + 0.2 * sin(uTime * 68.0 + along * 14.0);
          float a = pow(1.0 - along, 1.4) * smoothstep(0.0, 0.12, along) * uPower * flick;
          if (a < 0.01) discard;
          vec3 col = mix(uColorB, uColorA, smoothstep(0.08, 0.72, along));
          gl_FragColor = vec4(col * 1.8, a);
        }
      `,
    })
  }

  Street.highBeam = false

  // Exact per-car 3D exhaust pipe outlets measured directly from loaded GLB models (+X forward, +Y up, +Z right)
  // Format: [[x, y, z, yawRad, scale], ...] where yaw=0 shoots straight backward (-X); yaw=-PI/2 shoots RIGHT (+Z)!
  const EXHAUST_PIPES = {
    e46:      [[-0.68, 0.21, 0.94, -1.28, 0.86], [-0.54, 0.21, 0.94, -1.28, 0.86]], // BMW M3 GTR ALMS: twin RIGHT side-exit!
    slr:      [[0.46, 0.25, -0.96, 1.32, 0.78], [0.58, 0.25, -0.96, 1.32, 0.78], [0.46, 0.25, 0.96, -1.32, 0.78], [0.58, 0.25, 0.96, -1.32, 0.78]], // SLR McLaren: twin side-exits behind front wheels!
    viper:    [[-0.58, 0.17, -0.96, 1.24, 0.92], [-0.58, 0.17, 0.96, -1.24, 0.92]],  // Viper SRT-10: BOTH side sills!
    jewels:   [[-0.63, 0.29, -0.92, 1.22, 0.86], [-0.63, 0.29, 0.92, -1.22, 0.86]],  // Jewels Mustang GT: side-exit KIT05!
    mustang:  [[-2.28, 0.24, -0.52, 0, 1.0], [-2.28, 0.24, 0.52, 0, 1.0]],           // Razor Mustang GT: dual rear!
    r34:      [[-2.27, 0.27, -0.44, 0, 1.08]],                                       // Skyline R34: LEFT twin cannon ONLY!
    c209:     [[-2.23, 0.31, -0.46, 0, 0.72], [-2.23, 0.31, -0.35, 0, 0.72], [-2.23, 0.31, 0.35, 0, 0.72], [-2.23, 0.31, 0.46, 0, 0.72]], // CLK 500: quad rear!
    corvette: [[-2.23, 0.30, -0.14, 0, 0.78], [-2.23, 0.30, 0.14, 0, 0.78]],         // Corvette C6: CENTER quad!
    cayman:   [[-2.14, 0.30, -0.10, 0, 0.84], [-2.14, 0.30, 0.10, 0, 0.84]],         // Cayman S: CENTER dual!
    evo:      [[-2.19, 0.40, -0.42, 0, 0.92], [-2.19, 0.40, 0.42, 0, 0.92]],         // Evo VIII KIT04: wide dual rear!
    eclipse:  [[-2.04, 0.25, -0.72, 0, 0.88], [-2.04, 0.25, 0.72, 0, 0.88]],         // Eclipse GT KIT05: wide dual rear!
    z350:     [[-2.20, 0.24, -0.46, 0, 0.95], [-2.20, 0.24, 0.46, 0, 0.95]],         // Nissan 350Z: dual rear!
    db9:      [[-2.28, 0.28, -0.52, 0, 0.94], [-2.28, 0.28, 0.52, 0, 0.94]],         // Aston DB9: dual rear!
    gallardo: [[-2.10, 0.38, -0.58, 0, 0.95], [-2.10, 0.38, 0.58, 0, 0.95]],         // Gallardo V10: dual rear!
    p997:     [[-2.18, 0.28, -0.48, 0, 0.92], [-2.18, 0.28, 0.48, 0, 0.92]],         // Porsche 911 997: dual rear!
    se3p:     [[-2.18, 0.29, -0.52, 0, 0.94], [-2.18, 0.29, 0.52, 0, 0.94]],         // Mazda RX-8: dual rear!
    a80:      [[-2.22, 0.26, 0.50, 0, 1.12]],                                        // Toyota Supra RZ: SINGLE right cannon!
    is300:      [[-2.18, 0.25, 0.48, 0, 1.02]],                                        // Lexus IS 300: SINGLE right pipe!
    gti:        [[-2.06, 0.26, -0.44, 0, 0.92]],                                       // VW Golf GTI Mk5: SINGLE left twin!
    charger70:  [[-2.58, 0.26, -0.58, 0, 1.06], [-2.58, 0.26, 0.58, 0, 1.06]],         // 1970 Charger R/T: dual thunder pipes!
    rx7veil:    [[-2.18, 0.25, -0.54, 0, 0.98], [-2.18, 0.25, 0.54, 0, 0.98]],         // VeilSide RX-7 Fortune: dual cannons!
    challenger: [[-2.46, 0.27, -0.56, 0, 1.02], [-2.46, 0.27, 0.56, 0, 1.02]],         // Challenger SRT: dual rectangular exits!
    gtr35:      [[-2.32, 0.28, -0.54, 0, 0.88], [-2.32, 0.28, -0.38, 0, 0.88], [-2.32, 0.28, 0.38, 0, 0.88], [-2.32, 0.28, 0.54, 0, 0.88]], // GT-R R35: quad titanium cannons!
    r34ff:      [[-2.27, 0.27, -0.45, 0, 1.08]],                                       // Brian's 2F2F Skyline R34: left cannon!
    eclipse95:  [[-2.04, 0.25, -0.72, 0, 0.90], [-2.04, 0.25, 0.72, 0, 0.90]],         // Brian's F&F 1 Eclipse: dual cannons!
  }
  Street.EXHAUST_PIPES = EXHAUST_PIPES

  // Shared 79 BPM European automotive blinker clock synced 1:1 across 3D lights, HUD dial & relay click-clack audio!
  Street.getBlinkerState = () => {
    const opt = Street.optics || {}
    const any = !!(opt.left || opt.right || opt.hazard)
    if (!any) return { any: false, phase: false, left: false, right: false }
    const phase = (Math.floor(performance.now() / 380) % 2) === 0
    return {
      any: true,
      phase,
      left: phase && !!(opt.left || opt.hazard),
      right: phase && !!(opt.right || opt.hazard),
    }
  }

  let turnBulbTex = null
  function getTurnBulbTexture(T) {
    if (turnBulbTex) return turnBulbTex
    const c = document.createElement('canvas')
    c.width = c.height = 128
    const g = c.getContext('2d')
    const gr = g.createRadialGradient(64, 64, 4, 64, 64, 62)
    gr.addColorStop(0.0, 'rgba(255, 250, 210, 1.0)')
    gr.addColorStop(0.32, 'rgba(255, 178, 16, 0.98)')
    gr.addColorStop(0.62, 'rgba(255, 122, 0, 0.88)')
    gr.addColorStop(0.84, 'rgba(230, 88, 0, 0.30)')
    gr.addColorStop(1.0, 'rgba(200, 60, 0, 0.0)')
    g.fillStyle = gr
    g.fillRect(0, 0, 128, 128)
    turnBulbTex = new T.CanvasTexture(c)
    return turnBulbTex
  }

  Street.attachCarFX = (car) => {
    const api = window.__g
    if (!api?.THREE || !car?.body) return null
    const T = api.THREE
    if (car.fx) {
      car.body.remove(car.fx.group)
      car.fx = null
    }
    const spec = car.sp
    const lamps = car.lamps || {
      h: [spec.len[0] - 0.12, 0.66, spec.wid * 0.68],
      t: [spec.len[1] + 0.1, 0.76, spec.wid * 0.68],
    }
    const tex = getGlowTexture(T)
    const group = new T.Group()
    group.name = 'streetCarFX'

    // 1. Volumetric 3D Headlight Cones + Bright Xenon Coronas
    const beamMat = makeBeamMaterial(T)
    const coneGeo = new T.ConeGeometry(2.45, 24.0, 22, 1, true)
    coneGeo.translate(0, -12.0, 0)
    coneGeo.rotateZ(Math.PI / 2 - 0.055)
    const beams = []
    const coronas = []
    const glowMat = new T.SpriteMaterial({
      map: tex,
      color: 0xdcf0ff,
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      opacity: 0.75,
    })
    const hx = lamps.h[0] + 0.04, hy = Math.max(0.45, lamps.h[1]), hz = Math.max(0.45, lamps.h[2])
    const tx = lamps.t[0] - 0.06, ty = Math.max(0.54, lamps.t[1]), tz = Math.max(0.45, lamps.t[2])

    for (const side of [-1, 1]) {
      const cone = new T.Mesh(coneGeo, beamMat)
      cone.position.set(hx, hy, side * hz)
      cone.rotation.y = side * 0.035
      cone.renderOrder = 12
      cone.frustumCulled = false
      group.add(cone)
      beams.push(cone)

      const sp = new T.Sprite(glowMat)
      sp.position.set(hx + 0.04, hy, side * hz)
      sp.scale.set(0.92, 0.58, 1)
      sp.renderOrder = 13
      group.add(sp)
      coronas.push(sp)
    }

    // 2. Rear Tail & Brake Light Halos (bright crimson flare under braking!)
    const tailGlowMat = new T.SpriteMaterial({
      map: tex,
      color: 0xff1a12,
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      opacity: 0.55,
    })
    const tailCoronas = []
    for (const side of [-1, 1]) {
      const sp = new T.Sprite(tailGlowMat)
      sp.position.set(tx, ty, side * tz)
      sp.scale.set(0.84, 0.46, 1)
      sp.renderOrder = 13
      group.add(sp)
      tailCoronas.push(sp)
    }

    // 3. Bright White Reverse Lights (active in Gear 'R'!)
    const revMat = new T.SpriteMaterial({
      map: tex,
      color: 0xf4fbff,
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      opacity: 0.92,
    })
    const revCoronas = []
    for (const side of [-1, 1]) {
      const sp = new T.Sprite(revMat)
      sp.position.set(tx - 0.02, ty - 0.04, side * (tz * 0.68))
      sp.scale.set(0.62, 0.36, 1)
      sp.visible = false
      sp.renderOrder = 14
      group.add(sp)
      revCoronas.push(sp)
    }

    // 4. Amber Turn Signal / Hazard Lights (Front & Rear Left/Right — Solid Daylight Core + Additive Halo!)
    // Note: in car local coords (+X forward, +Z right -> -Z is left, +Z is right)
    const bulbTex = getTurnBulbTexture(T)
    const turnCoreL = new T.SpriteMaterial({
      map: bulbTex, color: 0xffffff, transparent: true, depthWrite: false, opacity: 0.98,
    })
    const turnHaloL = new T.SpriteMaterial({
      map: tex, color: 0xff9408, transparent: true, depthWrite: false, blending: T.AdditiveBlending, opacity: 0.95,
    })
    const turnCoreR = new T.SpriteMaterial({
      map: bulbTex, color: 0xffffff, transparent: true, depthWrite: false, opacity: 0.98,
    })
    const turnHaloR = new T.SpriteMaterial({
      map: tex, color: 0xff9408, transparent: true, depthWrite: false, blending: T.AdditiveBlending, opacity: 0.95,
    })
    const blinkL = [], blinkR = []
    for (const [bx, by, bz] of [[hx + 0.04, hy - 0.02, -(hz + 0.11)], [tx - 0.04, ty, -(tz + 0.10)]]) {
      const core = new T.Sprite(turnCoreL)
      core.position.set(bx, by, bz)
      core.scale.set(0.38, 0.28, 1)
      core.visible = false
      core.renderOrder = 16
      group.add(core)
      blinkL.push(core)
      const halo = new T.Sprite(turnHaloL)
      halo.position.set(bx, by, bz)
      halo.scale.set(0.95, 0.64, 1)
      halo.visible = false
      halo.renderOrder = 15
      group.add(halo)
      blinkL.push(halo)
    }
    for (const [bx, by, bz] of [[hx + 0.04, hy - 0.02, hz + 0.11], [tx - 0.04, ty, tz + 0.10]]) {
      const core = new T.Sprite(turnCoreR)
      core.position.set(bx, by, bz)
      core.scale.set(0.38, 0.28, 1)
      core.visible = false
      core.renderOrder = 16
      group.add(core)
      blinkR.push(core)
      const halo = new T.Sprite(turnHaloR)
      halo.position.set(bx, by, bz)
      halo.scale.set(0.95, 0.64, 1)
      halo.visible = false
      halo.renderOrder = 15
      group.add(halo)
      blinkR.push(halo)
    }

    // 5. NFS Underground 2 Underglow Neon plane under chassis
    const neonMat = makeUnderglowMaterial(T)
    const neonMesh = new T.Mesh(new T.PlaneGeometry(spec.body.L * 1.56, spec.body.W * 2.05), neonMat)
    neonMesh.rotation.x = -Math.PI / 2
    neonMesh.position.set((spec.len[0] + spec.len[1]) * 0.5, 0.08, 0)
    neonMesh.renderOrder = 10
    neonMesh.frustumCulled = false
    group.add(neonMesh)

    // 6. Exact Per-Car Exhaust NOS & Backfire Flames (measured directly from GLB pipes!)
    const flameMat = makeFlameMaterial(T)
    const flameGeo = new T.ConeGeometry(0.095, 1.25, 12, 1, true)
    flameGeo.translate(0, -0.625, 0)
    flameGeo.rotateZ(-Math.PI / 2)
    const pipeDefs = EXHAUST_PIPES[spec.id] || [
      [spec.len[1] - 0.04, 0.26, -Math.min(0.54, spec.wid * 0.5), 0, 1],
      [spec.len[1] - 0.04, 0.26, Math.min(0.54, spec.wid * 0.5), 0, 1],
    ]
    const flames = []
    for (const [px, py, pz, pyaw, pscale = 1] of pipeDefs) {
      const fl = new T.Mesh(flameGeo, flameMat)
      fl.position.set(px, py, pz)
      fl.rotation.y = pyaw || 0
      fl.userData.baseScale = pscale
      fl.renderOrder = 14
      fl.frustumCulled = false
      fl.visible = false
      group.add(fl)
      flames.push(fl)
    }

    // 6. Active Aero Rear Wing / SLR McLaren Braking Airbrake (from NFS MW config: mw_active_aero = on!)
    let activeAero = null
    const AERO_SPECS = {
      slr:      { x: spec.len[1] + 0.30, y: spec.h * 0.72, w: spec.wid * 1.48, d: 0.38, maxLift: 0.16, airbrakeDeg: 52 },
      gallardo: { x: spec.len[1] + 0.24, y: spec.h * 0.74, w: spec.wid * 1.54, d: 0.28, maxLift: 0.18, airbrakeDeg: 18 },
      p997:     { x: spec.len[1] + 0.28, y: spec.h * 0.72, w: spec.wid * 1.42, d: 0.26, maxLift: 0.16, airbrakeDeg: 22 },
      db9:      { x: spec.len[1] + 0.22, y: spec.h * 0.74, w: spec.wid * 1.38, d: 0.22, maxLift: 0.10, airbrakeDeg: 16 },
    }
    const aeroCfg = AERO_SPECS[spec.id]
    if (aeroCfg) {
      const aeroGrp = new T.Group()
      aeroGrp.position.set(aeroCfg.x, aeroCfg.y, 0)
      const bladeMat = new T.MeshStandardMaterial({ color: spec.color, roughness: 0.22, metalness: 0.55 })
      const strutMat = new T.MeshStandardMaterial({ color: 0x181c22, roughness: 0.45, metalness: 0.75 })
      const blade = new T.Mesh(new T.BoxGeometry(aeroCfg.d, 0.042, aeroCfg.w), bladeMat)
      blade.position.y = 0.04
      aeroGrp.add(blade)
      for (const sz of [-aeroCfg.w * 0.32, aeroCfg.w * 0.32]) {
        const st = new T.Mesh(new T.BoxGeometry(0.055, 0.22, 0.045), strutMat)
        st.position.set(0, -0.07, sz)
        aeroGrp.add(st)
      }
      aeroGrp.visible = false
      group.add(aeroGrp)
      activeAero = { grp: aeroGrp, cfg: aeroCfg, lift: 0, pitch: 0 }
    }

    car.body.add(group)
    car.fx = {
      group,
      beamMat, beams, glowMat, coronas,
      tailGlowMat, tailCoronas,
      revCoronas, blinkL, blinkR,
      neonMat, neonMesh,
      flameMat, flames, lamps,
      activeAero,
    }
    Street.applyCarTuning(car)
    return car.fx
  }

  Street.applyCarTuning = (car) => {
    if (!car?.sp) return
    const spec = car.sp
    const setup = spec.setup
    const T = window.__g?.THREE
    if (!T) return

    if (car.model) {
      if (car.kit) car.kit.visible = false
      if (car.own) for (const m of car.own) m.visible = false
      for (const w of car.wheels) w.h.visible = false
      const mwDrop = (Street.mwTune?.rideHeight ?? 0) * 0.01
      const drop = (setup.stance || 0) * 0.032 - mwDrop
      car.model.root.position.y = Math.max(-0.14, Math.min(0.08, -drop))

      const vinylMode = setup.vinyl ?? 3
      const fin = Street.finishes?.[setup.finish || 0] || { roughness: 0.14, metalness: 0.34, clearcoat: 1.0, ccRough: 0.045, env: 1.95 }
      const decalCode = Street.resolveDecalUniform ? Street.resolveDecalUniform(spec.id, vinylMode) : 0
      const isChameleon = fin.iridescence ? 1 : 0
      const col = new T.Color(spec.color)
      for (const mat of car.model.paint || []) {
        if (mat._origMap === undefined) {
          mat._origMap = mat.map || null
          mat._origColor = mat.color.clone()
          mat._origRough = mat.roughness
          mat._origMetal = mat.metalness
        }
        if (Street.installPaintDecalShader) {
          Street.installPaintDecalShader(mat, decalCode, vinylMode === 3 ? 0 : isChameleon)
        }
        if (vinylMode === 3 && (spec.id === 'r34ff' || spec.id === 'eclipse95')) {
          if (mat.userData?.uFFOn) mat.userData.uFFOn.value = 1
          mat.map = null
          mat.color.setHex(0xffffff)
          mat.roughness = 0.13
          mat.metalness = spec.id === 'r34ff' ? 0.56 : 0.36
          if ('clearcoat' in mat) { mat.clearcoat = 1.0; mat.clearcoatRoughness = 0.045 }
          mat.envMapIntensity = 2.05
        } else if (vinylMode === 3 && spec.id === 'charger70' && mat.name === 'CAR_BODY_PAINT') {
          mat.map = null
          mat.color.setHex(0x0b0d11)
          mat.roughness = 0.12
          mat.metalness = 0.44
          if ('clearcoat' in mat) { mat.clearcoat = 1.0; mat.clearcoatRoughness = 0.04 }
          mat.envMapIntensity = 2.1
        } else if (vinylMode === 3 && spec.id === 'rx7veil' && /^(matte__ff8e040c1|matte__ff880d0d1)$/i.test(mat.name || '')) {
          mat.map = null
          mat.color.setHex(0xea5b0c)
          mat.roughness = 0.13
          mat.metalness = 0.36
          if ('clearcoat' in mat) { mat.clearcoat = 1.0; mat.clearcoatRoughness = 0.045 }
          mat.envMapIntensity = 1.95
        } else if (vinylMode === 3 && mat._origMap) {
          if (mat.userData?.uFFOn) mat.userData.uFFOn.value = 1
          mat.map = mat._origMap
          mat.color.setHex(0xffffff)
          mat.roughness = 0.14
          mat.metalness = 0.28
          if ('clearcoat' in mat) { mat.clearcoat = 1.0; mat.clearcoatRoughness = 0.055 }
          mat.envMapIntensity = 2.15
        } else {
          if (mat.userData?.uFFOn) mat.userData.uFFOn.value = 0
          mat.map = null
          mat.color.copy(col)
          mat.roughness = fin.roughness
          mat.metalness = fin.metalness
          if ('clearcoat' in mat) { mat.clearcoat = fin.clearcoat; mat.clearcoatRoughness = fin.ccRough }
          mat.envMapIntensity = fin.env
        }
        mat.needsUpdate = true
      }

      Street.syncCarUpgrade?.(car)

      const rimList = Street.rimColors || [null, 0x2c3038, 0xc48b35, 0xf8f6ec, 0xd8a832, 0xe8eef6]
      const rimHex = rimList[setup.rim || 0]
      for (const mat of car.model.rimMats || []) {
        if (!rimHex && mat._origColor) mat.color.copy(mat._origColor)
        else if (rimHex) mat.color.setHex(rimHex)
        mat.metalness = setup.rim === 5 ? 0.96 : Math.max(0.76, mat.metalness)
        mat.roughness = setup.rim === 5 ? 0.06 : Math.min(0.22, mat.roughness)
        mat.needsUpdate = true
      }

      // Apply tuned Brembo brake caliper colors to all road wheels
      const calCfg = Street.calipers?.[setup.caliper || 0]
      for (const w of car.model.wheels || []) {
        w.h?.traverse?.((o) => {
          const m = o.material
          if (m?.userData?.caliperMat) {
            const hex = calCfg?.hex ?? m.userData._origCaliperHex ?? 0xc9281a
            m.color.setHex(hex)
            m.needsUpdate = true
          }
        })
        // Subtle sport negative camber on steering hub (YXZ order -> zero wheel wobble!)
        const camb = (setup.stance || 0) * 0.032
        if (w.h) {
          w.h.rotation.order = 'YXZ'
          w.h.rotation.x = Math.sign(w.z) * camb
        }
      }

      // Apply window glass tint level (0=Clear .. 3=Bunker 95%)
      const tintOp = Street.tints?.[setup.tint ?? 1] ?? 0.56
      car.model.root?.traverse?.((o) => {
        const m = o.material
        if (!m || !m.transparent) return
        const nl = (m.name || '').toLowerCase()
        if ((/glass|glace|vitre|steklo|window|ventana|cristal|parabris/i.test(nl) && !/faro|light|lamp|brake/i.test(nl)) || m.name === '__db9_glass') {
          m.opacity = tintOp
          m.needsUpdate = true
        }
      })
    }

    if (car.fx) {
      const lc = Street.lampColors[setup.lamps || 0] || Street.lampColors[0]
      car.fx.beamMat.uniforms.uColor.value.setHex(lc.hex)
      car.fx.glowMat.color.setHex(lc.hex)
      const nc = Street.neons[setup.neon || 0] || Street.neons[0]
      car.fx.neonMat.uniforms.uColor.value.setHex(nc.hex)
    }
  }

  Street.updateCarFX = (car, p, dt) => {
    const api = window.__g
    if (!car || !api) return
    if (!car.fx) Street.attachCarFX(car)
    const fx = car.fx
    if (!fx) return
    const night = api.U?.uNight?.value ?? 0
    const rain = api.U?.uRain?.value ?? 0
    const snow = api.U?.uSnow?.value ?? 0
    const fog = api.U?.uFog?.value ?? 0.00035
    const fogBoost = Math.min(1.8, Math.max(0, (fog - 0.0005) * 900))
    const t = api.U?.uTime?.value ?? performance.now() * 0.001
    const inCockpit = api.S?.view === 1 && !Street.onFoot?.active
    const high = Street.highBeam ? 1.6 : 1.0
    const lampHealth = car.hl ?? 1

    // 1. Headlight Beams & Glare Coronas (amplified beautifully in Night + Fog!)
    const beamVis = Math.max(night * 0.95, rain * 0.35, snow * 0.32, fogBoost * 0.65, Street.highBeam ? 0.58 : 0.1) * lampHealth
    fx.beamMat.uniforms.uIntensity.value = (inCockpit ? 0.18 : 0.36 + fogBoost * 0.18) * beamVis * high
    for (const cone of fx.beams) {
      cone.visible = beamVis > 0.05 && api.S.mode === 'play'
      cone.scale.set(high > 1 ? 1.48 : 1.0, (high > 1 ? 1.18 : 1.0) + fogBoost * 0.25, (high > 1 ? 1.18 : 1.0) + fogBoost * 0.25)
    }
    fx.glowMat.opacity = Math.min(0.98, (0.30 + night * 0.65 + fogBoost * 0.25) * high * lampHealth)
    const cScale = 1.0 + fogBoost * 0.55 + (Street.highBeam ? 0.25 : 0)
    for (const sp of fx.coronas) {
      sp.visible = !inCockpit && lampHealth > 0.2
      sp.scale.set(0.92 * cScale, 0.58 * cScale, 1)
    }

    // 2. Deep Ruby Brake & Tail Light Halos (clean & tight in daylight, bright crimson flare on braking!)
    const braking = p.br ? 1.0 : 0.0
    fx.tailGlowMat.color.setHex(0xd80b08)
    fx.tailGlowMat.opacity = Math.min(0.85, 0.06 + night * 0.34 + braking * 0.54)
    const tailScale = (braking ? 1.08 : 0.56) * (1 + fogBoost * 0.24)
    for (const sp of fx.tailCoronas) {
      sp.visible = !inCockpit && (night > 0.1 || braking > 0)
      sp.scale.set(0.76 * tailScale, 0.40 * tailScale, 1)
    }

    // 3. White Reverse Lights when in Gear 'R'
    const reversing = p.gear === 'R' && api.S.mode === 'play'
    for (const sp of fx.revCoronas) sp.visible = reversing && !inCockpit
    if (reversing && api.li) {
      const r = Math.cos(p.a), a = Math.sin(p.a)
      api.li.add(p.x - r * (Math.abs(car.sp.len[1]) + 2.6), p.z - a * (Math.abs(car.sp.len[1]) + 2.6), p.a, 5.5, 3.2, 0, 1.35, 1.4, 1.5)
    }

    // 4. Blinking Left / Right Turn Signals & Hazard Lights (Synced 1:1 with HUD dial & relay click-clack!)
    const blk = Street.getBlinkerState ? Street.getBlinkerState() : { left: false, right: false }
    const showL = !inCockpit && blk.left
    const showR = !inCockpit && blk.right
    for (const sp of fx.blinkL) sp.visible = showL
    for (const sp of fx.blinkR) sp.visible = showR
    if ((showL || showR) && api.li && api.S.mode === 'play') {
      const r = Math.cos(p.a), a = Math.sin(p.a)
      const lat = (showR ? 1 : 0) - (showL ? 1 : 0)
      api.li.add(p.x - a * lat * 1.45, p.z + r * lat * 1.45, p.a, 4.8, 3.8, 0, 1.8, 0.85, 0.08)
    }

    // 5. NFS Underground 2 Underglow Neon (vivid at night/U2/Cyberpunk, subtle glow in dusk/day when equipped!)
    const neonCfg = Street.neons[car.sp.setup.neon || 0]
    const stId = Street.styles?.current
    const strongNeon = night > 0.35 || stId === 'nfsu2' || stId === 'cyberpunk'
    const neonOn = neonCfg && (neonCfg.hex !== 0 || neonCfg.rainbow) && !inCockpit
    fx.neonMesh.visible = neonOn
    if (neonOn) {
      if (neonCfg.rainbow) {
        fx.neonMat.uniforms.uColor.value.setHSL((t * 0.24) % 1, 0.96, 0.56)
      }
      fx.neonMat.uniforms.uTime.value = t
      fx.neonMat.uniforms.uOpacity.value = strongNeon
        ? Math.min(0.95, 0.38 + night * 0.58 + rain * 0.16)
        : Math.min(0.42, 0.24 + rain * 0.14 + fogBoost * 0.12)
      if (api.li && api.S.mode === 'play' && (night > 0.12 || strongNeon)) {
        const c = fx.neonMat.uniforms.uColor.value
        const str = strongNeon ? 0.45 + night * 1.35 : 0.25
        api.li.add(p.x, p.z, p.a, car.sp.body.L * 0.85, car.sp.body.W * 1.25, 0, c.r * str, c.g * str, c.b * str)
      }
    }

    // 6. Long-Range Focused Xenon Road Lightmap
    if (api.li && api.S.mode === 'play' && (night > 0.15 || Street.highBeam || fogBoost > 0.4)) {
      const lc = Street.lampColors[car.sp.setup.lamps || 0] || Street.lampColors[0]
      const r = Math.cos(p.a), a = Math.sin(p.a)
      const reach = (Street.highBeam ? 78 : 56) * lampHealth
      const gain = (0.9 + night * 1.15) * (Street.highBeam ? 1.5 : 1.0) * lampHealth
      const bx = p.x + r * (car.sp.len[0] + reach * 0.42)
      const bz = p.z + a * (car.sp.len[0] + reach * 0.42)
      api.li.add(bx, bz, p.a, reach * 0.48, reach * 0.25, 1, lc.beam[0] * gain, lc.beam[1] * gain, lc.beam[2] * gain)
    }

    // 7. NOS Cyan Jet Flames & Decel Backfire Pops
    const backfire = Math.max(0, p.backfire || 0)
    if (p.backfire > 0) p.backfire = Math.max(0, p.backfire - dt * 5.2)
    const flamePow = Math.max(p.boost || 0, backfire)
    const isNos = (p.boost || 0) >= backfire
    fx.flameMat.uniforms.uTime.value = t
    fx.flameMat.uniforms.uPower.value = flamePow
    if (isNos) {
      fx.flameMat.uniforms.uColorA.value.setHex(0x00d9ff)
      fx.flameMat.uniforms.uColorB.value.setHex(0xe8fcff)
    } else {
      fx.flameMat.uniforms.uColorA.value.setHex(0xff5500)
      fx.flameMat.uniforms.uColorB.value.setHex(0xffe088)
    }
    for (const fl of fx.flames) {
      fl.visible = !inCockpit && flamePow > 0.05 && api.S.mode === 'play'
      if (fl.visible) {
        const bs = fl.userData.baseScale || 1
        const stretch = (0.58 + flamePow * (isNos ? 1.05 : 0.68) + Math.sin(t * 95) * 0.12) * bs
        fl.scale.set(stretch, (0.72 + flamePow * 0.38) * bs, (0.72 + flamePow * 0.38) * bs)
      }
    }
    // 8. Active Aero Rear Spoiler & SLR McLaren Braking Airbrake (mw_active_aero = on!)
    if (fx.activeAero) {
      const aa = fx.activeAero
      const enabled = Street.activeAero !== false && !(car.sp.id !== 'slr' && (car.sp.setup.wing || 0) > 1)
      const kmh = Math.abs(p.v || 0) * 3.6
      const brakingHard = !!p.br && kmh > 55
      const tLift = enabled && (kmh > 95 || brakingHard) ? aa.cfg.maxLift : 0
      const tPitch = enabled ? ((brakingHard ? aa.cfg.airbrakeDeg : kmh > 95 ? 11 : 0) * Math.PI) / 180 : 0
      const lerp = Math.min(1, dt * 8.5)
      aa.lift += (tLift - aa.lift) * lerp
      aa.pitch += (tPitch - aa.pitch) * lerp
      aa.grp.visible = enabled && (aa.lift > 0.01 || aa.pitch > 0.02) && !inCockpit
      aa.grp.position.y = aa.cfg.y + aa.lift
      aa.grp.rotation.z = aa.pitch
    }
  }
})()
