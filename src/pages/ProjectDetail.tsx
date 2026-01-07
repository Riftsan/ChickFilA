import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { format } from "date-fns";
import { 
  ArrowLeft, 
  Save, 
  Archive, 
  XCircle,
  Download, 
  UtensilsCrossed,
  AlertCircle
} from "lucide-react";
import {
  getProjectById,
  updateProject,
  deleteProject,
} from "@/services/project-service";
import { Project, Milestone, ChangeEntry } from "@/types";
import { isEditor, getCurrentUser } from "@/lib/auth";
import { exportProjectToPDF } from "@/lib/pdf-export";
import { cn } from "@/lib/utils";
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
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ProjectForm } from "@/components/ProjectForm";
import { ProjectDetailSkeleton } from "@/components/LoadingSkeleton";
import { RoleGuard } from "@/components/RoleGuard";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { MilestoneTimeline } from "@/components/MilestoneTimeline";
import { BudgetCard } from "@/components/BudgetCard";
import { BudgetForm } from "@/components/BudgetForm";
import { BudgetDetailManager } from "@/components/BudgetDetailManager";
import { ResourceAllocation } from "@/components/ResourceAllocation";
import { ResourceForm } from "@/components/ResourceForm";
import { AccomplishmentsManager } from "@/components/AccomplishmentsManager";
import { ProjectMaterials } from "@/components/ProjectMaterials";
import { CollaborationNotes } from "@/components/CollaborationNotes";
import { ProjectCharterOverview } from "@/components/ProjectCharterOverview";
import { ChangeHistory } from "@/components/ChangeHistory";
import { Switch } from "@/components/ui/switch";

export default function ProjectDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  
  const [isEditing, setIsEditing] = useState(false);
  const [showArchiveDialog, setShowArchiveDialog] = useState(false);
  const [showRejectDialog, setShowRejectDialog] = useState(false);
  const [rejectReason, setRejectReason] = useState("");
  const [archiveReason, setArchiveReason] = useState("");
  const [isDirty, setIsDirty] = useState(false);
  const [projectFormData, setProjectFormData] = useState<Partial<Project> | null>(null);
  const [isEditingBudget, setIsEditingBudget] = useState(false);
  const [isAddingResource, setIsAddingResource] = useState(false);
  const [editingResourceId, setEditingResourceId] = useState<string | null>(null);
  
  const currentUser = getCurrentUser();
  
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
  
  // Archive project mutation
  const archiveProjectMutation = useMutation({
    mutationFn: (reason: string) => {
      const changeEntry: ChangeEntry = {
        id: `change-${Date.now()}`,
        changeType: "archive",
        fieldName: "Status",
        previousValue: project?.status,
        newValue: "Archived",
        reason: reason || undefined,
        changedBy: {
          id: currentUser.email,
          name: currentUser.email.split("@")[0].replace(".", " ").replace(/\b\w/g, l => l.toUpperCase()),
          email: currentUser.email
        },
        changedAt: new Date()
      };
      
      return updateProject(id!, { 
        status: "Archived",
        changeHistory: [...(project?.changeHistory || []), changeEntry]
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["project", id] });
      queryClient.invalidateQueries({ queryKey: ["projects"] });
      toast.success("Request archived successfully");
      setArchiveReason("");
      navigate("/");
    },
    onError: () => {
      toast.error("Failed to archive request");
    },
  });
  
  // Reject project mutation
  const rejectProjectMutation = useMutation({
    mutationFn: (reason: string) => {
      const changeEntry: ChangeEntry = {
        id: `change-${Date.now()}`,
        changeType: "rejection",
        fieldName: "Status",
        previousValue: project?.status,
        newValue: "Rejected",
        reason: reason,
        changedBy: {
          id: currentUser.email,
          name: currentUser.email.split("@")[0].replace(".", " ").replace(/\b\w/g, l => l.toUpperCase()),
          email: currentUser.email
        },
        changedAt: new Date()
      };
      
      return updateProject(id!, { 
        status: "Rejected",
        changeHistory: [...(project?.changeHistory || []), changeEntry]
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["project", id] });
      queryClient.invalidateQueries({ queryKey: ["projects"] });
      toast.success("Request rejected");
      setRejectReason("");
    },
    onError: () => {
      toast.error("Failed to reject request");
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
    const changes: ChangeEntry[] = [...(project?.changeHistory || [])];
    const changedBy = {
      id: currentUser.email,
      name: currentUser.email.split("@")[0].replace(".", " ").replace(/\b\w/g, l => l.toUpperCase()),
      email: currentUser.email
    };
    
    // Track status changes
    if (data.status && project?.status && data.status !== project.status) {
      changes.push({
        id: `change-${Date.now()}-status`,
        changeType: "status_change",
        fieldName: "Status",
        previousValue: project.status,
        newValue: data.status,
        changedBy,
        changedAt: new Date()
      });
    }
    
    // Track project name changes
    if (data.title && project?.title && data.title !== project.title) {
      changes.push({
        id: `change-${Date.now()}-title`,
        changeType: "field_update",
        fieldName: "Project Name",
        previousValue: project.title,
        newValue: data.title,
        changedBy,
        changedAt: new Date()
      });
    }
    
    // Track functional area changes
    if (data.functionalArea && project?.functionalArea && data.functionalArea !== project.functionalArea) {
      changes.push({
        id: `change-${Date.now()}-funcarea`,
        changeType: "field_update",
        fieldName: "Functional Area",
        previousValue: project.functionalArea,
        newValue: data.functionalArea,
        changedBy,
        changedAt: new Date()
      });
    }
    
    // Track problem to solve changes
    if (data.problemToSolve !== undefined && project?.problemToSolve !== undefined && data.problemToSolve !== project.problemToSolve) {
      changes.push({
        id: `change-${Date.now()}-problem`,
        changeType: "field_update",
        fieldName: "Problem to Solve",
        previousValue: project.problemToSolve || "(empty)",
        newValue: data.problemToSolve || "(empty)",
        changedBy,
        changedAt: new Date()
      });
    }
    
    // Track additional information changes
    if (data.additionalInfo !== undefined && project?.additionalInfo !== undefined && data.additionalInfo !== project.additionalInfo) {
      changes.push({
        id: `change-${Date.now()}-addinfo`,
        changeType: "field_update",
        fieldName: "Additional Information",
        previousValue: project.additionalInfo || "(empty)",
        newValue: data.additionalInfo || "(empty)",
        changedBy,
        changedAt: new Date()
      });
    }
    
    updateProjectMutation.mutate({
      ...data,
      changeHistory: changes.length > (project?.changeHistory?.length || 0) ? changes : undefined
    });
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
                  <div className="flex items-center gap-2">
                    <h1 className="text-2xl font-bold tracking-tight">{project.title}</h1>
                    {project.requiresAttention && (
                      <Badge className="bg-yellow-500 text-yellow-900 hover:bg-yellow-500">
                        <AlertCircle className="h-3 w-3 mr-1" />
                        Attention Requested
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm text-primary-foreground/80 mt-0.5">
                    Last updated {format(new Date(project.lastUpdated), "PPP")}
                  </p>
                </div>
              </div>
            </div>
            
            {/* Attention Flag Toggle */}
            <div className="flex items-center gap-3">
              {canEdit && !isEditing && (
                <div className="flex items-center gap-2 mr-2 px-3 py-1.5 rounded-lg bg-primary-foreground/10">
                  <Label htmlFor="attention-flag" className="text-sm text-primary-foreground cursor-pointer">
                    Request Attention
                  </Label>
                  <Switch
                    id="attention-flag"
                    checked={project.requiresAttention || false}
                    onCheckedChange={(checked) => {
                      updateProjectMutation.mutate({ requiresAttention: checked });
                    }}
                  />
                </div>
              )}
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
                      Edit Request
                    </Button>
                    {project.status !== "Rejected" && (
                      <Button
                        variant="outline"
                        className="bg-yellow-500/20 text-primary-foreground border-yellow-500/30 hover:bg-yellow-500/30"
                        onClick={() => setShowRejectDialog(true)}
                      >
                        <XCircle className="mr-2 h-4 w-4" />
                        Reject
                      </Button>
                    )}
                    <Button
                      variant="outline"
                      className="bg-primary-foreground/20 text-primary-foreground border-primary-foreground/30 hover:bg-primary-foreground/30"
                      onClick={() => setShowArchiveDialog(true)}
                    >
                      <Archive className="mr-2 h-4 w-4" />
                      Archive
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
            <TabsList className={cn("grid w-full mb-6", project.requiresBudget ? "grid-cols-6" : "grid-cols-5")}>
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="milestones">Milestones</TabsTrigger>
              {project.requiresBudget && (
                <TabsTrigger value="budget">Budget</TabsTrigger>
              )}
              <TabsTrigger value="resources">Resources</TabsTrigger>
              <TabsTrigger value="materials">Materials</TabsTrigger>
              <TabsTrigger value="history">History</TabsTrigger>
            </TabsList>

            {/* Overview Tab - Charter Style */}
            <TabsContent value="overview" className="space-y-6">
              <ProjectCharterOverview project={project} />

              {/* Accomplishments & Collaboration */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <AccomplishmentsManager 
                  accomplishments={project.accomplishments || []}
                  editable={canEdit}
                  onAdd={(accomplishment) => {
                    const newAccomplishment = {
                      ...accomplishment,
                      id: `acc-${Date.now()}`
                    };
                    const updated = [...(project.accomplishments || []), newAccomplishment];
                    updateProjectMutation.mutate({ accomplishments: updated });
                  }}
                  onEdit={(id, updates) => {
                    const updated = (project.accomplishments || []).map(a =>
                      a.id === id ? { ...a, ...updates } : a
                    );
                    updateProjectMutation.mutate({ accomplishments: updated });
                  }}
                  onDelete={(id) => {
                    const updated = (project.accomplishments || []).filter(a => a.id !== id);
                    updateProjectMutation.mutate({ accomplishments: updated });
                  }}
                />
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
            
            {/* History Tab */}
            <TabsContent value="history">
              <ChangeHistory changes={project.changeHistory || []} />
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
            {project.requiresBudget && (
              <TabsContent value="budget" className="space-y-4">
                {isEditingBudget ? (
                  <BudgetForm
                    budget={project.budget}
                    onSave={(budget) => {
                      updateProjectMutation.mutate({ budget });
                      setIsEditingBudget(false);
                    }}
                    onCancel={() => setIsEditingBudget(false)}
                  />
                ) : (
                  <>
                    <RoleGuard>
                      <div className="flex justify-end">
                        <Button onClick={() => setIsEditingBudget(true)}>
                          {project.budget ? "Edit Base Budget" : "Set Up Budget"}
                        </Button>
                      </div>
                    </RoleGuard>
                    
                    {project.budget ? (
                      <BudgetDetailManager 
                        budget={project.budget}
                        editable={canEdit}
                        onUpdate={(budget) => {
                          updateProjectMutation.mutate({ budget });
                        }}
                      />
                    ) : (
                      <Card className="p-6 text-center text-muted-foreground">
                        No budget information available. Click "Set Up Budget" to add budgeted amount.
                      </Card>
                    )}
                  </>
                )}
              </TabsContent>
            )}

            {/* Resources Tab */}
            <TabsContent value="resources" className="space-y-4">
              {isAddingResource ? (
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
              ) : editingResourceId ? (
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
              ) : (
                <>
                  <RoleGuard>
                    <div className="flex justify-end">
                      <Button onClick={() => setIsAddingResource(true)}>
                        Add Resource
                      </Button>
                    </div>
                  </RoleGuard>
                  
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
                  ) : (
                    <Card className="p-6 text-center text-muted-foreground">
                      No resource allocations defined
                    </Card>
                  )}
                </>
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
      
      {/* Archive confirmation dialog */}
      <AlertDialog open={showArchiveDialog} onOpenChange={(open) => {
        setShowArchiveDialog(open);
        if (!open) setArchiveReason("");
      }}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Archive Request</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to archive "{project.title}"? The request will be marked as archived.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="py-4">
            <Label htmlFor="archive-reason">Reason for archiving (optional)</Label>
            <Textarea
              id="archive-reason"
              placeholder="Enter reason for archiving this request..."
              value={archiveReason}
              onChange={(e) => setArchiveReason(e.target.value)}
              className="mt-2"
            />
          </div>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => archiveProjectMutation.mutate(archiveReason)}
            >
              Archive Request
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      
      {/* Reject confirmation dialog */}
      <AlertDialog open={showRejectDialog} onOpenChange={(open) => {
        setShowRejectDialog(open);
        if (!open) setRejectReason("");
      }}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Reject Request</AlertDialogTitle>
            <AlertDialogDescription>
              Please provide a reason for rejecting "{project.title}".
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="py-4">
            <Label htmlFor="reject-reason">Reason for rejection <span className="text-destructive">*</span></Label>
            <Textarea
              id="reject-reason"
              placeholder="Enter reason for rejecting this request..."
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
              className="mt-2"
              required
            />
          </div>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => rejectProjectMutation.mutate(rejectReason)}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              disabled={!rejectReason.trim()}
            >
              Reject Request
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
