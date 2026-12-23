import type { Metadata } from "next"
import { config } from "@/lib/config"

const description = "View your selected class schedule for Chapai Nawabganj Polytechnic Institute."

export const metadata: Metadata = {
    title: "Your Class Routine",
    description,
    alternates: {
        canonical: "/routine"
    },
    robots: {
        index: false,
        follow: true,
        googleBot: {
            index: false,
            follow: true
        }
    },
    openGraph: {
        type: "website",
        locale: "en_US",
        url: new URL("/routine", config.url),
        title: `Your Class Routine | ${config.name}`,
        description,
        siteName: config.name,
        images: [new URL("/opengraph-image", config.url)]
    },
    twitter: {
        card: "summary_large_image",
        title: `Your Class Routine | ${config.name}`,
        description,
        images: [new URL("/twitter-image", config.url)]
    }
}

export default function RoutineLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return children
}
