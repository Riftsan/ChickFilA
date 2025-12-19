import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { Task, Person, TaskStatus } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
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
import { PersonChip } from "@/components/PersonChip";
import { cn } from "@/lib/utils";
import { samplePeople } from "@/lib/seed-data";

const taskSchema = z.object({
  title: z.string().min(1, "Task title is required"),
  description: z.string(),
  status: z.enum(["Not Started", "In Progress", "Blocked", "Completed"]),
  notes: z.string(),
  startDate: z.date(),
  endDate: z.date(),
}).refine((data) => data.endDate >= data.startDate, {
  message: "End date must be after start date",
  path: ["endDate"],
});

interface TaskFormProps {
  task?: Task;
  onSubmit: (data: Partial<Task>) => void;
  onCancel: () => void;
  isLoading?: boolean;
}

export function TaskForm({ task, onSubmit, onCancel, isLoading }: TaskFormProps) {
  const [selectedOwner, setSelectedOwner] = useState<Person | null>(task?.owner || null);
  const [ownerSearchOpen, setOwnerSearchOpen] = useState(false);
  
  const form = useForm<z.infer<typeof taskSchema>>({
    resolver: zodResolver(taskSchema),
    defaultValues: {
      title: task?.title || "",
      description: task?.description || "",
      status: task?.status || "Not Started",
      notes: task?.notes || "",
      startDate: task?.startDate ? new Date(task.startDate) : new Date(),
      endDate: task?.endDate ? new Date(task.endDate) : new Date(),
    },
  });
  
  const handleSubmit = (data: z.infer<typeof taskSchema>) => {
    if (!selectedOwner) {
      form.setError("title", { message: "Task owner is required" });
      return;
    }
    
    onSubmit({
      ...data,
      owner: selectedOwner,
    });
  };
  
  return (
    <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
      <div>
        <Label htmlFor="title">Task Title *</Label>
        <Input
          id="title"
          {...form.register("title")}
          placeholder="Enter task title"
          className="mt-1"
        />
        {form.formState.errors.title && (
          <p className="text-sm text-destructive mt-1">
            {form.formState.errors.title.message}
          </p>
        )}
      </div>
      
      <div>
        <Label htmlFor="owner">Owner *</Label>
        <Popover open={ownerSearchOpen} onOpenChange={setOwnerSearchOpen}>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className="w-full justify-start mt-1"
              type="button"
            >
              {selectedOwner ? (
                <PersonChip person={selectedOwner} showName />
              ) : (
                "Select owner..."
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-[400px] p-0">
            <Command>
              <CommandInput placeholder="Search people..." />
              <CommandEmpty>No person found.</CommandEmpty>
              <CommandGroup>
                {samplePeople.map(person => (
                  <CommandItem
                    key={person.id}
                    onSelect={() => {
                      setSelectedOwner(person);
                      setOwnerSearchOpen(false);
                    }}
                  >
                    <PersonChip person={person} showName />
                  </CommandItem>
                ))}
              </CommandGroup>
            </Command>
          </PopoverContent>
        </Popover>
        {!selectedOwner && form.formState.isSubmitted && (
          <p className="text-sm text-destructive mt-1">
            Task owner is required
          </p>
        )}
      </div>
      
      <div>
        <Label htmlFor="status">Status</Label>
        <Select
          value={form.watch("status")}
          onValueChange={(value) => form.setValue("status", value as TaskStatus)}
        >
          <SelectTrigger className="mt-1">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Not Started">Not Started</SelectItem>
            <SelectItem value="In Progress">In Progress</SelectItem>
            <SelectItem value="Blocked">Blocked</SelectItem>
            <SelectItem value="Completed">Completed</SelectItem>
          </SelectContent>
        </Select>
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="startDate">Start Date</Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  "w-full justify-start text-left font-normal mt-1",
                  !form.watch("startDate") && "text-muted-foreground"
                )}
                type="button"
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {form.watch("startDate") ? (
                  format(form.watch("startDate"), "PP")
                ) : (
                  <span>Pick a date</span>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={form.watch("startDate")}
                onSelect={(date) => date && form.setValue("startDate", date)}
                initialFocus
                className="pointer-events-auto"
              />
            </PopoverContent>
          </Popover>
        </div>
        
        <div>
          <Label htmlFor="endDate">End Date</Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  "w-full justify-start text-left font-normal mt-1",
                  !form.watch("endDate") && "text-muted-foreground"
                )}
                type="button"
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {form.watch("endDate") ? (
                  format(form.watch("endDate"), "PP")
                ) : (
                  <span>Pick a date</span>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={form.watch("endDate")}
                onSelect={(date) => date && form.setValue("endDate", date)}
                disabled={(date) => date < form.watch("startDate")}
                initialFocus
                className="pointer-events-auto"
              />
            </PopoverContent>
          </Popover>
          {form.formState.errors.endDate && (
            <p className="text-sm text-destructive mt-1">
              {form.formState.errors.endDate.message}
            </p>
          )}
        </div>
      </div>
      
      <div>
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          {...form.register("description")}
          placeholder="Describe the task..."
          className="mt-1 min-h-[80px]"
        />
      </div>
      
      <div>
        <Label htmlFor="notes">Notes</Label>
        <Textarea
          id="notes"
          {...form.register("notes")}
          placeholder="Additional notes..."
          className="mt-1 min-h-[80px]"
        />
      </div>
      
      <div className="flex justify-end gap-3 pt-4 border-t">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          disabled={isLoading}
        >
          Cancel
        </Button>
        <Button type="submit" disabled={isLoading}>
          {isLoading ? "Saving..." : task ? "Update Task" : "Create Task"}
        </Button>
      </div>
    </form>
  );
}