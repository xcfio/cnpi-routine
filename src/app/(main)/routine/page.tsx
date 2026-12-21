"use client"

import { useQueryStates, parseAsInteger, parseAsString } from "nuqs"
import { ErrorAlert } from "@/app/(main)/routine/(component)/error"
import { Routine } from "@/app/(main)/routine/(component)/routine"
import { Loading } from "@/app/(main)/routine/(component)/loading"
import { Button } from "@/components/ui/button"
import { RoutineStore } from "@/store/routine"
import { Link } from "@/components/ui/link"
import { QueryStore } from "@/store/query"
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

    const stored = QueryStore()
    const query: Static<typeof req> | null = Value.Check(req, params)
        ? params
        : Value.Check(req, stored)
          ? stored
          : null

    if (!query) {
        return (
            <ErrorAlert
                title="Invalid request"
                description="Some required parameters are missing or invalid."
                action={<Link href="/">Search again</Link>}
            />
        )
    }

    const CachedRoutine = RoutineStore()
    if (CachedRoutine && "routine" in CachedRoutine && CachedRoutine.routine.length > 0) {
        const isValid = CachedRoutine.routine.every((entry) => {
            return (
                entry.department === query.department &&
                entry.semester === query.semester &&
                entry.shift === query.shift &&
                entry.section === query.section
            )
        })

        if (isValid) return <Routine query={query} routine={CachedRoutine} />
    }

    if (typeof window !== "undefined") RoutineStore.setState(null, true)

    const url = `api/routine?${new URLSearchParams(Object.fromEntries(Object.entries(query).map(([k, v]) => [k, String(v)])))}`
    const { data, error, isLoading, mutate } = useSWR<Static<typeof res>, HTTPError>(url, {
        onSuccess: (x) => RoutineStore.setState(x)
    })

    if (isLoading) {
        return <Loading title="Loading your routine" description="Getting your exercises and schedule ready." />
    }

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
