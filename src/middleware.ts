import { getToken } from "next-auth/jwt"
import { NextResponse } from "next/server"

const PUBLIC_ROUTES = ["/login", "/api/auth", "/unauthorized"]

export async function middleware(req: any) {
  const { pathname } = req.nextUrl

  // Skip public routes
  if (PUBLIC_ROUTES.some(route => pathname.startsWith(route))) {
    return NextResponse.next()
  }

  const token = await getToken({ req })

  // If not logged in → redirect to login
  if (!token) {
    return NextResponse.redirect(new URL("/login", req.url))
  }

  const role = token.role

  // Role protection
  if (pathname.startsWith("/admin") && role !== "admin") {
    return NextResponse.redirect(new URL("/unauthorized", req.url))
  }

  if (pathname.startsWith("/super-admin") && role !== "super_admin") {
    return NextResponse.redirect(new URL("/unauthorized", req.url))
  }

  if (pathname.startsWith("/user") && role !== "user") {
    return NextResponse.redirect(new URL("/unauthorized", req.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/((?!api/auth|_next|favicon.ico).*)"],
}