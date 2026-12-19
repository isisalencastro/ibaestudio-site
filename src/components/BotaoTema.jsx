/**
 * Botão do tema claro ou escuro, no topo de todas as páginas. Quem troca é public/tema.js
 * (escuta qualquer botão com data-trocar-tema e guarda a escolha no aparelho); aqui só o desenho.
 * Mostra a lua no claro e o sol no escuro (o que vai virar).
 */
export default function BotaoTema({ className = '' }) {
  return (
    <button
      type="button"
      data-trocar-tema=""
      aria-pressed="false"
      aria-label="Tema escuro"
      title="Trocar entre tema claro e escuro"
      className={`inline-flex shrink-0 w-11 h-11 min-w-[44px] min-h-[44px] items-center justify-center rounded-lg border-0 bg-transparent text-gray-600 hover:text-blue hover:bg-blue-soft2 cursor-pointer transition-colors ${className}`}
    >
      <svg className="icone-lua" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
      </svg>
      <svg className="icone-sol" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
    </button>
  )
}
