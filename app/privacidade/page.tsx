// Política de Privacidade e Termos de Uso (v1.0, 04/12/2026). Fonte: .lgpd/policies/privacy-policy-v1.md
// Pública (sem login, também no celular): o Google exige este link na tela de permissão do login.
import type { ReactNode } from 'react'

export const metadata = { title: 'Privacidade e Termos — Alarme Google Agenda 2026' }

const CONTATO = 'aryribeiro@gmail.com'
const PERMISSOES = 'https://myaccount.google.com/permissions'
const POLITICA_GOOGLE = 'https://developers.google.com/terms/api-services-user-data-policy'

function Secao({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <section className="space-y-2">
      <h2 className="text-lg font-bold text-text-primary">{titulo}</h2>
      <div className="space-y-2 text-sm leading-relaxed text-text-muted">{children}</div>
    </section>
  )
}

const Link = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} className="text-accent-orange underline" target="_blank" rel="noopener noreferrer">{children}</a>
)

const DADOS: [string, string, string][] = [
  ['Seu nome e e-mail da Conta Google', 'Mostrar quem está conectado', 'Consentimento (Art. 7º, I), dado na tela do Google'],
  ['Eventos da agenda do dia (título, horário, link da reunião, sala)', 'Tocar o alarme e mostrar o botão de entrar na reunião', 'Consentimento (Art. 7º, I)'],
  ['Credenciais de acesso do Google (token)', 'Continuar lendo a agenda sem pedir login a toda hora', 'Consentimento (Art. 7º, I)'],
  ['E-mail, por até 5 minutos, na memória do servidor', 'Contar quantas pessoas estão com o alarme aberto ("online")', 'Legítimo interesse (Art. 7º, IX)'],
  ['Endereço IP e dados técnicos de acesso (registros da hospedagem)', 'Segurança e funcionamento do site', 'Legítimo interesse (Art. 7º, IX)'],
]

export default function PrivacidadePage() {
  return (
    <main className="mx-auto max-w-3xl space-y-8 px-4 py-10">
      <header className="space-y-3 text-center">
        <img src="/som/logo.png" alt="Logo" className="mx-auto h-16 w-auto" />
        <h1 className="text-2xl font-extrabold tracking-tight text-text-primary">Política de Privacidade e Termos de Uso</h1>
        <p className="text-xs text-text-muted">Alarme Google Agenda 2026 · Versão 1.0 · vigente a partir de 04/12/2026</p>
      </header>

      <Secao titulo="Resumo">
        <ul className="list-disc space-y-1 pl-5">
          <li>O app só <b className="text-text-primary">lê</b> a sua agenda do Google para tocar o alarme das reuniões. Ele nunca cria, altera nem apaga eventos.</li>
          <li>Não existe banco de dados: nada da sua agenda fica guardado no servidor.</li>
          <li>Nada é vendido nem compartilhado com terceiros para publicidade.</li>
          <li>Você pode desconectar o app a qualquer momento em <Link href={PERMISSOES}>myaccount.google.com/permissions</Link>.</li>
        </ul>
      </Secao>

      <Secao titulo="1. Quem é o responsável (controlador)">
        <p>Ary Ribeiro, desenvolvedor do Alarme Google Agenda 2026 (pessoa física). Contato para qualquer assunto de privacidade, inclusive pedidos do titular: <a href={`mailto:${CONTATO}`} className="text-accent-orange underline">{CONTATO}</a>.</p>
      </Secao>

      <Secao titulo="2. Quais dados e para quê (finalidade e base legal)">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-border text-text-primary">
                <th className="py-2 pr-3">Dado</th><th className="py-2 pr-3">Para quê</th><th className="py-2">Base legal (LGPD)</th>
              </tr>
            </thead>
            <tbody>
              {DADOS.map(([dado, para, base]) => (
                <tr key={dado} className="border-b border-border/60 align-top">
                  <td className="py-2 pr-3">{dado}</td><td className="py-2 pr-3">{para}</td><td className="py-2">{base}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>O app pede ao Google <b className="text-text-primary">somente</b> a permissão de leitura da agenda (<code>calendar.readonly</code>), além de nome e e-mail.</p>
      </Secao>

      <Secao titulo="3. Como e por quanto tempo (forma, duração e retenção)">
        <ul className="list-disc space-y-1 pl-5">
          <li><b className="text-text-primary">No site (computador):</b> as credenciais do Google ficam num cookie de sessão <b className="text-text-primary">cifrado</b> no seu navegador, válido por até 30 dias ou até você sair. Os eventos são buscados no Google a cada poucos minutos e <b className="text-text-primary">não são gravados</b> no servidor.</li>
          <li><b className="text-text-primary">No app Android:</b> o app recebe uma credencial <b className="text-text-primary">cifrada</b> (AES-GCM), guardada só no celular. Ela expira sozinha depois de 30 dias sem uso. As reuniões do dia ficam no celular para o alarme tocar mesmo sem internet.</li>
          <li><b className="text-text-primary">Contador de &quot;online&quot;:</b> o e-mail fica só na memória do servidor e some após 5 minutos sem atividade.</li>
          <li><b className="text-text-primary">Preferências</b> (eventos silenciados, volume, configurações) ficam no seu navegador e podem ser apagadas por você.</li>
          <li><b className="text-text-primary">Registros de acesso</b> da hospedagem seguem o prazo da Vercel.</li>
        </ul>
      </Secao>

      <Secao titulo="4. Compartilhamento">
        <ul className="list-disc space-y-1 pl-5">
          <li><b className="text-text-primary">Google:</b> a sua agenda é lida diretamente das APIs do Google, com a sua permissão.</li>
          <li><b className="text-text-primary">Vercel Inc.:</b> hospeda o site e processa as requisições.</li>
          <li>Nenhum dado é vendido, cedido para publicidade ou usado para treinar inteligência artificial.</li>
        </ul>
      </Secao>

      <Secao titulo="5. Transferência internacional">
        <p>Google e Vercel podem processar dados fora do Brasil (por exemplo, nos EUA), com as garantias contratuais dessas empresas (Art. 33 da LGPD).</p>
      </Secao>

      <Secao titulo="6. Uso Limitado dos dados do Google">
        <p>O uso e a transferência, para qualquer outro app, de informações recebidas das APIs do Google seguem a <Link href={POLITICA_GOOGLE}>Política de Dados do Usuário dos Serviços de API do Google</Link>, incluindo os requisitos de Uso Limitado.</p>
      </Secao>

      <Secao titulo="7. Seus direitos (Art. 18 da LGPD)">
        <p>Você pode pedir confirmação de tratamento, acesso, correção, anonimização, bloqueio ou eliminação, portabilidade, informação sobre compartilhamento e revogação do consentimento. Para revogar na hora: desconecte o app em <Link href={PERMISSOES}>myaccount.google.com/permissions</Link> e saia do site e do app. Pedidos: <a href={`mailto:${CONTATO}`} className="text-accent-orange underline">{CONTATO}</a>. Você também pode reclamar à ANPD (Autoridade Nacional de Proteção de Dados).</p>
      </Secao>

      <Secao titulo="8. Responsabilidades e segurança">
        <p>Conexão sempre por HTTPS, credenciais cifradas, acesso somente leitura e nenhum dado da agenda armazenado no servidor.</p>
      </Secao>

      <Secao titulo="9. Termos de uso">
        <p>O app é oferecido como está, sem garantia de funcionamento ininterrupto. O alarme depende da sua agenda do Google, da internet e das configurações do aparelho (som, bateria, permissões). Use também os lembretes do próprio Google Agenda para compromissos críticos. &quot;Google&quot; e &quot;Google Agenda&quot; são marcas do Google LLC; este app não é afiliado ao Google.</p>
      </Secao>

      <Secao titulo="10. Mudanças nesta política">
        <p>Mudanças importantes geram uma nova versão nesta mesma página, com a data de vigência atualizada.</p>
      </Secao>

      <p className="text-center text-sm"><a href="/login" className="text-accent-orange underline">Voltar ao Alarme Google Agenda 2026</a></p>
    </main>
  )
}
