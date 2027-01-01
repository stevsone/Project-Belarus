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

  // Smoked obsidian radial backdrop with fine top specular highlight
  const bg = fg.createRadialGradient(cx, cy - 42, 24, cx, cy, R)
  bg.addColorStop(0, 'rgba(22, 26, 35, 0.88)')
  bg.addColorStop(0.74, 'rgba(12, 15, 22, 0.90)')
  bg.addColorStop(1, 'rgba(8, 10, 15, 0.95)')
  fg.fillStyle = bg
  fg.beginPath(); fg.arc(cx, cy, R, 0, Math.PI * 2); fg.fill()

  // Subtle recessed inner telemetry track ring
  fg.strokeStyle = 'rgba(255, 255, 255, 0.08)'
  fg.lineWidth = 14
  fg.lineCap = 'round'
  fg.beginPath(); fg.arc(cx, cy, R - 20, rad(START), rad(START + SPAN)); fg.stroke()

  // Crisp platinum hairline outer bezel with top sheen
  const rimGrad = fg.createLinearGradient(cx, cy - R, cx, cy + R)
  rimGrad.addColorStop(0, 'rgba(255, 255, 255, 0.34)')
  rimGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0.13)')
  rimGrad.addColorStop(1, 'rgba(255, 255, 255, 0.07)')
  fg.strokeStyle = rimGrad
  fg.lineWidth = 2.5
  fg.beginPath(); fg.arc(cx, cy, R - 1.5, 0, Math.PI * 2); fg.stroke()

  // Redline zone (6.8..8.0k RPM)
  const redStart = START + (6.8 / 8) * SPAN
  const redEnd = START + SPAN
  fg.strokeStyle = 'rgba(229, 72, 77, 0.88)'
  fg.lineWidth = 10
  fg.lineCap = 'round'
  fg.beginPath(); fg.arc(cx, cy, R - 20, rad(redStart), rad(redEnd)); fg.stroke()

  // Fine precision ticks & cool silver numerals 0..8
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
      ? (isMajor ? '#ff555b' : 'rgba(255, 85, 91, 0.55)')
      : (isMajor ? 'rgba(244, 246, 250, 0.90)' : isHalf ? 'rgba(244, 246, 250, 0.38)' : 'rgba(244, 246, 250, 0.16)')
    const len = isMajor ? 16 : isHalf ? 10 : 6
    const w = isMajor ? 3 : 1.8
    fg.fillRect(R - 30 - len, -w / 2, len, w)
    fg.restore()
    if (isMajor) {
      const n = i / 4
      const nr = R - 64
      fg.fillStyle = isRed ? '#ff555b' : 'rgba(220, 228, 242, 0.86)'
      fg.fillText(String(n), cx + Math.cos(rad(a)) * nr, cy + Math.sin(rad(a)) * nr)
    }
  }

  // Sleek horizontal Obsidian Glass N₂O Bar cleanly below bezel
  const bx = 46, by = 492, bw = 428, bh = 44
  fg.fillStyle = 'rgba(11, 14, 20, 0.88)'
  fg.strokeStyle = 'rgba(255, 255, 255, 0.14)'
  fg.lineWidth = 2
  fg.beginPath(); fg.roundRect(bx, by, bw, bh, 22); fg.fill(); fg.stroke()
  fg.fillStyle = 'rgba(220, 232, 248, 0.86)'
  fg.font = '800 20px Manrope, sans-serif'
  fg.textAlign = 'left'; fg.textBaseline = 'middle'
  fg.fillText('N₂O', bx + 20, by + bh / 2 + 1)
  fg.fillStyle = 'rgba(255, 255, 255, 0.10)'
  fg.beginPath(); fg.roundRect(bx + 84, by + 15, bw - 106, 14, 7); fg.fill()

  const g = screen.getContext('2d')
  let last = ''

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
      g.fillStyle = 'rgba(255, 255, 255, 0.16)'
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
    const col = highOn ? '#38bdf8' : lowOn ? '#2fd160' : 'rgba(255, 255, 255, 0.20)'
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
    const col = on ? '#e5484d' : 'rgba(255, 255, 255, 0.18)'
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
    const col = lit ? '#f59e0b' : armed ? 'rgba(245, 158, 11, 0.35)' : 'rgba(255, 255, 255, 0.16)'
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

    // Subtle recessed pill strip backing the gear ladder (clears 0..8 numerals cleanly)
    const stripW = items.length * step + 14
    g.fillStyle = 'rgba(255, 255, 255, 0.06)'
    g.strokeStyle = 'rgba(255, 255, 255, 0.10)'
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
        g.fillStyle = isRev ? '#e5484d' : isNeu ? 'rgba(244, 246, 250, 0.24)' : '#f4f6fa'
        if (isRev) { g.shadowColor = 'rgba(229, 72, 77, 0.65)'; g.shadowBlur = 12 }
        else if (!isNeu) { g.shadowColor = 'rgba(244, 246, 250, 0.45)'; g.shadowBlur = 10 }
        g.beginPath(); g.roundRect(gx - 12.5, y - 12.5, 25, 25, 12.5); g.fill()
        g.restore()
        g.fillStyle = isRev || isNeu ? '#ffffff' : '#0b0d12'
        g.font = '800 17px Manrope, sans-serif'
        g.fillText(lbl, gx, y + 0.5)
      } else {
        g.fillStyle = lbl === 'R' ? 'rgba(229, 72, 77, 0.44)' : 'rgba(255, 255, 255, 0.30)'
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

    // Illuminated active RPM sweep arc (clean platinum -> warm amber -> redline crimson)
    if (rpmNorm > 0.01) {
      const endDeg = START + rpmNorm * SPAN
      const arcCol = rpmNorm > 0.85 ? '#e5484d' : rpmNorm > 0.72 ? '#f59e0b' : 'rgba(244, 246, 250, 0.88)'
      g.save()
      g.strokeStyle = arcCol
      g.lineWidth = 10
      g.lineCap = 'round'
      g.shadowColor = rpmNorm > 0.85 ? 'rgba(229, 72, 77, 0.65)' : 'rgba(244, 246, 250, 0.35)'
      g.shadowBlur = rpmNorm > 0.85 ? 16 : 8
      g.beginPath(); g.arc(cx, cy, R - 20, rad(START), rad(endDeg)); g.stroke()
      g.restore()
    }

    // Precision tapered telemetry needle
    const ang = START + rpmNorm * SPAN
    g.save()
    g.translate(cx, cy); g.rotate(rad(ang))
    const needleCol = rpmNorm > 0.85 ? '#ff4a52' : '#f4f6fa'
    g.shadowColor = rpmNorm > 0.85 ? 'rgba(229, 72, 77, 0.75)' : 'rgba(244, 246, 250, 0.48)'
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
    g.fillStyle = p.boosting ? '#7dd3fc' : '#f4f6fa'
    g.font = '800 94px Manrope, Unbounded, sans-serif'
    g.textAlign = 'center'; g.textBaseline = 'middle'
    g.fillText(String(speed), cx, cy - 6)
    g.fillStyle = 'rgba(180, 194, 214, 0.72)'
    g.font = '700 20px Manrope, sans-serif'
    g.fillText('КМ/Ч', cx, cy + 48)

    // Full Live Gear Ladder (R  N  1  2  3  4  5  6)
    drawGearLadder(gearTxt, maxGears, isOff)

    // Bottom Tell-Tale Row: Headlights · Hazard · Handbrake (P)
    drawBeamIcon(cx - 56, cy + 150, lowOn, highOn)
    drawHazardIcon(cx, cy + 150, hazLit, hazArmed)
    drawHandbrakeIcon(cx + 56, cy + 150, handbrake)

    // Sleek Ice-Blue N₂O Bar
    const fillW = Math.max(8, (bw - 106) * charge)
    g.save()
    const grad = g.createLinearGradient(bx + 84, 0, bx + 84 + bw - 106, 0)
    grad.addColorStop(0, '#0ea5e9')
    grad.addColorStop(1, p.boosting ? '#bae6fd' : '#38bdf8')
    g.fillStyle = grad
    g.shadowColor = p.boosting ? 'rgba(56, 189, 248, 0.85)' : 'rgba(56, 189, 248, 0.35)'
    g.shadowBlur = p.boosting ? 18 : 8
    g.beginPath(); g.roundRect(bx + 84, by + 15, fillW, 14, 7); g.fill()
    g.restore()
  }
}
