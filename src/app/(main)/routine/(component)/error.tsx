import type { ComponentProps, ReactNode } from "react"
import { CircleAlertIcon } from "lucide-react"

import { Alert, AlertAction, AlertDescription, AlertTitle } from "@/components/ui/alert"

type ErrorAlertProps = Omit<ComponentProps<typeof Alert>, "title" | "variant" | "children"> & {
    title?: ReactNode
    description?: ReactNode
    action?: ReactNode
}

export function ErrorAlert({
    title = "Something went wrong",
    description = "Please try again.",
    action,
    ...props
}: ErrorAlertProps) {
    return (
        <main className="flex flex-1 items-center justify-center px-4 py-8 sm:px-6">
            <div className="w-full max-w-md">
                <Alert variant="error" {...props}>
                    <CircleAlertIcon />
                    <AlertTitle>{title}</AlertTitle>
                    <AlertDescription>{description}</AlertDescription>
                    {action && <AlertAction>{action}</AlertAction>}
                </Alert>
            </div>
        </main>
    )
}
