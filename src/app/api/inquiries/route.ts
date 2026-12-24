import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Inquiry from "@/models/Inquiry";

export async function POST(req: Request) {
  try {
    await connectDB();
    const body = await req.json();
    const {
      type = "corporate_lunch",
      organizationName,
      contactName,
      email,
      phone,
      cityLocation = "",
      estimatedVolume = "",
      notes = "",
    } = body;

    if (
      !organizationName?.trim() ||
      !contactName?.trim() ||
      !email?.trim() ||
      !phone?.trim()
    ) {
      return NextResponse.json(
        {
          error:
            "Organization name, contact name, email, and phone are required.",
        },
        { status: 400 }
      );
    }

    const created = await Inquiry.create({
      type,
      organizationName: String(organizationName).trim(),
      contactName: String(contactName).trim(),
      email: String(email).trim().toLowerCase(),
      phone: String(phone).trim(),
      cityLocation: String(cityLocation || "").trim(),
      estimatedVolume: String(estimatedVolume || "").trim(),
      notes: String(notes || "").trim(),
      status: "new",
    });

    return NextResponse.json(
      {
        id: created._id,
        message: "Inquiry saved! Our team will contact you shortly.",
        inquiry: created,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("POST /api/inquiries error:", err);
    return NextResponse.json(
      { error: "Failed to save inquiry. Please try again." },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    await connectDB();
    const inquiries = await Inquiry.find().sort({ createdAt: -1 }).lean();
    return NextResponse.json(inquiries);
  } catch (err) {
    console.error("GET /api/inquiries error:", err);
    return NextResponse.json(
      { error: "Failed to load inquiries." },
      { status: 500 }
    );
  }
}