// Project service layer with stub functions for SharePoint/Dataverse integration

import { Project, Person } from "@/types";
import { sampleProjects } from "@/lib/seed-data";

// In-memory storage for development
let projects = [...sampleProjects];

// Project CRUD operations
export async function getProjects(): Promise<Project[]> {
  // TODO: Replace with SharePoint/Dataverse API call
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([...projects]);
    }, 300);
  });
}

export async function getProjectById(id: string): Promise<Project | null> {
  // TODO: Replace with SharePoint/Dataverse API call
  return new Promise((resolve) => {
    setTimeout(() => {
      const project = projects.find(p => p.id === id);
      resolve(project ? { ...project } : null);
    }, 200);
  });
}

export async function createProject(project: Omit<Project, "id" | "lastUpdated">): Promise<Project> {
  // TODO: Replace with SharePoint/Dataverse API call
  return new Promise((resolve) => {
    const newProject: Project = {
      ...project,
      id: `proj-${Date.now()}`,
      lastUpdated: new Date()
    };
    projects.push(newProject);
    setTimeout(() => resolve(newProject), 300);
  });
}

export async function updateProject(id: string, updates: Partial<Project>): Promise<Project | null> {
  // TODO: Replace with SharePoint/Dataverse API call
  return new Promise((resolve) => {
    const index = projects.findIndex(p => p.id === id);
    if (index !== -1) {
      projects[index] = {
        ...projects[index],
        ...updates,
        lastUpdated: new Date()
      };
      setTimeout(() => resolve(projects[index]), 300);
    } else {
      setTimeout(() => resolve(null), 300);
    }
  });
}

export async function deleteProject(id: string): Promise<boolean> {
  // TODO: Replace with SharePoint/Dataverse API call
  return new Promise((resolve) => {
    const index = projects.findIndex(p => p.id === id);
    if (index !== -1) {
      projects.splice(index, 1);
      setTimeout(() => resolve(true), 300);
    } else {
      setTimeout(() => resolve(false), 300);
    }
  });
}

// Reminder stubs
export async function scheduleProjectReminders(
  projectId: string, 
  endDate: Date, 
  reminderOffsets: number[]
): Promise<void> {
  // TODO: Wire to scheduling service (Azure Functions, SharePoint workflows, etc.)
  const project = projects.find(p => p.id === projectId);
  if (!project) return;
  
  reminderOffsets.forEach(offset => {
    const reminderDate = new Date(endDate);
    reminderDate.setDate(reminderDate.getDate() + offset);
    
    console.log(`[STUB] Scheduling reminder for project "${project.title}":`, {
      projectId,
      projectTitle: project.title,
      reminderDate: reminderDate.toISOString(),
      daysBeforeEnd: Math.abs(offset),
      recipients: project.staffLead ? [project.staffLead.email] : []
    });
  });
}

// Export helper for PDF generation
export async function getProjectForExport(projectId: string): Promise<Project | null> {
  const project = await getProjectById(projectId);
  return project;
}
