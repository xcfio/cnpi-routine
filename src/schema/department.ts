import { Type } from "typebox"

export const Department = Type.Union(
    [
        Type.Literal(67, { description: "67 - Electrical Technology" }),
        Type.Literal(68, { description: "68 - Electronics Technology" }),
        Type.Literal(69, { description: "69 - Food Technology" }),
        Type.Literal(72, { description: "72 - Refrigeration and Air Conditioning Technology" }),
        Type.Literal(85, { description: "85 - Computer Science and Technology" }),
        Type.Literal(92, { description: "92 - Mechatronics Technology" })
    ],
    {
        description:
            "Numeric department code identifying a technology department. Allowed values: 67 (Electrical), 68 (Electronics), 69 (Food), 72 (RAC), 85 (Computer Science), 92 (Mechatronics)"
    }
)
