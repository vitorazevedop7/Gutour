import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { siteConfig } from "@/lib/site"
import "./globals.css"

const geistSans = Geist({ subsets: ["latin"], variable: "--font-geist-sans" })
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" })

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: ["viagem de moto", "mototurismo", "Europa", "Erzbergrodeo", "Romaniacs", "MotoGP", "MXoN", "KTM"],
  openGraph: {
    title: siteConfig.title,
    description: "Descubra a Europa sobre duas rodas com passeios cuidadosamente planejados.",
    url: "/",
    siteName: siteConfig.name,
    images: [{ url: siteConfig.ogImage, alt: "GUTOUR - Viagens Premium de Moto" }],
    locale: siteConfig.locale,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: "Descubra a Europa sobre duas rodas com passeios cuidadosamente planejados.",
    images: [siteConfig.ogImage],
  },
}

export const viewport: Viewport = {
  themeColor: "#0b1220",
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // data-scroll-behavior permite ao Next.js manter o scroll suave sem interferir nas trocas de rota.
    <html lang="pt-BR" data-scroll-behavior="smooth" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <WhatsAppButton />
        <Analytics />
      </body>
    </html>
  )
}
