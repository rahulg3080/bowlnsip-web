import mongoose, { Schema, models } from "mongoose";

const BowlSizeSchema = new Schema(
  {
    name: { type: String, required: true }, // e.g., "Small Bowl (100 gm)"
    slug: { type: String, required: true, unique: true }, // e.g., "small-100gm"
    weightGrams: { type: Number, required: true }, // 100 or 200
    price: { type: Number, required: true }, // 100 or 200
    maxItems: { type: Number, required: true }, // 3 or 5
    sortOrder: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default models.BowlSize || mongoose.model("BowlSize", BowlSizeSchema);