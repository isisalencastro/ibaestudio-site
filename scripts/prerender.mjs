/**
 * Pré-renderiza o HTML de cada rota depois do `vite build`.
 *
 * Por que existe: o site é uma SPA, então o Vite gera um index.html só. Sem este passo, o
 * HTML publicado de /servicos tinha o mesmo título da home e o robô do WhatsApp/LinkedIn
 * (que não executa JavaScript) lia o título errado ao compartilhar o link.
 *
 * O que faz: para cada rota do mapa em src/lib/seo.js, grava dist/<rota>/index.html com
 * título, descrição, canonical e Open Graph daquela rota E, desde a v7 (03/10/2026), com o
 * conteúdo inteiro da página: o React renderiza a rota no Node (dist-ssr/entry-server.js,
 * gerado pelo `vite build --ssr`) e o HTML entra no <div id="root">. Antes disso o corpo do
 * HTML publicado tinha 1 caractere de texto (medido em /servicos): robô sem JavaScript não
 * lia nada.
 *
 * Se algum marcador não for encontrado, o script falha em vez de publicar em silêncio.
 */
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { ORIGIN, IMAGEM_OG, NOME_SITE, ROTAS, arquivoDaRota } from '../src/lib/seo.js'

const DIST = path.resolve('dist')
const BASE = path.join(DIST, 'index.html')

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const limpa = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

function trocaMeta(html, chave, nome, valor) {
  const re = new RegExp(`<meta\\s+${chave}="${limpa(nome)}"[^>]*>`)
  const achado = html.match(re)
  if (!achado) return { html, faltou: nome }
  const novo = achado[0].replace(/content="[^"]*"/, `content="${esc(valor)}"`)
  return { html: html.replace(achado[0], novo), faltou: null }
}

function comMeta(html, rota) {
  const { titulo, descricao } = ROTAS[rota]
  const url = ORIGIN + (rota === '/' ? '/' : rota)
  const faltando = []
  let out = html

  if (!/<title>[\s\S]*?<\/title>/.test(out)) faltando.push('title')
  out = out.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(titulo)}</title>`)

  const canon = out.match(/<link\s+rel="canonical"\s+href="[^"]*"[^>]*>/)
  if (!canon) faltando.push('canonical')
  else out = out.replace(canon[0], canon[0].replace(/href="[^"]*"/, `href="${url}"`))

  const metas = [
    ['name', 'description', descricao],
    ['name', 'robots', 'index, follow'],
    ['property', 'og:type', 'website'],
    ['property', 'og:site_name', NOME_SITE],
    ['property', 'og:locale', 'pt_BR'],
    ['property', 'og:url', url],
    ['property', 'og:title', titulo],
    ['property', 'og:description', descricao],
    ['property', 'og:image', IMAGEM_OG],
    ['property', 'og:image:alt', `IBA Estúdio: ${titulo.split('|')[0].trim()}`],
    ['name', 'twitter:card', 'summary_large_image'],
    ['name', 'twitter:title', titulo],
    ['name', 'twitter:description', descricao],
    ['name', 'twitter:image', IMAGEM_OG]
  ]

  for (const [chave, nome, valor] of metas) {
    const r = trocaMeta(out, chave, nome, valor)
    out = r.html
    if (r.faltou) faltando.push(r.faltou)
  }

  return { html: out, faltando }
}

if (!fs.existsSync(BASE)) {
  console.error(`[prerender] nao encontrei ${BASE}. Rode o vite build antes.`)
  process.exit(1)
}

const base = fs.readFileSync(BASE, 'utf8')
const problemas = []

const SSR = path.resolve('dist-ssr/entry-server.js')
if (!fs.existsSync(SSR)) {
  console.error(`[prerender] nao encontrei ${SSR}. Rode o vite build --ssr antes.`)
  process.exit(1)
}
const { render } = await import(pathToFileURL(SSR).href)
const RAIZ_VAZIA = '<div id="root"></div>'
if (!base.includes(RAIZ_VAZIA)) {
  console.error('[prerender] o index.html nao tem <div id="root"></div> para receber o conteudo')
  process.exit(1)
}

// Texto visível do HTML, sem script nem estilo: é o que um robô sem JavaScript lê.
const textoVisivel = (html) =>
  html
    .replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

for (const rota of Object.keys(ROTAS)) {
  const comCabecalho = comMeta(base, rota)
  const faltando = comCabecalho.faltando
  let conteudo = ''
  try {
    conteudo = render(rota)
  } catch (erro) {
    problemas.push(`${rota}: o React nao renderizou no build (${erro.message})`)
  }
  const html = comCabecalho.html.replace(RAIZ_VAZIA, `<div id="root">${conteudo}</div>`)
  const destino = path.join(DIST, arquivoDaRota(rota))
  fs.mkdirSync(path.dirname(destino), { recursive: true })
  fs.writeFileSync(destino, html, 'utf8')

  // Sensor: o arquivo gravado tem que conter o título daquela rota. Sem isso, o passo
  // passaria batido mesmo com o regex errado.
  const gravado = fs.readFileSync(destino, 'utf8')
  const tituloOk = gravado.includes(`<title>${ROTAS[rota].titulo.replace(/&/g, '&amp;')}</title>`)
  if (!tituloOk) problemas.push(`${rota}: titulo nao ficou no arquivo`)
  // Sensor do conteúdo: o corpo precisa ter um <h1> e texto de verdade.
  const corpo = gravado.split('<body')[1] || ''
  const letras = textoVisivel(corpo).length
  if (!/<h1[\s>]/.test(corpo)) problemas.push(`${rota}: sem <h1> no HTML publicado`)
  if (letras < 400) problemas.push(`${rota}: so ${letras} caracteres de texto no HTML publicado`)
  if (faltando.length) problemas.push(`${rota}: marcador ausente -> ${faltando.join(', ')}`)
  console.log(`[prerender] ${rota.padEnd(28)} -> dist/${arquivoDaRota(rota)}  (${letras} caracteres de texto)`)
}

// O 404 é estático (public/404.html) e não passa por aqui, mas o Vercel só usa o arquivo
// para endereço inexistente se ele existir na raiz da saída.
if (!fs.existsSync(path.join(DIST, '404.html'))) {
  problemas.push('404.html nao chegou na raiz do dist')
}

if (problemas.length) {
  console.error('[prerender] FALHOU:\n  ' + problemas.join('\n  '))
  process.exit(1)
}

// Sitemap gerado do mesmo mapa de rotas (v7): página nova entra sozinha, e não existe mais
// um sitemap.xml escrito à mão que esquece rota. Data de hoje no fuso da IBA (-03).
const hoje = new Date(Date.now() - 3 * 3600 * 1000).toISOString().slice(0, 10)
const prioridade = (r) => (r === '/' ? '1.0' : r.startsWith('/servicos') ? '0.9' : r === '/politicas' ? '0.3' : '0.7')
// /demos é estática (public/demos), fora das rotas do React: entra aqui à mão.
const urls = [...Object.keys(ROTAS), '/demos/'] // com barra, igual ao canonical da página
  .map((r) => `  <url>\n    <loc>${ORIGIN}${r === '/' ? '/' : r}</loc>\n    <lastmod>${hoje}</lastmod>\n    <priority>${prioridade(r)}</priority>\n  </url>`)
  .join('\n')
fs.writeFileSync(
  path.join(DIST, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
  'utf8'
)

// Sensor: toda rota (menos a raiz) precisa de rewrite no vercel.json, senão o Vercel não acha
// o index.html dela e devolve o 404 em produção, mesmo com o arquivo gerado aqui.
const vercel = JSON.parse(fs.readFileSync(path.resolve('vercel.json'), 'utf8'))
const comRewrite = new Set((vercel.rewrites || []).map((r) => r.source))
for (const r of Object.keys(ROTAS)) {
  if (r !== '/' && !comRewrite.has(r)) problemas.push(`${r}: sem rewrite no vercel.json`)
}
if (problemas.length) {
  console.error('[prerender] FALHOU:\n  ' + problemas.join('\n  '))
  process.exit(1)
}

console.log(`[prerender] ${Object.keys(ROTAS).length} rotas com meta proprio, conteudo no HTML, sitemap gerado e 404.html no lugar.`)
