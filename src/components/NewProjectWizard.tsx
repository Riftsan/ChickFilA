import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Project } from "@/types";
import { createProject } from "@/services/project-service";
import { ProjectForm } from "@/components/ProjectForm";

interface NewProjectWizardProps {
  onClose: () => void;
}

export function NewProjectWizard({ onClose }: NewProjectWizardProps) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  
  const createProjectMutation = useMutation({
    mutationFn: async (projectData: Partial<Project>) => {
      const project = await createProject(projectData as Omit<Project, "id" | "lastUpdated">);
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
    createProjectMutation.mutate(data);
  };
  
  return (
    <div className="space-y-6">
      <ProjectForm
        onSubmit={handleProjectSubmit}
        onCancel={onClose}
        isLoading={createProjectMutation.isPending}
      />
    </div>
  );
}
