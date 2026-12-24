import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

const MONGODB_URI = process.env.MONGODB_URI;
if (!MONGODB_URI) {
  console.error("Missing MONGODB_URI in .env.local");
  process.exit(1);
}

const Inquiry =
  mongoose.models.Inquiry ||
  mongoose.model(
    "Inquiry",
    new mongoose.Schema(
      {
        type: {
          type: String,
          enum: ["corporate_lunch", "it_park_tieup", "franchise"],
          required: true,
        },
        organizationName: { type: String, required: true },
        contactName: { type: String, required: true },
        email: { type: String, required: true },
        phone: { type: String, required: true },
        cityLocation: { type: String, default: "" },
        estimatedVolume: { type: String, default: "" },
        notes: { type: String, default: "" },
        status: {
          type: String,
          enum: ["new", "contacted", "approved", "closed"],
          default: "new",
        },
      },
      { timestamps: true }
    )
  );

async function run() {
  await mongoose.connect(MONGODB_URI);

  await Inquiry.findOneAndUpdate(
    { organizationName: "Sector 62 Tech Hub", type: "corporate_lunch" },
    {
      $setOnInsert: {
        type: "corporate_lunch",
        organizationName: "Sector 62 Tech Hub",
        contactName: "Priya Nair",
        email: "priya.nair@example.com",
        phone: "9811001122",
        cityLocation: "Tower A, Candor TechSpace, Sector 62, Noida",
        estimatedVolume: "40 bowls/day (Weekly)",
        notes: "Mon & Wed, 1:00 PM — 10 vegan bowls, 30 paneer bowls",
        status: "new",
      },
    },
    { upsert: true, new: true }
  );

  await Inquiry.findOneAndUpdate(
    { organizationName: "Noida WorkHub Co-Working", type: "it_park_tieup" },
    {
      $setOnInsert: {
        type: "it_park_tieup",
        organizationName: "Noida WorkHub Co-Working",
        contactName: "Rohan Verma",
        email: "rohan.verma@example.com",
        phone: "9811002233",
        cityLocation: "Plot 12, Sector 62, Noida",
        estimatedVolume: "250 sq ft kiosk, 120 meals/day",
        notes: "Looking for self-pick salad & juice counter starting 8:00 AM",
        status: "new",
      },
    },
    { upsert: true, new: true }
  );

  await Inquiry.findOneAndUpdate(
    { organizationName: "GreenLeaf Retail Ventures", type: "franchise" },
    {
      $setOnInsert: {
        type: "franchise",
        organizationName: "GreenLeaf Retail Ventures",
        contactName: "Ankit Mehra",
        email: "ankit.mehra@example.com",
        phone: "9811003344",
        cityLocation: "Sector 135, Noida",
        estimatedVolume: "400 sq ft high-street store",
        notes: "Interested in launching a flagship outlet near corporate hubs",
        status: "new",
      },
    },
    { upsert: true, new: true }
  );

  console.log("Seeded corporate_lunch, it_park_tieup, and franchise inquiries successfully.");
  await mongoose.disconnect();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});