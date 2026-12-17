import { Footer } from "@/components/layout/footer"
import { Navbar } from "@/components/layout/navbar"
import { ReactNode } from "react"

export default function MainLayout({ children }: { children: ReactNode }) {
    return (
        <>
            <div className="flex flex-col min-h-svh min-w-svw">
                <Navbar />
                {children}
            </div>
            <Footer />
        </>
    )
}
