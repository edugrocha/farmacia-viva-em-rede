// Aplica o tema antes da primeira pintura, evitando o "flash" claro/escuro.
// Usa a mesma chave e valores do ContextoTema (@farmacia-viva:tema).
(function () {
  try {
    var tema = localStorage.getItem('@farmacia-viva:tema');
    if (tema !== 'claro' && tema !== 'escuro') {
      tema = window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'escuro'
        : 'claro';
    }
    document.documentElement.setAttribute('data-theme', tema);
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'claro');
  }
})();