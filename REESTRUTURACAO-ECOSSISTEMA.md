# ma-hub: o site apresenta o ecossistema

> **Fase:** F2f (publicar quando o Core e pelo menos o MostraAi estiverem no ar) · **Data:** 25/11/2026
>
> Leia antes: `../maaxis-core-server/project.md` §1 (estratégia) e §10.2 (o que é gratuito e o que é Suporte Axis).
> O site é React 19 + Vite 8 com tokens em CSS, `src/site.ts` (dados), `src/meta.json` + `scripts/prerender.mjs`
> (SEO por rota) e `src/analytics.ts` (eventos do GA4).

---

## 1. Mensagem nova

O site já vende **consultoria, implantação e suporte de perto** em Goiânia e região. A estratégia agora
acrescenta duas ideias que o site precisa deixar claras para o comerciante leigo:

1. **Comece grátis:** uma conta Maaxis, um cadastro do negócio, e os apps funcionando com limites.
2. **Suporte Axis:** quando o negócio quiser crescer, a M.A. Axis implanta, ajuda e libera tudo de uma vez.
3. **Tudo conectado:** "cadastre uma vez, aparece em tudo" (o produto do cardápio aparece no atendente do
   WhatsApp; a empresa cadastrada num app já está nos outros).

Linguagem: a mesma do site hoje (simples, sem termo técnico). "Organização", "sincronização" e "OIDC" não
aparecem; usar "sua conta", "seu negócio", "tudo conectado".

## 2. Tarefas

1. **`src/site.ts`:** `SITE.account = { url: "https://conta.ma-axis.com.br", signupUrl:
   "https://conta.ma-axis.com.br/" }` e, por sistema, o link "Abrir no navegador" do web de cada app.
2. **Cabeçalho (`Layout.tsx`):** link "Entrar" (portal da conta) ao lado de "Fale com a gente".
3. **Home:**
   - novo bloco **"Grátis para começar, Suporte Axis para crescer"** com duas colunas (o que vem no gratuito, o
     que o Suporte Axis libera e inclui), gerado de um array em `src/plans.ts` com os itens do §10.2 do Core
     escritos para leigo (ex.: "Atendente no WhatsApp com a sua própria IA" × "IA da M.A. Axis que resolve mais
     sozinha"); botões "Criar minha conta grátis" (portal) e "Quero o Suporte Axis" (WhatsApp);
   - novo bloco **"Tudo conectado"** com 3 exemplos curtos e um desenho simples (os ícones dos apps ligados);
   - FAQ: acrescentar "Preciso pagar para começar?", "O que é o Suporte Axis?", "Uso a minha própria IA no
     Dita?", "Uma conta serve para todos os apps?" (manter o FAQPage em JSON-LD sincronizado).
4. **Páginas dos sistemas (`Dita.tsx`, `MostraAi.tsx`, `Profyla.tsx`, `Rasttro.tsx`):** chamada principal
   "Comece grátis" (portal) mantendo o WhatsApp como segunda opção; o Dita deixa de dizer "não há cadastro
   aberto"; o MostraAi deixa de falar em Premium pela Google Play; o Rasttro continua com a assinatura do clube
   (sem Suporte Axis) e ganha "entre com a sua conta Maaxis".
5. **Contato (`Contato.tsx`, constante `HOW`):** reescrever "Como começar" de cada sistema para o fluxo novo
   (criar conta → cadastrar o negócio → usar; ou falar com a M.A. Axis para implantar).
6. **Textos legais da conta:** rotas novas `/termos` (Termos de Uso da Conta Maaxis) e
   `/privacidade-da-conta` (Política de Privacidade da conta e dos apps), com texto [DONO]; são as URLs que o
   Core grava em `legal_documents`. A `/privacidade` atual (do site) continua e ganha link para elas. Atualizar
   `src/meta.json`, `ROUTES` do `scripts/prerender.mjs` e `public/sitemap.xml`.
7. **Analytics (`src/analytics.ts`):** novos eventos `criar_conta` (clique em link para o portal com
   `signup`) e `entrar` (link do portal no cabeçalho), no mesmo formato dos eventos de contato (com `secao`). O
   GA4 pode marcar `criar_conta` como evento principal (avisar o dono).
8. **SEO:** títulos e descrições das páginas dos sistemas com "grátis para começar"; manter o foco local
   (Goiânia e região) já definido.

## 3. Testes

`npm run lint` e `npm run build` (o prerender falha se faltar meta de rota nova); conferir no navegador em
360 px e desktop; conferir que todos os links para o portal abrem a URL certa e disparam o evento.

## 4. Pronto quando

Uma pessoa que nunca ouviu falar da M.A. Axis entende, só pela home, que pode começar de graça, que os apps são
ligados entre si e que o Suporte Axis é a ajuda paga; e consegue criar a conta a partir do site.
