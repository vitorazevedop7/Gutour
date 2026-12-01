/**
 * Catálogo de viagens da GUTOUR.
 *
 * Toda a home (cards) e as páginas de detalhe (`/viagens/[slug]`) são geradas a
 * partir deste arquivo. Para adicionar uma nova viagem basta incluir um novo
 * objeto em `trips`; sem `itinerary`, o card exibe o aviso "em breve".
 */

export interface ItineraryDay {
  day: string
  /** Data no formato DD.MM (opcional). */
  date?: string
  title: string
  description: string
}

export interface GalleryImage {
  src: string
  alt: string
}

export interface Pricing {
  total: string
  deposit: string
  balance: string
  balanceDeadline: string
  note: string
}

export interface TripDetails {
  /** Título da página de detalhe, quando diferente do título do card. */
  headline?: string
  /** Período por extenso, exibido no topo e no roteiro. */
  period: string
  tagline: string
  heroImage: string
  highlights: string[]
  about: string[]
  itinerary: ItineraryDay[]
  includes: string[]
  excludes: string[]
  pricing: Pricing
  gallery: GalleryImage[]
}

export interface Trip {
  slug: string
  title: string
  country: string
  countryFlag: string
  /** Mês/ano exibido no card da home. */
  cardDate: string
  cardImage: string
  /** Ausente = viagem ainda em planejamento (sem página de detalhe). */
  details?: TripDetails
}

// ---------------------------------------------------------------------------
// Informações compartilhadas entre as viagens
// ---------------------------------------------------------------------------

const MAX_RIDERS = 8

const buildIncludes = (eventTicket: string) => [
  "Moto KTM 890 com malas, KM livre e seguro total",
  eventTicket,
  "Transfer em van: Munique → Andorf / Andorf → Munique",
  "Entrada no KTM Motohall",
  "Hotéis (quarto duplo) (individual sob cotação)",
  "Kit promocional com brindes (inclui camisetas)",
  "Guia durante todo o percurso",
]

const defaultExcludes = [
  "GPS e dados móveis (cada participante deve ter o seu e saber usar)",
  "Gasolina",
  "Alimentação (café da manhã, almoço e jantar)",
  "Passagens aéreas e deslocamentos ferroviários até/da Europa",
  "Seguro pessoal de viagem (obrigatório, com cobertura para motociclismo)",
  "Equipamentos pessoais (capacete, jaqueta, luvas, botas, EPI)",
]

const defaultPricing: Pricing = {
  total: "€ 4.900",
  deposit: "€ 900",
  balance: "€ 4.000",
  balanceDeadline: "Prazo até 15 dias antes",
  note: "Valor considera hospedagem em apartamento duplo. (Individual sob cotação.)",
}

const buildGallery = (alts: [string, string, string, string]): GalleryImage[] =>
  ["/images/9.jpg", "/images/10.jpg", "/images/11.jpg", "/images/12.jpg"].map((src, i) => ({
    src,
    alt: alts[i],
  }))

const DEFAULT_HERO_IMAGE = "/images/8.jpg"

export const tripPerks = {
  companionTip: "Dica: é possível levar acompanhante na garupa (sob organização prévia).",
  flightsNote: "Opcional: disponibilizamos empresa parceira para compra das passagens.",
  courtesy: [
    "Benefício exclusivo GUTOUR: possibilidade de adquirir equipamentos pessoais para o piloto da marca ACERBIS diretamente a preço de fábrica.",
    "Os equipamentos poderão ser encomendados antecipadamente, retirados no início da viagem e utilizados durante todo o roteiro, eliminando a necessidade de levar equipamentos do Brasil.",
    "Ao final da experiência, o piloto retorna com seus equipamentos novos para casa, aproveitando a viagem para testar e trazer itens de alta qualidade com o melhor custo-benefício.",
  ],
  importantDetails: [
    `Grupo limitado: máximo ${MAX_RIDERS} pilotos (mais exclusividade e atenção ao grupo)`,
    "Acompanhante: é possível levar na garupa (sob organização prévia)",
  ],
}

// ---------------------------------------------------------------------------
// Catálogo
// ---------------------------------------------------------------------------

export const trips: Trip[] = [
  {
    slug: "austria",
    title: "Red Bull Erzbergrodeo",
    country: "Áustria",
    countryFlag: "🇦🇹",
    cardDate: "Junho 2026",
    cardImage: "/images/2.jpg",
    details: {
      period: "1º a 8 de junho de 2026",
      tagline:
        "Uma jornada premium pelo coração do motociclismo off-road europeu, com o maior Hard Enduro do mundo como ponto alto.",
      heroImage: DEFAULT_HERO_IMAGE,
      highlights: [
        `Grupo pequeno: até ${MAX_RIDERS} pilotos`,
        "Moto KTM 890 com seguro total e KM livre",
        "2 dias de Erzbergrodeo",
        "Roteiro pelos Alpes + experiências KTM/Red Bull",
      ],
      about: [
        "Esta viagem foi desenhada para quem quer viver a Europa em duas rodas com conforto, suporte e experiências exclusivas — culminando com 2 dias de acesso ao Erzbergrodeo, considerado o maior evento de hard enduro do mundo.",
        `Além das estradas alpinas e paisagens cinematográficas, o roteiro inclui momentos únicos no universo KTM e Red Bull: visita à fábrica da KTM, KTM Motohall e o Red Bull Hangar-7. Tudo em grupo reduzido (até ${MAX_RIDERS} pilotos) para maximizar a experiência e a flexibilidade.`,
      ],
      itinerary: [
        {
          day: "Dia 1",
          title: "Munique → Museu da BMW",
          description:
            "Dia de chegada e ambientação. Visita ao Museu da BMW para entrar no clima das máquinas e da história do motociclismo.",
        },
        {
          day: "Dia 2",
          title: "Munique → Andorf → Salzburg (Fábrica KTM + KTM Motohall + Hangar-7)",
          description:
            "Transfer em van de aproximadamente 200 km até Andorf, na Áustria, para retirada das motocicletas. De Andorf seguimos em direção a Salzburg, com visita à fábrica da KTM e ao KTM Motohall antes de seguir para o hotel. À noite, visita ao famoso Red Bull Hangar-7. Dia mais curto para ambientação.",
        },
        {
          day: "Dia 3",
          title: "Salzburg → Innsbruck (+200 km)",
          description:
            "Dia de estrada pelas montanhas, com paradas estratégicas para alimentação e contemplação dos cenários ao longo do trajeto.",
        },
        {
          day: "Dia 4",
          title: "Innsbruck → Cortina d’Ampezzo (Timmelsjoch + Dolomitas)",
          description:
            "Um dos dias mais marcantes do roteiro: passagem pelo Timmelsjoch e pelas Dolomitas, com altitudes que chegam a ~2.500 m. Chegada em Cortina d’Ampezzo.",
        },
        {
          day: "Dia 5",
          title: "Cortina d’Ampezzo → Spielberg (Red Bull Ring)",
          description:
            "Estradas alpinas e cenários impressionantes. Destino: Spielberg, onde fica o icônico circuito Red Bull Ring.",
        },
        {
          day: "Dia 6",
          title: "Spielberg → Eisenerz (Erzbergrodeo)",
          description:
            "Chegada à região de Eisenerz, onde ocorre o Erzbergrodeo. Imersão no clima do evento e preparação para os dias de prova.",
        },
        {
          day: "Dia 7",
          title: "Erzbergrodeo → dia do evento",
          description:
            "Dia inteiro vivendo o Erzbergrodeo: atmosfera do evento, pilotos, bastidores e o epicentro do hard enduro mundial.",
        },
        {
          day: "Dia 8",
          title: "Eisenerz → Andorf → Munique (retorno)",
          description:
            "Retorno para Andorf (devolução das motos) e transfer em van até Munique (~200 km). Encerramento da experiência.",
        },
      ],
      includes: buildIncludes("Ingresso para 2 dias de Erzbergrodeo"),
      excludes: defaultExcludes,
      pricing: defaultPricing,
      gallery: buildGallery([
        "Paisagens e estradas da viagem",
        "Estradas e montanhas na Áustria",
        "Motociclistas em rota alpina",
        "Clima do evento Erzbergrodeo",
      ]),
    },
  },
  {
    slug: "romania",
    title: "Red Bull Romaniacs",
    country: "Romênia",
    countryFlag: "🇷🇴",
    cardDate: "Julho 2026",
    cardImage: "/images/4.jpg",
    details: {
      period: "24 de julho a 2 de agosto de 2026",
      tagline:
        "Uma jornada premium pelo coração da Europa Central, atravessando Áustria, Hungria e Romênia, com o Red Bull Romaniacs — o maior e mais desafiador evento de hard enduro do mundo — como ponto alto da experiência.",
      heroImage: DEFAULT_HERO_IMAGE,
      highlights: [
        `Grupo pequeno: até ${MAX_RIDERS} pilotos`,
        "Moto KTM 890 com seguro total e KM livre",
        "Acesso ao Red Bull Romaniacs (Prólogo + 1 dia off-road)",
        "Roteiro internacional por Áustria, Hungria e Romênia",
        "Experiências KTM e Red Bull ao longo do percurso",
      ],
      about: [
        "Esta viagem foi desenhada para quem quer viver a Europa sobre duas rodas, combinando grandes deslocamentos internacionais, estradas históricas e a imersão completa no Red Bull Romaniacs, considerado o evento mais extremo do hard enduro mundial.",
        "O roteiro conecta quatro países, passando por capitais, cidades estratégicas e regiões montanhosas, até chegar a Sibiu, cidade-base do evento. Além do contato direto com o Romaniacs, a experiência inclui momentos icônicos do universo KTM e Red Bull, como a visita à KTM Motohall e o Red Bull Hangar-7.",
        `Tudo é feito em grupo reduzido (até ${MAX_RIDERS} pilotos), garantindo mais flexibilidade, conforto e uma vivência verdadeiramente exclusiva.`,
      ],
      itinerary: [
        {
          day: "Dia 0",
          date: "24.07",
          title: "Munique → Reunião do grupo + Jantar",
          description:
            "Chegada e ambientação. Encontro oficial do grupo, briefing do roteiro e jantar de boas-vindas para alinhar horários, documentação e expectativas.",
        },
        {
          day: "Dia 1",
          date: "25.07",
          title: "Munique → Andorf → Viena",
          description:
            "Transfer em van até Andorf, na Áustria, para retirada das motocicletas. Início da viagem sobre duas rodas com destino a Viena, capital austríaca, para o primeiro pernoite.",
        },
        {
          day: "Dia 2",
          date: "26.07",
          title: "Viena → Szeged (Hungria)",
          description:
            "Dia de deslocamento internacional com entrada na Hungria. Estradas bem estruturadas e ritmo constante até Szeged, preparando o grupo para o trecho mais longo rumo à Romênia.",
        },
        {
          day: "Dia 3",
          date: "27.07",
          title: "Szeged → Sibiu (Romênia)",
          description:
            "Travessia para a Romênia e jornada até Sibiu, cidade-base do Red Bull Romaniacs. Chegada, acomodação e tempo para checagens finais e organização dos equipamentos.",
        },
        {
          day: "Dia 4",
          date: "28.07",
          title: "Sibiu → Prólogo do Red Bull Romaniacs",
          description:
            "Dia dedicado ao Prólogo do Romaniacs. Primeiro contato com a estrutura do evento, clima de competição, reconhecimento do ambiente e preparação para o off-road.",
        },
        {
          day: "Dia 5",
          date: "29.07",
          title: "Sibiu → Dia 1 Off-road (Red Bull Romaniacs)",
          description:
            "Primeiro dia completo de trilhas do Romaniacs. Terreno técnico, paisagens intensas e imersão total na experiência off-road, com retorno para Sibiu ao final do dia.",
        },
        {
          day: "Dia 6",
          date: "30.07",
          title: "Sibiu → Arad (Romênia)",
          description:
            "Saída da região do evento e deslocamento rumo ao oeste do país. Chegada em Arad para pernoite e reagrupamento, iniciando o caminho de retorno.",
        },
        {
          day: "Dia 7",
          date: "31.07",
          title: "Arad → Győr (Hungria)",
          description:
            "Travessia de fronteira de volta à Hungria. Dia mais leve, ideal para recuperar energia e manter ritmo confortável até Győr.",
        },
        {
          day: "Dia 8",
          date: "01.08",
          title: "Győr → Salzburg",
          description:
            "Retorno à Áustria e chegada em Salzburg. À noite, experiência especial com jantar no Red Bull Hangar-7, um dos pontos mais marcantes de toda a viagem.",
        },
        {
          day: "Dia 9",
          date: "02.08",
          title: "Salzburg → Andorf (KTM Motohall) → Munique",
          description:
            "Visita à KTM Motohall e sequência até Andorf para devolução das motocicletas. Transfer final em van até Munique, encerramento do tour e despedida do grupo.",
        },
      ],
      includes: buildIncludes("Ingresso para o Red Bull Romaniacs (Prólogo + 1 dia off-road)"),
      excludes: defaultExcludes,
      pricing: defaultPricing,
      gallery: buildGallery([
        "Paisagens e estradas da viagem",
        "Estradas e montanhas na Romênia",
        "Motociclistas em rota internacional",
        "Clima do evento Red Bull Romaniacs",
      ]),
    },
  },
  {
    slug: "spielberg",
    title: "MotoGP Spielberg",
    country: "Áustria",
    countryFlag: "🇦🇹",
    cardDate: "Setembro 2026",
    cardImage: "/images/5.jpg",
    details: {
      period: "14 a 21 de setembro de 2026",
      tagline:
        "Uma jornada premium pelas melhores estradas da Europa Central, passando por Áustria, Alemanha e Suíça, com o MotoGP em Spielberg como ponto alto — velocidade, atmosfera de paddock e a energia única de um fim de semana de Grand Prix.",
      heroImage: DEFAULT_HERO_IMAGE,
      highlights: [
        `Grupo pequeno: até ${MAX_RIDERS} pilotos (mais exclusividade e atenção ao grupo)`,
        "Moto KTM 890 com seguro total e KM livre",
        "Ingresso para o MotoGP (Spielberg)",
        "Roteiro por Áustria, Alemanha e Suíça",
        "Estradas panorâmicas + experiência em um dos circuitos mais icônicos da Europa",
      ],
      about: [
        "Esta viagem foi desenhada para quem quer viver a Europa sobre duas rodas com conforto, suporte e estradas marcantes — culminando com um fim de semana inteiro no MotoGP em Spielberg, no lendário circuito da Áustria.",
        "O roteiro conecta três países e combina deslocamentos bem planejados com trechos cênicos, cruzando regiões clássicas da Alemanha e os cenários suíços até retornar aos Alpes austríacos. Chegamos a Spielberg no tempo certo para entrar no clima do evento e aproveitar a experiência completa do circuito.",
        `Tudo em grupo reduzido (até ${MAX_RIDERS} pilotos), garantindo mais flexibilidade, segurança e uma vivência premium do início ao fim.`,
      ],
      itinerary: [
        {
          day: "Dia 0",
          date: "14.09",
          title: "Munique → Reunião do grupo + Jantar",
          description:
            "Chegada e ambientação. Encontro oficial do grupo, briefing rápido do roteiro e jantar de boas-vindas para alinhar horários, documentação e expectativas.",
        },
        {
          day: "Dia 1",
          date: "15.09",
          title: "Munique → Andorf → Salzburg (retirada das motos + início do roteiro)",
          description:
            "Transfer em van de aproximadamente 200 km até Andorf, na Áustria, para retirada das motocicletas. Em seguida, início da viagem sobre duas rodas rumo a Salzburg para o primeiro pernoite do tour.",
        },
        {
          day: "Dia 2",
          date: "16.09",
          title: "Salzburg → Stuttgart (Alemanha)",
          description:
            "Dia de deslocamento internacional. Saímos da Áustria rumo à Alemanha, mantendo ritmo confortável e constante até Stuttgart — uma etapa importante para avançar o roteiro com tranquilidade.",
        },
        {
          day: "Dia 3",
          date: "17.09",
          title: "Stuttgart → Lucerna (Suíça)",
          description:
            "Travessia para a Suíça, com mudança clara de cenários ao longo do caminho. Chegada em Lucerna para pernoite, em uma das regiões mais clássicas e bonitas do país.",
        },
        {
          day: "Dia 4",
          date: "18.09",
          title: "Lucerna → Innsbruck (Áustria)",
          description:
            "Retorno aos Alpes. Saímos da Suíça em direção à Áustria, chegando a Innsbruck — cidade cercada por montanhas e referência quando o assunto é estrada alpina e motociclismo europeu.",
        },
        {
          day: "Dia 5",
          date: "19.09",
          title: "Innsbruck → Spielberg",
          description:
            "Dia de chegada ao destino mais esperado do roteiro. Seguimos para Spielberg, onde fica o circuito. Chegada com tempo para entrar no clima do evento e se preparar para o fim de semana do MotoGP.",
        },
        {
          day: "Dia 6",
          date: "20.09",
          title: "Spielberg → MotoGP (dia de evento)",
          description:
            "Dia dedicado ao MotoGP. Imersão total na atmosfera do circuito: movimentação, paddock, arquibancadas e o espetáculo da principal categoria do motociclismo mundial.",
        },
        {
          day: "Dia 7",
          date: "21.09",
          title: "Spielberg → Andorf (encerramento do tour)",
          description:
            "Último dia da viagem: retorno até Andorf para fechamento do roteiro e conclusão oficial da experiência, com despedida do grupo e encerramento do tour.",
        },
      ],
      includes: buildIncludes("Ingresso para o MotoGP (Spielberg)"),
      excludes: defaultExcludes,
      pricing: defaultPricing,
      gallery: buildGallery([
        "Paisagens e estradas da viagem",
        "Estradas e montanhas na Áustria",
        "Motociclistas em rota alpina",
        "Clima do evento MotoGP Spielberg",
      ]),
    },
  },
  {
    slug: "ernee",
    title: "MXoN Ernée",
    country: "França",
    countryFlag: "🇫🇷",
    cardDate: "Setembro 2026",
    cardImage: "/images/6.jpg",
    details: {
      headline: "MXoN Ernée (Motocross of Nations)",
      period: "29 de setembro a 8 de outubro de 2026",
      tagline:
        "Uma jornada premium pela Europa Central até a França, cruzando Áustria, Alemanha e território francês, com o MXoN (Motocross of Nations) em Ernée como ponto alto — atmosfera de estádio, nações reunidas e o maior evento de motocross do mundo.",
      heroImage: DEFAULT_HERO_IMAGE,
      highlights: [
        `Grupo pequeno: até ${MAX_RIDERS} pilotos`,
        "Moto KTM 890 com seguro total e KM livre",
        "Ingresso para o MXoN (Ernée)",
        "Roteiro por Áustria, Alemanha e França",
        "Estradas panorâmicas + imersão no maior evento internacional de motocross",
      ],
      about: [
        "Esta viagem foi desenhada para quem quer atravessar a Europa sobre duas rodas com conforto, suporte e um roteiro que mistura grandes deslocamentos internacionais com a experiência única de um evento gigantesco. O destino final é Ernée, na França, palco do Motocross of Nations (MXoN) — onde as maiores seleções do mundo se enfrentam em um clima de torcida e adrenalina.",
        `O trajeto conecta três países, passando por cidades estratégicas e regiões clássicas da Europa, com ritmo bem planejado para chegar ao evento no tempo certo e aproveitar a programação completa. Tudo em grupo reduzido (até ${MAX_RIDERS} pilotos) para maximizar flexibilidade, segurança e experiência premium.`,
      ],
      itinerary: [
        {
          day: "Dia 0",
          date: "29.09",
          title: "Munique → Reunião do grupo + Jantar",
          description:
            "Chegada e ambientação. Encontro oficial do grupo, briefing rápido do roteiro e jantar de boas-vindas para alinhar horários, documentação e expectativas.",
        },
        {
          day: "Dia 1",
          date: "30.09",
          title: "Munique → Andorf → Munique (retirada das motos + início do roteiro)",
          description:
            "Transfer em van de aproximadamente 200 km até Andorf, na Áustria, para retirada das motocicletas. Em seguida, início da viagem sobre duas rodas com retorno a Munique para o primeiro pernoite do tour.",
        },
        {
          day: "Dia 2",
          date: "01.10",
          title: "Munique → Metz (França)",
          description:
            "Dia de deslocamento internacional rumo à França. Estradas rápidas e bem estruturadas, atravessando regiões centrais da Europa até a chegada em Metz para descanso e pernoite.",
        },
        {
          day: "Dia 3",
          date: "02.10",
          title: "Metz → Versalhes",
          description:
            "Seguimos pelo interior da França, aproximando o grupo da região de Paris. Chegada em Versalhes para pernoite, entrando no clima clássico e histórico do país.",
        },
        {
          day: "Dia 4",
          date: "03.10",
          title: "Versalhes → Ernée",
          description:
            "Dia de viagem rumo ao destino final. Chegada em Ernée, cidade sede do MXoN, com tempo para conhecer a região e entrar no clima do evento que se aproxima.",
        },
        {
          day: "Dia 5",
          date: "04.10",
          title: "Ernée → MXoN (primeiro dia de evento)",
          description:
            "Primeiro dia do Motocross of Nations. Início da programação oficial, reconhecimento do circuito, movimentação das equipes e primeiras baterias classificatórias.",
        },
        {
          day: "Dia 6",
          date: "05.10",
          title: "Ernée → MXoN (dia principal do evento)",
          description:
            "Dia principal do MXoN: provas decisivas, disputas entre as seleções nacionais e o ápice da competição. Atmosfera de estádio, torcidas organizadas e o espetáculo completo do maior evento de motocross do mundo.",
        },
        {
          day: "Dia 7",
          date: "06.10",
          title: "Ernée → Stuttgart (Alemanha)",
          description:
            "Início do retorno. Deixamos a França e seguimos rumo à Alemanha, com parada em Stuttgart para pernoite e descanso após os dias de evento.",
        },
        {
          day: "Dia 8",
          date: "07.10",
          title: "Stuttgart → Andorf (Áustria)",
          description:
            "Continuação do retorno atravessando a Alemanha de volta à Áustria. Chegada em Andorf para preparação do encerramento do tour.",
        },
        {
          day: "Dia 9",
          date: "08.10",
          title: "Andorf → Munique (encerramento do tour)",
          description:
            "Último dia da viagem: devolução das motocicletas em Andorf e transfer em van de volta a Munique. Despedida do grupo e encerramento oficial da experiência.",
        },
      ],
      includes: buildIncludes("Ingresso para o MXoN (Ernée)"),
      excludes: defaultExcludes,
      pricing: defaultPricing,
      gallery: buildGallery([
        "Paisagens e estradas da viagem",
        "Estradas e montanhas na Europa",
        "Motociclistas em rota europeia",
        "Clima do evento MXoN Ernée",
      ]),
    },
  },
]

export function getTripBySlug(slug: string): Trip | undefined {
  return trips.find((trip) => trip.slug === slug)
}

export function getTripHref(trip: Trip): string | undefined {
  return trip.details ? `/viagens/${trip.slug}` : undefined
}
