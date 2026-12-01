/**
 * Configurações globais do site: URLs públicas, contatos e redes sociais.
 * Centralizar aqui evita links duplicados e divergentes entre componentes.
 */
export const siteConfig = {
  name: "GUTOUR",
  title: "GUTOUR - Viagens Premium de Moto pela Europa",
  description:
    "Rotas icônicas, grupos pequenos e experiências selecionadas. Descubra a Europa sobre duas rodas com passeios de moto cuidadosamente planejados.",
  url: "https://gutour.vercel.app",
  ogImage: "/images/1.jpg",
  locale: "pt_BR",
  links: {
    whatsapp: "https://wa.me/5531988932691",
    instagram: "https://www.instagram.com/gutourmototurismo/",
    youtube: "https://www.youtube.com/@gutourmototurismo",
  },
} as const
