"use client";

import { useSession } from "next-auth/react";
import Link from "next/link";
import { MENU } from "@/lib/menu";
import { hasAccess } from "@/lib/access";

export default function Sidebar() {
  const { data: session } = useSession();

  if (!session) return null;

  const role = session.user.role;

  return (
    <div className="sidebar">
      <h2>Menu</h2>

      {MENU.map((item: any) => {
        const allowed = hasAccess(role, item.minRole, item.permission);

        if (!allowed) return null;

        return (
          <div key={item.name}>
            <Link href={item.path}>{item.name}</Link>
          </div>
        );
      })}
    </div>
  );
}
