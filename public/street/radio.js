// Authentic NFS Most Wanted / Underground 1 & 2 Radio — Heavy Industrial / Metal / Rock Priority!
// Zero visible HUD/loading player widgets; seamless auto-playback powered by all 62 genuine tracks in audio/music/.
;(() => {
  const HEAVY_PRIORITY_IDS = [
    'm49', // Static-X — Skinnyman
    'm50', // Static-X — The Only
    'm41', // Rob Zombie — Two-Lane Blacktop
    'm33', // Ministry — No W - Live
    'm14', // Disturbed — Decadence
    'm06', // Bullet For My Valentine — Hand Of Blood
    'm04', // Avenged Sevenfold — Blinded in Chains
    'm34', // Mudvayne — Determined
    'm32', // Mastodon — Blood and Thunder
    'm29', // Killing Joke — The Death Resurrection Show
    'm59', // The Prodigy — You'll Be Under My Wheels
    'm09', // Celldweller, Styles Of Beyond — Shapeshifter
    'm44', // Skindred — Nobody
    'm52', // Styles Of Beyond — Nine Thou
    'm15', // Element Eighty — Broken Promises
    'm43', // Sin — Hard Ebm
  ]

  const buildPlaylist = () => {
    const src = Array.isArray(Street.musicTracks) ? Street.musicTracks : []
    const rank = new Map(HEAVY_PRIORITY_IDS.map((id, i) => [id, i]))
    const ordered = [...src].sort((a, b) => {
      const ra = rank.has(a.id) ? rank.get(a.id) : 999
      const rb = rank.has(b.id) ? rank.get(b.id) : 999
      return ra - rb
    })
    return ordered.map((t) => ({
      id: t.id,
      kind: 'audio',
      url: t.file,
      title: t.title,
      artist: t.artist || 'NFS Soundtrack',
    }))
  }

  let playlist = buildPlaylist()
  let index = 0
  let playing = false
  let shuffle = false
  let volume = 0.56
  let searchQuery = ''
  let audioEl = null

  function ensurePlaylist() {
    if (!playlist.length && Array.isArray(Street.musicTracks) && Street.musicTracks.length) {
      playlist = buildPlaylist()
    }
  }

  function ensureAudioEl() {
    if (!audioEl) {
      audioEl = new Audio()
      audioEl.preload = 'none'
      attachAudioEvents(audioEl)
    }
    return audioEl
  }

  function attachAudioEvents(el) {
    if (el._pbRadBound) return
    el._pbRadBound = true
    el.addEventListener('ended', () => Street.radio.next())
    el.addEventListener('play', () => { playing = true; syncRadioUI() })
    el.addEventListener('pause', () => { if (!el.ended) { playing = false; syncRadioUI() } })
    el.addEventListener('error', () => {
      if (playing && playlist.length > 1) {
        index = (index + 1) % playlist.length
        startCurrent(false)
      }
    })
  }

  function showTraxBanner() {
    // Visible corner head-unit player removed per user request; music plays seamlessly in background.
  }

  function startCurrent(showBanner = true) {
    ensurePlaylist()
    const tr = playlist[index]
    if (!tr) return
    const el = ensureAudioEl()
    playing = true
    if (el.getAttribute('data-tid') !== tr.id) {
      el.src = tr.url
      el.setAttribute('data-tid', tr.id)
    }
    el.volume = volume
    el.play().catch(() => {})
    if (showBanner) showTraxBanner(tr)
    syncRadioUI()
  }

  function pauseCurrent() {
    playing = false
    if (audioEl) audioEl.pause()
    syncRadioUI()
  }

  function syncRadioUI() {
    ensurePlaylist()
    const tr = playlist[index] || { title: 'Нет треков', artist: '' }
    const titleEl = document.getElementById('uRadTitle')
    const artEl = document.getElementById('uRadArtist')
    const btnPlay = document.getElementById('uRadPlay')
    const btnShuf = document.getElementById('uRadShuffle')
    const cntEl = document.getElementById('uRadCount')
    const listEl = document.getElementById('uRadList')

    if (titleEl) titleEl.textContent = tr.title
    if (artEl) artEl.textContent = `${tr.artist} · ${index + 1}/${playlist.length}`
    if (btnPlay) btnPlay.textContent = playing ? '⏸ Пауза' : '▶ Играть'
    if (btnShuf) btnShuf.classList.toggle('on', shuffle)
    if (cntEl) cntEl.textContent = `${playlist.length} треков (Metal · Industrial · NFS)`

    if (listEl) {
      const q = searchQuery.trim().toLowerCase()
      listEl.innerHTML = playlist
        .map((t, i) => ({ t, i }))
        .filter(({ t }) => !q || t.title.toLowerCase().includes(q) || t.artist.toLowerCase().includes(q))
        .map(
          ({ t, i }) => `
          <button class="ur-track ${i === index ? 'on' : ''}" data-ridx="${i}">
            <span>${i === index && playing ? '▶' : String(i + 1).padStart(2, '0')}</span>
            <div><b>${t.title}</b><small>${t.artist}</small></div>
          </button>`,
        )
        .join('') || '<div style="padding:10px;opacity:.6;font-size:12px">Трек не найден</div>'
    }
  }

  function addLocalFiles(files) {
    ensurePlaylist()
    let added = 0
    for (const file of files) {
      if (!/\.(mp3|wav|ogg|m4a|flac|aac)$/i.test(file.name)) continue
      const clean = file.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ')
      const parts = clean.split(' - ')
      const artist = parts.length > 1 ? parts[0].trim() : 'Мой трек'
      const title = parts.length > 1 ? parts.slice(1).join(' - ').trim() : clean
      playlist.unshift({
        id: 'mp3_' + Date.now() + '_' + added,
        kind: 'audio',
        url: URL.createObjectURL(file),
        title,
        artist,
      })
      added++
    }
    if (added > 0) {
      index = 0
      startCurrent(true)
      window.__g?.toast?.(`Добавлено треков: ${added}`, 'Плейлист обновлён', 2.0)
    }
  }

  Street.radio = {
    togglePlay() {
      ensurePlaylist()
      if (playing) pauseCurrent()
      else startCurrent(true)
    },
    next() {
      ensurePlaylist()
      if (!playlist.length) return
      if (shuffle && playlist.length > 1) {
        let nxt = index
        while (nxt === index) nxt = Math.floor(Math.random() * playlist.length)
        index = nxt
      } else {
        index = (index + 1) % playlist.length
      }
      startCurrent(true)
    },
    prev() {
      ensurePlaylist()
      if (!playlist.length) return
      index = (index - 1 + playlist.length) % playlist.length
      startCurrent(true)
    },
    toggleShuffle() {
      shuffle = !shuffle
      syncRadioUI()
      window.__g?.toast?.('Радио', shuffle ? 'Перемешивание ВКЛ' : 'По порядку', 1.2)
    },
    setSearch(q) {
      searchQuery = String(q || '')
      syncRadioUI()
    },
    playIndex(i) {
      ensurePlaylist()
      if (i < 0 || i >= playlist.length) return
      index = i
      startCurrent(true)
    },
    setVolume(v) {
      volume = Math.max(0, Math.min(1, Number(v) || 0))
      if (audioEl) audioEl.volume = volume
    },
    seek(frac) {
      if (!audioEl || !Number.isFinite(audioEl.duration) || audioEl.duration <= 0) return
      audioEl.currentTime = Math.max(0, Math.min(1, frac)) * audioEl.duration
    },
    getVolume: () => volume,
    getTracks: () => (ensurePlaylist(), playlist),
    getCurrent: () => (ensurePlaylist(), { ...(playlist[index] || {}), playing, index, total: playlist.length }),
    adoptAudio(el, trackId, isPlaying, vol) {
      ensurePlaylist()
      if (!el) return
      const found = playlist.findIndex((t) => t.id === trackId)
      if (found >= 0) index = found
      if (typeof vol === 'number' && !Number.isNaN(vol)) volume = Math.max(0, Math.min(1, vol))
      if (audioEl && audioEl !== el) {
        try { audioEl.pause() } catch {}
      }
      audioEl = el
      audioEl.setAttribute('data-tid', playlist[index]?.id || trackId || '')
      audioEl.loop = false
      audioEl.volume = volume
      attachAudioEvents(audioEl)
      playing = !!isPlaying && !el.paused
      syncRadioUI()
    },
    addLocalFiles,
    syncUI: syncRadioUI,
  }
})()
