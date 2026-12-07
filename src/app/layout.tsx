import { Figtree, Fira_Code, Comfortaa, Noto_Sans_Bengali } from "next/font/google"
import { TemporalPolyfill } from "@/components/polyfill"
import { getLocale, getMessages } from "next-intl/server"
import { SWRProvider } from "@/components/swr-provider"
import { NuqsAdapter } from "nuqs/adapters/next/app"
import { NextIntlClientProvider } from "next-intl"
import { Toaster } from "@/components/ui/sonner"
import { ThemeProvider } from "next-themes"
import { temporal } from "@/lib/temporal"
import { config } from "@/lib/config"
import { Metadata } from "next"
import { cn } from "cn"
import "./globals.css"

import Script from "next/script"

const figtree = Figtree({ subsets: ["latin"], variable: "--font-sans" })
const firaCode = Fira_Code({ subsets: ["latin"], variable: "--font-mono" })
const comfortaa = Comfortaa({ subsets: ["latin"], variable: "--font-comfortaa" })
const notoSansBengali = Noto_Sans_Bengali({ subsets: ["bengali"], variable: "--font-bng" })

temporal()

export const metadata: Metadata = {
    title: {
        default: `${config.name} - ${config.tagline}`,
        template: `%s | ${config.name}`
    },
    description: config.description,
    metadataBase: config.url,
    keywords: [
        "CNPI Routine",
        "Chapai Nawabganj Polytechnic Institute",
        "Chapai Nawabganj",
        "Routine Management",
        "Task Organizer",
        "Productivity App",
        "Time Management",
        "Daily Planner",
        "Task Tracker",
        "Routine Scheduler",
        "Task Management Tool"
    ],
    authors: config.authors.map((author) => ({ name: author.name, url: author.url })),
    creator: config.authors[0].name,
    publisher: config.name,
    category: "education",
    formatDetection: {
        email: false,
        address: false,
        telephone: false
    },
    alternates: {
        canonical: "/"
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1
        }
    },
    icons: {
        icon: [
            { url: "/favicon.ico", sizes: "any" },
            { url: "/icon.svg", type: "image/svg+xml" },
            { url: "/icon.png", sizes: "any", type: "image/png" }
        ],
        apple: [{ url: "/icon.png", sizes: "180x180", type: "image/png" }]
    },
    manifest: "/manifest.json",
    openGraph: {
        type: "website",
        locale: "en_US",
        url: config.url,
        title: `${config.name} - ${config.tagline}`,
        description: config.description,
        siteName: config.name
    },
    twitter: {
        card: "summary_large_image",
        title: `${config.name} - ${config.tagline}`,
        description: config.description
    },
    appleWebApp: {
        capable: true,
        statusBarStyle: "default",
        title: config.name
    },
    applicationName: config.name,
    verification: {
        google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    }
}

const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Organization",
            "@id": `${config.url.origin}/#organization`,
            name: config.name,
            url: config.url.origin,
            logo: `${config.url.origin}/icon.png`,
            description: config.description
        },
        {
            "@type": "WebSite",
            "@id": `${config.url.origin}/#website`,
            url: config.url.origin,
            name: config.name,
            publisher: {
                "@id": `${config.url.origin}/#organization`
            },
            description: config.description
        }
    ]
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    const locale = await getLocale()
    const messages = await getMessages()

    return (
        <html
            lang={locale}
            suppressHydrationWarning
            data-scroll-behavior="smooth"
            className={cn(
                "font-sans scroll-smooth",
                figtree.variable,
                firaCode.variable,
                comfortaa.variable,
                notoSansBengali.variable
            )}
        >
            <head>
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
                {process.env.NODE_ENV !== "development" && (
                    <Script
                        defer
                        src="https://cool-ice.netlify.app/script.js"
                        data-website-id="9ea8fa35-be29-4edd-8cf8-fad7000fe088"
                        strategy="afterInteractive"
                    />
                )}
                <Script
                    id="layout-theme-init"
                    strategy="beforeInteractive"
                    dangerouslySetInnerHTML={{
                        __html: `
                            try {
                                if (localStorage.theme === 'dark' || ((!('theme' in localStorage) || localStorage.theme === 'system') && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                                    document.querySelector('meta[name="theme-color"]').setAttribute('content', '#141414')
                                }
                                if (localStorage.layout) {
                                    document.documentElement.classList.add('layout-' + localStorage.layout)
                                }
                            } catch (_) {}
                        `
                    }}
                />
                <meta name="theme-color" content={"#141414"} />
            </head>

            <body>
                <ThemeProvider attribute="class" defaultTheme="dark" forcedTheme="dark">
                    <NextIntlClientProvider locale={locale} messages={messages}>
                        <NuqsAdapter>
                            <SWRProvider>
                                <Toaster richColors position="top-right" />
                                {children}
                                <TemporalPolyfill />
                            </SWRProvider>
                        </NuqsAdapter>
                    </NextIntlClientProvider>
                </ThemeProvider>
            </body>
        </html>
    )
}
