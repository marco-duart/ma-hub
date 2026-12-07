import { Seo } from "@/components/Seo";
import { LegalLinks, LegalPage } from "@/components/Legal";
import { Markdown } from "@/components/Markdown";
import source from "@/legal/termos-da-conta.md?raw";

/** Termos de Uso da Conta Maaxis (tipo ACCOUNT_TERMS no Core). Texto em src/legal/termos-da-conta.md. */
export function Termos() {
  return (
    <main id="conteudo">
      <Seo route="/termos" />
      <LegalPage eyebrow="Conta Maaxis" title="Termos de Uso da Conta Maaxis">
        <Markdown source={source} />
        <LegalLinks exclude="/termos" />
      </LegalPage>
    </main>
  );
}
