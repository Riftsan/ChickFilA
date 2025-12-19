// Authentication and role management

import { User } from "@/types";

// Editor list - Design Operations and Leadership have full CRUD permissions
const EDITORS = [
  "anna.chen@chick-fil-a.com",
  "kent.williams@chick-fil-a.com",
  "brian.durant@chick-fil-a.com"
];

// Mock current user - in production, this would come from auth provider
const CURRENT_USER_EMAIL = "anna.chen@chick-fil-a.com"; // Design Operations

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