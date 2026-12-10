// L Body — notificações push (Firebase Cloud Functions)
// Os avisos para o aluno saem no idioma do aparelho dele (pt, en ou es). Os avisos para o professor são sempre em português.
const { onDocumentCreated, onDocumentWritten, onDocumentUpdated } = require('firebase-functions/v2/firestore');
const { onSchedule } = require('firebase-functions/v2/scheduler');
const { onRequest } = require('firebase-functions/v2/https');
const { onTaskDispatched } = require('firebase-functions/v2/tasks');
const { getFunctions } = require('firebase-admin/functions');
const { setGlobalOptions } = require('firebase-functions/v2');
const admin = require('firebase-admin');

admin.initializeApp();
const db = admin.firestore();
const REGION = process.env.LB_REGION || 'us-central1';
setGlobalOptions({ region: REGION, maxInstances: 3 });

const TZ = 'America/Sao_Paulo';
const todayKey = (d = new Date()) => new Intl.DateTimeFormat('en-CA', { timeZone: TZ }).format(d); // AAAA-MM-DD
const dowOf = k => new Date(k + 'T12:00:00Z').getUTCDay();
const first = n => String(n || '').split(' ')[0];

// ---- textos por idioma ---------------------------------------------------
// Cada texto é { pt, en, es }. Use T(obj, lang) para escolher.
const T = (o, lang) => (o && (o[lang] || o.pt)) || '';
const planTitle = n => n < 0
  ? { pt: 'Seu plano venceu', en: 'Your plan has expired', es: 'Tu plan venció' }
  : n === 0
    ? { pt: 'Seu plano vence hoje', en: 'Your plan expires today', es: 'Tu plan vence hoy' }
    : { pt: `Seu plano vence em ${n} ${n === 1 ? 'dia' : 'dias'}`, en: `Your plan expires in ${n} ${n === 1 ? 'day' : 'days'}`, es: `Tu plan vence en ${n} ${n === 1 ? 'día' : 'días'}` };
const RENEW = { pt: 'Fale com o professor para renovar.', en: 'Talk to your coach to renew.', es: 'Habla con tu entrenador para renovar.' };

// ---- envio ------------------------------------------------------------
async function tokensOf(uids) {
  const out = [];
  for (let i = 0; i < uids.length; i += 10) {
    const s = await db.collection('pushTokens').where('uid', 'in', uids.slice(i, i + 10)).get();
    s.forEach(d => out.push({ id: d.id, token: d.data().token, lang: d.data().lang || 'pt' }));
  }
  return out;
}
async function adminTokens() {
  const s = await db.collection('pushTokens').where('role', '==', 'admin').get();
  return s.docs.map(d => ({ id: d.id, token: d.data().token, lang: 'pt' }));
}
// title e body podem ser texto simples ou { pt, en, es }
async function push(list, title, body, tag, url, opts) {
  opts = opts || {};
  if (!list.length) return;
  const res = await admin.messaging().sendEach(list.map(x => ({
    token: x.token,
    data: {
      title: String(typeof title === 'object' ? T(title, x.lang) : title),
      body: String(typeof body === 'object' ? T(body, x.lang) : (body || '')),
      tag: String(tag || 'lb'), url: String(url || './'), kind: String(opts.kind || '')
    },
    webpush: { headers: { Urgency: 'high', TTL: String(opts.ttl || 86400) } }
  })));
  const dead = [];
  res.responses.forEach((r, i) => {
    const c = r.error && r.error.code;
    if (c === 'messaging/registration-token-not-registered' || c === 'messaging/invalid-registration-token') dead.push(list[i].id);
  });
  await Promise.all(dead.map(id => db.collection('pushTokens').doc(id).delete().catch(() => {})));
}
const toUser = (uid, ...a) => tokensOf([uid]).then(t => push(t, ...a));
const toAdmin = (...a) => adminTokens().then(t => push(t, ...a));

// ---- aluno finalizou o treino -> professor ------------------------------
exports.onWorkoutDone = onDocumentCreated('workoutLogs/{id}', async ev => {
  const l = ev.data && ev.data.data(); if (!l) return;
  const extra = l.rpe != null ? ` · esforço ${l.rpe}` : '';
  await toAdmin(`${first(l.name) || 'Aluno'} finalizou o treino`, `${l.wname || 'Treino'}${l.rname ? ' (' + l.rname + ')' : ''}${extra}`, 'treino-' + ev.params.id);
});

// ---- feedback semanal -> professor -----------------------------------------
exports.onWeeklyFeedback = onDocumentCreated('weeklyFeedback/{id}', async ev => {
  const f = ev.data && ev.data.data(); if (!f) return;
  await toAdmin(`${first(f.name) || 'Aluno'} enviou o feedback semanal`, 'Toque para ver e responder.', 'fbs-' + ev.params.id);
});

// ---- aluno enviou avaliação ou fotos de evolução (atualização do físico) -> professor ----
exports.onAssessmentByStudent = onDocumentCreated('assessments/{id}', async ev => {
  const a = ev.data && ev.data.data(); if (!a || a.source !== 'aluno' || a.viaForm) return;
  const bits = [a.peso != null && a.peso !== '' ? `peso ${a.peso} kg` : '', a.bf != null && a.bf !== '' ? `gordura ${a.bf}%` : ''].filter(Boolean).join(' · ');
  await toAdmin(`${first(a.name) || 'Aluno'} enviou a atualização do físico`, bits || 'Medidas novas na ficha. Toque para ver.', 'aval-' + a.uid + '-' + (a.date || ''));
});
exports.onPhotoByStudent = onDocumentCreated('progressPhotos/{id}', async ev => {
  const p = ev.data && ev.data.data(); if (!p || p.by !== 'aluno' || p.viaForm) return;
  await toAdmin(`${first(p.name) || 'Aluno'} enviou foto de evolução`, 'Toque para ver na ficha do aluno.', 'foto-' + p.uid + '-' + (p.date || ''));
});

// ---- aluno enviou o formulário de atualização do físico (com fotos e medidas) -> professor ----
exports.onPhysiqueForm = onDocumentCreated('monthlyUpdates/{id}', async ev => {
  const u = ev.data && ev.data.data(); if (!u || u.src !== 'app') return;
  const d = u.d || {};
  const bits = [d.adesao != null ? `adesão ${d.adesao}/10` : '', d.peso ? `peso ${d.peso}` : '', u.fotos ? `${u.fotos} foto${u.fotos > 1 ? 's' : ''}` : 'sem fotos', d.feedback === 'Sim' ? 'pede feedback' : ''].filter(Boolean).join(' · ');
  await toAdmin(`${first(u.name) || 'Aluno'} enviou a atualização do físico`, bits, 'upd-' + (u.uid || '') + '-' + (u.date || ''));
});

// ---- aluno novo aguardando aprovação -> professor ---------------------------------
exports.onNewStudent = onDocumentCreated('users/{uid}', async ev => {
  const u = ev.data && ev.data.data(); if (!u || u.status !== 'pending') return;
  await toAdmin('Novo aluno aguardando aprovação', `${u.name || 'Aluno'} se cadastrou. Toque para aprovar.`, 'novo-' + ev.params.uid);
});

// ---- professor avisa o aluno: treino novo, dieta nova ou resposta ao físico -----------
const NOTICES = {
  treino: { title: { pt: 'Treino novo disponível', en: 'New workout available', es: 'Nuevo entrenamiento disponible' },
    body: { pt: 'Seu professor liberou um treino novo para você. Confira.', en: 'Your coach released a new workout for you. Check it out.', es: 'Tu entrenador liberó un nuevo entrenamiento para ti. Revísalo.' } },
  dieta: { title: { pt: 'Dieta nova disponível', en: 'New diet available', es: 'Nueva dieta disponible' },
    body: { pt: 'Seu professor liberou uma dieta nova para você. Confira.', en: 'Your coach released a new diet for you. Check it out.', es: 'Tu entrenador liberó una nueva dieta para ti. Revísala.' } },
  fisico: { title: { pt: 'Resposta à sua atualização do físico', en: 'Reply to your physique update', es: 'Respuesta a tu actualización del físico' },
    body: { pt: 'O professor viu a sua atualização do físico.', en: 'Your coach saw your physique update.', es: 'Tu entrenador vio tu actualización del físico.' } }
};
const NOTICE_GO = { treino: './?go=treino', dieta: './?go=nutri', fisico: './?go=evo' };
exports.onNotice = onDocumentCreated('notices/{id}', async ev => {
  const n = ev.data && ev.data.data(); if (!n || !n.uid || !NOTICES[n.kind]) return;
  await toUser(n.uid, NOTICES[n.kind].title, n.text ? n.text : NOTICES[n.kind].body, 'notice-' + ev.params.id, NOTICE_GO[n.kind]);
});

// ---- mensagem do professor -> aluno --------------------------------------------
exports.onMessageToStudent = onDocumentWritten('messages/{uid}', async ev => {
  const after = ev.data && ev.data.after && ev.data.after.data(); if (!after) return;
  const before = (ev.data.before && ev.data.before.data()) || {};
  const a = (after.msgs || [])[0]; const b = (before.msgs || [])[0];
  if (!a || (b && b.sentAt === a.sentAt)) return;
  await toUser(ev.params.uid, { pt: 'Mensagem do professor', en: 'Message from your coach', es: 'Mensaje de tu entrenador' }, a.text, 'msg-' + a.sentAt);
});

// ---- resposta do professor ao treino / feedback -> aluno ----------------------
exports.onWorkoutReply = onDocumentUpdated('workoutLogs/{id}', async ev => {
  const b = ev.data.before.data(), a = ev.data.after.data();
  if (!a.reply || a.reply === b.reply) return;
  await toUser(a.uid, { pt: 'Resposta ao seu treino', en: 'Reply to your workout', es: 'Respuesta a tu entrenamiento' }, `${a.wname || ''}: ${a.reply}`, 'rep-' + ev.params.id);
});
exports.onFeedbackReply = onDocumentUpdated('weeklyFeedback/{id}', async ev => {
  const b = ev.data.before.data(), a = ev.data.after.data();
  if (!a.reply || a.reply === b.reply) return;
  await toUser(a.uid, { pt: 'Resposta ao seu feedback semanal', en: 'Reply to your weekly feedback', es: 'Respuesta a tu feedback semanal' }, a.reply, 'wrep-' + ev.params.id);
});

// ---- lembrete de domingo: feedback semanal ainda não enviado -----------------------
// A semana vai de segunda a domingo; o documento do feedback se chama uid_AAAA-MM-DD (segunda-feira).
exports.weeklyFeedbackReminder = onSchedule({ schedule: '0 8 * * 0', timeZone: TZ }, async () => {
  const t = todayKey();
  const d = new Date(t + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7));
  const ws = d.toISOString().slice(0, 10);
  const users = (await db.collection('users').get()).docs.filter(x => x.data().feedbackSemanal === true && !['blocked', 'deleted', 'pending'].includes(x.data().status));
  if (!users.length) return;
  const sent = await db.getAll(...users.map(x => db.collection('weeklyFeedback').doc(x.id + '_' + ws)));
  const todo = users.filter((x, i) => !sent[i].exists);
  for (const x of todo) {
    await toUser(x.id,
      { pt: 'Feedback da semana', en: 'Weekly feedback', es: 'Feedback de la semana' },
      { pt: 'Conte ao professor como foi a sua semana. Leva 1 minuto.', en: 'Tell your coach how your week went. It takes 1 minute.', es: 'Cuéntale a tu entrenador cómo fue tu semana. Toma 1 minuto.' },
      'fbrem-' + ws, './?go=fbsem');
  }
});

// ---- resumo de segunda-feira para o professor ---------------------------------------
// 1) alunos sem check-in há 7+ dias  2) alunos marcados que não enviaram o feedback da semana que passou
const namesTxt = arr => arr.length > 10 ? arr.slice(0, 10).join(', ') + ' e mais ' + (arr.length - 10) : arr.join(', ');
exports.mondaySummary = onSchedule({ schedule: '0 8 * * 1', timeZone: TZ }, async () => {
  const t = todayKey();
  const users = (await db.collection('users').get()).docs.filter(x => !['blocked', 'deleted', 'pending'].includes(x.data().status));
  const idle = users.filter(x => { const l = x.data().lastCheckinDate; return !l || Math.round((new Date(t + 'T12:00:00Z') - new Date(l + 'T12:00:00Z')) / 86400000) >= 7; });
  if (idle.length) await toAdmin(`Sem treinar há 7+ dias (${idle.length})`, namesTxt(idle.map(x => first(x.data().name))), 'idle-' + t);
  const d = new Date(t + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() - 7);
  const ws = d.toISOString().slice(0, 10); // segunda-feira da semana que terminou ontem
  const marked = users.filter(x => x.data().feedbackSemanal === true);
  if (marked.length) {
    const sent = await db.getAll(...marked.map(x => db.collection('weeklyFeedback').doc(x.id + '_' + ws)));
    const miss = marked.filter((x, i) => !sent[i].exists);
    if (miss.length) await toAdmin(`Não enviaram o feedback da semana (${miss.length})`, namesTxt(miss.map(x => first(x.data().name))), 'fbmiss-' + ws);
  }
});

// ---- aviso diário: vencimentos e compromissos do dia -------------------------------
exports.dailyReminders = onSchedule({ schedule: '30 7 * * *', timeZone: TZ }, async () => {
  const t = todayKey();
  // 1) plano vencendo (7, 3, 1 dia, hoje e vencido ontem)
  const users = await db.collection('users').get();
  const adminLines = [];
  for (const d of users.docs) {
    const u = d.data(); if (!u.planEnd) continue;
    if (['blocked', 'deleted', 'pending'].includes(u.status)) continue;
    const n = Math.round((new Date(u.planEnd + 'T12:00:00Z') - new Date(t + 'T12:00:00Z')) / 86400000);
    if (![7, 3, 1, 0, -1].includes(n)) continue;
    await toUser(d.id, planTitle(n), RENEW, 'plano-' + u.planEnd);
    adminLines.push(`${first(u.name)} (${n < 0 ? 'venceu' : n === 0 ? 'hoje' : n + 'd'})`);
  }
  if (adminLines.length) await toAdmin('Planos vencendo', adminLines.join(', '), 'venc-' + t);

  // 1b) troca de treino e atualização do físico marcadas para hoje
  const swapLines = [], fisLines = [];
  for (const d of users.docs) {
    const u = d.data();
    if (['blocked', 'deleted', 'pending'].includes(u.status)) continue;
    if (u.treinoTrocaEm === t) {
      await toUser(d.id,
        { pt: 'Hora de trocar o treino', en: 'Time to change your workout', es: 'Hora de cambiar el entrenamiento' },
        { pt: 'Chegou a data da troca do seu treino. Fale com o professor.', en: 'It is the day to change your workout. Talk to your coach.', es: 'Llegó la fecha del cambio de entrenamiento. Habla con tu entrenador.' }, 'troca-' + t);
      swapLines.push(first(u.name));
    }
    if (u.fisicoEm === t) {
      await toUser(d.id,
        { pt: 'Atualização do físico', en: 'Physique update', es: 'Actualización del físico' },
        { pt: 'Toque para atualizar o seu físico: responda o formulário e envie as fotos.', en: 'Tap to update your physique: answer the form and send your photos.', es: 'Toca para actualizar tu físico: responde el formulario y envía tus fotos.' }, 'fisico-' + t, './?go=fisico');
      fisLines.push(first(u.name));
    }
  }
  if (swapLines.length) await toAdmin('Trocar treino hoje', swapLines.join(', '), 'troca-adm-' + t);
  if (fisLines.length) await toAdmin('Atualização do físico hoje', fisLines.join(', '), 'fisico-adm-' + t);

  // 2) compromissos de hoje
  const today = [];
  (await db.collection('appointments').where('date', '==', t).get()).forEach(d => { const a = d.data(); if (a.status !== 'cancelado' && a.status !== 'concluido') today.push(a); });
  (await db.collection('fixedSlots').get()).forEach(d => {
    const s = d.data();
    if (s.active === false || !(s.days || []).includes(dowOf(t))) return;
    if ((s.startDate && t < s.startDate) || (s.endDate && t > s.endDate)) return;
    if ((s.skips || []).includes(t) || (s.done || []).includes(t)) return;
    today.push(s);
  });
  for (const a of today) {
    const what = a.title || '';
    const at = a.time ? { pt: ' às ' + a.time, en: ' at ' + a.time, es: ' a las ' + a.time } : { pt: '', en: '', es: '' };
    const base = { pt: what || 'Treino presencial', en: what || 'In-person workout', es: what || 'Entrenamiento presencial' };
    if (a.uid) await toUser(a.uid, { pt: 'Compromisso hoje', en: 'Appointment today', es: 'Compromiso hoy' },
      { pt: base.pt + at.pt, en: base.en + at.en, es: base.es + at.es }, 'ap-' + t + (a.time || ''));
  }
  if (today.length) {
    today.sort((x, y) => (x.time || '').localeCompare(y.time || ''));
    await toAdmin(`Hoje: ${today.length} ${today.length === 1 ? 'compromisso' : 'compromissos'}`, today.map(a => `${a.time || ''} ${first(a.name)}`.trim()).join(' · '), 'agenda-' + t);
  }
});

// ---- redefinir senha do aluno (só o professor) -----------------------------
// O app envia o token de login do professor. A função confere que é o professor e troca a senha do aluno.
const ADMIN_EMAIL = 'professor@lbody.app';
const senhaTemporaria = () => {
  const a = 'abcdefghjkmnpqrstuvwxyz', n = '23456789';
  const pick = s => s[require('crypto').randomInt(s.length)];
  return Array.from({ length: 6 }, () => pick(a)).join('') + Array.from({ length: 2 }, () => pick(n)).join('');
};
exports.resetStudentPassword = onRequest({ cors: true, maxInstances: 2 }, async (req, res) => {
  try {
    if (req.method !== 'POST') return res.status(405).json({ error: 'metodo' });
    const m = /^Bearer (.+)$/.exec(req.get('Authorization') || '');
    if (!m) return res.status(401).json({ error: 'sem-login' });
    const tok = await admin.auth().verifyIdToken(m[1]);
    if (tok.email !== ADMIN_EMAIL) return res.status(403).json({ error: 'nao-autorizado' });
    const { uid, password } = req.body || {};
    if (!uid || typeof uid !== 'string') return res.status(400).json({ error: 'uid' });
    if (password != null && (typeof password !== 'string' || password.length < 6)) return res.status(400).json({ error: 'senha-curta' });
    const u = await admin.auth().getUser(uid);
    if (u.email === ADMIN_EMAIL) return res.status(400).json({ error: 'professor' });
    const nova = password || senhaTemporaria();
    await admin.auth().updateUser(uid, { password: nova });
    await admin.auth().revokeRefreshTokens(uid);
    console.log('senha redefinida pelo professor para', uid);
    return res.json({ ok: true, password: nova });
  } catch (e) {
    console.error('resetStudentPassword', e && e.code || e);
    const c = (e && e.code) || 'erro';
    return res.status(c === 'auth/user-not-found' ? 404 : c.startsWith('auth/') ? 401 : 500).json({ error: c });
  }
});


// ---- fim do descanso entre séries (aviso com o app minimizado ou a tela bloqueada) -------------
// O app grava restAlerts/{uid} = { endAt } quando o aluno inicia o cronômetro de descanso.
// Esta função agenda uma tarefa para a hora do fim; na hora, se o registro ainda existir com o mesmo horário
// (o app apaga ao pausar, zerar ou quando ele mesmo avisa em primeiro plano), envia o push.
exports.onRestAlertWrite = onDocumentWritten('restAlerts/{uid}', async ev => {
  const after = ev.data && ev.data.after && ev.data.after.exists ? ev.data.after.data() : null;
  if (!after || typeof after.endAt !== 'number') return;
  const before = ev.data.before && ev.data.before.exists ? ev.data.before.data() : null;
  if (before && before.endAt === after.endAt) return; // mesmo descanso (retomado): a tarefa já existe
  const uid = ev.params.uid;
  const when = Math.max(Date.now(), after.endAt + 2000); // 2s de folga para o app avisar sozinho se estiver aberto
  if (when - Date.now() > 30 * 60 * 1000) return; // descanso absurdo
  await getFunctions().taskQueue('locations/' + REGION + '/functions/restAlertTask')
    .enqueue({ uid, endAt: after.endAt }, { scheduleTime: new Date(when), id: 'rest-' + uid + '-' + after.endAt });
});

exports.restAlertTask = onTaskDispatched({ retryConfig: { maxAttempts: 2, minBackoffSeconds: 5 }, rateLimits: { maxConcurrentDispatches: 20 } }, async req => {
  const { uid, endAt } = req.data || {};
  if (!uid || !endAt) return;
  const ref = db.collection('restAlerts').doc(uid);
  const s = await ref.get();
  if (!s.exists || s.data().endAt !== endAt) return; // cancelado, pausado ou substituído por outro descanso
  if (Date.now() - endAt > 10 * 60 * 1000) { await ref.delete().catch(() => {}); return; }
  await ref.delete().catch(() => {});
  await toUser(uid,
    { pt: 'Descanso finalizado', en: 'Rest finished', es: 'Descanso terminado' },
    { pt: 'Hora da próxima série! 💪', en: 'Time for your next set! 💪', es: '¡Hora de la próxima serie! 💪' },
    'rest', './', { ttl: 120, kind: 'rest' });
});
