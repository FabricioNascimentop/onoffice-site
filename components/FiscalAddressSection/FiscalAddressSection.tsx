import s from './FiscalAddressSection.module.scss';

const ADVANTAGES = [
  {
    icon: '💰',
    title: 'Economia real',
    desc:  'Economize até R$2.000/mês em comparação a um aluguel comercial tradicional — sem IPTU, condomínio ou obras.',
  },
  {
    icon: '⚡',
    title: 'Documentação em minutos',
    desc:  'CNPJ, alvará e inscrição municipal liberados rapidamente. Sem burocracia, sem espera de semanas.',
  },
  {
    icon: '🏆',
    title: 'Credibilidade imediata',
    desc:  'Endereço em Nazaré — bairro nobre de Belém — que transmite autoridade para clientes, parceiros e fornecedores.',
  },
  {
    icon: '🔒',
    title: 'Privacidade garantida',
    desc:  'Seu endereço residencial não aparece no CNPJ público. Nenhum cliente, cobrador ou órgão sabe onde você mora.',
  },
  {
    icon: '📬',
    title: 'Gestão de correspondências',
    desc:  'Receba notificações da Receita Federal, prefeitura e cartórios. Alertas por e-mail e WhatsApp em tempo real.',
  },
  {
    icon: '📍',
    title: 'Localização estratégica',
    desc:  'Av. Generalíssimo Deodoro, 1893 — referência em Belém para participar de licitações e expandir mercados.',
  },
];

const RISKS = [
  'Impugnação de notas fiscais e bloqueio para emissão de novas',
  'Cancelamento do CNPJ pela Receita Federal ou prefeitura',
  'Multas e sanções por uso indevido ou irregular de endereço',
  'Exposição da privacidade residencial em consultas públicas',
  'Perda de alvarás e impedimento em licitações públicas',
  'Dificuldade para abrir conta PJ em bancos e fintechs',
];

export default function FiscalAddressSection() {
  return (
    <section id="endereco-fiscal" className={s.section}>
      <div className={s.bgShape} aria-hidden />

      <div className="container">
        {/* Topo */}
        <header className={s.topHeader}>
          <span className={s.eyebrow}>
            <span className={s.eyebrowLine} />
            Endereço Fiscal
            <span className={s.eyebrowLine} />
          </span>
          <h2 className={s.title}>
            O endereço que <em>legaliza</em><br />e posiciona seu negócio
          </h2>
          <p className={s.subtitle}>
            Para abrir um CNPJ no Brasil é obrigatório ter um endereço fiscal registrado na Receita Federal.
            A ON Office oferece a solução mais completa e acessível de Belém.
          </p>
        </header>

        {/* Definição */}
        <div className={s.definition}>
          <div className={s.defIcon}>📋</div>
          <div className={s.defText}>
            <p className={s.defTitle}>O que é o Endereço Fiscal?</p>
            <p className={s.defBody}>
              É o endereço registrado como <strong>sede oficial</strong> da sua empresa junto à Receita Federal,
              Junta Comercial e prefeitura. Ele consta no cartão CNPJ, nas notas fiscais e em todos os documentos
              legais do negócio. Com a ON Office, você utiliza nosso endereço em <strong>Nazaré — Belém–PA</strong> como
              domicílio fiscal, sem precisar alugar ou manter um imóvel físico.
            </p>
          </div>
        </div>

        {/* Vantagens */}
        <div className={s.advantagesBlock}>
          <p className={s.blockTitle}>Por que contratar?</p>
          <div className={s.advantagesGrid}>
            {ADVANTAGES.map(({ icon, title, desc }) => (
              <div key={title} className={s.advantageCard}>
                <span className={s.advIcon}>{icon}</span>
                <p className={s.advTitle}>{title}</p>
                <p className={s.advDesc}>{desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Riscos */}
        <div className={s.risksBlock}>
          <div className={s.risksHeader}>
            <div className={s.risksIconWrap}>⚠️</div>
            <p className={s.risksTitle}>
              Os riscos de um endereço fiscal irregular ou residencial
            </p>
          </div>
          <div className={s.risksGrid}>
            {RISKS.map((risk, i) => (
              <div key={i} className={s.riskItem}>
                <span className={s.riskBullet}>!</span>
                <span>{risk}</span>
              </div>
            ))}
          </div>
          <a href="#planos-fiscal" className={s.risksCta}>
            Regularize seu CNPJ agora
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
