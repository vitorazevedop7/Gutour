import Image from "next/image"
import Link from "next/link"
import { Check, X } from "lucide-react"
import { tripPerks, type Trip, type TripDetails } from "@/data/trips"
import { siteConfig } from "@/lib/site"

const primaryPill =
  "inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90"
const outlinePill =
  "inline-flex items-center justify-center rounded-full border border-primary/40 px-6 py-3 text-sm font-semibold text-primary transition hover:border-primary"

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="text-3xl font-bold text-foreground">{children}</h2>
}

function TripHero({ trip, details }: { trip: Trip; details: TripDetails }) {
  return (
    <section className="relative bg-background pb-16 pt-40 md:pt-64">
      <Image src={details.heroImage} alt="" fill priority sizes="100vw" className="object-cover opacity-20" />

      <div className="container relative z-10 mx-auto px-6">
        <Link href="/#trips" className="text-sm text-muted-foreground hover:text-foreground">
          ← Voltar para Viagens
        </Link>

        <div className="mt-8 grid items-start gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
              <span className="font-semibold text-primary">{trip.country}</span>
              <span aria-hidden>•</span>
              <span>{details.period}</span>
            </div>
            <h1 className="mt-3 text-4xl font-bold text-foreground md:text-5xl">{details.headline ?? trip.title}</h1>
            <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{details.tagline}</p>

            <div className="mt-6 flex flex-wrap gap-4">
              <a href="#roteiro" className={primaryPill}>
                Ver Roteiro
              </a>
              <a href="#investimento" className={outlinePill}>
                Ver Investimento
              </a>
            </div>
          </div>

          <aside className="rounded-3xl border border-border bg-card/20 p-6 shadow-lg backdrop-blur-md">
            <h2 className="text-lg font-semibold text-foreground">Resumo rápido</h2>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              {details.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  )
}

function About({ details }: { details: TripDetails }) {
  return (
    <section className="bg-muted/30 py-16">
      <div className="container mx-auto px-6">
        <SectionTitle>Sobre a experiência</SectionTitle>
        <div className="mt-6 max-w-3xl space-y-4 text-muted-foreground">
          {details.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p className="font-medium text-foreground">{tripPerks.companionTip}</p>
        </div>
      </div>
    </section>
  )
}

function Itinerary({ details }: { details: TripDetails }) {
  return (
    <section id="roteiro" className="bg-background py-16">
      <div className="container mx-auto px-6">
        <SectionTitle>Roteiro dia a dia</SectionTitle>
        <p className="mt-2 text-muted-foreground">Programação completa: {details.period}.</p>

        <ol className="mt-10 grid gap-6 lg:grid-cols-2">
          {details.itinerary.map((item) => (
            <li key={item.day} className="rounded-2xl border border-border bg-card p-6">
              <div className="text-sm font-semibold text-primary">
                {item.day}
                {item.date && ` — ${item.date}`}
              </div>
              <h3 className="mt-2 text-lg font-semibold text-foreground">{item.title}</h3>
              <p className="mt-3 text-sm text-muted-foreground">{item.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Inclusions({ details }: { details: TripDetails }) {
  return (
    <section className="bg-muted/30 py-16">
      <div className="container mx-auto grid gap-10 px-6 lg:grid-cols-2">
        <div>
          <SectionTitle>O que inclui</SectionTitle>
          <ul className="mt-6 space-y-4 text-muted-foreground">
            {details.includes.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                  <Check className="h-3 w-3" aria-label="Incluso" />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <SectionTitle>O que não inclui</SectionTitle>
          <ul className="mt-6 space-y-4 text-muted-foreground">
            {details.excludes.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-foreground/10 text-foreground">
                  <X className="h-3 w-3" aria-label="Não incluso" />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-muted-foreground">{tripPerks.flightsNote}</p>
        </div>
      </div>
    </section>
  )
}

function Perks() {
  return (
    <section className="bg-background py-16">
      <div className="container mx-auto grid gap-10 px-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-3xl border border-border bg-card p-8">
          <h2 className="text-2xl font-bold text-foreground">Cortesia especial</h2>
          {tripPerks.courtesy.map((paragraph) => (
            <p key={paragraph} className="mt-4 text-muted-foreground">
              {paragraph}
            </p>
          ))}
        </div>

        <div className="rounded-3xl border border-border bg-card p-8">
          <h2 className="text-2xl font-bold text-foreground">Detalhes importantes</h2>
          <ul className="mt-4 space-y-3 text-muted-foreground">
            {tripPerks.importantDetails.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

function Investment({ details }: { details: TripDetails }) {
  const { pricing } = details
  return (
    <section id="investimento" className="bg-muted/30 py-16">
      <div className="container mx-auto px-6">
        <div className="rounded-3xl border border-border bg-card p-8">
          <SectionTitle>Investimento</SectionTitle>
          <dl className="mt-6 grid gap-6 md:grid-cols-3">
            <div>
              <dt className="text-sm text-muted-foreground">por participante</dt>
              <dd className="text-3xl font-bold text-foreground">{pricing.total}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">Sinal de reserva</dt>
              <dd className="text-2xl font-semibold text-foreground">{pricing.deposit}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">Saldo</dt>
              <dd className="text-2xl font-semibold text-foreground">{pricing.balance}</dd>
              <dd className="mt-1 text-sm text-muted-foreground">{pricing.balanceDeadline}</dd>
            </div>
          </dl>
          <p className="mt-6 text-sm text-muted-foreground">{pricing.note}</p>
        </div>
      </div>
    </section>
  )
}

function Gallery({ details }: { details: TripDetails }) {
  return (
    <section className="bg-background py-16">
      <div className="container mx-auto px-6">
        <SectionTitle>Galeria</SectionTitle>
        <p className="mt-2 text-muted-foreground">Algumas imagens para entrar no clima da viagem.</p>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {details.gallery.map((image) => (
            <div key={image.src} className="relative aspect-[4/3] overflow-hidden rounded-3xl">
              <Image src={image.src} alt={image.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function TripContact() {
  return (
    <section id="contact" className="bg-muted/30 py-16">
      <div className="container mx-auto px-6">
        <div className="rounded-3xl bg-primary/10 p-10 text-center">
          <h2 className="text-3xl font-bold text-foreground">Bora com a gente nessa aventura?</h2>
          <p className="mt-3 text-muted-foreground">Chame no WhatsApp para garantir vaga e receber todos os detalhes.</p>
          <a href={siteConfig.links.whatsapp} target="_blank" rel="noopener noreferrer" className={`mt-6 ${primaryPill}`}>
            Contato via WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}

/** Página completa de detalhe de uma viagem, montada a partir de `data/trips.ts`. */
export function TripDetail({ trip, details }: { trip: Trip; details: TripDetails }) {
  return (
    <>
      <TripHero trip={trip} details={details} />
      <About details={details} />
      <Itinerary details={details} />
      <Inclusions details={details} />
      <Perks />
      <Investment details={details} />
      <Gallery details={details} />
    </>
  )
}
