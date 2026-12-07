import { Department } from "@/schema/department"
import { Semester } from "@/schema/semester"
import { Phone, UUID } from "@/schema/util"
import { Section } from "@/schema/section"
import { Subject } from "@/schema/subject"
import { Period } from "@/schema/period"
import { Shift } from "@/schema/shift"
import { Room } from "@/schema/room"
import { Week } from "@/schema/week"
import { Type } from "typebox"

export const Routine = Type.Object({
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
    teacher: Phone
})
