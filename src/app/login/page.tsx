"use client";

import { signIn } from "next-auth/react";

export default function Login() {
  return (
    <div>
      <h1>Login</h1>
      <button
        type="button"
        onClick={() => {
          console.log("signin azure-ad");
          signIn("azure-ad", { callbackUrl: "/dashboard" });
        }}
        style={{ marginLeft: 12 }}
      >
        Login with Microsoft
      </button>
    </div>
  );
}
