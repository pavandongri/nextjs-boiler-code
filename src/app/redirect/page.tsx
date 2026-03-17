"use client"

import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect } from "react"

export default function RedirectPage() {
  const { data: session } = useSession()
  const router = useRouter()

  useEffect(() => {
    if (!session) return

    const role = session?.user?.role
    if (role === "super_admin") {
      router.push("/super-admin")
    } else if (role === "admin") {
      router.push("/admin")
    } else if (role === "user"){
      router.push("/user")
    }
  }, [session])

  return <div>Redirecting...</div>
}