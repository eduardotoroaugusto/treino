# Treino

App pessoal de treino de calistenia em casa (PWA). A especificação completa está em [PROJETO-app-de-treino.md](PROJETO-app-de-treino.md).

## Requisitos

- Node.js 24 ou superior
- npm

## Comandos

| Comando | O que faz |
|---|---|
| `npm install` | Instala as dependências (rode uma vez após clonar) |
| `npm run dev` | Servidor de desenvolvimento em http://localhost:5173, recarrega ao salvar |
| `npm run dev -- --host` | O mesmo, acessível pelo celular na mesma rede Wi-Fi |
| `npm test` | Roda os testes uma vez |
| `npm run test:watch` | Roda os testes a cada alteração |
| `npm run lint` | Procura problemas no código (oxlint) |
| `npm run build` | Verifica os tipos e gera a versão final em `dist/` |
| `npm run preview` | Serve a pasta `dist/` para conferir o build |

## Estrutura

```
src/
  components/   peças visuais reutilizáveis
  pages/        telas
  domain/       regras puras (sem React), fáceis de testar
  db/           banco local e dados iniciais
```

## Publicação

O deploy é feito pela Vercel: cada `git push` na branch `main` publica uma nova versão automaticamente.

## Tema de cores

As cores ficam no bloco `@theme` de `src/index.css`. Os componentes usam apenas os nomes (`bg-primary`, `text-muted`...), então trocar o tema é editar só esse bloco.
