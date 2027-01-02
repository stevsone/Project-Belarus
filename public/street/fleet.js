window.Street = Object.assign(window.Street || {}, (() => {
  const paints = [
    0xe8edf4, // Серебро Metallic
    0x00d4ff, // Неон Циан
    0xd61f2c, // Кармин
    0x1e56e8, // Кобальт BMW
    0xffa814, // Янтарь GT
    0x88f018, // Кислотный лайм
    0x7c2ae8, // Ультрафиолет
    0xf4f1de, // Белый перламутр
    0x2a2f3a, // Мокрый графит
    0xff2a7f, // Маджента U2
    0x0b0c10, // Обсидиан
    0x0c3d66, // Глубокий океан
    0x182552, // Индиго
    0x00a896, // Изумруд
    0xc87a1c, // Бронзовый закат
    0x7e838c, // Титан
    0xff5a00, // Оранжевый VeilSide
    0xffe014, // Жёлтый Gallardo
    0x0e7c44, // Racing Green
    0xf42a4e, // Неон Рубин
  ]

  const finishes = [
    { name: 'Глянец', roughness: 0.14, metalness: 0.34, clearcoat: 1.0, ccRough: 0.045, env: 1.95 },
    { name: 'Металлик', roughness: 0.11, metalness: 0.66, clearcoat: 1.0, ccRough: 0.035, env: 2.25 },
    { name: 'Матовый', roughness: 0.56, metalness: 0.22, clearcoat: 0.08, ccRough: 0.44, env: 0.78 },
    { name: 'Хром', roughness: 0.05, metalness: 0.96, clearcoat: 1.0, ccRough: 0.02, env: 2.75 },
    { name: 'Хамелеон', roughness: 0.10, metalness: 0.58, clearcoat: 1.0, ccRough: 0.03, env: 2.35, iridescence: 1.0 },
  ]

  const neons = [
    { name: 'Выкл.', hex: 0x000000, css: '#2a3040' },
    { name: 'Циан U2', hex: 0x00e8ff, css: '#00e8ff' },
    { name: 'Лайм NOS', hex: 0x9dff00, css: '#9dff00' },
    { name: 'Маджента', hex: 0xff1e8a, css: '#ff1e8a' },
    { name: 'Фиолет', hex: 0x8f2dff, css: '#8f2dff' },
    { name: 'Огонь', hex: 0xff6b00, css: '#ff6b00' },
    { name: 'Лёд', hex: 0xdff6ff, css: '#dff6ff' },
    { name: 'Красный', hex: 0xff1a2c, css: '#ff1a2c' },
    { name: 'Золото MW', hex: 0xffb81c, css: '#ffb81c' },
    { name: 'RGB Пульс', hex: 0x00e8ff, rainbow: true, css: 'conic-gradient(#00e8ff,#9dff00,#ffb81c,#ff1e8a,#8f2dff,#00e8ff)' },
  ]

  const lampColors = [
    { name: 'Ксенон 6000K', hex: 0xdcf0ff, beam: [0.88, 0.96, 1.0] },
    { name: 'Лёд 8000K', hex: 0x88d4ff, beam: [0.58, 0.84, 1.0] },
    { name: 'Галоген 4300K', hex: 0xfff0cc, beam: [1.0, 0.93, 0.78] },
    { name: 'Жёлтый GT', hex: 0xffd24a, beam: [1.0, 0.82, 0.30] },
    { name: 'Фиолет Demon', hex: 0xc464ff, beam: [0.78, 0.38, 1.0] },
  ]

  const calipers = [
    { name: 'Завод / Brembo', hex: null, css: 'linear-gradient(135deg,#d8241e,#f1af13)' },
    { name: 'Красный Brembo', hex: 0xd81f1a, css: '#d81f1a' },
    { name: 'Жёлтый AMG', hex: 0xf4b810, css: '#f4b810' },
    { name: 'Синий M-Sport', hex: 0x1668e8, css: '#1668e8' },
    { name: 'Лайм Acid', hex: 0x8cf018, css: '#8cf018' },
    { name: 'Оранжевый GT', hex: 0xff5e14, css: '#ff5e14' },
    { name: 'Чёрный Stealth', hex: 0x1c2028, css: '#252a34' },
  ]

  const rimColors = [null, 0x2c3038, 0xc48b35, 0xf8f6ec, 0xd8a832, 0xe8eef6]
  const tints = [0.34, 0.56, 0.78, 0.94]

  const cars = []
  function coupe(
    id,
    name,
    kind,
    engine,
    hp,
    drive,
    max,
    acc,
    grip,
    weight,
    color,
    L,
    W,
    H,
    wb,
    hood,
    roof,
    pillars,
    opts = {},
  ) {
    const x = L / 2,
      R = opts.radius || 0.342
    const body = {
      bodyLine: 1,
      rs: drive === 'FWD' ? 0.39 : id === 'cayman' || id === 'gallardo' ? 0.55 : 0.46,
      L,
      W,
      rh: H,
      R,
      ax: [wb / 2, -wb / 2],
      cl: 0.132,
      belt: opts.belt || 0.845,
      wedge: 0.016,
      tum: opts.tum || 0.68,
      nr: 0.49,
      rr: 0.37,
      nt: 0.175,
      rt: 0.125,
      crown: 0.04,
      hood: [
        [-x, hood[0]],
        [-x + 0.22, hood[1]],
        [-1.28, hood[2]],
        [0.78, hood[3]],
        [1.37, hood[4]],
        [x - 0.23, hood[5]],
        [x, hood[6]],
      ],
      roof,
      pil: pillars,
      seams: opts.seams || [0.81, -0.65],
      ...opts,
    }
    body.id = id
    const spec = {
      id,
      name,
      kind,
      sub: kind + ' · ' + drive,
      blacklist: opts.blacklist || 'BLACKLIST',
      driver: opts.driver || '',
      drive,
      hp,
      eng: engine,
      rwd: +(drive === 'RWD'),
      awd: +(drive === 'AWD'),
      off: drive === 'AWD' ? 0.39 : 0.12,
      clr: 0.14,
      colors: paints,
      color: paints[color],
      max,
      acc,
      grip,
      brake: opts.brake || 26.5,
      wb,
      mass: weight,
      wid: W / 2,
      len: [x, -x],
      h: H,
      cam: [6.4, 2.2, 0.92],
      eye: [-0.02, H - 0.295, -0.365],
      steer: 0.66,
      tw: id === 'se3p' ? 0.228 : 0.252,
      glb: 'models/blacklist/' + (id === 'eclipse95' ? 'eclipse' : id) + '.glb',
      wrap: true,
      body,
    }
    spec.stock = { hp, max, acc, grip, brake: spec.brake, steer: spec.steer }
    spec.defaults = {
      paint: color,
      finish: opts.finish ?? 0,
      rim: opts.rim ?? 0,
      caliper: opts.caliper ?? 0,
      tint: opts.tint ?? 1,
      wing: opts.wing ?? 2, // 2 = Заводской (MW / Форсаж)
      kit: opts.kit ?? 0,
      vinyl: opts.vinyl ?? 3, // 3 = Фирменный (MW / Форсаж)
      neon: opts.neon ?? 1,
      lamps: opts.lamps ?? 0,
      stance: opts.stance ?? 0,
      motor: 0,
      turbo: 0,
      tires: 0,
      brakes: 0,
      nitro: 2,
    }
    cars.push(spec)
  }

  // ===== ALL 15 NFS: MOST WANTED BLACKLIST BOSSES + HERO M3 GTR + UNDERGROUND LEGENDS + STREET COUPES =====
  coupe(
    'e46', 'BMW M3 GTR', '4.0 V8 P60B40', 'p60', 450, 'RWD', 328, 8.65, 14.8, 1.35, 0,
    4.55, 1.87, 1.30, 2.731,
    [0.87, 0.926, 0.949, 0.894, 0.843, 0.773, 0.724],
    [[-1.715, 0.93], [-0.946, 1.306], [0.067, 1.315], [0.91, 0.891]],
    [[-0.445, -0.371], [-1.72, -1.34], [0.78, 1]],
    {
      badge: 'BMW', edition: 'M3 GTR', gen: 'E46 · Blacklist Hero',
      blacklist: 'HERO #0', driver: 'Легенда Rockport', neon: 1, brake: 28.5,
      radius: 0.332, ax: [1.46, -1.271], seams: [0.81, -0.59], belt: 0.87, tum: 0.705,
      track: [0.803, 0.809], lights: 0.15, bulge: 0.051, tail: 0.135, front: 0.19, roofWidth: 0.627,
      rs: 0.49, bite: 1.08, slide: 1.02, curve: [0.94, 1.03, 1.14, 1.08], ratios: [0.20, 0.34, 0.50, 0.67, 0.84, 1.03],
    },
  )

  coupe(
    'mustang', 'Ford Mustang GT', '4.6 V8 Supercharged', 'v8muscle', 415, 'RWD', 302, 8.05, 13.4, 1.54, 10,
    4.76, 1.92, 1.38, 2.72,
    [0.88, 0.94, 0.96, 0.90, 0.84, 0.76, 0.70],
    [[-1.78, 0.94], [-0.88, 1.34], [0.06, 1.35], [0.96, 0.89]],
    [[-0.44, -0.38], [-1.75, -1.34], [0.78, 1.02]],
    {
      badge: 'Ford', edition: 'Mustang GT', gen: 'S197 · Razor',
      blacklist: '#1 RAZOR', driver: 'Кларенс «Рейзор» Каллахан', neon: 5, brake: 26.0,
      radius: 0.345, ax: [1.42, -1.30], belt: 0.89, track: [0.81, 0.82],
      lights: 0.14, bulge: 0.08, tail: 0.15, front: 0.21, roofWidth: 0.61,
      rs: 0.46, bite: 0.98, slide: 1.18, curve: [1.10, 1.14, 1.06, 0.95], ratios: [0.22, 0.38, 0.56, 0.76, 1.03],
    },
  )

  coupe(
    'slr', 'Mercedes-Benz SLR McLaren', '5.4 V8 Supercharged', 'slrV8', 626, 'RWD', 342, 9.35, 15.1, 1.62, 10,
    4.65, 1.91, 1.26, 2.70,
    [0.82, 0.89, 0.91, 0.84, 0.75, 0.62, 0.50],
    [[-1.80, 0.87], [-0.84, 1.22], [-0.10, 1.23], [0.88, 0.80]],
    [[-0.56, -0.45], [-1.84, -1.34], [0.72, 1.04]],
    {
      badge: 'Mercedes-Benz', edition: 'SLR McLaren', gen: 'C199 · Bull',
      blacklist: '#2 BULL', driver: 'Тору «Булл» Сато', neon: 6, vinyl: 0, brake: 30.0, doors: 'butterfly',
      radius: 0.345, ax: [1.42, -1.28], belt: 0.84, track: [0.82, 0.84],
      lights: 0.13, bulge: 0.11, tail: 0.18, front: 0.34, roofWidth: 0.56,
      rs: 0.48, bite: 1.08, slide: 1.06, curve: [1.12, 1.18, 1.14, 1.04], ratios: [0.22, 0.37, 0.55, 0.77, 1.04],
    },
  )

  coupe(
    'db9', 'Aston Martin DB9', '6.0 V12', 'v12aston', 470, 'RWD', 316, 8.42, 14.5, 1.64, 4,
    4.71, 1.88, 1.28, 2.74,
    [0.83, 0.90, 0.92, 0.86, 0.77, 0.64, 0.54],
    [[-1.82, 0.88], [-0.86, 1.24], [-0.04, 1.25], [0.92, 0.82]],
    [[-0.52, -0.44], [-1.82, -1.34], [0.75, 1.04]],
    {
      badge: 'Aston Martin', edition: 'DB9', gen: 'VH · Ronnie',
      blacklist: '#3 RONNIE', driver: 'Рональд «Ронни» МакКри', neon: 4, vinyl: 1, brake: 28.0,
      radius: 0.344, ax: [1.40, -1.34], belt: 0.85, track: [0.81, 0.82],
      lights: 0.13, bulge: 0.08, tail: 0.19, front: 0.32, roofWidth: 0.57,
      rs: 0.49, bite: 1.06, slide: 1.08, curve: [1.04, 1.10, 1.15, 1.08], ratios: [0.21, 0.36, 0.52, 0.69, 0.86, 1.04],
    },
  )

  coupe(
    'viper', 'Dodge Viper SRT-10', '8.3 V10', 'v10', 510, 'RWD', 332, 8.92, 14.3, 1.52, 5,
    4.46, 1.96, 1.22, 2.51,
    [0.80, 0.88, 0.91, 0.83, 0.74, 0.61, 0.50],
    [[-1.82, 0.86], [-0.82, 1.19], [-0.14, 1.20], [0.86, 0.80]],
    [[-0.58, -0.46], [-1.85, -1.35], [0.72, 1.04]],
    {
      badge: 'Dodge', edition: 'Viper SRT-10', gen: 'ZB I · JV',
      blacklist: '#4 JV', driver: 'Джо «JV» Вега', neon: 2,
      radius: 0.348, ax: [1.32, -1.19], belt: 0.83, track: [0.83, 0.85],
      lights: 0.12, bulge: 0.12, tail: 0.21, front: 0.34, roofWidth: 0.55,
      rs: 0.48, bite: 1.04, slide: 1.22, curve: [1.14, 1.16, 1.08, 0.98], ratios: [0.21, 0.35, 0.51, 0.68, 0.86, 1.04],
    },
  )

  coupe(
    'corvette', 'Chevrolet Corvette C6', '6.0 V8 LS2', 'v8ls', 430, 'RWD', 318, 8.45, 14.4, 1.44, 10,
    4.44, 1.89, 1.24, 2.685,
    [0.81, 0.89, 0.91, 0.83, 0.73, 0.60, 0.49],
    [[-1.85, 0.87], [-0.84, 1.21], [-0.08, 1.22], [0.92, 0.81]],
    [[-0.54, -0.44], [-1.86, -1.36], [0.74, 1.05]],
    {
      badge: 'Chevrolet', edition: 'Corvette C6', gen: 'C6 · Webster',
      blacklist: '#5 WEBSTER', driver: 'Уэс «Уэбстер» Аллен', neon: 2,
      radius: 0.344, ax: [1.38, -1.305], belt: 0.84, track: [0.82, 0.83],
      lights: 0.12, bulge: 0.11, tail: 0.20, front: 0.35, roofWidth: 0.56,
      rs: 0.50, bite: 1.07, slide: 1.09, curve: [1.08, 1.12, 1.09, 1.00], ratios: [0.22, 0.37, 0.53, 0.70, 0.87, 1.04],
    },
  )

  coupe(
    'gallardo', 'Lamborghini Gallardo', '5.0 V10 AWD', 'v10lambo', 520, 'AWD', 336, 9.15, 15.2, 1.43, 8,
    4.30, 1.90, 1.16, 2.56,
    [0.78, 0.85, 0.88, 0.79, 0.66, 0.52, 0.42],
    [[-1.82, 0.82], [-0.74, 1.14], [0.18, 1.15], [1.05, 0.74]],
    [[-0.45, -0.39], [-1.82, -1.28], [0.72, 1.01]],
    {
      badge: 'Lamborghini', edition: 'Gallardo', gen: 'L140 · Ming',
      blacklist: '#6 MING', driver: 'Гектор «Минг» Доминго', neon: 5, brake: 29.5, doors: 'scissor',
      radius: 0.342, ax: [1.30, -1.26], belt: 0.79, track: [0.83, 0.84],
      lights: 0.11, bulge: 0.10, tail: 0.18, front: 0.39, roofWidth: 0.54,
      rs: 0.58, bite: 1.15, slide: 0.85, curve: [0.98, 1.06, 1.16, 1.14], ratios: [0.20, 0.34, 0.49, 0.66, 0.84, 1.03],
    },
  )

  coupe(
    'c209', 'Mercedes-Benz CLK 500', '5.4 V8 AMG', 'amg', 367, 'RWD', 284, 7.38, 13.1, 1.66, 8,
    4.64, 1.80, 1.41, 2.715,
    [0.873, 0.95, 0.964, 0.916, 0.859, 0.757, 0.68],
    [[-1.868, 0.94], [-0.91, 1.347], [0.004, 1.37], [1.01, 0.881]],
    [[-0.443, -0.422], [-1.93, -1.373], [0.82, 1.07]],
    {
      badge: 'Mercedes-Benz', edition: 'CLK 500', gen: 'C209 · Kaze',
      blacklist: '#7 KAZE', driver: 'Кира «Казе» Наказато', neon: 3,
      radius: 0.334, ax: [1.469, -1.246], seams: [0.836, -0.715], belt: 0.90, track: [0.76, 0.77],
      lights: 0.139, bulge: 0.039, tail: 0.189, front: 0.258, roofWidth: 0.603,
      rs: 0.477, bite: 0.96, slide: 0.92, curve: [1.09, 1.12, 1.04, 0.93], ratios: [0.245, 0.424, 0.624, 0.817, 1.039],
    },
  )

  coupe(
    'jewels', 'Ford Mustang GT · Jewels', '4.6 V8 Muscle', 'v8muscle', 405, 'RWD', 296, 7.92, 13.6, 1.52, 2,
    4.76, 1.92, 1.38, 2.72,
    [0.88, 0.94, 0.96, 0.90, 0.84, 0.76, 0.70],
    [[-1.78, 0.94], [-0.88, 1.34], [0.06, 1.35], [0.96, 0.89]],
    [[-0.44, -0.38], [-1.75, -1.34], [0.78, 1.02]],
    {
      badge: 'Ford', edition: 'Mustang GT Jewels', gen: 'S197 · Jewels',
      blacklist: '#8 JEWELS', driver: 'Джейд «Джуэлс» Барретт', neon: 3, brake: 26.5,
      radius: 0.345, ax: [1.42, -1.30], belt: 0.89, track: [0.81, 0.82],
      lights: 0.14, bulge: 0.08, tail: 0.15, front: 0.21, roofWidth: 0.61,
      rs: 0.46, bite: 1.01, slide: 1.15, curve: [1.08, 1.13, 1.08, 0.97], ratios: [0.22, 0.38, 0.56, 0.76, 1.03],
    },
  )

  coupe(
    'p997', 'Porsche 911 Carrera S', '3.8 Flat-6', 'boxer', 385, 'RWD', 306, 8.22, 14.6, 1.41, 4,
    4.43, 1.82, 1.31, 2.35,
    [0.774, 0.838, 0.87, 0.802, 0.696, 0.566, 0.47],
    [[-2.057, 0.822], [-0.744, 1.236], [0.093, 1.268], [0.973, 0.774]],
    [[-0.47, -0.414], [-2, -1.37], [0.76, 1]],
    {
      badge: 'Porsche', edition: '911 Carrera S', gen: '997 · Bonus',
      blacklist: 'BONUS GT', driver: 'Спорт-купе Штутгарта', neon: 5, brake: 29.0,
      radius: 0.341, ax: [1.219, -1.131], seams: [0.744, -0.749], belt: 0.808, tum: 0.635,
      track: [0.759, 0.781], lights: 0.1, bulge: 0.175, tail: 0.24, front: 0.354, roofWidth: 0.544,
      rs: 0.62, bite: 1.12, slide: 0.86, curve: [1.01, 1.05, 1.09, 1.04], ratios: [0.218, 0.375, 0.541, 0.706, 0.849, 1.019],
    },
  )

  coupe(
    'evo', 'Mitsubishi Lancer Evo VIII', '2.0 Turbo 4G63', 'fourG', 310, 'AWD', 278, 7.95, 14.6, 1.40, 12,
    4.49, 1.82, 1.42, 2.625,
    [0.876, 0.933, 0.947, 0.917, 0.834, 0.756, 0.72],
    [[-1.727, 0.94], [-0.947, 1.373], [0.102, 1.38], [0.991, 0.899]],
    [[-0.21, -0.19], [-1.694, -1.321], [0.76, 1.01]],
    {
      badge: 'Mitsubishi', edition: 'Lancer Evo VIII', gen: 'CT9A · Earl',
      blacklist: '#9 EARL', driver: 'Юджин «Эрл» Джеймс', neon: 1,
      radius: 0.336, ax: [1.263, -1.362], seams: [0.804, -0.201, -1.035], belt: 0.928, track: [0.782, 0.781],
      lights: 0.141, bulge: 0.037, tail: 0.171, front: 0.19, roofWidth: 0.655,
      bite: 1.12, slide: 0.82, curve: [0.88, 1.08, 1.21, 1.11], ratios: [0.24, 0.40, 0.57, 0.80, 1.04],
    },
  )

  coupe(
    'cayman', 'Porsche Cayman S', '3.4 Flat-6', 'boxerS', 315, 'RWD', 286, 7.76, 14.5, 1.34, 10,
    4.38, 1.85, 1.29, 2.415,
    [0.769, 0.838, 0.897, 0.808, 0.704, 0.578, 0.483],
    [[-1.805, 0.88], [-0.663, 1.241], [0.07, 1.244], [1.001, 0.783]],
    [[-0.5, -0.443], [-1.794, -1.206], [0.78, 1.04]],
    {
      badge: 'Porsche', edition: 'Cayman S', gen: '987 · Baron',
      blacklist: '#10 BARON', driver: 'Карл «Барон» Смит', neon: 5,
      radius: 0.344, ax: [1.24, -1.175], seams: [0.795, -0.524], belt: 0.807, track: [0.786, 0.788],
      lights: 0.121, bulge: 0.154, tail: 0.302, front: 0.341, roofWidth: 0.547,
      bite: 1.13, slide: 0.86, curve: [0.98, 1.05, 1.11, 1.07], ratios: [0.242, 0.408, 0.555, 0.724, 0.857, 1.031],
    },
  )

  coupe(
    'eclipse', 'Mitsubishi Eclipse GT', '3.8 V6 MIVEC', 'mivec', 275, 'FWD', 262, 6.72, 13.0, 1.54, 10,
    4.56, 1.86, 1.33, 2.575,
    [0.817, 0.925, 0.978, 0.891, 0.784, 0.687, 0.589],
    [[-1.994, 0.905], [-0.642, 1.292], [0.002, 1.288], [1.128, 0.831]],
    [[-0.47, -0.39], [-1.89, -1.35], [0.88, 1.14]],
    {
      badge: 'Mitsubishi', edition: 'Eclipse GT', gen: '4G · Big Lou',
      blacklist: '#11 BIG LOU', driver: 'Лу «Биг Лу» Пак', neon: 5,
      radius: 0.348, ax: [1.272, -1.303], seams: [0.845, -0.728], belt: 0.915, track: [0.803, 0.795],
      lights: 0.15, bulge: 0.088, tail: 0.338, front: 0.379, roofWidth: 0.602,
      bite: 0.98, slide: 0.94, curve: [0.96, 1.09, 1.12, 1.04], ratios: [0.251, 0.413, 0.59, 0.78, 0.901, 1.055],
    },
  )

  coupe(
    'se3p', 'Mazda RX-8', '1.3 RENESIS Rotary', 'rotor', 260, 'RWD', 258, 6.54, 13.8, 1.31, 15,
    4.44, 1.79, 1.34, 2.70,
    [0.842, 0.953, 0.964, 0.884, 0.795, 0.67, 0.59],
    [[-1.839, 0.96], [-0.827, 1.275], [0.14, 1.307], [1.038, 0.847]],
    [[-0.447, -0.379], [-1.9, -1.25], [0.8, 1.1]],
    {
      badge: 'Mazda', edition: 'RX-8', gen: 'SE3P · Izzy',
      blacklist: '#12 IZZY', driver: 'Изабель «Иззи» Диас', neon: 3,
      radius: 0.33, ax: [1.359, -1.341], seams: [0.785, -0.372, -0.94], belt: 0.883, track: [0.753, 0.764],
      lights: 0.145, bulge: 0.107, tail: 0.181, front: 0.304, roofWidth: 0.572,
      rs: 0.505, bite: 1.18, slide: 0.96, curve: [0.88, 0.98, 1.14, 1.20], ratios: [0.244, 0.407, 0.566, 0.739, 0.885, 1.023],
    },
  )

  coupe(
    'a80', 'Toyota Supra RZ', '3.0 I6 2JZ-GTE Twin Turbo', 'jz', 340, 'RWD', 298, 7.82, 13.7, 1.48, 12,
    4.52, 1.84, 1.26, 2.55,
    [0.844, 0.934, 0.957, 0.879, 0.789, 0.641, 0.539],
    [[-1.956, 0.917], [-0.904, 1.212], [-0.106, 1.239], [0.985, 0.841]],
    [[-0.615, -0.49], [-1.98, -1.39], [0.78, 1.09]],
    {
      badge: 'Toyota', edition: 'Supra RZ', gen: 'A80 · Vic',
      blacklist: '#13 VIC', driver: 'Виктор «Вик» Васкес', neon: 5,
      radius: 0.332, ax: [1.319, -1.231], seams: [0.795, -0.742], belt: 0.87, track: [0.771, 0.782],
      lights: 0.152, bulge: 0.07, tail: 0.219, front: 0.383, roofWidth: 0.577,
      rs: 0.47, bite: 1.02, slide: 1.16, curve: [0.85, 1.01, 1.24, 1.17], ratios: [0.23, 0.367, 0.504, 0.67, 0.846, 1.026],
    },
  )

  coupe(
    'is300', 'Lexus IS 300', '3.0 I6 2JZ-GE', 'is6', 235, 'RWD', 248, 6.25, 13.1, 1.47, 4,
    4.48, 1.76, 1.42, 2.67,
    [0.87, 0.94, 0.95, 0.90, 0.83, 0.74, 0.67],
    [[-1.76, 0.94], [-0.92, 1.38], [0.06, 1.39], [0.98, 0.88]],
    [[-0.35, -0.30], [-1.72, -1.34], [0.78, 1.02]],
    {
      badge: 'Lexus', edition: 'IS 300', gen: 'XE10 · Taz',
      blacklist: '#14 TAZ', driver: 'Винс «Таз» Килик', neon: 5,
      radius: 0.33, ax: [1.36, -1.31], belt: 0.91, track: [0.76, 0.76],
      lights: 0.14, bulge: 0.04, tail: 0.17, front: 0.24, roofWidth: 0.62,
      rs: 0.47, bite: 1.02, slide: 1.08, curve: [0.95, 1.06, 1.12, 1.02], ratios: [0.24, 0.41, 0.58, 0.78, 1.04],
    },
  )

  coupe(
    'gti', 'Volkswagen Golf GTI', '2.0 Turbo FSI', 'fsi', 220, 'FWD', 246, 6.18, 12.9, 1.33, 11,
    4.22, 1.79, 1.47, 2.578,
    [0.912, 0.956, 0.953, 0.919, 0.827, 0.761, 0.702],
    [[-2.067, 0.945], [-1.661, 1.427], [-0.016, 1.429], [1.127, 0.864]],
    [[-0.42, -0.33], [-1.987, -1.69], [0.92, 1.15]],
    {
      badge: 'Volkswagen', edition: 'Golf GTI', gen: 'Mk V · Sonny',
      blacklist: '#15 SONNY', driver: 'Хо «Сонни» Сон', neon: 1,
      radius: 0.328, ax: [1.255, -1.323], seams: [0.81, -0.462], belt: 0.93, track: [0.774, 0.77],
      lights: 0.148, bulge: 0.054, tail: 0.115, front: 0.262, roofWidth: 0.656,
      bite: 1.06, slide: 0.83, curve: [0.92, 1.14, 1.10, 0.98], ratios: [0.246, 0.402, 0.58, 0.756, 0.902, 1.08],
    },
  )

  coupe(
    'r34', 'Nissan Skyline GT-R R34', '2.6 I6 RB26DETT Twin Turbo', 'rb26', 380, 'AWD', 312, 8.48, 14.9, 1.54, 4,
    4.60, 1.84, 1.35, 2.665,
    [0.86, 0.93, 0.95, 0.89, 0.82, 0.72, 0.65],
    [[-1.80, 0.93], [-0.90, 1.32], [0.06, 1.33], [0.96, 0.88]],
    [[-0.44, -0.38], [-1.78, -1.34], [0.78, 1.02]],
    {
      badge: 'Nissan', edition: 'Skyline GT-R R34', gen: 'BNR34 · Eddie',
      blacklist: 'NFSU1 EDDIE', driver: 'Эдди · Olympic City', neon: 5,
      radius: 0.338, ax: [1.38, -1.285], belt: 0.88, track: [0.79, 0.80],
      lights: 0.14, bulge: 0.06, tail: 0.16, front: 0.24, roofWidth: 0.61,
      rs: 0.49, bite: 1.15, slide: 0.90, curve: [0.88, 1.04, 1.22, 1.16], ratios: [0.21, 0.35, 0.51, 0.68, 0.86, 1.04],
    },
  )

  coupe(
    'z350', 'Nissan 350Z', '3.5 V6 VQ35DE', 'vq35', 315, 'RWD', 284, 7.55, 14.1, 1.44, 5,
    4.32, 1.82, 1.28, 2.65,
    [0.82, 0.91, 0.94, 0.86, 0.76, 0.63, 0.53],
    [[-1.85, 0.89], [-0.78, 1.25], [0.06, 1.26], [0.98, 0.82]],
    [[-0.50, -0.42], [-1.84, -1.32], [0.76, 1.04]],
    {
      badge: 'Nissan', edition: '350Z', gen: 'Z33 · Rachel',
      blacklist: 'NFSU2 RACHEL', driver: 'Рэйчел Теллер · Bayview', neon: 2,
      radius: 0.338, ax: [1.35, -1.30], belt: 0.86, track: [0.79, 0.80],
      lights: 0.13, bulge: 0.09, tail: 0.24, front: 0.34, roofWidth: 0.56,
      rs: 0.49, bite: 1.09, slide: 1.08, curve: [0.96, 1.08, 1.14, 1.06], ratios: [0.23, 0.38, 0.54, 0.71, 0.87, 1.04],
    },
  )

  // ===== FAST & FURIOUS LEGENDARY HERO CARS (4 REAL 3D GLB MODELS) =====
  coupe(
    'charger70', 'Dodge Charger R/T 1970', '7.0 HEMI V8 Supercharged', 'v8charger', 900, 'RWD', 324, 9.25, 13.5, 1.68, 10,
    5.26, 1.95, 1.35, 2.97,
    [0.88, 0.94, 0.96, 0.90, 0.84, 0.78, 0.72],
    [[-1.92, 0.94], [-0.90, 1.32], [0.10, 1.33], [1.06, 0.88]],
    [[-0.44, -0.38], [-1.85, -1.42], [0.80, 1.04]],
    {
      badge: 'Dodge', edition: 'Charger R/T 1970', gen: 'B-Body · Форсаж',
      blacklist: 'ФОРСАЖ · DOM', driver: 'Доминик Торетто · 1970 R/T', neon: 0, vinyl: 3, brake: 26.5,
      radius: 0.355, ax: [1.52, -1.45], belt: 0.90, track: [0.82, 0.84],
      lights: 0.14, bulge: 0.14, tail: 0.16, front: 0.22, roofWidth: 0.62,
      rs: 0.45, bite: 0.98, slide: 1.24, curve: [1.18, 1.16, 1.08, 0.98], ratios: [0.22, 0.38, 0.56, 0.77, 1.03],
    },
  )

  coupe(
    'rx7veil', 'Mazda RX-7 VeilSide Fortune', '1.3 13B-REW Twin Turbo', 'rx7fd', 420, 'RWD', 312, 8.55, 14.9, 1.26, 4,
    4.42, 1.92, 1.23, 2.43,
    [0.80, 0.88, 0.91, 0.83, 0.73, 0.60, 0.50],
    [[-1.80, 0.86], [-0.82, 1.20], [0.02, 1.21], [0.96, 0.80]],
    [[-0.50, -0.42], [-1.80, -1.32], [0.74, 1.04]],
    {
      badge: 'Mazda', edition: 'RX-7 VeilSide', gen: 'FD3S · Токийский дрифт',
      blacklist: 'ФОРСАЖ · HAN', driver: 'Хан Лю · Tokyo Drift', neon: 5, vinyl: 3, brake: 28.5,
      radius: 0.335, ax: [1.26, -1.17], belt: 0.84, track: [0.82, 0.84],
      lights: 0.12, bulge: 0.08, tail: 0.18, front: 0.32, roofWidth: 0.56,
      rs: 0.50, bite: 1.14, slide: 1.22, curve: [0.90, 1.02, 1.18, 1.22], ratios: [0.21, 0.36, 0.52, 0.69, 0.86, 1.04],
    },
  )

  coupe(
    'challenger', 'Dodge Challenger SRT', '6.4 HEMI V8 SRT-8', 'v8hemi', 525, 'RWD', 310, 8.48, 13.9, 1.78, 10,
    5.02, 1.94, 1.44, 2.95,
    [0.92, 0.97, 0.98, 0.93, 0.86, 0.79, 0.73],
    [[-1.88, 0.98], [-0.88, 1.40], [0.12, 1.41], [1.04, 0.92]],
    [[-0.44, -0.38], [-1.82, -1.40], [0.80, 1.04]],
    {
      badge: 'Dodge', edition: 'Challenger SRT', gen: 'LC · Форсаж 5/6',
      blacklist: 'ФОРСАЖ · F5', driver: 'Доминик Торетто · SRT-8', neon: 0, vinyl: 3, brake: 27.5,
      radius: 0.355, ax: [1.50, -1.45], belt: 0.93, track: [0.83, 0.84],
      lights: 0.14, bulge: 0.09, tail: 0.16, front: 0.22, roofWidth: 0.62,
      rs: 0.46, bite: 1.02, slide: 1.18, curve: [1.12, 1.15, 1.09, 0.98], ratios: [0.21, 0.36, 0.52, 0.69, 0.86, 1.04],
    },
  )

  coupe(
    'gtr35', 'Nissan GT-R R35 Nismo', '3.8 V6 VR38DETT Twin Turbo', 'vr38', 600, 'AWD', 338, 9.40, 15.6, 1.72, 3,
    4.71, 1.90, 1.37, 2.78,
    [0.88, 0.95, 0.97, 0.91, 0.83, 0.72, 0.64],
    [[-1.82, 0.94], [-0.88, 1.34], [0.06, 1.35], [0.98, 0.88]],
    [[-0.46, -0.40], [-1.80, -1.34], [0.78, 1.04]],
    {
      badge: 'Nissan', edition: 'GT-R R35 Nismo', gen: 'R35 · Форсаж 6/7',
      blacklist: 'ФОРСАЖ · BRIAN', driver: "Брайан О'Коннор · GT-R", neon: 1, vinyl: 3, brake: 30.2,
      radius: 0.348, ax: [1.44, -1.34], belt: 0.90, track: [0.81, 0.82],
      lights: 0.14, bulge: 0.07, tail: 0.18, front: 0.26, roofWidth: 0.60,
      rs: 0.51, bite: 1.18, slide: 0.86, curve: [0.96, 1.10, 1.22, 1.16], ratios: [0.20, 0.34, 0.49, 0.66, 0.84, 1.03],
    },
  )

  coupe(
    'r34ff', 'Nissan Skyline GT-R R34 2F2F', '2.6 I6 RB26DETT Twin Turbo', 'rb26', 460, 'AWD', 324, 9.05, 15.3, 1.54, 0,
    4.60, 1.88, 1.34, 2.665,
    [0.86, 0.92, 0.95, 0.89, 0.82, 0.73, 0.66],
    [[-1.78, 0.92], [-0.88, 1.32], [0.08, 1.33], [0.94, 0.88]],
    [[-0.46, -0.40], [-1.76, -1.32], [0.78, 1.02]],
    {
      badge: 'Nissan', edition: 'Skyline R34 2F2F', gen: 'BNR34 · Двойной форсаж',
      blacklist: 'ФОРСАЖ · BRIAN', driver: "Брайан О'Коннор · 2F2F R34", neon: 1, vinyl: 3, brake: 29.5,
      radius: 0.336, ax: [1.38, -1.285], belt: 0.88, track: [0.80, 0.81],
      lights: 0.14, bulge: 0.06, tail: 0.17, front: 0.25, roofWidth: 0.58,
      rs: 0.50, bite: 1.16, slide: 0.94, curve: [0.94, 1.08, 1.22, 1.18], ratios: [0.20, 0.34, 0.50, 0.67, 0.84, 1.03],
    },
  )

  coupe(
    'eclipse95', 'Mitsubishi Eclipse GSX F&F', '2.0 4G63T Turbo NOS', 'fourG', 385, 'AWD', 302, 8.70, 14.8, 1.38, 5,
    4.46, 1.84, 1.28, 2.51,
    [0.82, 0.89, 0.91, 0.84, 0.76, 0.65, 0.56],
    [[-1.72, 0.87], [-0.80, 1.24], [0.06, 1.26], [0.94, 0.83]],
    [[-0.48, -0.42], [-1.72, -1.30], [0.74, 1.02]],
    {
      badge: 'Mitsubishi', edition: 'Eclipse F&F', gen: '2G · Форсаж 1',
      blacklist: 'ФОРСАЖ · BRIAN', driver: "Брайан О'Коннор · F&F 1", neon: 2, vinyl: 3, brake: 28.0,
      radius: 0.330, ax: [1.30, -1.21], belt: 0.84, track: [0.79, 0.80],
      lights: 0.13, bulge: 0.06, tail: 0.16, front: 0.24, roofWidth: 0.56,
      rs: 0.48, bite: 1.12, slide: 0.96, curve: [0.92, 1.08, 1.20, 1.14], ratios: [0.21, 0.36, 0.52, 0.69, 0.86, 1.03],
    },
  )

  const levels = {
    paint: paints.length - 1,
    finish: finishes.length - 1,
    rim: rimColors.length - 1,
    caliper: calipers.length - 1,
    tint: tints.length - 1,
    wing: 5,
    kit: 2,
    vinyl: 6,
    neon: neons.length - 1,
    lamps: lampColors.length - 1,
    stance: 2,
    motor: 3,
    turbo: 3,
    tires: 3,
    brakes: 3,
    nitro: 3,
  }

  let prefs = {}
  try {
    prefs = JSON.parse(localStorage.byRoad6) || {}
  } catch {}

  function tune(c) {
    const o = c.setup,
      s = c.stock,
      k = o.motor * 0.075 + o.turbo * 0.095
    const mw = globalThis.__mwTune || {}
    c.acc = s.acc * (1 + k * 0.85)
    c.hp = Math.round(s.hp * (1 + k))
    c.max = Math.round(s.max * (1 + k * 0.28))
    c.grip = s.grip + o.tires * 1.05 + o.wing * 0.18 + (o.stance || 0) * 0.25 + (mw.handling || 0) * 0.14
    c.steer = s.steer + o.tires * 0.02 + (mw.steering || 0) * 0.012
    c.brake = s.brake + o.brakes * 2.5 + (mw.brakes || 0) * 0.75
    c.color = paints[o.paint]
  }

  for (const c of cars) {
    c.setup = { ...c.defaults }
    for (const [key, max] of Object.entries(levels)) {
      const v = prefs[c.id]?.[key]
      if (Number.isInteger(v) && v >= 0 && v <= max) c.setup[key] = v
    }
    tune(c)
  }

  function save(c) {
    prefs.active = c.id
    prefs[c.id] = c.setup
    try {
      localStorage.byRoad6 = JSON.stringify(prefs)
    } catch {}
  }

  const first = Math.max(
    0,
    cars.findIndex((c) => c.id === (prefs.active || 'e46')),
  )

  function wheel(g, r, width, style, Z, id) {
    const rim = { c: [0xcad0d8, 0x3b3e46, 0xb87e34, 0xf7f5ea][style], m: 0.86, r: 0.18 }
    const count = [8, 10, 6, 10][style] || 8
    for (const d of [-1, 1]) {
      const z = (width * 0.5 - 0.013) * d,
        R = r * 0.74
      g.cyl(Z.black, 0, 0, z - d * 0.031, R, R, 0.039, 'z', 36)
      g.cyl(Z.steel, 0, 0, z - d * 0.007, R * 0.788, R * 0.788, 0.01, 'z', 32)
      g.rb({ c: 0xe82f17, r: 0.28 }, R * 0.65, 0, z, 0.064, 0.148, 0.038, 0.012)
      for (let i = 0; i < count; i++) {
        const a = (i * Math.PI * 2) / count
        g.rb(
          rim,
          Math.cos(a) * R * 0.567,
          Math.sin(a) * R * 0.567,
          z + d * 0.014,
          R * 0.867,
          style === 2 ? 0.055 : 0.024,
          0.031,
          0.006,
          0,
          0,
          a,
        )
      }
      g.tor(Z.chrome, 0, 0, z + d * 0.017, R, 0.006)
      g.tor(rim, 0, 0, z + d * 0.018, R - 0.008, 0.014)
      g.cyl(rim, 0, 0, z + d * 0.02, 0.057, 0.052, 0.045, 'z', 24)
      g.cyl(Z.black, 0, 0, z + d * 0.046, 0.028, 0.027, 0.009, 'z', 16)
    }
    return g
  }

  return { cars, first, save, tune, paints, finishes, neons, lampColors, calipers, rimColors, tints, levels, wheel }
})())
