import mongoose, { Schema, models } from "mongoose";

const CouponSchema = new Schema(
  {
    code: { type: String, required: true, unique: true, uppercase: true, trim: true },
    description: { type: String, default: "" },
    discountType: {
      type: String,
      enum: ["percent", "flat"],
      required: true,
    },
    discountValue: { type: Number, required: true }, // e.g., 15 for 15% or 50 for ₹50
    minOrderAmount: { type: Number, default: 0 }, // Minimum subtotal required
    maxDiscount: { type: Number, default: 0 }, // 0 = no cap
    expiresAt: { type: Date, required: true },
    usageLimit: { type: Number, default: 0 }, // 0 = unlimited
    usedCount: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default models.Coupon || mongoose.model("Coupon", CouponSchema);