import s from './PlansSection.module.scss';
import PlanCard from '../PlanCard/PlanCard';
import PLANS from '../../data/plans';

export default function PlansSection() {
  return (
    <section id="planos-fiscal" className={s.section}>
      <div className="container">
        <header className={s.header}>
          <span className={s.eyebrow}>Planos de Endereço Fiscal</span>
          <h2 className={s.title}>
            Escolha o plano <em>ideal</em><br />para o seu negócio
          </h2>
          <p className={s.subtitle}>
            Endereço fiscal e comercial em Nazaré — Belém–PA.
            Documentação liberada em minutos, sem burocracia.
          </p>
        </header>

        <div className={s.grid}>
          {PLANS.map(plan => (
            <PlanCard key={plan.id} plan={plan} />
          ))}
        </div>

        <p className={s.note}>
          Todos os planos incluem contrato formalizado e documentação para órgãos fiscais.{' '}
          <a href="#quem-somos">Dúvidas? Fale com a equipe.</a>
        </p>
      </div>
    </section>
  );
}
