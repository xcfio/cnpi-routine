import { cn } from "cn"
import { Drone } from "lucide-react"

export function Logo({ className }: { className?: string }) {
    return <Drone className={cn(className)} />
}
