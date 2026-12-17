import { req, res } from "@/schema/api"
import { Static } from "typebox"

export function Routine({ query, routine }: { query: Static<typeof req>; routine: Static<typeof res> }) {
    return <p>{JSON.stringify({ query, routine })}</p>
}
