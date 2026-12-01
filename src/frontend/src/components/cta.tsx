import { MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { siteConfig } from "@/lib/site"

export function CTA() {
  return (
    <section id="contact" className="bg-background py-24">
      <div className="container mx-auto px-6 text-center">
        <h2 className="mb-4 text-4xl font-bold text-foreground md:text-5xl">Pronto para pilotar?</h2>
        <p className="mx-auto mb-10 max-w-lg text-lg text-muted-foreground">
          Fale com a gente para saber mais sobre nossas viagens e disponibilidade
        </p>
        <Button asChild size="lg" className="rounded-lg px-8 py-6 text-lg">
          <a href={siteConfig.links.whatsapp} target="_blank" rel="noopener noreferrer">
            <MessageCircle aria-hidden />
            Contato via WhatsApp
          </a>
        </Button>
      </div>
    </section>
  )
}
