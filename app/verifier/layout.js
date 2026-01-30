"use client";

import Sidebar from "@/components/sidebar";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function VerifierLayout({ children }) {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "loading") return;

    if (!session || session.user.role !== "verifier") {
      router.replace("/login");
    }
  }, [session, status, router]);

  if (!session) return null;

  return (
    <div className="flex">
      <Sidebar role="verifier" />
      <main className="ml-64 p-8 w-full bg-[#EEF3FF] min-h-screen">
        {children}
      </main>
    </div>
  );
}
