"use client";

import { useSession, signOut } from "next-auth/react";

export default function Topbar() {
  const { data: session } = useSession();

  return (
    <div className="topbar">
      <div>My App</div>

      <div>
        <span>{session?.user?.email}</span>

        <button onClick={() => signOut({ callbackUrl: "/login" })}>Logout</button>
      </div>
    </div>
  );
}
