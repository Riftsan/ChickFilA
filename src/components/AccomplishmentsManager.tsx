import { useState } from "react";
import { format } from "date-fns";
import { Accomplishment, Person } from "@/types";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Trophy, Plus, Edit2, Trash2, X, Check } from "lucide-react";
import { getCurrentUser } from "@/lib/auth";

interface AccomplishmentsManagerProps {
  accomplishments: Accomplishment[];
  editable?: boolean;
  onAdd?: (accomplishment: Omit<Accomplishment, "id">) => void;
  onEdit?: (id: string, updates: Partial<Accomplishment>) => void;
  onDelete?: (id: string) => void;
}

export function AccomplishmentsManager({ 
  accomplishments, 
  editable = false,
  onAdd,
  onEdit,
  onDelete 
}: AccomplishmentsManagerProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [newDescription, setNewDescription] = useState("");
  const [editDescription, setEditDescription] = useState("");
  
  const currentUser = getCurrentUser();
  const currentPerson: Person = {
    id: currentUser.email,
    name: currentUser.email.split("@")[0].replace(".", " ").replace(/\b\w/g, l => l.toUpperCase()),
    email: currentUser.email
  };

  const sortedAccomplishments = [...accomplishments].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  const handleAdd = () => {
    if (newDescription.trim() && onAdd) {
      onAdd({
        description: newDescription.trim(),
        date: new Date(),
        addedBy: currentPerson
      });
      setNewDescription("");
      setIsAdding(false);
    }
  };

  const handleEdit = (id: string) => {
    if (editDescription.trim() && onEdit) {
      onEdit(id, { description: editDescription.trim() });
      setEditingId(null);
      setEditDescription("");
    }
  };

  const startEdit = (accomplishment: Accomplishment) => {
    setEditingId(accomplishment.id);
    setEditDescription(accomplishment.description);
  };

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Trophy className="h-5 w-5 text-primary" />
          <h3 className="text-lg font-semibold">Recent Accomplishments</h3>
        </div>
        {editable && !isAdding && (
          <Button size="sm" variant="outline" onClick={() => setIsAdding(true)}>
            <Plus className="h-4 w-4 mr-1" />
            Add
          </Button>
        )}
      </div>

      {isAdding && (
        <div className="mb-4 p-3 border rounded-lg bg-muted/30">
          <Textarea
            placeholder="Describe the accomplishment..."
            value={newDescription}
            onChange={(e) => setNewDescription(e.target.value)}
            className="mb-2"
            rows={2}
          />
          <div className="flex gap-2 justify-end">
            <Button 
              size="sm" 
              variant="ghost" 
              onClick={() => {
                setIsAdding(false);
                setNewDescription("");
              }}
            >
              <X className="h-4 w-4 mr-1" />
              Cancel
            </Button>
            <Button 
              size="sm" 
              onClick={handleAdd}
              disabled={!newDescription.trim()}
            >
              <Check className="h-4 w-4 mr-1" />
              Save
            </Button>
          </div>
        </div>
      )}

      <div className="space-y-4">
        {sortedAccomplishments.map((accomplishment) => (
          <div 
            key={accomplishment.id} 
            className="flex gap-3 p-3 rounded-lg bg-success/5 border border-success/20"
          >
            <Avatar className="h-8 w-8 flex-shrink-0">
              <AvatarImage src={accomplishment.addedBy.avatar} alt={accomplishment.addedBy.name} />
              <AvatarFallback>
                {accomplishment.addedBy.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            
            <div className="flex-1 min-w-0">
              {editingId === accomplishment.id ? (
                <div>
                  <Textarea
                    value={editDescription}
                    onChange={(e) => setEditDescription(e.target.value)}
                    className="mb-2"
                    rows={2}
                  />
                  <div className="flex gap-2 justify-end">
                    <Button 
                      size="sm" 
                      variant="ghost" 
                      onClick={() => {
                        setEditingId(null);
                        setEditDescription("");
                      }}
                    >
                      Cancel
                    </Button>
                    <Button 
                      size="sm" 
                      onClick={() => handleEdit(accomplishment.id)}
                      disabled={!editDescription.trim()}
                    >
                      Save
                    </Button>
                  </div>
                </div>
              ) : (
                <>
                  <p className="text-sm">{accomplishment.description}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {accomplishment.addedBy.name} • {format(new Date(accomplishment.date), "MMM d, yyyy")}
                  </p>
                </>
              )}
            </div>
            
            {editable && editingId !== accomplishment.id && (
              <div className="flex gap-1 flex-shrink-0">
                <Button 
                  size="icon" 
                  variant="ghost" 
                  className="h-7 w-7"
                  onClick={() => startEdit(accomplishment)}
                >
                  <Edit2 className="h-3.5 w-3.5" />
                </Button>
                <Button 
                  size="icon" 
                  variant="ghost" 
                  className="h-7 w-7 text-destructive hover:text-destructive"
                  onClick={() => onDelete?.(accomplishment.id)}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            )}
          </div>
        ))}
        
        {accomplishments.length === 0 && !isAdding && (
          <p className="text-sm text-muted-foreground text-center py-4">
            No accomplishments recorded yet
          </p>
        )}
      </div>
    </Card>
  );
}
