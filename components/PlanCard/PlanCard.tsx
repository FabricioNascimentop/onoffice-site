import s from './PlanCard.module.scss';
import { PlanData } from '../../data/plans';

interface Props {
  plan: PlanData;
}

export default function PlanCard({ plan }: Props) {
  return (
    <article className={`${s.card} ${plan.highlighted ? s.highlighted : ''}`}>

      {/* Badge "Mais Popular" */}
      {plan.badge && (
        <div className={s.badgeWrap}>
          <span className={s.badge}>⭐ {plan.badge}</span>
        </div>
      )}

      {/* Header */}
      <div className={s.header}>
        <h3 className={s.name}>{plan.name}</h3>
        <p className={s.tagline}>{plan.tagline}</p>
      </div>

      {/* Preço */}
      <div className={s.priceBlock}>
        <span className={s.currency}>R$</span>
        <span className={s.price}>{plan.price}</span>
        <span className={s.period}>/mês</span>
      </div>

      {/* Divisor */}
      <div className={s.divider} />

      {/* Features */}
      <ul className={s.features}>
        {plan.features.map((f, i) => (
          <li key={i} className={`${s.feature} ${f.included ? s.included : s.excluded}`}>
            <span className={s.featureIcon}>
              {f.included ? (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
              ) : (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              )}
            </span>
            <span className={s.featureText}>{f.text}</span>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <a href={plan.ctaHref} className={`${s.cta} ${plan.highlighted ? s.ctaHighlighted : ''}`}>
        {plan.ctaLabel}
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
        </svg>
      </a>
    </article>
  );
}
