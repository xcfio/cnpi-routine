import { Department as TDepartment } from "@/schema/department"
import { Subject as TSubject } from "@/schema/subject"
import { Semester as TSemester } from "@/schema/semester"
import { Static } from "typebox"

export const Department67 = {
    name: "Electrical Technology",
    subject: new Map<Static<typeof TSemester>, Map<Static<typeof TSubject>, string>>([
        [
            1,
            new Map<Static<typeof TSubject>, string>([
                ["21011", "Engineering Drawing"],
                ["25711", "Bangla-I"],
                ["25712", "English-I"],
                ["25812", "Physical Education & Life skill Development"],
                ["25911", "Mathematics-I"],
                ["25912", "Physics-I"],
                ["26711", "Basic Electricity"],
                ["26712", "Electrical Engineering Materials"]
            ])
        ],
        [
            2,
            new Map<Static<typeof TSubject>, string>([
                ["25721", "Bangla-II"],
                ["25722", "English-II"],
                ["25921", "Mathematics-II"],
                ["25922", "Physics-II"],
                ["26721", "Electrical Circuits-I"],
                ["26722", "Electrical Engineering Drawing"],
                ["26811", "Basic Electronics"]
            ])
        ],
        [
            3,
            new Map<Static<typeof TSubject>, string>([
                ["25931", "Mathematics-III"],
                ["25913", "Chemistry"],
                ["28511", "Computer Office Applications"],
                ["26731", "Electrical Circuits-II"],
                ["26732", "Electrical Appliances"],
                ["26833", "Industrial Electronics"]
            ])
        ],
        [
            4,
            new Map<Static<typeof TSubject>, string>([
                ["25811", "Social Science"],
                ["25841", "Accounting"],
                ["26741", "Electrical Installation, Planning and Estimating"],
                ["26742", "DC Machine"],
                ["26743", "Electrical Engineering Project-I"],
                ["26845", "Digital Electronics"],
                ["27044", "Applied Mechanics"]
            ])
        ],
        [
            5,
            new Map<Static<typeof TSubject>, string>([
                ["25851", "Principle of Marketing"],
                ["25852", "Industrial Management"],
                ["26751", "Generation of Electrical Power"],
                ["26752", "Electrical & Electronic Measurements-I"],
                ["26753", "Testing and Maintenance of Electrical Equipments"],
                ["26754", "Electrical Engineering Project-II"],
                ["26853", "Microprocessor & Microcontroller"]
            ])
        ],
        [
            6,
            new Map<Static<typeof TSubject>, string>([
                ["28567", "Programming in C"],
                ["26761", "AC Machine-I"],
                ["26762", "Transmission and Distribution of Electrical Power-I"],
                ["26763", "Electrical & Electronic Measurements-II"],
                ["26842", "Communication Engineering"],
                ["29041", "Environmental Studies"]
            ])
        ],
        [
            7,
            new Map<Static<typeof TSubject>, string>([
                ["25831", "Business Communication"],
                ["25853", "Innovation & Entrepreneurship"],
                ["26771", "AC Machine-II"],
                ["26772", "Transmission and Distribution of Electrical Power-II"],
                ["26773", "Switch Gear and Protection"],
                ["26774", "Electrical Engineering Project-III"],
                ["26875", "Automation Engineering & PLC"]
            ])
        ]
    ])
}

export const Department68 = {
    name: "Electronics Technology",
    subject: new Map<Static<typeof TSemester>, Map<Static<typeof TSubject>, string>>([
        [
            1,
            new Map<Static<typeof TSubject>, string>([
                ["21011", "Engineering Drawing"],
                ["25711", "Bangla-I"],
                ["25712", "English-I"],
                ["25911", "Mathematics-I"],
                ["25912", "Physics-I"],
                ["26711", "Basic Electricity"],
                ["26811", "Basic Electronics"]
            ])
        ],
        [
            2,
            new Map<Static<typeof TSubject>, string>([
                ["25721", "Bangla-II"],
                ["25722", "English-II"],
                ["25811", "Social Science"],
                ["25812", "Physical Education & Life skills Development"],
                ["25913", "Chemistry"],
                ["25921", "Mathematics-II"],
                ["26721", "Electrical Circuits-I"],
                ["26821", "Electronic Devices and Circuits"]
            ])
        ],
        [
            3,
            new Map<Static<typeof TSubject>, string>([
                ["25922", "Physics-II"],
                ["25931", "Mathematics-III"],
                ["28511", "Computer office Application"],
                ["26731", "Electrical Circuits-II"],
                ["26831", "Digital Electronics-I"],
                ["26832", "Power Electronics"]
            ])
        ],
        [
            4,
            new Map<Static<typeof TSubject>, string>([
                ["25841", "Accounting"],
                ["26741", "Electrical Installation, Planning and Estimating"],
                ["26742", "DC Machine"],
                ["26841", "Digital Electronics-II"],
                ["26842", "Communication Engineering"],
                ["26843", "Networks, Filters and Transmission lines"],
                ["26844", "Electronic servicing"]
            ])
        ],
        [
            5,
            new Map<Static<typeof TSubject>, string>([
                ["25851", "Principles of Marketing"],
                ["25852", "Industrial Management"],
                ["28567", "Programming in C"],
                ["26751", "Generation of Electrical Power"],
                ["26752", "Electrical & Electronic Measurements-I"],
                ["26851", "Television Engineering"],
                ["26852", "Electronic Appliances"],
                ["28654", "Bio-Medical Instruments"]
            ])
        ],
        [
            6,
            new Map<Static<typeof TSubject>, string>([
                ["26761", "AC Machine-I"],
                ["26764", "Transmission and Distribution of Electrical Power"],
                ["26763", "Electrical & Electronic Measurements-II"],
                ["26861", "TV Studio and Broadcasting"],
                ["26862", "Microcontroller and Embedded System"],
                ["26863", "PCB Design and Prototyping"],
                ["29041", "Environmental Studies"]
            ])
        ],
        [
            7,
            new Map<Static<typeof TSubject>, string>([
                ["25831", "Business Communication"],
                ["25853", "Innovation & Entrepreneurship"],
                ["26771", "AC Machine-II"],
                ["26871", "Microwave Radar and Navigation Aids"],
                ["26872", "Industrial Automation and PLC"],
                ["26873", "Control System and Robotics"],
                ["26874", "Electronic Project"]
            ])
        ]
    ])
}

export const Department69 = {
    name: "Food Technology",
    subject: new Map<Static<typeof TSemester>, Map<Static<typeof TSubject>, string>>([
        [
            1,
            new Map<Static<typeof TSubject>, string>([
                ["21011", "Engineering Drawing"],
                ["25711", "Bangla-I"],
                ["25712", "English-I"],
                ["25812", "Physical Education & Life skills Development"],
                ["25911", "Mathematics-I"],
                ["25913", "Chemistry"],
                ["26911", "Food Engineering Fundamentals"],
                ["26912", "Food Safety & Hygiene Management"]
            ])
        ],
        [
            2,
            new Map<Static<typeof TSubject>, string>([
                ["25721", "Bangla-II"],
                ["25722", "English-II"],
                ["25912", "Physics-I"],
                ["25921", "Mathematics-II"],
                ["26711", "Basic Electricity"],
                ["26921", "Food Science & Nutrition"],
                ["26922", "Food Plant Layout & Design"],
                ["27011", "Basic Workshop Practice"]
            ])
        ],
        [
            3,
            new Map<Static<typeof TSubject>, string>([
                ["25811", "Social Science"],
                ["25922", "Physics-II"],
                ["25931", "Mathematics-III"],
                ["28511", "Computer office Application"],
                ["26811", "Basic Electronics"],
                ["26931", "Catering Management"],
                ["26932", "Food Industrial Chemistry"]
            ])
        ],
        [
            4,
            new Map<Static<typeof TSubject>, string>([
                ["25831", "Business Communication"],
                ["25841", "Accounting"],
                ["26941", "Food Microbiology-I"],
                ["26942", "Food Preservation-I"],
                ["26943", "Food Chemistry"],
                ["26944", "Food Packaging"],
                ["26945", "Dairy Products"],
                ["27041", "Engineering Mechanics"]
            ])
        ],
        [
            5,
            new Map<Static<typeof TSubject>, string>([
                ["25852", "Industrial Management"],
                ["26355", "Refrigeration & Cold Storage"],
                ["26951", "Food Microbiology-II"],
                ["26952", "Food Preservation-II"],
                ["26953", "Food Biotechnology"],
                ["26954", "Food & Beverage Products"],
                ["26955", "Food Industrial Instrumentation & Process Control"]
            ])
        ],
        [
            6,
            new Map<Static<typeof TSubject>, string>([
                ["26364", "Industrial Stoichiometry & Thermodynamics"],
                ["26365", "Instrumental Methods of Analysis"],
                ["26961", "Food Engineering Operation-I"],
                ["26962", "Food Process Industries-I"],
                ["26963", "Bakery Products"],
                ["26964", "Food Adulteration & Toxicology"],
                ["29041", "Environmental Studies"]
            ])
        ],
        [
            7,
            new Map<Static<typeof TSubject>, string>([
                ["25851", "Principles of Marketing"],
                ["25853", "Innovation & Entrepreneurship"],
                ["26971", "Food Engineering Operation-II"],
                ["26972", "Food Process Industries-II"],
                ["26973", "Food Quality Control & Assurance"],
                ["26974", "Confectionery Products"],
                ["26975", "Food Analysis"],
                ["26976", "Food Engineering Project"]
            ])
        ]
    ])
}

export const Department72 = {
    name: "RAC Technology",
    subject: new Map<Static<typeof TSemester>, Map<Static<typeof TSubject>, string>>([
        [
            1,
            new Map<Static<typeof TSubject>, string>([
                ["21011", "Engineering Drawing"],
                ["25711", "Bangla-I"],
                ["25712", "English-I"],
                ["25811", "Social Science"],
                ["25911", "Mathematics-I"],
                ["25912", "Physics-I"],
                ["27011", "Basic Workshop Practice"],
                ["27211", "RAC Fundamental"]
            ])
        ],
        [
            2,
            new Map<Static<typeof TSubject>, string>([
                ["25721", "Bangla-II"],
                ["25722", "English-II"],
                ["25812", "Physical Education & Life skills Development"],
                ["25913", "Chemistry"],
                ["25921", "Mathematics-II"],
                ["26711", "Basic Electricity"],
                ["27021", "Mechanical Engineering Drawing"],
                ["27031", "Mechanical Engineering Materials"]
            ])
        ],
        [
            3,
            new Map<Static<typeof TSubject>, string>([
                ["25831", "Business Communication"],
                ["25922", "Physics-II"],
                ["25931", "Mathematics-III"],
                ["26211", "Automobile Fundamentals"],
                ["26811", "Basic Electronics"],
                ["27131", "Engineering Thermodynamics"],
                ["27231", "RAC Cycles & Components"]
            ])
        ],
        [
            4,
            new Map<Static<typeof TSubject>, string>([
                ["25841", "Accounting"],
                ["27012", "Machine Shop Practice I"],
                ["27041", "Engineering Mechanics"],
                ["27241", "Circuits and Electrical Machine in RAC"],
                ["27242", "Transport RAC"],
                ["29041", "Environmental Studies"],
                ["28511", "Computer Office Application"]
            ])
        ],
        [
            5,
            new Map<Static<typeof TSubject>, string>([
                ["25851", "Principle of Marketing"],
                ["27043", "Metallurgy"],
                ["27051", "Fluid Mechanics & Machineries"],
                ["27052", "Mechanical Estimating & Costing"],
                ["27251", "Heating Ventilation & Air Conditioning"],
                ["27252", "Commercial & Industrial RAC"],
                ["28567", "Programming in C"]
            ])
        ],
        [
            6,
            new Map<Static<typeof TSubject>, string>([
                ["25852", "Industrial Management"],
                ["27055", "Manufacturing Process"],
                ["27061", "Strength of Materials"],
                ["27063", "CAD & CAM"],
                ["27065", "Plant Engineering & Maintenance"],
                ["27261", "Cooling & Heating Load Calculation"],
                ["27262", "RAC Plant Installation Maintenance & Operation"]
            ])
        ],
        [
            7,
            new Map<Static<typeof TSubject>, string>([
                ["25853", "Innovation & Entrepreneurship"],
                ["27075", "Production Planning & Control"],
                ["27271", "RAC System Analysis"],
                ["27272", "RAC Project"],
                ["27273", "Advance RAC"],
                ["27274", "RAC for Food Preservation"],
                ["29231", "Mechatronics & PLC"]
            ])
        ]
    ])
}

export const Department85 = {
    name: "Computer Technology",
    subject: new Map<Static<typeof TSemester>, Map<Static<typeof TSubject>, string>>([
        [
            1,
            new Map<Static<typeof TSubject>, string>([
                ["21011", "Engineering Drawing"],
                ["25711", "Bangla-I"],
                ["25712", "English-I"],
                ["25911", "Mathematics-I"],
                ["25912", "Physics-I"],
                ["28511", "Computer Office Application"],
                ["26711", "Basic Electricity"]
            ])
        ],
        [
            2,
            new Map<Static<typeof TSubject>, string>([
                ["25721", "Bangla-II"],
                ["25722", "English-II"],
                ["25812", "Physical Education & Life skills Development"],
                ["25913", "Chemistry"],
                ["25921", "Mathematics-II"],
                ["28521", "Python Programming"],
                ["28522", "Computer Graphics Design-I"],
                ["26811", "Basic Electronics"]
            ])
        ],
        [
            3,
            new Map<Static<typeof TSubject>, string>([
                ["25811", "Social Science"],
                ["25922", "Physics-II"],
                ["25931", "Mathematics-III"],
                ["28531", "Application Development Using Python"],
                ["28532", "Computer Graphics Design-II"],
                ["28533", "IT Support Services"],
                ["26831", "Digital Electronics-I"]
            ])
        ],
        [
            4,
            new Map<Static<typeof TSubject>, string>([
                ["25831", "Business Communication"],
                ["28541", "Java Programming"],
                ["28542", "Data Structure & Algorithm"],
                ["28543", "Computer Peripherals & Interfacing"],
                ["28544", "Web Design & Development-I"],
                ["26841", "Digital Electronics-II"],
                ["29041", "Environmental Studies"]
            ])
        ],
        [
            5,
            new Map<Static<typeof TSubject>, string>([
                ["25841", "Accounting"],
                ["28551", "Application Development Using Java"],
                ["28552", "Web Design & Development-II"],
                ["28553", "Computer Architecture & Microprocessor"],
                ["28554", "Data Communication"],
                ["28555", "Operating System"],
                ["28556", "Project Work-I"]
            ])
        ],
        [
            6,
            new Map<Static<typeof TSubject>, string>([
                ["25851", "Principles of Marketing"],
                ["25852", "Industrial Management"],
                ["28561", "Database Management System"],
                ["28562", "Computer Networking"],
                ["28563", "Sensor & IoT System"],
                ["28564", "Microcontroller Based System Design & Development"],
                ["28565", "Surveillance Security System"],
                ["28566", "Web Development Project"]
            ])
        ],
        [
            7,
            new Map<Static<typeof TSubject>, string>([
                ["25853", "Innovation & Entrepreneurship"],
                ["28571", "Digital Marketing Technique"],
                ["28572", "Network Administration & Services"],
                ["28573", "Cyber Security & Ethics"],
                ["28574", "Apps Development Project"],
                ["28575", "Multimedia & Animation"],
                ["28576", "Project Work-II"]
            ])
        ]
    ])
}

export const Department92 = {
    name: "Mechatronics",
    subject: new Map<Static<typeof TSemester>, Map<Static<typeof TSubject>, string>>([
        [
            1,
            new Map<Static<typeof TSubject>, string>([
                ["21011", "Engineering Drawing"],
                ["25711", "Bangla-I"],
                ["25712", "English-I"],
                ["25812", "Physical Education & Life Skills Development"],
                ["25911", "Mathematics-I"],
                ["25912", "Physics-I"],
                ["26711", "Basic Electricity"],
                ["27011", "Basic Workshop Practice"]
            ])
        ],
        [
            2,
            new Map<Static<typeof TSubject>, string>([
                ["25721", "Bangla-II"],
                ["25722", "English-II"],
                ["25921", "Mathematics-II"],
                ["25922", "Physics-II"],
                ["26811", "Basic Electronics"],
                ["27012", "Machine Shop Practice I"],
                ["27021", "Mechanical Engineering Drawing"]
            ])
        ],
        [
            3,
            new Map<Static<typeof TSubject>, string>([
                ["25811", "Social Science"],
                ["25831", "Business Communication"],
                ["25913", "Chemistry"],
                ["25931", "Mathematics-III"],
                ["28511", "Computer Office Application"],
                ["26821", "Electronic Devices & Circuits"],
                ["27031", "Mechanical Engineering Materials"],
                ["29232", "Basic Mechatronics"]
            ])
        ],
        [
            4,
            new Map<Static<typeof TSubject>, string>([
                ["25841", "Accounting"],
                ["28567", "Programming in C"],
                ["27032", "Machine Shop Practice II"],
                ["27041", "Engineering Mechanics"],
                ["27131", "Engineering Thermodynamics"],
                ["29041", "Environmental Studies"],
                ["29241", "Electrical Circuits & Machine"]
            ])
        ],
        [
            5,
            new Map<Static<typeof TSubject>, string>([
                ["25851", "Principles of Marketing"],
                ["25852", "Industrial Management"],
                ["26845", "Digital Electronics"],
                ["27051", "Fluid Mechanics & Machineries"],
                ["27055", "Manufacturing Process"],
                ["27152", "Power Plant Engineering"],
                ["29251", "Programmable Logic Controller"]
            ])
        ],
        [
            6,
            new Map<Static<typeof TSubject>, string>([
                ["26833", "Industrial Electronics"],
                ["27061", "Strength of Materials"],
                ["27062", "Mechanical Measurement & Metrology"],
                ["27063", "CAD & CAM"],
                ["29261", "Microprocessor & Microcontroller Applications"],
                ["29262", "Instrumentation & Control System"]
            ])
        ],
        [
            7,
            new Map<Static<typeof TSubject>, string>([
                ["25853", "Innovation & Entrepreneurship"],
                ["27071", "Design of Machine Elements"],
                ["27075", "Production Planning & Control"],
                ["27172", "Hybrid & Electric Vehicle"],
                ["29271", "Mechatronics Engineering Project"],
                ["29272", "Industrial Automation System Design"],
                ["29273", "Networks & Communications"],
                ["29274", "Robotics, Manufacture & Process Engineering"]
            ])
        ]
    ])
}

export const Subject = new Map<
    Static<typeof TDepartment>,
    Map<Static<typeof TSemester>, Map<Static<typeof TSubject>, string>>
>([
    [67, Department67.subject],
    [68, Department68.subject],
    [69, Department69.subject],
    [72, Department72.subject],
    [85, Department85.subject],
    [92, Department92.subject]
])
