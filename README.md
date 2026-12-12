<p align="center"><img width="700" height="478" alt="print" src="https://github.com/user-attachments/assets/4b68186d-7013-4a78-965f-2017000592da" /></p>

O web app **Alarme Google Agenda 2026** é um sistema de alarme impossível de ignorar, sincronizado com o Google Agenda (Calendar). Alarme sonoro e visual (overlay vermelho fullscreen) para garantir que você nunca mais perca uma reunião.

- **Site (computador):** https://alarmegoogle.vercel.app — uso pessoal: **só a conta Google do autor entra**. Para usar com a sua conta, publique a sua própria cópia (passo a passo abaixo).
- **App Android (celular):** [baixar o APK](https://github.com/aryribeiro/alarme-google-agenda/releases/download/android/alarme-agenda.apk) — disponível e funcionando 100%, **toca como despertador mesmo com a tela do smartphone desligada** (detalhes em [App Android](#app-android-alarme-com-a-tela-apagada)).
- **Privacidade e Termos de Uso:** https://alarmegoogle.vercel.app/privacidade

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

## Pré-requisitos

- Node.js 20.9+
- Conta Google Cloud (a API é gratuita)
- Vercel CLI (`npm i -g vercel`) ou conta na vercel.com

## Passo a passo: do zero à produção

### 1. Clonar o repositório

```bash
git clone https://github.com/aryribeiro/alarme-google-agenda.git
cd alarme-google-agenda
npm install
```

### 2. Criar projeto no Google Cloud

1. Acesse [console.cloud.google.com](https://console.cloud.google.com)
2. Crie um novo projeto (ex: "Alarme Agenda")
3. No menu lateral, vá em **APIs & Services → Library**
4. Pesquise **Google Calendar API** e clique em **Enable**

### 3. Configurar a tela de permissão (Google Auth Platform)

**Só para você? Use o modo Pessoal** (é o que o site oficial usa): abra
[console.cloud.google.com/auth/overview/personal](https://console.cloud.google.com/auth/overview/personal), que cria de
uma vez o projeto e o cliente Web (URI de retorno do passo 4). Só a conta criadora consegue entrar, não há tela de
"app não verificado" e a escolha não pode ser desfeita no projeto
([documentação](https://support.google.com/cloud/answer/15549945)). Depois ative a Google Calendar API nele e pule
para o passo 5.

**Para outras pessoas também:**

1. Vá em **Google Auth Platform → Visão geral → Começar**
2. Preencha nome do app (`Alarme Google Agenda 2026`), e-mail de suporte e e-mail de contato
3. **Público:**
   - **Externo** — qualquer pessoa com conta Google, inclusive Gmail pessoal
   - **Interno** — só contas da sua organização Google Workspace
4. **Branding:** página inicial (`https://seu-app.vercel.app`), link da Política de Privacidade e dos Termos
   (`https://seu-app.vercel.app/privacidade`, a página já vem no projeto) e o domínio em **Domínios autorizados**
5. **Acesso a dados:** adicione o escopo `https://www.googleapis.com/auth/calendar.readonly` (o único que o código pede, além de nome e e-mail)
6. **Público-alvo → Publicar app** (sai do modo "Teste", que só aceita usuários cadastrados um a um)

> O escopo da agenda é **sensível**. Enquanto o Google não verificar o app (Central de verificação), quem entra vê a
> tela "O Google não verificou este app" (dá para seguir em *Avançado → Acessar*) e o limite é de 100 usuários.

### 4. Criar credenciais OAuth 2.0

1. Vá em **Google Auth Platform → Clientes → Criar cliente**
2. Tipo de aplicativo: **Aplicativo da Web**
3. Nome: `Alarme Google Agenda 2026 (site)`
4. Em **Origens JavaScript autorizadas**: `https://seu-app.vercel.app`
5. Em **URIs de redirecionamento autorizados**, adicione (o login do app Android passa pelo mesmo endereço):
   - `http://localhost:3000/api/auth/callback/google` (desenvolvimento)
   - `https://seu-app.vercel.app/api/auth/callback/google` (produção)
6. Clique em **Criar**
7. Copie o **ID do cliente** e a **Chave secreta** (o Google só mostra a chave secreta nesse momento; baixe o JSON)

### 5. Configurar variáveis de ambiente

Copie o arquivo de exemplo:

```bash
cp .env.local.example .env.local
```

Preencha com seus valores:

```env
GOOGLE_CLIENT_ID=seu_client_id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=seu_client_secret
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=gere_com_comando_abaixo
```
Para gerar o `NEXTAUTH_SECRET`:

```bash
openssl rand -base64 32
```

### 6. Testar localmente

```bash
npm run dev
```

Acesse `http://localhost:3000`, faça login com sua conta Google e verifique se os eventos do Google Agenda aparecem.

### 7. Deploy na Vercel

#### Via CLI (recomendado):

```bash
vercel login
vercel --prod
```

#### Via Dashboard:

1. Acesse [vercel.com](https://vercel.com) → Import Project
2. Conecte o repositório GitHub
3. Antes do deploy, configure as **Environment Variables**:

| Variável | Valor |
|----------|-------|
| `GOOGLE_CLIENT_ID` | Seu Client ID do Google Cloud |
| `GOOGLE_CLIENT_SECRET` | Seu Client Secret do Google Cloud |
| `NEXTAUTH_URL` | URL do deploy (ex: `https://seu-app.vercel.app`) |
| `NEXTAUTH_SECRET` | Resultado do `openssl rand -base64 32` |

4. Deploy

### 8. Atualizar Redirect URI no Google Cloud

Após o primeiro deploy, volte ao Google Cloud Console e adicione a URL de produção nas Authorized redirect URIs:

```
https://seu-app.vercel.app/api/auth/callback/google
https://seu-app.vercel.app no campo sobre JavaScript...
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

**No celular, use o app; no computador, o site.** O APK está disponível e funcionando 100%, inclusive com a **tela do smartphone desligada**: [baixar o app para Android](https://github.com/aryribeiro/alarme-google-agenda/releases/download/android/alarme-agenda.apk). Aberto no navegador do celular, o site mostra só uma página de informação (sem login e sem reuniões) com os botões **Abrir o app** e **Baixar o app para Android**.

O app:

- entra com Google **igual ao site, com a mesma conta Google** (Gmail pessoal ou Workspace) e mostra as mesmas reuniões;
- tem a mesma aparência do site, com o selo **App Android** no cabeçalho para não confundir;
- toca como despertador, em loop, 5 minutos antes (ou 10 ou 15) e na hora de cada reunião, com tela vermelha por cima do bloqueio e os botões **Entrar na reunião**, **Lembrar em 2 min** e **Parar**;
- busca as reuniões a cada 30 minutos (e 3 minutos antes de cada toque), inclusive com a tela apagada, para poupar bateria; reunião criada com menos de 30 minutos de antecedência aparece na hora se você abrir o app; o alarme toca com a última lista mesmo sem internet;
- se o acesso ao Google for revogado, avisa "Alarmes de reunião pausados" em vez de parar calado.

**Instalar:** no celular, abra o site, toque em *Baixar o app para Android*, abra o arquivo baixado, permita *instalar apps desta fonte* se o celular pedir e toque em *Instalar*. No app, toque em *Entrar com Google* (a mesma conta Google do computador), depois em cada botão laranja até sumirem, e use *Teste* para ouvir o alarme.

**Como é feito:** pasta `android/` (Kotlin, sem bibliotecas no app). O app fala só com o servidor do site (`/api/app/eventos`); o login passa por `/app/entrar` e `/api/app/conectar`, que devolve ao app uma credencial cifrada presa a um verificador que nunca sai do aparelho (expira em 30 dias sem uso e se renova sozinha em uso). O GitHub Actions roda os testes de regra e 11 testes num emulador Android 14 (incluindo tela apagada e economia de bateria, login e a tela) e, no `master`, publica o APK assinado na release `android`. A chave de assinatura fica fora do repositório.

## Limites e proteções

- **Leve no computador:** com o painel aberto, o app usa por volta de 12% de um núcleo do processador no Firefox. Durante o alarme sobe para cerca de 25%, e no "reunião agora" (tela vermelha pulsando) para cerca de 57% de um núcleo, só até você dispensar.
- **Celular com a tela apagada (Android):** use o app Android (seção acima), que toca como despertador. O navegador não deixa um site tocar alarme com a tela apagada.
- **iPhone:** não há app para iPhone.
- **Ao abrir o app perto da reunião:** o alarme toca assim que você toca na tela pela primeira vez (o navegador não permite som antes disso).
- **Contador de pessoas online:** é aproximado, porque cada servidor da Vercel conta separadamente.

## Desenvolvimento local

```bash
npm run dev     # Inicia em http://localhost:3000
npm run build   # Build de produção
npm run start   # Serve o build localmente
```

## Licença

MIT

## Autor

**Ary Ribeiro** — [@aryribeiro](https://github.com/aryribeiro) — [LinkedIn](https://www.linkedin.com/in/aryribeiro)
