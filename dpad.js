// Navegacao D-pad para o controle da VIDAA. Carrega antes de saimo-tv.js.
// Traduz teclas fora do padrao para os codigos que o app entende.
// Para ver o que cada botao envia, abra o app com ?teclas=1 no fim do endereco.
(function () {
  var PADRAO = { cima: 38, baixo: 40, esquerda: 37, direita: 39, ok: 13, voltar: 461 };
  var NOMES = {
    ArrowUp: "cima", Up: "cima", ArrowDown: "baixo", Down: "baixo",
    ArrowLeft: "esquerda", Left: "esquerda", ArrowRight: "direita", Right: "direita",
    Enter: "ok", NumpadEnter: "ok", Accept: "ok", Select: "ok",
    GoBack: "voltar", BrowserBack: "voltar", Back: "voltar", XF86Back: "voltar"
  };
  // Constantes que alguns navegadores de TV publicam com o codigo real do controle.
  var CONSTANTES = { VK_UP: "cima", VK_DOWN: "baixo", VK_LEFT: "esquerda", VK_RIGHT: "direita", VK_ENTER: "ok", VK_BACK: "voltar" };
  var CONHECIDOS = { 8: 1, 13: 1, 27: 1, 37: 1, 38: 1, 39: 1, 40: 1, 461: 1, 10009: 1 };

  function emCampo() {
    var a = document.activeElement;
    return !!a && (a.tagName === "INPUT" || a.tagName === "TEXTAREA");
  }
  function acao(e) {
    if (CONHECIDOS[e.keyCode]) return null;
    if (NOMES[e.key]) return NOMES[e.key];
    for (var n in CONSTANTES) {
      if (typeof window[n] === "number" && window[n] > 0 && window[n] === e.keyCode) return CONSTANTES[n];
    }
    if (!e.keyCode && NOMES[e.code]) return NOMES[e.code];
    return null;
  }
  function troca(e, codigo) {
    ["keyCode", "which"].forEach(function (p) {
      try { Object.defineProperty(e, p, { configurable: true, get: function () { return codigo; } }); } catch (x) {}
    });
  }

  var painel = null, linhas = [];
  function mostra(e, original, a) {
    if (!painel) {
      painel = document.createElement("div");
      painel.style.cssText = "position:fixed;right:40px;bottom:40px;z-index:99999;background:#000;color:#fff;border:3px solid #4fe3d0;border-radius:12px;padding:20px 28px;font:28px/1.5 sans-serif;white-space:pre;pointer-events:none";
      document.body.appendChild(painel);
    }
    linhas.unshift("codigo " + original + "  |  tecla " + (e.key || "?") + (a ? "  |  virou " + a : ""));
    linhas.length = Math.min(linhas.length, 6);
    painel.textContent = "TESTE DO CONTROLE\n" + linhas.join("\n");
  }
  var teste = /[?&]teclas=1/.test(location.search);

  function trata(e) {
    var original = e.keyCode, a = acao(e);
    if (a) troca(e, PADRAO[a]);
    if (teste && e.type === "keydown" && document.body && !emCampo()) mostra(e, original, a);
  }
  window.addEventListener("keydown", trata, true);
  window.addEventListener("keyup", trata, true);

  // Seta que o app nao usou nao pode rolar a pagina por tras da interface.
  window.addEventListener("keydown", function (e) {
    if (e.keyCode >= 37 && e.keyCode <= 40 && !emCampo()) e.preventDefault();
  });

  // Sem foco na janela, a TV nao entrega as teclas ao app.
  function foca() { try { window.focus(); } catch (x) {} }
  window.addEventListener("load", foca);
  document.addEventListener("visibilitychange", function () { if (!document.hidden) foca(); });
})();
