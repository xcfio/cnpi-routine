import { createJSONStorage, persist } from "zustand/middleware"
import { RoutineData } from "@/static/routine"
import { Static } from "typebox"
import { create } from "zustand"

export const RoutineStore = create<Static<typeof RoutineData> | null>()(
    persist(() => null as Static<typeof RoutineData> | null, {
        name: "routine",
        storage: createJSONStorage(() => sessionStorage),
        merge: (persisted, current) => (persisted as Static<typeof RoutineData>) ?? current
    })
)
