# Design system da Rota São João o Ano Inteiro

## Identidade e tokens

A identidade parte do cartaz e da marca fornecidos. Fraunces conduz os títulos e Archivo mantém horários, navegação e texto corrido legíveis. As duas fontes são variáveis, em WOFF2 local.

| Token | Valor | Uso |
| --- | --- | --- |
| `--cor-creme` | `#f6edda` | Fundo do roteiro e texto sobre fundos escuros |
| `--cor-vinho` | `#4b1b1b` | Títulos, estrutura de navegação e texto sobre ouro |
| `--cor-cartaz` | `#641f21` | Campo principal do cartaz |
| `--cor-terracota` | `#873718` | Destaque de títulos e trecho ativo |
| `--cor-ouro` | `#e5ad39` | CTA e faixa de cidades |
| `--cor-ouro-claro` | `#ffe0a0` | Estado de ênfase |
| `--cor-petroleo` | `#174950` | Convite ao WhatsApp, horários e ação flutuante |
| `--cor-foco` | `#f5c565` | Anel de foco sobre superfícies escuras |
| `--cor-rodape` | `#3a1817` | Fundo do rodapé |
| `--cor-fio` | `#bda991` | Separadores do roteiro |

Escala de espaço de 8, 16, 24, 40, 64 e 96 px com margens fluidas de no mínimo 20 px. Conteúdo de até 1200 px. Borda de 1 px, raio de 12 px para fotos e raio de pílula para ações. Os componentes usam a mesma paleta e os mesmos estados semânticos.

## Componentes por seção

| Seção | Componente e adaptação |
| --- | --- |
| Cabeçalho | **Navigation Menu** da ObsidianUI. Adaptação dos slots de menu, lista e link para navegação por âncoras. A estrutura nativa mantém a operação por teclado e sem JavaScript. |
| Abertura | **Badge** e **Discover Button** da ObsidianUI. A ação mantém a entrada, o ícone e o preenchimento do original com a paleta junina. A hierarquia de foto, título e ação foi comparada à categoria de landing pages do v0. |
| Roteiro | **Navigation Menu**, **Item Group**, **Item Content**, **Item Media** e **Badge** da ObsidianUI. Os itens usam listado ordenado, horário, nome e foto ilustrativa. O índice tem links para trechos da mesma página. |
| Contato | **Discover Button** da ObsidianUI com ícone do WhatsApp. A camada decorativa **Border Beam**, da Libraries.dev, usa somente a máscara e o gradiente da variante CSS de rotação, com uma passagem breve ao focar ou passar o cursor. |
| Rodapé | **Footer** da ObsidianUI. Adaptação da estrutura de introdução, grupos de links e faixa de créditos. O **Motion Footer**, de Hossain Jahed no 21st.dev, orienta a entrada discreta da seção. O perfil exibido é o Instagram oficial da rota. |
| Atalhos flutuantes | Componente React **Ações flutuantes** do Motor, com fundo vinho, contorno dourado, seta sobre o WhatsApp e o mesmo destino do CTA. |

As adaptações ObsidianUI partem do registro público MIT na revisão `e3c0635`. Border Beam parte do CSS MIT na revisão `a1b5bde`. Os avisos integrais estão em `src/componentes/obsidianui-LICENSE.txt` e `src/componentes/libraries-dev-LICENSE.txt`. Código de v0 e 21st.dev não foi incorporado. O registro das páginas consultadas fica em `DIRECAO-VISUAL.md`.

## Estados e comportamento

- Ações têm rótulo visível, região de toque de pelo menos 44 px, resposta ao hover e foco visível. O índice indica o trecho atual também por peso de texto e posição da marca.
- No desktop, cartaz e convite têm composição em duas colunas e o índice acompanha a leitura. No celular, foto, conteúdo e horários seguem uma coluna e os atalhos quebram por linha.
- As fotos têm proporção definida e legenda de imagem ilustrativa. As imagens das paradas são carregadas sob demanda. Créditos em `FOTOS-ORIGEM.md`.
- Movimento vem da entrada do cartaz, do realce do índice e dos controles. O modo reduzido mantém os estados e desliga entradas, rolagem suave e efeitos decorativos.
- A versão pré-renderizada conserva o roteiro, as âncoras, imagens e links. A seta contextual aparece com JavaScript após 500 px. O rodapé oferece também um link fixo para o início.

A abertura do roteiro usa o ícone Flag Triangle Right da Lucide, girado para compor um pequeno varal de bandeirinhas nas cores da rota. O ornamento fica fora da leitura assistiva. A licença acompanha o arquivo em `public/icones/`.
