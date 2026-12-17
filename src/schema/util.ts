import { randomUUIDv7 } from "node:crypto"
import { TLiteral, TLiteralValue, TUnion, Type } from "typebox"

export const UUID = Type.String({
    description:
        "UUIDv7 (RFC 9562) in canonical 8-4-4-4-12 hexadecimal format, using lowercase letters only. Time-ordered unique ID for records.",
    examples: [typeof randomUUIDv7 === "function" ? randomUUIDv7() : "01890a5d-ac96-774b-bcce-b302099a8057"],
    pattern: "^[0-9a-f]{8}-[0-9a-f]{4}-7[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$"
})

export const Phone = Type.String({
    pattern: "^01[3-9][0-9]{8}$",
    minLength: 11,
    maxLength: 11,
    description:
        "Bangladesh mobile number in local format: 11 digits starting with 01, followed by an operator digit from 3 to 9 and 8 more digits. No country code.",
    examples: ["01712345678", "01912345678", "01312345678"]
})

export function valuesOf<T extends TLiteralValue>(schema: TUnion<(TLiteral<T> & { description?: string })[]>) {
    return schema.anyOf.map((s) => ({
        code: s.const,
        description: s.description ?? ""
    }))
}
