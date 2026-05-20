import { cn } from "@/lib/utils"

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      className={cn("animate-pulse rounded-md bg-sidebar-accent/20 dark:bg-sidebar-accent/40", className)}
      {...props}
    />
  )
}

export { Skeleton }
