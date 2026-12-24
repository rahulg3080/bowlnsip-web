import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

const MONGODB_URI = process.env.MONGODB_URI;
if (!MONGODB_URI) {
  console.error("Missing MONGODB_URI in .env.local");
  process.exit(1);
}

const User =
  mongoose.models.User ||
  mongoose.model(
    "User",
    new mongoose.Schema(
      {
        name: String,
        phone: { type: String, unique: true },
        email: String,
        userType: String,
        companyName: String,
        addresses: [
          {
            label: String,
            addressLine: String,
            city: String,
            state: String,
          },
        ],
        totalOrders: { type: Number, default: 0 },
      },
      { timestamps: true }
    )
  );

const Order =
  mongoose.models.Order ||
  mongoose.model(
    "Order",
    new mongoose.Schema(
      {
        orderNumber: { type: String, unique: true },
        userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
        paymentId: { type: mongoose.Schema.Types.ObjectId, ref: "Payment" },
        customerName: String,
        customerPhone: String,
        deliveryAddress: String,
        orderType: String,
        items: Array,
        subtotal: Number,
        discount: Number,
        couponCode: String,
        gstType: String,
        cgst: Number,
        sgst: Number,
        igst: Number,
        totalGst: Number,
        totalAmount: Number,
        orderStatus: String,
      },
      { timestamps: true }
    )
  );

const Payment =
  mongoose.models.Payment ||
  mongoose.model(
    "Payment",
    new mongoose.Schema(
      {
        orderId: { type: mongoose.Schema.Types.ObjectId, ref: "Order" },
        userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
        orderNumber: String,
        amount: Number,
        currency: String,
        paymentMethod: String,
        paymentStatus: String,
        transactionRef: String,
        paidAt: Date,
      },
      { timestamps: true }
    )
  );

const Subscription =
  mongoose.models.Subscription ||
  mongoose.model(
    "Subscription",
    new mongoose.Schema(
      {
        userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
        subscriptionType: String,
        companyName: String,
        planName: String,
        frequency: String,
        mealsPerDelivery: Number,
        bowlSizeSlug: String,
        preferredDays: [String],
        preferredTimeSlot: String,
        deliveryAddress: String,
        pricePerCycle: Number,
        dietaryNotes: String,
        startDate: Date,
        status: String,
      },
      { timestamps: true }
    )
  );

async function run() {
  await mongoose.connect(MONGODB_URI);

  // 1. Sample Individual User
  const user = await User.findOneAndUpdate(
    { phone: "9876543210" },
    {
      $set: {
        name: "Aarav Sharma",
        email: "aarav@example.com",
        userType: "individual",
        addresses: [
          {
            label: "Office",
            addressLine: "Tower B, Sector 62, Noida",
            city: "Noida",
            state: "Uttar Pradesh",
          },
        ],
      },
      $setOnInsert: { totalOrders: 1 },
    },
    { upsert: true, new: true }
  );

  // 2. Sample Order (₹200 bowl + 5% GST = ₹210)
  const order = await Order.findOneAndUpdate(
    { orderNumber: "BNS-SAMPLE-001" },
    {
      $setOnInsert: {
        orderNumber: "BNS-SAMPLE-001",
        userId: user._id,
        customerName: user.name,
        customerPhone: user.phone,
        deliveryAddress: "Tower B, Sector 62, Noida",
        orderType: "delivery",
        items: [
          {
            name: "Bowl #1",
            size: "Regular Bowl (200 gm)",
            details: ["Baby spinach", "Fresh paneer cubes", "Cherry tomatoes", "Sliced cucumbers", "Balsamic vinaigrette"],
            qty: 1,
            unitPrice: 200,
          },
        ],
        subtotal: 200,
        discount: 0,
        couponCode: "",
        gstType: "intra",
        cgst: 5,
        sgst: 5,
        igst: 0,
        totalGst: 10,
        totalAmount: 210,
        orderStatus: "placed",
      },
    },
    { upsert: true, new: true }
  );

  // 3. Sample Payment linked to Order & User
  const payment = await Payment.findOneAndUpdate(
    { orderNumber: "BNS-SAMPLE-001" },
    {
      $setOnInsert: {
        orderId: order._id,
        userId: user._id,
        orderNumber: "BNS-SAMPLE-001",
        amount: 210,
        currency: "INR",
        paymentMethod: "UPI",
        paymentStatus: "paid",
        transactionRef: "TXN-SAMPLE-001",
        paidAt: new Date(),
      },
    },
    { upsert: true, new: true }
  );

  order.paymentId = payment._id;
  await order.save();

  // 4. Sample Corporate Subscription
  await Subscription.findOneAndUpdate(
    { userId: user._id, planName: "Corporate Weekly Team Lunch" },
    {
      $setOnInsert: {
        userId: user._id,
        subscriptionType: "corporate",
        companyName: "TechCorp Noida",
        planName: "Corporate Weekly Team Lunch",
        frequency: "weekly",
        mealsPerDelivery: 15,
        bowlSizeSlug: "regular-200gm",
        preferredDays: ["Mon", "Wed", "Fri"],
        preferredTimeSlot: "1:00 PM - 1:30 PM",
        deliveryAddress: "Candor TechSpace, Sector 62, Noida",
        pricePerCycle: 9000,
        dietaryNotes: "5 vegan, 10 paneer options",
        startDate: new Date(),
        status: "active",
      },
    },
    { upsert: true, new: true }
  );

  console.log("Created/verified collections: users, orders, payments, subscriptions.");
  await mongoose.disconnect();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});