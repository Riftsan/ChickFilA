import { FileX2, FolderOpen, Search } from "lucide-react";

interface EmptyStateProps {
  type: "no-projects" | "no-tasks" | "no-results";
  message?: string;
}

export function EmptyState({ type, message }: EmptyStateProps) {
  const configs = {
    "no-projects": {
      icon: FolderOpen,
      title: "No projects yet",
      description: message || "Get started by creating your first project.",
    },
    "no-tasks": {
      icon: FileX2,
      title: "No tasks yet",
      description: message || "Add tasks to track work items for this project.",
    },
    "no-results": {
      icon: Search,
      title: "No results found",
      description: message || "Try adjusting your search or filter criteria.",
    },
  };
  
  const config = configs[type];
  const Icon = config.icon;
  
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
      <Icon className="h-12 w-12 text-muted-foreground mb-4" />
      <h3 className="text-lg font-semibold mb-2">{config.title}</h3>
      <p className="text-sm text-muted-foreground max-w-md">{config.description}</p>
    </div>
  );
}

export default EmptyState;