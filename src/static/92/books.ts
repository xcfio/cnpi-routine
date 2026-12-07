import { DepartmentBooks, Semester } from "@/types/department"

export const FirstSemester92 = new Map<number, string>([
    [21011, "Engineering Drawing"],
    [25711, "Bangla-I"],
    [25712, "English-I"],
    [25812, "Physical Education & Life Skills Development"],
    [25911, "Mathematics-I"],
    [25912, "Physics-I"],
    [26711, "Basic Electricity"],
    [27011, "Basic Workshop Practice"]
])

export const SecondSemester92 = new Map<number, string>([
    [25721, "Bangla-II"],
    [25722, "English-II"],
    [25921, "Mathematics-II"],
    [25922, "Physics-II"],
    [26811, "Basic Electronics"],
    [27012, "Machine Shop Practice I"],
    [27021, "Mechanical Engineering Drawing"]
])

export const ThirdSemester92 = new Map<number, string>([
    [25811, "Social Science"],
    [25831, "Business Communication"],
    [25913, "Chemistry"],
    [25931, "Mathematics-III"],
    [28511, "Computer Office Application"],
    [26821, "Electronic Devices & Circuits"],
    [27031, "Mechanical Engineering Materials"],
    [29232, "Basic Mechatronics"]
])

export const FourthSemester92 = new Map<number, string>([
    [25841, "Accounting"],
    [28567, "Programming in C"],
    [27032, "Machine Shop Practice II"],
    [27041, "Engineering Mechanics"],
    [27131, "Engineering Thermodynamics"],
    [29041, "Environmental Studies"],
    [29241, "Electrical Circuits & Machine"]
])

export const FifthSemester92 = new Map<number, string>([
    [25851, "Principles of Marketing"],
    [25852, "Industrial Management"],
    [26845, "Digital Electronics"],
    [27051, "Fluid Mechanics & Machineries"],
    [27055, "Manufacturing Process"],
    [27152, "Power Plant Engineering"],
    [29251, "Programmable Logic Controller"]
])

export const SixthSemester92 = new Map<number, string>([
    [26833, "Industrial Electronics"],
    [27061, "Strength of Materials"],
    [27062, "Mechanical Measurement & Metrology"],
    [27063, "CAD & CAM"],
    [29261, "Microprocessor & Microcontroller Applications"],
    [29262, "Instrumentation & Control System"]
])

export const SeventhSemester92 = new Map<number, string>([
    [25853, "Innovation & Entrepreneurship"],
    [27071, "Design of Machine Elements"],
    [27075, "Production Planning & Control"],
    [27172, "Hybrid & Electric Vehicle"],
    [29271, "Mechatronics Engineering Project"],
    [29272, "Industrial Automation System Design"],
    [29273, "Networks & Communications"],
    [29274, "Robotics, Manufacture & Process Engineering"]
])

export const Books92 = new Map<Semester, DepartmentBooks>([
    [1, FirstSemester92],
    [2, SecondSemester92],
    [3, ThirdSemester92],
    [4, FourthSemester92],
    [5, FifthSemester92],
    [6, SixthSemester92],
    [7, SeventhSemester92]
])
