import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Check, ChevronRight, ChevronLeft, Plus, Trash2 } from "lucide-react";
import { Project, Task } from "@/types";
import { createProject, createTasksBatch } from "@/services/project-service";
import { ProjectForm } from "@/components/ProjectForm";
import { TaskForm } from "@/components/TaskForm";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { StatusBadge } from "@/components/StatusBadge";
import { PersonChip } from "@/components/PersonChip";
import { Card } from "@/components/ui/card";

interface NewProjectWizardProps {
  onClose: () => void;
}

export function NewProjectWizard({ onClose }: NewProjectWizardProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [projectData, setProjectData] = useState<Partial<Project> | null>(null);
  const [tasks, setTasks] = useState<Omit<Task, "id" | "projectId" | "lastUpdated">[]>([]);
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [editingTaskIndex, setEditingTaskIndex] = useState<number | null>(null);
  
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  
  const createProjectMutation = useMutation({
    mutationFn: async () => {
      if (!projectData) throw new Error("Project data is required");
      
      const project = await createProject(projectData as Omit<Project, "id" | "lastUpdated">);
      
      if (tasks.length > 0) {
        await createTasksBatch(tasks.map(t => ({ ...t, projectId: project.id })));
      }
      
      return project;
    },
    onSuccess: (project) => {
      queryClient.invalidateQueries({ queryKey: ["projects"] });
      toast.success("Project created successfully!");
      onClose();
      navigate(`/project/${project.id}`);
    },
    onError: () => {
      toast.error("Failed to create project");
    },
  });
  
  const handleProjectSubmit = (data: Partial<Project>) => {
    setProjectData(data);
    setCurrentStep(2);
  };
  
  const handleTaskSubmit = (data: Partial<Task>) => {
    if (editingTaskIndex !== null) {
      const updatedTasks = [...tasks];
      updatedTasks[editingTaskIndex] = data as Omit<Task, "id" | "projectId" | "lastUpdated">;
      setTasks(updatedTasks);
      setEditingTaskIndex(null);
    } else {
      setTasks([...tasks, data as Omit<Task, "id" | "projectId" | "lastUpdated">]);
    }
    setShowTaskForm(false);
  };
  
  const handleDeleteTask = (index: number) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };
  
  const handleEditTask = (index: number) => {
    setEditingTaskIndex(index);
    setShowTaskForm(true);
  };
  
  const handleFinish = () => {
    createProjectMutation.mutate();
  };
  
  return (
    <div className="space-y-6">
      {/* Step indicator */}
      <div className="flex items-center justify-center gap-8">
        <div className={`flex items-center gap-2 ${currentStep >= 1 ? "text-primary" : "text-muted-foreground"}`}>
          <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${
            currentStep >= 1 ? "border-primary bg-primary text-primary-foreground" : "border-muted-foreground"
          }`}>
            {currentStep > 1 ? <Check className="h-4 w-4" /> : "1"}
          </div>
          <span className="font-medium">Project Details</span>
        </div>
        
        <ChevronRight className="h-4 w-4 text-muted-foreground" />
        
        <div className={`flex items-center gap-2 ${currentStep >= 2 ? "text-primary" : "text-muted-foreground"}`}>
          <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${
            currentStep >= 2 ? "border-primary bg-primary text-primary-foreground" : "border-muted-foreground"
          }`}>
            2
          </div>
          <span className="font-medium">Tasks (Optional)</span>
        </div>
      </div>
      
      {/* Step content */}
      {currentStep === 1 && (
        <ProjectForm
          project={projectData as Project | undefined}
          onSubmit={handleProjectSubmit}
          onCancel={onClose}
        />
      )}
      
      {currentStep === 2 && !showTaskForm && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Initial Tasks</h3>
            <Button
              onClick={() => {
                setEditingTaskIndex(null);
                setShowTaskForm(true);
              }}
              size="sm"
            >
              <Plus className="mr-2 h-4 w-4" />
              Add Task
            </Button>
          </div>
          
          {tasks.length === 0 ? (
            <Card className="p-8 text-center text-muted-foreground">
              <p>No tasks added yet. You can add tasks now or later from the project detail page.</p>
            </Card>
          ) : (
            <div className="space-y-2">
              {tasks.map((task, index) => (
                <Card key={index} className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <span className="font-medium">{task.title}</span>
                        <StatusBadge status={task.status} />
                      </div>
                      <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                        <PersonChip person={task.owner} />
                        <span>{new Date(task.startDate).toLocaleDateString()} - {new Date(task.endDate).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEditTask(index)}
                      >
                        Edit
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeleteTask(index)}
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
          
          <div className="flex justify-between pt-4 border-t">
            <Button
              variant="outline"
              onClick={() => setCurrentStep(1)}
            >
              <ChevronLeft className="mr-2 h-4 w-4" />
              Back
            </Button>
            <div className="flex gap-3">
              <Button variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button
                onClick={handleFinish}
                disabled={createProjectMutation.isPending}
              >
                {createProjectMutation.isPending ? "Creating..." : "Create Project"}
              </Button>
            </div>
          </div>
        </div>
      )}
      
      {currentStep === 2 && showTaskForm && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">
            {editingTaskIndex !== null ? "Edit Task" : "Add Task"}
          </h3>
          <TaskForm
            task={editingTaskIndex !== null ? tasks[editingTaskIndex] as Task : undefined}
            onSubmit={handleTaskSubmit}
            onCancel={() => setShowTaskForm(false)}
          />
        </div>
      )}
    </div>
  );
}