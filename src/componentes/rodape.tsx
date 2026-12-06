// Estrutura Footer e FooterLink adaptada do registry da ObsidianUI (MIT).
import { Navegacao } from './navegacao'

const linksRodape = [
  { href: '#roteiro', titulo: 'Paradas e horários' },
  { href: '#mapa', titulo: 'Mapa da rota' },
  { href: '#contato', titulo: 'Como participar' },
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
      <div className="creditos">
        <span>Cultura, encontros e tradições da Paraíba.</span>
        <a className="creditos__desenvolvedor" href="https://github.com/gabriel-souza-developer" target="_blank" rel="noopener noreferrer" aria-label="Desenvolvido por Gabriel Souza: perfil no GitHub">
          <svg aria-hidden="true" focusable="false" width="19" height="19" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.14.68-3.8-1.33-3.8-1.33-.51-1.3-1.25-1.64-1.25-1.64-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1 1.72 2.63 1.22 3.27.94.1-.73.39-1.22.7-1.5-2.51-.29-5.15-1.26-5.15-5.57 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.1 1.15a10.8 10.8 0 0 1 5.65 0c2.15-1.46 3.09-1.15 3.09-1.15.62 1.55.23 2.7.12 2.98.72.79 1.16 1.79 1.16 3.02 0 4.32-2.64 5.28-5.16 5.56.4.35.76 1.03.76 2.08v3.09c0 .3.2.65.77.54A11.25 11.25 0 0 0 12 .75Z" />
          </svg>
          <span>Desenvolvido por Gabriel Souza</span>
        </a>
      </div>
    </footer>
  )
}
