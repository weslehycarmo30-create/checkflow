# Roteiro de demo de 1 minuto (gravação de tela)

Objetivo: mostrar, em cerca de 60 segundos, o ciclo que vende o CheckFlow. O gestor cria a rotina, alguém executa no celular, um problema vira não conformidade e plano de ação, e tudo fica no histórico.

Público: dono ou gerente de buffet, bar ou empresa de eventos.

> **Regra de segurança:** grave **somente** em ambiente local ou isolado (Supabase local do projeto). Não crie nem altere dados no Supabase de produção (`fzmzrtthmciaisygajba`), nem em contas de clientes reais. Use nomes fictícios.

## Antes de gravar (preparação, fora do vídeo)

1. Subir o Supabase local do CheckFlow (contêineres `supabase_*_checkflow` no Docker) e servir o app apontando para ele. O `npm run e2e:local` faz o build com as chaves locais e mostra como isso funciona.
2. Ter duas contas de teste no banco local, na mesma empresa fictícia "Buffet Demonstração":
   - **Gestor** (dono), aberto no computador.
   - **Executor** (colaborador), aberto no celular ou no navegador com a tela de 375 px.
3. Deixar uma foto qualquer à mão no aparelho do executor (por exemplo, uma pilha de pratos).
4. Tema claro, zoom do navegador em 100%, notificações do sistema desligadas.

Se preferir não montar os dados à mão, veja o "Seed local (descrição)" no fim deste documento.

## O roteiro (≈ 60 s)

| Tempo | Tela | O que fazer | O que falar (sugestão) |
| --- | --- | --- | --- |
| 0–8 s | Painel do gestor | Clicar em **Novo checklist** → **Criar checklist vazio**. Nome: "Montagem do evento – Casamento Silva". Categoria: Evento. | "Toda montagem de evento vira um checklist." |
| 8–20 s | Detalhe do checklist | Em uma seção "Montagem", usar **Adicionar item** três vezes, todos do tipo **Sim ou não**. Nesse tipo, responder "Não" abre a não conformidade sozinho. Os itens: **Louça conferida e sem trincas?**, **Bebidas geladas e na quantidade combinada?**, **Salão limpo antes da chegada dos convidados?** Depois, em **Atribuir checklist**, escolher o executor e um prazo. | "Eu digo o que precisa ser feito e quem faz." |
| 20–35 s | Celular do executor | Abrir a tarefa → **Iniciar checklist**. Responder **Sim** em louça e limpeza e **Não** em bebidas. Na não conformidade que aparece, escrever "Faltaram 2 caixas de refrigerante" e anexar a foto. **Finalizar checklist**. | "A equipe responde pelo celular. Deu problema, registra com foto." |
| 35–48 s | Gestor → **Planos de ação** | A não conformidade aparece em "Não conformidades sem plano". **Criar plano**: responsável = executor, prazo = hoje, ação = "Buscar 2 caixas no fornecedor". | "O problema não se perde: vira uma ação com dono e prazo." |
| 48–60 s | Gestor → **Histórico** | Abrir a execução: respostas, horário, quem fez e a foto da não conformidade. Fechar no painel. | "Eu vejo o que foi feito, por quem e quando. Sem precisar perguntar." |

Fechamento (texto na tela ou narração): **"CheckFlow: sua operação sob controle, mesmo quando você não está olhando. Teste 14 dias em um processo real."**

## Dicas de gravação

- Grave em 1080p e corte as esperas de carregamento na edição. O roteiro cabe em 60 s sem pressa se cada etapa estiver ensaiada.
- O cursor deve andar devagar e direto ao botão. Evite rolar a página à toa.
- Para o trecho do celular, use o modo de dispositivo do navegador (375 × 812) ou grave o próprio celular e junte na edição.
- Não mostre e-mails, chaves, a barra de endereço do Supabase nem notificações pessoais.

## Seed local (descrição, não executar em produção)

Script **ainda não criado**, de propósito. Esta é a especificação, caso valha a pena automatizar a preparação:

- **Arquivo:** `scripts/seed-demo-local.mjs`, rodado com `npm run seed:demo:local`.
- **Trava obrigatória:** só roda se a URL do Supabase for `http://127.0.0.1:55421` ou `http://localhost:55421`. Para qualquer outra URL, aborta com erro e não escreve nada. Lê as chaves do contêiner local, como faz `scripts/e2e-local.mjs`, e nunca do `.env.local`.
- **O que cria:**
  1. Empresa "Buffet Demonstração" com uma unidade "Salão principal".
  2. Usuário dono `gestor.demo@example.test` e colaborador `equipe.demo@example.test`, com senha aleatória impressa uma única vez no terminal.
  3. Nenhum checklist, porque o vídeo mostra a criação.
- **Idempotência:** se a empresa de demonstração já existir, o script não duplica nada e só reimprime os e-mails.
- **Desfazer:** a opção `--reset` apaga somente a empresa de demonstração no banco local.

O e2e local (`tests/checkflow-pilot-flow-local-e2e.mjs`) já cria organizações de teste do mesmo jeito e pode servir de base.
