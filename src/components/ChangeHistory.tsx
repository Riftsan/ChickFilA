import { format } from "date-fns";
import { History, XCircle, Archive, RefreshCw, Edit } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ChangeEntry } from "@/types";

interface ChangeHistoryProps {
  changes: ChangeEntry[];
}

const changeTypeConfig: Record<ChangeEntry["changeType"], { icon: React.ElementType; label: string; color: string }> = {
  status_change: { icon: RefreshCw, label: "Status Change", color: "bg-blue-100 text-blue-700" },
  field_update: { icon: Edit, label: "Field Update", color: "bg-gray-100 text-gray-700" },
  rejection: { icon: XCircle, label: "Rejected", color: "bg-red-100 text-red-700" },
  archive: { icon: Archive, label: "Archived", color: "bg-amber-100 text-amber-700" },
};

export function ChangeHistory({ changes }: ChangeHistoryProps) {
  if (!changes || changes.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <History className="h-5 w-5" />
            Change History
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground text-sm">No changes recorded yet.</p>
        </CardContent>
      </Card>
    );
  }

  // Sort by date, most recent first
  const sortedChanges = [...changes].sort(
    (a, b) => new Date(b.changedAt).getTime() - new Date(a.changedAt).getTime()
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <History className="h-5 w-5" />
          Change History
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
        {sortedChanges.map((change) => {
            const config = changeTypeConfig[change.changeType] || { 
              icon: Edit, 
              label: change.changeType || "Update", 
              color: "bg-gray-100 text-gray-700" 
            };
            const Icon = config.icon;
            
            return (
              <div
                key={change.id}
                className="flex gap-3 p-3 rounded-lg border bg-card hover:bg-muted/50 transition-colors"
              >
                <div className={`p-2 rounded-full h-fit ${config.color}`}>
                  <Icon className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <Badge variant="outline" className={config.color}>
                      {config.label}
                    </Badge>
                    {change.fieldName && (
                      <Badge variant="secondary" className="font-normal">
                        {change.fieldName}
                      </Badge>
                    )}
                  </div>
                  
                  {(change.previousValue || change.newValue) && (
                    <div className="mt-1 text-sm">
                      {change.previousValue && (
                        <span className="text-muted-foreground line-through mr-2">
                          {change.previousValue}
                        </span>
                      )}
                      {change.newValue && (
                        <span className="font-medium">{change.newValue}</span>
                      )}
                    </div>
                  )}
                  
                  {change.reason && (
                    <div className="mt-2 p-2 bg-muted rounded text-sm">
                      <span className="font-medium">Reason: </span>
                      {change.reason}
                    </div>
                  )}
                  
                  <div className="mt-2 text-xs text-muted-foreground">
                    by {change.changedBy.name} • {format(new Date(change.changedAt), "PPp")}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
