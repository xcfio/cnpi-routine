"use client"
import { useIsMobile } from "@/hooks/use-media-query"
import { RoutineStore } from "@/store/routine"
import { QueryStore } from "@/store/query"

export default function Home() {
    const phone = useIsMobile()

    return phone ? <L48rem /> : <M48rem />
}

function L48rem() {
    return <p></p>
}

function M48rem() {
    return <p></p>
}
