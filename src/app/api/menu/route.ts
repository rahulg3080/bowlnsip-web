import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import BowlSize from "@/models/bowlsize";
import MenuCategory from "@/models/MenuCategory";
import MenuItem from "@/models/MenuItem";
import Store from "@/models/Store";
import StoreInventory from "@/models/StoreInventory";

export async function GET(req: Request) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const storeId = searchParams.get("storeId");

    const [bowlSizes, rawCategories, rawItems, stores] = await Promise.all([
      BowlSize.find().sort({ price: 1 }).lean(),
      MenuCategory.find().sort({ sortOrder: 1, name: 1 }).lean(),
      MenuItem.find().sort({ name: 1 }).lean(),
      Store.find({ isActive: true }).sort({ name: 1 }).lean(),
    ]);

    const activeStoreId =
      storeId || (stores.length > 0 ? String(stores[0]._id) : null);

    let invMap: Map<string, { stockQty: number; isAvailable: boolean }> | null =
      null;

    if (activeStoreId) {
      const invDocs = await StoreInventory.find({ storeId: activeStoreId }).lean();
      if (invDocs.length > 0) {
        invMap = new Map(
          invDocs.map((d) => [
            String(d.menuItemId),
            { stockQty: d.stockQty, isAvailable: d.isAvailable },
          ])
        );
      }
    }

    const categories = rawCategories.map((cat) => {
      const items = rawItems
        .filter((i) => String(i.categoryId) === String(cat._id))
        .map((i) => {
          const inv = invMap ? invMap.get(String(i._id)) : undefined;
          const stockQty = inv ? inv.stockQty : 99;
          const isAvailable = inv ? inv.isAvailable && inv.stockQty > 0 : true;
          return {
            ...i,
            stockQty,
            isAvailable,
          };
        });

      return {
        ...cat,
        items,
      };
    });

    return NextResponse.json({
      stores,
      activeStoreId,
      bowlSizes,
      categories,
    });
  } catch (err) {
    console.error("GET /api/menu error:", err);
    return NextResponse.json(
      { error: "Failed to load menu." },
      { status: 500 }
    );
  }
}