// Clip 10 — calories & macros calculator. Full script, verified math (see checks at the bottom).
(function (root) {
  const KIT = typeof module !== 'undefined' && module.exports ? require('../../shared/kit.js') : root.KIT;

  // Exact script (emoji section markers dropped). "_" joins an equation into one caption token.
  // "#key" names a line; "|" = short pause.
  const LINES = [
    '#w1 خد الوزن ديالك بالكيلو',
    '#w2 وضربو فـ 30.||',
    '#e1 مثلاً إلا كان الوزن ديالك',
    '#e2 80 كيلو:|',
    '#e3 80_×_30_=_2400 كالوري.||',
    '#m1 هاد الرقم تقديري',
    '#m2 باش تحافظ على الوزن ديالك.||||',
    '#g0 حسب الهدف ديالك:|||',
    '#c1 إلا كنت باغي تنقص الدهون',
    '#c2 (CUTTING):|',
    '#c3 نقص بين 300 حتى 500 كالوري.|',
    '#c4 يعني غادي تبدا تقريباً',
    '#c5 بـ 1900 حتى 2100 كالوري.|||',
    '#b1 إلا كنت باغي تضخم',
    '#b2 (BULKING):|',
    '#b3 زيد بين 200 حتى 300 كالوري.|',
    '#b4 يعني غادي تبدا تقريباً',
    '#b5 بـ 2600 حتى 2700 كالوري.|||',
    '#r1 إلا كنت باغي تزيد العضلات',
    '#r2 وتنقص الدهون فنفس الوقت:|',
    '#r3 بقا قريب من سعرات',
    '#r4 المحافظة على الوزن،|',
    '#r5 وركز على البروتين',
    '#r6 وتمارين المقاومة.||||',
    '#h1 دابا كيفاش تحسب البروتين',
    '#h2 والكارب والدهون؟||',
    '#h3 هادي أهم نقطة!|||',
    '#p1 البروتين:|',
    '#p2 خاصك تقريباً 1.6 حتى 2.2 غرام',
    '#p3 لكل كيلو من وزن الجسم.|',
    '#p4 مثلاً 80_كيلو ×_2_=_160',
    '#p5 غرام بروتين فالنهار.|||',
    '#f1 الدهون الصحية:|',
    '#f2 تقريباً 0.6 حتى 1 غرام',
    '#f3 لكل كيلو.|',
    '#f4 مثلاً 80_كيلو ×_0.8_=_64',
    '#f5 غرام دهون فالنهار.|||',
    '#k1 الكاربوهيدرات:|',
    '#k2 من بعد ما تحسب البروتين والدهون،|',
    '#k3 السعرات الحرارية اللي بقات',
    '#k4 كتقسمها على الكاربوهيدرات.|||',
    '#q1 قاعدة عقل عليها|',
    '#q2 كل غرام بروتين فيه 4 كالوري،|',
    '#q3 وكل غرام كارب فيه 4 كالوري،|',
    '#q4 وكل غرام دهون فيه 9 كالوري|||',
    '#n1 دابا كيفاش نحسبو الكاربوهيدرات؟||',
    '#n2 أولاً، كنحسبو السعرات',
    '#n3 اللي جاية من البروتين والدهون.||',
    '#n4 ناخدو نفس المثال ديال شخص',
    '#n5 وزنو 80 كيلو',
    '#n6 وكيحتاج 2400 كالوري:|||',
    '#x1 أولاً: البروتين|',
    '#x2 80_×_2_=_160 غرام بروتين.|',
    '#x3 باش نعرفو السعرات ديالو:|',
    '#x4 160_×_4_=_640 كالوري.|||',
    '#y1 ثانياً: الدهون|',
    '#y2 80_×_0.8_=_64 غرام دهون.|',
    '#y3 باش نعرفو السعرات ديالها:|',
    '#y4 64_×_9_=_576 كالوري.|||',
    '#z1 ثالثاً: الكاربوهيدرات|',
    '#z2 دابا نجمعو السعرات',
    '#z3 ديال البروتين والدهون:|',
    '#z4 640_+_576_=_1216 كالوري.|',
    '#z5 نقصوهم من مجموع',
    '#z6 السعرات اليومية:|',
    '#z7 2400_-_1216_=_1184 كالوري.|',
    '#z8 ودابا نقسمو 1184 على 4:|',
    '#z9 1184_÷_4_=_296 غرام كاربوهيدرات.|||',
    '#t1 يعني النتيجة النهائية:||',
    '#t2 البروتين: 160 غرام.|',
    '#t3 الدهون: 64 غرام.|',
    '#t4 الكاربوهيدرات: 296 غرام||',
    '#t5 او هنتا حسبتي المكروز ديالك',
  ];

  // spoken length: numbers take longer than their character count
  const weight = (w) => w.split(' ').reduce((a, part) => {
    if (/^[\d.]+$/.test(part)) return a + 3.5 + 2.4 * part.replace('.', '').length + (part.includes('.') ? 3 : 0);
    if (/^[×÷=+-]$/.test(part)) return a + 4.5;
    return a + part.replace(/[ً-ْ]/g, '').length + 1.5;
  }, 0);

  const keys = {};
  const GROUPS = LINES.map((l, i) => { const m = l.match(/^#(\S+)\s+(.*)$/); keys[m[1]] = i; return m[2]; });
  const T = KIT.buildTimeline(GROUPS, { unit: 0.058, start: 0.5, tail: 1.2, weight });
  const W = (key, wi = 0) => {
    const g = T.groups[keys[key]].words;
    const w = T.words[g[wi < 0 ? g.length + wi : wi]];
    if (!w) throw new Error(`line ${key} has no word #${wi}`);
    return w;
  };
  const S = (key, wi = 0) => W(key, wi).start;
  const E = (key, wi = -1) => W(key, wi).end;
  // split one equation token's time into its parts (a, op, b, =, result)
  const eq = (key, wi = 0) => {
    const w = W(key, wi), d = w.end - w.start;
    return [0, 0.2, 0.32, 0.55, 0.68].map((f) => +(w.start + d * f).toFixed(3));
  };

  const eqSplit = (key, wi) => {
    const a = W(key, wi).start, w = W(key, wi + 1), d = w.end - w.start;
    return [a, ...[0, 0.25, 0.5, 0.65].map((f) => +(w.start + d * f).toFixed(3))];
  };
  const c = {
    // scenes (start times)
    s1: 0, s2: S('e1'), s3: S('m1'), s4: S('g0'), s5: S('c1'), s6: S('b1'), s7: S('r1'), s8: S('h1'),
    s9: S('p1'), s10: S('f1'), s11: S('k1'), s12: S('q1'), s13: S('n1'), s14: S('x1'), s15: S('y1'),
    s16: S('z1'), s17: S('t1'), end: E('t5'),
    // details
    weigh: S('w1', 1), x30: S('w2', 2),
    kg80: S('e2'), eq1: eq('e3'), kcal1: S('e3', 1),
    est: S('m1', 2), keep: S('m2', 1),
    goal: S('g0', 1),
    cutTag: S('c2'), cutMinus: [S('c3', 2), S('c3', 4)], cutRange: [S('c5', 1), S('c5', 3)],
    bulkTag: S('b2'), bulkPlus: [S('b3', 2), S('b3', 4)], bulkRange: [S('b5', 1), S('b5', 3)],
    recomp: S('r1', 3), recompFat: S('r2', 1), near: S('r3', 1), maint: S('r4'), focusP: S('r5', 2), focusR: S('r6', 0),
    q3: S('h1', 2), macros: [S('h1', 3), S('h2', 0), S('h2', 1)], key: S('h3', 1),
    pTag: S('p1'), pRange: S('p2', 2), pPer: S('p3', 1), pEq: eqSplit('p4', 1), pRes: S('p5'),
    fTag: S('f1'), fRange: S('f2', 1), fPer: S('f3'), fEq: eqSplit('f4', 1), fRes: S('f5'),
    kTag: S('k1'), kP: S('k2', 3), kF: S('k2', 4), kLeft: S('k3', 3), kTo: S('k4', 1),
    rule: S('q1'), ruleP: S('q2', 3), ruleC: S('q3', 4), ruleF: S('q4', 4),
    nQ: S('n1'), nFirst: S('n2', 1), nFrom: S('n3', 2), person: S('n4', 4), pKg: S('n5', 1), pKcal: S('n6', 1),
    xTag: S('x1'), xEq: eq('x2'), xKnow: S('x3'), xEq2: eq('x4'),
    yTag: S('y1'), yEq: eq('y2'), yKnow: S('y3'), yEq2: eq('y4'),
    zTag: S('z1'), zSum: S('z2', 1), zEq1: eq('z4'), zSub: S('z5'), zEq2: eq('z7'), zDiv: S('z8', 2), zEq3: eq('z9'),
    tTag: S('t1', 1), tP: S('t2'), tF: S('t3'), tC: S('t4'), tDone: S('t5', 1),
  };

  // ---- sound design ----
  const pop = (at, p = 1, gain = 0.5) => ({ type: 'pop', at, p, gain });
  const click = (at, p = 1.2) => ({ type: 'tick', at, gain: 0.3, p });
  const whoosh = (at, gain = 0.4) => ({ type: 'whoosh', at: at - 0.12, gain, dur: 0.32 });
  const impact = (at, gain = 0.55) => ({ type: 'thud', at, gain });
  const ding = (at, p = 1568.0, gain = 0.3) => ({ type: 'ding', at, p, gain });
  const eqSfx = (e, big = false) => [click(e[0]), click(e[1], 1.5), click(e[2]), click(e[3], 1.5), ...(big ? [impact(e[4], 0.5), ding(e[4] + 0.05, 1760.0, 0.26)] : [pop(e[4], 1.35, 0.55)])];
  const scenes = ['s2', 's3', 's4', 's5', 's6', 's7', 's8', 's9', 's10', 's11', 's12', 's13', 's14', 's15', 's16', 's17'];
  const sfx = [
    ...scenes.map((k) => whoosh(c[k])),
    // 1 weigh
    impact(0.15, 0.4), ...Array.from({ length: 8 }, (_, i) => click(0.35 + i * 0.09, 1 + i * 0.05)), pop(c.x30, 1.3, 0.6),
    // 2 calculator
    pop(c.kg80, 1.0), ...eqSfx(c.eq1, true), pop(c.kcal1, 1.2, 0.4),
    // 3 maintenance
    pop(c.est, 1.0), ding(c.keep, 1318.5, 0.28),
    // 4 goal
    impact(c.goal, 0.55),
    // 5 cut
    pop(c.cutTag, 1.2), ...c.cutMinus.map((t) => ({ type: 'rep', at: t, gain: 0.35, p: -4 })), { type: 'drain', at: c.cutRange[0] - 0.3, gain: 0.12, dur: 0.45 }, impact(c.cutRange[0], 0.4), pop(c.cutRange[1], 1.3),
    // 6 bulk
    pop(c.bulkTag, 1.2), ...c.bulkPlus.map((t) => ({ type: 'rep', at: t, gain: 0.35, p: 7 })), { type: 'fill', at: c.bulkRange[0] - 0.35, gain: 0.12, dur: 0.45 }, impact(c.bulkRange[0], 0.4), pop(c.bulkRange[1], 1.3),
    // 7 recomp
    pop(c.recomp, 1.0), pop(c.recompFat, 0.9), pop(c.maint, 1.2), pop(c.focusP, 1.3), pop(c.focusR, 1.45),
    // 8 macros intro
    ...c.macros.map((t, i) => pop(t, 1.0 + i * 0.15, 0.55)), impact(c.key, 0.65), { type: 'whoosh', at: c.key - 0.05, gain: 0.3, dur: 0.2 },
    // 9 protein
    pop(c.pTag, 1.0, 0.6), click(c.pRange), click(c.pRange + 0.4, 1.4), pop(c.pPer, 1.2, 0.4), ...eqSfx(c.pEq), ding(c.pRes, 1568.0, 0.24),
    // 10 fat
    pop(c.fTag, 1.0, 0.6), click(c.fRange), click(c.fRange + 0.4, 1.4), pop(c.fPer, 1.2, 0.4), ...eqSfx(c.fEq), ding(c.fRes, 1568.0, 0.24),
    // 11 carbs
    pop(c.kTag, 1.0, 0.6), pop(c.kP, 1.1, 0.45), pop(c.kF, 1.2, 0.45), { type: 'fill', at: c.kLeft, gain: 0.12, dur: 0.6 }, pop(c.kTo, 1.35, 0.5),
    // 12 rule
    impact(c.rule, 0.45), pop(c.ruleP, 1.1), pop(c.ruleC, 1.2), pop(c.ruleF, 1.35), ding(c.ruleF + 0.1, 2093.0, 0.24),
    // 13 setup
    pop(c.nQ, 1.0), pop(c.nFirst, 1.2, 0.45), pop(c.person, 1.0), click(c.pKg), click(c.pKcal, 1.4),
    // 14-16 calculations
    pop(c.xTag, 1.0, 0.55), ...eqSfx(c.xEq), pop(c.xKnow, 1.2, 0.35), ...eqSfx(c.xEq2, true),
    pop(c.yTag, 1.0, 0.55), ...eqSfx(c.yEq), pop(c.yKnow, 1.2, 0.35), ...eqSfx(c.yEq2, true),
    pop(c.zTag, 1.0, 0.55), pop(c.zSum, 1.1, 0.4), ...eqSfx(c.zEq1), pop(c.zSub, 1.1, 0.4), ...eqSfx(c.zEq2), pop(c.zDiv, 1.1, 0.4), ...eqSfx(c.zEq3, true),
    // 17 result
    impact(c.tTag, 0.5), pop(c.tP, 1.0, 0.6), pop(c.tF, 1.15, 0.6), pop(c.tC, 1.3, 0.6), ding(c.tDone, 2093.0, 0.42), impact(c.tDone, 0.35),
  ];

  // math used on screen (all from the script) — checked here so a typo fails the build
  const M = { kg: 80, kcal: 80 * 30, cut: [2400 - 500, 2400 - 300], bulk: [2400 + 200, 2400 + 300], p: 80 * 2, f: 80 * 0.8,
    pK: 160 * 4, fK: 64 * 9, pf: 640 + 576, left: 2400 - 1216, c: 1184 / 4 };
  const want = { kcal: 2400, cut: [1900, 2100], bulk: [2600, 2700], p: 160, f: 64, pK: 640, fK: 576, pf: 1216, left: 1184, c: 296 };
  if (JSON.stringify(Object.fromEntries(Object.keys(want).map((k) => [k, M[k]]))) !== JSON.stringify(want)) throw new Error('math check failed');

  const TL = { FPS: 30, DURATION: T.DURATION, OUT: 'macros-calculator.mp4', words: T.words, groups: T.groups, cues: c, sfx,
    music: { bpm: 100, gain: 0.07 } };
  if (typeof module !== 'undefined' && module.exports) module.exports = TL;
  else root.TL = TL;
})(typeof window !== 'undefined' ? window : globalThis);
