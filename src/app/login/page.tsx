"use client"

import { signIn } from "next-auth/react"

export default function Login() {
  return (
    <div>
      <h1>Login</h1>
      <button onClick={() => signIn("azure-ad", { callbackUrl: "/redirect" })}>
        Login with Microsoft
      </button>
    </div>
  )
}