// ============================================================================
// ДАННЫЕ ИГРЫ «АЛЕКС ♥ ЛИЗА — НАШ 2026»
// Все имена, внешность, тексты, фото, треки, купон и письмо легко настраиваются
// вручную или через визуальный конструктор builder.html.
// ============================================================================

export const GAME_CONFIG = {
  isDemo: true,
  orderLink: 'https://instagram.com/',
  telegramLink: 'https://t.me/',
  orderButtonText: '💌 Хочу такую игру',
  orderCtaTitle: 'Хочешь такую же игру про вашу пару?',
  orderCtaDesc:
    'Соберём персональную пиксельную игру с вашими именами, питомцем, фото, голосовыми, стираемым VIP-купоном и письмом за 24 часа ✨',

  pet: {
    enabled: true,
    type: 'corgi', // 'corgi' | 'cat' | 'spitz' | 'dachshund'
    name: 'Персик',
    color: '#e89643',
    accent: '#fff6e8',
  },

  pricing: [
    {
      badge: 'MINI',
      name: 'Тёплый комплимент',
      price: '2 490 ₽',
      popular: false,
      features: [
        '5 глав вашей истории + мини-игры',
        'Пиксельные персонажи по вашим фото',
        'До 10 ваших фото с проявкой Polaroid',
        'Личное письмо под новогодний салют',
      ],
    },
    {
      badge: 'ХИТ ПРОДАЖ ⭐',
      name: 'Весь ваш год',
      price: '3 990 ₽',
      popular: true,
      features: [
        'Все 10 глав, смена сезонов и закатов',
        'До 25 фото и видео-кружочков',
        'Ваша любимая песня в мини-плеере',
        'Генератор открытки 9:16 для Stories',
      ],
    },
    {
      badge: 'VIP 👑 ДО МУРАШЕК',
      name: 'Максимум эмоций',
      price: '5 490 ₽',
      popular: false,
      features: [
        'Всё из тарифа «Весь ваш год»',
        'Ваш питомец (кот/пёс) бежит за вами!',
        'Стираемый пальцем VIP-купон и голосовые',
        'Макет печатной QR-открытки + за 24 часа',
      ],
    },
  ],

  capsule: {
    title: 'Капсула времени на 2027 💌',
    subtitle: 'Загадай желание для вас двоих или напиши ответ на письмо — сохраним его на память ✨',
    suggestions: [
      'Уехать вдвоём к морю 🌊',
      'Ещё 365 счастливых дней рядом ❤️',
      'Исполнить нашу главную мечту ✨',
    ],
  },

  couple: {
    partner1: {
      name: 'Алекс',
      shortName: 'Алекс',
      hairColor: '#161620',
      hairHighlight: '#36364a',
      hairStyle: 'curly-voluminous',
      outfitStyle: 'alt-hoodie',
      skinColor: '#f5d2b8',
      shirtColor: '#1b1b26',
      shirtAccent: '#323244',
      pantsColor: '#15151f',
      shoeColor: '#101018',
      metalColor: '#d4dce8',
      scarfColor: '#d9485f',
      scarfHighlight: '#ff7b89',
    },
    partner2: {
      name: 'Лиза',
      shortName: 'Лиза',
      hairColor: '#15141e',
      hairHighlight: '#343248',
      hairStyle: 'straight-long',
      outfitStyle: 'alt-coat',
      skinColor: '#f8d8c0',
      shirtColor: '#1d1b28',
      shirtAccent: '#363148',
      pantsColor: '#14141e',
      shoeColor: '#101018',
      metalColor: '#d8dfec',
      scarfColor: '#f7a8b8',
      scarfHighlight: '#ffd6e0',
    },
  },

  giftTag: {
    to: 'Для Лизы',
    from: 'от Алекса',
  },

  year: 2026,
  titleSubtitle: 'ИГРА О НАШЕМ 2026',

  unlockDateISO: '2027-01-01T00:00:00',
  allowPreviewUnlock: true,

  playlist: [
    { title: 'Весенний Lo-Fi', artist: 'Романтичное пианино', url: null },
    { title: 'Тёплый закат', artist: 'Уютная акустика', url: null },
    { title: 'Новогодняя шкатулка', artist: 'Зимний перезвон', url: null },
  ],

  secretCoupon: {
    badge: 'СЕКРЕТНАЯ ПАСХАЛКА 🎟️',
    title: 'ТЫ НАШЛА ТАЙНЫЙ КУПОН!',
    headline: 'Романтический ужин на твой выбор 🍷✨',
    body: 'Действует в любой день года — просто покажи этот экран, и вечер полностью на мне. Спасибо, что замечаешь даже маленькие детали ❤️',
    code: 'LOVE-2026-VIP',
    hint: 'В вашей персональной игре здесь может быть любой купон или тайное голосовое сообщение',
  },

  easterEggs: {
    cat: [
      'Мурр~ вы идеальная пара 🖤',
      'Погладь меня ещё пару раз — у меня есть секрет! 🐾',
      'Кот одобряет вашу историю ✨',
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
    flyoverTitle: 'Весь наш 2026 — на одной карте',
    stats: {
      daysTogetherLabel: 'дней вместе',
      daysCount: 365,
      monthsLabel: 'глав года',
      storyLabel: 'история — наша',
    },
    letterTitle: 'С Новым годом, родная! ❤️',
    letterVoice: {
      enabled: false,
      url: null,
      duration: '0:35',
    },
    letterText:
      'Этот год пролетел как самый тёплый фильм — от того случайного вечера в марте до сегодняшнего салюта. Спасибо тебе за каждый смех до слёз, за уютные кофейни в дождь, за то, как ты умеешь делать обычные дни особенными. Пусть в новом году у нас будет ещё больше поводов держаться за руки. Люблю тебя бесконечно! ❤️',
    credits: [
      { role: 'В ГЛАВНЫХ РОЛЯХ', value: 'Алекс ♥ Лиза' },
      { role: 'СЦЕНАРИЙ', value: 'Наш лучший 2026 год' },
      { role: 'ЛОКАЦИИ', value: 'все места, где мы были вдвоём' },
      { role: 'ПРОДОЛЖЕНИЕ', value: 'в 2027 и навсегда...' },
    ],
  },
};

// ============================================================================
// ЭСТЕТИЧНЫЕ ПИКСЕЛЬ-АРТ ОТКРЫТКИ СВИДАНИЙ (В ДЕМО ВМЕСТО ПУСТЫХ ЗАГЛУШЕК)
// ============================================================================
function makePixelPostcardSvg(scene, title, subtitle) {
  const scenes = {
    street: {
      sky1: '#23163d', sky2: '#9a3f68', sky3: '#f29e6d',
      art: `
        <rect x="0" y="340" width="600" height="380" fill="#1e1730"/>
        <rect x="40" y="190" width="130" height="220" fill="#2d2346"/>
        <rect x="195" y="150" width="210" height="260" fill="#3a2d54"/>
        <rect x="430" y="205" width="135" height="205" fill="#2a2040"/>
        <rect x="225" y="180" width="38" height="44" fill="#ffe082" opacity="0.85"/>
        <rect x="281" y="180" width="38" height="44" fill="#ffe082" opacity="0.6"/>
        <rect x="337" y="180" width="38" height="44" fill="#ffe082" opacity="0.9"/>
        <rect x="220" y="295" width="160" height="115" fill="#ffd166" opacity="0.92"/>
        <rect x="210" y="275" width="180" height="26" fill="#e65c7b"/>
        <rect x="258" y="250" width="84" height="22" rx="4" fill="#1c152d"/>
        <text x="300" y="266" font-family="monospace" font-size="14" font-weight="700" fill="#ffd166" text-anchor="middle">КОФЕ</text>
        <rect x="0" y="410" width="600" height="110" fill="#2e2545"/>
        <rect x="135" y="260" width="10" height="165" fill="#171226"/>
        <circle cx="140" cy="255" r="34" fill="#ffe599" opacity="0.28"/>
        <rect x="128" y="246" width="24" height="16" fill="#fff0b3"/>
        <rect x="460" y="260" width="10" height="165" fill="#171226"/>
        <circle cx="465" cy="255" r="34" fill="#ffe599" opacity="0.28"/>
        <rect x="453" y="246" width="24" height="16" fill="#fff0b3"/>
      `,
    },
    sakura: {
      sky1: '#533478', sky2: '#cf74a6', sky3: '#ffd6e0',
      art: `
        <circle cx="460" cy="140" r="56" fill="#fff5d6" opacity="0.88"/>
        <rect x="0" y="385" width="600" height="335" fill="#467356"/>
        <rect x="0" y="415" width="600" height="75" fill="#d9c6a3"/>
        <rect x="85" y="235" width="28" height="185" fill="#5c3b36"/>
        <circle cx="98" cy="210" r="78" fill="#f7a8c4"/>
        <circle cx="150" cy="225" r="54" fill="#ffc4d9"/>
        <circle cx="52" cy="225" r="50" fill="#ee8ab0"/>
        <rect x="480" y="245" width="26" height="175" fill="#5c3b36"/>
        <circle cx="492" cy="215" r="72" fill="#f7a8c4"/>
        <circle cx="445" cy="235" r="46" fill="#ffc4d9"/>
        <rect x="210" y="160" width="10" height="10" fill="#ffd6e7"/>
        <rect x="330" y="210" width="12" height="10" fill="#ffb7c5"/>
        <rect x="270" y="280" width="10" height="8" fill="#ffe3ed"/>
        <rect x="380" y="150" width="10" height="10" fill="#ffb7c5"/>
      `,
    },
    kiss: {
      sky1: '#3d173d', sky2: '#b83b68', sky3: '#ff9ebb',
      art: `
        <circle cx="300" cy="240" r="115" fill="#ffd166" opacity="0.22"/>
        <circle cx="300" cy="240" r="78" fill="#ff7597" opacity="0.32"/>
        <rect x="0" y="390" width="600" height="330" fill="#2c1d3d"/>
        <rect x="0" y="425" width="600" height="65" fill="#49335c"/>
        <path d="M300 205 C300 185 268 175 260 198 C252 220 300 250 300 250 C300 250 348 220 340 198 C332 175 300 185 300 205 Z" fill="#ff4d79"/>
        <rect x="120" y="130" width="8" height="8" fill="#ffe599"/>
        <rect x="460" y="160" width="10" height="10" fill="#ffd6e0"/>
        <rect x="190" y="190" width="6" height="6" fill="#ffffff"/>
        <rect x="410" y="110" width="8" height="8" fill="#ffe599"/>
      `,
    },
    campfire: {
      sky1: '#0e1736', sky2: '#233b6b', sky3: '#4a628a',
      art: `
        <circle cx="485" cy="115" r="34" fill="#fff4c4"/>
        <rect x="85" y="95" width="6" height="6" fill="#fff"/>
        <rect x="195" y="70" width="8" height="8" fill="#ffe599"/>
        <rect x="315" y="110" width="6" height="6" fill="#fff"/>
        <rect x="395" y="80" width="6" height="6" fill="#ffd6e0"/>
        <rect x="0" y="340" width="600" height="90" fill="#1e3f66"/>
        <rect x="260" y="360" width="80" height="6" fill="#ffbe6b" opacity="0.6"/>
        <rect x="240" y="380" width="120" height="6" fill="#ff9f43" opacity="0.45"/>
        <rect x="0" y="410" width="600" height="310" fill="#1b3029"/>
        <polygon points="60,415 110,275 160,415" fill="#132620"/>
        <polygon points="455,415 510,265 565,415" fill="#132620"/>
        <circle cx="300" cy="415" r="75" fill="#ff9f43" opacity="0.22"/>
        <polygon points="274,445 300,375 326,445" fill="#ff6b35"/>
        <polygon points="284,445 300,398 316,445" fill="#ffd166"/>
        <rect x="272" y="442" width="56" height="12" fill="#5c3a21"/>
      `,
    },
    summer: {
      sky1: '#3b82c4', sky2: '#7cc4e8', sky3: '#ffe599',
      art: `
        <circle cx="470" cy="145" r="52" fill="#fff099"/>
        <rect x="80" y="120" width="95" height="26" rx="13" fill="#ffffff" opacity="0.88"/>
        <rect x="115" y="104" width="56" height="24" rx="12" fill="#ffffff" opacity="0.92"/>
        <rect x="280" y="150" width="76" height="20" rx="10" fill="#ffffff" opacity="0.78"/>
        <rect x="0" y="355" width="600" height="90" fill="#3a9fd9"/>
        <rect x="425" y="375" width="90" height="8" fill="#fff099" opacity="0.7"/>
        <rect x="440" y="395" width="60" height="6" fill="#fff099" opacity="0.5"/>
        <rect x="0" y="430" width="600" height="290" fill="#e8c882"/>
        <rect x="0" y="425" width="600" height="14" fill="#fff4d6"/>
      `,
    },
    ferris: {
      sky1: '#281748', sky2: '#c24364', sky3: '#ffae5c',
      art: `
        <circle cx="300" cy="245" r="118" fill="none" stroke="#ffd88a" stroke-width="8"/>
        <circle cx="300" cy="245" r="82" fill="none" stroke="#ffd88a" stroke-width="4" opacity="0.65"/>
        <line x1="300" y1="127" x2="300" y2="363" stroke="#ffd88a" stroke-width="4"/>
        <line x1="182" y1="245" x2="418" y2="245" stroke="#ffd88a" stroke-width="4"/>
        <line x1="216" y1="161" x2="384" y2="329" stroke="#ffd88a" stroke-width="4"/>
        <line x1="384" y1="161" x2="216" y2="329" stroke="#ffd88a" stroke-width="4"/>
        <polygon points="300,245 235,430 255,430 300,295 345,430 365,430" fill="#231438"/>
        <rect x="290" y="114" width="20" height="20" rx="4" fill="#ff6b8b"/>
        <rect x="408" y="235" width="20" height="20" rx="4" fill="#74dca5"/>
        <rect x="172" y="235" width="20" height="20" rx="4" fill="#70c1ff"/>
        <rect x="372" y="152" width="20" height="20" rx="4" fill="#ffd166"/>
        <rect x="208" y="152" width="20" height="20" rx="4" fill="#ff9ebb"/>
        <rect x="0" y="420" width="600" height="300" fill="#1b1230"/>
      `,
    },
    stars: {
      sky1: '#090c26', sky2: '#1f235c', sky3: '#5a3b8c',
      art: `
        <line x1="120" y1="120" x2="220" y2="170" stroke="#ffe599" stroke-width="4" stroke-linecap="round"/>
        <circle cx="222" cy="171" r="6" fill="#ffffff"/>
        <line x1="360" y1="90" x2="450" y2="138" stroke="#ffd6e0" stroke-width="3" stroke-linecap="round"/>
        <circle cx="452" cy="139" r="5" fill="#ffffff"/>
        <rect x="90" y="210" width="6" height="6" fill="#fff"/>
        <rect x="170" y="95" width="8" height="8" fill="#ffd166"/>
        <rect x="290" y="135" width="6" height="6" fill="#fff"/>
        <rect x="480" y="200" width="8" height="8" fill="#93c5fd"/>
        <rect x="390" y="240" width="6" height="6" fill="#fff"/>
        <rect x="0" y="410" width="600" height="310" fill="#141830"/>
        <polygon points="0,415 160,335 310,415" fill="#1d2242"/>
        <polygon points="240,415 430,320 600,415" fill="#1a1f3d"/>
      `,
    },
    cafe: {
      sky1: '#2b1b19', sky2: '#7a3f26', sky3: '#d98a4a',
      art: `
        <rect x="0" y="0" width="600" height="440" fill="#2c1d18"/>
        <rect x="90" y="90" width="420" height="270" fill="#3a4c6e"/>
        <line x1="150" y1="115" x2="135" y2="155" stroke="#a6c8e8" stroke-width="3" opacity="0.65"/>
        <line x1="230" y1="140" x2="215" y2="180" stroke="#a6c8e8" stroke-width="3" opacity="0.65"/>
        <line x1="340" y1="110" x2="325" y2="150" stroke="#a6c8e8" stroke-width="3" opacity="0.65"/>
        <line x1="430" y1="160" x2="415" y2="200" stroke="#a6c8e8" stroke-width="3" opacity="0.65"/>
        <rect x="90" y="90" width="420" height="270" fill="none" stroke="#5c3a28" stroke-width="14"/>
        <line x1="300" y1="90" x2="300" y2="360" stroke="#5c3a28" stroke-width="10"/>
        <rect x="0" y="385" width="600" height="335" fill="#5c3824"/>
        <rect x="195" y="340" width="52" height="58" rx="6" fill="#fff5e6"/>
        <rect x="355" y="340" width="52" height="58" rx="6" fill="#ffd6e0"/>
        <path d="M215 326 Q220 310 212 296" stroke="#ffffff" stroke-width="4" fill="none" opacity="0.6"/>
        <path d="M378 326 Q383 310 375 296" stroke="#ffffff" stroke-width="4" fill="none" opacity="0.6"/>
      `,
    },
    autumn: {
      sky1: '#592316', sky2: '#c75b2a', sky3: '#f6bd60',
      art: `
        <circle cx="300" cy="235" r="74" fill="#fff3b0" opacity="0.88"/>
        <rect x="0" y="380" width="600" height="340" fill="#8f4222"/>
        <rect x="0" y="420" width="600" height="65" fill="#d49b6a"/>
        <rect x="95" y="240" width="26" height="175" fill="#4a2515"/>
        <circle cx="108" cy="210" r="72" fill="#e76f51"/>
        <circle cx="152" cy="228" r="46" fill="#f4a261"/>
        <rect x="475" y="240" width="26" height="175" fill="#4a2515"/>
        <circle cx="488" cy="210" r="72" fill="#f4a261"/>
        <circle cx="445" cy="230" r="46" fill="#e9c46a"/>
        <rect x="235" y="180" width="12" height="10" fill="#f4a261"/>
        <rect x="345" y="250" width="12" height="10" fill="#e76f51"/>
        <rect x="290" y="310" width="10" height="8" fill="#e9c46a"/>
      `,
    },
    snow: {
      sky1: '#0f1636', sky2: '#24346b', sky3: '#4a649c',
      art: `
        <rect x="0" y="385" width="600" height="335" fill="#dce7f5"/>
        <rect x="0" y="425" width="600" height="65" fill="#eef4fc"/>
        <polygon points="75,390 120,255 165,390" fill="#2d5a4c"/>
        <polygon points="92,310 120,255 148,310" fill="#ffffff"/>
        <polygon points="445,390 495,245 545,390" fill="#2d5a4c"/>
        <polygon points="466,302 495,245 524,302" fill="#ffffff"/>
        <path d="M40 165 Q300 225 560 165" stroke="#181c30" stroke-width="4" fill="none"/>
        <circle cx="140" cy="186" r="10" fill="#ffd166"/>
        <circle cx="220" cy="196" r="10" fill="#ff7597"/>
        <circle cx="300" cy="198" r="10" fill="#74dca5"/>
        <circle cx="380" cy="196" r="10" fill="#ffd166"/>
        <circle cx="460" cy="186" r="10" fill="#8ecae6"/>
        <rect x="110" y="110" width="8" height="8" fill="#fff"/>
        <rect x="260" y="135" width="8" height="8" fill="#fff"/>
        <rect x="420" y="120" width="8" height="8" fill="#fff"/>
        <rect x="330" y="275" width="8" height="8" fill="#fff"/>
      `,
    },
    newyear: {
      sky1: '#0d0c24', sky2: '#26184a', sky3: '#4f2c68',
      art: `
        <rect x="0" y="405" width="600" height="315" fill="#d9e6f5"/>
        <polygon points="205,415 300,175 395,415" fill="#1e6b4b"/>
        <polygon points="225,355 300,195 375,355" fill="#28825d"/>
        <rect x="284" y="410" width="32" height="34" fill="#5c3a21"/>
        <polygon points="300,145 309,169 334,169 314,183 321,206 300,192 279,206 286,183 266,169 291,169" fill="#ffd166"/>
        <circle cx="280" cy="260" r="9" fill="#ff5c8a"/>
        <circle cx="322" cy="285" r="9" fill="#ffd166"/>
        <circle cx="268" cy="335" r="9" fill="#70c1ff"/>
        <circle cx="332" cy="348" r="9" fill="#ff5c8a"/>
        <circle cx="300" cy="375" r="9" fill="#ffd166"/>
        <circle cx="120" cy="145" r="46" fill="none" stroke="#ffd166" stroke-width="4" stroke-dasharray="6 10"/>
        <circle cx="480" cy="155" r="42" fill="none" stroke="#ff7597" stroke-width="4" stroke-dasharray="6 10"/>
      `,
    },
  };

  const s = scenes[scene] || scenes.street;
  // Cute tiny pixel couple silhouette admiring every scene together
  const coupleArt = `
    <g transform="translate(262, 378)">
      <rect x="6" y="46" width="22" height="7" rx="3" fill="rgba(0,0,0,0.28)"/>
      <rect x="44" y="46" width="22" height="7" rx="3" fill="rgba(0,0,0,0.28)"/>
      <!-- Boy -->
      <rect x="8" y="24" width="18" height="20" fill="#1b1b26"/>
      <rect x="9" y="23" width="16" height="4" fill="#d9485f"/>
      <rect x="9" y="8" width="16" height="15" fill="#f5d2b8"/>
      <rect x="7" y="2" width="20" height="10" fill="#161620"/>
      <!-- Girl -->
      <rect x="44" y="24" width="18" height="20" fill="#1d1b28"/>
      <rect x="45" y="23" width="16" height="4" fill="#f7a8b8"/>
      <rect x="45" y="8" width="16" height="15" fill="#f8d8c0"/>
      <rect x="43" y="4" width="20" height="24" fill="#15141e"/>
      <rect x="46" y="10" width="14" height="12" fill="#f8d8c0"/>
      <rect x="57" y="7" width="4" height="3" fill="#ff6b9d"/>
      <!-- Little pixel heart between them -->
      <rect x="33" y="4" width="4" height="4" fill="#ff5c8a"/>
      <rect x="39" y="4" width="4" height="4" fill="#ff5c8a"/>
      <rect x="32" y="7" width="12" height="4" fill="#ff5c8a"/>
      <rect x="34" y="11" width="8" height="3" fill="#ff5c8a"/>
      <rect x="36" y="14" width="4" height="3" fill="#ff5c8a"/>
    </g>
  `;

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="600" height="720" viewBox="0 0 600 720">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${s.sky1}"/>
          <stop offset="55%" stop-color="${s.sky2}"/>
          <stop offset="100%" stop-color="${s.sky3}"/>
        </linearGradient>
        <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="rgba(16,12,30,0)"/>
          <stop offset="100%" stop-color="rgba(16,12,30,0.88)"/>
        </linearGradient>
      </defs>
      <rect width="600" height="720" fill="url(#sky)"/>
      ${s.art}
      ${coupleArt}
      <rect x="0" y="470" width="600" height="250" fill="url(#fade)"/>
      <text x="300" y="575" font-family="sans-serif" font-size="34" font-weight="800" fill="#ffffff" text-anchor="middle">${title}</text>
      <text x="300" y="618" font-family="sans-serif" font-size="22" fill="rgba(255,244,230,0.86)" text-anchor="middle">${subtitle}</text>
    </svg>
  `.trim();
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

// ============================================================================
// 10 ГЛАВ ГОДА: МАРТ — ДЕКАБРЬ 2026
// ============================================================================
export const CHAPTERS = [
  {
    id: 'mar',
    monthIndex: 2,
    shortName: 'МАР',
    name: 'МАРТ',
    season: 'spring-early',
    signLabel: 'Знакомство 💬',
    title: 'Знакомство на улице',
    note: 'Вечерняя улица, первый разговор и кофе за углом ✨',
    dialogue: 'Помнишь, как мы познакомились на той улице?',
    voice: {
      enabled: true,
      url: null,
      duration: '0:12',
      label: 'ГОЛОСОВОЕ',
      transcript: '«Если бы я тогда прошёл мимо той кофейни — этого года бы не было ❤️»',
    },
    days: {
      15: [
        {
          type: 'image',
          src: makePixelPostcardSvg('street', 'Вечер у кофейни', 'Наш самый первый разговор ✨'),
          caption: 'Тот самый вечер в марте, с которого всё началось ✨',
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
    voice: {
      enabled: true,
      url: null,
      duration: '0:15',
      label: 'ГОЛОСОВОЕ',
      transcript: '«Тот апрельский вечер под лепестками я помню до каждой секунды 🌸»',
    },
    days: {
      12: [
        {
          type: 'image',
          src: makePixelPostcardSvg('sakura', 'Парк под сакурой', 'Тёплый ветер и первые улыбки 🌸'),
          caption: 'Наша весенняя прогулка — совсем не хотелось расходиться 🌸',
          tag: 'АПРЕЛЬ 2026',
        },
        {
          type: 'image',
          isCircleNote: true,
          src: makePixelPostcardSvg('kiss', 'Видео-кружочек', '0:09 • Живой момент из Telegram 💬'),
          caption: 'Тот самый кружочек из парка, где мы не можем перестать смеяться ❤️',
          tag: 'КРУЖОЧЕК • 0:09',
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
    title: 'Вечер у озера и костра',
    note: 'Тёплый чай из термоса, озеро и искры костра 🌿',
    dialogue: 'Помнишь наш уютный майский вечер у костра?',
    voice: { enabled: false, url: null, duration: '0:00' },
    days: {
      18: [
        {
          type: 'image',
          src: makePixelPostcardSvg('campfire', 'Вечер у костра', 'Горячий чай, плед и звёзды 🔥'),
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
          src: makePixelPostcardSvg('summer', 'Начало лета', 'Солнце, ветер и бесконечный день ☀️'),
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
          src: makePixelPostcardSvg('ferris', 'Колесо обозрения', 'Весь город на ладони на закате 🎡'),
          caption: 'Смотрим на город с высоты на закате 🎡',
          tag: 'ИЮЛЬ 2026',
        },
        {
          type: 'image',
          src: makePixelPostcardSvg('summer', 'Тёплый июль', 'Кадры, которые хочется пересматривать ✨'),
          caption: 'Обожаю пересматривать эти летние моменты ✨',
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
    signLabel: 'Звёзды ✨',
    title: 'Ночь звездопада',
    note: 'Падающие звёзды, поездки и загаданные желания ✨',
    dialogue: 'Помнишь, сколько желаний мы загадали в августе?',
    voice: { enabled: false, url: null, duration: '0:00' },
    days: {
      22: [
        {
          type: 'image',
          src: makePixelPostcardSvg('stars', 'Ночь звездопада', 'Загадываем желания под звёздами 🌠'),
          caption: 'Все желания сбываются, когда мы рядом 🌠',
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
          src: makePixelPostcardSvg('cafe', 'Осенняя кофейня', 'Какао, дождь за окном и тепло ☕'),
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
          src: makePixelPostcardSvg('autumn', 'Золотой октябрь', 'Шуршащие листья и тёплые шарфы 🍂'),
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
          src: makePixelPostcardSvg('snow', 'Первый снег', 'Огоньки гирлянд и тёплые руки ❄️'),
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
          src: makePixelPostcardSvg('newyear', 'С Новым годом!', 'Салют, ёлка и наш лучший год 🎄'),
          caption: 'Самый тёплый финал нашего года ❤️',
          tag: 'ДЕКАБРЬ 2026',
        },
      ],
    },
  },
];
