// Seed data for Chick-fil-A Portfolio Management Tool

import { Project, Person, Milestone, Budget, ResourceNeed, Accomplishment, ProjectMaterial, CollaborationNote, FunctionalArea, CommitmentLevel, BusinessOutcome, LevelOfEffort, RequestedBy, TrafficLightStatus, InnoPhase, ProjectCategory, RestaurantArea, ProjectOwnership, ProjectGroup, StakeholderEntry } from "@/types";

export const samplePeople: Person[] = [
  { id: "1", name: "Anna Chen", email: "anna.chen@chick-fil-a.com", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=anna" },
  { id: "2", name: "Kent Williams", email: "kent.williams@chick-fil-a.com", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=kent" },
  { id: "3", name: "Brian Durant", email: "brian.durant@chick-fil-a.com", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=brian" },
  { id: "4", name: "Sarah Mitchell", email: "sarah.mitchell@chick-fil-a.com", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=sarah" },
  { id: "5", name: "Marcus Thompson", email: "marcus.thompson@chick-fil-a.com", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=marcus" },
  { id: "6", name: "Ellen Spurlock", email: "ellen.spurlock@chick-fil-a.com", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=ellen" },
  { id: "7", name: "Justin Fannin", email: "justin.fannin@chick-fil-a.com", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=justin" },
  { id: "8", name: "Rachel Wilson", email: "rachel.wilson@cushwake.com", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=rachel" },
  { id: "9", name: "Halle Hannaford", email: "halle.hannaford@chick-fil-a.com", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=halle" },
  { id: "10", name: "Alan McKenzie", email: "alan.mckenzie@chick-fil-a.com", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=alan" },
  { id: "11", name: "Heather Sanderson", email: "heather.sanderson@chick-fil-a.com", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=heather" }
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
    title: "Suite of Solutions",
    projectOwnership: "Design Led | Develop",
    projectGroup: "Strategies",
    innoPhase: "Prototype",
    status: "Green",
    functionalArea: "Leadership",
    category: "Core",
    staffLead: samplePeople[8], // Halle Hannaford
    designConsultant: samplePeople[7],
    projectTeamLeader: samplePeople[2], // Todd Rappaport stand-in
    charterApprover: "Develop Team – Brian Grady",
    commitmentLevel: "High",
    businessOutcome: "Strategy",
    requestedBy: "Design Development Leadership",
    requestDate: new Date("2024-01-10"),
    strategicFit: "Multiplying Support Center Effectiveness",
    problemToSolve: "Documenting via the Solution Page Wireframe Template the area principles and standard solution configurations to clarify the intended use, benefits and trade-offs of available design solutions within areas and zones of the restaurants so more informed decisions can be made to optimize ROI for Operators and Inc.",
    additionalInfo: "Using MS Lists as the primary tool with potential Power Platform integration.",
    startDate: new Date("2024-01-15"),
    endDate: new Date("2024-06-30"),
    sprintStart: "Q1-2024",
    lastUpdated: new Date("2024-01-20"),
    budget: portfolioBudget,
    milestones: portfolioMilestones,
    resourceNeeds: portfolioResourceNeeds,
    accomplishments: portfolioAccomplishments,
    materials: portfolioMaterials,
    collaborationNotes: portfolioNotes,
    levelOfEffort: "High",
    designStakeholders: [
      { person: samplePeople[1], levelOfEffort: "High" }, // Kent Thagard stand-in
      { person: samplePeople[3], levelOfEffort: "Med" },
      { person: samplePeople[4], levelOfEffort: "Low" },
    ],
    enterpriseStakeholders: [
      { person: samplePeople[5], levelOfEffort: "High" },
      { person: samplePeople[6], levelOfEffort: "Med" },
    ],
    customerOutcome: {
      expectedOutcome: "This is a staff resource.",
      howWeKnow: "N/A"
    },
    operatorOutcome: {
      expectedOutcome: "Operators will receive better consulting from the Support Center, specifically Design, on why & how solutions have been designed for their businesses.",
      howWeKnow: "Operators with the right configuration of solutions, in each area of the Restaurant, will be equipped deliver on key customer experience metrics."
    },
    cfaOutcome: {
      expectedOutcome: "The Regional Design Team will have better, more accessible insights to make informed decisions when designing New & Existing Restaurants and lead to optimized ROI for Chick-fil-A's investments.",
      howWeKnow: "Decreased number of Responsive Requests, specifically for existing solutions and standards. Increased confidence from Regional Design team in resources they have for decision making & quality of decisions and guidance they provide."
    }
  },
  {
    id: "proj-002",
    title: "SOS: Inside Service Area",
    projectOwnership: "Design Led | Develop",
    projectGroup: "Standards",
    innoPhase: "Understand",
    status: "Green",
    functionalArea: "FOH",
    restaurantArea: "Inside Service",
    category: "SOS",
    staffLead: samplePeople[10],
    commitmentLevel: "High",
    businessOutcome: "Standard",
    requestedBy: "Design Development Leadership",
    requestDate: new Date("2024-01-20"),
    problemToSolve: "Documenting the area principles and standard solution configurations available for the Deliver Team to execute.",
    startDate: new Date("2024-02-01"),
    endDate: new Date("2024-05-15"),
    sprintStart: "Q1-2024",
    lastUpdated: new Date("2024-01-19"),
    budget: { budgeted: 75000, committed: 45000, actual: 28000 },
    milestones: [
      { id: "ms-f01", title: "Area Principles Documented", targetDate: new Date("2024-02-15"), status: "Completed" },
      { id: "ms-f02", title: "Standard Solutions Defined", targetDate: new Date("2024-02-28"), status: "Completed" },
      { id: "ms-f03", title: "Regional Training Complete", targetDate: new Date("2024-04-15"), status: "In Progress" },
      { id: "ms-f04", title: "Full Rollout", targetDate: new Date("2024-05-15"), status: "Not Started" }
    ],
    resourceNeeds: [
      { id: "rn-f01", person: samplePeople[5], role: "Design Team", allocation: 70, availability: "green" },
      { id: "rn-f02", person: samplePeople[3], role: "Design Team", allocation: 50, availability: "yellow" }
    ],
    accomplishments: [
      { id: "acc-f01", description: "Completed initial area assessment and stakeholder interviews", date: new Date("2024-02-15"), addedBy: samplePeople[5] }
    ],
    levelOfEffort: "High"
  },
  {
    id: "proj-003",
    title: "SOS: Walk-In Cooler | Freezer Zone",
    projectOwnership: "Design Led | Develop",
    projectGroup: "Standards",
    innoPhase: "Understand",
    status: "Green",
    functionalArea: "BOH",
    restaurantArea: "Walk-In",
    category: "SOS",
    staffLead: samplePeople[6],
    commitmentLevel: "Backlog",
    businessOutcome: "Standard",
    requestedBy: "Design Development Leadership",
    requestDate: new Date("2024-02-15"),
    problemToSolve: "Define standard operating specifications for walk-in cooler and freezer zones.",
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
    levelOfEffort: "High"
  },
  {
    id: "proj-004",
    title: "FOH Area Strategy",
    projectOwnership: "Design Led | Develop",
    projectGroup: "Strategies",
    innoPhase: "Imagine",
    status: "Yellow",
    functionalArea: "FOH",
    category: "Core",
    staffLead: samplePeople[8],
    commitmentLevel: "High",
    businessOutcome: "Strategy",
    requestedBy: "Design Development Leadership",
    requestDate: new Date("2024-02-01"),
    problemToSolve: "Partnering communication for alignment across critical departments for awareness and decisions.",
    startDate: new Date("2024-02-15"),
    endDate: new Date("2024-04-30"),
    sprintStart: "Q1-2024",
    lastUpdated: new Date("2024-02-01"),
    budget: { budgeted: 35000, committed: 20000, actual: 12000 },
    milestones: [
      { id: "ms-d01", title: "Stakeholder Alignment", targetDate: new Date("2024-02-28"), status: "Completed" },
      { id: "ms-d02", title: "Strategy Draft Complete", targetDate: new Date("2024-03-31"), status: "In Progress" },
      { id: "ms-d03", title: "Leadership Review", targetDate: new Date("2024-04-15"), status: "Not Started" },
      { id: "ms-d04", title: "Strategy Finalized", targetDate: new Date("2024-04-30"), status: "Not Started" }
    ],
    accomplishments: [
      { id: "acc-d01", description: "Successfully aligned with key stakeholders on strategy direction", date: new Date("2024-02-28"), addedBy: samplePeople[8] }
    ],
    levelOfEffort: "Low"
  },
  {
    id: "proj-005",
    title: "Playground Evolution",
    projectOwnership: "Brand Led",
    projectGroup: "Strategies",
    innoPhase: "Prototype",
    status: "Green",
    functionalArea: "FOH",
    restaurantArea: "Play Area",
    category: "Core",
    staffLead: samplePeople[5],
    designConsultant: samplePeople[7],
    commitmentLevel: "High",
    businessOutcome: "Strategy",
    requestedBy: "External Partner",
    requestDate: new Date("2024-01-25"),
    problemToSolve: "Utilizing new Kids + Laws VIS elements for play area decor.",
    startDate: new Date("2024-02-01"),
    endDate: new Date("2024-07-31"),
    sprintStart: "Q1-2024",
    lastUpdated: new Date("2024-02-10"),
    budget: { budgeted: 200000, committed: 95000, actual: 45000 },
    milestones: [
      { id: "ms-s01", title: "Design Concepts Complete", targetDate: new Date("2024-03-15"), status: "Completed" },
      { id: "ms-s02", title: "Prototype Build", targetDate: new Date("2024-04-30"), status: "In Progress" },
      { id: "ms-s03", title: "Pilot Sites Selected", targetDate: new Date("2024-05-31"), status: "Not Started" },
      { id: "ms-s04", title: "Pilot Complete", targetDate: new Date("2024-07-31"), status: "Not Started" }
    ],
    levelOfEffort: "High"
  },
  {
    id: "proj-006",
    title: "SOS: Assembly Zone",
    projectOwnership: "Design Led | Develop",
    projectGroup: "Standards",
    innoPhase: "Imagine",
    status: "Green",
    functionalArea: "BOH",
    restaurantArea: "Assembly",
    category: "SOS",
    staffLead: samplePeople[6],
    commitmentLevel: "Backlog",
    businessOutcome: "Standard",
    requestedBy: "Design Development Leadership",
    requestDate: new Date("2024-03-01"),
    problemToSolve: "Develop standard operating specifications for the assembly zone in back-of-house operations.",
    startDate: new Date("2024-04-01"),
    endDate: new Date("2024-06-30"),
    lastUpdated: new Date("2024-01-25"),
    budget: { budgeted: 50000, committed: 0, actual: 0 },
    levelOfEffort: "Low"
  },
  {
    id: "proj-007",
    title: "Kitchen Equipment Partner Development",
    projectOwnership: "Design Led",
    projectGroup: "Strategies",
    innoPhase: "Prototype",
    status: "Green",
    functionalArea: "BOH",
    category: "Core",
    staffLead: samplePeople[9],
    commitmentLevel: "High",
    businessOutcome: "Strategy",
    requestedBy: "Design Development Leadership",
    requestDate: new Date("2023-12-15"),
    problemToSolve: "Training & Leadership development for kitchen equipment partners.",
    startDate: new Date("2024-01-01"),
    endDate: new Date("2024-06-30"),
    sprintStart: "Q1-2024",
    lastUpdated: new Date("2024-02-15"),
    budget: { budgeted: 100000, committed: 60000, actual: 30000 },
    levelOfEffort: "High"
  },
  {
    id: "proj-008",
    title: "SOS: Ordering Zone",
    projectOwnership: "Design Led | Develop",
    projectGroup: "Standards",
    innoPhase: "Understand",
    status: "Green",
    functionalArea: "FOH",
    restaurantArea: "Ordering Zone",
    category: "SOS",
    staffLead: samplePeople[10],
    commitmentLevel: "High",
    businessOutcome: "Standard",
    requestedBy: "Design Development Leadership",
    requestDate: new Date("2024-01-25"),
    problemToSolve: "Documenting the area principles and standard solution configurations available for the Deliver Team to execute.",
    startDate: new Date("2024-02-01"),
    endDate: new Date("2024-05-15"),
    lastUpdated: new Date("2024-02-01"),
    levelOfEffort: "High"
  }
];
