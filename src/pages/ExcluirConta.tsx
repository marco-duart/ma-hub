import { Link } from "react-router-dom";
import { Seo } from "@/components/Seo";
import { LegalLinks, LegalPage } from "@/components/Legal";
import { SITE } from "@/site";

/**
 * Como excluir a conta: passo a passo que a Google Play pede como página pública. Segue o que o Core faz (project.md §7.8):
 * a exclusão acontece no portal (Privacidade e dados) ou no item "Excluir minha conta" de cada aplicativo.
 * Prazos e canal de atendimento são [DONO]/[ADVOGADO]: os marcadores ficam visíveis até o texto ser fechado.
 */
export function ExcluirConta() {
  return (
    <main id="conteudo">
      <Seo route="/excluir-conta" />
      <LegalPage eyebrow="Conta Maaxis" title="Como excluir a sua conta">
        <p>Você pode apagar a sua conta Maaxis a qualquer momento, sem precisar falar com ninguém. Antes, se quiser, baixe uma cópia dos seus dados.</p>

        <h2>Pelo portal da conta</h2>
        <ol>
          <li>Entre em <a href={SITE.account.url}>{SITE.account.url.replace("https://", "")}</a> com o seu e-mail e a sua senha.</li>
          <li>Abra a página <a href={SITE.account.privacyUrl}><strong>Privacidade e dados</strong></a>.</li>
          <li>Se quiser uma cópia, toque em <strong>Baixar os meus dados</strong>.</li>
          <li>Em <strong>Excluir a minha conta</strong>, toque no botão e digite a sua senha para confirmar.</li>
        </ol>

        <h2>Pelos aplicativos</h2>
        <p>Os aplicativos têm o item <strong>Excluir minha conta</strong>. Ele apaga a mesma conta Maaxis, e não só os dados daquele aplicativo.</p>

        <h2>Se você é o dono de uma empresa com outras pessoas na equipe</h2>
        <p>Antes de excluir a sua conta, passe o cargo de dono para outra pessoa da equipe ou exclua a empresa, também em <strong>Privacidade e dados</strong>. Sem isso, o portal avisa e não exclui a conta.</p>

        <h2>O que acontece depois</h2>
        <ul>
          <li>O e-mail, o telefone, a senha e a foto são apagados na hora, e o seu nome passa a aparecer como “Conta excluída”.</li>
          <li>Você sai de todas as empresas e de todos os aparelhos.</li>
          <li>As empresas em que você era a única pessoa também são excluídas.</li>
          <li>Cada aplicativo apaga ou anonimiza o que guardava sobre você.</li>
          <li>Cópias de segurança: os dados excluídos somem delas depois de <mark className="marker">[DONO: prazo de rotação dos backups]</mark>.</li>
          <li>Registros de segurança e do aceite dos termos ficam guardados pelo prazo que a lei pede: <mark className="marker">[ADVOGADO: prazo, por exemplo 5 anos]</mark>.</li>
        </ul>

        <h2>Não consegue entrar?</h2>
        <p>Escreva para <a href={`mailto:${SITE.email}`}>{SITE.email}</a> pelo e-mail do cadastro. Respondemos em até <mark className="marker">[DONO/ADVOGADO: prazo de resposta ao titular, por exemplo 15 dias]</mark>. <mark className="marker">[DONO: e-mail oficial de privacidade, no lugar do atual]</mark></p>

        <p>Mais detalhes na <Link to="/privacidade">Política de Privacidade</Link>.</p>
        <LegalLinks exclude="/excluir-conta" />
      </LegalPage>
    </main>
  );
}
