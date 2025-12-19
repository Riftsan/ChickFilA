import { ReactNode } from "react";
import { isEditor } from "@/lib/auth";

interface RoleGuardProps {
  requireEditor?: boolean;
  children: ReactNode;
  fallback?: ReactNode;
}

export function RoleGuard({ requireEditor = true, children, fallback = null }: RoleGuardProps) {
  const hasPermission = !requireEditor || isEditor();
  
  if (!hasPermission) {
    return <>{fallback}</>;
  }
  
  return <>{children}</>;
}