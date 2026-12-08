import { Routine } from "@/schema/routine"
import { Teacher } from "@/schema/teacher"
import { Type, Static } from "typebox"
import { Value } from "typebox/value"
import raw from "./routine.json"

export const RoutineData = Type.Object({
    routine: Type.Array(Routine),
    teacher: Type.Array(Teacher)
})

function load(input: unknown): Static<typeof RoutineData> {
    if (Value.Check(RoutineData, input)) return input
    const errors = [...Value.Errors(RoutineData, input)].slice(0, 10)
    throw new Error("Routine data is invalid", { cause: errors })
}

export const data = load(raw)
