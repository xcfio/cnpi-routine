"use client"

import { Select, SelectItem, SelectPopup, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Field as UIField, FieldError, FieldLabel } from "@/components/ui/field"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { useFormatForAria, useHotkey } from "@tanstack/react-hotkeys"
import { Form, Field, submit, useForm } from "@formisch/react"
import { ArrowRight, CircleAlert } from "lucide-react"
import { Button } from "@/components/ui/button"
import { toValibot } from "typebox-to-valibot"
import { LastFetchedAt } from "@/store/time"
import { useRouter } from "next/navigation"
import { QueryStore } from "@/store/query"
import { valuesOf } from "@/schema/util"
import { InferOutput } from "valibot"
import { Value } from "typebox/value"
import { req } from "@/schema/api"
import { useState } from "react"

const schema = toValibot(req)

const Department = valuesOf(req.properties.department)
const DepartmentCode = Department.map((x) => x.code)

const Semester = valuesOf(req.properties.semester)
const SemesterCode = Semester.map((x) => x.code)

const Shift = valuesOf(req.properties.shift)
const ShiftCode = Shift.map((x) => x.code)

const Section = valuesOf(req.properties.section)
const SectionCode = Section.map((x) => x.code)

export default () => {
    const router = useRouter()
    const form = useForm({ schema })
    const [error, setError] = useState<string | null>(null)

    const formatForAria = useFormatForAria()
    useHotkey("Enter", () => submit(form))

    function onSubmit(data: InferOutput<typeof schema>) {
        if (Value.Check(req, data)) {
            QueryStore.setState(data)
            LastFetchedAt.setState({ time: Temporal.Now.instant().toString() })

            router.push(
                `/routine?${new URLSearchParams(Object.fromEntries(Object.entries(data).map(([k, v]) => [k, String(v)])))}`
            )
        } else {
            const errors = Value.Errors(req, data)
            setError(JSON.stringify(errors, null, 2))
        }
    }

    return (
        <main className="flex flex-1 items-center justify-center px-4 py-8 sm:px-6">
            <Card className="w-full max-w-2xl">
                <CardHeader className="my-2">
                    <CardTitle id="routine-title">Find your class routine</CardTitle>
                    <CardDescription id="routine-help"> All fields are required except section.</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col">
                    {error && (
                        <Alert variant="error" className="mb-5">
                            <CircleAlert />
                            <AlertTitle>We couldn’t load your routine.</AlertTitle>
                            <AlertDescription>{error}</AlertDescription>
                        </Alert>
                    )}

                    <Form
                        of={form}
                        onSubmit={onSubmit}
                        aria-labelledby="routine-title"
                        aria-describedby="routine-help"
                        className="grid grid-cols-1 items-start gap-5 sm:grid-cols-2"
                    >
                        <Field of={form} path={["department"]}>
                            {(field) => {
                                const invalid = field.errors !== null
                                const selected = DepartmentCode.find((x) => x === field.input) ?? null

                                return (
                                    <UIField invalid={invalid} className="min-w-0 sm:col-span-2">
                                        <FieldLabel>Department</FieldLabel>
                                        <Select
                                            name={field.props.name}
                                            inputRef={field.props.ref}
                                            value={selected}
                                            onValueChange={(item) => field.onChange(item!)}
                                            required
                                        >
                                            <SelectTrigger
                                                className="min-h-11 w-full"
                                                autoFocus={field.props.autoFocus}
                                                onFocus={field.props.onFocus}
                                                onBlur={field.props.onBlur}
                                            >
                                                <SelectValue>
                                                    {(item: (typeof DepartmentCode)[number] | null) =>
                                                        item ? (
                                                            <span className="truncate">
                                                                {Department.find((x) => x.code === item)?.description}
                                                            </span>
                                                        ) : (
                                                            <span className="text-muted-foreground">
                                                                Select your department
                                                            </span>
                                                        )
                                                    }
                                                </SelectValue>
                                            </SelectTrigger>
                                            <SelectPopup>
                                                {Department.map((x) => (
                                                    <SelectItem key={x.code} value={x.code} className="min-h-11">
                                                        {x.description}
                                                    </SelectItem>
                                                ))}
                                            </SelectPopup>
                                        </Select>
                                        <FieldError match={invalid}>Select your department.</FieldError>
                                    </UIField>
                                )
                            }}
                        </Field>

                        <Field of={form} path={["semester"]}>
                            {(field) => {
                                const invalid = field.errors !== null
                                const selected = SemesterCode.find((x) => x === field.input) ?? null

                                return (
                                    <UIField invalid={invalid} className="min-w-0">
                                        <FieldLabel>Semester</FieldLabel>
                                        <Select
                                            name={field.props.name}
                                            inputRef={field.props.ref}
                                            value={selected}
                                            onValueChange={(item) => field.onChange(item!)}
                                            required
                                        >
                                            <SelectTrigger
                                                className="min-h-11 w-full"
                                                autoFocus={field.props.autoFocus}
                                                onFocus={field.props.onFocus}
                                                onBlur={field.props.onBlur}
                                            >
                                                <SelectValue>
                                                    {(item: (typeof SemesterCode)[number] | null) =>
                                                        item ? (
                                                            <span className="truncate">
                                                                {Semester.find((x) => x.code === item)?.description}
                                                            </span>
                                                        ) : (
                                                            <span className="text-muted-foreground">
                                                                Select your semester
                                                            </span>
                                                        )
                                                    }
                                                </SelectValue>
                                            </SelectTrigger>
                                            <SelectPopup>
                                                {Semester.map((item) => (
                                                    <SelectItem key={item.code} value={item.code} className="min-h-11">
                                                        {item.description}
                                                    </SelectItem>
                                                ))}
                                            </SelectPopup>
                                        </Select>
                                        <FieldError match={invalid}>Select your semester.</FieldError>
                                    </UIField>
                                )
                            }}
                        </Field>

                        <Field of={form} path={["shift"]}>
                            {(field) => {
                                const invalid = field.errors !== null
                                const selected = ShiftCode.find((x) => x === field.input) ?? null

                                return (
                                    <UIField invalid={invalid} className="min-w-0">
                                        <FieldLabel>Shift</FieldLabel>
                                        <Select
                                            name={field.props.name}
                                            inputRef={field.props.ref}
                                            value={selected}
                                            onValueChange={(item) => field.onChange(item!)}
                                            required
                                        >
                                            <SelectTrigger
                                                className="min-h-11 w-full"
                                                autoFocus={field.props.autoFocus}
                                                onFocus={field.props.onFocus}
                                                onBlur={field.props.onBlur}
                                            >
                                                <SelectValue>
                                                    {(item: (typeof ShiftCode)[number] | null) =>
                                                        item ? (
                                                            <span className="truncate">
                                                                {Shift.find((x) => x.code === item)?.description}
                                                            </span>
                                                        ) : (
                                                            <span className="text-muted-foreground">
                                                                Select your shift
                                                            </span>
                                                        )
                                                    }
                                                </SelectValue>
                                            </SelectTrigger>
                                            <SelectPopup>
                                                {Shift.map((x) => (
                                                    <SelectItem key={x.code} value={x.code} className="min-h-11">
                                                        {x.description}
                                                    </SelectItem>
                                                ))}
                                            </SelectPopup>
                                        </Select>
                                        <FieldError match={invalid}>Select your shift.</FieldError>
                                    </UIField>
                                )
                            }}
                        </Field>

                        <Field of={form} path={["section"]}>
                            {(field) => {
                                const invalid = field.errors !== null
                                const selected = SectionCode.find((x) => x === field.input) ?? null

                                return (
                                    <UIField invalid={invalid} className="min-w-0 sm:col-span-2">
                                        <FieldLabel>Section (optional)</FieldLabel>
                                        <Select
                                            name={field.props.name}
                                            inputRef={field.props.ref}
                                            value={selected}
                                            onValueChange={(item) => field.onChange(item ?? undefined)}
                                        >
                                            <SelectTrigger
                                                className="min-h-11 w-full"
                                                autoFocus={field.props.autoFocus}
                                                onFocus={field.props.onFocus}
                                                onBlur={field.props.onBlur}
                                            >
                                                <SelectValue>
                                                    {(item: (typeof SectionCode)[number] | null) =>
                                                        field.isTouched && item ? (
                                                            Section.find((x) => x.code === item)?.description
                                                        ) : (
                                                            <span className="text-muted-foreground">
                                                                Select your section (if any)
                                                            </span>
                                                        )
                                                    }
                                                </SelectValue>
                                            </SelectTrigger>
                                            <SelectPopup>
                                                <SelectItem value={null} className="min-h-11">
                                                    No section
                                                </SelectItem>
                                                {Section.map((item) => (
                                                    <SelectItem key={item.code} value={item.code} className="min-h-11">
                                                        {item.description}
                                                    </SelectItem>
                                                ))}
                                            </SelectPopup>
                                        </Select>
                                        <FieldError match={invalid}>Select a valid section.</FieldError>
                                    </UIField>
                                )
                            }}
                        </Field>

                        <div className="flex sm:col-span-2 sm:justify-end">
                            <Button
                                type="submit"
                                className="w-full rounded-4xl sm:w-auto"
                                loading={form.isSubmitting}
                                aria-keyshortcuts={formatForAria("Enter")}
                            >
                                View routine
                                <ArrowRight aria-hidden="true" />
                            </Button>
                        </div>
                    </Form>
                </CardContent>
            </Card>
        </main>
    )
}
