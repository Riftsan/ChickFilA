// Project service layer with stub functions for SharePoint/Dataverse integration

import { Project, Task, Person, NotificationDigest } from "@/types";
import { sampleProjects, sampleTasks } from "@/lib/seed-data";

// In-memory storage for development
let projects = [...sampleProjects];
let tasks = [...sampleTasks];

// Project CRUD operations
export async function getProjects(): Promise<Project[]> {
  // TODO: Replace with SharePoint/Dataverse API call
  return new Promise((resolve) => {
    setTimeout(() => {
      // Calculate task counts
      const projectsWithCounts = projects.map(p => ({
        ...p,
        taskCount: tasks.filter(t => t.projectId === p.id).length,
        completedTaskCount: tasks.filter(t => t.projectId === p.id && t.status === "Completed").length
      }));
      resolve(projectsWithCounts);
    }, 300);
  });
}

export async function getProjectById(id: string): Promise<Project | null> {
  // TODO: Replace with SharePoint/Dataverse API call
  return new Promise((resolve) => {
    setTimeout(() => {
      const project = projects.find(p => p.id === id);
      if (project) {
        const projectTasks = tasks.filter(t => t.projectId === id);
        resolve({
          ...project,
          taskCount: projectTasks.length,
          completedTaskCount: projectTasks.filter(t => t.status === "Completed").length
        });
      } else {
        resolve(null);
      }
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
      // Also delete associated tasks
      tasks = tasks.filter(t => t.projectId !== id);
      setTimeout(() => resolve(true), 300);
    } else {
      setTimeout(() => resolve(false), 300);
    }
  });
}

// Task CRUD operations
export async function getTasksByProjectId(projectId: string): Promise<Task[]> {
  // TODO: Replace with SharePoint/Dataverse API call
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(tasks.filter(t => t.projectId === projectId));
    }, 200);
  });
}

export async function createTask(task: Omit<Task, "id" | "lastUpdated">): Promise<Task> {
  // TODO: Replace with SharePoint/Dataverse API call
  return new Promise((resolve) => {
    const newTask: Task = {
      ...task,
      id: `task-${Date.now()}`,
      lastUpdated: new Date()
    };
    tasks.push(newTask);
    
    // Update project's lastUpdated
    const projectIndex = projects.findIndex(p => p.id === task.projectId);
    if (projectIndex !== -1) {
      projects[projectIndex].lastUpdated = new Date();
    }
    
    setTimeout(() => resolve(newTask), 300);
  });
}

export async function updateTask(id: string, updates: Partial<Task>): Promise<Task | null> {
  // TODO: Replace with SharePoint/Dataverse API call
  return new Promise((resolve) => {
    const index = tasks.findIndex(t => t.id === id);
    if (index !== -1) {
      const oldTask = tasks[index];
      tasks[index] = {
        ...oldTask,
        ...updates,
        lastUpdated: new Date()
      };
      
      // Update project's lastUpdated
      const projectIndex = projects.findIndex(p => p.id === tasks[index].projectId);
      if (projectIndex !== -1) {
        projects[projectIndex].lastUpdated = new Date();
      }
      
      setTimeout(() => resolve(tasks[index]), 300);
    } else {
      setTimeout(() => resolve(null), 300);
    }
  });
}

export async function deleteTask(id: string): Promise<boolean> {
  // TODO: Replace with SharePoint/Dataverse API call
  return new Promise((resolve) => {
    const taskIndex = tasks.findIndex(t => t.id === id);
    if (taskIndex !== -1) {
      const projectId = tasks[taskIndex].projectId;
      tasks.splice(taskIndex, 1);
      
      // Update project's lastUpdated
      const projectIndex = projects.findIndex(p => p.id === projectId);
      if (projectIndex !== -1) {
        projects[projectIndex].lastUpdated = new Date();
      }
      
      setTimeout(() => resolve(true), 300);
    } else {
      setTimeout(() => resolve(false), 300);
    }
  });
}

// Batch operations
export async function createTasksBatch(newTasks: Omit<Task, "id" | "lastUpdated">[]): Promise<Task[]> {
  // TODO: Replace with SharePoint/Dataverse batch API call
  const createdTasks: Task[] = [];
  const assignmentDigests = new Map<string, Task[]>();
  
  for (const task of newTasks) {
    const newTask: Task = {
      ...task,
      id: `task-${Date.now()}-${Math.random()}`,
      lastUpdated: new Date()
    };
    tasks.push(newTask);
    createdTasks.push(newTask);
    
    // Group tasks by owner for notification batching
    const ownerEmail = task.owner.email;
    if (!assignmentDigests.has(ownerEmail)) {
      assignmentDigests.set(ownerEmail, []);
    }
    assignmentDigests.get(ownerEmail)!.push(newTask);
  }
  
  // Send batched notifications
  for (const [email, tasksForOwner] of assignmentDigests) {
    if (tasksForOwner.length > 0) {
      const owner = tasksForOwner[0].owner;
      await sendAssignmentDigest(owner, tasksForOwner);
    }
  }
  
  // Update project's lastUpdated if tasks were added
  if (createdTasks.length > 0) {
    const projectId = createdTasks[0].projectId;
    const projectIndex = projects.findIndex(p => p.id === projectId);
    if (projectIndex !== -1) {
      projects[projectIndex].lastUpdated = new Date();
    }
  }
  
  return createdTasks;
}

// Notification stubs
export async function sendAssignmentDigest(assignee: Person, assignedTasks: Task[]): Promise<void> {
  // TODO: Wire to email service (Exchange, SendGrid, etc.)
  console.log(`[STUB] Sending assignment digest to ${assignee.email}:`, {
    recipient: assignee.email,
    taskCount: assignedTasks.length,
    tasks: assignedTasks.map(t => ({
      title: t.title,
      project: projects.find(p => p.id === t.projectId)?.title,
      dueDate: t.endDate
    }))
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
      recipients: project.owners.map(o => o.email)
    });
  });
}

// Export helper for PDF generation
export async function getProjectWithTasks(projectId: string): Promise<{ project: Project | null; tasks: Task[] }> {
  const project = await getProjectById(projectId);
  const projectTasks = await getTasksByProjectId(projectId);
  return { project, tasks: projectTasks };
}