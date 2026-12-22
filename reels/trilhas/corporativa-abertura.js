const path = require('path');
const { SR, Bus, reverb } = require('./engine/audio/dsp');
const I = require('./engine/audio/instruments'); const MIX = require('./engine/audio/mix');
const DUR = 29, BPM = 100, B = 60 / BPM, BAR = 4 * B, G0 = 1.3, G1 = 23.0;
const N = Math.ceil(DUR * SR); const bus = () => new Bus(N);
const drums = bus(), bass = bus(), str = bus(), brass = bus(), fx = bus(), verb = bus();
const n = s => ({C:0,D:2,E:4,F:5,G:7,A:9,B:11})[s[0]] + 12 * (+s.slice(-1) + 1) + (s.includes('b') ? -1 : 0);
// Dm - Bb - F - C : neutral, cinematic corporate
const CH = [ {r:'D2', v:['D3','F3','A3','D4']}, {r:'Bb1', v:['D3','F3','Bb3','D4']}, {r:'F2', v:['C3','F3','A3','C4']}, {r:'C2', v:['C3','E3','G3','C4']} ];
const st = (b, midi, t, dur, g, o) => { const s = I.strings(midi, dur, o); b.addStereo(s.L, s.R, t, g); };
// intro: low strings swell + reverse-like riser + timpani roll into the hook
for (const v of CH[0].v) st(str, n(v), 0, G0 + 0.3, 0.05, { attack: 0.9, bright: 0.4 });
fx.addMono(I.noiseSweep(1.25, 200, 3000, { pink: true }), 0.05, 0.12);
for (let t = 0.5; t < G0; t += 0.07) drums.addMono(I.timpani(n('D2'), { decay: 0.25 }), t, 0.04 + 0.12 * (t / G0));
const K = I.kick({ punch: 0.6, tail: 0.3 }); const kicks = [];
let bar = 0;
for (let t0 = G0; t0 < G1 - 0.01; t0 += BAR, bar++) {
  const c = CH[bar % 4], d = Math.min(BAR, G1 - t0);
  for (const v of c.v) st(str, n(v), t0, d, 0.045, { attack: 0.35, release: 0.6, bright: 0.55 });
  if (bar % 2 === 0) { const s = I.brassNote(n(c.v[0]) - 12, B * 1.5, { bright: 0.5 }); brass.addStereo(s.L, s.R, t0, 0.09); verb.addStereo(s.L, s.R, t0, 0.04); drums.addMono(I.timpani(n(c.r) + 12, { decay: 0.9 }), t0, 0.35); }
  for (let k = 0; k < 8; k++) { const t = t0 + k * B / 2; if (t >= G1) break;
    bass.addMono(I.bass(n(c.r) + 12, B * 0.42, { bright: 0.15, sub: 0.8 }), t, k % 2 ? 0.22 : 0.3);
    if (k % 2 === 0 && bar >= 1) { drums.addMono(K, t, 0.42); kicks.push(t); }
  }
}
for (const t of [3, 8, 13, 18]) fx.addMono(I.noiseSweep(0.6, 300, 2500, { pink: true }), t - 0.55, 0.07);
// ending: big low hit + held chord
fx.addMono(I.subBoom(2.6, 55, 26), G1, 0.55); drums.addMono(I.timpani(n('D2'), { decay: 1.6 }), G1, 0.5);
{ const s = I.brassNote(n('D3'), 1.6, { bright: 0.45 }); brass.addStereo(s.L, s.R, G1, 0.12); verb.addStereo(s.L, s.R, G1, 0.06); }
for (const v of ['D3','A3','D4','F4']) st(str, n(v), G1, 4.6, 0.05, { attack: 0.25, release: 1.4, bright: 0.5 });
MIX.sidechain([bass], kicks, { depth: 0.2 });
const stems = { drums, bass, str, brass, fx, verb: reverb(verb, { room: 0.85, damp: 0.45 }) };
const GAIN = { drums: 0.7, bass: 0.7, str: 1.4, brass: 1, fx: 0.7, verb: 1 };
const mix = MIX.mixdown(stems, GAIN, {}); MIX.highpass(mix, 30); MIX.fadeOut(mix, DUR - 1.8, DUR);
const Mx = MIX.master(mix, 0.7, undefined, { lufs: -14 });
MIX.writeWav(path.join(__dirname, 'out', 'corp2.wav'), mix); console.log('lufs', Mx.lufs);
