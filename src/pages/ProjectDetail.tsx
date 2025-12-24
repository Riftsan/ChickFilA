import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { format } from "date-fns";
import { 
  ArrowLeft, 
  Save, 
  Trash2, 
  Download, 
  UtensilsCrossed
} from "lucide-react";
import {
  getProjectById,
  updateProject,
  deleteProject,
} from "@/services/project-service";
import { Project, Milestone } from "@/types";
import { isEditor } from "@/lib/auth";
import { exportProjectToPDF } from "@/lib/pdf-export";
import { ProjectStatusBadge } from "@/components/ProjectStatusBadge";
import { Button } from "@/components/ui/button";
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
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ProjectForm } from "@/components/ProjectForm";
import { ProjectDetailSkeleton } from "@/components/LoadingSkeleton";
import { RoleGuard } from "@/components/RoleGuard";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { MilestoneTimeline } from "@/components/MilestoneTimeline";
import { BudgetCard } from "@/components/BudgetCard";
import { BudgetForm } from "@/components/BudgetForm";
import { ResourceAllocation } from "@/components/ResourceAllocation";
import { ResourceForm } from "@/components/ResourceForm";
import { AccomplishmentsList } from "@/components/AccomplishmentsList";
import { ProjectMaterials } from "@/components/ProjectMaterials";
import { CollaborationNotes } from "@/components/CollaborationNotes";

export default function ProjectDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  
  const [isEditing, setIsEditing] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [isDirty, setIsDirty] = useState(false);
  const [projectFormData, setProjectFormData] = useState<Partial<Project> | null>(null);
  const [isEditingBudget, setIsEditingBudget] = useState(false);
  const [isAddingResource, setIsAddingResource] = useState(false);
  const [editingResourceId, setEditingResourceId] = useState<string | null>(null);
  
  const canEdit = isEditor();
  
  // Fetch project data
  const { data: project, isLoading: projectLoading } = useQuery({
    queryKey: ["project", id],
    queryFn: () => getProjectById(id!),
    enabled: !!id,
  });
  
  // Update project mutation
  const updateProjectMutation = useMutation({
    mutationFn: (data: Partial<Project>) => updateProject(id!, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["project", id] });
      queryClient.invalidateQueries({ queryKey: ["projects"] });
      toast.success("Project updated successfully");
      setIsEditing(false);
      setIsDirty(false);
      setProjectFormData(null);
    },
    onError: () => {
      toast.error("Failed to update project");
    },
  });
  
  // Delete project mutation
  const deleteProjectMutation = useMutation({
    mutationFn: () => deleteProject(id!),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["projects"] });
      toast.success("Project deleted successfully");
      navigate("/");
    },
    onError: () => {
      toast.error("Failed to delete project");
    },
  });
  
  // Handle navigation away with unsaved changes
  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (isDirty) {
        e.preventDefault();
        e.returnValue = "";
      }
    };
    
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [isDirty]);
  
  
  const handleProjectSubmit = (data: Partial<Project>) => {
    updateProjectMutation.mutate(data);
  };
  
  const handleExportPDF = async () => {
    if (!project) return;
    const loadingId = toast.loading("Generating PDF...");
    try {
      await exportProjectToPDF(project);
      toast.success("PDF exported successfully");
    } catch (err) {
      console.error("PDF export failed", err);
      toast.error("Failed to export PDF. Please try again.");
    } finally {
      toast.dismiss(loadingId);
    }
  };
  
  if (projectLoading) {
    return (
      <div className="container mx-auto p-6">
        <ProjectDetailSkeleton />
      </div>
    );
  }
  
  if (!project) {
    return (
      <div className="container mx-auto p-6">
        <Alert variant="destructive">
          <AlertTitle>Project not found</AlertTitle>
          <AlertDescription>
            The project you're looking for doesn't exist or has been deleted.
          </AlertDescription>
        </Alert>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-primary text-primary-foreground shadow-medium">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="icon"
                className="text-primary-foreground hover:bg-primary-foreground/10"
                onClick={() => {
                  if (isDirty) {
                    if (confirm("You have unsaved changes. Are you sure you want to leave?")) {
                      navigate("/");
                    }
                  } else {
                    navigate("/");
                  }
                }}
              >
                <ArrowLeft className="h-4 w-4" />
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary-foreground/10 rounded-full flex items-center justify-center">
                  <UtensilsCrossed className="h-5 w-5" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold tracking-tight">{project.title}</h1>
                  <p className="text-sm text-primary-foreground/80 mt-0.5">
                    Last updated {format(new Date(project.lastUpdated), "PPP")}
                  </p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <Button 
                variant="outline" 
                onClick={handleExportPDF}
                className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 border-0 font-semibold"
              >
                <Download className="mr-2 h-4 w-4" />
                Export PDF
              </Button>
              
              <RoleGuard>
                {isEditing ? (
                  <>
                    <Button
                      variant="outline"
                      className="bg-primary-foreground/20 text-primary-foreground border-primary-foreground/30 hover:bg-primary-foreground/30"
                      onClick={() => {
                        setIsEditing(false);
                        setIsDirty(false);
                        setProjectFormData(null);
                      }}
                    >
                      Cancel
                    </Button>
                    <Button
                      className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 font-semibold"
                      onClick={() => projectFormData && handleProjectSubmit(projectFormData)}
                      disabled={!isDirty || updateProjectMutation.isPending}
                    >
                      <Save className="mr-2 h-4 w-4" />
                      Save Changes
                    </Button>
                  </>
                ) : (
                  <>
                    <Button 
                      className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 font-semibold"
                      onClick={() => setIsEditing(true)}
                    >
                      Edit Project
                    </Button>
                    <Button
                      variant="outline"
                      className="bg-primary-foreground/20 text-primary-foreground border-primary-foreground/30 hover:bg-primary-foreground/30"
                      onClick={() => setShowDeleteDialog(true)}
                    >
                      <Trash2 className="mr-2 h-4 w-4" />
                      Delete
                    </Button>
                  </>
                )}
              </RoleGuard>
            </div>
          </div>
        </div>
      </header>
      
      <main className="container mx-auto p-6 space-y-6">
        {/* Project details */}
        {isEditing ? (
          <Card className="p-6">
            <ProjectForm
              project={project}
              onSubmit={(data) => {
                setProjectFormData(data);
                setIsDirty(true);
              }}
              onCancel={() => {
                setIsEditing(false);
                setIsDirty(false);
                setProjectFormData(null);
              }}
              isLoading={updateProjectMutation.isPending}
            />
          </Card>
        ) : (
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="grid w-full grid-cols-5 mb-6">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="milestones">Milestones</TabsTrigger>
              <TabsTrigger value="budget">Budget</TabsTrigger>
              <TabsTrigger value="resources">Resources</TabsTrigger>
              <TabsTrigger value="materials">Materials</TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="p-6 space-y-4">
                  <div className="flex items-center gap-2 mb-2">
                    {project.projectOwnership && <Badge variant="outline">{project.projectOwnership}</Badge>}
                    {project.projectGroup && <Badge variant="secondary">{project.projectGroup}</Badge>}
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <h3 className="text-sm font-medium text-muted-foreground">Inno Phase</h3>
                      <p className="mt-1">{project.innoPhase || "Not set"}</p>
                    </div>
                    <div>
                      <h3 className="text-sm font-medium text-muted-foreground">Functional Area</h3>
                      <p className="mt-1">{project.functionalArea || "Not set"}</p>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground">Status</h3>
                    <div className="mt-1">
                      <ProjectStatusBadge status={project.status} />
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground">Staff Lead</h3>
                    <div className="mt-1">
                      {project.staffLead ? (
                        <Badge variant="secondary">{project.staffLead.name}</Badge>
                      ) : (
                        <span className="text-muted-foreground">Unassigned</span>
                      )}
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <h3 className="text-sm font-medium text-muted-foreground">Start Date</h3>
                      <p className="mt-1">{project.startDate ? format(new Date(project.startDate), "PPP") : "Not set"}</p>
                    </div>
                    <div>
                      <h3 className="text-sm font-medium text-muted-foreground">End Date</h3>
                      <p className="mt-1">{project.endDate ? format(new Date(project.endDate), "PPP") : "Not set"}</p>
                    </div>
                  </div>
                </Card>
                
                <Card className="p-6">
                  <h3 className="text-sm font-medium text-muted-foreground mb-2">
                    Problem to Solve
                  </h3>
                  <p className="whitespace-pre-wrap">{project.problemToSolve || "No description provided"}</p>
                </Card>
              </div>

              {/* Accomplishments & Collaboration on Overview */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {project.accomplishments && project.accomplishments.length > 0 && (
                  <AccomplishmentsList accomplishments={project.accomplishments} />
                )}
                <CollaborationNotes 
                  notes={project.collaborationNotes || []}
                  editable={canEdit}
                  onAdd={(note) => {
                    const newNote = {
                      ...note,
                      id: `note-${Date.now()}`
                    };
                    const updatedNotes = [...(project.collaborationNotes || []), newNote];
                    updateProjectMutation.mutate({ collaborationNotes: updatedNotes });
                  }}
                />
              </div>
            </TabsContent>

            {/* Milestones Tab */}
            <TabsContent value="milestones">
              <MilestoneTimeline 
                milestones={project.milestones || []}
                editable={canEdit}
                onAdd={(milestone) => {
                  const newMilestone: Milestone = {
                    ...milestone,
                    id: `milestone-${Date.now()}`
                  };
                  const updatedMilestones = [...(project.milestones || []), newMilestone];
                  updateProjectMutation.mutate({ milestones: updatedMilestones });
                }}
                onEdit={(id, updates) => {
                  const updatedMilestones = (project.milestones || []).map(m =>
                    m.id === id ? { ...m, ...updates } : m
                  );
                  updateProjectMutation.mutate({ milestones: updatedMilestones });
                }}
              />
            </TabsContent>

            {/* Budget Tab */}
            <TabsContent value="budget" className="space-y-4">
              <RoleGuard>
                {!isEditingBudget && (
                  <div className="flex justify-end">
                    <Button onClick={() => setIsEditingBudget(true)}>
                      {project.budget ? "Edit Budget" : "Add Budget"}
                    </Button>
                  </div>
                )}
              </RoleGuard>
              
              {isEditingBudget ? (
                <BudgetForm
                  budget={project.budget}
                  onSave={(budget) => {
                    updateProjectMutation.mutate({ budget });
                    setIsEditingBudget(false);
                  }}
                  onCancel={() => setIsEditingBudget(false)}
                />
              ) : project.budget ? (
                <BudgetCard budget={project.budget} />
              ) : (
                <Card className="p-6 text-center text-muted-foreground">
                  No budget information available
                </Card>
              )}
            </TabsContent>

            {/* Resources Tab */}
            <TabsContent value="resources" className="space-y-4">
              <RoleGuard>
                {!isAddingResource && !editingResourceId && (
                  <div className="flex justify-end">
                    <Button onClick={() => setIsAddingResource(true)}>
                      Add Resource
                    </Button>
                  </div>
                )}
              </RoleGuard>
              
              {isAddingResource && (
                <ResourceForm
                  onSave={(resource) => {
                    const newResource = {
                      ...resource,
                      id: `resource-${Date.now()}`
                    };
                    const updatedResources = [...(project.resourceNeeds || []), newResource];
                    updateProjectMutation.mutate({ resourceNeeds: updatedResources });
                    setIsAddingResource(false);
                  }}
                  onCancel={() => setIsAddingResource(false)}
                />
              )}
              
              {project.resourceNeeds && project.resourceNeeds.length > 0 ? (
                <ResourceAllocation 
                  resourceNeeds={project.resourceNeeds}
                  editable={canEdit}
                  onEdit={(id) => setEditingResourceId(id)}
                  onDelete={(id) => {
                    const updatedResources = project.resourceNeeds?.filter(r => r.id !== id) || [];
                    updateProjectMutation.mutate({ resourceNeeds: updatedResources });
                  }}
                />
              ) : !isAddingResource && (
                <Card className="p-6 text-center text-muted-foreground">
                  No resource allocations defined
                </Card>
              )}
              
              {editingResourceId && (
                <ResourceForm
                  resource={project.resourceNeeds?.find(r => r.id === editingResourceId)}
                  onSave={(resource) => {
                    const updatedResources = (project.resourceNeeds || []).map(r =>
                      r.id === editingResourceId ? { ...resource, id: editingResourceId } : r
                    );
                    updateProjectMutation.mutate({ resourceNeeds: updatedResources });
                    setEditingResourceId(null);
                  }}
                  onCancel={() => setEditingResourceId(null)}
                />
              )}
            </TabsContent>

            {/* Materials Tab */}
            <TabsContent value="materials">
              <ProjectMaterials 
                materials={project.materials || []}
                editable={canEdit}
                onAdd={(material) => {
                  const newMaterial = {
                    ...material,
                    id: `material-${Date.now()}`
                  };
                  const updatedMaterials = [...(project.materials || []), newMaterial];
                  updateProjectMutation.mutate({ materials: updatedMaterials });
                }}
                onDelete={(id) => {
                  const updatedMaterials = (project.materials || []).filter(m => m.id !== id);
                  updateProjectMutation.mutate({ materials: updatedMaterials });
                }}
              />
            </TabsContent>
          </Tabs>
        )}
      </main>
      
      {/* Delete confirmation dialog */}
      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Project</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete "{project.title}"? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deleteProjectMutation.mutate()}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete Project
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
