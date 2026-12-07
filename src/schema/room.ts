import { Type } from "typebox"

export const Room = Type.String({
    minLength: 1,
    description: 'Name or number of the room where a class is held, as a free-form string (e.g. "101", "Lab 2")',
    examples: ["N-109", "Network Lab"]
})
