# M.A. Axis (site)

Site de entrada da M.A. Axis (https://www.ma-axis.com.br): apresenta o Dita, o MostraAi, o Rasttro e o Profyla, com os apps do Google Play, capturas reais de tela, planos e contato.

## Comandos
- `npm run dev`: desenvolvimento (http://localhost:5173)
- `npm run build`: `tsc`, build do Vite e **pré-renderização das rotas** (`scripts/prerender.mjs`)
- `npm run preview`: serve o `dist/`
- `npm run lint`
- `npm test`: verificações sem dependências (`scripts/verificar.test.mjs`): rotas x `meta.json` x sitemap x `App.tsx`, eventos do analytics, plano gratuito x Suporte Axis, textos legais finais (sem marcadores, com CNPJ e endereço), vocabulário proibido e, se o `dist/` existir, o HTML pré-renderizado. Rode depois do `npm run build`
- `npm run images`: refaz `public/img` a partir de `../manuais/prints`, `../divulgacao` e dos ícones dos apps (precisa de Python com Pillow/WebP; só quando as capturas mudarem)

## Como o conteúdo está organizado
- Cada sistema tem **a sua página, com o texto escrito à mão**: `src/pages/Dita.tsx`, `MostraAi.tsx`, `Rasttro.tsx`, `Profyla.tsx`. Não há template de dados: mudou o sistema, edite a página dele.
- Dados que se repetem (CNPJ, e-mail, Instagram, links do Google Play e dos sistemas, portal da conta em `SITE.account`): `src/site.ts`.
- Plano gratuito x Suporte Axis, em linguagem simples: `src/plans.ts` (números provisórios, decisão do dono; os preços do Suporte Axis, provisórios, são a partir de R$ 29,90 (Essencial) e R$ 59,90 (Assistido) por mês). Alimenta a Home e as páginas dos quatro sistemas; o Rasttro entrou nos mesmos planos em 29/12/2026 (clube gratuito até 20 integrantes, sem período de teste).
- Textos legais da conta (versão 2026-12-10, em vigor): `src/legal/*.md`, páginas `/termos`, `/privacidade`, `/termos-organizacao` e `/excluir-conta`. Texto novo = versão nova no topo do arquivo e linha nova em `legal_documents` no Core (novo aceite).
- Links para o portal usam `AccountLink` (`data-evento` = `criar_conta` ou `entrar`, lido por `src/analytics.ts`).
- Título, descrição e imagem de compartilhamento de cada rota: `src/meta.json` (usado pelo componente `Seo` e pelo pré-render).
- Estilos em `src/styles/*.css` (CSS puro com variáveis; cada sistema define a sua cor em `[data-theme="..."]`).
- Imagens em `public/img/<sistema>/`: `m-*.webp` (celular) e `w-*.webp` (computador). As do app Profyla Empresas são `profyla/m-e-*.webp` e vêm de `../painel-controle-server/materiais/lojas/profyla-empresas/telas-site`.

## Vercel
`vercel.json` usa `cleanUrls`. O build gera `dist/<rota>/index.html` para cada página (com título e metadados próprios, para o Google e para a pré-visualização no WhatsApp/Instagram) e `dist/404.html` para endereços inexistentes. Não há rewrite genérico: uma rota nova precisa entrar em `src/meta.json`, em `scripts/routes.mjs` (lista `ROUTES`, usada pelo pré-render e pelo teste), em `src/App.tsx` e em `public/sitemap.xml`.
