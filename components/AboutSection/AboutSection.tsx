import s from './AboutSection.module.scss';

const DIFERENCIAIS = [
  {
    icon: '📍',
    title: 'Endereço Fiscal e Comercial',
    desc:  'O melhor custo-benefício em endereço fiscal em Belém e no Brasil.',
  },
  {
    icon: '🌙',
    title: 'Horário Noturno',
    desc:  'Único coworking em Belém com atendimento das 18h às 22h.',
  },
  {
    icon: '📅',
    title: 'Fins de semana',
    desc:  'Atendimento em feriados e finais de semana, sem interrupções.',
  },
  {
    icon: '⚡',
    title: 'Autoridade no endereço',
    desc:  'Localização nobre em Nazaré — Av. Gen. Deodoro, 1893.',
  },
];

const VALUES = ['Autoridade', 'Praticidade', 'Custo-benefício', 'Flexibilidade'];

export default function AboutSection() {
  return (
    <section id="quem-somos" className={s.section}>
      <div className="container">
        <div className={s.inner}>

          {/* Texto */}
          <div className={s.textCol}>
            <span className={s.eyebrow}>
              <span className={s.line} />
              Quem Somos
            </span>

            <h2 className={s.title}>
              O espaço que dá<br /><em>autoridade</em> ao seu negócio
            </h2>

            <p className={s.body}>
              A <strong>on office</strong> é o único coworking em Belém com horário noturno,
              funcionando das 8h às 22h, incluindo feriados e fins de semana.
              Oferecemos o melhor custo-benefício em <strong>endereço fiscal e comercial</strong>{' '}
              de Belém — uma localização que transmite credibilidade e autoridade para o seu negócio.
            </p>

            <div className={s.values}>
              {VALUES.map(v => (
                <span key={v} className={s.valuePill}>✓ {v}</span>
              ))}
            </div>
          </div>

          {/* Cards de diferenciais */}
          <div className={s.cardsCol}>
            {DIFERENCIAIS.map(({ icon, title, desc }) => (
              <div key={title} className={s.diffCard}>
                <div className={s.diffIcon}>{icon}</div>
                <p className={s.diffTitle}>{title}</p>
                <p className={s.diffDesc}>{desc}</p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
