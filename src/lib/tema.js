/**
 * Tema do site: claro ou escuro. Quem escolhe é a pessoa, no botão do topo (BotaoTema); sem
 * escolha, vale o do sistema. A escolha mora em public/tema.js, que roda no <head> e põe
 * data-tema="claro|escuro" no <html>: aqui só se lê esse atributo.
 *
 * As cores moram em variáveis CSS (`--c-<token>`, em canais "R G B"), geradas a partir do
 * tailwind.config.js. Quem desenha em canvas não enxerga classe do Tailwind: lê a variável
 * por aqui e redesenha quando o tema muda.
 */
import { useEffect, useState } from 'react'

const CONSULTA = '(prefers-color-scheme: dark)'

/** "R G B" da variável `--c-<nome>` no tema atual, como lista de números. */
export function corDoTema(nome) {
  if (typeof document === 'undefined') return [24, 92, 182]
  const valor = getComputedStyle(document.documentElement).getPropertyValue(`--c-${nome}`).trim()
  const partes = valor.split(/\s+/).map(Number)
  return partes.length === 3 && partes.every((n) => !Number.isNaN(n)) ? partes : [24, 92, 182]
}

export const rgb = ([r, g, b], a = 1) => `rgba(${r}, ${g}, ${b}, ${a})`

const escuroAgora = () => {
  const t = document.documentElement.getAttribute('data-tema')
  if (t) return t === 'escuro'
  return !!window.matchMedia && window.matchMedia(CONSULTA).matches
}

/** true no tema escuro. Atualiza sozinho quando a pessoa ou o sistema troca de tema. */
export function useTemaEscuro() {
  // Começa no claro, como o HTML pré-renderizado, e acerta depois de montar.
  const [escuro, setEscuro] = useState(false)
  useEffect(() => {
    const muda = () => setEscuro(escuroAgora())
    muda()
    const obs = new MutationObserver(muda)
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-tema'] })
    const mq = window.matchMedia ? window.matchMedia(CONSULTA) : null
    mq?.addEventListener?.('change', muda)
    return () => { obs.disconnect(); mq?.removeEventListener?.('change', muda) }
  }, [])
  return escuro
}
