// ============================================================================
// ВНУТРЕННЯЯ ПИКСЕЛЬНАЯ ИГРА-ИСТОРИЯ («МАКС И АНЯ — ИГРА О НАС»)
// Единый стиль персонажей из data.js + 3 мини-игры («Поймай билет»,
// «Налей чай», «Квиз о нас») + интерактивное письмо и возврат на дорогу.
// ============================================================================

import { STORY_REF_PHOTOS } from './story-photos.js';

const W = 270;
const H = 480;
const FONT = '"Press Start 2P", monospace';

const DEFAULT_CFG = {
  A: 'МАКС',
  B: 'АНЯ',
  letter: [
    'Аня,',
    'спасибо, что ты есть.',
    'Помнишь потерянный билет? Лучшая потеря в моей жизни: я нашёл тебя.',
    'Тот закат на скале и 03.04 я сохранил навсегда. И каждый наш день буду сохранять.',
    'Это демо для заказчика: сюда подставим ваше настоящее письмо.',
    'Я люблю тебя.',
    'Макс',
  ],
};

const QUIZ_QUESTIONS = [
  {
    q: 'Дата нашего первого поцелуя?',
    opts: ['03.04.2026', '14.02.2026', '01.05.2026'],
    ans: 0,
    ok: 'Точно! 03.04 навсегда в сердце!',
    bad: 'Эй, это же 03.04! Но я всё равно люблю тебя.',
  },
  {
    q: 'Кто потерял билет на концерте?',
    opts: ['Конечно Макс', 'Аня', 'Оба сразу'],
    ans: 0,
    ok: 'Ха-ха, зато нашёл кое-что получше!',
    bad: 'Вообще-то Макс! Зато так мы познакомились.',
  },
  {
    q: 'Что мы делаем, когда холодно?',
    opts: ['Обнимаемся!', 'Сидим по домам', 'Спорим о погоде'],
    ans: 0,
    ok: 'Идеальный ответ! Иди сюда.',
    bad: 'Правильный ответ — обнимаемся!',
  },
];

// Оригинальные 3 слота из прикреплённой игры + новая мини-игра «Поймай билет» в 1-м слоте
const FULL_DEMO_SCENES = [
  {
    bg: 0,
    n: 'КОНЦЕРТ',
    d: 'знакомство',
    s: [
      ['say', '', 'Маленький клуб, дождь за дверью. Последняя песня концерта.'],
      ['walk', 95, -40],
      ['say', 'M', 'Так, спокойно. Билет был в кармане... был же? Нет, не в этом!'],
      ['emo', 'M', '!'],
      ['say', 'M', 'Потерять билет за пять минут до лучшей песни. Это рекорд.'],
      ['catch', 'ПОЙМАЙ БИЛЕТ!'],
      ['walk', 95, 170],
      ['say', 'A', 'Этот? Лежал у сцены. Я уже думала оставить его себе.'],
      ['emo', 'M', '?'],
      ['say', 'M', 'Ты настоящая? Спасибо! Я Макс.'],
      ['say', 'A', 'Аня. И да, настоящая. Хотя после такого вечера я бы сомневалась.'],
      ['emo', 'A', '♥'],
      ['say', 'M', 'Можно я постою рядом? Билет-то всё ещё у тебя.'],
      ['say', 'A', 'Рядом можно. Билет верну на выходе. Может быть.'],
      ['walk', 120, 150],
      ['say', '', 'Они простояли до последнего аккорда. И никто не хотел уходить.'],
      ['next'],
    ],
  },
  {
    bg: 1,
    n: 'ЗАКАТ',
    d: 'первое лето',
    s: [
      ['say', '', 'Макс притащил Аню на скалу, о которой знают только местные.'],
      ['walk', 105, 160],
      ['say', 'A', 'Макс, мы идём уже час. Это точно та самая скала?'],
      ['say', 'M', 'Та самая. Я хотел, чтобы ты увидела закат сверху. Смотри!'],
      ['emo', 'A', '!'],
      ['say', 'A', 'Ого... Как будто нарисованный. Хочется нажать на паузу.'],
      ['say', 'M', 'Я так и подумал. Поэтому взял термос и тот самый плед.'],
      ['say', 'A', 'Ты правда всё продумал? Ты же теряешь билеты!'],
      ['say', 'M', 'Билеты теряю. Тебя — нет.'],
      ['emo', 'A', '♥'],
      [
        'ask',
        'Запомним этот закат?',
        [
          ['Да, сохранить', 'Тогда это наш с тобой слот навсегда.'],
          ['Уже сохранил', 'Ты как всегда на шаг впереди.'],
        ],
      ],
      ['save'],
      ['photo', 0, 'Наш закат'],
      ['say', 'A', 'Ладно, ты почти победил. Но чай на тебе. Я замёрзла.'],
      ['pour'],
    ],
  },
  {
    bg: 2,
    n: 'НОЧЬ',
    d: 'годовщина',
    s: [
      ['say', '', 'Зима. В окнах горит тёплый свет, а у них есть только они вдвоём.'],
      ['walk', 110, 160],
      ['say', 'A', 'Подожди! Смотри, снег идёт прямо над нами.'],
      ['say', 'M', 'Это я договорился. Три недели переписывался с небом.'],
      ['say', 'A', 'Ха-ха! Ты невозможный. Но мне правда нравится, что ты такой.'],
      ['emo', 'M', '♥'],
      ['say', 'M', 'Анька, иди сюда. Холодно же.'],
      ['hug'],
      ['photo', 1, 'Тепло рядом'],
      ['say', 'A', 'Знаешь, я загадала желание, когда мы познакомились.'],
      ['say', 'M', 'И что ты загадала?'],
      ['say', 'A', 'Не скажу. Но оно уже сбывается. Каждый день.'],
      ['kiss'],
      ['photo', 2, 'Наш слот №3'],
      ['say', 'M', 'Сохраняю этот момент. Навсегда.'],
      ['say', 'A', 'С праздником, Макс.'],
      ['say', 'M', 'У меня для тебя письмо.'],
      ['letter'],
    ],
  },
];

function pickBgForSeason(season) {
  if (season === 'winter' || season === 'autumn-late') return 2;
  if (season === 'spring-early') return 0;
  return 1;
}

function buildMonthEpisode(chapter, items) {
  const bg = pickBgForSeason(chapter.season);
  const photoItems = items.filter((it) => it.type === 'image');
  const photoUrls = photoItems.length > 0 ? photoItems.map((it) => it.src) : [STORY_REF_PHOTOS[0]];
  const firstCaption = photoItems[0]?.caption || chapter.note || chapter.title;
  const shortCaption = firstCaption.length > 20 ? firstCaption.slice(0, 18) + '..' : firstCaption;

  const isKissMonth = Boolean(chapter.hasKissScene);
  const isTeaMonth = chapter.id === 'may' || chapter.id === 'jun' || chapter.id === 'jul';
  const isCatchMonth = chapter.id === 'aug';
  const isQuizMonth = chapter.id === 'sep' || chapter.id === 'oct' || chapter.id === 'nov';
  const isLetterMonth = chapter.id === 'dec';

  const steps = [
    ['say', '', `${chapter.name} 2026. ${chapter.title}.`],
    ['walk', 102, 166],
    ['say', 'M', chapter.dialogue || `Помнишь наш ${chapter.name.toLowerCase()}?`],
    ['emo', 'A', '♥'],
    ['say', 'A', chapter.note || 'Конечно помню! Этот момент хочется беречь.'],
    [
      'ask',
      `Сохранить ${chapter.name.toLowerCase()} в слот?`,
      [
        ['Да, в сердце!', 'Слот сохранён. Идём дальше по нашему году!'],
        ['Уже в памяти!', 'Тогда закрепим это кадром!'],
      ],
    ],
    ['save'],
    ['photo', 0, shortCaption],
  ];

  if (isKissMonth) {
    steps.push(
      ['say', 'M', '03.04 — день, который я никогда не забуду.'],
      ['hug'],
      ['kiss'],
      ['say', 'A', 'Наш самый тёплый момент апреля...'],
      ['finish']
    );
  } else if (isTeaMonth) {
    steps.push(
      ['hug'],
      ['say', 'A', 'Какой закат! Налей нам горячего чая?'],
      ['pour']
    );
  } else if (isCatchMonth) {
    steps.push(
      ['say', 'M', 'Смотри, сколько тёплых моментов падает с неба — лови!'],
      ['catch', 'ЛОВИ МОМЕНТЫ!'],
      ['hug'],
      ['say', 'A', 'Поймали все до одного!'],
      ['finish']
    );
  } else if (isQuizMonth) {
    steps.push(
      ['say', 'A', 'Проверим, как хорошо ты помнишь нашу историю?'],
      ['quiz'],
      ['hug'],
      ['say', 'M', 'Мы идеальная команда!'],
      ['finish']
    );
  } else if (isLetterMonth) {
    steps.push(
      ['hug'],
      ['kiss'],
      ['say', 'M', 'Год подходит к концу. У меня для тебя письмо...'],
      ['letter']
    );
  } else {
    steps.push(['hug'], ['finish']);
  }

  const scenes = [
    {
      bg,
      n: chapter.name,
      d: chapter.signLabel || chapter.title,
      s: steps,
    },
  ];

  if (isTeaMonth) {
    scenes.push({
      bg,
      n: chapter.name,
      d: 'чай готов!',
      s: [
        ['walk', 110, 160],
        ['emo', 'A', '♥'],
        ['say', 'A', 'Идеальный чай! Возвращаемся на нашу дорогу.'],
        ['finish'],
      ],
    });
  }

  return { scenes, photoUrls };
}

// ============================================================================
// ПИКСЕЛЬНЫЕ СПРАЙТЫ (ЧИБИ 16×24), СИНХРОНИЗИРОВАННЫЕ С ПАЛИТРОЙ ДОРОГИ
// ============================================================================
function buildChibiPalette(coupleConfig) {
  const p1 = coupleConfig?.partner1 || {};
  const p2 = coupleConfig?.partner2 || {};
  return {
    M: {
      o: '#120e18',
      s: p1.skinColor || '#f5d2b8',
      h: p1.hairColor || '#111116',
      H: p1.hairHighlight || '#2b2b36',
      e: '#120e18',
      b: '#f19a9a',
      m: '#b8605f',
      c: p1.shirtColor || '#16161d',
      d: p1.shirtAccent || '#2c2c38',
      p: p1.pantsColor || '#121218',
      W: p1.metalColor || '#c9d1de',
      curly: p1.hairStyle === 'curly-voluminous',
    },
    A: {
      o: '#120e18',
      s: p2.skinColor || '#f8d8c0',
      h: p2.hairColor || '#101015',
      H: p2.hairHighlight || '#292935',
      e: '#120e18',
      b: '#f48fa0',
      m: '#c0606a',
      c: p2.shirtColor || '#17161e',
      d: p2.shirtAccent || '#2d2a38',
      p: p2.pantsColor || '#111117',
      W: p2.metalColor || '#d4dbe8',
      curly: false,
    },
  };
}

function makeChibiSprite(pal, key, frame, closedEyes) {
  const p = pal[key];
  const isGirl = key === 'A';
  const k = document.createElement('canvas');
  k.width = 16;
  k.height = 24;
  const x = k.getContext('2d');
  const r = (col, a, b, w, h) => { x.fillStyle = col; x.fillRect(a, b, w, h); };
  const a = frame ? 1 : 0;

  // Ноги и обувь
  r(p.o, 4, 19, 3, 3); r(p.o, 9, 19, 3, 3);
  r(p.p, 5, 19, 1, 2); r(p.p, 10, 19, 1, 2);
  r(p.o, 3 - a, 21, 5, 3); r(p.o, 9 + a, 21, 5, 3);
  r(p.W, 4 - a, 22, 3, 1); r(p.W, 10 + a, 22, 3, 1);

  // Туловище (all-black стиль как на дороге + металлические детали)
  r(p.o, 3, 12, 10, 8); r(p.c, 4, 13, 8, 6); r(p.d, 4, 17, 8, 2);
  if (isGirl) {
    r(p.W, 6, 13, 4, 1); r('#ff6a8a', 7, 14, 2, 2);
  } else {
    r(p.W, 6, 13, 1, 3); r(p.W, 9, 13, 1, 3); r(p.d, 5, 16, 6, 1);
  }

  // Руки
  r(p.o, 1, 13, 3, 7); r(p.c, 2, 14, 1, 4); r(p.s, 2, 18, 1, 1);
  r(p.o, 12, 13, 3, 7); r(p.c, 13, 14, 1, 4); r(p.s, 13, 18, 1, 1);

  // Голова и волосы
  r(p.o, 2, 1, 12, 12); r(p.s, 3, 2, 10, 10);
  r(p.h, 2, 1, 12, 5); r(p.h, 2, 6, 2, 4); r(p.h, 12, 6, 2, 4);
  r(p.h, 3, 6, 4, 1); r(p.H, 5, 2, 3, 1);
  if (isGirl) {
    // Длинные прямые волосы Ани + милый розовый бантик
    r(p.h, 2, 10, 2, 7); r(p.h, 12, 10, 2, 7);
    r(p.h, 14, 4, 2, 12); r(p.H, 14, 5, 1, 4);
    r('#ff5c8a', 13, 3, 3, 2);
  } else {
    // Объёмные кудряшки Макса
    r(p.h, 1, 2, 1, 4); r(p.h, 14, 2, 1, 4);
    if (p.curly) {
      r(p.h, 3, 0, 10, 2);
      r(p.H, 4, 1, 2, 1);
      r(p.H, 9, 1, 3, 1);
    }
  }

  // Глаза и румянец
  if (closedEyes) {
    r(p.e, 5, 8, 2, 1); r(p.e, 9, 8, 2, 1);
  } else {
    r(p.e, 5, 7, 2, 3); r(p.e, 9, 7, 2, 3);
    r('#fff', 5, 7, 1, 1); r('#fff', 9, 7, 1, 1);
  }
  r(p.b, 3, 10, 2, 1); r(p.b, 11, 10, 2, 1); r(p.m, 7, 11, 2, 1);
  if (!p.curly) { x.clearRect(2, 1, 1, 1); x.clearRect(13, 1, 1, 1); }
  return k;
}

const lerp = (a, b, t) => a + (b - a) * t;
const mix = (A, B, t) => `rgb(${A.map((v, i) => lerp(v, B[i], t) | 0)})`;
const SKY = [[43, 26, 77], [196, 64, 90], [255, 176, 90]];
const CHORDS = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]];
const hz = (m) => 440 * 2 ** ((m - 69) / 12);

function wrapText(str, maxLen = 24) {
  const out = [];
  let line = '';
  String(str || '').split(' ').forEach((word) => {
    if ((line + ' ' + word).trim().length > maxLen) {
      if (line) out.push(line);
      line = word;
    } else {
      line = (line + ' ' + word).trim();
    }
  });
  out.push(line);
  return out;
}

export class PixelStoryGame {
  constructor(canvas, containerEl, coupleConfig = null, callbacks = {}) {
    this.canvas = canvas;
    this.containerEl = containerEl;
    this.ctx = canvas.getContext('2d');
    this.ctx.imageSmoothingEnabled = false;
    this.callbacks = callbacks;

    this.isOpen = false;
    this.rafId = null;
    this.musicTimer = null;
    this.lastTs = 0;

    let sd = 7;
    const rn = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
    this.STARS = Array.from({ length: 50 }, () => [rn() * W, rn() * 220, rn()]);
    this.CITY = [];
    for (let x = -6; x < W;) {
      const w = (26 + rn() * 20) | 0;
      const h = (70 + rn() * 100) | 0;
      const win = [];
      for (let yy = 12; yy < h - 8; yy += 12) {
        for (let xx = 5; xx < w - 8; xx += 9) win.push([xx, yy, rn() < 0.45]);
      }
      this.CITY.push({ x, w, h, win });
      x += w + 2;
    }

    const pal = buildChibiPalette(coupleConfig);
    this.SPR = {
      M: [makeChibiSprite(pal, 'M', 0, 0), makeChibiSprite(pal, 'M', 1, 0), makeChibiSprite(pal, 'M', 0, 1)],
      A: [makeChibiSprite(pal, 'A', 0, 0), makeChibiSprite(pal, 'A', 1, 0), makeChibiSprite(pal, 'A', 0, 1)],
    };

    this.VIG = document.createElement('canvas');
    this.VIG.width = W;
    this.VIG.height = H;
    const vx = this.VIG.getContext('2d');
    const gr = vx.createRadialGradient(W / 2, H * 0.42, H * 0.25, W / 2, H * 0.42, H * 0.75);
    gr.addColorStop(0, 'rgba(0,0,0,0)');
    gr.addColorStop(1, 'rgba(0,0,0,.5)');
    vx.fillStyle = gr;
    vx.fillRect(0, 0, W, H);
    vx.fillStyle = 'rgba(0,0,0,.07)';
    for (let y = 0; y < H; y += 2) vx.fillRect(0, y, W, 1);

    this.AC = null;
    this.mus = false;
    this.nextT = 0;
    this.stp = 0;

    this.SC = FULL_DEMO_SCENES;
    this.IM = [];
    this.cardCoverImg = null;
    this.chapterMeta = null;
    this.isFullDemo = true;
    this.prog = 2; // Все 3 слота доступны в демо-режиме для показа заказчику

    this._keys = { left: false, right: false };
    this._pointerDragX = null;

    this._resetRuntimeState();
    this._bindEvents();
  }

  _resetRuntimeState() {
    this.fl = [];
    this.mode = 'title';
    this.cur = 0;
    this.script = [];
    this.si = 0;
    this.cs = null;
    this.dlg = null;
    this.toast = 0;
    this.toastLabel = '';
    this.hug = 0;
    this.KS = 0;
    this.EM = null;
    this.ph = null;
    this.fa = 1;
    this.fto = 0;
    this.pend = null;
    this.card = null;
    this.t = 0;
    this.lvl = 0;
    this.pour = null;
    this.pouring = false;
    this.catchGame = null;
    this.quizGame = null;
    this.lt = 0;
    this.op = 0;
    this.PS = [];
    this.btns = [];
    this.M = { x: -90, tx: -90, dir: 1, w: 0 };
    this.A = { x: -40, tx: -40, dir: 1, w: 0 };
    this.LL = [];
    this.LTOT = 0;
  }

  _loadImages(urls) {
    this.IM = urls.map((u) => {
      const img = new Image();
      img.src = u;
      return img;
    });
    const cover = new Image();
    cover.src = STORY_REF_PHOTOS[3] || STORY_REF_PHOTOS[0];
    this.cardCoverImg = cover;
  }

  fit() {
    if (!this.containerEl) return;
    const padW = Math.max(240, this.containerEl.clientWidth - 20);
    const padH = Math.max(360, this.containerEl.clientHeight - 36);
    const k = Math.min(padW / W, padH / H);
    this.canvas.style.width = `${Math.floor(W * k)}px`;
    this.canvas.style.height = `${Math.floor(H * k)}px`;
  }

  open(chapter, chapterItems = [], options = {}) {
    this.chapterMeta = chapter;
    this.isFullDemo = Boolean(options.fullDemo);
    this._resetRuntimeState();

    if (this.isFullDemo) {
      this.SC = FULL_DEMO_SCENES;
      this._loadImages(STORY_REF_PHOTOS);
      this.mode = 'title';
      this.cur = 2;
      this.fa = 1;
      this.fto = 0;
    } else {
      const ep = buildMonthEpisode(chapter, chapterItems);
      this.SC = ep.scenes;
      this._loadImages(ep.photoUrls);
      this.mode = 'card';
      this.cur = 0;
      this.card = { i: 0, t: 0, d: 0 };
      this.fa = 1;
      this.fto = 0;
    }

    this.isOpen = true;
    this.lastTs = performance.now();
    this.fit();
    this._setMus(options.soundEnabled !== false);
    this._startLoop();
  }

  close(completed = false) {
    if (!this.isOpen) return;
    this.isOpen = false;
    this._keys.left = false;
    this._keys.right = false;
    this._pointerDragX = null;
    this._setMus(false);
    this._stopLoop();
    if (completed) {
      this.callbacks.onComplete?.(this.chapterMeta);
    } else {
      this.callbacks.onExit?.(this.chapterMeta);
    }
  }

  _startLoop() {
    this._stopLoop();
    this.musicTimer = setInterval(() => this._tickMusic(), 120);
    const frame = (ts) => {
      if (!this.isOpen) return;
      const dt = Math.min(0.05, (ts - this.lastTs) / 1000 || 0);
      this.lastTs = ts;
      this.t += dt;
      this._update(dt);
      this._draw();
      this.rafId = requestAnimationFrame(frame);
    };
    this.rafId = requestAnimationFrame(frame);
  }

  _stopLoop() {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    if (this.musicTimer) {
      clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
  }

  // ===== Звук =====
  _audioOn() {
    try {
      if (!this.AC) {
        const ACtx = window.AudioContext || window.webkitAudioContext;
        this.AC = new ACtx();
        this.nextT = this.AC.currentTime + 0.1;
      }
      if (this.AC.state === 'suspended') this.AC.resume();
    } catch (e) {}
  }

  _setMus(v) {
    if (v) this._audioOn();
    this.mus = v;
    if (this.AC && v) this.nextT = this.AC.currentTime + 0.1;
  }

  _note(f, tm, d, ty, v) {
    if (!this.AC) return;
    const o = this.AC.createOscillator();
    const gn = this.AC.createGain();
    o.type = ty;
    o.frequency.value = f;
    gn.gain.setValueAtTime(v, tm);
    gn.gain.exponentialRampToValueAtTime(0.0001, tm + d);
    o.connect(gn);
    gn.connect(this.AC.destination);
    o.start(tm);
    o.stop(tm + d);
  }

  _tickMusic() {
    if (!this.isOpen || !this.AC || !this.mus) return;
    while (this.nextT < this.AC.currentTime + 0.4) {
      const ch = CHORDS[(this.stp >> 3) % 4];
      this._note(hz(ch[[0, 1, 2, 1][this.stp % 4]] + 12), this.nextT, 0.4, 'triangle', 0.045);
      if (this.stp % 8 === 0) this._note(hz(ch[0] - 12), this.nextT, 1, 'square', 0.022);
      this.nextT += 0.19;
      this.stp++;
    }
  }

  _sfx(arr) {
    if (this.AC && this.mus) {
      arr.forEach((f, i) => this._note(f, this.AC.currentTime + i * 0.09, 0.25, 'square', 0.05));
    }
  }

  _blip() {
    if (this.AC && this.mus) {
      this._note(520 + Math.random() * 80, this.AC.currentTime, 0.04, 'square', 0.015);
    }
  }

  // ===== Примитивы рисования =====
  _R(x, y, w, h, col) {
    this.ctx.fillStyle = col;
    this.ctx.fillRect(x | 0, y | 0, w | 0, h | 0);
  }

  _disc(x, y, r, col) {
    this.ctx.fillStyle = col;
    for (let d = -r; d <= r; d++) {
      const w = Math.sqrt(r * r - d * d);
      this.ctx.fillRect((x - w) | 0, y + d, (w * 2) | 0, 1);
    }
  }

  _T(s, x, y, col, sz = 8, al = 'left') {
    this.ctx.font = `${sz}px ${FONT}`;
    this.ctx.textAlign = al;
    this.ctx.textBaseline = 'top';
    this.ctx.fillStyle = col;
    this.ctx.fillText(s, x, y);
  }

  _heart(x, y, col, s) {
    ['.#.#.', '#####', '#####', '.###.', '..#..'].forEach((row, j) => {
      [...row].forEach((ch, i) => {
        if (ch === '#') this._R(x + i * s, y + j * s, s, s, col);
      });
    });
  }

  _ticket(x, y) {
    this._R(x - 10, y - 6, 20, 12, '#000');
    this._R(x - 9, y - 5, 18, 10, '#ffd34d');
    this._R(x - 7, y - 3, 14, 6, '#fff2b2');
    this._R(x - 3, y - 2, 6, 4, '#ff6a8a');
  }

  _B(x, y, w, h, label, cb, col = '#ffd34d', tc = '#14102a') {
    this._R(x - 2, y - 2, w + 4, h + 4, '#000');
    this._R(x, y, w, h, col);
    this._R(x, y + h - 3, w, 3, 'rgba(0,0,0,.25)');
    this._T(label, x + w / 2, y + (h - 8) / 2, tc, 8, 'center');
    this.btns.push([x, y, w, h, cb]);
  }

  _boom(x, y, n, cols) {
    for (let i = 0; i < n; i++) {
      const a = (Math.PI * 2 * i) / n;
      const v = 40 + Math.random() * 50;
      this.PS.push({
        x, y,
        vx: Math.cos(a) * v,
        vy: Math.sin(a) * v,
        g: 60,
        l: 1.2 + Math.random() * 0.6,
        col: cols[i % cols.length],
        z: 2,
      });
    }
  }

  // ===== Фоны =====
  _bg0(t) {
    const c = this.ctx;
    this._R(0, 0, W, H, '#2a1218');
    for (let y = 0; y < 260; y += 10) {
      this._R(0, y, W, 1, '#3d1b25');
      for (let x = ((y / 10) % 2) * 11; x < W; x += 22) this._R(x, y, 1, 10, '#3d1b25');
    }
    this._R(0, 0, 52, 300, '#7a1620');
    this._R(W - 52, 0, 52, 300, '#7a1620');
    for (let x = 6; x < 52; x += 10) {
      this._R(x, 0, 2, 300, '#5e101a');
      this._R(W - x - 2, 0, 2, 300, '#5e101a');
    }
    for (let i = 0; i < 3; i++) {
      const sx = 70 + i * 65;
      const ex = sx + Math.sin(t * 1.2 + i * 2) * 50;
      c.fillStyle = ['rgba(255,220,140,.13)', 'rgba(255,150,190,.13)', 'rgba(150,200,255,.13)'][i];
      c.beginPath();
      c.moveTo(sx - 4, 10);
      c.lineTo(sx + 4, 10);
      c.lineTo(ex + 34, 330);
      c.lineTo(ex - 34, 330);
      c.fill();
    }
    for (let x = 4; x < W; x += 18) {
      const y = 18 + Math.sin(x / 30) * 4;
      this._R(x, y, 2, 2, '#222');
      this._R(x, y + 2, 3, 3, (((x / 18) | 0) + ((t * 2) | 0)) % 3 ? '#ffd36a' : '#ff6a8a');
    }
    this._R(52, 262, W - 104, 44, '#5b3a22');
    this._R(52, 262, W - 104, 4, '#7a5130');
    this._R(52, 300, W - 104, 8, '#3a2314');
    [0, 1, 2].forEach((i) => {
      const x = 88 + i * 50;
      const b = Math.sin(t * 6 + i) * 1.5;
      this._R(x, 214 + b, 12, 12, '#120a0e');
      this._R(x - 2, 226 + b, 16, 28, '#120a0e');
      this._R(x + 8, 236 + b, 22, 3, '#7a5130');
      this._R(x - 2, 254, 4, 8, '#120a0e');
      this._R(x + 8, 254, 4, 8, '#120a0e');
    });
    this._R(0, 306, W, 60, '#1b0f14');
    for (let x = 0; x < W; x += 14) this._R(x, 296 + Math.sin(t * 3 + x) * 2, 10, 12, '#0e070a');
  }

  _pine(x, b, h) {
    this._R(x - 4, b - 30, 8, 30, '#4a2a1a');
    for (let y = b - h, k = 0; y < b - 24; y += 5, k++) {
      const w = 4 + ((y - (b - h)) / (h - 24)) * 46;
      this._R(x - w / 2, y, w, 5, k % 2 ? '#1f3d2c' : '#2a5238');
    }
  }

  _bg1(t) {
    for (let i = 0; i < 30; i++) {
      const k = i / 29;
      this._R(0, i * 8, W, 8, k < 0.6 ? mix(SKY[0], SKY[1], k / 0.6) : mix(SKY[1], SKY[2], (k - 0.6) / 0.4));
    }
    this._disc(135, 214, 30, 'rgba(255,217,138,.25)');
    this._disc(135, 214, 22, '#ffd98a');
    this._R(0, 236, W, 70, '#3d2a63');
    for (let i = 0; i < 8; i++) {
      const w = 34 - i * 3;
      this._R(135 - w / 2 + Math.sin(t * 2 + i) * 4, 240 + i * 5, w, 2, 'rgba(255,217,138,.7)');
    }
    this._pine(28, 312, 240);
    this._pine(66, 312, 150);
    this._pine(250, 312, 200);
    this._R(0, 304, W, 60, '#c8642a');
    for (let y = 316; y < 364; y += 12) this._R(0, y, W, 3, '#a84e20');
    this._R(60, 304, 2, 60, '#8a3d18');
    this._R(180, 304, 2, 60, '#8a3d18');
    this._R(0, 300, W, 6, '#6b8f2a');
    this._R(0, 300, W, 2, '#9bbf3a');
  }

  _bg2(t) {
    for (let i = 0; i < 30; i++) this._R(0, i * 12, W, 12, mix([10, 12, 40], [52, 50, 110], i / 29));
    this.STARS.forEach((s) => {
      if (((t * 2 + s[2] * 9) | 0) % 3) this._R(s[0], s[1], 1.5, 1.5, '#fff');
    });
    this._disc(210, 70, 22, 'rgba(240,236,208,.15)');
    this._disc(210, 70, 14, '#f1ecd0');
    this.CITY.forEach((b) => {
      const y0 = 330 - b.h;
      this._R(b.x, y0, b.w, b.h, '#141838');
      b.win.forEach((w) => this._R(b.x + w[0], y0 + w[1], 4, 6, w[2] ? '#ffc65a' : '#1d2250'));
    });
    this._R(0, 330, W, 40, '#1a1d44');
    this._R(0, 330, W, 4, '#e8ecff');
    this._R(200, 270, 3, 60, '#333');
    this._disc(201, 268, 30, 'rgba(255,200,100,.10)');
    this._disc(201, 268, 5, '#ffd98a');
  }

  // ===== Логика сцен =====
  _mkLetter() {
    this.LL = DEFAULT_CFG.letter.flatMap((p) => [...wrapText(typeof p === 'function' ? p() : p, 26), '']);
    this.LTOT = this.LL.reduce((a, l) => a + l.length, 0);
  }

  _go(fn) {
    this.pend = fn;
    this.fto = 1;
  }

  _startScene(i) {
    this._go(() => {
      this.mode = 'card';
      this.card = { i, t: 0, d: 0 };
      this.fto = 0;
    });
  }

  _load(i) {
    if (!i) this.fl = [];
    this.cur = i;
    this.script = this.SC[i].s.map((step) => (Array.isArray(step) ? [...step] : step));
    this.si = 0;
    this.cs = null;
    this.dlg = null;
    this.hug = 0;
    this.KS = 0;
    this.ph = null;
    this.EM = null;
    this.PS = [];
    this.M.x = this.M.tx = -90;
    this.A.x = this.A.tx = -40;
    this.mode = 'scene';
  }

  _adv() {
    this.si++;
    this.cs = null;
    this.dlg = null;
  }

  _setDlg(who, text) {
    const L = wrapText(text, 24);
    this.dlg = { who, L, n: 0, len: L.reduce((a, l) => a + l.length, 0) };
  }

  _initStep(s) {
    const k = s[0];
    if (k === 'walk') {
      this.M.tx = s[1];
      this.A.tx = s[2];
    } else if (k === 'hug') {
      this.hug = 1;
      this.M.tx = 112;
      this.A.tx = 152;
    } else if (k === 'say') {
      this._setDlg(s[1], s[2]);
    } else if (k === 'ask') {
      this._setDlg('', s[1]);
    } else if (k === 'emo') {
      this.EM = { w: s[1], k: s[2], t: 1.4 };
      this._adv();
    } else if (k === 'photo') {
      this.ph = { i: s[1], c: s[2], t: 0 };
    } else if (k === 'kiss') {
      this.hug = 1;
      this.M.tx = 116;
      this.A.tx = 154;
    } else if (k === 'save') {
      this.toast = 2.4;
      this.toastLabel = this.isFullDemo
        ? `СОХРАНЕНО: СЛОТ 0${this.cur + 1}`
        : `СОХРАНЕНО: ${this.chapterMeta?.shortName || 'СЛОТ'}`;
      this._sfx([523, 659, 784]);
      this._adv();
    } else if (k === 'next') {
      if (this.cur + 1 < this.SC.length) this._startScene(this.cur + 1);
      else this._enterFinish();
    } else if (k === 'pour') {
      this._go(() => {
        this.mode = 'pour';
        this.lvl = 0;
        this.pour = null;
        this.pouring = false;
        this.fto = 0;
      });
    } else if (k === 'catch') {
      this._go(() => {
        this.mode = 'catch';
        this.catchGame = {
          title: s[1] || 'ПОЙМАЙ БИЛЕТ!',
          px: W / 2,
          score: 0,
          goal: 5,
          spawnT: 0.4,
          items: [],
          won: false,
          wonT: 0,
        };
        this.PS = [];
        this.fto = 0;
      });
    } else if (k === 'quiz') {
      this._go(() => {
        this.mode = 'quiz';
        this.quizGame = {
          idx: 0,
          score: 0,
          feedback: null,
          fbT: 0,
          ok: false,
        };
        this.PS = [];
        this.fto = 0;
      });
    } else if (k === 'letter') {
      this._go(() => {
        this.mode = 'letter';
        this.lt = 0;
        this.op = 0;
        this.PS = [];
        this._mkLetter();
        this.fto = 0;
      });
    } else if (k === 'finish') {
      this._enterFinish();
    }
  }

  _enterFinish() {
    this._go(() => {
      this.mode = 'done';
      this.PS = [];
      this._sfx([523, 659, 784, 1046]);
      this._boom(135, 160, 28, ['#ffd36a', '#ff6a8a', '#74dca5', '#fff']);
      this.fto = 0;
    });
  }

  _stepLogic(s) {
    const k = s[0];
    const near = Math.abs(this.M.x - this.M.tx) < 1 && Math.abs(this.A.x - this.A.tx) < 1;
    if ((k === 'walk' || k === 'hug') && near) {
      this._adv();
    } else if (k === 'kiss' && near) {
      if (!s.b) {
        s.b = this.t;
        this.KS = 1;
        this._sfx([523, 659, 784, 1046]);
        for (let i = 0; i < 14; i++) {
          this.PS.push({
            h: 1,
            x: 128 + Math.random() * 20,
            y: 250,
            vx: (Math.random() - 0.5) * 50,
            vy: -20 - Math.random() * 40,
            l: 2.4,
            col: ['#ff6a8a', '#ff9ac0', '#ffd0e0'][i % 3],
          });
        }
        this._boom(135, 225, 26, ['#ffd36a', '#ff6a8a', '#fff']);
      } else if (this.t - s.b > 2) {
        this.KS = 0;
        this._adv();
      }
    }
  }

  _moveActor(a, dt) {
    const d = a.tx - a.x;
    if (Math.abs(d) > 1) {
      a.x += Math.sign(d) * Math.min(Math.abs(d), 55 * dt);
      a.dir = Math.sign(d);
      a.w = 1;
    } else {
      a.w = 0;
    }
  }

  _pick(option) {
    const n = this.script[this.si + 1] && this.script[this.si + 1][0] === 'save' ? 2 : 1;
    this.script.splice(this.si + n, 0, ['say', 'A', option[1]]);
    this.fl.push(option[2] || 0);
    this._adv();
  }

  _answerQuiz(optIdx) {
    const qg = this.quizGame;
    if (!qg || qg.feedback) return;
    const item = QUIZ_QUESTIONS[qg.idx];
    const ok = optIdx === item.ans;
    if (ok) {
      qg.score++;
      this._sfx([523, 659, 784]);
      this._boom(W / 2, 160, 20, ['#ffd36a', '#ff6a8a', '#74dca5']);
    } else {
      this._sfx([330, 294]);
    }
    qg.ok = ok;
    qg.feedback = ok ? item.ok : item.bad;
    qg.fbT = 1.6;
  }

  _releasePour() {
    if (this.pouring && !this.pour) {
      this.pouring = false;
      const ok = Math.abs(this.lvl - 0.8) <= 0.065;
      this.pour = {
        ok,
        t: ok ? 1.8 : 1,
        msg: ok ? 'ИДЕАЛЬНО!' : this.lvl < 0.8 ? 'МАЛОВАТО!' : 'ПЕРЕЛИЛ!',
      };
      if (ok) {
        this._sfx([660, 880, 1100]);
        for (let i = 0; i < 40; i++) {
          this.PS.push({
            x: W / 2,
            y: 200,
            vx: (Math.random() - 0.5) * 160,
            vy: -Math.random() * 130,
            l: 1.6,
            col: ['#ffd36a', '#ff6a8a', '#8ad0ff', '#3ddc84'][i % 4],
            z: 3,
          });
        }
      }
    }
  }

  _tap() {
    if (this.mode === 'scene' && this.ph) {
      if (this.ph.t > 0.7) {
        this.ph = null;
        this._adv();
      }
      return;
    }
    if (this.mode === 'scene' && this.cs && this.cs[0] === 'say' && this.dlg) {
      if (this.dlg.n < this.dlg.len) this.dlg.n = this.dlg.len;
      else this._adv();
    } else if (this.mode === 'pour' && !this.pour) {
      this.pouring = true;
    } else if (this.mode === 'letter' && !this.op) {
      this.op = 1;
      this._sfx([392, 523]);
    }
  }

  _update(dt) {
    this.fa += Math.sign(this.fto - this.fa) * Math.min(Math.abs(this.fto - this.fa), dt * 2.6);
    if (this.pend && this.fa >= 1) {
      const f = this.pend;
      this.pend = null;
      f();
    }
    if (this.toast > 0) this.toast -= dt;

    if (this.mode === 'title' || this.mode === 'scene' || this.mode === 'letter' || this.mode === 'done') {
      const bgIdx = this.mode === 'scene' ? (this.SC[this.cur]?.bg ?? this.cur) : 2;
      if (Math.random() < dt * (bgIdx === 2 ? 28 : bgIdx === 1 ? 6 : 12)) {
        this.PS.push(
          bgIdx === 2
            ? { x: Math.random() * W, y: -4, vx: -8, vy: 25 + Math.random() * 20, l: 14, col: '#fff', z: 2 }
            : bgIdx === 1
              ? { x: Math.random() * W, y: -4, vx: -22, vy: 22 + Math.random() * 10, l: 14, col: '#e07a2a', z: 3 }
              : { x: Math.random() * W, y: 340, vx: 0, vy: -30, l: 3, col: ['#ffd36a', '#ff6a8a', '#8ad0ff'][(Math.random() * 3) | 0], z: 2 }
        );
      }
    }

    this.PS = this.PS.filter((p) => {
      p.vy += (p.g || 0) * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.l -= dt;
      return p.l > 0 && p.y < H + 5;
    });

    if (this.mode === 'card') {
      this.card.t += dt;
      if (this.card.t > 1.5 && !this.card.d) {
        this.card.d = 1;
        this._go(() => {
          this._load(this.card.i);
          this.fto = 0;
        });
      }
    }

    if (this.mode === 'scene') {
      const bgIdx = this.SC[this.cur]?.bg ?? this.cur;
      if (this.ph) this.ph.t += dt;
      if (this.EM && (this.EM.t -= dt) <= 0) this.EM = null;
      if (Math.random() < dt * 5) {
        this.PS.push({
          x: (this.M.x + this.A.x) / 2 + (Math.random() - 0.5) * 90,
          y: [300, 250, 290][bgIdx] - Math.random() * 80,
          vx: 0,
          vy: -8,
          l: 1.3,
          col: '#ffe9a8',
          z: 2,
        });
      }
      if (bgIdx === 2 && Math.random() < dt * 0.35) {
        this.PS.push({ x: W * 0.8, y: 20, vx: -130, vy: 55, l: 0.7, col: '#fff', z: 2 });
      }
      this._moveActor(this.M, dt);
      this._moveActor(this.A, dt);
      if (!this.M.w) this.M.dir = 1;
      if (!this.A.w) this.A.dir = -1;

      if (!this.cs) {
        this.cs = this.script[this.si];
        if (this.cs) this._initStep(this.cs);
      } else {
        this._stepLogic(this.cs);
      }

      if (this.dlg && this.dlg.n < this.dlg.len) {
        const prev = this.dlg.n | 0;
        this.dlg.n = Math.min(this.dlg.len, this.dlg.n + dt * 32);
        if ((this.dlg.n | 0) !== prev && (this.dlg.n | 0) % 3 === 0) this._blip();
      }
      if (this.hug && Math.abs(this.M.x - this.M.tx) < 1 && Math.random() < dt * 2) {
        this.PS.push({ h: 1, x: 130 + Math.random() * 20, y: 260, vx: 0, vy: -20, l: 2.5, col: '#ff6a8a' });
      }
    }

    if (this.mode === 'pour') {
      if (this.pour && this.pour.t > 0) {
        this.pour.t -= dt;
        if (this.pour.t <= 0) {
          if (this.pour.ok) {
            if (this.cur + 1 < this.SC.length) this._startScene(this.cur + 1);
            else this._enterFinish();
          } else {
            this.lvl = 0;
            this.pour = null;
          }
        }
      } else if (this.pouring) {
        this.lvl += 0.4 * dt;
        if (this.lvl >= 1) {
          this.lvl = 1;
          this.pouring = false;
          this.pour = { ok: 0, t: 1, msg: 'ПЕРЕЛИЛ!' };
        }
      }
    }

    if (this.mode === 'catch' && this.catchGame) {
      const cg = this.catchGame;
      if (cg.won) {
        cg.wonT -= dt;
        if (cg.wonT <= 0) {
          this._go(() => {
            this.mode = 'scene';
            this._adv();
            this.fto = 0;
          });
        }
      } else {
        const spd = 155;
        if (this._keys.left) cg.px -= spd * dt;
        if (this._keys.right) cg.px += spd * dt;
        if (this._pointerDragX !== null) {
          cg.px = lerp(cg.px, this._pointerDragX, Math.min(1, dt * 14));
        }
        cg.px = Math.max(28, Math.min(W - 28, cg.px));

        cg.spawnT -= dt;
        if (cg.spawnT <= 0) {
          cg.spawnT = 0.65;
          const isTicket = cg.score >= cg.goal - 1 || Math.random() < 0.35;
          cg.items.push({
            x: 28 + Math.random() * (W - 56),
            y: 78,
            vy: 82 + Math.random() * 48,
            kind: isTicket ? 'ticket' : 'heart',
          });
        }

        cg.items = cg.items.filter((it) => {
          it.y += it.vy * dt;
          if (it.y >= 340 && it.y <= 398 && Math.abs(it.x - cg.px) < 30) {
            cg.score++;
            this._sfx(it.kind === 'ticket' ? [659, 880, 1046] : [587, 784]);
            this._boom(it.x, it.y, 12, ['#ffd36a', '#ff6a8a', '#fff']);
            if (cg.score >= cg.goal) {
              cg.won = true;
              cg.wonT = 1.5;
              this._sfx([523, 659, 784, 1046]);
              this._boom(W / 2, 240, 32, ['#ffd36a', '#ff6a8a', '#74dca5', '#fff']);
            }
            return false;
          }
          return it.y < 430;
        });
      }
    }

    if (this.mode === 'quiz' && this.quizGame) {
      const qg = this.quizGame;
      if (qg.feedback) {
        qg.fbT -= dt;
        if (qg.fbT <= 0) {
          qg.feedback = null;
          qg.idx++;
          if (qg.idx >= QUIZ_QUESTIONS.length) {
            this._go(() => {
              this.mode = 'scene';
              this._adv();
              this.fto = 0;
            });
          }
        }
      }
    }

    if ((this.mode === 'letter' && this.op) || this.mode === 'done') {
      if (this.mode === 'letter') this.lt += dt * 22;
      if (Math.random() < dt * 0.9) {
        this._boom(
          40 + Math.random() * 190,
          60 + Math.random() * 120,
          22,
          [['#ffd36a', '#ff6a8a', '#fff'], ['#8ad0ff', '#fff', '#ff9ac0']][(Math.random() * 2) | 0]
        );
      }
    }
  }

  // ===== Отрисовка =====
  _drawParts() {
    this.PS.forEach((p) => {
      if (p.h) this._heart(p.x, p.y, p.col, 2);
      else this._R(p.x, p.y, p.z, p.z, p.col);
    });
  }

  _drawActor(o, key, gy, sc) {
    const st = o.w && (((this.t * 8) | 0) % 2);
    const cl = this.KS || this.hug || (this.t % 3.4) < 0.12;
    const sp = this.dlg && this.dlg.who === key && this.dlg.n < this.dlg.len && ((this.t * 14) % 2 < 1);
    const w = 16 * sc;
    const h = 24 * sc;
    const br = o.w ? 0 : Math.round(Math.sin(this.t * 2.5 + o.x));
    this._R(o.x - w / 2 + 8, gy - 4, w - 16, 5, 'rgba(0,0,0,.3)');
    this.ctx.save();
    this.ctx.translate(o.x, gy - h - (st ? 3 : 0) - (sp ? 3 : 0) - br);
    if (o.dir < 0) this.ctx.scale(-1, 1);
    this.ctx.drawImage(this.SPR[key][cl ? 2 : st ? 1 : 0], -w / 2, 0, w, h);
    this.ctx.restore();
  }

  _drawPh() {
    if (!this.ph) return;
    const e = Math.min(1, this.ph.t / 0.9);
    const k = 1 - Math.pow(1 - e, 3);
    const y = lerp(-200, 205, k) + Math.sin(this.t * 1.5) * 3;
    this._R(0, 0, W, H, `rgba(10,5,20,${0.6 * k})`);
    this.ctx.save();
    this.ctx.translate(W / 2, y);
    this.ctx.rotate(-0.06 + Math.sin(this.t * 1.2) * 0.02);
    this.ctx.fillStyle = 'rgba(0,0,0,.35)';
    this.ctx.fillRect(-84, -118, 168, 236);
    this.ctx.fillStyle = '#f8f4ea';
    this.ctx.fillRect(-80, -114, 160, 228);
    const im = this.IM[this.ph.i % this.IM.length];
    if (im && im.complete && im.naturalWidth) {
      const boxW = 140, boxH = 184;
      const ir = im.naturalWidth / im.naturalHeight;
      const br = boxW / boxH;
      let sx = 0, sy = 0, sw = im.naturalWidth, sh = im.naturalHeight;
      if (ir > br) {
        sw = im.naturalHeight * br;
        sx = (im.naturalWidth - sw) / 2;
      } else {
        sh = im.naturalWidth / br;
        sy = (im.naturalHeight - sh) / 2;
      }
      this.ctx.drawImage(im, sx, sy, sw, sh, -70, -104, boxW, boxH);
    }
    this.ctx.fillStyle = 'rgba(255,230,160,.85)';
    this.ctx.fillRect(-24, -124, 48, 14);
    this._T(this.ph.c, 0, 84, '#3a2a2a', 8, 'center');
    this.ctx.restore();

    if (this.ph.t > 0.7 && (((this.t * 2) | 0) % 2)) {
      this._T('нажми, чтобы продолжить', W / 2, 448, '#fff', 8, 'center');
    }
    if (Math.random() < 0.2) {
      this.PS.push({ h: 1, x: 40 + Math.random() * 190, y: 420, vx: 0, vy: -30, l: 3, col: '#ff6a8a' });
    }
  }

  _drawHud() {
    this._B(6, 6, 76, 16, '◀ ДОРОГА', () => this.close(false), '#2a2540', '#ffd34d');
    this._B(W - 54, 6, 48, 16, this.mus ? 'ЗВУК' : 'ТИХО', () => this._setMus(!this.mus), '#2a2540', '#fff');
    if (this.mus) {
      for (let i = 0; i < 4; i++) {
        const h = (2 + Math.abs(Math.sin(this.t * 5 + i * 1.7)) * 8) | 0;
        this._R(90 + i * 5, 20 - h, 3, h, '#ffd34d');
      }
    }
  }

  _drawTitle() {
    this._bg2(this.t);
    this._R(0, 0, W, H, 'rgba(8,6,20,.4)');
    this._R(0, 352, W, 130, '#0b0a14');
    this._R(0, 350, W, 2, '#e8ecff');
    this._drawParts();
    this._T('МАКС', 70, 74, '#fff', 16, 'center');
    this._heart(124, 76, '#ff6a8a', 4);
    this._T('АНЯ', 206, 74, '#fff', 16, 'center');
    this._T('ИГРА О НАС', W / 2, 110, '#ffd34d', 8, 'center');
    this._T('история в трёх слотах', W / 2, 128, '#9a93c8', 8, 'center');

    this._drawActor({ x: 92, dir: 1, w: 0 }, 'M', 350, 5);
    this._drawActor({ x: 178, dir: -1, w: 0 }, 'A', 350, 5);
    if (((this.t * 2) | 0) % 2) this._heart(127, 250, '#ff6a8a', 4);

    this._B(60, 366, 150, 26, 'НАЧАТЬ', () => {
      this._setMus(true);
      this._startScene(0);
    });
    this.SC.forEach((s, i) => {
      const unlocked = i <= this.prog;
      this._B(
        20,
        402 + i * 22,
        230,
        18,
        `СЛОТ 0${i + 1}  ${unlocked ? s.n : '???'}`,
        () => {
          if (unlocked) {
            this._setMus(true);
            this._startScene(i);
          }
        },
        unlocked ? '#3a3560' : '#1c1a2e',
        unlocked ? '#fff' : '#666'
      );
    });
    this._drawHud();
  }

  _drawScene() {
    const bgIdx = this.SC[this.cur]?.bg ?? this.cur;
    [this._bg0, this._bg1, this._bg2][bgIdx].call(this, this.t);
    const gy = [352, 302, 334][bgIdx];
    this._drawParts();
    this._drawActor(this.M, 'M', gy, 4);
    this._drawActor(this.A, 'A', gy, 4);

    if (this.EM) {
      const o = this.EM.w === 'M' ? this.M : this.A;
      const bx = o.x;
      const by = gy - 124;
      this._R(bx - 9, by - 2, 18, 16, '#fff');
      this._R(bx - 2, by + 14, 4, 3, '#fff');
      if (this.EM.k === '♥') this._heart(bx - 5, by + 1, '#ff4f7a', 2);
      else this._T(this.EM.k, bx, by + 2, '#ff4f7a', 8, 'center');
    }

    this._R(8, 362, 254, 110, '#ffd34d');
    this._R(6, 364, 258, 106, '#ffd34d');
    this._R(10, 365, 250, 104, '#1a1535');
    this._R(10, 365, 250, 3, '#2e2757');

    if (this.dlg) {
      const nm = this.dlg.who === 'M' ? DEFAULT_CFG.A : this.dlg.who === 'A' ? DEFAULT_CFG.B : '';
      if (nm) {
        this._R(14, 352, nm.length * 8 + 10, 14, '#ffd34d');
        this._T(nm, 19, 356, '#14102a');
        this._R(212, 370, 44, 32, '#0e0b20');
        this.ctx.drawImage(this.SPR[this.dlg.who][0], 0, 0, 10, 7, 214, 372, 40, 28);
      }
      let left = this.dlg.n | 0;
      this.dlg.L.forEach((l, i) => {
        this._T(l.slice(0, Math.max(0, left)), 16, 376 + i * 14, this.dlg.who ? '#fff' : '#ffd9a0');
        left -= l.length;
      });
      if (this.dlg.n >= this.dlg.len && this.cs && this.cs[0] === 'say' && (((this.t * 2) | 0) % 2)) {
        this._R(W - 26, 454, 8, 6, '#ffd34d');
      }
    }

    if (this.cs && this.cs[0] === 'ask') {
      this.cs[2].forEach((o, i) => this._B(16, 408 + i * 28, 238, 20, o[0], () => this._pick(o)));
    }
    if (this.toast > 0) {
      this._R(W / 2 - 96, 30, 192, 22, '#000');
      this._R(W / 2 - 94, 32, 188, 18, '#ffd34d');
      this._T(this.toastLabel || `СОХРАНЕНО: СЛОТ 0${this.cur + 1}`, W / 2, 37, '#14102a', 8, 'center');
    }
    this._drawHud();
  }

  _drawPour() {
    this._R(0, 0, W, H, '#17101c');
    for (let y = 0; y < H; y += 12) this._R(0, y, W, 1, '#201528');
    this._T('МИНИ-ИГРА', W / 2, 46, '#ffd34d', 12, 'center');
    this._T('держи, чтобы налить чай', W / 2, 72, '#fff', 8, 'center');
    this._T('отпусти на зелёной линии', W / 2, 86, '#aaa', 8, 'center');
    const gx = 95, gy = 128, gw = 80, gh = 180;
    this._R(gx - 4, gy - 4, gw + 8, gh + 8, '#9ab4c8');
    this._R(gx, gy, gw, gh, '#17101c');
    this._R(gx, gy + gh - gh * this.lvl, gw, gh * this.lvl, '#d98a2b');
    for (let x = 0; x < gw; x += 8) this._R(gx + x, gy + gh - gh * 0.8, 4, 1, '#3ddc84');
    this._R(gx + gw + 10, gy + gh - gh * 0.85, 10, gh * 0.1, '#3ddc84');
    if (this.pouring) this._R(gx + gw / 2 - 2, gy - 30, 4, gh * (1 - this.lvl) + 30, '#d98a2b');
    this._R(70, gy + gh + 4, 130, 10, '#5b3a22');
    if (this.pour) this._T(this.pour.msg, W / 2, 348, this.pour.ok ? '#3ddc84' : '#ff6a6a', 14, 'center');
    this._drawParts();
    this._drawHud();
  }

  _drawCatch() {
    const cg = this.catchGame;
    this._R(0, 0, W, H, '#1a1026');
    for (let y = 0; y < H; y += 14) this._R(0, y, W, 1, '#261838');
    this._T(cg.title, W / 2, 40, '#ffd34d', 10, 'center');
    this._T('води пальцем или ◀ ▶', W / 2, 58, '#b4abd6', 8, 'center');
    this._T(`ПОЙМАНО: ${cg.score}/${cg.goal}`, W / 2, 76, '#74dca5', 8, 'center');

    // Пол сцены
    this._R(0, 404, W, 76, '#120b1d');
    this._R(0, 402, W, 3, '#ffd34d');

    // Падающие предметы
    cg.items.forEach((it) => {
      if (it.kind === 'ticket') this._ticket(it.x, it.y);
      else this._heart(it.x - 7, it.y - 6, '#ff6a8a', 3);
    });

    // Игрок (Макс)
    const moving = this._keys.left || this._keys.right || this._pointerDragX !== null;
    this._drawActor({ x: cg.px, dir: this._keys.left ? -1 : 1, w: moving ? 1 : 0 }, 'M', 404, 3);

    if (cg.won) {
      this._R(24, 186, 222, 48, '#000');
      this._R(26, 188, 218, 44, '#ffd34d');
      this._T('ПОЙМАЛ!', W / 2, 204, '#14102a', 14, 'center');
    }
    this._drawParts();
    this._drawHud();
  }

  _drawQuiz() {
    const qg = this.quizGame;
    this._R(0, 0, W, H, '#15122b');
    for (let y = 0; y < H; y += 16) this._R(0, y, W, 1, '#201b3d');
    this._T('КВИЗ О НАС', W / 2, 42, '#ffd34d', 12, 'center');
    this._T(`ВОПРОС ${Math.min(qg.idx + 1, QUIZ_QUESTIONS.length)}/${QUIZ_QUESTIONS.length}`, W / 2, 66, '#74dca5', 8, 'center');

    const item = QUIZ_QUESTIONS[Math.min(qg.idx, QUIZ_QUESTIONS.length - 1)];
    this._R(14, 96, 242, 86, '#ffd34d');
    this._R(16, 98, 238, 82, '#1f1940');
    const lines = wrapText(item.q, 22);
    lines.forEach((l, i) => this._T(l, W / 2, 118 + i * 16, '#fff', 8, 'center'));

    this._drawActor({ x: 88, dir: 1, w: 0 }, 'M', 284, 3);
    this._drawActor({ x: 182, dir: -1, w: 0 }, 'A', 284, 3);

    if (qg.feedback) {
      this._R(14, 304, 242, 88, qg.ok ? '#3ddc84' : '#ff6a8a');
      this._R(16, 306, 238, 84, '#1a1535');
      const fbLines = wrapText(qg.feedback, 22);
      fbLines.forEach((l, i) => this._T(l, W / 2, 326 + i * 16, '#fff', 8, 'center'));
    } else {
      item.opts.forEach((opt, i) => {
        this._B(20, 306 + i * 38, 230, 28, opt, () => this._answerQuiz(i), '#3a3560', '#fff');
      });
    }
    this._drawParts();
    this._drawHud();
  }

  _drawLetter() {
    this._bg2(this.t);
    this._R(0, 0, W, H, 'rgba(8,6,20,.55)');
    this._drawParts();
    if (!this.op) {
      this._R(60, 200, 150, 100, '#e9d9b5');
      for (let i = 0; i < 50; i++) this._R(60 + i * 1.5, 200 + i, 150 - i * 3, 1, '#d6c293');
      this._heart(126, 236, '#d33', 4);
      if (((this.t * 2) | 0) % 2) this._T('нажми, чтобы открыть', W / 2, 330, '#fff', 8, 'center');
    } else {
      this._R(18, 36, 234, 344, '#d6c293');
      this._R(20, 38, 230, 340, '#f4ead0');
      let left = this.lt | 0;
      this.LL.forEach((l, i) => {
        this._T(l.slice(0, Math.max(0, left)), 32, 54 + i * 14, '#3a2a1a');
        left -= l.length;
      });
      if (this.lt > this.LTOT) {
        this._T('УРОВНИ ПРОЙДЕНЫ!', W / 2, 392, '#3ddc84', 8, 'center');
        this._B(28, 412, 214, 26, 'НА ДОРОГУ ▶', () => this.close(true), '#74dca5', '#14102a');
        this._B(75, 446, 120, 20, 'ЗАНОВО', () => {
          this._go(() => {
            this.mode = this.isFullDemo ? 'title' : 'card';
            this.cur = this.isFullDemo ? 2 : 0;
            if (!this.isFullDemo) this.card = { i: 0, t: 0, d: 0 };
            this.hug = 0;
            this.KS = 0;
            this.PS = [];
            this.fto = 0;
          });
        }, '#3a3560', '#fff');
      }
    }
    this._drawParts();
    this._drawHud();
  }

  _drawDone() {
    this._bg2(this.t);
    this._R(0, 0, W, H, 'rgba(8,6,20,.55)');
    this._drawParts();
    this._heart(124, 120, '#ff6a8a', 5);
    this._T('ГЛАВА ПРОЙДЕНА!', W / 2, 174, '#ffd34d', 12, 'center');
    this._T(this.chapterMeta?.name || 'ВОСПОМИНАНИЕ', W / 2, 204, '#fff', 10, 'center');
    this._drawActor({ x: 102, dir: 1, w: 0 }, 'M', 332, 4);
    this._drawActor({ x: 168, dir: -1, w: 0 }, 'A', 332, 4);
    this._B(28, 366, 214, 28, 'НА ДОРОГУ ▶', () => this.close(true), '#74dca5', '#14102a');
    this._B(65, 406, 140, 20, 'ЕЩЁ РАЗ', () => this._startScene(0), '#3a3560', '#fff');
    this._drawHud();
  }

  _draw() {
    this.btns = [];
    if (this.mode === 'title') {
      this._drawTitle();
    } else if (this.mode === 'card') {
      this._R(0, 0, W, H, '#000');
      if (this.cardCoverImg && this.cardCoverImg.complete && this.cardCoverImg.naturalWidth) {
        this.ctx.drawImage(this.cardCoverImg, 0, 50, W, 132);
        this._R(0, 50, W, 132, 'rgba(0,0,0,.4)');
      }
      const scene = this.SC[this.card.i];
      this._T(this.isFullDemo ? `СЛОТ 0${this.card.i + 1}` : 'ВОСПОМИНАНИЕ', W / 2, 200, '#ffd34d', 12, 'center');
      this._T(scene.n, W / 2, 230, '#fff', 14, 'center');
      this._T(scene.d, W / 2, 262, '#9a93c8', 8, 'center');
    } else if (this.mode === 'scene') {
      this._drawScene();
      this._drawPh();
    } else if (this.mode === 'pour') {
      this._drawPour();
    } else if (this.mode === 'catch') {
      this._drawCatch();
    } else if (this.mode === 'quiz') {
      this._drawQuiz();
    } else if (this.mode === 'letter') {
      this._drawLetter();
    } else {
      this._drawDone();
    }

    if (this.mode !== 'card') this.ctx.drawImage(this.VIG, 0, 0);
    if (this.fa > 0) this._R(0, 0, W, H, `rgba(0,0,0,${this.fa})`);
  }

  // ===== События ввода =====
  _canvasX(clientX) {
    const r = this.canvas.getBoundingClientRect();
    return ((clientX - r.left) * W) / r.width;
  }

  _bindEvents() {
    this.canvas.addEventListener('pointerdown', (e) => {
      if (!this.isOpen) return;
      const r = this.canvas.getBoundingClientRect();
      const x = ((e.clientX - r.left) * W) / r.width;
      const y = ((e.clientY - r.top) * H) / r.height;
      this._audioOn();
      for (const b of this.btns) {
        if (x >= b[0] && x <= b[0] + b[2] && y >= b[1] && y <= b[1] + b[3]) {
          b[4]();
          return;
        }
      }
      if (this.mode === 'catch') {
        this._pointerDragX = x;
        return;
      }
      this._tap();
    });

    this.canvas.addEventListener('pointermove', (e) => {
      if (!this.isOpen || this.mode !== 'catch') return;
      if (e.buttons > 0 || e.pointerType === 'touch') {
        this._pointerDragX = this._canvasX(e.clientX);
      }
    });

    this.canvas.addEventListener('contextmenu', (e) => e.preventDefault());
    window.addEventListener('pointerup', () => {
      if (!this.isOpen) return;
      this._pointerDragX = null;
      this._releasePour();
    });
    window.addEventListener('pointercancel', () => {
      if (!this.isOpen) return;
      this._pointerDragX = null;
      this._releasePour();
    });
    window.addEventListener('resize', () => { if (this.isOpen) this.fit(); });

    window.addEventListener('keydown', (e) => {
      if (!this.isOpen) return;
      const k = e.code;
      if (k === 'ArrowLeft' || k === 'KeyA') this._keys.left = true;
      if (k === 'ArrowRight' || k === 'KeyD') this._keys.right = true;
      if (k === 'Escape') {
        e.preventDefault();
        this.close(false);
        return;
      }
      if (k === 'KeyM') {
        this._setMus(!this.mus);
        return;
      }
      this._audioOn();
      if (this.mode === 'title' && (k === 'Space' || k === 'Enter')) {
        e.preventDefault();
        this._setMus(true);
        this._startScene(0);
        return;
      }
      if (this.mode === 'scene' && this.cs && this.cs[0] === 'ask' && (k === 'Digit1' || k === 'Digit2')) {
        this._pick(this.cs[2][k === 'Digit1' ? 0 : 1]);
        return;
      }
      if (this.mode === 'quiz' && (k === 'Digit1' || k === 'Digit2' || k === 'Digit3')) {
        this._answerQuiz(Number(k.slice(-1)) - 1);
        return;
      }
      if (k === 'Space' || k === 'Enter') {
        e.preventDefault();
        if (this.mode === 'pour') {
          if (!this.pour && !e.repeat) this.pouring = true;
        } else if (this.mode === 'done' && !e.repeat) {
          this.close(true);
        } else if (!e.repeat) {
          this._tap();
        }
      }
    });

    window.addEventListener('keyup', (e) => {
      if (!this.isOpen) return;
      if (e.code === 'ArrowLeft' || e.code === 'KeyA') this._keys.left = false;
      if (e.code === 'ArrowRight' || e.code === 'KeyD') this._keys.right = false;
      if (e.code === 'Space') this._releasePour();
    });
  }
}
