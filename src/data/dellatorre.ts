export interface MetricItem {
  value: string;
  label: string;
}

export type CatalogCategoryId =
  | "pas-carregadeiras"
  | "retroescavadeiras"
  | "linha-pesada"
  | "tratores-compactos"
  | "caminhoes-carretas"
  | "trocas-oportunidades";

export interface MachineListing {
  id: string;
  badge: string;
  title: string;
  meta: string;
  specs: string[];
  price: string;
  whatsappLabel: string;
  whatsappTopic: string;
}

export interface CatalogCategory {
  id: CatalogCategoryId;
  label: string;
  shortLabel: string;
  description: string;
  items: MachineListing[];
  wildcardTitle: string;
  wildcardDescription: string;
  wildcardCta: string;
  wildcardTopic: string;
}

export interface DifferentialItem {
  title: string;
  description: string;
  highlight?: boolean;
}

export interface StepItem {
  number: string;
  title: string;
  description: string;
}

export interface NegotiationCondition {
  tag: string;
  title: string;
  description: string;
  ctaLabel?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface DeliveryShowcaseItem {
  id: string;
  image: string;
  alt: string;
  badge: string;
  caption: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  context: string;
}

export const COMPANY_LEGAL_NAME = "Dellatorre Máquinas Ltda";
export const COMPANY_CNPJ = "26.864.554/0001-20";
export const WHATSAPP_NUMBER = "5563992362052";
export const WHATSAPP_DISPLAY = "(63) 99236-2052";
export const LANDLINE_DISPLAY = "(63) 3015-2222";
export const INSTAGRAM_HANDLE = "@dellatorre.to";
export const INSTAGRAM_URL = "https://www.instagram.com/dellatorre.to/";
export const BUSINESS_HOURS = "Seg a Sex: 08h às 18h · Sáb: 08h às 13h";
export const YARD_LOCATION_SHORT = "ASR SE 65, TO-050 · Palmas – TO";
export const YARD_LOCATION_FULL =
  "ASR SE 65 (612 Sul), Marginal TO-050, Lote 56 · Palmas/TO";
export const GOOGLE_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=ASR+SE+65+Marginal+TO-050+Lote+56+Palmas+TO";

export const NAV_LINKS = [
  { label: "Estoque", href: "#estoque" },
  { label: "Diferenciais", href: "#diferenciais" },
  { label: "Compra Segura", href: "#compra-segura" },
  { label: "Sobre", href: "#sobre" },
  { label: "Contato", href: "#contato" },
] as const;

export const METRICS: MetricItem[] = [
  {
    value: "2.550 m²",
    label: "de pátio próprio na TO-050",
  },
  {
    value: "+40",
    label: "máquinas e caminhões em pátio",
  },
  {
    value: "Até 50%",
    label: "economia no frete de retorno",
  },
  {
    value: "30 Anos",
    label: "de tradição em Palmas – TO",
  },
];

export const CATALOG_CATEGORIES: CatalogCategory[] = [
  {
    id: "pas-carregadeiras",
    label: "Pás Carregadeiras",
    shortLabel: "Pás Carregadeiras",
    description:
      "Versatilidade para agronegócio, calcário, desmatamento, usinas e construção.",
    items: [
      {
        id: "komatsu-wa200-2021",
        badge: "BAIXO HORÍMETRO",
        title: "Komatsu WA200",
        meta: "Ano 2021 · 1.600 horas",
        specs: [
          "Totalmente revisada e pronta",
          "Cabine fechada com ar",
          "Pneus em excelente estado",
        ],
        price: "R$ 499.990,00",
        whatsappLabel: "Negociar no WhatsApp",
        whatsappTopic: "Pá Carregadeira Komatsu WA200 (2021)",
      },
      {
        id: "case-721-2014",
        badge: "ALTA PRODUTIVIDADE",
        title: "Case 721E / 721",
        meta: "Ano 2014 · Cabine fechada",
        specs: [
          "Força para fazenda e britagem",
          "Hidráulica e transmissão revisadas",
          "Ar-condicionado operacional",
        ],
        price: "R$ 320.000,00",
        whatsappLabel: "Negociar no WhatsApp",
        whatsappTopic: "Pá Carregadeira Case 721E / 721 (2014)",
      },
      {
        id: "fiatallis-fr12-1996",
        badge: "MECÂNICA RESTAURADA",
        title: "Fiatallis FR12 (4x4)",
        meta: "Ano 1996 · 13 Toneladas",
        specs: [
          "Motor MWM 6 cil. e câmbio novos",
          "4 pneus novos e pintura nova",
          "Manutenção simples sem eletrônica",
        ],
        price: "R$ 190.000,00",
        whatsappLabel: "Negociar no WhatsApp",
        whatsappTopic: "Pá Carregadeira Fiatallis FR12 Restaurada (1996)",
      },
    ],
    wildcardTitle: "Procurando outro modelo ou ano?",
    wildcardDescription:
      "Recebemos unidades Cat, Komatsu, Case, Volvo e XCMG toda semana no pátio.",
    wildcardCta: "Pedir catálogo do dia",
    wildcardTopic: "Catálogo completo de Pás Carregadeiras disponíveis hoje",
  },
  {
    id: "retroescavadeiras",
    label: "Retroescavadeiras",
    shortLabel: "Retroescavadeiras",
    description:
      "Multiuso para fazendas, construtoras, saneamento e pátios de materiais.",
    items: [
      {
        id: "retro-4x4-cabine-fechada",
        badge: "GIRO RÁPIDO",
        title: "Retroescavadeiras 4x4 Cabine Fechada",
        meta: "Case 580N · Cat 416E/F · JCB 3CX",
        specs: [
          "Tração 4x4 com ar-condicionado",
          "Embuchamento e hidráulica conferidos",
          "Vistoria ao vivo por chamada de vídeo",
        ],
        price: "R$ 240.000 a R$ 310.000",
        whatsappLabel: "Consultar disponíveis",
        whatsappTopic: "Retroescavadeiras 4x4 Cabine Fechada disponíveis hoje",
      },
      {
        id: "retro-4x4-aberta",
        badge: "CUSTO-BENEFÍCIO",
        title: "Retroescavadeiras 4x4 Cabine Aberta",
        meta: "Randon · Case · Caterpillar",
        specs: [
          "Revisadas para obras rurais e valas",
          "Motor e conversor testados no pátio",
          "Aceitamos veículo ou máquina na troca",
        ],
        price: "A partir de R$ 200.000",
        whatsappLabel: "Consultar disponíveis",
        whatsappTopic: "Retroescavadeiras 4x4 Cabine Aberta disponíveis hoje",
      },
    ],
    wildcardTitle: "Giro médio de 3 a 5 dias",
    wildcardDescription:
      "Peça no WhatsApp os vídeos das unidades que acabaram de entrar no pátio.",
    wildcardCta: "Ver vídeos de hoje",
    wildcardTopic: "Vídeos das Retroescavadeiras disponíveis hoje no pátio",
  },
  {
    id: "linha-pesada",
    label: "Linha Amarela Pesada",
    shortLabel: "Linha Pesada",
    description:
      "Patrols, escavadeiras e tratores de esteira para estradas, barragens e terraplenagem.",
    items: [
      {
        id: "fiatallis-fg70-1996",
        badge: "ESTRADAS & TERRAPLENAGEM",
        title: "Motoniveladora Fiatallis FG70",
        meta: "Ano 1996 · Articulada",
        specs: [
          "Mecânica robusta de fácil manutenção",
          "Ideal para estradas de fazenda e obras",
          "Revisada e pronta para embarque",
        ],
        price: "R$ 170.000,00",
        whatsappLabel: "Solicitar vídeo",
        whatsappTopic: "Motoniveladora Fiatallis FG70 (1996)",
      },
      {
        id: "cat-d4-1984",
        badge: "FORÇA BRUTA",
        title: "Trator de Esteira Cat D4",
        meta: "Ano 1984 · Mecânica confiável",
        specs: [
          "Para limpeza de área e represas",
          "Material rodante e hidráulica revisados",
          "Liberado para teste com seu mecânico",
        ],
        price: "R$ 129.990,00",
        whatsappLabel: "Solicitar vídeo",
        whatsappTopic: "Trator de Esteira Caterpillar D4 (1984)",
      },
    ],
    wildcardTitle: "Escavadeiras, Rolos e Outras Patrols",
    wildcardDescription:
      "Consulte disponibilidade imediata de máquinas pesadas Cat, Case e New Holland.",
    wildcardCta: "Consultar linha pesada",
    wildcardTopic: "Estoque de Linha Amarela Pesada (Escavadeiras, Patrols e Rolos)",
  },
  {
    id: "tratores-compactos",
    label: "Tratores & Compactos",
    shortLabel: "Tratores & Minis",
    description:
      "Preparo de solo, plantio, confinamento e agilidade para espaços reduzidos.",
    items: [
      {
        id: "case-maxxum-180",
        badge: "ALTA POTÊNCIA",
        title: "Case IH Maxxum 180 (4x4)",
        meta: "Ano 2012 · 5.000h · 180 cv",
        specs: [
          "Cabinado original com ar",
          "Pronto para grade pesada e plantio",
          "Entrega para todo o país",
        ],
        price: "R$ 219.990,00",
        whatsappLabel: "Ver vídeo e detalhes",
        whatsappTopic: "Trator Agrícola Case IH Maxxum 180 (2012)",
      },
      {
        id: "mini-carregadeiras-2013",
        badge: "BAIXAS HORAS",
        title: "Minicarregadeiras Case SR150 & Terex",
        meta: "Ano 2013 · A partir de 2.800h",
        specs: [
          "Agilidade em obras, galpões e granjas",
          "Baixo consumo e transporte simples",
          "Testadas e revisadas em Palmas",
        ],
        price: "A partir de R$ 109.990,00",
        whatsappLabel: "Consultar unidades",
        whatsappTopic: "Minicarregadeiras Case SR150 / Terex TSR50 (2013)",
      },
    ],
    wildcardTitle: "Outros Tratores e Implementos",
    wildcardDescription:
      "Confira as entradas semanais de John Deere, Valtra, Massey e New Holland.",
    wildcardCta: "Consultar linha agrícola",
    wildcardTopic: "Catálogo completo da linha agrícola e compactos",
  },
  {
    id: "caminhoes-carretas",
    label: "Caminhões & Carretas",
    shortLabel: "Caminhões",
    description:
      "Cavalos mecânicos, caçambas, bicaçambas e utilitários diesel para transporte pesado.",
    items: [
      {
        id: "iveco-stralis-740",
        badge: "CONJUNTO QUITADO",
        title: "Iveco Stralis 740 (6x4) + Bicaçamba",
        meta: "Ano 2008 · Câmbio manual",
        specs: [
          "Traçado 6x4 para minério e calcário",
          "Bicaçamba Noma/Randon em ótimo estado",
          "Negociação completa ou separada",
        ],
        price: "Sob consulta",
        whatsappLabel: "Consultar conjunto",
        whatsappTopic: "Conjunto Iveco Stralis 740 + Bicaçamba (2008)",
      },
      {
        id: "caminhoes-utilitarios-diesel",
        badge: "PESADOS & APOIO",
        title: "Caçambas, Cavalos & Utilitários Diesel",
        meta: "Incluindo Ford Transit 2.2 Diesel",
        specs: [
          "Para logística rural, obra e frete",
          "Linha leve a partir de R$ 90.000",
          "Documentação pronta para transferir",
        ],
        price: "A partir de R$ 90.000,00",
        whatsappLabel: "Ver lista de caminhões",
        whatsappTopic: "Lista de caminhões, caçambas e carretas no pátio",
      },
    ],
    wildcardTitle: "Cavalos trucados e carretas prancha",
    wildcardDescription:
      "Solicite fotos, laudos e condições de pagamento dos caminhões disponíveis.",
    wildcardCta: "Consultar caminhões",
    wildcardTopic: "Estoque completo de caminhões pesados e carretas",
  },
  {
    id: "trocas-oportunidades",
    label: "Trocas & Oportunidades",
    shortLabel: "Oportunidades",
    description:
      "Caminhonetes e veículos de troca revisados, aceitos em negociações do pátio.",
    items: [
      {
        id: "caminhonetes-repasse",
        badge: "PROCEDÊNCIA VERIFICADA",
        title: "Caminhonetes & Utilitários",
        meta: "Hilux · S10 · Ranger · Amarok",
        specs: [
          "Recebidos em negociações de máquinas",
          "Avaliação prévia e histórico claro",
          "Preços competitivos de repasse",
        ],
        price: "Consulte disponibilidade",
        whatsappLabel: "Consultar veículos",
        whatsappTopic: "Caminhonetes e veículos de oportunidade no pátio",
      },
      {
        id: "avaliacao-seu-usado",
        badge: "USE COMO ENTRADA",
        title: "Avaliamos seu Veículo ou Máquina",
        meta: "Negociação direta com os sócios",
        specs: [
          "Aceitamos caminhonetes e carros",
          "Equipamentos menores entram na troca",
          "Avaliação rápida pelo WhatsApp",
        ],
        price: "Resposta no mesmo dia",
        whatsappLabel: "Enviar para avaliação",
        whatsappTopic: "Quero avaliar meu veículo ou máquina para troca",
      },
    ],
    wildcardTitle: "Tem um usado para entrar na troca?",
    wildcardDescription:
      "Envie fotos e ano pelo WhatsApp para avaliação direta com os proprietários.",
    wildcardCta: "Avaliar meu usado",
    wildcardTopic: "Avaliação de veículo ou máquina para troca",
  },
];

export const DIFFERENTIALS: DifferentialItem[] = [
  {
    title: "Pátio próprio de 2.550 m²",
    description:
      "Sede real na Marginal da TO-050 em Palmas, ao lado das maiores concessionárias, de portas abertas.",
  },
  {
    title: "Frete de retorno até 50% menor",
    description:
      "Pranchas em viagem de retorno reduzem o custo de entrega para MATOPIBA, Norte, Nordeste e Centro-Oeste.",
  },
  {
    title: "Vistoria ao vivo por vídeo",
    description:
      "Ligamos a máquina fria em videochamada mostrando motor, hidráulica, embuchamento e pneus em tempo real.",
  },
  {
    title: "Seminovas e mecânicas restauradas",
    description:
      "Opções de baixa hora ou mecânicas clássicas revisadas para quem trabalha longe de assistência eletrônica.",
  },
  {
    title: "Troca por veículos ou máquinas",
    description:
      "Aceitamos caminhonetes e equipamentos menores como parte do pagamento de forma transparente.",
  },
  {
    title: "Bônus: Plano de Manutenção",
    description:
      "Na compra, você recebe guia de manutenção preventiva e controle de banco de horas para o operador.",
    highlight: true,
  },
];

export const STEPS: StepItem[] = [
  {
    number: "01",
    title: "Contato direto",
    description:
      "Fale direto com os proprietários no WhatsApp e receba a indicação exata para a sua operação.",
  },
  {
    number: "02",
    title: "Vídeo ao vivo no pátio",
    description:
      "Mostramos o pátio na TO-050, documentação e a máquina trabalhando em tempo real.",
  },
  {
    number: "03",
    title: "Teste com seu mecânico",
    description:
      "Nosso pátio em Palmas fica aberto para você ou seu mecânico testarem o equipamento.",
  },
  {
    number: "04",
    title: "Contrato PJ e embarque",
    description:
      "Pagamento exclusivo na conta da Dellatorre Máquinas Ltda e embarque otimizado em até 5 dias.",
  },
];

export const SEGMENTS: string[] = [
  "Construção civil",
  "Agronegócio",
  "Calcário & Mineração",
  "Terraplenagem",
];

export const LOGISTICS_ROUTES: string[] = [
  "Tocantins & Goiás",
  "MATOPIBA (MA, PI, BA)",
  "Pará",
  "Mato Grosso & MS",
  "Ceará & Nordeste",
];

export const NEGOTIATION_CONDITIONS: NegotiationCondition[] = [
  {
    tag: "01 · PAGAMENTO & CRÉDITO",
    title: "Compra direta e crédito bancário",
    description:
      "Pagamento à vista (PIX/TED na conta PJ oficial mediante contrato). Financiamento bancário se aplica a seminovas normalmente com até 5 anos de fabricação.",
  },
  {
    tag: "02 · TROCAS",
    title: "Veículo ou máquina na entrada",
    description:
      "Avaliamos caminhonetes (Hilux, S10, Ranger) e máquinas menores para reduzir o desembolso na renovação da sua frota.",
  },
  {
    tag: "03 · CONSIGNAÇÃO",
    title: "Venda com a nossa estrutura",
    description:
      "Deixe seu equipamento no pátio de 2.550 m² na TO-050 e alcance compradores de todo o Brasil sem perder tempo com curiosos.",
    ctaLabel: "Avaliar equipamento →",
  },
];

export const DELIVERY_SHOWCASE: DeliveryShowcaseItem[] = [
  {
    id: "entrega-patio",
    image: "/images/patio-carregadeira.jpg",
    alt: "Pá carregadeira no pátio da Dellatorre na Marginal da TO-050 em Palmas",
    badge: "SEDE PRÓPRIA · TO-050",
    caption: "Pátio físico em Palmas aberto para testes",
  },
  {
    id: "vistoria-tecnica",
    image: "/images/mecanico-vistoria.jpg",
    alt: "Mecânico conferindo motor de máquina pesada",
    badge: "REVISÃO TÉCNICA",
    caption: "Inspeção de motor, câmbio e hidráulica",
  },
  {
    id: "operacao-brasil",
    image: "/images/hero-frota-diversa.jpg",
    alt: "Escavadeira, motoniveladora e caminhão basculante em operação pesada",
    badge: "+90% INTERESTADUAL",
    caption: "Entregas para fazendas e obras no Brasil todo",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "agro-matopiba",
    quote:
      "“Fizemos a vistoria completa por chamada de vídeo direto do pátio em Palmas. A máquina chegou exatamente como combinada.”",
    author: "Operação Agrícola & Calcário",
    context: "Região do MATOPIBA · TO",
  },
  {
    id: "obra-norte",
    quote:
      "“Negociação direta com os donos faz diferença. Levamos nosso mecânico ao pátio, testamos a máquina e fechamos no mesmo dia.”",
    author: "Terraplenagem & Construção",
    context: "Palmas – TO · Entrega interestadual",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "antifraude",
    question:
      "Como ter certeza de que a empresa e o equipamento existem?",
    answer:
      "A Dellatorre Máquinas Ltda (CNPJ 26.864.554/0001-20) tem sede física de 2.550 m² na ASR SE 65 (612 Sul), Marginal da TO-050, em Palmas/TO. Fazemos videochamada ao vivo no pátio, recebemos seu mecânico presencialmente e só aceitamos pagamento na conta PJ oficial.",
  },
  {
    id: "frete-estados",
    question: "Como funciona o frete para outros estados?",
    answer:
      "Mais de 90% das vendas saem para fora do Tocantins. Usamos parcerias de frete de retorno com caminhões prancha que voltariam vazios para a sua região, reduzindo o custo em até 50%.",
  },
  {
    id: "revisao-garantia",
    question: "As máquinas passam por revisão prévia?",
    answer:
      "Sim. Todo equipamento passa por triagem mecânica, hidráulica e estrutural com histórico transparente, teste livre com seu mecânico e plano de manutenção preventiva.",
  },
  {
    id: "pagamento-financiamento",
    question: "Vocês fazem parcelamento próprio ou financiamento?",
    answer:
      "Não parcelamos por boleto ou promissória própria. Trabalhamos com pagamento à vista (PIX/TED PJ), financiamento pelo banco do comprador (para seminovas com até 5 anos) ou trocas.",
  },
  {
    id: "mecanica-vs-seminova",
    question: "Por que escolher entre seminova recente ou mecânica restaurada?",
    answer:
      "Seminovas oferecem ano recente e baixas horas. Já as mecânicas restauradas têm motor, câmbio e hidráulica zerados com manutenção simples — ideais para fazendas onde falta suporte eletrônico.",
  },
  {
    id: "prazo-liberacao",
    question: "Em quanto tempo o equipamento é liberado?",
    answer:
      "Nosso estoque é pronta entrega. Após vistoria aprovada, contrato assinado e compensação na conta PJ, a liberação para embarque ocorre imediatamente (ciclo total médio de 3 a 5 dias).",
  },
];

export const BRAZILIAN_STATES: string[] = [
  "AC",
  "AL",
  "AP",
  "AM",
  "BA",
  "CE",
  "DF",
  "ES",
  "GO",
  "MA",
  "MT",
  "MS",
  "MG",
  "PA",
  "PB",
  "PR",
  "PE",
  "PI",
  "RJ",
  "RN",
  "RS",
  "RO",
  "RR",
  "SC",
  "SP",
  "SE",
  "TO",
];
