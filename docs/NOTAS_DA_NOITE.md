# Notas da noite: 13 para 14/12/2026

Trabalho feito sozinho, seguindo o "Prompt da noite". Não houve merge, deploy, migração em produção nem mudança no `.env.local`. Todas as branches saíram do `main` atualizado (`d4fc42e`) e estão no GitHub.

## O que foi feito

| # | Tarefa | Branch | PR | Verificação |
| --- | --- | --- | --- | --- |
| 1 | Guia "Comece em 3 passos" no painel vazio. O colaborador vê uma mensagem própria. | `feat/primeiros-passos` | [#27](https://github.com/weslehycarmo30-create/checkflow/pull/27) | tsc OK, lint 0, `npm test` 141/141 (3 testes novos) |
| 2 | Páginas `/termos` e `/privacidade` (LGPD), com aviso de revisão jurídica e links na landing e no cadastro | `feat/termos-privacidade` | [#28](https://github.com/weslehycarmo30-create/checkflow/pull/28) | tsc OK, lint 0, `npm test` 142/142 (4 testes novos). Conferido no navegador em 375 px. |
| 3 | `docs/ROTEIRO_DEMO_1_MINUTO.md`. O seed local só está descrito, não foi criado. | `feat/demo-seguro` | [#29](https://github.com/weslehycarmo30-create/checkflow/pull/29) | Documentação; nomes dos botões conferidos no código |
| 4 | `ESTADO_ATUAL_DO_PROJETO.md` atualizado, `docs/CHECKLIST_DEPLOY_MANHA.md` criado e estas notas | `docs/estado-e-proximos-passos` | [#30](https://github.com/weslehycarmo30-create/checkflow/pull/30) | `npm run deploy:cloudflare` (dry-run) passou |

Antes da lista, também entrou no `main` o PR #26: as telas internas passaram a usar o roteador do app. O e2e local passou com 27/27 passos.

## O que falhou ou ficou de fora

- **Tarefa 1 não foi vista no navegador.** Para ver o painel vazio é preciso entrar com uma empresa nova, e isso exige o Supabase local de pé e uma conta de teste. Os testes de código cobrem o conteúdo e a regra do papel.
- **Os textos legais são um modelo.** Precisam de revisão de um advogado antes de cobrar clientes.
- **Os PRs #27 e #28 mexem em `app/globals.css`, cada um acrescentando uma linha no fim do arquivo.** O segundo a entrar no `main` pode ter um conflito simples de resolver: manter as duas linhas.
- **Nenhum bloqueio de "pare e me avise".** Não precisei de login, senha nem acesso à produção.

## Pendente (só você)

1. Revisar e juntar os PRs #27, #28 e #29, e o desta branch.
2. Seguir `docs/CHECKLIST_DEPLOY_MANHA.md`: `npx wrangler login`, paridade do banco, domínio no Registro.br e Cloudflare, secret dos convites, URLs no Supabase e `--apply`.
3. Mandar os textos de `/termos` e `/privacidade` para revisão jurídica.

## Primeiro passo recomendado para amanhã

Começar pelo domínio, porque é o passo que mais demora: Cloudflare → **Add a domain** → `checkflow.tec.br`, e trocar os nameservers no Registro.br. Enquanto o DNS propaga, juntar os PRs e rodar a paridade do banco.
