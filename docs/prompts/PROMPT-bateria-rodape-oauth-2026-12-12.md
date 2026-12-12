# Rodapé fixo, menos bateria e fim do aviso do Google (Alarme Google Agenda)

## Context
Dono testou o APK v1.5.3 (logo certa) e pediu:
1. No app, depois de entrar, o rodapé "Ary Ribeiro/LinkedIn" fica colado nas reuniões, muito acima do ☰.
2. O app gasta muita bateria; copiar o que deu certo no Ary CCP (`aws-ccp-2`).
3. O aviso "O Google não verificou este app" (**por último**, comigo navegando no Chrome dele).

Decisões do dono (12/12): atraso máximo de **30 min** para mudança em cima da hora aparecer no celular;
**corrigir já e medir a bateria depois**. Ordem: ajustes primeiro, Google por último.

## Causas (lidas no código/documentação)
- Rodapé: `MainActivity.painel()` põe `rodape()` dentro do `ScrollView`; só o ☰ (`botaoSalas`) é fixo,
  com `bottomMargin` de 48dp. O site no PC já tem rodapé fixo: **não muda**.
- Bateria: `Atualizacao.agendar` acorda o aparelho com alarme exato **a cada 10 min** (~144x/dia) e usa a rede.
  É o único trabalho de fundo; o wake lock do `RingService` só dura o toque. Causa provável, **não medida**.
  Lição do CCP aplicada: acordar só quando há motivo (lá: trava de 20 h → 68 ms; app 0,03 mAh/53 min).
- Google: o aviso não expira sozinho. Conta corporativa era app "Interno". Para Gmail existe o modo
  **Pessoal** (support.google.com/cloud/answer/15549945): sem aviso, sem verificação, só a conta criadora;
  projeto existente **não pode** ser convertido; escolha irreversível no projeto novo.

## Passo 0 — preparo
- Gravar `docs/prompts/PROMPT-bateria-rodape-oauth-2026-12-12.md` (este plano como prompt).
- Checkpoint: guardar o APK atual da release `android` (volta = reinstalar); o git push já grava checkpoint.

## Passo 1 — bateria (TDD)
- `AlarmPlanner.kt`: função pura `proximaBusca(agora, proximoToque?, falhou): Long`
  - normal: agora + 30 min;
  - se há toque antes disso: 3 min antes do toque (nunca no passado), para não tocar reunião cancelada;
  - se a busca anterior falhou: agora + 10 min (senão o atraso passaria de 30).
- Testes primeiro em `AlarmPlannerTest.kt` (vermelho → verde).
- `Atualizacao.kt`: `agendar` usa essa função (`AlarmScheduler.proximo` dá o próximo toque);
  `executar` informa falha. `onResume`, botão Sync e boot continuam buscando na hora.
- Não mexer: `AlarmScheduler`, `RingService`, `AlarmActivity`, login, servidor.

## Passo 2 — rodapé
- `MainActivity.kt`: tirar `rodape()` da coluna rolável do painel e colocá-lo no `FrameLayout` raiz,
  centralizado embaixo, com a base alinhada à base do ☰ (`bottomMargin` 48dp); aumentar o espaçador final
  para o último item não ficar escondido. Tela de login fica como está.

## Passo 3 — provar e publicar
- Testes JVM locais (JDK/Gradle portáteis usados no `aws-ccp-2`, se presentes) e CI `android.yml`
  (testes de regra + 11 instrumentados; conferir no print do artefato `relatorio-emulador` o rodapé na base).
- README ("a cada 10 minutos") e CLAUDE.md; commit, push no master (CI publica o APK), release v1.6.0,
  memória do projeto. Se o CI falhar: voltar ao checkpoint e tentar outra abordagem.
- Dono: instalar por cima e conferir rodapé e toque de uma reunião real com tela apagada.

## Passo 4 — medir a bateria (depois, com o dono)
- Modo desenvolvedor ligado só na hora: `dumpsys batterystats --reset`, uma noite sem cabo, uma leitura de
  `dumpsys batterystats br.com.aryribeiro.alarmeagenda` (método do CCP). Se o app ainda pesar, nova investigação.

## Passo 5 — aviso do Google (por último) — FEITO 12/12 em sessão `claude --chrome` (modo Pessoal; cliente 340231616117…)
- No painel do VS Code eu não controlo o Chrome dele: o dono abre sessão com `claude --chrome` no terminal;
  entrego o texto de passagem pronto.
- Antes: conferir em console.cloud.google.com/auth/overview/personal se a conta @gmail oferece o modo
  Pessoal (a documentação não afirma). Se não oferecer, parar e avisar.
- Projeto novo (Pessoal) → ativar Calendar API → cliente Web com o retorno
  `https://alarmegoogle.vercel.app/api/auth/callback/google` e escopo `calendar.readonly` → o dono grava
  `GOOGLE_CLIENT_ID`/`GOOGLE_CLIENT_SECRET` na Vercel (segredo nunca no chat) → redeploy.
- **Não** trocar `NEXTAUTH_SECRET`. Manter o projeto antigo até provar o login novo (volta = chaves antigas).
- Depois: entrar de novo no site e no app; README deixa de dizer "qualquer conta Google".

## Critérios de pronto
Rodapé fixo na base do ☰ (print do CI e do dono); busca a cada 30 min provada em teste; alarme segue tocando
(CI + reunião real); login sem aviso (passo 5).
