import { randomUUIDv7 } from "node:crypto"
import { Type } from "typebox"

export const UUID = Type.String({
    description:
        "Universally unique identifier (UUID) in canonical 8-4-4-4-12 hexadecimal format, using lowercase letters only (e.g. a UUIDv7). Used as a unique ID for records.",
    examples: [typeof randomUUIDv7 === "function" ? randomUUIDv7() : "00000000-0000-7000-8000-000000000000"],
    pattern: "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$"
})

export const Phone = Type.String({
    pattern: "^01[3-9][0-9]{8}$",
    minLength: 11,
    maxLength: 11,
    description:
        "Bangladesh mobile number in local format: 11 digits starting with 01, followed by an operator digit from 3 to 9 and 8 more digits. No country code.",
    examples: ["01712345678", "01912345678", "01312345678"]
})
