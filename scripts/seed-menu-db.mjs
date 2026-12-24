import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

const MONGODB_URI = process.env.MONGODB_URI;
if (!MONGODB_URI) {
  console.error("Missing MONGODB_URI in .env.local");
  process.exit(1);
}

const BowlSizeSchema = new mongoose.Schema({
  name: String,
  slug: { type: String, unique: true },
  weightGrams: Number,
  price: Number,
  maxItems: Number,
  sortOrder: Number,
  isActive: { type: Boolean, default: true },
});

const MenuCategorySchema = new mongoose.Schema({
  name: String,
  slug: { type: String, unique: true },
  kind: String,
  description: String,
  sortOrder: Number,
  isActive: { type: Boolean, default: true },
});

const MenuItemSchema = new mongoose.Schema({
  name: String,
  categoryId: { type: mongoose.Schema.Types.ObjectId, ref: "MenuCategory" },
  price: Number,
  unit: String,
  imageUrl: String,
  sortOrder: Number,
  isAvailable: { type: Boolean, default: true },
});

const CouponSchema = new mongoose.Schema({
  code: { type: String, unique: true },
  description: String,
  discountType: String,
  discountValue: Number,
  minOrderAmount: Number,
  maxDiscount: Number,
  expiresAt: Date,
  usageLimit: Number,
  usedCount: { type: Number, default: 0 },
  isActive: { type: Boolean, default: true },
});

const BowlSize = mongoose.models.BowlSize || mongoose.model("BowlSize", BowlSizeSchema);
const MenuCategory = mongoose.models.MenuCategory || mongoose.model("MenuCategory", MenuCategorySchema);
const MenuItem = mongoose.models.MenuItem || mongoose.model("MenuItem", MenuItemSchema);
const Coupon = mongoose.models.Coupon || mongoose.model("Coupon", CouponSchema);

async function seed() {
  await mongoose.connect(MONGODB_URI);

  // 1. Bowl Sizes (3 items for 100 gm, 5 items for 200 gm)
  const bowlSizes = [
    { name: "Small Bowl (100 gm)", slug: "small-100gm", weightGrams: 100, price: 100, maxItems: 3, sortOrder: 1, isActive: true },
    { name: "Regular Bowl (200 gm)", slug: "regular-200gm", weightGrams: 200, price: 200, maxItems: 5, sortOrder: 2, isActive: true },
  ];
  for (const s of bowlSizes) {
    await BowlSize.updateOne({ slug: s.slug }, { $set: s }, { upsert: true });
  }

  // 2. Categories
  const categoriesData = [
    { name: "1. Choose Your Base", slug: "base", kind: "builder", sortOrder: 1 },
    { name: "2. Fresh Vegetables & Fruits", slug: "veggie", kind: "builder", sortOrder: 2 },
    { name: "3. Proteins & Add-Ins", slug: "protein", kind: "builder", sortOrder: 3 },
    { name: "4. Crunch", slug: "crunch", kind: "builder", sortOrder: 4 },
    { name: "5. Dressings (counts as one choice)", slug: "dressing", kind: "builder", sortOrder: 5 },
    { name: "Dairy & Hydration Bar", slug: "dairy_hydration", kind: "addon", sortOrder: 6 },
    { name: "More Beverages", slug: "beverage", kind: "addon", sortOrder: 7 },
  ];

  const catMap = {};
  for (const c of categoriesData) {
    const doc = await MenuCategory.findOneAndUpdate(
      { slug: c.slug },
      { $set: { ...c, isActive: true } },
      { upsert: true, new: true }
    );
    catMap[c.slug] = doc._id;
  }

  // 3. Menu Items linked to categoryId
  const items = [
    // Base
    { slug: "base", name: "Romaine lettuce", price: 0, unit: "included", imageUrl: "/images/ingredients/romaine-lettuce.png", sortOrder: 1 },
    { slug: "base", name: "Baby spinach", price: 0, unit: "included", imageUrl: "/images/ingredients/baby-spinach.png", sortOrder: 2 },
    { slug: "base", name: "Spring mix / Arcadian blend", price: 0, unit: "included", imageUrl: "/images/ingredients/spring-mix.png", sortOrder: 3 },
    // Veggies & Fruits
    { slug: "veggie", name: "Cherry tomatoes", price: 0, unit: "included", imageUrl: "/images/ingredients/cherry-tomatoes.png", sortOrder: 1 },
    { slug: "veggie", name: "Sliced cucumbers", price: 0, unit: "included", imageUrl: "/images/ingredients/sliced-cucumbers.png", sortOrder: 2 },
    { slug: "veggie", name: "Shredded carrots", price: 0, unit: "included", imageUrl: "/images/ingredients/shredded-carrots.png", sortOrder: 3 },
    { slug: "veggie", name: "Diced red onions", price: 0, unit: "included", imageUrl: "/images/ingredients/diced-red-onions.png", sortOrder: 4 },
    { slug: "veggie", name: "Bell peppers (red or green)", price: 0, unit: "included", imageUrl: "/images/ingredients/bell-peppers.png", sortOrder: 5 },
    { slug: "veggie", name: "Corn and black beans", price: 0, unit: "included", imageUrl: "/images/ingredients/corn-black-beans.png", sortOrder: 6 },
    { slug: "veggie", name: "Sliced beets or olives", price: 0, unit: "included", imageUrl: "/images/ingredients/beets-olives.png", sortOrder: 7 },
    { slug: "veggie", name: "Dried cranberries", price: 0, unit: "included", imageUrl: "/images/ingredients/dried-cranberries.png", sortOrder: 8 },
    // Proteins
    { slug: "protein", name: "Fresh paneer cubes", price: 0, unit: "included", imageUrl: "/images/ingredients/paneer-cubes.png", sortOrder: 1 },
    { slug: "protein", name: "Boiled chana and corn", price: 0, unit: "included", imageUrl: "/images/ingredients/boiled-chana-corn.png", sortOrder: 2 },
    { slug: "protein", name: "Chickpeas (garbanzo beans)", price: 0, unit: "included", imageUrl: "/images/ingredients/chickpeas.png", sortOrder: 3 },
    { slug: "protein", name: "Grilled or pesto pasta", price: 0, unit: "included", imageUrl: "/images/ingredients/pesto-pasta.png", sortOrder: 4 },
    { slug: "protein", name: "Diced or crumbled feta", price: 0, unit: "included", imageUrl: "/images/ingredients/feta-cheese.png", sortOrder: 5 },
    { slug: "protein", name: "Cheddar cheese", price: 0, unit: "included", imageUrl: "/images/ingredients/cheddar-cheese.png", sortOrder: 6 },
    // Crunch
    { slug: "crunch", name: "Croutons", price: 0, unit: "included", imageUrl: "/images/ingredients/croutons.png", sortOrder: 1 },
    { slug: "crunch", name: "Sunflower seeds", price: 0, unit: "included", imageUrl: "/images/ingredients/sunflower-seeds.png", sortOrder: 2 },
    { slug: "crunch", name: "Chopped walnuts or almonds", price: 0, unit: "included", imageUrl: "/images/ingredients/walnuts-almonds.png", sortOrder: 3 },
    // Dressings
    { slug: "dressing", name: "Ranch dressing", price: 0, unit: "included", imageUrl: "/images/ingredients/ranch-dressing.png", sortOrder: 1 },
    { slug: "dressing", name: "Balsamic vinaigrette", price: 0, unit: "included", imageUrl: "/images/ingredients/balsamic-vinaigrette.png", sortOrder: 2 },
    { slug: "dressing", name: "Caesar dressing", price: 0, unit: "included", imageUrl: "/images/ingredients/caesar-dressing.png", sortOrder: 3 },
    { slug: "dressing", name: "Italian dressing", price: 0, unit: "included", imageUrl: "/images/ingredients/italian-dressing.png", sortOrder: 4 },
    // Dairy & Hydration Bar
    { slug: "dairy_hydration", name: "Curd", price: 50, unit: "Per 100 gm", imageUrl: "", sortOrder: 1 },
    { slug: "dairy_hydration", name: "Lassi", price: 50, unit: "Per glass", imageUrl: "", sortOrder: 2 },
    { slug: "dairy_hydration", name: "Chaas / Buttermilk", price: 50, unit: "Per glass", imageUrl: "", sortOrder: 3 },
    { slug: "dairy_hydration", name: "Lemon Water", price: 50, unit: "Per glass", imageUrl: "", sortOrder: 4 },
    { slug: "dairy_hydration", name: "Alkaline Water", price: 50, unit: "Per litre", imageUrl: "", sortOrder: 5 },
    { slug: "dairy_hydration", name: "Natural Mineral Water", price: 25, unit: "Per litre", imageUrl: "", sortOrder: 6 },
    // More Beverages
    { slug: "beverage", name: "Fresh Juices", price: 90, unit: "Chiller / Counter", imageUrl: "", sortOrder: 1 },
    { slug: "beverage", name: "Infused Waters", price: 60, unit: "Chiller / Counter", imageUrl: "", sortOrder: 2 },
    { slug: "beverage", name: "Iced Teas", price: 70, unit: "Chiller / Counter", imageUrl: "", sortOrder: 3 },
    { slug: "beverage", name: "Filter Coffee", price: 60, unit: "Counter", imageUrl: "", sortOrder: 4 },
    { slug: "beverage", name: "Fresh Milk", price: 50, unit: "Chiller", imageUrl: "", sortOrder: 5 },
  ];

  for (const item of items) {
    const categoryId = catMap[item.slug];
    await MenuItem.updateOne(
      { name: item.name, categoryId },
      {
        $set: {
          name: item.name,
          categoryId,
          price: item.price,
          unit: item.unit,
          imageUrl: item.imageUrl,
          sortOrder: item.sortOrder,
          isAvailable: true,
        },
      },
      { upsert: true }
    );
  }

  // 4. Sample Coupon
  await Coupon.updateOne(
    { code: "FRESH15" },
    {
      $set: {
        code: "FRESH15",
        description: "15% off on orders of ₹199 or more",
        discountType: "percent",
        discountValue: 15,
        minOrderAmount: 199,
        maxDiscount: 100,
        expiresAt: new Date("2027-03-31T23:59:59.000Z"),
        usageLimit: 500,
        isActive: true,
      },
    },
    { upsert: true }
  );

  console.log("Seeded BowlSize, MenuCategory, MenuItem, and Coupon successfully.");
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});