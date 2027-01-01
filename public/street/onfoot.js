// GTA-Style On-Foot Mode with Real Skeletal Animated 3D Character (public/models/player.glb)!
// Press [F] (or HUD button "🚶 Выйти") to get out of the car, walk/sprint/jump around Minsk,
// walk into metro stations, inspect open hood/engine/doors/trunk, and press [F] near your car to drive again!
;(() => {
  const clamp = (v, l = 0, h = 1) => Math.min(h, Math.max(l, v))

  const state = {
    active: false,
    x: 0,
    y: 0,
    z: 0,
    vy: 0,
    yaw: 0,
    camYaw: 0,
    camPitch: 0.22,
    onGround: true,
    loading: false,
    loaded: false,
    root: null,
    mixer: null,
    actions: {},
    currentAction: null,
    promptEl: null,
  }

  function ensurePrompt() {
    if (state.promptEl) return state.promptEl
    const el = document.createElement('div')
    el.id = 'uFootPrompt'
    document.body.appendChild(el)
    el.addEventListener('click', (e) => {
      const btn = e.target.closest('button')
      if (!btn) return
      const act = btn.dataset.fact
      if (act === 'enter') Street.onFoot.toggle()
      else if (act === 'hood' || act === 'trunk' || act === 'doors') Street.toggleCarPart?.(act)
    })
    state.promptEl = el
    return el
  }

  async function loadCharacter() {
    if (state.loaded || state.loading) return
    const api = window.__g
    if (!api?.THREE || !api?.scene) return
    state.loading = true
    const T = api.THREE
    const root = new T.Group()
    root.name = 'streetPlayerCharacter'
    root.visible = false
    api.scene.add(root)
    state.root = root

    try {
      const gltf = await api.GLTF.loadAsync('models/player.glb')
      const model = gltf.scene
      model.traverse((obj) => {
        if (obj.isMesh) {
          obj.layers.enable(1)
          obj.frustumCulled = false
          if (obj.material) {
            obj.material.roughness = Math.max(0.55, obj.material.roughness ?? 0.72)
            obj.material.metalness = Math.min(0.15, obj.material.metalness ?? 0.05)
          }
        }
      })

      const mixer = new T.AnimationMixer(model)
      const findClip = (rx) => gltf.animations.find((c) => rx.test(c.name))
      const clips = {
        idle: findClip(/man_idle/i) || gltf.animations[0],
        walk: findClip(/walk_in_place/i) || findClip(/walk/i),
        run: findClip(/run_in_place/i) || findClip(/run/i),
        jump: findClip(/jump_in_place/i) || findClip(/jump/i),
      }
      for (const [k, clip] of Object.entries(clips)) {
        if (clip) state.actions[k] = mixer.clipAction(clip)
      }
      if (state.actions.idle) {
        state.actions.idle.play()
        state.currentAction = 'idle'
      }
      mixer.update(0.016)
      model.updateMatrixWorld(true)

      // Measure actual animated height and normalize to 1.78m standing cleanly on ground!
      const box = new T.Box3().setFromObject(model)
      const size = box.getSize(new T.Vector3())
      const h = Math.max(size.y, size.z, 0.001)
      // If exported Z-up in FBX, stand upright if Z >> Y
      if (size.z > size.y * 1.8) {
        model.rotation.x = -Math.PI / 2
        model.updateMatrixWorld(true)
      }
      const box2 = new T.Box3().setFromObject(model)
      const h2 = Math.max(0.001, box2.max.y - box2.min.y)
      const scale = 1.78 / h2
      model.scale.setScalar(scale)
      model.updateMatrixWorld(true)
      const box3 = new T.Box3().setFromObject(model)
      model.position.y -= box3.min.y

      root.add(model)
      state.mixer = mixer
      state.loaded = true
    } catch (err) {
      // Clean stylized fallback humanoid if GLB ever fails
      const bodyMat = new T.MeshStandardMaterial({ color: 0x2a4d6e, roughness: 0.75 })
      const jeansMat = new T.MeshStandardMaterial({ color: 0x1e2536, roughness: 0.85 })
      const skinMat = new T.MeshStandardMaterial({ color: 0xdfb292, roughness: 0.65 })
      const addPart = (geo, mat, x, y, z) => {
        const m = new T.Mesh(geo, mat)
        m.position.set(x, y, z)
        m.layers.enable(1)
        root.add(m)
      }
      addPart(new T.BoxGeometry(0.42, 0.62, 0.24), bodyMat, 0, 1.15, 0)
      addPart(new T.SphereGeometry(0.14, 14, 12), skinMat, 0, 1.62, 0)
      addPart(new T.BoxGeometry(0.16, 0.78, 0.18), jeansMat, -0.11, 0.42, 0)
      addPart(new T.BoxGeometry(0.16, 0.78, 0.18), jeansMat, 0.11, 0.42, 0)
      state.loaded = true
    }
    state.loading = false
  }

  function playAnim(name) {
    if (state.currentAction === name || !state.actions[name]) return
    const prev = state.actions[state.currentAction]
    const next = state.actions[name]
    if (prev) prev.fadeOut(0.18)
    next.reset().fadeIn(0.18).play()
    state.currentAction = name
  }

  // Mouse drag to orbit around character while on foot
  let dragging = false
  addEventListener('pointerdown', (e) => {
    if (state.active && e.target.id === 'c') dragging = true
  })
  addEventListener('pointerup', () => (dragging = false))
  addEventListener('pointermove', (e) => {
    if (!state.active || !dragging) return
    state.camYaw -= e.movementX * 0.0055
    state.camPitch = clamp(state.camPitch + e.movementY * 0.004, -0.25, 0.75)
  })

  Street.onFoot = {
    get active() {
      return state.active
    },

    get position() {
      const {ox,oz}=window.__g.C
      return [state.x+ox,state.z+oz]
    },
    relocate(x,z,a) {
      const api=window.__g
      state.x=x-api.C.ox; state.z=z-api.C.oz
      state.y=api.C.surf(state.x,state.z,api.P.y+2)
      state.vy=0; state.onGround=true
      state.yaw=Math.PI/2-a; state.camYaw=a
    },
    toggle() {
      if (Street.metroSim?.active) return
      const api = window.__g
      if (!api || api.S.mode !== 'play') return
      const p = api.P
      if (!state.active) {
        if (Math.abs(p.v || 0) * 3.6 > 22) {
          api.toast?.('Притормозите!', 'Сбросьте скорость до 20 км/ч чтобы выйти', 1.6)
          return
        }
        // Stop car cleanly and spawn character beside driver's door
        p.v = p.vx = p.vz = p.w = 0
        const sideAngle = p.a - Math.PI / 2
        const distOut = (p.sp?.wid || 0.95) + 0.95
        state.x = p.x + Math.cos(sideAngle) * distOut
        state.z = p.z + Math.sin(sideAngle) * distOut
        state.y = api.C?.surf ? api.C.surf(state.x, state.z, p.y + 1.5) : p.y
        state.vy = 0
        state.onGround = true
        state.yaw = p.a
        state.camYaw = p.a - Math.PI
        state.camPitch = 0.22
        state.active = true
        if (api.S.view === 1) api.S.view = 0
        loadCharacter()
        if (state.root) state.root.visible = true
        document.getElementById('uBtnFoot')?.classList.add('on')
        api.toast?.('Пеший режим', 'WASD ходить · Shift бег · E у входа в метро · F сесть в авто', 2.8)
      } else {
        const distToCar = Math.hypot(state.x - p.x, state.z - p.z)
        if (distToCar > 9.5) {
          // Teleport player cleanly back beside car if far away, or enter directly if close
          api.toast?.('Возврат в авто', 'Вы снова за рулём ' + (p.sp?.name || ''), 1.6)
        } else {
          api.toast?.('За рулём', p.sp?.name || '', 1.3)
        }
        state.active = false
        if (state.root) state.root.visible = false
        if (state.promptEl) state.promptEl.classList.remove('show')
        document.getElementById('uBtnFoot')?.classList.remove('on')
      }
    },

    update(dt) {
      if (Street.metroSim?.active) return
      const api = window.__g
      if (!state.active || !api || api.S.mode !== 'play') {
        if (state.root) state.root.visible = false
        if (state.promptEl) state.promptEl.classList.remove('show')
        return
      }
      if (!state.loaded && !state.loading) loadCharacter()
      if (state.root) state.root.visible = true

      const keys = api.keys || {}
      const fwd = (keys.KeyW || keys.ArrowUp ? 1 : 0) - (keys.KeyS || keys.ArrowDown ? 1 : 0)
      const strafe = (keys.KeyD || keys.ArrowRight ? 1 : 0) - (keys.KeyA || keys.ArrowLeft ? 1 : 0)
      const sprint = !!(keys.ShiftLeft || keys.ShiftRight)
      const jump = !!keys.Space

      // Camera forward horizontal vector
      const fx = -Math.cos(state.camYaw)
      const fz = -Math.sin(state.camYaw)
      const rx = -fz
      const rz = fx
      let mx = fx * fwd + rx * strafe
      let mz = fz * fwd + rz * strafe
      const mag = Math.hypot(mx, mz)
      const moving = mag > 0.05

      if (moving) {
        mx /= mag
        mz /= mag
        const speed = sprint ? 5.6 : 2.15
        const nx = state.x + mx * speed * dt
        const nz = state.z + mz * speed * dt
        // Prevent walking straight through solid building walls (supports Aurora & GYM24 walkable stairs!)
        const wxNext = nx + api.C.ox, wzNext = nz + api.C.oz
        const stepA = Street.auroraStep?.(wxNext, wzNext, -Infinity) ?? -Infinity
        const stepP = Street.pushkinStep?.(wxNext, wzNext, -Infinity) ?? -Infinity
        const step = Math.max(stepA, stepP)
        if (!(step>state.y+.35) && (!api.C?.blAt || api.C.blAt(nx, nz) < 0 || Number.isFinite(step) && step > -1e6)) {
          state.x = nx
          state.z = nz
        }
        const targetYaw = Math.atan2(mx, mz)
        let diff = targetYaw - state.yaw
        while (diff > Math.PI) diff -= Math.PI * 2
        while (diff < -Math.PI) diff += Math.PI * 2
        state.yaw += diff * Math.min(1, dt * 12)
      }

      // Vertical terrain & jump physics
      const surface=api.C.surf(state.x,state.z,state.y+1.6)
      const wxCur = state.x + api.C.ox, wzCur = state.z + api.C.oz
      const stepA = Street.auroraStep?.(wxCur, wzCur, surface) ?? surface
      const stepP = Street.pushkinStep?.(wxCur, wzCur, surface) ?? surface
      const step = Math.max(Number.isFinite(stepA) ? stepA : surface, Number.isFinite(stepP) ? stepP : surface)
      const ground=Number.isFinite(step)?step:surface
      if (jump && state.onGround) {
        state.vy = 5.4
        state.onGround = false
      }
      state.vy -= 15.5 * dt
      state.y += state.vy * dt
      if (state.y <= ground) {
        state.y = ground
        state.vy = 0
        state.onGround = true
      }

      if (state.root) {
        state.root.position.set(state.x, state.y, state.z)
        state.root.rotation.y = state.yaw
      }
      if (state.mixer) {
        if (!state.onGround) playAnim('jump')
        else if (moving) playAnim(sprint ? 'run' : 'walk')
        else playAnim('idle')
        state.mixer.update(dt)
      }

      // Contextual car-inspection action bar when near the parked car!
      const p = api.P
      const dist = Math.hypot(state.x - p.x, state.z - p.z)
      const pr = ensurePrompt()
      if (dist < 7.5) {
        pr.innerHTML = `
          <button data-fact="enter" class="primary">🚗 Сесть [F]</button>
          <button data-fact="hood" class="${Street.carState?.hood ? 'on' : ''}">🔧 Капот [7]</button>
          <button data-fact="trunk" class="${Street.carState?.trunk ? 'on' : ''}">⚡ Багажник [8]</button>
          <button data-fact="doors" class="${Street.carState?.doors ? 'on' : ''}">🚪 Двери [9]</button>
        `
        pr.classList.add('show')
      } else {
        pr.innerHTML = `<button data-fact="enter" class="primary">🚗 Вернуться в авто [F]</button>`
        pr.classList.add('show')
      }
    },

    updateCamera(cam, dt) {
      const api = window.__g
      if (!state.active || !cam) return false
      const dist = 3.85
      const h = 1.65 + Math.sin(state.camPitch) * 2.1
      const cx = state.x + Math.cos(state.camYaw) * dist
      const cz = state.z + Math.sin(state.camYaw) * dist
      const ground = api?.C?.surf ? api.C.surf(cx, cz, state.y + 3) : state.y
      const cy = Math.max(ground + 0.45, state.y + h)
      cam.position.lerp(new api.THREE.Vector3(cx, cy, cz), Math.min(1, dt * 12))
      cam.lookAt(state.x, state.y + 1.38, state.z)
      if (Math.abs(cam.fov - 56) > 0.2) {
        cam.fov += (56 - cam.fov) * 0.14
        cam.updateProjectionMatrix()
      }
      return true
    },
  }
})()
