import type { MetadataRoute } from "next"
import { getTripHref, trips } from "@/data/trips"
import { siteConfig } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {
  const tripPages = trips.flatMap((trip) => {
    const href = getTripHref(trip)
    return href ? [{ url: `${siteConfig.url}${href}`, changeFrequency: "monthly" as const, priority: 0.8 }] : []
  })

  return [{ url: siteConfig.url, changeFrequency: "weekly", priority: 1 }, ...tripPages]
}
