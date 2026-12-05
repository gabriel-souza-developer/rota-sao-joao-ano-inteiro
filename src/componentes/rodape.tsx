// Estrutura Footer e FooterLink adaptada do registry da ObsidianUI (MIT).
import { Navegacao } from './navegacao'

const linksRodape = [
  { href: '#roteiro', titulo: 'Paradas e horários' },
  { href: '#inicio', titulo: 'Início da página' },
]

export function Rodape({ logo }: { logo: string }) {
  return (
    <footer className="rodape" data-slot="footer">
      <div className="rodape__miolo">
        <div className="rodape__marca">
          <img src={logo} alt="" width="60" height="60" loading="lazy" />
          <strong>Rota São João<br />o Ano Inteiro</strong>
        </div>
        <div className="rodape__grupos">
          <div>
            <h2>Explore o percurso</h2>
            <Navegacao rotulo="Navegação do rodapé" links={linksRodape} />
          </div>
          <div>
            <h2>Instagram da rota</h2>
            <a className="rodape__perfil" href="https://www.instagram.com/rotasaojoaooanointeiro/">
              <svg aria-hidden="true" focusable="false" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
              </svg>
              <span>@rotasaojoaooanointeiro</span>
            </a>
          </div>
        </div>
      </div>
      <p className="creditos">
        Imagens ilustrativas de <a href="https://unsplash.com/photos/colorful-paper-flags-over-walkway-Z2sPIUCLmKw">Eduardo Amorim</a>{' e '}
        <a href="https://unsplash.com/photos/people-gathered-at-a-vibrant-colorfully-lit-cultural-celebration-pY4BV9olyvE">Karla Vidal</a>, via Unsplash.
      </p>
    </footer>
  )
}
