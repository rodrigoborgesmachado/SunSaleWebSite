import ContentPage from '../../components/ContentPage/ContentPage';
import { CONTACT_EMAIL } from '../../config/constants';

function PrivacyPage() {
  return (
    <ContentPage title="Política de Privacidade" description="Saiba quais dados o site da SunSale System trata, como funcionam os cookies e os anúncios e quais são os seus direitos.">
      <p>Última atualização: 28/12/2026.</p>
      <p>
        Esta política explica como a SunSale System trata dados pessoais neste site, conforme a Lei Geral de Proteção de Dados
        (Lei 13.709/2018). Os nossos projetos, como o Questões Aqui e o Data Spark, tratam dados diferentes. Quando o projeto
        tiver uma política própria, é ela que vale para o uso dele.
      </p>

      <h2>Dados tratados neste site</h2>
      <p>Este site é informativo: não tem cadastro, login nem formulário que grave os seus dados. São tratados apenas:</p>
      <ul>
        <li>dados técnicos da visita, como endereço IP, navegador, data e horário, registrados pelos servidores;</li>
        <li>as informações que você decidir enviar ao falar conosco por WhatsApp ou e-mail.</li>
      </ul>

      <h2>Para que usamos os dados</h2>
      <ul>
        <li>responder ao seu contato e preparar propostas;</li>
        <li>manter o site no ar, com segurança, e corrigir erros;</li>
        <li>cumprir obrigações legais.</li>
      </ul>

      <h2>Com quem compartilhamos</h2>
      <p>Não vendemos dados pessoais. Os serviços abaixo recebem dados para que o site funcione:</p>
      <ul>
        <li>Microsoft Azure, que hospeda o site;</li>
        <li>Google, que fornece as fontes usadas nas páginas e recebe dados técnicos, como o endereço IP;</li>
        <li>WhatsApp, quando você escolhe conversar por ele;</li>
        <li>autoridades, quando a lei exigir.</li>
      </ul>
      <p>Alguns desses serviços podem processar dados fora do Brasil.</p>

      <h2>Cookies e anúncios</h2>
      <p>Este site institucional não exibe anúncios nem usa ferramentas de estatística de acesso.</p>
      <p>
        Alguns dos nossos projetos podem exibir anúncios do Google AdSense. Nesses sites, o Google e outros fornecedores usam
        cookies para exibir anúncios com base em visitas anteriores do usuário àquele site ou a outros sites. Você pode
        desativar a publicidade personalizada nas{' '}
        <a href="https://myadcenter.google.com/" target="_blank" rel="noopener noreferrer">configurações de anúncios do Google</a>{' '}
        e ver{' '}
        <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">como o Google usa os dados de sites parceiros</a>.
        Também é possível recusar cookies de outros fornecedores em{' '}
        <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer">aboutads.info</a>.
      </p>

      <h2>Por quanto tempo guardamos</h2>
      <p>
        As conversas são mantidas enquanto forem necessárias para o atendimento ou para o projeto contratado. Depois disso,
        guardamos apenas o que a lei exigir.
      </p>

      <h2>Seus direitos</h2>
      <p>
        Você pode pedir a confirmação do tratamento, o acesso, a correção, a portabilidade e a exclusão dos seus dados, além de
        informações sobre o compartilhamento. Escreva para <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. Se não ficar
        satisfeito com a resposta, você pode procurar a Autoridade Nacional de Proteção de Dados (ANPD).
      </p>

      <h2>Mudanças nesta política</h2>
      <p>Este texto pode ser atualizado. A data da última atualização fica no início da página.</p>
    </ContentPage>
  );
}

export default PrivacyPage;
