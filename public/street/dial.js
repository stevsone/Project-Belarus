// NFS Underground 2 inspired animated neon tachometer, turbo pressure, NOS & Speedbreaker gauge.
Street.dial = () => {
  const screen = document.createElement('canvas')
  const fixed = document.createElement('canvas')
  for (const c of [screen, fixed]) c.width = c.height = 620
  screen.id = 'tach'
  const hud = document.querySelector('#hud')
  hud.append(screen)

  const badge = document.createElement('div')
  badge.id = 'heatRoad'
  hud.append(badge)

  const cx = 310, cy = 310
  const rad = (deg) => (deg * Math.PI) / 180
  let g = fixed.getContext('2d')

  function arc(R, a, b, color, width, glow = null) {
    g.save()
    if (glow) {
      g.shadowColor = glow
      g.shadowBlur = 16
    }
    g.beginPath()
    g.strokeStyle = color
    g.lineWidth = width
    g.lineCap = 'round'
    g.arc(cx, cy, R, rad(a), rad(b))
    g.stroke()
    g.restore()
  }

  function tick(R, a, L, w, color) {
    g.save()
    g.translate(cx, cy)
    g.rotate(rad(a))
    g.fillStyle = color
    g.fillRect(R, -w / 2, L, w)
    g.restore()
  }

  // Dark translucent carbon dial face
  const bg = g.createRadialGradient(cx, cy, 40, cx, cy, 245)
  bg.addColorStop(0, 'rgba(9, 17, 34, 0.92)')
  bg.addColorStop(0.78, 'rgba(6, 11, 22, 0.90)')
  bg.addColorStop(1, 'rgba(0, 232, 255, 0.12)')
  g.fillStyle = bg
  g.beginPath()
  g.arc(cx, cy, 246, 0, Math.PI * 2)
  g.fill()

  // Subtle concentric rings
  arc(244, 0, 360, 'rgba(0, 232, 255, 0.42)', 4, '#00e8ff')
  arc(224, 135, 405, 'rgba(255, 255, 255, 0.13)', 18)
  // Redline zone (7.5k - 9k)
  arc(224, 355, 405, 'rgba(255, 34, 102, 0.52)', 18, '#ff2266')
  // Outer NOS track (right side) & Speedbreaker track (left side)
  arc(266, 315, 455, 'rgba(0, 232, 255, 0.14)', 14)
  arc(266, 145, 245, 'rgba(162, 255, 0, 0.14)', 12)

  // Graduations & numbers 0..9
  g.font = '800 30px Unbounded, Russo, Arial, sans-serif'
  g.textAlign = 'center'
  g.textBaseline = 'middle'
  for (let j = 0; j <= 18; j++) {
    const a = 135 + j * 15
    const red = j >= 15
    tick(206, a, j % 2 ? 12 : 24, j % 2 ? 3 : 5, red ? '#ff3366' : '#d8f6ff')
    if (j % 2 === 0) {
      g.fillStyle = red ? '#ff4477' : '#e8faff'
      g.fillText(String(j / 2), cx + 172 * Math.cos(rad(a)), cy + 172 * Math.sin(rad(a)))
    }
  }

  g.font = '700 18px Manrope, Arial, sans-serif'
  g.fillStyle = 'rgba(0, 232, 255, 0.72)'
  g.fillText('RPM ×1000', cx, cy - 86)
  g.fillStyle = 'rgba(162, 255, 0, 0.85)'
  g.fillText('NOS', cx + 195, cy + 218)
  g.fillStyle = 'rgba(180, 120, 255, 0.85)'
  g.fillText('SLOMO', cx - 196, cy + 218)

  // Digital LCD box for speed
  g.fillStyle = 'rgba(3, 9, 20, 0.88)'
  g.strokeStyle = 'rgba(0, 232, 255, 0.55)'
  g.lineWidth = 3
  g.beginPath()
  g.roundRect(cx - 102, cy + 56, 204, 96, 14)
  g.fill()
  g.stroke()

  g.font = '700 19px Manrope, Arial, sans-serif'
  g.fillStyle = 'rgba(170, 220, 255, 0.75)'
  g.fillText('КМ/Ч', cx, cy + 134)

  g = screen.getContext('2d')
  let last = ''

  return (p, heat) => {
    const speed = Math.round(Math.abs(p.v || 0) * 3.6)
    const voice = Street.voices[p.sp.eng] || { red: 8000 }
    const rpmNorm = Math.min(1, Math.max(0, (p.rpm || 0.12) * (voice.red / 9000)))
    const charge = Math.round((p.charge ?? 1) * 140)
    const sb = Math.round((Street.speedbreaker?.charge ?? 1) * 100)
    const boost = Math.round((p.pressure || 0) * 100)
    const stamp = [speed, Math.round(rpmNorm * 180), charge, sb, boost, !!p.boosting, !!Street.speedbreaker?.active, p.gear, p.sp.id].join()
    if (stamp === last) return
    last = stamp

    badge.innerHTML = `<span class="bl-pill">${p.sp.blacklist || 'STREET'}</span>${Street.highBeam ? '<span class="hb-pill">ДАЛЬНИЙ</span>' : ''}${Street.speedbreaker?.active ? '<span class="sb-pill">SPEEDBREAKER</span>' : ''}`

    g.clearRect(0, 0, 620, 620)
    g.drawImage(fixed, 0, 0)

    // Animated RPM neon sweep arc
    const rpmEnd = 135 + rpmNorm * 270
    const rpmCol = rpmNorm > 0.82 ? '#ff2468' : '#00e8ff'
    g.save()
    g.shadowColor = rpmCol
    g.shadowBlur = 18
    g.beginPath()
    g.strokeStyle = rpmCol
    g.lineWidth = 10
    g.lineCap = 'round'
    g.arc(cx, cy, 224, rad(135), rad(rpmEnd))
    g.stroke()
    g.restore()

    // NOS neon arc (right outer)
    if (p.sp.setup.nitro && charge > 1) {
      const nosCol = p.boosting ? '#00f2ff' : '#a2ff00'
      g.save()
      g.shadowColor = nosCol
      g.shadowBlur = p.boosting ? 26 : 14
      g.beginPath()
      g.strokeStyle = nosCol
      g.lineWidth = 14
      g.lineCap = 'round'
      g.arc(cx, cy, 266, rad(455 - charge), rad(455))
      g.stroke()
      g.restore()
    }

    // Speedbreaker arc (left outer)
    if (sb > 1) {
      const sbCol = Street.speedbreaker?.active ? '#ff44cc' : '#9c5cff'
      g.save()
      g.shadowColor = sbCol
      g.shadowBlur = Street.speedbreaker?.active ? 24 : 10
      g.beginPath()
      g.strokeStyle = sbCol
      g.lineWidth = 11
      g.lineCap = 'round'
      g.arc(cx, cy, 266, rad(145), rad(145 + sb))
      g.stroke()
      g.restore()
    }

    // Turbo boost mini arc inside dial
    if (boost > 2) {
      g.save()
      g.beginPath()
      g.strokeStyle = '#ffb800'
      g.lineWidth = 7
      g.arc(cx, cy, 134, rad(195), rad(195 + (boost / 100) * 150))
      g.stroke()
      g.restore()
    }

    // Glowing needle
    g.save()
    g.translate(cx, cy)
    g.rotate(rad(rpmEnd))
    g.shadowColor = rpmCol
    g.shadowBlur = 16
    g.fillStyle = '#ffffff'
    g.beginPath()
    g.moveTo(-26, -4)
    g.lineTo(202, -2)
    g.lineTo(202, 2)
    g.lineTo(-26, 4)
    g.closePath()
    g.fill()
    g.restore()

    // Center hub + Gear badge
    g.fillStyle = '#0c162b'
    g.strokeStyle = '#00e8ff'
    g.lineWidth = 4
    g.beginPath()
    g.arc(cx, cy, 42, 0, Math.PI * 2)
    g.fill()
    g.stroke()

    g.font = '800 40px Unbounded, Russo, Arial, sans-serif'
    g.fillStyle = p.gear === 'R' ? '#ff3366' : '#a2ff00'
    g.textAlign = 'center'
    g.textBaseline = 'middle'
    g.fillText(String(p.gear), cx, cy + 2)

    // Crisp digital speed readout
    g.save()
    g.font = '800 62px Unbounded, Russo, Arial, sans-serif'
    g.fillStyle = p.boosting ? '#76f8ff' : '#ffffff'
    g.shadowColor = p.boosting ? '#00e8ff' : 'rgba(0, 232, 255, 0.55)'
    g.shadowBlur = p.boosting ? 22 : 10
    g.fillText(String(speed).padStart(3, '0'), cx, cy + 96)
    g.restore()
  }
}
