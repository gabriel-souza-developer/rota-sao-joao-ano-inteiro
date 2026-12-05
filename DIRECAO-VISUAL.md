# Direção visual em pesquisa

## Material e objetivo

A identidade recebida usa tons de creme, terracota, bordô, dourado e azul-petróleo. A página deve convidar a conhecer o roteiro, suas experiências e horários. O PDF descreve uma programação de dois dias; a condição dessas datas está em confirmação.

## Referências consultadas

- Mobbin: https://mobbin.com/explore/mobile/app-categories/travel-transportation, consulta textual. Observação visual pendente.
- Awwwards: https://www.awwwards.com/websites/tourism/, inacessível pela ferramenta web nesta consulta.
- Cosmos: https://www.cosmos.so/aflora.travel, perfil consultado textualmente; observação visual pendente.
- Pinterest: https://www.pinterest.com/search/pins/?q=travel%20website%20design, inacessível pela ferramenta web nesta consulta.
- NameThatUI: https://namethatui.com/, consulta textual; observação visual pendente.
- Visit Brasil: https://www.visitbrasil.com/, consulta textual; navegador apresentou bloqueio Cloudflare.
- Visit Portugal: https://www.visitportugal.com/, consulta textual; observação visual pendente.

Observações visuais feitas em 5 de dezembro de 2026:

1. [Rota Bem Estar](https://rotabemestar.site/), turismo: desktop e celular. A página oferece roteiro, horários e informações práticas. A primeira dobra em duas colunas, a paleta e a linha de percurso não serão replicadas. Fotos inferiores não carregaram integralmente na captura.
2. [Tourisme Sumène Artense](https://tourisme-sumene-artense.com/), turismo, estúdio SPKTR, [indicado no Awwwards](https://www.awwwards.com/sites/tourisme-sumene-artense/) em 31/07/2025: abertura fotográfica em tela cheia com círculo central, em desktop e celular. A transição entre seções não foi observada; o círculo não será reproduzido.
3. [PDA Architecture](https://www.awwwards.com/sites/pda-architecture/), arquitetura, Thomas Monavon, Greg Lallé e StudioPaack: captura identificada na ficha do Awwwards mostra fotografia dentro de uma moldura e faixa de texto sobreposta. Original, transições e comportamento móvel real não foram observados. O princípio transferível é a hierarquia simples sobre fotografia, não a moldura.
4. [Garcy Studio](https://www.awwwards.com/sites/garcy-studio/), design: miniatura identificada na ficha do Awwwards mostra imagens coloridas e composição assimétrica sobre fundo escuro. Não foram observados original, transições ou comportamento móvel real; a lição aproveitada é variar o ritmo da composição sem copiar o arranjo.

As fichas de Awwwards serviram como capturas identificadas. As limitações acima impedem concluir como cada site se comporta em todas as seções.

## Direções iniciais a desenvolver

1. **Guia de viagem e cartaz popular:** composição editorial com cores da marca e uma sequência de paradas legível, apoiada por fotografias reais quando disponíveis.
2. **Caderno de viagem:** papel claro, notas de percurso e fotografia em destaque, com horários tratados como informação prática.
3. **Palco e bastidores:** cores mais intensas e imagens amplas, com contraste entre a festa e as pessoas que a fazem acontecer.

Escolha: guia de viagem e cartaz popular, pois permite apresentar horários com clareza e aproveitar as cores e a frase da marca. O caderno foi descartado por se aproximar da linguagem editorial já explorada em Renata Fontany; palco e bastidores dependeria de mais fotografias reais. Comparação: a abertura fotográfica integral, o percurso sem linha vertical ou separação por dias, e a paleta quente diferem da Rota Bem Estar e da abertura navy, constelação e grade da Canopus. A sequência prioriza roteiro e informações em vez de depoimentos ou FAQ. Imagens reais ainda serão recebidas.

## Revisão da primeira dobra

Inspecionada em 1440 × 900 e 390 × 844. Revisão independente apontou boa hierarquia e ausência de cortes, mas legendas pequenas e contraste variável no celular. Foram aumentadas as legendas e escurecido o fundo da fotografia. A fotografia ilustrativa será substituída quando as imagens reais chegarem. A composição de largura integral e a paleta quente se afastam da abertura e paleta da Rota Bem Estar; o percurso deve também evitar sua linha do tempo e divisão por dias.

## Revisão com componentes do catálogo

O estudo 03 preserva a proposta de cartaz junino e aplica a mesma paleta às ações, ao índice, às paradas e ao rodapé.

- **ObsidianUI.** O Discover Button foi conferido no navegador. O ícone tem área própria e o preenchimento acompanha foco e hover. O código MIT do catálogo também forneceu Navigation Menu, Item, Badge e Footer. Esses slots foram adaptados à navegação por âncoras, às fotos e aos créditos da rota. [Demo do Discover Button](https://temp.obsidianui.dev/docs/discover-button) · [Registry MIT consultado](https://github.com/Atharvsinh-codez/ObsidianUI/tree/e3c063512313b6a1483068c1547b207950f32489/public/r)
- **v0.** A galeria pública mostrou como título, mídia e CTA ganham hierarquia própria nos exemplos de landing page. O exemplo de turismo lista destinos e ações. A página da rota aplica essa hierarquia à abertura e ao convite. A prévia interativa do exemplo de turismo não terminou de carregar na consulta. [Galeria Landing Pages](https://v0.app/templates/landing-pages) · [Travel Agency Landing Page](https://v0.app/templates/FbPA13NjkK8)
- **21st.dev.** O exemplo Motion Footer concentra o convite antes dos grupos de navegação. A referência orientou a entrada breve do rodapé por rolagem, implementada em CSS local com movimento reduzido. [Motion Footer](https://21st.dev/@jahed/components/motion-footer)
- **Libraries.dev.** O Border Beam foi conferido no playground. A variante de borda CSS forneceu a máscara e o gradiente adaptados ao CTA de WhatsApp. O realce percorre a borda uma vez por interação e está ausente no modo reduzido. [Demonstração](https://libraries.dev/beam) · [CSS MIT consultado](https://github.com/Jakubantalik/Libraries.dev/blob/a1b5bde2fb00fcecc4143f0f1d516f3bb5e5759a/packages/border-beam/src/styles.ts#L1880-L1915)
