import { DepartmentBooks, Semester } from "@/types/department"

export const FirstSemester68 = new Map<number, string>([
    [21011, "Engineering Drawing"],
    [25711, "Bangla-I"],
    [25712, "English-I"],
    [25911, "Mathematics-I"],
    [25912, "Physics-I"],
    [26711, "Basic Electricity"],
    [26811, "Basic Electronics"]
])

export const SecondSemester68 = new Map<number, string>([
    [25721, "Bangla-II"],
    [25722, "English-II"],
    [25811, "Social Science"],
    [25812, "Physical Education & Life skills Development"],
    [25913, "Chemistry"],
    [25921, "Mathematics-II"],
    [26721, "Electrical Circuits-I"],
    [26821, "Electronic Devices and Circuits"]
])

export const ThirdSemester68 = new Map<number, string>([
    [25922, "Physics-II"],
    [25931, "Mathematics-III"],
    [28511, "Computer Office Application"],
    [26731, "Electrical Circuits-II"],
    [26831, "Digital Electronics-I"],
    [26832, "Power Electronics"]
])

export const FourthSemester68 = new Map<number, string>([
    [25841, "Accounting"],
    [26741, "Electrical Installation, Planning and Estimating"],
    [26742, "DC Machine"],
    [26841, "Digital Electronics-II"],
    [26842, "Communication Engineering"],
    [26843, "Networks, Filters and Transmission lines"],
    [26844, "Electronic servicing"]
])

export const FifthSemester68 = new Map<number, string>([
    [25851, "Principles of Marketing"],
    [25852, "Industrial Management"],
    [28567, "Programming in C"],
    [26751, "Generation of Electrical Power"],
    [26752, "Electrical & Electronic Measurements-I"],
    [26851, "Television Engineering"],
    [26852, "Electronic Appliances"],
    [28654, "Bio-Medical Instruments"]
])

export const SixthSemester68 = new Map<number, string>([
    [26761, "AC Machine-I"],
    [26764, "Transmission and Distribution of Electrical Power"],
    [26763, "Electrical & Electronic Measurements-II"],
    [26861, "TV Studio and Broadcasting"],
    [26862, "Microcontroller and Embedded System"],
    [26863, "PCB Design and Prototyping"],
    [29041, "Environmental Studies"]
])

export const SeventhSemester68 = new Map<number, string>([
    [25831, "Business Communication"],
    [25853, "Innovation & Entrepreneurship"],
    [26771, "AC Machine-II"],
    [26871, "Microwave Radar and Navigation Aids"],
    [26872, "Industrial Automation and PLC"],
    [26873, "Control System and Robotics"],
    [26874, "Electronic Project"]
])

export const Books68 = new Map<Semester, DepartmentBooks>([
    [1, FirstSemester68],
    [2, SecondSemester68],
    [3, ThirdSemester68],
    [4, FourthSemester68],
    [5, FifthSemester68],
    [6, SixthSemester68],
    [7, SeventhSemester68]
])
