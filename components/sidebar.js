"use client";

import Link from "next/link";
import { signOut } from "next-auth/react";

export default function Sidebar({ role = "club_admin" }) {
  return (
    <div className="w-64 h-screen bg-[#1E2A5A] text-white fixed left-0 top-0 flex flex-col">
      
      {/* Logo */}
      <div className="p-6 text-xl font-bold border-b border-blue-800">
        EventManager
      </div>

      {/* Navigation */}
      <nav className="mt-6 flex flex-col gap-2 px-4 flex-1">

        {/* COMMON FOR ALL */}
        <Link href="/dashboard" className="px-4 py-2 rounded hover:bg-blue-700">
          Dashboard
        </Link>

        <Link href="/events" className="px-4 py-2 rounded hover:bg-blue-700">
          All Events
        </Link>

        {/* CLUB ADMIN ONLY */}
        {role === "club_admin" && (
          <>
            <Link href="/registration" className="px-4 py-2 rounded hover:bg-blue-700">
              Registration
            </Link>

            <Link href="/attendees" className="px-4 py-2 rounded hover:bg-blue-700">
              Attendees & Expenses
            </Link>
          </>
        )}

        {/* VERIFIER ONLY */}
        {role === "verifier" && (
          <>
            <Link href="/verifier/requests" className="px-4 py-2 rounded hover:bg-blue-700">
              Event Requests
            </Link>

            <Link href="/verifier/verification" className="px-4 py-2 rounded hover:bg-blue-700">
              Verification
            </Link>
          </>
        )}

      </nav>

      {/* Logout */}
      <div className="px-4 pb-6">
        <button
          onClick={() => signOut({ callbackUrl: "/login" })}
          className="w-full px-4 py-2 rounded bg-red-600 hover:bg-red-700"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
