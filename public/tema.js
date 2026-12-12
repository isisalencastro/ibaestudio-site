// Tema claro ou escuro do site do IBA Estúdio, em todas as páginas (React, /demos e 404).
// Carrega no <head>, antes de a página desenhar: põe data-tema="claro" ou "escuro" no <html>, com a escolha salva no
// aparelho ou, sem escolha, a do sistema (e acompanha o sistema enquanto a pessoa não escolher). Qualquer botão com
// data-trocar-tema alterna e guarda a escolha. O CSS de cada página lê o atributo; sem JavaScript, vale o do sistema.
(function () {
  var d = document.documentElement, CHAVE = 'iba-tema'
  var sistema = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)')
  function salvo() {
    try { var s = localStorage.getItem(CHAVE); return s === 'claro' || s === 'escuro' ? s : null } catch (e) { return null }
  }
  function aplicar(tema) {
    d.setAttribute('data-tema', tema)
    var meta = document.querySelector('meta[name="theme-color"][data-escuro]')
    if (meta) meta.setAttribute('content', meta.getAttribute(tema === 'escuro' ? 'data-escuro' : 'data-claro'))
    var botoes = document.querySelectorAll('[data-trocar-tema]')
    for (var i = 0; i < botoes.length; i++) botoes[i].setAttribute('aria-pressed', tema === 'escuro' ? 'true' : 'false')
  }
  aplicar(salvo() || (sistema && sistema.matches ? 'escuro' : 'claro'))
  if (sistema && sistema.addEventListener) {
    sistema.addEventListener('change', function (e) { if (!salvo()) aplicar(e.matches ? 'escuro' : 'claro') })
  }
  window.ibaTrocarTema = function () {
    var tema = d.getAttribute('data-tema') === 'escuro' ? 'claro' : 'escuro'
    try { localStorage.setItem(CHAVE, tema) } catch (e) {}
    aplicar(tema)
  }
  document.addEventListener('click', function (e) {
    var b = e.target && e.target.closest && e.target.closest('[data-trocar-tema]')
    if (b) window.ibaTrocarTema()
  })
  // Os botões nascem depois deste script: acerta o aria-pressed deles quando a página termina de montar.
  document.addEventListener('DOMContentLoaded', function () { aplicar(d.getAttribute('data-tema')) })
})()
