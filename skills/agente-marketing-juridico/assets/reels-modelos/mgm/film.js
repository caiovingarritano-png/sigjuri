(function () {
  const U = globalThis.U, G = globalThis.G, S = globalThis.SCORE, Studio = globalThis.Studio;
  const { BEAT, ev } = S; const { clamp, lerp, ease } = U;
  const W = G.W, H = G.H, CX = W / 2;
  const NAVY = '#12294D', GOLD = '#B38B36', GOLDL = '#C9A24B', WHITE = '#FFFFFF', SOFT = 'rgba(18,41,77,0.72)';
  const SERIF = 'Garritano Serif', SANS = 'Inter';
  const fade = (t, t0, d = 0.3) => clamp((t - t0) / d);
  const out = (t, t1, d = 0.25) => 1 - clamp((t - (t1 - d)) / d);
  const rise = (t, t0) => (1 - ease.outCubic(fade(t, t0, 0.45))) * 50;
  const txt = (ctx, s, y, o) => G.text(ctx, s, CX, y, Object.assign({ align: 'center', boil: 0 }, o));
  function bg(ctx, t) {
    ctx.fillStyle = WHITE; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.globalAlpha = 0.07; ctx.strokeStyle = NAVY; ctx.lineWidth = 2.2;
    const gx = W + 60, gy = 330, R = 420; ctx.beginPath(); ctx.arc(gx, gy, R, 0, Math.PI * 2); ctx.stroke();
    for (let k = 0; k < 4; k++) { const ph = (t * 0.05 + k / 4) % 1; const rx = Math.abs(Math.cos(ph * Math.PI)) * R; ctx.beginPath(); ctx.ellipse(gx, gy, Math.max(rx, 1), R, 0, 0, Math.PI * 2); ctx.stroke(); }
    for (const f of [-0.6, -0.3, 0, 0.3, 0.6]) { const y = gy + f * R, hw = Math.sqrt(1 - f * f) * R; ctx.beginPath(); ctx.moveTo(gx - hw, y); ctx.lineTo(gx + hw, y); ctx.stroke(); }
    ctx.restore();
    ctx.save(); ctx.strokeStyle = 'rgba(18,41,77,0.18)'; ctx.lineWidth = 2; ctx.strokeRect(34, 34, W - 68, H - 68); ctx.restore();
    txt(ctx, 'MGM', S.SAFE.y + 50, { size: 54, fam: SERIF, color: NAVY });
    txt(ctx, 'L E G A L   C O N N E C T I O N', S.SAFE.y + 88, { size: 20, fam: SANS, color: NAVY });
  }
  function pair(ctx, t, t0, t1, pt, es, y, size) {
    const a = fade(t, t0) * out(t, t1); if (a <= 0) return; const d = rise(t, t0);
    pt.forEach((l, i) => txt(ctx, l, y + d + i * size * 1.15, { size, fam: SERIF, color: NAVY, alpha: a }));
    const y2 = y + d + pt.length * size * 1.15 + 50;
    es.forEach((l, i) => txt(ctx, l, y2 + i * size * 0.95, { size: size * 0.8, fam: SERIF, color: GOLD, alpha: a }));
  }
  function step(ctx, t, t0, t1, n, pt, es, note) {
    const a = fade(t, t0, 0.05) * out(t, t1); if (a <= 0) return;
    const p = ease.outBack(clamp((t - t0) / 0.3), 2.5);
    ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = NAVY; ctx.beginPath(); ctx.arc(CX, 560, 80 * lerp(0.6, 1, p), 0, Math.PI * 2); ctx.fill(); ctx.restore();
    txt(ctx, String(n), 590, { size: 90, fam: SERIF, color: WHITE, alpha: a });
    pt.forEach((l, i) => txt(ctx, l, 760 + i * 74, { size: 62, fam: SERIF, color: NAVY, alpha: a }));
    const y2 = 760 + pt.length * 74 + 40;
    es.forEach((l, i) => txt(ctx, l, y2 + i * 58, { size: 48, fam: SERIF, color: GOLD, alpha: a }));
    if (note) txt(ctx, note, y2 + es.length * 58 + 40, { size: 30, fam: SANS, color: SOFT, alpha: a });
  }
  function scene(ctx, t) {
    pair(ctx, t, ev.title, ev.tres, ['Executivo estrangeiro', 'vindo ao Brasil?'], ['¿Ejecutivo extranjero', 'viniendo a Brasil?'], 600, 80);
    let a = fade(t, ev.tres) * out(t, ev.p1);
    if (a > 0) { const d = rise(t, ev.tres); txt(ctx, '3', 760 + d, { size: 320, fam: SERIF, color: GOLDL, alpha: a }); txt(ctx, 'passos · pasos', 880 + d, { size: 60, fam: SERIF, color: NAVY, alpha: a }); }
    step(ctx, t, ev.p1, ev.p2, 1, ['A empresa pede a', 'autorização de residência'], ['La empresa solicita la', 'autorización de residencia'], 'Ministério da Justiça · MigranteWeb');
    step(ctx, t, ev.p2, ev.p3, 2, ['O profissional tira o visto', 'no consulado do Brasil'], ['El profesional tramita la visa', 'en el consulado de Brasil'], 'visto temporário · visa temporal');
    step(ctx, t, ev.p3, ev.end, 3, ['Chegou? Registro na', 'Polícia Federal em 90 dias'], ['¿Llegó? Registro ante la', 'Policía Federal en 90 días'], 'Decreto 9.199/2017');
    a = fade(t, ev.end);
    if (a > 0) {
      const p = ease.outBack(clamp((t - ev.end) / 0.4), 2);
      txt(ctx, 'Sua empresa vai contratar', 600, { size: 64, fam: SERIF, color: NAVY, alpha: a });
      txt(ctx, 'alguém de fora?', 680, { size: 64, fam: SERIF, color: NAVY, alpha: a });
      const bw = 640 * lerp(0.8, 1, p), by = 760;
      ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = NAVY; ctx.beginPath(); ctx.roundRect(CX - bw / 2, by, bw, 110, 55); ctx.fill(); ctx.restore();
      txt(ctx, 'Envie para o RH · Envíalo a RH', by + 68, { size: 36, fam: SANS, weight: 800, color: WHITE, alpha: a });
      txt(ctx, '@garritano.legal × @mgmlegalconnection', 960, { size: 28, fam: SANS, color: SOFT, alpha: a });
    }
  }
  Studio.film({
    async init() { await Studio.loadFont(SERIF, 'assets/LiberationSerif-Regular.ttf', '400'); },
    draw(ctx, t) { bg(ctx, t); ctx.save(); ctx.translate(0, 120); scene(ctx, t); ctx.restore(); },
    post: { paper: 0.05, vignette: 0.08, grain: 0.02 },
  });
})();
