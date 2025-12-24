import { Badge } from "@/components/ui/badge";
import { CommitmentLevel } from "@/types";
import { cn } from "@/lib/utils";

interface CommitmentBadgeProps {
  commitment?: CommitmentLevel;
}

export function CommitmentBadge({ commitment }: CommitmentBadgeProps) {
  if (!commitment) return null;
  
  const getStyles = () => {
    switch (commitment) {
      case "High":
        return "bg-green-100 text-green-800 border-green-300";
      case "On Deck":
        return "bg-yellow-100 text-yellow-800 border-yellow-300";
      case "Backlog":
        return "bg-gray-100 text-gray-800 border-gray-300";
      default:
        return "";
    }
  };

  return (
    <Badge variant="outline" className={cn(getStyles())}>
      {commitment}
    </Badge>
  );
}