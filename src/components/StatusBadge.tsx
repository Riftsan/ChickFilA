import { Badge } from "@/components/ui/badge";
import { TaskStatus } from "@/types";

interface StatusBadgeProps {
  status: TaskStatus;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const variant = `status-${status.toLowerCase().replace(" ", "-")}` as 
    | "status-not-started" 
    | "status-in-progress" 
    | "status-blocked" 
    | "status-completed";
  
  return (
    <Badge variant={variant}>
      {status}
    </Badge>
  );
}