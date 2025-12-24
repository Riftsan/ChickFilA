import { Badge } from "@/components/ui/badge";
import { TrafficLightStatus } from "@/types";
import { cn } from "@/lib/utils";

interface ProjectStatusBadgeProps {
  status: TrafficLightStatus;
}

export function ProjectStatusBadge({ status }: ProjectStatusBadgeProps) {
  const getStyles = () => {
    switch (status) {
      case "Green":
        return "bg-green-500 text-white hover:bg-green-600";
      case "Yellow":
        return "bg-yellow-500 text-black hover:bg-yellow-600";
      case "Red":
        return "bg-red-500 text-white hover:bg-red-600";
      default:
        return "";
    }
  };

  return (
    <Badge className={cn(getStyles())}>
      {status}
    </Badge>
  );
}