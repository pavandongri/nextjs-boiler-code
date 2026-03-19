"use client";

import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { hasPermission } from "@/lib/access";

type ReportItem = {
  id: number;
  name: string;
  amount: number;
};

export default function ReportsPage() {
  const { data: session } = useSession();
  const [data, setData] = useState<ReportItem[]>([]);

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    const res = await fetch("/api/reports");
    const json = await res.json();
    setData(json.data);
  };

  const handleExport = async () => {
    const res = await fetch("/api/reports/export");
    const blob = await res.blob();

    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "report.csv";
    a.click();
  };

  if (!session || !session.user) return <p>Loading...</p>;

  const role = session?.user?.role || "user";

  return (
    <div>
      <h1>Reports</h1>

      {/* Export Button (admin only) */}
      {hasPermission(role, "export_reports") && <button onClick={handleExport}>Export CSV</button>}

      {/* Table */}
      <table border={1} cellPadding={10}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Amount</th>
          </tr>
        </thead>

        <tbody>
          {data.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.name}</td>
              <td>{item.amount}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
