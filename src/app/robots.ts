import { config } from "@/lib/config"
import type { MetadataRoute } from "next"

export default function robots(): MetadataRoute.Robots {
    const baseUrl = config.url.origin

    return {
        rules: {
            userAgent: "*",
            allow: "/"
        },
        sitemap: `${baseUrl}/sitemap.xml`,
        host: baseUrl
    }
}
