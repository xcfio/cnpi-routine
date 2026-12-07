import { Department, ReadOnlyDepartment } from "@/types/department"
import { Books85 } from "./books"

export const ReadOnlyDepartment85: ReadOnlyDepartment = {
    name: "Computer Technology",
    code: 85
} as const

export const Department85: Department = {
    ...ReadOnlyDepartment85,
    subject: Books85
}
