import { getToken } from "next-auth/jwt";
import { NextResponse } from "next/server";

const PERMISSIONS = {
  export_reports: ["admin", "super_admin"]
};

export async function GET(req: Request) {
  const token = await getToken({ req: any });

  if (!token) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  const role = token?.role;

  if (!PERMISSIONS.export_reports.includes(role)) {
    return new NextResponse("Forbidden", { status: 403 });
  }

  // Dummy data
  const data = [
    { id: 1, name: "John", amount: 1000 },
    { id: 2, name: "Jane", amount: 2000 }
  ];

  // Convert to CSV
  const csv = [["ID", "Name", "Amount"], ...data.map((row) => [row.id, row.name, row.amount])]
    .map((row) => row.join(","))
    .join("\n");

  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv",
      "Content-Disposition": "attachment; filename=report.csv"
    }
  });
}
