import { Link } from "react-router-dom";
import { Seo } from "@/components/Seo";
import { LegalLinks, LegalPage } from "@/components/Legal";
import { Markdown } from "@/components/Markdown";
import { SITE, SYSTEMS } from "@/site";
import source from "@/legal/politica-de-privacidade.md?raw";

// O texto da conta (src/legal/politica-de-privacidade.md) é cortado no marcador <!--este-site-->: antes dele vêm as seções 1 a 9;
// no lugar do marcador entra a seção 10, "Este site" (a antiga página "Privacidade deste site", com o Google Analytics); depois, a seção 11.
const [antes = "", depois = ""] = source.split("<!--este-site-->");

/** Política de Privacidade da conta e dos apps (tipo PRIVACY no Core) e, na seção 10, a privacidade deste site. */
export function Privacidade() {
  return (
    <main id="conteudo">
      <Seo route="/privacidade" />
      <LegalPage eyebrow="Privacidade" title="Política de Privacidade">
        <Markdown source={antes} />

        <h2 id="este-site">10. Este site: cookies e medição de audiência</h2>
        <p>Este site apresenta os sistemas da M.A. Axis ({SITE.legalName}, CNPJ {SITE.cnpj}). Não há formulários nem cadastro aqui: o contato é feito por WhatsApp, e-mail ou Instagram, fora do site. A conta é criada no portal, que usa apenas cookies necessários ao funcionamento da sessão.</p>
        <h3>Medição de audiência</h3>
        <p>Usamos o <strong>Google Analytics</strong>, carregado pelo Google Tag Manager, para saber quantas pessoas visitam o site, quais páginas são vistas e quais botões de contato são usados. Para isso, o Google grava cookies de análise no seu navegador (como <code>_ga</code>) e recebe dados técnicos da visita: páginas acessadas, tipo de aparelho e navegador, cidade aproximada e origem do acesso. Os dados são vistos de forma agregada; não identificamos quem é você.</p>
        <p>O site <strong>não tem anúncios</strong> e não usa os dados para publicidade nem para personalizar anúncios. Você pode apagar ou bloquear os cookies nas configurações do navegador, ou instalar o <a href="https://tools.google.com/dlpage/gaoptout?hl=pt-BR" target="_blank" rel="noopener noreferrer">complemento de desativação do Google Analytics</a>. O tratamento pelo Google segue a <a href="https://policies.google.com/privacy?hl=pt-BR" target="_blank" rel="noopener noreferrer">política de privacidade do Google</a>.</p>
        <p>Os links para o Google Play, para o WhatsApp, para o Instagram e para os painéis de cada sistema levam a serviços de terceiros, que têm as suas próprias políticas.</p>
        <h3>Políticas de cada sistema</h3>
        <p>Quando você usa o Dita, o MostraAi, o Rasttro ou o Profyla, os dados também são tratados conforme a política de cada sistema:</p>
        <ul className="ticks">
          {SYSTEMS.map((s) => (
            <li key={s.key}><a href={s.privacy} target="_blank" rel="noopener noreferrer">{s.name}</a>{s.terms && <> · <a href={s.terms} target="_blank" rel="noopener noreferrer">Termos de uso</a></>}</li>
          ))}
        </ul>
        <h3>Contato</h3>
        <p>Dúvidas sobre privacidade: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>. Para baixar os seus dados ou excluir a conta, veja <Link to="/excluir-conta">como excluir a sua conta</Link>.</p>

        <Markdown source={depois} />
        <LegalLinks exclude="/privacidade" />
      </LegalPage>
    </main>
  );
}
