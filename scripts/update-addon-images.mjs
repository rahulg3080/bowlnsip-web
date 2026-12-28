import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

const MONGODB_URI = process.env.MONGODB_URI;
if (!MONGODB_URI) {
  console.error("Missing MONGODB_URI in .env.local");
  process.exit(1);
}

const MenuItem =
  mongoose.models.MenuItem ||
  mongoose.model("MenuItem", new mongoose.Schema({}, { strict: false }));

const IMAGE_UPDATES = [
  { name: "Alkaline Water", imageUrl: "/images/menu/alkaline-water.png" },
  { name: "Chaas / Buttermilk", imageUrl: "/images/menu/buttermilk-chaas.png" },
  { name: "Curd", imageUrl: "/images/menu/curd-dahi.png" },
  { name: "Lassi", imageUrl: "/images/menu/lassi.png" },
  { name: "Lemon Water", imageUrl: "/images/menu/lemon-water.png" },
  { name: "Natural Mineral Water", imageUrl: "/images/menu/mineral-water.png" },
  { name: "Filter Coffee", imageUrl: "/images/menu/filter-coffee.png" },
  { name: "Fresh Juices", imageUrl: "/images/menu/fresh-juices.png" },
  { name: "Fresh Milk", imageUrl: "/images/menu/fresh-milk.png" },
  { name: "Iced Teas", imageUrl: "/images/menu/iced-tea.png" },
  { name: "Infused Waters", imageUrl: "/images/menu/infused-waters.png" },
];

async function run() {
  await mongoose.connect(MONGODB_URI);

  let updatedCount = 0;
  for (const entry of IMAGE_UPDATES) {
    const res = await MenuItem.updateMany(
      { name: { $regex: `^${entry.name.replace(/[()]/g, "\\$&")}$`, $options: "i" } },
      { $set: { imageUrl: entry.imageUrl } }
    );
    if (res.modifiedCount > 0 || res.matchedCount > 0) {
      console.log(`Updated: ${entry.name} -> ${entry.imageUrl}`);
      updatedCount += res.matchedCount;
    } else {
      console.log(`Not found (check exact DB name): ${entry.name}`);
    }
  }

  console.log(`Done. Matched ${updatedCount} menu items.`);
  await mongoose.disconnect();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});