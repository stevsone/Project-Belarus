// Volumetric Lighting + Dynamic Bloom, Color Grading & Sun God-Rays Controller
// - 3D Volumetric Headlight Cones (soft Fresnel-faded shader beams on player car, scales w/ night/fog/high-beam)
// - Instanced 3D Volumetric Streetlamp Light Cones (single InstancedMesh draw call snapping to nearest 48 lamps!)
// - Drives post-processing Emissive Bloom, Screen-Space Sun God-Rays, and Mood-Aware Cinematic Color Grading
;(() => {
  const { sin, cos, max, min, hypot, PI } = Math

  // User-togglable AAA FX switches (accessible in HUD / Settings)
  const fx = {
    bloom: true,
    volumetric: true,
    grading: true,
    reflections: true,
    gradePreset: 'auto', // 'auto' | 'cinema' | 'mw' | 'neutral'
  }
  Street.fx = fx

  let beamMat = null, lampConeMat = null, lampInst = null
  let carBeams = null, lastCarRef = null
  const MAX_LAMP_CONES = 48
  const _dummyObj = { m: null, p: null, q: null, s: null }
  const _sunVec = { v: null, p: null }

  function makeVolumetricBeamMat(T, colorHex, opacityBase = 0.22) {
    return new T.ShaderMaterial({
      uniforms: {
        uColor: { value: new T.Color(colorHex) },
        uOpacity: { value: opacityBase },
      },
      transparent: true,
      depthWrite: false,
      side: T.DoubleSide,
      blending: T.AdditiveBlending,
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vNormalV;
        varying vec3 vViewDir;
        void main() {
          vUv = uv;
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          vNormalV = normalize(normalMatrix * normal);
          vViewDir = normalize(-mvPos.xyz);
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        uniform float uOpacity;
        varying vec2 vUv;
        varying vec3 vNormalV;
        varying vec3 vViewDir;
        void main() {
          // vUv.y = 1 near emitter apex, 0 at far cone opening
          float along = smoothstep(0.0, 0.78, vUv.y) * smoothstep(1.0, 0.90, vUv.y);
          float edge = pow(abs(dot(normalize(vNormalV), normalize(vViewDir))), 1.75);
          float a = along * edge * uOpacity;
          if (a < 0.002) discard;
          gl_FragColor = vec4(uColor * (0.85 + 0.55 * vUv.y), a);
        }
      `,
    })
  }

  function makeLampConeMat(T) {
    return new T.ShaderMaterial({
      uniforms: {
        uOpacity: { value: 0.0 },
        uWarm: { value: new T.Color(0xffca7a) },
        uCool: { value: new T.Color(0xb8dcff) },
      },
      transparent: true,
      depthWrite: false,
      side: T.DoubleSide,
      blending: T.AdditiveBlending,
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vNormalV;
        varying vec3 vViewDir;
        varying float vInstTint;
        void main() {
          vUv = uv;
          vInstTint = fract(instanceMatrix[3][0] * 0.137 + instanceMatrix[3][2] * 0.271);
          vec4 mvPos = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
          vNormalV = normalize(normalMatrix * mat3(instanceMatrix) * normal);
          vViewDir = normalize(-mvPos.xyz);
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: `
        uniform float uOpacity;
        uniform vec3 uWarm;
        uniform vec3 uCool;
        varying vec2 vUv;
        varying vec3 vNormalV;
        varying vec3 vViewDir;
        varying float vInstTint;
        void main() {
          float along = smoothstep(0.0, 0.85, vUv.y) * smoothstep(1.0, 0.92, vUv.y);
          float edge = pow(abs(dot(normalize(vNormalV), normalize(vViewDir))), 1.85);
          float a = along * edge * uOpacity;
          if (a < 0.002) discard;
          vec3 col = mix(uWarm, uCool, step(0.68, vInstTint));
          gl_FragColor = vec4(col * (0.75 + 0.65 * vUv.y), a);
        }
      `,
    })
  }

  function ensureCarBeams(T, car) {
    if (carBeams && lastCarRef === car) return carBeams
    if (carBeams && carBeams.parent) carBeams.parent.remove(carBeams)
    lastCarRef = car
    if (!car?.body) return null
    if (!beamMat) beamMat = makeVolumetricBeamMat(T, 0xd8eeff, 0.18)

    const g = new T.Group()
    g.name = 'streetVolBeams'
    const sp = car.sp || { len: [2.2, -2.2], wid: 0.92, h: 1.32 }
    const fx = (sp.len?.[0] || 2.2) - 0.04
    const fw = (sp.wid || 0.92) * 0.66
    const fy = Math.max(0.52, (sp.h || 1.32) * 0.44)

    // Open-ended cone pointing forward along +X (apex at headlight, wide mouth 14m ahead)
    const coneGeo = new T.CylinderGeometry(0.11, 2.35, 14.5, 22, 1, true)
    coneGeo.translate(0, -7.25, 0)
    coneGeo.rotateZ(PI / 2)

    for (const s of [-1, 1]) {
      const m = new T.Mesh(coneGeo, beamMat)
      m.position.set(fx, fy, s * fw)
      m.rotation.z = -0.055 // slight downward pitch onto asphalt
      m.rotation.y = s * -0.03
      m.frustumCulled = false
      m.renderOrder = 8
      g.add(m)
    }
    car.body.add(g)
    carBeams = g
    return g
  }

  function ensureLampCones(T, scene) {
    if (lampInst) return lampInst
    lampConeMat = makeLampConeMat(T)
    const geo = new T.CylinderGeometry(0.28, 4.4, 8.6, 16, 1, true)
    geo.translate(0, -4.3, 0) // apex at y=0 (lamp head), base at y=-8.6 (ground)
    lampInst = new T.InstancedMesh(geo, lampConeMat, MAX_LAMP_CONES)
    lampInst.name = 'streetVolLamps'
    lampInst.frustumCulled = false
    lampInst.renderOrder = 7
    const zeroM = new T.Matrix4().makeScale(0, 0, 0)
    for (let i = 0; i < MAX_LAMP_CONES; i++) lampInst.setMatrixAt(i, zeroM)
    lampInst.count = 0
    scene.add(lampInst)
    return lampInst
  }

  let lampTimer = 0
  function updateLampCones(T, api, dt, visStrength) {
    const inst = ensureLampCones(T, api.scene)
    if (!inst) return
    lampConeMat.uniforms.uOpacity.value = visStrength
    inst.visible = fx.volumetric && visStrength > 0.008
    if (!inst.visible) return

    lampTimer += dt
    if (lampTimer < 0.28) return
    lampTimer = 0

    const px = api.P.x, pz = api.P.z
    const C = api.C
    if (!C) return
    if (!_dummyObj.m) {
      _dummyObj.m = new T.Matrix4()
      _dummyObj.p = new T.Vector3()
      _dummyObj.q = new T.Quaternion()
      _dummyObj.s = new T.Vector3(1, 1, 1)
    }

    // Gather streetlamps from active game tiles (Jn tiles exposed via scene children or game.js hook)
    const lamps = api.getActiveLamps?.(px, pz, 115, MAX_LAMP_CONES) || []
    let count = 0
    for (let i = 0; i < lamps.length && count < MAX_LAMP_CONES; i++) {
      const [lx, ly, lz, scaleY] = lamps[i]
      _dummyObj.p.set(lx, ly, lz)
      _dummyObj.s.set(1, scaleY || 1, 1)
      _dummyObj.m.compose(_dummyObj.p, _dummyObj.q, _dummyObj.s)
      inst.setMatrixAt(count++, _dummyObj.m)
    }
    inst.count = count
    inst.instanceMatrix.needsUpdate = true
  }

  Street.updateVolumetric = (dt) => {
    const api = window.__g
    if (!api?.THREE || !api?.U || !api?.camera) return
    const T = api.THREE
    const U = api.U
    const night = U.uNight?.value ?? 0
    const fog = U.uFog?.value ?? 0.001
    const sun = U.uSun?.value ?? 1
    const snow = U.uSnow?.value ?? 0
    const rain = U.uRain?.value ?? 0
    const mood = api.S?.mood || 'day'
    const isGolden = mood === 'golden' || mood === 'sunset' || mood === 'dawn' || mood === 'dusk' || mood === 'sunrise'
    const isFoggy = fog > 0.0022 || mood === 'fog' || mood === 'nightFog'

    // 1. Dynamic Emissive Bloom tuning (crisp daytime, lush golden hour, glowing neon night!)
    if (api.bloom) {
      if (!fx.bloom) {
        api.bloom.intensity = 0
      } else {
        const targetInt = night > 0.45 ? 1.32 : isGolden ? 0.88 : 0.48
        const targetThr = night > 0.45 ? 0.72 : isGolden ? 0.88 : 1.06
        const targetRad = night > 0.45 ? 0.82 : isGolden ? 0.78 : 0.68
        api.bloom.intensity += (targetInt - api.bloom.intensity) * min(1, dt * 4)
        if (api.bloom.luminanceMaterial) {
          api.bloom.luminanceMaterial.threshold += (targetThr - api.bloom.luminanceMaterial.threshold) * min(1, dt * 4)
        }
        if (api.bloom.mipmapBlurPass) api.bloom.mipmapBlurPass.radius = targetRad
      }
    }

    // 2. Screen-Space Volumetric Sun God-Rays + Cinematic Mood Color Grading (inside game.js _A EffectPass!)
    if (api.gradeEffect) {
      const un = api.gradeEffect.uniforms
      if (!_sunVec.v) { _sunVec.v = new T.Vector3(); _sunVec.p = new T.Vector3() }
      const sunD = U.uSunD?.value
      let rayStr = 0
      if (fx.volumetric && sunD && sun > 0.04 && night < 0.72) {
        _sunVec.p.copy(api.camera.position).addScaledVector(sunD, 4000)
        _sunVec.v.copy(_sunVec.p).project(api.camera)
        const sx = _sunVec.v.x * 0.5 + 0.5
        const sy = _sunVec.v.y * 0.5 + 0.5
        un.get('uSunPos').value.set(sx, sy)
        // Check if camera is looking generally toward sun (z < 1 means in front of camera!)
        const camDir = _sunVec.p.set(0, 0, -1).applyQuaternion(api.camera.quaternion)
        const facing = max(0, camDir.dot(sunD))
        const offScreenFade = max(0, 1 - hypot(sx - 0.5, sy - 0.5) * 0.72)
        const moodBoost = isGolden ? 1.48 : isFoggy ? 1.25 : 0.82
        rayStr = (_sunVec.v.z < 1.0 ? 1 : 0) * powClamp(facing, 1.35) * offScreenFade * sun * (1 - night) * moodBoost * 0.36
      }
      un.get('uRayStr').value = rayStr
      un.get('uGrade').value = fx.grading ? (fx.gradePreset === 'neutral' ? 0.25 : 1.0) : 0.0
      un.get('uWarmth').value = fx.gradePreset === 'mw' ? 1.15 : isGolden ? 1.0 : (mood === 'day' ? 0.22 : 0.0)
      un.get('uNightMix').value = night
      un.get('uSnowMix').value = snow
      un.get('uNos').value = api.P?.nos ? 1.0 : 0.0
    }

    // 3. 3D Volumetric Headlight Cones on Player Car
    const car = api.car?.()
    const beams = ensureCarBeams(T, car)
    if (beams && beamMat) {
      const inPlay = api.S.mode === 'play'
      const inCockpit = api.S.view === 1
      const highBeam = !!Street.highBeam
      const envBoost = max(night * 0.92, isFoggy ? 0.55 : 0, rain * 0.35, snow * 0.25, highBeam ? 0.55 : 0)
      const op = fx.volumetric && inPlay && envBoost > 0.08
        ? min(0.32, envBoost * (highBeam ? 0.26 : 0.16) * (inCockpit ? 0.45 : 1.0))
        : 0
      beams.visible = op > 0.008
      beamMat.uniforms.uOpacity.value = op
      // Match user-tuned headlight color (Xenon / Ice Blue / Yellow JDM / Lime)
      const lc = Street.lampColors?.[car?.sp?.setup?.lamps || 0]
      if (lc?.hex) beamMat.uniforms.uColor.value.setHex(lc.hex)
      beams.scale.set(highBeam ? 1.38 : 1.0, highBeam ? 1.18 : 1.0, highBeam ? 1.18 : 1.0)
    }

    // 4. Instanced 3D Volumetric Streetlamp Light Cones
    const lampStrength = fx.volumetric && api.S.mode === 'play'
      ? max(0, (night * 0.95 + (isFoggy ? 0.38 : 0) + (isGolden ? 0.18 : 0) - 0.12)) * 0.14
      : 0
    updateLampCones(T, api, dt, min(0.19, lampStrength))
  }

  function powClamp(x, p) { return Math.pow(max(0, min(1, x)), p) }
})()
