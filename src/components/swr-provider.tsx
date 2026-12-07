"use client"

import { fetcher } from "@/lib/fetch"
import { HTTPError } from "ky"
import { SWRConfig } from "swr"

export function SWRProvider({ children }: { children: React.ReactNode }) {
    return (
        <SWRConfig
            value={{
                fetcher: fetcher.get,
                revalidateOnFocus: false,
                revalidateOnReconnect: true,
                onErrorRetry: (error, _key, _config, revalidate, { retryCount }) => {
                    if (error instanceof HTTPError && error.response.status < 500) return
                    if (retryCount >= 3) return
                    setTimeout(() => void revalidate({ retryCount }), 5000 * 2 ** retryCount)
                }
            }}
        >
            {children}
        </SWRConfig>
    )
}
