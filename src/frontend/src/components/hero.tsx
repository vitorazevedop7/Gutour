"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"

const POSTER = "/images/hero-poster.png"

export function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null)
  // Se o navegador bloquear o autoplay (ex.: modo economia de energia no iOS),
  // o vídeo é removido e apenas o poster estático é exibido.
  const [canAutoplay, setCanAutoplay] = useState(true)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    // Respeita usuários que pediram menos animação no sistema operacional.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.pause()
      return
    }

    // Alguns navegadores móveis só liberam o autoplay se estes atributos forem definidos via JS.
    video.muted = true
    video.playsInline = true
    video.play().catch(() => setCanAutoplay(false))
  }, [])

  return (
    <section className="relative flex min-h-svh items-center justify-center overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${POSTER})` }}
      />

      {canAutoplay && (
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          poster={POSTER}
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source src="/videos/gutour_background.mp4" type="video/mp4" />
        </video>
      )}

      <div aria-hidden className="absolute inset-0 bg-black/40" />

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <Image
          src="/logo/logobranca.png"
          alt="GUTOUR"
          width={581}
          height={363}
          className="mx-auto mb-6 h-24 w-auto md:h-32"
          priority
        />
        <h1 className="mb-4 text-2xl font-semibold text-white md:text-4xl">Viagens premium de moto pela Europa</h1>
        <p className="mb-10 text-lg text-white/80 md:text-xl">Rotas icônicas, grupos pequenos, experiências selecionadas</p>
        <Button asChild size="lg" className="rounded-lg px-10 py-6 text-lg">
          <a href="#trips">Ver viagens</a>
        </Button>
      </div>
    </section>
  )
}
