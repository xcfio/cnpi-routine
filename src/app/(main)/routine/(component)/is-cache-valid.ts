import { RoutineStore } from "@/store/routine"
import { LastFetchedAt } from "@/store/time"
import { QueryStore } from "@/store/query"
import { Value } from "typebox/value"
import { res } from "@/schema/api"
import { Static } from "typebox"

export function isCacheValid(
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
