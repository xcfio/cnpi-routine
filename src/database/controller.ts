import { drizzle } from "drizzle-orm/postgres-js"
import postgres from "postgres"

export let db: ReturnType<typeof drizzle>
export function CreateDatabase(url: string) {
    db = drizzle({ client: postgres(url) })
    return db
}
