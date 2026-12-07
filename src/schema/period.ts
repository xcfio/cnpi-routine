import { Type } from "typebox"

export const Period = Type.Union(
    [
        Type.Literal(1, { description: "1st class period of the shift" }),
        Type.Literal(2, { description: "2nd class period of the shift" }),
        Type.Literal(3, { description: "3rd class period of the shift" }),
        Type.Literal(4, { description: "4th class period of the shift" }),
        Type.Literal(5, { description: "5th class period of the shift" }),
        Type.Literal(6, { description: "6th class period of the shift" }),
        Type.Literal(7, { description: "7th class period of the shift" })
    ],
    { description: "Class period number within a shift, from 1 (first period) to 7 (last period)" }
)
