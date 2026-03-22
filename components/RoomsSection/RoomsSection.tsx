import s from './RoomsSection.module.scss';
import RoomCard, { RoomCardProps } from '../RoomCard/RoomCard';

const BENEFITS_BASE = [
  { icon: '📶', label: 'Internet 300M' },
  { icon: '🪑', label: 'Mobília AC'    },
  { icon: '☕', label: 'Água e café'   },
  { icon: '🔒', label: 'Seg. 24h'      },
];

const ROOMS: RoomCardProps[] = [
  {
    title:    'Sala de Atendimento',
    capacity: 4,
    badge:    'Mais Vendido',
    features: [
      'Perfeita para <strong>atendimentos de saúde</strong> e <em>pequenas reuniões</em>',
      'TV, banheiro privativo e <strong>maca hospitalar</strong> (adicional)',
      'Localização nobre — Av. Gen. Deodoro, 1893',
    ],
    prices: [
      { label: 'Avulso',        value: 'R$55/h'        },
      { label: 'Pacote 5h',     value: 'R$50/h', sub: 'R$250 total' },
      { label: 'Pacote 10h',    value: 'R$40/h', sub: 'R$400 total', featured: true },
    ],
    benefits: BENEFITS_BASE,
    href:'sala-de-atendimento'
  },
  {
    title:    'Sala de Reunião',
    capacity: 12,
    features: [
      'Perfeita para <strong>reuniões corporativas</strong> e pequenas aulas em grupo',
      '<strong>TV</strong> e quadro branco',
      'Localização nobre — Av. Gen. Deodoro, 1893',
    ],
    prices: [
      { label: 'Avulso',     value: 'R$70/h'                       },
      { label: 'Pacote 5h',  value: 'R$60/h', sub: 'R$300 total'  },
      { label: 'Pacote 10h', value: 'R$50/h', sub: 'R$500 total', featured: true },
    ],
    benefits: BENEFITS_BASE,
    href:'sala-de-reuniao'
  },
  {
    title:    'Sala de Aula',
    capacity: 27,
    features: [
      'Ideal para <strong>treinamentos corporativos</strong> e cursos de graduação',
      '<strong>Projetor</strong> e quadro branco incluso',
      '<em>Localização nobre</em> — Av. Gen. Deodoro, 1893',
    ],
    prices: [
      { label: 'Avulso',     value: 'R$85/h'                       },
      { label: 'Pacote 5h',  value: 'R$75/h', sub: 'R$375 total'  },
      { label: 'Pacote 10h', value: 'R$65/h', sub: 'R$650 total', featured: true },
    ],
    benefits: BENEFITS_BASE,
    href: 'sala-de-aula'
  },
  {
    title:    'Segundo Andar',
    capacity: 40,
    features: [
      'Perfeito para <strong>grandes treinamentos</strong> e eventos corporativos',
      '<strong>Projetor e TV</strong> inclusos',
      '<em>Localização nobre</em> — Av. Gen. Deodoro, 1893',
    ],
    prices: [
      { label: 'Avulso',     value: 'R$130/h'                       },
      { label: 'Pacote 5h',  value: 'R$115/h', sub: 'R$500 total'  },
      { label: 'Pacote 10h', value: 'R$99/h',  sub: 'R$990 total', featured: true },
    ],
    benefits: BENEFITS_BASE,
    href:'segundo-andar',
  },
];

export default function RoomsSection() {
  return (
    <section id="espacos" className={s.section}>
      <div className="container">
        <header className={s.header}>
          <span className={s.eyebrow}>
            <span className={s.line} />
            Nossos Espaços
            <span className={s.line} />
          </span>
          <h2 className={s.title}>
            Encontre o <em>espaço ideal</em>
          </h2>
          <p className={s.subtitle}>
            De atendimentos individuais a grandes treinamentos,
            temos o ambiente perfeito para cada necessidade.
          </p>
        </header>

        <div className={s.grid}>
          {ROOMS.map(room => (
            <RoomCard key={room.title} {...room} />
          ))}
        </div>
      </div>
    </section>
  );
}
