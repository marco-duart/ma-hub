import { ArrowRight, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import { Seo } from "@/components/Seo";
import { Reveal } from "@/components/Reveal";
import { AccountLink, InstagramIcon, SectionHead, WhatsAppIcon } from "@/components/Parts";
import { SITE, SYSTEMS, mailto, whatsappUrl } from "@/site";

const HOW: Record<string, { title: string; text: string; cta: string; ask: string }> = {
  "mostra-ai": { title: "Crie a conta e monte a sua loja", text: "Crie a sua conta Maaxis grátis, cadastre o seu negócio e escolha o MostraAi. Depois é só cadastrar os produtos e gerar o QR Code. Quer ajuda para montar o cardápio? Fale com a M.A. Axis.", cta: "Quero ajuda com o MostraAi", ask: "Olá! Quero ajuda para montar a minha loja no MostraAi." },
  dita: { title: "Crie a conta, cadastre o negócio, conecte o WhatsApp", text: "Crie a sua conta Maaxis grátis, cadastre o seu negócio, ative o Dita e conecte o WhatsApp. Se preferir, a M.A. Axis implanta com você e deixa tudo pronto para atender.", cta: "Quero ajuda para implantar o Dita", ask: "Olá! Quero ajuda para implantar o Dita no meu negócio." },
  profyla: { title: "Candidato se cadastra; empresa cria a conta e abre a vaga", text: "Candidatos criam a conta no app ou no site, sem custo. Empresas e recrutadores criam a conta Maaxis grátis, cadastram a empresa e abrem a primeira vaga, no site ou no app Profyla Empresas. Para mais ajuda, fale com a M.A. Axis.", cta: "Quero ajuda para contratar", ask: "Olá! Quero ajuda para contratar com o Profyla." },
  rasttro: { title: "Entre com a sua conta Maaxis e crie o clube", text: "Entre com a sua conta Maaxis (ou crie uma grátis), crie o motoclube no painel e convide os integrantes por link. O clube nasce gratuito, com até 20 integrantes, e cresce quando quiser com o Suporte Essencial ou o Assistido.", cta: "Quero o Rasttro no meu clube", ask: "Olá! Quero organizar o meu motoclube no Rasttro." },
};

export function Contato() {
  return (
    <main id="conteudo">
      <Seo route="/contato" />
      <section className="hero">
        <div className="container">
          <span className="eyebrow">Contato</span>
          <h1 style={{ marginTop: 22 }}>Vamos <span className="grad-text">conversar?</span></h1>
          <p className="hero__sub">Dúvidas, demonstração ou contratação: chame no WhatsApp de atendimento M.A. Axis, escreva por e-mail ou fale pelo Instagram.</p>
          <div className="btn-row">
            <a className="btn btn--primary" href={whatsappUrl("Olá! Quero falar com o atendimento da M.A. Axis.")} target="_blank" rel="noopener noreferrer"><WhatsAppIcon /> WhatsApp {SITE.whatsapp.label}</a>
            <a className="btn btn--ghost" href={mailto("Quero conhecer os sistemas da M.A. Axis")}><Mail size={18} /> {SITE.email}</a>
            <a className="btn btn--ghost" href={SITE.instagram.url} target="_blank" rel="noopener noreferrer"><InstagramIcon /> {SITE.instagram.handle}</a>
          </div>
        </div>
      </section>

      <section className="section" id="como-comecar" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal className="cta-band" style={{ marginBottom: "clamp(48px,7vw,88px)" }}>
            <div>
              <h2>Precisa de algo do seu jeito?</h2>
              <p>Ajusto os sistemas à sua rotina ou crio uma solução sob medida, com um preço que cabe no bolso do comércio. A implantação, o treinamento e o suporte são comigo, de perto.</p>
            </div>
            <div className="cta-band__actions">
              <a className="btn btn--primary" href={whatsappUrl("Olá! Quero uma solução do jeito do meu negócio. Pode me passar um orçamento?")} target="_blank" rel="noopener noreferrer"><WhatsAppIcon /> Orçamento sem compromisso</a>
            </div>
          </Reveal>
          <SectionHead eyebrow="Como começar" title="Comece grátis, do seu jeito">
            Uma conta Maaxis serve para todos os apps: criar a conta, cadastrar o seu negócio e usar. Se quiser alguém do seu lado, a M.A. Axis implanta com você e acompanha pelo Suporte Essencial ou pelo Suporte Assistido.
          </SectionHead>
          <div className="contact-grid">
            {SYSTEMS.map((s, i) => {
              const h = HOW[s.key]!;
              return (
                <Reveal key={s.key} className="card contact-card" data-theme={s.theme} delay={(i % 2) * 90}>
                  <h3><img src={s.icon} alt="" width={40} height={40} loading="lazy" /> {s.name}</h3>
                  <strong style={{ fontFamily: "var(--font-display)", fontSize: 18 }}>{h.title}</strong>
                  <p>{h.text}</p>
                  <div className="btn-row">
                    <AccountLink intent="criar_conta" className="btn btn--primary btn--sm">Criar conta grátis</AccountLink>
                    <a className="btn btn--ghost btn--sm" href={whatsappUrl(h.ask)} target="_blank" rel="noopener noreferrer">{h.cta}</a>
                    <Link className="btn btn--ghost btn--sm" to={s.route}>Ver o {s.name} <ArrowRight size={15} /></Link>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <div className="grid-2" style={{ alignItems: "start" }}>
            <div className="frow__text">
              <span className="eyebrow">Impressão 3D</span>
              <h2 style={{ fontSize: "clamp(28px,3.6vw,42px)" }}>Funko Pop personalizado</h2>
              <p style={{ color: "var(--muted)", fontSize: 18 }}>Os pedidos de impressão 3D são feitos pelo Instagram {SITE.forja.handle}.</p>
              <div className="btn-row"><a className="btn btn--ghost" href={SITE.forja.url} target="_blank" rel="noopener noreferrer"><InstagramIcon /> {SITE.forja.handle}</a></div>
            </div>
            <Reveal className="card">
              <h3 style={{ fontSize: 22, marginBottom: 14 }}>Dados da empresa</h3>
              <ul className="ticks">
                <li><strong>{SITE.legalName}</strong> (M.A. Axis)</li>
                <li>CNPJ <strong>{SITE.cnpj}</strong></li>
                <li>WhatsApp (atendimento M.A. Axis) <a href={whatsappUrl("Olá! Quero falar com o atendimento da M.A. Axis.")} target="_blank" rel="noopener noreferrer"><strong>{SITE.whatsapp.full}</strong></a></li>
                <li>E-mail <a href={`mailto:${SITE.email}`}><strong>{SITE.email}</strong></a></li>
                <li>Instagram <a href={SITE.instagram.url} target="_blank" rel="noopener noreferrer"><strong>{SITE.instagram.handle}</strong></a></li>
              </ul>
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  );
}
