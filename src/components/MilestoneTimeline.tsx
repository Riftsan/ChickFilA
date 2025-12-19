import { format } from "date-fns";
import { Milestone, MilestoneStatus } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { CheckCircle2, Circle, Clock, AlertTriangle, Flag } from "lucide-react";
import { cn } from "@/lib/utils";

interface MilestoneTimelineProps {
  milestones: Milestone[];
}

const statusConfig: Record<MilestoneStatus, { icon: typeof Circle; color: string; bgColor: string }> = {
  "Completed": { icon: CheckCircle2, color: "text-success", bgColor: "bg-success/10" },
  "In Progress": { icon: Clock, color: "text-blue-500", bgColor: "bg-blue-500/10" },
  "Not Started": { icon: Circle, color: "text-muted-foreground", bgColor: "bg-muted" },
  "At Risk": { icon: AlertTriangle, color: "text-warning", bgColor: "bg-warning/10" }
};

export function MilestoneTimeline({ milestones }: MilestoneTimelineProps) {
  const sortedMilestones = [...milestones].sort(
    (a, b) => new Date(a.targetDate).getTime() - new Date(b.targetDate).getTime()
  );

  return (
    <Card className="p-6">
      <div className="flex items-center gap-2 mb-4">
        <Flag className="h-5 w-5 text-primary" />
        <h3 className="text-lg font-semibold">Milestones & Timeline</h3>
        <Badge variant="outline" className="ml-auto">
          {milestones.filter(m => m.status === "Completed").length}/{milestones.length} Complete
        </Badge>
      </div>
      
      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-border" />
        
        <div className="space-y-4">
          {sortedMilestones.map((milestone, index) => {
            const config = statusConfig[milestone.status];
            const Icon = config.icon;
            const isPast = new Date(milestone.targetDate) < new Date();
            const isOverdue = isPast && milestone.status !== "Completed";
            
            return (
              <div key={milestone.id} className="relative flex gap-4 pl-2">
                {/* Icon */}
                <div className={cn(
                  "relative z-10 flex items-center justify-center w-5 h-5 rounded-full",
                  config.bgColor
                )}>
                  <Icon className={cn("h-4 w-4", config.color)} />
                </div>
                
                {/* Content */}
                <div className="flex-1 pb-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-medium">{milestone.title}</p>
                      {milestone.description && (
                        <p className="text-sm text-muted-foreground mt-0.5">
                          {milestone.description}
                        </p>
                      )}
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className={cn(
                        "text-sm font-medium",
                        isOverdue ? "text-destructive" : "text-muted-foreground"
                      )}>
                        {format(new Date(milestone.targetDate), "MMM d, yyyy")}
                      </p>
                      <Badge 
                        variant="secondary" 
                        className={cn("text-xs mt-1", config.bgColor, config.color)}
                      >
                        {milestone.status}
                      </Badge>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Card>
  );
}