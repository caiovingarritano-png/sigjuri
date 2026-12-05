// Usage: node animate_slide.js in.html out.mp4 [seconds]  — palavras surgindo (fade + subida), mais lento, com grifo
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path'); const { execFileSync } = require('child_process');
(async () => {
  const [inp, outp, secArg] = process.argv.slice(2); const SEC = +(secArg || 9), FPS = 30;
  const tmp = fs.mkdtempSync(path.join(path.dirname(outp), '.frames-'));
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
  await p.goto('file://' + path.resolve(inp));
  await p.evaluate(() => {
    const ease = (x) => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);
    const root = document.querySelector('.content');
    const items = [...root.children];
    // quebra títulos e parágrafos em palavras
    const wrapWords = (el) => {
      const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); const nodes = []; let n; while ((n = w.nextNode())) nodes.push(n);
      const spans = [];
      for (const tn of nodes) {
        const frag = document.createDocumentFragment();
        tn.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
          const s = document.createElement('span'); s.textContent = part; s.style.display = 'inline-block'; s.style.opacity = 0; frag.appendChild(s); spans.push(s);
        });
        tn.parentNode.replaceChild(frag, tn);
      }
      return spans;
    };
    const plan = []; let t0 = 0.3;
    for (const el of items) {
      const tag = el.tagName.toLowerCase();
      if (tag === 'h1' || tag === 'h2' || tag === 'p') {
        const words = wrapWords(el); const gap = tag === 'p' ? 0.05 : 0.11;
        plan.push({ type: 'words', words, t0, gap }); t0 += words.length * gap + 0.45;
      } else if (el.classList.contains('div')) { plan.push({ type: 'grow', el, t0, dur: 0.6 }); t0 += 0.45; }
      else { plan.push({ type: 'fade', el, t0, dur: 0.6 }); t0 += 0.35; }
    }
    const marks = [...root.querySelectorAll('b')];
    marks.forEach((m) => { m.style.backgroundImage = 'linear-gradient(transparent 48%, rgba(201,162,75,0.55) 48%, rgba(201,162,75,0.55) 96%, transparent 96%)'; m.style.backgroundRepeat = 'no-repeat'; m.style.backgroundSize = '0% 100%'; });
    const markT0 = t0 + 0.1;
    window.__setT = (t) => {
      for (const s of plan) {
        if (s.type === 'words') s.words.forEach((w, i) => { const k = ease((t - s.t0 - i * s.gap) / 0.55); w.style.opacity = k; w.style.transform = `translateY(${(1 - k) * 22}px)`; });
        else if (s.type === 'grow') { s.el.style.transform = `scaleX(${ease((t - s.t0) / s.dur)})`; s.el.style.opacity = t > s.t0 ? 1 : 0; }
        else { const k = ease((t - s.t0) / s.dur); s.el.style.opacity = k; s.el.style.transform = `translateY(${(1 - k) * 20}px)`; }
      }
      marks.forEach((m, i) => { const k = ease((t - markT0 - i * 0.45) / 0.6); m.style.backgroundSize = `${Math.max(0, k) * 100}% 100%`; });
    };
  });
  for (let i = 0; i < SEC * FPS; i++) { await p.evaluate((t) => window.__setT(t), i / FPS); await p.screenshot({ path: path.join(tmp, `f${String(i).padStart(4, '0')}.png`) }); }
  await b.close();
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', path.join(tmp, 'f%04d.png'), '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '24', '-preset', 'slow', '-movflags', '+faststart', outp]);
  fs.rmSync(tmp, { recursive: true });
})();
