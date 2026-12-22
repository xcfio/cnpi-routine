import { Shift } from "@/schema/shift"
import { Static } from "typebox"

type Num = "0" | "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9"
type Hour = `0${Exclude<Num, "0">}` | `1${"0" | "1" | "2"}`
type Minute = `${"0" | "1" | "2" | "3" | "4" | "5"}${Num}`
type Slot = `${Hour}:${Minute} ${"AM" | "PM"}`

export const Time = new Map<Static<typeof Shift>, [Slot, Slot, Slot, Slot, Slot, Slot, Slot, Slot]>([
    [1, ["08:45 AM", "09:20 AM", "09:55 AM", "10:30 AM", "11:05 AM", "11:40 AM", "12:15 PM", "12:50 PM"]],
    [2, ["01:20 PM", "01:55 PM", "02:30 PM", "03:05 PM", "03:40 PM", "04:15 PM", "04:50 PM", "05:25 PM"]]
])
