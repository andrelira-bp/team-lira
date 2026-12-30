// =====================================================================
// L BODY — PAINEL DO ALUNO (professor): treinos do aluno, aeróbico, frequência, anotações e ficha.
// Aberto pelo cadastro do aluno (botão "Treinos do aluno"). Usa window.LB, window.LBT e window.LBF.
// =====================================================================
const LB = () => window.LB;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ic = n => `<svg class="ic"><use href="#i-${n}"/></svg>`;
const uid8 = () => Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-3);
const today = () => LB().today();
const addDays = (k, n) => { const d = new Date(k + 'T12:00:00'); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };
const fmtDate = k => { if (!k) return ''; const [y, m, d] = String(k).slice(0, 10).split('-'); return `${d}/${m}/${y}`; };
const dayKey = ts => new Date(ts - 3 * 3600 * 1000).toISOString().slice(0, 10);
const dayDiff = (a, b) => Math.round((new Date(a + 'T12:00:00') - new Date(b + 'T12:00:00')) / 86400000);
const GR = () => (window.LBT && window.LBT.GRUPOS) || {};
const RPE = ['Muito leve', 'Leve', 'Moderada', 'Pouco intensa', 'Intensa', 'Muito intensa', 'Muito, muito intensa', 'Exaustão máxima'];

const P = { u: null, plan: { routines: [], cardio: [] }, logs: [], notes: [], tab: 'menu', ri: -1, edit: null, showArch: false, loaded: false, wi: null, exOpen: {}, infoOpen: false, reorder: false, descOpen: false };
if (!document.getElementById('pa-css')) {
  const st = document.createElement('style'); st.id = 'pa-css';
  st.textContent = `.pa-sub{font-size:12px;color:var(--gray);margin-top:4px;line-height:1.35}.pa-kv{font-size:13px;margin-top:10px}.pa-wc{cursor:pointer}.pa-wh{display:flex;justify-content:space-between;gap:8px;align-items:flex-start}.pa-wr{display:flex;gap:6px;flex:none}.pa-wn{font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:var(--gray);margin-bottom:2px}.pa-exec{font-size:11px;color:var(--gray);margin-top:6px}.pa-nav{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:12px 0}.pa-ttl{display:flex;justify-content:space-between;align-items:center;margin:16px 2px 8px}.pa-ttl b{font-size:16px}.pa-ttl a{font-size:12px;color:var(--gold);cursor:pointer;letter-spacing:.06em}.pa-top{display:flex;align-items:center;gap:10px}.pa-sum{font-size:11px;color:var(--gray);margin-top:3px;line-height:1.3}.pa-tiles{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:8px 0 6px}.pa-tiles .tr-btn{padding:12px 6px;font-size:11px;line-height:1.25;text-align:center}.tr-modal>h3{background:none!important;-webkit-text-fill-color:#E8CE92!important;color:#E8CE92!important;font-style:normal!important}`;
  document.head.appendChild(st);
}
let ov = null;

// ----------------------------------------------------------------- base
function pop(html) {
  const o = document.createElement('div');
  o.className = 'tr-ovl'; o.style.zIndex = 8400;
  o.innerHTML = `<div class="tr-modal" style="max-height:88vh;overflow:auto"><button class="tr-x" data-x="1" aria-label="Fechar">×</button>${html}</div>`;
  o.addEventListener('click', e => { if (e.target === o || e.target.dataset.x) o.remove(); });
  document.body.appendChild(o);
  return o;
}
function closePanel() { if (ov) { ov.remove(); ov = null; document.body.style.overflow = ''; } }
async function savePlan() {
  await LB().set('plans', P.u.uid, { routines: P.plan.routines, cardio: P.plan.cardio || [], updatedAt: Date.now() });
}
function statusOf(r) {
  const t = today();
  if (r.archived) return ['Arquivada', 'gray'];
  if (r.hidden) return ['Oculta ao aluno', 'gray'];
  if (r.validFrom && t < r.validFrom) return ['Começa em ' + fmtDate(r.validFrom), 'gold'];
  if (r.validTo && t > r.validTo) return ['Vencida', 'red'];
  return ['Ativa', 'green'];
}
const COLOR = { green: '#4caf50', red: '#e53935', gold: 'var(--gold)', gray: 'var(--gray)' };
const pill = ([txt, c]) => `<span class="tr-pill" style="margin:0;color:${COLOR[c]};border-color:${COLOR[c]}">${esc(txt)}</span>`;
const execInfo = (rid, wid) => { const l = P.logs.filter(x => x.rid === rid && x.wid === wid).sort((a, b) => b.finishedAt - a.finishedAt); return l.length ? `Executado ${l.length} vez${l.length > 1 ? 'es' : ''}, última em ${fmtDate(dayKey(l[0].finishedAt))}` : 'O aluno ainda não executou este treino'; };

// séries por grupo muscular (3x12 = 3 séries; 15 = 1; 12-10-8 = 3)
function setsOf(s) {
  s = String(s || '').trim().toLowerCase(); if (!s) return 0;
  let m = s.match(/^(\d+)\s*x/); if (m) return +m[1];
  if (/^\d+(\s*-\s*\d+){1,}$/.test(s) && !/x/.test(s)) return s.split('-').length;
  return /^\d/.test(s) ? 1 : 0;
}
function volumeResumo(w) {
  const by = {}; let tot = 0;
  (w.exercises || []).forEach(x => { const n = setsOf(x.series); if (!n) return; tot += n; const g = GR()[x.g] || x.g || 'Outros'; by[g] = (by[g] || 0) + n; });
  const parts = Object.entries(by).sort((a, b) => b[1] - a[1]).map(([g, n]) => `${esc(g)} ${n}`).join(' · ');
  return tot ? `<div style="font-size:11px;color:var(--gray);margin-top:2px">${tot} séries prescritas${parts ? ' · ' + parts : ''}</div>` : '';
}

// ----------------------------------------------------------------- abertura
async function open(u) {
  if (!u || !u.uid) return;
  closePanel();
  Object.assign(P, { u, plan: { routines: [], cardio: [] }, logs: [], notes: [], tab: 'menu', ri: -1, edit: null, showArch: false, loaded: false, diet: null, dietLoaded: false, pays: null, wi: null, exOpen: {}, infoOpen: false, reorder: false, descOpen: false });
  ov = document.createElement('div');
  ov.className = 'lbs'; ov.style.zIndex = 6700;
  ov.innerHTML = '<div class="lbs-in"><div class="tr-empty">Carregando painel do aluno...</div></div>';
  ov.addEventListener('click', onClick); ov.addEventListener('input', onInput); ov.addEventListener('change', onInput);
  document.body.appendChild(ov); document.body.style.overflow = 'hidden';
  try {
    const [plan, logs, notes, diet] = await Promise.all([
      LB().get('plans', u.uid).catch(() => null),
      LB().listWhere('workoutLogs', 'uid', u.uid).catch(() => []),
      LB().get('studentNotes', u.uid).catch(() => null),
      LB().get('nutrition', u.uid).catch(() => null)
    ]);
    P.diet = diet || null; P.dietLoaded = true;
    P.plan = { routines: (plan && plan.routines) || [], cardio: (plan && plan.cardio) || [] };
    P.logs = logs; P.notes = (notes && notes.items) || []; P.loaded = true;
    // auto-arquivamento: rotina vencida com autoArchive (padrão = sim) vai para Arquivadas
    if (plan) {
      const t = today(); let mudou = false;
      P.plan.routines = P.plan.routines.map(r => {
        if (r && r.autoArchive !== false && !r.archived && r.validTo && r.validTo < t) { mudou = true; return { ...r, archived: true }; }
        return r;
      });
      if (mudou) savePlan().catch(() => {});
    }
  } catch (e) { /* mostra vazio */ }
  render();
}

function engagement() {
  const logs = P.logs.slice().sort((a, b) => b.finishedAt - a.finishedAt), t = today();
  const last = logs[0] ? dayDiff(t, dayKey(logs[0].finishedAt)) : null;
  const n4 = logs.filter(l => dayDiff(t, dayKey(l.finishedAt)) <= 28).length;
  const avg = (n4 / 4).toFixed(1).replace('.', ',');
  const risk = last == null || last >= 7;
  return { last, avg, risk, total: logs.length };
}

const VIEW_TITLES = { treinos: 'Treinos', aerobico: 'Aeróbico', freq: 'Frequência', notas: 'Anotações', avisos: 'Avisar o aluno', dieta: 'Dieta', pag: 'Pagamentos' };
function pillsHtml(en) {
  return `<div style="display:flex;gap:8px;flex-wrap:wrap;margin:6px 0 4px">${pill(en.risk ? ['Em risco', 'red'] : ['Engajado', 'green'])}<span class="tr-pill" style="margin:0">Último treino: ${en.last == null ? 'nunca' : en.last === 0 ? 'hoje' : 'há ' + en.last + ' dia' + (en.last > 1 ? 's' : '')}</span><span class="tr-pill" style="margin:0">Média: ${en.avg}x/semana</span></div>`;
}
// menu principal do aluno: escolher o que abrir
function vMenu(en) {
  const ativas = P.plan.routines.filter(r => !r.archived).length, cardio = (P.plan.cardio || []).length;
  const T = (k, icon, n, sub) => `<button class="hub-tile" data-pa="go" data-v="${k}"><span class="hub-ic"><svg class="ic"><use href="#i-${icon}"/></svg></span><span><b>${n}</b><small>${sub}</small></span></button>`;
  return `<div class="hub-sec">Treino</div><div class="hub-grid">
      ${T('treinos', 'dumbbell', 'Treinos', ativas + (ativas === 1 ? ' rotina ativa' : ' rotinas ativas'))}
      ${T('aerobico', 'pulse', 'Aeróbico', cardio ? cardio + ' prescrito' + (cardio > 1 ? 's' : '') : 'Nenhum prescrito')}
      ${T('freq', 'calendar', 'Frequência', en.avg + 'x por semana')}
      ${T('avisos', 'bell', 'Avisar o aluno', 'Notificação e WhatsApp')}
    </div>
    <div class="hub-sec">Acompanhamento</div><div class="hub-grid">
      ${T('f:anam', 'list', 'Anamnese', 'Cadastro completo')}
      ${T('f:upd', 'check', 'Atualizações', 'Formulários do físico')}
      ${T('f:aval', 'pulse', 'Avaliações', 'Peso, medidas e gráfico')}
      ${T('f:fotos', 'camera', 'Fotos', 'Anamnese e atualizações')}
      ${T('f:metas', 'target', 'Metas', 'Objetivos do aluno')}
    </div>
    <div class="hub-sec">Alimentação</div><div class="hub-grid">
      ${T('dieta', 'utensils', 'Dieta', P.diet ? 'Protocolo anexado' : 'Anexar o PDF da dieta')}
    </div>
    <div class="hub-sec">Financeiro</div><div class="hub-grid">
      ${T('pag', 'wallet', 'Pagamentos', isDate(P.u.planEnd) ? 'Plano vence ' + fmtDate(P.u.planEnd) : 'Registrar e histórico')}
    </div>
    <div class="hub-sec">Outros</div><div class="hub-grid">
      ${T('notas', 'file', 'Anotações', P.notes.length ? P.notes.length + ' anotaç' + (P.notes.length > 1 ? 'ões' : 'ão') : 'Só você vê')}
      ${T('wa', 'wa', 'WhatsApp', 'Conversar com o aluno')}
    </div>`;
}
function render() {
  if (!ov) return;
  const u = P.u, en = engagement(), nome = String(u.name || '').split(' ');
  let h;
  if (P.tab === 'menu') {
    h = `<div class="back-link" data-pa="close">${ic('chev-l')}Voltar</div>
      <div class="lux-kicker">Painel do aluno</div><div class="lux-title">${esc(nome[0])} <em>${esc(nome.slice(1).join(' '))}</em></div>${pillsHtml(en)}${vMenu(en)}`;
  } else {
    h = `<div class="back-link" data-pa="menu">${ic('chev-l')}Menu do aluno</div>
      <div class="lux-kicker">${esc(nome[0])}</div><div class="lux-title">${esc(VIEW_TITLES[P.tab] || '')}</div>`;
    if (P.tab === 'treinos') h += P.edit ? (P.wi != null && P.edit.workouts[P.wi] ? vWorkout() : vRoutine()) : vList();
    else if (P.tab === 'aerobico') h += vCardio();
    else if (P.tab === 'freq') h += vFreq();
    else if (P.tab === 'notas') h += vNotas();
    else if (P.tab === 'avisos') h += vAvisos();
    else if (P.tab === 'dieta') h += vDieta();
    else if (P.tab === 'pag') h += vPag();
  }
  const y = ov.scrollTop;
  ov.innerHTML = `<div class="lbs-in">${h}</div>`;
  ov.scrollTop = P.tab === 'menu' || P.fresh ? 0 : y; P.fresh = false;
}

// ----------------------------------------------------------------- treinos: lista
function vList() {
  const rs = P.plan.routines.map((r, i) => ({ r, i }));
  const ativas = rs.filter(x => !x.r.archived), arq = rs.filter(x => x.r.archived);
  let h = `<div class="tr-row" style="margin-bottom:10px"><button class="tr-btn solid" data-pa="newR">+ Criar rotina</button><button class="tr-btn" data-pa="fromLib">Da biblioteca</button></div>`;
  if (!ativas.length) h += `<div class="tr-empty">${ic('dumbbell')}<div>Nenhuma rotina ativa para este aluno.<br>Crie uma agora ou atribua uma da biblioteca.</div></div>`;
  h += ativas.map(cardR).join('');
  h += `<button class="tr-btn tr-fin" data-pa="toggleArch" style="margin-top:6px">${P.showArch ? 'Ocultar' : 'Ver'} arquivadas (${arq.length})</button>`;
  if (P.showArch) h += arq.map(cardR).join('') || '<div style="color:var(--gray);font-size:13px;margin-top:10px">Nenhuma rotina arquivada.</div>';
  return h;
}
function cardR({ r, i }) {
  const nw = (r.workouts || []).length, ne = (r.workouts || []).reduce((s, w) => s + (w.exercises || []).length, 0);
  return `<div class="tr-box"><div style="display:flex;justify-content:space-between;gap:8px;align-items:flex-start"><h4 style="margin:0">${esc(r.name)}</h4>${pill(statusOf(r))}</div>
    <div style="font-size:11px;color:var(--gray);margin:4px 0">${esc(fmtDate(r.validFrom))} – ${esc(fmtDate(r.validTo))}${r.goal || r.level ? ' · ' + esc([r.goal, r.level].filter(Boolean).join(' | ')) : ''} · ${nw} treino${nw !== 1 ? 's' : ''} · ${ne} exercício${ne !== 1 ? 's' : ''}</div>
    <div class="tr-row"><button class="tr-btn sm solid" data-pa="openR" data-i="${i}">Abrir e editar</button><button class="tr-btn sm" data-pa="cloneR" data-i="${i}">Clonar</button></div>
    <div class="tr-row"><button class="tr-btn sm" data-pa="archR" data-i="${i}">${r.archived ? 'Desarquivar' : 'Arquivar'}</button><button class="tr-btn sm" data-pa="shareR" data-i="${i}">Compartilhar</button><button class="tr-btn sm danger" data-pa="delR" data-i="${i}">Excluir</button></div></div>`;
}

// ----------------------------------------------------------------- treinos: editor da rotina do aluno
function newWorkout(n) { return { id: uid8(), name: 'Treino ' + n, desc: '', exercises: [] }; }
function infoForm(r) {
  return `<div style="margin-top:12px">
    <div class="tr-field"><label>Nome da rotina</label><input data-b="name" value="${esc(r.name)}" placeholder="Ex.: Hipertrofia — Avançado"></div>
    <div class="tr-row"><div class="tr-field"><label>Objetivo</label><textarea data-b="goal" rows="3" placeholder="Hipertrofia" style="min-height:76px">${esc(r.goal)}</textarea></div>
      <div class="tr-field"><label>Nível</label><select data-b="level">${['', 'Iniciante', 'Intermediário', 'Avançado'].map(x => `<option ${r.level === x ? 'selected' : ''}>${x}</option>`).join('')}</select></div></div>
    <div class="tr-row"><div class="tr-field"><label>Início</label><input type="date" data-b="validFrom" value="${esc(r.validFrom || '')}"></div><div class="tr-field"><label>Fim</label><input type="date" data-b="validTo" value="${esc(r.validTo || '')}"></div></div>
    <div class="tr-row"><div class="tr-field"><label>Mostrar para o aluno</label><select data-b="hidden"><option value="no" ${!r.hidden ? 'selected' : ''}>Sempre (dentro das datas)</option><option value="yes" ${r.hidden ? 'selected' : ''}>Não mostrar</option></select></div>
      <div class="tr-field"><label>Arquivar automaticamente</label><select data-b="autoArchive"><option value="no" ${r.autoArchive === false ? 'selected' : ''}>Não</option><option value="yes" ${r.autoArchive !== false ? 'selected' : ''}>Sim, ao vencer</option></select></div></div>
    <div class="tr-field"><label>Orientações gerais da rotina (o aluno vê)</label><textarea data-b="notes" placeholder="Aquecimento, cadência, descanso...">${esc(r.notes)}</textarea></div></div>`;
}

// nível 2: a rotina (dados + lista de treinos), como no MFIT
function vRoutine() {
  const r = P.edit, open = P.infoOpen || r._new;
  let h = `<div class="back-link" data-pa="cancelEdit">${ic('chev-l')}Rotinas do aluno</div>
    <div class="tr-box"><div class="pa-wh"><div style="min-width:0"><h4 style="margin:0">${esc(r.name || 'Nova rotina')}</h4>
      <div class="pa-sub">${esc(fmtDate(r.validFrom))} – ${esc(fmtDate(r.validTo))}</div>
      ${r.goal || r.level ? `<div class="pa-sub">${esc([r.goal, r.level].filter(Boolean).join(' | '))}</div>` : ''}</div>
      <button class="tr-btn sm" data-pa="infoToggle">${open && !r._new ? 'Fechar' : 'Editar dados'}</button></div>
      <div class="pa-kv"><b>Mostrar para o aluno:</b> ${r.hidden ? 'Não mostrar' : 'Sempre'}</div>
      <div class="pa-kv"><b>Arquivar automaticamente:</b> ${r.autoArchive !== false ? 'Sim, ao vencer' : 'Não'}</div>
      ${open ? infoForm(r) : ''}</div>
    <div class="tr-row" style="margin:10px 0"><button class="tr-btn ${P.reorder ? 'solid' : ''}" data-pa="reorder">Reordenar treinos</button><button class="tr-btn solid" data-pa="addW">+ Adicionar treino</button></div>`;
  h += (r.workouts || []).map((w, wi) => `<div class="tr-box pa-wc" data-pa="openW" data-w="${wi}">
      ${LBT().wHead(w.name, wi + 1, 'tag')}<div class="pa-wh"><div style="min-width:0">${LBT().wHead(w.name, wi + 1, 'title')}</div>
        <div class="pa-wr">${P.reorder ? `<button class="tr-btn sm" data-pa="wUp" data-w="${wi}">↑</button><button class="tr-btn sm" data-pa="wDn" data-w="${wi}">↓</button>` : ''}<button class="tr-btn sm" data-pa="wMenu" data-w="${wi}" aria-label="Mais opções">⋯</button></div></div>
      ${w.desc ? `<div class="pa-sub">${esc(w.desc)}</div>` : ''}
      ${r._new ? '' : `<div class="pa-exec">${esc(execInfo(r.rid, w.id))}</div>`}${volumeResumo(w)}
      <div class="tr-row" style="margin-top:10px"><button class="tr-btn sm solid" data-pa="evo" data-w="${wi}">Evolução</button><button class="tr-btn sm" data-pa="fbk" data-w="${wi}">Feedbacks</button><button class="tr-btn sm" data-pa="openW" data-w="${wi}">Abrir ›</button></div></div>`).join('');
  h += `<div class="tr-row" style="margin-top:6px"><button class="tr-btn" data-pa="print">Baixar treino</button><button class="tr-btn" data-pa="preview">Visão do aluno</button></div>
    <button class="tr-btn solid tr-fin" data-pa="saveR" style="margin-top:10px">Salvar rotina</button>`;
  return h;
}

// nível 3: um treino (exercícios recolhidos, abre um por vez), como no MFIT
function vWorkout() {
  const r = P.edit, wi = P.wi, w = r.workouts[wi], n = r.workouts.length, exs = w.exercises || [];
  const keyOf = x => wi + ':' + x.id, allOpen = exs.length > 0 && exs.every(x => P.exOpen[keyOf(x)]);
  const by = {}; let tot = 0;
  exs.forEach(x => { const k = setsOf(x.series); if (!k) return; tot += k; const g = GR()[x.g] || x.g || 'Outros'; by[g] = (by[g] || 0) + k; });
  let h = `<div class="back-link" data-pa="closeW">${ic('chev-l')}${esc(r.name || 'Rotina')}</div>
    <div class="pa-tiles"><button class="tr-btn" data-pa="print">Baixar treino</button><button class="tr-btn" data-pa="preview">Visão do aluno</button><button class="tr-btn" data-pa="evo" data-w="${wi}">Evolução de cargas</button></div>
    <div class="pa-nav"><button class="tr-btn sm" data-pa="prevW" ${wi === 0 ? 'disabled style="opacity:.4"' : ''}>‹ Anterior</button><b>Treino ${wi + 1} de ${n}</b><button class="tr-btn sm" data-pa="nextW" ${wi === n - 1 ? 'disabled style="opacity:.4"' : ''}>Próximo ›</button></div>
    <div class="tr-box"><div style="font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:var(--gray)">Resumo do treino</div>
      <div style="font-size:15px;margin-top:6px"><b>${tot}</b> séries prescritas</div>
      ${Object.keys(by).length ? `<div style="margin-top:8px">${Object.entries(by).sort((a, b) => b[1] - a[1]).map(([g, k]) => `<span class="tr-pill">${esc(g)} ${k}</span>`).join('')}</div>` : ''}</div>
    <div class="tr-box"><button class="tr-btn" data-pa="descToggle" style="width:100%;text-align:left;display:flex;justify-content:space-between"><span>Nome e orientações gerais</span><span>${P.descOpen ? '▴' : '▾'}</span></button>
      ${P.descOpen ? `<div class="tr-field" style="margin-top:10px"><label>Nome do treino</label><input data-b="w.${wi}.name" value="${esc(w.name)}" placeholder="Ex.: Peito e tríceps"></div>
      <div class="tr-field"><label>Orientações gerais do treino</label><textarea data-b="w.${wi}.desc" placeholder="O que o aluno deve saber sobre este treino">${esc(w.desc)}</textarea></div>` : ''}</div>
    <button class="tr-btn solid tr-fin" data-pa="addEx" data-w="${wi}" style="margin:10px 0">+ Adicionar exercício</button>
    <div class="pa-ttl"><b>${esc(w.name)}</b>${exs.length ? `<a data-pa="expAll" data-w="${wi}">${allOpen ? 'Recolher todos' : 'Expandir todos'}</a>` : ''}</div>`;
  if (!exs.length) h += `<div class="tr-empty">Nenhum exercício neste treino ainda.</div>`;
  h += exs.map((ex, ei) => {
    const open = !!P.exOpen[keyOf(ex)], sum = [ex.series, ex.carga, ex.descanso ? ex.descanso + 's' : '', ex.cad ? 'cad. ' + ex.cad : ''].filter(Boolean).join(' · ');
    return `<div class="tr-ed-ex ${ex.bi || (ei > 0 && exs[ei - 1].bi) ? 'bi-link' : ''}"><div class="top pa-top"><img src="${LBT().gif(ex.id)}" loading="lazy" alt="">
      <div style="flex:1;min-width:0;cursor:pointer" data-pa="toggleEx" data-w="${wi}" data-e="${ei}"><b style="font-size:13px;font-weight:600">${esc(ex.n)}</b><div class="pa-sum">${esc(sum) || 'Sem séries definidas'}</div></div>
      <button class="tr-btn sm" data-pa="exMenu" data-w="${wi}" data-e="${ei}" aria-label="Mais opções">⋯</button><button class="tr-btn sm" data-pa="toggleEx" data-w="${wi}" data-e="${ei}" aria-label="Abrir">${open ? '▴' : '▾'}</button></div>
      ${open ? `<div class="grid" style="margin-top:10px"><input class="tr-in" data-b="w.${wi}.e.${ei}.series" value="${esc(ex.series)}" placeholder="Séries (3x10)"><input class="tr-in" data-b="w.${wi}.e.${ei}.carga" value="${esc(ex.carga)}" placeholder="Carga"><input class="tr-in" data-b="w.${wi}.e.${ei}.descanso" value="${esc(ex.descanso)}" placeholder="Descanso (s)" inputmode="numeric"></div>
      <div class="tr-tec">${LBT().TECNICAS.map(t => `<button type="button" data-pa="tec" data-w="${wi}" data-e="${ei}" data-t="${esc(t)}" class="${(ex.tec || []).includes(t) ? 'on' : ''}">${esc(t)}</button>`).join('')}</div>
      <input class="tr-in" style="margin-top:8px;font-size:13px" data-b="w.${wi}.e.${ei}.cad" value="${esc(ex.cad || '')}" placeholder="Cadência (ex.: 3-1-1) — opcional">
      <input class="tr-in" style="margin-top:8px;font-size:13px" data-b="w.${wi}.e.${ei}.notas" value="${esc(ex.notas)}" placeholder="Observações e instruções (opcional)">
      ${ex.alt ? `<div style="font-size:12px;color:var(--gray);margin-top:8px">Alternativo: <b style="color:var(--white)">${esc(ex.alt.n)}</b> <button class="tr-btn sm danger" style="padding:4px 8px" data-pa="altRm" data-w="${wi}" data-e="${ei}">remover</button></div>` : ''}
      ${ei < exs.length - 1 ? `<button type="button" class="tr-btn sm bi-btn ${ex.bi ? 'on' : ''}" data-pa="bi" data-w="${wi}" data-e="${ei}">${ex.bi ? 'Combinado com o próximo ✓' : 'Combinar com o próximo (bi-set, tri-set...)'}</button>` : ''}` : ''}</div>`;
  }).join('');
  h += `<button class="tr-btn solid tr-fin" data-pa="saveR" style="margin-top:12px">Salvar rotina</button>`;
  return h;
}
const LBT = () => window.LBT;

function setBind(path, val) {
  const p = path.split('.'), r = P.edit;
  if (p.length === 1) { if (p[0] === 'hidden' || p[0] === 'autoArchive') r[p[0]] = val === 'yes'; else r[p[0]] = val; }
  else if (p[0] === 'w' && p.length === 3) r.workouts[+p[1]][p[2]] = val;
  else if (p[0] === 'w' && p[2] === 'e') r.workouts[+p[1]].exercises[+p[3]][p[4]] = val;
}
function onInput(e) { const b = e.target.dataset && e.target.dataset.b; if (b && P.edit) setBind(b, e.target.value); }

function cleanRoutine(r) {
  return {
    rid: r.rid, name: String(r.name || '').trim(), goal: String(r.goal || '').trim(), level: r.level || '', notes: String(r.notes || '').trim(),
    validFrom: r.validFrom || today(), validTo: r.validTo || addDays(today(), 30), hidden: !!r.hidden, autoArchive: r.autoArchive !== false, archived: !!r.archived,
    workouts: (r.workouts || []).map(w => ({
      id: w.id, name: String(w.name || '').trim() || 'Treino', desc: String(w.desc || '').trim(),
      exercises: (w.exercises || []).map((x, i, a) => ({ id: x.id, n: x.n, g: x.g || '', series: String(x.series || '').trim(), carga: String(x.carga || '').trim(), descanso: parseInt(x.descanso, 10) || 0, notas: String(x.notas || '').trim(), tec: Array.isArray(x.tec) ? x.tec : [], cad: String(x.cad || '').trim(), bi: !!x.bi && i < a.length - 1, ...(x.alt ? { alt: x.alt } : {}) }))
    }))
  };
}

async function saveEdit() {
  const r = P.edit;
  if (!String(r.name).trim()) return LB().toast('Dê um nome à rotina');
  if (!r.workouts.length || r.workouts.some(w => !(w.exercises || []).length)) return LB().toast('Cada treino precisa de ao menos 1 exercício');
  if (r.validFrom && r.validTo && r.validTo < r.validFrom) return LB().toast('A data final é anterior à inicial');
  const clean = cleanRoutine(r), wasNew = !!r._new;
  const list = P.plan.routines.slice(), i = list.findIndex(x => x.rid === clean.rid);
  if (i >= 0) list[i] = clean; else list.push(clean);
  try {
    P.plan.routines = list; await savePlan(); P.edit = null; P.wi = null; P.infoOpen = false; P.fresh = true; render(); LB().toast('Rotina salva');
    if (wasNew && confirm('Enviar um aviso (push) para ' + String(P.u.name || '').split(' ')[0] + ' de que há TREINO NOVO disponível?')) {
      await LB().set('notices', Date.now().toString(36) + Math.random().toString(36).slice(2, 7), { uid: P.u.uid, name: P.u.name || '', kind: 'treino', text: '', createdAt: Date.now() });
      LB().toast('Aviso de treino novo enviado');
    }
  } catch (e) { LB().toast('Não foi possível salvar a rotina'); }
}

// ----------------------------------------------------------------- treinos: acoes
function pickExercise(title, onPick) {
  const o = pop(`<h3>${esc(title)}</h3><div id="pa-pk"></div><button class="tr-btn solid tr-fin" data-x="1" style="margin-top:10px">Concluir</button>`);
  LBT().picker($('#pa-pk', o), x => { onPick(x); });
  return o;
}
function evoModal(wi) {
  const r = P.edit, w = r.workouts[wi];
  const logs = P.logs.filter(l => l.rid === r.rid && l.wid === w.id).sort((a, b) => a.finishedAt - b.finishedAt);
  let h = `<h3>Evolução de cargas</h3><div style="font-size:12px;color:var(--gray);margin-bottom:10px">${esc(w.name)} · ${logs.length} execução${logs.length !== 1 ? 'ões' : ''}</div>`;
  if (!logs.length) h += '<div class="tr-empty">O aluno ainda não registrou cargas neste treino.</div>';
  else h += (w.exercises || []).map(ex => { const pts = logs.filter(l => l.loads && l.loads[ex.id] != null && String(l.loads[ex.id]).trim() !== '' && l.loads[ex.id] !== '—'); return `<div class="tr-box"><b style="font-size:13px">${esc(ex.n)}</b><div style="margin-top:6px">${pts.length ? pts.map(p => `<span class="tr-pill">${fmtDate(dayKey(p.finishedAt)).slice(0, 5)} · ${esc(p.loads[ex.id])}</span>`).join('') : '<span style="font-size:12px;color:var(--gray)">Sem carga registrada</span>'}</div></div>`; }).join('');
  pop(h);
}
function fbkModal(wi) {
  const r = P.edit, w = r.workouts[wi];
  const logs = P.logs.filter(l => l.rid === r.rid && l.wid === w.id).sort((a, b) => b.finishedAt - a.finishedAt);
  let h = `<h3>Feedbacks do treino</h3><div style="font-size:12px;color:var(--gray);margin-bottom:10px">${esc(w.name)}</div>`;
  if (!logs.length) h += '<div class="tr-empty">Nenhum feedback ainda.</div>';
  else h += logs.map(l => `<div class="tr-box"><div style="font-size:11px;color:var(--gray)">${fmtDate(dayKey(l.finishedAt))} · Intensidade: ${esc(RPE[l.rpe] || '—')}</div>
      ${l.comment ? `<div style="font-size:13px;margin:6px 0">${esc(l.comment)}</div>` : ''}
      ${l.reply ? `<div class="tr-reply"><small>Sua resposta</small>${esc(l.reply)}</div>` : `<textarea data-fr="${l.id}" placeholder="Responder ao aluno"></textarea><button class="tr-btn solid tr-fin" data-fsend="${l.id}" style="margin-top:6px">Responder e resolver</button>`}</div>`).join('');
  const o = pop(h);
  o.addEventListener('click', async e => {
    const b = e.target.closest('[data-fsend]'); if (!b) return;
    const id = b.dataset.fsend, ta = $(`[data-fr="${id}"]`, o), reply = ta ? ta.value.trim() : '';
    try { await LB().upd('workoutLogs', id, { reply, resolved: true, repliedAt: Date.now() }); const l = P.logs.find(x => x.id === id); if (l) { l.reply = reply; l.resolved = true; } LB().toast('Resposta enviada'); o.remove(); fbkModal(wi); } catch (er) { LB().toast('Não foi possível enviar'); }
  });
}
function printRoutine() {
  const r = cleanRoutine(P.edit), nome = String(P.u.name || '');
  const rows = w => w.exercises.map(x => `<tr><td>${esc(x.n)}${x.bi ? ' <small>(bi-set com o próximo)</small>' : ''}</td><td>${esc(x.series)}</td><td>${esc(x.carga)}</td><td>${x.descanso ? x.descanso + 's' : ''}</td><td>${esc([x.cad, x.notas].filter(Boolean).join(' · '))}</td></tr>`).join('');
  const html = `<!doctype html><meta charset="utf-8"><title>${esc(r.name)} — ${esc(nome)}</title><style>body{font-family:Arial,sans-serif;margin:28px;color:#111}h1{margin:0}h2{margin:22px 0 6px;border-bottom:2px solid #c9a45c;padding-bottom:4px}table{width:100%;border-collapse:collapse;font-size:13px}td,th{border-bottom:1px solid #ddd;padding:6px;text-align:left;vertical-align:top}small{color:#666}</style>
    <h1>L BODY — ${esc(r.name)}</h1><div>${esc(nome)} · ${fmtDate(r.validFrom)} a ${fmtDate(r.validTo)}${r.goal ? ' · ' + esc(r.goal) : ''}${r.level ? ' · ' + esc(r.level) : ''}</div>${r.notes ? `<p>${esc(r.notes)}</p>` : ''}
    ${r.workouts.map(w => `<h2>${esc(w.name)}</h2>${w.desc ? `<div>${esc(w.desc)}</div>` : ''}<table><tr><th>Exercício</th><th>Séries</th><th>Carga</th><th>Descanso</th><th>Observações</th></tr>${rows(w)}</table>`).join('')}`;
  const win = window.open('', '_blank'); if (!win) return LB().toast('O navegador bloqueou a janela. Permita pop-ups para baixar.');
  win.document.write(html); win.document.close(); setTimeout(() => win.print(), 400);
}
// "Visão do aluno": mostra a rotina do jeito que o aluno vê no app dele (rotina > treino > exercícios, com orientações)
let PV = null;
// copia as regras de estilo da tela do aluno (#screen-app) para a pré-visualização ficar igual ao que o aluno vê
function pvCss() {
  if (document.getElementById('pv-css')) return;
  const collect = rules => { let out = ''; for (const r of rules) { try { if (r.type === 1 && r.selectorText && r.selectorText.includes('#screen-app')) out += r.cssText.split('#screen-app').join('#pv-root') + ' '; else if (r.type === 4 && r.cssRules) { const inner = collect(r.cssRules); if (inner) out += '@media ' + r.conditionText + '{' + inner + '} '; } } catch (e) {} } return out; };
  let css = ''; for (const sh of document.styleSheets) { try { css += collect(sh.cssRules); } catch (e) {} }
  const st = document.createElement('style'); st.id = 'pv-css'; st.textContent = css; document.head.appendChild(st);
}
function previewRoutine() {
  const r = cleanRoutine(P.edit);
  PV = { r, wi: (P.wi != null && r.workouts[P.wi]) ? P.wi : null };
  const o = document.createElement('div');
  pvCss(); o.id = 'pv-root'; o.className = 'pv-ovl'; o.style.cssText = 'position:fixed;inset:0;z-index:8300;background:#000;overflow:auto';
  o.innerHTML = `<div style="position:sticky;top:0;z-index:2;background:#0b0b0b;border-bottom:1px solid #3a3220;padding:10px 14px;display:flex;justify-content:space-between;align-items:center;gap:10px"><span style="font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:#E8CE92">Visão do aluno · como ele vê</span><button class="tr-btn sm" data-pv="close">Fechar</button></div><div class="pv" style="max-width:480px;margin:0 auto;padding:16px 16px 70px"></div>`;
  document.body.appendChild(o);
  const draw = () => { $('.pv', o).innerHTML = PV.wi == null ? pvRoutine() : pvWorkout(); window.scrollTo(0, 0); o.scrollTop = 0; if (window.LBT && LBT.freezeIso) LBT.freezeIso(o); };
  o.addEventListener('click', e => {
    const a = e.target.closest('[data-pv],[data-act]'); if (!a) return;
    const act = a.dataset.pv || ({ toRoutine: 'toRoutine', gif: 'gif', start: 'start', rest: 'rest' })[a.dataset.act]; if (!act) return;
    if (act === 'start') return LB().toast('Na tela do aluno, aqui o treino é iniciado.');
    if (act === 'rest') { const ex = PV.r.workouts[PV.wi].exercises[+a.dataset.i]; return LBT().rest && LBT().rest(ex.n, +ex.descanso || 60); }
    if (act === 'close') return o.remove();
    if (act === 'toRoutine') { PV.wi = null; return draw(); }
    if (act === 'openW') { PV.wi = +a.dataset.w; return draw(); }
    if (act === 'notes') return pop(`<h3>Orientações gerais</h3><div style="font-size:13px;line-height:1.7;white-space:pre-wrap;color:#d9d0bd">${esc(PV.r.notes)}</div>`);
    if (act === 'gif') {
      const ex = PV.r.workouts[PV.wi].exercises[+a.dataset.i], iso = pvIso(ex);
      const m = pop(`<h3>${esc(ex.n)}</h3><img class="big" src="${LBT().gif(ex.id)}" alt="${esc(ex.n)}" ${iso ? 'data-iso="1"' : ''}>${iso ? '<div class="tr-iso-tag" style="margin-top:10px">Isometria: mantenha a posição, sem se mover</div>' : ''}`);
      if (iso && LBT.freezeIso) LBT.freezeIso(m);
    }
  });
  draw();
}
const pvIso = ex => (window.LBT && LBT.isIso) ? LBT.isIso(ex) : (ex.tec || []).includes('Isometria');
function pvRoutine() {
  const r = PV.r;
  let h = `<div class="lux-kicker">${esc([r.goal, r.level].filter(Boolean).join(' | ') || 'Rotina')}</div><div class="lux-title">${esc(r.name)}</div><p class="lux-sub">${fmtDate(r.validFrom)} – ${fmtDate(r.validTo)}</p>`;
  if (r.notes) h += `<div class="tr-box" data-pv="notes" style="cursor:pointer"><div style="display:flex;justify-content:space-between;align-items:center"><span style="font-size:11px;letter-spacing:.2em;text-transform:uppercase;color:var(--gold)">Orientações gerais</span>${ic('chev-r')}</div></div>`;
  h += (r.workouts || []).map((w, wi) => `<div class="tr-box">${LBT().wHead(w.name, wi + 1)}${w.desc ? `<div style="font-size:12px;color:var(--gray)">${esc(w.desc)}</div>` : ''}
      <div class="tr-status">Você ainda não realizou esse treino</div>${LBT().volResumo(w)}
      <div class="tr-row tr-row3"><button class="tr-btn solid" data-pv="x">Evolução</button><button class="tr-btn" data-pv="x">Feedbacks</button><button class="tr-btn" data-pv="openW" data-w="${wi}">Abrir ›</button></div></div>`).join('');
  return h;
}
function pvWorkout() {
  return LBT().workoutHtml(PV.r, PV.r.workouts[PV.wi]);
}

async function fromLibrary() {
  let lib = []; try { lib = await LB().list('routines'); } catch (e) {}
  lib.sort((a, b) => String(a.name).localeCompare(String(b.name)));
  if (!lib.length) return LB().toast('A biblioteca está vazia. Crie uma rotina em Treinos.');
  const o = pop(`<h3>Atribuir da biblioteca</h3><div class="tr-field"><label>Validade (dias)</label><input id="pa-days" class="tr-in" value="30" inputmode="numeric"></div>
    <div class="tr-field"><label>Rotina</label>${lib.map(r => `<label class="tr-st"><input type="radio" name="pa-lib" value="${esc(r.id)}"> ${esc(r.name)} <small style="color:var(--gray)">· ${(r.workouts || []).length} treino(s)</small></label>`).join('')}</div>
    <button class="tr-btn solid tr-fin" id="pa-lib-ok">Atribuir ao aluno</button>`);
  $('#pa-lib-ok', o).onclick = async () => {
    const sel = $('input[name=pa-lib]:checked', o); if (!sel) return LB().toast('Escolha uma rotina');
    const r = lib.find(x => x.id === sel.value), days = Math.max(1, parseInt($('#pa-days', o).value, 10) || 30), t = today();
    const copy = { rid: uid8() + uid8(), name: r.name, goal: r.goal || '', level: r.level || '', notes: r.notes || '', validFrom: t, validTo: addDays(t, days), workouts: JSON.parse(JSON.stringify(r.workouts || [])) };
    try { P.plan.routines = [...P.plan.routines, cleanRoutine(copy)]; await savePlan(); o.remove(); render(); LB().toast('Rotina atribuída'); } catch (e) { LB().toast('Não foi possível atribuir'); }
  };
}
async function shareModal(i) {
  const r = P.plan.routines[i];
  let students = []; try { students = (await LB().list('users')).filter(u => !['pending', 'blocked', 'deleted'].includes(u.status) && u.uid !== P.u.uid).sort((a, b) => String(a.name).localeCompare(String(b.name))); } catch (e) {}
  const o = pop(`<h3>Compartilhar rotina</h3><div style="font-size:12px;color:var(--gray);margin-bottom:12px">${esc(r.name)}</div>
    <button class="tr-btn tr-fin" id="pa-sh-lib">Salvar na biblioteca de rotinas</button>
    <div class="tr-field" style="margin-top:14px"><label>Copiar para outros alunos</label><div style="max-height:30vh;overflow:auto">${students.map(s => `<label class="tr-st"><input type="checkbox" value="${s.uid}"> ${esc(s.name)}</label>`).join('') || '<div style="color:var(--gray);font-size:13px">Nenhum outro aluno ativo.</div>'}</div></div>
    <button class="tr-btn solid tr-fin" id="pa-sh-ok">Copiar para os selecionados</button>`);
  $('#pa-sh-lib', o).onclick = async () => {
    try { const c = cleanRoutine(r); const id = uid8() + uid8(); await LB().set('routines', id, { name: c.name, goal: c.goal, level: c.level, notes: c.notes, workouts: c.workouts, updatedAt: Date.now() }); LB().toast('Salva na biblioteca'); o.remove(); } catch (e) { LB().toast('Não foi possível salvar'); }
  };
  $('#pa-sh-ok', o).onclick = async () => {
    const uids = $$('input[type=checkbox]:checked', o).map(c => c.value); if (!uids.length) return LB().toast('Escolha ao menos um aluno');
    try {
      for (const uid of uids) {
        const plan = (await LB().get('plans', uid)) || { routines: [], cardio: [] };
        const copy = { ...cleanRoutine(r), rid: uid8() + uid8(), archived: false };
        await LB().set('plans', uid, { routines: [...(plan.routines || []), copy], cardio: plan.cardio || [], updatedAt: Date.now() });
      }
      LB().toast('Rotina copiada para ' + uids.length + ' aluno' + (uids.length > 1 ? 's' : '')); o.remove();
    } catch (e) { LB().toast('Não foi possível copiar'); }
  };
}

// ----------------------------------------------------------------- aeróbico
const CARDIO_TIPOS = ['Esteira', 'Bicicleta', 'Elíptico', 'Caminhada', 'Corrida', 'Escada', 'Remo', 'Outro'];
function vCardio() {
  const l = P.plan.cardio || [];
  let h = `<button class="tr-btn solid tr-fin" data-pa="newC" style="margin-bottom:12px">+ Adicionar aeróbico</button>`;
  if (!l.length) h += `<div class="tr-empty">${ic('pulse')}<div>Nenhum aeróbico prescrito.<br>O que você adicionar aparece para o aluno na aba Treinos.</div></div>`;
  h += l.map((c, i) => `<div class="tr-box"><div style="display:flex;justify-content:space-between;gap:8px"><b>${esc(c.tipo)}</b><span class="tr-pill" style="margin:0">${esc(c.tempo)} min</span></div>
    <div style="font-size:12px;color:var(--gray);margin:4px 0">${esc([c.intensidade && 'Intensidade: ' + c.intensidade, c.freq && c.freq + 'x por semana'].filter(Boolean).join(' · '))}</div>${c.obs ? `<div style="font-size:13px">${esc(c.obs)}</div>` : ''}
    <div class="tr-row"><button class="tr-btn sm" data-pa="editC" data-i="${i}">Editar</button><button class="tr-btn sm danger" data-pa="delC" data-i="${i}">Excluir</button></div></div>`).join('');
  return h;
}
function cardioForm(i) {
  const c = i >= 0 ? P.plan.cardio[i] : { id: uid8(), tipo: 'Esteira', tempo: '30', intensidade: '', freq: '3', obs: '' };
  const o = pop(`<h3>${i >= 0 ? 'Editar' : 'Novo'} aeróbico</h3>
    <div class="tr-field"><label>Tipo</label><select id="pc-t">${CARDIO_TIPOS.map(t => `<option ${c.tipo === t ? 'selected' : ''}>${t}</option>`).join('')}</select></div>
    <div class="tr-row"><div class="tr-field"><label>Duração (min)</label><input id="pc-m" inputmode="numeric" value="${esc(c.tempo)}"></div><div class="tr-field"><label>Vezes por semana</label><input id="pc-f" inputmode="numeric" value="${esc(c.freq)}"></div></div>
    <div class="tr-field"><label>Intensidade</label><input id="pc-i" value="${esc(c.intensidade)}" placeholder="Ex.: leve, 130 bpm, zona 2"></div>
    <div class="tr-field"><label>Observações</label><textarea id="pc-o">${esc(c.obs)}</textarea></div>
    <button class="tr-btn solid tr-fin" id="pc-ok">Salvar</button>`);
  $('#pc-ok', o).onclick = async () => {
    const n = { id: c.id, tipo: $('#pc-t', o).value, tempo: $('#pc-m', o).value.trim(), freq: $('#pc-f', o).value.trim(), intensidade: $('#pc-i', o).value.trim(), obs: $('#pc-o', o).value.trim() };
    if (!n.tempo) return LB().toast('Informe a duração');
    const l = (P.plan.cardio || []).slice(); if (i >= 0) l[i] = n; else l.push(n);
    try { P.plan.cardio = l; await savePlan(); o.remove(); render(); LB().toast('Aeróbico salvo'); } catch (e) { LB().toast('Não foi possível salvar'); }
  };
}

// ----------------------------------------------------------------- frequência
function vFreq() {
  const t = today(), days = {}; P.logs.forEach(l => { days[dayKey(l.finishedAt)] = (days[dayKey(l.finishedAt)] || 0) + 1; });
  const weeks = [];
  const monday = k => { const d = new Date(k + 'T12:00:00'); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return d.toISOString().slice(0, 10); };
  const m0 = monday(t);
  for (let w = 7; w >= 0; w--) { const ws = addDays(m0, -7 * w); let n = 0; for (let i = 0; i < 7; i++) n += days[addDays(ws, i)] || 0; weeks.push({ ws, n }); }
  const max = Math.max(1, ...weeks.map(x => x.n));
  const last30 = Array.from({ length: 30 }, (_, i) => addDays(t, -29 + i));
  const en = engagement();
  return `<div class="tr-section-title">Treinos por semana (últimas 8)</div>
    <div class="tr-box"><div style="display:flex;gap:6px;align-items:flex-end;height:110px;margin-bottom:6px">${weeks.map(x => `<div style="flex:1;text-align:center"><div style="height:${Math.round(x.n / max * 80)}px;min-height:2px;background:linear-gradient(180deg,#E8CE92,#B9821A);border-radius:4px"></div><div style="font-size:10px;color:var(--gray);margin-top:4px">${esc(fmtDate(x.ws).slice(0, 5))}</div><div style="font-size:11px;font-weight:700">${x.n}</div></div>`).join('')}</div></div>
    <div class="tr-section-title" style="margin-top:16px">Últimos 30 dias</div>
    <div class="tr-box"><div style="display:flex;flex-wrap:wrap;gap:4px">${last30.map(k => `<div title="${esc(fmtDate(k))}" style="width:calc(10% - 4px);aspect-ratio:1;border-radius:6px;background:${days[k] ? 'linear-gradient(135deg,#C9A45C,#E8CE92)' : '#ebe3cf'};display:flex;align-items:center;justify-content:center;font-size:10px;color:${days[k] ? '#14100a' : '#8b7f68'};font-weight:${days[k] ? 700 : 500}">${k.slice(8)}</div>`).join('')}</div>
    <div style="font-size:12px;color:var(--gray);margin-top:12px;font-weight:600">${en.total} treino${en.total !== 1 ? 's' : ''} finalizado${en.total !== 1 ? 's' : ''} no total · média de ${en.avg}x por semana (últimas 4 semanas).</div></div>`;
}

// ----------------------------------------------------------------- anotações (só o professor vê)
function vNotas() {
  return `<div class="tr-box"><div class="tr-field"><label>Nova anotação (só você vê)</label><textarea id="pn-t" rows="3" placeholder="Lesão, preferências, combinados..."></textarea></div>
    <button class="tr-btn solid tr-fin" data-pa="addNote">Salvar anotação</button></div>
    <div style="margin-top:16px">${P.notes.length ? P.notes.slice().sort((a, b) => b.at - a.at).map(n => `<div class="tr-box"><div style="font-size:11px;color:var(--gray)">${esc(fmtDate(dayKey(n.at)))}</div><div style="font-size:13px;margin:6px 0;white-space:pre-wrap">${esc(n.text)}</div><button class="tr-btn sm danger" data-pa="delNote" data-id="${esc(n.id)}">Excluir</button></div>`).join('') : '<div class="tr-empty">Nenhuma anotação ainda.</div>'}</div>`;
}

// ----------------------------------------------------------------- dieta (PDF do protocolo nutricional)
const MAX_PDF = 2 * 1024 * 1024, CHUNK = 500000;
async function loadDiet() { try { P.diet = (await LB().get('nutrition', P.u.uid)) || null; } catch (e) { P.diet = null; } P.dietLoaded = true; }
function vDieta() {
  const m = P.diet;
  const cur = !P.dietLoaded ? '<div class="tr-empty">Carregando...</div>' : m
    ? `<div class="tr-box"><div class="fbk-h"><b>${esc(m.name || 'Protocolo.pdf')}</b><span class="fbk-ok">anexado</span></div>
        <div style="font-size:12px;margin:6px 0 10px">${Math.round((m.size || 0) / 1024)} KB · enviado em ${esc(fmtDate(dayKey(m.updatedAt)))}</div>
        <div class="tr-row"><button class="tr-btn solid" data-pa="dOpen">Abrir PDF</button><button class="tr-btn danger" data-pa="dDel">Remover</button></div></div>`
    : '<div class="tr-empty">Nenhuma dieta anexada para este aluno ainda.</div>';
  return `<p style="font-size:13px;color:#d8cfb8;margin:0 0 14px">Anexe o PDF da dieta (até 2 MB). O aluno vê na tela inicial, em Nutrição.</p>${cur}
    <div class="tr-box" style="margin-top:14px"><div class="tr-field"><label>${m ? 'Substituir por outro PDF' : 'Arquivo PDF'}</label><input id="pd-f" type="file" accept="application/pdf"></div>
    <button class="tr-btn solid tr-fin" data-pa="dUp">Enviar PDF</button>
    <div class="tr-row" style="margin-top:10px"><button class="tr-btn" data-pa="notice" data-k="dieta">Avisar o aluno: dieta nova</button></div></div>`;
}
async function dietPdf() {
  const m = P.diet; let b64 = '';
  for (let i = 0; i < m.chunks; i++) { const c = await LB().get('nutritionFiles', P.u.uid + '_' + i); b64 += (c && c.d) || ''; }
  const bin = atob(b64), arr = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
  return new Blob([arr], { type: 'application/pdf' });
}
async function dietUpload() {
  const uid = P.u.uid, inp = ov.querySelector('#pd-f'), f = inp && inp.files[0];
  if (!f) return LB().toast('Escolha o arquivo PDF');
  if (f.type !== 'application/pdf') return LB().toast('O arquivo precisa ser PDF');
  if (f.size > MAX_PDF) return LB().toast('PDF muito grande (máximo 2 MB). Comprima o arquivo.');
  const btn = ov.querySelector('[data-pa="dUp"]'); btn.disabled = true; btn.textContent = 'Enviando...';
  try {
    const b64 = await new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(String(r.result).split(',')[1]); r.onerror = rej; r.readAsDataURL(f); });
    const n = Math.ceil(b64.length / CHUNK), old = (P.diet || {}).chunks || 0;
    for (let i = 0; i < n; i++) await LB().set('nutritionFiles', uid + '_' + i, { uid, i, d: b64.slice(i * CHUNK, (i + 1) * CHUNK) });
    for (let i = n; i < old; i++) await LB().del('nutritionFiles', uid + '_' + i);
    P.diet = { uid, name: f.name, size: f.size, chunks: n, updatedAt: Date.now() };
    await LB().set('nutrition', uid, P.diet);
    LB().toast('Dieta enviada'); render();
  } catch (e) { btn.disabled = false; btn.textContent = 'Enviar PDF'; LB().toast('Erro ao enviar: ' + (e.code || e.message)); }
}
async function dietDelete() {
  if (!confirm('Remover a dieta deste aluno?')) return;
  try {
    for (let i = 0; i < (P.diet.chunks || 0); i++) await LB().del('nutritionFiles', P.u.uid + '_' + i);
    await LB().del('nutrition', P.u.uid); P.diet = null; LB().toast('Dieta removida'); render();
  } catch (e) { LB().toast('Não foi possível remover'); }
}

// ----------------------------------------------------------------- avisos (push)
function vAvisos() {
  return `<div class="tr-box"><p style="font-size:13px;color:var(--gray);margin:0 0 14px">Envia uma notificação para o celular do aluno (se ele tiver ativado os avisos) e deixa o recado no sino dele.</p>
    <div class="tr-row"><button class="tr-btn solid" data-pa="notice" data-k="treino">Treino novo disponível</button></div>
    <div class="tr-row" style="margin-top:8px"><button class="tr-btn solid" data-pa="notice" data-k="dieta">Dieta nova disponível</button></div>
    <div class="tr-row" style="margin-top:8px"><button class="tr-btn" data-pa="notice" data-k="fisico">Responder atualização do físico</button></div></div>
    <div class="tr-section-title">Avisar pelo WhatsApp</div>
    <div class="tr-box"><p style="font-size:13px;color:var(--gray);margin:0 0 14px">Abre o WhatsApp do aluno com a mensagem pronta. É só tocar em enviar.${P.u.phone ? '' : ' <b>Este aluno ainda não tem WhatsApp cadastrado.</b>'}</p>
    ${vWaBtns()}</div>`;
}
function vWaBtns() {
  const u = P.u, t = today();
  const dl = d => Math.round((new Date(d + 'T00:00:00') - new Date(t + 'T00:00:00')) / 86400000);
  const st = d => !d ? 'sem data cadastrada' : dl(d) < 0 ? 'venceu em ' + fmtDate(d) : dl(d) === 0 ? 'vence hoje' : 'vence em ' + fmtDate(d);
  const act = (P.plan.routines || []).filter(r => !r.archived && r.validTo).sort((a, b) => String(b.validTo).localeCompare(String(a.validTo)))[0];
  const B = (k, n, sub, extra) => `<button class="tr-btn" style="width:100%;text-align:left;margin-bottom:8px;display:block" data-pa="waAv" data-k="${k}"${extra || ''}><b>${n}</b><br><small>${sub}</small></button>`;
  const dAttr = (kind, label, d) => ` data-kind="${kind}" data-lbl="${esc(label)}" data-d="${esc(d || '')}"`;
  return B('plano', 'Plano vencido / vencendo', st(u.planEnd), dAttr('venc', 'plano', u.planEnd))
    + B('treino', 'Treino vencido / vencendo', act ? esc(act.name || 'Rotina') + ' · ' + st(act.validTo) : 'sem rotina ativa com data', dAttr('venc', 'treino ' + (act && act.name || ''), act && act.validTo))
    + B('troca', 'Troca de treino', st(u.treinoTrocaEm), dAttr('troca', 'troca de treino', u.treinoTrocaEm))
    + B('fisico', 'Atualização do físico', st(u.fisicoEm), dAttr('troca', 'atualização do físico', u.fisicoEm))
    + B('cobrar', 'Cobrar o feedback da semana', 'Lembra de enviar o feedback pelo app', dAttr('cobrar', '', ''))
    + B('analisado', 'Feedback analisado', 'Avisa que o Lira já viu o feedback', dAttr('analisado', '', ''))
    + B('idle', 'Aluno parado (sem treinar)', 'Chama de volta para o foco', dAttr('idle', '', ''));
}

// ----------------------------------------------------------------- pagamentos (só o professor; o aluno nunca vê valores)
// payments/{uid_timestamp} = { uid, name, plan, days, amount, paidAt, method, note, prevEnd, newEnd, startFrom, createdAt }
const PLANOS = [['mensal', 'Mensal', 30], ['trimestral', 'Trimestral', 90], ['semestral', 'Semestral', 180], ['anual', 'Anual', 365], ['outro', 'Outro', 0]];
const FORMAS = ['Pix', 'Cartão', 'Dinheiro', 'Transferência', 'Outro'];
const MESES = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
const isDate = k => /^\d{4}-\d{2}-\d{2}$/.test(String(k || ''));
// contas de data em UTC ao meio-dia: não erra por fuso nem por horário de verão
const addDaysUTC = (k, n) => { const d = new Date(k + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const diffUTC = (a, b) => Math.round((new Date(a + 'T12:00:00Z') - new Date(b + 'T12:00:00Z')) / 86400000);
const brl = v => Number(v || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
// aceita "600", "600,00", "1.200,50", "R$ 600" e "600.50"
function parseBRL(s) {
  let t = String(s || '').replace(/[^\d.,]/g, '');
  if (!t) return NaN;
  if (t.includes(',')) t = t.replace(/\./g, '').replace(',', '.');
  else if (/^\d{1,3}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, '');
  const n = Math.round(parseFloat(t) * 100) / 100;
  return isFinite(n) ? n : NaN;
}
const payOrder = (a, b) => String(b.paidAt || '').localeCompare(String(a.paidAt || '')) || (b.createdAt || 0) - (a.createdAt || 0);
const payLine = p => [fmtDate(p.paidAt), p.plan, brl(p.amount), p.method].filter(Boolean).map(esc).join(' · ');
// novo vencimento: ativo soma ao vencimento; vencido deixa escolher; sem vencimento conta da data do pagamento
function calcEnd(prev, paidAt, days, from) {
  if (!isDate(paidAt) || !(days > 0)) return null;
  if (!isDate(prev)) return { mode: 'novo', base: paidAt, end: addDaysUTC(paidAt, days), late: 0 };
  if (prev >= paidAt) return { mode: 'ativo', base: prev, end: addDaysUTC(prev, days), late: 0 };
  const late = diffUTC(paidAt, prev), f = from === 'pagamento' ? 'pagamento' : 'vencimento', base = f === 'pagamento' ? paidAt : prev;
  return { mode: f, base, end: addDaysUTC(base, days), late, expired: true };
}

async function loadPays() {
  try { P.pays = (await LB().listWhere('payments', 'uid', P.u.uid)).sort(payOrder); } catch (e) { P.pays = P.pays || []; LB().toast('Não foi possível carregar os pagamentos'); }
}
function vPag() {
  const u = P.u, t = today(), pe = isDate(u.planEnd) ? u.planEnd : '';
  const n = pe ? diffUTC(pe, t) : null;
  const st = !pe ? 'sem data cadastrada' : n < 0 ? 'venceu há ' + (-n) + (n === -1 ? ' dia' : ' dias') : n === 0 ? 'vence hoje' : 'faltam ' + n + (n === 1 ? ' dia' : ' dias');
  let h = `<div class="tr-box"><div class="pa-kv" style="margin-top:0"><b>Vencimento do plano:</b> ${pe ? fmtDate(pe) : '—'} <span style="color:${n != null && n < 0 ? COLOR.red : 'inherit'}">(${st})</span></div>
    <button class="tr-btn solid tr-fin" data-pa="payNew" style="margin-top:12px">+ Registrar pagamento</button>
    <div class="pa-sub" style="margin-top:8px">Ao registrar, o vencimento do plano é atualizado sozinho. Os valores ficam só para você; o aluno não vê.</div></div>
    <div class="tr-section-title">Histórico de pagamentos</div>`;
  if (P.pays == null) return h + '<div class="tr-empty">Carregando...</div>';
  if (!P.pays.length) return h + '<div class="tr-empty">Nenhum pagamento registrado para este aluno.</div>';
  h += P.pays.map(p => `<div class="tr-box"><div class="pa-wh"><div style="min-width:0"><b style="font-size:14px">${payLine(p)}</b>
      <div class="pa-sub">vence ${esc(fmtDate(p.newEnd))}${p.startFrom === 'pagamento' ? ' · contado da data do pagamento' : p.startFrom === 'vencimento' ? ' · contado do vencimento' : ''}</div>
      ${p.note ? `<div class="pa-sub">${esc(p.note)}</div>` : ''}</div>
      <button class="tr-btn sm danger" data-pa="payDel" data-id="${esc(p.id)}">Excluir</button></div></div>`).join('');
  return h;
}

// formulário: aberto pelo painel do aluno ou pelo cadastro (LBP.pay(user))
async function payForm(u, onSaved) {
  if (!u || !u.uid) return;
  const S = { prev: isDate(u.planEnd) ? u.planEnd : '', from: 'vencimento', busy: false };
  const o = pop(`<h3 style="margin-bottom:4px">Registrar pagamento</h3><div class="pa-sub" style="margin:0 0 14px">${esc(u.name || '')}</div>
    <div class="tr-field"><label>Plano</label><select id="pg-plan"><option value="">Escolha o plano</option>${PLANOS.map(([k, n, d]) => `<option value="${k}">${n}${d ? ' (' + d + ' dias)' : ' (digitar os dias)'}</option>`).join('')}</select></div>
    <div class="tr-field" id="pg-days-w" style="display:none"><label>Número de dias</label><input id="pg-days" type="number" inputmode="numeric" min="1" max="3650" placeholder="Ex.: 45"></div>
    <div class="tr-row"><div class="tr-field"><label>Valor pago (R$)</label><input id="pg-amt" inputmode="decimal" placeholder="600,00" autocomplete="off"></div>
      <div class="tr-field"><label>Data do pagamento</label><input id="pg-date" type="date" value="${esc(today())}"></div></div>
    <div class="tr-field"><label>Forma de pagamento (opcional)</label><select id="pg-met"><option value="">Não informar</option>${FORMAS.map(f => `<option>${f}</option>`).join('')}</select></div>
    <div class="tr-field"><label>Observação (opcional)</label><input id="pg-note" maxlength="300" placeholder="Ex.: pagou em duas vezes"></div>
    <div class="tr-box" id="pg-calc" style="margin:12px 0"></div>
    <button class="tr-btn solid tr-fin" id="pg-ok">Salvar pagamento</button>`);
  const q = s => o.querySelector(s);
  const days = () => { const k = q('#pg-plan').value, p = PLANOS.find(x => x[0] === k); if (!p) return 0; return p[2] || (parseInt(q('#pg-days').value, 10) || 0); };
  const paint = () => {
    q('#pg-days-w').style.display = q('#pg-plan').value === 'outro' ? '' : 'none';
    const box = q('#pg-calc'), paid = q('#pg-date').value, d = days();
    if (!q('#pg-plan').value) { box.innerHTML = '<div class="pa-sub" style="margin:0">Escolha o plano para ver o novo vencimento.</div>'; return; }
    if (!(d > 0)) { box.innerHTML = '<div class="pa-sub" style="margin:0">Digite o número de dias do plano.</div>'; return; }
    if (!isDate(paid)) { box.innerHTML = '<div class="pa-sub" style="margin:0">Informe a data do pagamento.</div>'; return; }
    const c = calcEnd(S.prev, paid, d, S.from);
    let h = '';
    if (c.expired) h += `<div style="font-size:13px;margin-bottom:8px"><b style="color:${COLOR.red}">Plano vencido em ${fmtDate(S.prev)}</b> · ${c.late} ${c.late === 1 ? 'dia' : 'dias'} de atraso até o pagamento</div>
      <div style="font-size:12px;margin-bottom:6px">De onde contar os ${d} dias?</div>
      <button type="button" class="tr-btn ${S.from === 'vencimento' ? 'solid' : ''}" data-from="vencimento" style="width:100%;text-align:left;margin-bottom:6px">${S.from === 'vencimento' ? '● ' : '○ '}A partir do vencimento (não perder os dias de atraso)</button>
      <button type="button" class="tr-btn ${S.from === 'pagamento' ? 'solid' : ''}" data-from="pagamento" style="width:100%;text-align:left;margin-bottom:10px">${S.from === 'pagamento' ? '● ' : '○ '}A partir da data do pagamento</button>`;
    else if (c.mode === 'ativo') h += `<div class="pa-sub" style="margin:0 0 6px">Plano em dia: os ${d} dias são somados ao vencimento atual.</div>`;
    else h += `<div class="pa-sub" style="margin:0 0 6px">Aluno sem vencimento cadastrado: os ${d} dias contam da data do pagamento.</div>`;
    h += `<div style="font-size:14px">Vencimento atual: <b>${S.prev ? fmtDate(S.prev) : 'sem data'}</b> → Novo vencimento: <b>${fmtDate(c.end)}</b></div>`;
    box.innerHTML = h;
  };
  o.addEventListener('input', paint); o.addEventListener('change', paint);
  o.addEventListener('click', e => { const f = e.target.closest('[data-from]'); if (f) { S.from = f.dataset.from; paint(); } });
  paint();
  // confere o vencimento mais recente no banco (o cadastro aberto pode estar desatualizado)
  LB().get('users', u.uid).then(fr => { if (fr && isDate(fr.planEnd) && fr.planEnd !== S.prev) { S.prev = fr.planEnd; paint(); } else if (fr && !isDate(fr.planEnd) && S.prev) { S.prev = ''; paint(); } }).catch(() => {});
  q('#pg-ok').onclick = async () => {
    if (S.busy) return;
    const k = q('#pg-plan').value, p = PLANOS.find(x => x[0] === k), d = days(), paid = q('#pg-date').value, amount = parseBRL(q('#pg-amt').value);
    if (!p) return LB().toast('Escolha o plano');
    if (!(d > 0 && d <= 3650)) return LB().toast('Digite o número de dias (1 a 3650)');
    if (!(amount > 0)) return LB().toast('Informe o valor pago (ex.: 600 ou 600,00)');
    if (!isDate(paid)) return LB().toast('Informe a data do pagamento');
    const c = calcEnd(S.prev, paid, d, S.from), now = Date.now(), id = u.uid + '_' + now;
    const rec = { uid: u.uid, name: u.name || '', plan: p[2] ? p[1] : 'Outro (' + d + ' dias)', days: d, amount, paidAt: paid, method: q('#pg-met').value || '', note: q('#pg-note').value.trim(), prevEnd: S.prev || '', newEnd: c.end, startFrom: c.mode, createdAt: now };
    const btn = q('#pg-ok'); S.busy = true; btn.disabled = true; btn.textContent = 'Salvando...';
    try {
      await LB().set('payments', id, rec);
      try { await LB().upd('users', u.uid, { planEnd: c.end }); }
      catch (er) { await LB().del('payments', id).catch(() => {}); throw er; }
    } catch (er) { S.busy = false; btn.disabled = false; btn.textContent = 'Salvar pagamento'; return LB().toast('Erro ao salvar: ' + (er.code || er.message)); }
    u.planEnd = c.end;
    const mu = window.modalUser && window.modalUser();
    if (mu && mu.uid === u.uid) { mu.planEnd = c.end; const inp = document.getElementById('plan-end-input'); if (inp) inp.value = c.end; }
    o.remove();
    LB().toast('Pagamento registrado · novo vencimento ' + fmtDate(c.end));
    if (onSaved) onSaved({ id, ...rec });
    finRefresh();
  };
}
// excluir lançamento: confirmação no próprio app; o vencimento não muda
function payDelete(p, onDone) {
  const o = pop(`<h3 style="margin-bottom:10px">Excluir lançamento?</h3>
    <div class="tr-box"><b style="font-size:14px">${payLine(p)}</b><div class="pa-sub">${esc(p.name || '')} · vence ${esc(fmtDate(p.newEnd))}</div></div>
    <p style="font-size:13px;margin:10px 0 14px">O vencimento do plano <b>não</b> volta sozinho. Se precisar, ajuste a data em "Vencimento do plano" no cadastro do aluno.</p>
    <div class="tr-row"><button class="tr-btn" data-x="1">Cancelar</button><button class="tr-btn danger" id="pg-del-ok">Excluir</button></div>`);
  o.querySelector('#pg-del-ok').onclick = async ev => {
    ev.target.disabled = true;
    try { await LB().del('payments', p.id); o.remove(); LB().toast('Lançamento excluído'); if (onDone) onDone(); finRefresh(); }
    catch (er) { ev.target.disabled = false; LB().toast('Não foi possível excluir'); }
  };
}

// resumo financeiro do professor: total do mês, quantidade e lançamentos
const FIN = { ov: null, month: '', all: null };
const monthAdd = (m, n) => { const [y, mm] = m.split('-').map(Number), d = new Date(Date.UTC(y, mm - 1 + n, 15)); return d.toISOString().slice(0, 7); };
async function finLoad() { try { FIN.all = (await LB().list('payments')).sort(payOrder); } catch (e) { FIN.all = []; LB().toast('Não foi possível carregar os pagamentos'); } }
function finRefresh() { if (FIN.ov) finLoad().then(finRender); }
function finRender() {
  if (!FIN.ov) return;
  const m = FIN.month, [y, mm] = m.split('-');
  const list = (FIN.all || []).filter(p => String(p.paidAt || '').slice(0, 7) === m);
  const total = list.reduce((s, p) => s + (Number(p.amount) || 0), 0);
  const by = {}; list.forEach(p => { const k = p.method || 'Não informado'; by[k] = (by[k] || 0) + (Number(p.amount) || 0); });
  let h = `<div class="back-link" data-fn="close">${ic('chev-l')}Voltar</div>
    <div class="lux-kicker">Financeiro</div><div class="lux-title">Pagamentos <em>recebidos</em></div>
    <div class="pa-nav"><button class="tr-btn sm" data-fn="prev">‹ Anterior</button><b>${MESES[+mm - 1]} de ${y}</b><button class="tr-btn sm" data-fn="next">Próximo ›</button></div>
    <div class="tr-box"><div style="font-size:12px;letter-spacing:.1em;text-transform:uppercase">Total recebido no mês</div>
      <div style="font-size:26px;font-weight:700;margin-top:4px">${brl(total)}</div>
      <div class="pa-sub">${list.length} ${list.length === 1 ? 'pagamento' : 'pagamentos'}${Object.keys(by).length ? ' · ' + Object.entries(by).sort((a, b) => b[1] - a[1]).map(([k, v]) => esc(k) + ' ' + brl(v)).join(' · ') : ''}</div></div>
    <div class="tr-section-title">Lançamentos do mês</div>`;
  if (FIN.all == null) h += '<div class="tr-empty">Carregando...</div>';
  else if (!list.length) h += '<div class="tr-empty">Nenhum pagamento registrado neste mês.</div>';
  else h += list.map(p => `<div class="tr-box"><div class="pa-wh"><div style="min-width:0"><b style="font-size:14px">${esc(p.name || 'Aluno')}</b>
      <div class="pa-sub">${payLine(p)} · vence ${esc(fmtDate(p.newEnd))}</div>${p.note ? `<div class="pa-sub">${esc(p.note)}</div>` : ''}</div>
      <div class="pa-wr"><button class="tr-btn sm" data-fn="aluno" data-uid="${esc(p.uid)}">Aluno</button><button class="tr-btn sm danger" data-fn="del" data-id="${esc(p.id)}">Excluir</button></div></div></div>`).join('');
  FIN.ov.innerHTML = `<div class="lbs-in">${h}</div>`;
}
async function finance() {
  if (FIN.ov) FIN.ov.remove();
  FIN.month = today().slice(0, 7); FIN.all = null;
  const o = FIN.ov = document.createElement('div');
  o.className = 'lbs'; o.style.zIndex = 6600;
  o.addEventListener('click', async e => {
    const b = e.target.closest('[data-fn]'); if (!b) return;
    const a = b.dataset.fn;
    if (a === 'close') { o.remove(); FIN.ov = null; document.body.style.overflow = ''; return; }
    if (a === 'prev' || a === 'next') { FIN.month = monthAdd(FIN.month, a === 'prev' ? -1 : 1); o.scrollTop = 0; return finRender(); }
    if (a === 'del') { const p = (FIN.all || []).find(x => x.id === b.dataset.id); if (p) payDelete(p); return; }
    if (a === 'aluno') { try { const u = await LB().get('users', b.dataset.uid); if (!u) return LB().toast('Aluno não encontrado'); openPag({ uid: b.dataset.uid, ...u }); } catch (er) { LB().toast('Não foi possível abrir o aluno'); } }
  });
  document.body.appendChild(o); document.body.style.overflow = 'hidden';
  finRender(); await finLoad(); finRender();
}
// abre o painel do aluno direto em Pagamentos
async function openPag(u) {
  await open(u); if (!ov) return;
  P.tab = 'pag'; P.fresh = true; render(); await loadPays(); if (P.tab === 'pag') render();
}

// menu de opções (⋯): repassa o clique para o tratador principal
function menuPop(title, items, wi, ei) {
  const o = pop(`<h3 style="margin-bottom:12px">${esc(title)}</h3>` + items.map(([t, act, cls]) => `<button class="tr-btn ${cls || ''} tr-fin" style="margin-bottom:8px" data-pa="${act}" data-w="${wi}"${ei != null ? ` data-e="${ei}"` : ''}>${esc(t)}</button>`).join(''));
  o.addEventListener('click', ev => { const bt = ev.target.closest('[data-pa]'); if (bt) { o.remove(); onClick({ target: bt }); } });
}

// ----------------------------------------------------------------- cliques
async function onClick(e) {
  const b = e.target.closest('[data-pa]'); if (!b) return;
  const a = b.dataset.pa, i = +b.dataset.i, wi = +b.dataset.w, ei = +b.dataset.e;
  if (a === 'close') return closePanel();
  if (a === 'menu') { P.tab = 'menu'; P.edit = null; P.wi = null; P.fresh = true; return render(); }
  if (a === 'go') {
    const v = b.dataset.v;
    if (v.startsWith('f:')) return window.LBF && window.LBF.ficha(P.u, v.slice(2));
    if (v === 'wa') return window.LBX && window.LBX.waOpen(P.u);
    P.tab = v; P.edit = null; P.wi = null; P.fresh = true; render();
    if (v === 'dieta') { P.dietLoaded = false; await loadDiet(); if (P.tab === 'dieta') render(); }
    if (v === 'pag') { await loadPays(); if (P.tab === 'pag') render(); }
    return;
  }
  // pagamentos (só o professor)
  if (a === 'payNew') return payForm(P.u, rec => { P.pays = [rec, ...(P.pays || [])].sort(payOrder); if (P.tab === 'pag') render(); });
  if (a === 'payDel') { const p = (P.pays || []).find(x => x.id === b.dataset.id); if (p) payDelete(p, () => { P.pays = P.pays.filter(x => x.id !== p.id); if (P.tab === 'pag') render(); }); return; }
  if (a === 'dOpen') { try { window.open(URL.createObjectURL(await dietPdf()), '_blank'); } catch (er) { LB().toast('Não foi possível abrir'); } return; }
  if (a === 'dUp') return dietUpload();
  if (a === 'dDel') return dietDelete();
  if (a === 'toggleArch') { P.showArch = !P.showArch; return render(); }
  if (a === 'newR') { const t = today(); P.edit = { _new: true, rid: uid8() + uid8(), name: '', goal: '', level: '', notes: '', validFrom: t, validTo: addDays(t, 30), hidden: false, autoArchive: true, workouts: [newWorkout(1)] }; P.wi = null; P.infoOpen = true; P.reorder = false; P.exOpen = {}; P.fresh = true; return render(); }
  if (a === 'openR') { P.edit = JSON.parse(JSON.stringify(P.plan.routines[i])); P.edit.workouts = P.edit.workouts || []; P.wi = null; P.infoOpen = false; P.reorder = false; P.exOpen = {}; P.fresh = true; return render(); }
  if (a === 'cancelEdit') { P.edit = null; P.wi = null; P.infoOpen = false; P.fresh = true; return render(); }
  if (a === 'fromLib') return fromLibrary();
  if (a === 'cloneR') {
    const c = JSON.parse(JSON.stringify(P.plan.routines[i])); const t = today();
    c.rid = uid8() + uid8(); c.name = c.name + ' (cópia)'; c.archived = false; c.autoArchive = c.autoArchive !== false; c.validFrom = t; c.validTo = addDays(t, 30); c.workouts.forEach(w => { w.id = uid8(); });
    try { P.plan.routines = [...P.plan.routines, c]; await savePlan(); render(); LB().toast('Rotina clonada'); } catch (er) { LB().toast('Não foi possível clonar'); }
    return;
  }
  if (a === 'archR') { const l = P.plan.routines.slice(); l[i] = { ...l[i], archived: !l[i].archived }; try { P.plan.routines = l; await savePlan(); render(); LB().toast(l[i].archived ? 'Rotina arquivada' : 'Rotina reativada'); } catch (er) { LB().toast('Não foi possível alterar'); } return; }
  if (a === 'delR') {
    const r = P.plan.routines[i];
    if (!confirm('Excluir a rotina "' + r.name + '" deste aluno? Isso não afeta a biblioteca nem outros alunos.')) return;
    try { P.plan.routines = P.plan.routines.filter((_, k) => k !== i); await savePlan(); render(); LB().toast('Rotina excluída'); } catch (er) { LB().toast('Não foi possível excluir'); }
    return;
  }
  if (a === 'shareR') return shareModal(i);
  // editor
  const r = P.edit;
  if (a === 'saveR') return saveEdit();
  if (a === 'openW') { P.wi = wi; P.fresh = true; return render(); }
  if (a === 'closeW') { P.wi = null; P.fresh = true; return render(); }
  if (a === 'prevW') { if (P.wi > 0) P.wi--; P.fresh = true; return render(); }
  if (a === 'nextW') { if (P.wi < r.workouts.length - 1) P.wi++; P.fresh = true; return render(); }
  if (a === 'infoToggle') { P.infoOpen = !P.infoOpen; return render(); }
  if (a === 'reorder') { P.reorder = !P.reorder; return render(); }
  if (a === 'descToggle') { P.descOpen = !P.descOpen; return render(); }
  if (a === 'toggleEx') { const x = r.workouts[wi].exercises[ei], k = wi + ':' + x.id; P.exOpen[k] = !P.exOpen[k]; return render(); }
  if (a === 'expAll') { const l = r.workouts[wi].exercises, all = l.every(x => P.exOpen[wi + ':' + x.id]); l.forEach(x => { P.exOpen[wi + ':' + x.id] = !all; }); return render(); }
  if (a === 'wMenu') return menuPop('Treino ' + (wi + 1) + ' — ' + r.workouts[wi].name, [['Abrir treino', 'openW'], ['Subir', 'wUp'], ['Descer', 'wDn'], ['Remover treino', 'rmW', 'danger']], wi);
  if (a === 'exMenu') return menuPop(r.workouts[wi].exercises[ei].n, [['Trocar exercício', 'swap'], ['Exercício alternativo', 'alt'], ['Subir', 'exUp'], ['Descer', 'exDn'], ['Remover exercício', 'exRm', 'danger']], wi, ei);
  if (a === 'addW') { r.workouts.push(newWorkout(r.workouts.length + 1)); P.wi = r.workouts.length - 1; P.descOpen = true; P.fresh = true; return render(); }
  if (a === 'rmW') { if (confirm('Remover este treino da rotina?')) { r.workouts.splice(wi, 1); render(); } return; }
  if (a === 'wUp' && wi > 0) { [r.workouts[wi - 1], r.workouts[wi]] = [r.workouts[wi], r.workouts[wi - 1]]; return render(); }
  if (a === 'wDn' && wi < r.workouts.length - 1) { [r.workouts[wi + 1], r.workouts[wi]] = [r.workouts[wi], r.workouts[wi + 1]]; return render(); }
  if (a === 'exRm') { r.workouts[wi].exercises.splice(ei, 1); return render(); }
  if (a === 'exUp' && ei > 0) { const l = r.workouts[wi].exercises; [l[ei - 1], l[ei]] = [l[ei], l[ei - 1]]; return render(); }
  if (a === 'exDn') { const l = r.workouts[wi].exercises; if (ei < l.length - 1) { [l[ei + 1], l[ei]] = [l[ei], l[ei + 1]]; render(); } return; }
  if (a === 'addEx') { const o = pickExercise('Adicionar exercício', x => { r.workouts[wi].exercises.push({ id: x.i, n: x.n, g: x.g, series: '3x10', carga: '', descanso: 60, notas: '', tec: [], cad: '', bi: false }); LB().toast('Adicionado: ' + x.n); }); o.addEventListener('click', ev => { if (ev.target.closest('[data-x]')) render(); }); return; }
  if (a === 'swap') { const o = pickExercise('Trocar exercício', x => { const ex = r.workouts[wi].exercises[ei]; ex.id = x.i; ex.n = x.n; ex.g = x.g; o.remove(); render(); LB().toast('Trocado para: ' + x.n); }); return; }
  if (a === 'alt') { const o = pickExercise('Exercício alternativo', x => { r.workouts[wi].exercises[ei].alt = { id: x.i, n: x.n }; o.remove(); render(); LB().toast('Alternativo: ' + x.n); }); return; }
  if (a === 'altRm') { delete r.workouts[wi].exercises[ei].alt; return render(); }
  if (a === 'tec') { const ex = r.workouts[wi].exercises[ei]; ex.tec = ex.tec || []; const t = b.dataset.t; ex.tec = ex.tec.includes(t) ? ex.tec.filter(x => x !== t) : [...ex.tec, t]; b.classList.toggle('on'); return; }
  if (a === 'bi') { const ex = r.workouts[wi].exercises[ei]; ex.bi = !ex.bi; return render(); }
  if (a === 'evo') return evoModal(wi);
  if (a === 'fbk') return fbkModal(wi);
  if (a === 'print') return printRoutine();
  if (a === 'preview') return previewRoutine();
  // aeróbico
  if (a === 'newC') return cardioForm(-1);
  if (a === 'editC') return cardioForm(i);
  if (a === 'delC') { if (!confirm('Excluir este aeróbico?')) return; try { P.plan.cardio = P.plan.cardio.filter((_, k) => k !== i); await savePlan(); render(); } catch (er) { LB().toast('Não foi possível excluir'); } return; }
  // anotações
  if (a === 'addNote') {
    const t = ($('#pn-t', ov) || {}).value; if (!t || !t.trim()) return LB().toast('Escreva a anotação');
    const items = [...P.notes, { id: uid8(), text: t.trim(), at: Date.now() }];
    try { await LB().set('studentNotes', P.u.uid, { uid: P.u.uid, items }); P.notes = items; render(); LB().toast('Anotação salva'); } catch (er) { LB().toast('Não foi possível salvar'); }
    return;
  }
  if (a === 'delNote') { if (!confirm('Excluir esta anotação?')) return; const items = P.notes.filter(n => n.id !== b.dataset.id); try { await LB().set('studentNotes', P.u.uid, { uid: P.u.uid, items }); P.notes = items; render(); } catch (er) { LB().toast('Não foi possível excluir'); } return; }
  // ficha e avisos
  if (a === 'waAv') return window.LBX && window.LBX.waAviso(P.u, b.dataset.kind, b.dataset.lbl, b.dataset.d);
  if (a === 'notice') return window.sendNotice && window.sendNotice(b.dataset.k);
}

window.LBP = { open, pay: (u, cb) => payForm(u, cb), finance, openPag };
