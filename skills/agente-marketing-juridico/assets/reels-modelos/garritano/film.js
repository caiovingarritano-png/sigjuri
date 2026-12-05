(function () {
  const U = globalThis.U, G = globalThis.G, S = globalThis.SCORE, Studio = globalThis.Studio;
  const { BEAT, ev, T } = S;
  const { clamp, lerp, ease } = U;
  const W = G.W, H = G.H, CX = W / 2;
  const NAVY = '#12294D', NAVY2 = '#0A1B32', GOLD = '#C9A24B', IVORY = '#F3EEE2';
  const SERIF = 'Garritano Serif', SANS = 'Inter';
  const fade = (t, t0, d = 0.3) => clamp((t - t0) / d);
  const out = (t, t1, d = 0.25) => 1 - clamp((t - (t1 - d)) / d);
  const rise = (t, t0) => (1 - ease.outCubic(fade(t, t0, 0.45))) * 50;
  const txt = (ctx, s, y, o) => G.text(ctx, s, CX, y, Object.assign({ align: 'center', boil: 0 }, o));

  function bg(ctx, t) {
    const g = ctx.createLinearGradient(0, 0, W * 0.35, H); g.addColorStop(0, NAVY); g.addColorStop(1, NAVY2);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.globalAlpha = 0.12; ctx.strokeStyle = GOLD; ctx.lineWidth = 2.2;
    const gx = W + 60, gy = 330, R = 420; ctx.beginPath(); ctx.arc(gx, gy, R, 0, Math.PI * 2); ctx.stroke();
    for (let k = 0; k < 4; k++) { const ph = (t * 0.05 + k / 4) % 1; const rx = Math.abs(Math.cos(ph * Math.PI)) * R; ctx.beginPath(); ctx.ellipse(gx, gy, Math.max(rx, 1), R, 0, 0, Math.PI * 2); ctx.stroke(); }
    for (const f of [-0.6, -0.3, 0, 0.3, 0.6]) { const y = gy + f * R, hw = Math.sqrt(1 - f * f) * R; ctx.beginPath(); ctx.moveTo(gx - hw, y); ctx.lineTo(gx + hw, y); ctx.stroke(); }
    ctx.restore();
    ctx.save(); ctx.strokeStyle = 'rgba(201,162,75,0.5)'; ctx.lineWidth = 2; ctx.strokeRect(34, 34, W - 68, H - 68);
    ctx.strokeStyle = GOLD; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(24, 84); ctx.lineTo(24, 24); ctx.lineTo(84, 24); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(W - 24, H - 84); ctx.lineTo(W - 24, H - 24); ctx.lineTo(W - 84, H - 24); ctx.stroke(); ctx.restore();
    txt(ctx, 'garritano.legal', S.SAFE.y + 40, { size: 40, fam: SERIF, color: IVORY });
  }
  function div(ctx, y, a) { ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = GOLD; ctx.beginPath(); ctx.roundRect(CX - 43, y, 86, 5, 2.5); ctx.fill(); ctx.restore(); }

  function scene(ctx, t) {
    // 1. gancho
    let a = fade(t, ev.title) * out(t, ev.encurta);
    if (a > 0) {
      const d = rise(t, ev.title);
      txt(ctx, 'Casou com brasileiro,', 560 + d, { size: 86, fam: SERIF, color: IVORY, alpha: a });
      txt(ctx, 'virou brasileiro?', 660 + d, { size: 86, fam: SERIF, color: GOLD, alpha: a });
    }
    // 2. MITO carimbo
    a = fade(t, ev.mito, 0.05) * out(t, ev.encurta);
    if (a > 0) {
      const p = ease.outBack(clamp((t - ev.mito) / 0.25), 3);
      ctx.save(); ctx.globalAlpha = a; ctx.translate(CX, 900); ctx.rotate(-0.08); ctx.scale(lerp(1.8, 1, p), lerp(1.8, 1, p));
      ctx.strokeStyle = GOLD; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(-230, -90, 460, 180, 20); ctx.stroke(); ctx.restore();
      ctx.save(); ctx.translate(CX, 900); ctx.rotate(-0.08); ctx.scale(lerp(1.8, 1, p), lerp(1.8, 1, p));
      G.text(ctx, 'MITO', 0, 40, { size: 120, fam: SANS, weight: 800, color: GOLD, align: 'center', alpha: a, boil: 0 }); ctx.restore();
      txt(ctx, 'Casamento não dá nacionalidade.', 1110, { size: 42, fam: SANS, weight: 700, color: IVORY, alpha: a * fade(t, ev.mito + BEAT, 0.3) });
    }
    // 3. mas encurta: 4 -> 1
    a = fade(t, ev.encurta) * out(t, ev.quem);
    if (a > 0) {
      txt(ctx, 'Mas encurta o caminho.', 520 + rise(t, ev.encurta), { size: 80, fam: SERIF, color: IVORY, alpha: a });
      div(ctx, 580, a);
      const k = clamp((t - ev.count) / 0.15);
      const n = t < ev.count ? '4' : '1';
      const sc = t < ev.count ? 1 : lerp(1.35, 1, ease.outBack(k, 2));
      ctx.save(); ctx.translate(CX, 900); ctx.scale(sc, sc);
      G.text(ctx, n, -60, 70, { size: 300, fam: SERIF, color: GOLD, align: 'center', alpha: a, boil: 0 });
      G.text(ctx, n === '1' ? 'ano' : 'anos', 140, 70, { size: 90, fam: SERIF, color: GOLD, align: 'center', alpha: a, boil: 0 }); ctx.restore();
      if (t >= ev.count && t < ev.count + 0.5) G.rays(ctx, CX, 860, { n: 14, r0: 230, r1: 330, color: GOLD, lw: 4, alpha: (1 - (t - ev.count) / 0.5) * 0.8 });
      txt(ctx, 'de residência para pedir', 1080, { size: 40, fam: SANS, color: IVORY, alpha: a });
      txt(ctx, 'a naturalização', 1135, { size: 40, fam: SANS, color: IVORY, alpha: a });
    }
    // 4. quem
    a = fade(t, ev.quem) * out(t, ev.extra);
    if (a > 0) {
      const d = rise(t, ev.quem);
      txt(ctx, 'Vale para quem tem', 560 + d, { size: 76, fam: SERIF, color: IVORY, alpha: a });
      txt(ctx, 'cônjuge, companheiro', 660 + d, { size: 76, fam: SERIF, color: GOLD, alpha: a });
      txt(ctx, 'ou filho brasileiro.', 750 + d, { size: 76, fam: SERIF, color: GOLD, alpha: a });
      txt(ctx, 'Lei 13.445/2017, art. 66', 900, { size: 32, fam: SANS, color: 'rgba(243,238,226,0.65)', alpha: a });
    }
    // 5. detalhe
    a = fade(t, ev.extra) * out(t, ev.end);
    if (a > 0) {
      const d = rise(t, ev.extra);
      txt(ctx, 'Um detalhe:', 520 + d, { size: 70, fam: SERIF, color: GOLD, alpha: a });
      txt(ctx, 'o casal não pode estar', 640 + d, { size: 64, fam: SERIF, color: IVORY, alpha: a });
      txt(ctx, 'separado, nem de fato,', 725 + d, { size: 64, fam: SERIF, color: IVORY, alpha: a });
      txt(ctx, 'quando a naturalização', 810 + d, { size: 64, fam: SERIF, color: IVORY, alpha: a });
      txt(ctx, 'é concedida.', 895 + d, { size: 64, fam: SERIF, color: IVORY, alpha: a });
    }
    // 6. CTA
    a = fade(t, ev.end);
    if (a > 0) {
      const p = ease.outBack(clamp((t - ev.end) / 0.4), 2);
      txt(ctx, 'Conhece um casal', 560, { size: 76, fam: SERIF, color: IVORY, alpha: a });
      txt(ctx, 'nessa situação?', 650, { size: 76, fam: SERIF, color: GOLD, alpha: a });
      const bw = 600 * lerp(0.8, 1, p), by = 760;
      ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = GOLD; ctx.beginPath(); ctx.roundRect(CX - bw / 2, by, bw, 110, 55); ctx.fill(); ctx.restore();
      txt(ctx, 'Manda para eles  →', by + 70, { size: 44, fam: SANS, weight: 800, color: NAVY, alpha: a });
      txt(ctx, '@garritano.legal · Direito Imigratório', 960, { size: 30, fam: SANS, color: 'rgba(243,238,226,0.75)', alpha: a });
    }
  }
  Studio.film({
    async init() { await Studio.loadFont(SERIF, 'assets/LiberationSerif-Regular.ttf', '400'); },
    draw(ctx, t) { bg(ctx, t); ctx.save(); ctx.translate(0, 170); scene(ctx, t); ctx.restore(); },
    post: { paper: 0.12, vignette: 0.25, grain: 0.03 },
  });
})();
