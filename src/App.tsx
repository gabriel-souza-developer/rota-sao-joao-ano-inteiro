import { AcoesFlutuantes } from './componentes/acoes-flutuantes'
import { whatsappRota } from './componentes/contato'
import './app.css'

const paradas = [
  ['09h30 às 09h50', 'Pirâmide do Parque do Povo', 'Campina Grande', 'Começamos pelo Parque do Povo, onde conhecemos um pouco da história do São João de Campina Grande.'],
  ['10h às 12h', 'Tropeiros da Borborema', 'Campina Grande', 'Entre música e movimento, conhecemos os folguedos juninos e experimentamos seus passos em uma oficina.'],
  ['12h30 às 13h30', 'Casa do Severino', '', 'Uma pausa para almoçar e conhecer sabores da cozinha paraibana ao som do forró.'],
  ['13h45 às 15h', 'Hotel Mais 1', '', 'O roteiro inclui uma pausa para check-in e descanso.'],
  ['15h às 18h', 'Comunidade Quilombola do Grilo', 'Riachão do Bacamarte', 'Conhecemos a comunidade, o artesanato em labirinto e expressões da sua cultura.'],
  ['19h às 20h', 'Fábrica Junina Moleka 100 Vergonha', '', 'Descobrimos os bastidores dos espetáculos, dos figurinos e adereços à preparação da quadrilha.'],
  ['20h30 às 21h30', 'Bodega do Seu Regi', '', 'A mesa reúne sabores regionais para uma pausa no percurso.'],
  ['09h às 11h30', 'Centro de Artesanato', 'Pocinhos', 'Conhecemos o trabalho dos artesãos e participamos de uma oficina de acessórios juninos.'],
  ['11h30 às 13h30', 'Casa de Barro', 'Pocinhos', 'Uma parada para experimentar a culinária regional e a música do forró pé de serra.'],
  ['14h30 às 15h30', 'Museu Digital do SESI', 'Campina Grande', 'Uma visita para conhecer a história de Campina Grande por meio de experiências digitais.'],
  ['16h às 18h', 'Expressão Junina', 'Campina Grande', 'O encontro com a quadrilha encerra o percurso com dança e sabores da festa.'],
]

function App() {
  return <><a className="pular" href="#conteudo">Pular para o conteúdo</a><header className="cabecalho"><a className="marca" href="#inicio"><img src={`${import.meta.env.BASE_URL}logo.jpg`} alt="" width="52" height="52"/><span>ROTA SÃO JOÃO<br/><small>O ANO INTEIRO</small></span></a><nav aria-label="Navegação principal"><a href="#roteiro">O roteiro</a><a href="https://www.instagram.com/rotasaojoaooanointeiro/">Instagram ↗</a></nav></header><main id="inicio"><section className="hero" style={{ backgroundImage: `linear-gradient(90deg,rgba(41,18,14,.91),rgba(41,18,14,.55)),url(${import.meta.env.BASE_URL}fotos/bandeirinhas-ilustrativa.jpg)` }}><div className="hero__inner"><p className="eyebrow">PARAÍBA · CULTURA · TRADIÇÃO</p><h1>São João<br/><em>o ano inteiro.</em></h1><p className="chamada">Por trás da festa, uma cultura que vive o ano inteiro.</p><a className="botao" href="#roteiro">Ver paradas e horários <span aria-hidden="true">↓</span></a></div><div className="hero__base"><span>CAMPINA GRANDE &nbsp; · &nbsp; RIACHÃO DO BACAMARTE &nbsp; · &nbsp; POCINHOS</span><span>Imagem ilustrativa</span></div></section><section id="conteudo" className="introducao"><p className="eyebrow">UM CONVITE PARA CONHECER</p><h2>O São João acontece<br/><em>muito além da festa.</em></h2><p>Um roteiro para conhecer os lugares, as pessoas e as tradições que mantêm viva a cultura junina na Paraíba.</p></section><section id="roteiro" className="roteiro"><div className="roteiro__cabeca"><div><p className="eyebrow">O CAMINHO DA CULTURA</p><h2>Um roteiro.<br/><em>Muitas histórias.</em></h2></div><p>Do Parque do Povo ao artesanato de Pocinhos, vamos conhecer os bastidores, os sabores e as pessoas que fazem a festa acontecer.</p></div><ol className="paradas">{paradas.map(([hora,nome,cidade,descricao],i)=><li className="parada" key={nome}><span className="numero">{String(i+1).padStart(2,'0')}</span><div>{cidade && <p className="local">{cidade}</p>}<h3>{nome}</h3><p className="descricao">{descricao}</p></div><span className="hora">{hora}</span></li>)}</ol></section><section id="contato" className="convite">
  <div>
    <h2>Vamos conhecer<br/><em>essa rota?</em></h2>
    <p>Se quiser saber mais sobre as oficinas, os encontros com as quadrilhas ou o percurso entre as cidades, fale com a gente pelo WhatsApp.</p>
    <a className="botao" href={whatsappRota}>
      Conversar pelo WhatsApp <span aria-hidden="true">↗</span>
    </a>
  </div>
  <figure><img src={`${import.meta.env.BASE_URL}fotos/festa-ilustrativa.jpg`} alt="Celebração popular iluminada, imagem ilustrativa" width="1600" height="1067" loading="lazy"/><figcaption>Imagem ilustrativa</figcaption></figure></section></main><footer className="rodape">
  <div className="rodape__marca">
    <img src={`${import.meta.env.BASE_URL}logo.jpg`} alt="" width="60" height="60" loading="lazy"/>
    <strong>Rota São João<br/>o Ano Inteiro</strong>
  </div>
  <nav aria-label="Navegação do rodapé">
    <strong>Explore o percurso</strong>
    <a href="#roteiro">Paradas e horários</a>
    <a href="#inicio">Início da página</a>
  </nav>
  <div className="rodape__social">
    <strong>Instagram da rota</strong>
    <a href="https://www.instagram.com/rotasaojoaooanointeiro/">@rotasaojoaooanointeiro</a>
  </div>
  <p className="creditos">Imagens ilustrativas: <a href="https://unsplash.com/photos/colorful-paper-flags-over-walkway-Z2sPIUCLmKw">Eduardo Amorim</a> e <a href="https://unsplash.com/photos/people-gathered-at-a-vibrant-colorfully-lit-cultural-celebration-pY4BV9olyvE">Karla Vidal</a>, via Unsplash.</p></footer><AcoesFlutuantes /></>
}
export default App
