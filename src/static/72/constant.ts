import { Department, ReadOnlyDepartment } from "@/types/department"
import { Books72 } from "./books"

export const ReadOnlyDepartment72: ReadOnlyDepartment = {
    name: "RAC Technology",
    code: 72
} as const

export const Department72: Department = {
    ...ReadOnlyDepartment72,
    subject: Books72
}
