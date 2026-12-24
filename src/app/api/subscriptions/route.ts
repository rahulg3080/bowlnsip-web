import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import User from "@/models/user";
import Subscription from "@/models/Subscription";

export async function POST(req: Request) {
  try {
    await connectDB();
    const body = await req.json();
    const {
      name,
      phone,
      email,
      subscriptionType,
      companyName,
      planName,
      frequency,
      mealsPerDelivery,
      bowlSizeSlug,
      preferredDays,
      preferredTimeSlot,
      deliveryAddress,
      pricePerCycle,
      dietaryNotes,
      startDate,
    } = body;

    if (!name || !phone || !planName || !deliveryAddress || !pricePerCycle || !startDate) {
      return NextResponse.json(
        { error: "Missing required subscription fields." },
        { status: 400 }
      );
    }

    const user = await User.findOneAndUpdate(
      { phone: String(phone).trim() },
      {
        $set: {
          name: String(name).trim(),
          email: email || "",
          userType: subscriptionType === "corporate" ? "corporate" : "individual",
          companyName: companyName || "",
        },
      },
      { upsert: true, new: true }
    );

    const subscription = await Subscription.create({
      userId: user._id,
      subscriptionType,
      companyName: companyName || "",
      planName,
      frequency,
      mealsPerDelivery: Number(mealsPerDelivery) || 1,
      bowlSizeSlug: bowlSizeSlug || "regular-200gm",
      preferredDays: preferredDays || [],
      preferredTimeSlot: preferredTimeSlot || "12:30 PM - 1:30 PM",
      deliveryAddress,
      pricePerCycle: Number(pricePerCycle),
      dietaryNotes: dietaryNotes || "",
      startDate: new Date(startDate),
      status: "active",
    });

    return NextResponse.json(subscription, { status: 201 });
  } catch (err) {
    console.error("POST /api/subscriptions error:", err);
    return NextResponse.json(
      { error: "Failed to create subscription." },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    await connectDB();
    const subs = await Subscription.find()
      .populate("userId", "name phone email userType companyName")
      .sort({ createdAt: -1 })
      .lean();
    return NextResponse.json(subs);
  } catch (err) {
    console.error("GET /api/subscriptions error:", err);
    return NextResponse.json(
      { error: "Failed to fetch subscriptions." },
      { status: 500 }
    );
  }
}