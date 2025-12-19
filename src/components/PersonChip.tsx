import { Person } from "@/types";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface PersonChipProps {
  person: Person;
  showName?: boolean;
  size?: "sm" | "md" | "lg";
}

export function PersonChip({ person, showName = false, size = "sm" }: PersonChipProps) {
  const sizeClasses = {
    sm: "h-7 w-7 text-xs",
    md: "h-9 w-9 text-sm",
    lg: "h-11 w-11 text-base"
  };
  
  const initials = person.name
    .split(" ")
    .map(n => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
  
  const avatarElement = (
    <Avatar className={sizeClasses[size]}>
      <AvatarImage src={person.avatar} alt={person.name} />
      <AvatarFallback className="bg-primary text-primary-foreground">
        {initials}
      </AvatarFallback>
    </Avatar>
  );
  
  if (showName) {
    return (
      <div className="flex items-center gap-2">
        {avatarElement}
        <div className="flex flex-col">
          <span className="text-sm font-medium">{person.name}</span>
          <span className="text-xs text-muted-foreground">{person.email}</span>
        </div>
      </div>
    );
  }
  
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        {avatarElement}
      </TooltipTrigger>
      <TooltipContent>
        <div className="flex flex-col">
          <span className="font-medium">{person.name}</span>
          <span className="text-xs text-muted-foreground">{person.email}</span>
        </div>
      </TooltipContent>
    </Tooltip>
  );
}