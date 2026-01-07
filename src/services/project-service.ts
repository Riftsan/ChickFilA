// Project service layer with stub functions for SharePoint/Dataverse integration

import { Project } from "@/types";
import { sampleProjects } from "@/lib/seed-data";

const STORAGE_KEY = "projects-data";

// Initialize from localStorage or seed data
function getStoredProjects(): Project[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      // Convert date strings back to Date objects
      return parsed.map((p: Project) => ({
        ...p,
        requestDate: p.requestDate ? new Date(p.requestDate) : undefined,
        startDate: p.startDate ? new Date(p.startDate) : undefined,
        endDate: p.endDate ? new Date(p.endDate) : undefined,
        lastUpdated: p.lastUpdated ? new Date(p.lastUpdated) : new Date(),
        changeHistory: p.changeHistory?.map(ch => ({
          ...ch,
          changedAt: new Date(ch.changedAt)
        }))
      }));
    }
  } catch (e) {
    console.error("Failed to load from localStorage:", e);
  }
  return [...sampleProjects];
}

function saveProjects(projects: Project[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
  } catch (e) {
    console.error("Failed to save to localStorage:", e);
  }
}

// In-memory storage for development (initialized from localStorage)
let projects = getStoredProjects();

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
      status: project.status || "Not Assigned",
      lastUpdated: new Date()
    };
    projects.push(newProject);
    saveProjects(projects);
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
      saveProjects(projects);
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
      saveProjects(projects);
      setTimeout(() => resolve(true), 300);
    } else {
      setTimeout(() => resolve(false), 300);
    }
  });
}

export async function archiveProject(id: string): Promise<Project | null> {
  // Archive project by setting status to "Archived"
  return updateProject(id, { status: "Archived" });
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
