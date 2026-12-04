export interface MetricItem {
  value: string;
  label: string;
}

export type MachineCategoryId =
  | "pas-carregadeiras"
  | "retroescavadeiras"
  | "tratores-agricolas"
  | "escavadeiras"
  | "caminhoes";

export type CatalogFilterId = "todas" | MachineCategoryId;

export interface CatalogFilterOption {
  id: CatalogFilterId;
  label: string;
}

export interface MachineListing {
  id: string;
  categoryId: MachineCategoryId;
  categoryLabel: string;
  name: string;
  year: number;
  highlights: string[];
  description: string;
  price: string;
  photos: string[];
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

export const CATALOG_FILTER_OPTIONS: CatalogFilterOption[] = [
  { id: "todas", label: "Todas" },
  { id: "pas-carregadeiras", label: "Pás carregadeiras" },
  { id: "retroescavadeiras", label: "Retroescavadeiras" },
  { id: "tratores-agricolas", label: "Tratores agrícolas" },
  { id: "escavadeiras", label: "Escavadeiras" },
  { id: "caminhoes", label: "Caminhões" },
];

export const MACHINE_INVENTORY: MachineListing[] = [
  {
    id: "komatsu-wa200-2021",
    categoryId: "pas-carregadeiras",
    categoryLabel: "Pá carregadeira",
    name: "Komatsu WA200",
    year: 2021,
    highlights: ["Ano 2021", "1.600 horas", "Pneus em ótimo estado"],
    description:
      "Pá carregadeira Komatsu WA200 em estado de nova: apenas 1.600 horas de uso, impecável e totalmente revisada. Pneus em ótimo estado e pronta para trabalhar.",
    price: "R$ 479.990",
    photos: [
      "/images/estoque/komatsu-wa200-2021/01.jpg",
      "/images/estoque/komatsu-wa200-2021/02.jpg",
      "/images/estoque/komatsu-wa200-2021/03.jpg",
      "/images/estoque/komatsu-wa200-2021/04.jpg",
      "/images/estoque/komatsu-wa200-2021/05.jpg",
      "/images/estoque/komatsu-wa200-2021/06.jpg",
    ],
  },
  {
    id: "komatsu-wa200-2012",
    categoryId: "pas-carregadeiras",
    categoryLabel: "Pá carregadeira",
    name: "Komatsu WA200",
    year: 2012,
    highlights: ["Ano 2012", "Mecânica revisada", "Hidráulico perfeito"],
    description:
      "Pá carregadeira Komatsu WA200 muito conservada, com mecânica revisada e sistema hidráulico perfeito. Pronta para trabalhar.",
    price: "R$ 220.000",
    photos: [
      "/images/estoque/komatsu-wa200-2012/01.jpg",
      "/images/estoque/komatsu-wa200-2012/02.jpg",
      "/images/estoque/komatsu-wa200-2012/03.jpg",
      "/images/estoque/komatsu-wa200-2012/04.jpg",
      "/images/estoque/komatsu-wa200-2012/05.jpg",
    ],
  },
  {
    id: "case-721e-2014",
    categoryId: "pas-carregadeiras",
    categoryLabel: "Pá carregadeira",
    name: "Case 721E",
    year: 2014,
    highlights: ["Ano 2014", "11.000 horas", "183 hp", "4x4"],
    description:
      "Motor Case 6,7 L de 6 cilindros turbo, 183 hp, tração 4x4 e 15.026 kg de peso operacional. Articulada, com operação por joystick, 4 pneus novos e pronta para trabalhar.",
    price: "R$ 399.990",
    photos: [
      "/images/estoque/case-721e-2014/01.jpg",
      "/images/estoque/case-721e-2014/02.jpg",
      "/images/estoque/case-721e-2014/03.jpg",
      "/images/estoque/case-721e-2014/04.jpg",
      "/images/estoque/case-721e-2014/05.jpg",
      "/images/estoque/case-721e-2014/06.jpg",
    ],
  },
  {
    id: "john-deere-310l-2020",
    categoryId: "retroescavadeiras",
    categoryLabel: "Retroescavadeira",
    name: "John Deere 310L",
    year: 2020,
    highlights: ["Ano 2020", "4.000 horas", "4x4", "Cabine com ar"],
    description:
      "Toda original, com cabine fechada com ar-condicionado, engate para implementos traseiros e pneus traseiros novos. Excelente estado de conservação.",
    price: "R$ 249.990",
    photos: [
      "/images/estoque/john-deere-310l-2020/01.jpg",
      "/images/estoque/john-deere-310l-2020/02.jpg",
      "/images/estoque/john-deere-310l-2020/03.jpg",
      "/images/estoque/john-deere-310l-2020/04.jpg",
      "/images/estoque/john-deere-310l-2020/05.jpg",
      "/images/estoque/john-deere-310l-2020/06.jpg",
    ],
  },
  {
    id: "john-deere-310k-2014",
    categoryId: "retroescavadeiras",
    categoryLabel: "Retroescavadeira",
    name: "John Deere 310K",
    year: 2014,
    highlights: ["Ano 2014", "7.800 horas", "4x4", "Ar-condicionado"],
    description:
      "Retroescavadeira muito bem conservada e revisada, com tração 4x4 e cabine com ar-condicionado. Pronta para trabalhar.",
    price: "R$ 189.990",
    photos: [
      "/images/estoque/john-deere-310k-2014/01.jpg",
      "/images/estoque/john-deere-310k-2014/02.jpg",
      "/images/estoque/john-deere-310k-2014/03.jpg",
      "/images/estoque/john-deere-310k-2014/04.jpg",
      "/images/estoque/john-deere-310k-2014/05.jpg",
      "/images/estoque/john-deere-310k-2014/06.jpg",
    ],
  },
  {
    id: "case-580n-2014",
    categoryId: "retroescavadeiras",
    categoryLabel: "Retroescavadeira",
    name: "Case 580N",
    year: 2014,
    highlights: ["Ano 2014", "4x4", "Diesel"],
    description:
      "Robusta e confiável, com mecânica forte e sistema hidráulico eficiente. Ideal para obras, terraplenagem, construção civil e serviços em geral.",
    price: "R$ 179.990",
    photos: [
      "/images/estoque/case-580n-2014/01.jpg",
      "/images/estoque/case-580n-2014/02.jpg",
      "/images/estoque/case-580n-2014/03.jpg",
      "/images/estoque/case-580n-2014/04.jpg",
    ],
  },
  {
    id: "valtra-bh154-2020",
    categoryId: "tratores-agricolas",
    categoryLabel: "Trator agrícola",
    name: "Valtra BH154",
    year: 2020,
    highlights: ["Ano 2020", "2.500 horas"],
    description:
      "Trator agrícola em estado de novo, com baixas horas de uso e conservação excelente. Ótima opção para operações agrícolas.",
    price: "R$ 249.990",
    photos: [
      "/images/estoque/valtra-bh154-2020/01.jpg",
      "/images/estoque/valtra-bh154-2020/02.jpg",
      "/images/estoque/valtra-bh154-2020/03.jpg",
      "/images/estoque/valtra-bh154-2020/04.jpg",
      "/images/estoque/valtra-bh154-2020/05.jpg",
      "/images/estoque/valtra-bh154-2020/06.jpg",
    ],
  },
  {
    id: "case-ih-puma-230-2018",
    categoryId: "tratores-agricolas",
    categoryLabel: "Trator agrícola",
    name: "Case IH Puma 230",
    year: 2018,
    highlights: ["Ano 2018", "10.000 horas", "4x4"],
    description:
      "Trator agrícola muito bem conservado, com mecânica forte e robusta e tração 4x4. Pronto para trabalhar.",
    price: "R$ 199.990",
    photos: [
      "/images/estoque/case-ih-puma-230-2018/01.jpg",
      "/images/estoque/case-ih-puma-230-2018/02.jpg",
      "/images/estoque/case-ih-puma-230-2018/03.jpg",
      "/images/estoque/case-ih-puma-230-2018/04.jpg",
      "/images/estoque/case-ih-puma-230-2018/05.jpg",
      "/images/estoque/case-ih-puma-230-2018/06.jpg",
    ],
  },
  {
    id: "caterpillar-320d2-2014",
    categoryId: "escavadeiras",
    categoryLabel: "Escavadeira",
    name: "Caterpillar 320D2",
    year: 2014,
    highlights: ["Ano 2014", "10.300 horas", "Rodantes novos"],
    description:
      "Escavadeira hidráulica em ótimo estado de conservação, totalmente revisada e com rodantes novos. Equipada e pronta para trabalhar.",
    price: "R$ 399.990",
    photos: [
      "/images/estoque/caterpillar-320d2-2014/01.jpg",
      "/images/estoque/caterpillar-320d2-2014/02.jpg",
      "/images/estoque/caterpillar-320d2-2014/03.jpg",
      "/images/estoque/caterpillar-320d2-2014/04.jpg",
      "/images/estoque/caterpillar-320d2-2014/05.jpg",
      "/images/estoque/caterpillar-320d2-2014/06.jpg",
    ],
  },
  {
    id: "vw-13180-bau-2022",
    categoryId: "caminhoes",
    categoryLabel: "Caminhão",
    name: "Volkswagen 13.180 Baú Trucado",
    year: 2022,
    highlights: ["Ano 2022", "340.000 km", "Pneus novos"],
    description:
      "Caminhão baú trucado sem detalhes, com pneus novos, câmbio manual e direção hidráulica. IPVA pago, quitado e pronto para trabalhar.",
    price: "R$ 294.990",
    photos: [
      "/images/estoque/vw-13180-bau-2022/01.jpg",
      "/images/estoque/vw-13180-bau-2022/02.jpg",
      "/images/estoque/vw-13180-bau-2022/03.jpg",
      "/images/estoque/vw-13180-bau-2022/04.jpg",
      "/images/estoque/vw-13180-bau-2022/05.jpg",
      "/images/estoque/vw-13180-bau-2022/06.jpg",
      "/images/estoque/vw-13180-bau-2022/07.jpg",
      "/images/estoque/vw-13180-bau-2022/08.jpg",
      "/images/estoque/vw-13180-bau-2022/09.jpg",
      "/images/estoque/vw-13180-bau-2022/10.jpg",
      "/images/estoque/vw-13180-bau-2022/11.jpg",
      "/images/estoque/vw-13180-bau-2022/12.jpg",
      "/images/estoque/vw-13180-bau-2022/13.jpg",
      "/images/estoque/vw-13180-bau-2022/14.jpg",
      "/images/estoque/vw-13180-bau-2022/15.jpg",
      "/images/estoque/vw-13180-bau-2022/16.jpg",
      "/images/estoque/vw-13180-bau-2022/17.jpg",
      "/images/estoque/vw-13180-bau-2022/18.jpg",
      "/images/estoque/vw-13180-bau-2022/19.jpg",
    ],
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
