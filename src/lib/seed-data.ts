// Seed data for Chick-fil-A Portfolio Management Tool

import { Project, Task, Person } from "@/types";

export const samplePeople: Person[] = [
  { id: "1", name: "Anna Chen", email: "anna.chen@chick-fil-a.com", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=anna" },
  { id: "2", name: "Kent Williams", email: "kent.williams@chick-fil-a.com", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=kent" },
  { id: "3", name: "Brian Durant", email: "brian.durant@chick-fil-a.com", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=brian" },
  { id: "4", name: "Sarah Mitchell", email: "sarah.mitchell@chick-fil-a.com", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=sarah" },
  { id: "5", name: "Marcus Thompson", email: "marcus.thompson@chick-fil-a.com", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=marcus" }
];

export const sampleProjects: Project[] = [
  {
    id: "proj-001",
    title: "Portfolio Management Tool - Phase 1 MVP",
    owners: [samplePeople[0], samplePeople[1]],
    division: "Design Operations",
    priority: "High",
    status: "In Progress",
    barriers: "- Data cleanliness & consistency across sources\n- MS Lists mobile app discontinuation impact assessment\n- Integration with Teams, SharePoint, and Power BI\n- Scope creep risk to include teams outside Design Develop",
    info: "Architect, design, and deliver a new Portfolio Management Tool to provide visibility into the portfolio of projects for the Restaurant Areas Design team. Using MS Lists as the primary tool with potential Power Platform integration.",
    startDate: new Date("2024-01-15"),
    endDate: new Date("2024-06-30"),
    lastUpdated: new Date("2024-01-20"),
    taskCount: 8,
    completedTaskCount: 3
  },
  {
    id: "proj-002",
    title: "FOH Design Standards Update",
    owners: [samplePeople[2], samplePeople[3]],
    division: "Regional Design",
    priority: "High",
    status: "In Progress",
    barriers: "- Coordination across multiple regional teams\n- Legacy documentation migration",
    info: "Update front-of-house design standards documentation and ensure consistency across all regional design teams. Includes new lighting specifications and seating configurations.",
    startDate: new Date("2024-02-01"),
    endDate: new Date("2024-05-15"),
    lastUpdated: new Date("2024-01-19"),
    taskCount: 4,
    completedTaskCount: 2
  },
  {
    id: "proj-003",
    title: "BOH Equipment Layout Optimization",
    owners: [samplePeople[4]],
    division: "Design Leadership",
    priority: "Medium",
    status: "Not Started",
    barriers: "- Vendor coordination timelines\n- Equipment specification changes pending",
    info: "Optimize back-of-house equipment layouts to improve operational efficiency. Focus on kitchen flow and drive-thru support areas.",
    startDate: new Date("2024-03-01"),
    endDate: new Date("2024-08-31"),
    lastUpdated: new Date("2024-01-18"),
    taskCount: 0,
    completedTaskCount: 0
  },
  {
    id: "proj-004",
    title: "Power BI Dashboard Development",
    owners: [samplePeople[0], samplePeople[4]],
    division: "Design Operations",
    priority: "High",
    status: "In Progress",
    barriers: "- Data source integration complexity\n- Multiple dashboard requirements (FOH, BOH filtering)",
    info: "Create filterable Power BI dashboards to support portfolio visibility. Dashboards will show project status, resource allocation, and budget tracking across FOH and BOH projects.",
    startDate: new Date("2024-02-15"),
    endDate: new Date("2024-04-30"),
    lastUpdated: new Date("2024-02-01"),
    taskCount: 3,
    completedTaskCount: 1
  }
];

export const sampleTasks: Task[] = [
  // Portfolio Management Tool tasks
  {
    id: "task-001",
    projectId: "proj-001",
    title: "Confirm High-Level Scope for MVP",
    description: "Agree upon functionality for the Minimum Viable Product for Phase 1",
    status: "Completed",
    startDate: new Date("2024-01-15"),
    endDate: new Date("2024-01-25"),
    owner: samplePeople[0],
    notes: "Scope confirmed: UC1-UC16 in scope. AI-generated reports and RD Planner integration out of scope for Phase 1.",
    lastUpdated: new Date("2024-01-25")
  },
  {
    id: "task-002",
    projectId: "proj-001",
    title: "Close Requirements Gaps",
    description: "Identify and define any gaps in requirements before design and construction",
    status: "Completed",
    startDate: new Date("2024-01-26"),
    endDate: new Date("2024-02-05"),
    owner: samplePeople[0],
    notes: "Requirements sessions completed with SMEs. Access restrictions for Design Consultants documented.",
    lastUpdated: new Date("2024-02-05")
  },
  {
    id: "task-003",
    projectId: "proj-001",
    title: "Review Information Architecture",
    description: "Review current information architecture and assess data cleanliness for tool support",
    status: "Completed",
    startDate: new Date("2024-02-06"),
    endDate: new Date("2024-02-15"),
    owner: samplePeople[1],
    notes: "Data consistency issues identified in name storage across sources. Remediation plan created.",
    lastUpdated: new Date("2024-02-15")
  },
  {
    id: "task-004",
    projectId: "proj-001",
    title: "Design Portfolio View Screens",
    description: "Design screens for viewing active and potential projects (Generalist, Proactive, Responsive)",
    status: "In Progress",
    startDate: new Date("2024-02-16"),
    endDate: new Date("2024-03-01"),
    owner: samplePeople[0],
    notes: "Wireframes in progress. Leadership review scheduled for next week.",
    lastUpdated: new Date("2024-02-20")
  },
  {
    id: "task-005",
    projectId: "proj-001",
    title: "Implement Resource Allocation View",
    description: "Build functionality to view resource allocation with red/yellow/green availability indicators",
    status: "In Progress",
    startDate: new Date("2024-02-20"),
    endDate: new Date("2024-03-15"),
    owner: samplePeople[1],
    notes: "Working on MS Lists configuration for resource tracking",
    lastUpdated: new Date("2024-02-20")
  },
  {
    id: "task-006",
    projectId: "proj-001",
    title: "Budget Tracking Implementation",
    description: "Implement views for budgeted, committed, and actual budget at project level",
    status: "Not Started",
    startDate: new Date("2024-03-01"),
    endDate: new Date("2024-03-20"),
    owner: samplePeople[0],
    notes: "Will not connect to CFA Financials in Phase 1. Manual data entry approach.",
    lastUpdated: new Date("2024-01-20")
  },
  {
    id: "task-007",
    projectId: "proj-001",
    title: "Project Materials Repository Setup",
    description: "Set up functionality to view and submit project materials (charters, images)",
    status: "Not Started",
    startDate: new Date("2024-03-15"),
    endDate: new Date("2024-04-05"),
    owner: samplePeople[1],
    notes: "Will link to SharePoint locations for material storage",
    lastUpdated: new Date("2024-01-20")
  },
  {
    id: "task-008",
    projectId: "proj-001",
    title: "Usability Testing with Stakeholders",
    description: "Prototype testing and usability validation with CFA stakeholders",
    status: "Not Started",
    startDate: new Date("2024-04-06"),
    endDate: new Date("2024-04-30"),
    owner: samplePeople[0],
    notes: "Will test with Design Leadership, Design Operations, and Project Leaders",
    lastUpdated: new Date("2024-01-20")
  },
  // FOH Design Standards tasks
  {
    id: "task-009",
    projectId: "proj-002",
    title: "Lighting Specification Documentation",
    description: "Document updated lighting specifications for front-of-house areas",
    status: "Completed",
    startDate: new Date("2024-02-01"),
    endDate: new Date("2024-02-15"),
    owner: samplePeople[2],
    notes: "New LED specifications approved. Energy savings estimated at 15%.",
    lastUpdated: new Date("2024-02-15")
  },
  {
    id: "task-010",
    projectId: "proj-002",
    title: "Seating Configuration Standards",
    description: "Define standard seating configurations and spacing requirements",
    status: "Completed",
    startDate: new Date("2024-02-10"),
    endDate: new Date("2024-02-25"),
    owner: samplePeople[3],
    notes: "ADA compliance verified. New booth configurations documented.",
    lastUpdated: new Date("2024-02-25")
  },
  {
    id: "task-011",
    projectId: "proj-002",
    title: "Regional Team Training Materials",
    description: "Create training materials for regional design teams on new standards",
    status: "In Progress",
    startDate: new Date("2024-02-26"),
    endDate: new Date("2024-03-20"),
    owner: samplePeople[2],
    notes: "Video content in production. Written guides under review.",
    lastUpdated: new Date("2024-03-01")
  },
  {
    id: "task-012",
    projectId: "proj-002",
    title: "Legacy Documentation Migration",
    description: "Migrate legacy design documentation to new SharePoint structure",
    status: "Blocked",
    startDate: new Date("2024-03-01"),
    endDate: new Date("2024-04-15"),
    owner: samplePeople[3],
    notes: "Blocked: Waiting for SharePoint site structure approval from IT",
    lastUpdated: new Date("2024-03-01")
  },
  // Power BI Dashboard tasks
  {
    id: "task-013",
    projectId: "proj-004",
    title: "Data Source Integration",
    description: "Connect Power BI to MS Lists and other portfolio data sources",
    status: "Completed",
    startDate: new Date("2024-02-15"),
    endDate: new Date("2024-02-28"),
    owner: samplePeople[0],
    notes: "Connection established. Data refresh schedule configured.",
    lastUpdated: new Date("2024-02-28")
  },
  {
    id: "task-014",
    projectId: "proj-004",
    title: "FOH/BOH Filter Dashboard Design",
    description: "Design filterable dashboards for FOH and BOH project views",
    status: "In Progress",
    startDate: new Date("2024-03-01"),
    endDate: new Date("2024-03-25"),
    owner: samplePeople[4],
    notes: "FOH dashboard draft complete. Starting BOH dashboard design.",
    lastUpdated: new Date("2024-03-05")
  },
  {
    id: "task-015",
    projectId: "proj-004",
    title: "Resource Allocation Visualization",
    description: "Build resource allocation charts with availability indicators",
    status: "Not Started",
    startDate: new Date("2024-03-20"),
    endDate: new Date("2024-04-15"),
    owner: samplePeople[0],
    notes: "Dependent on resource data structure finalization",
    lastUpdated: new Date("2024-02-15")
  }
];