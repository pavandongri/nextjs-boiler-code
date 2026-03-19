import { getToken } from "next-auth/jwt";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const token = await getToken({ req });

  if (!token) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // All roles allowed
  const data = [
    { id: 1, name: "John", amount: 1000 },
    { id: 2, name: "Jane", amount: 2000 }
  ];

  return NextResponse.json({ data });
}
