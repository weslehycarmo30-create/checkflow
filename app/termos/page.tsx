import type { Metadata } from "next";
import { ContactLine, LegalPage } from "../../components/legal-page";

export const metadata: Metadata = { title: "Termos de uso | CheckFlow", description: "Regras de uso do CheckFlow." };

export default function TermsPage() {
  return <LegalPage title="Termos de uso" updated="14 de dezembro de 2026">
    <p>Estes termos explicam as regras para usar o CheckFlow, um sistema na internet para organizar checklists, registrar evidências e acompanhar a correção de problemas na operação de restaurantes, bares, buffets, eventos e outras equipes.</p>

    <h2>1. Quem pode usar</h2>
    <p>A conta é criada por uma empresa (a &quot;organização&quot;). Quem cria a conta passa a ser o dono e pode convidar gerentes e colaboradores. Cada pessoa usa o próprio e-mail e senha e é responsável por não compartilhar o acesso.</p>

    <h2>2. O que o CheckFlow oferece</h2>
    <ul>
      <li>Criar, ajustar e atribuir checklists a pessoas e unidades.</li>
      <li>Responder checklists pelo celular, com fotos e registro de não conformidades.</li>
      <li>Planos de ação, histórico das execuções e relatórios da operação.</li>
    </ul>
    <p>O serviço pode mudar e ganhar novas funções. Mudanças que afetem o uso serão avisadas com antecedência razoável.</p>

    <h2>3. Piloto e contratação</h2>
    <p>O piloto tem duração combinada com a empresa (em geral, 14 dias) e serve para testar o CheckFlow em um processo real. Preço, prazo e forma de pagamento da continuidade são acertados diretamente com a empresa antes de qualquer cobrança.</p>

    <h2>4. Responsabilidades da empresa</h2>
    <ul>
      <li>Cadastrar apenas pessoas que fazem parte da operação e que foram informadas sobre o uso do sistema.</li>
      <li>Não enviar conteúdo ilegal, ofensivo ou que viole direitos de terceiros, inclusive em fotos.</li>
      <li>Não colocar nos checklists dados pessoais sensíveis (saúde, religião, biometria etc.) que não sejam necessários para a operação.</li>
      <li>Conferir as informações registradas antes de usá-las em decisões sobre pessoas.</li>
    </ul>

    <h2>5. Dados da empresa</h2>
    <p>Os checklists, respostas, fotos e planos de ação pertencem à empresa que os registrou. Cada empresa só enxerga os próprios dados. O tratamento de dados pessoais está descrito na <a href="/privacidade">Política de privacidade</a>.</p>

    <h2>6. Disponibilidade</h2>
    <p>Trabalhamos para manter o CheckFlow no ar, mas podem ocorrer interrupções por manutenção, falhas de internet ou dos fornecedores de infraestrutura. O CheckFlow avisa quando uma resposta não foi salva, para que a pessoa tente de novo.</p>

    <h2>7. Encerramento</h2>
    <p>A empresa pode pedir o encerramento da conta a qualquer momento. Antes de apagar os dados, combinamos um prazo para a empresa exportar o que precisar. O acesso pode ser suspenso em caso de uso indevido destes termos.</p>

    <h2>8. Contato</h2>
    <p>Dúvidas sobre estes termos: <ContactLine />.</p>
  </LegalPage>;
}
