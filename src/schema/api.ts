import { Type } from "typebox"
import { Routine } from "./routine"
import { Teacher } from "./teacher"

export const res = Type.Object({ routine: Type.Array(Routine), teacher: Type.Array(Teacher) })
export const req = Type.Interface([Type.Pick(Routine, ["department", "semester", "shift"])], {
    section: Type.Optional(Routine.properties.section)
})
