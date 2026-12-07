import { Type } from "typebox"
import { Phone, UUID } from "@/schema/util"

export const Teacher = Type.Object(
    {
        id: UUID,
        name: Type.String({
            minLength: 1,
            description: "Full name of the teacher, including any title or honorific if used",
            examples: ["Md Mahidul Islam"]
        }),
        designation: Type.String({
            minLength: 1,
            description:
                'Official job title or rank of the teacher at the institute (e.g. "Instructor", "Junior Instructor", "Chief Instructor")',
            examples: ["Instructor", "Junior Instructor"]
        }),
        phone: Phone
    },
    {
        description: "A teacher at the institute, with a unique ID, name, designation and contact phone number"
    }
)
