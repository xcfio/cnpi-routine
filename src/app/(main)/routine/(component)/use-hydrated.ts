import { RoutineStore } from "@/store/routine"
import { LastFetchedAt } from "@/store/time"
import { useEffect, useState } from "react"
import { QueryStore } from "@/store/query"

export function useHydrated() {
    const [hydrated, setHydrated] = useState(false)

    useEffect(() => {
        const stores = [QueryStore, RoutineStore, LastFetchedAt]
        const check = () => setHydrated(stores.every((s) => s.persist.hasHydrated()))

        check()
        const clean = stores.map((s) => s.persist.onFinishHydration(check))
        return () => clean.forEach((u) => u())
    }, [])

    return hydrated
}
