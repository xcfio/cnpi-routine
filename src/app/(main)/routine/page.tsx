"use client"

import { useQueryStates, parseAsInteger, parseAsString } from "nuqs"
import { ErrorAlert } from "@/app/(main)/routine/(component)/error"
import { Routine } from "@/app/(main)/routine/(component)/routine"
import { Loading } from "@/app/(main)/routine/(component)/loading"
import { Button } from "@/components/ui/button"
import { RoutineStore } from "@/store/routine"
import { LastFetchedAt } from "@/store/time"
import { Link } from "@/components/ui/link"
import { useEffect, useState } from "react"
import { QueryStore } from "@/store/query"
import { req, res } from "@/schema/api"
import { Value } from "typebox/value"
import { Static } from "typebox"
import { HTTPError } from "ky"
import useSWR from "swr"

function useHydrated() {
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

function isCacheValid(
    cache: ReturnType<(typeof RoutineStore)["getState"]>,
    query: ReturnType<(typeof QueryStore)["getState"]>,
    create: ReturnType<(typeof LastFetchedAt)["getState"]>
): cache is Static<typeof res> {
    if (!cache || !query || !create || !create.time) return false
    if (!Value.Check(res, cache)) return false

    const expiry = Temporal.Instant.from(create.time).add({ hours: 720 })
    if (Temporal.Instant.compare(expiry, Temporal.Now.instant()) < 0) return false

    return cache.routine.every(
        (e) =>
            e.department === query.department &&
            e.semester === query.semester &&
            e.shift === query.shift &&
            e.section === query.section
    )
}

export default function RoutinePage() {
    const [params] = useQueryStates({
        department: parseAsInteger,
        semester: parseAsInteger,
        shift: parseAsInteger,
        section: parseAsString.withDefault("A")
    })

    const hydrated = useHydrated()
    const stored = QueryStore()
    const cache = RoutineStore()
    const time = LastFetchedAt()

    const query: ReturnType<(typeof QueryStore)["getState"]> = Value.Check(req, params)
        ? params
        : Value.Check(req, stored)
          ? stored
          : null

    const hasValidCache = hydrated && isCacheValid(cache, query, time)

    const url =
        hydrated && query && !hasValidCache
            ? `api/routine?${new URLSearchParams(
                  Object.fromEntries(Object.entries(query).map(([k, v]) => [k, String(v)]))
              )}`
            : null

    const { data, error, isLoading, mutate } = useSWR<Static<typeof res>, HTTPError>(url, {
        onSuccess: (x) => {
            LastFetchedAt.setState({ time: Temporal.Now.instant().toString() })
            RoutineStore.setState(x)
        }
    })

    if (!hydrated || isLoading) {
        return <Loading title="Loading your routine" description="Getting your exercises and schedule ready." />
    }

    if (!query) {
        return (
            <ErrorAlert
                title="Invalid request"
                description="Some required parameters are missing or invalid."
                action={<Link href="/">Search again</Link>}
            />
        )
    }

    if (hasValidCache) return <Routine query={query} routine={cache} />
    if (error?.response?.status === 404) {
        return (
            <ErrorAlert
                title="Routine not found"
                description="We couldn't find this routine. It may have been moved or the link might be wrong."
                action={<Link href="/">Search again</Link>}
            />
        )
    }

    if (error || !data) {
        return (
            <ErrorAlert
                title="Couldn't load the routine"
                description="Something went wrong while fetching it. Please try again."
                action={<Button onClick={() => void mutate()}>Try again</Button>}
            />
        )
    }

    return <Routine query={query} routine={data} />
}
