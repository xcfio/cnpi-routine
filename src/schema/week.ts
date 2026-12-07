import { Type } from "typebox"

export const Week = Type.Union(
    [
        Type.Literal(1, { description: "Monday" }),
        Type.Literal(2, { description: "Tuesday" }),
        Type.Literal(3, { description: "Wednesday" }),
        Type.Literal(4, { description: "Thursday" }),
        Type.Literal(5, { description: "Friday" }),
        Type.Literal(6, { description: "Saturday" }),
        Type.Literal(7, { description: "Sunday" })
    ],
    { description: "Day of the week as a number, from 1 (Monday) to 7 (Sunday), following the ISO 8601 convention" }
)
