import { Badge } from "@/components/ui/badge";
import { MilestoneStatus } from "@/types";

interface StatusBadgeProps {
  status: MilestoneStatus;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const variantMap: Record<MilestoneStatus, "status-not-started" | "status-in-progress" | "status-completed" | "destructive"> = {
    "Not Started": "status-not-started",
    "In Progress": "status-in-progress",
    "Completed": "status-completed",
    "At Risk": "destructive",
  };
  
  return (
    <Badge variant={variantMap[status]}>
      {status}
    </Badge>
  );
}
