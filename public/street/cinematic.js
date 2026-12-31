// Blender-Inspired Cinematic City FX Module
// Combines techniques from Prithvi-Web/cinematic-city-blender (atmospheric haze, multi-scale street wear, sun lighting)
// and marginsystems/caldera-run (Blender Cycles bounce GI, sunlit ambient dust motes, persistent tire skid ribbons).
;(() => {
  const { sin, cos, abs, max, min, hypot, PI } = Math

  let motesMesh = null, motesMat = null
  let bounceLight = null
  let skidGroup = null, skidPool = [], skidHead = 0, skidMat = null
  let lastSkidPos = [null, null]
  const MAX_SKIDS = 260

  // 1. Sunlit Atmospheric Dust Motes (caldera-run/src/fx/ambientMotes.ts inspired GPU Points)
  function ensureMotes(T, scene) {
    if (motesMesh) return motesMesh
    const COUNT = 420
    const pos = new Float32Array(COUNT * 3)
    const phase = new Float32Array(COUNT)
    const size = new Float32Array(COUNT)
    for (let i = 0; i < COUNT; i++) {
      pos[i * 3]     = (Math.random() - 0.5) * 68
      pos[i * 3 + 1] = 0.6 + Math.random() * 14
      pos[i * 3 + 2] = (Math.random() - 0.5) * 68
      phase[i] = Math.random() * PI * 2
      size[i] = 1.6 + Math.random() * 2.6
    }
    const geo = new T.BufferGeometry()
    geo.setAttribute('position', new T.BufferAttribute(pos, 3))
    geo.setAttribute('aPhase', new T.BufferAttribute(phase, 1))
    geo.setAttribute('aSize', new T.BufferAttribute(size, 1))

    motesMat = new T.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uCenter: { value: new T.Vector3() },
        uColor: { value: new T.Color(0xfff0d2) },
        uAlpha: { value: 0.24 },
      },
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      vertexShader: `
        attribute float aPhase;
        attribute float aSize;
        uniform float uTime;
        uniform vec3 uCenter;
        varying float vAlpha;
        void main() {
          // Wrap infinitely around player camera/car in a 68x14x68m sunlit volume
          vec3 p = position;
          p.x += sin(uTime * 0.28 + aPhase) * 1.4 + uTime * 0.35;
          p.y += sin(uTime * 0.42 + aPhase * 1.7) * 0.65;
          p.z += cos(uTime * 0.24 + aPhase * 1.3) * 1.4;
          vec3 rel = mod(p - uCenter + vec3(34.0, 0.0, 34.0), vec3(68.0, 14.0, 68.0)) - vec3(34.0, 0.0, 34.0);
          vec3 worldPos = uCenter + vec3(rel.x, max(0.35, rel.y), rel.z);
          vec4 mv = modelViewMatrix * vec4(worldPos, 1.0);
          float dist = length(mv.xyz);
          float fade = smoothstep(2.5, 8.0, dist) * (1.0 - smoothstep(22.0, 34.0, dist));
          float twinkle = 0.55 + 0.45 * sin(uTime * 1.9 + aPhase * 3.1);
          vAlpha = fade * twinkle;
          gl_PointSize = clamp(aSize * (160.0 / max(dist, 2.0)), 1.0, 5.5);
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        uniform float uAlpha;
        varying float vAlpha;
        void main() {
          float d = length(gl_PointCoord - 0.5) * 2.0;
          float soft = smoothstep(1.0, 0.15, d);
          float a = soft * soft * vAlpha * uAlpha;
          if (a < 0.004) discard;
          gl_FragColor = vec4(uColor, a);
        }
      `,
    })
    motesMesh = new T.Points(geo, motesMat)
    motesMesh.name = 'cinematicDustMotes'
    motesMesh.frustumCulled = false
    motesMesh.renderOrder = 9
    scene.add(motesMesh)
    return motesMesh
  }

  // 2. Blender Cycles-style Ground Bounce GI Fill Light (caldera-run/src/gi/bounceGI.ts)
  function ensureBounceLight(T, scene) {
    if (bounceLight) return bounceLight
    bounceLight = new T.HemisphereLight(0xdbe8ff, 0x6a543e, 0.28)
    bounceLight.name = 'cinematicBounceGI'
    scene.add(bounceLight)
    return bounceLight
  }

  // 3. Persistent Rubber Tire Skid Marks on Asphalt (caldera-run/src/fx/tireTracks.ts)
  function ensureSkids(T, scene) {
    if (skidGroup) return skidGroup
    skidGroup = new T.Group()
    skidGroup.name = 'cinematicTireSkids'
    skidMat = new T.MeshBasicMaterial({
      color: 0x0b0c10,
      transparent: true,
      opacity: 0.48,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
    })
    const geo = new T.PlaneGeometry(1, 0.27)
    geo.rotateX(-PI / 2)
    for (let i = 0; i < MAX_SKIDS; i++) {
      const m = new T.Mesh(geo, skidMat)
      m.visible = false
      m.frustumCulled = false
      m.renderOrder = 3
      skidGroup.add(m)
      skidPool.push(m)
    }
    scene.add(skidGroup)
    return skidGroup
  }

  function dropSkidQuad(x0, y0, z0, x1, y1, z1) {
    const dx = x1 - x0, dz = z1 - z0
    const len = hypot(dx, dz)
    if (len < 0.28 || len > 5.5) return
    const m = skidPool[skidHead]
    skidHead = (skidHead + 1) % MAX_SKIDS
    m.position.set((x0 + x1) * 0.5, max(y0, y1) + 0.025, (z0 + z1) * 0.5)
    m.rotation.set(0, -Math.atan2(dz, dx), 0)
    m.scale.set(len + 0.06, 1, 1)
    m.visible = true
  }

  Street.clearSkids = () => {
    for (const m of skidPool) m.visible = false
    lastSkidPos = [null, null]
  }

  Street.updateCinematic = (car, p, dt) => {
    const api = window.__g
    if (!api?.THREE || !api?.scene || !api?.U) return
    const T = api.THREE
    const U = api.U
    const night = U.uNight?.value ?? 0
    const sun = U.uSun?.value ?? 1
    const snow = U.uSnow?.value ?? 0
    const rain = U.uRain?.value ?? 0
    const mood = api.S?.mood || 'day'
    const isGolden = mood === 'golden' || mood === 'sunset' || mood === 'dawn' || mood === 'dusk' || mood === 'sunrise'

    // Update sunlit atmospheric dust motes
    const motes = ensureMotes(T, api.scene)
    const showMotes = api.S?.mode === 'play' && (Street.fx?.volumetric !== false) && rain < 0.3 && snow < 0.3
    motes.visible = showMotes
    if (showMotes && motesMat) {
      motesMat.uniforms.uTime.value = U.uTime?.value ?? 0
      motesMat.uniforms.uCenter.value.set(p.x, p.y, p.z)
      motesMat.uniforms.uColor.value.setHex(
        night > 0.55 ? 0x9ac6ff : isGolden ? 0xffcb82 : 0xfff3d8,
      )
      motesMat.uniforms.uAlpha.value = night > 0.55 ? 0.14 : isGolden ? 0.34 : 0.20 * max(0.3, sun)
    }

    // Update warm/cool Blender Cycles bounce GI fill light
    const gi = ensureBounceLight(T, api.scene)
    gi.intensity = api.S?.mode === 'play' ? (night > 0.55 ? 0.16 : isGolden ? 0.34 : 0.26) : 0.14
    gi.color.setHex(night > 0.55 ? 0x4872b8 : isGolden ? 0xffd2a4 : 0xd8ebff)
    gi.groundColor.setHex(snow > 0.4 ? 0xb8c8dc : isGolden ? 0x7d583a : 0x52493f)

    // Update persistent rubber tire skid marks on drift / hard braking / tire spin
    if (api.S?.mode === 'play' && car?.sp && !p.air) {
      ensureSkids(T, api.scene)
      const speed = abs(p.v || 0)
      const slipping = speed > 5.5 && ((p.drift || 0) > 0.26 || (p.brakePull || 0) > 0.45 || (p.slip || 0) > 0.38 || (p.boosting && speed < 22))
      if (slipping && snow < 0.5) {
        const sp = car.sp
        const rearX = sp.body?.ax?.[1] ?? -1.32
        const halfTrack = (sp.body?.track?.[1] ?? sp.wid * 0.82)
        const ca = cos(p.a), sa = sin(p.a)
        for (let i = 0; i < 2; i++) {
          const sz = i === 0 ? -halfTrack : halfTrack
          const wx = p.x + ca * rearX - sa * sz
          const wz = p.z + sa * rearX + ca * sz
          const wy = p.y
          if (lastSkidPos[i]) {
            const d = hypot(wx - lastSkidPos[i][0], wz - lastSkidPos[i][2])
            if (d >= 0.45) {
              dropSkidQuad(lastSkidPos[i][0], lastSkidPos[i][1], lastSkidPos[i][2], wx, wy, wz)
              lastSkidPos[i] = [wx, wy, wz]
            }
          } else {
            lastSkidPos[i] = [wx, wy, wz]
          }
        }
      } else {
        lastSkidPos = [null, null]
      }
    }
  }
})()
