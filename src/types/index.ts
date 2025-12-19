// Core data types for the Project & Task Tracker

export interface Person {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

export type Priority = "Low" | "Medium" | "High";
export type TaskStatus = "Not Started" | "In Progress" | "Blocked" | "Completed";
export type ProjectStatus = "Not Started" | "In Progress" | "On Hold" | "Completed" | "Cancelled";

export interface Project {
  id: string;
  title: string;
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