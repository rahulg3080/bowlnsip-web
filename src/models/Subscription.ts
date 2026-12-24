import mongoose, { Schema, models } from "mongoose";

const SubscriptionSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    subscriptionType: {
      type: String,
      enum: ["individual", "corporate"],
      required: true,
    },
    companyName: { type: String, default: "" },
    planName: { type: String, required: true }, // e.g., "Weekly 5-Day Lunch Plan"
    frequency: {
      type: String,
      enum: ["daily", "weekly", "monthly"],
      default: "weekly",
    },
    mealsPerDelivery: { type: Number, default: 1 },
    bowlSizeSlug: { type: String, default: "regular-200gm" },
    preferredDays: [{ type: String }], // e.g., ["Mon", "Wed", "Fri"]
    preferredTimeSlot: { type: String, default: "12:30 PM - 1:30 PM" },
    deliveryAddress: { type: String, required: true },
    pricePerCycle: { type: Number, required: true },
    dietaryNotes: { type: String, default: "" },
    startDate: { type: Date, required: true },
    endDate: { type: Date },
    status: {
      type: String,
      enum: ["active", "paused", "cancelled", "expired"],
      default: "active",
    },
  },
  { timestamps: true }
);

export default models.Subscription ||
  mongoose.model("Subscription", SubscriptionSchema);