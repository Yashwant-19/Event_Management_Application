"use client";

import { signIn, useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const { data: session } = useSession();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Redirect logged-in users
useEffect(() => {
  if (!session?.user?.role) return;

  const role = session.user.role;

  if (role === "club_admin") {
    router.replace("/dashboard"); // inside (application)
  } else if (role === "verifier") {
    router.replace("/verifier");
  } else if (role === "authority") {
    router.replace("/authority");
  }
}, [session, router]);



  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#EEF3FF] to-[#DDE7FF]">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
        
        {/* Logo / Title */}
        <h1 className="text-2xl font-semibold text-center text-[#1E2A5A]">
          EventManager
        </h1>
        <p className="text-center text-sm text-slate-500 mt-1 mb-6">
          Sign in to manage club events
        </p>

        {/* Username / Password */}
        <div className="space-y-4">
          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/40"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/40"
          />

          {/* Disabled for now – UI only */}
          <button
            disabled
            className="w-full bg-blue-600 text-white py-2.5 rounded-lg opacity-60 cursor-not-allowed"
          >
            Sign in
          </button>
        </div>

        {/* Divider */}
        <div className="flex items-center gap-3 my-6">
          <div className="flex-1 h-px bg-slate-200" />
          <span className="text-xs text-slate-400">OR</span>
          <div className="flex-1 h-px bg-slate-200" />
        </div>

        {/* Google Sign-In */}
        <button
          onClick={() => signIn("google")}
          className="w-full flex items-center justify-center gap-3 border border-slate-300 py-2.5 rounded-lg hover:bg-slate-50 transition"
        >
          <img
            src="https://www.svgrepo.com/show/475656/google-color.svg"
            alt="Google"
            className="w-5 h-5"
          />
          <span className="text-sm font-medium text-slate-700">
            Sign in with Google
          </span>
        </button>
      </div>
    </div>
  );
}
