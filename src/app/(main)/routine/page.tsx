"use client"

import { useQueryStates, parseAsInteger, parseAsString } from "nuqs"
import { QueryStore } from "@/store/query"
import { Value } from "typebox/value"
import type { Static } from "typebox"
import { req } from "@/schema/api"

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

    return <p>{JSON.stringify(query)}</p>
}
