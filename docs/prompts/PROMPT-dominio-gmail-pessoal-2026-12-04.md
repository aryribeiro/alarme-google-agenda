# PROMPT — domínio novo + Gmail pessoal + logo + README do app (Alarme Google Agenda), 04/12/2026

## Papel
Engenheiro sênior de Next.js/NextAuth + Google OAuth (Cloud Console) + Android (Kotlin), cuidadoso com produção.

## Objetivo (pedido do dono, 04/12)
1. O app passa a funcionar com QUALQUER Gmail pessoal (antes: só e-mail corporativo, tela de consentimento "Interna").
2. Domínio novo: https://alarmegoogle.vercel.app em tudo (Google Cloud, Vercel, app Android, README).
3. Logo nova (public/som/logo.png, 827×321) no GitHub — e no app Android (cópia em drawable-nodpi, "igual à do site").
4. README: o APK do app Android está disponível e funciona 100% com a tela apagada.

## Fatos medidos (04/12)
- Código: nenhuma trava de domínio de e-mail (sem `hd`, sem lista). A trava é só o público "Interno" no Google Cloud
  (projeto luminous-bazaar-499800-s4, cliente OAuth 372129711106-…).
- https://in2clouds.vercel.app → 404. O app Android tem `Api.SERVIDOR = "https://in2clouds.vercel.app"` → app instalado
  hoje NÃO busca reuniões. https://alarmegoogle.vercel.app → 307 para /login (site no ar).
- Vercel (projeto alarme-google-agenda): NEXTAUTH_URL e NEXT_PUBLIC_APP_URL criados há 156 dias (domínio antigo).

## Plano (um por vez, cada um provado)
- [x] 1. Código: SERVIDOR do app → domínio novo; outras menções ao domínio antigo; logo nova no app; tamanhos da logo
        sem distorção (site e app). `npm test` + build.
- [x] 2. Vercel: NEXTAUTH_URL e NEXT_PUBLIC_APP_URL = https://alarmegoogle.vercel.app (Production e Preview); deploy;
        provar /login e /api/auth/providers com o callback novo.
- [x] 3. Google Cloud (Chrome do dono): público Interno → Externo; status "Em produção"; domínio autorizado e página
        inicial = alarmegoogle.vercel.app; cliente OAuth com origem e redirect do domínio novo
        (/api/auth/callback/google). Escopo calendar.readonly é SENSÍVEL: sem verificação do Google aparece a tela
        "app não verificado" e há teto de 100 usuários — dizer ao dono, não esconder.
- [x] 4. Commit + push (sem coautoria) → CI Android publica o APK na release `android`; conferir.
- [x] 5. README: domínio, Gmail pessoal, seção do APK; commit + push.
- [x] 6. Prova: abrir o login no Chrome até a tela do Google (sem conceder nada em nome do dono); o dono entra com um
        Gmail pessoal no site e no app.

## Restrições
- Não conceder OAuth nem aceitar termos em nome do dono; não digitar senha. Mudanças no Cloud Console: só as pedidas.
- Não remover o domínio antigo das credenciais sem dizer (o app velho já está quebrado mesmo).
- Skill disciplina-de-codigo; commit sem Co-Authored-By; nada de segredo no Git (client_secret*.json e .env* ignorados).

## Resultado (04/12)
Tudo feito: commits 761bef8, 24acc3c, d3058a8, 4853730. Login novo em projeto proprio da conta aryribeiro
(ascendant-nova-516800-q1), Externo/Em producao, nao verificado (limite 100). APK da release `android` conferido
(chama alarmegoogle.vercel.app). Projeto engano em mentoriaedn (vital-pillar-516800-q8) encerrado (30 dias).
