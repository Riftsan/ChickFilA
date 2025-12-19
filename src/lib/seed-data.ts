// Seed data for development and demonstration

import { Project, Task, Person } from "@/types";

export const samplePeople: Person[] = [
  { id: "1", name: "Sarah Mitchell", email: "sarah@chick-fil-a.com", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=sarah" },
  { id: "2", name: "Marcus Thompson", email: "marcus@chick-fil-a.com", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=marcus" },
  { id: "3", name: "Emily Rodriguez", email: "emily@chick-fil-a.com", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=emily" },
  { id: "4", name: "David Chen", email: "david@chick-fil-a.com", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=david" },
  { id: "5", name: "Jennifer Adams", email: "jennifer@chick-fil-a.com", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=jennifer" }
];

export const sampleProjects: Project[] = [
  {
    id: "proj-001",
    title: "Mobile App Order Experience Redesign",
    owners: [samplePeople[0], samplePeople[1]],
    division: "Digital Experience",
    priority: "High",
    status: "In Progress",
    barriers: "- Integration with existing POS systems\n- Peak hours testing coordination\n- Multi-location rollout planning",
    info: "Redesigning the mobile ordering experience to reduce wait times and improve customer satisfaction. New features include order scheduling, real-time pickup estimates, and favorites management.",
    startDate: new Date("2024-01-15"),
    endDate: new Date("2024-06-30"),
    lastUpdated: new Date("2024-01-20"),
    taskCount: 5,
    completedTaskCount: 2
  },
  {
    id: "proj-002",
    title: "Drive-Thru Efficiency Initiative",
    owners: [samplePeople[2], samplePeople[3]],
    division: "Restaurant Operations",
    priority: "High",
    status: "In Progress",
    barriers: "- Equipment installation during operating hours\n- Staff training coordination across shifts",
    info: "Implementing new drive-thru technology including tablet ordering, improved speaker systems, and lane optimization to reduce average service time by 30 seconds.",
    startDate: new Date("2024-02-01"),
    endDate: new Date("2024-05-15"),
    lastUpdated: new Date("2024-01-19"),
    taskCount: 3,
    completedTaskCount: 1
  },
  {
    id: "proj-003",
    title: "Team Member Training Platform",
    owners: [samplePeople[4]],
    division: "Learning & Development",
    priority: "Medium",
    status: "Not Started",
    barriers: "- Content creation timeline\n- Device compatibility testing",
    info: "Development of an interactive training platform for new team members covering hospitality standards, food safety, and operational procedures with gamification elements.",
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
    title: "Customer research and feedback analysis",
    description: "Analyze customer feedback and conduct user research sessions",
    status: "Completed",
    startDate: new Date("2024-01-15"),
    endDate: new Date("2024-01-31"),
    owner: samplePeople[0],
    notes: "Completed 50 customer interviews. Key insights documented for design team.",
    lastUpdated: new Date("2024-01-31")
  },
  {
    id: "task-002",
    projectId: "proj-001",
    title: "UI/UX design mockups",
    description: "Create design mockups for the new ordering flow",
    status: "Completed",
    startDate: new Date("2024-02-01"),
    endDate: new Date("2024-02-15"),
    owner: samplePeople[1],
    notes: "Designs approved by leadership. Ready for development.",
    lastUpdated: new Date("2024-02-15")
  },
  {
    id: "task-003",
    projectId: "proj-001",
    title: "Backend API development",
    description: "Develop APIs for order management and real-time updates",
    status: "In Progress",
    startDate: new Date("2024-02-16"),
    endDate: new Date("2024-03-01"),
    owner: samplePeople[0],
    notes: "Order API complete, working on real-time tracking endpoints",
    lastUpdated: new Date("2024-02-20")
  },
  {
    id: "task-004",
    projectId: "proj-001",
    title: "iOS and Android implementation",
    description: "Implement the new design across both mobile platforms",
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
    title: "Beta testing at pilot locations",
    description: "Roll out to 5 pilot restaurants for testing and feedback",
    status: "Not Started",
    startDate: new Date("2024-04-16"),
    endDate: new Date("2024-05-31"),
    owner: samplePeople[2],
    notes: "Pilot locations selected: Atlanta, Dallas, Nashville, Orlando, Charlotte",
    lastUpdated: new Date("2024-01-20")
  },
  // Project 2 tasks
  {
    id: "task-006",
    projectId: "proj-002",
    title: "Current drive-thru time study",
    description: "Document current service times and identify bottlenecks",
    status: "Completed",
    startDate: new Date("2024-02-01"),
    endDate: new Date("2024-02-10"),
    owner: samplePeople[2],
    notes: "Study complete. Average time: 4:32. Main bottleneck: order taking.",
    lastUpdated: new Date("2024-02-10")
  },
  {
    id: "task-007",
    projectId: "proj-002",
    title: "Tablet ordering system setup",
    description: "Configure and deploy tablet ordering for outdoor team members",
    status: "In Progress",
    startDate: new Date("2024-02-11"),
    endDate: new Date("2024-03-15"),
    owner: samplePeople[3],
    notes: "Hardware received. Working on menu integration and payment processing",
    lastUpdated: new Date("2024-02-18")
  },
  {
    id: "task-008",
    projectId: "proj-002",
    title: "Team member training rollout",
    description: "Train all drive-thru team members on new equipment and procedures",
    status: "Blocked",
    startDate: new Date("2024-03-01"),
    endDate: new Date("2024-04-01"),
    owner: samplePeople[2],
    notes: "Blocked: Waiting for training materials to be finalized by L&D team",
    lastUpdated: new Date("2024-02-19")
  }
];