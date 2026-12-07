import { Seo } from "@/components/Seo";
import { LegalLinks, LegalPage } from "@/components/Legal";
import { Markdown } from "@/components/Markdown";
import source from "@/legal/termos-da-empresa.md?raw";

/** Termos de Uso da Empresa (tipo ORG_TERMS no Core; a URL /termos-organizacao é a que o Core grava). Texto em src/legal/termos-da-empresa.md. */
export function TermosOrganizacao() {
  return (
    <main id="conteudo">
      <Seo route="/termos-organizacao" />
      <LegalPage eyebrow="Conta Maaxis" title="Termos de Uso da Empresa">
        <Markdown source={source} />
        <LegalLinks exclude="/termos-organizacao" />
      </LegalPage>
    </main>
  );
}
