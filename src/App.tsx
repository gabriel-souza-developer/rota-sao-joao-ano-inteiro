import { useEffect, useRef } from 'react'
import { AcoesFlutuantes, IconeWhatsApp } from './componentes/acoes-flutuantes'
import { whatsappRota } from './componentes/contato'
import { DiscoverButton } from './componentes/discover-button'
import { Navegacao } from './componentes/navegacao'
import { Paradas } from './componentes/paradas'
import { Rodape } from './componentes/rodape'
import './componentes/border-beam.css'
import './app.css'

const programacao = [
  ['09h30 às 09h50', 'Pirâmide do Parque do Povo', 'Campina Grande', 'No Parque do Povo, conhecemos um pouco da história do São João de Campina Grande.'],
  ['10h às 12h', 'Tropeiros da Borborema', 'Campina Grande', 'Conhecemos os folguedos juninos e experimentamos seus passos em uma oficina.'],
  ['12h30 às 13h30', 'Casa do Severino', '', 'Uma pausa para almoçar e conhecer sabores da cozinha paraibana ao som do forró.'],
  ['13h45 às 15h', 'Hotel Mais 1', '', 'O roteiro inclui uma pausa para check-in e descanso.'],
  ['15h às 18h', 'Comunidade Quilombola do Grilo', 'Riachão do Bacamarte', 'Conhecemos a comunidade, o artesanato em labirinto e outras expressões de sua cultura.'],
  ['19h às 20h', 'Fábrica Junina Moleka 100 Vergonha', '', 'Conhecemos os bastidores dos espetáculos, dos figurinos e adereços à preparação da quadrilha.'],
  ['20h30 às 21h30', 'Bodega do Seu Regi', '', 'Uma pausa no percurso para conhecer sabores regionais.'],
  ['09h às 11h30', 'Centro de Artesanato', 'Pocinhos', 'Conhecemos o trabalho dos artesãos e participamos de uma oficina de acessórios juninos.'],
  ['11h30 às 13h30', 'Casa de Barro', 'Pocinhos', 'Uma parada para saborear a culinária regional e ouvir forró pé de serra.'],
  ['14h30 às 15h30', 'Museu Digital do SESI', 'Campina Grande', 'Uma visita para conhecer a história de Campina Grande por meio de experiências digitais.'],
  ['16h às 18h', 'Expressão Junina', 'Campina Grande', 'O percurso termina com um encontro com a quadrilha, entre dança e sabores da festa.'],
]

const trechos = [
  { inicio: 0, id: 'partida', titulo: 'Partida em Campina Grande' },
  { inicio: 4, id: 'grilo', titulo: 'Passagem pelo Grilo' },
  { inicio: 7, id: 'pocinhos', titulo: 'Pocinhos e retorno' },
]

const logo = `${import.meta.env.BASE_URL}logo.jpg`
const fotos = `${import.meta.env.BASE_URL}fotos/`
const imagensParadas: Record<number, string> = {
  0: 'parada-01-piramide-parque-do-povo.webp',
  1: 'parada-02-tropeiros-da-borborema.jpg',
  2: 'parada-03-casa-do-severino.jpg',
  3: 'parada-04-hotel-mais-1.jpg',
  4: 'parada-05-comunidade-quilombola-do-grilo.jpg',
  6: 'parada-07-bodega-do-seu-regi.jpg',
  7: 'parada-08-centro-de-artesanato.jpg',
  8: 'parada-09-casa-de-barro.jpg',
  9: 'parada-10-museu-digital-do-sesi.jpg',
}
const parceiros: Record<number, string> = {
  2: 'casadoseverinopb',
  3: 'hotelmais1',
  5: 'fabricajunina',
  6: 'budegadoseuregi',
  8: 'casadebarropocinhos',
  9: 'sesimuseudigital',
}
const paradas = programacao.map(([horario, nome, cidade, descricao], indice) => ({
  horario,
  nome,
  cidade,
  descricao,
  ancora: trechos.find(trecho => trecho.inicio === indice)?.id,
  imagem: `${fotos}${imagensParadas[indice] ?? `parada-${String(indice + 1).padStart(2, '0')}.jpg`}`,
  parceiro: import.meta.env.VITE_EXIBIR_PARCEIROS === 'true' ? parceiros[indice] : undefined,
}))
const linksPrincipais = [
  { href: '#inicio', titulo: 'Início' },
  { href: '#roteiro', titulo: 'Roteiro' },
  { href: '#dia-1', titulo: 'Dia 1' },
  { href: '#dia-2', titulo: 'Dia 2' },
  { href: '#mapa', titulo: 'Mapa' },
  { href: '#contato', titulo: 'Contato' },
]

function App() {
  const menu = useRef<HTMLDetailsElement>(null)

  useEffect(() => {
    const fecharFora = (evento: PointerEvent) => {
      if (menu.current?.open && !menu.current.contains(evento.target as Node)) menu.current.open = false
    }
    const ajustarMenu = () => {
      if (window.innerWidth > 760 && menu.current?.open) menu.current.open = false
    }
    const fecharComEscape = (evento: KeyboardEvent) => {
      if (evento.key === 'Escape' && menu.current?.open) {
        menu.current.open = false
        menu.current.querySelector('summary')?.focus()
      }
    }
    document.addEventListener('pointerdown', fecharFora)
    document.addEventListener('keydown', fecharComEscape)
    window.addEventListener('resize', ajustarMenu)
    return () => {
      document.removeEventListener('pointerdown', fecharFora)
      document.removeEventListener('keydown', fecharComEscape)
      window.removeEventListener('resize', ajustarMenu)
    }
  }, [])

  useEffect(() => () => { document.body.style.overflow = '' }, [])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return
    const observador = new IntersectionObserver(entradas => {
      entradas.forEach(entrada => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add('entrada-visivel')
          observador.unobserve(entrada.target)
        }
      })
    }, { threshold: 0.15 })
    document.querySelectorAll('.parada__info, .mapa-rota h2, .mapa-rota > p, .convite__texto').forEach(elemento => observador.observe(elemento))
    return () => observador.disconnect()
  }, [])

  return (
    <>
      <a className="pular" href="#conteudo">Pular para o conteúdo</a>
      <header id="inicio" className="cabecalho" onClick={evento => {
        const link = (evento.target as Element).closest<HTMLAnchorElement>('a[href="#dia-1"], a[href="#dia-2"]')
        if (link) document.querySelector<HTMLInputElement>(`input[name="dia"][value="${link.hash === '#dia-1' ? '1' : '2'}"]`)?.click()
      }}>
        <div className="cabecalho__miolo">
          <a className="marca" href="#inicio">
            <img src={logo} alt="" width="52" height="52" />
            <span>Rota São João<br /><small>O Ano Inteiro</small></span>
          </a>
          <Navegacao rotulo="Navegação principal" links={linksPrincipais} className="navegacao-principal" />
          <details className="menu-celular" ref={menu} onToggle={evento => {
            document.body.style.overflow = evento.currentTarget.open ? 'hidden' : ''
          }} onKeyDown={evento => {
            if (evento.key === 'Tab' && menu.current?.open) {
              const itens = Array.from(menu.current.querySelectorAll<HTMLElement>('summary, a[href]'))
              const primeiro = itens[0]
              const ultimo = itens[itens.length - 1]
              if (evento.shiftKey && document.activeElement === primeiro) { evento.preventDefault(); ultimo.focus() }
              else if (!evento.shiftKey && document.activeElement === ultimo) { evento.preventDefault(); primeiro.focus() }
            }
          }}>
            <summary aria-label="Abrir ou fechar menu"><span className="menu-celular__abrir">☰ Menu</span><span className="menu-celular__fechar" aria-hidden="true">×</span></summary>
            <div className="menu-celular__painel" onClick={evento => {
              if ((evento.target as Element).closest('a') && menu.current) menu.current.open = false
            }}>
              <div className="menu-celular__marca"><img src={logo} alt="" width="52" height="52" /><strong>Rota São João<br />O Ano Inteiro</strong></div>
              <nav aria-label="Menu principal">
                <a href="#inicio">Início</a>
                <div className="menu-celular__grupo">
                  <a href="#roteiro">Roteiro</a>
                  <div className="menu-celular__dias"><a href="#dia-1">Dia 1</a><a href="#dia-2">Dia 2</a></div>
                </div>
                <a href="#mapa">Mapa</a>
                <a href="#contato">Contato</a>
                {whatsappRota && <a className="menu-celular__whatsapp" href={whatsappRota}>Conversar pelo WhatsApp</a>}
              </nav>
            </div>
          </details>
        </div>
      </header>

      <main id="conteudo" tabIndex={-1}>
        <section className="cartaz" aria-labelledby="titulo-rota">
          <div className="cartaz__miolo">
            <div className="cartaz__texto">
              <p className="selo selo--cartaz" data-slot="badge">Roteiro cultural na Paraíba</p>
              <h1 id="titulo-rota">São João<br /><em>o ano inteiro.</em></h1>
              <p className="cartaz__frase">Por trás da festa, uma cultura que vive o ano inteiro.</p>
              <DiscoverButton
                href="#roteiro"
                label="Conhecer o roteiro"
                icon={
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 5v14m-6-6 6 6 6-6" />
                  </svg>
                }
              />
            </div>

            <figure className="cartaz__foto">
              <img src={`${fotos}campina-grande-a-noite.jpg`} width="735" height="716" alt="Vista aérea noturna do São João em Campina Grande, com a multidão sob as bandeirinhas iluminadas" fetchPriority="high" />
              
            </figure>
          </div>

          <a className="faixa-percurso" href="#mapa" aria-label="Ver no mapa o percurso de Campina Grande a Pocinhos, passando por Riachão do Bacamarte">
            <ol className="cartaz__cidades">
              <li>Campina Grande</li>
              <li>Riachão do Bacamarte</li>
              <li>Pocinhos</li>
            </ol>
          </a>
        </section>

        <section id="roteiro" className="guia" aria-labelledby="titulo-roteiro">
          <div className="guia__miolo">
            <div className="guia__abertura">
              <div className="bandeirolas" aria-hidden="true">{[0, 1, 2, 3, 4].map(i => <i key={i} />)}</div>
              <h2 id="titulo-roteiro">Por dentro<br /><em>do roteiro.</em></h2>
              <p>A Rota São João o Ano Inteiro convida você a conhecer as pessoas, os lugares e os saberes que mantêm viva a cultura junina para além dos dias de festa.</p>
              <p>Em dois dias, o roteiro reúne música, dança, artesanato e culinária em Campina Grande, Riachão do Bacamarte e Pocinhos.</p>
              <fieldset className="dias"><legend>Período do roteiro</legend>
                {['Roteiro completo', 'Dia 1', 'Dia 2'].map((nome, i) => (
                  <label key={nome}><input type="radio" name="dia" value={i} defaultChecked={i === 0} /> {nome}</label>
                ))}
              </fieldset>
            </div>
            <div className="programacao">
              <section id="dia-1" className="dia-um"><h3>Dia 1 <small>7 paradas</small></h3><Paradas paradas={paradas.slice(0, 7)} /></section>
              <section id="dia-2" className="dia-dois"><h3>Dia 2 <small>4 paradas</small></h3><Paradas paradas={paradas.slice(7)} /></section>
              <a className="link-etapa" href="#mapa">Ver percurso no mapa <span aria-hidden="true">↓</span></a>
            </div>
          </div>
        </section>

        <section id="mapa" className="mapa-rota" aria-labelledby="titulo-mapa">
          <h2 id="titulo-mapa">A rota no mapa</h2>
          <p>O percurso rodoviário liga as paradas na ordem do roteiro. Algumas localizações são aproximadas; confirme os endereços antes da viagem.</p>
          <iframe loading="lazy" title="Mapa interativo da Rota São João" src={`${import.meta.env.BASE_URL}mapa/index.html?v=7`} />
          <nav className="mapa-acoes" aria-label="Depois do mapa">
            <a className="link-etapa" href="#roteiro">Rever dias e horários</a>
            <a className="link-etapa" href="#contato">Como participar <span aria-hidden="true">↓</span></a>
          </nav>
        </section>
        <section id="contato" className="convite" aria-labelledby="titulo-contato">
          <div className="convite__miolo">
            <div className="convite__texto">
              <h2 id="titulo-contato">Vamos conhecer<br /><em>essa rota?</em></h2>
              <p>Se quiser saber mais sobre as oficinas, os encontros com as quadrilhas ou o percurso entre as cidades, fale com a gente.</p>
              {whatsappRota ? (
                <span data-beam="">
                  <DiscoverButton href={whatsappRota} label="Conversar pelo WhatsApp" icon={<IconeWhatsApp />} />
                </span>
              ) : <a className="botao" href="https://www.instagram.com/rotasaojoaooanointeiro/">Conversar pelo Instagram ↗</a>}
            </div>
            <figure className="convite__foto">
              <img src={`${fotos}rota-sao-joao-encerramento.jpg`} alt="Rota São João o Ano Inteiro" width="1600" height="1067" loading="lazy" />
              
            </figure>
          </div>
        </section>
      </main>

      <Rodape logo={logo} />
      <AcoesFlutuantes />
    </>
  )
}

export default App
