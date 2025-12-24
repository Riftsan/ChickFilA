// Seed data for Chick-fil-A Portfolio Management Tool

import { Project, Person, Milestone, Budget, ResourceNeed, Accomplishment, ProjectMaterial, CollaborationNote, FunctionalArea, CommitmentLevel, BusinessOutcome, LevelOfEffort, RequestedBy } from "@/types";

export const samplePeople: Person[] = [
  { id: "1", name: "Anna Chen", email: "anna.chen@chick-fil-a.com", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=anna" },
  { id: "2", name: "Kent Williams", email: "kent.williams@chick-fil-a.com", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=kent" },
  { id: "3", name: "Brian Durant", email: "brian.durant@chick-fil-a.com", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=brian" },
  { id: "4", name: "Sarah Mitchell", email: "sarah.mitchell@chick-fil-a.com", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=sarah" },
  { id: "5", name: "Marcus Thompson", email: "marcus.thompson@chick-fil-a.com", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=marcus" },
  { id: "6", name: "Ellen Spurlock", email: "ellen.spurlock@chick-fil-a.com", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=ellen" },
  { id: "7", name: "Justin Fannin", email: "justin.fannin@chick-fil-a.com", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=justin" },
  { id: "8", name: "Rachel Wilson", email: "rachel.wilson@cushwake.com", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=rachel" }
];

// Sample milestones for Portfolio Management Tool
const portfolioMilestones: Milestone[] = [
  { id: "ms-001", title: "Requirements & Scope Finalized", targetDate: new Date("2024-01-31"), status: "Completed", description: "Complete scope confirmation and requirements gathering" },
  { id: "ms-002", title: "Information Architecture Approved", targetDate: new Date("2024-02-15"), status: "Completed", description: "Review and approve data architecture changes" },
  { id: "ms-003", title: "Design Wireframes Complete", targetDate: new Date("2024-03-01"), status: "In Progress", description: "Complete all screen designs and wireframes" },
  { id: "ms-004", title: "MVP Implementation Complete", targetDate: new Date("2024-04-30"), status: "Not Started", description: "Core functionality implemented in MS Lists" },
  { id: "ms-005", title: "Usability Testing Complete", targetDate: new Date("2024-05-31"), status: "Not Started", description: "Testing with stakeholders completed" },
  { id: "ms-006", title: "Phase 1 Go-Live", targetDate: new Date("2024-06-30"), status: "Not Started", description: "Production release to Design Develop team" }
];

// Sample budget for Portfolio Management Tool
const portfolioBudget: Budget = {
  budgeted: 150000,
  committed: 85000,
  actual: 42500
};

// Sample resource needs
const portfolioResourceNeeds: ResourceNeed[] = [
  { id: "rn-001", person: samplePeople[0], role: "Design Team", allocation: 80, availability: "yellow" },
  { id: "rn-002", person: samplePeople[1], role: "Design Team", allocation: 60, availability: "green" },
  { id: "rn-003", person: samplePeople[2], role: "Stakeholder", allocation: 20, availability: "green" },
  { id: "rn-004", person: samplePeople[3], role: "Stakeholder", allocation: 15, availability: "red" }
];

// Sample accomplishments
const portfolioAccomplishments: Accomplishment[] = [
  { id: "acc-001", description: "Completed stakeholder requirements sessions with 15 key users", date: new Date("2024-01-25"), addedBy: samplePeople[0] },
  { id: "acc-002", description: "Finalized MVP scope excluding AI-generated reports and RD Planner integration", date: new Date("2024-01-28"), addedBy: samplePeople[0] },
  { id: "acc-003", description: "Data cleanliness audit completed - remediation plan approved", date: new Date("2024-02-10"), addedBy: samplePeople[1] },
  { id: "acc-004", description: "MS Lists selected as primary tool with Power Apps for enhanced UX", date: new Date("2024-02-12"), addedBy: samplePeople[0] }
];

// Sample materials
const portfolioMaterials: ProjectMaterial[] = [
  { id: "mat-001", name: "Project Charter", type: "Charter", url: "https://sharepoint.chick-fil-a.com/design/charter-portfolio-mgmt.pdf", uploadedBy: samplePeople[0], uploadedAt: new Date("2024-01-15") },
  { id: "mat-002", name: "Vision Statement", type: "Document", url: "https://sharepoint.chick-fil-a.com/design/vision-statement.docx", uploadedBy: samplePeople[0], uploadedAt: new Date("2024-01-16") },
  { id: "mat-003", name: "Wireframe - Portfolio View", type: "Image", url: "https://sharepoint.chick-fil-a.com/design/wireframes/portfolio-view.png", uploadedBy: samplePeople[1], uploadedAt: new Date("2024-02-20") }
];

// Sample collaboration notes
const portfolioNotes: CollaborationNote[] = [
  { id: "note-001", content: "Confirmed with IT that MS Lists mobile app discontinuation will not impact our users - browser access is sufficient.", author: samplePeople[0], createdAt: new Date("2024-02-05") },
  { id: "note-002", content: "Design Consultants will need restricted access - working with security team on implementation.", author: samplePeople[1], createdAt: new Date("2024-02-08") },
  { id: "note-003", content: "Power BI dashboard will need multiple views for FOH/BOH filtering per UC4 requirements.", author: samplePeople[0], createdAt: new Date("2024-02-15") }
];

export const sampleProjects: Project[] = [
  {
    id: "proj-001",
    title: "Portfolio Management Tool - Phase 1 MVP",
    projectType: "Proactive",
    owners: [samplePeople[0], samplePeople[1]],
    division: "Design Operations",
    priority: "High",
    status: "In Progress",
    barriers: "- Data cleanliness & consistency across sources\n- MS Lists mobile app discontinuation impact assessment\n- Integration with Teams, SharePoint, and Power BI\n- Scope creep risk to include teams outside Design Develop",
    info: "Architect, design, and deliver a new Portfolio Management Tool to provide visibility into the portfolio of projects for the Restaurant Areas Design team. Using MS Lists as the primary tool with potential Power Platform integration.",
    startDate: new Date("2024-01-15"),
    endDate: new Date("2024-06-30"),
    lastUpdated: new Date("2024-01-20"),
    budget: portfolioBudget,
    milestones: portfolioMilestones,
    resourceNeeds: portfolioResourceNeeds,
    accomplishments: portfolioAccomplishments,
    materials: portfolioMaterials,
    collaborationNotes: portfolioNotes,
    // New fields
    functionalArea: "Leadership",
    commitmentLevel: "High",
    staffLead: samplePeople[0],
    designConsultant: samplePeople[7],
    requestedBy: "Develop",
    businessOutcome: "Strategy",
    levelOfEffort: "High"
  },
  {
    id: "proj-002",
    title: "FOH Design Standards Update",
    projectType: "Generalist",
    owners: [samplePeople[2], samplePeople[3]],
    division: "Regional Design",
    priority: "High",
    status: "In Progress",
    barriers: "- Coordination across multiple regional teams\n- Legacy documentation migration",
    info: "Update front-of-house design standards documentation and ensure consistency across all regional design teams. Includes new lighting specifications and seating configurations.",
    startDate: new Date("2024-02-01"),
    endDate: new Date("2024-05-15"),
    lastUpdated: new Date("2024-01-19"),
    budget: { budgeted: 75000, committed: 45000, actual: 28000 },
    milestones: [
      { id: "ms-f01", title: "Lighting Standards Finalized", targetDate: new Date("2024-02-15"), status: "Completed" },
      { id: "ms-f02", title: "Seating Standards Finalized", targetDate: new Date("2024-02-28"), status: "Completed" },
      { id: "ms-f03", title: "Regional Training Complete", targetDate: new Date("2024-04-15"), status: "In Progress" },
      { id: "ms-f04", title: "Full Rollout", targetDate: new Date("2024-05-15"), status: "Not Started" }
    ],
    resourceNeeds: [
      { id: "rn-f01", person: samplePeople[2], role: "Design Team", allocation: 70, availability: "green" },
      { id: "rn-f02", person: samplePeople[3], role: "Design Team", allocation: 50, availability: "yellow" }
    ],
    accomplishments: [
      { id: "acc-f01", description: "New LED lighting specifications approved - 15% energy savings projected", date: new Date("2024-02-15"), addedBy: samplePeople[2] }
    ],
    // New fields
    functionalArea: "FOH",
    commitmentLevel: "High",
    staffLead: samplePeople[2],
    requestedBy: "Areas",
    businessOutcome: "Standard",
    levelOfEffort: "High"
  },
  {
    id: "proj-003",
    title: "BOH Equipment Layout Optimization",
    projectType: "Generalist",
    owners: [samplePeople[4]],
    division: "Design Leadership",
    priority: "Medium",
    status: "Not Started",
    barriers: "- Vendor coordination timelines\n- Equipment specification changes pending",
    info: "Optimize back-of-house equipment layouts to improve operational efficiency. Focus on kitchen flow and drive-thru support areas.",
    startDate: new Date("2024-03-01"),
    endDate: new Date("2024-08-31"),
    lastUpdated: new Date("2024-01-18"),
    budget: { budgeted: 120000, committed: 0, actual: 0 },
    milestones: [
      { id: "ms-b01", title: "Equipment Audit Complete", targetDate: new Date("2024-03-31"), status: "Not Started" },
      { id: "ms-b02", title: "Layout Designs Approved", targetDate: new Date("2024-05-31"), status: "Not Started" },
      { id: "ms-b03", title: "Pilot Installation", targetDate: new Date("2024-07-31"), status: "Not Started" },
      { id: "ms-b04", title: "Full Rollout Plan", targetDate: new Date("2024-08-31"), status: "Not Started" }
    ],
    // New fields
    functionalArea: "BOH",
    commitmentLevel: "On Deck",
    staffLead: samplePeople[4],
    requestedBy: "Regional",
    businessOutcome: "Standard",
    levelOfEffort: "High"
  },
  {
    id: "proj-004",
    title: "Power BI Dashboard Development",
    projectType: "Proactive",
    owners: [samplePeople[0], samplePeople[4]],
    division: "Design Operations",
    priority: "High",
    status: "In Progress",
    barriers: "- Data source integration complexity\n- Multiple dashboard requirements (FOH, BOH filtering)",
    info: "Create filterable Power BI dashboards to support portfolio visibility. Dashboards will show project status, resource allocation, and budget tracking across FOH and BOH projects.",
    startDate: new Date("2024-02-15"),
    endDate: new Date("2024-04-30"),
    lastUpdated: new Date("2024-02-01"),
    budget: { budgeted: 35000, committed: 20000, actual: 12000 },
    milestones: [
      { id: "ms-d01", title: "Data Sources Connected", targetDate: new Date("2024-02-28"), status: "Completed" },
      { id: "ms-d02", title: "FOH Dashboard Complete", targetDate: new Date("2024-03-31"), status: "In Progress" },
      { id: "ms-d03", title: "BOH Dashboard Complete", targetDate: new Date("2024-04-15"), status: "Not Started" },
      { id: "ms-d04", title: "Dashboard Go-Live", targetDate: new Date("2024-04-30"), status: "Not Started" }
    ],
    accomplishments: [
      { id: "acc-d01", description: "Successfully connected Power BI to MS Lists data source", date: new Date("2024-02-28"), addedBy: samplePeople[0] }
    ],
    // New fields
    functionalArea: "Leadership",
    commitmentLevel: "High",
    staffLead: samplePeople[0],
    requestedBy: "Develop",
    businessOutcome: "Strategy",
    levelOfEffort: "Low"
  },
  {
    id: "proj-005",
    title: "Site & Drive-Thru Lane Optimization",
    projectType: "Proactive",
    owners: [samplePeople[5]],
    division: "Site & Drive-Thru",
    priority: "High",
    status: "In Progress",
    barriers: "- Local zoning variations\n- Weather considerations for different regions",
    info: "Optimize drive-thru lane configurations for improved throughput. Focus on dual-lane designs and order accuracy stations.",
    startDate: new Date("2024-02-01"),
    endDate: new Date("2024-07-31"),
    lastUpdated: new Date("2024-02-10"),
    budget: { budgeted: 200000, committed: 95000, actual: 45000 },
    milestones: [
      { id: "ms-s01", title: "Site Assessment Complete", targetDate: new Date("2024-03-15"), status: "Completed" },
      { id: "ms-s02", title: "Lane Design Standards", targetDate: new Date("2024-04-30"), status: "In Progress" },
      { id: "ms-s03", title: "Pilot Sites Selected", targetDate: new Date("2024-05-31"), status: "Not Started" },
      { id: "ms-s04", title: "Pilot Complete", targetDate: new Date("2024-07-31"), status: "Not Started" }
    ],
    // New fields
    functionalArea: "SDT",
    commitmentLevel: "High",
    staffLead: samplePeople[5],
    designConsultant: samplePeople[7],
    requestedBy: "SyOps",
    businessOutcome: "Standard",
    levelOfEffort: "High"
  },
  {
    id: "proj-006",
    title: "Assembly Zone SOS Standard",
    projectType: "Generalist",
    owners: [samplePeople[6]],
    division: "Back of House",
    priority: "Medium",
    status: "Not Started",
    barriers: "- Dependent on equipment vendor timelines",
    info: "Develop standard operating specifications for the assembly zone in back-of-house operations.",
    startDate: new Date("2024-04-01"),
    endDate: new Date("2024-06-30"),
    lastUpdated: new Date("2024-01-25"),
    budget: { budgeted: 50000, committed: 0, actual: 0 },
    // New fields
    functionalArea: "BOH",
    commitmentLevel: "Backlog",
    staffLead: samplePeople[6],
    requestedBy: "Develop",
    businessOutcome: "Standard",
    levelOfEffort: "Low"
  }
];
