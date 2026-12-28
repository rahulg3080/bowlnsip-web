import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Store from "@/models/Store";
import MenuItem from "@/models/MenuItem";
import StoreInventory from "@/models/StoreInventory";

export async function GET(req: Request) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const storeId = searchParams.get("storeId");

    const stores = await Store.find({ isActive: true }).sort({ name: 1 }).lean();
    if (!stores.length) {
      return NextResponse.json({ stores: [], items: [] });
    }

    const activeStoreId = storeId || String(stores[0]._id);

    const [menuItems, inventoryDocs] = await Promise.all([
      MenuItem.find().sort({ name: 1 }).lean(),
      StoreInventory.find({ storeId: activeStoreId }).lean(),
    ]);

    const invMap = new Map(
      inventoryDocs.map((doc) => [String(doc.menuItemId), doc])
    );

    const items = menuItems.map((item) => {
      const inv = invMap.get(String(item._id));
      return {
        _id: item._id,
        name: item.name,
        unit: item.unit,
        price: item.price,
        imageUrl: item.imageUrl || "",
        stockQty: inv ? inv.stockQty : 0,
        isAvailable: inv ? inv.isAvailable : false,
      };
    });

    return NextResponse.json({ stores, activeStoreId, items });
  } catch (err) {
    console.error("GET /api/inventory error:", err);
    return NextResponse.json(
      { error: "Failed to load inventory." },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    await connectDB();
    const { storeId, menuItemId, stockQty, isAvailable } = await req.json();

    if (!storeId || !menuItemId) {
      return NextResponse.json(
        { error: "storeId and menuItemId are required." },
        { status: 400 }
      );
    }

    const qty = Math.max(0, Number(stockQty ?? 0));
    const available = typeof isAvailable === "boolean" ? isAvailable : qty > 0;

    const updated = await StoreInventory.findOneAndUpdate(
      { storeId, menuItemId },
      {
        $set: {
          stockQty: qty,
          isAvailable: available,
        },
      },
      { upsert: true, new: true }
    );

    return NextResponse.json(updated);
  } catch (err) {
    console.error("POST /api/inventory error:", err);
    return NextResponse.json(
      { error: "Failed to save inventory." },
      { status: 500 }
    );
  }
}