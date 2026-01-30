import dbConnect from "@/lib/dbConnect";
import Event from "@/models/Event";
import { NextResponse } from "next/server";

export async function POST(_, { params }) {
  await dbConnect();

  await Event.findByIdAndUpdate(params.id, {
    status: "verified",
    verifiedAt: new Date(),
    verifiedBy: "verifier",
  });

  return NextResponse.json({ success: true });
}
