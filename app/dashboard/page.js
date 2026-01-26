export default function DashboardPage() {
  return (
    <div>
      <h1 className="text-2xl font-semibold text-[#1E2A5A] mb-6">
        Dashboard
      </h1>

      <div className="grid grid-cols-4 gap-6">
        <div className="bg-white p-4 rounded shadow">
          <p className="text-sm text-gray-500">Total Events</p>
          <p className="text-2xl font-bold">12</p>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <p className="text-sm text-gray-500">Completed</p>
          <p className="text-2xl font-bold">8</p>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <p className="text-sm text-gray-500">Ongoing</p>
          <p className="text-2xl font-bold">2</p>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <p className="text-sm text-gray-500">Upcoming</p>
          <p className="text-2xl font-bold">2</p>
        </div>
      </div>
    </div>
  );
}
