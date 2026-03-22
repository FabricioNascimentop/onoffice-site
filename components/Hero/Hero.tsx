import s from './Hero.module.scss';
import SearchBar from '../SearchBar/SearchBar';

const STATS = [
  { value: '5+',   label: 'Tipos de espaço'     },
  { value: '18h',  label: 'Horário noturno'      },
  { value: '300M', label: 'Internet fibra'       },
  { value: 'Nazaré', label: 'Localização nobre'  },
];

export default function Hero() {
  return (
    <section className={s.hero}>
      <div className={s.bgShapes} />

      <div className={s.content}>
        <span className={s.eyebrow}>
          <svg width="10" height="10" viewBox="0 0 10 10">
            <circle cx="5" cy="5" r="5" fill="currentColor" />
          </svg>
          Coworking · Belém–PA
        </span>

        <h1 className={s.heading}>
          O espaço ideal<br />para <em>crescer</em>
        </h1>

        <p className={s.subheading}>
          Salas privativas, salas de reunião e estações de trabalho com
          endereço fiscal e comercial no coração de Belém.
        </p>

        <div className={s.stats}>
          {STATS.map(({ value, label }) => (
            <div key={label} className={s.stat}>
              <span className={s.statValue}>{value}</span>
              <span className={s.statLabel}>{label}</span>
            </div>
          ))}
        </div>

        <div className={s.searchSlot}>
          <SearchBar />
        </div>
      </div>

      <div className={s.scrollCue}>
        <div className={s.scrollLine} />
        scroll
      </div>
    </section>
  );
}
