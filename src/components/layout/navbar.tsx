import { Theme } from "@/components/tools/theme"
import { Logo } from "@/components/icon/logo"
import { Link } from "@/components/ui/link"
import { Github } from "@/components/icon/github"
import { ArrowRight } from "lucide-react"

export function Navbar() {
    return (
        <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
            <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
                <Link
                    variant={"ghost"}
                    href="/"
                    className="flex items-center gap-1 px-0 hover:bg-background font-heading"
                >
                    <Logo className="size-8" />
                    <span className="text-lg font-semibold tracking-tight">Class Routine</span>
                </Link>

                <div className="flex items-center justify-center gap-2">
                    <Theme />

                    <Link
                        className="rounded-full"
                        href="https://github.com/xcfio/cnpi-routine"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <Github className="size-4" />
                        {"GitHub"}
                        <ArrowRight className="size-4" />
                    </Link>
                </div>
            </nav>
        </header>
    )
}
