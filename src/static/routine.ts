import { Routine as SingleRoutine } from "@/schema/routine"
import { Teacher } from "@/schema/teacher"
import { Type } from "typebox"

export const Routine = Type.Object({
    routine: Type.Array(SingleRoutine),
    teacher: Type.Array(Teacher)
})
