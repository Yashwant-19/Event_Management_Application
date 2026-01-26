import Link from "next/link";

export default function Sidebar() {
  return (
    <div className="w-64 h-screen bg-[#1E2A5A] text-white fixed left-0 top-0">
      
      {/* Logo */}
      <div className="p-6 text-xl font-bold border-b border-blue-800">
        EventManager
      </div>

      {/* Navigation */}
      <nav className="mt-6 flex flex-col gap-2 px-4">
        <Link href="/dashboard" className="px-4 py-2 rounded hover:bg-blue-700">
          Dashboard
        </Link>

        <Link href="/events" className="px-4 py-2 rounded hover:bg-blue-700">
          All Events
        </Link>

        <Link href="/registration" className="px-4 py-2 rounded hover:bg-blue-700">
          Registration
        </Link>

        <Link href="/attendees" className="px-4 py-2 rounded hover:bg-blue-700">
          Attendees & Expenses
        </Link>
      </nav>
    </div>
  );
}
