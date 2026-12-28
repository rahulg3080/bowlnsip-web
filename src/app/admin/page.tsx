"use client";

import { useEffect, useState } from "react";
import { Trash2, Save, Lock, LogOut } from "lucide-react";

type AdminInfo = {
  userId: string;
  name: string;
  role: string;
};

type Coupon = {
  _id: string;
  code: string;
  discountType: "percent" | "flat";
  discountValue: number;
  minOrder?: number;
  maxDiscount?: number;
  usageLimit?: number;
  usedCount?: number;
  description?: string;
  expiresAt?: string;
  isActive: boolean;
};

type Inquiry = {
  _id: string;
  type: string;
  organizationName: string;
  contactName: string;
  email: string;
  phone: string;
  cityLocation: string;
  estimatedVolume: string;
  notes: string;
  status: string;
  createdAt: string;
};

type Store = {
  _id: string;
  name: string;
  code: string;
  city: string;
};

type InventoryItem = {
  _id: string;
  name: string;
  unit: string;
  price: number;
  imageUrl?: string;
  stockQty: number;
  isAvailable: boolean;
};

export default function AdminPortalPage() {
  const [authChecking, setAuthChecking] = useState(true);
  const [admin, setAdmin] = useState<AdminInfo | null>(null);

  // Login form state
  const [loginUserId, setLoginUserId] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  const [tab, setTab] = useState<"coupons" | "inventory" | "inquiries">("coupons");

  // Coupons state
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [code, setCode] = useState("");
  const [discountType, setDiscountType] = useState<"percent" | "flat">("percent");
  const [discountValue, setDiscountValue] = useState("15");
  const [expiresAt, setExpiresAt] = useState("");
  const [minOrder, setMinOrder] = useState("199");
  const [maxDiscount, setMaxDiscount] = useState("100");
  const [usageLimit, setUsageLimit] = useState("0");
  const [description, setDescription] = useState("");

  // Inquiries state
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);

  // Inventory state
  const [stores, setStores] = useState<Store[]>([]);
  const [selectedStoreId, setSelectedStoreId] = useState("");
  const [inventoryItems, setInventoryItems] = useState<InventoryItem[]>([]);
  const [savingItemId, setSavingItemId] = useState<string | null>(null);

  const [msg, setMsg] = useState("");

  const loadCoupons = async () => {
    const res = await fetch("/api/coupons");
    if (res.ok) setCoupons(await res.json());
  };

  const loadInquiries = async () => {
    const res = await fetch("/api/inquiries");
    if (res.ok) setInquiries(await res.json());
  };

  const loadInventory = async (storeId?: string) => {
    const url = storeId ? `/api/inventory?storeId=${storeId}` : "/api/inventory";
    const res = await fetch(url);
    if (res.ok) {
      const data = await res.json();
      setStores(data.stores || []);
      setSelectedStoreId(data.activeStoreId || "");
      setInventoryItems(data.items || []);
    }
  };

  const loadAllData = async () => {
    await Promise.all([loadCoupons(), loadInquiries(), loadInventory()]);
  };

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/admin/me");
        if (res.ok) {
          const data = await res.json();
          setAdmin(data.admin);
          await loadAllData();
        }
      } finally {
        setAuthChecking(false);
      }
    })();
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    setLoggingIn(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: loginUserId.trim(),
          password: loginPassword,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setLoginError(data.error || "Invalid credentials.");
        return;
      }
      setAdmin(data.admin);
      setLoginPassword("");
      await loadAllData();
    } catch {
      setLoginError("Could not connect to server.");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    setAdmin(null);
    setMsg("");
  };

  const handleSaveCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg("");
    const res = await fetch("/api/coupons", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        code,
        discountType,
        discountValue: Number(discountValue),
        expiresAt: expiresAt || undefined,
        minOrder: Number(minOrder || 0),
        maxDiscount: Number(maxDiscount || 0),
        usageLimit: Number(usageLimit || 0),
        description,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      setMsg(data.error || "Failed to save coupon.");
      return;
    }
    setCode("");
    setDescription("");
    setMsg(`Coupon ${data.code} created!`);
    loadCoupons();
  };

  const handleDeleteCoupon = async (id: string) => {
    const res = await fetch(`/api/coupons?id=${id}`, { method: "DELETE" });
    if (res.ok) {
      setMsg("Coupon deleted.");
      loadCoupons();
    }
  };

  const updateLocalItem = (
    id: string,
    field: "stockQty" | "isAvailable",
    value: number | boolean
  ) => {
    setInventoryItems((prev) =>
      prev.map((item) => (item._id === id ? { ...item, [field]: value } : item))
    );
  };

  const handleSaveInventoryRow = async (item: InventoryItem) => {
    if (!selectedStoreId) return;
    setSavingItemId(item._id);
    setMsg("");
    const res = await fetch("/api/inventory", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        storeId: selectedStoreId,
        menuItemId: item._id,
        stockQty: item.stockQty,
        isAvailable: item.isAvailable,
      }),
    });
    setSavingItemId(null);
    if (res.ok) {
      setMsg(`Saved stock for ${item.name}.`);
    } else {
      setMsg(`Failed to save stock for ${item.name}.`);
    }
  };

  if (authChecking) {
    return (
      <div className="max-w-md mx-auto px-4 py-24 text-center text-stone-600 font-medium">
        Checking admin session...
      </div>
    );
  }

  if (!admin) {
    return (
      <div className="max-w-md mx-auto px-4 py-16">
        <form
          onSubmit={handleLogin}
          className="bg-white rounded-3xl border border-stone-200 p-8 shadow-sm space-y-5"
        >
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-full bg-emerald-50 text-[#1f5c34] flex items-center justify-center mx-auto">
              <Lock className="w-6 h-6" />
            </div>
            <h1 className="text-2xl font-extrabold text-[#1f5c34]">
              Admin Login
            </h1>
            <p className="text-xs text-stone-500">
              Sign in with your Bowl &amp; Sip Co. admin credentials.
            </p>
          </div>

          <div className="space-y-3">
            <input
              required
              autoComplete="username"
              value={loginUserId}
              onChange={(e) => setLoginUserId(e.target.value)}
              placeholder="Admin User ID"
              className="w-full border border-stone-300 rounded-xl px-4 py-2.5 text-sm"
            />
            <input
              required
              type="password"
              autoComplete="current-password"
              value={loginPassword}
              onChange={(e) => setLoginPassword(e.target.value)}
              placeholder="Password"
              className="w-full border border-stone-300 rounded-xl px-4 py-2.5 text-sm"
            />
          </div>

          {loginError && (
            <p className="text-xs font-semibold text-red-700 bg-red-50 border border-red-200 px-3 py-2 rounded-lg text-center">
              {loginError}
            </p>
          )}

          <button
            type="submit"
            disabled={loggingIn}
            className="w-full bg-[#1f5c34] hover:bg-[#164426] disabled:opacity-50 text-white font-bold py-2.5 rounded-full text-sm transition"
          >
            {loggingIn ? "Signing in..." : "Sign In"}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-6">
      {/* Header & Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1f5c34]">
            Admin Portal
          </h1>
          <p className="text-xs text-stone-500 mt-1">
            Signed in as <strong>{admin.name}</strong> ({admin.userId})
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setTab("coupons")}
            className={`px-5 py-2 rounded-full text-sm font-bold border transition ${
              tab === "coupons"
                ? "bg-[#1f5c34] text-white border-[#1f5c34]"
                : "bg-white text-stone-700 border-stone-200 hover:border-[#1f5c34]"
            }`}
          >
            Coupons ({coupons.length})
          </button>
          <button
            onClick={() => setTab("inventory")}
            className={`px-5 py-2 rounded-full text-sm font-bold border transition ${
              tab === "inventory"
                ? "bg-[#1f5c34] text-white border-[#1f5c34]"
                : "bg-white text-stone-700 border-stone-200 hover:border-[#1f5c34]"
            }`}
          >
            Store Inventory ({stores.length})
          </button>
          <button
            onClick={() => setTab("inquiries")}
            className={`px-5 py-2 rounded-full text-sm font-bold border transition ${
              tab === "inquiries"
                ? "bg-[#1f5c34] text-white border-[#1f5c34]"
                : "bg-white text-stone-700 border-stone-200 hover:border-[#1f5c34]"
            }`}
          >
            Inquiries ({inquiries.length})
          </button>
          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-bold border border-red-200 text-red-700 bg-white hover:bg-red-50 transition"
          >
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>
      </div>

      {msg && (
        <div className="bg-emerald-50 border border-emerald-200 text-[#1f5c34] px-4 py-2.5 rounded-xl text-sm font-semibold">
          {msg}
        </div>
      )}

      {/* TAB 1: COUPONS */}
      {tab === "coupons" && (
        <div className="space-y-6">
          <form
            onSubmit={handleSaveCoupon}
            className="bg-white rounded-3xl border border-stone-200 p-6 shadow-sm space-y-4"
          >
            <h2 className="text-lg font-extrabold text-[#1f5c34]">
              Create New Coupon
            </h2>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <input
                required
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                placeholder="CODE (E.G., LAUNCH20)"
                className="border border-stone-300 rounded-xl px-4 py-2.5 text-sm uppercase"
              />
              <select
                value={discountType}
                onChange={(e) =>
                  setDiscountType(e.target.value as "percent" | "flat")
                }
                className="border border-stone-300 rounded-xl px-4 py-2.5 text-sm bg-white"
              >
                <option value="percent">Percent (%)</option>
                <option value="flat">Flat (₹)</option>
              </select>
              <input
                type="number"
                required
                value={discountValue}
                onChange={(e) => setDiscountValue(e.target.value)}
                placeholder="Discount Value"
                className="border border-stone-300 rounded-xl px-4 py-2.5 text-sm"
              />
              <input
                type="date"
                value={expiresAt}
                onChange={(e) => setExpiresAt(e.target.value)}
                className="border border-stone-300 rounded-xl px-4 py-2.5 text-sm"
              />
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <input
                type="number"
                value={minOrder}
                onChange={(e) => setMinOrder(e.target.value)}
                placeholder="Min Order (₹)"
                className="border border-stone-300 rounded-xl px-4 py-2.5 text-sm"
              />
              <input
                type="number"
                value={maxDiscount}
                onChange={(e) => setMaxDiscount(e.target.value)}
                placeholder="Max Discount (₹)"
                className="border border-stone-300 rounded-xl px-4 py-2.5 text-sm"
              />
              <input
                type="number"
                value={usageLimit}
                onChange={(e) => setUsageLimit(e.target.value)}
                placeholder="Usage Limit (0 = unlimited)"
                className="border border-stone-300 rounded-xl px-4 py-2.5 text-sm"
              />
              <input
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Condition / Description"
                className="border border-stone-300 rounded-xl px-4 py-2.5 text-sm"
              />
            </div>

            <button
              type="submit"
              className="bg-[#1f5c34] hover:bg-[#164426] text-white font-bold px-6 py-2.5 rounded-full text-sm transition"
            >
              Save Coupon
            </button>
          </form>

          <div className="bg-white rounded-3xl border border-stone-200 overflow-x-auto shadow-sm">
            <table className="w-full text-sm text-left">
              <thead className="bg-stone-50 text-xs font-bold uppercase text-stone-500 border-b">
                <tr>
                  <th className="px-5 py-3">Code</th>
                  <th className="px-5 py-3">Discount</th>
                  <th className="px-5 py-3">Conditions</th>
                  <th className="px-5 py-3">Expires</th>
                  <th className="px-5 py-3">Usage</th>
                  <th className="px-5 py-3">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {coupons.map((c) => (
                  <tr key={c._id}>
                    <td className="px-5 py-3 font-bold text-[#1f5c34]">
                      {c.code}
                    </td>
                    <td className="px-5 py-3">
                      {c.discountType === "percent"
                        ? `${c.discountValue}%`
                        : `₹${c.discountValue}`}
                    </td>
                    <td className="px-5 py-3 text-stone-600">
                      {c.description || `Min ₹${c.minOrder || 0}`}
                    </td>
                    <td className="px-5 py-3">
                      {c.expiresAt
                        ? new Date(c.expiresAt).toLocaleDateString("en-IN")
                        : "—"}
                    </td>
                    <td className="px-5 py-3">
                      {c.usedCount || 0} / {c.usageLimit || "∞"}
                    </td>
                    <td className="px-5 py-3">
                      <button
                        onClick={() => handleDeleteCoupon(c._id)}
                        className="text-red-600 hover:bg-red-50 p-1.5 rounded-lg"
                        title="Delete coupon"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
                {coupons.length === 0 && (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-5 py-8 text-center text-stone-500"
                    >
                      No coupons created yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: STORE-WISE INVENTORY */}
      {tab === "inventory" && (
        <div className="space-y-5">
          <div className="bg-white rounded-3xl border border-stone-200 p-5 shadow-sm flex flex-wrap items-center gap-4">
            <label className="text-sm font-bold text-[#1f5c34]">
              Select Store:
            </label>
            <select
              value={selectedStoreId}
              onChange={(e) => {
                setSelectedStoreId(e.target.value);
                loadInventory(e.target.value);
              }}
              className="border border-stone-300 rounded-xl px-4 py-2 text-sm bg-white min-w-[240px]"
            >
              {stores.map((s) => (
                <option key={s._id} value={s._id}>
                  {s.name} ({s.code})
                </option>
              ))}
            </select>
          </div>

          <div className="bg-white rounded-3xl border border-stone-200 overflow-x-auto shadow-sm">
            <table className="w-full text-sm text-left">
              <thead className="bg-stone-50 text-xs font-bold uppercase text-stone-500 border-b">
                <tr>
                  <th className="px-5 py-3">Menu Item</th>
                  <th className="px-5 py-3">Unit / Price</th>
                  <th className="px-5 py-3">Stock Qty</th>
                  <th className="px-5 py-3">Available</th>
                  <th className="px-5 py-3">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {inventoryItems.map((item) => (
                  <tr key={item._id}>
                    <td className="px-5 py-3 font-semibold text-stone-800">
                      {item.name}
                    </td>
                    <td className="px-5 py-3 text-stone-500">
                      {item.unit} {item.price > 0 ? `• ₹${item.price}` : ""}
                    </td>
                    <td className="px-5 py-3">
                      <input
                        type="number"
                        min={0}
                        value={item.stockQty}
                        onChange={(e) =>
                          updateLocalItem(
                            item._id,
                            "stockQty",
                            Math.max(0, Number(e.target.value))
                          )
                        }
                        className="border border-stone-300 rounded-lg px-3 py-1.5 w-24 text-sm"
                      />
                    </td>
                    <td className="px-5 py-3">
                      <input
                        type="checkbox"
                        checked={item.isAvailable}
                        onChange={(e) =>
                          updateLocalItem(
                            item._id,
                            "isAvailable",
                            e.target.checked
                          )
                        }
                        className="w-4 h-4 accent-[#1f5c34]"
                      />
                    </td>
                    <td className="px-5 py-3">
                      <button
                        onClick={() => handleSaveInventoryRow(item)}
                        disabled={savingItemId === item._id}
                        className="inline-flex items-center gap-1.5 bg-[#1f5c34] hover:bg-[#164426] disabled:opacity-50 text-white text-xs font-bold px-3.5 py-2 rounded-full"
                      >
                        <Save className="w-3.5 h-3.5" />
                        {savingItemId === item._id ? "Saving..." : "Save"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: INQUIRIES */}
      {tab === "inquiries" && (
        <div className="bg-white rounded-3xl border border-stone-200 overflow-x-auto shadow-sm">
          <table className="w-full text-sm text-left">
            <thead className="bg-stone-50 text-xs font-bold uppercase text-stone-500 border-b">
              <tr>
                <th className="px-5 py-3">Type</th>
                <th className="px-5 py-3">Organization</th>
                <th className="px-5 py-3">Contact</th>
                <th className="px-5 py-3">Location</th>
                <th className="px-5 py-3">Volume</th>
                <th className="px-5 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {inquiries.map((inq) => (
                <tr key={inq._id}>
                  <td className="px-5 py-3 font-semibold text-[#1f5c34]">
                    {inq.type}
                  </td>
                  <td className="px-5 py-3 font-bold">{inq.organizationName}</td>
                  <td className="px-5 py-3">
                    {inq.contactName}
                    <div className="text-xs text-stone-500">
                      {inq.phone} • {inq.email}
                    </div>
                  </td>
                  <td className="px-5 py-3 text-stone-600">{inq.cityLocation}</td>
                  <td className="px-5 py-3 text-stone-600">
                    {inq.estimatedVolume}
                  </td>
                  <td className="px-5 py-3 uppercase text-xs font-bold">
                    {inq.status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}