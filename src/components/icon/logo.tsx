import type { ComponentProps } from "react"

export function Logo(props: ComponentProps<"svg">) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" role="img" aria-label="Routine logo" {...props}>
            <circle
                cx="256"
                cy="256"
                r="150"
                strokeWidth={14}
                className="fill-white stroke-[#0A1B3D] dark:fill-[#0A1B3D] dark:stroke-blue-400"
            />
            <path
                d="M256 124V146M388 256H366M256 388V366M124 256H146"
                fill="none"
                strokeWidth={10}
                strokeLinecap="round"
                className="stroke-[#0A1B3D]/50 dark:stroke-blue-400"
            />
            <path
                d="M256 256V176M256 256L312 292"
                fill="none"
                strokeWidth={14}
                strokeLinecap="round"
                className="stroke-blue-600 dark:stroke-[#7DB4FF]"
            />
        </svg>
    )
}
