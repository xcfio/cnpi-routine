// oxlint-disable no-negated-condition, no-extend-native, typescript/ban-ts-comment, typescript/prefer-ts-expect-error, eslint-js/no-restricted-syntax, unicorn/no-typeof-undefined
import { Temporal, toTemporalInstant } from "temporal-polyfill"

// TODO: Drop temporal polyfill by 26th February 2027, when Temporal is supported in all major browsers (https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal#browser_compatibility)
export function temporal() {
    if (typeof globalThis.Temporal === "undefined") {
        // @ts-ignore - Polyfill Temporal
        globalThis.Temporal = Temporal
        // @ts-ignore - Polyfill Temporal
        globalThis.Temporal.polyfilled = true
    }

    if (typeof Date.prototype.toTemporalInstant !== "function") {
        // @ts-ignore - Polyfill Temporal
        Date.prototype.toTemporalInstant = toTemporalInstant
    }
}
