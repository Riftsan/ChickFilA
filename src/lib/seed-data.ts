// Seed data for development and demonstration

import { Project, Task, Person } from "@/types";

export const samplePeople: Person[] = [
  { id: "1", name: "Marissa Johnson", email: "marissa@example.mil", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=marissa" },
  { id: "2", name: "Nolan Williams", email: "nolan@example.mil", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=nolan" },
  { id: "3", name: "Gilberto Martinez", email: "gilberto@example.mil", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=gilberto" },
  { id: "4", name: "Sarah Chen", email: "sarah@example.mil", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=sarah" },
  { id: "5", name: "James Wilson", email: "james@example.mil", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=james" }
];

export const sampleProjects: Project[] = [
  {
    id: "proj-001",
    title: "Flight Operations System Modernization",
    owners: [samplePeople[0], samplePeople[1]],
    division: "Operations Support Squadron",
    priority: "High",
    status: "In Progress",
    barriers: "- Legacy system integration challenges\n- Limited technical documentation\n- Requires coordination with multiple bases",
    info: "Modernizing the flight operations tracking and scheduling system to improve mission readiness and reduce manual processes. This will integrate with existing radar systems and provide real-time updates to command centers.",
    startDate: new Date("2024-01-15"),
    endDate: new Date("2024-06-30"),
    lastUpdated: new Date("2024-01-20"),
    taskCount: 5,
    completedTaskCount: 2
  },
  {
    id: "proj-002",
    title: "Cybersecurity Infrastructure Upgrade",
    owners: [samplePeople[2], samplePeople[3]],
    division: "Communications Squadron",
    priority: "High",
    status: "In Progress",
    barriers: "- Security clearance requirements for contractors\n- 24/7 operations cannot be interrupted",
    info: "Critical security infrastructure upgrades to meet new DoD cybersecurity requirements. Includes implementation of zero-trust architecture and enhanced monitoring capabilities.",
    startDate: new Date("2024-02-01"),
    endDate: new Date("2024-05-15"),
    lastUpdated: new Date("2024-01-19"),
    taskCount: 3,
    completedTaskCount: 1
  },
  {
    id: "proj-003",
    title: "Training Management Platform",
    owners: [samplePeople[4]],
    division: "Training Squadron",
    priority: "Medium",
    status: "Not Started",
    barriers: "- Integration with existing LMS\n- Data migration from paper records",
    info: "Development of a comprehensive training management platform to track certifications, qualifications, and readiness metrics for all personnel.",
    startDate: new Date("2024-03-01"),
    endDate: new Date("2024-08-31"),
    lastUpdated: new Date("2024-01-18"),
    taskCount: 0,
    completedTaskCount: 0
  }
];

export const sampleTasks: Task[] = [
  // Project 1 tasks
  {
    id: "task-001",
    projectId: "proj-001",
    title: "Requirements gathering and analysis",
    description: "Conduct stakeholder interviews and document system requirements",
    status: "Completed",
    startDate: new Date("2024-01-15"),
    endDate: new Date("2024-01-31"),
    owner: samplePeople[0],
    notes: "Completed interviews with 15 key stakeholders. Requirements document approved by command.",
    lastUpdated: new Date("2024-01-31")
  },
  {
    id: "task-002",
    projectId: "proj-001",
    title: "System architecture design",
    description: "Design the technical architecture for the new system",
    status: "Completed",
    startDate: new Date("2024-02-01"),
    endDate: new Date("2024-02-15"),
    owner: samplePeople[1],
    notes: "Architecture approved. Using microservices approach for scalability.",
    lastUpdated: new Date("2024-02-15")
  },
  {
    id: "task-003",
    projectId: "proj-001",
    title: "Database migration planning",
    description: "Plan the migration strategy for existing operational data",
    status: "In Progress",
    startDate: new Date("2024-02-16"),
    endDate: new Date("2024-03-01"),
    owner: samplePeople[0],
    notes: "Working with data team to map legacy fields to new schema",
    lastUpdated: new Date("2024-02-20")
  },
  {
    id: "task-004",
    projectId: "proj-001",
    title: "API development",
    description: "Develop RESTful APIs for system integration",
    status: "In Progress",
    startDate: new Date("2024-02-20"),
    endDate: new Date("2024-04-15"),
    owner: samplePeople[1],
    notes: "",
    lastUpdated: new Date("2024-02-20")
  },
  {
    id: "task-005",
    projectId: "proj-001",
    title: "Security testing and certification",
    description: "Conduct security assessment and obtain ATO",
    status: "Not Started",
    startDate: new Date("2024-04-16"),
    endDate: new Date("2024-05-31"),
    owner: samplePeople[2],
    notes: "Will require coordination with base security office",
    lastUpdated: new Date("2024-01-20")
  },
  // Project 2 tasks
  {
    id: "task-006",
    projectId: "proj-002",
    title: "Network assessment",
    description: "Assess current network infrastructure and identify vulnerabilities",
    status: "Completed",
    startDate: new Date("2024-02-01"),
    endDate: new Date("2024-02-10"),
    owner: samplePeople[2],
    notes: "Assessment complete. 23 critical vulnerabilities identified.",
    lastUpdated: new Date("2024-02-10")
  },
  {
    id: "task-007",
    projectId: "proj-002",
    title: "Firewall configuration",
    description: "Configure next-gen firewalls with zero-trust policies",
    status: "In Progress",
    startDate: new Date("2024-02-11"),
    endDate: new Date("2024-03-15"),
    owner: samplePeople[3],
    notes: "Working through policy definitions with security team",
    lastUpdated: new Date("2024-02-18")
  },
  {
    id: "task-008",
    projectId: "proj-002",
    title: "SIEM deployment",
    description: "Deploy and configure Security Information and Event Management system",
    status: "Blocked",
    startDate: new Date("2024-03-01"),
    endDate: new Date("2024-04-01"),
    owner: samplePeople[2],
    notes: "Blocked: Waiting for vendor license approval through contracting",
    lastUpdated: new Date("2024-02-19")
  }
];