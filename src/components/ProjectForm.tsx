import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { format } from "date-fns";
import { CalendarIcon, HelpCircle } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Project, Person, TrafficLightStatus, InnoPhase, FunctionalArea, CommitmentLevel, ProjectOwnership, ProjectCategory, RestaurantArea, BusinessOutcome, RequestedBy, LevelOfEffort, Sponsor, AssessmentValidation, LevelOfRisk, AssessmentStatus } from "@/types";
import { getSuggestedStaffLead } from "@/services/people-leader-service";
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
const PROJECT_CATEGORIES: ProjectCategory[] = ["SOS", "Core", "Liaisons"];
const BUSINESS_OUTCOMES: BusinessOutcome[] = ["POV", "Strategy", "Standard", "Detail", "Pre-Defined Solution", "Consultation"];
const REQUESTED_BY: RequestedBy[] = ["Design Consultant", "Project Leader", "Design Development Leadership", "Design Operations", "External Partner", "Other"];
const SPONSORS: Sponsor[] = ["Design Leadership", "Develop Leadership"];
const ASSESSMENT_VALIDATIONS: AssessmentValidation[] = ["Yes", "No"];
const LEVELS_OF_RISK: LevelOfRisk[] = ["High", "Medium", "Low"];
const ASSESSMENT_STATUSES: AssessmentStatus[] = ["Pass", "Fail", "Pending"];

// Field help text descriptions
const FIELD_HELP: Record<string, string> = {
  title: "The name that will identify this request across all views and reports.",
  staffLead: "The primary team member responsible for day-to-day project management.",
  designConsultant: "The design team member providing consultation and creative direction.",
  status: "Traffic light indicator showing current project health: Green (on track), Yellow (at risk), Red (blocked).",
  innoPhase: "The innovation framework phase: Anticipate, Understand, Imagine, Prototype, Validate, or Launch.",
  functionalArea: "The restaurant area this project impacts: FOH (Front of House), BOH (Back of House), SDT, Generalist, or Leadership.",
  commitmentLevel: "Priority level: High Priority (active work), On-Deck (next up), or Backlog (future consideration).",
  projectOwnership: "Who leads the project: Brand Led, Design Led, Design Led | Develop, or Stakeholder Led.",
  category: "Project classification: SOS (Speed of Service), Core, or Liaisons.",
  businessOutcome: "Expected deliverable type: POV, Strategy, Standard, Detail, Pre-Defined Solution, or Consultation.",
  requestedBy: "The person or role who initiated this project request.",
  problemToSolve: "Clearly describe the problem or opportunity this project addresses. Be specific about pain points.",
  additionalInfo: "Any extra context, notes, or background information relevant to the project.",
  sponsor: "Executive sponsor: Design Leadership or Develop Leadership.",
  assessmentValidation: "Whether formal assessment and validation activities are required.",
  levelOfRisk: "Risk level for this project: High, Medium, or Low.",
  assessmentStatus: "Current assessment status: Pass, Fail, or Pending.",
  requestDate: "The date when this project was initially requested.",
  projectedStartDate: "The projected start date for project work.",
  projectedEndDate: "The projected completion date for the project.",
  startDate: "The actual start date when work began.",
  endDate: "The actual completion date for the project.",
  sprintStart: "The sprint or quarter when active work begins (e.g., Q1-2025).",
};

// Helper component for field labels with tooltips
const FieldLabel = ({ htmlFor, label, required = false }: { htmlFor: string; label: string; required?: boolean }) => (
  <div className="flex items-center gap-1.5">
    <Label htmlFor={htmlFor}>{label}{required && " *"}</Label>
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <HelpCircle className="h-3.5 w-3.5 text-muted-foreground cursor-help hover:text-foreground transition-colors" />
        </TooltipTrigger>
        <TooltipContent side="top" className="max-w-[250px]">
          <p className="text-sm">{FIELD_HELP[htmlFor] || "Help text not available"}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  </div>
);

const createProjectSchema = (isEditing: boolean) => z.object({
  title: z.string().min(1, "Request name is required"),
  status: z.enum(["Not Assigned", "Green", "Yellow", "Red", "Archived"]).optional(),
  innoPhase: z.enum(["Anticipate", "Understand", "Imagine", "Prototype", "Validate", "Launch"]).optional(),
  functionalArea: isEditing 
    ? z.enum(["FOH", "BOH", "SDT", "Generalist", "Leadership"]).optional()
    : z.enum(["FOH", "BOH", "SDT", "Generalist", "Leadership"], { required_error: "Functional area is required" }),
  commitmentLevel: z.enum(["To Be Considered", "High", "On Deck", "Backlog"]).optional(),
  projectOwnership: z.enum(["Brand Led", "Design Led", "Design Led | Develop", "Stakeholder Led"]).optional(),
  category: z.enum(["SOS", "Core", "Liaisons"]).optional(),
  businessOutcome: z.enum(["POV", "Strategy", "Standard", "Detail", "Pre-Defined Solution", "Consultation"]).optional(),
  requestedBy: z.enum(["Design Consultant", "Project Leader", "Design Development Leadership", "Design Operations", "External Partner", "Other"]).optional(),
  problemToSolve: isEditing 
    ? z.string().optional()
    : z.string().min(1, "Problem to solve is required"),
  additionalInfo: z.string().optional(),
  sponsor: z.enum(["Design Leadership", "Develop Leadership"]).optional(),
  assessmentValidation: z.enum(["Yes", "No"]).optional(),
  levelOfRisk: z.enum(["High", "Medium", "Low"]).optional(),
  assessmentStatus: z.enum(["Pass", "Fail", "Pending"]).optional(),
  requestDate: z.date().optional(),
  projectedStartDate: z.date().optional(),
  projectedEndDate: z.date().optional(),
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
  const [staffLeadError, setStaffLeadError] = useState<string | null>(null);
  const [requiresBudget, setRequiresBudget] = useState<boolean>(project?.requiresBudget ?? false);
  
  const isEditing = !!project;
  const projectSchema = createProjectSchema(isEditing);
  
  const form = useForm<z.infer<typeof projectSchema>>({
    resolver: zodResolver(projectSchema),
    defaultValues: {
      title: project?.title || "",
      status: project?.status && ["Green", "Yellow", "Red", "Not Assigned", "Archived"].includes(project.status) 
        ? project.status as "Green" | "Yellow" | "Red" | "Not Assigned" | "Archived"
        : "Not Assigned",
      innoPhase: project?.innoPhase,
      functionalArea: project?.functionalArea,
      commitmentLevel: project?.commitmentLevel || "To Be Considered",
      projectOwnership: project?.projectOwnership,
      category: project?.category,
      businessOutcome: project?.businessOutcome,
      requestedBy: project?.requestedBy,
      problemToSolve: project?.problemToSolve || "",
      additionalInfo: project?.additionalInfo || "",
      sponsor: project?.sponsor,
      assessmentValidation: project?.assessmentValidation,
      levelOfRisk: project?.levelOfRisk,
      assessmentStatus: project?.assessmentStatus,
      requestDate: project?.requestDate ? new Date(project.requestDate) : new Date(),
      projectedStartDate: project?.projectedStartDate ? new Date(project.projectedStartDate) : undefined,
      projectedEndDate: project?.projectedEndDate ? new Date(project.projectedEndDate) : undefined,
      startDate: project?.startDate ? new Date(project.startDate) : undefined,
      endDate: project?.endDate ? new Date(project.endDate) : undefined,
      sprintStart: project?.sprintStart || "",
    },
  });
  
  const handleSubmit = (data: z.infer<typeof projectSchema>) => {
    // Validate staff lead for editing
    if (isEditing && !selectedStaffLead) {
      setStaffLeadError("Staff lead is required");
      return;
    }
    setStaffLeadError(null);
    
    onSubmit({
      ...data,
      staffLead: selectedStaffLead,
      designConsultant: selectedDesignConsultant,
      // Default commitment to "To Be Considered" for new projects
      commitmentLevel: isEditing ? data.commitmentLevel : "To Be Considered",
      requiresBudget,
    });
  };
  
  return (
    <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
      <div className="grid grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <FieldLabel htmlFor="title" label="Request Name" required />
            <Input
              id="title"
              {...form.register("title")}
              placeholder="Enter request name"
              className="mt-1"
            />
            {form.formState.errors.title && (
              <p className="text-sm text-destructive mt-1">
                {form.formState.errors.title.message}
              </p>
            )}
          </div>
          
          <div>
            <FieldLabel htmlFor="staffLead" label="Staff Lead" required={isEditing} />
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
            {staffLeadError && (
              <p className="text-sm text-destructive mt-1">{staffLeadError}</p>
            )}
          </div>
          
          <div>
            <FieldLabel htmlFor="designConsultant" label="Design Consultant" />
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
          
          {isEditing && (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <FieldLabel htmlFor="status" label="Status" />
                <Select
                  value={form.watch("status") || ""}
                  onValueChange={(value) => form.setValue("status", value as "Not Assigned" | "Green" | "Yellow" | "Red" | "Archived")}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select status..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Not Assigned">⚪ Not Assigned</SelectItem>
                    <SelectItem value="Green">🟢 Green</SelectItem>
                    <SelectItem value="Yellow">🟡 Yellow</SelectItem>
                    <SelectItem value="Red">🔴 Red</SelectItem>
                    <SelectItem value="Archived">📦 Archived</SelectItem>
                  </SelectContent>
                </Select>
                {project?.status === "Rejected" && (
                  <p className="text-sm text-amber-600 mt-1">⚠️ This request was rejected. Changing status will restore it.</p>
                )}
              </div>
              
              <div>
                <FieldLabel htmlFor="commitmentLevel" label="Commitment" />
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
          )}
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <FieldLabel htmlFor="functionalArea" label="Functional Area" required={!isEditing} />
              <Select
                value={form.watch("functionalArea") || ""}
                onValueChange={async (value) => {
                  form.setValue("functionalArea", value as FunctionalArea);
                  // Auto-suggest staff lead based on functional area
                  if (!selectedStaffLead && !isEditing) {
                    const suggested = await getSuggestedStaffLead(value as FunctionalArea);
                    if (suggested) {
                      setSelectedStaffLead(suggested);
                    }
                  }
                }}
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
              {form.formState.errors.functionalArea && (
                <p className="text-sm text-destructive mt-1">
                  {form.formState.errors.functionalArea.message}
                </p>
              )}
            </div>
            
            <div>
              <FieldLabel htmlFor="innoPhase" label="Inno Phase" />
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
              <FieldLabel htmlFor="projectOwnership" label="Project Ownership" />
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
              <FieldLabel htmlFor="category" label="Category" />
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
          </div>
          
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <FieldLabel htmlFor="businessOutcome" label="Deliverable" />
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
            
            <div>
              <FieldLabel htmlFor="requiresBudget" label="Does this request require budget?" />
              <div className="flex items-center gap-4 mt-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="requiresBudget"
                    checked={requiresBudget === true}
                    onChange={() => setRequiresBudget(true)}
                    className="w-4 h-4 text-primary"
                  />
                  <span className="text-sm">Yes</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="requiresBudget"
                    checked={requiresBudget === false}
                    onChange={() => setRequiresBudget(false)}
                    className="w-4 h-4 text-primary"
                  />
                  <span className="text-sm">No</span>
                </label>
              </div>
            </div>
          </div>
        </div>
        
        <div className="space-y-4">
          {isEditing && (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <FieldLabel htmlFor="requestedBy" label="Requested By" />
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
                <FieldLabel htmlFor="sprintStart" label="Sprint Start" />
                <Input
                  id="sprintStart"
                  {...form.register("sprintStart")}
                  placeholder="e.g., Q1-2025"
                  className="mt-1"
                />
              </div>
            </div>
          )}
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <FieldLabel htmlFor="sponsor" label="Sponsor" />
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
              <FieldLabel htmlFor="assessmentValidation" label="Assessment & Validation Needed" />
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
          
          {isEditing && (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <FieldLabel htmlFor="levelOfRisk" label="Level of Risk" />
                <Select
                  value={form.watch("levelOfRisk") || ""}
                  onValueChange={(value) => form.setValue("levelOfRisk", value as LevelOfRisk)}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select risk level..." />
                  </SelectTrigger>
                  <SelectContent>
                    {LEVELS_OF_RISK.map(risk => (
                      <SelectItem key={risk} value={risk}>{risk}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <FieldLabel htmlFor="assessmentStatus" label="Assessment" />
                <Select
                  value={form.watch("assessmentStatus") || ""}
                  onValueChange={(value) => form.setValue("assessmentStatus", value as AssessmentStatus)}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select status..." />
                  </SelectTrigger>
                  <SelectContent>
                    {ASSESSMENT_STATUSES.map(status => (
                      <SelectItem key={status} value={status}>{status}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}
          
          {isEditing && (
            <>
              {/* Request Date - Read Only */}
              <div>
                <FieldLabel htmlFor="requestDate" label="Request Date" />
                <div className="flex items-center h-10 w-full rounded-md border border-input bg-muted px-3 py-2 text-sm mt-1">
                  <CalendarIcon className="mr-2 h-4 w-4 text-muted-foreground" />
                  {form.watch("requestDate") ? (
                    format(form.watch("requestDate")!, "PPP")
                  ) : (
                    <span className="text-muted-foreground">Not set</span>
                  )}
                </div>
              </div>
              
              {/* Projected Start/End */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <FieldLabel htmlFor="projectedStartDate" label="Projected Start" />
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full justify-start text-left font-normal mt-1",
                          !form.watch("projectedStartDate") && "text-muted-foreground"
                        )}
                        type="button"
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {form.watch("projectedStartDate") ? (
                          format(form.watch("projectedStartDate")!, "PPP")
                        ) : (
                          <span>Pick a date</span>
                        )}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={form.watch("projectedStartDate")}
                        onSelect={(date) => date && form.setValue("projectedStartDate", date)}
                        initialFocus
                        className="pointer-events-auto"
                      />
                    </PopoverContent>
                  </Popover>
                </div>
                
                <div>
                  <FieldLabel htmlFor="projectedEndDate" label="Projected End" />
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full justify-start text-left font-normal mt-1",
                          !form.watch("projectedEndDate") && "text-muted-foreground"
                        )}
                        type="button"
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {form.watch("projectedEndDate") ? (
                          format(form.watch("projectedEndDate")!, "PPP")
                        ) : (
                          <span>Pick a date</span>
                        )}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={form.watch("projectedEndDate")}
                        onSelect={(date) => date && form.setValue("projectedEndDate", date)}
                        initialFocus
                        className="pointer-events-auto"
                      />
                    </PopoverContent>
                  </Popover>
                </div>
              </div>
              
              {/* Actual Start/End */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <FieldLabel htmlFor="startDate" label="Actual Start" />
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
                  <FieldLabel htmlFor="endDate" label="Actual End" />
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
            </>
          )}
          
          <div>
            <FieldLabel htmlFor="problemToSolve" label="Problem to Solve" required={!isEditing} />
            <Textarea
              id="problemToSolve"
              {...form.register("problemToSolve")}
              placeholder="Describe the problem this project is solving..."
              className="mt-1 min-h-[100px]"
            />
            {form.formState.errors.problemToSolve && (
              <p className="text-sm text-destructive mt-1">
                {form.formState.errors.problemToSolve.message}
              </p>
            )}
          </div>
          
          <div>
            <FieldLabel htmlFor="additionalInfo" label="Additional Information" />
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
          {isLoading ? "Saving..." : project ? "Update Request" : "Create Request"}
        </Button>
      </div>
    </form>
  );
}
