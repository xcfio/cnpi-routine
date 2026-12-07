import { DepartmentBooks, Semester } from "@/types/department"

export const FirstSemester72 = new Map<number, string>([
    [21011, "Engineering Drawing"],
    [25711, "Bangla-I"],
    [25712, "English-I"],
    [25811, "Social Science"],
    [25911, "Mathematics-I"],
    [25912, "Physics-I"],
    [27011, "Basic Workshop Practice"],
    [27211, "RAC Fundamental"]
])

export const SecondSemester72 = new Map<number, string>([
    [25721, "Bangla-II"],
    [25722, "English-II"],
    [25812, "Physical Education & Life skills Development"],
    [25913, "Chemistry"],
    [25921, "Mathematics-II"],
    [26711, "Basic Electricity"],
    [27021, "Mechanical Engineering Drawing"],
    [27031, "Mechanical Engineering Materials"]
])

export const ThirdSemester72 = new Map<number, string>([
    [25831, "Business Communication"],
    [25922, "Physics-II"],
    [25931, "Mathematics-III"],
    [26211, "Automobile Fundamentals"],
    [26811, "Basic Electronics"],
    [27131, "Engineering Thermodynamics"],
    [27231, "RAC Cycles & Components"]
])

export const FourthSemester72 = new Map<number, string>([
    [25841, "Accounting"],
    [27012, "Machine Shop Practice I"],
    [27041, "Engineering Mechanics"],
    [27241, "Circuits and Electrical Machine in RAC"],
    [27242, "Transport RAC"],
    [29041, "Environmental Studies"],
    [28511, "Computer Office Application"]
])

export const FifthSemester72 = new Map<number, string>([
    [25851, "Principle of Marketing"],
    [27043, "Metallurgy"],
    [27051, "Fluid Mechanics & Machineries"],
    [27052, "Mechanical Estimating & Costing"],
    [27251, "Heating Ventilation & Air Conditioning"],
    [27252, "Commercial & Industrial RAC"],
    [28567, "Programming in C"]
])

export const SixthSemester72 = new Map<number, string>([
    [25852, "Industrial Management"],
    [27055, "Manufacturing Process"],
    [27061, "Strength of Materials"],
    [27063, "CAD & CAM"],
    [27065, "Plant Engineering & Maintenance"],
    [27261, "Cooling & Heating Load Calculation"],
    [27262, "RAC Plant Installation Maintenance & Operation"]
])

export const SeventhSemester72 = new Map<number, string>([
    [25853, "Innovation & Entrepreneurship"],
    [27075, "Production Planning & Control"],
    [27271, "RAC System Analysis"],
    [27272, "RAC Project"],
    [27273, "Advance RAC"],
    [27274, "RAC for Food Preservation"],
    [29231, "Mechatronics & PLC"]
])

export const Books72 = new Map<Semester, DepartmentBooks>([
    [1, FirstSemester72],
    [2, SecondSemester72],
    [3, ThirdSemester72],
    [4, FourthSemester72],
    [5, FifthSemester72],
    [6, SixthSemester72],
    [7, SeventhSemester72]
])
