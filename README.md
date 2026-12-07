# Rota São João o Ano Inteiro

Prévia da rota turística em React, TypeScript e Vite.

- Site: https://rotasaojoaooanointeiro.site/
- Wireframe: https://gabriel-souza-developer.github.io/rota-sao-joao-ano-inteiro/estudos/wireframe.html
- Design system: [identidade, componentes e estados](DESIGN-SYSTEM.md).
- Código: https://github.com/gabriel-souza-developer/rota-sao-joao-ano-inteiro
- O código está na branch `main`; a versão estática pré-renderizada está em `gh-pages`.
- Durante ajustes, use `npm run dev`. Para publicar, gere `npm run build` com Chromium disponível e atualize a branch `gh-pages` com o conteúdo de `dist/`. O build já inclui o wireframe em `dist/estudos/`.
- Algumas fotos ainda são ilustrativas. Fontes e informações das imagens em `FOTOS-ORIGEM.md`.
- O site permite indexação; `public/robots.txt` e `public/sitemap.xml` apontam para o domínio próprio. O wireframe permanece com `noindex`.
- O WhatsApp da rota usa o número informado pela organização; pode ser sobrescrito por `VITE_WHATSAPP_ROTA` no build.
