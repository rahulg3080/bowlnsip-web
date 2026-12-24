import { NextResponse } from "next/server";
import Razorpay from "razorpay";

export async function POST(req: Request) {
  try {
    const { amount, receipt } = await req.json();
    const isLive = process.env.ENABLE_LIVE_RAZORPAY === "true";

    // Guard flag: stop money transfer and return a simulated order
    if (!isLive) {
      return NextResponse.json({
        mode: "dummy",
        orderId: `order_dummy_${Date.now()}`,
        amount: Math.round(Number(amount) * 100),
        currency: "INR",
        keyId: process.env.RAZORPAY_KEY_ID || "rzp_test_BowlNSipDummyKey123",
      });
    }

    const keyId = process.env.RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;

    if (!keyId || !keySecret) {
      return NextResponse.json(
        { error: "Razorpay keys are not configured." },
        { status: 500 }
      );
    }

    const razorpay = new Razorpay({
      key_id: keyId,
      key_secret: keySecret,
    });

    const razorpayOrder = await razorpay.orders.create({
      amount: Math.round(Number(amount) * 100), // INR to paise
      currency: "INR",
      receipt: receipt || `bns_${Date.now()}`,
      notes: {
        brand: "Bowl & Sip Co.",
        location: "Sector 62, Noida",
      },
    });

    return NextResponse.json({
      mode: "live",
      orderId: razorpayOrder.id,
      amount: razorpayOrder.amount,
      currency: razorpayOrder.currency,
      keyId,
    });
  } catch (err) {
    console.error("POST /api/razorpay/create-order error:", err);
    return NextResponse.json(
      { error: "Failed to initialize Razorpay order." },
      { status: 500 }
    );
  }
}