import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Página não encontrada",
}

export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center bg-background px-6 text-center">
      <p className="text-sm font-semibold text-primary">Erro 404</p>
      <h1 className="mt-3 text-4xl font-bold text-foreground md:text-5xl">Página não encontrada</h1>
      <p className="mt-4 max-w-md text-muted-foreground">
        Parece que essa rota saiu do mapa. Volte para a página inicial e confira nossas próximas viagens.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90"
      >
        Voltar para o início
      </Link>
    </main>
  )
}
