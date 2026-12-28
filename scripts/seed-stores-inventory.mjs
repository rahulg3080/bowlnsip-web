import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

const MONGODB_URI = process.env.MONGODB_URI;
if (!MONGODB_URI) {
  console.error("Missing MONGODB_URI in .env.local");
  process.exit(1);
}

const Store =
  mongoose.models.Store ||
  mongoose.model(
    "Store",
    new mongoose.Schema(
      {
        name: String,
        code: { type: String, unique: true },
        city: String,
        address: String,
        isActive: Boolean,
      },
      { timestamps: true }
    )
  );

const MenuItem =
  mongoose.models.MenuItem ||
  mongoose.model("MenuItem", new mongoose.Schema({}, { strict: false }));

const StoreInventory =
  mongoose.models.StoreInventory ||
  mongoose.model(
    "StoreInventory",
    new mongoose.Schema(
      {
        storeId: mongoose.Schema.Types.ObjectId,
        menuItemId: mongoose.Schema.Types.ObjectId,
        stockQty: Number,
        isAvailable: Boolean,
      },
      { timestamps: true }
    )
  );

async function run() {
  await mongoose.connect(MONGODB_URI);

  const storeDefs = [
    {
      name: "Noida Sector 62",
      code: "NOIDA-62",
      city: "Noida",
      address: "Industrial Area, Sector 62, Noida",
      isActive: true,
    },
    {
      name: "Greater Noida",
      code: "GNOIDA-01",
      city: "Greater Noida",
      address: "Greater Noida, UP",
      isActive: true,
    },
    {
      name: "Ghaziabad",
      code: "GZB-01",
      city: "Ghaziabad",
      address: "Ghaziabad, UP",
      isActive: true,
    },
  ];

  const stores = [];
  for (const s of storeDefs) {
    const doc = await Store.findOneAndUpdate(
      { code: s.code },
      { $setOnInsert: s },
      { upsert: true, new: true }
    );
    stores.push(doc);
  }

  const items = await MenuItem.find().lean();
  for (const store of stores) {
    for (const item of items) {
      await StoreInventory.findOneAndUpdate(
        { storeId: store._id, menuItemId: item._id },
        {
          $setOnInsert: {
            storeId: store._id,
            menuItemId: item._id,
            stockQty: 50,
            isAvailable: true,
          },
        },
        { upsert: true }
      );
    }
  }

  console.log(
    `Seeded ${stores.length} stores and inventory for ${items.length} menu items per store.`
  );
  await mongoose.disconnect();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});