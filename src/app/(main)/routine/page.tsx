"use client"

import { isCacheValid } from "@/app/(main)/routine/(component)/is-cache-valid"
import { useHydrated } from "@/app/(main)/routine/(component)/use-hydrated"
import { useQueryStates, parseAsInteger, parseAsString } from "nuqs"
import { ErrorAlert } from "@/app/(main)/routine/(component)/error"
import { Routine } from "@/app/(main)/routine/(component)/routine"
import { Loading } from "@/app/(main)/routine/(component)/loading"
import { Button } from "@/components/ui/button"
import { RoutineStore } from "@/store/routine"
import { LastFetchedAt } from "@/store/time"
import { Link } from "@/components/ui/link"
import { QueryStore } from "@/store/query"
import { useEffect, useRef } from "react"
import { req, res } from "@/schema/api"
import { Value } from "typebox/value"
import { Static } from "typebox"
import { HTTPError } from "ky"
import useSWR from "swr"

export default function RoutinePage() {
    const [params] = useQueryStates({
        department: parseAsInteger,
        semester: parseAsInteger,
        shift: parseAsInteger,
        section: parseAsString.withDefault("A")
    })

    const trackedRoutine = useRef<string | null>(null)
    const hydrated = useHydrated()
    const stored = QueryStore()
    const cache = RoutineStore()
    const time = LastFetchedAt()

    const query: ReturnType<(typeof QueryStore)["getState"]> = Value.Check(req, params)
        ? params
        : Value.Check(req, stored)
          ? stored
          : null

    const routineIdentifier = query
        ? `${query.department}-${query.semester}/${query.shift}(${query.section ?? "N/A"})`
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

    useEffect(() => {
        if (
            !routineIdentifier ||
            !hydrated ||
            isLoading ||
            (!hasValidCache && (error || !data)) ||
            trackedRoutine.current === routineIdentifier
        ) {
            return
        }

        window.umami?.track(routineIdentifier)
        trackedRoutine.current = routineIdentifier
    }, [routineIdentifier, hydrated, isLoading, hasValidCache, error, data])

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
