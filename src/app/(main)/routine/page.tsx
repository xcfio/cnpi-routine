"use client"

import { useQueryStates, parseAsInteger, parseAsString } from "nuqs"
import { ErrorAlert } from "@/app/(main)/routine/(component)/error"
import { Routine } from "@/app/(main)/routine/(component)/routine"
import { RoutineStore } from "@/store/routine"
import { Link } from "@/components/ui/link"
import { QueryStore } from "@/store/query"
import { Value } from "typebox/value"
import { req } from "@/schema/api"
import { Static } from "typebox"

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
    return <Routine query={query} routine={CachedRoutine!} />
}
