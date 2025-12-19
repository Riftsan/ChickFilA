import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { Project, Person, Priority, ProjectStatus } from "@/types";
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
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { samplePeople } from "@/lib/seed-data";

const projectSchema = z.object({
  title: z.string().min(1, "Project name is required"),
  division: z.string().min(1, "Division is required"),
  priority: z.enum(["Low", "Medium", "High"]),
  status: z.enum(["Not Started", "In Progress", "On Hold", "Completed", "Cancelled"]),
  barriers: z.string(),
  info: z.string(),
  startDate: z.date(),
  endDate: z.date(),
}).refine((data) => data.endDate >= data.startDate, {
  message: "End date must be after start date",
  path: ["endDate"],
});

interface ProjectFormProps {
  project?: Project;
  onSubmit: (data: Partial<Project>) => void;
  onCancel: () => void;
  isLoading?: boolean;
}

export function ProjectForm({ project, onSubmit, onCancel, isLoading }: ProjectFormProps) {
  const [selectedOwners, setSelectedOwners] = useState<Person[]>(project?.owners || []);
  const [ownerSearchOpen, setOwnerSearchOpen] = useState(false);
  
  const form = useForm<z.infer<typeof projectSchema>>({
    resolver: zodResolver(projectSchema),
    defaultValues: {
      title: project?.title || "",
      division: project?.division || "",
      priority: project?.priority || "Medium",
      status: project?.status || "Not Started",
      barriers: project?.barriers || "",
      info: project?.info || "",
      startDate: project?.startDate ? new Date(project.startDate) : new Date(),
      endDate: project?.endDate ? new Date(project.endDate) : new Date(),
    },
  });
  
  const handleSubmit = (data: z.infer<typeof projectSchema>) => {
    if (selectedOwners.length === 0) {
      form.setError("title", { message: "At least one owner is required" });
      return;
    }
    
    onSubmit({
      ...data,
      owners: selectedOwners,
    });
  };
  
  const toggleOwner = (person: Person) => {
    setSelectedOwners(prev => {
      const exists = prev.some(p => p.id === person.id);
      if (exists) {
        return prev.filter(p => p.id !== person.id);
      }
      return [...prev, person];
    });
  };
  
  return (
    <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
      <div className="grid grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <Label htmlFor="title">Project Name *</Label>
            <Input
              id="title"
              {...form.register("title")}
              placeholder="Enter project name"
              className="mt-1"
            />
            {form.formState.errors.title && (
              <p className="text-sm text-destructive mt-1">
                {form.formState.errors.title.message}
              </p>
            )}
          </div>
          
          <div>
            <Label htmlFor="owners">Owners *</Label>
            <Popover open={ownerSearchOpen} onOpenChange={setOwnerSearchOpen}>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className="w-full justify-start mt-1"
                  type="button"
                >
                  {selectedOwners.length > 0 ? (
                    <div className="flex flex-wrap gap-1">
                      {selectedOwners.map(owner => (
                        <Badge key={owner.id} variant="secondary">
                          {owner.name}
                        </Badge>
                      ))}
                    </div>
                  ) : (
                    "Select owners..."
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
                        onSelect={() => toggleOwner(person)}
                      >
                        <div className="flex items-center gap-2 flex-1">
                          <PersonChip person={person} showName />
                          {selectedOwners.some(p => p.id === person.id) && (
                            <Badge variant="default" className="ml-auto">
                              Selected
                            </Badge>
                          )}
                        </div>
                      </CommandItem>
                    ))}
                  </CommandGroup>
                </Command>
              </PopoverContent>
            </Popover>
            {selectedOwners.length === 0 && form.formState.isSubmitted && (
              <p className="text-sm text-destructive mt-1">
                At least one owner is required
              </p>
            )}
          </div>
          
          <div>
            <Label htmlFor="division">Division *</Label>
            <Input
              id="division"
              {...form.register("division")}
              placeholder="e.g., Operations Support Squadron"
              className="mt-1"
            />
            {form.formState.errors.division && (
              <p className="text-sm text-destructive mt-1">
                {form.formState.errors.division.message}
              </p>
            )}
          </div>
          
          <div>
            <Label htmlFor="priority">Priority *</Label>
            <Select
              value={form.watch("priority")}
              onValueChange={(value) => form.setValue("priority", value as Priority)}
            >
              <SelectTrigger className="mt-1">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Low">Low</SelectItem>
                <SelectItem value="Medium">Medium</SelectItem>
                <SelectItem value="High">High</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div>
            <Label htmlFor="status">Status *</Label>
            <Select
              value={form.watch("status")}
              onValueChange={(value) => form.setValue("status", value as ProjectStatus)}
            >
              <SelectTrigger className="mt-1">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Not Started">Not Started</SelectItem>
                <SelectItem value="In Progress">In Progress</SelectItem>
                <SelectItem value="On Hold">On Hold</SelectItem>
                <SelectItem value="Completed">Completed</SelectItem>
                <SelectItem value="Cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        
        <div className="space-y-4">
          <div>
            <Label htmlFor="startDate">Start Date *</Label>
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
                    format(form.watch("startDate"), "PPP")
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
            <Label htmlFor="endDate">End Date *</Label>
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
                    format(form.watch("endDate"), "PPP")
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
          
          <div>
            <Label htmlFor="info">Project Information</Label>
            <Textarea
              id="info"
              {...form.register("info")}
              placeholder="Describe the project's intent and goals..."
              className="mt-1 min-h-[100px]"
            />
          </div>
          
          <div>
            <Label htmlFor="barriers">Barriers / Challenges</Label>
            <Textarea
              id="barriers"
              {...form.register("barriers")}
              placeholder="List any barriers or challenges..."
              className="mt-1 min-h-[100px]"
            />
          </div>
        </div>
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
          {isLoading ? "Saving..." : project ? "Update Project" : "Create Project"}
        </Button>
      </div>
    </form>
  );
}