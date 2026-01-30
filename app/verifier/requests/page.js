"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function VerifierRequests() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchEvents() {
      try {
        const res = await fetch(
          "/api/events?status=pending_verification"
        );
        const data = await res.json();
        setEvents(data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchEvents();
  }, []);

  if (loading) {
    return <p>Loading requests...</p>;
  }

  return (
    <div>
      <h2 className="text-xl font-semibold text-[#1E2A5A] mb-6">
        Pending Verification
      </h2>

      <div className="bg-white rounded-xl shadow overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-100 text-slate-600">
            <tr>
              <th className="p-4 text-left">Event Name</th>
              <th className="p-4 text-left">Venue</th>
              <th className="p-4 text-left">Date</th>
              <th className="p-4 text-left">Budget</th>
              <th className="p-4 text-left">Status</th>
              <th className="p-4 text-left">Action</th>
            </tr>
          </thead>

          <tbody>
            {events.length === 0 ? (
              <tr>
                <td colSpan="6" className="p-6 text-center text-slate-500">
                  No pending requests
                </td>
              </tr>
            ) : (
              events.map((event) => (
                <tr key={event._id} className="border-t">
                  <td className="p-4">{event.eventName}</td>
                  <td className="p-4">{event.eventVenue}</td>
                  <td className="p-4">{event.eventDate}</td>
                  <td className="p-4">₹{event.budget}</td>
                  <td className="p-4">
                    <span className="px-3 py-1 rounded-full text-xs bg-yellow-100 text-yellow-700">
                      Pending Verification
                    </span>
                  </td>
                  <td className="p-4">
                    <Link
                      href={`/verifier/verification/${event._id}`}
                      className="text-blue-600 hover:underline"
                    >
                      View
                    </Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
