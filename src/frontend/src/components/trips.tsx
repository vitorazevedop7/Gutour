import { TripCard } from "@/components/trip-card"
import { trips } from "@/data/trips"

export function Trips() {
  return (
    <section id="trips" className="bg-background py-24">
      <div className="container mx-auto px-6">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-bold text-foreground md:text-5xl">Nossas Viagens 2026</h2>
          <p className="mx-auto max-w-xl text-lg text-muted-foreground">
            Rotas cuidadosamente planejadas pelos cenários mais espetaculares da Europa
          </p>
        </div>

        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 md:grid-cols-2">
          {trips.map((trip) => (
            <TripCard key={trip.slug} trip={trip} />
          ))}
        </div>
      </div>
    </section>
  )
}
