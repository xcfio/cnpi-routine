import { Type } from "typebox"
import { Routine } from "./routine"
import { Teacher } from "./teacher"

export const req = Type.Pick(Routine, ["department", "semester", "shift", "section"])
export const res = Type.Object({ routine: Type.Array(Routine), teacher: Type.Array(Teacher) })
