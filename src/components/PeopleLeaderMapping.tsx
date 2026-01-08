import { useState, useEffect } from "react";
import { PeopleLeaderMapping, FunctionalArea, Person } from "@/types";
import { 
  getAllMappings, 
  addLeaderMapping, 
  removeLeaderMapping, 
  updateLeaderMapping
} from "@/services/people-leader-service";
import { samplePeople } from "@/lib/seed-data";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { PersonChip } from "@/components/PersonChip";
import { Trash2, Star, StarOff, Plus } from "lucide-react";
import { toast } from "sonner";

const FUNCTIONAL_AREAS: FunctionalArea[] = ["FOH", "BOH", "SDT", "Generalist", "Leadership"];

export function PeopleLeaderMappingManager() {
  const [mappings, setMappings] = useState<PeopleLeaderMapping[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [selectedArea, setSelectedArea] = useState<FunctionalArea | "">("");
  const [selectedPerson, setSelectedPerson] = useState<string>("");

  useEffect(() => {
    loadMappings();
  }, []);

  async function loadMappings() {
    setIsLoading(true);
    const data = await getAllMappings();
    setMappings(data);
    setIsLoading(false);
  }

  async function handleAddMapping() {
    if (!selectedArea || !selectedPerson) {
      toast.error("Please select both a functional area and a person");
      return;
    }

    const person = samplePeople.find(p => p.id === selectedPerson);
    if (!person) return;

    // Check if mapping already exists
    const exists = mappings.some(
      m => m.functionalArea === selectedArea && m.person.id === selectedPerson
    );
    if (exists) {
      toast.error("This person is already assigned to this functional area");
      return;
    }

    await addLeaderMapping(selectedArea, person, false);
    await loadMappings();
    setSelectedArea("");
    setSelectedPerson("");
    setIsAddingNew(false);
    toast.success("Leader mapping added");
  }

  async function handleRemove(mappingId: string) {
    await removeLeaderMapping(mappingId);
    await loadMappings();
    toast.success("Leader mapping removed");
  }

  async function handleTogglePrimary(mappingId: string, currentlyPrimary: boolean) {
    await updateLeaderMapping(mappingId, { isPrimary: !currentlyPrimary });
    await loadMappings();
    toast.success(currentlyPrimary ? "Primary status removed" : "Set as primary leader");
  }


  // Group mappings by functional area
  const groupedMappings = FUNCTIONAL_AREAS.map(area => ({
    area,
    leaders: mappings.filter(m => m.functionalArea === area)
  }));

  if (isLoading) {
    return <div className="p-4">Loading...</div>;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>People Leader Mappings</CardTitle>
        <CardDescription>
          Map functional areas to their leaders for auto-assignment when creating projects
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Add new mapping */}
        {!isAddingNew ? (
          <Button onClick={() => setIsAddingNew(true)} variant="outline">
            <Plus className="h-4 w-4 mr-2" />
            Add Leader Mapping
          </Button>
        ) : (
          <div className="flex gap-3 items-end p-4 bg-muted/50 rounded-lg">
            <div className="flex-1">
              <label className="text-sm font-medium mb-1 block">Functional Area</label>
              <Select value={selectedArea} onValueChange={(v) => setSelectedArea(v as FunctionalArea)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select area..." />
                </SelectTrigger>
                <SelectContent>
                  {FUNCTIONAL_AREAS.map(area => (
                    <SelectItem key={area} value={area}>{area}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex-1">
              <label className="text-sm font-medium mb-1 block">Person</label>
              <Select value={selectedPerson} onValueChange={setSelectedPerson}>
                <SelectTrigger>
                  <SelectValue placeholder="Select person..." />
                </SelectTrigger>
                <SelectContent>
                  {samplePeople.map(person => (
                    <SelectItem key={person.id} value={person.id}>{person.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Button onClick={handleAddMapping}>
              <Plus className="h-4 w-4 mr-2" />
              Add
            </Button>
            <Button variant="ghost" onClick={() => { setIsAddingNew(false); setSelectedArea(""); setSelectedPerson(""); }}>
              Cancel
            </Button>
          </div>
        )}

        {/* Mappings by area */}
        <div className="space-y-4">
          {groupedMappings.map(({ area, leaders }) => (
            <div key={area} className="border rounded-lg p-4">
              <div className="flex items-center gap-2 mb-3">
                <Badge variant="secondary" className="text-sm">{area}</Badge>
                <span className="text-sm text-muted-foreground">
                  {leaders.length} leader{leaders.length !== 1 ? "s" : ""}
                </span>
              </div>
              
              {leaders.length === 0 ? (
                <p className="text-sm text-muted-foreground italic">No leaders assigned</p>
              ) : (
                <div className="space-y-2">
                  {leaders.map(mapping => (
                    <div 
                      key={mapping.id} 
                      className="flex items-center justify-between p-2 bg-muted/30 rounded"
                    >
                      <div className="flex items-center gap-2">
                        <PersonChip person={mapping.person} showName />
                        {mapping.isPrimary && (
                          <Badge variant="default" className="text-xs">Primary</Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleTogglePrimary(mapping.id, mapping.isPrimary)}
                          title={mapping.isPrimary ? "Remove primary status" : "Set as primary"}
                        >
                          {mapping.isPrimary ? (
                            <StarOff className="h-4 w-4 text-amber-500" />
                          ) : (
                            <Star className="h-4 w-4" />
                          )}
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleRemove(mapping.id)}
                          title="Remove mapping"
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
