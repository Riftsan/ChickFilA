import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-md px-2 py-1 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-primary text-primary-foreground hover:bg-primary/80",
        secondary:
          "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
        destructive:
          "border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80",
        outline: "text-foreground",
        success:
          "border-transparent bg-success text-success-foreground",
        warning:
          "border-transparent bg-warning text-warning-foreground",
        danger:
          "border-transparent bg-danger text-danger-foreground",
        "priority-low":
          "border-transparent bg-priority-low text-white",
        "priority-medium":
          "border-transparent bg-priority-medium text-white",
        "priority-high":
          "border-transparent bg-priority-high text-white",
        "status-not-started":
          "border-transparent bg-status-not-started text-white",
        "status-in-progress":
          "border-transparent bg-status-in-progress text-white",
        "status-blocked":
          "border-transparent bg-status-blocked text-white",
        "status-completed":
          "border-transparent bg-status-completed text-white",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }
