import { useState } from "react";
import { format } from "date-fns";
import { CollaborationNote, Person } from "@/types";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { MessageSquare, Plus, Send } from "lucide-react";

interface CollaborationNotesProps {
  notes: CollaborationNote[];
  editable?: boolean;
  onAdd?: (note: Omit<CollaborationNote, "id">) => void;
}

// Mock current user - in production this would come from auth context
const currentUser: Person = {
  id: "1",
  name: "Anna Chen",
  email: "anna.chen@chick-fil-a.com",
  avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=anna"
};

export function CollaborationNotes({ notes, editable = true, onAdd }: CollaborationNotesProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [newNote, setNewNote] = useState("");

  const sortedNotes = [...notes].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  const handleSubmit = () => {
    if (!newNote.trim() || !onAdd) return;
    
    onAdd({
      content: newNote.trim(),
      author: currentUser,
      createdAt: new Date()
    });
    
    setNewNote("");
    setIsAdding(false);
  };

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <MessageSquare className="h-5 w-5 text-primary" />
          <h3 className="text-lg font-semibold">Collaboration Notes</h3>
        </div>
        
        {editable && !isAdding && (
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => setIsAdding(true)}
          >
            <Plus className="h-4 w-4 mr-1" />
            Add Note
          </Button>
        )}
      </div>

      {/* Add Note Form */}
      {isAdding && (
        <div className="mb-4 p-4 rounded-lg border-2 border-primary/20 bg-primary/5">
          <div className="flex gap-3">
            <Avatar className="h-8 w-8 flex-shrink-0">
              <AvatarImage src={currentUser.avatar} alt={currentUser.name} />
              <AvatarFallback>
                {currentUser.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <p className="text-sm font-medium mb-2">{currentUser.name}</p>
              <Textarea
                placeholder="Add a note..."
                value={newNote}
                onChange={(e) => setNewNote(e.target.value)}
                className="min-h-[80px] mb-2"
                autoFocus
              />
              <div className="flex gap-2 justify-end">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setIsAdding(false);
                    setNewNote("");
                  }}
                >
                  Cancel
                </Button>
                <Button
                  size="sm"
                  onClick={handleSubmit}
                  disabled={!newNote.trim()}
                >
                  <Send className="h-4 w-4 mr-1" />
                  Add Note
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="space-y-4">
        {sortedNotes.map((note) => (
          <div 
            key={note.id} 
            className="flex gap-3 p-3 rounded-lg bg-muted/30"
          >
            <Avatar className="h-8 w-8 flex-shrink-0">
              <AvatarImage src={note.author.avatar} alt={note.author.name} />
              <AvatarFallback>
                {note.author.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <p className="text-sm font-medium">{note.author.name}</p>
                <span className="text-xs text-muted-foreground">
                  {format(new Date(note.createdAt), "MMM d, yyyy 'at' h:mm a")}
                </span>
              </div>
              <p className="text-sm text-muted-foreground">{note.content}</p>
            </div>
          </div>
        ))}
        
        {notes.length === 0 && !isAdding && (
          <p className="text-sm text-muted-foreground text-center py-4">
            No collaboration notes yet
          </p>
        )}
      </div>
    </Card>
  );
}
