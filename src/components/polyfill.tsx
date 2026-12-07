"use client"

import { temporal } from "@/lib/temporal"
import { useEffect } from "react"

temporal()

declare global {
    interface Window {
        umami?: { track(name: string, data?: Record<string, boolean>): unknown }
    }
}

export function TemporalPolyfill() {
    useEffect(() => {
        const native = !("polyfilled" in globalThis.Temporal)

        if (native) {
            console.info("[Temporal] Running on native Temporal API.")
        } else {
            console.warn("[Temporal] Native support not detected. Polyfill loaded via temporal-polyfill.")
        }

        // Wait up to 10s for the Umami script
        let tries = 0
        const timer = setInterval(() => {
            if (window.umami) {
                if (native) {
                    window.umami.track("temporal-supported")
                } else {
                    window.umami.track("temporal-not-supported")
                }
            }
            if (window.umami || ++tries >= 20) clearInterval(timer)
        }, 500)

        return () => clearInterval(timer)
    }, [])

    return null
}
