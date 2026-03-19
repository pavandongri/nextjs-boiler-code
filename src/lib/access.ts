import { ROLES } from "../constants/app.consants";

export type Role = "user" | "admin" | "super_admin";

export const ROLE_HIERARCHY = {
  user: 1,
  admin: 2,
  super_admin: 3
};

export const PERMISSIONS = {
  manage_settings: ["super_admin"],
  manage_admin: ["super_admin"],
  manage_employee: ["admin", "super_admin"],
  view_reports: ["user", "admin", "super_admin"],
  export_reports: ["super_admin"]
};

export function hasAccess(userRole: Role, minRole?: Role, permission?: keyof typeof PERMISSIONS) {
  // Role check
  if (minRole && ROLE_HIERARCHY[userRole] < ROLE_HIERARCHY[minRole]) {
    return false;
  }

  // Permission check
  if (permission && !PERMISSIONS[permission].includes(userRole)) {
    return false;
  }

  return true;
}

export const hasPermission = (
  role: (typeof ROLES)[keyof typeof ROLES],
  permission: keyof typeof PERMISSIONS
) => {
  return PERMISSIONS[permission].includes(role);
};
