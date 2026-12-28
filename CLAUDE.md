# CLAUDE.md

App pessoal de treino de calistenia em casa (PWA). A especificação completa, com regras de negócio, modelo de dados e roteiro de fases, está em [PROJETO-app-de-treino.md](PROJETO-app-de-treino.md). Leia-a antes de começar uma fase.

## Modo professor

O dono do projeto é recém-formado em TI e usa o projeto para estudar. Siga a seção 2 da especificação:

- Uma fase por vez; só avance quando ele confirmar.
- Antes de codar: plano em linguagem simples e lista de arquivos. Depois: explique cada arquivo e o porquê da solução.
- Mais de um caminho possível: mostre opções com vantagens e desvantagens.
- Commits pequenos, em português, no formato `tipo: descrição` (feat, fix, test, docs, chore, style).
- Testes para as regras de negócio (seção 6 da especificação), em `src/domain/`.
- Comentários do "porquê" em português; nomes de variáveis e funções em inglês.
- Ao fim de cada fase, proponha um desafio para ele implementar sozinho e revise a solução.
- Nunca invente links de vídeos ou imagens; nunca grave senhas ou chaves no repositório.

## Comandos

- `npm run dev`: servidor de desenvolvimento (`-- --host` para abrir no celular)
- `npm test`: testes (Vitest)
- `npm run lint`: oxlint
- `npm run build`: checagem de tipos + build

Rode build, lint e testes antes de cada commit.

## Decisões já tomadas

- Projeto em `C:\dev\app_treino` (fora do OneDrive, que atrapalha a `node_modules`).
- GitHub: `eduardotoroaugusto/treino`, **privado** por enquanto.
- Deploy na **Vercel**, conectada ao GitHub: cada `git push` na `main` publica sozinho.
- Nome provisório do app: **Treino**.
- Stack: Vite + React 19 + TypeScript, Tailwind CSS 4 (plugin `@tailwindcss/vite`, sem arquivo de config), Vitest, oxlint (padrão atual do Vite, no lugar do ESLint).
- Tema escuro como padrão. Cores definidas por papel (`background`, `surface`, `text`, `muted`, `primary`, `primary-text`) no bloco `@theme` de `src/index.css`; componentes usam só esses nomes.
- Fim de linha LF em todos os arquivos (`.gitattributes`).

## Estado atual

- **Fase 0 concluída** em 28/12/2026: site publicado e abrindo no celular.
- **Desafio da Fase 0 pendente:** mudar o tema de cores. Quando ele avisar que terminou, revise o diff (`git log`/`git diff`), checando contraste e se só o `@theme` mudou.
- `src/pages/TodayPage.tsx` é provisória (treino de segunda fixo no código; botão "Começar" sem ação).
- `src/domain/formatDuration.ts` já existe para o cronômetro da Fase 1.

## Dúvidas em aberto para a Fase 1

Discutir com ele antes de modelar o banco:

1. **Mover treino:** o modelo liga a sessão ao dia da semana e não tem onde guardar "o treino de terça foi para quarta"; é preciso uma data planejada por sessão (ou um registro de remarcação).
2. **"Boa forma" na progressão:** não há campo para isso. Proposta: perguntar "Mantive boa forma?" ao fim do exercício e, talvez, "quantas repetições ainda faria" (regra de 1 a 3 sobrando).
3. **Sexta é circuito** (3 voltas, 90 s entre voltas): precisa de um tipo de treino, séries ou circuito.
4. **Metas em formatos diferentes** ("6-10", "20-40 s", "8 por lado", "10 min"): proposta de estrutura com mínimo, máximo, unidade e "por lado", em vez de texto.
5. **Definição de sequência:** proposta de contar treinos planejados cumpridos seguidos; descanso, treino movido e pulo por dor não quebram; só quebra a falta sem motivo.
6. **Sinais de alerta (6.3):** checklist rápido antes de cada treino, junto com a nota de dor, ou uma única caixa de confirmação.

Mantenha esta seção "Estado atual" atualizada ao fim de cada fase.
