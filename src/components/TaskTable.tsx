import { useState } from "react";
import { format } from "date-fns";
import { Edit2, MoreHorizontal, Trash2, ChevronRight } from "lucide-react";
import { Task, TaskStatus, Person } from "@/types";
import { StatusBadge } from "@/components/StatusBadge";
import { PersonChip } from "@/components/PersonChip";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
} from "@/components/ui/command";
import { EmptyState } from "@/components/EmptyState";
import { RoleGuard } from "@/components/RoleGuard";
import { cn } from "@/lib/utils";
import { samplePeople } from "@/lib/seed-data";

interface TaskTableProps {
  tasks: Task[];
  onEdit: (task: Task) => void;
  onDelete: (taskId: string) => void;
  onQuickUpdate: (taskId: string, updates: Partial<Task>) => void;
  isEditor: boolean;
}

export function TaskTable({ tasks, onEdit, onDelete, onQuickUpdate, isEditor }: TaskTableProps) {
  const [editingCell, setEditingCell] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  
  const filteredTasks = tasks.filter(task =>
    task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    task.owner.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  if (tasks.length === 0) {
    return <EmptyState type="no-tasks" />;
  }
  
  const handleQuickEdit = (taskId: string, field: string, value: any) => {
    onQuickUpdate(taskId, { [field]: value });
    setEditingCell(null);
  };
  
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-3">
        <Input
          placeholder="Search tasks..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="max-w-sm"
        />
      </div>
      
      <div className="border rounded-lg overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead className="w-[300px]">Title</TableHead>
              <TableHead>Owner</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Start Date</TableHead>
              <TableHead>End Date</TableHead>
              <TableHead>Last Updated</TableHead>
              <TableHead className="w-[50px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredTasks.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-8">
                  <EmptyState type="no-results" />
                </TableCell>
              </TableRow>
            ) : (
              filteredTasks.map(task => (
                <TableRow key={task.id} className="hover:bg-muted/50 transition-colors">
                  <TableCell>
                    <button
                      onClick={() => onEdit(task)}
                      className="text-left hover:text-primary transition-colors font-medium"
                    >
                      {task.title}
                    </button>
                  </TableCell>
                  
                  <TableCell>
                    {isEditor && editingCell === `${task.id}-owner` ? (
                      <Popover open onOpenChange={() => setEditingCell(null)}>
                        <PopoverTrigger asChild>
                          <div />
                        </PopoverTrigger>
                        <PopoverContent className="w-[300px] p-0">
                          <Command>
                            <CommandInput placeholder="Search people..." />
                            <CommandEmpty>No person found.</CommandEmpty>
                            <CommandGroup>
                              {samplePeople.map(person => (
                                <CommandItem
                                  key={person.id}
                                  onSelect={() => handleQuickEdit(task.id, "owner", person)}
                                >
                                  <PersonChip person={person} showName />
                                </CommandItem>
                              ))}
                            </CommandGroup>
                          </Command>
                        </PopoverContent>
                      </Popover>
                    ) : (
                      <div
                        onClick={() => isEditor && setEditingCell(`${task.id}-owner`)}
                        className={cn(
                          "inline-flex",
                          isEditor && "cursor-pointer hover:opacity-75 transition-opacity"
                        )}
                      >
                        <PersonChip person={task.owner} />
                      </div>
                    )}
                  </TableCell>
                  
                  <TableCell>
                    {isEditor && editingCell === `${task.id}-status` ? (
                      <Select
                        value={task.status}
                        onValueChange={(value) => handleQuickEdit(task.id, "status", value)}
                        onOpenChange={(open) => !open && setEditingCell(null)}
                        open
                      >
                        <SelectTrigger className="w-[150px]">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Not Started">Not Started</SelectItem>
                          <SelectItem value="In Progress">In Progress</SelectItem>
                          <SelectItem value="Blocked">Blocked</SelectItem>
                          <SelectItem value="Completed">Completed</SelectItem>
                        </SelectContent>
                      </Select>
                    ) : (
                      <div
                        onClick={() => isEditor && setEditingCell(`${task.id}-status`)}
                        className={cn(
                          "inline-flex",
                          isEditor && "cursor-pointer hover:opacity-75 transition-opacity"
                        )}
                      >
                        <StatusBadge status={task.status} />
                      </div>
                    )}
                  </TableCell>
                  
                  <TableCell>
                    {isEditor && editingCell === `${task.id}-startDate` ? (
                      <Popover open onOpenChange={() => setEditingCell(null)}>
                        <PopoverTrigger asChild>
                          <div />
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                          <Calendar
                            mode="single"
                            selected={new Date(task.startDate)}
                            onSelect={(date) => date && handleQuickEdit(task.id, "startDate", date)}
                            initialFocus
                            className="pointer-events-auto"
                          />
                        </PopoverContent>
                      </Popover>
                    ) : (
                      <div
                        onClick={() => isEditor && setEditingCell(`${task.id}-startDate`)}
                        className={cn(
                          "text-sm",
                          isEditor && "cursor-pointer hover:text-primary transition-colors"
                        )}
                      >
                        {format(new Date(task.startDate), "PP")}
                      </div>
                    )}
                  </TableCell>
                  
                  <TableCell>
                    {isEditor && editingCell === `${task.id}-endDate` ? (
                      <Popover open onOpenChange={() => setEditingCell(null)}>
                        <PopoverTrigger asChild>
                          <div />
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                          <Calendar
                            mode="single"
                            selected={new Date(task.endDate)}
                            onSelect={(date) => date && handleQuickEdit(task.id, "endDate", date)}
                            disabled={(date) => date < new Date(task.startDate)}
                            initialFocus
                            className="pointer-events-auto"
                          />
                        </PopoverContent>
                      </Popover>
                    ) : (
                      <div
                        onClick={() => isEditor && setEditingCell(`${task.id}-endDate`)}
                        className={cn(
                          "text-sm",
                          isEditor && "cursor-pointer hover:text-primary transition-colors"
                        )}
                      >
                        {format(new Date(task.endDate), "PP")}
                      </div>
                    )}
                  </TableCell>
                  
                  <TableCell className="text-sm text-muted-foreground">
                    {format(new Date(task.lastUpdated), "PP")}
                  </TableCell>
                  
                  <TableCell>
                    <RoleGuard>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                            <span className="sr-only">Actions</span>
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => onEdit(task)}>
                            <Edit2 className="mr-2 h-4 w-4" />
                            Edit Details
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => onDelete(task.id)}
                            className="text-destructive"
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete Task
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </RoleGuard>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}