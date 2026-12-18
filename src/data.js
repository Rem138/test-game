// ============================================================================
// ДЕМО-ДАННЫЕ ИГРЫ «АЛЕКС ♥ ЛИЗА — НАШ 2026» (ДЛЯ ПОКАЗА ЗАКАЗЧИКАМ)
// Все имена, тексты, фото, видео, музыка и письмо легко заменяются под пару.
// ============================================================================

export const GAME_CONFIG = {
  couple: {
    partner1: {
      name: 'Алекс',
      shortName: 'Алекс',
      hairColor: '#111116',
      hairHighlight: '#2b2b36',
      hairStyle: 'curly-voluminous',
      outfitStyle: 'alt-hoodie',
      skinColor: '#f5d2b8',
      shirtColor: '#16161d',
      shirtAccent: '#2c2c38',
      pantsColor: '#121218',
      shoeColor: '#0b0b0f',
      metalColor: '#c9d1de',
    },
    partner2: {
      name: 'Лиза',
      shortName: 'Лиза',
      hairColor: '#101015',
      hairHighlight: '#292935',
      hairStyle: 'straight-long',
      outfitStyle: 'alt-coat',
      skinColor: '#f8d8c0',
      shirtColor: '#17161e',
      shirtAccent: '#2d2a38',
      pantsColor: '#111117',
      shoeColor: '#0b0b0f',
      metalColor: '#d4dbe8',
    },
  },

  giftTag: {
    to: 'Для Лизы',
    from: 'от Алекса',
  },

  year: 2026,
  titleSubtitle: 'ИГРА О НАШЕМ 2026 • ДЕМО',

  unlockDateISO: '2027-01-01T00:00:00',
  allowPreviewUnlock: true,

  playlist: [
    { title: 'Наш трек #1 (8-bit)', artist: 'Сюда добавим ваш трек', url: null },
    { title: 'Наш трек #2 (8-bit)', artist: 'Сюда добавим ваш трек', url: null },
    { title: 'Новогодний вайб', artist: '8-bit', url: null },
  ],

  easterEggs: {
    cat: [
      'Мурр~ вы идеальная пара 🖤',
      'Кот одобряет ваш стиль!',
      'Погладь меня ещё раз ✨',
    ],
    campfire: [
      'Греемся у костра 🔥',
      'Самое тёплое место — рядом с тобой',
      'Искорки на удачу ✨',
    ],
    snowman: [
      'Холодно? Скорее обнимитесь! ☃️',
      'С наступающим Новым годом!',
      'Снеговик передаёт привет ❄️',
    ],
  },

  introDialogue: 'Пойдём вспоминать наш год? ❤️',

  finale: {
    giftYearLabel: '2027',
    flyoverTitle: 'Весь наш год — на одной карте',
    stats: {
      daysTogetherLabel: 'дней вместе',
      daysCount: 365,
      monthsLabel: 'месяцев',
      storyLabel: 'история — ваша',
    },
    letterTitle: 'С Новым годом! ❤️',
    letterVoice: {
      enabled: false,
      url: null,
      duration: '0:35',
    },
    letterText:
      'Здесь будет ваше личное письмо для второй половинки — оно печатается в финале под салют и вашу любимую песню. Спасибо за каждый момент этого года! ❤️',
    credits: [
      { role: 'В ГЛАВНЫХ РОЛЯХ', value: 'Ваши имена' },
      { role: 'СЦЕНАРИЙ', value: 'Ваш год вместе' },
      { role: 'ЛОКАЦИИ', value: 'все места, где вы были вдвоём' },
      { role: 'ПРОДОЛЖЕНИЕ', value: 'в новом году...' },
    ],
  },
};

// Стильные демонстрационные Polaroid-карточки (заменяются на реальные фото заказчика)
function makeDemoPhotoSvg(emoji, title, subtitle, bg1, bg2, accent = '#ffd34d') {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="600" height="720" viewBox="0 0 600 720">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${bg1}"/>
          <stop offset="100%" stop-color="${bg2}"/>
        </linearGradient>
      </defs>
      <rect width="600" height="720" fill="url(#g)"/>
      <circle cx="90" cy="110" r="8" fill="${accent}" opacity="0.5"/>
      <circle cx="510" cy="150" r="6" fill="#ffffff" opacity="0.55"/>
      <circle cx="470" cy="590" r="10" fill="${accent}" opacity="0.4"/>
      <circle cx="130" cy="560" r="7" fill="#ffffff" opacity="0.35"/>
      <rect x="44" y="44" width="512" height="632" rx="18" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="4" stroke-dasharray="12 10"/>
      <circle cx="300" cy="275" r="128" fill="rgba(255,255,255,0.14)"/>
      <circle cx="300" cy="275" r="100" fill="rgba(255,255,255,0.12)"/>
      <text x="300" y="315" font-size="116" text-anchor="middle">${emoji}</text>
      <rect x="130" y="442" width="340" height="36" rx="8" fill="rgba(16,12,32,0.55)"/>
      <text x="300" y="466" font-family="sans-serif" font-size="18" font-weight="700" fill="${accent}" text-anchor="middle">ДЕМО-ФОТО • ВАШ КАДР</text>
      <text x="300" y="534" font-family="sans-serif" font-size="32" font-weight="700" fill="rgba(255,255,255,0.96)" text-anchor="middle">${title}</text>
      <text x="300" y="580" font-family="sans-serif" font-size="22" fill="rgba(255,255,255,0.78)" text-anchor="middle">${subtitle}</text>
    </svg>
  `.trim();
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

// ============================================================================
// 10 ДЕМО-ГЛАВ: МАРТ — ДЕКАБРЬ 2026 (У КАЖДОГО МЕСЯЦА СВОЙ ЭПИЗОД И ФОТО)
// ============================================================================
export const CHAPTERS = [
  {
    id: 'mar',
    monthIndex: 2,
    shortName: 'МАР',
    name: 'МАРТ',
    season: 'spring-early',
    signLabel: 'Знакомство 💬',
    title: 'Неловкое знакомство на улице',
    note: 'Вечерняя улица, смешная первая фраза и начало нашей истории ✨',
    dialogue: 'Помнишь, как я неловко подошёл познакомиться на улице?',
    voice: { enabled: false, url: null, duration: '0:00' },
    days: {
      15: [
        {
          type: 'image',
          src: makeDemoPhotoSvg('💬', 'Знакомство на улице', 'Первая неловкая фраза и улыбка', '#302854', '#a4587e', '#ffd36a'),
          caption: 'Здесь будет ваше фото из марта — день знакомства ✨',
          tag: 'МАРТ 2026',
        },
      ],
    },
  },
  {
    id: 'apr',
    monthIndex: 3,
    shortName: 'АПР',
    name: 'АПРЕЛЬ',
    season: 'spring',
    signLabel: 'Сакура 🌸',
    title: 'Весенняя прогулка и первый поцелуй',
    note: 'Цветущий парк и момент, который не забыть 💋',
    dialogue: 'Помнишь нашу весеннюю прогулку под сакурой? ❤️',
    hasKissScene: true,
    voice: { enabled: false, url: null, duration: '0:00' },
    days: {
      12: [
        {
          type: 'image',
          src: makeDemoPhotoSvg('🌸', 'Весенняя прогулка', 'Парк, тёплый ветер и улыбки', '#3b2454', '#c95b8e', '#ffd6e7'),
          caption: 'Наша первая весенняя прогулка — не хотелось расходиться 🌸',
          tag: 'АПРЕЛЬ 2026',
        },
        {
          type: 'image',
          src: makeDemoPhotoSvg('💋', 'Особенный момент', 'Тот самый день апреля', '#4d193d', '#d6456c', '#ffd34d'),
          caption: 'День, который навсегда останется в памяти ❤️',
          tag: 'АПРЕЛЬ 2026 💋',
        },
      ],
    },
  },
  {
    id: 'may',
    monthIndex: 4,
    shortName: 'МАЙ',
    name: 'МАЙ',
    season: 'spring-bloom',
    signLabel: 'Костёр 🔥',
    title: 'Вечер на даче у костра',
    note: 'Тёплый чай из термоса, озеро и искры костра 🌿',
    dialogue: 'Помнишь наш уютный майский вечер у костра?',
    voice: { enabled: false, url: null, duration: '0:00' },
    days: {
      18: [
        {
          type: 'image',
          src: makeDemoPhotoSvg('🔥', 'Вечер у костра', 'Чай, плед и звёзды над озером', '#1f294a', '#a84e2c', '#ffd34d'),
          caption: 'Самое тёплое место — рядом с тобой у костра 🔥',
          tag: 'МАЙ 2026',
        },
      ],
    },
  },
  {
    id: 'jun',
    monthIndex: 5,
    shortName: 'ИЮН',
    name: 'ИЮНЬ',
    season: 'summer',
    signLabel: 'Лето ☀️',
    title: 'Тёплое начало лета',
    note: 'Длинные вечера, прогулки до заката и смех ☀️',
    dialogue: 'Как же круто началось наше лето!',
    voice: { enabled: false, url: null, duration: '0:00' },
    days: {
      14: [
        {
          type: 'image',
          src: makeDemoPhotoSvg('☀️', 'Начало лета', 'Тёплые вечера и долгие прогулки', '#243b6b', '#d97736', '#fde047'),
          caption: 'Каждый летний день вдвоём — на вес золота ☀️',
          tag: 'ИЮНЬ 2026',
        },
      ],
    },
  },
  {
    id: 'jul',
    monthIndex: 6,
    shortName: 'ИЮЛ',
    name: 'ИЮЛЬ',
    season: 'summer',
    signLabel: 'Закат 🎡',
    title: 'Парк аттракционов и закат',
    note: 'Колесо обозрения, закат и наши лучшие кадры 🎡',
    dialogue: 'Июльский закат сверху был как нарисованный!',
    voice: { enabled: false, url: null, duration: '0:00' },
    days: {
      19: [
        {
          type: 'image',
          src: makeDemoPhotoSvg('🎡', 'Колесо обозрения', 'Закат над всем городом', '#2b1a4d', '#c4405a', '#ffd36a'),
          caption: 'Смотрим на город с высоты на закате 🎡',
          tag: 'ИЮЛЬ 2026',
        },
        {
          type: 'image',
          src: makeDemoPhotoSvg('🌅', 'Наш закат', 'Момент, который хочется сохранить', '#3b1e54', '#e07a3d', '#fff3b0'),
          caption: 'Обожаю пересматривать эти летние кадры ✨',
          tag: 'ИЮЛЬ 2026',
        },
      ],
    },
  },
  {
    id: 'aug',
    monthIndex: 7,
    shortName: 'АВГ',
    name: 'АВГУСТ',
    season: 'summer-late',
    signLabel: 'Огни ✨',
    title: 'Августовские приключения',
    note: 'Звездопад, поездки и тёплые воспоминания ✨',
    dialogue: 'В августе мы успели столько всего!',
    voice: { enabled: false, url: null, duration: '0:00' },
    days: {
      22: [
        {
          type: 'image',
          src: makeDemoPhotoSvg('🌠', 'Ночь звездопада', 'Загадываем желания вместе', '#191d42', '#6b3fa0', '#ffd36a'),
          caption: 'Здесь будет ваше любимое фото августа 🌠',
          tag: 'АВГУСТ 2026',
        },
      ],
    },
  },
  {
    id: 'sep',
    monthIndex: 8,
    shortName: 'СЕН',
    name: 'СЕНТЯБРЬ',
    season: 'autumn',
    signLabel: 'Кофейня ☕',
    title: 'Уютная осень и кофе',
    note: 'Дождь за окном кофейни и тёплые разговоры ☕',
    dialogue: 'Осенью особенно уютно сидеть в кофейне вдвоём 🍂',
    voice: { enabled: false, url: null, duration: '0:00' },
    days: {
      15: [
        {
          type: 'image',
          src: makeDemoPhotoSvg('☕', 'Осенняя кофейня', 'Какао, дождь за окном и тепло', '#3a221c', '#b45309', '#fde68a'),
          caption: 'Пусть каждая осень будет такой же уютной 🍂',
          tag: 'СЕНТЯБРЬ 2026',
        },
      ],
    },
  },
  {
    id: 'oct',
    monthIndex: 9,
    shortName: 'ОКТ',
    name: 'ОКТЯБРЬ',
    season: 'autumn',
    signLabel: 'Уют 🕯️',
    title: 'Золотой октябрь',
    note: 'Листопад, тёплые шарфы и объятия 🕯️',
    dialogue: 'В октябре так тепло рядом с тобой!',
    voice: { enabled: false, url: null, duration: '0:00' },
    days: {
      20: [
        {
          type: 'image',
          src: makeDemoPhotoSvg('🍂', 'Золотой октябрь', 'Шуршащие листья и объятия', '#431407', '#c2410c', '#fbbf24'),
          caption: 'Спасибо за каждый тёплый вечер и улыбку ❤️',
          tag: 'ОКТЯБРЬ 2026',
        },
      ],
    },
  },
  {
    id: 'nov',
    monthIndex: 10,
    shortName: 'НОЯ',
    name: 'НОЯБРЬ',
    season: 'autumn-late',
    signLabel: '1-й снег ❄️',
    title: 'Первый снег и гирлянды',
    note: 'Когда холодает, держаться за руки ещё приятнее ❄️',
    dialogue: 'Смотри, первый снег! Скоро Новый год!',
    voice: { enabled: false, url: null, duration: '0:00' },
    days: {
      18: [
        {
          type: 'image',
          src: makeDemoPhotoSvg('❄️', 'Первый снег', 'Огоньки гирлянд и тёплые руки', '#141838', '#3b4f8c', '#93c5fd'),
          caption: 'Первый снег вдвоём — уже чувствуется праздник ❄️',
          tag: 'НОЯБРЬ 2026',
        },
      ],
    },
  },
  {
    id: 'dec',
    monthIndex: 11,
    shortName: 'ДЕК',
    name: 'ДЕКАБРЬ',
    season: 'winter',
    signLabel: 'Новый год 🎄',
    title: 'Предновогоднее чудо',
    note: 'Ёлка, снег, подарки и главное письмо 🎄',
    dialogue: 'А впереди — ёлка и главный подарок! 🎄',
    voice: { enabled: false, url: null, duration: '0:00' },
    days: {
      31: [
        {
          type: 'image',
          src: makeDemoPhotoSvg('🎄', 'С Новым годом!', 'Спасибо за этот невероятный год ❤️', '#1b1438', '#4f355c', '#74dca5'),
          caption: 'Самый тёплый финал нашего года ❤️',
          tag: 'ДЕКАБРЬ 2026',
        },
      ],
    },
  },
];
