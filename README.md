# PRD do Porto (página estática)

Página com duas abas (**Visão geral** e **Avançado**) que mostra o estado do Porto, o port nativo nascido do victory-native.
Vite + React + TypeScript + Tailwind; a saída é estática (`dist/`).

## Rodar

```bash
npm install
npm run dev        # http://localhost:5173/victory-native-prd/
npm run build      # gera dist/ (roda o tsc antes)
npm run preview    # serve dist/ em http://localhost:4173/victory-native-prd/
```

## Atualizar o conteúdo (depois de cada PR)

Todo o texto e todos os números estão em **`src/content/prd.ts`**. O layout só lê esse arquivo.

1. Mude `meta.updatedAt` (`AAAA-MM-DD`): é a data mostrada no topo e no rodapé.
2. Atualize o `status` dos itens (`concluido`, `andamento`, `validacao`, `planejado`, `pausado`, `descartado`)
   em `overview.stages.items` (etapas 0–4) e em `advanced.tracks` (tarefas M, E, V e N); portão
   que fechou muda em `advanced.gates`.
3. Número novo entra com a evidência (`medido`, `estimado`, `nao-validado` ou `meta`) e a fonte
   (documento e log). Número que não está nos documentos do projeto não entra.
4. Dentro dos textos vale `**negrito**` e `` `código` ``.

Não pode entrar: nada que ajude a obter o jogo, dados pessoais ou caminhos de máquina, nem código
ou strings do executável.

## Publicar no GitHub Pages

O workflow `.github/workflows/pages.yml` roda `npm ci` e `npm run build` a cada push na `main` e
publica o `dist/` com as actions oficiais (`configure-pages`, `upload-pages-artifact`, `deploy-pages`).

1. Crie o repositório no GitHub (o nome padrão esperado é `victory-native-prd`) e envie este código.
2. Em **Settings → Pages**, escolha **Source: GitHub Actions**.
3. O próximo push na `main` publica em `https://<usuário>.github.io/victory-native-prd/`.

O caminho base vem do próprio Pages no workflow; localmente o padrão é `/victory-native-prd/`.
Para outro caminho: `BASE_PATH=/outro-nome/ npm run build`.

> Atenção: num plano gratuito do GitHub, o Pages só publica a partir de repositório **público**
> (o site publicado é sempre público).

**Alternativa (Vercel):** importe o repositório, framework "Vite", e defina a variável de ambiente
`BASE_PATH=/` (o site fica na raiz do domínio).
