import mongoose, { Schema, models } from "mongoose";

const MenuItemSchema = new Schema(
  {
    name: { type: String, required: true },
    categoryId: {
      type: Schema.Types.ObjectId,
      ref: "MenuCategory",
      required: true,
    },
    price: { type: Number, default: 0 },
    unit: { type: String, default: "included" },
    imageUrl: { type: String, default: "" },
    sortOrder: { type: Number, default: 0 },
    isAvailable: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default models.MenuItem || mongoose.model("MenuItem", MenuItemSchema);