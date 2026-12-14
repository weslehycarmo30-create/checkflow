import type { Metadata } from "next";
import { ContactLine, LegalPage } from "../../components/legal-page";

export const metadata: Metadata = { title: "Política de privacidade | CheckFlow", description: "Como o CheckFlow trata dados pessoais, de acordo com a LGPD." };

export default function PrivacyPage() {
  return <LegalPage title="Política de privacidade" updated="14 de dezembro de 2026">
    <p>Esta política explica, em linguagem simples, quais dados pessoais o CheckFlow trata, para quê e quais são os seus direitos, de acordo com a Lei Geral de Proteção de Dados (LGPD, Lei nº 13.709/2018).</p>

    <h2>1. Quem é quem</h2>
    <p>A empresa que contrata o CheckFlow decide quais checklists criar e quem da equipe vai usá-lo. Em relação aos dados da equipe e das operações, ela é a <strong>controladora</strong>. O CheckFlow trata esses dados em nome dela, como <strong>operador</strong>. Para os dados de quem cria a conta e fala com a equipe comercial, o CheckFlow é o controlador.</p>

    <h2>2. Quais dados coletamos</h2>
    <ul>
      <li><strong>Cadastro:</strong> nome, e-mail, senha (guardada de forma cifrada, nunca em texto) e nome da empresa.</li>
      <li><strong>Equipe:</strong> e-mail das pessoas convidadas, papel (dono, gerente ou colaborador) e unidade.</li>
      <li><strong>Uso da operação:</strong> respostas dos checklists, fotos enviadas como evidência, não conformidades, planos de ação, datas, horários e quem executou cada etapa.</li>
      <li><strong>Técnicos:</strong> dados de sessão necessários para manter você conectado e registros de erro sem conteúdo das respostas. A preferência de tema claro ou escuro fica só no seu navegador.</li>
    </ul>
    <p>Não usamos cookies de publicidade nem vendemos dados.</p>

    <h2>3. Para que usamos</h2>
    <ul>
      <li>Permitir o login e separar os dados de cada empresa.</li>
      <li>Mostrar ao gestor o que foi feito, por quem e quando, com as evidências registradas.</li>
      <li>Enviar e-mails necessários ao serviço, como confirmação de cadastro, convite de equipe e recuperação de senha.</li>
      <li>Dar suporte, corrigir falhas e manter a segurança do sistema.</li>
    </ul>
    <p>As bases legais são a execução do contrato com a empresa, o legítimo interesse em manter o serviço seguro e funcionando e o cumprimento de obrigações legais.</p>

    <h2>4. Com quem compartilhamos</h2>
    <p>Usamos fornecedores de infraestrutura que tratam os dados apenas para prestar o serviço ao CheckFlow:</p>
    <ul>
      <li><strong>Supabase</strong>, que é operador: autenticação, banco de dados e armazenamento privado das fotos.</li>
      <li><strong>Cloudflare</strong>: hospedagem do site e entrega das páginas.</li>
    </ul>
    <p>Esses fornecedores podem guardar dados fora do Brasil, com as garantias previstas na LGPD. Não compartilhamos dados com outras empresas, exceto por ordem legal.</p>

    <h2>5. Por quanto tempo guardamos</h2>
    <p>Enquanto a conta da empresa estiver ativa. Depois do encerramento, os dados são apagados após o prazo combinado para exportação, salvo o que a lei obrigar a guardar.</p>

    <h2>6. Segurança</h2>
    <p>O acesso exige login, as fotos ficam em armazenamento privado e regras no banco impedem que uma empresa veja os dados de outra. Nenhum sistema é infalível: se houver incidente que traga risco relevante, avisaremos as empresas afetadas e a ANPD, como manda a lei.</p>

    <h2>7. Seus direitos</h2>
    <p>Você pode pedir: confirmação de que tratamos seus dados, acesso, correção, anonimização ou exclusão do que for desnecessário, portabilidade, informação sobre compartilhamento e revisão do consentimento, quando ele for a base. Se você usa o CheckFlow como membro de uma equipe, o pedido também pode ser feito à empresa que te convidou. Você também pode reclamar à Autoridade Nacional de Proteção de Dados (ANPD).</p>

    <h2>8. Contato</h2>
    <p>Para exercer seus direitos ou tirar dúvidas sobre privacidade: <ContactLine />.</p>
  </LegalPage>;
}
