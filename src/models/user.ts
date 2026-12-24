import mongoose, { Schema, models } from "mongoose";

const UserSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, unique: true, trim: true },
    email: { type: String, default: "", trim: true, lowercase: true },
    userType: {
      type: String,
      enum: ["individual", "corporate"],
      default: "individual",
    },
    companyName: { type: String, default: "" },
    gstin: { type: String, default: "" },
    addresses: [
      {
        label: { type: String, default: "Office / Home" },
        addressLine: { type: String, required: true },
        sectorArea: { type: String, default: "" },
        city: { type: String, default: "Noida" },
        state: { type: String, default: "Uttar Pradesh" },
        pincode: { type: String, default: "" },
      },
    ],
    totalOrders: { type: Number, default: 0 },
    loyaltyPoints: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default models.User || mongoose.model("User", UserSchema);