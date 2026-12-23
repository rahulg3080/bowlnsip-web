import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { Coupon } from "@/lib/models";

export async function POST(req: Request) {
  await connectDB();
  const { code, subtotal } = await req.json();
  const coupon = await Coupon.findOne({ code: code?.toUpperCase(), isActive: true });
  if (!coupon) return NextResponse.json({ error: "Invalid coupon code" }, { status: 404 });
  if (subtotal < coupon.minOrderAmount) {
    return NextResponse.json({ error: `Minimum order ₹${coupon.minOrderAmount} required` }, { status: 400 });
  }
  const discount =
    coupon.discountType === "percentage"
      ? Math.min((subtotal * coupon.discountValue) / 100, coupon.maxDiscount || Infinity)
      : coupon.discountValue;

  return NextResponse.json({ code: coupon.code, discount: Math.round(discount) });
}
