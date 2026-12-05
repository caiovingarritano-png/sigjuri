(function () {
  const node = typeof require !== 'undefined';
  const U = node ? require('./engine/util') : globalThis.U;
  const MU = node ? require('./engine/music') : globalThis.MUSIC;
  const { m, makeClock, placeBar, makeChords } = MU;
  const FPS = 30;
  const FORMAT = U.pickFormat('9:16');
  const [W, H] = U.formatSize(FORMAT);
  const SAFE = U.safeArea(W, H);
  const WIDE = W / H > 1.2;
  const STYLE = 'paper';
  const clock = makeClock({ bpm: 100, offset: 0.3 });
  const { T, BEAT } = clock;
  const DURATION = T(7) + 1.8;
  const S = { hook: [0, T(1)], mito: [T(1), T(2)], encurta: [T(2), T(4)], quem: [T(4), T(5)], extra: [T(5), T(6)], outro: [T(6), DURATION] };
  const { chords, chordAt } = makeChords(clock, {
    D: { notes: ['F#3', 'A3', 'D4'], bass: 'D2' }, Bm: { notes: ['F#3', 'B3', 'D4'], bass: 'B1' },
    G: { notes: ['G3', 'B3', 'D4'], bass: 'G1' }, A: { notes: ['E3', 'A3', 'C#4'], bass: 'A1' },
    Dmaj7: { notes: ['F#3', 'A3', 'C#4', 'E4'], bass: 'D2' },
  }, [[0, 0, 4, 'Bm'], [1, 0, 4, 'G'], [2, 0, 4, 'D'], [3, 0, 4, 'A'], [4, 0, 4, 'Bm'], [5, 0, 4, 'G'], [6, 0, 4, 'Dmaj7'], [7, 0, 4, 'Dmaj7']]);
  const ev = { title: T(0, 0.5), mito: T(1), encurta: T(2), count: T(3), quem: T(4), extra: T(5), end: T(6) };
  const intro = [...placeBar(clock, [['B4', 0, 2], ['F#4', 2, 2], ['D4', 4, 2], ['F#4', 6, 2]], 0, 12)];
  const outroNotes = [...placeBar(clock, [['D5', 0, 1], ['E5', 1, 1], ['F#5', 2, 2], ['A5', 4, 4]], 5, 12), { t: T(6), dur: 2.4, midi: m('D6') }];
  const markers = { mito: { t: ev.mito, sync: 'av' }, count: { t: ev.count, sync: 'av' }, end: { t: ev.end, sync: 'av' }, encurta: ev.encurta, quem: ev.quem, extra: ev.extra };
  const SCORE = { FPS, FORMAT, W, H, SAFE, WIDE, STYLE, DURATION, clock, T, BEAT, S, m, chords, chordAt, ev, markers, intro, outroNotes };
  if (node) module.exports = SCORE; else globalThis.SCORE = SCORE;
})();
