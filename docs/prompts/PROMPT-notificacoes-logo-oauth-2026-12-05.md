# PROMPT — fim das notificações do navegador + logo nova no app + aviso "app não verificado" (05/12/2026)

## Papel
Engenheiro sênior Next.js/Android + Google OAuth (Cloud Console), sob o PROMPT-MESTRE do projeto.

## Pedido do dono
1. Analisar e corrigir a tela "O Google não verificou este app" (login em alarmegoogle.vercel.app).
2. Logo nova (já subida pelo dono no GitHub em public/som/logo.png, 267×259) também no app Android.
3. Não pode sobrar NADA de notificação/web push no web app e nos navegadores: nenhum pedido de permissão.

## Fatos medidos
- O pedido de permissão vem de hooks/useNotifications.ts (requestPermission no 1º clique) + public/sw.js
  (showNotification). É a notificação da página aberta, não o web push de servidor (removido em 20/11, v1.5.2).
- Logo do app Android (drawable-nodpi/logo.png) é diferente da do site.
- Doc oficial (support.google.com/cloud 7454865, 13464321, 13807376, 13804266, 13463817; lida 05/12):
  a tela só some com verificação de MARCA + de ESCOPO SENSÍVEL (calendar.readonly). Exige página inicial pública
  (não pode ser só login) num domínio PRÓPRIO verificado no Search Console por DNS (propriedade de domínio).
  Sem verificação: teto vitalício de 100 usuários novos. Não há como resolver só com código.

## Plano
- [x] 1. (feito 05/12: tsc, 27 testes, build e Firefox verdes) Remover useNotifications, sw.js, efeitos no providers, menção no proxy e no README; limpar no navegador o
        service worker antigo (uma vez). tsc + vitest + build; Firefox: nenhum pedido de permissão; alarme toca.
- [x] 2. Logo do site no app Android (drawable-nodpi) → CI publica o APK; conferir. (pixel a pixel igual)
- [x] 3. Commit + push; produção conferida. (3700f37, release v1.5.3)
- [x] 4. (relatado 05/12) Aviso do Google: relatório ao dono com as duas saídas (conviver: 2 usuários, aviso só no login;
        ou domínio próprio + verificação ~10 dias úteis). Decisão de custo é do dono.

## Restrições
- Não mexer no comportamento do app Android (só a logo). Não mexer no Cloud Console sem ordem.
- Commit sem coautoria; segredos nunca impressos.
