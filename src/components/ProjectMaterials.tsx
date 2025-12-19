import { format } from "date-fns";
import { ProjectMaterial } from "@/types";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FileText, Image, FileIcon, ExternalLink, FolderOpen } from "lucide-react";

interface ProjectMaterialsProps {
  materials: ProjectMaterial[];
}

const typeIcons = {
  Charter: FileText,
  Image: Image,
  Document: FileText,
  Other: FileIcon
};

const typeColors = {
  Charter: "bg-blue-500/10 text-blue-600",
  Image: "bg-purple-500/10 text-purple-600",
  Document: "bg-orange-500/10 text-orange-600",
  Other: "bg-gray-500/10 text-gray-600"
};

export function ProjectMaterials({ materials }: ProjectMaterialsProps) {
  return (
    <Card className="p-6">
      <div className="flex items-center gap-2 mb-4">
        <FolderOpen className="h-5 w-5 text-primary" />
        <h3 className="text-lg font-semibold">Project Materials</h3>
        <Badge variant="outline" className="ml-auto">{materials.length} files</Badge>
      </div>

      <div className="space-y-2">
        {materials.map((material) => {
          const Icon = typeIcons[material.type];
          
          return (
            <div 
              key={material.id} 
              className="flex items-center gap-3 p-3 rounded-lg border hover:bg-muted/50 transition-colors"
            >
              <div className={`p-2 rounded-lg ${typeColors[material.type]}`}>
                <Icon className="h-4 w-4" />
              </div>
              
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm truncate">{material.name}</p>
                <p className="text-xs text-muted-foreground">
                  {material.uploadedBy.name} • {format(new Date(material.uploadedAt), "MMM d, yyyy")}
                </p>
              </div>
              
              <Button 
                variant="ghost" 
                size="sm"
                className="flex-shrink-0"
                onClick={() => window.open(material.url, '_blank')}
              >
                <ExternalLink className="h-4 w-4" />
              </Button>
            </div>
          );
        })}
        
        {materials.length === 0 && (
          <p className="text-sm text-muted-foreground text-center py-4">
            No materials uploaded yet
          </p>
        )}
      </div>
    </Card>
  );
}