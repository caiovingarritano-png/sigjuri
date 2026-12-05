const path = require('path');
const { SR, Bus, reverb, pingpong } = require('./engine/audio/dsp');
const I = require('./engine/audio/instruments');
const MIX = require('./engine/audio/mix');
const sc = require('./score');
const { T, BEAT, DURATION, m, ev, clock } = sc;
const N = Math.ceil(DURATION * SR); const bus = () => new Bus(N);
const drums = bus(), bass = bus(), pad = bus(), keys = bus(), fx = bus(), verb = bus(), dly = bus();
const K = I.kick(), SH = [I.shaker(1, 15), I.shaker(1, 16)], CL = I.clap(); const kicks = [];
clock.eachStep(1, 6, 8, (t, b, s) => {
  if (s === 0 || s === 4) { drums.addMono(K, t, b >= 2 ? 0.5 : 0.35); kicks.push(t); }
  if (b >= 2 && (s === 2 || s === 6)) { drums.addMono(CL, t, 0.16); verb.addMono(CL, t, 0.1); }
  drums.addMono(SH[s % 2], t, s % 2 ? 0.11 : 0.06, s % 2 ? 0.3 : -0.3);
});
clock.eachStep(1, 6, 4, (t, b, s) => { const c = sc.chordAt(t); if (c) bass.addMono(I.bass(c.bass + 12, BEAT * (s === 0 ? 1.6 : 0.8)), t, 0.38); });
bass.addMono(I.bass(m('D2'), 2.4, { bright: 0.2, sub: 1 }), ev.end, 0.4);
for (const c of sc.chords) for (const n of c.notes) { const { L, R } = I.padNote(n, c.t1 - c.t0, { cutoff: 1300, attack: 0.4, release: 1.4 }); pad.addStereo(L, R, c.t0, 0.08); }
for (const n of sc.intro) { const mb = I.musicBox(n.midi); keys.addMono(mb, n.t, 0.16); verb.addMono(mb, n.t, 0.16); }
for (const n of sc.outroNotes) { const mb = I.musicBox(n.midi); keys.addMono(mb, n.t, 0.2); verb.addMono(mb, n.t, 0.2); dly.addMono(mb, n.t, 0.07); }
fx.addMono(I.thud(90, 0.09), ev.mito, 0.6); fx.addMono(I.crash(18), ev.mito, 0.12);
fx.addMono(I.paperFwip(0.9, 5), ev.encurta - 0.02, 0.3);
const x = I.marimba(m('D5'), { thock: 0 }); keys.addMono(x, ev.count, 0.6); verb.addMono(x, ev.count, 0.25); fx.addMono(I.thud(140, 0.05), ev.count, 0.4);
fx.addMono(I.paperFwip(0.9, 7), ev.quem - 0.02, 0.25); fx.addMono(I.paperFwip(0.9, 9), ev.extra - 0.02, 0.25);
fx.addMono(I.thud(100, 0.07), ev.end, 0.35);
MIX.sidechain([pad, bass], kicks, { depth: 0.3 });
const stems = { drums, bass, pad, keys, fx, verb: reverb(verb, { room: 0.82, damp: 0.35 }), dly: pingpong(dly, BEAT * 0.75, 0.35, 3500) };
const GAIN = { drums: 0.35, bass: 0.6, pad: 2.2, keys: 0.9, fx: 0.8, verb: 1, dly: 1 };
const out = path.join(__dirname, 'out');
const mix = MIX.mixdown(stems, GAIN, {}); MIX.highpass(mix, 25); MIX.fadeOut(mix, DURATION - 1.4, DURATION);
const M = MIX.master(mix, 0.7, undefined, { lufs: process.env.LUFS ? parseFloat(process.env.LUFS) : null });
MIX.writeWav(path.join(out, 'music.wav'), mix);
console.log('wrote music', M.lufs);
