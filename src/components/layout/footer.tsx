import { Tooltip, TooltipPopup, TooltipTrigger } from "@/components/ui/tooltip"
import { Globe, Mail, MessageCircle } from "lucide-react"
import { Logo } from "@/components/icon/logo"
import { config } from "@/lib/config"
import Link from "next/link"

const Links = [
    { Icon: Globe, href: "https://xcfio.com" },
    { Icon: Mail, href: `mailto:${config.contact.email}` },
    { Icon: MessageCircle, href: `https://wa.me/${config.contact.address}` }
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

export function Footer() {
    return (
        <footer className="border-t border-border/60">
            <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
                <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_repeat(3,1fr)]">
                    <div>
                        <Link href="#home" className="flex items-center gap-1 font-heading">
                            <Logo />
                            <span className="text-lg font-semibold tracking-tight">{config.name}</span>
                        </Link>
                        <p className="mt-4 max-w-xs text-sm text-muted-foreground">{config.tagline}</p>
                        <div className="mt-6 flex items-center gap-3">
                            {Links.map(({ Icon, href }, Index) => (
                                <Link
                                    key={Index}
                                    href={href}
                                    aria-label={`Link of ${new URL(href).origin}`}
                                    className="flex size-9 items-center justify-center rounded-full border border-border/60 text-muted-foreground transition-colors hover:border-border hover:text-foreground"
                                >
                                    <Icon className="size-4" />
                                </Link>
                            ))}
                        </div>
                    </div>

                    {FooterSections.map((column) => (
                        <div key={column.heading}>
                            <h3 className="text-sm font-semibold font-heading">{column.heading}</h3>
                            <ul className="mt-4 flex flex-col gap-3">
                                {column.links.map((link) => (
                                    <li key={link.label}>
                                        <Link
                                            href={link.href}
                                            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-border/60 pt-8 sm:flex-row">
                    <p className="text-xs text-muted-foreground">
                        © {Temporal.Now.plainDateISO().year} {config.authors[0].name}. Released under the{" "}
                        <Link
                            className="hover:underline active:underline"
                            href="https://github.com/xcfio/cnpi-routine/blob/main/LICENSE"
                        >
                            MIT License
                        </Link>
                        .
                    </p>

                    <Tooltip>
                        <TooltipTrigger
                            render={<time dateTime={config.edited.toPlainDate().toString()} />}
                            className="text-xs text-muted-foreground"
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
