// Eventos de contato para o Google Analytics 4 (e o GTM, que lê o mesmo dataLayer). As visitas de página o GA4 já conta
// sozinho, inclusive na troca de rota (medição otimizada: "alterações de página com base no histórico do navegador").
// Fora do domínio de produção o gtag não existe e nada é enviado.
//
// Eventos do portal da conta: `criar_conta` (botões "Criar conta grátis") e `entrar` (link "Entrar" do cabeçalho). O link
// diz qual é pelo atributo `data-evento` (ver AccountLink em components/Parts.tsx); o portal não recebe nenhum parâmetro.
// Sugestão ao dono: marcar `criar_conta` como evento principal (conversão) no GA4.
// A importação com ".ts" é para o teste (scripts/verificar.test.mjs) carregar este arquivo direto no Node.

import { SITE } from "./site.ts";

type Gtag = (command: "event", name: string, params: Record<string, string>) => void;

const ACCOUNT_HOST = new URL(SITE.account.url).hostname;

/** Nome do evento de um clique em link, ou null se o link não é medido. `evento` é o `data-evento` do link. */
export function kindOf(url: URL, evento?: string | null): string | null {
  if (url.hostname === ACCOUNT_HOST) return evento === "criar_conta" || evento === "entrar" ? evento : "abrir_portal";
  if (url.hostname === "wa.me" || url.hostname.endsWith("whatsapp.com")) return "contato_whatsapp";
  if (url.protocol === "mailto:") return "contato_email";
  if (url.hostname.endsWith("instagram.com")) return "abrir_instagram";
  if (url.hostname === "play.google.com") return "abrir_google_play";
  return null;
}

export function trackContactClicks(): void {
  document.addEventListener(
    "click",
    (ev) => {
      const gtag = (window as unknown as { gtag?: Gtag }).gtag;
      if (!gtag || !(ev.target instanceof Element)) return;
      const a = ev.target.closest<HTMLAnchorElement>("a[href]");
      if (!a) return;
      let url: URL;
      try { url = new URL(a.href); } catch { return; }
      const name = kindOf(url, a.dataset["evento"]);
      if (!name) return;
      gtag("event", name, {
        // em que parte da página o clique aconteceu (seção com id), para saber qual chamada converte
        secao: a.closest("section[id]")?.id ?? (a.closest("header") ? "menu" : a.closest("footer") ? "rodape" : "pagina"),
        texto_link: (a.textContent ?? "").trim().slice(0, 80),
        destino: url.protocol === "mailto:" ? "email" : url.hostname,
      });
    },
    { capture: true },
  );
}
