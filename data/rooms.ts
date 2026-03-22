import { RoomCardProps } from '../components/RoomCard/RoomCard';

// ---- Tipos estendidos para a página de venda ----

export interface Testimonial {
  name:     string;
  role:     string;
  text:     string;
  rating:   number;
  initials: string;
}

export interface FaqItem {
  question: string;
  answer:   string;
}

export interface RoomPageData extends RoomCardProps {
  slug:         string;          // URL param — gerado a partir do title
  headline:     string;          // frase de impacto para o hero da página
  description:  string;          // parágrafo de venda
  images:       SlideImage[];    // galeria do slider
  amenities:    string[];        // lista de comodidades detalhadas
  testimonials: Testimonial[];
  faqs:         FaqItem[];
  rating:       number;          // 0–5
  reviewCount:  number;
  weeklyBookings: number;        // para urgência ("X reservas esta semana")
  schedule:     string;          // horários de funcionamento
  address:      string;
}

export interface SlideImage {
  // Usamos gradientes CSS como placeholder (sem imagens reais no repositório).
  // Em produção, troque por URLs reais.
  gradient: string;
  label:    string;
}

// ---- Dados das salas ----

const BENEFITS_BASE = [
  { icon: '📶', label: 'Internet 300 Mbps' },
  { icon: '🪑', label: 'Mobília + AC'      },
  { icon: '☕', label: 'Água e café'        },
  { icon: '🔒', label: 'Seg. eletrônica 24h' },
];

export const ROOMS: RoomPageData[] = [
  {
    slug:     'sala-de-atendimento',
    title:    'Sala de Atendimento',
    headline: 'Atendimentos profissionais num espaço que transmite credibilidade',
    description:
      'Projetada para médicos, psicólogos, advogados e qualquer profissional que precise de privacidade e conforto. ' +
      'Com TV, banheiro privativo opcional e maca hospitalar sob demanda, é a sala mais completa para atendimentos individuais em Belém.',
    capacity: 4,
    badge:    'Mais Vendido',
    images: [
      { gradient: 'linear-gradient(135deg,#1e3520 0%,#2e5530 50%,#1a2e1a 100%)', label: 'Visão geral' },
      { gradient: 'linear-gradient(135deg,#1a2820 0%,#3a5a40 50%,#1e3020 100%)', label: 'Detalhe da mesa' },
      { gradient: 'linear-gradient(135deg,#162218 0%,#284830 50%,#1a2c1a 100%)', label: 'Banheiro privativo' },
    ],
    features: [
      'Perfeita para <strong>atendimentos de saúde</strong>, jurídicos e terapêuticos',
      'TV e <strong>banheiro privativo</strong> incluso',
      '<em>Maca hospitalar</em> disponível como adicional',
      '<strong>Localização nobre</strong> — Av. Gen. Deodoro, 1893 · Nazaré',
    ],
    amenities: [
      'Mesa de atendimento + cadeiras ergonômicas',
      'TV Smart 43"',
      'Banheiro privativo',
      'Maca hospitalar (adicional +R$20)',
      'Frigobar (água e refrigerantes)',
      'Máquina de café expresso',
      'Ar-condicionado split',
      'Internet fibra 300 Mbps',
      'Câmera de segurança 24h',
      'Entrada independente',
    ],
    prices: [
      { label: 'Avulso',     value: 'R$55/h',  sub: undefined          },
      { label: 'Pacote 5h',  value: 'R$50/h',  sub: 'R$250 total'      },
      { label: 'Pacote 10h', value: 'R$40/h',  sub: 'R$400 total', featured: true },
    ],
    benefits: BENEFITS_BASE,
    rating: 4.9,
    reviewCount: 87,
    weeklyBookings: 23,
    schedule: 'Manhã 8h–13h · Tarde 13h–18h · Noite 18h–22h',
    address:  'Av. Generalíssimo Deodoro, 1893 · Nazaré · Belém–PA',
    testimonials: [
      {
        name: 'Dra. Mariana Costa',
        role: 'Psicóloga Clínica',
        text: 'O espaço é impecável. Meus pacientes adoram o ambiente e a localização dá muita credibilidade ao consultório.',
        rating: 5,
        initials: 'MC',
      },
      {
        name: 'Dr. Paulo Henrique',
        role: 'Médico Clínico Geral',
        text: 'Custo-benefício imbatível. Uso o pacote de 10 horas todo mês e nunca tive problemas. Recomendo muito.',
        rating: 5,
        initials: 'PH',
      },
      {
        name: 'Tatiane Figueiredo',
        role: 'Advogada OAB/PA',
        text: 'Endereço nobre, sala bem equipada e atendimento ótimo. Perfeito para receber clientes de alto padrão.',
        rating: 5,
        initials: 'TF',
      },
    ],
    faqs: [
      {
        question: 'Posso trazer meu próprio equipamento médico?',
        answer: 'Sim. A sala possui tomadas trifásicas e espaço adequado para equipamentos de pequeno e médio porte.',
      },
      {
        question: 'A maca hospitalar é cobrada por hora ou por sessão?',
        answer: 'O adicional da maca é de R$20 fixo independente do número de horas reservadas.',
      },
      {
        question: 'O banheiro é compartilhado?',
        answer: 'Não. A Sala de Atendimento tem banheiro exclusivo, acessível apenas por você e seus pacientes.',
      },
      {
        question: 'Posso usar o endereço fiscal?',
        answer: 'Sim. A ON Office oferece endereço fiscal e comercial. Consulte nossos planos de coworking para detalhes.',
      },
    ],
  },

  {
    slug:     'sala-de-reuniao',
    title:    'Sala de Reunião',
    headline: 'Reuniões corporativas que impressionam desde a primeira visita',
    description:
      'Com capacidade para até 12 pessoas, TV 55" e quadro branco digital, esta sala foi feita para times que precisam ' +
      'de foco, produtividade e uma localização que transmita profissionalismo. Ideal para pitches, workshops e reuniões executivas.',
    capacity: 12,
    images: [
      { gradient: 'linear-gradient(135deg,#1a2e22 0%,#2a4a32 50%,#162618 100%)', label: 'Mesa de reunião' },
      { gradient: 'linear-gradient(135deg,#182620 0%,#304838 50%,#1e3228 100%)', label: 'TV e quadro branco' },
      { gradient: 'linear-gradient(135deg,#1c2e24 0%,#3a5540 50%,#182818 100%)', label: 'Visão completa' },
    ],
    features: [
      'Perfeita para <strong>reuniões corporativas</strong>, pitches e workshops',
      'TV 55" e <em>quadro branco</em> incluso',
      'Mesa executiva para <strong>até 12 pessoas</strong>',
      '<strong>Localização nobre</strong> — Av. Gen. Deodoro, 1893 · Nazaré',
    ],
    amenities: [
      'Mesa executiva para 12 pessoas',
      'TV Smart 55" com HDMI',
      'Quadro branco magnético',
      'Sistema de videoconferência',
      'Frigobar e serviço de café',
      'Ar-condicionado split potente',
      'Internet fibra dedicada 300 Mbps',
      'Câmera de segurança 24h',
      'Iluminação regulável',
      'Cabide e espaço para malas',
    ],
    prices: [
      { label: 'Avulso',     value: 'R$70/h',  sub: undefined          },
      { label: 'Pacote 5h',  value: 'R$60/h',  sub: 'R$300 total'      },
      { label: 'Pacote 10h', value: 'R$50/h',  sub: 'R$500 total', featured: true },
    ],
    benefits: BENEFITS_BASE,
    rating: 4.8,
    reviewCount: 64,
    weeklyBookings: 19,
    schedule: 'Manhã 8h–13h · Tarde 13h–18h · Noite 18h–22h',
    address:  'Av. Generalíssimo Deodoro, 1893 · Nazaré · Belém–PA',
    testimonials: [
      {
        name: 'Ricardo Almeida',
        role: 'CEO — Startup de Tecnologia',
        text: 'Fiz meu pitch de captação aqui. O espaço passa muito profissionalismo e os investidores adoraram a localização.',
        rating: 5,
        initials: 'RA',
      },
      {
        name: 'Fernanda Lopes',
        role: 'Gerente de RH',
        text: 'Usamos mensalmente para reuniões de liderança. Sempre impecável, pontual no acesso e café ótimo.',
        rating: 5,
        initials: 'FL',
      },
      {
        name: 'Bruno Magalhães',
        role: 'Consultor Empresarial',
        text: 'Melhor custo-benefício que encontrei em Belém para reuniões com clientes. A TV e o quadro branco fazem toda diferença.',
        rating: 4,
        initials: 'BM',
      },
    ],
    faqs: [
      {
        question: 'A TV tem espelhamento de tela?',
        answer: 'Sim. A TV suporta HDMI, Chromecast e espelhamento via Miracast para a maioria dos dispositivos.',
      },
      {
        question: 'Posso reservar por menos de 1 hora?',
        answer: 'A reserva mínima é de 1 hora. Para reservas avulsas, o valor é proporcional ao pacote contratado.',
      },
      {
        question: 'É possível levar bebidas e lanches?',
        answer: 'Sim. Além do café e água inclusos, você pode trazer seus próprios itens. Temos frigobar disponível.',
      },
    ],
  },

  {
    slug:     'sala-de-aula',
    title:    'Sala de Aula',
    headline: 'O ambiente perfeito para aulas e treinamentos que geram resultados',
    description:
      'Capacidade para 27 alunos, projetor de alta resolução, quadro branco e ar-condicionado potente. ' +
      'Ideal para cursos livres, graduações, pós-graduações e treinamentos corporativos. ' +
      'Localização central em Nazaré garante fácil acesso por transporte público.',
    capacity: 27,
    images: [
      { gradient: 'linear-gradient(135deg,#1a2c20 0%,#304835 50%,#1a2c1a 100%)', label: 'Visão geral da sala' },
      { gradient: 'linear-gradient(135deg,#162818 0%,#2a4a2a 50%,#1e3020 100%)', label: 'Projetor e quadro' },
      { gradient: 'linear-gradient(135deg,#1e3022 0%,#3a5540 50%,#182818 100%)', label: 'Fileiras de cadeiras' },
    ],
    features: [
      'Ideal para <strong>cursos, graduações</strong> e pós-graduações',
      '<strong>Projetor Full HD</strong> e quadro branco incluso',
      'Capacidade para <em>até 27 pessoas</em>',
      '<strong>Localização nobre</strong> — Av. Gen. Deodoro, 1893 · Nazaré',
    ],
    amenities: [
      '27 cadeiras universitárias ergonômicas',
      'Projetor Full HD + tela de projeção',
      'Quadro branco 2m × 1m',
      'Mesa e cadeira para instrutor',
      'Ponteiro laser incluso',
      'Frigobar + serviço de café',
      'Ar-condicionado split 24.000 BTU',
      'Internet fibra 300 Mbps',
      'Câmera de segurança 24h',
      'Tomadas em todas as fileiras',
    ],
    prices: [
      { label: 'Avulso',     value: 'R$85/h',  sub: undefined          },
      { label: 'Pacote 5h',  value: 'R$75/h',  sub: 'R$375 total'      },
      { label: 'Pacote 10h', value: 'R$65/h',  sub: 'R$650 total', featured: true },
    ],
    benefits: BENEFITS_BASE,
    rating: 4.9,
    reviewCount: 112,
    weeklyBookings: 31,
    schedule: 'Manhã 8h–13h · Tarde 13h–18h · Noite 18h–22h',
    address:  'Av. Generalíssimo Deodoro, 1893 · Nazaré · Belém–PA',
    testimonials: [
      {
        name: 'Prof. André Monteiro',
        role: 'Professor — Pós-Graduação',
        text: 'Excelente estrutura. O projetor é de ótima qualidade e o ar-condicionado deixa o ambiente sempre agradável. Meus alunos adoram.',
        rating: 5,
        initials: 'AM',
      },
      {
        name: 'Juliana Tavares',
        role: 'Diretora de T&D',
        text: 'Já realizamos mais de 10 treinamentos corporativos aqui. Espaço impecável, equipe atenciosa e localização central.',
        rating: 5,
        initials: 'JT',
      },
      {
        name: 'Carlos Eduardo',
        role: 'Instrutor de Cursos Livres',
        text: 'Preço justo, espaço bem mantido e tomadas em todos os lugares. Facilita muito para turmas que trazem notebooks.',
        rating: 5,
        initials: 'CE',
      },
    ],
    faqs: [
      {
        question: 'O projetor tem saída HDMI?',
        answer: 'Sim. O projetor possui entrada HDMI, VGA e USB. Adaptadores USB-C e Mini DisplayPort também disponíveis.',
      },
      {
        question: 'Posso usar a sala no fim de semana?',
        answer: 'Sim. A ON Office funciona em feriados e fins de semana — um dos únicos coworkings em Belém a oferecer isso.',
      },
      {
        question: 'Há estacionamento próximo?',
        answer: 'Sim. Há um estacionamento conveniado a 50m da entrada e diversas opções nas ruas adjacentes.',
      },
      {
        question: 'Posso servir lanche para a turma?',
        answer: 'Claro. Você pode contratar o serviço de coffee break com a ON Office ou trazer seus próprios itens.',
      },
    ],
  },

  {
    slug:     'segundo-andar',
    title:    'Segundo Andar',
    headline: 'Grandes eventos e treinamentos numa localização que impressiona',
    description:
      'O maior espaço da ON Office, com capacidade para 40 pessoas, projetor, TV e configuração flexível de mobiliário. ' +
      'Perfeito para eventos corporativos, palestras, hackathons e grandes turmas. ' +
      'O ambiente mais versátil de Belém para quem precisa de escala sem abrir mão de qualidade.',
    capacity: 40,
    badge:    'Maior Espaço',
    images: [
      { gradient: 'linear-gradient(135deg,#1c3224 0%,#346040 50%,#1a2c1c 100%)', label: 'Visão panorâmica' },
      { gradient: 'linear-gradient(135deg,#182a1e 0%,#2e5238 50%,#1a2e1e 100%)', label: 'Projetor e palco' },
      { gradient: 'linear-gradient(135deg,#1e3428 0%,#3c6044 50%,#1c3022 100%)', label: 'Configuração eventos' },
    ],
    features: [
      'Perfeito para <strong>grandes treinamentos</strong> e eventos corporativos',
      '<strong>Projetor Full HD</strong> e TV incluso',
      '<em>Mobiliário configurável</em> — auditório, workshop ou sala',
      '<strong>Localização nobre</strong> — Av. Gen. Deodoro, 1893 · Nazaré',
    ],
    amenities: [
      'Até 40 cadeiras configuráveis',
      'Projetor Full HD + tela grande',
      'TV 65" para apresentações auxiliares',
      'Mesa de presidium',
      'Sistema de som com microfone',
      'Coffee break disponível (adicional)',
      'Frigobar + serviço de café',
      'Ar-condicionado split 36.000 BTU',
      'Internet fibra 300 Mbps',
      'Câmera de segurança 24h',
    ],
    prices: [
      { label: 'Avulso',     value: 'R$130/h', sub: undefined           },
      { label: 'Pacote 5h',  value: 'R$115/h', sub: 'R$500 total'       },
      { label: 'Pacote 10h', value: 'R$99/h',  sub: 'R$990 total', featured: true },
    ],
    benefits: BENEFITS_BASE,
    rating: 4.8,
    reviewCount: 56,
    weeklyBookings: 14,
    schedule: 'Manhã 8h–13h · Tarde 13h–18h · Noite 18h–22h',
    address:  'Av. Generalíssimo Deodoro, 1893 · Nazaré · Belém–PA',
    testimonials: [
      {
        name: 'Diego Nogueira',
        role: 'Fundador — Comunidade Empreendedora',
        text: 'Realizamos nosso maior evento do ano aqui. 38 pessoas, slides rodando perfeitamente e equipe super prestativa.',
        rating: 5,
        initials: 'DN',
      },
      {
        name: 'Profa. Silvia Bentes',
        role: 'Coordenadora de MBA',
        text: 'Usamos mensalmente para os módulos presenciais. Espaço adequado, som bom e localização muito acessível para nossos alunos.',
        rating: 5,
        initials: 'SB',
      },
      {
        name: 'Marcos Vinicius',
        role: 'Gerente de Operações',
        text: 'Melhor opção em Belém para grandes treinamentos. Preço competitivo e qualidade superior ao que encontrei em hotéis.',
        rating: 4,
        initials: 'MV',
      },
    ],
    faqs: [
      {
        question: 'O mobiliário pode ser reconfigurado?',
        answer: 'Sim. Podemos configurar em auditório, mesas de workshop ou U-shape. A equipe monta antes da sua chegada sem custo adicional.',
      },
      {
        question: 'O sistema de som inclui microfone?',
        answer: 'Sim. Há um microfone de lapela e um microfone sem fio incluso. Para mais microfones, consulte disponibilidade.',
      },
      {
        question: 'Posso contratar coffee break?',
        answer: 'Sim. Oferecemos pacotes de coffee break que podem ser adicionados à sua reserva. Entre em contato para valores.',
      },
      {
        question: 'Há acessibilidade para cadeirantes?',
        answer: 'Sim. O Segundo Andar possui acesso por rampa e o banheiro adaptado está disponível no mesmo piso.',
      },
    ],
  },
];

// ---- Helper: busca por slug ----
export function getRoomBySlug(slug: string): RoomPageData | undefined {
  return ROOMS.find(r => r.slug === slug);
}

// ---- Helper: todos os slugs (para getStaticPaths) ----
export function getAllRoomSlugs(): string[] {
  return ROOMS.map(r => r.slug);
}
