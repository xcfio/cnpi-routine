import { Department, ReadOnlyDepartment } from "@/types/department"
import { Books69 } from "./books"

export const ReadOnlyDepartment69: ReadOnlyDepartment = {
    name: "Food Technology",
    code: 69
} as const

export const Department69: Department = {
    ...ReadOnlyDepartment69,
    subject: Books69
}
