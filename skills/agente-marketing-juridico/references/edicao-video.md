# Edição de vídeo gravado (Reels, TikTok, Shorts)

Use quando o Dr. Caio (ou um sócio do MGM) mandar um vídeo gravado: "edita esse vídeo", "legenda esse reels", um arquivo IMG_xxxx.MOV ou .mp4. O trabalho pesado é do plugin **it-reelsmaker**. Esta página diz como usá-lo dentro das regras do escritório.

## 1. Preparar o ambiente (uma vez por conversa)

1. Se o it-reelsmaker não estiver disponível, diga isso em uma linha e ofereça o reels de texto animado (seção "Reels" do SKILL.md). Não finja que editou.
2. Crie a pasta do projeto (por exemplo `/tmp/reels` ou a pasta de trabalho da conversa) e copie para ela `assets/reels-marcas/garritano-legal` e `assets/reels-marcas/mgm`, dentro de `brands/`.
3. Escreva `it-reelsmaker.json` na pasta: `{"project_root": ".", "remotion_dir": "remotion", "assets_dir": "", "face_model": ""}`.
4. Rode `doctor.py` do it-reelsmaker. Se faltar o projeto Remotion: `kit.py new remotion` e `npm install` dentro de `remotion/`.
5. Na conversa, o vídeo chega em `/mnt/user-data/uploads/` (ou no caminho do anexo). Copie para a pasta do projeto.

## 2. Perguntas (só o que faltar, uma por vez)

- Perfil: garritano.legal (navy, PT) ou MGM (branco, PT/ES)?
- É o reels de quinta da grade ou avulso?

Não pergunte estilo, tom ou memes: está tudo nos perfis (`premium`, sem memes, estilo `brand`).

## 3. Edição

- Corte de pausas, gaguejos e frases repetidas.
- Legenda palavra a palavra, grande, legível sem som. No MGM: PT e, abaixo, ES (como um mexicano falaria).
- Gancho escrito nos 2 primeiros segundos, acima da cabeça, nunca sobre o rosto.
- Movimento calmo: só corte e fade. Sem flash, whip, shake, zoom brusco.
- Formatos permitidos do it-reelsmaker: Insight (uma ideia), notícia comentada, passo a passo. **Proibidos: Case study e Testimonial** (OAB).
- Fecho na tela e na fala, se houver: "Ficou com dúvida sobre a sua situação? O link da bio leva ao WhatsApp do escritório." Sem cartão de "agende".
- Toda informação jurídica ou número na tela precisa de fonte conferida (checagem de fatos do SKILL.md). O que não se confirma sai do vídeo, mesmo que ele tenha falado: avise e sugira o corte.
- Sem música embutida. Áudio da fala masterizado a −14 LUFS. Sugira 2 áudios para ele escolher no app.
- Capa 1080×1920 no visual do perfil.

## 4. Imagem e rosto

- "Sem foto do Dr. Caio" vale para foto, avatar e ilustração. **Vídeo gravado por ele é permitido** (o manual prevê "reels falando para a câmera").
- B-roll só com material dele ou cenas desenhadas em código no visual da marca. Nada de banco de imagem ou IA.

## 5. Roteiro para gravar ("me dá um roteiro")

30–45 s: gancho de 3 s com situação concreta, 3 blocos curtos, fecho padrão. Inclua o texto que aparece na tela e a dica de gravação: celular em pé, na altura dos olhos, luz de frente (janela), sem eco, 2 s de silêncio no começo e no fim. Pode errar e repetir a frase: a edição corta.

## 6. TikTok e Shorts

O mesmo MP4 1080×1920 serve. Pelo manual, TikTok e YouTube estão fora da meta desta fase. Se ele pedir, entregue legenda de post mais curta e hashtags próprias. Antes de prometer programação no TikTok, confira se a rede está conectada no Metricool (`getBrandSettings`).

## 7. Entrega

Siga o fluxo normal do SKILL.md: `SendUserFile` com vídeo e capa, legenda do post no texto, pontos a conferir, "aprovado?". Depois do sim: comprimir para menos de 3 MB, subir no Drive, programar como `REEL` com `showReelOnFeed: true` e collab, conferir com `getScheduledPosts`, atualizar `historico.md`.

## 8. Revisões

Se ele pedir uma mudança que vale para todos os vídeos ("legenda maior", "sem gancho"), registre em `historico.md` (Decisões) e no `rules.md` da marca, com data.
