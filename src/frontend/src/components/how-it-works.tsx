import { MapPin, Users, Award } from "lucide-react"

const features = [
  {
    icon: MapPin,
    title: "Rotas selecionadas",
    description: "Planejamos cada rota para destacar as estradas mais impressionantes e os tesouros escondidos da Europa",
  },
  {
    icon: Users,
    title: "Grupos pequenos",
    description: "Grupos íntimos de no máximo 8 pilotos garantem atenção personalizada e flexibilidade",
  },
  {
    icon: Award,
    title: "Experiência premium",
    description: "Hospedagens selecionadas, gastronomia local e acompanhamento do Guto — piloto experiente, com múltiplas idas à Europa, presença nos principais eventos e profundo conhecimento de cada roteiro.",
  },
]

export function HowItWorks() {
  return (
    <section className="py-24 bg-secondary">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-foreground text-center mb-16">Como funciona</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl mx-auto">
          {features.map((feature) => (
            <div key={feature.title} className="text-center">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full border-2 border-primary/50 bg-primary/10 flex items-center justify-center">
                <feature.icon aria-hidden className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
