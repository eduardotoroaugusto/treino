# Projeto: app de treino de calistenia em casa

Especificação para criar, com o Claude Code, um app pessoal que organize minha rotina de treino. O projeto também é meu material de estudo, como recém-formado em TI.

---

## 1. Como usar este arquivo

1. Crie uma pasta vazia e coloque este arquivo nela.
2. Abra o Claude Code dentro da pasta.
3. Envie como primeiro pedido:

> Leia o PROJETO-app-de-treino.md. Não escreva código ainda. Explique com suas palavras o que vamos construir, tire suas dúvidas e apresente o plano da Fase 0.

## 2. Instruções para o Claude Code (modo professor)

- Trabalhe **uma fase por vez** e só avance quando eu confirmar.
- Antes de codar, explique o plano em linguagem simples e diga quais arquivos serão criados.
- Depois de codar, explique o que cada arquivo faz e por que a solução foi escolhida.
- Quando houver mais de um caminho, mostre as opções com vantagens e desvantagens.
- Faça commits pequenos, com mensagens claras.
- Escreva testes para as regras de negócio (seção 6).
- Comente o "porquê" no código, em português. Nomes de variáveis e funções em inglês.
- Ao fim de cada fase, proponha **um desafio para eu implementar sozinho** e revise minha solução.
- Use as versões estáveis mais recentes das bibliotecas e consulte a documentação em caso de dúvida.
- Nunca invente links de vídeos ou imagens. Deixe o campo vazio para eu preencher.
- Nunca grave senhas ou chaves no repositório.

## 3. Visão do produto

**Usuário:** somente eu.
**Uso:** celular (app instalável) e computador (navegador).
**Problema:** quero abrir o app e saber o que treinar hoje, sem usar planilha.
**Objetivos do treino:** ganhar músculo, aliviar a dor lombar e me movimentar.

**Perfil:** iniciante, dor lombar leve (principalmente após ficar sentado), 4 dias por semana, cerca de 1 hora.

**Equipamentos**

| Equipamento | Situação em 28/12/2026 |
|---|---|
| Colchonete, mochila, toalha, garrafas, sofá ou cadeira firme | Disponíveis |
| Kit de 6 superbands com âncora de porta | Previsto entre 06/01 e 12/01/2027 |
| Barra fixa de parede | Prevista entre 25/01 e 29/01/2027 |

## 4. Funcionalidades

### Treino do dia e cronômetro
- A tela inicial mostra o treino do dia ou avisa que é descanso.
- Marcar cada série e anotar repetições ou segundos.
- Cronômetro de descanso que começa ao concluir a série, com aviso sonoro (e vibração, onde houver suporte).
- Manter a tela ligada durante o treino (Wake Lock API).
- Permitir mover um treino para outro dia (feriados, imprevistos).

### Demonstração dos exercícios
- Instrução curta, erros comuns e campo para link de vídeo ou imagem.

### Evolução e dor lombar
- Histórico de treinos e gráficos de repetições e de dor ao longo do tempo.
- Registro de dor de 0 a 10 antes e depois do treino.
- Exportar e importar um backup em JSON.

### Lembretes e gamificação
- Lembretes: gerar um arquivo `.ics` com os 4 treinos semanais para o calendário do celular.
- Sequência de treinos, meta semanal (4 de 4) e conquistas.

> **Limite técnico:** a web não tem um padrão para agendar notificações locais com o app fechado. Por isso a primeira versão usa o calendário. Notificações push exigem um servidor e, no iPhone, o app instalado na tela inicial (iOS 16.4 ou superior).

## 5. Telas

| Tela | Conteúdo |
|---|---|
| Hoje | Treino do dia, botão "Começar", sequência atual |
| Treino | Exercício atual, séries, cronômetro, "Próximo" |
| Exercício | Instrução, vídeo, variação mais difícil |
| Evolução | Gráficos, histórico, dor |
| Conquistas | Meta semanal e medalhas |
| Ajustes | Equipamentos que chegaram, horário do lembrete, backup |

Desenhar primeiro para celular, com botões grandes (dá para tocar suado, no chão).

## 6. Regras de negócio

### 6.1 Troca automática por equipamento
Em **Ajustes** há duas chaves: "Elásticos chegaram" e "Barra instalada". Não use datas fixas, porque a entrega pode mudar.

Cada posição do treino tem uma lista de opções em ordem de preferência. O app escolhe a primeira possível:

```ts
type Equipment = 'band' | 'bar';

interface Option { exerciseId: string; requires: Equipment[] }

function pickOption(options: Option[], available: Set<Equipment>): Option | undefined {
  return options.find(o => o.requires.every(e => available.has(e)));
}
```

A puxada alta com elástico funciona com a âncora de porta **ou** com a barra, então exige apenas `band`.

### 6.2 Progressão
- Sugerir a variação mais difícil quando **todas as séries** atingirem o máximo de repetições, com boa forma e dor de até 3.
- Não sugerir antes de 11/01/2027 (duas semanas de adaptação).
- Terminar cada série sentindo que ainda faria de 1 a 3 repetições.

### 6.3 Dor lombar
Valores iniciais, configuráveis. Não são regra médica; quero confirmá-los com um fisioterapeuta.

- Dor de 5 ou mais antes do treino: sugerir só mobilidade leve ou descanso.
- Dor de 4 ou mais depois, ou alta de 2 pontos: sugerir variação mais leve no próximo treino.
- **Alerta:** dormência ou fraqueza nas pernas, dor que desce pela perna, dificuldade para urinar ou evacuar, febre, desmaio ou dor abdominal forte. Mostrar "Pare e procure atendimento médico" e não iniciar o treino.

### 6.4 Gamificação
- Dias de descanso não quebram a sequência.
- Pular por dor registrada também não quebra: o app não pode incentivar treinar com dor.
- Conquistas: primeiro treino, primeira semana completa, 10 treinos, 30 treinos, primeira flexão completa, primeira negativa na barra.

### 6.5 Cronômetro
Calcular o tempo restante pela hora de término (`endsAt - Date.now()`), e não contando chamadas de `setInterval`. Assim ele continua correto se o celular suspender a aba.

## 7. Arquitetura

| Camada | Escolha | Por quê | O que estudo |
|---|---|---|---|
| Interface | React + TypeScript + Vite | Muito usado no mercado | Componentes, estado, tipos |
| Estilo | Tailwind CSS | Rápido para layout responsivo | Design para celular |
| Dados locais | IndexedDB com Dexie | Funciona sem internet e sem servidor | Modelagem, consultas |
| Instalação e offline | PWA (vite-plugin-pwa) | Um código para celular e computador | Service worker, cache |
| Gráficos | Recharts | Integra bem com React | Agregação de dados |
| Testes | Vitest + Testing Library | Rápidos com Vite | Testes unitários |
| Publicação | Vercel, Netlify ou GitHub Pages | Têm plano gratuito | Deploy, HTTPS |
| Sincronização (Fase 5) | Supabase (PostgreSQL) | Banco e login prontos | SQL, autenticação, segurança |

**Importante:** até a Fase 5, o celular e o computador guardam dados **separados**. O backup em JSON leva os dados de um para o outro.

Pastas sugeridas:

```
src/
  components/   peças visuais reutilizáveis
  pages/        telas
  domain/       regras puras (sem React), fáceis de testar
  db/           banco local e dados iniciais
```

## 8. Modelo de dados

```mermaid
erDiagram
  WORKOUT_DAY ||--o{ SLOT : tem
  SLOT ||--o{ SLOT_OPTION : oferece
  EXERCISE ||--o{ SLOT_OPTION : aparece_em
  WORKOUT_DAY ||--o{ SESSION : gera
  SESSION ||--o{ SET_LOG : registra
  EXERCISE ||--o{ SET_LOG : referencia

  EXERCISE {
    string id
    string name
    string instructions
    string videoUrl
    string harderVariation
  }
  WORKOUT_DAY {
    string id
    int weekday
    string focus
  }
  SLOT {
    string id
    int order
    int sets
    string target
    int restSeconds
  }
  SLOT_OPTION {
    int priority
    string requires
  }
  SESSION {
    string id
    date date
    string status
    int painBefore
    int painAfter
    string notes
  }
  SET_LOG {
    string id
    int setNumber
    int reps
    int seconds
    boolean done
  }
```

Há também um registro único `Settings`: equipamentos, horário do lembrete e data de início (28/12/2026).

## 9. Roteiro em fases

| Fase | Entrega | Estudo | Pronta quando | Desafio |
|---|---|---|---|---|
| 0. Preparação | Projeto, Git e página publicada | npm, Vite, deploy | O link abre no celular | Mudar o tema de cores |
| 1. Treino do dia | Tela Hoje, séries, cronômetro, troca por equipamento, PWA | React, TypeScript, IndexedDB | Faço um treino inteiro offline | Botão "+15 s" no descanso |
| 2. Demonstrações | Tela do exercício e edição de links | Rotas, formulários, validação | Salvo um vídeo e ele aparece no treino | Favoritar exercícios |
| 3. Evolução | Histórico, gráficos, dor, backup | Consultas, gráficos, testes | Restauro um backup sem perder dados | Filtro por mês |
| 4. Hábito | `.ics`, sequência, conquistas | Datas, funções puras, TDD | Os testes da sequência passam | Criar uma conquista |
| 5. Sincronização (opcional) | Login e dados na nuvem | SQL, autenticação, RLS | Celular e computador mostram o mesmo | Resolver conflito de edição |

## 10. Dados iniciais dos treinos

Semana: **segunda** (empurrar), **terça** (pernas), **quinta** (puxar), **sexta** (corpo todo).
Onde há duas opções, a primeira exige o equipamento indicado entre colchetes.

### Segunda: empurrar
| Exercício | Séries x meta | Descanso | Variação mais difícil |
|---|---|---|---|
| Aquecimento: marcha, giros de braço, gato-camelo | 10 min | - | - |
| Flexão de braço (mãos no sofá ou joelhos no chão) | 3 x 6-10 | 90 s | Flexão completa |
| Flexão pike (ombros) | 3 x 5-8 | 90 s | Pés mais próximos das mãos |
| Flexão fechada no joelho (tríceps) | 3 x 6-10 | 60 s | Descida em 3 s |
| Prancha frontal | 3 x 20-40 s | 45 s | Toque no ombro alternado |
| Inseto morto (dead bug) | 3 x 8 por lado | 45 s | Pausa de 3 s |
| Alongamento: peito, ombros, postura da criança | 8 min | - | - |

### Terça: pernas
| Exercício | Séries x meta | Descanso | Variação mais difícil |
|---|---|---|---|
| Aquecimento: marcha e mobilidade de quadril | 10 min | - | - |
| Agachamento | 4 x 10-15 | 90 s | Descer em 3 s e pausar 2 s |
| Afundo para trás | 3 x 8 por perna | 90 s | 10-12 por perna, sem apoio |
| Ponte de glúteos | 4 x 12-15 | 60 s | Uma perna |
| Panturrilha em pé | 3 x 15-20 | 45 s | Uma perna de cada vez |
| Bird dog (perdigueiro) | 3 x 8 por lado | 45 s | Pausa de 5 s |
| Alongamento: posterior, flexor do quadril, glúteos | 8 min | - | - |

### Quinta: puxar
| Opções | Séries x meta | Descanso | Variação mais difícil |
|---|---|---|---|
| Aquecimento: giros de ombro, gato-camelo, marcha | 10 min | - | - |
| [elástico] Remada sentada / Remada com mochila, um braço, mão apoiada | 4 x 8-12 | 90 s | Mais carga, descida em 3 s |
| [elástico] Puxada alta / Puxada isométrica com toalha | 4 x 8-12 / 3 x 15-20 s | 90 s / 60 s | Negativa na barra (se instalada) / 25-30 s |
| Deslize em W de bruços | 3 x 8-12 | 60 s | Pausa de 3 s |
| Y-T-W de bruços | 3 x 6 de cada | 60 s | Segurar garrafas de água |
| [elástico] Rosca de bíceps / Rosca com mochila | 3 x 10-15 | 60 s | Mais carga |
| Prancha lateral | 3 x 15-30 s por lado | 45 s | Pernas estendidas |
| Alongamento: costas, peito, postura da criança | 8 min | - | - |

### Sexta: corpo todo
Circuito de 3 voltas, com 90 s entre as voltas.

| Exercício | Meta | Variação mais difícil |
|---|---|---|
| Aquecimento (antes do circuito): polichinelo sem salto e mobilidade | 10 min | - |
| Agachamento | 12 | 15 repetições |
| Flexão inclinada no sofá firme, encostado na parede | 8-12 | Flexão no chão |
| Ponte de glúteos | 15 | Uma perna |
| [barra] Pendurar na barra, pés perto do chão / Remada com mochila | 10-30 s / 10 por braço | Mais tempo / mais carga |
| Escalador lento | 10 por lado | Ritmo um pouco mais rápido |
| Depois do circuito: caminhada ou dança e alongamento | 15 min | - |

## 11. Cuidados

- O app organiza o treino, mas não diagnostica nem substitui um profissional.
- Dados de dor são dados de saúde: ficam no aparelho até a Fase 5. Na nuvem, cada registro deve ser protegido por usuário (RLS).
- Fazer backup com frequência, pois o navegador pode apagar dados locais.

## 12. Fora do escopo por enquanto

Vários usuários, rede social, pagamentos, loja de aplicativos, dieta e inteligência artificial dentro do app.
