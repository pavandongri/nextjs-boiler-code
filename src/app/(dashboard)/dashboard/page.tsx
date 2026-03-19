"use client";

import { useSession } from "next-auth/react";

export default function DashboardPage() {
  const { data: session } = useSession();

  if (!session) return <p>Loading...</p>;

  const role = session.user.role;

  return (
    <div>
      <h1>Dashboard</h1>

      {role === "super_admin" && <p>Super Admin View</p>}
      {role === "admin" && <p>Admin View</p>}
      {role === "user" && <p>User View</p>}
    </div>
  );
}
