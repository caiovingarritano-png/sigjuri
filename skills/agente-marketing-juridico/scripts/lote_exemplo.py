# Exemplo real (semana de 23/11/2026). Uso: python3 lote_exemplo.py <pasta_de_saida>
import sys,os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from postlib import navy, white, DIVW
B=sys.argv[1] if len(sys.argv)>1 else 'POSTS/exemplo'
# SEG: estático MGM Portugal
white(['<div class="pill">PT</div><h1>Ir a Portugal como turista e se regularizar lá?</h1><p><b>Não é mais o caminho.</b> A manifestação de interesse acabou. Agora tudo começa com o <b>visto no consulado</b>, antes de viajar.</p>'+DIVW+'<div class="pill es">ES</div><h2>¿Ir a Portugal como turista y regularizarse allá?</h2><p class="es"><b>Ya no es el camino.</b> La manifestación de interés terminó. Ahora todo empieza con la <b>visa en el consulado</b>, antes de viajar.</p><div class="src">Nova Lei de Estrangeiros de Portugal, em vigor desde outubro de 2025</div>'], f'{B}/1-seg_estatico_portugal')
# TER: carrossel RNM (navy)
navy([
 '<div class="pill">PASSO A PASSO</div><h1>Sua RNM <em>vai vencer?</em></h1><div class="div"></div><p>O que saber sobre a validade da <b>Carteira de Registro Nacional Migratório</b>.</p>',
 '<div class="pill">01 · VALIDADE</div><h2><em>9 anos</em></h2><div class="div"></div><p>É a validade da carteira de quem tem <b>residência por prazo indeterminado</b>, contada da data do registro.</p>',
 '<div class="pill">02 · A PARTIR DOS 60</div><h2>Validade <em>indeterminada</em></h2><div class="div"></div><p>Quem completou <b>60 anos até a data do vencimento</b> passa a ter carteira sem prazo de validade.</p>',
 '<div class="pill">03 · ONDE RENOVAR</div><h2>Na <em>Polícia Federal</em>, presencialmente</h2><div class="div"></div><p>A renovação é feita com agendamento numa unidade da PF.</p>',
 '<div class="pill">04 · NA PRÁTICA</div><h2>Não deixe para <em>a última semana</em></h2><div class="div"></div><p>Em muitas cidades, a agenda da PF demora. Vale olhar a data de vencimento <b>hoje</b>.</p>',
 '<h2>Ficou com dúvida sobre <em>a sua carteira?</em></h2><div class="div"></div><p>O link da bio leva ao WhatsApp do escritório.</p><div class="btn">Salve este post →</div><div class="src">Fontes: Lei 13.445/2017 · Decreto 9.199/2017 · gov.br (Polícia Federal)</div>',
], f'{B}/2-ter_carrossel_rnm')
# SEX: carrossel MGM contratar estrangeiro
white([
 '<div class="pill">PT</div><h1>Sua empresa vai contratar um estrangeiro.</h1><p>O caminho, do pedido à <b>carteira de registro</b>.</p>'+DIVW+'<div class="pill es">ES</div><h2>Tu empresa va a contratar a un extranjero en Brasil.</h2><p class="es">El camino, de la solicitud al <b>registro</b>.</p>',
 '<div class="step">01</div><div class="pill">PT</div><h1>Tudo começa com a oferta de trabalho.</h1><p>É ela que fundamenta a <b>autorização de residência para trabalho</b>.</p>'+DIVW+'<div class="pill es">ES</div><h2>Todo empieza con la oferta de trabajo.</h2><p class="es">Es la base de la <b>autorización de residencia para trabajo</b>.</p>',
 '<div class="step">02</div><div class="pill">PT</div><h1>O pedido vai ao Ministério da Justiça.</h1><p>Pelo sistema <b>MigranteWeb</b>. A residência inicial é de até 2 anos.</p>'+DIVW+'<div class="pill es">ES</div><h2>La solicitud va al Ministerio de Justicia.</h2><p class="es">Por el sistema <b>MigranteWeb</b>. La residencia inicial es de hasta 2 años.</p>',
 '<div class="step">03</div><div class="pill">PT</div><h1>Aprovado? Visto no consulado do Brasil.</h1><p>O profissional tira o <b>visto temporário</b> no país onde mora.</p>'+DIVW+'<div class="pill es">ES</div><h2>¿Aprobado? Visa en el consulado de Brasil.</h2><p class="es">El profesional tramita la <b>visa temporal</b> en su país.</p>',
 '<div class="step">04</div><div class="pill">PT</div><h1>Chegou: 90 dias para o registro.</h1><p>Na <b>Polícia Federal</b>, que emite a carteira de registro migratório.</p>'+DIVW+'<div class="pill es">ES</div><h2>Llegó: 90 días para registrarse.</h2><p class="es">Ante la <b>Policía Federal</b>, que emite la tarjeta de registro migratorio.</p>',
 '<div class="pill">PT</div><h1>E se o contrato acabar?</h1><p>A empresa deve <b>comunicar ao Ministério da Justiça</b>. Planeje isso desde o início.</p>'+DIVW+'<div class="pill es">ES</div><h2>¿Y si termina el contrato?</h2><p class="es">La empresa debe <b>comunicarlo al Ministerio de Justicia</b>.</p><div class="btn">Envie para o RH · Envíalo a RH</div><div class="src">Fontes: Lei 13.445/2017 · Decreto 9.199/2017 · Resoluções do CNIg</div>',
], f'{B}/5-sex_carrossel_contratar-estrangeiro')
