"use client";

import { SessionProvider } from "next-auth/react";
import Sidebar from "@/components/Sidebar";
import Topbar from "@/components/Topbar";
import "./layout.css";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <div className="layout">
        <Sidebar />

        <div className="main">
          <Topbar />
          <div className="content">{children}</div>
        </div>
      </div>
    </SessionProvider>
  );
}
