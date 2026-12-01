"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"

const navLinkClass = "text-sm md:text-base text-muted-foreground transition-colors hover:text-foreground"

export function Header() {
  const pathname = usePathname()

  // Na home, o logo apenas rola a página para o topo em vez de recarregar a rota.
  const handleLogoClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (pathname === "/") {
      event.preventDefault()
      window.scrollTo({ top: 0 })
    }
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-6">
        <Link
          href="/"
          onClick={handleLogoClick}
          className="transition-opacity hover:opacity-80"
          aria-label="GUTOUR - página inicial"
        >
          <Image src="/logo/logo.png" alt="GUTOUR" width={430} height={305} className="h-11 w-auto" priority />
        </Link>

        <nav aria-label="Navegação principal" className="flex items-center gap-6 md:gap-8">
          <Link href="/#trips" className={navLinkClass}>
            Viagens
          </Link>
          {/* Todas as páginas que usam o header possuem a seção #contact. */}
          <a href="#contact" className={navLinkClass}>
            Contato
          </a>
        </nav>
      </div>
    </header>
  )
}
