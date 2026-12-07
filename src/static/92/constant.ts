import { Department, ReadOnlyDepartment } from "@/types/department"
import { Books92 } from "./books"

export const ReadOnlyDepartment92: ReadOnlyDepartment = {
    name: "Mechatronics",
    code: 92
} as const

export const Department92: Department = {
    ...ReadOnlyDepartment92,
    subject: Books92
}
