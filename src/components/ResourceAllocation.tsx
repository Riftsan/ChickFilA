import { ResourceNeed, AvailabilityStatus } from "@/types";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Users, CircleDot, Pencil, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface ResourceAllocationProps {
  resourceNeeds: ResourceNeed[];
  editable?: boolean;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
}

const availabilityConfig: Record<AvailabilityStatus, { label: string; color: string; bgColor: string }> = {
  green: { label: "Available", color: "text-success", bgColor: "bg-success" },
  yellow: { label: "Limited", color: "text-warning", bgColor: "bg-warning" },
  red: { label: "At Capacity", color: "text-destructive", bgColor: "bg-destructive" }
};

export function ResourceAllocation({ resourceNeeds, editable, onEdit, onDelete }: ResourceAllocationProps) {
  const designTeam = resourceNeeds.filter(r => r.role === "Design Team");
  const stakeholders = resourceNeeds.filter(r => r.role === "Stakeholder");

  return (
    <Card className="p-6">
      <div className="flex items-center gap-2 mb-4">
        <Users className="h-5 w-5 text-primary" />
        <h3 className="text-lg font-semibold">Resource Allocation</h3>
      </div>

      {designTeam.length > 0 && (
        <div className="mb-4">
          <h4 className="text-sm font-medium text-muted-foreground mb-3">Design Team</h4>
          <div className="space-y-3">
            {designTeam.map(resource => (
              <ResourceRow 
                key={resource.id} 
                resource={resource} 
                editable={editable}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))}
          </div>
        </div>
      )}

      {stakeholders.length > 0 && (
        <div>
          <h4 className="text-sm font-medium text-muted-foreground mb-3">Stakeholders</h4>
          <div className="space-y-3">
            {stakeholders.map(resource => (
              <ResourceRow 
                key={resource.id} 
                resource={resource}
                editable={editable}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))}
          </div>
        </div>
      )}

      {/* Legend */}
      <div className="mt-4 pt-4 border-t flex gap-4">
        {Object.entries(availabilityConfig).map(([key, config]) => (
          <div key={key} className="flex items-center gap-1.5 text-xs">
            <CircleDot className={cn("h-3 w-3", config.color)} />
            <span className="text-muted-foreground">{config.label}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}

interface ResourceRowProps {
  resource: ResourceNeed;
  editable?: boolean;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
}

function ResourceRow({ resource, editable, onEdit, onDelete }: ResourceRowProps) {
  const config = availabilityConfig[resource.availability];
  
  return (
    <div className="flex items-center gap-3 p-2 rounded-lg bg-muted/30">
      <Avatar className="h-8 w-8">
        <AvatarImage src={resource.person.avatar} alt={resource.person.name} />
        <AvatarFallback>{resource.person.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
      </Avatar>
      
      <div className="flex-1 min-w-0">
        <p className="font-medium text-sm truncate">{resource.person.name}</p>
        <p className="text-xs text-muted-foreground truncate">{resource.person.email}</p>
      </div>
      
      <div className="flex items-center gap-2">
        <Badge variant="outline" className="text-xs">
          {resource.allocation}%
        </Badge>
        <div className={cn("w-2.5 h-2.5 rounded-full", config.bgColor)} />
        
        {editable && (
          <div className="flex items-center gap-1 ml-2">
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7"
              onClick={() => onEdit?.(resource.id)}
            >
              <Pencil className="h-3.5 w-3.5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 text-destructive hover:text-destructive"
              onClick={() => onDelete?.(resource.id)}
            >
              <Trash2 className="h-3.5 w-3.5" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}