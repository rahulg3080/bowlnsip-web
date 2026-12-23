import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { MenuItem, Coupon, Campaign, Inventory } from "@/lib/models";

export async function POST() {
  await connectDB();

  const items = [
    { name: "Small Bowl", category: "bowl_size", price: 100, unit: "100 gm", description: "Perfect light clean meal" },
    { name: "Regular / Value Bowl", category: "bowl_size", price: 200, unit: "250 gm", description: "Full hearty farm-to-bowl" },
    { name: "Romaine Lettuce", category: "base", price: 0, unit: "included" },
    { name: "Baby Spinach", category: "base", price: 0, unit: "included" },
    { name: "Spring Mix / Arcadian Blend", category: "base", price: 0, unit: "included" },
    ...["Cherry Tomatoes", "Sliced Cucumbers", "Shredded Carrots", "Diced Red Onions", "Bell Peppers (Red/Green)", "Corn & Black Beans", "Sliced Beets / Olives", "Dried Cranberries"].map(
      (name) => ({ name, category: "veggie", price: 0, unit: "included" })
    ),
    ...["Fresh Paneer Cubes", "Boiled Chana & Corn", "Chickpeas (Garbanzo Beans)", "Grilled / Pesto Pasta", "Diced / Crumbled Feta", "Cheddar Cheese"].map(
      (name) => ({ name, category: "protein", price: 0, unit: "included" })
    ),
    ...["Croutons", "Sunflower Seeds", "Chopped Walnuts / Almonds"].map(
      (name) => ({ name, category: "crunch", price: 0, unit: "included" })
    ),
    ...["Ranch Dressing", "Balsamic Vinaigrette", "Caesar Dressing", "Italian Dressing"].map(
      (name) => ({ name, category: "dressing", price: 0, unit: "included" })
    ),
    { name: "Curd", category: "dairy_hydration", price: 50, unit: "Per 100 gm" },
    { name: "Lassi", category: "dairy_hydration", price: 50, unit: "Per glass" },
    { name: "Chaas / Buttermilk", category: "dairy_hydration", price: 50, unit: "Per glass" },
    { name: "Lemon Water", category: "dairy_hydration", price: 50, unit: "Per glass" },
    { name: "Alkaline Water", category: "dairy_hydration", price: 50, unit: "Per litre" },
    { name: "Natural Mineral Water", category: "dairy_hydration", price: 25, unit: "Per litre" },
    ...["Fresh Cold-Pressed Juices", "Infused Waters", "Iced Teas", "Filter Coffee", "Fresh Milk"].map(
      (name) => ({ name, category: "beverage", price: 90, unit: "Per bottle / glass" })
    ),
  ];

  for (const item of items) {
    await MenuItem.updateOne({ name: item.name, category: item.category }, { $setOnInsert: item }, { upsert: true });
    await Inventory.updateOne(
      { itemName: item.name },
      { $setOnInsert: { itemName: item.name, category: item.category, stockQty: 2000, unit: "gm", reorderLevel: 400 } },
      { upsert: true }
    );
  }

  await Coupon.updateOne(
    { code: "FRESH15" },
    { $setOnInsert: { code: "FRESH15", discountType: "percentage", discountValue: 15, minOrderAmount: 199, isActive: true } },
    { upsert: true }
  );

  await Campaign.updateOne(
    { title: "Launch Offer" },
    {
      $setOnInsert: {
        title: "Launch Offer",
        bannerText: "Seed-Oil Free Launch! Get 15% OFF on orders ₹199+ with code FRESH15",
        couponCode: "FRESH15",
        ctaLink: "/menu",
        isActive: true,
      },
    },
    { upsert: true }
  );

  return NextResponse.json({ message: "Bowl & Sip Co. DB seeded successfully." });
}
