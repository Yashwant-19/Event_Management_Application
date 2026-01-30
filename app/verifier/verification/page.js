"use client";

export default function VerificationPage() {
  return (
    <div className="max-w-3xl">
      <h2 className="text-xl font-semibold text-[#1E2A5A] mb-4">
        Event Review
      </h2>

      {/* Event Summary */}
      <div className="bg-white rounded-xl p-6 shadow mb-6">
        <p><strong>Event:</strong> Tech Talk 2026</p>
        <p><strong>Venue:</strong> Main Auditorium</p>
        <p><strong>Date:</strong> Jan 25, 2026</p>
        <p><strong>Budget:</strong> ₹150,000</p>
      </div>

      {/* Comments */}
      <div className="bg-white rounded-xl p-6 shadow mb-6">
        <h3 className="font-medium mb-3">Comments</h3>
        <textarea
          rows={4}
          placeholder="Add verification comments..."
          className="w-full border rounded-lg p-3 text-sm"
        />
        <button className="mt-3 bg-blue-600 text-white px-4 py-2 rounded-lg">
          Add Comment
        </button>
      </div>

      {/* Timeline */}
      <div className="bg-white rounded-xl p-6 shadow mb-6">
        <h3 className="font-medium mb-3">Comment History</h3>
        <ul className="text-sm space-y-2 text-slate-600">
          <li>Verifier_01: Please clarify equipment list</li>
          <li>Club Admin: Updated equipment details</li>
        </ul>
      </div>

      {/* Verify */}
      <button className="bg-green-600 text-white px-6 py-2 rounded-lg">
        Mark as Verified
      </button>
    </div>
  );
}
