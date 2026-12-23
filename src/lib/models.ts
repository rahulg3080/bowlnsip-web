import mongoose, { Schema, models } from "mongoose";

const CustomerSchema = new Schema(
  {
    name: { type: String, required: true },
    phone: { type: String, required: true, unique: true },
    email: String,
    addresses: [{ label: String, street: String, city: String, pincode: String }],
    loyaltyPoints: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const MenuItemSchema = new Schema(
  {
    name: { type: String, required: true },
    category: {
      type: String,
      enum: ["base", "veggie", "protein", "crunch", "dressing", "dairy_hydration", "beverage", "bowl_size"],
      required: true,
    },
    description: String,
    price: { type: Number, required: true },
    unit: { type: String, default: "per serving" },
    imageUrl: String,
    isAvailable: { type: Boolean, default: true },
    inventoryItemId: { type: Schema.Types.ObjectId, ref: "Inventory" },
    nutrition: { calories: Number, protein: Number, carbs: Number },
  },
  { timestamps: true }
);

const InventorySchema = new Schema(
  {
    itemName: { type: String, required: true, unique: true },
    sku: String,
    category: String,
    stockQty: { type: Number, required: true, default: 0 },
    unit: { type: String, default: "gm" },
    reorderLevel: { type: Number, default: 500 },
    supplier: String,
    lastRestockedAt: Date,
  },
  { timestamps: true }
);

const CouponSchema = new Schema(
  {
    code: { type: String, required: true, unique: true, uppercase: true },
    discountType: { type: String, enum: ["percentage", "flat"], required: true },
    discountValue: { type: Number, required: true },
    minOrderAmount: { type: Number, default: 0 },
    maxDiscount: Number,
    validFrom: Date,
    validUntil: Date,
    usageLimit: { type: Number, default: 1000 },
    usedCount: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const CampaignSchema = new Schema(
  {
    title: { type: String, required: true },
    bannerText: { type: String, required: true },
    couponCode: String,
    ctaLink: { type: String, default: "/menu" },
    isActive: { type: Boolean, default: true },
    startDate: Date,
    endDate: Date,
  },
  { timestamps: true }
);

const OrderSchema = new Schema(
  {
    orderNumber: { type: String, required: true, unique: true },
    customerId: { type: Schema.Types.ObjectId, ref: "Customer" },
    customerName: { type: String, required: true },
    customerPhone: { type: String, required: true },
    orderType: { type: String, enum: ["delivery", "takeaway", "dine_in"], default: "delivery" },
    deliveryAddress: String,
    items: [
      {
        name: String,
        size: String,
        details: [String],
        qty: { type: Number, default: 1 },
        unitPrice: Number,
      },
    ],
    subtotal: { type: Number, required: true },
    discount: { type: Number, default: 0 },
    couponCode: String,
    totalAmount: { type: Number, required: true },
    paymentMethod: { type: String, enum: ["UPI", "CARD", "COD"], default: "UPI" },
    paymentStatus: { type: String, enum: ["pending", "paid"], default: "paid" },
    kitchenStatus: {
      type: String,
      enum: ["queued", "prepping", "ready", "handed_over"],
      default: "queued",
    },
    deliveryStatus: {
      type: String,
      enum: ["not_assigned", "assigned", "out_for_delivery", "delivered"],
      default: "not_assigned",
    },
    deliveryPartnerName: String,
  },
  { timestamps: true }
);

export const Customer = models.Customer || mongoose.model("Customer", CustomerSchema);
export const MenuItem = models.MenuItem || mongoose.model("MenuItem", MenuItemSchema);
export const Inventory = models.Inventory || mongoose.model("Inventory", InventorySchema);
export const Coupon = models.Coupon || mongoose.model("Coupon", CouponSchema);
export const Campaign = models.Campaign || mongoose.model("Campaign", CampaignSchema);
export const Order = models.Order || mongoose.model("Order", OrderSchema);
