import { req as TReq, res as TRes } from "@/schema/api"
import { data } from "@/static/routine"
import { Value } from "typebox/value"
import { UUID } from "@/schema/util"
import { Static } from "typebox"

export function GET(request: Request) {
    const Teacher = new Set<Static<typeof UUID>>()
    let query = Object.fromEntries(new URL(request.url).searchParams.entries()) as unknown

    query = Value.Convert(TReq, query)
    query = Value.Default(TReq, query)
    query = Value.Clean(TReq, query)

    if (!Value.Check(TReq, query)) return Response.json(Value.Errors(TReq, query), { status: 422 })
    const routine = data.routine.filter((entry) => {
        if (entry.department !== query.department) return false
        if (entry.semester !== query.semester) return false
        if (entry.section !== query.section) return false
        if (entry.shift !== query.shift) return false

        Teacher.add(entry.teacher)
        return true
    })

    if (routine.length === 0) return Response.json({ error: "No routine found" }, { status: 404 })
    routine.sort((x, y) => (x.day % 7) - (y.day % 7) || x.start - y.start || x.end - y.end)
    const teacher = data.teacher.filter((x) => Teacher.has(x.id))

    const res: Static<typeof TRes> = { routine, teacher }
    return Response.json(res, { status: 200, headers: { "Cache-Control": "public, max-age=3600, s-maxage=86400" } })
}
