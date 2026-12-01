"use client"

import Image from "next/image"
import Link from "next/link"
import { MapPin, X } from "lucide-react"
import { useRef } from "react"
import { getTripHref, type Trip } from "@/data/trips"

const cardClass = "group relative block w-full overflow-hidden rounded-2xl bg-card text-left transition-transform hover:-translate-y-1"

function CardContent({ trip }: { trip: Trip }) {
  return (
    <>
      <div className="relative aspect-[4/3]">
        <Image
          src={trip.cardImage}
          alt={trip.title}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
      </div>

      <div className="absolute inset-x-0 bottom-0 p-6">
        <div className="mb-2 flex items-center gap-1.5">
          <span className="text-lg" aria-hidden>
            {trip.countryFlag}
          </span>
          <MapPin className="h-4 w-4 text-white/90" aria-hidden />
          <span className="text-sm font-medium text-white/90">{trip.country}</span>
        </div>
        <h3 className="mb-1 text-2xl font-bold text-white">{trip.title}</h3>
        <p className="text-sm text-white/70">{trip.cardDate}</p>
      </div>
    </>
  )
}

export function TripCard({ trip }: { trip: Trip }) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const href = getTripHref(trip)

  if (href) {
    return (
      <Link href={href} className={cardClass}>
        <CardContent trip={trip} />
      </Link>
    )
  }

  // Viagens ainda sem página de detalhe abrem um aviso de "em breve".
  // O <dialog> nativo já cuida de foco, tecla Esc e acessibilidade.
  const closeDialog = () => dialogRef.current?.close()

  return (
    <>
      <button type="button" onClick={() => dialogRef.current?.showModal()} className={`${cardClass} cursor-pointer`}>
        <CardContent trip={trip} />
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby={`trip-${trip.slug}-title`}
        onClick={(event) => event.target === dialogRef.current && closeDialog()}
        className="m-auto w-[calc(100%-2rem)] max-w-md rounded-3xl border border-border bg-card p-8 text-foreground shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-sm"
      >
        <button
          type="button"
          onClick={closeDialog}
          className="absolute right-4 top-4 rounded-full p-2 transition-colors hover:bg-muted"
          aria-label="Fechar"
        >
          <X className="h-5 w-5 text-muted-foreground" />
        </button>

        <div className="text-center">
          <div className="mb-4 flex items-center justify-center gap-2">
            <MapPin className="h-6 w-6 text-primary" aria-hidden />
            <h3 id={`trip-${trip.slug}-title`} className="text-2xl font-bold">
              {trip.title}
            </h3>
          </div>
          <p className="mb-6 text-lg text-muted-foreground">
            Esta viagem ainda está sendo pensada e planejada. Em breve traremos mais detalhes.
          </p>
          <button
            type="button"
            onClick={closeDialog}
            className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90"
          >
            Entendido
          </button>
        </div>
      </dialog>
    </>
  )
}
