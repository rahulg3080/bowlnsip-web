import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { Inventory } from "@/lib/models";

export async function GET() {
  await connectDB();
  const rows = await Inventory.find().sort({ category: 1, itemName: 1 }).lean();
  return NextResponse.json(rows);
}

export async function PATCH(req: Request) {
  await connectDB();
  const { id, stockQty, reorderLevel } = await req.json();
  const updated = await Inventory.findByIdAndUpdate(
    id,
    { $set: { stockQty, reorderLevel, lastRestockedAt: new Date() } },
    { new: true }
  );
  return NextResponse.json(updated);
}
