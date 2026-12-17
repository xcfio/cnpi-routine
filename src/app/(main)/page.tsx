"use client"

import { Select, SelectItem, SelectPopup, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Field as UIField, FieldError, FieldLabel } from "@/components/ui/field"
import { Form, Field, useForm } from "@formisch/react"
import { toValibot } from "typebox-to-valibot"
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

const Shift = valuesOf(req.properties.shift)
const ShiftCode = Shift.map((x) => x.code)

const Section = valuesOf(req.properties.section)
const Semester = valuesOf(req.properties.semester)

export default () => {
    const form = useForm({ schema })
    const [error, setError] = useState<string | null>(null)

    const router = useRouter()

    function onSubmit(data: InferOutput<typeof schema>) {
        if (Value.Check(req, data)) {
            QueryStore.setState(data)
            router.push(
                `/routine?${new URLSearchParams(Object.fromEntries(Object.entries(data).map(([k, v]) => [k, String(v)])))}`
            )
        } else {
            const errors = Value.Errors(req, data)
            setError(JSON.stringify(errors))
        }
    }

    return (
        <Form of={form} onSubmit={onSubmit}>
            <Field of={form} path={["department"]}>
                {(field) => {
                    const invalid = field.errors !== null
                    const selected = DepartmentCode.find((input) => input === field.input) ?? null

                    return (
                        <UIField invalid={invalid}>
                            <FieldLabel>Department</FieldLabel>
                            <Select
                                name={field.props.name}
                                inputRef={field.props.ref}
                                value={selected}
                                onValueChange={(item) => field.onChange(item!)}
                            >
                                <SelectTrigger
                                    autoFocus={field.props.autoFocus}
                                    onFocus={field.props.onFocus}
                                    onBlur={field.props.onBlur}
                                >
                                    <SelectValue>
                                        {(item: (typeof DepartmentCode)[number] | null) =>
                                            item ? (
                                                <span className="flex items-center gap-2">
                                                    <span className="truncate">
                                                        {Department.find((x) => x.code === item)?.description ??
                                                            "Unknown Department"}
                                                    </span>
                                                </span>
                                            ) : (
                                                <span className="text-muted-foreground">Select your Department</span>
                                            )
                                        }
                                    </SelectValue>
                                </SelectTrigger>
                                <SelectPopup>
                                    {DepartmentCode.map((item) => (
                                        <SelectItem key={item} value={item}>
                                            <span className="flex items-center gap-2">
                                                <span className="truncate">
                                                    {Department.find((x) => x.code === item)?.description}
                                                </span>
                                            </span>
                                        </SelectItem>
                                    ))}
                                </SelectPopup>
                            </Select>
                            <FieldError match={invalid}>Invalid Department</FieldError>
                        </UIField>
                    )
                }}
            </Field>
        </Form>
    )
}
