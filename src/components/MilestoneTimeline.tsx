import { useState } from "react";
import { format } from "date-fns";
import { Milestone, MilestoneStatus } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CheckCircle2, Circle, Clock, AlertTriangle, Flag, Plus, Pencil, X, CalendarIcon, Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface MilestoneTimelineProps {
  milestones: Milestone[];
  onAdd?: (milestone: Omit<Milestone, "id">) => void;
  onEdit?: (id: string, milestone: Partial<Milestone>) => void;
  onDelete?: (id: string) => void;
  editable?: boolean;
}

const statusConfig: Record<MilestoneStatus, { icon: typeof Circle; color: string; bgColor: string }> = {
  "Completed": { icon: CheckCircle2, color: "text-success", bgColor: "bg-success/10" },
  "In Progress": { icon: Clock, color: "text-blue-500", bgColor: "bg-blue-500/10" },
  "Not Started": { icon: Circle, color: "text-muted-foreground", bgColor: "bg-muted" },
  "At Risk": { icon: AlertTriangle, color: "text-warning", bgColor: "bg-warning/10" }
};

const statuses: MilestoneStatus[] = ["Not Started", "In Progress", "Completed", "At Risk"];

interface MilestoneFormData {
  title: string;
  description: string;
  targetDate: Date;
  status: MilestoneStatus;
}

export function MilestoneTimeline({ milestones, onAdd, onEdit, onDelete, editable = true }: MilestoneTimelineProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<MilestoneFormData>({
    title: "",
    description: "",
    targetDate: new Date(),
    status: "Not Started"
  });

  const sortedMilestones = [...milestones].sort(
    (a, b) => new Date(a.targetDate).getTime() - new Date(b.targetDate).getTime()
  );

  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      targetDate: new Date(),
      status: "Not Started"
    });
    setIsAdding(false);
    setEditingId(null);
  };

  const handleAdd = () => {
    if (onAdd && formData.title.trim()) {
      onAdd({
        title: formData.title.trim(),
        description: formData.description.trim() || undefined,
        targetDate: formData.targetDate,
        status: formData.status
      });
      resetForm();
    }
  };

  const handleEdit = (id: string) => {
    if (onEdit && formData.title.trim()) {
      onEdit(id, {
        title: formData.title.trim(),
        description: formData.description.trim() || undefined,
        targetDate: formData.targetDate,
        status: formData.status
      });
      resetForm();
    }
  };

  const startEditing = (milestone: Milestone) => {
    setEditingId(milestone.id);
    setFormData({
      title: milestone.title,
      description: milestone.description || "",
      targetDate: new Date(milestone.targetDate),
      status: milestone.status
    });
    setIsAdding(false);
  };

  const MilestoneFormRow = ({ onSubmit, onCancel }: { onSubmit: () => void; onCancel: () => void }) => (
    <div className="relative flex gap-4 pl-2 bg-muted/30 rounded-lg p-4 border border-dashed border-border">
      <div className="relative z-10 flex items-center justify-center w-5 h-5 rounded-full bg-primary/10">
        <Plus className="h-3 w-3 text-primary" />
      </div>
      <div className="flex-1 space-y-3">
        <Input
          placeholder="Milestone title"
          value={formData.title}
          onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
          className="h-9"
        />
        <Textarea
          placeholder="Description (optional)"
          value={formData.description}
          onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
          className="min-h-[60px] resize-none"
        />
        <div className="flex flex-wrap gap-3">
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" size="sm" className="w-[180px] justify-start text-left font-normal">
                <CalendarIcon className="mr-2 h-4 w-4" />
                {format(formData.targetDate, "PPP")}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={formData.targetDate}
                onSelect={(date) => date && setFormData(prev => ({ ...prev, targetDate: date }))}
                initialFocus
                className="p-3 pointer-events-auto"
              />
            </PopoverContent>
          </Popover>
          <Select
            value={formData.status}
            onValueChange={(value: MilestoneStatus) => setFormData(prev => ({ ...prev, status: value }))}
          >
            <SelectTrigger className="w-[140px] h-9">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {statuses.map(status => (
                <SelectItem key={status} value={status}>{status}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="flex gap-2 pt-2">
          <Button size="sm" onClick={onSubmit} disabled={!formData.title.trim()}>
            <Check className="h-4 w-4 mr-1" />
            Save
          </Button>
          <Button size="sm" variant="ghost" onClick={onCancel}>
            <X className="h-4 w-4 mr-1" />
            Cancel
          </Button>
        </div>
      </div>
    </div>
  );

  return (
    <Card className="p-6">
      <div className="flex items-center gap-2 mb-4">
        <Flag className="h-5 w-5 text-primary" />
        <h3 className="text-lg font-semibold">Milestones & Timeline</h3>
        <Badge variant="outline" className="ml-auto">
          {milestones.filter(m => m.status === "Completed").length}/{milestones.length} Complete
        </Badge>
        {editable && onAdd && !isAdding && (
          <Button size="sm" variant="outline" onClick={() => { setIsAdding(true); setEditingId(null); }}>
            <Plus className="h-4 w-4 mr-1" />
            Add
          </Button>
        )}
      </div>
      
      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-border" />
        
        <div className="space-y-4">
          {sortedMilestones.map((milestone) => {
            const config = statusConfig[milestone.status] || statusConfig["Not Started"];
            const Icon = config.icon;
            const isPast = new Date(milestone.targetDate) < new Date();
            const isOverdue = isPast && milestone.status !== "Completed";
            const isEditingThis = editingId === milestone.id;
            
            if (isEditingThis) {
              return (
                <MilestoneFormRow
                  key={milestone.id}
                  onSubmit={() => handleEdit(milestone.id)}
                  onCancel={resetForm}
                />
              );
            }
            
            return (
              <div key={milestone.id} className="relative flex gap-4 pl-2 group">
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
                    <div className="flex-1">
                      <p className="font-medium">{milestone.title}</p>
                      {milestone.description && (
                        <p className="text-sm text-muted-foreground mt-0.5">
                          {milestone.description}
                        </p>
                      )}
                    </div>
                    <div className="text-right flex-shrink-0 flex items-start gap-2">
                      <div>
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
                      {editable && onEdit && (
                        <Button
                          size="icon"
                          variant="ghost"
                          className="h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity"
                          onClick={() => startEditing(milestone)}
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
          
          {/* Add form at the end */}
          {isAdding && (
            <MilestoneFormRow onSubmit={handleAdd} onCancel={resetForm} />
          )}
        </div>
      </div>
      
      {milestones.length === 0 && !isAdding && (
        <div className="text-center py-8 text-muted-foreground">
          <p>No milestones yet</p>
          {editable && onAdd && (
            <Button variant="link" onClick={() => setIsAdding(true)} className="mt-2">
              Add your first milestone
            </Button>
          )}
        </div>
      )}
    </Card>
  );
}
