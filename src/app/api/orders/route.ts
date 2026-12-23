import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { Order, Customer, Coupon } from "@/lib/models";

export async function GET() {
  await connectDB();
  const orders = await Order.find().sort({ createdAt: -1 }).limit(100).lean();
  return NextResponse.json(orders);
}

export async function POST(req: Request) {
  await connectDB();
  const body = await req.json();
  const orderNumber = `BNS-${Date.now().toString().slice(-6)}`;

  let customer = await Customer.findOne({ phone: body.customerPhone });
  if (!customer) {
    customer = await Customer.create({
      name: body.customerName,
      phone: body.customerPhone,
      addresses: body.deliveryAddress ? [{ label: "Default", street: body.deliveryAddress }] : [],
    });
  }

  const order = await Order.create({
    ...body,
    orderNumber,
    customerId: customer._id,
  });

  if (body.couponCode) {
    await Coupon.updateOne({ code: body.couponCode.toUpperCase() }, { $inc: { usedCount: 1 } });
  }

  return NextResponse.json(order, { status: 201 });
}

export async function PATCH(req: Request) {
  await connectDB();
  const { id, kitchenStatus, deliveryStatus, deliveryPartnerName } = await req.json();
  const updated = await Order.findByIdAndUpdate(
    id,
    { $set: { ...(kitchenStatus && { kitchenStatus }), ...(deliveryStatus && { deliveryStatus }), ...(deliveryPartnerName && { deliveryPartnerName }) } },
    { new: true }
  );
  return NextResponse.json(updated);
}
