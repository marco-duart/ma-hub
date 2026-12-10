import type { ReactNode } from "react";
import { Link } from "react-router-dom";

/** Casca das páginas legais: título e o texto. */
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
