import { createJSONStorage, persist } from "zustand/middleware"
import { Static, Type } from "typebox"
import { create } from "zustand"

const Schema = Type.Object({ time: Type.String({ format: "date-time" }) })
export const LastFetchedAt = create<Static<typeof Schema> | null>()(
    persist(() => null as Static<typeof Schema> | null, {
        name: "last-fetched-at",
        storage: createJSONStorage(() => localStorage),
        merge: (persisted, current) => (persisted as Static<typeof Schema>) ?? current
    })
)
