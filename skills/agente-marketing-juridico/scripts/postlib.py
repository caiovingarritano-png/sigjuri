# Modelos de slide 1080x1350.
# navy(slides, pasta)  -> identidade @garritano.legal (navy + dourado, PT)
# white(slides, pasta) -> identidade MGM (branco + navy, PT/ES), rodapé com a collab
# Cada item de 'slides' é o HTML interno do bloco .content (pill, h1/h2, div, p, btn, src).
# Depois renderize: node render_slides.js <pasta>   (gera slideNN.png)
import os, html
GLOBE_NAVY='<svg class="globe" width="760" height="760" viewBox="0 0 200 200" fill="none" stroke="{c}" stroke-width=".7"><circle cx="100" cy="100" r="95"/><ellipse cx="100" cy="100" rx="45" ry="95"/><ellipse cx="100" cy="100" rx="80" ry="95"/><line x1="5" y1="100" x2="195" y2="100"/><path d="M14 55 H186 M14 145 H186 M40 25 H160 M40 175 H160"/></svg>'
SCALE='<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#C9A24B" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18M7 21h10M5 7h14M5 7l-3 6a3 3 0 0 0 6 0L5 7zM19 7l-3 6a3 3 0 0 0 6 0l-3-6z"/></svg>'
GLOBEICON='<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#C9A24B" stroke-width="1.5"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></svg>'

NAVY_CSS='''*{margin:0;padding:0;box-sizing:border-box}
body{width:1080px;height:1350px;overflow:hidden;background:linear-gradient(160deg,#12294D,#0A1B32);color:#F3EEE2;font-family:'Liberation Sans',sans-serif;position:relative}
.globe{position:absolute;top:-170px;right:-200px;opacity:.13}
.frame{position:absolute;inset:34px;border:1.5px solid rgba(201,162,75,.55)}
.c{position:absolute;width:46px;height:46px;border-color:#C9A24B;border-style:solid}.tl{top:24px;left:24px;border-width:4px 0 0 4px}.br{bottom:24px;right:24px;border-width:0 4px 4px 0}
.logo{position:absolute;top:96px;left:100px;display:flex;align-items:center;gap:16px;font-family:'Liberation Serif',serif;font-size:30px;letter-spacing:6px}
.content{position:absolute;left:100px;right:100px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center}
.pill{align-self:flex-start;border:1.5px solid #C9A24B;border-radius:40px;padding:12px 28px;color:#C9A24B;font-size:22px;letter-spacing:5px;font-weight:bold}
h1{font-family:'Liberation Serif',serif;font-weight:normal;font-size:78px;line-height:1.1;margin-top:44px}
h1 em,h2 em{color:#C9A24B}
h2{font-family:'Liberation Serif',serif;font-weight:normal;font-size:64px;line-height:1.12;margin-top:40px}
.div{width:86px;height:4px;border-radius:2px;background:#C9A24B;margin:44px 0 40px}
p{font-size:34px;line-height:1.42;color:rgba(243,238,226,.88)} p b{color:#F3EEE2}
.src{margin-top:40px;font-size:23px;color:rgba(243,238,226,.6)}
.btn{align-self:flex-start;margin-top:46px;background:#C9A24B;color:#12294D;font-weight:bold;font-size:32px;padding:24px 44px;border-radius:60px}
.foot{position:absolute;bottom:80px;left:100px;right:100px;display:flex;justify-content:space-between;font-size:22px;color:rgba(243,238,226,.65)}'''

WHITE_CSS='''*{margin:0;padding:0;box-sizing:border-box}
body{width:1080px;height:1350px;overflow:hidden;background:#fff;color:#12294D;font-family:'Liberation Sans',sans-serif;position:relative}
.globe{position:absolute;top:-160px;right:-210px;opacity:.07}
.frame{position:absolute;inset:34px;border:1.5px solid rgba(18,41,77,.18)}
.top{position:absolute;top:92px;left:0;right:0;text-align:center}
.brand{font-family:'Liberation Serif',serif;font-size:42px;letter-spacing:10px}.brand2{font-size:16px;letter-spacing:7px;margin-top:4px}
.content{position:absolute;left:100px;right:100px;top:200px;bottom:150px;display:flex;flex-direction:column;justify-content:center;text-align:center}
.pill{align-self:center;border:1.5px solid #12294D;border-radius:30px;padding:5px 20px;font-size:19px;letter-spacing:4px;font-weight:bold}
.pill.es{border-color:#C9A24B;color:#B38B36}
.step{font-size:22px;letter-spacing:5px;color:#B38B36;font-weight:bold;margin-bottom:24px}
h1{font-family:'Liberation Serif',serif;font-weight:normal;font-size:66px;line-height:1.1;margin:22px 0 18px}
h2{font-family:'Liberation Serif',serif;font-style:italic;font-weight:normal;font-size:52px;line-height:1.12;color:#B38B36;margin:20px 0 16px}
p{font-size:29px;line-height:1.4;color:rgba(18,41,77,.8)} p b{color:#12294D} p.es{font-style:italic}
.div{display:flex;align-items:center;gap:22px;justify-content:center;margin:36px 0 30px}.div span{width:150px;height:2px;background:#C9A24B}
.src{margin-top:30px;font-size:20px;color:rgba(18,41,77,.55)}
.btn{align-self:center;margin-top:34px;background:#12294D;color:#fff;font-weight:bold;font-size:28px;padding:20px 40px;border-radius:60px}
.foot{position:absolute;bottom:72px;left:90px;right:90px;display:flex;justify-content:space-between;font-size:21px;color:rgba(18,41,77,.6)}'''

def navy(slides, outdir):
    os.makedirs(outdir, exist_ok=True); n=len(slides)
    for i,body in enumerate(slides,1):
        doc=f'''<!DOCTYPE html><html><head><meta charset="utf-8"><style>{NAVY_CSS}</style></head><body>{GLOBE_NAVY.format(c="#C9A24B")}<div class="frame"></div><div class="c tl"></div><div class="c br"></div>
<div class="logo">{SCALE}<span>garritano.legal</span></div><div class="content">{body}</div>
<div class="foot"><span>@garritano.legal · Direito Imigratório</span><span>{i:02d} / {n:02d}</span></div></body></html>'''
        open(f'{outdir}/slide{i:02d}.html','w').write(doc)

def white(slides, outdir):
    os.makedirs(outdir, exist_ok=True); n=len(slides)
    for i,body in enumerate(slides,1):
        doc=f'''<!DOCTYPE html><html><head><meta charset="utf-8"><style>{WHITE_CSS}</style></head><body>{GLOBE_NAVY.format(c="#12294D")}<div class="frame"></div>
<div class="top"><div class="brand">MGM</div><div class="brand2">LEGAL CONNECTION</div></div><div class="content">{body}</div>
<div class="foot"><span>@garritano.legal × @mgmlegalconnection</span><span>{"arraste · desliza →" if i<n else "salve · guarda"}  {i:02d}/{n:02d}</span></div></body></html>'''
        open(f'{outdir}/slide{i:02d}.html','w').write(doc)

DIVW=f'<div class="div"><span></span>{GLOBEICON}<span></span></div>'
