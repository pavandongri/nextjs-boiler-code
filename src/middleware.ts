import { getToken } from "next-auth/jwt";
import { NextResponse } from "next/server";

export async function middleware(req: any) {
  const token = await getToken({ req });
  const { pathname } = req.nextUrl;

  // Allow public routes
  if (
    // pathname.startsWith("/_next") ||
    // pathname.startsWith("/favicon") ||
    // pathname === "/robots.txt" ||
    // pathname === "/sitemap.xml" ||
    pathname.startsWith("/login") ||
    pathname.startsWith("/api/auth")
  ) {
    return NextResponse.next();
  }

  if (!token) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Protect everything except:
     * - Next.js internals (`/_next`)
     * - common static assets
     * - NextAuth routes
     * - login page
     */
    "/((?!_next/|favicon.ico|robots.txt|sitemap.xml|api/auth|login).*)"
  ]
};
