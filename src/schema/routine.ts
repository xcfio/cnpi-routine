import { Department } from "@/schema/department"
import { Semester } from "@/schema/semester"
import { Section } from "@/schema/section"
import { Subject } from "@/schema/subject"
import { Period } from "@/schema/period"
import { Shift } from "@/schema/shift"
import { Room } from "@/schema/room"
import { Week } from "@/schema/week"
import { UUID } from "@/schema/util"
import { Type } from "typebox"

export const Routine = Type.Object(
    {
        id: UUID,
        department: Department,
        semester: Semester,
        shift: Shift,
        section: Section,
        day: Week,
        start: Period,
        end: Period,
        subject: Subject,
        room: Room,
        teacher: UUID
    },
    {
        description:
            "A single scheduled class slot in the weekly routine: which department, semester, shift and section attends which subject, on which day, between which periods, in which room and with which teacher"
    }
)
