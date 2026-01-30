"use client";

export default function VerifierHome() {
  return (
    <div>
      <h1 className="text-2xl font-semibold text-[#1E2A5A] mb-6">
        Event Requests
      </h1>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-6 mb-10">
        <StatCard title="New Requests" count={10} color="bg-green-100" />
        <StatCard title="Pending Verification" count={8} color="bg-yellow-100" />
        <StatCard title="Verified Sent" count={5} color="bg-blue-100" />
      </div>
    </div>
  );
}

function StatCard({ title, count, color }) {
  return (
    <div className={`${color} rounded-xl p-6 shadow`}>
      <p className="text-sm text-slate-600">{title}</p>
      <p className="text-3xl font-bold text-slate-800 mt-2">{count}</p>
    </div>
  );
}
