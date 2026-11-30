// Clip 11 — amino acids, animal vs plant protein. Exact script, sound effects only (no music).
(function (root) {
  const KIT = typeof module !== 'undefined' && module.exports ? require('../../shared/kit.js') : root.KIT;
  const LINES = [
    '#a1 البروتين اللي كتاكل،|',
    '#a2 سواء كان حيواني أو نباتي،|',
    '#a3 الجهاز الهضمي ديالك كيهضمو',
    '#a4 وكيقسمو لوحدات صغيرة',
    '#a5 سميتهم الأحماض الأمينية',
    '#a6 (AMINO_ACIDS).|||',
    '#b1 كاينين 20 حمض أميني',
    '#b2 كيدخلو فبناء البروتينات فالجسم،|',
    '#b3 منهم 9 أحماض أمينية أساسية،|',
    '#b4 اللي الجسم ديالك ما كيقدرش يصنعهم،|',
    '#b5 وضروري تحصل عليهم من الماكلة.||||',
    '#c1 البروتين الحيواني',
    '#c2 (ANIMAL_PROTEIN):||',
    '#d1 بحال الدجاج، اللحم، الحوت،',
    '#d2 البيض والحليب.|||',
    '#e1 هاد المصادر غالباً كتحتوي',
    '#e2 على الأحماض الأمينية الأساسية',
    '#e3 التسعة كاملة،|',
    '#e4 وكتتميز بجودة بروتين عالية',
    '#e5 وسهولة الهضم.|||',
    '#f1 وزيادة على هادشي،|',
    '#f2 كتكون غنية بحمض أميني مهم',
    '#f3 سميتو LEUCINE.|||',
    '#g1 الليوسين عندو دور مهم',
    '#g2 فتحفيز عملية بناء البروتين العضلي',
    '#g3 (MUSCLE_PROTEIN_SYNTHESIS).||||',
    '#h1 لهذا اغلبية مكملات واي بروتين',
    '#h2 عليهم طلب|',
    '#h3 حيت اول حاجة',
    '#h4 مصوبا من مصل حليب|',
    '#h5 + غنية باليوسين|',
    '#h6 + سريعة فهضم||||',
    '#i1 اما البروتين نباتي',
    '#i2 بحال العدس حمص شوفان|',
    '#i3 احمض امينية فيها قل',
    '#i4 مقارنة بي البروتين الحيوني|',
    '#i5 + هضم ديالهم كيكون تقيل',
    '#i6 بسبب الألياف لي فيها',
  ];
  const weight = (w) => w.split(' ').reduce((a, part) => {
    if (/^[\d.]+$/.test(part)) return a + 3.5 + 2.4 * part.replace('.', '').length;
    if (/^[+×÷=-]$/.test(part)) return a + 4;
    if (/[A-Za-z]/.test(part)) return a + part.replace(/[^A-Za-z]/g, '').length * 0.9 + 2;
    return a + part.replace(/[ً-ْ]/g, '').length + 1.5;
  }, 0);
  const keys = {};
  const GROUPS = LINES.map((l, i) => { const m = l.match(/^#(\S+)\s+(.*)$/); keys[m[1]] = i; return m[2]; });
  const T = KIT.buildTimeline(GROUPS, { unit: 0.058, start: 0.4, tail: 1.2, weight });
  const W = (key, wi = 0) => { const g = T.groups[keys[key]].words; const w = T.words[g[wi < 0 ? g.length + wi : wi]]; if (!w) throw new Error(`line ${key} has no word #${wi}`); return w; };
  const S = (key, wi = 0) => W(key, wi).start;
  const E = (key, wi = -1) => W(key, wi).end;

  const c = {
    s1: 0, s2: S('b1'), s3: S('c1'), s4: S('d1'), s5: S('e1'), s6: S('f1'), s7: S('g1'), s8: S('h1'), s9: S('i1'), end: E('i6'),
    animal: S('a2', 2), plant: S('a2', 4), digest: S('a3', 3), split: S('a4', 0), small: S('a4', 2), name: S('a5', 1), tag: S('a6'),
    n20: S('b1', 1), build: S('b2', 1), n9: S('b3', 1), ess: S('b3', 3), noMake: S('b4', 3), food: S('b5', 4),
    hTag: S('c1'), hEn: S('c2'),
    foods: [S('d1', 1), S('d1', 2), S('d1', 3), S('d2', 0), S('d2', 1)],
    all9: S('e3', 0), full: S('e3', 1), quality: S('e4', 1), easy: S('e5', 0),
    rich: S('f2', 2), leu: S('f3', 1),
    leuRole: S('g1', 2), spark: S('g2', 0), muscle: S('g2', 3), mps: S('g3'),
    whey: S('h1', 2), demand: S('h2', 1), first: S('h3', 1), milk: S('h4', 1), leu2: S('h5', 1), fast: S('h6', 1),
    plantT: S('i1', 1), lentil: S('i2', 1), chick: S('i2', 2), oat: S('i2', 3), less: S('i3', 3), compare: S('i4', 0), heavy: S('i5', 4), fiber: S('i6', 1),
  };

  const pop = (at, p = 1, gain = 0.5) => ({ type: 'pop', at, p, gain });
  const click = (at, p = 1.2) => ({ type: 'tick', at, gain: 0.3, p });
  const whoosh = (at, gain = 0.42) => ({ type: 'whoosh', at: at - 0.12, gain, dur: 0.32 });
  const impact = (at, gain = 0.55) => ({ type: 'thud', at, gain });
  const ding = (at, p = 1568.0, gain = 0.3) => ({ type: 'ding', at, p, gain });
  const sfx = [
    ...['s2', 's3', 's4', 's5', 's6', 's7', 's8', 's9'].map((k) => whoosh(c[k])),
    pop(c.animal, 1.0), pop(c.plant, 1.15), { type: 'fill', at: c.digest, gain: 0.14, dur: 0.7 }, impact(c.split, 0.4),
    ...Array.from({ length: 8 }, (_, i) => ({ type: 'rep', at: c.split + 0.05 + i * 0.06, gain: 0.28, p: i * 2 })), pop(c.tag, 1.3, 0.6),
    ...Array.from({ length: 20 }, (_, i) => click(c.n20 + i * 0.035, 1 + i * 0.02)), impact(c.n9, 0.45), ding(c.ess, 1760.0, 0.26),
    { type: 'bonk', at: c.noMake, gain: 0.4 }, pop(c.food, 1.3, 0.55),
    impact(c.hTag, 0.6), pop(c.hEn, 1.2, 0.5),
    ...c.foods.map((t, i) => pop(t, 1.0 + i * 0.1, 0.55)),
    ...Array.from({ length: 9 }, (_, i) => click(c.all9 + i * 0.07, 1.1 + i * 0.04)), ding(c.full, 2093.0, 0.32), pop(c.quality, 1.2), pop(c.easy, 1.35),
    pop(c.rich, 1.0, 0.45), impact(c.leu, 0.5), ding(c.leu + 0.05, 1760.0, 0.3),
    pop(c.leuRole, 1.1, 0.4), { type: 'fill', at: c.spark, gain: 0.16, dur: 0.8 }, impact(c.muscle, 0.45), pop(c.mps, 1.3, 0.55),
    pop(c.whey, 1.0, 0.6), pop(c.demand, 1.2, 0.4), pop(c.milk, 1.1), pop(c.leu2, 1.25), pop(c.fast, 1.4), ding(c.fast + 0.1, 2093.0, 0.3),
    pop(c.plantT, 1.0, 0.55), pop(c.lentil, 1.0), pop(c.chick, 1.12), pop(c.oat, 1.24), { type: 'drain', at: c.less, gain: 0.13, dur: 0.6 },
    pop(c.compare, 1.1, 0.4), { type: 'bonk', at: c.heavy, gain: 0.35 }, pop(c.fiber, 1.0, 0.55),
  ];
  const TL = { FPS: 30, DURATION: T.DURATION, OUT: 'protein-quality.mp4', words: T.words, groups: T.groups, cues: c, sfx };
  if (typeof module !== 'undefined' && module.exports) module.exports = TL;
  else root.TL = TL;
})(typeof window !== 'undefined' ? window : globalThis);
