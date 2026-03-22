import s from './RoomCard.module.scss';

export interface PriceOption {
  label: string;
  value: string;
  sub?: string;
  featured?: boolean;
}

export interface Benefit {
  icon: string;
  label: string;
}

export interface RoomCardProps {
  title: string;
  capacity: number;
  imageSrc?: string;
  badge?: string;
  features: string[];
  prices: PriceOption[];
  benefits: Benefit[];
  icon?: React.ReactNode;
  href?: string;
}

// Ícone padrão do tipo de sala
function DefaultIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3" width="20" height="14" rx="2"/>
      <line x1="8" y1="21" x2="16" y2="21"/>
      <line x1="12" y1="17" x2="12" y2="21"/>
    </svg>
  );
}

export default function RoomCard({
  title,
  capacity,
  imageSrc,
  badge,
  features,
  prices,
  benefits,
  icon,
  href
}: RoomCardProps) {
  return (
    <article className={s.card}>
      {/* Imagem */}
      <div className={s.imageWrap}>
        {imageSrc ? (
          <img src={imageSrc} alt={title} className={s.image} />
        ) : (
          <div className={s.imageFallback}>
            <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="3" y="3" width="18" height="18" rx="3"/>
              <circle cx="8.5" cy="8.5" r="1.5"/>
              <path d="M21 15l-5-5L5 21"/>
            </svg>
          </div>
        )}

        {badge && <span className={s.badge}>⭐ {badge}</span>}

        <div className={s.capacityPill}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
            <circle cx="9" cy="7" r="4"/>
            <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
            <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
          </svg>
          Até <span>{capacity}</span> pessoas
        </div>
      </div>

      {/* Corpo */}
      <div className={s.body}>
        {/* Título */}
        <div className={s.titleRow}>
          <div className={s.typeIcon}>
            {icon ?? <DefaultIcon />}
          </div>
          <h3 className={s.title}>{title}</h3>
        </div>

        {/* Features */}
        <ul className={s.features}>
          {features.map((f, i) => (
            <li key={i} className={s.featureItem} dangerouslySetInnerHTML={{ __html: f }} />
          ))}
        </ul>

        {/* Preços */}
        <div className={s.prices}>
          {prices.map((p, i) => (
            <div key={i} className={`${s.priceCard} ${p.featured ? s.featured : ''}`}>
              <span className={s.priceLabel}>{p.label}</span>
              <span className={s.priceValue}>{p.value}</span>
              {p.sub && <span className={s.priceSub}>{p.sub}</span>}
            </div>
          ))}
        </div>

        {/* Benefícios */}
        <div className={s.benefits}>
          {benefits.map((b, i) => (
            <div key={i} className={s.benefitItem}>
              <div className={s.benefitIcon}>{b.icon}</div>
              <span className={s.benefitLabel}>{b.label}</span>
            </div>
          ))}
        </div>

        {/* CTA */}
        <a href={`rooms/${href}`} className={s.cta}>
          Reservar este espaço
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="5" y1="12" x2="19" y2="12"/>
            <polyline points="12 5 19 12 12 19"/>
          </svg>
        </a>
      </div>
    </article>
  );
}
