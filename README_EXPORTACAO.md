# Exportação completa do CheckFlow

**Data do pacote:** 17 de agosto de 2026  
**Escopo:** código disponível nesta área de trabalho, documentação estratégica e operacional, inteligência comercial, dossiês do Cliente 001 e materiais comerciais.

## Conteúdo

- aplicação CheckFlow e configurações;
- migrações e documentação do Supabase;
- testes automatizados;
- documentação técnica do MVP;
- estratégia e visão do produto;
- oferta e operação do Cliente 001;
- método de implantação;
- inteligência operacional;
- pesquisa e classificação comercial P3;
- dossiês da Fênix e do Mirante P4;
- base comercial com 100 leads;
- apresentação, kit de demonstração, vídeo e roteiro;
- scripts utilizados na preparação e validação da base comercial.

## Pastas adicionais

- `docs/estrategia`
- `docs/cliente-001`
- `docs/metodo-implantacao`
- `docs/inteligencia-operacional`
- `docs/operacao-cliente-p3`
- `docs/dossie-cliente-p4`
- `comercial/dados`
- `comercial/materiais`
- `comercial/scripts`

## Segurança

- `.env` e `.env.local` não fazem parte do pacote;
- `.env.example` contém somente nomes de variáveis, sem valores reais;
- `service_role`, senhas e credenciais administrativas não devem ser adicionadas;
- caches, dependências instaladas, builds locais e arquivos temporários foram excluídos.

## Executar localmente

Requisitos: Node.js 22 e npm.

```powershell
Copy-Item .env.example .env.local
notepad .env.local
npm.cmd ci
npm.cmd run dev
```

Preencha localmente:

```text
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
```

Nunca coloque `service_role` no frontend.

## Validação

```powershell
npm.cmd run lint
npx.cmd tsc --noEmit
npm.cmd run build
node --test tests/*.test.mjs
```

## Estado da publicação no GitHub

A publicação não foi executada nesta sessão porque a conexão disponível não possui acesso ao repositório privado `weslehycarmo30-create/checkflow` e o checkout Git não está presente neste ambiente.

Para preservar o processo de engenharia, a próxima publicação deve ocorrer em branch `codex/*`, com commit separado e Pull Request para `main`. Não substituir a `main` diretamente.

