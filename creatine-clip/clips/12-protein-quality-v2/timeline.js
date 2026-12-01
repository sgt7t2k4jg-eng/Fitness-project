// Clip 12 — v2 of clip 11 (same exact script & timing): new look, transitions and sound design (sfx2.py).
(function (root) {
  const base = typeof module !== 'undefined' && module.exports ? require('../11-protein-quality/timeline.js') : root.TL;
  const c = base.cues;
  // transition used to ENTER each scene
  const trans = { s2: 'whip', s3: 'flash', s4: 'zoom', s5: 'split', s6: 'zoom', s7: 'whip', s8: 'split', s9: 'whip' };
  const e = (type, at, gain, extra = {}) => ({ type, at, gain, ...extra });
  const sfx = [
    // opening
    e('riser', 0, 0.35, { dur: 0.5 }), e('flash', 0.45, 0.5),
    // transitions
    ...Object.entries(trans).flatMap(([k, ty]) => {
      const t = c[k];
      if (ty === 'whip') return [e('whip', t - 0.14, 0.75)];
      if (ty === 'zoom') return [e('riser', t - 0.6, 0.35, { dur: 0.6 }), e('whoosh', t - 0.15, 0.6, { dur: 0.4 })];
      if (ty === 'flash') return [e('riser', t - 0.8, 0.45, { dur: 0.8 }), e('flash', t, 0.7), e('boom', t, 0.6)];
      if (ty === 'split') return [e('whoosh', t - 0.12, 0.55, { dur: 0.35, up: false }), e('impact', t + 0.18, 0.35)];
      return [];
    }),
    // 1 digestion
    e('swish', c.animal - 0.05, 0.5, { pan: -0.5 }), e('bubble', c.animal, 0.6, { p: 1.0, pan: -0.5 }),
    e('swish', c.plant - 0.05, 0.5, { pan: 0.5 }), e('bubble', c.plant, 0.6, { p: 1.2, pan: 0.5 }),
    e('rumble', c.digest, 0.45, { dur: 0.9 }), e('impact', c.split, 0.6),
    ...Array.from({ length: 10 }, (_, i) => e('pop', c.split + 0.04 + i * 0.045, 0.35, { p: 0.9 + i * 0.07, pan: (i % 2 ? 1 : -1) * 0.6 })),
    e('impact', c.tag, 0.55), e('glitch', c.tag, 0.25),
    // 2 twenty / nine
    e('impact', c.n20, 0.6), ...Array.from({ length: 20 }, (_, i) => e('type', c.n20 + 0.1 + i * 0.03, 0.35, { pan: ((i % 5) - 2) / 3 })),
    e('boom', c.n9, 0.5), e('ding', c.ess, 0.4, { p: 1760 }),
    e('swish', c.noMake - 0.35, 0.4), e('bubble', c.noMake - 0.3, 0.5), e('glitch', c.noMake, 0.5), e('impact', c.noMake, 0.3),
    e('swish', c.food - 0.05, 0.45), e('bubble', c.food, 0.55, { p: 1.3 }),
    // 3 title (flash + boom already), second word
    e('impact', c.hEn, 0.6),
    // 4 sources
    ...c.foods.map((t, i) => [e('swish', t - 0.06, 0.45, { pan: [0.7, 0, -0.7, 0.4, -0.4][i] }), e('pop', t, 0.55, { p: 0.95 + i * 0.1, pan: [0.7, 0, -0.7, 0.4, -0.4][i] })]).flat(),
    // 5 nine of nine
    ...Array.from({ length: 9 }, (_, i) => e('click', c.all9 + i * 0.07, 0.45, { p: 1 + i * 0.05, pan: Math.sin(i / 9 * Math.PI * 2) * 0.7 })),
    e('impact', c.full, 0.5), e('ding', c.full + 0.02, 0.5, { p: 2093 }),
    e('pop', c.quality, 0.5, { p: 1.1, pan: 0.4 }), e('pop', c.easy, 0.5, { p: 1.3, pan: -0.4 }),
    // 6 leucine
    ...Array.from({ length: 8 }, (_, i) => e('bubble', c.rich + i * 0.04, 0.3, { p: 0.8 + i * 0.06, pan: Math.cos(i) * 0.7 })),
    e('riser', c.leu - 0.7, 0.35, { dur: 0.7 }), e('boom', c.leu, 0.7), e('ding', c.leu + 0.05, 0.45, { p: 1760 }),
    // 7 muscle protein synthesis
    e('swish', c.leuRole - 0.05, 0.4), e('whoosh', c.spark, 0.4, { dur: 0.6 }),
    ...[0, 1, 2].map((i) => e('impact', c.muscle + i * 0.15, 0.3)), e('impact', c.mps, 0.55), e('glitch', c.mps, 0.25),
    // 8 whey
    e('swish', c.whey - 0.05, 0.5), e('impact', c.whey + 0.1, 0.4), e('pop', c.first, 0.45, { p: 1.1, pan: 0.6 }),
    ...[c.milk, c.leu2, c.fast].map((t, i) => [e('whip', t - 0.1, 0.35, { dur: 0.2 }), e('click', t, 0.55, { p: 1 + i * 0.15 })]).flat(),
    e('ding', c.fast + 0.15, 0.45, { p: 2093 }),
    // 9 plant
    e('impact', c.plantT, 0.35), ...[c.lentil, c.chick, c.oat].map((t, i) => e('bubble', t, 0.5, { p: 0.9 + i * 0.12, pan: [0.6, 0, -0.6][i] })),
    e('swish', c.less, 0.4, { dur: 0.5 }), e('swish', c.compare, 0.4, { dur: 0.6 }),
    e('rumble', c.heavy, 0.5, { dur: 1.2 }), e('pop', c.heavy, 0.4, { p: 0.7 }), e('bubble', c.fiber, 0.5, { p: 1.1 }), e('impact', c.end + 0.2, 0.4),
  ];
  const TL = { ...base, OUT: 'protein-quality-v2.mp4', sfx, sfxEngine: 'sfx2.py', trans };
  if (typeof module !== 'undefined' && module.exports) module.exports = TL;
  else root.TL = TL;
})(typeof window !== 'undefined' ? window : globalThis);
