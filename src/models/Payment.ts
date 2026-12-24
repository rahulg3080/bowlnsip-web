import mongoose, { Schema, models } from "mongoose";

const PaymentSchema = new Schema(
  {
    orderId: { type: Schema.Types.ObjectId, ref: "Order", required: true },
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    orderNumber: { type: String, required: true },
    amount: { type: Number, required: true },
    currency: { type: String, default: "INR" },
    paymentMethod: {
      type: String,
      enum: ["UPI", "CARD", "COD", "NETBANKING"],
      default: "UPI",
    },
    paymentStatus: {
      type: String,
      enum: ["pending", "paid", "failed", "refunded"],
      default: "pending",
    },
    transactionRef: { type: String, default: "" },
    gatewayResponse: { type: Schema.Types.Mixed, default: {} },
    paidAt: { type: Date },
  },
  { timestamps: true }
);

export default models.Payment || mongoose.model("Payment", PaymentSchema);