"use client";
import { useEffect, useState } from "react";
import { Trash2, Plus, ShoppingBag, X } from "lucide-react";

type BowlSize = {
  _id: string;
  name: string;
  slug: string;
  weightGrams: number;
  price: number;
  maxItems: number;
};

type MenuItem = {
  _id: string;
  name: string;
  categoryId: string;
  price: number;
  unit: string;
  imageUrl?: string;
  stockQty?: number;
  isAvailable?: boolean;
};

type MenuCategory = {
  _id: string;
  name: string;
  slug: string;
  kind: "builder" | "addon";
  items: MenuItem[];
};

type Store = {
  _id: string;
  name: string;
  code: string;
  city: string;
};

type CartItem = {
  id: string;
  type: "bowl" | "addon";
  name: string;
  size?: string;
  details?: MenuItem[];
  unitPrice: number;
  qty: number;
};

type BowlToken = {
  item: MenuItem;
  status: "entering" | "settled" | "exiting";
};

const MAX_BOWLS = 10;

export default function MenuPage() {
  const [stores, setStores] = useState<Store[]>([]);
  const [activeStoreId, setActiveStoreId] = useState<string>("");
  const [bowlSizes, setBowlSizes] = useState<BowlSize[]>([]);
  const [categories, setCategories] = useState<MenuCategory[]>([]);
  const [selectedSize, setSelectedSize] = useState<BowlSize | null>(null);
  const [picked, setPicked] = useState<MenuItem[]>([]);
  const [bowlTokens, setBowlTokens] = useState<BowlToken[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);

  // Coupon state
  const [couponCode, setCouponCode] = useState("");
  const [discount, setDiscount] = useState(0);

  // Customer checkout state
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");

  // UI state
  const [message, setMessage] = useState("");
  const [limitNotice, setLimitNotice] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchMenu = async (storeId?: string) => {
    try {
      const url = storeId ? `/api/menu?storeId=${storeId}` : "/api/menu";
      const r = await fetch(url);
      if (!r.ok) throw new Error("Failed to load menu");
      const data = await r.json();
      setStores(data.stores || []);
      setActiveStoreId(data.activeStoreId || "");
      const sizes: BowlSize[] = data.bowlSizes || [];
      setBowlSizes(sizes);
      if (sizes.length > 0 && !selectedSize) {
        setSelectedSize(sizes[sizes.length - 1]);
      }
      setCategories(data.categories || []);
    } catch {
      setError("Unable to load menu from the database. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMenu();
  }, []);

  const builderCategories = categories.filter((c) => c.kind === "builder");
  const addonCategories = categories.filter((c) => c.kind === "addon");
  const maxItemsForSize = selectedSize?.maxItems ?? 0;
  const addedBowls = cart.filter((c) => c.type === "bowl");
  const bowlCount = addedBowls.length;

  const handleSizeChange = (size: BowlSize) => {
    setSelectedSize(size);
    if (picked.length > size.maxItems) {
      setLimitNotice(
        `${size.name} allows up to ${size.maxItems} items. Please remove ${
          picked.length - size.maxItems
        } item(s).`
      );
    } else {
      setLimitNotice("");
    }
  };

  const togglePick = (item: MenuItem) => {
    if (!selectedSize) return;
    if (item.isAvailable === false) return;
    const exists = picked.some((x) => x._id === item._id);

    if (exists) {
      setPicked((prev) => prev.filter((x) => x._id !== item._id));
      setLimitNotice("");
      setBowlTokens((prev) =>
        prev.map((t) =>
          t.item._id === item._id ? { ...t, status: "exiting" } : t
        )
      );
      setTimeout(() => {
        setBowlTokens((prev) => prev.filter((t) => t.item._id !== item._id));
      }, 500);
    } else {
      if (picked.length >= maxItemsForSize) {
        setLimitNotice(
          `Maximum ${maxItemsForSize} items allowed in a ${selectedSize.weightGrams} gm bowl. Add this bowl to your order to start a new one!`
        );
        return;
      }
      setLimitNotice("");
      setPicked((prev) => [...prev, item]);
      setBowlTokens((prev) => [...prev, { item, status: "entering" }]);
      setTimeout(() => {
        setBowlTokens((prev) =>
          prev.map((t) =>
            t.item._id === item._id && t.status === "entering"
              ? { ...t, status: "settled" }
              : t
          )
        );
      }, 650);
    }
  };

  const clearBowl = () => {
    setPicked([]);
    setLimitNotice("");
    setBowlTokens((prev) => prev.map((t) => ({ ...t, status: "exiting" })));
    setTimeout(() => setBowlTokens([]), 500);
  };

  const addBowl = () => {
    if (!selectedSize) return;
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
        `Maximum ${maxItemsForSize} items allowed in a ${selectedSize.weightGrams} gm bowl.`
      );
      return;
    }

    setCart((c) => [
      ...c,
      {
        id: `bowl-${Date.now()}`,
        type: "bowl",
        name: `Bowl #${bowlCount + 1}`,
        size: selectedSize.name,
        details: [...picked],
        unitPrice: selectedSize.price,
        qty: 1,
      },
    ]);
    clearBowl();
    setMessage(`Added bowl to your order (${bowlCount + 1}/${MAX_BOWLS} bowls).`);
  };

  const addAddon = (item: MenuItem) => {
    if (item.isAvailable === false) return;
    setCart((c) => [
      ...c,
      {
        id: `addon-${item._id}-${Date.now()}`,
        type: "addon",
        name: item.name,
        size: item.unit,
        unitPrice: item.price,
        qty: 1,
      },
    ]);
    setMessage(`Added ${item.name} to your order.`);
  };

  const removeItem = (id: string) => {
    setCart((c) => {
      const updated = c.filter((item) => item.id !== id);
      if (updated.length === 0) {
        setDiscount(0);
      }
      return updated;
    });
    setMessage("Item removed from your order.");
  };

  // Price & GST Calculations (Default: CGST 2.5% + SGST 2.5%)
  const subtotal = cart.reduce((s, i) => s + i.unitPrice * i.qty, 0);
  const taxableAmount = Math.max(0, subtotal - discount);
  const cgst = Math.round(taxableAmount * 0.025 * 100) / 100;
  const sgst = Math.round(taxableAmount * 0.025 * 100) / 100;
  const igst = 0;
  const totalGst = Math.round((cgst + sgst) * 100) / 100;
  const total = Math.round((taxableAmount + totalGst) * 100) / 100;

  const applyCoupon = async () => {
    if (subtotal <= 0) {
      setMessage("Add items to your order before applying a coupon.");
      return;
    }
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
      setMessage("Unable to validate coupon right now.");
    }
  };

  const checkout = async () => {
    if (!customerName.trim() || !customerPhone.trim() || !deliveryAddress.trim()) {
      setMessage("Please enter your name, phone number, and delivery address.");
      return;
    }

    const isLiveRazorpay =
      process.env.NEXT_PUBLIC_ENABLE_LIVE_RAZORPAY === "true";

    try {
      const rzpRes = await fetch("/api/razorpay/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: total,
          receipt: `bns_${Date.now()}`,
        }),
      });
      const rzpOrder = await rzpRes.json();

      if (!rzpRes.ok) {
        setMessage(rzpOrder.error || "Could not start payment.");
        return;
      }

      const saveOrderToDB = async (paymentRef: string, isSimulated: boolean) => {
        const res = await fetch("/api/orders", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            storeId: activeStoreId || undefined,
            customerName,
            customerPhone,
            deliveryAddress,
            orderType: "delivery",
            items: cart.map((c) => ({
              name: c.name,
              size: c.size,
              details: c.details?.map((d) => d.name) || [],
              qty: c.qty,
              unitPrice: c.unitPrice,
            })),
            subtotal,
            discount,
            couponCode: discount > 0 ? couponCode.trim().toUpperCase() : "",
            gstType: "intra",
            cgst,
            sgst,
            igst,
            totalGst,
            totalAmount: total,
            paymentMethod: isSimulated ? "RAZORPAY_DUMMY" : "RAZORPAY",
            paymentStatus: isSimulated ? "simulated" : "paid",
            transactionRef: paymentRef,
          }),
        });

        const order = await res.json();
        if (res.ok) {
          setMessage(
            isSimulated
              ? `Order placed (Test Mode — no money charged)! #${order.orderNumber}`
              : `Payment successful & Order placed! #${order.orderNumber}`
          );
          setCart([]);
          setDiscount(0);
          setCouponCode("");
          setCustomerName("");
          setCustomerPhone("");
          setDeliveryAddress("");
        } else {
          setMessage(order.error || "Could not save order.");
        }
      };

      if (!isLiveRazorpay || rzpOrder.mode === "dummy") {
        await saveOrderToDB(`DUMMY_TXN_${Date.now()}`, true);
        return;
      }

      const RazorpayCtor = (
        window as unknown as {
          Razorpay: new (opts: Record<string, unknown>) => { open: () => void };
        }
      ).Razorpay;

      if (!RazorpayCtor) {
        setMessage("Razorpay SDK failed to load. Please refresh and try again.");
        return;
      }

      const rzp = new RazorpayCtor({
        key: rzpOrder.keyId,
        amount: rzpOrder.amount,
        currency: rzpOrder.currency,
        name: "Bowl & Sip Co.",
        description: "Fresh Salad & Juice Order",
        order_id: rzpOrder.orderId,
        prefill: {
          name: customerName,
          contact: customerPhone,
        },
        theme: {
          color: "#1f5c34",
        },
        handler: async (response: {
          razorpay_order_id: string;
          razorpay_payment_id: string;
          razorpay_signature: string;
        }) => {
          const verifyRes = await fetch("/api/razorpay/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(response),
          });
          const verifyData = await verifyRes.json();
          if (verifyRes.ok && verifyData.verified) {
            await saveOrderToDB(response.razorpay_payment_id, false);
          } else {
            setMessage(verifyData.error || "Payment verification failed.");
          }
        },
      });

      rzp.open();
    } catch {
      setMessage("Could not connect to server to place order.");
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center text-stone-600 font-medium">
        Loading fresh menu from database...
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center text-red-700 font-semibold">
        {error}
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 grid lg:grid-cols-3 gap-10">
      <style jsx global>{`
        @keyframes bowlDropIn {
          0% { transform: translateY(-160px) scale(0.7) rotate(-18deg); opacity: 0; }
          65% { transform: translateY(8px) scale(1.06) rotate(4deg); opacity: 1; }
          85% { transform: translateY(-4px) scale(0.97) rotate(-2deg); }
          100% { transform: translateY(0) scale(1) rotate(0deg); opacity: 1; }
        }
        @keyframes bowlFloatOut {
          0% { transform: translateY(0) scale(1) rotate(0deg); opacity: 1; }
          100% { transform: translateY(-170px) scale(0.6) rotate(18deg); opacity: 0; }
        }
        .animate-bowl-in { animation: bowlDropIn 0.6s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
        .animate-bowl-out { animation: bowlFloatOut 0.48s cubic-bezier(0.4, 0, 1, 1) forwards; }
      `}</style>

      {/* LEFT PANEL: ORDER CART & PAYMENT WITH DEFAULT CGST + SGST */}
      <aside className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm h-fit lg:sticky lg:top-24 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-extrabold text-[#1f5c34] inline-flex items-center gap-2">
            <ShoppingBag className="w-5 h-5" /> Your Order
          </h3>
          <span className="text-xs font-bold bg-stone-100 text-stone-700 px-2.5 py-1 rounded-full">
            {cart.length} item{cart.length === 1 ? "" : "s"}
          </span>
        </div>

        {/* Store Selector */}
        {stores.length > 0 && (
          <div className="space-y-1">
            <label className="text-xs font-bold text-stone-600">
              Ordering from Store:
            </label>
            <select
              value={activeStoreId}
              onChange={(e) => {
                setActiveStoreId(e.target.value);
                setPicked([]);
                setBowlTokens([]);
                fetchMenu(e.target.value);
              }}
              className="w-full border border-stone-300 rounded-lg px-3 py-2 text-sm bg-white"
            >
              {stores.map((s) => (
                <option key={s._id} value={s._id}>
                  {s.name} ({s.code})
                </option>
              ))}
            </select>
          </div>
        )}

        {cart.length === 0 ? (
          <p className="text-sm text-stone-500 py-4 text-center">
            Your bowl is empty.
          </p>
        ) : (
          <ul className="space-y-3 border-b pb-4 max-h-80 overflow-y-auto pr-1">
            {cart.map((c) => (
              <li
                key={c.id}
                className="text-sm flex justify-between items-start gap-2 bg-stone-50 p-3 rounded-xl border border-stone-100"
              >
                <div className="flex-1 min-w-0">
                  <div className="font-bold text-stone-800">
                    {c.name}{" "}
                    <span className="font-normal text-stone-500">({c.size})</span>
                  </div>
                  {c.details?.length ? (
                    <div className="text-xs text-stone-500 mt-0.5">
                      {c.details.map((d) => d.name).join(", ")}
                    </div>
                  ) : null}
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="font-bold text-[#1f5c34]">₹{c.unitPrice}</span>
                  <button
                    onClick={() => removeItem(c.id)}
                    className="text-red-500 hover:bg-red-100 p-1 rounded-lg transition"
                    title="Remove item"
                    aria-label={`Remove ${c.name}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}

        {/* Coupon Box */}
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

        {/* Totals & GST Breakdown */}
        <div className="text-sm space-y-1.5">
          <div className="flex justify-between text-stone-700">
            <span>Subtotal</span>
            <span>₹{subtotal.toFixed(2)}</span>
          </div>
          {discount > 0 && (
            <div className="flex justify-between text-green-700 font-medium">
              <span>Discount</span>
              <span>-₹{discount.toFixed(2)}</span>
            </div>
          )}
          <div className="flex justify-between text-xs text-stone-500">
            <span>CGST (2.5%)</span>
            <span>₹{cgst.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-xs text-stone-500">
            <span>SGST (2.5%)</span>
            <span>₹{sgst.toFixed(2)}</span>
          </div>
          <div className="flex justify-between font-extrabold text-lg pt-2 border-t">
            <span>Total</span>
            <span className="text-[#1f5c34]">₹{total.toFixed(2)}</span>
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

      {/* RIGHT: BUILDER, YOUR BOWLS (MAX 10), & DRINKS WITH THUMBNAILS */}
      <div className="lg:col-span-2 space-y-10">
        {/* Header & DB-Driven Bowl Size Picker */}
        <div id="builder" className="scroll-mt-24">
          <span className="text-xs font-bold uppercase tracking-widest text-[#f08c28]">
            Seed-Oil Free &amp; Locally Sourced
          </span>
          <h1 className="text-4xl font-extrabold text-[#1f5c34] mt-1">
            Build Your Own Bowl
          </h1>
          <p className="text-sm text-stone-600 mt-1">
            Choose a bowl size below. All sizes, prices, and stock availability are loaded live from our database.
          </p>

          <div className="flex flex-wrap gap-3 mt-5">
            {bowlSizes.map((s) => (
              <button
                key={s._id}
                onClick={() => handleSizeChange(s)}
                className={`px-5 py-2.5 rounded-full text-sm font-bold border transition ${
                  selectedSize?._id === s._id
                    ? "bg-[#1f5c34] text-white border-[#1f5c34] shadow-sm"
                    : "bg-white text-stone-700 border-stone-300 hover:border-[#1f5c34]"
                }`}
              >
                {s.name} — ₹{s.price} (max {s.maxItems} items)
              </button>
            ))}
          </div>
        </div>

        {/* LIVE VISUAL BOWL PREVIEW */}
        <section className="bg-white border border-stone-200 rounded-3xl p-6 shadow-sm">
          <div className="grid grid-cols-1 sm:grid-cols-3 items-center gap-3 mb-5">
            <div>
              <h2 className="text-lg font-extrabold text-[#1f5c34]">
                Live Bowl Preview
              </h2>
              <p className="text-xs text-stone-500">
                {selectedSize?.name} •{" "}
                <span
                  className={
                    picked.length >= maxItemsForSize
                      ? "text-amber-700 font-semibold"
                      : ""
                  }
                >
                  {picked.length} / {maxItemsForSize} items selected
                </span>
              </p>
            </div>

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
            <div className="relative w-60 h-60 sm:w-64 sm:h-64 shrink-0 rounded-full overflow-hidden shadow-lg bg-white">
              <img
                src="/images/actual-bowl.jpg"
                alt="Bowl & Sip Co. Salad Bowl"
                className="w-full h-full object-cover scale-105 brightness-110 contrast-95"
              />
              <div className="absolute inset-0 bg-white/15 pointer-events-none" />

              {bowlTokens.length > 0 ? (
                <div className="absolute inset-0 flex flex-wrap items-center justify-center content-center gap-2.5 p-5">
                  {bowlTokens.map(({ item, status }) => (
                    <div
                      key={item._id}
                      className={`relative group shrink-0 cursor-pointer ${
                        status === "entering"
                          ? "animate-bowl-in"
                          : status === "exiting"
                          ? "animate-bowl-out"
                          : ""
                      }`}
                      title={item.name}
                    >
                      {item.imageUrl ? (
                        <img
                          src={item.imageUrl}
                          alt={item.name}
                          className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover border-[3px] border-white shadow-xl bg-white transition-transform duration-200 group-hover:scale-110"
                        />
                      ) : (
                        <span className="text-xs font-bold px-3 py-1.5 rounded-full border shadow bg-emerald-100 text-emerald-900 border-emerald-300">
                          {item.name.split(" ")[0]}
                        </span>
                      )}
                      <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 z-20 whitespace-nowrap rounded-lg bg-stone-900/95 px-2.5 py-1 text-[11px] font-semibold text-white shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-150">
                        {item.name}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="absolute inset-0 flex items-center justify-center p-6 text-center">
                  <span className="inline-block bg-black/60 text-white text-[11px] font-medium px-4 py-1.5 rounded-full backdrop-blur-sm leading-tight">
                    Pick items below to add to your bowl
                  </span>
                </div>
              )}
            </div>

            <div className="flex-1 w-full space-y-3">
              {picked.length === 0 ? (
                <p className="text-sm text-stone-500">
                  Start picking up to <strong>{maxItemsForSize} items</strong> from the categories below.
                </p>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {picked.map((item) => (
                    <span
                      key={item._id}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold pl-1 pr-2.5 py-1 rounded-full border bg-emerald-50 text-emerald-900 border-emerald-200"
                    >
                      {item.imageUrl && (
                        <img
                          src={item.imageUrl}
                          alt={item.name}
                          className="w-5 h-5 rounded-full object-cover bg-white"
                        />
                      )}
                      {item.name}
                      <button
                        onClick={() => togglePick(item)}
                        aria-label={`Remove ${item.name}`}
                        className="hover:opacity-70 ml-0.5"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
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

        {/* Dynamic Builder Categories */}
        {builderCategories.map((cat) => (
          <div key={cat._id}>
            <h2 className="text-base font-extrabold uppercase tracking-wide text-stone-800 mb-3">
              {cat.name}
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {cat.items.map((item) => {
                const isSelected = picked.some((x) => x._id === item._id);
                const outOfStock = item.isAvailable === false;
                const atLimit =
                  !isSelected && picked.length >= maxItemsForSize;
                return (
                  <button
                    key={item._id}
                    disabled={outOfStock}
                    onClick={() => togglePick(item)}
                    className={`inline-flex items-center gap-2 pl-1.5 pr-4 py-1.5 rounded-full text-sm font-medium border transition ${
                      outOfStock
                        ? "bg-stone-100 text-stone-400 border-stone-200 line-through cursor-not-allowed"
                        : isSelected
                        ? "bg-[#4d8c42] text-white border-[#4d8c42] shadow-sm"
                        : atLimit
                        ? "bg-stone-100 text-stone-400 border-stone-200 cursor-not-allowed"
                        : "bg-white text-stone-700 border-stone-200 hover:border-[#1f5c34]"
                    }`}
                  >
                    {item.imageUrl && (
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        className="w-7 h-7 rounded-full object-cover bg-white border border-black/10 shrink-0"
                      />
                    )}
                    <span>{item.name}</span>
                    {outOfStock && (
                      <span className="text-[10px] font-bold uppercase no-underline">
                        Out
                      </span>
                    )}
                    {isSelected && <span className="text-xs font-bold">✓</span>}
                  </button>
                );
              })}
            </div>
          </div>
        ))}

        {/* Add Bowl Button + Bulk Order Notice */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={addBowl}
              disabled={bowlCount >= MAX_BOWLS || !selectedSize}
              className="inline-flex items-center gap-2 bg-[#f08c28] hover:bg-[#d97719] disabled:opacity-50 text-white font-bold px-8 py-3.5 rounded-full shadow-sm transition"
            >
              <Plus className="w-4 h-4" />
              {bowlCount >= MAX_BOWLS
                ? `Max ${MAX_BOWLS} Bowls Reached`
                : `Add Bowl to Order — ₹${selectedSize?.price ?? 0}`}
            </button>
            <span className="text-sm font-semibold text-stone-600">
              Bowls in order:{" "}
              <span className="text-[#1f5c34]">{bowlCount}</span> / {MAX_BOWLS}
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
              <a
                href="mailto:rahulg@bowlnsip.com"
                className="underline font-bold"
              >
                rahulg@bowlnsip.com
              </a>{" "}
              to place your order.
            </div>
          )}
        </div>

        {/* YOUR BOWLS GALLERY (UP TO 10 BOWLS) */}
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
                      <h3 className="font-bold text-[#1f5c34]">
                        Bowl #{index + 1}
                      </h3>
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

                  <div className="relative w-36 h-36 mx-auto rounded-full overflow-hidden shadow-sm bg-white">
                    <img
                      src="/images/actual-bowl.jpg"
                      alt={`Bowl #${index + 1}`}
                      className="w-full h-full object-cover scale-105 brightness-110 contrast-95"
                    />
                    <div className="absolute inset-0 bg-white/15 pointer-events-none" />

                    <div className="absolute inset-0 flex flex-wrap items-center justify-center content-center gap-1.5 p-2.5">
                      {bowl.details?.map((d) =>
                        d.imageUrl ? (
                          <div
                            key={d._id}
                            className="relative group shrink-0 cursor-pointer"
                            title={d.name}
                          >
                            <img
                              src={d.imageUrl}
                              alt={d.name}
                              className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-md bg-white transition-transform duration-200 group-hover:scale-110"
                            />
                            <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 z-20 whitespace-nowrap rounded-md bg-stone-900/95 px-2 py-0.5 text-[10px] font-semibold text-white shadow opacity-0 group-hover:opacity-100 transition-opacity duration-150">
                              {d.name}
                            </span>
                          </div>
                        ) : null
                      )}
                    </div>
                  </div>

                  <p className="text-xs text-stone-600 line-clamp-2">
                    {bowl.details?.map((d) => d.name).join(", ")}
                  </p>
                  <div className="mt-auto pt-2 border-t flex justify-between items-center text-sm font-bold">
                    <span>Price</span>
                    <span className="text-[#1f5c34]">₹{bowl.unitPrice}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Dynamic Add-on Categories (Dairy & Hydration Bar, Beverages) WITH IMAGES */}
        {addonCategories.map((cat) => (
          <div key={cat._id} className="pt-4">
            <h2 className="text-2xl font-extrabold text-[#1f5c34] mb-4">
              {cat.name}
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {cat.items.map((item) => {
                const outOfStock = item.isAvailable === false;
                return (
                  <div
                    key={item._id}
                    className={`bg-white p-3.5 rounded-2xl border border-stone-200 flex justify-between items-center gap-3 shadow-sm ${
                      outOfStock ? "opacity-60" : ""
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      {item.imageUrl ? (
                        <img
                          src={item.imageUrl}
                          alt={item.name}
                          className="w-14 h-14 rounded-xl object-cover border border-stone-100 bg-stone-50 shrink-0"
                        />
                      ) : (
                        <div className="w-14 h-14 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-[#1f5c34] font-bold text-xs shrink-0">
                          SIP
                        </div>
                      )}
                      <div className="min-w-0">
                        <div className="font-bold text-stone-800 truncate">
                          {item.name}
                        </div>
                        <div className="text-xs text-stone-500">
                          {item.unit}
                          {outOfStock ? " • Out of Stock" : ""}
                        </div>
                      </div>
                    </div>

                    <button
                      disabled={outOfStock}
                      onClick={() => addAddon(item)}
                      className="bg-[#1f5c34] hover:bg-[#164426] disabled:bg-stone-300 disabled:cursor-not-allowed text-white text-sm font-bold px-4 py-2 rounded-full transition shrink-0"
                    >
                      {outOfStock ? "Out" : `+ ₹${item.price}`}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}