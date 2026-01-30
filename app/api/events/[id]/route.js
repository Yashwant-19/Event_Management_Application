import dbConnect from "@/lib/dbConnect";
import Event from "@/models/Event";
import { NextResponse } from "next/server";

export async function GET(_, { params }) {
  await dbConnect();
  const event = await Event.findById(params.id);
  return NextResponse.json({ data: event });
}
