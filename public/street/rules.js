// Realism (Damage ON/OFF), Belarusian Traffic Rules (ПДД — real traffic light phase, speed limit, fines),
// Car Optics State (left/right turn signals, hazards, reverse lights), and Sleek Help & Settings Modal!
;(() => {
  let saved = {}
  try {
    saved = JSON.parse(localStorage.byRealism1 || '{}')
  } catch {}

  Street.realism = {
    damage: saved.damage !== undefined ? !!saved.damage : true,
    pdd: saved.pdd !== undefined ? !!saved.pdd : false,
  }
  Street.pddLimit = 60
  Street.pddStats = { fines: 0, violations: 0, cleanStreak: 0 }
  Street.optics = { left: false, right: false, hazard: false }

  function saveRealism() {
    try {
      localStorage.byRealism1 = JSON.stringify(Street.realism)
    } catch {}
  }

  let lastFineAt = 0
  let pddAlertTimer = null

  function showPddAlert(title, detail, fineByn = 0) {
    const now = performance.now()
    if (now - lastFineAt < 3800) return
    lastFineAt = now
    if (fineByn > 0) {
      Street.pddStats.fines += fineByn
      Street.pddStats.violations++
      Street.pddStats.cleanStreak = 0
    }
    let el = document.getElementById('uPddAlert')
    if (!el) {
      el = document.createElement('div')
      el.id = 'uPddAlert'
      document.body.appendChild(el)
    }
    el.innerHTML = `<strong>🚨 ГАИ БЕЛАРУСИ · ${title}</strong><span>${detail}${fineByn ? ` · Штраф ${fineByn} BYN` : ''}</span>`
    el.classList.add('show')
    clearTimeout(pddAlertTimer)
    pddAlertTimer = setTimeout(() => el.classList.remove('show'), 3400)
    updatePddBadge()
  }

  function updatePddBadge() {
    let badge = document.getElementById('uPddBadge')
    if (!badge) {
      badge = document.createElement('div')
      badge.id = 'uPddBadge'
      document.getElementById('hud')?.appendChild(badge)
    }
    badge.hidden = !Street.realism.pdd
    if (!Street.realism.pdd) return
    const kmh = Math.round(Math.abs(window.__g?.P?.v || 0) * 3.6)
    const over = kmh > Street.pddLimit + 18
    badge.innerHTML = `
      <div class="pdd-sign ${over ? 'over' : ''}">${Street.pddLimit}</div>
      <div class="pdd-meta">
        <b>ПДД ВКЛ</b>
        <span>Штрафы: ${Street.pddStats.fines} BYN</span>
      </div>
    `
  }

  Street.onCollision = (impact) => {
    if (!Street.realism.pdd || impact < 4.5) return
    showPddAlert('ДТП / СТОЛКНОВЕНИЕ', 'Нарушение дистанции и безопасности', 120)
  }

  let checkAccum = 0
  let lastRedX = 1e9, lastRedZ = 1e9

  Street.updatePDD = (dt) => {
    const api = window.__g
    if (!api || api.S.mode !== 'play' || Street.onFoot?.active) return
    checkAccum += dt
    if (checkAccum < 0.25) return
    checkAccum = 0

    const p = api.P
    const kmh = Math.abs(p.v || 0) * 3.6
    // Detect road zone for realistic Belarus speed limits (60 city, 80 avenue/ring, 120 highway)
    const zone = api.C?.zone ? api.C.zone(p.x, p.z) : 2
    Street.pddLimit = zone === 2 ? 60 : zone === 1 ? 80 : 100
    updatePddBadge()

    if (!Street.realism.pdd) return

    // 1. Speed camera check (+20 km/h grace threshold matching Belarusian ПДД!)
    if (kmh > Street.pddLimit + 22) {
      const over = Math.round(kmh - Street.pddLimit)
      showPddAlert('ПРЕВЫШЕНИЕ СКОРОСТИ', `+${over} км/ч (лимит ${Street.pddLimit} км/ч)`, over > 40 ? 160 : 40)
    }

    // 2. Real Traffic Signal Red-Light Check using live engine signal phase (__g.T.phase)!
    if (kmh > 18 && api.T?.phase) {
      const phase = api.T.phase(p.x, p.z, p.a)
      if (phase === 2 && Math.hypot(p.x - lastRedX, p.z - lastRedZ) > 35) {
        // Check if actually passing close to an intersection stopline
        const stName = document.querySelector('#st b')?.textContent || ''
        if (stName && api.C?.roadDist?.(p.x, p.z) < 6) {
          lastRedX = p.x
          lastRedZ = p.z
          showPddAlert('ПРОЕЗД НА КРАСНЫЙ', 'Останавливайтесь на красный сигнал светофора!', 80)
        }
      }
    }
  }

  Street.setDamageMode = (on) => {
    Street.realism.damage = !!on
    saveRealism()
    if (!on) window.__g?.repair?.()
    window.__g?.toast?.(
      on ? 'Реализм: Повреждения ВКЛ' : 'Реализм: Повреждения ВЫКЛ',
      on ? 'Машина бьётся и мнётся при ударах' : 'Кузов и фары неуязвимы',
      1.8,
    )
    syncRulesModal()
  }

  Street.setPddMode = (on) => {
    Street.realism.pdd = !!on
    saveRealism()
    updatePddBadge()
    window.__g?.toast?.(
      on ? 'Режим ПДД ВКЛ' : 'Режим ПДД ВЫКЛ',
      on ? 'Соблюдайте светофоры и лимит скорости' : 'Свободная аркадная езда без штрафов',
      1.8,
    )
    syncRulesModal()
  }

  Street.toggleOptic = (which) => {
    const o = Street.optics
    if (which === 'left') {
      o.left = !o.left
      if (o.left) { o.right = false; o.hazard = false }
    } else if (which === 'right') {
      o.right = !o.right
      if (o.right) { o.left = false; o.hazard = false }
    } else if (which === 'hazard') {
      o.hazard = !o.hazard
      if (o.hazard) { o.left = false; o.right = false }
    }
    const label = o.hazard ? 'Аварийка ВКЛ' : o.left ? 'Левый поворотник' : o.right ? 'Правый поворотник' : 'Поворотники ВЫКЛ'
    window.__g?.toast?.('Оптика', label, 1.1)
  }

  // ===== SLEEK HELP, REALISM, ПДД & FULL CONTROLS MODAL =====
  function ensureModal() {
    let modal = document.getElementById('uHelpModal')
    if (modal) return modal
    modal = document.createElement('div')
    modal.id = 'uHelpModal'
    modal.innerHTML = `
      <div class="uh-card">
        <div class="uh-head">
          <h2>⚙ Настройки, Реализм, ПДД и Управление</h2>
          <button id="uHelpClose" class="u-back-btn">✕ Закрыть</button>
        </div>

        <div class="uh-toggles">
          <div class="uh-toggle-row">
            <div>
              <b>💥 Реализм (биение и повреждения машин)</b>
              <small>Вмятины кузова, разбитые фары, погнутые колёса и дым из-под капота при ДТП</small>
            </div>
            <button id="uTogDamage" class="uh-sw">ВКЛ</button>
          </div>
          <div class="uh-toggle-row">
            <div>
              <b>🚦 Режим ПДД (Светофоры, знаки и ГАИ)</b>
              <small>Контроль красного света, лимитов скорости (60/80/100) и штрафов за ДТП</small>
            </div>
            <button id="uTogPdd" class="uh-sw">ВЫКЛ</button>
          </div>
          <div class="uh-toggle-row">
            <div>
              <b>🛡 Патрули ДАІ в городе</b>
              <small>Спокойные машины ДАІ в обычном трафике Минска (без мигалок и сирен)</small>
            </div>
            <button id="uTogCop" class="uh-sw">ВКЛ</button>
          </div>
          <div class="uh-toggle-row">
            <div>
              <b>🚨 Режим погони ДАІ (NFS Most Wanted)</b>
              <small>Выкл — полиция просто спокойно ездит. Вкл — погони Heat ×1–×5 при &gt;145 км/ч или ДТП</small>
            </div>
            <button id="uTogPursuit" class="uh-sw">ВЫКЛ</button>
          </div>
        </div>

        <div class="uh-grid">
          <div class="uh-sec">
            <h3>🏎 Вождение и Физика NFS</h3>
            <div><kbd>W A S D</kbd> Газ, тормоз (быстрый!), руль</div>
            <div><kbd>Пробел</kbd> Ручник и управляемый дрифт</div>
            <div><kbd>Shift</kbd> Нитро (NOS) + языки пламени</div>
            <div><kbd>B</kbd> / <kbd>Ctrl</kbd> Speedbreaker (слоу-мо)</div>
            <div><kbd>X</kbd> Мгновенный ремонт авто</div>
            <div><kbd>Bksp</kbd> Вернуться на дорогу</div>
          </div>
          <div class="uh-sec">
            <h3>💡 Оптика, Капот, Двери, Салон</h3>
            <div><kbd>F</kbd> Дальний / ближний свет фар</div>
            <div><kbd>1</kbd> / <kbd>3</kbd> Поворотники (левый / правый)</div>
            <div><kbd>2</kbd> Аварийная сигнализация</div>
            <div><kbd>7</kbd> Открыть/закрыть <b>Капот (Двигатель!)</b></div>
            <div><kbd>8</kbd> Открыть/закрыть <b>Багажник (NOS + саб)</b></div>
            <div><kbd>9</kbd> Открыть/закрыть <b>Двери</b></div>
          </div>
          <div class="uh-sec">
            <h3>🚶 Персонаж и Камеры</h3>
            <div><kbd>U</kbd> Выйти из машины / сесть обратно</div>
            <div><kbd>W A S D</kbd> + <kbd>Shift</kbd> Ходить и бегать пешком</div>
            <div><kbd>Пробел</kbd> Прыжок (в пешем режиме)</div>
            <div><kbd>V</kbd> Вид из салона (реалистичный кокпит)</div>
            <div><kbd>C</kbd> Камера сверху · <b>Мышь</b> — обзор 360°</div>
          </div>
          <div class="uh-sec">
            <h3>🌦 Погода, Музыка и Город</h3>
            <div><kbd>T</kbd> Смена времени суток (7 режимов)</div>
            <div><kbd>R</kbd> Радио NFS + загрузка своих MP3</div>
            <div><kbd>L</kbd> Неон-Ночь Underground 2</div>
            <div><kbd>M</kbd> Интерактивная карта всей Беларуси</div>
            <div><kbd>G</kbd> Гараж (19 авто Blacklist) и тюнинг</div>
            <div><kbd>F1</kbd> Скрыть / показать интерфейс</div>
          </div>
        </div>
      </div>
    `
    document.body.appendChild(modal)
    modal.addEventListener('click', (e) => {
      if (e.target === modal || e.target.id === 'uHelpClose') modal.classList.remove('open')
    })
    modal.querySelector('#uTogDamage').onclick = () => Street.setDamageMode(!Street.realism.damage)
    modal.querySelector('#uTogPdd').onclick = () => Street.setPddMode(!Street.realism.pdd)
    modal.querySelector('#uTogCop').onclick = () => { Street.setPoliceEnabled?.(!Street.police?.enabled); syncRulesModal() }
    modal.querySelector('#uTogPursuit').onclick = () => { Street.setPursuitMode?.(!Street.police?.pursuitEnabled); syncRulesModal() }
    return modal
  }

  function syncRulesModal() {
    const td = document.getElementById('uTogDamage')
    const tp = document.getElementById('uTogPdd')
    const tc = document.getElementById('uTogCop')
    if (td) {
      td.textContent = Street.realism.damage ? 'ВКЛ' : 'ВЫКЛ'
      td.classList.toggle('on', Street.realism.damage)
    }
    if (tp) {
      tp.textContent = Street.realism.pdd ? 'ВКЛ' : 'ВЫКЛ'
      tp.classList.toggle('on', Street.realism.pdd)
    }
    if (tc) {
      const on = !!Street.police?.enabled
      tc.textContent = on ? 'ВКЛ' : 'ВЫКЛ'
      tc.classList.toggle('on', on)
    }
    const tp2 = document.getElementById('uTogPursuit')
    if (tp2) {
      const on = !!Street.police?.pursuitEnabled
      tp2.textContent = on ? 'ВКЛ' : 'ВЫКЛ'
      tp2.classList.toggle('on', on)
    }
    document.getElementById('uBtnHelp')?.classList.toggle('on', Street.realism.pdd)
  }

  Street.openHelpModal = () => {
    const m = ensureModal()
    m.classList.toggle('open')
    syncRulesModal()
  }

  // Global hotkeys for new interactive mechanics (non-conflicting!)
  addEventListener('keydown', (e) => {
    if (['INPUT', 'SELECT', 'TEXTAREA'].includes(e.target.tagName) || e.repeat) return
    const api = window.__g
    if (!api) return
    if (e.code === 'KeyP' || e.code === 'F2') {
      e.preventDefault()
      Street.openHelpModal()
      return
    }
    if (api.S?.mode !== 'play') return
    if (e.code === 'Digit7') Street.toggleCarPart?.('hood')
    else if (e.code === 'Digit8') Street.toggleCarPart?.('trunk')
    else if (e.code === 'Digit9') Street.toggleCarPart?.('doors')
    else if (e.code === 'Digit1' || e.code === 'KeyZ') Street.toggleOptic('left')
    else if (e.code === 'Digit2') Street.toggleOptic('hazard')
    else if (e.code === 'Digit3') Street.toggleOptic('right')
    else if (e.code === 'KeyU') Street.onFoot?.toggle()
  })
})()
