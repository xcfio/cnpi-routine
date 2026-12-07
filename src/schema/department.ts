import { Type } from "typebox"

export const Department = Type.Union(
    [
        Type.Literal(67, { description: "Electrical Technology (code 67)" }),
        Type.Literal(68, { description: "Electronics Technology (code 68)" }),
        Type.Literal(69, { description: "Food Technology (code 69)" }),
        Type.Literal(72, { description: "Refrigeration and Air Conditioning Technology (code 72)" }),
        Type.Literal(85, { description: "Computer Science and Technology (code 85)" }),
        Type.Literal(92, { description: "Mechatronics Technology (code 92)" })
    ],
    {
        description:
            "Numeric department code identifying a technology department. Allowed values: 67 (Electrical), 68 (Electronics), 69 (Food), 72 (RAC), 85 (Computer Science), 92 (Mechatronics)"
    }
)
