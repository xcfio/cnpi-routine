"use client"

import { useQueryState, parseAsInteger } from "nuqs"
import { req, res } from "@/schema/api"

export default () => {
    const query = {
        department: useQueryState("department", parseAsInteger),
        semester: useQueryState("semester", parseAsInteger),
        shift: useQueryState("shift", parseAsInteger),
        section: useQueryState("section", { defaultValue: "A" })
    }

    return <p>{JSON.stringify(query)}</p>
}
