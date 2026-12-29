import { Card, CardAction, CardDescription, CardHeader, CardPanel, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { useFormatForAria, useFormatForDisplay, useHotkey } from "@tanstack/react-hotkeys"
import { Routine as TRoutine } from "@/schema/routine"
import { Button } from "@/components/ui/button"
import { Kbd } from "@/components/ui/kbd"
import { valuesOf } from "@/schema/util"
import { req, res } from "@/schema/api"
import { Time } from "@/static/time"
import { Week } from "@/schema/week"
import { Static } from "typebox"
import { toast } from "sonner"

const Department = valuesOf(req.properties.department)
const Semester = valuesOf(req.properties.semester)
const Shift = valuesOf(req.properties.shift)
const Section = valuesOf(req.properties.section)

const Periods = [1, 2, 3, 4, 5, 6, 7] as const
const Days = [
    { value: 7, label: "Sunday" },
    { value: 1, label: "Monday" },
    { value: 2, label: "Tuesday" },
    { value: 3, label: "Wednesday" },
    { value: 4, label: "Thursday" }
] as const

type Slot = (Static<typeof TRoutine> & { StartTime: string; EndTime: string }) | null
type Block = { slot: Slot; start: number; span: number }

function toBlocks(slots: Slot[]): Block[] {
    const blocks: Block[] = []
    slots.forEach((slot, i) => {
        const last = blocks.at(-1)
        if (slot && last?.slot === slot) last.span++
        else blocks.push({ slot, start: i + 1, span: 1 })
    })
    return blocks
}

export function Routine({ query, routine }: { query: Static<typeof req>; routine: Static<typeof res> }) {
    const { department, semester, shift, section = "N/A" } = query
    const time = Time.get(shift)

    const Routine: Record<Static<typeof Week>, [Slot, Slot, Slot, Slot, Slot, Slot, Slot]> = {
        1: [null, null, null, null, null, null, null], // Monday
        2: [null, null, null, null, null, null, null], // Tuesday
        3: [null, null, null, null, null, null, null], // Wednesday
        4: [null, null, null, null, null, null, null], // Thursday
        5: [null, null, null, null, null, null, null], // Friday (Placeholder as there is no data for Friday)
        6: [null, null, null, null, null, null, null], // Saturday (Placeholder as there is no data for Saturday)
        7: [null, null, null, null, null, null, null] // Sunday
    }

    if (!time) {
        throw new Error("Time not found")
    }

    const x = routine.routine.map((item) => ({ ...item, StartTime: time[item.start - 1], EndTime: time[item.end] }))
    for (const entry of x) {
        // A class takes every period from start to end
        for (let period: number = entry.start; period <= entry.end; period++) {
            const taken = Routine[entry.day][period - 1]
            if (taken) console.warn(`Classes ${taken.id} and ${entry.id} overlap in period ${period}`)
            Routine[entry.day][period - 1] = entry
        }
    }

    const week = Days.map((day) => ({ ...day, blocks: toBlocks(Routine[day.value]) }))
    const teacherName = (id: string) => routine.teacher.find((t) => t.id === id)?.name ?? id

    useHotkey("Control+S", onClick)
    const formatForAria = useFormatForAria()
    const formatForDisplay = useFormatForDisplay()

    // Intentionally left blank for future implementation of download functionality. This function will handle the download of the routine data when implemented.
    // oxlint-disable-next-line unicorn/consistent-function-scoping
    function onClick() {
        toast.info("Not implemented yet")
    }

    return (
        <main className="flex flex-1 items-center justify-center px-4 py-8 sm:px-6">
            <Card className="w-full min-w-0">
                <CardHeader>
                    <CardTitle render={<h1 />}>Class Routine</CardTitle>
                    <CardDescription>
                        {Department.find((x) => x.code === department)?.description},{" "}
                        {Semester.find((x) => x.code === semester)?.description},{" "}
                        {Shift.find((x) => x.code === shift)?.description},{" "}
                        {Section.find((x) => x.code === section)?.description}
                    </CardDescription>
                    {/* <CardAction>
                        <Button variant="outline" onClick={onClick} aria-keyshortcuts={formatForAria("Control+S")}>
                            Download <Kbd className="hidden lg:flex text-center">{formatForDisplay("Control+S")}</Kbd>
                        </Button>
                    </CardAction> */}
                </CardHeader>

                <CardPanel className="flex flex-col gap-8">
                    {/* Base layout (phones and tablets): one table per day */}
                    <div className="flex flex-col gap-6 lg:hidden">
                        {week.map((day) => (
                            <section key={day.value} className="flex flex-col gap-2">
                                <h2 className="font-semibold">{day.label}</h2>
                                {day.blocks.every((block) => !block.slot) ? (
                                    <p className="text-muted-foreground text-sm">No classes</p>
                                ) : (
                                    <Table>
                                        <TableCaption className="sr-only">{day.label} classes</TableCaption>
                                        <TableHeader>
                                            <TableRow>
                                                <TableHead scope="col">Period</TableHead>
                                                <TableHead scope="col">Class</TableHead>
                                                <TableHead scope="col">Room</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {day.blocks.map(
                                                ({ slot, start }) =>
                                                    slot && (
                                                        <TableRow key={start}>
                                                            <TableHead scope="row" className="h-auto py-2 align-top">
                                                                <div className="flex flex-col">
                                                                    <span>
                                                                        {slot.start === slot.end
                                                                            ? slot.start
                                                                            : `${slot.start}–${slot.end}`}
                                                                    </span>
                                                                    <span className="text-muted-foreground text-xs font-normal">
                                                                        {slot.StartTime}
                                                                    </span>
                                                                    <span className="text-muted-foreground text-xs font-normal">
                                                                        to {slot.EndTime}
                                                                    </span>
                                                                </div>
                                                            </TableHead>
                                                            <TableCell className="whitespace-normal align-top">
                                                                <div className="flex flex-col wrap-anywhere">
                                                                    <span className="font-medium">{slot.subject}</span>
                                                                    <span className="text-muted-foreground">
                                                                        {teacherName(slot.teacher)}
                                                                    </span>
                                                                </div>
                                                            </TableCell>
                                                            <TableCell className="whitespace-normal align-top">
                                                                {slot.room}
                                                            </TableCell>
                                                        </TableRow>
                                                    )
                                            )}
                                        </TableBody>
                                    </Table>
                                )}
                            </section>
                        ))}
                    </div>

                    {/* Large screens: weekly grid */}
                    <div className="hidden lg:block">
                        <Table className="table-fixed">
                            <TableCaption className="sr-only">Weekly class routine</TableCaption>
                            <TableHeader>
                                <TableRow>
                                    <TableHead scope="col">Day</TableHead>
                                    {Periods.map((p) => (
                                        <TableHead
                                            key={p}
                                            scope="col"
                                            className="h-auto border-l py-2 whitespace-normal"
                                        >
                                            <div className="flex flex-col">
                                                <span>Period {p}</span>
                                                <span className="text-xs font-normal">{time[p - 1]}</span>
                                                <span className="text-xs font-normal">to {time[p]}</span>
                                            </div>
                                        </TableHead>
                                    ))}
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {week.map((day) => (
                                    <TableRow key={day.value}>
                                        <TableHead scope="row">{day.label}</TableHead>
                                        {day.blocks.map(({ slot, start, span }) => (
                                            <TableCell
                                                key={start}
                                                colSpan={span}
                                                className="border-l whitespace-normal align-top"
                                            >
                                                {slot ? (
                                                    <div className="flex flex-col wrap-anywhere">
                                                        <span className="font-medium">{slot.subject}</span>
                                                        <span className="text-muted-foreground">
                                                            {teacherName(slot.teacher)}
                                                        </span>
                                                        <span className="text-muted-foreground">
                                                            <span className="sr-only">Room </span>
                                                            {slot.room}
                                                        </span>
                                                    </div>
                                                ) : (
                                                    <span className="sr-only">No class</span>
                                                )}
                                            </TableCell>
                                        ))}
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>

                    <section className="flex flex-col gap-2">
                        <h2 className="font-semibold">Teachers</h2>
                        <Table>
                            <TableCaption className="sr-only">Teacher contacts</TableCaption>
                            <TableHeader>
                                <TableRow>
                                    <TableHead scope="col">Name</TableHead>
                                    <TableHead scope="col" className="hidden sm:table-cell">
                                        Designation
                                    </TableHead>
                                    <TableHead scope="col">Phone</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {routine.teacher.map((t) => (
                                    <TableRow key={t.id}>
                                        <TableCell className="whitespace-normal">
                                            <div className="flex flex-col">
                                                <span>{t.name}</span>
                                                <span className="text-muted-foreground sm:hidden">{t.designation}</span>
                                            </div>
                                        </TableCell>
                                        <TableCell className="hidden sm:table-cell">{t.designation}</TableCell>
                                        <TableCell>
                                            <Button
                                                variant="link"
                                                aria-label={`Call ${t.name}, ${t.phone}`}
                                                render={<a href={`tel:${t.phone}`} />}
                                                className="tabular-nums"
                                            >
                                                {t.phone}
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </section>
                </CardPanel>
            </Card>
        </main>
    )
}
