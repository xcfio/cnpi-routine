export const config = {
    name: "CNPI Routine",
    tagline: "A simple, fast, and responsive routine management web app.",
    description:
        "CNPI Routine is a web application designed to help users manage their daily routines efficiently. It provides a user-friendly interface and various features to track and organize tasks, ensuring productivity and time management.",
    url: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://routine-cnpi.netlify.app"),
    edited: new Temporal.PlainDateTime(2026, 12, 7, 7, 0, 0),
    authors: [
        {
            name: "Omar Faruk",
            avatar: "https://avatars.githubusercontent.com/u/119097812?v=4",
            url: "https://xcfio.com/",
            github: "https://github.com/xcfio/",
            linkedin: "https://www.linkedin.com/in/omar-faruk-xcfio/",
            facebook: "https://www.facebook.com/mathfloor/"
        }
    ],
    contact: {
        email: "hello@xcfio.com",
        address: "Rajshahi, Bangladesh"
    }
} as const
