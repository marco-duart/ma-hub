import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { SITE } from "@/site";

/** Aviso do topo dos textos legais. Sai quando o dono e o advogado fecharem o texto (e os marcadores [DONO] e [ADVOGADO] também). */
export function DraftNotice() {
  return (
    <aside className="draft-notice" role="note" aria-label="Aviso sobre este texto">
      <strong>Texto provisório, em revisão.</strong> Este documento é um rascunho e ainda não vale como texto final. Os trechos marcados com <mark className="marker">[DONO]</mark> e <mark className="marker">[ADVOGADO]</mark> são decisões que faltam. Dúvidas: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
    </aside>
  );
}

/** Casca das páginas legais: título, aviso de rascunho e o texto. */
export function LegalPage({ eyebrow, title, children }: { eyebrow: string; title: string; children: ReactNode }) {
  return (
    <>
      <section className="hero">
        <div className="container">
          <span className="eyebrow">{eyebrow}</span>
          <h1 style={{ marginTop: 22, fontSize: "clamp(36px,5.5vw,64px)" }}>{title}</h1>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <DraftNotice />
          <div className="prose">{children}</div>
        </div>
      </section>
    </>
  );
}

/** Links entre os textos da conta. */
export function LegalLinks({ exclude }: { exclude: string }) {
  const all = [
    { to: "/termos", label: "Termos de Uso da Conta" },
    { to: "/privacidade", label: "Política de Privacidade" },
    { to: "/termos-organizacao", label: "Termos de Uso da Empresa" },
    { to: "/excluir-conta", label: "Como excluir a conta" },
  ];
  return (
    <>
      <h2>Outros textos da conta</h2>
      <nav className="prose__nav" aria-label="Textos da conta Maaxis">
        {all.filter((l) => l.to !== exclude).map((l) => (<Link key={l.to} to={l.to}>{l.label}</Link>))}
      </nav>
    </>
  );
}
