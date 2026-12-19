import Page from '../components/Page'
import Reveal from '../components/Reveal'
import TituloRevelado from '../components/TituloRevelado'
import Seo from '../components/Seo'
import FaixaConvite from '../components/FaixaConvite'
import { ArrowRightIcon } from '../components/Icons'
import { waLink, WA_MESSAGES } from '../lib/site'

// Caso da Elis Doces e Salgados (19/12/2026, pedido da Isis): primeiro projeto completo do estúdio para uma marca,
// do site ao jogo. Só fatos conferidos no código entregue (clientes/confeitaria-da-tia no repo iba-estudio).
// Sem número de venda: os resultados entram aqui quando existirem e forem medidos.
const SITE_ELIS = 'https://elis-doces.vercel.app/'
const JOGO_ELIS = 'https://elis-doces.vercel.app/jogo/' // o jogo no site da própria Elis (cópia em /demos/memoria-da-elis/)

const entregas = [
  {
    nome: 'Loja que termina no WhatsApp',
    texto: 'Cardápio de doces, bolos e salgados congelados, com combos de festa. A pessoa monta o pedido no site e ele chega pronto no WhatsApp da Elis, que só confirma a data.'
  },
  {
    nome: 'Preço que não come o lucro',
    texto: 'Uma central só da Elis guarda o custo de cada receita. O desconto dos combos é calculado ali e baixa sozinho quando tiraria o lucro dela. Mudou o preço na central, muda no site.'
  },
  {
    nome: 'Achável no Google e nas IAs',
    texto: 'Cada produto tem página própria, com dados estruturados de loja, produto e perguntas frequentes. O site abre leve no celular, que é onde a cliente da confeitaria está.'
  },
  {
    nome: 'Um jogo com os doces dela',
    texto: 'A Memória da Elis: brigadeiro, coxinha, pudim e os outros produtos viram cartas, com as cores e a logo da marca. Fica no próprio site dela, e no fim um botão leva para o cardápio.'
  }
]

export default function CasoElis() {
  return (
    <Page>
      <Seo />

      <section className="bg-gradient-to-b from-blue-soft to-surface pt-[140px] pb-16 lg:pb-20">
        <div className="container-site grid lg:grid-cols-[0.35fr_1fr] gap-x-10">
          <Reveal className="lg:pt-3">
            <p className="eyebrow">Caso</p>
          </Reveal>
          <div className="max-w-[760px]">
            <TituloRevelado as="h1" className="text-[clamp(2rem,4.5vw,3.2rem)] mb-5">Elis Doces e Salgados: a confeitaria inteira, do cardápio ao jogo</TituloRevelado>
            <Reveal delay={0.16}>
              <p className="lede text-[1.15rem] max-w-[62ch]">
                A Elis faz doces e salgados sob encomenda na Zona Sul de Porto Alegre e vende pelo WhatsApp. A IBA montou a loja online que leva o pedido pronto até ela, a conta do lucro de cada combo e um jogo da memória com os produtos dela.
              </p>
            </Reveal>
            <Reveal delay={0.24}>
              <div className="flex flex-wrap gap-3 mt-8">
                <a className="btn btn-primary" href={JOGO_ELIS} target="_blank" rel="noopener noreferrer">
                  Jogar a Memória da Elis
                </a>
                <a className="btn btn-secondary" href={SITE_ELIS} target="_blank" rel="noopener noreferrer">
                  Ver o site no ar
                  <ArrowRightIcon size={16} />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="secao pt-6 lg:pt-8" aria-label="Imagens do site e do jogo">
        <div className="container-site grid grid-cols-2 lg:grid-cols-[1fr_0.36fr_0.36fr] gap-4 lg:gap-6 items-start">
          <Reveal className="col-span-2 lg:col-span-1">
            <figure>
              <img src="/img/casos/elis-site-computador.webp" alt="Página inicial do site da Elis Doces e Salgados no computador, com o bolo de morango com nata e os botões Montar minha festa e Ver o cardápio" width="1200" height="750" loading="lazy" decoding="async" className="w-full h-auto rounded-2xl border border-gray-200 shadow" />
              <figcaption className="text-gray-500 text-[0.9rem] mt-3">O site no computador.</figcaption>
            </figure>
          </Reveal>
          <Reveal delay={0.08}>
            <figure>
              <img src="/img/casos/elis-site-celular.webp" alt="O mesmo site no celular, com o título Doce feito à mão, um por um, na cozinha da Elis" width="390" height="700" loading="lazy" decoding="async" className="w-full h-auto rounded-2xl border border-gray-200 shadow" />
              <figcaption className="text-gray-500 text-[0.9rem] mt-3">No celular.</figcaption>
            </figure>
          </Reveal>
          <Reveal delay={0.16}>
            <figure>
              <img src="/img/casos/elis-jogo-memoria.webp" alt="Jogo Memória da Elis no celular: dezesseis cartas com desenhos de brigadeiro, coxinha, pudim, bolo e morango, e o placar nas cores da marca" width="390" height="720" loading="lazy" decoding="async" className="w-full h-auto rounded-2xl border border-gray-200 shadow" />
              <figcaption className="text-gray-500 text-[0.9rem] mt-3">A Memória da Elis.</figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      <section className="secao border-t border-gray-200" aria-labelledby="entregas-titulo">
        <div className="container-site grid lg:grid-cols-[0.35fr_1fr] gap-10">
          <Reveal className="lg:sticky lg:top-28 self-start">
            <p className="eyebrow">O que foi feito</p>
          </Reveal>
          <div>
            <Reveal>
              <h2 id="entregas-titulo" className="text-[clamp(1.7rem,3vw,2.3rem)] mb-4">Quatro peças, uma marca só</h2>
            </Reveal>
            {entregas.map((e) => (
              <Reveal key={e.nome}>
                <div className="grid sm:grid-cols-[0.4fr_0.6fr] gap-4 py-7 border-t border-gray-200">
                  <h3 className="text-[1.3rem]">{e.nome}</h3>
                  <p className="text-gray-600 text-[1.02rem]">{e.texto}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="secao bg-gray-100 border-t border-gray-200" aria-labelledby="agora-titulo">
        <div className="container-site grid lg:grid-cols-[0.35fr_1fr] gap-10">
          <Reveal className="lg:sticky lg:top-28 self-start">
            <p className="eyebrow">O que vem agora</p>
          </Reveal>
          <Reveal>
            <div className="max-w-[62ch]">
              <h2 id="agora-titulo" className="text-[clamp(1.5rem,2.6vw,2rem)] mb-4">Conteúdo no Instagram e a conta dos pedidos</h2>
              <p className="text-gray-600 text-[1.05rem] leading-relaxed">
                O próximo passo é o Instagram da Elis, com o jogo e os combos de festa. A partir daí a gente conta quantos pedidos chegam pelo site e pelo jogo, e o número aparece aqui. Até lá, esta página mostra só o que está entregue e no ar.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <FaixaConvite
        titulo="Quer um jogo com os produtos da sua marca"
        texto="Mande a ideia no WhatsApp. A gente responde em até 1 dia útil com o pacote, o prazo e o preço por escrito."
        cta="Contar a minha ideia"
        href={waLink(WA_MESSAGES.orcamento)}
        simbolo
      />
    </Page>
  )
}
