"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function RedirectPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "loading") return;

    if (!session) {
      router.push("/login");
      return;
    }

    const role = session.user.role;

    if (role === "super_admin") {
      router.push("/super-admin");
    } else if (role === "admin") {
      router.push("/admin");
    } else {
      router.push("/user");
    }
  }, [session, status, router]);

  return <p>Redirecting...</p>;
}
