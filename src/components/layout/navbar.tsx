import { Theme } from "@/components/tools/theme"
import { Logo } from "@/components/icon/logo"
import { Link } from "@/components/ui/link"
import { ArrowRight } from "lucide-react"

export function Navbar() {
    return (
        <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
            <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
                <Link variant={"ghost"} href="/" className="flex items-center gap-1 px-0 hover:bg-background">
                    <Logo />
                    <span className="text-lg font-semibold tracking-tight">Class Routine</span>
                </Link>

                <nav className="hidden items-center gap-8 md:flex">
                    <Link
                        variant={"ghost"}
                        key={"link.label"}
                        href={"link.href"}
                        className="text-sm px-0 font-medium text-muted-foreground transition-colors hover:text-foreground hover:bg-background"
                    >
                        {"link.label"}
                    </Link>
                </nav>
                <div className="flex items-center justify-center gap-2">
                    <Theme />

                    <Link className="rounded-full" href={"/contact"}>
                        {"Contact"}
                        <ArrowRight className="size-4" />
                    </Link>
                </div>
            </div>
        </header>
    )
}
