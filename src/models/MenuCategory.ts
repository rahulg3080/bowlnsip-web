import mongoose, { Schema, models } from "mongoose";

const MenuCategorySchema = new Schema(
  {
    name: { type: String, required: true }, // e.g., "1. Choose Your Base"
    slug: { type: String, required: true, unique: true }, // e.g., "base"
    kind: {
      type: String,
      enum: ["builder", "addon"],
      default: "builder",
    },
    description: { type: String, default: "" },
    sortOrder: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default models.MenuCategory ||
  mongoose.model("MenuCategory", MenuCategorySchema);