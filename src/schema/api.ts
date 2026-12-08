import { Type } from "typebox"
import { Routine } from "@/schema/routine"
import { Teacher } from "@/schema/teacher"

export const RoutineAPIResponse = Type.Object({
    routine: Type.Array(Routine),
    teacher: Type.Array(Teacher)
})
