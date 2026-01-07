import { Badge } from "@/components/ui/badge";
import { TrafficLightStatus } from "@/types";
import { cn } from "@/lib/utils";

interface ProjectStatusBadgeProps {
  status: TrafficLightStatus;
}

export function ProjectStatusBadge({ status }: ProjectStatusBadgeProps) {
  const getStyles = () => {
    switch (status) {
      case "Not Assigned":
        return "bg-gray-400 text-white hover:bg-gray-500";
      case "Green":
        return "bg-green-500 text-white hover:bg-green-600";
      case "Yellow":
        return "bg-yellow-500 text-black hover:bg-yellow-600";
      case "Red":
        return "bg-red-500 text-white hover:bg-red-600";
      case "Rejected":
        return "bg-slate-600 text-white hover:bg-slate-700";
      case "Archived":
        return "bg-slate-400 text-white hover:bg-slate-500";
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