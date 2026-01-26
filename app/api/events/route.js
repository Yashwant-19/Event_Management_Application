import dbConnect from "@/lib/dbConnect";
import Event from "@/models/Event";
import { NextResponse } from "next/server";

// POST: Handle new event registrations
export async function POST(req) {
  try {
    await dbConnect();
    const body = await req.json();

    // Create the record in MongoDB
    const newEvent = await Event.create(body);

    return NextResponse.json({ success: true, data: newEvent }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}

// GET: Fetch all events (for your own testing)
export async function GET() {
  try {
    await dbConnect();
    const events = await Event.find({}).sort({ submittedAt: -1 });
    return NextResponse.json({ success: true, data: events }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
