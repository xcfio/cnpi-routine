import { Department, ReadOnlyDepartment } from "@/types/department"
import { Books68 } from "./books"

export const ReadOnlyDepartment68: ReadOnlyDepartment = {
    name: "Electronics Technology",
    code: 68
} as const

export const Department68: Department = {
    ...ReadOnlyDepartment68,
    subject: Books68
}
