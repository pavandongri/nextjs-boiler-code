import { PERMISSIONS } from "./access";
import { ROLES } from "../constants/app.consants";

type PermissionType = keyof typeof PERMISSIONS;

export type RolesType = (typeof ROLES)[keyof typeof ROLES];

type MenuItem = {
  name: string;
  path: string;
  minRole?: RolesType;
  permission?: PermissionType;
};

export const MENU: MenuItem[] = [
  {
    name: "Admin Panel",
    path: "/admin",
    permission: "manage_admin",
    minRole: ROLES.SUPER_ADMIN
  },
  {
    name: "Employee",
    path: "/user",
    permission: "manage_employee",
    minRole: ROLES.ADMIN
  },
  {
    name: "Reports",
    path: "/reports",
    permission: "view_reports",
    minRole: ROLES.USER
  }
];
