// Core data types for the Portfolio Management Tool

export interface Person {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

// Traffic light status (Red/Yellow/Green) plus lifecycle statuses
export type TrafficLightStatus = "Not Assigned" | "Green" | "Yellow" | "Red" | "Archived" | "Rejected";

// Innovation Phase
export type InnoPhase = "Anticipate" | "Understand" | "Imagine" | "Prototype" | "Validate" | "Launch";

// Project ownership type
export type ProjectOwnership = "Brand Led" | "Design Led" | "Design Led | Develop" | "Stakeholder Led";

// Project grouping
export type ProjectGroup = "Strategies" | "Standards";

// Category
export type ProjectCategory = "SOS" | "Core" | "Liaisons";

// Restaurant Areas by Functional Area
export type FOHArea = "Inside Service" | "Ordering Zone" | "Pick Up Zone" | "Dining Area" | "Play Area" | "Sales Channel";
export type BOHArea = "Walk-In" | "Assembly" | "Chicken Prep" | "Breakfast" | "Produce Area" | "Warewashing" | "Auxiliary-Service" | "Office & Admin" | "Beverage Zone" | "Dessert + Treat";
export type SDTArea = "Drive-Thru Lane" | "Exterior Signage" | "Parking" | "Site Layout";
export type RestaurantArea = FOHArea | BOHArea | SDTArea | "Other";

export type MilestoneStatus = "Not Started" | "In Progress" | "Completed" | "At Risk";
export type AvailabilityStatus = "green" | "yellow" | "red";

// Core types
export type FunctionalArea = "FOH" | "BOH" | "SDT" | "Generalist" | "Leadership";
export type CommitmentLevel = "To Be Considered" | "High" | "On Deck" | "Backlog";
export type BusinessOutcome = "POV" | "Strategy" | "Standard" | "Detail" | "Pre-Defined Solution" | "Consultation";
export type LevelOfEffort = "High" | "Low";
export type LevelOfRisk = "High" | "Medium" | "Low";
export type AssessmentStatus = "Pass" | "Fail" | "Pending";
export type Sponsor = "Design Leadership" | "Develop Leadership";
export type AssessmentValidation = "Yes" | "No";
export type RequestedBy = "Design Consultant" | "Project Leader" | "Design Development Leadership" | "Design Operations" | "External Partner" | "Other";

// People Leader Mapping - maps functional areas to their leaders
export interface PeopleLeaderMapping {
  id: string;
  functionalArea: FunctionalArea;
  person: Person;
  isPrimary: boolean;
}

// Invoice tracking for budget
export interface InvoiceEntry {
  id: string;
  invoiceNumber: string;
  amount: number;
  description?: string;
  project?: string; // what the invoice was for
  date: Date;
  addedBy: Person;
}

// UC8-UC9: Milestones
export interface Milestone {
  id: string;
  title: string;
  targetDate: Date;
  status: MilestoneStatus;
  description?: string;
}

// UC2, UC10-UC11: Budget Tracking
export interface Budget {
  budgeted: number;
  committed: number;
  actual: number;
  invoices?: InvoiceEntry[];
}

// Stakeholder with level of effort
export interface StakeholderEntry {
  person: Person;
  levelOfEffort: "High" | "Med" | "Low";
}

// Outcome section (Customer/Operator/CFA)
export interface OutcomeSection {
  expectedOutcome: string;
  howWeKnow: string;
}

// UC12-UC13: Resource Needs
export interface ResourceNeed {
  id: string;
  person: Person;
  role: "Design Team" | "Stakeholder";
  allocation: number; // percentage
  availability: AvailabilityStatus;
}

// UC14-UC15: Project Materials
export interface ProjectMaterial {
  id: string;
  name: string;
  type: "Charter" | "Image" | "Document" | "Other";
  url: string;
  uploadedBy: Person;
  uploadedAt: Date;
}

// UC7: Accomplishments
export interface Accomplishment {
  id: string;
  description: string;
  date: Date;
  addedBy: Person;
}

// UC16: Collaboration Notes
export interface CollaborationNote {
  id: string;
  content: string;
  author: Person;
  createdAt: Date;
}

// Change/Audit Entry for tracking modifications
export interface ChangeEntry {
  id: string;
  changeType: "status_change" | "field_update" | "rejection" | "archive";
  previousValue?: string;
  newValue?: string;
  reason?: string;
  changedBy: Person;
  changedAt: Date;
  fieldName?: string;
}

export interface Project {
  id: string;
  title: string;
  // Project ownership/type
  projectOwnership?: ProjectOwnership;
  projectGroup?: ProjectGroup;
  // Innovation phase
  innoPhase?: InnoPhase;
  // Traffic light status (Red/Yellow/Green)
  status: TrafficLightStatus;
  // Request attention flag - for leadership to request updates
  requiresAttention?: boolean;
  // Core fields
  functionalArea?: FunctionalArea;
  restaurantArea?: RestaurantArea;
  category?: ProjectCategory;
  staffLead?: Person;
  designConsultant?: Person;
  // Supporting team members (can have multiple from different areas)
  supportingTeamMembers?: Person[];
  commitmentLevel?: CommitmentLevel;
  businessOutcome?: BusinessOutcome;
  requestedBy?: RequestedBy;
  // Person who made the request (if applicable)
  requesterPerson?: Person;
  problemToSolve?: string;
  additionalInfo?: string;
  // Dates
  requestDate?: Date; // When the request came in
  projectedStartDate?: Date;
  projectedEndDate?: Date;
  startDate?: Date; // Actual start
  endDate?: Date; // Actual end
  sprintStart?: string; // e.g., "Q3-2025"
  lastUpdated: Date;
  // Budget
  requiresBudget?: boolean;
  budget?: Budget;
  // Accomplishments
  accomplishments?: Accomplishment[];
  // Milestones
  milestones?: Milestone[];
  // Resource Needs
  resourceNeeds?: ResourceNeed[];
  // Materials
  materials?: ProjectMaterial[];
  // Collaboration
  collaborationNotes?: CollaborationNote[];
  levelOfEffort?: LevelOfEffort;
  levelOfRisk?: LevelOfRisk;
  assessmentStatus?: AssessmentStatus;
  // Sponsor (Design Leadership vs Develop Leadership)
  sponsor?: Sponsor;
  // Assessment & Validation Needed (Yes/No)
  assessmentValidation?: AssessmentValidation;
  
  // Charter fields (from PowerPoint template)
  projectTeamLeader?: Person;
  charterApprover?: string;
  strategicFit?: string;
  designStakeholders?: StakeholderEntry[];
  enterpriseStakeholders?: StakeholderEntry[];
  // Outcome sections
  customerOutcome?: OutcomeSection;
  operatorOutcome?: OutcomeSection;
  cfaOutcome?: OutcomeSection;
  
  // Change history/audit trail
  changeHistory?: ChangeEntry[];
}

export interface User {
  email: string;
  role: "Editor" | "Reader";
}
