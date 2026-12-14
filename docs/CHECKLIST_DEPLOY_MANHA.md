# Checklist de deploy (manhã)

Uma lista curta, na ordem, para colocar o CheckFlow no ar em `checkflow.tec.br`. O passo a passo completo, com explicações, está em [`DEPLOY_CLOUDFLARE.md`](DEPLOY_CLOUDFLARE.md).

👤 = só você pode fazer (login, painel, aprovação). Tudo roda na pasta do projeto, na branch `main` atualizada.

## 0. Antes de começar

- [ ] 👤 Revisar e juntar os PRs que devem ir ao ar: #27 (guia "Comece em 3 passos"), #28 (Termos e Privacidade, **com revisão jurídica antes de cobrar clientes**) e #29 (roteiro de demo, só documentação).
- [ ] `git switch main` e `git pull`.
- [ ] `npm test`: tudo verde.

## 1. 👤 Login na Cloudflare

```powershell
npx wrangler login
```

Use a conta que vai ter a zona `checkflow.tec.br`.

## 2. Conferir as variáveis públicas

No `.env.local` (não versionado) precisam existir, com valor:

- [ ] `NEXT_PUBLIC_SUPABASE_URL`, a URL do projeto de produção.
- [ ] `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, a chave **pública** (`sb_publishable_...`). Nunca a `service_role` ou `sb_secret_`.
- [ ] `NEXT_PUBLIC_CHECKFLOW_SALES_WHATSAPP`, o número com DDI e DDD, só dígitos (ex.: 55619XXXXXXXX). Sem ele, o botão "Começar meu piloto" e o contato das páginas legais ficam desativados.

Em 14/12/2026 as três chaves existiam no `.env.local` deste PC. Os valores não foram conferidos.

## 3. 👤 Paridade do banco de produção (só leitura)

- [ ] No painel do Supabase → **SQL Editor**, colar e rodar `supabase/preflight/prod_migration_parity_read_only.sql`.
- [ ] Se alguma linha vier com `present = false`, **pare**: aplique a migração pendente seguindo `supabase/manual-rollout/` antes de publicar. A última migração do repositório é `20261127220000_restrict_unguarded_writes.sql`.

## 4. Ensaio do deploy (dry-run)

```powershell
npm run deploy:cloudflare
```

- [ ] Tem que terminar em `--dry-run: exiting now`. Nada é publicado.

Em 14/12/2026 o ensaio passou no `main` (`d4fc42e`): 2,26 MB de upload (500 KB com gzip) e os bindings `IMAGES`, `ASSETS` e as duas variáveis públicas.

## 5. 👤 Domínio `checkflow.tec.br`

- [ ] Cloudflare → **Add a domain** → `checkflow.tec.br` (o plano Free serve).
- [ ] **Registro.br** → trocar os servidores DNS pelos dois nameservers que a Cloudflare mostrar.
- [ ] Esperar a zona ficar **Active**. Pode levar de minutos a algumas horas.
- [ ] O Worker já pede o domínio como **Custom Domain** (`deploy/wrangler.production.jsonc`). Ele é anexado no primeiro deploy real.

## 6. 👤 Antes de publicar de verdade

- [ ] Secret dos convites: `npx wrangler secret put SUPABASE_SERVICE_ROLE_KEY --config deploy/wrangler.production.jsonc`. A chave vai **só** no terminal, nunca em arquivo.
- [ ] Supabase → Authentication → URL Configuration: Site URL `https://checkflow.tec.br` e Redirect URL `https://checkflow.tec.br/**`.
- [ ] Publicar: `npm run deploy:cloudflare -- --apply`.
- [ ] Conferir: `npm run verify:deploy` e abrir `https://checkflow.tec.br/`, `/auth`, `/termos` e `/privacidade`.
