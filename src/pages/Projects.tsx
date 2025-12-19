import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { format } from "date-fns";
import { Plus, Search, Filter, UtensilsCrossed } from "lucide-react";
import { getProjects } from "@/services/project-service";
import { ProjectStatus } from "@/types";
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
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { PriorityBadge } from "@/components/PriorityBadge";
import { ProjectStatusBadge } from "@/components/ProjectStatusBadge";
import { PersonChip } from "@/components/PersonChip";
import EmptyState from "@/components/EmptyState";
import { ProjectsTableSkeleton } from "@/components/LoadingSkeleton";
import { RoleGuard } from "@/components/RoleGuard";
import { NewProjectWizard } from "@/components/NewProjectWizard";
import { getCurrentUser } from "@/lib/auth";
import { Badge } from "@/components/ui/badge";

export default function Projects() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<ProjectStatus[]>([]);
  const [showNewProjectDialog, setShowNewProjectDialog] = useState(false);
  
  const user = getCurrentUser();
  const isEditor = user.role === "Editor";
  
  const { data: projects, isLoading } = useQuery({
    queryKey: ["projects"],
    queryFn: getProjects,
  });
  
  const filteredProjects = useMemo(() => {
    if (!projects) return [];
    
    return projects.filter(project => {
      const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter.length === 0 || statusFilter.includes(project.status);
      
      return matchesSearch && matchesStatus;
    });
  }, [projects, searchTerm, statusFilter]);
  
  const toggleStatusFilter = (status: ProjectStatus) => {
    setStatusFilter(prev =>
      prev.includes(status)
        ? prev.filter(s => s !== status)
        : [...prev, status]
    );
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
                New Project
              </Button>
            </RoleGuard>
          </div>
        </div>
      </header>
      
      <main className="container mx-auto p-6 animate-fade-in">
        <div className="flex items-center gap-4 mb-6">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search projects..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 border-2 focus:border-primary"
            />
          </div>
          
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className="border-2">
                <Filter className="mr-2 h-4 w-4" />
                Status
                {statusFilter.length > 0 && (
                  <Badge variant="secondary" className="ml-2 bg-primary text-primary-foreground">
                    {statusFilter.length}
                  </Badge>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-[200px]">
              <div className="space-y-2">
                <Label className="text-sm font-semibold">Filter by Status</Label>
                {(["Not Started", "In Progress", "On Hold", "Completed", "Cancelled"] as ProjectStatus[]).map(status => (
                  <div key={status} className="flex items-center space-x-2">
                    <Checkbox
                      id={status}
                      checked={statusFilter.includes(status)}
                      onCheckedChange={() => toggleStatusFilter(status)}
                      className="border-2 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                    />
                    <Label
                      htmlFor={status}
                      className="text-sm font-normal cursor-pointer flex-1"
                    >
                      {status}
                    </Label>
                  </div>
                ))}
              </div>
            </PopoverContent>
          </Popover>
        </div>
        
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
                  <TableHead className="font-bold">Owners</TableHead>
                  <TableHead className="font-bold">Division</TableHead>
                  <TableHead className="font-bold">Priority</TableHead>
                  <TableHead className="font-bold">Status</TableHead>
                  <TableHead className="font-bold">Start Date</TableHead>
                  <TableHead className="font-bold">End Date</TableHead>
                  <TableHead className="font-bold">Last Updated</TableHead>
                  <TableHead className="text-center font-bold">Tasks</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredProjects.map(project => (
                  <TableRow
                    key={project.id}
                    className="hover:bg-accent/50 transition-colors cursor-pointer"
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
                      <div className="flex items-center gap-1">
                        {project.owners.slice(0, 3).map(owner => (
                          <PersonChip key={owner.id} person={owner} />
                        ))}
                        {project.owners.length > 3 && (
                          <Badge variant="secondary" className="ml-1">
                            +{project.owners.length - 3}
                          </Badge>
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="text-sm">{project.division}</TableCell>
                    <TableCell>
                      <PriorityBadge priority={project.priority} />
                    </TableCell>
                    <TableCell>
                      <ProjectStatusBadge status={project.status} />
                    </TableCell>
                    <TableCell className="text-sm">
                      {format(new Date(project.startDate), "PP")}
                    </TableCell>
                    <TableCell className="text-sm">
                      {format(new Date(project.endDate), "PP")}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {format(new Date(project.lastUpdated), "PP")}
                    </TableCell>
                    <TableCell className="text-center">
                      <Badge variant="outline" className="border-2 font-semibold">
                        {project.completedTaskCount || 0}/{project.taskCount || 0}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </main>
      
      <Dialog open={showNewProjectDialog} onOpenChange={setShowNewProjectDialog}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold">Create New Project</DialogTitle>
          </DialogHeader>
          <NewProjectWizard onClose={() => setShowNewProjectDialog(false)} />
        </DialogContent>
      </Dialog>
    </div>
  );
}