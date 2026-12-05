(function () {
  const node = typeof require !== 'undefined';
  const U = node ? require('./engine/util') : globalThis.U;
  const MU = node ? require('./engine/music') : globalThis.MUSIC;
  const { m, makeClock, placeBar, makeChords } = MU;
  const FPS = 30; const FORMAT = U.pickFormat('9:16'); const [W, H] = U.formatSize(FORMAT);
  const SAFE = U.safeArea(W, H); const WIDE = W / H > 1.2; const STYLE = 'paper';
  const clock = makeClock({ bpm: 96, offset: 0.3 }); const { T, BEAT } = clock;
  const DURATION = T(10) + 1.8;
  const S = { hook: [0, T(2)], tres: [T(2), T(3)], p1: [T(3), T(5)], p2: [T(5), T(7)], p3: [T(7), T(9)], outro: [T(9), DURATION] };
  const { chords, chordAt } = makeChords(clock, {
    D: { notes: ['F#3', 'A3', 'D4'], bass: 'D2' }, Bm: { notes: ['F#3', 'B3', 'D4'], bass: 'B1' },
    G: { notes: ['G3', 'B3', 'D4'], bass: 'G1' }, A: { notes: ['E3', 'A3', 'C#4'], bass: 'A1' }, Dmaj7: { notes: ['F#3', 'A3', 'C#4', 'E4'], bass: 'D2' },
  }, [[0, 0, 4, 'D'], [1, 0, 4, 'A'], [2, 0, 4, 'Bm'], [3, 0, 4, 'G'], [4, 0, 4, 'D'], [5, 0, 4, 'A'], [6, 0, 4, 'Bm'], [7, 0, 4, 'G'], [8, 0, 4, 'A'], [9, 0, 4, 'Dmaj7'], [10, 0, 4, 'Dmaj7']]);
  const ev = { title: T(0, 0.5), tres: T(2), p1: T(3), p2: T(5), p3: T(7), end: T(9) };
  const intro = [...placeBar(clock, [['D5', 0, 2], ['A4', 2, 2], ['F#4', 4, 2], ['A4', 6, 2]], 0, 12)];
  const outroNotes = [...placeBar(clock, [['D5', 0, 1], ['E5', 1, 1], ['F#5', 2, 2], ['A5', 4, 4]], 8, 12), { t: T(9), dur: 2.4, midi: m('D6') }];
  const markers = { p1: { t: ev.p1, sync: 'av' }, p2: { t: ev.p2, sync: 'av' }, p3: { t: ev.p3, sync: 'av' }, tres: ev.tres, end: ev.end };
  const SCORE = { FPS, FORMAT, W, H, SAFE, WIDE, STYLE, DURATION, clock, T, BEAT, S, m, chords, chordAt, ev, markers, intro, outroNotes };
  if (node) module.exports = SCORE; else globalThis.SCORE = SCORE;
})();
