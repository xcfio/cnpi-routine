export type Semester = 1 | 2 | 3 | 4 | 5 | 6 | 7
export type DepartmentBooks = Map<number, string>

export type ReadOnlyDepartment = {
    readonly name: string
    readonly code: number
}
export type Department = ReadOnlyDepartment & { subject: Map<Semester, DepartmentBooks> }
