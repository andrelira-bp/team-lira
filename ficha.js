// =====================================================================
// L BODY — FICHA DO ALUNO: anamnese, avaliações físicas, fotos e metas.
// Aluno: "Minha evolução" e "Anamnese". Professor: "Ficha completa" do aluno.
// Usa a ponte window.LB criada no index.html.
// =====================================================================
const LB = () => window.LB;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ic = n => `<svg class="ic"><use href="#i-${n}"/></svg>`;
const rid = () => Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-3);
const today = () => LB().today();
const fmtBR = k => { if (!k) return ''; const [y, m, d] = String(k).slice(0, 10).split('-'); return `${d}/${m}/${y}`; };
const daysLeft = k => Math.round((new Date(k + 'T00:00:00') - new Date(today() + 'T00:00:00')) / 86400000);
const num = v => { const n = parseFloat(String(v).replace(',', '.')); return isNaN(n) ? null : n; };
const fix1 = n => (Math.round(n * 10) / 10).toString().replace('.', ',');

// ----------------------------------------------------------------- telas
let _s = null;
function closeSheet() { if (_s) { _s.remove(); _s = null; document.body.style.overflow = ''; } }
function sheet(kicker, title, html) {
  closeSheet();
  const o = document.createElement('div');
  o.className = 'lbs'; o.style.zIndex = 6800;
  o.innerHTML = `<div class="lbs-in"><div class="back-link" data-x="1">${ic('chev-l')}Voltar</div>
    <div class="lux-kicker">${kicker}</div><div class="lux-title">${title}</div><div class="fi-body">${html}</div></div>`;
  o.addEventListener('click', e => { if (e.target.closest('[data-x]')) closeSheet(); });
  document.body.appendChild(o);
  document.body.style.overflow = 'hidden';
  _s = o;
  return o;
}
function pop(html) {
  const o = document.createElement('div');
  o.className = 'tr-ovl'; o.style.zIndex = 8200;
  o.innerHTML = `<div class="tr-modal"><button class="tr-x" data-x="1" aria-label="Fechar">×</button>${html}</div>`;
  o.addEventListener('click', e => { if (e.target === o || e.target.dataset.x) o.remove(); });
  document.body.appendChild(o);
  return o;
}

// =====================================================================
//                              ANAMNESE
// =====================================================================
const SINT = ['Dor de cabeça', 'Insônia', 'Dor de garganta', 'Aftas', 'Acne', 'Perda de cabelo', 'Suor excessivo', 'Asma ou bronquite', 'Náuseas, vômito', 'Diarréia', 'Constipação', 'Azia', 'Dor muscular (não induzida por exercício)', 'Dor Articular (não induzida por exercício)', 'Fadiga', 'Hiperatividade', 'Ansiedade', 'Depressão', 'Frequentemente doente'];
const FREQ = ['Nunca', 'Raramente', 'Ocasionalmente', 'Frequentemente'];
const DIAS = [['seg', 'segunda-feira'], ['ter', 'terça-feira'], ['qua', 'quarta-feira'], ['qui', 'quinta-feira'], ['sex', 'sexta-feira'], ['sab', 'sábado'], ['dom', 'domingo']];
const sel = (a, v) => a.map(x => [x, x]);
// campo: [chave, rótulo, tipo, obrigatório, opções]
// tipos: text, tel, date, area, radio (uma escolha), checks (várias), scale (1 a 10), sint (grade), check, rules, photos
// Textos, ordem, opções e obrigatoriedade copiados do formulário oficial "ANAMNESE ONLINE" (Google Forms).
const POSES4 = [
  ['frente', 'Frente', 'Foto de frente, braços colados ao corpo, sem contrair a musculatura. Certifique-se que é possível visualizar as coxas.'],
  ['costas', 'Costas', 'Foto de costas, braços colados ao corpo, sem contrair a musculatura. Certifique-se que é possível visualizar as coxas.'],
  ['lado', 'Lado', 'Foto de lado, braços levantados à frente do corpo formando um ângulo de 90° em relação ao tronco.'],
  ['livre', 'Livre', 'Foto livre (não obrigatória). Para enviar vídeo, mande pelo WhatsApp.']
];
const FOTOS_TXT = `Para que possamos juntos alinhar metas e objetivos, iremos analisar sua composição corporal, por esta razão, algumas fotos precisam ser enviadas. Elas vão direto para o seu professor, e apenas a equipe tem acesso a elas.

É importante tirar fotos do físico para que possamos analisar a composição corporal de forma subjetiva e acompanhar os resultados. Caso não se sinta à vontade de tirar as fotos, por favor, converse conosco!

Vestimenta recomendada:
- Homens: Sem camiseta, de sunga ou shorts de academia na altura da cintura (subir o shorts o suficiente para ser possível visualizar a perna)
- Mulheres: Biquíni

- Celular na altura do tronco
- Tente encontrar uma boa iluminação
- Fique distante o suficiente para que seja possível visualizar o corpo todo`;
const AN = [
  { id: 'pessoal', t: 'Coleta de dados pessoais', intro: 'Por meio deste formulário irei tentar extrair o máximo de informação possível para a montagem de seu plano alimentar. Por favor, não poupe informações: quanto mais específica sua dieta for, maiores as chances de sucesso! Caso necessário, pode ser que eu precise entrar em contato com você pelo WhatsApp para mais algumas informações.\n\nPode demorar um tempo considerável a ser respondido, então reserve um momento no seu dia em que não será interrompido.\n\nPor sorte, não é necessário repetir este processo com frequência. Iremos apenas atualizar algumas informações ao longo do tempo de acompanhamento.',
    d: 'Apenas para fins fiscais, preciso de algumas informações pessoais. Caso você seja menor de idade, por favor colocar informações do seu responsável.', f: [
    ['nome', 'Qual o seu nome completo?', 'text', 1],
    ['plano', 'Qual foi o plano contratado por você?', 'radio', 1, ['Dieta', 'Treino', 'Dieta + Treino']],
    ['nasc', 'Qual sua data de nascimento?', 'date', 1],
    ['tel', 'Qual o seu número de telefone COM DDD?', 'tel', 1],
    ['email', 'Qual o seu melhor e-mail?', 'text', 1],
    ['cpf', 'Qual o seu CPF?', 'text', 1],
    ['estado', 'Em qual estado você mora?', 'text', 1],
    ['end', 'Qual o seu endereço COMPLETO? (CEP, bairro, rua e número - TODOS OBRIGATORIAMENTE PARA FINS LEGAIS)', 'area', 1]] },
  { id: 'fotos', t: 'Envio de fotos', d: FOTOS_TXT, f: [['fotos', '', 'photos']] },
  { id: 'corpo', t: 'Coleta de dados pessoais 2', f: [
    ['obj', 'Em poucas palavras, qual o seu objetivo?', 'text'],
    ['altura', 'Qual a sua altura (em metros)?', 'text', 1],
    ['peso', 'Qual o seu peso atual? e quando foi a última vez que se pesou? Você tem balança em casa?', 'area', 1],
    ['pesoalt', 'Você teve alguma alteração de peso recente (últimos 3 meses)? Explique', 'area', 1],
    ['ocup', 'Qual a sua ocupação (trabalho)?', 'area', 1],
    ['renda', 'Qual a renda PER CAPITA (POR PESSOA) da sua residência? (Condições socioeconômicas são um fator importante a ser considerado na montagem de um protocolo visando a viabilidade/adesão a ele)', 'radio', 1, ['Menos que um salário mínimo (R$1.518,00)', 'Dois salários mínimos (R$3.036,00)', 'Três salários mínimos (R$4.554,00)', 'Mais do que três salários mínimos']],
    ['sint', 'Lista de patologias/sintomas', 'sint', 1],
    ['sintx', 'Algum sintoma que queira adicionar', 'area', 1],
    ['cozinha', 'Quem cozinha suas refeições?', 'text', 1],
    ['mora', 'Você mora com quantas pessoas? Qual o parentesco de vocês (mora com pai, mãe, irmão, esposo/esposa)?', 'text', 1],
    ['bristol', 'Em que nível estão suas fezes na escala de Bristol?', 'radio', 1, ['Tipo 1', 'Tipo 2', 'Tipo 3', 'Tipo 4', 'Tipo 5', 'Tipo 6', 'Tipo 7']],
    ['armstrong', 'Em que nível está a cor da sua urina na escala de Armstrong?', 'radio', 1, ['Opções 1-3', 'Opções 4-6', 'Opções 7-8']]] },
  { id: 'treino', t: 'Coleta de dados de treinamento', f: [
    ['exerc', 'Qual exercício físico você pratica?', 'text', 1],
    ['tempo', 'Há quanto tempo você pratica este esporte?', 'area', 1],
    ['acad', 'Qual o tipo de academia que você frequenta?', 'radio', 1, ['Academia de bairro', 'Academia de rede', 'Centro de treinamento (CT)']],
    ['horario', 'Qual horário você treina?', 'area', 1],
    ['freq', 'Com que frequência você o pratica?', 'radio', 1, ['1x na semana', '2x na semana', '3x na semana', '4x na semana', '5x na semana', '6x na semana', '7x na semana']],
    ['disp', 'Quanto tempo você tem disponível para praticar esse exercício físico dentro da sua rotina?', 'text', 1],
    ['foco1', 'Qual musculatura você tem maior enfoque em desenvolver atualmente?', 'text', 1],
    ['foco2', 'Qual musculatura seria seu segundo maior enfoque em desenvolver atualmente?', 'text', 1],
    ['divisao', 'Caso você pratique musculação, qual sua divisão de treino atual?', 'area', 1],
    ['exercs', 'Dentro dessa divisão de treino, quais os exercícios e quantidade de séries de cada um deles?', 'area', 1],
    ['limit', 'Você possui alguma limitação e/ou desconforto articular? Se sim, qual?', 'area', 1],
    ['anab', 'Você fez/já fez uso de esteroides anabolizantes? Quais? Quais doses?', 'area', 1],
    ['outros', 'Você pratica algum esporte além dos mencionados acima? Se sim, com que frequência e duração?', 'text', 1]] },
  { id: 'maq', t: 'Maquinário da academia', d: 'Caso você não tenha optado pelo plano com treinamento incluso, não é necessário que preencha os campos abaixo. Pode pular para a próxima sessão.', f: [
    ['maq_costas', 'Quais aparelhos de costas você possui na sua academia?', 'checks', 0, ['Pullover Machine', 'T-Bar Row', 'Remada Pronada e/ou neutra', 'Remada alta', 'Remada baixa']],
    ['maq_peito', 'Quais aparelhos de peito você tem na sua academia?', 'checks', 0, ['Supino reto máquina', 'Supino declinado máquina', 'Supino reto deitado máquina', 'Supino inclinado máquina', 'Chest Dips']],
    ['maq_delt', 'Quais máquinas de deltoide você tem na sua academia?', 'checks', 0, ['Desenvolvimento máquina (bateria de pesos)', 'Desenvolvimento máquina (plate loaded)', 'Elevação lateral máquina']],
    ['maq_inf', 'Quais máquinas de membros inferiores você tem na sua academia?', 'checks', 0, ['Pendulum Squat', 'Hack Squat', 'Leg Press Horizontal', 'Elevação Pélvica', 'Hip Press', 'Belt Squat']],
    ['aparelhos', 'Faltou alguma máquina que você gostaria que estivesse no seu treinamento? Qual(is)?', 'area']] },
  { id: 'vida', t: 'Hábitos de vida', d: 'Nesta seção busco saber algumas informações que indiretamente podem afetar sua saúde e diretamente intervir na montagem do seu plano alimentar.', f: [
    ['sono', 'Em uma escala de 0-10, quão reparador é o seu sono em média?', 'scale', 1],
    ['horas', 'Quantas horas, em média, você dorme por noite?', 'text', 1],
    ['sonoobs', 'Alguma observação pertinente ao seu sono que queira adicionar?', 'area', 1],
    ['fuma', 'Você fuma? Se sim, com que frequência?', 'area', 1],
    ['alcool', 'Você consome bebidas alcoólicas? Se sim, com que frequência?', 'area', 1]] },
  { id: 'rotina', t: 'Rotina', d: 'Esta é uma das partes mais importantes do formulário, por favor, seja o mais específico possível em suas respostas! Caso sua rotina seja EXATAMENTE igual em alguns dias da semana, pode escrever "igual ao dia x". Pode escrever em tópicos, caso fique mais fácil para você.\n\nExemplo:\n06:00 acordar, refeição 1, ir ao trabalho;\n08:00-12:00 trabalho presencial, não faço mais nenhuma refeição pela manhã;\n12:00 almoço no trabalho, levo marmitas de casa;\n14:00-16:00 trabalho;\n16:00-16:30 intervalo, como no trabalho;\n18:00 saio do trabalho;\n19:00 chego em casa e faço o pré-treino;\n20:00-21:30 jantar;\n22:00 pós-treino e lazer;\n23:30 dormir.', f:
    [['seg', 'segunda-feira'], ['ter', 'terça-feira'], ['qua', 'quarta-feira'], ['qui', 'quinta-feira'], ['sex', 'sexta-feira'], ['sab', 'sábado'], ['dom', 'domingo']].map(([k, n]) => ['rot_' + k, 'Qual é a sua rotina ' + (k === 'sab' || k === 'dom' ? 'no ' : 'na ') + n + '? Da hora que acorda ao horário que vai dormir, seja detalhista e inclua horários', 'area', 1]) },
  { id: 'alim', t: 'Hábitos alimentares', d: 'Nesta seção busco saber um pouco mais sobre sua alimentação.', f: [
    ['supl', 'Você toma algum suplemento alimentar? Qual? Como (horários, doses)?', 'area', 1],
    ['alergia', 'Você possui alguma alergia alimentar? Qual?', 'text', 1],
    ['intol', 'Você possui alguma intolerância alimentar? Qual?', 'area', 1],
    ['nogosta', 'Qual alimento você não gosta? (não irei colocar no plano alimentar, pense com cuidado)', 'area', 1],
    ['ansied', 'Você come movido a ansiedade de forma frequente? Explique-me', 'area', 1],
    ['cafe', 'Qual horário você realiza o café da manhã? O que geralmente você come? Onde você come (casa, trabalho, escola)? Seja o mais específico possível.', 'area', 1],
    ['lanche1', 'Qual horário você realiza o lanche do meio da manhã? O que geralmente você come? Onde você come (casa, trabalho, escola)? Seja o mais específico possível', 'area', 1],
    ['almoco', 'Qual horário você realiza o almoço? O que geralmente você come? Onde você come (casa, restaurante, trabalho, escola)? Seja o mais específico possível', 'area', 1],
    ['lanche2', 'Qual horário você realiza a refeição do meio da tarde? O que geralmente você come? Onde você come (casa, restaurante, trabalho, escola)? Seja o mais específico possível', 'area', 1],
    ['fimtarde', 'No final da tarde/começo da noite você:', 'radio', 1, ['Janta (como se fosse um 2° almoço)', 'Faz lanches (pão, crepioca, tapioca, bolo, suco...)']],
    ['jantar', 'Qual horário você realiza seu jantar? O que geralmente você come? Onde você come (casa, restaurante, trabalho, escola)? Seja o mais específico possível', 'area', 1],
    ['ceia', 'Qual horário você realiza sua ceia? O que geralmente você come? Onde você come (casa, restaurante, trabalho, escola)? Seja o mais específico possível', 'area', 1],
    ['pesa', 'Você tem o hábito de pesar o que come? Possui uma balança de cozinha em casa?', 'area', 1],
    ['medic', 'Você faz uso de algum medicamento de forma contínua? Qual? Qual a dose?', 'area', 1],
    ['cirurgia', 'Você já passou por algum procedimento cirúrgico? Conte-me sobre', 'area', 1],
    ['desejo', 'Existe algum alimento, mesmo que não seja considerado "saudável" que você gostaria muito que estivesse na sua dieta? (faremos o possível para encaixá-lo)', 'area', 1],
    ['objdet', 'Especifique um pouco mais sobre seu objetivo: Há algum número que tenha em mente? Algum físico te inspira? Seu foco é ganho de massa? Perda de gordura?\n\nDiscorra sobre:', 'area', 1]] },
  { id: 'regras', t: 'Regras da consultoria', d: 'Abaixo, irei listar as regras para permanência na consultoria e podermos desenvolver a melhor relação possível entre personal trainer e aluno(a).', f: [
    ['regras', '', 'rules'], ['ciente', 'Está ciente das regras da consultoria? Sim, declaro estar ciente das regras da consultoria', 'check', 1]] }
];
const RULES = [
  'Evite mandar áudios. No entanto, peço que evite o máximo possível. Dessa forma, conseguirei responder com agilidade tanto a você, quanto às demais pessoas da consultoria. Caso envie um áudio, irei considerar ser um assunto importante, e que demandará bastante tempo. Logo, irei demorar um pouco mais para responder para dar a devida atenção.',
  'Todo aquele(a) que ignorar as mensagens enviadas e não preencher os formulários de check-in não terá direito a renovação da consultoria. Por favor, entenda que o comprometimento com o nosso trabalho é um requisito para a permanência na consultoria.',
  'As atualizações (e ajustes) do protocolo têm prazo de 72h úteis no máximo. Em dias úteis, você será respondido em no máximo 24h. No entanto, geralmente será antes que estes prazos estipulados.',
  'Entendo que as atualizações do físico podem demorar um pouco a serem respondidas, e que você talvez queira respondê-la em outro momento, e acabe esquecendo. Peço apenas que me avise que irá demorar a respondê-la. Caso contrário, se eu não identificar o preenchimento do formulário de atualização do físico em até 15 dias após o envio, será impossível atualizar o protocolo da sua consultoria.',
  'Peço que não leve ao pessoal as regras acima, são apenas para a nossa boa convivência daqui para frente! Seguindo-as, tenho certeza que desenvolveremos uma ótima relação entre personal trainer e aluno(a).'
];

const emailKey = e => String(e || '').toLowerCase().replace(/[^a-z0-9]/g, '_');
async function anamStatus() {
  try { const a = await LB().get('anamnese', LB().me().uid); return !!(a && a.done); } catch (e) { return true; }
}
// Professor: ao abrir a ficha de um aluno, anexa a anamnese importada do Google Forms (guardada por e-mail), se houver.
async function adoptFor(u) {
  try {
    if (!LB().admin() || !u || !u.uid || !u.email) return;
    const ex = await LB().get('anamnese', u.uid); if (ex && ex.done) return;
    const key = emailKey(u.email), p = await LB().get('anamnesePre', key); if (!p) return;
    const now = Date.now();
    await LB().set('anamnese', u.uid, { uid: u.uid, name: u.name || p.name || '', data: p.data || {}, step: AN.length - 1, done: true, imported: true, updatedAt: now, completedAt: p.importedAt || now });
    await LB().del('anamnesePre', key);
    if (!u.phone && p.data && p.data.tel) { await LB().upd('users', u.uid, { phone: p.data.tel }); }
  } catch (e) {}
}

const ORIGEM = { anamnese: 'Anamnese', atualizacao: 'Atualização do físico', avulsa: 'Foto avulsa' };
// seletores de foto (frente, costas, lado e livre) — usados na anamnese e na atualização do físico
function pickersHtml() {
  return `<div class="uf-guia"><div class="uf-guia-t">Modelo de envio de fotos 1, 2 e 3</div><img src="guia-fotos.jpg" alt="Modelo de envio de fotos: frente, costas e lado com o braço levantado" loading="lazy"></div><div class="uf-poses">${POSES4.map(([k, n, instr]) => `<div class="uf-pose"><div class="uf-instr">${esc(instr)}</div><label class="tr-btn fi-up uf-ph" data-p="${k}">${ic('camera')} <span>${n}</span><input type="file" accept="image/*" hidden data-pose="${k}"></label></div>`).join('')}</div>`;
}
function bindPickers(root, files) {
  const nome = Object.fromEntries(POSES4.map(([k, n]) => [k, n]));
  const mark = (inp) => { const l = inp.closest('.uf-ph'); l.classList.add('solid'); $('span', l).textContent = nome[inp.dataset.pose] + ' ✓'; };
  $$('input[data-pose]', root).forEach(inp => {
    if (files[inp.dataset.pose]) mark(inp);
    inp.onchange = () => { const f = inp.files[0]; if (!f) return; files[inp.dataset.pose] = f; mark(inp); };
  });
}
async function sendPhotos(files, me, origem) {
  const date = today(), now = Date.now(); let n = 0;
  for (const [pose, f] of Object.entries(files)) {
    const d = await compress(f);
    await LB().set('progressPhotos', rid(), { uid: me.uid, name: me.name || '', date, pose, d, by: 'aluno', origem, viaForm: true, createdAt: now });
    n++;
  }
  return n;
}
function fieldHtml(f, v) {
  const [k, label, type, req, opts] = f; const val = v == null ? '' : v;
  const L = `<label style="white-space:pre-line">${esc(label)}${req ? ' *' : ''}</label>`;
  if (type === 'photos') return `<div class="tr-field">${pickersHtml()}</div>`;
  if (type === 'rules') return `<div class="tr-box">${RULES.map((r, i) => `<p style="font-size:13px;color:#cfc6b2;margin-bottom:10px">${i < RULES.length - 1 ? `<b style="color:var(--gold)">${i + 1} -</b> ` : ''}${esc(r)}</p>`).join('')}</div>`;
  if (type === 'check') return `<label class="fi-check"><input type="checkbox" data-k="${k}" ${val ? 'checked' : ''}> <span>${esc(label)} *</span></label>`;
  if (type === 'area') return `<div class="tr-field">${L}<textarea data-k="${k}">${esc(val)}</textarea></div>`;
  if (type === 'radio') {
    const list = (val && !opts.includes(val)) ? [...opts, val] : opts; // resposta antiga (importada) que não está na lista continua marcada
    return `<div class="tr-field">${L}${list.map(o => `<label class="fi-check"><input type="radio" name="r_${k}" data-r="${k}" value="${esc(o)}" ${String(val) === o ? 'checked' : ''}> <span>${esc(o)}</span></label>`).join('')}</div>`;
  }
  if (type === 'checks') {
    const cur = Array.isArray(val) ? val : [];
    return `<div class="tr-field">${L}${opts.map(o => `<label class="fi-check"><input type="checkbox" data-ck="${k}" value="${esc(o)}" ${cur.includes(o) ? 'checked' : ''}> <span>${esc(o)}</span></label>`).join('')}</div>`;
  }
  if (type === 'select') return `<div class="tr-field">${L}<select data-k="${k}"><option value="">Selecione</option>${opts.map(([a, b]) => `<option value="${a}" ${String(val) === a ? 'selected' : ''}>${b}</option>`).join('')}</select></div>`;
  if (type === 'scale') return `<div class="tr-field">${L}<div class="rt rt10" data-sc="${k}" style="display:grid;grid-template-columns:repeat(5,1fr)">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(i => `<button type="button" class="rt-b ${+val === i ? 'on' : ''}" data-v="${i}">${i}</button>`).join('')}</div></div>`;
  if (type === 'sint') {
    const o = (val && typeof val === 'object') ? val : {};
    return `<div class="tr-field">${L}${SINT.map((s, i) => `<div class="fi-sint"><span>${esc(s)}</span><select data-sint="${i}"><option value="">—</option>${FREQ.map(x => `<option ${o[s] === x ? 'selected' : ''}>${x}</option>`).join('')}</select></div>`).join('')}</div>`;
  }
  return `<div class="tr-field">${L}<input type="${type === 'date' ? 'date' : type === 'tel' ? 'tel' : 'text'}" data-k="${k}" value="${esc(val)}"></div>`;
}
function readStep(root, sec, data) {
  sec.f.forEach(f => {
    const [k, , type] = f;
    if (type === 'rules' || type === 'photos') return;
    if (type === 'check') { const e = $(`[data-k="${k}"]`, root); data[k] = !!(e && e.checked); }
    else if (type === 'radio') { const e = $(`[data-r="${k}"]:checked`, root); data[k] = e ? e.value : ''; }
    else if (type === 'checks') { data[k] = $$(`[data-ck="${k}"]:checked`, root).map(e => e.value); }
    else if (type === 'scale') { const on = $(`[data-sc="${k}"] .rt-b.on`, root); data[k] = on ? +on.dataset.v : ''; }
    else if (type === 'sint') { const o = {}; $$('[data-sint]', root).forEach(s => { if (s.value) o[SINT[+s.dataset.sint]] = s.value; }); data[k] = o; }
    else { const e = $(`[data-k="${k}"]`, root); data[k] = e ? e.value.trim() : ''; }
  });
}
const filled = (f, d) => { const v = d[f[0]]; return f[2] === 'photos' || f[2] === 'rules' ? true : f[2] === 'sint' ? v && Object.keys(v).length >= SINT.length : f[2] === 'checks' ? Array.isArray(v) && v.length > 0 : f[2] === 'check' ? !!v : v !== undefined && v !== null && String(v).trim() !== ''; };

async function anamneseWizard() {
  const me = LB().me();
  const o = sheet('Cadastro completo', 'Minha <em>anamnese</em>', '<div class="tr-empty">Carregando...</div>');
  let cur = null; try { cur = await LB().get('anamnese', me.uid); } catch (e) {}
  const data = Object.assign({ nome: me.name || '', email: me.email || '' }, (cur && cur.data) || {});
  let step = 0; const photoFiles = {};
  const body = $('.fi-body', o);
  const draw = () => {
    const sec = AN[step];
    body.innerHTML = `<div class="fi-prog"><i style="width:${Math.round((step + 1) / AN.length * 100)}%"></i></div>
      <p class="lux-sub">Etapa ${step + 1} de ${AN.length} · <b style="color:var(--gold-lt)">${sec.t}</b></p>${sec.intro && step === 0 ? `<p style="font-size:12px;color:#cfc6b2;margin:-4px 0 14px;white-space:pre-line">${esc(sec.intro)}</p>` : ''}${sec.d ? `<p style="font-size:12px;color:var(--gray);margin:-8px 0 16px;white-space:pre-line">${esc(sec.d)}</p>` : ''}
      <div id="an-f">${sec.f.map(f => fieldHtml(f, data[f[0]])).join('')}</div>
      <div class="tr-row" style="margin-top:14px">${step ? '<button class="tr-btn" id="an-b">Voltar</button>' : ''}<button class="tr-btn solid" id="an-n">${step === AN.length - 1 ? 'Concluir' : 'Continuar'}</button></div>
      <div id="an-e" style="color:#ff8a84;font-size:12px;margin-top:8px"></div>`;
    $$('.rt', body).forEach(g => g.addEventListener('click', e => { const b = e.target.closest('.rt-b'); if (!b) return; $$('.rt-b', g).forEach(x => x.classList.remove('on')); b.classList.add('on'); }));
    if (sec.id === 'fotos') bindPickers(body, photoFiles);
    const b = $('#an-b', body); if (b) b.onclick = () => { readStep(body, sec, data); step--; draw(); window.scrollTo(0, 0); o.scrollTop = 0; };
    $('#an-n', body).onclick = async () => {
      readStep(body, sec, data);
      const miss = sec.f.filter(f => f[3] && !filled(f, data));
      if (miss.length) { $('#an-e', body).textContent = 'Faltam campos obrigatórios (*): ' + miss.length + '. Preencha para continuar.'; return; }
      const last = step === AN.length - 1, btn = $('#an-n', body); btn.disabled = true;
      try {
        if (sec.id === 'fotos' && Object.keys(photoFiles).length) { btn.textContent = 'Enviando fotos...'; await sendPhotos(photoFiles, me, 'anamnese'); Object.keys(photoFiles).forEach(k => delete photoFiles[k]); }
        await LB().set('anamnese', me.uid, { uid: me.uid, name: me.name || data.nome || '', data, step: last ? step : step + 1, done: last, updatedAt: Date.now(), completedAt: last ? Date.now() : ((cur && cur.completedAt) || 0) });
        if (last) { LB().toast('Anamnese concluída. Obrigado!'); if (window.LBSound) LBSound.play('win'); closeSheet(); if (window.LBX) LBX.home(); return; }
        step++; draw(); o.scrollTop = 0;
      } catch (e) { btn.disabled = false; $('#an-e', body).textContent = 'Não foi possível salvar agora. Tente de novo.'; }
    };
  };
  if (cur && !cur.done && cur.step) step = Math.min(cur.step, AN.length - 1);
  draw();
}

async function anamneseEntry() {
  const me = LB().me();
  let a = null; try { a = await LB().get('anamnese', me.uid); } catch (e) {}
  if (!a || !a.done) return anamneseWizard();
  const o = sheet('Cadastro completo', 'Minha <em>anamnese</em>', `<div class="tr-box"><b>Anamnese concluída</b><div class="tr-status">Atualizada em ${fmtBR(new Date(a.updatedAt - 3 * 3600000).toISOString().slice(0, 10))}</div>
    <p style="font-size:12px;color:var(--gray);margin-bottom:10px">Se algo mudou (rotina, saúde, objetivo), atualize para o professor ajustar o seu plano.</p>
    <button class="tr-btn solid tr-fin" id="an-edit">Atualizar minhas respostas</button></div>`);
  $('#an-edit', o).onclick = anamneseWizard;
}

function anamneseView(a) {
  if (!a) return '<div class="tr-empty">O aluno ainda não preencheu a anamnese.</div>';
  const d = a.data || {};
  let h = `<div class="tr-status" style="margin-bottom:12px">${a.done ? 'Concluída' : 'Em andamento (etapa ' + ((a.step || 0) + 1) + ' de ' + AN.length + ')'} · atualizada em ${fmtBR(new Date(a.updatedAt - 3 * 3600000).toISOString().slice(0, 10))}</div>`;
  AN.forEach(sec => {
    const rows = sec.f.filter(f => f[2] !== 'rules' && f[2] !== 'check' && f[2] !== 'photos' && d[f[0]] !== undefined && d[f[0]] !== '' && !(f[2] === 'sint' && !Object.keys(d[f[0]] || {}).length) && !(Array.isArray(d[f[0]]) && !d[f[0]].length));
    if (!rows.length) return;
    h += `<div class="tr-section-title">${sec.t}</div>` + rows.map(f => {
      const v = d[f[0]];
      const txt = f[2] === 'sint' ? Object.entries(v).map(([k, x]) => `${k}: ${x}`).join('\n') : f[2] === 'date' ? fmtBR(v) : Array.isArray(v) ? v.join(', ') : String(v);
      return `<div class="fi-row"><small>${esc(f[1])}</small><div>${esc(txt)}</div></div>`;
    }).join('');
  });
  return h;
}

// =====================================================================
//                         AVALIAÇÕES (gráfico)
// =====================================================================
const MEDS = [['cintura', 'Cintura'], ['abdomen', 'Abdômen'], ['quadril', 'Quadril'], ['peito', 'Peitoral'], ['bracoD', 'Braço dir.'], ['bracoE', 'Braço esq.'], ['coxaD', 'Coxa dir.'], ['coxaE', 'Coxa esq.'], ['pant', 'Panturrilha']];
function chart(pts, unit) {
  if (pts.length < 2) return '<div class="tr-empty" style="padding:16px;margin-bottom:12px">Registre pelo menos duas avaliações para ver o gráfico.</div>';
  const W = 320, H = 140, P = 30, vs = pts.map(p => p.v); let mn = Math.min(...vs), mx = Math.max(...vs); if (mn === mx) { mn -= 1; mx += 1; }
  const x = i => P + i * (W - 2 * P) / (pts.length - 1), y = v => H - P - (v - mn) * (H - 2 * P) / (mx - mn);
  const line = pts.map((p, i) => `${x(i)},${y(p.v)}`).join(' ');
  const lab = (i, anchor) => `<text x="${x(i)}" y="${y(pts[i].v) - 9}" text-anchor="${anchor}" class="ch-v">${fix1(pts[i].v)}${unit}</text>`;
  return `<svg viewBox="0 0 ${W} ${H}" class="chart"><defs><linearGradient id="chg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#C9A45C" stop-opacity=".35"/><stop offset="1" stop-color="#C9A45C" stop-opacity="0"/></linearGradient></defs>
    <polygon points="${x(0)},${H - P} ${line} ${x(pts.length - 1)},${H - P}" fill="url(#chg)"/>
    <polyline points="${line}" fill="none" stroke="#E8CE92" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>
    ${pts.map((p, i) => `<circle cx="${x(i)}" cy="${y(p.v)}" r="3.5" fill="#050505" stroke="#E8CE92" stroke-width="2"/>`).join('')}
    ${lab(0, 'start')}${lab(pts.length - 1, 'end')}
    <text x="${P}" y="${H - 8}" class="ch-d">${fmtBR(pts[0].d).slice(0, 5)}</text><text x="${W - P}" y="${H - 8}" text-anchor="end" class="ch-d">${fmtBR(pts[pts.length - 1].d).slice(0, 5)}</text></svg>`;
}
async function loadAssess(uid) {
  try { return (await LB().listWhere('assessments', 'uid', uid)).sort((a, b) => a.date.localeCompare(b.date) || (a.createdAt || 0) - (b.createdAt || 0)); } catch (e) { return []; }
}
function assessHtml(list) {
  const series = k => list.filter(a => a[k] != null && a[k] !== '').map(a => ({ d: a.date, v: +a[k] }));
  const ps = series('peso'), bf = series('bf');
  let h = '';
  if (ps.length) { const dp = ps.length > 1 ? ps[ps.length - 1].v - ps[0].v : 0; h += `<div class="card-title">Peso${ps.length > 1 ? ` · ${dp > 0 ? '+' : ''}${fix1(dp)} kg desde o início` : ''}</div>${chart(ps, ' kg')}`; }
  if (bf.length) { const db = bf.length > 1 ? bf[bf.length - 1].v - bf[0].v : 0; h += `<div class="card-title">% de gordura${bf.length > 1 ? ` · ${db > 0 ? '+' : ''}${fix1(db)} pontos` : ''}</div>${chart(bf, '%')}`; }
  if (!list.length) return '<div class="tr-empty">Nenhuma avaliação registrada ainda.</div>';
  const desc = [...list].reverse();
  h += `<div class="card-title" style="margin-top:6px">Histórico</div>` + desc.map((a, i) => {
    const prev = desc[i + 1], d = (k) => prev && prev[k] != null && a[k] != null && prev[k] !== '' && a[k] !== '' ? +a[k] - +prev[k] : null;
    const dl = (v, u) => v == null ? '' : ` <em class="${v < 0 ? 'dn' : v > 0 ? 'up' : ''}">${v > 0 ? '+' : ''}${fix1(v)}${u}</em>`;
    const meds = MEDS.filter(([k]) => a[k] != null && a[k] !== '').map(([k, n]) => `<span>${n} ${fix1(+a[k])} cm${dl(d(k), '')}</span>`).join('');
    return `<div class="tr-box"><div class="fbk-h"><b>${fmtBR(a.date)}</b><span class="fbk-ok">${a.source === 'aluno' ? 'enviada pelo aluno' : 'professor'}</span>${a.canDel ? '' : ''}</div>
      <div class="fb-rates">${a.peso != null && a.peso !== '' ? `<span>Peso ${fix1(+a.peso)} kg${dl(d('peso'), ' kg')}</span>` : ''}${a.bf != null && a.bf !== '' ? `<span>Gordura ${fix1(+a.bf)}%${dl(d('bf'), '')}</span>` : ''}${meds}</div>
      ${a.notes ? `<div class="fbk-t">${esc(a.notes)}</div>` : ''}<button class="tr-btn sm danger" data-as-del="${a.id}">Excluir</button></div>`;
  }).join('');
  return h;
}
function assessForm(ctx, done) {
  const o = pop(`<h3>Nova avaliação</h3>
    <div class="tr-field"><label>Data</label><input id="as-d" type="date" value="${today()}"></div>
    <div class="tr-row"><div class="tr-field"><label>Peso (kg)</label><input id="as-p" inputmode="decimal"></div><div class="tr-field"><label>Gordura (%)</label><input id="as-bf" inputmode="decimal"></div></div>
    <div class="tr-section-title">Medidas (cm) — opcional</div>
    <div class="fi-meds">${MEDS.map(([k, n]) => `<div class="tr-field"><label>${n}</label><input data-m="${k}" inputmode="decimal"></div>`).join('')}</div>
    <div class="tr-field"><label>Observações</label><textarea id="as-n"></textarea></div>
    <button class="tr-btn solid tr-fin" id="as-ok">Salvar avaliação</button>`);
  $('#as-ok', o).onclick = async () => {
    const doc = { uid: ctx.uid, name: ctx.name || '', date: $('#as-d', o).value || today(), peso: num($('#as-p', o).value), bf: num($('#as-bf', o).value), notes: $('#as-n', o).value.trim(), source: ctx.admin ? 'professor' : 'aluno', createdAt: Date.now() };
    MEDS.forEach(([k]) => { doc[k] = num($(`[data-m="${k}"]`, o).value); });
    if (doc.peso == null && doc.bf == null && !MEDS.some(([k]) => doc[k] != null)) { LB().toast('Preencha pelo menos um valor'); return; }
    try { await LB().set('assessments', rid(), doc); o.remove(); LB().toast('Avaliação salva'); done(); } catch (e) { LB().toast('Erro ao salvar: ' + (e.code || e.message)); }
  };
}

// =====================================================================
//                              FOTOS
// =====================================================================
const POSES = [['frente', 'Frente'], ['costas', 'Costas'], ['lado', 'Lado'], ['livre', 'Livre']];
function compress(file, max = 1000) {
  return new Promise((res, rej) => {
    const r = new FileReader();
    r.onload = () => {
      const im = new Image();
      im.onload = () => {
        const s = Math.min(1, max / Math.max(im.width, im.height)), w = Math.round(im.width * s), h = Math.round(im.height * s);
        const c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').drawImage(im, 0, 0, w, h);
        let q = 0.72, d = c.toDataURL('image/jpeg', q);
        while (d.length > 850000 && q > 0.35) { q -= 0.1; d = c.toDataURL('image/jpeg', q); }
        res(d);
      };
      im.onerror = rej; im.src = r.result;
    };
    r.onerror = rej; r.readAsDataURL(file);
  });
}
async function loadPhotos(uid) {
  try { return (await LB().listWhere('progressPhotos', 'uid', uid)).sort((a, b) => b.date.localeCompare(a.date) || b.createdAt - a.createdAt); } catch (e) { return []; }
}
function photosHtml(list) {
  let h = `<div class="tr-box"><b>Adicionar foto</b><div class="tr-field" style="margin-top:10px"><label>Posição</label><select id="ph-pose">${POSES.map(([k, n]) => `<option value="${k}">${n}</option>`).join('')}</select></div>
    <div class="tr-field"><label>Data</label><input id="ph-d" type="date" value="${today()}"></div>
    <label class="tr-btn solid tr-fin fi-up">${ic('camera')} Tirar ou escolher foto<input id="ph-f" type="file" accept="image/*" hidden></label>
    <p style="font-size:11px;color:var(--gray);margin-top:8px">Dica: celular na altura do tronco, boa iluminação, corpo todo à vista. As fotos ficam visíveis só para você e o professor.</p></div>`;
  if (!list.length) return h + '<div class="tr-empty">Nenhuma foto enviada ainda.</div>';
  // comparação: primeira x mais recente por posição
  const cmp = POSES.map(([k, n]) => { const l = list.filter(p => p.pose === k); return l.length > 1 ? { n, a: l[l.length - 1], b: l[0] } : null; }).filter(Boolean);
  if (cmp.length) h += `<div class="card-title" style="margin-top:6px">Antes e depois</div>` + cmp.map(c => `<div class="tr-box"><b>${c.n}</b><div class="fi-cmp"><figure><img src="${c.a.d}" data-ph="${c.a.id}"><figcaption>${fmtBR(c.a.date)}</figcaption></figure><figure><img src="${c.b.d}" data-ph="${c.b.id}"><figcaption>${fmtBR(c.b.date)}</figcaption></figure></div></div>`).join('');
  const byDate = {}; list.forEach(p => { (byDate[p.date] = byDate[p.date] || []).push(p); });
  h += `<div class="card-title" style="margin-top:6px">Todas as fotos</div>` + Object.keys(byDate).sort().reverse().map(d => `<div class="fi-day"><b>${fmtBR(d)}</b><div class="fi-grid">${byDate[d].map(p => `<figure><img src="${p.d}" data-ph="${p.id}" loading="lazy"><figcaption>${(POSES.find(x => x[0] === p.pose) || [0, p.pose])[1]}${p.origem && ORIGEM[p.origem] ? ' · ' + ORIGEM[p.origem] : ''}</figcaption></figure>`).join('')}</div></div>`).join('');
  return h;
}

// =====================================================================
//                              METAS
// =====================================================================
const METRICS = [['peso', 'Peso (kg)'], ['bf', 'Gordura (%)'], ['livre', 'Outra meta (marco manual)']];
async function loadGoals(uid) { try { const g = await LB().get('goals', uid); return (g && g.items) || []; } catch (e) { return []; } }
function goalsHtml(items, assess) {
  const lastOf = k => { const a = [...assess].reverse().find(x => x[k] != null && x[k] !== ''); return a ? +a[k] : null; };
  let h = '<button class="tr-btn solid tr-fin" data-g="new" style="margin-bottom:14px">' + ic('plus') + ' Nova meta</button>';
  if (!items.length) return h + '<div class="tr-empty">Nenhuma meta definida. Que tal começar com uma?</div>';
  h += items.map(g => {
    let prog = g.done ? 100 : 0, txt = '';
    if (g.metric !== 'livre' && !g.done) {
      const cur = lastOf(g.metric), s = +g.start, t = +g.target;
      if (cur != null && !isNaN(s) && !isNaN(t) && s !== t) { prog = Math.max(0, Math.min(100, Math.round((cur - s) / (t - s) * 100))); txt = `Atual ${fix1(cur)} · meta ${fix1(t)} · faltam ${fix1(Math.abs(t - cur))}`; }
      else txt = `Meta ${fix1(t)}`;
    }
    const dl = g.deadline ? daysLeft(g.deadline) : null;
    const when = g.deadline ? (g.done ? '' : dl < 0 ? `prazo venceu em ${fmtBR(g.deadline)}` : dl === 0 ? 'prazo é hoje' : `faltam ${dl} dias (${fmtBR(g.deadline)})`) : '';
    return `<div class="tr-box ${g.done ? 'gdone' : ''}"><div class="fbk-h"><b>${esc(g.title)}</b>${g.done ? '<span class="fbk-ok">concluída</span>' : ''}</div>
      <div class="xp-bar-bg" style="margin:10px 0 6px"><div class="xp-bar-fill" style="width:${prog}%"></div></div>
      <div style="font-size:11px;color:var(--gray)">${esc([txt, when].filter(Boolean).join(' · '))}</div>
      <div class="tr-row"><button class="tr-btn sm" data-g="done" data-id="${g.id}">${g.done ? 'Reabrir' : 'Concluir'}</button><button class="tr-btn sm danger" data-g="del" data-id="${g.id}">Excluir</button></div></div>`;
  }).join('');
  return h;
}
function goalForm(ctx, assess, items, done) {
  const lastOf = k => { const a = [...assess].reverse().find(x => x[k] != null && x[k] !== ''); return a ? a[k] : ''; };
  const o = pop(`<h3>Nova meta</h3>
    <div class="tr-field"><label>Título</label><input id="gl-t" placeholder="Ex.: Chegar a 78 kg"></div>
    <div class="tr-field"><label>Tipo</label><select id="gl-m">${METRICS.map(([k, n]) => `<option value="${k}">${n}</option>`).join('')}</select></div>
    <div class="tr-row"><div class="tr-field"><label>Valor atual</label><input id="gl-s" inputmode="decimal" value="${esc(lastOf('peso'))}"></div><div class="tr-field"><label>Valor da meta</label><input id="gl-g" inputmode="decimal"></div></div>
    <div class="tr-field"><label>Prazo</label><input id="gl-d" type="date"></div>
    <button class="tr-btn solid tr-fin" id="gl-ok">Salvar meta</button>`);
  $('#gl-m', o).onchange = e => { $('#gl-s', o).value = e.target.value === 'livre' ? '' : lastOf(e.target.value); };
  $('#gl-ok', o).onclick = async () => {
    const title = $('#gl-t', o).value.trim(); if (!title) { LB().toast('Dê um título à meta'); return; }
    const m = $('#gl-m', o).value;
    if (m !== 'livre' && num($('#gl-g', o).value) == null) { LB().toast('Informe o valor da meta'); return; }
    const item = { id: rid(), title, metric: m, start: num($('#gl-s', o).value), target: num($('#gl-g', o).value), deadline: $('#gl-d', o).value || '', done: false, createdAt: Date.now() };
    try { await LB().set('goals', ctx.uid, { uid: ctx.uid, items: [...items, item] }); o.remove(); LB().toast('Meta salva'); done(); } catch (e) { LB().toast('Erro ao salvar: ' + (e.code || e.message)); }
  };
}

// =====================================================================
//                    PAINÉIS (aluno e professor)
// =====================================================================
const UPD = [['adesao', 'Nota de adesão ao protocolo (1 a 10)'], ['just', 'Gostaria de justificar sua resposta dada acima?'], ['altura', 'Qual sua altura?'], ['peso', 'Você saberia me relatar seu peso em jejum?'], ['fome', 'Como está a sua fome?'], ['cardio', 'Em relação a meta de cardio, está conseguindo fazê-la? A quantidade estipulada está dentro da sua rotina?'], ['livres', 'Como foram as suas refeições livres (frequência e escolhas alimentares)?'], ['percep', 'Como foi sua auto percepção das mudanças do seu físico esse mês?'], ['recup', 'Como está a sua recuperação entre uma sessão de treino e outra? Sentindo-se 100% recuperado(a)?'], ['volume', 'Sente que há margem para progressão de volume de treino (mais séries) em alguma musculatura? Se sim, qual(is)?'], ['tempo', 'Caso tenha respondido sim para a pergunta acima, você possui tempo para fazer essas séries a mais?'], ['carga', 'Alguma dificuldade em progredir carga em algum exercício específico?'], ['extra', 'Gostaria de acrescentar algo?'], ['pesoAtual', 'Peso atual (kg)'], ['medidas', 'Medidas'], ['dores', 'Dor ou lesão nesse mês'], ['sono', 'Sono no mês'], ['estresse', 'Estresse no mês'], ['treinosSem', 'Treinos por semana (média)'], ['adesaoDieta', 'Adesão à dieta'], ['adesaoTreino', 'Adesão ao treino'], ['meta', 'Meta para o próximo ciclo'], ['feedback', 'Quer feedback do professor sobre os resultados?']];
function updCard(u) {
  const d = u.d || {};
  return `<div class="tr-box"><div class="fbk-h"><b>${fmtBR(u.date)}</b>${d.adesao ? `<span class="fbk-ok">adesão ${esc(d.adesao)}/10</span>` : ''}</div>
    ${UPD.filter(([k]) => d[k] && k !== 'adesao').map(([k, n]) => `<div class="fi-row"><small>${n}</small><div>${esc(d[k])}</div></div>`).join('')}
    <div style="font-size:10px;color:var(--gray);margin-top:8px">${u.src === 'forms' ? 'Importado do formulário Atualização do Físico' : 'Enviado pelo aluno'}</div></div>`;
}
function tabs(list, cur) { return `<div class="seg fi-seg">${list.map(([k, n]) => `<button class="${k === cur ? 'on' : ''}" data-t="${k}">${n}</button>`).join('')}</div><div id="fi-c"></div>`; }

async function renderTab(root, ctx, tab) {
  const box = $('#fi-c', root); box.innerHTML = '<div class="tr-empty">Carregando...</div>';
  if (tab === 'anam') {
    let a = null; try { a = await LB().get('anamnese', ctx.uid); } catch (e) {}
    box.innerHTML = anamneseView(a);
  } else if (tab === 'upd') {
    let l = []; try { l = await LB().listWhere('monthlyUpdates', 'uid', ctx.uid); if (ctx.email) { const e2 = await LB().listWhere('monthlyUpdates', 'email', String(ctx.email).toLowerCase()); e2.forEach(x => { if (!l.some(y => y.id === x.id)) l.push(x); }); } l.sort((a, b) => String(b.date).localeCompare(String(a.date))); } catch (e) {}
    box.innerHTML = l.length ? l.map(updCard).join('') : '<div class="tr-empty">Nenhuma atualização do físico registrada para este aluno.</div>';
  } else if (tab === 'aval') {
    const list = await loadAssess(ctx.uid);
    box.innerHTML = '<button class="tr-btn solid tr-fin" data-as="new" style="margin-bottom:14px">' + ic('plus') + ' Nova avaliação</button>' + assessHtml(list);
    $('[data-as="new"]', box).onclick = () => assessForm(ctx, () => renderTab(root, ctx, 'aval'));
    $$('[data-as-del]', box).forEach(b => b.onclick = async () => { if (!confirm('Excluir esta avaliação?')) return; await LB().del('assessments', b.dataset.asDel); renderTab(root, ctx, 'aval'); });
  } else if (tab === 'fotos') {
    const list = await loadPhotos(ctx.uid);
    box.innerHTML = photosHtml(list);
    const f = $('#ph-f', box);
    if (f) f.onchange = async () => {
      const file = f.files[0]; if (!file) return;
      LB().toast('Enviando foto...');
      try { const d = await compress(file); await LB().set('progressPhotos', rid(), { uid: ctx.uid, name: ctx.name || '', date: $('#ph-d', box).value || today(), pose: $('#ph-pose', box).value, d, by: ctx.admin ? 'professor' : 'aluno', origem: 'avulsa', createdAt: Date.now() }); LB().toast('Foto enviada'); renderTab(root, ctx, 'fotos'); }
      catch (e) { LB().toast('Não foi possível enviar a foto'); }
    };
    $$('img[data-ph]', box).forEach(im => im.onclick = () => {
      const p = list.find(x => x.id === im.dataset.ph); if (!p) return;
      const o = pop(`<img class="big" src="${p.d}" style="background:#000;border-radius:14px"><p style="margin:10px 0;font-size:12px;color:var(--gray)">${fmtBR(p.date)} · ${(POSES.find(x => x[0] === p.pose) || [0, p.pose])[1]}</p><button class="tr-btn danger tr-fin" id="ph-del">Excluir foto</button>`);
      $('#ph-del', o).onclick = async () => { if (!confirm('Excluir esta foto?')) return; await LB().del('progressPhotos', p.id); o.remove(); renderTab(root, ctx, 'fotos'); };
    });
  } else if (tab === 'metas') {
    const [items, assess] = await Promise.all([loadGoals(ctx.uid), loadAssess(ctx.uid)]);
    box.innerHTML = goalsHtml(items, assess);
    const reload = () => renderTab(root, ctx, 'metas');
    box.onclick = async e => {
      const b = e.target.closest('[data-g]'); if (!b) return;
      if (b.dataset.g === 'new') return goalForm(ctx, assess, items, reload);
      const next = b.dataset.g === 'del' ? items.filter(g => g.id !== b.dataset.id) : items.map(g => g.id === b.dataset.id ? { ...g, done: !g.done } : g);
      if (b.dataset.g === 'del' && !confirm('Excluir esta meta?')) return;
      await LB().set('goals', ctx.uid, { uid: ctx.uid, items: next }); reload();
    };
  }
}
function openPanel(kicker, title, ctx, tabList, first) {
  const o = sheet(kicker, title, tabs(tabList, first));
  const go = t => { $$('.fi-seg button', o).forEach(b => b.classList.toggle('on', b.dataset.t === t)); renderTab(o, ctx, t); };
  $('.fi-seg', o).addEventListener('click', e => { const b = e.target.closest('[data-t]'); if (b) go(b.dataset.t); });
  go(first);
}
function evolucao() { const me = LB().me(); openPanel('Acompanhamento', 'Minha <em>evolução</em>', { uid: me.uid, name: me.name, admin: false }, [['aval', 'Avaliações'], ['fotos', 'Fotos'], ['metas', 'Metas']], 'aval'); }
async function ficha(u, first) {
  if (!u || !u.uid) return;
  await adoptFor(u);
  openPanel('Ficha do aluno', esc((u.name || '').split(' ')[0]) + ' <em>completa</em>', { uid: u.uid, name: u.name, email: u.email, admin: true }, [['anam', 'Anamnese'], ['upd', 'Atualiz.'], ['aval', 'Avaliações'], ['fotos', 'Fotos'], ['metas', 'Metas']], ['anam', 'upd', 'aval', 'fotos', 'metas'].includes(first) ? first : 'anam');
}

// avisos para a central de notificações do aluno
async function notifs(me) {
  const out = [];
  try { if (!(await anamStatus())) out.push({ key: 'anam-pend', icon: 'file', title: 'Complete sua anamnese', text: 'Preencha o seu cadastro completo para o professor montar o seu plano.', go: 'anam' }); } catch (e) {}
  try {
    (await loadGoals(me.uid)).filter(g => !g.done && g.deadline && daysLeft(g.deadline) <= 7).forEach(g => { const n = daysLeft(g.deadline); out.push({ key: 'goal-' + g.id + g.deadline, icon: 'clock', title: n < 0 ? 'Meta com prazo vencido' : 'Meta perto do prazo', text: `${g.title}: ${n < 0 ? 'o prazo venceu em ' + fmtBR(g.deadline) : n === 0 ? 'o prazo é hoje' : 'faltam ' + n + ' dias'}.`, go: 'evo' }); });
  } catch (e) {}
  return out;
}

// =====================================================================
//   ATUALIZAÇÃO DO FÍSICO — copia do formulário oficial "ATUALIZAÇÃO DO FÍSICO" (Google Forms)
//   Mesmas perguntas, mesma ordem e mesma obrigatoriedade. Fotos na mesma tela.
// =====================================================================
const UPD_INTRO = `Para que possamos juntos alinhar novas metas e objetivos, irei analisar sua composição corporal, por esta razão, algumas fotos precisam ser enviadas. Elas vão direto para o seu professor, e só ele tem acesso a elas.

Vestimenta recomendada:
- Homens: Sem camiseta, de sunga ou shorts de academia na altura da cintura (subir o shorts o suficiente para ser possível visualizar a perna)
- Mulheres: Biquíni

- Celular na altura do tronco
- Tente encontrar uma boa iluminação
- Fique distante o suficiente para que seja possível visualizar o corpo todo`;
const UPD_MENSAL = `- Nesta seção, busco entender como foi o mês que se passou e como as variáveis do protocolo podem ser ajustadas;
- Utilizarei essas informações para atualizar seu protocolo (caso ainda esteja dentro do período contratado), então por favor, seja o mais detalhista possível;
- Caso observe necessário, irei enviar algum detalhe do físico que verifiquei ser válido compartilhar. Se quiser, pode me pedir o feedback do que achei dos resultados desse período de tempo também!
- As atualizações do protocolo podem levar até 72h úteis no máximo.`;
// [chave, pergunta, tipo, obrigatória]
const UPD_Q = [
  ['just', 'Gostaria de justificar sua resposta dada acima?', 'area', 0],
  ['altura', 'Qual sua altura?', 'text', 1],
  ['peso', 'Você saberia me relatar seu peso em jejum?', 'text', 1],
  ['fome', 'Como está a sua fome?', 'area', 1],
  ['cardio', 'Em relação a meta de cardio, está conseguindo fazê-la? A quantidade estipulada está dentro da sua rotina?', 'area', 1],
  ['livres', 'Como foram as suas refeições livres (frequência e escolhas alimentares)?', 'area', 1],
  ['percep', 'Como foi sua auto percepção das mudanças do seu físico esse mês?', 'area', 1],
  ['recup', 'Como está a sua recuperação entre uma sessão de treino e outra? Sentindo-se 100% recuperado(a)?', 'area', 1],
  ['volume', 'Sente que há margem para progressão de volume de treino (mais séries) em alguma musculatura? Se sim, qual(is)?', 'area', 1],
  ['tempo', 'Caso tenha respondido sim para a pergunta acima, você possui tempo para fazer essas séries a mais?', 'text', 0],
  ['carga', 'Alguma dificuldade em progredir carga em algum exercício específico?', 'area', 1],
  ['extra', 'Gostaria de acrescentar algo?', 'area', 1]
];
function atualizarFisico() {
  const me = LB().me(); if (!me) return;
  const adesaoBtns = Array.from({ length: 10 }, (_, i) => `<button type="button" class="rt-b" data-v="${i + 1}">${i + 1}</button>`).join('');
  const perguntas = UPD_Q.map(([k, n, t, req]) => `<div class="tr-field"><label>${esc(n)}${req ? ' *' : ''}</label>${t === 'text' ? `<input id="uf-${k}" type="text">` : `<textarea id="uf-${k}" rows="2"></textarea>`}</div>`).join('');
  const o = sheet('Atualização', 'Atualização do <em>físico</em>',
    `<p class="lux-sub" style="white-space:pre-line">${esc(UPD_INTRO)}</p>
    <div class="tr-field"><label>Qual é o seu nome completo? *</label><textarea id="uf-nome" rows="1">${esc(me.name || '')}</textarea></div>
    <div class="card-title" style="margin-top:14px">Fotos</div>
    ${pickersHtml()}
    <div class="card-title" style="margin-top:22px">Atualização mensal</div>
    <p class="lux-sub" style="white-space:pre-line;font-size:12px">${esc(UPD_MENSAL)}</p>
    <div class="tr-field"><label>De 0-10, qual nota você daria a sua adesão no último mês ao protocolo atual (Seja honesto(a) não só comigo, para principalmente consigo) *</label><div class="rt" id="uf-ad" style="display:grid;grid-template-columns:repeat(5,1fr)">${adesaoBtns}</div></div>
    ${perguntas}
    <div class="card-title" style="margin-top:22px">Para ficar ainda mais completo</div>
    <p class="lux-sub" style="font-size:12px">Estas perguntas são <b>opcionais</b>, mas ajudam o seu professor a acompanhar melhor a sua evolução.</p>
    <div class="tr-field"><label>Peso atual (kg)</label><input id="uf-pesoAtual" type="text" inputmode="decimal"></div>
    <div class="tr-field"><label>Medidas (cm)</label><div class="fi-meds">${MEDS.map(([k, n]) => `<div class="tr-field"><label>${n}</label><input data-um="${k}" inputmode="decimal"></div>`).join('')}</div></div>
    <div class="tr-field"><label>Teve alguma dor ou lesão nesse mês? Onde e como foi?</label><textarea id="uf-dores" rows="2"></textarea></div>
    <div class="tr-field"><label>Como foi o seu sono nesse mês? (1 a 5)</label><div class="rt" id="uf-sono" style="display:grid;grid-template-columns:repeat(5,1fr)">${[1, 2, 3, 4, 5].map(i => `<button type="button" class="rt-b" data-v="${i}">${i}</button>`).join('')}</div></div>
    <div class="tr-field"><label>Como foi o seu nível de estresse nesse mês? (1 a 5, sendo 5 muito estressado)</label><div class="rt" id="uf-estresse" style="display:grid;grid-template-columns:repeat(5,1fr)">${[1, 2, 3, 4, 5].map(i => `<button type="button" class="rt-b" data-v="${i}">${i}</button>`).join('')}</div></div>
    <div class="tr-field"><label>Quantos treinos você fez por semana, em média?</label><input id="uf-treinosSem" type="text" inputmode="numeric"></div>
    <div class="tr-field"><label>Nota de adesão à dieta no último mês (1 a 10)</label><div class="rt" id="uf-adDieta" style="display:grid;grid-template-columns:repeat(5,1fr)">${Array.from({ length: 10 }, (_, i) => `<button type="button" class="rt-b" data-v="${i + 1}">${i + 1}</button>`).join('')}</div></div>
    <div class="tr-field"><label>Nota de adesão ao treino no último mês (1 a 10)</label><div class="rt" id="uf-adTreino" style="display:grid;grid-template-columns:repeat(5,1fr)">${Array.from({ length: 10 }, (_, i) => `<button type="button" class="rt-b" data-v="${i + 1}">${i + 1}</button>`).join('')}</div></div>
    <div class="tr-field"><label>Qual a sua meta para o próximo ciclo?</label><textarea id="uf-meta" rows="2"></textarea></div>
    <div class="tr-field"><label>Quer o feedback do professor sobre os seus resultados desse período?</label>
      <label class="fi-check"><input type="radio" name="uf-fb" value="Sim"> <span>Sim, quero o feedback</span></label>
      <label class="fi-check"><input type="radio" name="uf-fb" value="Não"> <span>Não precisa</span></label></div>
    <button class="tr-btn solid tr-fin" id="uf-send" style="margin-top:18px">Enviar atualização</button>`);
  const inner = $('.lbs-in', o);
  let ad = null; const files = {};
  $('#uf-ad', inner).addEventListener('click', e => { const b = e.target.closest('.rt-b'); if (!b) return; $$('#uf-ad .rt-b', inner).forEach(x => x.classList.remove('on')); b.classList.add('on'); ad = +b.dataset.v; });
  const notas = {};
  ['uf-sono', 'uf-estresse', 'uf-adDieta', 'uf-adTreino'].forEach(id => $('#' + id, inner).addEventListener('click', e => { const b = e.target.closest('.rt-b'); if (!b) return; $$('#' + id + ' .rt-b', inner).forEach(x => x.classList.remove('on')); b.classList.add('on'); notas[id] = +b.dataset.v; }));
  bindPickers(inner, files);
  $('#uf-send', inner).onclick = async () => {
    const nome = $('#uf-nome', inner).value.trim();
    if (!nome) { LB().toast('Informe o seu nome completo'); $('#uf-nome', inner).focus(); return; }
    if (ad == null) { LB().toast('Escolha a nota de adesão (1 a 10)'); return; }
    const faltam = UPD_Q.filter(([k, , , req]) => req && !$('#uf-' + k, inner).value.trim());
    if (faltam.length) { LB().toast('Faltam ' + faltam.length + ' pergunta' + (faltam.length > 1 ? 's' : '') + ' obrigatória' + (faltam.length > 1 ? 's' : '') + ' (*)'); $('#uf-' + faltam[0][0], inner).focus(); return; }
    const btn = $('#uf-send', inner); btn.disabled = true; btn.textContent = 'Enviando...';
    const date = today(), now = Date.now(), uid = me.uid;
    const d = { adesao: String(ad) };
    UPD_Q.forEach(([k]) => { const v = $('#uf-' + k, inner).value.trim(); if (v) d[k] = v; });
    // complementos (todos opcionais)
    const opt = (id, k) => { const v = $('#' + id, inner).value.trim(); if (v) d[k] = v; };
    opt('uf-pesoAtual', 'pesoAtual'); opt('uf-dores', 'dores'); opt('uf-treinosSem', 'treinosSem'); opt('uf-meta', 'meta');
    if (notas['uf-sono']) d.sono = notas['uf-sono'] + ' de 5'; if (notas['uf-estresse']) d.estresse = notas['uf-estresse'] + ' de 5';
    if (notas['uf-adDieta']) d.adesaoDieta = notas['uf-adDieta'] + ' de 10'; if (notas['uf-adTreino']) d.adesaoTreino = notas['uf-adTreino'] + ' de 10';
    const fb = $('input[name="uf-fb"]:checked', inner); if (fb) d.feedback = fb.value;
    const meds = {}; $$('input[data-um]', inner).forEach(i => { const n = num(i.value); if (n != null) meds[i.dataset.um] = n; });
    if (Object.keys(meds).length) d.medidas = MEDS.filter(([k]) => meds[k] != null).map(([k, n]) => n + ' ' + fix1(meds[k]) + ' cm').join(' · ');
    try {
      let enviadas = 0;
      if (Object.keys(files).length) { btn.textContent = 'Enviando fotos...'; enviadas = await sendPhotos(files, { uid, name: nome }, 'atualizacao'); }
      btn.textContent = 'Enviando...';
      const pnum = t => { const x = parseFloat(String(t || '').replace(',', '.').replace(/[^0-9.]/g, '')); return (!isNaN(x) && x >= 20 && x <= 300) ? x : null; };
      const pesoNum = pnum(d.pesoAtual) || pnum(d.peso);
      if (pesoNum != null || Object.keys(meds).length) await LB().set('assessments', rid(), { uid, name: nome, date, peso: pesoNum, bf: null, notes: '', ...meds, source: 'aluno', viaForm: true, createdAt: now });
      // o formulário vai por último: é ele que avisa o professor, com as fotos e as medidas já salvas
      await LB().set('monthlyUpdates', rid(), { uid, name: nome, email: String(me.email || '').toLowerCase(), date, d, src: 'app', fotos: enviadas, createdAt: now });
      closeSheet(); LB().toast('Atualização enviada. Obrigado!'); if (window.LBSound) LBSound.play('win');
    } catch (e) {
      btn.disabled = false; btn.textContent = 'Enviar atualização'; LB().toast('Não foi possível enviar agora. Tente de novo.');
    }
  };
}

window.LBF = { anamnese: anamneseEntry, evolucao, atualizar: atualizarFisico, ficha, anamStatus, notifs, adopt: adoptFor };
