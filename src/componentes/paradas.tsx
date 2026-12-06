// Item Group, Item Media, Item Content e Badge adaptados da ObsidianUI (MIT).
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
  return (
    <ol className="paradas" data-slot="item-group">
      {paradas.map(({ horario, nome, cidade, descricao, ancora, imagem, parceiro }) => (
        <li key={nome} className="parada" data-slot="item" id={ancora}>
          <div className="parada__info" data-slot="item-content">
            <p className="parada__horario">
              <span className="selo selo--horario" data-slot="badge">{horario}</span>
              {cidade && <span>{cidade}</span>}
            </p>
            <h4 data-slot="item-title">{nome}</h4>
            <p className="descricao" data-slot="item-description">{descricao}</p>
            {parceiro && <a className="parada__parceiro" href={`https://www.instagram.com/${parceiro}/`} target="_blank" rel="noopener noreferrer" aria-label={`Instagram de ${nome}: @${parceiro}`}>@{parceiro} ↗</a>}
          </div>
          <figure className="parada__imagem" data-slot="item-media">
            <img src={imagem} alt="" width="960" height="690" loading="lazy" />
            
          </figure>
        </li>
      ))}
    </ol>
  )
}
