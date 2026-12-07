import { Department } from "@/schema/department"
import { Semester } from "@/schema/semester"
import { Phone, UUID } from "@/schema/util"
import { Section } from "@/schema/section"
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
    room: Room,
    teacher: Phone
})

type Routine = {
    id: typeof UUID
    department: string
    shift: string
    section: string
    day: string
    start_time: string
    end_time: string
    subject_code: string
    teacher_id: string
    room: string
}
