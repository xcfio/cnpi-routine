import { DepartmentBooks, Semester } from "@/types/department"

export const FirstSemester67 = new Map<number, string>([
    [21011, "Engineering Drawing"],
    [25711, "Bangla-I"],
    [25712, "English-I"],
    [25812, "Physical Education & Life skill Development"],
    [25911, "Mathematics-I"],
    [25912, "Physics-I"],
    [26711, "Basic Electricity"],
    [26712, "Electrical Engineering Materials"]
])

export const SecondSemester67 = new Map<number, string>([
    [25721, "Bangla-II"],
    [25722, "English-II"],
    [25921, "Mathematics-II"],
    [25922, "Physics-II"],
    [26721, "Electrical Circuits-I"],
    [26722, "Electrical Engineering Drawing"],
    [26811, "Basic Electronics"]
])

export const ThirdSemester67 = new Map<number, string>([
    [25931, "Mathematics-III"],
    [25913, "Chemistry"],
    [28511, "Computer Office Applications"],
    [26731, "Electrical Circuits-II"],
    [26732, "Electrical Appliances"],
    [26833, "Industrial Electronics"]
])

export const FourthSemester67 = new Map<number, string>([
    [25811, "Social Science"],
    [25841, "Accounting"],
    [26741, "Electrical Installation, Planning and Estimating"],
    [26742, "DC Machine"],
    [26743, "Electrical Engineering Project-I"],
    [26845, "Digital Electronics"],
    [27044, "Applied Mechanics"]
])

export const FifthSemester67 = new Map<number, string>([
    [25851, "Principle of Marketing"],
    [25852, "Industrial Management"],
    [26751, "Generation of Electrical Power"],
    [26752, "Electrical & Electronic Measurements-I"],
    [26753, "Testing and Maintenance of Electrical Equipments"],
    [26754, "Electrical Engineering Project-II"],
    [26853, "Microprocessor & Microcontroller"]
])

export const SixthSemester67 = new Map<number, string>([
    [28567, "Programming in C"],
    [26761, "AC Machine-I"],
    [26762, "Transmission and Distribution of Electrical Power-I"],
    [26763, "Electrical & Electronic Measurements-II"],
    [26842, "Communication Engineering"],
    [29041, "Environmental Studies"]
])

export const SeventhSemester67 = new Map<number, string>([
    [25831, "Business Communication"],
    [25853, "Innovation & Entrepreneurship"],
    [26771, "AC Machine-II"],
    [26772, "Transmission and Distribution of Electrical Power-II"],
    [26773, "Switch Gear and Protection"],
    [26774, "Electrical Engineering Project-III"],
    [26875, "Automation Engineering & PLC"]
])

export const Books67 = new Map<Semester, DepartmentBooks>([
    [1, FirstSemester67],
    [2, SecondSemester67],
    [3, ThirdSemester67],
    [4, FourthSemester67],
    [5, FifthSemester67],
    [6, SixthSemester67],
    [7, SeventhSemester67]
])
