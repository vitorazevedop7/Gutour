import type { Metadata } from "next"
import { CTA } from "@/components/cta"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { HowItWorks } from "@/components/how-it-works"
import { SocialMedia } from "@/components/social-media"
import { Trips } from "@/components/trips"

export const metadata: Metadata = {
  alternates: { canonical: "/" },
}

export default function Home() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-background">
        <Hero />
        <Trips />
        <HowItWorks />
        <SocialMedia />
        <CTA />
      </main>
      <Footer />
    </>
  )
}
