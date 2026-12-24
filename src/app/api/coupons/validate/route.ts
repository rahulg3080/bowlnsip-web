import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Coupon from "@/models/Coupon";

export async function GET() {
  try {
    await connectDB();
    const coupons = await Coupon.find().sort({ createdAt: -1 }).lean();
    return NextResponse.json(coupons);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to load coupons." }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    await connectDB();
    const body = await req.json();
    const {
      code,
      description,
      discountType,
      discountValue,
      minOrderAmount,
      maxDiscount,
      expiresAt,
      usageLimit,
      isActive,
    } = body;

    if (!code || !discountType || !discountValue || !expiresAt) {
      return NextResponse.json(
        { error: "Code, discount type, value, and expiry date are required." },
        { status: 400 }
      );
    }

    const coupon = await Coupon.create({
      code: String(code).trim().toUpperCase(),
      description: description || "",
      discountType,
      discountValue: Number(discountValue),
      minOrderAmount: Number(minOrderAmount) || 0,
      maxDiscount: Number(maxDiscount) || 0,
      expiresAt: new Date(expiresAt),
      usageLimit: Number(usageLimit) || 0,
      isActive: isActive !== false,
    });

    return NextResponse.json(coupon, { status: 201 });
  } catch (err: any) {
    if (err?.code === 11000) {
      return NextResponse.json({ error: "Coupon code already exists." }, { status: 409 });
    }
    console.error(err);
    return NextResponse.json({ error: "Failed to create coupon." }, { status: 500 });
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
    console.error(err);
    return NextResponse.json({ error: "Failed to delete coupon." }, { status: 500 });
  }
}