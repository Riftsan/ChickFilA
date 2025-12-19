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
  Plus, 
  UtensilsCrossed
} from "lucide-react";
import {
  getProjectById,
  getTasksByProjectId,
  updateProject,
  deleteProject,
  createTask,
  updateTask,
  deleteTask,
  getProjectWithTasks
} from "@/services/project-service";
import { Project, Task } from "@/types";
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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ProjectForm } from "@/components/ProjectForm";
import { TaskForm } from "@/components/TaskForm";
import { TaskTable } from "@/components/TaskTable";
import { StatusBadge } from "@/components/StatusBadge";
import { ProjectDetailSkeleton } from "@/components/LoadingSkeleton";
import { RoleGuard } from "@/components/RoleGuard";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { MilestoneTimeline } from "@/components/MilestoneTimeline";
import { BudgetCard } from "@/components/BudgetCard";
import { ResourceAllocation } from "@/components/ResourceAllocation";
import { AccomplishmentsList } from "@/components/AccomplishmentsList";
import { ProjectMaterials } from "@/components/ProjectMaterials";
import { CollaborationNotes } from "@/components/CollaborationNotes";

export default function ProjectDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  
  const [isEditing, setIsEditing] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showTaskDialog, setShowTaskDialog] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [isDirty, setIsDirty] = useState(false);
  const [projectFormData, setProjectFormData] = useState<Partial<Project> | null>(null);
  
  const canEdit = isEditor();
  
  // Fetch project data
  const { data: project, isLoading: projectLoading } = useQuery({
    queryKey: ["project", id],
    queryFn: () => getProjectById(id!),
    enabled: !!id,
  });
  
  // Fetch tasks
  const { data: tasks = [], isLoading: tasksLoading } = useQuery({
    queryKey: ["tasks", id],
    queryFn: () => getTasksByProjectId(id!),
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
  
  // Task mutations
  const createTaskMutation = useMutation({
    mutationFn: (data: Omit<Task, "id" | "lastUpdated">) => createTask(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks", id] });
      queryClient.invalidateQueries({ queryKey: ["project", id] });
      toast.success("Task created successfully");
      setShowTaskDialog(false);
      setEditingTask(null);
    },
    onError: () => {
      toast.error("Failed to create task");
    },
  });
  
  const updateTaskMutation = useMutation({
    mutationFn: ({ taskId, updates }: { taskId: string; updates: Partial<Task> }) =>
      updateTask(taskId, updates),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks", id] });
      queryClient.invalidateQueries({ queryKey: ["project", id] });
      toast.success("Task updated successfully");
      setShowTaskDialog(false);
      setEditingTask(null);
    },
    onError: () => {
      toast.error("Failed to update task");
    },
  });
  
  const deleteTaskMutation = useMutation({
    mutationFn: (taskId: string) => deleteTask(taskId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks", id] });
      queryClient.invalidateQueries({ queryKey: ["project", id] });
      toast.success("Task deleted successfully");
    },
    onError: () => {
      toast.error("Failed to delete task");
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
  
  const handleTaskSubmit = (data: Partial<Task>) => {
    if (editingTask) {
      updateTaskMutation.mutate({
        taskId: editingTask.id,
        updates: data,
      });
    } else {
      createTaskMutation.mutate({
        ...data,
        projectId: id!,
      } as Omit<Task, "id" | "lastUpdated">);
    }
  };
  
  const handleTaskQuickUpdate = (taskId: string, updates: Partial<Task>) => {
    updateTaskMutation.mutate({ taskId, updates });
  };
  
  const handleExportPDF = async () => {
    if (!project) return;
    const loadingId = toast.loading("Generating PDF...");
    try {
      const { tasks } = await getProjectWithTasks(project.id);
      await exportProjectToPDF(project, tasks);
      toast.success("PDF exported successfully");
    } catch (err) {
      console.error("PDF export failed", err);
      toast.error("Failed to export PDF. Please try again.");
    } finally {
      toast.dismiss(loadingId);
    }
  };
  if (projectLoading || tasksLoading) {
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
  
  const statusCounts = tasks.reduce((acc, task) => {
    acc[task.status] = (acc[task.status] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  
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
            <TabsList className="grid w-full grid-cols-6 mb-6">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="milestones">Milestones</TabsTrigger>
              <TabsTrigger value="budget">Budget</TabsTrigger>
              <TabsTrigger value="resources">Resources</TabsTrigger>
              <TabsTrigger value="materials">Materials</TabsTrigger>
              <TabsTrigger value="tasks">Tasks ({tasks.length})</TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="p-6 space-y-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="outline">{project.projectType}</Badge>
                  </div>
                  
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground">Division</h3>
                    <p className="mt-1">{project.division}</p>
                  </div>
                  
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground">Priority</h3>
                    <div className="mt-1">
                      <Badge variant={`priority-${project.priority.toLowerCase()}` as any}>
                        {project.priority}
                      </Badge>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground">Status</h3>
                    <div className="mt-1">
                      <ProjectStatusBadge status={project.status} />
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground">Owners</h3>
                    <div className="mt-1 flex flex-wrap gap-2">
                      {project.owners.map(owner => (
                        <Badge key={owner.id} variant="secondary">
                          {owner.name}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <h3 className="text-sm font-medium text-muted-foreground">Start Date</h3>
                      <p className="mt-1">{format(new Date(project.startDate), "PPP")}</p>
                    </div>
                    <div>
                      <h3 className="text-sm font-medium text-muted-foreground">End Date</h3>
                      <p className="mt-1">{format(new Date(project.endDate), "PPP")}</p>
                    </div>
                  </div>
                </Card>
                
                <div className="space-y-6">
                  <Card className="p-6">
                    <h3 className="text-sm font-medium text-muted-foreground mb-2">
                      Project Information
                    </h3>
                    <p className="whitespace-pre-wrap">{project.info || "No information provided"}</p>
                  </Card>
                  
                  <Card className="p-6">
                    <h3 className="text-sm font-medium text-muted-foreground mb-2">
                      Barriers / Challenges
                    </h3>
                    <p className="whitespace-pre-wrap">{project.barriers || "No barriers identified"}</p>
                  </Card>
                </div>
              </div>

              {/* Accomplishments & Collaboration on Overview */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {project.accomplishments && project.accomplishments.length > 0 && (
                  <AccomplishmentsList accomplishments={project.accomplishments} />
                )}
                {project.collaborationNotes && project.collaborationNotes.length > 0 && (
                  <CollaborationNotes notes={project.collaborationNotes} />
                )}
              </div>
            </TabsContent>

            {/* Milestones Tab */}
            <TabsContent value="milestones">
              {project.milestones && project.milestones.length > 0 ? (
                <MilestoneTimeline milestones={project.milestones} />
              ) : (
                <Card className="p-6 text-center text-muted-foreground">
                  No milestones defined for this project
                </Card>
              )}
            </TabsContent>

            {/* Budget Tab */}
            <TabsContent value="budget">
              {project.budget ? (
                <BudgetCard budget={project.budget} />
              ) : (
                <Card className="p-6 text-center text-muted-foreground">
                  No budget information available
                </Card>
              )}
            </TabsContent>

            {/* Resources Tab */}
            <TabsContent value="resources">
              {project.resourceNeeds && project.resourceNeeds.length > 0 ? (
                <ResourceAllocation resourceNeeds={project.resourceNeeds} />
              ) : (
                <Card className="p-6 text-center text-muted-foreground">
                  No resource allocations defined
                </Card>
              )}
            </TabsContent>

            {/* Materials Tab */}
            <TabsContent value="materials">
              {project.materials && project.materials.length > 0 ? (
                <ProjectMaterials materials={project.materials} />
              ) : (
                <Card className="p-6 text-center text-muted-foreground">
                  No materials uploaded yet
                </Card>
              )}
            </TabsContent>

            {/* Tasks Tab */}
            <TabsContent value="tasks" className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <h2 className="text-xl font-semibold">Tasks</h2>
                  <div className="flex gap-2">
                    {Object.entries(statusCounts).map(([status, count]) => (
                      <Badge key={status} variant="outline">
                        {status}: {count}
                      </Badge>
                    ))}
                  </div>
                </div>
                
                <RoleGuard>
                  <Button
                    onClick={() => {
                      setEditingTask(null);
                      setShowTaskDialog(true);
                    }}
                  >
                    <Plus className="mr-2 h-4 w-4" />
                    Add Task
                  </Button>
                </RoleGuard>
              </div>
              
              <TaskTable
                tasks={tasks}
                onEdit={(task) => {
                  setEditingTask(task);
                  setShowTaskDialog(true);
                }}
                onDelete={(taskId) => deleteTaskMutation.mutate(taskId)}
                onQuickUpdate={handleTaskQuickUpdate}
                isEditor={canEdit}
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
              Are you sure you want to delete "{project.title}"? This will also delete all
              associated tasks. This action cannot be undone.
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
      
      {/* Task form dialog */}
      <Dialog open={showTaskDialog} onOpenChange={setShowTaskDialog}>
        <DialogContent className="sm:max-w-[540px]">
          <DialogHeader>
            <DialogTitle>
              {editingTask ? "Edit Task" : "Add New Task"}
            </DialogTitle>
          </DialogHeader>
          <div className="mt-6">
            <TaskForm
              task={editingTask || undefined}
              onSubmit={handleTaskSubmit}
              onCancel={() => {
                setShowTaskDialog(false);
                setEditingTask(null);
              }}
              isLoading={createTaskMutation.isPending || updateTaskMutation.isPending}
            />
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}