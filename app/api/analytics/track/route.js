import { NextResponse } from "next/server";
import { z } from "zod";
import connectMongo from "@/lib/mongoose";
import Visitor from "@/model/visitor";

const trackSchema = z.object({
  ip: z.string().max(50).optional().default("unknown"),
  userAgent: z.string().max(200).optional().default(""),
  page: z.string().max(300),
});

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ success: false }, { status: 400 });
  }

  const validation = trackSchema.safeParse(body);
  if (!validation.success) {
    return NextResponse.json({ success: false }, { status: 400 });
  }

  try {
    await connectMongo();
    await Visitor.create(validation.data);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Analytics track failed:", error);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}
