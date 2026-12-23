import { Footer } from "@/components/layout/footer"
import { Navbar } from "@/components/layout/navbar"
import { ReactNode, Suspense } from "react"

export default ({ children }: { children: ReactNode }) => {
    return (
        <Suspense
            fallback={
                <main aria-busy="true" className="flex-1 space-y-4 p-4">
                    <div className="h-8 w-1/3 rounded-md bg-muted motion-safe:animate-pulse" />
                    <div className="h-4 w-full rounded-md bg-muted motion-safe:animate-pulse" />
                    <div className="h-4 w-5/6 rounded-md bg-muted motion-safe:animate-pulse" />
                    <div className="h-64 w-full rounded-xl bg-muted motion-safe:animate-pulse" />
                </main>
            }
        >
            <div className="flex flex-col min-h-svh min-w-svw">
                <Navbar />
                {children}
            </div>
            {/* <Footer /> */}
        </Suspense>
    )
}
