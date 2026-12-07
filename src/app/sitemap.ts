import { config } from "@/lib/config"
import type { MetadataRoute } from "next"

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = config.url.origin

    return [
        {
            url: baseUrl,
            lastModified: Temporal.Now.instant().toString(),
            changeFrequency: "weekly",
            priority: 1.0
        }
    ]
}
