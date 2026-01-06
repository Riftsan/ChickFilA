import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { Project, Person, TrafficLightStatus, InnoPhase, FunctionalArea, CommitmentLevel, ProjectOwnership, ProjectGroup, ProjectCategory, RestaurantArea, BusinessOutcome, RequestedBy, LevelOfEffort, Sponsor, AssessmentValidation } from "@/types";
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

const INNO_PHASES: InnoPhase[] = ["Anticipate", "Understand", "Imagine", "Prototype", "Validate", "Launch"];
const FUNCTIONAL_AREAS: FunctionalArea[] = ["FOH", "BOH", "SDT", "Generalist", "Leadership"];
const COMMITMENT_LEVELS: CommitmentLevel[] = ["To Be Considered", "High", "On Deck", "Backlog"];
const PROJECT_OWNERSHIPS: ProjectOwnership[] = ["Brand Led", "Design Led", "Design Led | Develop", "Stakeholder Led"];
const PROJECT_GROUPS: ProjectGroup[] = ["Strategies", "Standards"];
const PROJECT_CATEGORIES: ProjectCategory[] = ["SOS", "Core", "Liaisons"];
const BUSINESS_OUTCOMES: BusinessOutcome[] = ["POV", "Strategy", "Standard", "Detail", "Pre-Defined Solution", "Consultation"];
const REQUESTED_BY: RequestedBy[] = ["Design Consultant", "Project Leader", "Design Development Leadership", "Design Operations", "External Partner", "Other"];
const SPONSORS: Sponsor[] = ["Design Leadership", "Develop Leadership"];
const ASSESSMENT_VALIDATIONS: AssessmentValidation[] = ["Yes", "No"];

const projectSchema = z.object({
  title: z.string().min(1, "Project name is required"),
  status: z.enum(["Green", "Yellow", "Red"]),
  innoPhase: z.enum(["Anticipate", "Understand", "Imagine", "Prototype", "Validate", "Launch"]).optional(),
  functionalArea: z.enum(["FOH", "BOH", "SDT", "Generalist", "Leadership"]).optional(),
  commitmentLevel: z.enum(["To Be Considered", "High", "On Deck", "Backlog"]).optional(),
  projectOwnership: z.enum(["Brand Led", "Design Led", "Design Led | Develop", "Stakeholder Led"]).optional(),
  projectGroup: z.enum(["Strategies", "Standards"]).optional(),
  category: z.enum(["SOS", "Core", "Liaisons"]).optional(),
  businessOutcome: z.enum(["POV", "Strategy", "Standard", "Detail", "Pre-Defined Solution", "Consultation"]).optional(),
  requestedBy: z.enum(["Design Consultant", "Project Leader", "Design Development Leadership", "Design Operations", "External Partner", "Other"]).optional(),
  problemToSolve: z.string().optional(),
  additionalInfo: z.string().optional(),
  sponsor: z.enum(["Design Leadership", "Develop Leadership"]).optional(),
  assessmentValidation: z.enum(["Yes", "No"]).optional(),
  requestDate: z.date().optional(),
  startDate: z.date().optional(),
  endDate: z.date().optional(),
  sprintStart: z.string().optional(),
});

interface ProjectFormProps {
  project?: Project;
  onSubmit: (data: Partial<Project>) => void;
  onCancel: () => void;
  isLoading?: boolean;
}

export function ProjectForm({ project, onSubmit, onCancel, isLoading }: ProjectFormProps) {
  const [selectedStaffLead, setSelectedStaffLead] = useState<Person | undefined>(project?.staffLead);
  const [selectedDesignConsultant, setSelectedDesignConsultant] = useState<Person | undefined>(project?.designConsultant);
  const [staffLeadOpen, setStaffLeadOpen] = useState(false);
  const [designConsultantOpen, setDesignConsultantOpen] = useState(false);
  
  const form = useForm<z.infer<typeof projectSchema>>({
    resolver: zodResolver(projectSchema),
    defaultValues: {
      title: project?.title || "",
      status: project?.status || "Green",
      innoPhase: project?.innoPhase,
      functionalArea: project?.functionalArea,
      commitmentLevel: project?.commitmentLevel || "To Be Considered",
      projectOwnership: project?.projectOwnership,
      projectGroup: project?.projectGroup,
      category: project?.category,
      businessOutcome: project?.businessOutcome,
      requestedBy: project?.requestedBy,
      problemToSolve: project?.problemToSolve || "",
      additionalInfo: project?.additionalInfo || "",
      sponsor: project?.sponsor,
      assessmentValidation: project?.assessmentValidation,
      requestDate: project?.requestDate ? new Date(project.requestDate) : new Date(),
      startDate: project?.startDate ? new Date(project.startDate) : undefined,
      endDate: project?.endDate ? new Date(project.endDate) : undefined,
      sprintStart: project?.sprintStart || "",
    },
  });
  
  const handleSubmit = (data: z.infer<typeof projectSchema>) => {
    onSubmit({
      ...data,
      staffLead: selectedStaffLead,
      designConsultant: selectedDesignConsultant,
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
            <Label htmlFor="staffLead">Staff Lead</Label>
            <Popover open={staffLeadOpen} onOpenChange={setStaffLeadOpen}>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className="w-full justify-start mt-1"
                  type="button"
                >
                  {selectedStaffLead ? (
                    <Badge variant="secondary">{selectedStaffLead.name}</Badge>
                  ) : (
                    "Select staff lead..."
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
                          setSelectedStaffLead(person);
                          setStaffLeadOpen(false);
                        }}
                      >
                        <PersonChip person={person} showName />
                      </CommandItem>
                    ))}
                  </CommandGroup>
                </Command>
              </PopoverContent>
            </Popover>
          </div>
          
          <div>
            <Label htmlFor="designConsultant">Design Consultant</Label>
            <Popover open={designConsultantOpen} onOpenChange={setDesignConsultantOpen}>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className="w-full justify-start mt-1"
                  type="button"
                >
                  {selectedDesignConsultant ? (
                    <Badge variant="secondary">{selectedDesignConsultant.name}</Badge>
                  ) : (
                    "Select design consultant..."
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
                          setSelectedDesignConsultant(person);
                          setDesignConsultantOpen(false);
                        }}
                      >
                        <PersonChip person={person} showName />
                      </CommandItem>
                    ))}
                  </CommandGroup>
                </Command>
              </PopoverContent>
            </Popover>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="status">Status *</Label>
              <Select
                value={form.watch("status")}
                onValueChange={(value) => form.setValue("status", value as TrafficLightStatus)}
              >
                <SelectTrigger className="mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Green">🟢 Green</SelectItem>
                  <SelectItem value="Yellow">🟡 Yellow</SelectItem>
                  <SelectItem value="Red">🔴 Red</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label htmlFor="innoPhase">Inno Phase</Label>
              <Select
                value={form.watch("innoPhase") || ""}
                onValueChange={(value) => form.setValue("innoPhase", value as InnoPhase)}
              >
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="Select phase..." />
                </SelectTrigger>
                <SelectContent>
                  {INNO_PHASES.map(phase => (
                    <SelectItem key={phase} value={phase}>{phase}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="functionalArea">Functional Area</Label>
              <Select
                value={form.watch("functionalArea") || ""}
                onValueChange={(value) => form.setValue("functionalArea", value as FunctionalArea)}
              >
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="Select area..." />
                </SelectTrigger>
                <SelectContent>
                  {FUNCTIONAL_AREAS.map(area => (
                    <SelectItem key={area} value={area}>{area}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label htmlFor="commitmentLevel">Commitment</Label>
              <Select
                value={form.watch("commitmentLevel") || ""}
                onValueChange={(value) => form.setValue("commitmentLevel", value as CommitmentLevel)}
              >
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="Select level..." />
                </SelectTrigger>
                <SelectContent>
                  {COMMITMENT_LEVELS.map(level => (
                    <SelectItem key={level} value={level}>{level}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="projectOwnership">Project Ownership</Label>
              <Select
                value={form.watch("projectOwnership") || ""}
                onValueChange={(value) => form.setValue("projectOwnership", value as ProjectOwnership)}
              >
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="Select ownership..." />
                </SelectTrigger>
                <SelectContent>
                  {PROJECT_OWNERSHIPS.map(ownership => (
                    <SelectItem key={ownership} value={ownership}>{ownership}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label htmlFor="projectGroup">Group</Label>
              <Select
                value={form.watch("projectGroup") || ""}
                onValueChange={(value) => form.setValue("projectGroup", value as ProjectGroup)}
              >
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="Select group..." />
                </SelectTrigger>
                <SelectContent>
                  {PROJECT_GROUPS.map(group => (
                    <SelectItem key={group} value={group}>{group}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
        
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="category">Category</Label>
              <Select
                value={form.watch("category") || ""}
                onValueChange={(value) => form.setValue("category", value as ProjectCategory)}
              >
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="Select category..." />
                </SelectTrigger>
                <SelectContent>
                  {PROJECT_CATEGORIES.map(cat => (
                    <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label htmlFor="businessOutcome">Deliverable</Label>
              <Select
                value={form.watch("businessOutcome") || ""}
                onValueChange={(value) => form.setValue("businessOutcome", value as BusinessOutcome)}
              >
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="Select outcome..." />
                </SelectTrigger>
                <SelectContent>
                  {BUSINESS_OUTCOMES.map(outcome => (
                    <SelectItem key={outcome} value={outcome}>{outcome}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          
          {project ? (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="requestedBy">Requested By</Label>
                <Select
                  value={form.watch("requestedBy") || ""}
                  onValueChange={(value) => form.setValue("requestedBy", value as RequestedBy)}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select..." />
                  </SelectTrigger>
                  <SelectContent>
                    {REQUESTED_BY.map(req => (
                      <SelectItem key={req} value={req}>{req}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="sprintStart">Sprint Start</Label>
                <Input
                  id="sprintStart"
                  {...form.register("sprintStart")}
                  placeholder="e.g., Q1-2025"
                  className="mt-1"
                />
              </div>
            </div>
          ) : (
            <div>
              <Label htmlFor="sprintStart">Sprint Start</Label>
              <Input
                id="sprintStart"
                {...form.register("sprintStart")}
                placeholder="e.g., Q1-2025"
                className="mt-1"
              />
            </div>
          )}
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="sponsor">Sponsor</Label>
              <Select
                value={form.watch("sponsor") || ""}
                onValueChange={(value) => form.setValue("sponsor", value as Sponsor)}
              >
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="Select sponsor..." />
                </SelectTrigger>
                <SelectContent>
                  {SPONSORS.map(sponsor => (
                    <SelectItem key={sponsor} value={sponsor}>{sponsor}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label htmlFor="assessmentValidation">Assessment & Validation Needed</Label>
              <Select
                value={form.watch("assessmentValidation") || ""}
                onValueChange={(value) => form.setValue("assessmentValidation", value as AssessmentValidation)}
              >
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="Select..." />
                </SelectTrigger>
                <SelectContent>
                  {ASSESSMENT_VALIDATIONS.map(val => (
                    <SelectItem key={val} value={val}>{val}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          
          {project && (
            <div className="grid grid-cols-3 gap-4">
              <div>
                <Label htmlFor="requestDate">Request Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full justify-start text-left font-normal mt-1",
                        !form.watch("requestDate") && "text-muted-foreground"
                      )}
                      type="button"
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {form.watch("requestDate") ? (
                        format(form.watch("requestDate")!, "PPP")
                      ) : (
                        <span>Pick a date</span>
                      )}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={form.watch("requestDate")}
                      onSelect={(date) => date && form.setValue("requestDate", date)}
                      initialFocus
                      className="pointer-events-auto"
                    />
                  </PopoverContent>
                </Popover>
              </div>
              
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
                        format(form.watch("startDate")!, "PPP")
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
                        format(form.watch("endDate")!, "PPP")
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
                      initialFocus
                      className="pointer-events-auto"
                    />
                  </PopoverContent>
                </Popover>
              </div>
            </div>
          )}
          
          <div>
            <Label htmlFor="problemToSolve">Problem to Solve</Label>
            <Textarea
              id="problemToSolve"
              {...form.register("problemToSolve")}
              placeholder="Describe the problem this project is solving..."
              className="mt-1 min-h-[100px]"
            />
          </div>
          
          <div>
            <Label htmlFor="additionalInfo">Additional Information</Label>
            <Textarea
              id="additionalInfo"
              {...form.register("additionalInfo")}
              placeholder="Any additional context or notes..."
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
