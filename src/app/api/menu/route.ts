import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { MenuItem } from "@/lib/models";

export async function GET() {
  await connectDB();
  const items = await MenuItem.find({ isAvailable: true }).sort({ category: 1, name: 1 }).lean();
  return NextResponse.json(items);
}

export async function POST(req: Request) {
  await connectDB();
  const body = await req.json();
  const created = await MenuItem.create(body);
  return NextResponse.json(created, { status: 201 });
}
