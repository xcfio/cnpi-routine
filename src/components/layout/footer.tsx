import { Tooltip, TooltipPopup, TooltipTrigger } from "@/components/ui/tooltip"
import { Globe, Mail, MessageCircle } from "lucide-react"
import { Logo } from "@/components/icon/logo"
import { config } from "@/lib/config"
import Link from "next/link"

const Links = [
    { Icon: Globe, label: "Website", href: "https://xcfio.com", external: true },
    { Icon: Mail, label: "Email", href: `mailto:${config.contact.email}`, external: false },
    { Icon: MessageCircle, label: "Discord community", href: "https://dsc.gg/xcfio", external: true }
]

const FooterSections = [
    {
        heading: "Section A",
        links: [
            { label: "Item A1", href: "/" },
            { label: "Item A2", href: "/" }
        ]
    },
    {
        heading: "Section B",
        links: [
            { label: "Item B1", href: "/" },
            { label: "Item B2", href: "/" }
        ]
    },
    {
        heading: "Section C",
        links: [
            { label: "Item C1", href: "/" },
            { label: "Item C2", href: "/" }
        ]
    }
]

const focusRing =
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:rounded-sm"

export function Footer() {
    return (
        <footer className="border-t border-border">
            <h2 className="sr-only">Site footer</h2>

            <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
                <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_repeat(3,1fr)]">
                    <div>
                        <Link href="/" className={`flex items-center gap-1 font-heading ${focusRing}`}>
                            <Logo className="size-8" aria-hidden="true" focusable="false" />
                            <span className="text-lg font-semibold tracking-tight">{config.name}</span>
                        </Link>
                        <p className="mt-4 max-w-xs text-sm text-muted-foreground">{config.tagline}</p>

                        <ul className="mt-6 flex items-center gap-3" aria-label="Contact and social links">
                            {Links.map(({ Icon, label, href, external }) => (
                                <li key={href}>
                                    <Link
                                        href={href}
                                        aria-label={external ? `${label} (opens in a new tab)` : label}
                                        className={`flex size-11 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors motion-reduce:transition-none hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring`}
                                        {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                                    >
                                        <Icon className="size-4" aria-hidden="true" focusable="false" />
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {FooterSections.map((column) => {
                        const headingId = `footer-${column.heading.toLowerCase().replaceAll(/\s+/gu, "-")}`
                        return (
                            <nav key={column.heading} aria-labelledby={headingId}>
                                <h3 id={headingId} className="text-sm font-semibold font-heading">
                                    {column.heading}
                                </h3>
                                <ul className="mt-4 flex flex-col gap-3">
                                    {column.links.map((link) => (
                                        <li key={link.label}>
                                            <Link
                                                href={link.href}
                                                className={`inline-block py-1 text-sm text-muted-foreground transition-colors motion-reduce:transition-none hover:text-foreground hover:underline ${focusRing}`}
                                            >
                                                {link.label}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </nav>
                        )
                    })}
                </div>

                <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
                    <p className="text-xs text-muted-foreground">
                        © {Temporal.Now.plainDateISO().year} {config.authors[0].name}. Released under the{" "}
                        <Link
                            className={`underline underline-offset-2 hover:text-foreground ${focusRing}`}
                            href="https://github.com/xcfio/cnpi-routine/blob/main/LICENSE"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            MIT License<span className="sr-only"> (opens in a new tab)</span>
                        </Link>
                        .
                    </p>

                    <Tooltip>
                        <TooltipTrigger
                            render={<time dateTime={config.edited.toPlainDate().toString()} tabIndex={0} />}
                            className={`text-xs text-muted-foreground ${focusRing}`}
                        >
                            Last updated: {config.edited.toPlainDate().toLocaleString("en-GB")}
                        </TooltipTrigger>
                        <TooltipPopup>
                            {config.edited.toLocaleString("en-BD", {
                                dateStyle: "full",
                                timeStyle: "full",
                                hour12: true
                            })}
                        </TooltipPopup>
                    </Tooltip>
                </div>
            </div>
        </footer>
    )
}
