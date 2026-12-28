import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Store from "@/models/Store";

export async function GET() {
  try {
    await connectDB();
    const stores = await Store.find({ isActive: true }).sort({ name: 1 }).lean();
    return NextResponse.json(stores);
  } catch (err) {
    console.error("GET /api/stores error:", err);
    return NextResponse.json({ error: "Failed to load stores." }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    await connectDB();
    const { name, code, city, address = "" } = await req.json();
    if (!name?.trim() || !code?.trim() || !city?.trim()) {
      return NextResponse.json(
        { error: "Store name, code, and city are required." },
        { status: 400 }
      );
    }

    const store = await Store.create({
      name: name.trim(),
      code: code.trim().toUpperCase(),
      city: city.trim(),
      address: address.trim(),
      isActive: true,
    });

    return NextResponse.json(store, { status: 201 });
  } catch (err) {
    console.error("POST /api/stores error:", err);
    return NextResponse.json({ error: "Failed to create store." }, { status: 500 });
  }
}