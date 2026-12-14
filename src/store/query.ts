import { createJSONStorage, persist } from "zustand/middleware"
import { Routine } from "@/schema/routine"
import { Static, Type } from "typebox"
import { create } from "zustand"

const Schema = Type.Pick(Routine, ["department", "semester", "shift", "section"])
export const QueryStore = create<Static<typeof Schema> | null>()(
    persist(() => null as Static<typeof Schema> | null, {
        name: "query",
        storage: createJSONStorage(() => sessionStorage),
        merge: (persisted, current) => (persisted as Static<typeof Schema>) ?? current
    })
)
