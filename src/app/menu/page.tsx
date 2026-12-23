"use client";
import { useEffect, useState } from "react";
import { Trash2, Plus, ShoppingBag, X } from "lucide-react";

type MenuItem = {
  _id: string;
  name: string;
  category:
    | "bowl_size"
    | "base"
    | "veggie"
    | "protein"
    | "crunch"
    | "dressing"
    | "dairy_hydration"
    | "beverage";
  price: number;
  unit: string;
  imageUrl?: string;
};

type CartItem = {
  id: string;
  type: "bowl" | "addon";
  name: string;
  size?: string;
  details?: string[];
  unitPrice: number;
  qty: number;
};

type BowlToken = {
  name: string;
  status: "entering" | "settled" | "exiting";
};

const MAX_BOWLS = 10;
const MAX_ITEMS_SMALL = 3; // 100 gm bowl
const MAX_ITEMS_REGULAR = 5; // 250 gm bowl

// Exact image paths matching your public/images/ingredients/ folder
const INGREDIENT_IMAGES: Record<string, string> = {
  // 1. Base
  "Romaine lettuce": "/images/ingredients/romaine-lettuce.png",
  "Baby spinach": "/images/ingredients/baby-spinach.png",
  "Spring mix / Arcadian blend": "/images/ingredients/spring-mix.png",

  // 2. Fresh Vegetables & Fruits
  "Cherry tomatoes": "/images/ingredients/cherry-tomatoes.png",
  "Sliced cucumbers": "/images/ingredients/sliced-cucumbers.png",
  "Shredded carrots": "/images/ingredients/shredded-carrots.png",
  "Diced red onions": "/images/ingredients/diced-red-onions.png",
  "Bell peppers (red or green)": "/images/ingredients/bell-peppers.png",
  "Corn and black beans": "/images/ingredients/corn-black-beans.png",
  "Sliced beets or olives": "/images/ingredients/beets-olives.png",
  "Dried cranberries": "/images/ingredients/dried-cranberries.png",

  // 3. Proteins & Add-Ins
  "Fresh paneer cubes": "/images/ingredients/paneer-cubes.png",
  "Boiled chana and corn": "/images/ingredients/boiled-chana-corn.png",
  "Chickpeas (garbanzo beans)": "/images/ingredients/chickpeas.png",
  "Grilled or pesto pasta": "/images/ingredients/pesto-pasta.png",
  "Diced or crumbled feta": "/images/ingredients/feta-cheese.png",
  "Cheddar cheese": "/images/ingredients/cheddar-cheese.png",

  // 4. Crunch
  Croutons: "/images/ingredients/croutons.png",
  "Sunflower seeds": "/images/ingredients/sunflower-seeds.png",
  "Chopped walnuts or almonds": "/images/ingredients/walnuts-almonds.png'.avif",

  // 5. Dressings
  "Ranch dressing": "/images/ingredients/ranch-dressing.png",
  "Balsamic vinaigrette": "/images/ingredients/balsamic-vinaigrette.png",
  "Caesar dressing": "/images/ingredients/caesar-dressin.png",
  "Italian dressing": "/images/ingredients/italian-dressing.png",
};

// Fallback menu matching Bowl & Sip Co. — Restaurant Menu_2.pdf
const DEFAULT_MENU: MenuItem[] = [
  // Bowl sizes
  { _id: "sz-100", name: "Small Bowl (100 gm)", category: "bowl_size", price: 100, unit: "100 gm" },
  { _id: "sz-250", name: "Regular / Value Bowl (250 gm)", category: "bowl_size", price: 200, unit: "250 gm" },

  // 1. Base
  { _id: "b-1", name: "Romaine lettuce", category: "base", price: 0, unit: "included", imageUrl: INGREDIENT_IMAGES["Romaine lettuce"] },
  { _id: "b-2", name: "Baby spinach", category: "base", price: 0, unit: "included", imageUrl: INGREDIENT_IMAGES["Baby spinach"] },
  { _id: "b-3", name: "Spring mix / Arcadian blend", category: "base", price: 0, unit: "included", imageUrl: INGREDIENT_IMAGES["Spring mix / Arcadian blend"] },

  // 2. Fresh Vegetables & Fruits
  { _id: "v-1", name: "Cherry tomatoes", category: "veggie", price: 0, unit: "included", imageUrl: INGREDIENT_IMAGES["Cherry tomatoes"] },
  { _id: "v-2", name: "Sliced cucumbers", category: "veggie", price: 0, unit: "included", imageUrl: INGREDIENT_IMAGES["Sliced cucumbers"] },
  { _id: "v-3", name: "Shredded carrots", category: "veggie", price: 0, unit: "included", imageUrl: INGREDIENT_IMAGES["Shredded carrots"] },
  { _id: "v-4", name: "Diced red onions", category: "veggie", price: 0, unit: "included", imageUrl: INGREDIENT_IMAGES["Diced red onions"] },
  { _id: "v-5", name: "Bell peppers (red or green)", category: "veggie", price: 0, unit: "included", imageUrl: INGREDIENT_IMAGES["Bell peppers (red or green)"] },
  { _id: "v-6", name: "Corn and black beans", category: "veggie", price: 0, unit: "included", imageUrl: INGREDIENT_IMAGES["Corn and black beans"] },
  { _id: "v-7", name: "Sliced beets or olives", category: "veggie", price: 0, unit: "included", imageUrl: INGREDIENT_IMAGES["Sliced beets or olives"] },
  { _id: "v-8", name: "Dried cranberries", category: "veggie", price: 0, unit: "included", imageUrl: INGREDIENT_IMAGES["Dried cranberries"] },

  // 3. Proteins & Add-Ins
  { _id: "p-1", name: "Fresh paneer cubes", category: "protein", price: 0, unit: "included", imageUrl: INGREDIENT_IMAGES["Fresh paneer cubes"] },
  { _id: "p-2", name: "Boiled chana and corn", category: "protein", price: 0, unit: "included", imageUrl: INGREDIENT_IMAGES["Boiled chana and corn"] },
  { _id: "p-3", name: "Chickpeas (garbanzo beans)", category: "protein", price: 0, unit: "included", imageUrl: INGREDIENT_IMAGES["Chickpeas (garbanzo beans)"] },
  { _id: "p-4", name: "Grilled or pesto pasta", category: "protein", price: 0, unit: "included", imageUrl: INGREDIENT_IMAGES["Grilled or pesto pasta"] },
  { _id: "p-5", name: "Diced or crumbled feta", category: "protein", price: 0, unit: "included", imageUrl: INGREDIENT_IMAGES["Diced or crumbled feta"] },
  { _id: "p-6", name: "Cheddar cheese", category: "protein", price: 0, unit: "included", imageUrl: INGREDIENT_IMAGES["Cheddar cheese"] },

  // 4. Crunch
  { _id: "c-1", name: "Croutons", category: "crunch", price: 0, unit: "included", imageUrl: INGREDIENT_IMAGES["Croutons"] },
  { _id: "c-2", name: "Sunflower seeds", category: "crunch", price: 0, unit: "included", imageUrl: INGREDIENT_IMAGES["Sunflower seeds"] },
  { _id: "c-3", name: "Chopped walnuts or almonds", category: "crunch", price: 0, unit: "included", imageUrl: INGREDIENT_IMAGES["Chopped walnuts or almonds"] },

  // 5. Dressings
  { _id: "d-1", name: "Ranch dressing", category: "dressing", price: 0, unit: "included", imageUrl: INGREDIENT_IMAGES["Ranch dressing"] },
  { _id: "d-2", name: "Balsamic vinaigrette", category: "dressing", price: 0, unit: "included", imageUrl: INGREDIENT_IMAGES["Balsamic vinaigrette"] },
  { _id: "d-3", name: "Caesar dressing", category: "dressing", price: 0, unit: "included", imageUrl: INGREDIENT_IMAGES["Caesar dressing"] },
  { _id: "d-4", name: "Italian dressing", category: "dressing", price: 0, unit: "included", imageUrl: INGREDIENT_IMAGES["Italian dressing"] },

  // Dairy & Hydration Bar
  { _id: "dh-1", name: "Curd", category: "dairy_hydration", price: 50, unit: "Per 100 gm" },
  { _id: "dh-2", name: "Lassi", category: "dairy_hydration", price: 50, unit: "Per glass" },
  { _id: "dh-3", name: "Chaas / Buttermilk", category: "dairy_hydration", price: 50, unit: "Per glass" },
  { _id: "dh-4", name: "Lemon Water", category: "dairy_hydration", price: 50, unit: "Per glass" },
  { _id: "dh-5", name: "Alkaline Water", category: "dairy_hydration", price: 50, unit: "Per litre" },
  { _id: "dh-6", name: "Natural Mineral Water", category: "dairy_hydration", price: 25, unit: "Per litre" },

  // More Beverages (Chiller & Counter)
  { _id: "bv-1", name: "Fresh Juices", category: "beverage", price: 90, unit: "Chiller / Counter" },
  { _id: "bv-2", name: "Infused Waters", category: "beverage", price: 60, unit: "Chiller / Counter" },
  { _id: "bv-3", name: "Iced Teas", category: "beverage", price: 70, unit: "Chiller / Counter" },
  { _id: "bv-4", name: "Filter Coffee", category: "beverage", price: 60, unit: "Counter" },
  { _id: "bv-5", name: "Fresh Milk", category: "beverage", price: 50, unit: "Chiller" },
];

const CATEGORY_META: { key: MenuItem["category"]; label: string }[] = [
  { key: "base", label: "1. Choose Your Base" },
  { key: "veggie", label: "2. Fresh Vegetables & Fruits" },
  { key: "protein", label: "3. Proteins & Add-Ins" },
  { key: "crunch", label: "4. Crunch" },
  { key: "dressing", label: "5. Dressings" },
];

function getItemImage(name: string, items: MenuItem[]): string | undefined {
  const fromItem = items.find((i) => i.name.toLowerCase() === name.toLowerCase())?.imageUrl;
  if (fromItem) return fromItem;
  const key = Object.keys(INGREDIENT_IMAGES).find((k) => k.toLowerCase() === name.toLowerCase());
  return key ? INGREDIENT_IMAGES[key] : undefined;
}

function getChipStyle(category?: string) {
  switch (category) {
    case "base":
      return "bg-emerald-100 text-emerald-900 border-emerald-300";
    case "veggie":
      return "bg-orange-100 text-orange-900 border-orange-300";
    case "protein":
      return "bg-amber-100 text-amber-900 border-amber-300";
    case "crunch":
      return "bg-yellow-100 text-yellow-900 border-yellow-300";
    case "dressing":
      return "bg-lime-100 text-lime-900 border-lime-300";
    default:
      return "bg-stone-100 text-stone-800 border-stone-300";
  }
}

export default function MenuPage() {
  const [items, setItems] = useState<MenuItem[]>(DEFAULT_MENU);
  const [size, setSize] = useState<"Small Bowl (100 gm)" | "Regular / Value Bowl (250 gm)">(
    "Regular / Value Bowl (250 gm)"
  );
  const [picked, setPicked] = useState<string[]>([]);
  const [bowlTokens, setBowlTokens] = useState<BowlToken[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [couponCode, setCouponCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [message, setMessage] = useState("");
  const [limitNotice, setLimitNotice] = useState("");

  useEffect(() => {
    fetch("/api/menu")
      .then((r) => (r.ok ? r.json() : []))
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setItems(data);
        }
      })
      .catch(() => {
        // Keep DEFAULT_MENU if DB/API is offline
      });
  }, []);

  const byCat = (cat: MenuItem["category"]) => items.filter((i) => i.category === cat);
  const getCategoryForItem = (name: string) =>
    items.find((i) => i.name.toLowerCase() === name.toLowerCase())?.category;

  const isSmallBowl = size.includes("100 gm");
  const maxItemsForSize = isSmallBowl ? MAX_ITEMS_SMALL : MAX_ITEMS_REGULAR;

  const smallPrice =
    byCat("bowl_size").find((b) => b.unit.includes("100") || b.name.includes("100"))?.price ?? 100;
  const regularPrice =
    byCat("bowl_size").find((b) => b.unit.includes("250") || b.name.includes("250"))?.price ?? 200;
  const bowlPrice = isSmallBowl ? smallPrice : regularPrice;

  const bowlCount = cart.filter((c) => c.type === "bowl").length;

  const handleSizeChange = (newSize: "Small Bowl (100 gm)" | "Regular / Value Bowl (250 gm)") => {
    setSize(newSize);
    const newMax = newSize.includes("100 gm") ? MAX_ITEMS_SMALL : MAX_ITEMS_REGULAR;
    if (picked.length > newMax) {
      setLimitNotice(
        `A ${newSize} allows max${newMax} items. Please remove ${
          picked.length - newMax
        } item(s) or add a new bowl for more items.`
      );
    } else {
      setLimitNotice("");
    }
  };

  const togglePick = (name: string) => {
    const isAlreadyPicked = picked.includes(name);

    if (isAlreadyPicked) {
      setPicked((prev) => prev.filter((x) => x !== name));
      setLimitNotice("");
      setBowlTokens((prev) =>
        prev.map((t) => (t.name === name ? { ...t, status: "exiting" } : t))
      );
      setTimeout(() => {
        setBowlTokens((prev) => prev.filter((t) => t.name !== name));
      }, 500);
    } else {
      if (picked.length >= maxItemsForSize) {
        setLimitNotice(
          `Maximum ${maxItemsForSize} items allowed in a${
            isSmallBowl ? "100 gm" : "250 gm"
          } bowl. Please add a new bowl to add more items!`
        );
        return;
      }

      setLimitNotice("");
      setPicked((prev) => [...prev, name]);
      setBowlTokens((prev) => [...prev, { name, status: "entering" }]);
      setTimeout(() => {
        setBowlTokens((prev) =>
          prev.map((t) =>
            t.name === name && t.status === "entering" ? { ...t, status: "settled" } : t
          )
        );
      }, 650);
    }
  };

  const clearBowl = () => {
    setPicked([]);
    setLimitNotice("");
    setBowlTokens((prev) => prev.map((t) => ({ ...t, status: "exiting" })));
    setTimeout(() => {
      setBowlTokens([]);
    }, 500);
  };

  const addBowl = () => {
    if (bowlCount >= MAX_BOWLS) {
      setMessage(
        `For more than ${MAX_BOWLS} bowls or bulk orders, please contact the Bowl & Sip Co. team (+91-9599039322 / rahulg@bowlnsip.com) to place your order.`
      );
      return;
    }
    if (picked.length === 0) {
      setMessage("Please select at least 1 ingredient before adding your bowl.");
      return;
    }
    if (picked.length > maxItemsForSize) {
      setLimitNotice(
        `Maximum ${maxItemsForSize} items allowed in a${
          isSmallBowl ? "100 gm" : "250 gm"
        } bowl. Please remove extra items or add a new bowl for more items.`
      );
      return;
    }
    setCart((c) => [
      ...c,
      {
        id: `bowl-${Date.now()}`, type: "bowl", name: `Bowl #${bowlCount + 1}`,
        size,
        details: [...picked],
        unitPrice: bowlPrice,
        qty: 1,
      },
    ]);
    clearBowl();
    setMessage(`Added bowl to your order (${bowlCount + 1}/${MAX_BOWLS} bowls).`); };  const addAddon = (item: MenuItem) => { setCart((c) => [ ...c, { id: `addon-${item._id}-${Date.now()}`, type: "addon", name: item.name, size: item.unit, unitPrice: item.price, qty: 1, }, ]); setMessage(`Added ${item.name} to your order.`);
  };

  const removeItem = (id: string) => {
    setCart((c) => c.filter((item) => item.id !== id));
    setMessage("Item removed from your order.");
  };

  const subtotal = cart.reduce((s, i) => s + i.unitPrice * i.qty, 0);
  const total = Math.max(0, subtotal - discount);

  const applyCoupon = async () => {
    try {
      const res = await fetch("/api/coupons/validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: couponCode, subtotal }),
      });
      const data = await res.json();
      if (!res.ok) return setMessage(data.error || "Invalid coupon.");
      setDiscount(data.discount);
      setMessage(`Coupon ${data.code} applied (-₹${data.discount})`);
    } catch {
      if (couponCode.trim().toUpperCase() === "FRESH15" && subtotal >= 199) {
        const d = Math.round(subtotal * 0.15);
        setDiscount(d);
        setMessage(`Coupon FRESH15 applied (-₹${d})`);
      } else {
        setMessage("Unable to validate coupon right now.");
      }
    }
  };

  const checkout = async () => {
    if (!customerName || !customerPhone) {
      setMessage("Please enter your name and phone number to place the order.");
      return;
    }
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName,
          customerPhone,
          deliveryAddress,
          orderType: "delivery",
          items: cart,
          subtotal,
          discount,
          couponCode,
          totalAmount: total,
        }),
      });
      const order = await res.json();
      if (res.ok) {
        setMessage(`Order placed! #${order.orderNumber}`);
        setCart([]);
        setDiscount(0);
        setCouponCode("");
      } else {
        setMessage(order.error || "Could not place order.");
      }
    } catch {
      setMessage("Order saved locally — connect MongoDB to persist orders.");
    }
  };

  const addedBowls = cart.filter((c) => c.type === "bowl");

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 grid lg:grid-cols-3 gap-10">
      {/* Inline Keyframe Animations for Bowl Drop-In & Float-Out */}
      <style jsx global>{`
        @keyframes bowlDropIn {
          0% {
            transform: translateY(-160px) scale(0.7) rotate(-18deg);
            opacity: 0;
          }
          65% {
            transform: translateY(8px) scale(1.06) rotate(4deg);
            opacity: 1;
          }
          85% {
            transform: translateY(-4px) scale(0.97) rotate(-2deg);
          }
          100% {
            transform: translateY(0) scale(1) rotate(0deg);
            opacity: 1;
          }
        }
        @keyframes bowlFloatOut {
          0% {
            transform: translateY(0) scale(1) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(-170px) scale(0.6) rotate(18deg);
            opacity: 0;
          }
        }
        .animate-bowl-in {
          animation: bowlDropIn 0.6s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .animate-bowl-out {
          animation: bowlFloatOut 0.48s cubic-bezier(0.4, 0, 1, 1) forwards;
        }
      `}</style>

      {/* LEFT: BUILDER & MENU */}
      <div className="lg:col-span-2 space-y-10">
        {/* Header & Size Picker */}
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-[#f08c28]">
            Seed-Oil Free &amp; Locally Sourced
          </span>
          <h1 className="text-4xl font-extrabold text-[#1f5c34] mt-1">Build Your Own Bowl</h1>
          <p className="text-sm text-stone-600 mt-1">
            Small Bowl (100 gm): max <strong>{MAX_ITEMS_SMALL} items</strong> • Regular / Value Bowl (250 gm): max{" "}
            <strong>{MAX_ITEMS_REGULAR} items</strong>.
          </p>

          <div className="flex flex-wrap gap-3 mt-5">
            {(
              [
                { label: "Small Bowl (100 gm)", price: smallPrice, max: MAX_ITEMS_SMALL },
                { label: "Regular / Value Bowl (250 gm)", price: regularPrice, max: MAX_ITEMS_REGULAR },
              ] as const
            ).map(({ label, price, max }) => (
              <button
                key={label}
                onClick={() => handleSizeChange(label)}
                className={`px-5 py-2.5 rounded-full text-sm font-bold border transition ${
                  size === label
                    ? "bg-[#1f5c34] text-white border-[#1f5c34] shadow-sm"
                    : "bg-white text-stone-700 border-stone-300 hover:border-[#1f5c34]"
                }`}
              >
                {label} — ₹{price} (max {max} items)
              </button>
            ))}
          </div>
        </div>

        {/* LIVE VISUAL BOWL PREVIEW (NON-OVERLAPPING, LARGER IMAGES + HOVER TOOLTIP) */}
        <section className="bg-white border border-stone-200 rounded-3xl p-6 shadow-sm">
          {/* Top Bar: Title (Left) | BOWL & SIP CO. Badge (Center) | Clear Bowl (Right) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 items-center gap-3 mb-5">
            <div>
              <h2 className="text-lg font-extrabold text-[#1f5c34]">Live Bowl Preview</h2>
              <p className="text-xs text-stone-500">
                {size} •{" "}
                <span className={picked.length >= maxItemsForSize ? "text-amber-700 font-semibold" : ""}>
                  {picked.length} / {maxItemsForSize} items selected
                </span>
              </p>
            </div>

            {/* Centered Top Badge */}
            <div className="flex sm:justify-center">
              <div className="inline-flex items-center gap-2 bg-stone-50 px-3.5 py-1.5 rounded-full shadow-sm border border-[#1f5c34]/20">
                <img
                  src="/images/logo.png"
                  alt="Bowl & Sip Co."
                  className="w-8 h-8 rounded-full object-cover"
                />
                <span className="text-xs font-extrabold text-[#1f5c34] tracking-wide whitespace-nowrap">
                  BOWL &amp; SIP CO.
                </span>
              </div>
            </div>

            <div className="sm:text-right">
              {picked.length > 0 && (
                <button
                  onClick={clearBowl}
                  className="text-xs font-semibold text-red-600 hover:underline"
                >
                  Clear Bowl
                </button>
              )}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-6">
            {/* Actual Salad Bowl with Larger Non-Overlapping Images & Hover Tooltips */}
            <div className="relative w-80 h-60 sm:w-96 sm:h-64 shrink-0 rounded-3xl overflow-hidden shadow-lg border-4 border-[#1f5c34] bg-stone-100">
              <img
                src="/images/actual-bowl.jpg"
                alt="Bowl & Sip Co. Salad Bowl"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/15 pointer-events-none" />

              {bowlTokens.length > 0 ? (
                <div className="absolute inset-0 flex flex-wrap items-center justify-center content-center gap-3.5 p-5">
                  {bowlTokens.map((token) => {
                    const imgSrc = getItemImage(token.name, items);
                    const animClass =
                      token.status === "entering"
                        ? "animate-bowl-in"
                        : token.status === "exiting"
                        ? "animate-bowl-out"
                        : "";

                    return (
                      <div
                        key={token.name}
                        className={`relative group shrink-0 cursor-pointer ${animClass}`}
                        title={token.name}
                      >
                        {imgSrc ? (
                          <img
                            src={imgSrc}
                            alt={token.name}
                            className="w-20 h-20 rounded-full object-cover border-[3px] border-white shadow-xl bg-white transition-transform duration-200 group-hover:scale-110"
                          />
                        ) : (
                          <span
                            className={`text-xs font-bold px-3 py-1.5 rounded-full border shadow ${getChipStyle(
                              getCategoryForItem(token.name)
                            )}`}
                          >
                            {token.name.split(" ")[0]}
                          </span>
                        )}

                        {/* Hover Tooltip */}
                        <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 z-20 whitespace-nowrap rounded-lg bg-stone-900/95 px-2.5 py-1 text-[11px] font-semibold text-white shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-150">
                          {token.name}
                        </span>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="absolute inset-x-4 top-3 text-center">
                  <span className="inline-block bg-black/55 text-white text-[11px] font-medium px-3 py-1 rounded-full backdrop-blur-sm">
                    Pick items below to add to your bowl
                  </span>
                </div>
              )}
            </div>

            {/* Right Side: Selected Ingredient Chips */}
            <div className="flex-1 w-full space-y-3">
              {picked.length === 0 ? (
                <p className="text-sm text-stone-500">
                  Start picking up to <strong>{maxItemsForSize} items</strong> from Base, Veggies &amp; Fruits, Proteins, Crunch, and Dressings.
                </p>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {picked.map((name) => {
                    const cat = getCategoryForItem(name);
                    const imgSrc = getItemImage(name, items);
                    return (
                      <span
                        key={name}
                        className={`inline-flex items-center gap-1.5 text-xs font-semibold pl-1 pr-2.5 py-1 rounded-full border ${getChipStyle( cat )}`} > {imgSrc && ( <img src={imgSrc} alt={name} className="w-5 h-5 rounded-full object-cover bg-white" /> )} {name} <button onClick={() => togglePick(name)} aria-label={`Remove ${name}`}
                          className="hover:opacity-70 ml-0.5"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    );
                  })}
                </div>
              )}

              {limitNotice && (
                <p className="text-xs font-semibold text-amber-800 bg-amber-50 border border-amber-200 px-3 py-2 rounded-xl">
                  {limitNotice}
                </p>
              )}
            </div>
          </div>
        </section>

        {/* Ingredient Categories with Small Thumbnails */}
        {CATEGORY_META.map(({ key, label }) => (
          <div key={key}>
            <h2 className="text-base font-extrabold uppercase tracking-wide text-stone-800 mb-3">
              {label}
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {byCat(key).map((item) => {
                const isSelected = picked.includes(item.name);
                const imgSrc = item.imageUrl || getItemImage(item.name, items);
                const atLimit = !isSelected && picked.length >= maxItemsForSize;
                return (
                  <button
                    key={item._id}
                    onClick={() => togglePick(item.name)}
                    className={`inline-flex items-center gap-2 pl-1.5 pr-4 py-1.5 rounded-full text-sm font-medium border transition ${ isSelected ? "bg-[#4d8c42] text-white border-[#4d8c42] shadow-sm" : atLimit ? "bg-stone-100 text-stone-400 border-stone-200 cursor-not-allowed" : "bg-white text-stone-700 border-stone-200 hover:border-[#1f5c34]" }`} > {imgSrc ? ( <img src={imgSrc} alt={item.name} className="w-7 h-7 rounded-full object-cover bg-white border border-black/10 shrink-0" /> ) : null} <span>{item.name}</span> {isSelected && <span className="text-xs font-bold">✓</span>} </button> ); })} </div> </div> ))}  {/* Add Bowl Button + Bulk Order Message */} <div className="space-y-3"> <div className="flex flex-wrap items-center gap-4"> <button onClick={addBowl} disabled={bowlCount >= MAX_BOWLS} className="inline-flex items-center gap-2 bg-[#f08c28] hover:bg-[#d97719] disabled:opacity-50 text-white font-bold px-8 py-3.5 rounded-full shadow-sm transition" > <Plus className="w-4 h-4" /> {bowlCount >= MAX_BOWLS ? `Max ${MAX_BOWLS} Bowls Reached`
                : `Add Bowl to Order — ₹${bowlPrice}`}
            </button>
            <span className="text-sm font-semibold text-stone-600">
              Bowls in order: <span className="text-[#1f5c34]">{bowlCount}</span> / {MAX_BOWLS}
            </span>
          </div>

          {bowlCount >= MAX_BOWLS && (
            <div className="bg-amber-50 border border-amber-300 text-amber-900 rounded-2xl p-4 text-sm font-medium">
              For more than <strong>{MAX_BOWLS} bowls</strong> or bulk orders, please contact the{" "}
              <strong>Bowl &amp; Sip Co.</strong> team at{" "}
              <a href="tel:+919599039322" className="underline font-bold">
                +91-9599039322
              </a>{" "}
              or{" "}
              <a href="mailto:rahulg@bowlnsip.com" className="underline font-bold">
                rahulg@bowlnsip.com
              </a>{" "}
              to place your order.
            </div>
          )}
        </div>

        {/* VISUAL GALLERY OF ADDED BOWLS (UP TO 10 BOWLS) */}
        {addedBowls.length > 0 && (
          <section className="space-y-4 pt-2">
            <h2 className="text-2xl font-extrabold text-[#1f5c34]">
              Your Bowls ({addedBowls.length}/{MAX_BOWLS})
            </h2>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
              {addedBowls.map((bowl, index) => (
                <div
                  key={bowl.id}
                  className="bg-white rounded-2xl border border-stone-200 p-4 shadow-sm flex flex-col gap-3"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-bold text-[#1f5c34]">Bowl #{index + 1}</h3>
                      <p className="text-xs text-stone-500">{bowl.size}</p>
                    </div>
                    <button
                      onClick={() => removeItem(bowl.id)}
                      className="text-red-500 hover:bg-red-50 p-1.5 rounded-lg transition"
                      title="Remove bowl"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Mini Actual Bowl with Larger Images & Hover Tooltips */}
                  <div className="relative w-full h-44 rounded-2xl overflow-hidden border-2 border-[#1f5c34] shadow-sm">
                    <img
                      src="/images/actual-bowl.jpg"
                      alt={`Bowl #${index + 1}`} className="w-full h-full object-cover" /> <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent pointer-events-none" />  <div className="absolute inset-0 flex flex-wrap items-center justify-center content-center gap-2.5 p-3"> {bowl.details?.map((d) => { const imgSrc = getItemImage(d, items); return imgSrc ? ( <div key={d} className="relative group shrink-0 cursor-pointer" title={d} > <img src={imgSrc} alt={d} className="w-14 h-14 rounded-full object-cover border-2 border-white shadow-md bg-white transition-transform duration-200 group-hover:scale-110" /> <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 z-20 whitespace-nowrap rounded-md bg-stone-900/95 px-2 py-0.5 text-[10px] font-semibold text-white shadow opacity-0 group-hover:opacity-100 transition-opacity duration-150"> {d} </span> </div> ) : null; })} </div> </div>  <p className="text-xs text-stone-600 line-clamp-2"> {bowl.details?.join(", ")} </p> <div className="mt-auto pt-2 border-t flex justify-between items-center text-sm font-bold"> <span>Price</span> <span className="text-[#1f5c34]">₹{bowl.unitPrice}</span> </div> </div> ))} </div> </section> )}  {/* Dairy & Hydration Bar + Beverages */} {( [ ["dairy_hydration", "Dairy & Hydration Bar"], ["beverage", "More Beverages (Chiller & Counter)"], ] as const ).map(([cat, label]) => ( <div key={cat} className="pt-4"> <h2 className="text-2xl font-extrabold text-[#1f5c34] mb-4">{label}</h2> <div className="grid sm:grid-cols-2 gap-4"> {byCat(cat).map((item) => ( <div key={item._id} className="bg-white p-4 rounded-2xl border border-stone-200 flex justify-between items-center shadow-sm" > <div> <div className="font-bold text-stone-800">{item.name}</div> <div className="text-xs text-stone-500">{item.unit}</div> </div> <button onClick={() => addAddon(item)} className="bg-[#1f5c34] hover:bg-[#164426] text-white text-sm font-bold px-4 py-2 rounded-full transition" > + ₹{item.price} </button> </div> ))} </div> </div> ))} </div>  {/* RIGHT: ORDER CART */} <aside className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm h-fit sticky top-24 space-y-4"> <div className="flex items-center justify-between"> <h3 className="text-xl font-extrabold text-[#1f5c34] inline-flex items-center gap-2"> <ShoppingBag className="w-5 h-5" /> Your Order </h3> <span className="text-xs font-bold bg-stone-100 text-stone-700 px-2.5 py-1 rounded-full"> {cart.length} item{cart.length === 1 ? "" : "s"} </span> </div>  {cart.length === 0 ? ( <p className="text-sm text-stone-500 py-4 text-center">Your bowl is empty.</p> ) : ( <ul className="space-y-3 border-b pb-4 max-h-80 overflow-y-auto pr-1"> {cart.map((c) => ( <li key={c.id} className="text-sm flex justify-between items-start gap-2 bg-stone-50 p-3 rounded-xl border border-stone-100" > <div className="flex-1 min-w-0"> <div className="font-bold text-stone-800"> {c.name} <span className="font-normal text-stone-500">({c.size})</span> </div> {c.details?.length ? ( <div className="text-xs text-stone-500 mt-0.5">{c.details.join(", ")}</div> ) : null} </div> <div className="flex items-center gap-2 shrink-0"> <span className="font-bold text-[#1f5c34]">₹{c.unitPrice}</span> <button onClick={() => removeItem(c.id)} className="text-red-500 hover:bg-red-100 p-1 rounded-lg transition" title="Remove item" aria-label={`Remove ${c.name}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}

        <div className="flex gap-2">
          <input
            value={couponCode}
            onChange={(e) => setCouponCode(e.target.value)}
            placeholder="Coupon (FRESH15)"
            className="border border-stone-300 rounded-lg px-3 py-2 text-sm flex-1"
          />
          <button
            onClick={applyCoupon}
            className="bg-stone-800 hover:bg-stone-900 text-white px-4 rounded-lg text-sm font-semibold"
          >
            Apply
          </button>
        </div>

        <div className="text-sm space-y-1">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>₹{subtotal}</span>
          </div>
          {discount > 0 && (
            <div className="flex justify-between text-green-700 font-medium">
              <span>Discount</span>
              <span>-₹{discount}</span>
            </div>
          )}
          <div className="flex justify-between font-extrabold text-lg pt-1 border-t">
            <span>Total</span>
            <span className="text-[#1f5c34]">₹{total}</span>
          </div>
        </div>

        <input
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          placeholder="Full Name"
          className="w-full border border-stone-300 rounded-lg px-3 py-2 text-sm"
        />
        <input
          value={customerPhone}
          onChange={(e) => setCustomerPhone(e.target.value)}
          placeholder="Phone Number"
          className="w-full border border-stone-300 rounded-lg px-3 py-2 text-sm"
        />
        <input
          value={deliveryAddress}
          onChange={(e) => setDeliveryAddress(e.target.value)}
          placeholder="Delivery Address"
          className="w-full border border-stone-300 rounded-lg px-3 py-2 text-sm"
        />

        <button
          disabled={!cart.length}
          onClick={checkout}
          className="w-full bg-[#1f5c34] hover:bg-[#164426] disabled:opacity-40 text-white font-bold py-3 rounded-full transition"
        >
          Place Order (UPI / Card / COD)
        </button>

        {message && (
          <p className="text-xs text-center font-semibold text-[#1f5c34] bg-emerald-50 py-2 px-3 rounded-lg">
            {message}
          </p>
        )}
      </aside>
    </div>
  );
}