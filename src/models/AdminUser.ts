import mongoose, { Schema, models } from "mongoose";

const AdminUserSchema = new Schema(
  {
    userId: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    name: { type: String, required: true, trim: true },
    passwordHash: { type: String, required: true }, // format: salt:derivedKeyHex
    role: { type: String, default: "admin" },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default models.AdminUser ||
  mongoose.model("AdminUser", AdminUserSchema);