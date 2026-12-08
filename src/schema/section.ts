import { Type } from "typebox"

export const Section = Type.Union(
    [Type.Literal("A", { description: "Section A" }), Type.Literal("B", { description: "Section B" })],
    {
        default: "A",
        description:
            'Letter identifying the section a class group belongs to within the same department, shift and semester. Allowed values: "A", "B"'
    }
)
