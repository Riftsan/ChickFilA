// People Leader Mapping Service
// Maps functional areas to their assigned people leaders for auto-assignment

import { PeopleLeaderMapping, FunctionalArea, Person } from "@/types";
import { samplePeople } from "@/lib/seed-data";

const STORAGE_KEY = "people_leader_mappings";

// Default mappings - can be customized
const defaultMappings: PeopleLeaderMapping[] = [
  { id: "plm-1", functionalArea: "FOH", person: samplePeople[10], isPrimary: true }, // Heather Sanderson
  { id: "plm-2", functionalArea: "FOH", person: samplePeople[8], isPrimary: false }, // Halle Hannaford
  { id: "plm-3", functionalArea: "BOH", person: samplePeople[6], isPrimary: true }, // Justin Fannin
  { id: "plm-4", functionalArea: "BOH", person: samplePeople[9], isPrimary: false }, // Alan McKenzie
  { id: "plm-5", functionalArea: "SDT", person: samplePeople[5], isPrimary: true }, // Ellen Spurlock
  { id: "plm-6", functionalArea: "Generalist", person: samplePeople[0], isPrimary: true }, // Anna Chen
  { id: "plm-7", functionalArea: "Leadership", person: samplePeople[2], isPrimary: true }, // Brian Durant
];

// Get stored mappings or defaults
function getStoredMappings(): PeopleLeaderMapping[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error("Error loading people leader mappings:", error);
  }
  return defaultMappings;
}

// Save mappings to localStorage
function saveMappings(mappings: PeopleLeaderMapping[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(mappings));
  } catch (error) {
    console.error("Error saving people leader mappings:", error);
  }
}

// Get all mappings
export async function getAllMappings(): Promise<PeopleLeaderMapping[]> {
  await new Promise(resolve => setTimeout(resolve, 100)); // Simulate network delay
  return getStoredMappings();
}

// Get leaders for a specific functional area
export async function getLeadersForArea(functionalArea: FunctionalArea): Promise<Person[]> {
  const mappings = getStoredMappings();
  return mappings
    .filter(m => m.functionalArea === functionalArea)
    .sort((a, b) => (b.isPrimary ? 1 : 0) - (a.isPrimary ? 1 : 0))
    .map(m => m.person);
}

// Get primary leader for a functional area
export async function getPrimaryLeaderForArea(functionalArea: FunctionalArea): Promise<Person | null> {
  const mappings = getStoredMappings();
  const primary = mappings.find(m => m.functionalArea === functionalArea && m.isPrimary);
  return primary?.person || null;
}

// Add a new leader mapping
export async function addLeaderMapping(
  functionalArea: FunctionalArea, 
  person: Person, 
  isPrimary: boolean = false
): Promise<PeopleLeaderMapping> {
  const mappings = getStoredMappings();
  
  // If setting as primary, unset other primaries for this area
  if (isPrimary) {
    mappings.forEach(m => {
      if (m.functionalArea === functionalArea) {
        m.isPrimary = false;
      }
    });
  }
  
  const newMapping: PeopleLeaderMapping = {
    id: `plm-${Date.now()}`,
    functionalArea,
    person,
    isPrimary
  };
  
  mappings.push(newMapping);
  saveMappings(mappings);
  return newMapping;
}

// Remove a leader mapping
export async function removeLeaderMapping(mappingId: string): Promise<boolean> {
  const mappings = getStoredMappings();
  const index = mappings.findIndex(m => m.id === mappingId);
  if (index === -1) return false;
  
  mappings.splice(index, 1);
  saveMappings(mappings);
  return true;
}

// Update a mapping (e.g., change primary status)
export async function updateLeaderMapping(
  mappingId: string, 
  updates: Partial<Pick<PeopleLeaderMapping, "isPrimary">>
): Promise<PeopleLeaderMapping | null> {
  const mappings = getStoredMappings();
  const mapping = mappings.find(m => m.id === mappingId);
  if (!mapping) return null;
  
  // If setting as primary, unset other primaries for this area
  if (updates.isPrimary) {
    mappings.forEach(m => {
      if (m.functionalArea === mapping.functionalArea && m.id !== mappingId) {
        m.isPrimary = false;
      }
    });
  }
  
  Object.assign(mapping, updates);
  saveMappings(mappings);
  return mapping;
}

// Get suggested staff lead based on functional area
export async function getSuggestedStaffLead(functionalArea: FunctionalArea): Promise<Person | null> {
  return getPrimaryLeaderForArea(functionalArea);
}

// Reset to default mappings
export async function resetToDefaults(): Promise<void> {
  saveMappings(defaultMappings);
}
