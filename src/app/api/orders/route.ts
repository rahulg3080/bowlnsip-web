import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";
import Order from "@/models/Order";
import Payment from "@/models/Payment";
import Coupon from "@/models/Coupon";

export async function POST(req: Request) {
  try {
    await connectDB();
    const body = await req.json();
    const {
      customerName,
      customerPhone,
      customerEmail,
      deliveryAddress,
      companyName,
      userType = "individual",
      orderType = "delivery",
      items,
      subtotal,
      discount = 0,
      couponCode = "",
      gstType = "intra",
      cgst = 0,
      sgst = 0,
      igst = 0,
      totalGst = 0,
      totalAmount,
      paymentMethod = "UPI",
    } = body;

    if (!customerName || !customerPhone || !deliveryAddress || !items?.length) {
      return NextResponse.json(
        { error: "Name, phone, delivery address, and at least one item are required." },
        { status: 400 }
      );
    }

    // 1. Upsert User in `users` collection
    const user = await User.findOneAndUpdate(
      { phone: String(customerPhone).trim() },
      {
        $set: {
          name: String(customerName).trim(),
          email: customerEmail || "",
          userType,
          companyName: companyName || "",
        },
        $addToSet: {
          addresses: {
            label: userType === "corporate" ? "Office" : "Primary",
            addressLine: deliveryAddress,
          },
        },
        $inc: { totalOrders: 1 },
      },
      { upsert: true, new: true }
    );

    // 2. Generate Order Number & Create Order in `orders` collection
    const orderNumber = `BNS-${Date.now().toString().slice(-6)}`;
    const order = await Order.create({
      orderNumber,
      userId: user._id,
      customerName,
      customerPhone,
      deliveryAddress,
      orderType,
      items,
      subtotal,
      discount,
      couponCode,
      gstType,
      cgst,
      sgst,
      igst,
      totalGst,
      totalAmount,
      orderStatus: "placed",
    });

    // 3. Create Payment record in `payments` collection
    const payment = await Payment.create({
      orderId: order._id,
      userId: user._id,
      orderNumber,
      amount: totalAmount,
      paymentMethod,
      paymentStatus: paymentMethod === "COD" ? "pending" : "paid",
      transactionRef: `TXN-${Date.now()}`,
      paidAt: paymentMethod === "COD" ? undefined : new Date(),
    });

    // Link paymentId back onto Order
    order.paymentId = payment._id;
    await order.save();

    // Increment coupon usage count if applied
    if (couponCode) {
      await Coupon.updateOne(
        { code: String(couponCode).trim().toUpperCase() },
        { $inc: { usedCount: 1 } }
      );
    }

    return NextResponse.json(
      {
        orderNumber: order.orderNumber,
        orderId: order._id,
        userId: user._id,
        paymentId: payment._id,
        totalAmount: order.totalAmount,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("POST /api/orders error:", err);
    return NextResponse.json(
      { error: "Failed to place order." },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    await connectDB();
    const orders = await Order.find()
      .populate("userId", "name phone email userType companyName")
      .populate("paymentId", "paymentMethod paymentStatus amount transactionRef")
      .sort({ createdAt: -1 })
      .lean();
    return NextResponse.json(orders);
  } catch (err) {
    console.error("GET /api/orders error:", err);
    return NextResponse.json(
      { error: "Failed to fetch orders." },
      { status: 500 }
    );
  }
}