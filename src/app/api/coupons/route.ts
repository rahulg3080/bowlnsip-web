import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Coupon from "@/models/Coupon";

export async function GET() {
  try {
    await connectDB();
    const coupons = await Coupon.find().sort({ createdAt: -1 }).lean();
    return NextResponse.json(coupons);
  } catch (err) {
    console.error("GET /api/coupons error:", err);
    return NextResponse.json({ error: "Failed to load coupons." }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    await connectDB();
    const body = await req.json();
    const {
      code,
      discountType = "percent",
      discountValue,
      expiresAt,
      minOrder = 0,
      maxDiscount = 0,
      usageLimit = 0,
      description = "",
    } = body;

    if (!code?.trim() || !discountValue) {
      return NextResponse.json(
        { error: "Coupon code and discount value are required." },
        { status: 400 }
      );
    }

    const coupon = await Coupon.create({
      code: String(code).trim().toUpperCase(),
      discountType,
      discountValue: Number(discountValue),
      expiresAt: expiresAt ? new Date(expiresAt) : undefined,
      minOrder: Number(minOrder || 0),
      maxDiscount: Number(maxDiscount || 0),
      usageLimit: Number(usageLimit || 0),
      usedCount: 0,
      description: String(description || "").trim(),
      isActive: true,
    });

    return NextResponse.json(coupon, { status: 201 });
  } catch (err) {
    console.error("POST /api/coupons error:", err);
    return NextResponse.json(
      { error: "Failed to create coupon (code may already exist)." },
      { status: 500 }
    );
  }
}

export async function DELETE(req: Request) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json({ error: "Coupon id is required." }, { status: 400 });
    }
    await Coupon.findByIdAndDelete(id);
    return NextResponse.json({ deleted: true });
  } catch (err) {
    console.error("DELETE /api/coupons error:", err);
    return NextResponse.json({ error: "Failed to delete coupon." }, { status: 500 });
  }
}