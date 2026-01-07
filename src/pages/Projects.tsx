import { useState, useMemo } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { format } from "date-fns";
import { Plus, Search, Filter, UtensilsCrossed, LayoutDashboard, List, Archive, Settings } from "lucide-react";
import { getProjects, archiveProject } from "@/services/project-service";
import { TrafficLightStatus, FunctionalArea, CommitmentLevel, ProjectCategory } from "@/types";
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
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CommitmentBadge } from "@/components/PriorityBadge";
import { ProjectStatusBadge } from "@/components/ProjectStatusBadge";
import { PersonChip } from "@/components/PersonChip";
import EmptyState from "@/components/EmptyState";
import { ProjectsTableSkeleton } from "@/components/LoadingSkeleton";
import { RoleGuard } from "@/components/RoleGuard";
import { NewProjectWizard } from "@/components/NewProjectWizard";
import { PortfolioDashboard } from "@/components/PortfolioDashboard";
import { PeopleLeaderMappingManager } from "@/components/PeopleLeaderMapping";
import { getCurrentUser } from "@/lib/auth";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const FUNCTIONAL_AREAS: FunctionalArea[] = ["FOH", "BOH", "SDT", "Generalist", "Leadership"];
const COMMITMENT_LEVELS: CommitmentLevel[] = ["To Be Considered", "High", "On Deck", "Backlog"];
const STATUS_OPTIONS: TrafficLightStatus[] = ["Green", "Yellow", "Red", "Archived"];
const CATEGORY_OPTIONS: ProjectCategory[] = ["SOS", "Core", "Liaisons"];

export default function Projects() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<TrafficLightStatus[]>([]);
  const [areaFilter, setAreaFilter] = useState<FunctionalArea[]>([]);
  const [commitmentFilter, setCommitmentFilter] = useState<CommitmentLevel[]>([]);
  const [categoryFilter, setCategoryFilter] = useState<ProjectCategory[]>([]);
  const [showNewProjectDialog, setShowNewProjectDialog] = useState(false);
  const [viewMode, setViewMode] = useState<"dashboard" | "list" | "settings">("dashboard");
  const [projectToDelete, setProjectToDelete] = useState<string | null>(null);
  
  const user = getCurrentUser();
  const isEditor = user.role === "Editor";
  const queryClient = useQueryClient();
  
  const { data: projects, isLoading } = useQuery({
    queryKey: ["projects"],
    queryFn: getProjects,
  });

  const archiveMutation = useMutation({
    mutationFn: archiveProject,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["projects"] });
      toast.success("Project archived successfully");
      setProjectToDelete(null);
    },
    onError: () => {
      toast.error("Failed to archive project");
    },
  });
  
  const filteredProjects = useMemo(() => {
    if (!projects) return [];
    
    return projects.filter(project => {
      const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter.length === 0 || statusFilter.includes(project.status);
      const matchesArea = areaFilter.length === 0 || (project.functionalArea && areaFilter.includes(project.functionalArea));
      const matchesCommitment = commitmentFilter.length === 0 || (project.commitmentLevel && commitmentFilter.includes(project.commitmentLevel));
      const matchesCategory = categoryFilter.length === 0 || (project.category && categoryFilter.includes(project.category));
      
      return matchesSearch && matchesStatus && matchesArea && matchesCommitment && matchesCategory;
    });
  }, [projects, searchTerm, statusFilter, areaFilter, commitmentFilter, categoryFilter]);
  
  const toggleStatusFilter = (status: TrafficLightStatus) => {
    setStatusFilter(prev =>
      prev.includes(status)
        ? prev.filter(s => s !== status)
        : [...prev, status]
    );
  };

  const toggleAreaFilter = (area: FunctionalArea) => {
    setAreaFilter(prev =>
      prev.includes(area)
        ? prev.filter(a => a !== area)
        : [...prev, area]
    );
  };

  const toggleCommitmentFilter = (level: CommitmentLevel) => {
    setCommitmentFilter(prev =>
      prev.includes(level)
        ? prev.filter(l => l !== level)
        : [...prev, level]
    );
  };

  const toggleCategoryFilter = (category: ProjectCategory) => {
    setCategoryFilter(prev =>
      prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  const handleArchiveProject = () => {
    if (projectToDelete) {
      archiveMutation.mutate(projectToDelete);
    }
  };
  
  if (isLoading) {
    return (
      <div className="container mx-auto p-6">
        <ProjectsTableSkeleton />
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-background">
      {/* Header with Chick-fil-A branding */}
      <header className="border-b bg-primary text-primary-foreground shadow-medium">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary-foreground/10 rounded-full flex items-center justify-center">
                <UtensilsCrossed className="h-5 w-5" />
              </div>
              <div>
                <h1 className="text-2xl font-bold tracking-tight">Portfolio Management Tool</h1>
                <p className="text-sm text-primary-foreground/80 mt-0.5">
                  Restaurant Areas Design • {user.email}
                </p>
              </div>
            </div>
            <RoleGuard>
              <Button 
                onClick={() => setShowNewProjectDialog(true)}
                className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 font-semibold"
              >
                <Plus className="mr-2 h-4 w-4" />
                New Request
              </Button>
            </RoleGuard>
          </div>
        </div>
      </header>
      
      <main className="container mx-auto p-6 animate-fade-in">
        {/* View Toggle & Filters */}
        <div className="flex flex-wrap items-center gap-4 mb-6">
          <Tabs value={viewMode} onValueChange={(v) => setViewMode(v as "dashboard" | "list" | "settings")}>
            <TabsList className="border-2">
              <TabsTrigger value="dashboard" className="gap-2">
                <LayoutDashboard className="h-4 w-4" />
                Dashboard
              </TabsTrigger>
              <TabsTrigger value="list" className="gap-2">
                <List className="h-4 w-4" />
                List View
              </TabsTrigger>
              <TabsTrigger value="settings" className="gap-2">
                <Settings className="h-4 w-4" />
                Settings
              </TabsTrigger>
            </TabsList>
          </Tabs>

          <div className="flex-1" />

          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search projects..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 border-2 focus:border-primary w-64"
            />
          </div>
          
          {/* Combined Filter Button */}
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className="border-2">
                <Filter className="mr-2 h-4 w-4" />
                Filters
                {(areaFilter.length + statusFilter.length + commitmentFilter.length + categoryFilter.length) > 0 && (
                  <Badge variant="secondary" className="ml-2 bg-primary text-primary-foreground">
                    {areaFilter.length + statusFilter.length + commitmentFilter.length + categoryFilter.length}
                  </Badge>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-[300px] bg-popover" align="end">
              <div className="space-y-4">
                {/* Functional Area */}
                <div>
                  <Label className="text-sm font-semibold">Functional Area</Label>
                  <div className="mt-2 space-y-2">
                    {FUNCTIONAL_AREAS.map(area => (
                      <div key={area} className="flex items-center space-x-2">
                        <Checkbox
                          id={`area-${area}`}
                          checked={areaFilter.includes(area)}
                          onCheckedChange={() => toggleAreaFilter(area)}
                          className="border-2 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                        />
                        <Label
                          htmlFor={`area-${area}`}
                          className="text-sm font-normal cursor-pointer flex-1"
                        >
                          {area}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t" />

                {/* Status */}
                <div>
                  <Label className="text-sm font-semibold">Status</Label>
                  <div className="mt-2 space-y-2">
                    {STATUS_OPTIONS.map(status => (
                      <div key={status} className="flex items-center space-x-2">
                        <Checkbox
                          id={`status-${status}`}
                          checked={statusFilter.includes(status)}
                          onCheckedChange={() => toggleStatusFilter(status)}
                          className="border-2 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                        />
                        <Label
                          htmlFor={`status-${status}`}
                          className="text-sm font-normal cursor-pointer flex-1"
                        >
                          {status === "Green" ? "🟢" : status === "Yellow" ? "🟡" : status === "Red" ? "🔴" : "📦"} {status}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t" />

                {/* Commitment Level */}
                <div>
                  <Label className="text-sm font-semibold">Commitment Level</Label>
                  <div className="mt-2 space-y-2">
                    {COMMITMENT_LEVELS.map(level => (
                      <div key={level} className="flex items-center space-x-2">
                        <Checkbox
                          id={`commitment-${level}`}
                          checked={commitmentFilter.includes(level)}
                          onCheckedChange={() => toggleCommitmentFilter(level)}
                          className="border-2 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                        />
                        <Label
                          htmlFor={`commitment-${level}`}
                          className="text-sm font-normal cursor-pointer flex-1"
                        >
                          {level}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t" />

                {/* Category */}
                <div>
                  <Label className="text-sm font-semibold">Category</Label>
                  <div className="mt-2 space-y-2">
                    {CATEGORY_OPTIONS.map(category => (
                      <div key={category} className="flex items-center space-x-2">
                        <Checkbox
                          id={`category-${category}`}
                          checked={categoryFilter.includes(category)}
                          onCheckedChange={() => toggleCategoryFilter(category)}
                          className="border-2 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                        />
                        <Label
                          htmlFor={`category-${category}`}
                          className="text-sm font-normal cursor-pointer flex-1"
                        >
                          {category}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Clear All Button */}
                {(areaFilter.length + statusFilter.length + commitmentFilter.length + categoryFilter.length) > 0 && (
                  <>
                    <div className="border-t" />
                    <Button
                      variant="ghost"
                      size="sm"
                      className="w-full"
                      onClick={() => {
                        setAreaFilter([]);
                        setStatusFilter([]);
                        setCommitmentFilter([]);
                        setCategoryFilter([]);
                      }}
                    >
                      Clear All Filters
                    </Button>
                  </>
                )}
              </div>
            </PopoverContent>
          </Popover>
        </div>

        {/* Dashboard View */}
        {viewMode === "dashboard" && projects && (
          <PortfolioDashboard projects={projects} selectedAreas={areaFilter} />
        )}

        {/* Settings View */}
        {viewMode === "settings" && (
          <PeopleLeaderMappingManager />
        )}

        {/* List View */}
        {viewMode === "list" && (
          <>
            {filteredProjects.length === 0 ? (
              <EmptyState
                type={projects?.length === 0 ? "no-projects" : "no-results"}
              />
            ) : (
              <div className="border-2 rounded-lg overflow-hidden shadow-soft bg-card">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/50 hover:bg-muted/50">
                      <TableHead className="font-bold">Project Name</TableHead>
                      <TableHead className="font-bold">Inno Phase</TableHead>
                      <TableHead className="font-bold">Status</TableHead>
                      <TableHead className="font-bold">Commitment</TableHead>
                      <TableHead className="font-bold">Functional</TableHead>
                      <TableHead className="font-bold">Category</TableHead>
                      <TableHead className="font-bold">Staff Lead</TableHead>
                      <TableHead className="font-bold">Deliverable</TableHead>
                      <TableHead className="text-center font-bold">Milestones</TableHead>
                      {isEditor && <TableHead className="font-bold w-12"></TableHead>}
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredProjects.map(project => (
                      <TableRow
                        key={project.id}
                        className="hover:bg-accent/50 transition-colors"
                      >
                        <TableCell>
                          <Link
                            to={`/project/${project.id}`}
                            className="font-semibold hover:text-primary transition-colors"
                          >
                            {project.title}
                          </Link>
                        </TableCell>
                        <TableCell>
                          {project.innoPhase && (
                            <Badge variant="outline" className="font-medium">
                              {project.innoPhase}
                            </Badge>
                          )}
                        </TableCell>
                        <TableCell>
                          <ProjectStatusBadge status={project.status} />
                        </TableCell>
                        <TableCell>
                          <CommitmentBadge commitment={project.commitmentLevel} />
                        </TableCell>
                        <TableCell>
                          {project.functionalArea && (
                            <Badge variant="outline" className="font-medium">
                              {project.functionalArea}
                            </Badge>
                          )}
                        </TableCell>
                        <TableCell>
                          {project.category && (
                            <Badge variant="secondary">
                              {project.category}
                            </Badge>
                          )}
                        </TableCell>
                        <TableCell>
                          {project.staffLead && (
                            <PersonChip person={project.staffLead} />
                          )}
                        </TableCell>
                        <TableCell>
                          {project.businessOutcome && (
                            <Badge variant="outline">
                              {project.businessOutcome}
                            </Badge>
                          )}
                        </TableCell>
                        <TableCell className="text-center">
                          <Badge variant="outline" className="border-2 font-semibold">
                            {project.milestones?.filter(m => m.status === "Completed").length || 0}/{project.milestones?.length || 0}
                          </Badge>
                        </TableCell>
                        {isEditor && (
                          <TableCell>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-muted-foreground hover:text-destructive"
                              onClick={(e) => {
                                e.preventDefault();
                                setProjectToDelete(project.id);
                              }}
                            >
                              <Archive className="h-4 w-4" />
                            </Button>
                          </TableCell>
                        )}
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </>
        )}
      </main>
      
      <Dialog open={showNewProjectDialog} onOpenChange={setShowNewProjectDialog}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold">Create New Request</DialogTitle>
          </DialogHeader>
          <NewProjectWizard onClose={() => setShowNewProjectDialog(false)} />
        </DialogContent>
      </Dialog>

      {/* Archive Confirmation Dialog */}
      <AlertDialog open={!!projectToDelete} onOpenChange={() => setProjectToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Archive Project?</AlertDialogTitle>
            <AlertDialogDescription>
              This will archive the project. You can restore it later if needed.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction 
              onClick={handleArchiveProject}
              className="bg-amber-600 text-white hover:bg-amber-700"
            >
              Archive
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
