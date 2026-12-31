// NFS Underground 1/2 & Most Wanted Inspired Radio + Local MP3 Importer + EA Trax "Now Playing" HUD!
// Built-in 5 high-energy original Web Audio procedural racing tracks (100% royalty-free & instant offline)
// PLUS one-click local MP3/WAV/OGG folder/file loader so players can drop in their own NFS MW/U1/U2 MP3 playlists!
;(() => {
  const BUILTIN = [
    {
      id: 'mw_rockport',
      title: 'ROCKPORT PURSUIT (MW)',
      artist: 'Project Belarus · Breakbeat Electro',
      bpm: 136,
      style: 'breakbeat',
      notes: [55, 55, 58, 60, 55, 53, 55, 62, 60, 58, 55, 53, 50, 53, 55, 58],
      bass:  [31, 31, 31, 34, 31, 31, 36, 34],
    },
    {
      id: 'u2_bayview',
      title: 'BAYVIEW MIDNIGHT (U2)',
      artist: 'Project Belarus · Cyber Electro',
      bpm: 128,
      style: 'electro',
      notes: [60, 63, 67, 70, 67, 63, 65, 67, 60, 63, 67, 72, 70, 67, 65, 63],
      bass:  [36, 36, 39, 39, 41, 41, 43, 39],
    },
    {
      id: 'minsk_phonk',
      title: 'MINSK DRIFT PHONK',
      artist: 'Project Belarus · Underground Drift',
      bpm: 144,
      style: 'phonk',
      notes: [62, 65, 62, 69, 68, 65, 62, 60, 62, 65, 69, 72, 69, 68, 65, 62],
      bass:  [38, 38, 38, 41, 36, 36, 38, 34],
    },
    {
      id: 'u1_olympic',
      title: 'OLYMPIC CITY RUN (U1)',
      artist: 'Project Belarus · Drum & Bass',
      bpm: 166,
      style: 'dnb',
      notes: [57, 60, 64, 67, 69, 67, 64, 60, 55, 59, 62, 67, 64, 62, 60, 59],
      bass:  [33, 33, 33, 36, 31, 31, 33, 36],
    },
    {
      id: 'highway_m1',
      title: 'HIGHWAY M1 TURBO',
      artist: 'Project Belarus · Dark Synthwave',
      bpm: 118,
      style: 'synth',
      notes: [52, 55, 59, 64, 59, 55, 57, 60, 52, 55, 59, 67, 64, 62, 59, 57],
      bass:  [28, 28, 31, 31, 33, 33, 35, 31],
    },
  ]

  let playlist = BUILTIN.map((t) => ({ ...t, kind: 'synth' }))
  let index = 0
  let playing = false
  let volume = 0.52
  let ctx = null
  let masterGain = null
  let stepTimer = null
  let step = 0
  let audioEl = null
  let bannerTimer = null

  const midiHz = (m) => 440 * Math.pow(2, (m - 69) / 12)

  function ensureAudio() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext
      ctx = new AC()
      masterGain = ctx.createGain()
      masterGain.gain.value = volume
      masterGain.connect(ctx.destination)
    }
    if (ctx.state === 'suspended') ctx.resume()
  }

  function playKick(t, gainAmt = 0.55) {
    const o = ctx.createOscillator(), g = ctx.createGain()
    o.type = 'sine'
    o.frequency.setValueAtTime(145, t)
    o.frequency.exponentialRampToValueAtTime(38, t + 0.13)
    g.gain.setValueAtTime(gainAmt, t)
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.22)
    o.connect(g).connect(masterGain)
    o.start(t); o.stop(t + 0.24)
  }

  function playSnare(t, gainAmt = 0.28) {
    const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.14), ctx.sampleRate)
    const d = buf.getChannelData(0)
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 1.8)
    const src = ctx.createBufferSource()
    src.buffer = buf
    const hp = ctx.createBiquadFilter()
    hp.type = 'bandpass'; hp.frequency.value = 1850; hp.Q.value = 0.9
    const g = ctx.createGain()
    g.gain.setValueAtTime(gainAmt, t)
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.14)
    src.connect(hp).connect(g).connect(masterGain)
    src.start(t)
  }

  function playHat(t, gainAmt = 0.11) {
    const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.045), ctx.sampleRate)
    const d = buf.getChannelData(0)
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length)
    const src = ctx.createBufferSource()
    src.buffer = buf
    const hp = ctx.createBiquadFilter()
    hp.type = 'highpass'; hp.frequency.value = 7200
    const g = ctx.createGain()
    g.gain.setValueAtTime(gainAmt, t)
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.04)
    src.connect(hp).connect(g).connect(masterGain)
    src.start(t)
  }

  function playTone(t, freq, dur, type, cutoff, gainAmt, detune = 0) {
    const o = ctx.createOscillator(), f = ctx.createBiquadFilter(), g = ctx.createGain()
    o.type = type
    o.frequency.setValueAtTime(freq, t)
    o.detune.value = detune
    f.type = 'lowpass'
    f.frequency.setValueAtTime(cutoff, t)
    f.frequency.exponentialRampToValueAtTime(Math.max(160, cutoff * 0.28), t + dur)
    g.gain.setValueAtTime(0.001, t)
    g.gain.linearRampToValueAtTime(gainAmt, t + 0.008)
    g.gain.exponentialRampToValueAtTime(0.0008, t + dur)
    o.connect(f).connect(g).connect(masterGain)
    o.start(t); o.stop(t + dur + 0.02)
  }

  function tickSynth() {
    if (!playing || !ctx) return
    const tr = playlist[index]
    if (!tr || tr.kind !== 'synth') return
    const t = ctx.currentTime + 0.02
    const s16 = step % 16
    const stepDur = 60 / tr.bpm / 4

    // Driving drums per genre
    if (tr.style === 'dnb') {
      if (s16 === 0 || s16 === 10) playKick(t, 0.56)
      if (s16 === 4 || s16 === 12) playSnare(t, 0.30)
      if (s16 % 2 === 0) playHat(t, 0.11)
    } else if (tr.style === 'breakbeat') {
      if (s16 === 0 || s16 === 6 || s16 === 10) playKick(t, 0.58)
      if (s16 === 4 || s16 === 12 || s16 === 15) playSnare(t, 0.30)
      playHat(t, s16 % 2 ? 0.07 : 0.12)
    } else if (tr.style === 'phonk') {
      if (s16 === 0 || s16 === 7 || s16 === 10) playKick(t, 0.62)
      if (s16 === 4 || s16 === 12) playSnare(t, 0.28)
      playHat(t, s16 % 2 ? 0.08 : 0.13)
      // Iconic 808 Phonk metallic cowbell melody!
      if ([0, 2, 3, 6, 8, 10, 11, 14].includes(s16)) {
        const nf = midiHz(tr.notes[s16])
        playTone(t, nf, stepDur * 0.9, 'square', 2400, 0.12, 0)
        playTone(t, nf * 1.498, stepDur * 0.7, 'square', 2100, 0.07, 6)
      }
    } else {
      if (s16 % 4 === 0) playKick(t, 0.55)
      if (s16 === 4 || s16 === 12) playSnare(t, 0.26)
      if (s16 % 2 === 1) playHat(t, 0.10)
    }

    // Sub/Reese Bassline
    if (s16 % 2 === 0) {
      const bf = midiHz(tr.bass[(step >> 1) % tr.bass.length])
      playTone(t, bf, stepDur * 1.9, 'sawtooth', 480, 0.24, -6)
      playTone(t, bf * 0.5, stepDur * 1.9, 'sine', 240, 0.22, 0)
    }

    // Cyber Lead / Arpeggio
    if (tr.style !== 'phonk' && (s16 % 2 === 0 || tr.style === 'electro' || tr.style === 'synth')) {
      const lf = midiHz(tr.notes[s16])
      playTone(t, lf, stepDur * 1.35, 'sawtooth', 2600, 0.095, 7)
      playTone(t, lf * 2, stepDur * 0.85, 'triangle', 3200, 0.045, -5)
    }

    step++
  }

  function stopPlayback() {
    if (stepTimer) {
      clearInterval(stepTimer)
      stepTimer = null
    }
    if (audioEl) {
      audioEl.pause()
      audioEl.currentTime = 0
    }
  }

  function showTraxBanner(track) {
    let el = document.getElementById('uTraxBanner')
    if (!el) {
      el = document.createElement('div')
      el.id = 'uTraxBanner'
      document.body.appendChild(el)
    }
    el.innerHTML = `
      <div class="utx-ico">♪</div>
      <div class="utx-info">
        <i>EA TRAX · PROJECT BELARUS RADIO</i>
        <b>${track.title}</b>
        <span>${track.artist}</span>
      </div>
    `
    el.classList.add('show')
    clearTimeout(bannerTimer)
    bannerTimer = setTimeout(() => el.classList.remove('show'), 3800)
  }

  function startCurrent(showBanner = true) {
    stopPlayback()
    const tr = playlist[index]
    if (!tr) return
    playing = true
    if (tr.kind === 'mp3') {
      if (!audioEl) {
        audioEl = new Audio()
        audioEl.onended = () => Street.radio.next()
      }
      audioEl.src = tr.url
      audioEl.volume = volume
      audioEl.play().catch(() => {})
    } else {
      ensureAudio()
      if (masterGain) masterGain.gain.value = volume
      step = 0
      const intervalMs = Math.round((60 / tr.bpm / 4) * 1000)
      tickSynth()
      stepTimer = setInterval(tickSynth, intervalMs)
    }
    if (showBanner) showTraxBanner(tr)
    syncRadioUI()
  }

  function syncRadioUI() {
    const tr = playlist[index] || { title: 'Нет треков', artist: '' }
    const titleEl = document.getElementById('uRadTitle')
    const artEl = document.getElementById('uRadArtist')
    const btnPlay = document.getElementById('uRadPlay')
    const hudBtn = document.getElementById('uBtnRadio')
    const listEl = document.getElementById('uRadList')
    if (titleEl) titleEl.textContent = tr.title
    if (artEl) artEl.textContent = tr.artist
    if (btnPlay) btnPlay.textContent = playing ? '⏸ Пауза' : '▶ Играть'
    if (hudBtn) hudBtn.classList.toggle('on', playing)
    if (listEl) {
      listEl.innerHTML = playlist
        .map(
          (t, i) => `
          <button class="ur-track ${i === index ? 'on' : ''}" data-ridx="${i}">
            <span>${i === index && playing ? '🔊' : t.kind === 'mp3' ? '💿' : '🎵'}</span>
            <div><b>${t.title}</b><small>${t.artist}</small></div>
          </button>`,
        )
        .join('')
    }
  }

  function addLocalFiles(files) {
    let added = 0
    for (const file of files) {
      if (!/\.(mp3|wav|ogg|m4a|flac|aac)$/i.test(file.name)) continue
      const clean = file.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ')
      const parts = clean.split(' - ')
      const artist = parts.length > 1 ? parts[0].trim() : 'Пользовательский MP3 (NFS)'
      const title = parts.length > 1 ? parts.slice(1).join(' - ').trim() : clean
      playlist.unshift({
        id: 'mp3_' + Date.now() + '_' + added,
        kind: 'mp3',
        url: URL.createObjectURL(file),
        title,
        artist,
      })
      added++
    }
    if (added > 0) {
      index = 0
      startCurrent(true)
      window.__g?.toast?.(`Загружено треков: ${added}`, 'Плейлист NFS добавлен в радио!', 2.2)
    }
  }

  // Optional auto-load of user-placed MP3s in public/radio/playlist.json (if present)
  fetch('radio/playlist.json')
    .then((r) => (r.ok ? r.json() : null))
    .then((list) => {
      if (!Array.isArray(list)) return
      for (const item of list.reverse()) {
        if (item?.file) {
          playlist.unshift({
            id: 'local_' + item.file,
            kind: 'mp3',
            url: 'radio/' + encodeURIComponent(item.file),
            title: item.title || item.file.replace(/\.[^.]+$/, ''),
            artist: item.artist || 'NFS Soundtrack',
          })
        }
      }
      syncRadioUI()
    })
    .catch(() => {})

  Street.radio = {
    togglePlay() {
      if (playing) {
        playing = false
        stopPlayback()
        syncRadioUI()
      } else {
        startCurrent(true)
      }
    },
    next() {
      index = (index + 1) % playlist.length
      startCurrent(true)
    },
    prev() {
      index = (index - 1 + playlist.length) % playlist.length
      startCurrent(true)
    },
    playIndex(i) {
      if (i < 0 || i >= playlist.length) return
      index = i
      startCurrent(true)
    },
    setVolume(v) {
      volume = Math.max(0, Math.min(1, Number(v) || 0))
      if (masterGain) masterGain.gain.value = volume
      if (audioEl) audioEl.volume = volume
    },
    getVolume: () => volume,
    getCurrent: () => ({ ...(playlist[index] || {}), playing }),
    addLocalFiles,
    syncUI: syncRadioUI,
  }
})()
