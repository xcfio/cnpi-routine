import type { ComponentProps, ReactNode } from "react"
import { cn } from "cn"

type LoadingStateProps = Omit<ComponentProps<"div">, "title" | "children"> & {
    title?: ReactNode
    description?: ReactNode
    action?: ReactNode
}

export function Loading({
    title = "Loading",
    description = "This will only take a moment.",
    action,
    className,
    ...props
}: LoadingStateProps) {
    return (
        <main className="flex flex-1 items-center justify-center px-4 py-8 sm:px-6">
            <div className="w-full max-w-md">
                <div
                    role="status"
                    aria-live="polite"
                    aria-busy="true"
                    className={cn(
                        "flex flex-col items-center gap-5 rounded-xl border bg-card px-6 py-10 text-center text-card-foreground",
                        className
                    )}
                    {...props}
                >
                    <Spinner />

                    <div className="flex flex-col gap-1.5">
                        <p className="text-base font-medium leading-none tracking-tight">{title}</p>
                        {description && <p className="text-sm text-muted-foreground text-balance">{description}</p>}
                    </div>

                    {action && <div className="pt-1">{action}</div>}
                </div>
            </div>
        </main>
    )
}

function Spinner() {
    return (
        <div className="relative size-14">
            {/* soft halo that breathes */}
            <span aria-hidden className="absolute inset-0 rounded-full bg-primary/10 motion-safe:animate-pulse" />

            {/* track + rotating arc */}
            <svg
                viewBox="0 0 56 56"
                fill="none"
                aria-hidden
                className="absolute inset-0 size-full -rotate-90 motion-safe:animate-spin animation-duration-[1.1s] [animation-timing-function:cubic-bezier(0.5,0.1,0.5,0.9)]"
            >
                <circle cx="28" cy="28" r="22" strokeWidth="3" className="stroke-primary/15" />
                <circle
                    cx="28"
                    cy="28"
                    r="22"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeDasharray="40 98.2"
                    className="stroke-primary"
                />
            </svg>

            {/* center dot, so reduced-motion users still see an indicator */}
            <span
                aria-hidden
                className="absolute left-1/2 top-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary"
            />
        </div>
    )
}
