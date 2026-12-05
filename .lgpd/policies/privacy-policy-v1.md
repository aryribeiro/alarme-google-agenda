# Política de Privacidade e Termos de Uso — Alarme Google Agenda 2026

Versão 1.0 · vigente a partir de 04/12/2026 · endereço: https://alarmegoogle.vercel.app/privacidade

## Resumo
- O app só **lê** a sua agenda do Google para tocar o alarme das reuniões. Ele nunca cria, altera nem apaga eventos.
- Não existe banco de dados: nada da sua agenda fica guardado no servidor.
- Nada é vendido nem compartilhado com terceiros para publicidade.
- Você pode desconectar o app a qualquer momento em https://myaccount.google.com/permissions.

## 1. Quem é o responsável (controlador)
Ary Ribeiro, desenvolvedor do Alarme Google Agenda 2026 (pessoa física). Contato para qualquer assunto de privacidade,
inclusive pedidos do titular: **aryribeiro@gmail.com**.

## 2. Quais dados e para quê (finalidade e base legal)
| Dado | Para quê | Base legal (LGPD) |
|---|---|---|
| Seu nome e e-mail da Conta Google | Mostrar quem está conectado | Consentimento (Art. 7º, I), dado na tela do Google |
| Eventos da agenda do dia (título, horário, link da reunião, sala) | Tocar o alarme e mostrar o botão de entrar na reunião | Consentimento (Art. 7º, I) |
| Credenciais de acesso do Google (token) | Continuar lendo a agenda sem pedir login a toda hora | Consentimento (Art. 7º, I) |
| E-mail, por até 5 minutos, na memória do servidor | Contar quantas pessoas estão com o alarme aberto ("online") | Legítimo interesse (Art. 7º, IX) |
| Endereço IP e dados técnicos de acesso (registros da hospedagem) | Segurança e funcionamento do site | Legítimo interesse (Art. 7º, IX) |

O app pede ao Google **somente** a permissão de leitura da agenda (`calendar.readonly`), além de nome e e-mail.

## 3. Como e por quanto tempo (forma, duração e retenção)
- **No site (computador):** as credenciais do Google ficam num cookie de sessão **cifrado** no seu navegador, válido por até
  30 dias ou até você sair. Os eventos são buscados no Google a cada poucos minutos e **não são gravados** no servidor.
- **No app Android:** o app recebe uma credencial **cifrada** (AES-GCM), guardada só no celular. Ela expira sozinha
  depois de 30 dias sem uso. As reuniões do dia ficam no celular para o alarme tocar mesmo sem internet.
- **Contador de "online":** o e-mail fica só na memória do servidor e some após 5 minutos sem atividade.
- **Preferências** (eventos silenciados, volume, configurações) ficam no seu navegador e podem ser apagadas por você.
- **Registros de acesso** da hospedagem seguem o prazo da Vercel.

## 4. Compartilhamento
- **Google:** a sua agenda é lida diretamente das APIs do Google, com a sua permissão.
- **Vercel Inc.:** hospeda o site e processa as requisições.
- Nenhum dado é vendido, cedido para publicidade ou usado para treinar inteligência artificial.

## 5. Transferência internacional
Google e Vercel podem processar dados fora do Brasil (por exemplo, nos EUA), com as garantias contratuais dessas
empresas (Art. 33 da LGPD).

## 6. Uso Limitado dos dados do Google
O uso e a transferência, para qualquer outro app, de informações recebidas das APIs do Google seguem a
[Política de Dados do Usuário dos Serviços de API do Google](https://developers.google.com/terms/api-services-user-data-policy),
incluindo os requisitos de Uso Limitado.

## 7. Seus direitos (Art. 18 da LGPD)
Você pode pedir confirmação de tratamento, acesso, correção, anonimização, bloqueio ou eliminação, portabilidade,
informação sobre compartilhamento e revogação do consentimento. Para revogar na hora: desconecte o app em
https://myaccount.google.com/permissions e saia do site e do app. Pedidos: aryribeiro@gmail.com.
Você também pode reclamar à ANPD (Autoridade Nacional de Proteção de Dados).

## 8. Responsabilidades e segurança
Conexão sempre por HTTPS, credenciais cifradas, acesso somente leitura e nenhum dado da agenda armazenado no servidor.

## 9. Termos de uso
O app é oferecido como está, sem garantia de funcionamento ininterrupto. O alarme depende da sua agenda do Google, da
internet e das configurações do aparelho (som, bateria, permissões). Use também os lembretes do próprio Google Agenda
para compromissos críticos. "Google" e "Google Agenda" são marcas do Google LLC; este app não é afiliado ao Google.

## 10. Mudanças nesta política
Mudanças importantes geram uma nova versão nesta mesma página, com a data de vigência atualizada.
