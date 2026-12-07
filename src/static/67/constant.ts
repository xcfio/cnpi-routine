import { Department, ReadOnlyDepartment } from "@/types/department"
import { Books67 } from "./books"

export const ReadOnlyDepartment67: ReadOnlyDepartment = {
    name: "Electrical Technology",
    code: 67
} as const

export const Department67: Department = {
    ...ReadOnlyDepartment67,
    subject: Books67
}
