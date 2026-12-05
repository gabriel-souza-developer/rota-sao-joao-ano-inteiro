// Slots Navigation Menu, List, Item e Link da ObsidianUI (MIT), com âncoras nativas.
type Link = {
  href: string
  titulo: string
}

type NavegacaoProps = {
  rotulo: string
  links: readonly Link[]
  ativo?: string
  className?: string
}

export function Navegacao({ rotulo, links, ativo, className }: NavegacaoProps) {
  return (
    <nav data-slot="navigation-menu" aria-label={rotulo} className={className}>
      <ul data-slot="navigation-menu-list">
        {links.map(({ href, titulo }) => (
          <li key={href} data-slot="navigation-menu-item">
            <a data-slot="navigation-menu-link" href={href} aria-current={ativo === href ? 'location' : undefined}>
              {titulo}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
