import { Badge } from "@/components/ui/badge";
import { Priority } from "@/types";

interface PriorityBadgeProps {
  priority: Priority;
}

export function PriorityBadge({ priority }: PriorityBadgeProps) {
  const variant = `priority-${priority.toLowerCase()}` as "priority-low" | "priority-medium" | "priority-high";
  
  return (
    <Badge variant={variant}>
      {priority}
    </Badge>
  );
}