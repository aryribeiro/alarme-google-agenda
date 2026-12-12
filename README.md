<p align="center"><img width="700" height="478" alt="print" src="https://github.com/user-attachments/assets/4b68186d-7013-4a78-965f-2017000592da" /></p>

O web app **Alarme Google Agenda 2026** é um sistema de alarme impossível de ignorar, sincronizado com o Google Agenda (Calendar). Alarme sonoro e visual (overlay vermelho fullscreen) para garantir que você nunca mais perca uma reunião.

> **Quer usar?** O site https://alarmegoogle.vercel.app e o APK publicado aqui são de uso pessoal do autor: **só a conta
> Google dele entra**. Para usar com a sua conta, publique a sua cópia em uns 30 minutos, sem custo:
> **no computador**, o site ([parte 1](#parte-1--site-no-computador)); **no celular Android**, o seu próprio APK, que
> toca como despertador mesmo com a tela desligada ([parte 2](#parte-2--app-no-celular-android)).

## Recursos

- **Alarme sonoro** — toca MP3 em loop com fallback Web Audio API (880Hz square wave)
- **Alarme visual** — overlay vermelho fullscreen em níveis critical/maximum
- **Vibração** — padrão de vibração no mobile quando o alarme dispara
- **Sincronização automática** — polling a cada 2 min (configurável), busca todos os eventos do dia
- **Links de reunião** — detecta Google Meet, Zoom, Teams, Webex, Chime, AWS Events e outros
- **Salas de reunião** — menu hambúrguer com salas sincronizadas do Google Calendar (eventos "SALA INTERNA")
- **Contador de presença** — ícone de olho mostrando quantos colegas estão online
- **Botão de teste** — simula alarme completo (som + visual) para validar que tudo funciona
- **Silenciar/Snooze** — silenciar evento individual ou lembrar de novo em 2 minutos
- **Auto-recovery do áudio** — após reload, reativa o som automaticamente sem intervenção
- **Painel admin** — configuração de intervalos, volume, frequência do fallback (protegido por senha)
- **Tema dark** — interface escura otimizada para uso contínuo
- **OAuth seguro** — login com Google, somente leitura do calendário, tokens com refresh automático
- **App Android** — alarme de reunião que toca com a tela do celular desligada, com a mesma conta do site

## Stack

| Camada | Tecnologia |
|--------|-----------|
| Framework | Next.js 16 (App Router) + React 19 |
| Linguagem | TypeScript (strict mode) |
| Autenticação | NextAuth.js v4 + Google OAuth 2.0 |
| API | Google Calendar API v3 |
| Estilo | Tailwind CSS v3 (tema dark customizado) |
| Deploy | Vercel |

## Logo personalizada

A logo do Alarme Google Agenda 2026 está no repositório em `public/som/logo.png` (PNG com fundo transparente, 776 x 259 px) e aparece na tela de login, no cabeçalho, na página do celular e no app Android (cópia em `android/app/src/main/res/drawable-nodpi/logo.png`; troque as duas juntas). Ela é exibida com altura fixa e largura automática, então qualquer proporção funciona sem distorcer.

## Como usar com a sua conta

Você vai precisar de uma conta Google (a do Gmail serve), uma conta gratuita no [GitHub](https://github.com) e uma
conta gratuita na [Vercel](https://vercel.com). Nos exemplos, `seu-app.vercel.app` é o endereço que a Vercel der ao
seu site.

### Parte 1 — site no computador

**1. Copie o projeto.** No GitHub, clique em **Fork** no alto desta página. Fica uma cópia na sua conta.

**2. Publique na Vercel.** Em [vercel.com/new](https://vercel.com/new), importe o seu fork e clique em **Deploy**. O
primeiro deploy ainda não consegue entrar com Google, e está tudo bem: anote o endereço (`https://seu-app.vercel.app`).

**3. Crie o login do Google.** Escolha um caminho:

- **Só você vai usar (recomendado): modo Pessoal.** Abra
  [console.cloud.google.com/auth/overview/personal](https://console.cloud.google.com/auth/overview/personal) com a sua
  conta Google. Ele cria o projeto e o cliente Web de uma vez. Em **URIs de redirecionamento autorizados**, coloque
  `https://seu-app.vercel.app/api/auth/callback/google`. Assim não aparece a tela "O Google não verificou este app" e
  só a sua conta entra ([documentação](https://support.google.com/cloud/answer/15549945)). A escolha não pode ser
  desfeita no projeto: para abrir a outras pessoas, crie outro projeto pelo caminho seguinte.
- **Outras pessoas também vão usar o mesmo site:** em
  [console.cloud.google.com](https://console.cloud.google.com) crie um projeto e entre em **Google Auth Platform →
  Começar**.
  - **Público:** escolha **Externo** (qualquer conta Google) ou **Interno** (só contas da sua empresa no Google
    Workspace; aí não há aviso).
  - **Acesso a dados:** adicione o escopo `https://www.googleapis.com/auth/calendar.readonly`.
  - **Público-alvo:** clique em **Publicar app**.
  - **Clientes → Criar cliente:** escolha **Aplicativo da Web** e use o mesmo URI de redirecionamento.
  - **Atenção:** no Externo, enquanto o Google não verificar o app, quem entra vê a tela "O Google não verificou
    este app" (segue em *Avançado → Acessar*) e há limite de 100 usuários.

Nos dois caminhos: copie o **ID do cliente** e a **Chave secreta** (a chave só aparece na criação). Depois, em
**APIs e serviços → Biblioteca**, procure **Google Calendar API** e clique em **Ativar**.

**4. Configure as chaves na Vercel.** No seu projeto da Vercel, vá em **Settings → Environment Variables** e crie as
quatro abaixo (ambiente *Production*). Depois, em **Deployments**, use **Redeploy**.

| Variável | Valor |
|----------|-------|
| `GOOGLE_CLIENT_ID` | ID do cliente do passo 3 |
| `GOOGLE_CLIENT_SECRET` | Chave secreta do passo 3 |
| `NEXTAUTH_URL` | `https://seu-app.vercel.app` |
| `NEXTAUTH_SECRET` | um texto aleatório longo, gerado por exemplo com `openssl rand -base64 32` (nunca troque depois: desconecta o app do celular) |

**5. Use.** Abra `https://seu-app.vercel.app` no computador, entre com a sua conta Google, clique uma vez na página para
liberar o som e use **Teste** para ouvir o alarme. Deixe a aba aberta: ela toca 5 minutos antes e na hora de cada
reunião do dia.

**6. Ajuste os seus dados.** Troque o nome e o e-mail de contato da página de privacidade
(`app/privacidade/page.tsx`) e o rodapé com o nome do autor (`app/login/page.tsx`, `app/page.tsx`,
`app/celular/page.tsx`). Cada alteração salva no GitHub publica o site sozinho.

### Parte 2 — app no celular Android

O APK publicado aqui conversa com o site do autor, por isso o seu celular precisa de um APK que converse com o
**seu** site. O GitHub gera esse APK sozinho, de graça. Faça antes a parte 1.

**1. Aponte o app para o seu site.** No seu fork, edite dois arquivos (pelo próprio GitHub, no ícone de lápis):

- `android/app/src/main/kotlin/br/com/aryribeiro/alarmeagenda/Api.kt`: troque
  `https://alarmegoogle.vercel.app` por `https://seu-app.vercel.app`;
- `app/celular/page.tsx`: troque `aryribeiro` no endereço `APK_URL` pelo seu usuário do GitHub (é o botão
  *Baixar o app* que aparece quando alguém abre o site no celular).

**2. Crie a chave de assinatura do app.** O Android só instala APK assinado, e as atualizações precisam da mesma
chave. Num computador com Java instalado:

```bash
keytool -genkeypair -storetype PKCS12 -keystore alarme.p12 -alias alarmeagenda -keyalg RSA -keysize 2048 -validity 10000
```

Guarde `alarme.p12` e a senha em lugar seguro, **fora do repositório**: sem eles, atualizar o app obriga a
desinstalar.

**3. Entregue a chave ao GitHub.** No fork, vá em **Settings → Secrets and variables → Actions → New repository
secret** e crie:

- `ANDROID_KEYSTORE_B64`: o arquivo em base64 (`base64 -w0 alarme.p12` no Linux/Git Bash; no Mac, `base64 -i alarme.p12`);
- `ANDROID_KEYSTORE_PASSWORD`: a senha do passo 2.

**4. Gere o APK.** Em **Actions**, habilite os workflows do fork. Depois salve qualquer alteração na branch `master`
(as do passo 1 já servem) ou rode o workflow **Android** à mão. Em uns 10 minutos o APK aparece em
`https://github.com/SEU-USUARIO/alarme-google-agenda/releases/download/android/alarme-agenda.apk`.

**5. Instale.** No celular, abra o seu site (ou o link acima), toque em **Baixar o app para Android**, abra o arquivo,
permita *instalar apps desta fonte* se pedir e toque em **Instalar**. No app, toque em **Entrar com Google** (a mesma
conta do site) e em cada botão laranja até sumirem. Use **Teste** para ouvir o alarme.

> iPhone: não há app. O site aberto no iPhone só mostra uma página de aviso.

### Para desenvolvedores: rodar no próprio computador

Node.js 20.9+. Copie `.env.local.example` para `.env.local`, preencha as quatro variáveis com
`NEXTAUTH_URL=http://localhost:3000` e acrescente `http://localhost:3000/api/auth/callback/google` aos URIs de
redirecionamento do cliente Google. Depois:

```bash
npm install
npm run dev
```

## Estrutura do projeto

```
├── app/
│   ├── api/
│   │   ├── auth/[...nextauth]/   # NextAuth endpoints
│   │   ├── calendar/events/      # Busca eventos do dia
│   │   ├── calendar/rooms/       # Busca salas de reunião
│   │   └── presence/             # Heartbeat de presença online
│   ├── admin/                    # Painel administrativo
│   ├── app/entrar/               # Login disparado pelo app Android
│   ├── celular/                  # Página informativa no navegador do celular (aponta para o app)
│   ├── login/                    # Tela de login
│   ├── privacidade/              # Política de Privacidade e Termos de Uso (pública)
│   ├── layout.tsx                # Root layout
│   ├── page.tsx                  # Dashboard principal
│   └── providers.tsx             # Context providers (alarme, áudio, polling)
├── components/
│   ├── AlarmOverlay.tsx          # Overlay vermelho fullscreen
│   ├── AudioUnlockBanner.tsx     # Banner para ativar áudio (restrição do browser)
│   ├── EventCard.tsx             # Card individual de evento
│   ├── EventList.tsx             # Lista de eventos
│   ├── Header.tsx                # Header com logo, sync, teste, logout
│   ├── OnlineCounter.tsx         # Contador de presença (ícone de olho)
│   └── RoomsMenu.tsx             # Menu hambúrguer com salas de reunião
├── hooks/
│   ├── useAlarmAudio.ts          # Controle de áudio (MP3 + Web Audio fallback)
│   ├── useAlarmState.ts          # Context type + provider hook
│   └── useCalendarPolling.ts     # Polling + cálculo de alarmes
├── lib/
│   ├── adminAuth.ts              # Autenticação admin (SHA-256 local)
│   ├── alarmLogic.ts             # Lógica de níveis e timing
│   ├── auth.ts                   # NextAuth config (Google provider + JWT refresh)
│   ├── calendarFilter.ts         # O que merece alarme (ignora recusado, cancelado, fora do escritório)
│   ├── googleCalendar.ts         # Integração Google Calendar API v3
├── public/
│   ├── som/                      # som.mp3 (alarme) + logo.png
│   └── timerWorker.js            # Relógio que continua com a aba em segundo plano
└── types/
    └── index.ts                  # Interfaces TypeScript
```

## Níveis de alarme

| Nível | Tempo antes do evento | Comportamento |
|-------|----------------------|---------------|
| Warning | 30 min | Destaque na lista de reuniões |
| Urgent | 10 min | Destaque na lista de reuniões |
| Critical | 5 min | Som em loop + overlay vermelho |
| Maximum | 0 min (evento iniciou) | Som máximo + overlay vermelho |

O site não pede permissão de notificação nem instala service worker: o alarme é o som e a tela vermelha da própria aba. No celular, quem toca é o app Android.

## Salas de reunião

O menu hambúrguer (canto inferior esquerdo) sincroniza automaticamente salas permanentes do Google Agenda (Calendar) caso existam ou tenham sido configuradas previamente. Para que uma sala apareça:

1. Crie um evento **all-day** (dia inteiro) no Google Calendar
2. O nome do evento deve conter **"SALA INTERNA"** (ex: "SALA INTERNA 1 - Marketing")
3. O evento deve ter um **link do Google Meet** vinculado

As salas são sincronizadas via API — nenhum link fica exposto no código fonte.

## Segurança

- Somente leitura do calendário (scope `calendar.readonly`)
- Tokens com refresh automático (JWT strategy)
- Sem banco de dados próprio — os eventos são buscados em tempo real da API do Google
- Links de reunião sincronizados dinamicamente (nunca hardcoded)
- Proxy (antigo middleware) protege rotas autenticadas
- Cabeçalhos de segurança: CSP, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy
- Dependências sem vulnerabilidade conhecida (`npm audit` zerado em 12/11/2026)
- Política de Privacidade e Termos de Uso (LGPD) em `/privacidade`, com o texto-fonte versionado em `.lgpd/policies/`

## App Android (alarme com a tela apagada)

**No celular, use o app; no computador, o site.** O app toca mesmo com a **tela do smartphone desligada**. Cada pessoa gera o seu APK, ligado ao seu site ([parte 2](#parte-2--app-no-celular-android)). Aberto no navegador do celular, o site mostra só uma página de informação (sem login e sem reuniões) com os botões **Abrir o app** e **Baixar o app para Android**.

O app:

- entra com Google **igual ao site, com a mesma conta Google**, e mostra as mesmas reuniões;
- tem a mesma aparência do site, com o selo **App Android** no cabeçalho para não confundir;
- toca como despertador, em loop, 5 minutos antes (ou 10 ou 15) e na hora de cada reunião, com tela vermelha por cima do bloqueio e os botões **Entrar na reunião**, **Lembrar em 2 min** e **Parar**;
- busca as reuniões a cada 30 minutos (e 3 minutos antes de cada toque), inclusive com a tela apagada, para poupar bateria; reunião criada com menos de 30 minutos de antecedência aparece na hora se você abrir o app; o alarme toca com a última lista mesmo sem internet;
- se o acesso ao Google for revogado, avisa "Alarmes de reunião pausados" em vez de parar calado.

**Como é feito:** pasta `android/` (Kotlin, sem bibliotecas no app). O app fala só com o servidor do site (`/api/app/eventos`); o login passa por `/app/entrar` e `/api/app/conectar`, que devolve ao app uma credencial cifrada presa a um verificador que nunca sai do aparelho (expira em 30 dias sem uso e se renova sozinha em uso). O GitHub Actions roda os testes de regra e 11 testes num emulador Android 14 (incluindo tela apagada e economia de bateria, login e a tela) e, no `master`, publica o APK assinado na release `android`. A chave de assinatura fica fora do repositório.

## Limites e proteções

- **Leve no computador:** com o painel aberto, o app usa por volta de 12% de um núcleo do processador no Firefox. Durante o alarme sobe para cerca de 25%, e no "reunião agora" (tela vermelha pulsando) para cerca de 57% de um núcleo, só até você dispensar.
- **Celular com a tela apagada (Android):** use o app Android (seção acima), que toca como despertador. O navegador não deixa um site tocar alarme com a tela apagada.
- **iPhone:** não há app para iPhone.
- **Ao abrir o app perto da reunião:** o alarme toca assim que você toca na tela pela primeira vez (o navegador não permite som antes disso).
- **Contador de pessoas online:** é aproximado, porque cada servidor da Vercel conta separadamente.


## Licença

MIT

## Autor

**Ary Ribeiro** — [@aryribeiro](https://github.com/aryribeiro) — [LinkedIn](https://www.linkedin.com/in/aryribeiro)
