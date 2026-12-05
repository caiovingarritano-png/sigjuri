# Exemplo de stories 1080x1920 (navy). Uso: python3 stories_exemplo.py <pasta_de_saida>
# Os espaços .slot ficam vazios para o Dr. Caio colar enquete/caixinha no app.
import os, sys
D=sys.argv[1] if len(sys.argv)>1 else 'POSTS/stories'; os.makedirs(D,exist_ok=True)
CSS='''*{margin:0;padding:0;box-sizing:border-box}body{width:1080px;height:1920px;overflow:hidden;background:linear-gradient(160deg,#12294D,#0A1B32);color:#F3EEE2;font-family:'Liberation Sans',sans-serif;position:relative}
.globe{position:absolute;top:-120px;right:-260px;opacity:.13}.frame{position:absolute;inset:34px;border:1.5px solid rgba(201,162,75,.5)}
.logo{position:absolute;top:250px;left:0;right:0;text-align:center;font-family:'Liberation Serif',serif;font-size:36px;letter-spacing:7px}
.content{position:absolute;left:110px;right:110px;top:380px;text-align:center}
.pill{display:inline-block;border:1.5px solid #C9A24B;border-radius:40px;padding:12px 28px;color:#C9A24B;font-size:24px;letter-spacing:5px;font-weight:bold}
h1{font-family:'Liberation Serif',serif;font-weight:normal;font-size:80px;line-height:1.12;margin-top:50px}h1 em{color:#C9A24B}
p{font-size:38px;line-height:1.45;color:rgba(243,238,226,.88);margin-top:40px}p b{color:#F3EEE2}
.slot{margin:70px auto 0;width:640px;height:260px;border:none;border-radius:30px;display:flex;align-items:center;justify-content:center;color:transparent;font-size:26px;letter-spacing:3px}
.div{width:86px;height:4px;background:#C9A24B;margin:50px auto 0;border-radius:2px}'''
G='<svg class="globe" width="900" height="900" viewBox="0 0 200 200" fill="none" stroke="#C9A24B" stroke-width=".7"><circle cx="100" cy="100" r="95"/><ellipse cx="100" cy="100" rx="45" ry="95"/><ellipse cx="100" cy="100" rx="80" ry="95"/><line x1="5" y1="100" x2="195" y2="100"/><path d="M14 55 H186 M14 145 H186 M40 25 H160 M40 175 H160"/></svg>'
S=[
 '<div class="pill">ENQUETE</div><h1>Você sabe quando vence a sua <em>RNM?</em></h1><div class="slot">ENQUETE</div>',
 '<div class="pill">DICA</div><h1>Olhe a data <em>hoje.</em></h1><div class="div"></div><p>Com residência por prazo indeterminado, a carteira vale <b>9 anos</b>. Quem completa <b>60 anos</b> até o vencimento passa a ter validade indeterminada.</p>',
 '<div class="pill">NO FEED</div><h1>Explicamos tudo no <em>post de terça.</em></h1><div class="slot">POST</div>',
 '<div class="pill">CAIXINHA</div><h1>Qual sua dúvida sobre <em>morar fora</em> ou <em>morar no Brasil?</em></h1><p>As mais comuns viram post.</p><div class="slot">CAIXINHA</div>',
]
for i,b in enumerate(S,1):
    open(f'{D}/story{i}.html','w').write(f'<!DOCTYPE html><html><head><meta charset="utf-8"><style>{CSS}</style></head><body>{G}<div class="frame"></div><div class="logo">garritano.legal</div><div class="content">{b}</div></body></html>')
