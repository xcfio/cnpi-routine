import { Type } from "typebox"

export const Shift = Type.Union(
    [Type.Literal(1, { description: "Morning shift" }), Type.Literal(2, { description: "Day shift" })],
    {
        description:
            "Numeric code identifying the class shift during which a program or section is held. Allowed values: 1 (Morning), 2 (Day)"
    }
)
