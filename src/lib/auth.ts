// Authentication and role management

import { User } from "@/types";

// Editor list - these users have full CRUD permissions
const EDITORS = [
  "marissa@example.mil",
  "nolan@example.mil",
  "gilberto@example.mil"
];

// Mock current user - in production, this would come from auth provider
const CURRENT_USER_EMAIL = "marissa@example.mil"; // TODO: Wire to actual auth

export function getCurrentUser(): User {
  const email = CURRENT_USER_EMAIL;
  const role = EDITORS.includes(email) ? "Editor" : "Reader";
  
  return {
    email,
    role
  };
}

export function isEditor(): boolean {
  return getCurrentUser().role === "Editor";
}

export function canEdit(userEmail?: string): boolean {
  const email = userEmail || getCurrentUser().email;
  return EDITORS.includes(email);
}