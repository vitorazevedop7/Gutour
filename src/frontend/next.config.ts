import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  images: {
    // Serve as fotos das viagens em formatos modernos e mais leves quando o navegador suporta.
    formats: ["image/avif", "image/webp"],
  },
}

export default nextConfig
