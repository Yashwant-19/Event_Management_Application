"use client";
import { useState, useEffect } from "react";

export default function RegistrationPage() {
  const [mounted, setMounted] = useState(false);
  const [eventName, setEventName] = useState("");
  const [eventVenue, setEventVenue] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [budget, setBudget] = useState("");
  const [description, setDescription] = useState("");
  const [requirements, setRequirements] = useState("");
  const [errors, setErrors] = useState({});

  useEffect(() => {
  setMounted(true);
}, []);

if (!mounted) return null;

  async function handleSubmit(e) {
  e.preventDefault();

  const newErrors = {};
  if (!eventName.trim()) newErrors.eventName = "Event name is required";
  if (!eventVenue.trim()) newErrors.eventVenue = "Event venue is required";
  if (!eventDate) newErrors.eventDate = "Event date is required";
  if (!budget || budget <= 0) newErrors.budget = "Budget must be greater than 0";
  if (!description.trim()) newErrors.description = "Description is required";

  if (Object.keys(newErrors).length > 0) {
    setErrors(newErrors);
    return;
  }

  setErrors({});

  try {
    const response = await fetch("/api/events", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        eventName,
        eventVenue,
        eventDate,
        budget: Number(budget),
        description,
        requirements,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Submission failed");
    }

    alert("Event request submitted successfully!");
     setEventName("");
  setEventVenue("");
  setEventDate("");
  setBudget("");
  setDescription("");
  setRequirements("");
  setErrors({});
  } catch (error) {
    console.error(error);
    alert("Something went wrong. Please try again.");
  }
}


  return (
    <div className="flex justify-center">
      <form
        onSubmit={handleSubmit}
        className="
          w-[720px]
          bg-white/80
          backdrop-blur-xl
          rounded-2xl
          shadow-[0_20px_60px_rgba(0,0,0,0.12)]
          border border-white/40
          p-10
        "
      >
        <h2 className="text-3xl font-semibold text-[#1E2A5A]">
          Event Registration Request
        </h2>

        <p className="text-[15px] text-slate-500 mt-2 mb-8">
          Submit an event request for approval by the club authority.
        </p>

        {/* BASIC INFO */}
        <div className="space-y-5">
          <div>
            <input
              type="text"
              placeholder="Event Name"
              value={eventName}
              onChange={(e) => setEventName(e.target.value)}
              className="w-full border border-gray-300 rounded-md p-3 mb-4 
             text-gray-900 placeholder-gray-400"
            />
            {errors.eventName && (
              <p className="text-red-500 text-sm mt-1">{errors.eventName}</p>
            )}
          </div>

          <div>
            <input
              type="text"
              placeholder="Event Venue"
              value={eventVenue}
              onChange={(e) => setEventVenue(e.target.value)}
              className="w-full border border-gray-300 rounded-md p-3 mb-4 
             text-gray-900 placeholder-gray-400"
            />
            {errors.eventVenue && (
              <p className="text-red-500 text-sm mt-1">{errors.eventVenue}</p>
            )}
          </div>
        </div>

        {/* DATE + BUDGET */}
        <div className="grid grid-cols-2 gap-6 mt-8">
          <div>
            <label className="text-sm font-medium text-slate-600 mb-2 block">
              Time Slot Required
            </label>
            <input
              type="date"
              value={eventDate}
              onChange={(e) => setEventDate(e.target.value)}
              className="w-full rounded-lg border px-4 py-3 text-gray-900 placeholder-gray-400"
            />
            {errors.eventDate && (
              <p className="text-red-500 text-sm mt-1">{errors.eventDate}</p>
            )}
          </div>

          <div>
            <label className="text-sm font-medium text-slate-600 mb-2 block">
              Expected Budget
            </label>
            <input
              type="number"
              min="0"
              placeholder="₹ Expected Budget"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              className="w-full rounded-lg border px-4 py-3 text-gray-900 placeholder-gray-400"
            />
            {errors.budget && (
              <p className="text-red-500 text-sm mt-1">{errors.budget}</p>
            )}
          </div>
        </div>

        {/* DESCRIPTIONS */}
        <div className="space-y-5 mt-8">
          <div>
            <textarea
              placeholder="Short Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full border rounded-md p-3 mb-4
             text-gray-900 placeholder-gray-400"
            />
            {errors.description && (
              <p className="text-red-500 text-sm mt-1">{errors.description}</p>
            )}
          </div>

          <textarea
            placeholder="Requirements / Equipment Needed"
            value={requirements}
            onChange={(e) => setRequirements(e.target.value)}
            rows={3}
            className="w-full border rounded-md p-3 mb-4
             text-gray-900 placeholder-gray-400"
          />
        </div>

       {/* FILE UPLOAD */}
          <div className="
  mt-8
  rounded-xl
  border-2 border-dashed border-blue-200
  bg-blue-50/40
  p-8
  text-center
">
  <p className="text-sm text-slate-600 mb-3">
    Attach Document (PDF, DOC up to 5MB)
  </p>

  <label
    htmlFor="fileUpload"
    className="inline-flex items-center gap-2 px-4 py-2 bg-white border rounded-md cursor-pointer text-blue-600 shadow-sm"
  >
    📎 Choose File
  </label>

  <input id="fileUpload" type="file" className="hidden" />
</div>

        {/* BUTTONS */}
        <div className="flex justify-end gap-4 mt-10">
          <button type="button" className="px-6 py-2 border rounded-lg text-gray-700 placeholder-gray-400">
            Cancel
          </button>
          <button
            type="submit"
            className="px-6 py-2 bg-blue-600 text-white rounded-lg"
          >
            Submit Request
          </button>
        </div>
      </form>
    </div>
  );
}
