// ---- Tipos ----

export interface PlanFeature {
  text:      string;
  included:  boolean;  // true = incluso, false = não incluso / tachado
}

export interface PlanData {
  id:          string;
  name:        string;
  tagline:     string;       // ex: "Para quem está abrindo empresa"
  price:       number;       // valor mensal em R$
  billingNote?: string;      // ex: "cobrado anualmente"
  badge?:      string;       // ex: "Mais Popular"
  features:    PlanFeature[];
  ctaLabel:    string;
  ctaHref:     string;
  highlighted: boolean;      // coluna em destaque (borda neon)
}

// ---- Dados ----

const PLANS: PlanData[] = [
  {
    id:       'starter',
    name:     'Starter',
    tagline:  'Para quem está abrindo ou regularizando empresa',
    price:    79,
    badge:    undefined,
    features: [
      { text: 'Endereço Fiscal para CNPJ',           included: true  },
      { text: 'Endereço Comercial para divulgação',  included: true  },
      { text: 'Recebimento de correspondências',     included: true  },
      { text: 'Notificação por e-mail/WhatsApp',     included: true  },
      { text: 'Acesso às salas de reunião',          included: false },
      { text: 'Inscrição Estadual (IE)',             included: false },
      { text: 'Desconto em salas (até 10%)',         included: false },
    ],
    ctaLabel:    'Contratar Starter',
    ctaHref:     '#contratar',
    highlighted: false,
  },
  {
    id:       'silver',
    name:     'Silver',
    tagline:  'Para profissionais PJ que precisam de estrutura',
    price:    249,
    badge:    'Mais Popular',
    features: [
      { text: 'Endereço Fiscal para CNPJ',           included: true },
      { text: 'Endereço Comercial para divulgação',  included: true },
      { text: 'Recebimento de correspondências',     included: true },
      { text: 'Notificação por e-mail/WhatsApp',     included: true },
      { text: '4h/mês em salas privativas',          included: true },
      { text: 'Inscrição Estadual (IE)',             included: false },
      { text: 'Desconto em salas de 10%',            included: true },
    ],
    ctaLabel:    'Contratar Silver',
    ctaHref:     '#contratar',
    highlighted: true,
  },
  {
    id:       'gold',
    name:     'Gold',
    tagline:  'Para empresas que recebem clientes e precisam de IE',
    price:    499,
    badge:    undefined,
    features: [
      { text: 'Endereço Fiscal para CNPJ',                    included: true },
      { text: 'Endereço Comercial para divulgação',           included: true },
      { text: 'Recebimento de correspondências',              included: true },
      { text: 'Notificação por e-mail/WhatsApp',              included: true },
      { text: 'Reservas mensais ilimitadas (até 1h/dia)',     included: true },
      { text: 'Inscrição Estadual (IE) inclusa',              included: true },
      { text: 'Desconto em salas de 20%',                     included: true },
    ],
    ctaLabel:    'Contratar Gold',
    ctaHref:     '#contratar',
    highlighted: false,
  },
];

export default PLANS;
