// Obsidian Telemetry HiDPI Instrument Cluster (Porsche / GT7 Inspired):
// - Smooth precision RPM sweep arc + crimson redline + shift-up indicator
// - Big tabular-nums digital speed + full live Gear Ladder (R N 1 2 3 4 5 6)
// - Prominent emerald-green (#2FD160) blinking Left/Right turn arrows (synced 1:1 with Q/E/X & relay click-clack) — clickable!
// - Live Low Beam / High Beam / Handbrake (P) / Hazard tell-tales + sleek Ice-Blue N₂O bar
Street.dial = () => {
  const screen = document.createElement('canvas')
  const fixed = document.createElement('canvas')
  const W = 520, H = 568
  screen.width = fixed.width = W
  screen.height = fixed.height = H
  screen.id = 'tach'
  const hud = document.querySelector('#hud')
  hud.append(screen)

  const badge = document.createElement('div')
  badge.id = 'heatRoad'
  hud.append(badge)

  // Allow clicking Left / Right blinker arrows directly on the cockpit dial!
  screen.addEventListener('pointerdown', (e) => {
    const r = screen.getBoundingClientRect()
    if (!r.width || !r.height) return
    const x = ((e.clientX - r.left) / r.width) * W
    const y = ((e.clientY - r.top) / r.height) * H
    // Upper blinker hitboxes (left: 110..210, right: 310..410, y: 120..205)
    if (y >= 115 && y <= 210) {
      if (x >= 105 && x <= 215) { e.stopPropagation(); Street.toggleOptic?.('left') }
      else if (x >= 305 && x <= 415) { e.stopPropagation(); Street.toggleOptic?.('right') }
    }
  })

  const cx = 260, cy = 248, R = 222
  const START = 144, SPAN = 252 // 0..8k RPM wide precision sweep (144° -> 396°)
  const rad = (deg) => (deg * Math.PI) / 180
  const fg = fixed.getContext('2d')
  const bx = 46, by = 492, bw = 428, bh = 44

  const DIAL_THEMES = {
    realism: {
      bg0: 'rgba(22, 26, 35, 0.88)', bg1: 'rgba(12, 15, 22, 0.90)', bg2: 'rgba(8, 10, 15, 0.95)',
      track: 'rgba(255, 255, 255, 0.08)', rim0: 'rgba(255,255,255,0.34)', rim1: 'rgba(255,255,255,0.13)', rim2: 'rgba(255,255,255,0.07)', rimW: 2.5,
      red: 'rgba(229, 72, 77, 0.88)', major: 'rgba(244, 246, 250, 0.90)', half: 'rgba(244, 246, 250, 0.38)', minor: 'rgba(244, 246, 250, 0.16)',
      num: 'rgba(220, 228, 242, 0.86)', numRed: '#ff555b',
      arcLow: 'rgba(244, 246, 250, 0.88)', arcMid: '#f59e0b', arcRed: '#e5484d',
      needle: '#f4f6fa', needleRed: '#ff4a52', speed: '#f4f6fa', speedBoost: '#7dd3fc', unit: 'rgba(180, 194, 214, 0.72)',
      nosBg: 'rgba(11, 14, 20, 0.88)', nosBrd: 'rgba(255, 255, 255, 0.14)', nosTxt: 'rgba(220, 232, 248, 0.86)',
      nos0: '#0ea5e9', nos1: '#38bdf8', nosB1: '#bae6fd',
      ladBg: 'rgba(255, 255, 255, 0.06)', ladBrd: 'rgba(255, 255, 255, 0.10)', actBg: '#f4f6fa', actFg: '#0b0d12', inact: 'rgba(255,255,255,0.30)',
    },
    gtasa: {
      bg0: 'rgba(34, 30, 22, 0.92)', bg1: 'rgba(22, 20, 15, 0.94)', bg2: 'rgba(12, 11, 8, 0.97)',
      track: 'rgba(229, 164, 59, 0.14)', rim0: '#e5a43b', rim1: '#9c7126', rim2: '#403016', rimW: 4,
      red: '#e04f33', major: '#f4e6c0', half: 'rgba(244, 230, 192, 0.48)', minor: 'rgba(244, 230, 192, 0.22)',
      num: '#f4e6c0', numRed: '#ff6e4a',
      arcLow: '#e5a43b', arcMid: '#ff8c24', arcRed: '#ef4444',
      needle: '#ffcf6e', needleRed: '#ff4d2e', speed: '#ffdf9a', speedBoost: '#ffe8b0', unit: 'rgba(229, 190, 120, 0.80)',
      nosBg: 'rgba(20, 18, 12, 0.92)', nosBrd: '#9c7126', nosTxt: '#ffdf9a',
      nos0: '#d97706', nos1: '#fbbf24', nosB1: '#fef08a',
      ladBg: 'rgba(229, 164, 59, 0.10)', ladBrd: 'rgba(229, 164, 59, 0.26)', actBg: '#e5a43b', actFg: '#12100a', inact: 'rgba(244, 230, 192, 0.36)',
    },
    nfsmw: {
      bg0: 'rgba(32, 26, 17, 0.90)', bg1: 'rgba(18, 15, 10, 0.93)', bg2: 'rgba(10, 8, 5, 0.96)',
      track: 'rgba(245, 158, 11, 0.14)', rim0: '#fbbf24', rim1: '#b47b16', rim2: '#3f2e10', rimW: 3.5,
      red: '#ef4444', major: '#ffe8b6', half: 'rgba(255, 224, 148, 0.48)', minor: 'rgba(255, 224, 148, 0.20)',
      num: '#ffdfa0', numRed: '#ff5238',
      arcLow: '#f59e0b', arcMid: '#fb923c', arcRed: '#ef4444',
      needle: '#ff9d00', needleRed: '#ff2e2e', speed: '#fff2d0', speedBoost: '#38bdf8', unit: 'rgba(245, 196, 108, 0.78)',
      nosBg: 'rgba(18, 14, 9, 0.92)', nosBrd: 'rgba(245, 158, 11, 0.45)', nosTxt: '#fbbf24',
      nos0: '#0284c7', nos1: '#38bdf8', nosB1: '#e0f2fe',
      ladBg: 'rgba(245, 158, 11, 0.10)', ladBrd: 'rgba(245, 158, 11, 0.28)', actBg: '#f59e0b', actFg: '#141008', inact: 'rgba(255, 224, 148, 0.34)',
    },
    nfsu2: {
      bg0: 'rgba(10, 26, 44, 0.90)', bg1: 'rgba(7, 16, 34, 0.93)', bg2: 'rgba(4, 10, 22, 0.97)',
      track: 'rgba(47, 209, 96, 0.16)', rim0: '#2fd160', rim1: '#00d4ff', rim2: '#0f2c52', rimW: 3.5,
      red: '#ff2d68', major: '#d4fff4', half: 'rgba(110, 255, 212, 0.48)', minor: 'rgba(0, 212, 255, 0.22)',
      num: '#9effe8', numRed: '#ff427b',
      arcLow: '#2fd160', arcMid: '#00e8ff', arcRed: '#ff2d68',
      needle: '#00f2ff', needleRed: '#ff2d68', speed: '#b8fff0', speedBoost: '#00e8ff', unit: 'rgba(120, 244, 212, 0.78)',
      nosBg: 'rgba(6, 14, 30, 0.92)', nosBrd: 'rgba(47, 209, 96, 0.48)', nosTxt: '#2fd160',
      nos0: '#10b981', nos1: '#00e8ff', nosB1: '#d8ffff',
      ladBg: 'rgba(0, 232, 255, 0.08)', ladBrd: 'rgba(47, 209, 96, 0.28)', actBg: '#2fd160', actFg: '#040914', inact: 'rgba(158, 255, 232, 0.34)',
    },
    cyberpunk: {
      bg0: 'rgba(16, 10, 32, 0.90)', bg1: 'rgba(10, 8, 22, 0.93)', bg2: 'rgba(6, 4, 14, 0.97)',
      track: 'rgba(0, 240, 255, 0.16)', rim0: '#00f0ff', rim1: '#ff2e93', rim2: '#3a1666', rimW: 3.5,
      red: '#ff2e93', major: '#d8f8ff', half: 'rgba(0, 240, 255, 0.48)', minor: 'rgba(255, 46, 147, 0.26)',
      num: '#00f0ff', numRed: '#ff2e93',
      arcLow: '#00f0ff', arcMid: '#a855f7', arcRed: '#ff2e93',
      needle: '#ff2e93', needleRed: '#ffee32', speed: '#00f0ff', speedBoost: '#ff2e93', unit: 'rgba(255, 110, 184, 0.85)',
      nosBg: 'rgba(9, 7, 20, 0.92)', nosBrd: 'rgba(0, 240, 255, 0.45)', nosTxt: '#00f0ff',
      nos0: '#ff2e93', nos1: '#00f0ff', nosB1: '#ffffff',
      ladBg: 'rgba(0, 240, 255, 0.08)', ladBrd: 'rgba(255, 46, 147, 0.30)', actBg: '#00f0ff', actFg: '#060410', inact: 'rgba(0, 240, 255, 0.34)',
    },
    comic: {
      bg0: '#fffdf5', bg1: '#faf2de', bg2: '#eedfc2',
      track: 'rgba(14, 18, 26, 0.14)', rim0: '#0c0e14', rim1: '#0c0e14', rim2: '#0c0e14', rimW: 6,
      red: '#ff2d42', major: '#0c0e14', half: 'rgba(12, 14, 20, 0.56)', minor: 'rgba(12, 14, 20, 0.28)',
      num: '#0c0e14', numRed: '#ff1f38',
      arcLow: '#2563eb', arcMid: '#f59e0b', arcRed: '#ff1f38',
      needle: '#ff1f38', needleRed: '#0c0e14', speed: '#0c0e14', speedBoost: '#2563eb', unit: '#0c0e14',
      nosBg: '#faf3e3', nosBrd: '#0c0e14', nosTxt: '#0c0e14',
      nos0: '#2563eb', nos1: '#38bdf8', nosB1: '#ffdf29',
      ladBg: 'rgba(12, 14, 20, 0.08)', ladBrd: 'rgba(12, 14, 20, 0.28)', actBg: '#ff2d42', actFg: '#ffffff', inact: 'rgba(12, 14, 20, 0.42)',
    },
  }
  const dialTheme = () => DIAL_THEMES[Street.styles?.current] || DIAL_THEMES.realism

  function drawStaticDial() {
    const th = dialTheme()
    fg.clearRect(0, 0, W, H)

    const bg = fg.createRadialGradient(cx, cy - 42, 24, cx, cy, R)
    bg.addColorStop(0, th.bg0)
    bg.addColorStop(0.74, th.bg1)
    bg.addColorStop(1, th.bg2)
    fg.fillStyle = bg
    fg.beginPath(); fg.arc(cx, cy, R, 0, Math.PI * 2); fg.fill()

    fg.strokeStyle = th.track
    fg.lineWidth = 14
    fg.lineCap = 'round'
    fg.beginPath(); fg.arc(cx, cy, R - 20, rad(START), rad(START + SPAN)); fg.stroke()

    const rimGrad = fg.createLinearGradient(cx, cy - R, cx, cy + R)
    rimGrad.addColorStop(0, th.rim0)
    rimGrad.addColorStop(0.5, th.rim1)
    rimGrad.addColorStop(1, th.rim2)
    fg.strokeStyle = rimGrad
    fg.lineWidth = th.rimW
    fg.beginPath(); fg.arc(cx, cy, R - th.rimW * 0.5 - 0.5, 0, Math.PI * 2); fg.stroke()

    const redStart = START + (6.8 / 8) * SPAN
    const redEnd = START + SPAN
    fg.strokeStyle = th.red
    fg.lineWidth = 10
    fg.lineCap = 'round'
    fg.beginPath(); fg.arc(cx, cy, R - 20, rad(redStart), rad(redEnd)); fg.stroke()

    fg.font = '700 28px Manrope, sans-serif'
    fg.textAlign = 'center'; fg.textBaseline = 'middle'
    for (let i = 0; i <= 32; i++) {
      const a = START + (i / 32) * SPAN
      const isMajor = i % 4 === 0
      const isHalf = i % 2 === 0 && !isMajor
      const isRed = i >= 27
      fg.save()
      fg.translate(cx, cy); fg.rotate(rad(a))
      fg.fillStyle = isRed
        ? (isMajor ? th.numRed : th.red)
        : (isMajor ? th.major : isHalf ? th.half : th.minor)
      const len = isMajor ? 16 : isHalf ? 10 : 6
      const w = isMajor ? 3 : 1.8
      fg.fillRect(R - 30 - len, -w / 2, len, w)
      fg.restore()
      if (isMajor) {
        const n = i / 4
        const nr = R - 64
        fg.fillStyle = isRed ? th.numRed : th.num
        fg.fillText(String(n), cx + Math.cos(rad(a)) * nr, cy + Math.sin(rad(a)) * nr)
      }
    }

    fg.fillStyle = th.nosBg
    fg.strokeStyle = th.nosBrd
    fg.lineWidth = Street.styles?.current === 'comic' ? 3.5 : 2
    fg.beginPath(); fg.roundRect(bx, by, bw, bh, 22); fg.fill(); fg.stroke()
    fg.fillStyle = th.nosTxt
    fg.font = '800 20px Manrope, sans-serif'
    fg.textAlign = 'left'; fg.textBaseline = 'middle'
    fg.fillText('N₂O', bx + 20, by + bh / 2 + 1)
    fg.fillStyle = th.track
    fg.beginPath(); fg.roundRect(bx + 84, by + 15, bw - 106, 14, 7); fg.fill()
  }
  drawStaticDial()

  const g = screen.getContext('2d')
  let last = ''
  Street.dialRefresh = () => { drawStaticDial(); last = '' }

  function drawTurnArrow(x, y, dir, lit, armed) {
    g.save()
    g.translate(x, y)
    if (dir < 0) g.scale(-1, 1)
    if (lit) {
      g.shadowColor = '#2fd160'
      g.shadowBlur = 24
      g.fillStyle = '#36e36a'
    } else if (armed) {
      g.fillStyle = 'rgba(47, 209, 96, 0.36)'
    } else {
      g.fillStyle = dialTheme().inact
    }
    g.beginPath()
    g.moveTo(22, 0)
    g.lineTo(3, -15)
    g.lineTo(3, -6)
    g.lineTo(-18, -6)
    g.lineTo(-18, 6)
    g.lineTo(3, 6)
    g.lineTo(3, 15)
    g.closePath()
    g.fill()
    g.restore()
  }

  function drawBeamIcon(x, y, lowOn, highOn) {
    g.save()
    g.translate(x, y)
    const thI = dialTheme()
    const col = highOn ? '#38bdf8' : lowOn ? '#2fd160' : thI.inact
    g.strokeStyle = col; g.fillStyle = col; g.lineWidth = 2.6; g.lineCap = 'round'
    if (highOn || lowOn) { g.shadowColor = col; g.shadowBlur = 12 }
    g.beginPath()
    g.arc(4, 0, 9, -Math.PI / 2, Math.PI / 2)
    g.lineTo(-1, 9); g.lineTo(-1, -9); g.closePath(); g.stroke()
    const dy = highOn ? 0 : 4
    for (const ry of [-5.5, 0, 5.5]) {
      g.beginPath(); g.moveTo(-6, ry); g.lineTo(-16, ry + dy); g.stroke()
    }
    g.restore()
  }

  function drawHandbrakeIcon(x, y, on) {
    g.save()
    g.translate(x, y)
    const col = on ? '#e5484d' : dialTheme().inact
    if (on) { g.shadowColor = '#e5484d'; g.shadowBlur = 14 }
    g.strokeStyle = col; g.lineWidth = 2.4
    g.beginPath(); g.arc(0, 0, 10, 0, Math.PI * 2); g.stroke()
    g.beginPath(); g.arc(0, 0, 14, -0.55, 0.55); g.stroke()
    g.beginPath(); g.arc(0, 0, 14, Math.PI - 0.55, Math.PI + 0.55); g.stroke()
    g.fillStyle = col
    g.font = '800 13px Manrope, sans-serif'
    g.textAlign = 'center'; g.textBaseline = 'middle'
    g.fillText('P', 0, 0.5)
    g.restore()
  }

  function drawHazardIcon(x, y, lit, armed) {
    g.save()
    g.translate(x, y)
    const col = lit ? '#f59e0b' : armed ? 'rgba(245, 158, 11, 0.35)' : dialTheme().inact
    if (lit) { g.shadowColor = '#f59e0b'; g.shadowBlur = 14 }
    g.strokeStyle = col; g.lineWidth = 2.4; g.lineJoin = 'round'
    g.beginPath()
    g.moveTo(0, -10); g.lineTo(11, 9); g.lineTo(-11, 9); g.closePath(); g.stroke()
    g.beginPath()
    g.moveTo(0, -4); g.lineTo(5.5, 5.5); g.lineTo(-5.5, 5.5); g.closePath(); g.stroke()
    g.restore()
  }

  function drawGearLadder(activeGear, maxGears, isOff) {
    const items = ['R', 'N']
    const total = Math.max(5, Math.min(6, maxGears || 6))
    for (let i = 1; i <= total; i++) items.push(String(i))
    const step = 28
    const startX = cx - ((items.length - 1) * step) / 2
    const y = cy + 92

    const th = dialTheme()
    const stripW = items.length * step + 14
    g.fillStyle = th.ladBg
    g.strokeStyle = th.ladBrd
    g.lineWidth = 1.5
    g.beginPath(); g.roundRect(cx - stripW / 2, y - 16, stripW, 32, 16); g.fill(); g.stroke()

    g.textAlign = 'center'; g.textBaseline = 'middle'
    items.forEach((lbl, idx) => {
      const gx = startX + idx * step
      const active = !isOff && activeGear === lbl
      if (active) {
        const isRev = lbl === 'R'
        const isNeu = lbl === 'N'
        g.save()
        g.fillStyle = isRev ? '#e5484d' : isNeu ? th.inact : th.actBg
        if (isRev) { g.shadowColor = 'rgba(229, 72, 77, 0.65)'; g.shadowBlur = 12 }
        else if (!isNeu) { g.shadowColor = th.actBg; g.shadowBlur = 10 }
        g.beginPath(); g.roundRect(gx - 12.5, y - 12.5, 25, 25, 12.5); g.fill()
        g.restore()
        g.fillStyle = isRev || isNeu ? '#ffffff' : th.actFg
        g.font = '800 17px Manrope, sans-serif'
        g.fillText(lbl, gx, y + 0.5)
      } else {
        g.fillStyle = lbl === 'R' ? 'rgba(229, 72, 77, 0.55)' : th.inact
        g.font = '700 15px Manrope, sans-serif'
        g.fillText(lbl, gx, y + 0.5)
      }
    })
  }

  return (p) => {
    const speed = Math.round(Math.abs(p.v || 0) * 3.6)
    const voice = Street.voices?.[p.sp.eng] || { red: 8000 }
    const rpmNorm = Math.min(1, Math.max(0, (p.rpm || 0.08) * (voice.red / 8000)))
    const charge = Math.max(0, Math.min(1, p.charge ?? 1))
    const opt = Street.optics || {}
    const blk = Street.getBlinkerState ? Street.getBlinkerState() : { left: false, right: false, phase: false }
    const leftArmed = !!(opt.left || opt.hazard)
    const rightArmed = !!(opt.right || opt.hazard)
    const leftLit = blk.left
    const rightLit = blk.right
    const hazArmed = !!opt.hazard
    const hazLit = hazArmed && blk.phase
    const lowOn = Street.lowBeam !== false
    const highOn = !!Street.highBeam
    const handbrake = !!(window.__g?.keys?.Space || p.hb)
    const maxGears = (p.sp?.body?.ratios?.length) || 6
    const isOff = !!Street.ignitionOff
    const gearTxt = isOff ? 'OFF' : (speed < 1 && p.gear !== 'R' ? 'N' : String(p.gear || '1'))
    const stamp = [
      speed, Math.round(rpmNorm * 180), Math.round(charge * 100), !!p.boosting,
      leftLit, rightLit, leftArmed, rightArmed, hazLit, lowOn, highOn, handbrake,
      gearTxt, maxGears, !!Street.speedbreaker?.active,
    ].join()
    if (stamp === last) return
    last = stamp

    badge.innerHTML = Street.speedbreaker?.active ? '<span class="sb-pill">SPEEDBREAKER</span>' : ''

    g.clearRect(0, 0, W, H)
    g.drawImage(fixed, 0, 0)

    const th = dialTheme()
    const arcCol = rpmNorm > 0.85 ? th.arcRed : rpmNorm > 0.72 ? th.arcMid : th.arcLow
    if (rpmNorm > 0.01) {
      const endDeg = START + rpmNorm * SPAN
      g.save()
      g.strokeStyle = arcCol
      g.lineWidth = 10
      g.lineCap = 'round'
      g.shadowColor = arcCol
      g.shadowBlur = rpmNorm > 0.85 ? 16 : 8
      g.beginPath(); g.arc(cx, cy, R - 20, rad(START), rad(endDeg)); g.stroke()
      g.restore()
    }

    // Precision tapered telemetry needle
    const ang = START + rpmNorm * SPAN
    g.save()
    g.translate(cx, cy); g.rotate(rad(ang))
    const needleCol = rpmNorm > 0.85 ? th.needleRed : th.needle
    g.shadowColor = needleCol
    g.shadowBlur = 10
    g.fillStyle = needleCol
    g.beginPath()
    g.moveTo(106, -3.2); g.lineTo(R - 22, -1.5); g.lineTo(R - 22, 1.5); g.lineTo(106, 3.2)
    g.closePath(); g.fill()
    g.restore()

    // Upper Cockpit Turn Signal Arrows (Left ◀ & Right ▶ — bright pulsing emerald green!)
    drawTurnArrow(cx - 84, cy - 86, -1, leftLit, leftArmed)
    drawTurnArrow(cx + 84, cy - 86, 1, rightLit, rightArmed)

    // Crisp Digital Speed Readout (tabular-nums)
    g.fillStyle = p.boosting ? th.speedBoost : th.speed
    g.font = '800 94px Manrope, Unbounded, sans-serif'
    g.textAlign = 'center'; g.textBaseline = 'middle'
    g.fillText(String(speed), cx, cy - 6)
    g.fillStyle = th.unit
    g.font = '700 20px Manrope, sans-serif'
    g.fillText('КМ/Ч', cx, cy + 48)

    // Full Live Gear Ladder (R  N  1  2  3  4  5  6)
    drawGearLadder(gearTxt, maxGears, isOff)

    // Bottom Tell-Tale Row: Headlights · Hazard · Handbrake (P)
    drawBeamIcon(cx - 56, cy + 150, lowOn, highOn)
    drawHazardIcon(cx, cy + 150, hazLit, hazArmed)
    drawHandbrakeIcon(cx + 56, cy + 150, handbrake)

    // Styled N₂O Bar
    const fillW = Math.max(8, (bw - 106) * charge)
    g.save()
    const grad = g.createLinearGradient(bx + 84, 0, bx + 84 + bw - 106, 0)
    grad.addColorStop(0, th.nos0)
    grad.addColorStop(1, p.boosting ? th.nosB1 : th.nos1)
    g.fillStyle = grad
    g.shadowColor = th.nos1
    g.shadowBlur = p.boosting ? 18 : 8
    g.beginPath(); g.roundRect(bx + 84, by + 15, fillW, 14, 7); g.fill()
    g.restore()
  }
}
