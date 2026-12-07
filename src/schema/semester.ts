import { Type } from "typebox"

export const Semester = Type.Union(
    [
        Type.Literal(1, { description: "1st semester" }),
        Type.Literal(2, { description: "2nd semester" }),
        Type.Literal(3, { description: "3rd semester" }),
        Type.Literal(4, { description: "4th semester" }),
        Type.Literal(5, { description: "5th semester" }),
        Type.Literal(6, { description: "6th semester" }),
        Type.Literal(7, { description: "7th semester" })
    ],
    {
        description:
            "Semester number within a program, from 1 (first semester) to 7 (last semester). Matches the semester digit (4th digit) of the subject code"
    }
)
