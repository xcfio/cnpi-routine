import { Type } from "typebox"

export const Subject = Type.String({
    pattern: "^2[0-9]{2}[1-7][1-9]$",
    minLength: 5,
    maxLength: 5,
    description:
        "5-digit subject code in the format 2DDSN. '2' is a fixed prefix, DD is any 2-digit department code (e.g. 67, 85, or 5X for non-departmental subjects), S is the semester digit (1 to 7), and N is the subject number within that semester (1 to 9).",
    examples: ["25921", "28521", "26711"]
})
