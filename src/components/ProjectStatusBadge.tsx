import { Badge } from "@/components/ui/badge";
import { ProjectStatus } from "@/types";

interface ProjectStatusBadgeProps {
  status: ProjectStatus;
}

export function ProjectStatusBadge({ status }: ProjectStatusBadgeProps) {
  const getVariant = () => {
    switch (status) {
      case "Completed":
        return "success";
      case "In Progress":
        return "default";
      case "On Hold":
        return "warning";
      case "Not Started":
        return "secondary";
      case "Cancelled":
        return "destructive";
      default:
        return "secondary";
    }
  };

  return (
    <Badge variant={getVariant() as any}>
      {status}
    </Badge>
  );
}