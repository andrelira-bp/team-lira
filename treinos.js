// =====================================================================
// L BODY — módulo de TREINOS
//   Aluno:     minhas rotinas → treino → executar → feedback → evolução
//   Professor: biblioteca de exercícios, rotinas, atribuição, feedbacks, frequência
// Usa a ponte window.LB criada no index.html (Firebase já autenticado).
// GIFs e catálogo: https://andrelira-bp.github.io/lbody-gifs/
// =====================================================================
const GIF = 'https://andrelira-bp.github.io/lbody-gifs/';
const GRUPOS = {
  'abdomen-core':'Abdômen','adutores-abdutores':'Adutores e abdutores','antebracos':'Antebraços','biceps':'Bíceps',
  'cardio':'Cardio','corpo-inteiro':'Corpo inteiro','costas':'Costas','gluteos':'Glúteos','lombar':'Lombar',
  'ombros':'Ombros','panturrilhas':'Panturrilhas','peitoral':'Peitoral','posteriores':'Posteriores de coxa',
  'quadriceps':'Quadríceps','trapezio':'Trapézio','triceps':'Tríceps'
};
const TECNICAS = ['Pirâmide crescente', 'Pirâmide decrescente', 'Drop-set', 'Rest-pause', 'Isometria', 'Unilateral', 'Falha'];
const RPE = ['Muito leve','Leve','Moderada','Pouco intensa','Intensa','Muito intensa','Muito, muito intensa','Exaustão máxima'];

const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
const uid8 = () => Math.random().toString(36).slice(2, 9);
const ic = n => `<svg class="ic"><use href="#i-${n}"/></svg>`;
const fmtDate = k => { if (!k) return ''; const [y, m, d] = String(k).slice(0, 10).split('-'); return `${d}/${m}/${y}`; };
const dayKey = ts => new Date(ts - 3 * 3600 * 1000).toISOString().slice(0, 10);
const addDays = (k, n) => { const d = new Date(k + 'T12:00:00'); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };
const mmss = s => { s = Math.max(0, Math.round(s)); return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); };
const dur = s => { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + 'm ' + String(s % 60).padStart(2, '0') + 's'; };
const gif = id => GIF + id + '.webp';
const LB = () => window.LB;

let CAT = null;
async function catalog() {
  if (CAT) return CAT;
  const r = await fetch(GIF + 'catalog.json');
  CAT = await r.json();
  return CAT;
}

// ---------------------------------------------------------------- estilo
const CSS = `
.tr-card{display:flex;align-items:center;gap:14px;padding:16px;border:1px solid var(--line);background:var(--dark2);margin-bottom:12px;cursor:pointer;}
.tr-card b{display:block;font-family:var(--head);font-style:italic;text-transform:uppercase;font-size:22px;letter-spacing:.03em;font-weight:700;line-height:1.1;}
.tr-card span,.tr-card small{display:block;font-size:11px;color:var(--gray);letter-spacing:.04em;}
.tr-card .chev{margin-left:auto;color:var(--gray2);}
.tr-empty{border:1px dashed var(--gold-dim);padding:30px 18px;text-align:center;color:var(--gray);font-size:13px;line-height:1.6;}
.tr-empty .ic{width:38px;height:38px;color:var(--gold);margin-bottom:8px;}
.tr-box{border:1px solid var(--line);background:var(--dark2);padding:16px;margin-bottom:12px;}
.tr-box h4{font-family:var(--head);font-style:italic;font-weight:800;text-transform:uppercase;font-size:22px;letter-spacing:.03em;margin-bottom:2px;}
.tr-wtag{display:block;margin:-16px -16px 14px;padding:10px 16px;font-family:var(--head);font-style:normal;font-weight:800;font-size:15px;letter-spacing:.2em;text-transform:uppercase;color:#14100a;background:var(--gold-grad);}
.tr-status{font-size:11px;color:var(--gold);letter-spacing:.06em;margin:4px 0 12px;}
.tr-row{display:flex;gap:8px;margin-top:8px;}
.tr-row3 .tr-btn{flex:1;padding:13px 4px;white-space:nowrap;}
#screen-app .tr-row3 .tr-btn.solid,#pv-root .tr-row3 .tr-btn.solid{background:linear-gradient(135deg,#8C6A2B,#E8CE92 50%,#A8863A)!important;color:#14100a!important;border:0!important;clip-path:none!important;}
.tr-vol{font-size:11px;color:var(--gray);line-height:1.5;margin:-4px 0 12px;}
.tr-row>*{flex:1;}
.tr-btn{padding:13px 10px;border:1px solid var(--gold-dim);background:transparent;color:var(--gold);font-family:var(--body);font-weight:600;font-size:10px;letter-spacing:.18em;text-transform:uppercase;cursor:pointer;text-align:center;}
.tr-btn.solid{background:var(--gold-grad);color:#14100a;border:0;clip-path:polygon(10px 0,100% 0,calc(100% - 10px) 100%,0 100%);}
.tr-btn.danger{color:#d9534f;border-color:#d9534f;}
.tr-btn.sm{padding:8px 10px;font-size:9px;}
.tr-banner{border:1px solid var(--gold-dim);background:linear-gradient(160deg,#18130a,#0a0907);padding:16px;margin-bottom:16px;text-align:center;}
.tr-banner p{font-size:12px;color:var(--gray);margin-bottom:12px;}
.tr-timer{position:sticky;top:56px;z-index:50;background:#050505;border:1px solid var(--gold-dim);padding:10px;text-align:center;margin-bottom:14px;font-family:var(--head);font-style:italic;font-size:26px;color:var(--gold);letter-spacing:.06em;}
.tr-ex{display:flex;gap:16px;border:1px solid var(--line);background:var(--dark2);padding:18px 16px;margin-bottom:16px;position:relative;}
.tr-ex.done{opacity:.55;}
.tr-ex.done .tr-ex-meta,.tr-ex.done .tr-ex-note,.tr-ex.done .tr-gif{display:none;}
#screen-app .tr-wkbox,.tr-wkbox{padding:18px 16px 16px;position:relative;overflow:hidden;}
.tr-wkbox::before{content:"";position:absolute;left:0;right:0;top:0;height:3px;background:linear-gradient(90deg,transparent,#A8863A,#E8CE92,#A8863A,transparent);}
.tr-wkh{display:flex;justify-content:space-between;align-items:flex-end;gap:10px;margin-bottom:12px;}
.tr-wkh span{display:block;font-size:11px;letter-spacing:.22em;text-transform:uppercase;color:var(--gold);font-weight:700;}
.tr-wkh small{display:block;margin-top:4px;font-size:12px;color:var(--gray);letter-spacing:.04em;}
.tr-wkh em{font-style:normal;font-family:var(--head);font-weight:800;font-size:38px;line-height:.9;background:linear-gradient(135deg,#8C6A2B,#C9A44C 50%,#8C6A2B);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;}
.tr-wkh em b{font-size:16px;font-weight:700;opacity:.7;margin-left:2px;}
.tr-wkbar{height:5px;border-radius:5px;background:rgba(120,100,60,.2);margin-bottom:14px;overflow:hidden;}
.tr-wkbar i{display:block;height:100%;border-radius:5px;background:linear-gradient(100deg,#B8943F,#E8CE92 55%,#C9A45C);box-shadow:0 0 10px rgba(201,164,76,.5);}
#screen-app .tr-wk,.tr-wk{display:grid;grid-template-columns:repeat(7,1fr);gap:6px;margin:0;background:none!important;box-shadow:none!important;border:0!important;padding:0!important;}
#screen-app .tr-wk>div,.tr-wk>div{background:rgba(20,16,10,.04)!important;border:1px solid rgba(120,100,60,.25)!important;border-radius:14px;padding:12px 0 11px;text-align:center;color:#7a6a45!important;box-shadow:none!important;}
.tr-wk u{display:block;text-decoration:none;font-size:10px;letter-spacing:.1em;font-weight:700;margin-bottom:9px;}
.tr-wk b{display:block;font-family:var(--head);font-size:20px;font-weight:700;line-height:1.1;margin:3px 0 7px;}
.tr-wk i{display:block;width:20px;height:20px;margin:0 auto;border-radius:50%;border:1.5px solid rgba(120,100,60,.4);position:relative;box-sizing:border-box;}
#screen-app .tr-wk>div.on{background:linear-gradient(100deg,#B8943F 0%,#E8CE92 38%,#F3E1AE 55%,#C9A45C 100%)!important;border-color:#C9A45C!important;color:#14100a!important;box-shadow:0 6px 14px -6px rgba(168,134,58,.8)!important;}
.tr-wk .on i{background:rgba(20,16,10,.88);border-color:transparent;}
.tr-wk .on i::after{content:"";width:5px;height:9px;border:solid #E8CE92;border-width:0 2px 2px 0;transform:rotate(45deg);position:absolute;top:2px;left:6px;}
#screen-app .tr-wk>div.now{border:1.5px solid #8C6A2B!important;color:#14100a!important;}
.tr-wk .now:not(.on) i{border-color:#8C6A2B;background:radial-gradient(circle,#C9A44C 0 3px,transparent 4px);}
.tr-wk .fut{opacity:.55;}
.tr-chk{width:28px;height:28px;border-radius:50%;border:1px solid #4a4130;background:transparent;flex-shrink:0;cursor:pointer;margin-top:2px;position:relative;}
.tr-ex.done .tr-chk{background:var(--gold-grad);border-color:var(--gold);}
.tr-ex.done .tr-chk::after{content:"";width:6px;height:11px;border:solid #14100a;border-width:0 2px 2px 0;transform:rotate(45deg);position:absolute;top:5px;left:10px;}
.tr-ex-body{flex:1;min-width:0;}
.tr-ex-name{font-weight:600;font-size:15px;line-height:1.3;margin-bottom:10px;}
.tr-ex-meta{font-size:13px;color:var(--gray);line-height:1.9;}
.tr-ex-meta a{color:var(--gold);cursor:pointer;text-decoration:underline;margin-left:4px;}
.tr-ex-note{font-size:12px;color:#cfc6b2;margin-top:6px;padding:8px 10px;border-left:2px solid var(--gold-dim);white-space:pre-wrap;}
.tr-gif{width:128px;height:128px;border-radius:12px;object-fit:cover;background:#fff;flex-shrink:0;cursor:pointer;border:1px solid var(--line);}
.tr-fin{width:100%;margin-top:6px;}
.tr-ovl{position:fixed;inset:0;background:rgba(0,0,0,.92);z-index:7000;display:flex;align-items:center;justify-content:center;padding:16px;}
.tr-modal{background:#0c0b09;border:1px solid var(--gold-dim);border-top:2px solid var(--gold);width:100%;max-width:420px;max-height:90vh;overflow:auto;padding:22px;position:relative;}
.tr-modal h3{font-family:var(--head);font-style:italic;text-transform:uppercase;font-size:26px;margin-bottom:12px;padding-right:26px;}
.tr-x{position:absolute;top:8px;right:12px;background:none;border:0;color:#aaa;font-size:28px;cursor:pointer;}
.tr-modal img.big{width:100%;background:#fff;display:block;}
.tr-big{font-family:var(--head);font-style:italic;font-size:70px;text-align:center;color:var(--gold);line-height:1;margin:14px 0 18px;}
.tr-restbtn{display:flex;align-items:center;gap:10px;width:100%;margin:10px 0 6px;padding:11px 12px;border:0;border-radius:12px;background:linear-gradient(100deg,#B8943F 0%,#E8CE92 38%,#F3E1AE 55%,#C9A45C 100%);color:#14100a;font-family:var(--body);font-size:13px;font-weight:700;letter-spacing:.02em;text-align:left;cursor:pointer;box-shadow:0 3px 10px rgba(140,106,43,.28);-webkit-tap-highlight-color:transparent;}
.tr-restbtn:active{transform:scale(.98);}
.tr-restbtn .tr-clock{flex:0 0 auto;width:22px;height:22px;}
.tr-restbtn span{flex:1;}
.tr-restbtn b{flex:0 0 auto;background:#14100a;color:#F3E1AE;padding:4px 10px;border-radius:999px;font-size:12px;letter-spacing:.04em;}
.tr-restbar{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(84px + env(safe-area-inset-bottom,0px));z-index:6900;display:flex;align-items:center;gap:10px;padding:10px 16px;border:1px solid #E8CE92;border-radius:999px;background:#14100a;color:#F3E1AE;font-family:var(--body);font-size:13px;font-weight:600;box-shadow:0 8px 24px rgba(0,0,0,.45);cursor:pointer;}
.tr-restbar b{font-family:var(--head);font-style:italic;font-size:22px;color:#E8CE92;letter-spacing:.04em;}
.tr-restbar i{font-style:normal;font-size:10px;letter-spacing:.16em;text-transform:uppercase;background:linear-gradient(100deg,#B8943F,#F3E1AE,#C9A45C);color:#14100a;padding:4px 9px;border-radius:999px;}
.tr-rest-end{display:none;margin:12px 0 0;padding:10px 12px;text-align:center;font-weight:700;font-size:14px;color:#14100a;background:linear-gradient(100deg,#B8943F 0%,#E8CE92 38%,#F3E1AE 55%,#C9A45C 100%);border-radius:10px;}
.tr-rest-box.is-done .tr-rest-end{display:block;animation:trPulse 1s ease-in-out 4;}
.tr-rest-box.is-done .tr-big{color:#F3E1AE;}
.tr-rest-box h3{color:#E8CE92!important;text-align:center;padding:0 26px;}
#pv-root ~ #tr-modal{z-index:8400;}
#pv-root ~ .tr-restbar{z-index:8350;}
@keyframes trPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.04)}}
.tr-field{margin-bottom:14px;}
.tr-field label{display:block;font-size:10px;letter-spacing:.26em;text-transform:uppercase;color:var(--gray);margin-bottom:6px;}
.tr-field input,.tr-field textarea,.tr-field select,.tr-in{width:100%;background:rgba(255,255,255,.03);border:0;border-bottom:1px solid #3a3222;color:var(--white);font-family:var(--body);font-size:14px;padding:11px 4px;outline:none;border-radius:0;}
.tr-field select option{background:#111;}
.tr-field input:focus,.tr-field textarea:focus,.tr-in:focus{border-bottom-color:var(--gold);}
.tr-field textarea{min-height:84px;resize:vertical;}
.tr-pill{display:inline-block;font-size:10px;letter-spacing:.1em;color:var(--gold);border:1px solid var(--gold-dim);padding:3px 8px;margin:0 6px 6px 0;}
.tr-fb{border-left:2px solid var(--gold-dim);padding:6px 0 6px 12px;margin-bottom:14px;}
.tr-fb small{color:var(--gray);font-size:11px;display:block;}
.tr-reply{background:rgba(201,164,92,.08);border:1px solid var(--gold-dim);padding:10px 12px;margin-top:8px;font-size:13px;}
.tr-reply small{color:var(--gold);letter-spacing:.2em;text-transform:uppercase;font-size:9px;display:block;margin-bottom:4px;}
.tr-chips{display:flex;gap:6px;overflow-x:auto;padding-bottom:6px;margin-bottom:10px;}
.tr-chip{padding:7px 12px;border:1px solid var(--line);color:var(--gray);font-size:10px;letter-spacing:.12em;text-transform:uppercase;white-space:nowrap;cursor:pointer;background:transparent;font-family:var(--body);}
.tr-chip.on{background:var(--gold-grad);color:#14100a;border-color:var(--gold);}
.tr-pick{display:flex;align-items:center;gap:12px;padding:8px;border:1px solid var(--line);margin-bottom:8px;cursor:pointer;}
.tr-pick img{width:56px;height:56px;object-fit:cover;background:#fff;flex-shrink:0;}
.tr-pick b{font-size:13px;font-weight:500;display:block;}
.tr-pick small{font-size:10px;color:var(--gray);letter-spacing:.08em;text-transform:uppercase;}
.tr-ed-ex{border:1px solid var(--line);padding:10px;margin-bottom:8px;background:#0b0a08;}
.tr-ed-ex .top{display:flex;gap:10px;align-items:center;margin-bottom:8px;}
.tr-ed-ex img{width:48px;height:48px;object-fit:cover;background:#fff;}
.tr-ed-ex .grid{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;}
.tr-ed-ex .grid .tr-in{font-size:13px;padding:8px 4px;}
.tr-mini{display:flex;gap:6px;margin-left:auto;}
.tr-mini button{background:transparent;border:1px solid var(--line);color:var(--gray);width:30px;height:30px;cursor:pointer;font-size:13px;}
.tr-wk{border:1px solid var(--gold-dim);padding:12px;margin-bottom:14px;background:linear-gradient(160deg,#120f08,#080706);}
.tr-st{display:flex;align-items:center;gap:10px;padding:10px;border:1px solid var(--line);margin-bottom:6px;font-size:13px;}
.tr-st input{width:18px;height:18px;accent-color:#C9A45C;}
.tr-table{width:100%;border-collapse:collapse;font-size:13px;}
.tr-table td,.tr-table th{padding:9px 6px;border-bottom:1px solid var(--line);text-align:left;}
.tr-table th{font-size:10px;letter-spacing:.2em;color:var(--gold);text-transform:uppercase;font-weight:500;}
.tr-section-title{font-size:10px;letter-spacing:.3em;text-transform:uppercase;color:var(--gold);margin:16px 0 10px;display:flex;align-items:center;gap:12px;}
.tr-section-title::before{content:"";width:28px;height:1px;background:var(--gold);}
.tr-bi{position:relative;border:1px solid var(--gold);border-radius:18px;padding:28px 8px 4px;margin-bottom:14px;background:linear-gradient(160deg,rgba(201,164,92,.10),transparent 70%);}
.tr-bi .tr-ex{margin-bottom:8px;}
.tr-bi-tag{position:absolute;top:8px;left:14px;font-size:10px;letter-spacing:.28em;text-transform:uppercase;color:var(--gold-lt);font-weight:600;}
.tr-ex-meta b{font-weight:700;}
.tr-ex-inst{font-size:13px;line-height:1.55;margin-top:14px;padding-top:12px;border-top:1px solid rgba(120,100,60,.22);}
.tr-ex-inst b{display:block;font-weight:700;}
.tr-ex-inst span{display:block;white-space:pre-wrap;}
.tr-let{display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;border-radius:50%;background:var(--gold-grad);color:#14100a;font-size:11px;font-weight:700;margin-right:8px;vertical-align:1px;}
.tr-bi-sub{font-size:11px;color:var(--gray);margin:0 6px 10px;padding-top:2px;}
.tr-banner-go{padding:16px;}
.tr-banner-go p{margin:10px 0 0;}
.tr-btn.tr-start{width:100%;background:var(--gold-grad);color:#14100a;border:0;padding:17px 10px;font-size:13px;letter-spacing:.18em;font-weight:700;clip-path:polygon(10px 0,100% 0,calc(100% - 10px) 100%,0 100%);}
.tr-ex-tags{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 10px;}
.tr-ex-tags .tr-pill{margin:0;}
.tr-tec{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;}
.tr-tec button{padding:6px 10px;border:1px solid var(--line);background:transparent;color:var(--gray);font-size:10px;letter-spacing:.06em;border-radius:99px;cursor:pointer;font-family:var(--body);}
.tr-tec button.on{background:var(--gold-grad);color:#14100a;border-color:var(--gold);}
.tr-ed-ex.bi-link{border-color:var(--gold);box-shadow:0 0 0 1px rgba(201,164,92,.4);}
.tr-ed-ex .bi-btn{margin-top:8px;width:100%;}
.tr-ed-ex .bi-btn.on{background:var(--gold-grad);color:#14100a;border-color:var(--gold);}
.tr-iso-tag{display:inline-block;margin:6px 0 2px;padding:5px 10px;border-radius:99px;font-size:10px;font-weight:600;letter-spacing:.06em;color:#1a1712;background:#f3ecdc;border:1px solid #C9A45C;}
canvas.big{width:100%;height:auto;background:#fff;display:block;border-radius:14px;}
`;
document.head.appendChild(Object.assign(document.createElement('style'), { id: 'treinos-css', textContent: CSS }));
const CLOCK = '<svg class="tr-clock" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2"/><path d="M9.5 2h5"/><path d="M12 2v3"/></svg>';

// ---------------------------------------------------------------- modal
let _tick = null, _rest = null, _restTick = null, _wl = null;
// aviso (push) no fim do descanso com o app minimizado: o servidor lê restAlerts/{uid}
let _alertOn = false;
function restAlertSet(endAt, name) {
  try {
    if (!('Notification' in window) || Notification.permission !== 'granted') return;
    const me = LB().me(); if (!me) return;
    _alertOn = true;
    LB().set('restAlerts', me.uid, { uid: me.uid, endAt, name: String(name || ''), ts: Date.now() }).catch(() => {});
  } catch (e) {}
}
function restAlertClear() {
  if (!_alertOn) return; _alertOn = false;
  try { const me = LB().me(); if (me) LB().del('restAlerts', me.uid).catch(() => {}); } catch (e) {}
}
const uiKey = () => 'lb_ui_tr';
function saveUi() { try { const me = LB().me(); if (me) localStorage.setItem(uiKey(), JSON.stringify({ uid: me.uid, view: S.view, r: S.r, w: S.w, ts: Date.now() })); } catch (e) {} }
function restoreUi() {
  try {
    const me = LB().me(), v = JSON.parse(localStorage.getItem(uiKey()) || 'null');
    if (!me || !v || v.uid !== me.uid || Date.now() - v.ts > 4 * 3600 * 1000) return;
    const r = ((S.plan && S.plan.routines) || [])[v.r]; if (!r) return;
    S.r = v.r;
    if (v.view === 'routine') S.view = 'routine';
    else if (['workout', 'evo', 'fb'].includes(v.view) && (r.workouts || [])[v.w]) { S.w = v.w; S.view = v.view; }
  } catch (e) {}
}
const restKey = () => 'lb_rest_' + ((window.LB && window.LB.me() || {}).uid);
// mantém a tela ligada durante o treino (o cronômetro não para por a tela apagar sozinha)
async function keepAwake(on) {
  try {
    if (on) { if (!_wl && navigator.wakeLock) { _wl = await navigator.wakeLock.request('screen'); _wl.addEventListener('release', () => { _wl = null; }); } }
    else if (_wl) { await _wl.release(); _wl = null; }
  } catch (e) {}
}
document.addEventListener('visibilitychange', () => {
  if (document.hidden) return;
  if (_restTick) _restTick();
  if (S.run && S.view === 'workout') keepAwake(true);
});
window.addEventListener('pageshow', () => { if (_restTick) _restTick(); });
function modal(html, onClose) {
  closeModal();
  const o = document.createElement('div');
  o.className = 'tr-ovl'; o.id = 'tr-modal';
  o.innerHTML = `<div class="tr-modal"><button class="tr-x" data-x="1" aria-label="Fechar">×</button>${html}</div>`;
  o.addEventListener('click', e => { if (e.target === o || e.target.dataset.x) { closeModal(); onClose && onClose(); } });
  document.body.appendChild(o);
  return o;
}
// fechar uma janela NÃO para o descanso: ele continua contando na barra flutuante
function closeModal() {
  const o = $('#tr-modal'); if (o) o.remove();
  restRender();
}

// =====================================================================
//                                ALUNO
// =====================================================================
const S = { view: 'list', plan: null, logs: [], r: 0, w: 0, run: null, loaded: false };
const runKey = () => 'lb_run_' + (LB().me() || {}).uid;
function loadRun() { try { S.run = JSON.parse(localStorage.getItem(runKey()) || 'null'); } catch (e) { S.run = null; } }
function saveRun() { if (S.run) localStorage.setItem(runKey(), JSON.stringify(S.run)); else localStorage.removeItem(runKey()); }

const validRoutines = () => ((S.plan && S.plan.routines) || [])
  .map((r, i) => ({ r, i }))
  .filter(x => { const t = LB().today(); return !x.r.archived && x.r.hidden !== true && (!x.r.validFrom || t >= x.r.validFrom) && (!x.r.validTo || t <= x.r.validTo); });

async function student() {
  const root = $('#treinos-root'); if (!root) return;
  const me = LB().me(); if (!me) return;
  if (!S.loaded) root.innerHTML = '<div class="tr-empty">Carregando seus treinos...</div>';
  try {
    S.plan = await LB().get('plans', me.uid);
    S.logs = await LB().listWhere('workoutLogs', 'uid', me.uid);
    S.loaded = true;
  } catch (e) {
    root.innerHTML = '<div class="tr-empty">Não foi possível carregar seus treinos agora. Tente de novo em instantes.</div>';
    return;
  }
  loadRun();
  if (S.run) { const f = findRun(); if (f) { S.r = f.r; S.w = f.w; S.view = 'workout'; } else { S.run = null; saveRun(); } }
  else if (!S.restored) restoreUi();
  else if (S.view === 'workout') S.view = 'routine';
  S.restored = true;
  renderStudent();
  if (S.run && S.view === 'workout') resumeRest();
  if (!root.dataset.bound) { root.dataset.bound = '1'; root.addEventListener('click', studentClick); }
}
function findRun() {
  if (!S.run || !S.plan) return null;
  const [rid, wid] = S.run.key.split('|');
  const rs = S.plan.routines || [];
  for (let r = 0; r < rs.length; r++) if (rs[r].rid === rid) {
    const ws = rs[r].workouts || [];
    for (let w = 0; w < ws.length; w++) if (ws[w].id === wid) return { r, w };
  }
  return null;
}
const curR = () => (S.plan.routines || [])[S.r];
const curW = () => (curR().workouts || [])[S.w];

// Exercício isométrico: o aluno deve ficar parado, então a imagem não pode ficar se mexendo em loop.
const ISO_RE = /prancha|plank|isometri|side-bridge|wall-sit|sustenta|hold|ponte-isom|superman|(^|[/ -])l-sit/i;
// movimentos que usam a posição de prancha mas NÃO são isometria: continuam animados
const ISO_DYN = /toque|tap|rota[cç][aã]o|twist|flex[aã]o|push-up|remada|row|escalador|climber|eleva[cç][aã]o de perna|leg-lift|power-point|crucifixo|fly|abdu[cç]|adu[cç]|panturrilha|calf|equil[ií]brio|balance/i;
function isIso(ex) { return !!ex && ((ex.tec || []).includes('Isometria') || (ISO_RE.test((ex.id || '') + ' ' + (ex.n || '')) && !ISO_DYN.test((ex.id || '') + ' ' + (ex.n || '')))); }
// quadro certo da isometria (posição de sustentação), quando o primeiro quadro da animação não é a posição mantida
const ISO_STATIC = {
  'abdomen-core/l-sit-on-floor': 'iso/l-sit-no-chao',
  'lombar/superman': 'iso/superman',
  'lombar/superman-mobilidade': 'iso/superman-mobilidade',
  'peitoral/isometric-chest-squeeze': 'iso/compressao-isometrica-de-peitoral'
};
// troca a imagem animada por uma imagem parada na posição da isometria
function freezeIso(root) {
  (root || document).querySelectorAll('img[data-iso]').forEach(im => {
    if (im.dataset.frozen) return; im.dataset.frozen = '1';
    const src = im.getAttribute('src'), probe = new Image();
    const sid = src.startsWith(GIF) ? src.slice(GIF.length).replace(/\.webp$/, '') : '';
    if (ISO_STATIC[sid]) { im.setAttribute('src', GIF + ISO_STATIC[sid] + '.webp'); return; }
    probe.onload = () => {
      try {
        const c = document.createElement('canvas'); c.width = probe.naturalWidth; c.height = probe.naturalHeight;
        c.getContext('2d').drawImage(probe, 0, 0);
        c.className = im.className; if (im.className === 'big') c.style.maxWidth = '100%'; c.setAttribute('data-act', im.getAttribute('data-act') || ''); c.setAttribute('data-i', im.getAttribute('data-i') || '');
        c.setAttribute('aria-label', im.alt || ''); c.style.cssText = 'object-fit:cover';
        if (im.parentNode) im.replaceWith(c);
      } catch (e) { /* mantém a imagem normal se o navegador não deixar */ }
    };
    probe.src = src;
  });
}
function renderStudent() {
  const root = $('#treinos-root'); if (!root) return;
  const y = window.scrollY;
  if (S.view === 'list') root.innerHTML = vList();
  else if (S.view === 'routine') root.innerHTML = vRoutine();
  else if (S.view === 'workout') root.innerHTML = vWorkout();
  else if (S.view === 'evo') root.innerHTML = vEvo();
  else if (S.view === 'fb') root.innerHTML = vFb();
  freezeIso(root); saveUi();
  if (S.view === 'workout') startTick(); else stopTick();
  window.scrollTo(0, S.view === 'workout' ? y : 0);
}

function weekStrip() {
  const t = String(LB().today()).slice(0, 10), [y, m, d] = t.split('-').map(Number);
  const base = new Date(Date.UTC(y, m - 1, d)), dow = (base.getUTCDay() + 6) % 7;
  const done = new Set((S.logs || []).map(l => dayKey(l.finishedAt)));
  const MES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
  let nDone = 0, first = null, last = null;
  const cells = ['SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB', 'DOM'].map((lt, i) => {
    const dt = new Date(base.getTime() + (i - dow) * 86400000), k = dt.toISOString().slice(0, 10);
    if (i === 0) first = dt; if (i === 6) last = dt;
    const on = done.has(k); if (on) nDone++;
    return `<div class="${on ? 'on' : ''} ${k === t ? 'now' : ''} ${k > t && !on ? 'fut' : ''}"><u>${lt}</u><i></i></div>`;
  }).join('');
  const rng = `${first.getUTCDate()} a ${last.getUTCDate()} ${MES[last.getUTCMonth()]}`;
  return `<div class="tr-box tr-wkbox"><div class="tr-wkh"><div><span>Frequência de treinos</span><small>Semana de ${rng}</small></div><em>${nDone}<b>/7</b></em></div><div class="tr-wkbar"><i style="width:${Math.round(nDone / 7 * 100)}%"></i></div><div class="tr-wk">${cells}</div></div>`;
}

function wHead(name, num, part) {
  const n = String(name || '').trim();
  let tag = '', title = n;
  if (n.toLowerCase().startsWith('treino ')) {
    const k = n.split('').findIndex(c => c === '-' || c === '–' || c === '—' || c === ':');
    if (k > 0 && n.slice(0, k).trim().split(' ').length === 2) { tag = n.slice(0, k).trim(); title = n.slice(k + 1).trim(); }
  }
  if (!tag && n.toLowerCase().startsWith('treino ') && n.split(' ').length === 2) { tag = n; title = ''; }
  if (!tag && num) tag = 'Treino ' + num;
  const tg = tag ? `<span class="tr-wtag">${esc(tag)}</span>` : '', hd = title ? `<h4>${esc(title)}</h4>` : '';
  return part === 'tag' ? tg : part === 'title' ? hd : tg + hd;
}

function vList() {
  const rs = validRoutines();
  let h = `<div class="lux-kicker">Seus treinos</div><div class="lux-title">Minha <em>rotina</em></div>
    <p class="lux-sub">Montada pelo seu professor, com a demonstração de cada exercício.</p>`;
  h += weekStrip();
  if (!rs.length) {
    h += `<div class="tr-empty">${ic('dumbbell')}<div>Você ainda não tem uma rotina ativa.<br>Quando o seu professor atribuir um treino, ele aparece aqui.</div></div>`;
  } else {
    h += rs.map(({ r, i }) => `<div class="tr-card" data-act="openR" data-i="${i}">
      <div><b>${esc(r.name)}</b><span>${fmtDate(r.validFrom)} – ${fmtDate(r.validTo)}</span><small>${esc([r.goal, r.level].filter(Boolean).join(' | '))}</small></div>
      ${ic('chev-r').replace('class="ic"', 'class="ic chev"')}</div>`).join('');
  }
  const cardio = (S.plan && S.plan.cardio) || [];
  if (cardio.length) h += `<div class="tr-section-title" style="margin-top:18px">Aeróbico</div>` + cardio.map(c => `<div class="tr-box"><div style="display:flex;justify-content:space-between;gap:8px"><b>${esc(c.tipo)}</b><span class="tr-pill" style="margin:0">${esc(c.tempo)} min</span></div><div style="font-size:12px;color:var(--gray);margin-top:4px">${esc([c.intensidade && 'Intensidade: ' + c.intensidade, c.freq && c.freq + 'x por semana'].filter(Boolean).join(' · '))}</div>${c.obs ? `<div style="font-size:13px;margin-top:6px">${esc(c.obs)}</div>` : ''}</div>`).join('');
  return h;
}

function setsOf(s) {
  s = String(s || '').trim().toLowerCase(); if (!s) return 0;
  const m = s.match(/^(\d+)\s*x/); if (m) return +m[1];
  if (/^\d+(\s*-\s*\d+){1,}$/.test(s)) return s.split('-').length;
  return /^\d/.test(s) ? 1 : 0;
}
function volResumo(w) {
  const by = {}; let tot = 0;
  (w.exercises || []).forEach(x => { const n = setsOf(x.series); if (!n) return; tot += n; const g = GRUPOS[x.g] || x.g || 'Outros'; by[g] = (by[g] || 0) + n; });
  const parts = Object.entries(by).sort((a, b) => b[1] - a[1]).map(([g, n]) => `${esc(g)} ${n}`).join(' · ');
  return tot ? `<div class="tr-vol">${tot} séries · ${(w.exercises || []).length} exercícios${parts ? '<br>' + parts : ''}</div>` : '';
}

function logsOf(rid, wid) { return S.logs.filter(l => l.rid === rid && l.wid === wid).sort((a, b) => b.finishedAt - a.finishedAt); }

function vRoutine() {
  const r = curR();
  let h = `<div class="back-link" data-act="toList">${ic('chev-l')}Rotinas</div>
    <div class="lux-kicker">${esc([r.goal, r.level].filter(Boolean).join(' | ') || 'Rotina')}</div>
    <div class="lux-title">${esc(r.name)}</div>
    <p class="lux-sub">${fmtDate(r.validFrom)} – ${fmtDate(r.validTo)}</p>`;
  if (r.notes) h += `<div class="tr-box" data-act="notes" style="cursor:pointer"><div style="display:flex;justify-content:space-between;align-items:center"><span style="font-size:11px;letter-spacing:.2em;text-transform:uppercase;color:var(--gold)">Orientações gerais</span>${ic('chev-r')}</div></div>`;
  h += (r.workouts || []).map((w, wi) => {
    const ls = logsOf(r.rid, w.id);
    const st = ls.length ? `Executado ${ls.length} ${ls.length > 1 ? 'vezes' : 'vez'}, última execução em ${fmtDate(dayKey(ls[0].finishedAt))}` : 'Você ainda não realizou esse treino';
    return `<div class="tr-box">${wHead(w.name, wi + 1)}${w.desc ? `<div style="font-size:12px;color:var(--gray)">${esc(w.desc)}</div>` : ''}
      <div class="tr-status">${st}</div>${volResumo(w)}
      <div class="tr-row tr-row3"><button class="tr-btn solid" data-act="evo" data-w="${wi}">Evolução</button><button class="tr-btn" data-act="fb" data-w="${wi}">Feedbacks</button><button class="tr-btn" data-act="openW" data-w="${wi}">Abrir ›</button></div></div>`;
  }).join('');
  return h;
}

function runLoad(ex) { return (S.run && S.run.loads && S.run.loads[ex.id] != null) ? S.run.loads[ex.id] : (ex.carga || '—'); }

function vWorkout() {
  const r = curR(), w = curW();
  return workoutHtml(r, w, !!(S.run && S.run.key === r.rid + '|' + w.id));
}
function workoutHtml(r, w, running) {
  let h = `<div class="back-link" data-act="${running ? 'noop' : 'toRoutine'}">${running ? '' : ic('chev-l') + 'Rotina'}</div>
    <div class="lux-kicker">${esc(r.name)}</div><div class="lux-title">${esc(w.name)}</div>`;
  if (w.desc) h += `<p class="lux-sub">${esc(w.desc)}</p>`;
  if (running) h += `<div class="tr-timer" id="tr-timer">${dur((Date.now() - S.run.start) / 1000)}</div>`;
  else h += `<div class="tr-banner tr-banner-go"><button class="tr-btn tr-start" data-act="start">Iniciar treino</button><p>Você está no modo visualização.<br>Aperte INICIAR para começar o treino.</p></div>`;
  const exs = w.exercises || [];
  const card = (ex, i, letter) => {
    const done = running && S.run.done && S.run.done[ex.id];
    const tags = [...(ex.tec || []), ...(ex.cad ? ['Cadência ' + ex.cad] : [])];
    return `<div class="tr-ex ${done ? 'done' : ''}">
      ${running ? `<button class="tr-chk" data-act="chk" data-i="${i}" aria-label="Marcar como feito"></button>` : ''}
      <div class="tr-ex-body"><div class="tr-ex-name">${letter ? `<span class="tr-let">${letter}</span>` : ''}${esc(ex.n)}</div>
        ${tags.length ? `<div class="tr-ex-tags">${tags.map(t => `<span class="tr-pill">${esc(t)}</span>`).join('')}</div>` : ''}
        ${isIso(ex) ? '<div class="tr-iso-tag">Isometria: mantenha a posição, sem se mover</div>' : ''}
        <div class="tr-ex-meta"><b>Séries:</b> ${esc(ex.series || '—')}</div>
        <div class="tr-ex-meta"><b>Carga:</b> ${esc(runLoad(ex))}${running ? `<a data-act="load" data-i="${i}">Editar</a>` : ''}</div>
        <button class="tr-restbtn" data-act="rest" data-i="${i}" aria-label="Abrir cronômetro de descanso">${CLOCK}<span>Cronômetro de descanso</span><b>${esc(+ex.descanso || 60)}s</b></button>
        ${ex.notas ? `<div class="tr-ex-inst"><b>Instruções:</b><span>${esc(ex.notas)}</span></div>` : ''}${ex.alt ? `<div class="tr-ex-inst"><b>Alternativo:</b><span>${esc(ex.alt.n)}</span></div>` : ''}</div>
      <img class="tr-gif" src="${gif(ex.id)}" loading="lazy" alt="${esc(ex.n)}" data-act="gif" data-i="${i}" ${isIso(ex) ? 'data-iso="1"' : ''}>
    </div>`;
  };
  // exercícios ligados por "bi-set" ficam juntos num bloco
  for (let i = 0; i < exs.length; i++) {
    if (exs[i].bi && i < exs.length - 1) {
      let j = i; const blk = [];
      while (j < exs.length) { blk.push(card(exs[j], j, String.fromCharCode(65 + blk.length))); if (!exs[j].bi || j === exs.length - 1) break; j++; }
      h += `<div class="tr-bi"><div class="tr-bi-tag">Exercícios combinados</div><div class="tr-bi-sub">Alterne esses exercícios, descanse só ao final de cada rodada</div>${blk.join('')}</div>`;
      i = j;
    } else h += card(exs[i], i);
  }
  if (running) h += `<button class="tr-btn solid tr-fin" data-act="finish">Finalizar treino</button>
    <button class="tr-btn danger tr-fin" data-act="cancel" style="margin-top:10px">Cancelar treino</button>`;
  return h;
}

function vEvo() {
  const r = curR(), w = curW();
  const ls = logsOf(r.rid, w.id).slice().reverse();
  let h = `<div class="back-link" data-act="toRoutine">${ic('chev-l')}Rotina</div><div class="lux-kicker">Progresso de cargas</div><div class="lux-title">${esc(w.name)}</div>`;
  const rows = (w.exercises || []).map(ex => {
    const pts = ls.filter(l => l.loads && l.loads[ex.id] != null && String(l.loads[ex.id]).trim() !== '' && l.loads[ex.id] !== '—').slice(-6);
    if (!pts.length) return '';
    const last = parseFloat(pts[pts.length - 1].loads[ex.id]), prev = pts.length > 1 ? parseFloat(pts[pts.length - 2].loads[ex.id]) : NaN;
    const trend = (!isNaN(last) && !isNaN(prev)) ? (last > prev ? ' ▲' : last < prev ? ' ▼' : ' ＝') : '';
    return `<div class="tr-box"><div style="font-weight:500;font-size:13px;margin-bottom:8px">${esc(ex.n)}<span style="color:var(--gold)">${trend}</span></div>
      ${pts.map(p => `<span class="tr-pill">${fmtDate(dayKey(p.finishedAt)).slice(0, 5)} · ${esc(p.loads[ex.id])}</span>`).join('')}</div>`;
  }).join('');
  h += rows || `<div class="tr-empty">${ic('target')}<div>Assim que você registrar suas cargas, sua evolução aparecerá aqui.</div></div>`;
  return h;
}

function vFb() {
  const r = curR(), w = curW();
  const ls = logsOf(r.rid, w.id);
  let h = `<div class="back-link" data-act="toRoutine">${ic('chev-l')}Rotina</div><div class="lux-kicker">Feedbacks</div><div class="lux-title">${esc(w.name)}</div>`;
  h += ls.length ? ls.map(l => `<div class="tr-fb"><small>${fmtDate(dayKey(l.finishedAt))} · ${esc(RPE[l.rpe] || '')}</small>
      <div style="font-size:13px">${l.comment ? esc(l.comment) : '<span style="color:var(--gray)">Sem comentário</span>'}</div>
      ${l.reply ? `<div class="tr-reply"><small>Resposta do professor</small>${esc(l.reply)}</div>` : ''}</div>`).join('')
    : `<div class="tr-empty">${ic('chat')}<div>Você ainda não enviou nenhum feedback deste treino.</div></div>`;
  return h;
}

function startTick() {
  stopTick(); keepAwake(true);
  _tick = setInterval(() => {
    const el = $('#tr-timer'); if (!el || !S.run) return;
    el.textContent = dur((Date.now() - S.run.start) / 1000);
  }, 1000);
}
function stopTick() { if (_tick) { clearInterval(_tick); _tick = null; } keepAwake(false); }

function studentClick(e) {
  const a = e.target.closest('[data-act]'); if (!a) return;
  const act = a.dataset.act, i = +a.dataset.i, wi = +a.dataset.w;
  if (act === 'noop') return;
  if (act === 'toList') { S.view = 'list'; return renderStudent(); }
  if (act === 'openR') { S.r = i; S.view = 'routine'; return renderStudent(); }
  if (act === 'toRoutine') { S.view = 'routine'; return renderStudent(); }
  if (act === 'notes') return modal(`<h3>Orientações gerais</h3><div style="font-size:13px;line-height:1.7;white-space:pre-wrap;color:#d9d0bd">${esc(curR().notes)}</div>`);
  if (act === 'openW') { S.w = wi; S.view = 'workout'; return renderStudent(); }
  if (act === 'evo') { S.w = wi; S.view = 'evo'; return renderStudent(); }
  if (act === 'fb') { S.w = wi; S.view = 'fb'; return renderStudent(); }
  if (act === 'gif') {
    const ex = curW().exercises[i], iso = isIso(ex);
    const o = modal(`<h3>${esc(ex.n)}</h3><img class="big" src="${gif(ex.id)}" alt="${esc(ex.n)}" ${iso ? 'data-iso="1"' : ''}>${iso ? '<div class="tr-iso-tag" style="margin-top:10px">Isometria: mantenha a posição, sem se mover</div>' : ''}`);
    if (iso) freezeIso(o);
    return o;
  }
  if (act === 'start') {
    const r = curR(), w = curW();
    S.run = { key: r.rid + '|' + w.id, start: Date.now(), done: {}, loads: {} }; saveRun(); return renderStudent();
  }
  if (act === 'chk') { const ex = curW().exercises[i]; S.run.done[ex.id] = !S.run.done[ex.id]; if (S.run.done[ex.id] && window.LBSound) LBSound.play('done'); saveRun(); return renderStudent(); }
  if (act === 'load') {
    const ex = curW().exercises[i];
    const o = modal(`<h3>Carga utilizada</h3><div class="tr-field"><label>Atualize a carga utilizada</label><input id="tr-load" value="${esc(S.run.loads[ex.id] != null ? S.run.loads[ex.id] : (ex.carga || ''))}" placeholder="Ex: 40kg"></div><button class="tr-btn solid tr-fin" id="tr-load-ok">Atualizar</button>`);
    $('#tr-load-ok', o).onclick = () => { S.run.loads[ex.id] = $('#tr-load', o).value.trim(); saveRun(); closeModal(); renderStudent(); };
    return;
  }
  if (act === 'rest') { const ex = curW().exercises[i]; return restModal(ex.n, +ex.descanso || 60); }
  if (act === 'cancel') {
    const o = modal(`<h3>Cancelar treino?</h3><p style="font-size:13px;color:var(--gray);margin-bottom:16px">O que você marcou até agora será descartado.</p><div class="tr-row"><button class="tr-btn" data-x="1">Voltar</button><button class="tr-btn danger" id="tr-cancel-ok">Cancelar treino</button></div>`);
    $('#tr-cancel-ok', o).onclick = () => { S.run = null; saveRun(); restClear(); closeModal(); S.view = 'routine'; renderStudent(); };
    return;
  }
  if (act === 'finish') return finishModal();
}

// ---------------------------------------------------------------- cronômetro de descanso
// Um só descanso por vez (RS), independente da janela: fechar a janela, abrir um GIF ou editar a carga
// não para a contagem; ela segue numa barra flutuante. O tempo vem do relógio (hora de término),
// então fica certo mesmo com a tela bloqueada ou o app minimizado.
let RS = null; // { name, secs, endAt (0 = parado), left (segundos quando parado), done }
const restLeft = () => !RS ? 0 : RS.endAt ? Math.max(0, Math.ceil((RS.endAt - Date.now()) / 1000)) : RS.left;
function restSave() {
  try {
    if (RS && RS.endAt) localStorage.setItem(restKey(), JSON.stringify({ endAt: RS.endAt, secs: RS.secs, name: RS.name }));
    else localStorage.removeItem(restKey());
  } catch (e) {}
}
function restStop() { if (_rest) { clearInterval(_rest); _rest = null; } }
function restLoop() { if (!_rest) _rest = setInterval(restTickF, 250); }
function restTickF() {
  if (RS && RS.endAt && Date.now() >= RS.endAt) return restDone();
  restRender();
}
_restTick = restTickF;
function restRender() {
  const l = restLeft();
  const n = $('#tr-rest-n'), go = $('#tr-rest-go'), box = $('#tr-rest-box');
  if (n) n.textContent = mmss(l);
  if (go && RS) go.textContent = RS.endAt ? 'Pausar' : (RS.left < RS.secs ? 'Continuar' : 'Iniciar');
  if (box && RS) box.classList.toggle('is-done', !!RS.done && !RS.endAt);
  let b = $('#tr-restbar');
  if (RS && RS.endAt && !n) {
    if (!b) {
      b = document.createElement('button'); b.id = 'tr-restbar'; b.className = 'tr-restbar'; b.type = 'button';
      b.setAttribute('aria-label', 'Abrir cronômetro de descanso');
      b.onclick = () => restModal();
      document.body.appendChild(b);
    }
    b.innerHTML = CLOCK + '<span>Descanso</span><b>' + mmss(l) + '</b><i>Abrir</i>';
  } else if (b) b.remove();
}
function restPlayAlarm() {
  try {
    if (window.LBSound) { LBSound.play('beep'); setTimeout(() => LBSound.play('beep'), 1100); setTimeout(() => LBSound.play('beep'), 2200); }
    if (navigator.vibrate) navigator.vibrate([500, 200, 500, 200, 500, 200, 800]);
  } catch (e) {}
}
// aviso do próprio aparelho quando o app está em segundo plano (Android); o servidor também manda o push
function restLocalNotify() {
  try {
    if (!('Notification' in window) || Notification.permission !== 'granted' || !navigator.serviceWorker) return;
    navigator.serviceWorker.ready.then(r => r.showNotification('Descanso finalizado', {
      body: 'Hora da próxima série! 💪', icon: 'icon-192.png', badge: 'icon-192.png', tag: 'rest', renotify: true,
      vibrate: [500, 200, 500, 200, 500], requireInteraction: false, data: { url: './' }
    })).catch(() => {});
  } catch (e) {}
}
function restDone() {
  const hidden = document.hidden;
  restStop(); RS.endAt = 0; RS.left = RS.secs; RS.done = true; restSave();
  // em segundo plano: mantém o registro para o servidor mandar o push (o app pode não conseguir tocar som)
  if (hidden) restLocalNotify(); else restAlertClear();
  restPlayAlarm();
  if (!$('#tr-modal')) restModal(); else if (!$('#tr-rest-n')) LB().toast('⏱ Descanso finalizado! Hora da próxima série.');
  restRender();
}
function restAskPermission() {
  // o pedido de permissão precisa vir de um toque; o botão Iniciar é esse toque
  try {
    if (!('Notification' in window) || Notification.permission !== 'default' || !window.lbPushRegister) return;
    lbPushRegister(true).then(ok => {
      const el = $('#tr-rest-note'); if (el) el.innerHTML = restNoteHtml();
      if (ok && RS && RS.endAt) restAlertSet(RS.endAt, RS.name);
    }).catch(() => {});
  } catch (e) {}
}
function restStart() {
  if (!RS) return;
  if (RS.left <= 0) RS.left = RS.secs;
  RS.done = false; RS.endAt = Date.now() + RS.left * 1000; restSave();
  restAlertSet(RS.endAt, RS.name); restAskPermission();
  restLoop(); restRender();
}
function restPause() {
  if (!RS || !RS.endAt) return;
  RS.left = Math.max(1, restLeft()); RS.endAt = 0; restStop(); restSave(); restAlertClear(); restRender();
}
function restReset() {
  if (!RS) return;
  RS.endAt = 0; RS.left = RS.secs; RS.done = false; restStop(); restSave(); restAlertClear(); restRender();
}
function restClear() { restStop(); RS = null; restSave(); restAlertClear(); restRender(); }
function restNoteHtml() {
  if (!('Notification' in window)) return '';
  if (Notification.permission === 'default') return '<button class="tr-btn" id="tr-rest-allow" style="width:100%;margin-top:12px">🔔 Ativar aviso de fim do descanso</button><div style="font-size:11px;color:var(--gray);text-align:center;margin-top:8px">Assim o celular avisa quando o tempo acabar, mesmo com o app minimizado ou a tela bloqueada.</div>';
  if (Notification.permission === 'denied') return '<div style="font-size:11px;color:var(--gray);text-align:center;margin-top:12px">Os avisos estão bloqueados neste aparelho. Libere as notificações do L Body nas configurações do celular para ser avisado com o app minimizado.</div>';
  return '<div style="font-size:11px;color:var(--gray);text-align:center;margin-top:12px">🔔 Avisos ativados: o celular avisa no fim do descanso, mesmo com o app minimizado.</div>';
}
// abre o cronômetro; sem nome, reabre o descanso atual
function restModal(name, secs) {
  if (name != null && !(RS && RS.endAt)) RS = { name, secs, endAt: 0, left: secs, done: false };
  if (!RS) return;
  const o = modal(`<div id="tr-rest-box" class="tr-rest-box"><h3>Descanso</h3><div style="font-size:12px;color:var(--gray);text-align:center">${esc(RS.name)}</div>
    <div class="tr-rest-end">⏱ Descanso finalizado! Hora da próxima série.</div>
    <div class="tr-big" id="tr-rest-n">${mmss(restLeft())}</div>
    <div class="tr-row"><button class="tr-btn solid" id="tr-rest-go">Iniciar</button><button class="tr-btn" id="tr-rest-stop">Zerar</button></div>
    <div style="font-size:11px;color:var(--gray);text-align:center;margin-top:10px">Pode fechar esta janela: o tempo continua contando na barra embaixo da tela.</div>
    <div id="tr-rest-note">${restNoteHtml()}</div></div>`);
  $('#tr-rest-go', o).onclick = () => { if (RS.endAt) restPause(); else restStart(); };
  $('#tr-rest-stop', o).onclick = restReset;
  o.addEventListener('click', e => { if (e.target.id === 'tr-rest-allow') restAskPermission(); });
  if (RS.endAt) restLoop();
  restRender();
}
// se o app foi fechado pelo sistema durante o descanso, retoma de onde parou
function resumeRest() {
  try {
    if (RS && RS.endAt) return restRender();
    const s = JSON.parse(localStorage.getItem(restKey()) || 'null'); if (!s) return;
    if (s.endAt > Date.now()) {
      RS = { name: s.name, secs: s.secs, endAt: s.endAt, left: 0, done: false };
      restAlertSet(RS.endAt, RS.name); restLoop(); restRender();
    } else { localStorage.removeItem(restKey()); if (Date.now() - s.endAt < 600000) LB().toast('Descanso finalizado'); }
  } catch (e) {}
}
// botão "voltar" do celular: fecha a janela aberta ou sobe um nível nos treinos
function backNav() {
  const m = $('#tr-modal');
  if (m) { const x = m.querySelector('.tr-x'); if (x) x.click(); else closeModal(); return true; }
  const root = $('#treinos-root'); if (!root || root.offsetParent === null) return false;
  if (S.run && S.view === 'workout') { LB().toast('Treino em andamento: use Finalizar ou Cancelar.'); return true; }
  const up = { workout: 'routine', evo: 'routine', fb: 'routine', routine: 'list' }[S.view];
  if (up) { S.view = up; renderStudent(); return true; }
  return false;
}

const hhmm = t => new Date(t).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', timeZone: 'America/Sao_Paulo' });
const MEDAL = '<div style="width:64px;height:64px;border-radius:50%;background:var(--gold-grad);display:flex;align-items:center;justify-content:center;margin:0 auto 12px"><svg viewBox="0 0 24 24" width="32" height="32" fill="#14100a"><path d="M12 2l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17l-6.1 3.4 1.5-6.8L2.2 9l6.9-.7z"/></svg></div>';
function finishModal() {
  const secs = (Date.now() - S.run.start) / 1000;
  const o = modal(`${MEDAL}<h3 style="text-align:center;padding-right:0;margin-bottom:2px">Parabéns!</h3><div style="text-align:center;font-size:13px;color:var(--gray);margin-bottom:14px">Você concluiu seu treino</div>
    <div class="tr-box" style="margin-bottom:16px"><div style="display:flex;justify-content:space-between;font-size:13px;line-height:2"><b>Início:</b><span>${hhmm(S.run.start)}</span></div><div style="display:flex;justify-content:space-between;font-size:13px;line-height:2"><b>Fim:</b><span>${hhmm(Date.now())}</span></div><div style="display:flex;justify-content:space-between;font-size:13px;line-height:2"><b>Tempo de treino:</b><span>${dur(secs)}</span></div></div>
    <div class="tr-field"><label>O que você achou dessa atividade?</label><select id="tr-rpe"><option value="">Selecione</option>${RPE.map((x, i) => `<option value="${i}">${x}</option>`).join('')}</select></div>
    <div class="tr-field"><label>Deixe seu comentário aqui</label><textarea id="tr-cmt" placeholder="Seu comentário aqui"></textarea></div>
    <div id="tr-rpe-err" style="display:none;color:#d9534f;font-size:12px;margin:-6px 0 12px">Escolha o que você achou da atividade para concluir.</div>
    <button class="tr-btn solid tr-fin" id="tr-ok">Concluir</button>`);
  $('#tr-rpe', o).onchange = () => { $('#tr-rpe-err', o).style.display = 'none'; };
  $('#tr-ok', o).onclick = async () => {
    if ($('#tr-rpe', o).value === '') { $('#tr-rpe-err', o).style.display = 'block'; $('#tr-rpe', o).focus(); return; }
    const btn = $('#tr-ok', o); btn.disabled = true; btn.textContent = 'Salvando...';
    const me = LB().me(), r = curR(), w = curW(), now = Date.now();
    const loads = {}; (w.exercises || []).forEach(ex => { loads[ex.id] = runLoad(ex); });
    const rp = $('#tr-rpe', o).value;
    const log = {
      uid: me.uid, name: me.name || '', rid: r.rid, rname: r.name, wid: w.id, wname: w.name,
      startedAt: S.run.start, finishedAt: now, secs: Math.round(secs), rpe: +rp,
      comment: $('#tr-cmt', o).value.trim(), loads, done: Object.keys(S.run.done || {}).filter(k => S.run.done[k]),
      reply: '', resolved: false
    };
    try {
      await LB().set('workoutLogs', me.uid + '_' + now, log);
      S.logs.push({ id: me.uid + '_' + now, ...log });
      S.run = null; saveRun(); restClear();
      try { await LB().checkTreino(); } catch (e) {}
      closeModal();
      if (window.LBSound) LBSound.play('win');
      const o2 = modal(`<h3>Parabéns!</h3><div style="text-align:center;font-size:14px;margin-bottom:6px">Você concluiu o seu treino.</div>
        <div class="tr-big" style="font-size:54px">${dur(secs)}</div>
        <div style="text-align:center;font-size:12px;color:var(--gray);margin-bottom:6px">Início ${hhmm(log.startedAt)} · Fim ${hhmm(now)}</div>
        <div style="text-align:center;font-size:12px;color:var(--gray);margin-bottom:12px">${esc(w.name)} · ${fmtDate(dayKey(now))}</div>
        ${weekStrip()}
        <button class="tr-btn solid tr-fin" style="margin-top:14px" data-x="1">Fechar</button>`, () => { S.view = 'routine'; renderStudent(); });
      return o2;
    } catch (e) {
      btn.disabled = false; btn.textContent = 'Concluir';
      LB().toast('Não foi possível salvar. Tente novamente.');
    }
  };
}

// =====================================================================
//                              PROFESSOR
// =====================================================================
const A = { tab: 'rotinas', routines: [], students: [], logs: [], edit: null, loaded: false, fbDone: false };

async function admin() {
  const root = $('#admin-treinos-section'); if (!root) return;
  if (!root.dataset.bound) { root.dataset.bound = '1'; root.addEventListener('click', adminClick); root.addEventListener('input', adminInput); root.addEventListener('change', adminInput); }
  root.innerHTML = '<div class="tr-empty">Carregando...</div>';
  try {
    A.routines = await LB().list('routines');
    A.students = (await LB().list('users')).filter(u => !['pending', 'blocked', 'deleted'].includes(u.status)).sort((a, b) => String(a.name).localeCompare(String(b.name)));
    A.logs = await LB().list('workoutLogs');
    A.loaded = true;
  } catch (e) { root.innerHTML = '<div class="tr-empty">Não foi possível carregar. Confira a conexão e as regras.</div>'; return; }
  A.edit = null; A.tab = 'rotinas';
  renderAdmin();
}

function aSeg() {
  const t = [['rotinas', 'Rotinas'], ['exercicios', 'Exercícios'], ['feedbacks', 'Feedbacks'], ['frequencia', 'Frequência']];
  const pend = A.logs.filter(l => !l.resolved).length;
  return `<div class="seg" style="margin-bottom:16px">${t.map(([k, v]) => `<button class="${A.tab === k ? 'on' : ''}" data-act="tab" data-t="${k}">${v}${k === 'feedbacks' && pend ? ' (' + pend + ')' : ''}</button>`).join('')}</div>`;
}

function renderAdmin() {
  const root = $('#admin-treinos-section'); if (!root) return;
  if (A.edit) { root.innerHTML = vEditor(); return; }
  let h = aSeg();
  if (A.tab === 'rotinas') h += vRotinas();
  else if (A.tab === 'exercicios') h += vExerciciosTab();
  else if (A.tab === 'feedbacks') h += vFeedbacks();
  else if (A.tab === 'frequencia') h += vFreq();
  root.innerHTML = h;
  if (A.tab === 'exercicios') pickerRender($('#tr-lib'), null);
}

function vRotinas() {
  let h = `<button class="tr-btn solid tr-fin" data-act="newR" style="margin-bottom:14px">Nova rotina</button>`;
  if (!A.routines.length) return h + `<div class="tr-empty">${ic('list')}<div>Nenhuma rotina criada ainda.<br>Crie a primeira para atribuir aos alunos.</div></div>`;
  h += A.routines.sort((a, b) => String(a.name).localeCompare(String(b.name))).map(r => {
    const nw = (r.workouts || []).length, ne = (r.workouts || []).reduce((s, w) => s + (w.exercises || []).length, 0);
    return `<div class="tr-box"><h4>${esc(r.name)}</h4><div style="font-size:11px;color:var(--gray)">${esc([r.goal, r.level].filter(Boolean).join(' | '))} · ${nw} treino${nw !== 1 ? 's' : ''} · ${ne} exercício${ne !== 1 ? 's' : ''}</div>
      <div class="tr-row"><button class="tr-btn sm" data-act="editR" data-id="${r.id}">Editar</button><button class="tr-btn sm solid" data-act="assignR" data-id="${r.id}">Atribuir</button></div>
      <div class="tr-row"><button class="tr-btn sm" data-act="dupR" data-id="${r.id}">Duplicar</button><button class="tr-btn sm danger" data-act="delR" data-id="${r.id}">Excluir</button></div></div>`;
  }).join('');
  return h;
}

function vExerciciosTab() {
  return `<div class="tr-section-title">Biblioteca de exercícios</div><div id="tr-lib"></div>`;
}

function vFeedbacks() {
  const list = A.logs.filter(l => !!l.resolved === A.fbDone).sort((a, b) => b.finishedAt - a.finishedAt);
  let h = `<div class="tr-row" style="margin-bottom:14px"><button class="tr-btn sm ${A.fbDone ? '' : 'solid'}" data-act="fbTab" data-d="0">Pendentes</button><button class="tr-btn sm ${A.fbDone ? 'solid' : ''}" data-act="fbTab" data-d="1">Resolvidos</button></div>`;
  if (!list.length) return h + `<div class="tr-empty">${ic('chat')}<div>${A.fbDone ? 'Nenhum feedback resolvido.' : 'Nenhum feedback pendente.'}</div></div>`;
  h += list.map(l => `<div class="tr-box"><div style="display:flex;justify-content:space-between;gap:8px"><b style="font-size:14px">${esc(String(l.name || '').split(' ')[0] || 'Aluno')}</b><span class="tr-pill" style="margin:0">Treino</span></div>
      <div style="font-size:11px;color:var(--gray);margin:2px 0 8px">${esc(l.rname)} · ${esc(l.wname)} · ${fmtDate(dayKey(l.finishedAt))}</div>
      <div style="font-size:12px"><span style="color:var(--gray)">Intensidade:</span> ${esc(RPE[l.rpe] || '—')} · <span style="color:var(--gray)">Tempo:</span> ${dur(l.secs || 0)}</div>
      ${l.comment ? `<div style="font-size:13px;margin-top:8px">${esc(l.comment)}</div>` : ''}
      ${l.reply ? `<div class="tr-reply"><small>Sua resposta</small>${esc(l.reply)}</div>` : ''}
      ${l.resolved ? '' : `<div class="tr-field" style="margin:12px 0 8px"><textarea data-reply="${l.id}" placeholder="Responder ao aluno (opcional)"></textarea></div><button class="tr-btn solid tr-fin" data-act="resolve" data-id="${l.id}">Responder e resolver</button>`}</div>`).join('');
  return h;
}

function vFreq() {
  const since = Date.now() - 7 * 86400000;
  const by = {};
  A.logs.filter(l => l.finishedAt >= since).forEach(l => { by[l.uid] = by[l.uid] || { name: l.name, n: 0 }; by[l.uid].n++; });
  const rows = Object.values(by).sort((a, b) => b.n - a.n);
  const total = rows.reduce((s, x) => s + x.n, 0);
  const inactive = A.students.filter(s => !by[s.uid]).length;
  let h = `<div class="tr-section-title">Últimos 7 dias</div>`;
  h += rows.length ? `<table class="tr-table"><tr><th>Aluno</th><th style="text-align:right">Treinos</th></tr>${rows.map(r => `<tr><td>${esc(String(r.name || '').split(' ').slice(0, 2).join(' '))}</td><td style="text-align:right;color:var(--gold)">${r.n}</td></tr>`).join('')}
    <tr><td><b>Total</b></td><td style="text-align:right"><b>${total}</b></td></tr></table>` : `<div class="tr-empty">Nenhum treino finalizado nos últimos 7 dias.</div>`;
  h += `<div style="font-size:12px;color:var(--gray);margin-top:12px">${inactive} aluno${inactive !== 1 ? 's' : ''} sem nenhum treino na semana.</div>`;
  return h;
}

// ---------- editor de rotina
const newWorkout = () => ({ id: uid8(), name: 'Treino ' + (A.edit.workouts.length + 1), desc: '', exercises: [] });
function vEditor() {
  const r = A.edit;
  let h = `<div class="back-link" data-act="cancelEdit">${ic('chev-l')}Rotinas</div>
    <div class="lux-title" style="font-size:28px">${r._new ? 'Nova rotina' : 'Editar rotina'}</div>
    <div class="tr-field"><label>Nome da rotina</label><input data-bind="name" value="${esc(r.name)}" placeholder="Ex: Hipertrofia – Avançado"></div>
    <div class="tr-row"><div class="tr-field"><label>Objetivo</label><input data-bind="goal" value="${esc(r.goal)}" placeholder="Hipertrofia"></div>
      <div class="tr-field"><label>Nível</label><select data-bind="level">${['', 'Iniciante', 'Intermediário', 'Avançado'].map(x => `<option ${r.level === x ? 'selected' : ''}>${x}</option>`).join('')}</select></div></div>
    <div class="tr-field"><label>Orientações gerais (o aluno vê)</label><textarea data-bind="notes" placeholder="Aquecimento, cadência, descanso...">${esc(r.notes)}</textarea></div>`;
  h += (r.workouts || []).map((w, wi) => `<div class="tr-wk">
    <div class="tr-field"><label>Treino ${wi + 1}</label><input data-bind="w.${wi}.name" value="${esc(w.name)}" placeholder="Ex: Peito / Tríceps"></div>
    <div class="tr-field"><label>Descrição (opcional)</label><input data-bind="w.${wi}.desc" value="${esc(w.desc)}"></div>
    ${(w.exercises || []).map((ex, ei) => `<div class="tr-ed-ex ${ex.bi || (ei > 0 && w.exercises[ei - 1].bi) ? 'bi-link' : ''}"><div class="top"><img src="${gif(ex.id)}" loading="lazy" alt=""><b style="font-size:13px;font-weight:500;flex:1">${esc(ex.n)}</b>
        <div class="tr-mini"><button data-act="exUp" data-w="${wi}" data-e="${ei}">↑</button><button data-act="exDn" data-w="${wi}" data-e="${ei}">↓</button><button data-act="exRm" data-w="${wi}" data-e="${ei}">×</button></div></div>
      <div class="grid"><input class="tr-in" data-bind="w.${wi}.e.${ei}.series" value="${esc(ex.series)}" placeholder="Séries (3x10)"><input class="tr-in" data-bind="w.${wi}.e.${ei}.carga" value="${esc(ex.carga)}" placeholder="Carga"><input class="tr-in" data-bind="w.${wi}.e.${ei}.descanso" value="${esc(ex.descanso)}" placeholder="Descanso (s)" inputmode="numeric"></div>
      <div class="tr-tec">${TECNICAS.map(t => `<button type="button" data-act="tec" data-w="${wi}" data-e="${ei}" data-t="${esc(t)}" class="${(ex.tec || []).includes(t) ? 'on' : ''}">${esc(t)}</button>`).join('')}</div>
      <input class="tr-in" style="margin-top:8px;font-size:13px" data-bind="w.${wi}.e.${ei}.cad" value="${esc(ex.cad || '')}" placeholder="Cadência (ex.: 3-1-1) — opcional">
      <input class="tr-in" style="margin-top:8px;font-size:13px" data-bind="w.${wi}.e.${ei}.notas" value="${esc(ex.notas)}" placeholder="Observações e instruções (opcional)">
      ${ei < (w.exercises || []).length - 1 ? `<button type="button" class="tr-btn sm bi-btn ${ex.bi ? 'on' : ''}" data-act="bi" data-w="${wi}" data-e="${ei}">${ex.bi ? 'Combinado com o próximo ✓' : 'Combinar com o próximo (bi-set, tri-set...)'}</button>` : ''}</div>`).join('')}
    <div class="tr-row"><button class="tr-btn sm solid" data-act="addEx" data-w="${wi}">Adicionar exercício</button><button class="tr-btn sm danger" data-act="rmW" data-w="${wi}">Remover treino</button></div></div>`).join('');
  h += `<button class="tr-btn tr-fin" data-act="addW" style="margin-bottom:10px">Adicionar treino</button>
    <button class="tr-btn solid tr-fin" data-act="saveR">Salvar rotina</button>`;
  return h;
}

function setBind(path, val) {
  const p = path.split('.'), r = A.edit;
  if (p.length === 1) r[p[0]] = val;
  else if (p[0] === 'w' && p.length === 3) r.workouts[+p[1]][p[2]] = val;
  else if (p[0] === 'w' && p[2] === 'e') r.workouts[+p[1]].exercises[+p[3]][p[4]] = val;
}
function adminInput(e) { const b = e.target.dataset && e.target.dataset.bind; if (b && A.edit) setBind(b, e.target.value); }

// ---------- seletor de exercícios (também usado na aba Exercícios)
const P = { q: '', g: '', e: '', n: 60 };
const EQ = { 'cabo-polia': 'Cabo / polia', 'maquina': 'Máquina', 'halteres': 'Halteres', 'barra': 'Barra', 'barra-w': 'Barra W', 'smith': 'Smith', 'peso-corporal': 'Peso corporal', 'elastico': 'Elástico', 'kettlebell': 'Kettlebell', 'barra-fixa': 'Barra fixa', 'paralelas': 'Paralelas', 'bola-suica': 'Bola suíça', 'banco': 'Banco', 'a-definir': 'Equipamento a definir' };
const normTxt = t => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
// nomes diferentes para a mesma coisa (como voce chama no MFIT x como o exercicio aparece na biblioteca)
const SYN = (() => { const g = [['polia', 'cabo', 'cable', 'crossover'], ['hammer', 'alavanca', 'lever', 'maquina'], ['maquina', 'alavanca', 'lever', 'machine'], ['voador', 'crucifixo', 'peck', 'fly'], ['puxada', 'pulley', 'pulldown', 'puxador'], ['remada', 'row'], ['halter', 'halteres', 'dumbbell'], ['halteres', 'halter', 'dumbbell'], ['agachamento', 'squat', 'agacho'], ['flexora', 'curl', 'mesa flexora'], ['extensora', 'extension'], ['abdominal', 'crunch', 'abdomen'], ['panturrilha', 'gemeos', 'calf'], ['triceps', 'tricep', 'testa', 'pushdown'], ['biceps', 'bicep', 'rosca'], ['gluteo', 'gluteos', 'glute'], ['ombro', 'ombros', 'shoulder'], ['corda', 'rope'], ['inclinado', 'incline'], ['declinado', 'decline'], ['unilateral', 'one arm', 'single']]; const m = {}; g.forEach(a => a.forEach(w => { m[w] = [...new Set([...(m[w] || [w]), ...a.map(normTxt)])]; })); return m; })();
function relev(x, words, phrase) {
  const n = normTxt(x.n); let s = 0;
  if (n.includes(phrase)) s += 6;
  if (n.startsWith(words[0])) s += 3;
  words.forEach((w, i) => { const k = n.indexOf(w); if (k === 0 || (k > 0 && n[k - 1] === ' ')) s += 2; if (n.includes(w)) s += 1; });
  const pos = words.map(w => n.indexOf(w)); if (pos.every((p, i) => p >= 0 && (i === 0 || p > pos[i - 1]))) s += 2; // na mesma ordem digitada
  s -= Math.min(3, Math.max(0, n.split(' ').length - words.length) * 0.25); // nome mais curto = mais direto
  return s;
}
async function pickerRender(host, onPick) {
  if (!host) return;
  host.innerHTML = '<div class="tr-empty">Carregando exercícios...</div>';
  let cat; try { cat = await catalog(); } catch (e) { host.innerHTML = '<div class="tr-empty">Não foi possível carregar o catálogo de exercícios.</div>'; return; }
  cat.forEach(x => { if (!x._n) x._n = normTxt(x.n + ' ' + (EQ[x.e] || x.e) + ' ' + (GRUPOS[x.g] || x.g) + ' ' + String(x.i || '').split('/').pop().replace(/-/g, ' ')); });
  const eqCount = {}; cat.forEach(x => { eqCount[x.e] = (eqCount[x.e] || 0) + 1; });
  const eqList = Object.keys(eqCount).sort((p, q) => eqCount[q] - eqCount[p]);
  const draw = () => {
    const words = normTxt(P.q).split(/\s+/).filter(Boolean);
    const alts = words.map(w => SYN[w] || [w]);
    const all = cat.filter(x => (!P.g || x.g === P.g) && (!P.e || x.e === P.e) && alts.every(a => a.some(w => x._n.includes(w))));
    // os mais relevantes primeiro: frase inteira > comeca com a 1a palavra > palavras proximas > ordem alfabetica
    const phrase = words.join(' ');
    if (words.length) all.sort((x, y) => relev(y, words, phrase) - relev(x, words, phrase) || String(x.n).localeCompare(String(y.n)));
    const res = all.slice(0, P.n);
    $('#tr-res', host).innerHTML = (all.length ? '<div style="font-size:11px;color:var(--gray);margin:2px 0 10px;letter-spacing:.06em">' + all.length.toLocaleString('pt-BR') + ' de ' + cat.length.toLocaleString('pt-BR') + ' exercícios · mostrando ' + res.length.toLocaleString('pt-BR') + '</div>' : '')
      + (res.length ? res.map(x => `<div class="tr-pick" data-id="${esc(x.i)}"><img src="${gif(x.i)}" loading="lazy" alt=""><div><b>${esc(x.n)}</b><small>${esc(GRUPOS[x.g] || x.g)} · ${esc(EQ[x.e] || x.e)}</small></div></div>`).join('') : '<div class="tr-empty">Nenhum exercício encontrado.</div>')
      + (all.length > res.length ? '<button class="tr-btn solid tr-fin" id="tr-more" style="margin-top:12px">Mostrar mais ' + Math.min(60, all.length - res.length) + '</button>' : '');
    const more = $('#tr-more', host); if (more) more.onclick = () => { P.n += 60; draw(); };
  };
  host.innerHTML = `<div class="tr-field"><input id="tr-q" class="tr-in" placeholder="Buscar exercício, grupo ou equipamento..." value="${esc(P.q)}"></div>
    <div class="tr-chips"><button class="tr-chip ${P.g === '' ? 'on' : ''}" data-g="">Todos</button>${Object.keys(GRUPOS).map(g => `<button class="tr-chip ${P.g === g ? 'on' : ''}" data-g="${g}">${GRUPOS[g]}</button>`).join('')}</div>
    <div class="tr-field" style="margin-top:8px"><select id="tr-eq" class="tr-in"><option value="">Todos os equipamentos</option>${eqList.map(e => `<option value="${esc(e)}" ${P.e === e ? 'selected' : ''}>${esc(EQ[e] || e)} (${eqCount[e]})</option>`).join('')}</select></div>
    <div id="tr-res"></div>`;
  draw();
  $('#tr-q', host).oninput = ev => { P.q = ev.target.value; P.n = 60; draw(); };
  $('#tr-eq', host).onchange = ev => { P.e = ev.target.value; P.n = 60; draw(); };
  host.querySelectorAll('.tr-chip').forEach(c => c.onclick = () => { P.g = c.dataset.g; P.n = 60; host.querySelectorAll('.tr-chip').forEach(x => x.classList.toggle('on', x === c)); draw(); });
  $('#tr-res', host).onclick = ev => {
    const p = ev.target.closest('.tr-pick'); if (!p) return;
    const x = cat.find(c => c.i === p.dataset.id);
    if (onPick) onPick(x); else modal(`<h3>${esc(x.n)}</h3><img class="big" src="${gif(x.i)}" alt=""><div style="margin-top:10px;font-size:11px;color:var(--gray);letter-spacing:.1em;text-transform:uppercase">${esc(GRUPOS[x.g] || x.g)} · ${esc(EQ[x.e] || x.e)}</div>`);
  };
}

function adminClick(e) {
  const a = e.target.closest('[data-act]'); if (!a) return;
  const act = a.dataset.act, id = a.dataset.id, wi = +a.dataset.w, ei = +a.dataset.e;
  if (act === 'tab') { A.tab = a.dataset.t; return renderAdmin(); }
  if (act === 'fbTab') { A.fbDone = a.dataset.d === '1'; return renderAdmin(); }
  if (act === 'newR') { A.edit = { _new: true, id: uid8() + uid8(), name: '', goal: '', level: '', notes: '', workouts: [] }; A.edit.workouts.push(newWorkout()); return renderAdmin(); }
  if (act === 'editR') { const r = A.routines.find(x => x.id === id); A.edit = JSON.parse(JSON.stringify(r)); A.edit.workouts = A.edit.workouts || []; return renderAdmin(); }
  if (act === 'dupR') { const r = JSON.parse(JSON.stringify(A.routines.find(x => x.id === id))); r.id = uid8() + uid8(); r.name = r.name + ' (cópia)'; r._new = true; r.workouts.forEach(w => w.id = uid8()); A.edit = r; return renderAdmin(); }
  if (act === 'delR') {
    const r = A.routines.find(x => x.id === id);
    const o = modal(`<h3>Excluir rotina?</h3><p style="font-size:13px;color:var(--gray);margin-bottom:16px">“${esc(r.name)}” será removida da biblioteca. Alunos que já a receberam continuam com a cópia deles.</p><div class="tr-row"><button class="tr-btn" data-x="1">Cancelar</button><button class="tr-btn danger" id="tr-del-ok">Excluir</button></div>`);
    $('#tr-del-ok', o).onclick = async () => { try { await LB().del('routines', id); A.routines = A.routines.filter(x => x.id !== id); closeModal(); renderAdmin(); } catch (er) { LB().toast('Não foi possível excluir'); } };
    return;
  }
  if (act === 'cancelEdit') { A.edit = null; return renderAdmin(); }
  if (act === 'addW') { A.edit.workouts.push(newWorkout()); return renderAdmin(); }
  if (act === 'rmW') { A.edit.workouts.splice(wi, 1); return renderAdmin(); }
  if (act === 'exRm') { A.edit.workouts[wi].exercises.splice(ei, 1); return renderAdmin(); }
  if (act === 'exUp' && ei > 0) { const l = A.edit.workouts[wi].exercises; [l[ei - 1], l[ei]] = [l[ei], l[ei - 1]]; return renderAdmin(); }
  if (act === 'exDn') { const l = A.edit.workouts[wi].exercises; if (ei < l.length - 1) { [l[ei + 1], l[ei]] = [l[ei], l[ei + 1]]; return renderAdmin(); } return; }
  if (act === 'addEx') {
    const o = modal(`<h3>Adicionar exercício</h3><div id="tr-pk"></div><button class="tr-btn solid tr-fin" data-x="1" style="margin-top:10px">Concluir</button>`, () => renderAdmin());
    pickerRender($('#tr-pk', o), x => { A.edit.workouts[wi].exercises.push({ id: x.i, n: x.n, g: x.g, series: '3x10', carga: '', descanso: 60, notas: '', tec: [], cad: '', bi: false }); LB().toast('Adicionado: ' + x.n); });
    return;
  }
  if (act === 'tec') {
    const ex = A.edit.workouts[wi].exercises[ei]; ex.tec = ex.tec || []; const t = a.dataset.t;
    ex.tec = ex.tec.includes(t) ? ex.tec.filter(x => x !== t) : [...ex.tec, t]; a.classList.toggle('on');
    return;
  }
  if (act === 'bi') {
    const l = A.edit.workouts[wi].exercises, ex = l[ei]; ex.bi = !ex.bi;
    a.classList.toggle('on', ex.bi); a.textContent = ex.bi ? 'Combinado com o próximo ✓' : 'Combinar com o próximo (bi-set, tri-set...)';
    const cards = a.closest('.tr-wk').querySelectorAll('.tr-ed-ex');
    cards.forEach((c, i) => c.classList.toggle('bi-link', !!(l[i] && l[i].bi) || !!(i > 0 && l[i - 1] && l[i - 1].bi)));
    return;
  }
  if (act === 'saveR') return saveRoutine();
  if (act === 'assignR') return assignModal(id);
  if (act === 'resolve') return resolveLog(id);
}

async function saveRoutine() {
  const r = A.edit;
  if (!String(r.name).trim()) return LB().toast('Dê um nome à rotina');
  if (!r.workouts.length || r.workouts.some(w => !(w.exercises || []).length)) return LB().toast('Cada treino precisa de ao menos 1 exercício');
  const clean = {
    name: r.name.trim(), goal: (r.goal || '').trim(), level: r.level || '', notes: (r.notes || '').trim(), updatedAt: Date.now(),
    workouts: r.workouts.map(w => ({ id: w.id, name: String(w.name).trim() || 'Treino', desc: (w.desc || '').trim(),
      exercises: w.exercises.map((x, i, a) => ({ id: x.id, n: x.n, g: x.g || '', series: String(x.series || '').trim(), carga: String(x.carga || '').trim(), descanso: parseInt(x.descanso, 10) || 0, notas: String(x.notas || '').trim(),
        tec: Array.isArray(x.tec) ? x.tec : [], cad: String(x.cad || '').trim(), bi: !!x.bi && i < a.length - 1 })) }))
  };
  try {
    await LB().set('routines', r.id, clean);
    const i = A.routines.findIndex(x => x.id === r.id);
    if (i >= 0) A.routines[i] = { id: r.id, ...clean }; else A.routines.push({ id: r.id, ...clean });
    A.edit = null; LB().toast('Rotina salva'); renderAdmin();
  } catch (e) { LB().toast('Não foi possível salvar a rotina'); }
}

function assignModal(id) {
  const r = A.routines.find(x => x.id === id);
  const o = modal(`<h3>Atribuir rotina</h3><div style="font-size:12px;color:var(--gray);margin-bottom:12px">${esc(r.name)}</div>
    <div class="tr-field"><label>Validade (dias)</label><input id="tr-days" class="tr-in" value="30" inputmode="numeric"></div>
    <div class="tr-field"><label>Alunos</label><div style="max-height:34vh;overflow:auto">${A.students.map(s => `<label class="tr-st"><input type="checkbox" value="${s.uid}"> ${esc(s.name)}</label>`).join('') || '<div style="color:var(--gray);font-size:13px">Nenhum aluno ativo.</div>'}</div></div>
    <button class="tr-btn solid tr-fin" id="tr-as-ok">Atribuir</button>`);
  $('#tr-as-ok', o).onclick = async () => {
    const uids = [...o.querySelectorAll('input[type=checkbox]:checked')].map(c => c.value);
    if (!uids.length) return LB().toast('Escolha ao menos um aluno');
    const days = Math.max(1, parseInt($('#tr-days', o).value, 10) || 30), today = LB().today();
    const btn = $('#tr-as-ok', o); btn.disabled = true; btn.textContent = 'Atribuindo...';
    try {
      for (const uid of uids) {
        const plan = (await LB().get('plans', uid)) || { routines: [] };
        const rs = (plan.routines || []).filter(x => x.rid !== r.id);
        rs.push({ rid: r.id, name: r.name, goal: r.goal || '', level: r.level || '', notes: r.notes || '', validFrom: today, validTo: addDays(today, days), hidden: false, autoArchive: true, archived: false, workouts: r.workouts });
        await LB().set('plans', uid, { routines: rs, cardio: plan.cardio || [], updatedAt: Date.now() });
      }
      closeModal(); LB().toast('Rotina atribuída a ' + uids.length + ' aluno' + (uids.length > 1 ? 's' : ''));
    } catch (e) { btn.disabled = false; btn.textContent = 'Atribuir'; LB().toast('Não foi possível atribuir'); }
  };
}

async function resolveLog(id) {
  const ta = document.querySelector(`[data-reply="${id}"]`);
  const reply = ta ? ta.value.trim() : '';
  try {
    await LB().upd('workoutLogs', id, { reply, resolved: true, repliedAt: Date.now() });
    const l = A.logs.find(x => x.id === id); if (l) { l.reply = reply; l.resolved = true; }
    LB().toast('Feedback resolvido'); renderAdmin();
  } catch (e) { LB().toast('Não foi possível salvar a resposta'); }
}

window.LBT = { back: backNav, wHead, volResumo, student, admin, picker: pickerRender, gif, GRUPOS, TECNICAS, isIso, freezeIso, workoutHtml: (r, w) => workoutHtml(r, w, false), rest: restModal };
