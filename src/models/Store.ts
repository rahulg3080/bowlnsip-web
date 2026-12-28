import mongoose, { Schema, models } from "mongoose";

const StoreSchema = new Schema(
  {
    name: { type: String, required: true, trim: true }, // e.g., "Noida Sector 62"
    code: { type: String, required: true, unique: true, uppercase: true, trim: true }, // e.g., "NOIDA-62"
    city: { type: String, required: true, trim: true },
    address: { type: String, default: "", trim: true },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default models.Store || mongoose.model("Store", StoreSchema);