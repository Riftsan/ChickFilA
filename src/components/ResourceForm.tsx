import { useState } from "react";
import { ResourceNeed, Person, AvailabilityStatus } from "@/types";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
} from "@/components/ui/command";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { UserPlus, X, Check } from "lucide-react";
import { samplePeople } from "@/lib/seed-data";
import { cn } from "@/lib/utils";

interface ResourceFormProps {
  resource?: ResourceNeed;
  onSave: (resource: Omit<ResourceNeed, "id">) => void;
  onCancel: () => void;
}

export function ResourceForm({ resource, onSave, onCancel }: ResourceFormProps) {
  const [selectedPerson, setSelectedPerson] = useState<Person | null>(resource?.person || null);
  const [role, setRole] = useState<"Design Team" | "Stakeholder">(resource?.role || "Design Team");
  const [allocation, setAllocation] = useState(resource?.allocation?.toString() || "");
  const [availability, setAvailability] = useState<AvailabilityStatus>(resource?.availability || "green");
  const [personSearchOpen, setPersonSearchOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPerson) return;

    onSave({
      person: selectedPerson,
      role,
      allocation: parseInt(allocation) || 0,
      availability,
    });
  };

  return (
    <Card className="p-6">
      <div className="flex items-center gap-2 mb-4">
        <UserPlus className="h-5 w-5 text-primary" />
        <h3 className="text-lg font-semibold">
          {resource ? "Edit Resource" : "Add Resource"}
        </h3>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Label>Person *</Label>
          <Popover open={personSearchOpen} onOpenChange={setPersonSearchOpen}>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className="w-full justify-start mt-1"
                type="button"
              >
                {selectedPerson ? (
                  <div className="flex items-center gap-2">
                    <Avatar className="h-6 w-6">
                      <AvatarImage src={selectedPerson.avatar} />
                      <AvatarFallback>
                        {selectedPerson.name.split(" ").map(n => n[0]).join("")}
                      </AvatarFallback>
                    </Avatar>
                    <span>{selectedPerson.name}</span>
                  </div>
                ) : (
                  "Select a person..."
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-[300px] p-0">
              <Command>
                <CommandInput placeholder="Search people..." />
                <CommandEmpty>No person found.</CommandEmpty>
                <CommandGroup>
                  {samplePeople.map(person => (
                    <CommandItem
                      key={person.id}
                      onSelect={() => {
                        setSelectedPerson(person);
                        setPersonSearchOpen(false);
                      }}
                    >
                      <div className="flex items-center gap-2 flex-1">
                        <Avatar className="h-6 w-6">
                          <AvatarImage src={person.avatar} />
                          <AvatarFallback>
                            {person.name.split(" ").map(n => n[0]).join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <p className="text-sm">{person.name}</p>
                          <p className="text-xs text-muted-foreground">{person.email}</p>
                        </div>
                        {selectedPerson?.id === person.id && (
                          <Check className="h-4 w-4 text-primary" />
                        )}
                      </div>
                    </CommandItem>
                  ))}
                </CommandGroup>
              </Command>
            </PopoverContent>
          </Popover>
        </div>

        <div>
          <Label htmlFor="role">Role *</Label>
          <Select value={role} onValueChange={(v) => setRole(v as typeof role)}>
            <SelectTrigger className="mt-1">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Design Team">Design Team</SelectItem>
              <SelectItem value="Stakeholder">Stakeholder</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="allocation">Allocation % *</Label>
          <div className="relative mt-1">
            <Input
              id="allocation"
              type="number"
              min="0"
              max="100"
              value={allocation}
              onChange={(e) => setAllocation(e.target.value)}
              placeholder="0"
              className="pr-8"
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">%</span>
          </div>
        </div>

        <div>
          <Label htmlFor="availability">Availability</Label>
          <Select value={availability} onValueChange={(v) => setAvailability(v as AvailabilityStatus)}>
            <SelectTrigger className="mt-1">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="green">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-success" />
                  <span>Available</span>
                </div>
              </SelectItem>
              <SelectItem value="yellow">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-warning" />
                  <span>Limited</span>
                </div>
              </SelectItem>
              <SelectItem value="red">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-destructive" />
                  <span>At Capacity</span>
                </div>
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex justify-end gap-2 pt-4">
          <Button type="button" variant="outline" onClick={onCancel}>
            <X className="mr-2 h-4 w-4" />
            Cancel
          </Button>
          <Button type="submit" disabled={!selectedPerson || !allocation}>
            <Check className="mr-2 h-4 w-4" />
            {resource ? "Update Resource" : "Add Resource"}
          </Button>
        </div>
      </form>
    </Card>
  );
}
