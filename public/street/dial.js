// Photo 7 Minimalist Dark Circular Analog+Digital Tachometer + Blinkers/Headlights + Horizontal N₂O Bar!
Street.dial = () => {
  const screen = document.createElement('canvas')
  const fixed = document.createElement('canvas')
  screen.width = fixed.width = 460
  screen.height = fixed.height = 520
  screen.id = 'tach'
  const hud = document.querySelector('#hud')
  hud.append(screen)

  const badge = document.createElement('div')
  badge.id = 'heatRoad'
  hud.append(badge)

  const cx = 230, cy = 224, R = 198
  const START = 148, SPAN = 244 // 0..8 RPM sleek sweep (148° -> 392°)
  const rad = (deg) => (deg * Math.PI) / 180
  let g = fixed.getContext('2d')

  // Smoked translucent dark dial circle (Photo 7!)
  const bg = g.createRadialGradient(cx, cy, 30, cx, cy, R)
  bg.addColorStop(0, 'rgba(18, 22, 28, 0.84)')
  bg.addColorStop(0.84, 'rgba(12, 16, 22, 0.82)')
  bg.addColorStop(1, 'rgba(8, 11, 16, 0.88)')
  g.fillStyle = bg
  g.beginPath(); g.arc(cx, cy, R, 0, Math.PI * 2); g.fill()

  // Crisp subtle white outer bezel ring
  g.strokeStyle = 'rgba(255, 255, 255, 0.72)'
  g.lineWidth = 3.5
  g.beginPath(); g.arc(cx, cy, R - 2, 0, Math.PI * 2); g.stroke()

  // Redline arc (7..8 RPM)
  const redStart = START + (7 / 8) * SPAN
  const redEnd = START + SPAN
  g.strokeStyle = '#e8242e'
  g.lineWidth = 9
  g.lineCap = 'round'
  g.beginPath(); g.arc(cx, cy, R - 14, rad(redStart), rad(redEnd)); g.stroke()

  // Crisp white ticks & numerals 0..8
  g.font = '700 32px Manrope, Arial, sans-serif'
  g.textAlign = 'center'; g.textBaseline = 'middle'
  for (let i = 0; i <= 16; i++) {
    const a = START + (i / 16) * SPAN
    const isMajor = i % 2 === 0
    const isRed = i >= 14
    g.save()
    g.translate(cx, cy); g.rotate(rad(a))
    g.fillStyle = isRed ? '#ff3a42' : (isMajor ? 'rgba(255,255,255,0.92)' : 'rgba(255,255,255,0.45)')
    const len = isMajor ? 18 : 10, w = isMajor ? 3.5 : 2
    g.fillRect(R - 14 - len, -w / 2, len, w)
    g.restore()
    if (isMajor) {
      const n = i / 2
      const nr = R - 52
      g.fillStyle = isRed ? '#ff4d54' : 'rgba(255,255,255,0.94)'
      g.fillText(String(n), cx + Math.cos(rad(a)) * nr, cy + Math.sin(rad(a)) * nr)
    }
  }

  // Horizontal dark N₂O bar container cleanly below the circle (Photo 7!)
  const bx = 42, by = 446, bw = 376, bh = 42
  g.fillStyle = 'rgba(14, 18, 24, 0.84)'
  g.strokeStyle = 'rgba(255, 255, 255, 0.22)'
  g.lineWidth = 2.5
  g.beginPath(); g.roundRect(bx, by, bw, bh, 21); g.fill(); g.stroke()
  g.fillStyle = 'rgba(255, 255, 255, 0.86)'
  g.font = '800 22px Manrope, Arial, sans-serif'
  g.textAlign = 'left'; g.textBaseline = 'middle'
  g.fillText('N₂O', bx + 20, by + bh / 2 + 1)
  // Track background
  g.fillStyle = 'rgba(255, 255, 255, 0.14)'
  g.beginPath(); g.roundRect(bx + 86, by + 13, bw - 108, 16, 8); g.fill()

  g = screen.getContext('2d')
  let last = ''

  function drawArrowIcon(x, y, dir, lit) {
    g.save()
    g.translate(x, y)
    if (dir < 0) g.scale(-1, 1)
    g.fillStyle = lit ? '#40f258' : 'rgba(255, 255, 255, 0.28)'
    if (lit) { g.shadowColor = '#32f250'; g.shadowBlur = 12 }
    g.beginPath()
    g.moveTo(16, 0); g.lineTo(2, -12); g.lineTo(2, -5); g.lineTo(-14, -5)
    g.lineTo(-14, 5); g.lineTo(2, 5); g.lineTo(2, 12); g.closePath()
    g.fill()
    g.restore()
  }

  function drawBeamIcon(x, y, lowOn, highOn) {
    g.save()
    g.translate(x, y)
    const col = highOn ? '#38b4ff' : lowOn ? '#3cf264' : 'rgba(255, 255, 255, 0.28)'
    g.strokeStyle = col; g.fillStyle = col; g.lineWidth = 3; g.lineCap = 'round'
    if (highOn || lowOn) { g.shadowColor = col; g.shadowBlur = 12 }
    // D-shaped lamp dome on right
    g.beginPath()
    g.arc(4, 0, 10, -Math.PI / 2, Math.PI / 2)
    g.lineTo(-1, 10); g.lineTo(-1, -10); g.closePath(); g.stroke()
    // 3 light rays on left (angled down for low beam, straight for high beam)
    const dy = highOn ? 0 : 4
    for (const ry of [-6, 0, 6]) {
      g.beginPath(); g.moveTo(-6, ry); g.lineTo(-17, ry + dy); g.stroke()
    }
    g.restore()
  }

  return (p) => {
    const speed = Math.round(Math.abs(p.v || 0) * 3.6)
    const voice = Street.voices?.[p.sp.eng] || { red: 8000 }
    const rpmNorm = Math.min(1, Math.max(0, (p.rpm || 0.1) * (voice.red / 8000)))
    const charge = Math.max(0, Math.min(1, p.charge ?? 1))
    const opt = Street.optics || {}
    const blinkPhase = (Math.floor(performance.now() / 420) % 2) === 0
    const leftLit = (opt.left || opt.hazard) && blinkPhase
    const rightLit = (opt.right || opt.hazard) && blinkPhase
    const lowOn = Street.lowBeam !== false
    const highOn = !!Street.highBeam
    const gearTxt = Street.ignitionOff ? 'OFF' : (speed < 1 && p.gear !== 'R' ? 'N' : String(p.gear || '1'))
    const stamp = [speed, Math.round(rpmNorm * 160), Math.round(charge * 100), !!p.boosting, leftLit, rightLit, lowOn, highOn, gearTxt, !!Street.speedbreaker?.active].join()
    if (stamp === last) return
    last = stamp

    badge.innerHTML = Street.speedbreaker?.active ? '<span class="sb-pill">SPEEDBREAKER</span>' : ''

    g.clearRect(0, 0, 460, 520)
    g.drawImage(fixed, 0, 0)

    // Sweeping Yellow Needle (Photo 7!)
    const ang = START + rpmNorm * SPAN
    g.save()
    g.translate(cx, cy); g.rotate(rad(ang))
    g.shadowColor = 'rgba(255, 224, 27, 0.72)'; g.shadowBlur = 12
    g.fillStyle = '#ffe01b'
    g.beginPath()
    g.moveTo(76, -4.5); g.lineTo(R - 18, -2.5); g.lineTo(R - 18, 2.5); g.lineTo(76, 4.5)
    g.closePath(); g.fill()
    g.restore()

    // Digital Speed Readout (crisp bold white)
    g.fillStyle = p.boosting ? '#fff49a' : '#ffffff'
    g.font = '800 84px Manrope, Unbounded, sans-serif'
    g.textAlign = 'center'; g.textBaseline = 'middle'
    g.fillText(String(speed), cx, cy - 8)
    g.fillStyle = 'rgba(255, 255, 255, 0.68)'
    g.font = '600 22px Manrope, sans-serif'
    g.fillText('км/ч', cx, cy + 44)

    // Bright Yellow Italic Gear Readout (N / 1..6 / R)
    g.fillStyle = gearTxt === 'R' ? '#ff444d' : '#ffe01b'
    g.font = 'italic 800 44px Manrope, Unbounded, sans-serif'
    g.fillText(gearTxt, cx, cy + 94)

    // Bottom Indicator Icons inside circle: Left Blinker · Headlight · Right Blinker
    drawArrowIcon(cx - 72, cy + 144, -1, leftLit)
    drawBeamIcon(cx + 2, cy + 144, lowOn, highOn)
    drawArrowIcon(cx + 72, cy + 144, 1, rightLit)

    // Sleek Horizontal Yellow N₂O Fill Bar
    const fillW = Math.max(8, (bw - 108) * charge)
    g.save()
    g.fillStyle = p.boosting ? '#fff16b' : '#ffe01b'
    g.shadowColor = p.boosting ? '#ffe01b' : 'rgba(255, 224, 27, 0.45)'
    g.shadowBlur = p.boosting ? 18 : 8
    g.beginPath(); g.roundRect(bx + 86, by + 13, fillW, 16, 8); g.fill()
    g.restore()
  }
}
