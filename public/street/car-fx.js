// Volumetric headlight beams, headlamp coronas, NFSU2 underglow neon, NOS flames & live GLB tuning.
;(() => {
  let beamMatCache = null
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
          // Cone tip is at vUv.y = 1, far base at vUv.y = 0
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
          // Soft rounded rectangle glow under car chassis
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
    const group = new T.Group()
    group.name = 'streetCarFX'

    // 1. Volumetric 3D headlight cones (left & right)
    const beamMat = makeBeamMaterial(T)
    const coneGeo = new T.ConeGeometry(2.35, 22.0, 22, 1, true)
    // Shift tip to origin and point along +X with slight downward road pitch
    coneGeo.translate(0, -11.0, 0)
    coneGeo.rotateZ(Math.PI / 2 - 0.055)
    const beams = []
    const coronas = []
    const glowMat = new T.SpriteMaterial({
      map: getGlowTexture(T),
      color: 0xdcf0ff,
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      opacity: 0.7,
    })
    for (const side of [-1, 1]) {
      const cone = new T.Mesh(coneGeo, beamMat)
      cone.position.set(lamps.h[0] + 0.04, Math.max(0.45, lamps.h[1]), side * Math.max(0.45, lamps.h[2]))
      cone.rotation.y = side * 0.035
      cone.renderOrder = 12
      cone.frustumCulled = false
      group.add(cone)
      beams.push(cone)

      const sp = new T.Sprite(glowMat)
      sp.position.set(lamps.h[0] + 0.08, Math.max(0.45, lamps.h[1]), side * Math.max(0.45, lamps.h[2]))
      sp.scale.set(0.88, 0.56, 1)
      sp.renderOrder = 13
      group.add(sp)
      coronas.push(sp)
    }

    // 2. Rear brake / tail halos
    const tailGlowMat = new T.SpriteMaterial({
      map: getGlowTexture(T),
      color: 0xff1e16,
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      opacity: 0.5,
    })
    const tailCoronas = []
    for (const side of [-1, 1]) {
      const sp = new T.Sprite(tailGlowMat)
      sp.position.set(lamps.t[0] - 0.08, Math.max(0.55, lamps.t[1]), side * Math.max(0.45, lamps.t[2]))
      sp.scale.set(0.76, 0.42, 1)
      sp.renderOrder = 13
      group.add(sp)
      tailCoronas.push(sp)
    }

    // 3. NFS Underground 2 Underglow Neon plane under chassis
    const neonMat = makeUnderglowMaterial(T)
    const neonMesh = new T.Mesh(new T.PlaneGeometry(spec.body.L * 1.56, spec.body.W * 2.05), neonMat)
    neonMesh.rotation.x = -Math.PI / 2
    neonMesh.position.set((spec.len[0] + spec.len[1]) * 0.5, 0.08, 0)
    neonMesh.renderOrder = 10
    neonMesh.frustumCulled = false
    group.add(neonMesh)

    // 4. Dual NOS / Backfire exhaust flames
    const flameMat = makeFlameMaterial(T)
    const flameGeo = new T.ConeGeometry(0.115, 1.35, 12, 1, true)
    flameGeo.translate(0, -0.675, 0)
    flameGeo.rotateZ(-Math.PI / 2)
    const flames = []
    for (const side of [-1, 1]) {
      const fl = new T.Mesh(flameGeo, flameMat)
      fl.position.set(spec.len[1] - 0.04, 0.27, side * Math.min(0.58, spec.wid * 0.52))
      fl.renderOrder = 14
      fl.frustumCulled = false
      fl.visible = false
      group.add(fl)
      flames.push(fl)
    }

    car.body.add(group)
    car.fx = {
      group,
      beamMat,
      beams,
      glowMat,
      coronas,
      tailGlowMat,
      tailCoronas,
      neonMat,
      neonMesh,
      flameMat,
      flames,
      lamps,
    }
    Street.applyCarTuning(car)
    return car.fx
  }

  // Apply live paint/livery, metallic clearcoat, rim color, stance & FX colors to the loaded GLB car
  Street.applyCarTuning = (car) => {
    if (!car?.sp) return
    const spec = car.sp
    const setup = spec.setup
    const T = window.__g?.THREE
    if (!T) return

    // Hide procedural kit & procedural wheels when real 3D GLB model is active
    if (car.model) {
      if (car.kit) car.kit.visible = false
      if (car.own) for (const m of car.own) m.visible = false
      for (const w of car.wheels) w.h.visible = false
      // Apply stance ride height drop cleanly
      const drop = (setup.stance || 0) * 0.032
      car.model.root.position.y = -drop

      // Apply paint vs original Blacklist livery to detected paint materials
      const vinylMode = setup.vinyl ?? 3
      const col = new T.Color(spec.color)
      for (const mat of car.model.paint || []) {
        if (mat._origMap === undefined) {
          mat._origMap = mat.map || null
          mat._origColor = mat.color.clone()
          mat._origRough = mat.roughness
          mat._origMetal = mat.metalness
        }
        if (vinylMode === 3 && mat._origMap) {
          // Authentic Blacklist factory livery!
          mat.map = mat._origMap
          mat.color.setHex(0xffffff)
          mat.roughness = 0.14
          mat.metalness = 0.24
          mat.envMapIntensity = 1.95
        } else if (vinylMode === 2) {
          // Stealth Matte / Satin Carbon tint
          mat.map = null
          mat.color.copy(col)
          mat.roughness = 0.56
          mat.metalness = 0.32
          mat.envMapIntensity = 0.9
        } else if (vinylMode === 1) {
          // Pearlescent / High-Chrome Gloss
          mat.map = null
          mat.color.copy(col)
          mat.roughness = 0.08
          mat.metalness = 0.68
          mat.envMapIntensity = 2.4
        } else {
          // Metallic Custom Paint
          mat.map = null
          mat.color.copy(col)
          mat.roughness = 0.15
          mat.metalness = 0.34
          mat.envMapIntensity = 2.05
        }
        mat.needsUpdate = true
      }

      // Apply rim tint on detected rim/wheel metallic materials
      const rimHex = [0xd4dae2, 0x2c3038, 0xc48b35, 0xf8f6ec][setup.rim || 0]
      for (const mat of car.model.rimMats || []) {
        if (setup.rim === 0 && mat._origColor) {
          mat.color.copy(mat._origColor)
        } else {
          mat.color.setHex(rimHex)
        }
        mat.metalness = Math.max(0.72, mat.metalness)
        mat.roughness = Math.min(0.24, mat.roughness)
        mat.needsUpdate = true
      }
    }

    // Update FX colors (headlight temperature & underglow neon)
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
    const t = api.U?.uTime?.value ?? performance.now() * 0.001
    const inCockpit = api.S?.view === 1
    const high = Street.highBeam ? 1.55 : 1.0
    const lampHealth = car.hl ?? 1

    // Volumetric headlight beams: visible in dusk/night/rain/fog, brighter with high beam
    const beamVis = Math.max(night * 0.95, rain * 0.32, snow * 0.28, Street.highBeam ? 0.55 : 0.08) * lampHealth
    fx.beamMat.uniforms.uIntensity.value = (inCockpit ? 0.16 : 0.34) * beamVis * high
    for (const cone of fx.beams) {
      cone.visible = beamVis > 0.05 && api.S.mode === 'play'
      cone.scale.set(high > 1 ? 1.45 : 1.0, high > 1 ? 1.15 : 1.0, high > 1 ? 1.15 : 1.0)
    }
    fx.glowMat.opacity = Math.min(0.95, (0.28 + night * 0.65) * high * lampHealth)
    for (const sp of fx.coronas) sp.visible = !inCockpit && lampHealth > 0.2

    // Brake/tail light coronas
    const braking = p.br ? 1.0 : 0.0
    fx.tailGlowMat.opacity = Math.min(0.98, 0.22 + night * 0.42 + braking * 0.58)
    const tailScale = braking ? 1.18 : 0.78
    for (const sp of fx.tailCoronas) {
      sp.visible = !inCockpit
      sp.scale.set(0.76 * tailScale, 0.42 * tailScale, 1)
    }

    // NFS Underground 2 Underglow Neon
    const neonCfg = Street.neons[car.sp.setup.neon || 0]
    const neonOn = neonCfg && neonCfg.hex !== 0 && !inCockpit
    fx.neonMesh.visible = neonOn
    if (neonOn) {
      fx.neonMat.uniforms.uTime.value = t
      fx.neonMat.uniforms.uOpacity.value = 0.42 + night * 0.54 + rain * 0.14
      // Inject underglow neon color directly onto wet Minsk asphalt lightmap!
      if (api.li && api.S.mode === 'play') {
        const c = fx.neonMat.uniforms.uColor.value
        const str = 0.85 + night * 1.45
        api.li.add(p.x, p.z, p.a, car.sp.body.L * 0.85, car.sp.body.W * 1.25, 0, c.r * str, c.g * str, c.b * str)
      }
    }

    // Extra focused Xenon road lightmap beam (long range + customizable lamp color!)
    if (api.li && api.S.mode === 'play' && (night > 0.2 || Street.highBeam)) {
      const lc = Street.lampColors[car.sp.setup.lamps || 0] || Street.lampColors[0]
      const r = Math.cos(p.a), a = Math.sin(p.a)
      const reach = (Street.highBeam ? 72 : 52) * lampHealth
      const gain = (0.85 + night * 1.05) * (Street.highBeam ? 1.45 : 1.0) * lampHealth
      const bx = p.x + r * (car.sp.len[0] + reach * 0.42)
      const bz = p.z + a * (car.sp.len[0] + reach * 0.42)
      api.li.add(bx, bz, p.a, reach * 0.48, reach * 0.24, 1, lc.beam[0] * gain, lc.beam[1] * gain, lc.beam[2] * gain)
    }

    // NOS flames & exhaust backfire pops
    const backfire = Math.max(0, (p.backfire || 0))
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
        const stretch = 0.65 + flamePow * (isNos ? 1.15 : 0.72) + Math.sin(t * 95) * 0.14
        fl.scale.set(stretch, 0.8 + flamePow * 0.45, 0.8 + flamePow * 0.45)
      }
    }
  }
})()
