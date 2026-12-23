import { Routine as TRoutine } from "@/schema/routine"
import { req, res } from "@/schema/api"
import { valuesOf } from "@/schema/util"
import { Time } from "@/static/time"
import { Week } from "@/schema/week"
import { Static } from "typebox"

const Department = valuesOf(req.properties.department)
type Slot = (Static<typeof TRoutine> & { StartTime: string; EndTime: string }) | null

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
    for (const entry of x) Routine[entry.day][entry.start - 1] = entry

    // const handleDownload = () => {}

    // const details = (slot: Slot) => (
    //     <div className="flex flex-col">
    //         <span className="font-medium">{slot.subject}</span>
    //         <span className="text-muted-foreground">Name: Will be added</span>
    //         <span>{teachers.get(slot.teacher)?.name ?? "Unknown teacher"}</span>
    //     </div>
    // )

    // return (
    //     <main className="flex flex-1 items-center justify-center px-4 py-8 sm:px-6">
    //         <Card className="w-full min-w-0">
    //             <CardHeader>
    //                 <CardTitle>Class Routine</CardTitle>
    //                 <CardDescription>
    //                     {DEPARTMENTS[query.department]}, Semester {query.semester}, Shift {query.shift}, Section{" "}
    //                     {query.section ?? "A"}
    //                 </CardDescription>
    //                 <CardAction>
    //                     <Button variant="outline" onClick={handleDownload}>
    //                         Download
    //                     </Button>
    //                 </CardAction>
    //             </CardHeader>

    //             <CardPanel className="flex flex-col gap-8">
    //                 {routine.routine.length === 0 ? (
    //                     <Empty>
    //                         <EmptyHeader>
    //                             <EmptyTitle>No classes yet</EmptyTitle>
    //                             <EmptyDescription>
    //                                 This routine has no classes. Please check back later.
    //                             </EmptyDescription>
    //                         </EmptyHeader>
    //                     </Empty>
    //                 ) : (
    //                     <>
    //                         {/* Phones and tablets: one table per day */}
    //                         <div className="flex flex-col gap-6 lg:hidden">
    //                             {days.map((day) => (
    //                                 <section key={day.value} className="flex flex-col gap-2">
    //                                     <h2 className="font-semibold">{day.label}</h2>
    //                                     {day.slots.length === 0 ? (
    //                                         <p className="text-muted-foreground text-sm">No classes</p>
    //                                     ) : (
    //                                         <Table>
    //                                             <TableHeader>
    //                                                 <TableRow>
    //                                                     <TableHead>Period</TableHead>
    //                                                     <TableHead>Class</TableHead>
    //                                                     <TableHead>Room</TableHead>
    //                                                 </TableRow>
    //                                             </TableHeader>
    //                                             <TableBody>
    //                                                 {day.slots.map((slot) => (
    //                                                     <TableRow key={slot.id}>
    //                                                         <TableCell>
    //                                                             <div className="flex flex-col">
    //                                                                 <span>
    //                                                                     {slot.start === slot.end
    //                                                                         ? slot.start
    //                                                                         : `${slot.start}–${slot.end}`}
    //                                                                 </span>
    //                                                                 <span className="text-muted-foreground text-xs">
    //                                                                     {timeRange(slot.start, slot.end)}
    //                                                                 </span>
    //                                                             </div>
    //                                                         </TableCell>
    //                                                         <TableCell className="whitespace-normal">
    //                                                             {details(slot)}
    //                                                         </TableCell>
    //                                                         <TableCell className="whitespace-normal">
    //                                                             {slot.room}
    //                                                         </TableCell>
    //                                                     </TableRow>
    //                                                 ))}
    //                                             </TableBody>
    //                                         </Table>
    //                                     )}
    //                                 </section>
    //                             ))}
    //                         </div>

    //                         {/* Large screens: weekly grid */}
    //                         <div className="hidden lg:block">
    //                             <Table>
    //                                 <TableHeader>
    //                                     <TableRow>
    //                                         <TableHead>Day</TableHead>
    //                                         {PERIODS.map((p) => (
    //                                             <TableHead key={p}>
    //                                                 <div className="flex flex-col">
    //                                                     <span>{p}</span>
    //                                                     <span className="text-xs font-normal">{timeRange(p, p)}</span>
    //                                                 </div>
    //                                             </TableHead>
    //                                         ))}
    //                                     </TableRow>
    //                                 </TableHeader>
    //                                 <TableBody>
    //                                     {days.flatMap((day) =>
    //                                         toLanes(day.slots).map((lane, i, lanes) => (
    //                                             <TableRow key={`${day.value}-${i}`}>
    //                                                 {i === 0 && (
    //                                                     <TableCell rowSpan={lanes.length}>{day.label}</TableCell>
    //                                                 )}
    //                                                 {PERIODS.map((p) => {
    //                                                     const slot = lane.find((s) => s.start <= p && p <= s.end)
    //                                                     if (!slot) return <TableCell key={p} />
    //                                                     if (slot.start !== p) return null
    //                                                     return (
    //                                                         <TableCell
    //                                                             key={p}
    //                                                             colSpan={slot.end - slot.start + 1}
    //                                                             className="whitespace-normal"
    //                                                         >
    //                                                             {details(slot)}
    //                                                             <span className="text-muted-foreground">
    //                                                                 {slot.room}
    //                                                             </span>
    //                                                         </TableCell>
    //                                                     )
    //                                                 })}
    //                                             </TableRow>
    //                                         ))
    //                                     )}
    //                                 </TableBody>
    //                             </Table>
    //                         </div>
    //                     </>
    //                 )}

    //                 {routine.teacher.length > 0 && (
    //                     <section className="flex flex-col gap-2">
    //                         <h2 className="font-semibold">Teachers</h2>
    //                         <Table>
    //                             <TableHeader>
    //                                 <TableRow>
    //                                     <TableHead>Name</TableHead>
    //                                     <TableHead className="hidden sm:table-cell">Designation</TableHead>
    //                                     <TableHead>Phone</TableHead>
    //                                 </TableRow>
    //                             </TableHeader>
    //                             <TableBody>
    //                                 {routine.teacher.map((t) => (
    //                                     <TableRow key={t.id}>
    //                                         <TableCell className="whitespace-normal">
    //                                             <div className="flex flex-col">
    //                                                 <span>{t.name}</span>
    //                                                 <span className="text-muted-foreground sm:hidden">
    //                                                     {t.designation}
    //                                                 </span>
    //                                             </div>
    //                                         </TableCell>
    //                                         <TableCell className="hidden sm:table-cell">{t.designation}</TableCell>
    //                                         <TableCell>
    //                                             <Button variant="link" render={<a href={`tel:${t.phone}`} />}>
    //                                                 {t.phone}
    //                                             </Button>
    //                                         </TableCell>
    //                                     </TableRow>
    //                                 ))}
    //                             </TableBody>
    //                         </Table>
    //                     </section>
    //                 )}
    //             </CardPanel>
    //         </Card>
    //     </main>
    // )
    return <></>
}
