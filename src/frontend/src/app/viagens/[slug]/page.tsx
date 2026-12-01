import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { SocialMedia } from "@/components/social-media"
import { TripContact, TripDetail } from "@/components/trip-detail"
import { getTripBySlug, trips } from "@/data/trips"

type Props = { params: Promise<{ slug: string }> }

// Apenas as viagens do catálogo são geradas; qualquer outro slug retorna 404.
export const dynamicParams = false

export function generateStaticParams() {
  return trips.filter((trip) => trip.details).map((trip) => ({ slug: trip.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const trip = getTripBySlug((await params).slug)
  if (!trip?.details) return {}

  const title = `${trip.title} · ${trip.country}`
  const path = `/viagens/${trip.slug}`
  return {
    title,
    description: trip.details.tagline,
    alternates: { canonical: path },
    openGraph: {
      title,
      description: trip.details.tagline,
      url: path,
      images: [{ url: trip.cardImage, alt: trip.title }],
    },
    twitter: { title, description: trip.details.tagline, images: [trip.cardImage] },
  }
}

export default async function TripPage({ params }: Props) {
  const trip = getTripBySlug((await params).slug)
  if (!trip?.details) notFound()

  return (
    <>
      <Header />
      <main className="min-h-screen bg-background">
        <TripDetail trip={trip} details={trip.details} />
        <SocialMedia />
        <TripContact />
      </main>
      <Footer />
    </>
  )
}
