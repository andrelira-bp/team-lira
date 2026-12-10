// L Body — botão "voltar" do celular
// Em vez de fechar o app, volta para a tela anterior (fecha janela aberta, sobe um nível nos treinos,
// volta para o Início). No Início, o primeiro "voltar" avisa e o segundo sai.
(function () {
  'use strict';
  var exitAt = 0;
  var toast = function (m) { try { if (window.LB && window.LB.toast) window.LB.toast(m); } catch (e) {} };

  function armed() { return !!(history.state && history.state.lbguard); }
  function arm() { if (!armed()) { try { history.pushState({ lbguard: 1 }, '', location.href); } catch (e) {} } }

  // fecha o que estiver aberto por cima da tela; devolve true se tratou o "voltar"
  function handleBack() {
    // 1) janelas antigas do painel (classe modal-overlay)
    var ovs = document.querySelectorAll('.modal-overlay:not(.hidden)');
    if (ovs.length) { ovs[ovs.length - 1].classList.add('hidden'); return true; }
    // 2) prévia "Visão do aluno" do professor
    var pv = document.querySelector('#pv-root [data-pv="close"]');
    if (pv) { pv.click(); return true; }
    // 3) janelas e telas de treinos
    try { if (window.LBT && window.LBT.back && window.LBT.back()) return true; } catch (e) {}
    // 4) outra página do app do aluno -> Início
    var app = document.getElementById('screen-app');
    if (app && app.classList.contains('active') && typeof window.showPage === 'function') {
      var cur = '';
      ['home', 'treinos', 'ranking', 'badges', 'feed', 'chat', 'profile'].forEach(function (p) {
        var el = document.getElementById('page-' + p);
        if (el && !el.classList.contains('hidden')) cur = p;
      });
      if (cur && cur !== 'home') { window.showPage('home'); return true; }
    }
    return false;
  }

  window.addEventListener('popstate', function () {
    if (handleBack()) { arm(); return; }
    var now = Date.now();
    if (now - exitAt < 2200) { exitAt = 0; history.back(); return; } // segundo "voltar": sai do app
    exitAt = now;
    toast('Aperte voltar novamente para sair');
    arm();
  });

  // mantém "agora" na tela salva, para reabrir no mesmo lugar se o sistema encerrar o app
  function touch() {
    ['lb_ui', 'lb_ui_tr'].forEach(function (k) {
      try { var v = JSON.parse(localStorage.getItem(k) || 'null'); if (v) { v.ts = Date.now(); localStorage.setItem(k, JSON.stringify(v)); } } catch (e) {}
    });
  }
  document.addEventListener('visibilitychange', function () { if (document.hidden) touch(); });
  window.addEventListener('pagehide', touch);

  // o navegador ignora entradas de histórico criadas sem toque do usuário: garante a entrada no primeiro toque
  history.replaceState({ lbroot: 1 }, '', location.href);
  arm();
  document.addEventListener('pointerdown', arm, true);
})();
