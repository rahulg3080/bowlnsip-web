import mongoose, { Schema, models } from "mongoose";

const StoreInventorySchema = new Schema(
  {
    storeId: {
      type: Schema.Types.ObjectId,
      ref: "Store",
      required: true,
      index: true,
    },
    menuItemId: {
      type: Schema.Types.ObjectId,
      ref: "MenuItem",
      required: true,
      index: true,
    },
    stockQty: { type: Number, required: true, default: 0, min: 0 },
    isAvailable: { type: Boolean, default: true },
  },
  { timestamps: true }
);

StoreInventorySchema.index({ storeId: 1, menuItemId: 1 }, { unique: true });

export default models.StoreInventory ||
  mongoose.model("StoreInventory", StoreInventorySchema);