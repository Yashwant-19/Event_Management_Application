import dbConnect from "@/lib/dbConnect";
import Event from "@/models/Event";
import { NextResponse } from "next/server";

// POST: Handle new event registrations
export async function POST(req) {
  try {
    await dbConnect();
    const body = await req.json();

    const newEvent = await Event.create(body);

    return NextResponse.json(
      { success: true, data: newEvent },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 400 }
    );
  }
}

// GET: Fetch events (optionally filtered by status)
export async function GET(req) {
  try {
    await dbConnect();

    const { searchParams } = new URL(req.url);
    const status = searchParams.get("status");

    const filter = status ? { status } : {};

    const events = await Event.find(filter).sort({ submittedAt: -1 });

    return NextResponse.json(
      { success: true, data: events },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

