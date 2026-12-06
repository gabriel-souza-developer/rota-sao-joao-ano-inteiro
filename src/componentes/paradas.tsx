// Item Group, Item Media, Item Content e Badge adaptados da ObsidianUI (MIT).
import { useEffect, useRef } from 'react'

type Parada = {
  horario: string
  nome: string
  cidade: string
  descricao: string
  ancora?: string
  imagem: string
  parceiro?: string
}

export function Paradas({ paradas }: { paradas: readonly Parada[] }) {
  const lista = useRef<HTMLOListElement>(null)

  useEffect(() => {
    let quadro = 0
    const atualizar = () => {
      quadro = 0
      const elemento = lista.current
      if (!elemento) return
      const limites = elemento.getBoundingClientRect()
      const progresso = limites.height ? Math.max(0, Math.min(1, (window.innerHeight * 0.65 - limites.top) / limites.height)) : 0
      elemento.style.setProperty('--progresso-rota', `${progresso * 100}%`)
      elemento.querySelectorAll<HTMLElement>('.parada').forEach(parada => {
        parada.classList.toggle('parada--alcancada', limites.height > 0 && parada.offsetTop + 32 <= limites.height * progresso)
      })
    }
    const solicitarAtualizacao = () => {
      if (!quadro) quadro = window.requestAnimationFrame(atualizar)
    }
    const observador = new ResizeObserver(solicitarAtualizacao)
    if (lista.current) observador.observe(lista.current)
    window.addEventListener('scroll', solicitarAtualizacao, { passive: true })
    window.addEventListener('resize', solicitarAtualizacao)
    solicitarAtualizacao()
    return () => {
      observador.disconnect()
      window.removeEventListener('scroll', solicitarAtualizacao)
      window.removeEventListener('resize', solicitarAtualizacao)
      if (quadro) window.cancelAnimationFrame(quadro)
    }
  }, [])

  return (
    <ol className="paradas" data-slot="item-group" ref={lista}>
      {paradas.map(({ horario, nome, cidade, descricao, ancora, imagem, parceiro }) => (
        <li key={nome} className="parada" data-slot="item" id={ancora}>
          <div className="parada__info" data-slot="item-content">
            <p className="parada__horario">
              <span className="selo selo--horario" data-slot="badge">{horario}</span>
              {cidade && <span>{cidade}</span>}
            </p>
            <h4 data-slot="item-title">{nome}</h4>
            <p className="descricao" data-slot="item-description">{descricao}</p>
            {parceiro && <a className="parada__parceiro" href={`https://www.instagram.com/${parceiro}/`} target="_blank" rel="noopener noreferrer" aria-label={`Instagram de ${nome}: @${parceiro}`}>@{parceiro}</a>}
          </div>
          <figure className="parada__imagem" data-slot="item-media">
            <img src={imagem} alt="" width="960" height="690" loading="lazy" />
            
          </figure>
        </li>
      ))}
    </ol>
  )
}
