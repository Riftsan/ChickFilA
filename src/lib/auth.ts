// Authentication and role management

import { User } from "@/types";

// Editor list - these users have full CRUD permissions
const EDITORS = [
  "sarah@chick-fil-a.com",
  "marcus@chick-fil-a.com",
  "emily@chick-fil-a.com"
];

// Mock current user - in production, this would come from auth provider
const CURRENT_USER_EMAIL = "sarah@chick-fil-a.com"; // TODO: Wire to actual auth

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