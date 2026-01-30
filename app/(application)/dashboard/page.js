import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth"; // ⚠️ adjust path if needed

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  // If user is not logged in, redirect to login
  if (!session) {
    redirect("/login");
  }

  return (
    <div>
      <h1 className="text-2xl font-semibold text-[#1E2A5A] mb-6">
        Dashboard
      </h1>

      <div className="grid grid-cols-4 gap-6">
        <div className="bg-white p-4 rounded shadow">
          <p className="text-sm text-gray-900">Total Events</p>
          <p className="text-2xl font-bold">12</p>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <p className="text-sm text-gray-900">Completed</p>
          <p className="text-2xl font-bold">8</p>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <p className="text-sm text-gray-900">Ongoing</p>
          <p className="text-2xl font-bold">2</p>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <p className="text-sm text-gray-900">Upcoming</p>
          <p className="text-2xl font-bold">2</p>
        </div>
      </div>
    </div>
  );
}
