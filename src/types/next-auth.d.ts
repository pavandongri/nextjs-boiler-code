import NextAuth from "next-auth"

declare module "next-auth" {
  type UserRole = "super_admin" | "admin" | "user"

  interface Session {
    user: {
      name?: string | null
      email?: string | null
      image?: string | null
      role?: UserRole
    }
  }

  interface User {
    role?: UserRole
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    role?: "super_admin" | "admin" | "user"
  }
}