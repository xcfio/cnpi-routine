"use client"

import { type VariantProps } from "class-variance-authority"
import { mergeProps } from "@base-ui/react/merge-props"
import { buttonVariants } from "@/components/ui/button"
import { useRender } from "@base-ui/react/use-render"
import { Spinner } from "@/components/ui/spinner"
import type * as React from "react"
import NextLink from "next/link"
import { cn } from "cn"

type NextLinkProps = React.ComponentProps<typeof NextLink>

export interface LinkProps extends Omit<useRender.ComponentProps<"a">, "href"> {
    href: NextLinkProps["href"]
    variant?: VariantProps<typeof buttonVariants>["variant"]
    size?: VariantProps<typeof buttonVariants>["size"]
    loading?: boolean
}

export function Link({
    className,
    variant,
    size,
    render,
    children,
    href,
    loading = false,
    ...props
}: LinkProps): React.ReactElement {
    const defaultProps: useRender.ElementProps<"a"> = {
        children: (
            <>
                {children}
                {loading && <Spinner className="pointer-events-none absolute" data-slot="button-loading-indicator" />}
            </>
        ),
        className: cn(buttonVariants({ className, size, variant })),
        "aria-disabled": loading || undefined,
        tabIndex: loading ? -1 : undefined,
        onClick: (event) => {
            if (loading) event.preventDefault()
        }
    }

    return useRender({
        defaultTagName: "a",
        render: render ?? <NextLink href={href} />,
        props: mergeProps<"a">(defaultProps, props)
    })
}
