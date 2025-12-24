import { useState } from "react";
import { format } from "date-fns";
import { ProjectMaterial, Person } from "@/types";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FileText, Image, FileIcon, ExternalLink, FolderOpen, Plus, Trash2, Upload, X } from "lucide-react";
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

interface ProjectMaterialsProps {
  materials: ProjectMaterial[];
  editable?: boolean;
  onAdd?: (material: Omit<ProjectMaterial, "id">) => void;
  onDelete?: (id: string) => void;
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

const currentUser: Person = {
  id: "current-user",
  name: "Current User",
  email: "user@example.com"
};

export function ProjectMaterials({ materials, editable = false, onAdd, onDelete }: ProjectMaterialsProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    type: "Document" as ProjectMaterial["type"],
    url: ""
  });

  const handleSubmit = () => {
    if (!formData.name.trim() || !formData.url.trim()) return;
    
    onAdd?.({
      name: formData.name.trim(),
      type: formData.type,
      url: formData.url.trim(),
      uploadedBy: currentUser,
      uploadedAt: new Date()
    });
    
    setFormData({ name: "", type: "Document", url: "" });
    setIsAdding(false);
  };

  const handleDelete = () => {
    if (deleteId) {
      onDelete?.(deleteId);
      setDeleteId(null);
    }
  };

  return (
    <Card className="p-6">
      <div className="flex items-center gap-2 mb-4">
        <FolderOpen className="h-5 w-5 text-primary" />
        <h3 className="text-lg font-semibold">Project Materials</h3>
        <Badge variant="outline" className="ml-auto">{materials.length} files</Badge>
        {editable && !isAdding && (
          <Button size="sm" variant="outline" onClick={() => setIsAdding(true)}>
            <Plus className="h-4 w-4 mr-1" />
            Add
          </Button>
        )}
      </div>

      <div className="space-y-2">
        {/* Add Form */}
        {isAdding && (
          <div className="p-4 rounded-lg border border-dashed border-primary/50 bg-muted/30 space-y-3">
            <div className="flex items-center gap-2">
              <Upload className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium">Add New Material</span>
            </div>
            
            <Input
              placeholder="Material name"
              value={formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
            />
            
            <div className="grid grid-cols-2 gap-2">
              <Select
                value={formData.type}
                onValueChange={(value: ProjectMaterial["type"]) => setFormData(prev => ({ ...prev, type: value }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Charter">Charter</SelectItem>
                  <SelectItem value="Document">Document</SelectItem>
                  <SelectItem value="Image">Image</SelectItem>
                  <SelectItem value="Other">Other</SelectItem>
                </SelectContent>
              </Select>
              
              <Input
                placeholder="URL or file path"
                value={formData.url}
                onChange={(e) => setFormData(prev => ({ ...prev, url: e.target.value }))}
              />
            </div>
            
            <div className="flex gap-2">
              <Button size="sm" onClick={handleSubmit} disabled={!formData.name.trim() || !formData.url.trim()}>
                <Upload className="h-4 w-4 mr-1" />
                Add Material
              </Button>
              <Button size="sm" variant="ghost" onClick={() => {
                setIsAdding(false);
                setFormData({ name: "", type: "Document", url: "" });
              }}>
                <X className="h-4 w-4 mr-1" />
                Cancel
              </Button>
            </div>
          </div>
        )}

        {/* Materials List */}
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
              
              <div className="flex items-center gap-1">
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => window.open(material.url, '_blank')}
                >
                  <ExternalLink className="h-4 w-4" />
                </Button>
                
                {editable && (
                  <Button 
                    variant="ghost" 
                    size="sm"
                    className="text-destructive hover:text-destructive hover:bg-destructive/10"
                    onClick={() => setDeleteId(material.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                )}
              </div>
            </div>
          );
        })}
        
        {materials.length === 0 && !isAdding && (
          <p className="text-sm text-muted-foreground text-center py-4">
            No materials uploaded yet
          </p>
        )}
      </div>

      {/* Delete Confirmation */}
      <AlertDialog open={!!deleteId} onOpenChange={(open) => !open && setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Material</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this material? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Card>
  );
}