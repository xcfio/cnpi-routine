import { RoutineAPIResponse } from "@/schema/api"
import { Routine } from "@/schema/routine"
import { Static, Type } from "typebox"
import { Value } from "typebox/value"
import { UUID } from "@/schema/util"

import data from "@/static/routine.json"

const Schema = Type.Pick(Routine, ["department", "semester", "shift", "section"])

export function GET(request: Request) {
    const Teacher = new Set<Static<typeof UUID>>()
    let query = Object.fromEntries(new URL(request.url).searchParams.entries()) as unknown

    query = Value.Default(Schema, query)
    query = Value.Clean(Schema, query)
    query = Value.Convert(Schema, query)

    if (!Value.Check(Schema, query)) return Response.json(Value.Errors(Schema, query), { status: 422 })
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

    if (!Value.Check(RoutineAPIResponse.properties.routine, routine)) {
        return Response.json(Value.Errors(RoutineAPIResponse.properties.routine, routine), { status: 500 })
    }

    if (!Value.Check(RoutineAPIResponse.properties.teacher, teacher)) {
        return Response.json(Value.Errors(RoutineAPIResponse.properties.teacher, teacher), { status: 500 })
    }

    const res: Static<typeof RoutineAPIResponse> = { routine: routine, teacher }
    return Response.json(res, { status: 200 })
}
