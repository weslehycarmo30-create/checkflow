# Publicação segura no GitHub

## Pré-requisitos

- acesso confirmado ao repositório `weslehycarmo30-create/checkflow`;
- Git instalado;
- GitHub CLI instalado e autenticado;
- cópia de segurança do estado local;
- nenhuma credencial dentro do diretório.

## Procedimento no PowerShell

Execute uma linha por vez dentro do repositório local oficial:

```powershell
cd "$HOME\Downloads\checkflow-mvp-v1"
git status
git switch main
git pull origin main
git switch -c codex/exportacao-completa-20260817
```

Copie para esse checkout somente os novos diretórios `docs`, `comercial`, `README_EXPORTACAO.md` e `PUBLICACAO_GITHUB.md` deste pacote. Não substitua o código atual da `main` por uma exportação antiga.

Depois valide:

```powershell
npm.cmd ci
npm.cmd run lint
npx.cmd tsc --noEmit
npm.cmd run build
node --test tests/*.test.mjs
git status
git diff --check
```

Revise os arquivos e publique:

```powershell
git add docs comercial README_EXPORTACAO.md PUBLICACAO_GITHUB.md
git commit -m "docs: consolidar projeto e operação Cliente 001"
git push -u origin codex/exportacao-completa-20260817
gh pr create --draft --base main --head codex/exportacao-completa-20260817 --title "docs: consolidar projeto e operação Cliente 001" --fill
```

## Critério de conclusão

- branch remota criada;
- commit identificado;
- Pull Request aberto;
- CI aprovado;
- nenhum segredo no diff;
- merge realizado somente após revisão humana.

