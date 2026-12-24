import { NextResponse } from "next/server";
import crypto from "crypto";

export async function POST(req: Request) {
  try {
    const isLive = process.env.ENABLE_LIVE_RAZORPAY === "true";
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    } = await req.json();

    // Guard flag: auto-verify in dummy mode
    if (!isLive) {
      return NextResponse.json({
        verified: true,
        mode: "dummy",
        paymentId: razorpay_payment_id || `pay_dummy_${Date.now()}`,
      });
    }

    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    if (!keySecret) {
      return NextResponse.json(
        { error: "Razorpay secret not configured." },
        { status: 500 }
      );
    }

    const generatedSignature = crypto
      .createHmac("sha256", keySecret)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");

    const isValid = generatedSignature === razorpay_signature;

    if (!isValid) {
      return NextResponse.json(
        { verified: false, error: "Invalid payment signature." },
        { status: 400 }
      );
    }

    return NextResponse.json({
      verified: true,
      mode: "live",
      paymentId: razorpay_payment_id,
    });
  } catch (err) {
    console.error("POST /api/razorpay/verify error:", err);
    return NextResponse.json(
      { error: "Payment verification failed." },
      { status: 500 }
    );
  }
}