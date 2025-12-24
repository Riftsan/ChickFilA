// Core data types for the Portfolio Management Tool

export interface Person {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

export type Priority = "Low" | "Medium" | "High";
export type TaskStatus = "Not Started" | "In Progress" | "Blocked" | "Completed";
export type ProjectStatus = "Not Started" | "In Progress" | "On Hold" | "Completed" | "Cancelled";
export type ProjectType = "Generalist" | "Proactive" | "Responsive";
export type MilestoneStatus = "Not Started" | "In Progress" | "Completed" | "At Risk";
export type AvailabilityStatus = "green" | "yellow" | "red";

// New types from customer requirements
export type FunctionalArea = "FOH" | "BOH" | "SDT" | "Generalist" | "Leadership";
export type CommitmentLevel = "High" | "On Deck" | "Backlog";
export type BusinessOutcome = "POV" | "Strategy" | "Standard" | "Detail" | "Pre-Defined Solution";
export type LevelOfEffort = "High" | "Low";
export type RequestedBy = "Areas" | "Regional" | "SyOps" | "Develop" | "Other";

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

export interface Project {
  id: string;
  title: string;
  projectType: ProjectType;
  owners: Person[];
  division: string;
  priority: Priority;
  status: ProjectStatus;
  barriers: string;
  info: string;
  startDate: Date;
  endDate: Date;
  lastUpdated: Date;
  taskCount?: number;
  completedTaskCount?: number;
  // UC2, UC10-UC11: Budget
  budget?: Budget;
  // UC7: Accomplishments
  accomplishments?: Accomplishment[];
  // UC8-UC9: Milestones
  milestones?: Milestone[];
  // UC12-UC13: Resource Needs
  resourceNeeds?: ResourceNeed[];
  // UC14-UC15: Materials
  materials?: ProjectMaterial[];
  // UC16: Collaboration
  collaborationNotes?: CollaborationNote[];
  // New fields from customer requirements
  functionalArea?: FunctionalArea;
  commitmentLevel?: CommitmentLevel;
  staffLead?: Person;
  designConsultant?: Person;
  requestedBy?: RequestedBy;
  businessOutcome?: BusinessOutcome;
  levelOfEffort?: LevelOfEffort;
}

export interface Task {
  id: string;
  projectId: string;
  title: string;
  description: string;
  status: TaskStatus;
  startDate: Date;
  endDate: Date;
  owner: Person;
  notes: string;
  lastUpdated: Date;
}

export interface User {
  email: string;
  role: "Editor" | "Reader";
}

export interface NotificationDigest {
  assignee: Person;
  tasks: Task[];
  timestamp: Date;
}