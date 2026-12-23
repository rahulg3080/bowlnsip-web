import mongoose, { Schema, models } from "mongoose";

const InquirySchema = new Schema(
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
    estimatedVolume: { type: String, default: "" }, // e.g., "50 bowls/day" or "250 sq ft kiosk"
    notes: { type: String, default: "" },
    status: {
      type: String,
      enum: ["new", "contacted", "approved", "closed"],
      default: "new",
    },
  },
  { timestamps: true }
);

export default models.Inquiry || mongoose.model("Inquiry", InquirySchema);