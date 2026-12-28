import ContentPage from '../../components/ContentPage/ContentPage';
import { CONTACT_EMAIL, WHATSAPP_LINK } from '../../config/constants';

function ContactPage() {
  return (
    <ContentPage title="Contato" description="Fale com a SunSale System por WhatsApp ou e-mail sobre um novo projeto, dúvidas ou suporte.">
      <p>
        Quer conversar sobre um novo sistema, tirar uma dúvida ou pedir ajuda com um dos nossos projetos? Escolha o canal que
        preferir. O atendimento é em horário comercial, de segunda a sexta.
      </p>

      <h2>Canais de atendimento</h2>
      <ul>
        <li>WhatsApp: <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">(34) 99979-8100</a></li>
        <li>E-mail: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></li>
        <li>LinkedIn: <a href="https://www.linkedin.com/company/sunsale-system/" target="_blank" rel="noopener noreferrer">SunSale System</a></li>
      </ul>

      <h2>Para pedir um orçamento</h2>
      <p>Algumas informações ajudam a entender o que você precisa já na primeira conversa:</p>
      <ul>
        <li>o problema que você quer resolver e como ele é tratado hoje;</li>
        <li>quem vai usar o sistema e em quais aparelhos;</li>
        <li>os sistemas que já existem e precisam conversar com o novo;</li>
        <li>o prazo que você tem em mente.</li>
      </ul>

      <h2>Para pedir suporte</h2>
      <p>
        Informe o nome do site ou aplicativo, o que você tentou fazer e a mensagem que apareceu. Se puder, envie uma imagem da
        tela. Nunca envie senhas ou dados de cartão.
      </p>

      <h2>Dados pessoais</h2>
      <p>
        Pedidos sobre os seus dados pessoais podem ser enviados por e-mail. Veja como tratamos essas informações na
        nossa <a href="/privacidade">Política de Privacidade</a>.
      </p>
    </ContentPage>
  );
}

export default ContactPage;
