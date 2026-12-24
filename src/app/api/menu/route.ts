import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import BowlSize from "@/models/BowlSize";
import MenuCategory from "@/models/MenuCategory";
import MenuItem from "@/models/MenuItem";

export async function GET() {
  try {
    await connectDB();

    const [bowlSizes, categories, items] = await Promise.all([
      BowlSize.find({ isActive: true }).sort({ sortOrder: 1 }).lean(),
      MenuCategory.find({ isActive: true }).sort({ sortOrder: 1 }).lean(),
      MenuItem.find({ isAvailable: true }).sort({ sortOrder: 1 }).lean(),
    ]);

    const groupedCategories = categories.map((cat: any) => ({
      ...cat,
      items: items.filter(
        (item: any) => String(item.categoryId) === String(cat._id)
      ),
    }));

    return NextResponse.json({
      bowlSizes,
      categories: groupedCategories,
    });
  } catch (err) {
    console.error("GET /api/menu error:", err);
    return NextResponse.json(
      { error: "Failed to load menu from DB." },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    await connectDB();
    const body = await req.json();
    const created = await MenuItem.create(body);
    return NextResponse.json(created, { status: 201 });
  } catch (err) {
    console.error("POST /api/menu error:", err);
    return NextResponse.json(
      { error: "Failed to create menu item." },
      { status: 500 }
    );
  }
}