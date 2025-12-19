import { format } from "date-fns";
import { CollaborationNote } from "@/types";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { MessageSquare } from "lucide-react";

interface CollaborationNotesProps {
  notes: CollaborationNote[];
}

export function CollaborationNotes({ notes }: CollaborationNotesProps) {
  const sortedNotes = [...notes].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  return (
    <Card className="p-6">
      <div className="flex items-center gap-2 mb-4">
        <MessageSquare className="h-5 w-5 text-primary" />
        <h3 className="text-lg font-semibold">Collaboration Notes</h3>
      </div>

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
        
        {notes.length === 0 && (
          <p className="text-sm text-muted-foreground text-center py-4">
            No collaboration notes yet
          </p>
        )}
      </div>
    </Card>
  );
}