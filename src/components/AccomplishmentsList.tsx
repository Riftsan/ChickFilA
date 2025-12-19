import { format } from "date-fns";
import { Accomplishment } from "@/types";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Trophy } from "lucide-react";

interface AccomplishmentsListProps {
  accomplishments: Accomplishment[];
}

export function AccomplishmentsList({ accomplishments }: AccomplishmentsListProps) {
  const sortedAccomplishments = [...accomplishments].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <Card className="p-6">
      <div className="flex items-center gap-2 mb-4">
        <Trophy className="h-5 w-5 text-primary" />
        <h3 className="text-lg font-semibold">Recent Accomplishments</h3>
      </div>

      <div className="space-y-4">
        {sortedAccomplishments.map((accomplishment) => (
          <div 
            key={accomplishment.id} 
            className="flex gap-3 p-3 rounded-lg bg-success/5 border border-success/20"
          >
            <Avatar className="h-8 w-8 flex-shrink-0">
              <AvatarImage src={accomplishment.addedBy.avatar} alt={accomplishment.addedBy.name} />
              <AvatarFallback>
                {accomplishment.addedBy.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            
            <div className="flex-1 min-w-0">
              <p className="text-sm">{accomplishment.description}</p>
              <p className="text-xs text-muted-foreground mt-1">
                {accomplishment.addedBy.name} • {format(new Date(accomplishment.date), "MMM d, yyyy")}
              </p>
            </div>
          </div>
        ))}
        
        {accomplishments.length === 0 && (
          <p className="text-sm text-muted-foreground text-center py-4">
            No accomplishments recorded yet
          </p>
        )}
      </div>
    </Card>
  );
}