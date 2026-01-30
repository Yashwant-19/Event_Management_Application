import dbConnect from "@/lib/dbConnect";
import Event from "@/models/Event";
import { NextResponse } from "next/server";

export async function POST(req, { params }) {
  await dbConnect();
  const body = await req.json();

  await Event.findByIdAndUpdate(params.id, {
    $push: {
      comments: body,
    },
  });

  return NextResponse.json({ success: true });
}
