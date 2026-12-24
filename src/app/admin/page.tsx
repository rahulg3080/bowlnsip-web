"use client";
import { useEffect, useState } from "react";

type Inquiry = {
  _id: string;
  type: "corporate_lunch" | "it_park_tieup" | "franchise";
  organizationName: string;
  contactName: string;
  email: string;
  phone: string;
  cityLocation?: string;
  estimatedVolume?: string;
  status: string;
};

type Coupon = {
  _id: string;
  code: string;
  description: string;
  discountType: "percent" | "flat";
  discountValue: number;
  minOrderAmount: number;
  maxDiscount: number;
  expiresAt: string;
  usageLimit: number;
  usedCount: number;
  isActive: boolean;
};

export default function AdminPortalPage() {
  const [tab, setTab] = useState<"inquiries" | "coupons">("coupons");
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [couponMsg, setCouponMsg] = useState("");
  const [form, setForm] = useState({
    code: "",
    description: "",
    discountType: "percent" as "percent" | "flat",
    discountValue: "15",
    minOrderAmount: "199",
    maxDiscount: "100",
    expiresAt: "",
    usageLimit: "0",
  });

  const loadData = () => {
    fetch("/api/inquiries")
      .then((r) => (r.ok ? r.json() : []))
      .then((d) => Array.isArray(d) && setInquiries(d));
    fetch("/api/coupons")
      .then((r) => (r.ok ? r.json() : []))
      .then((d) => Array.isArray(d) && setCoupons(d));
  };

  useEffect(() => {
    loadData();
  }, []);

  const createCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    setCouponMsg("");
    const res = await fetch("/api/coupons", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    if (!res.ok) {
      setCouponMsg(data.error || "Could not create coupon.");
      return;
    }
    setCouponMsg(`Coupon ${data.code} saved to database.`);
    setForm({
      code: "",
      description: "",
      discountType: "percent",
      discountValue: "15",
      minOrderAmount: "199",
      maxDiscount: "100",
      expiresAt: "",
      usageLimit: "0",
    });
    loadData();
  };

  const deleteCoupon = async (id: string) => {
    await fetch(`/api/coupons?id=${id}`, { method: "DELETE" });
    loadData();
  };

  return (
    <div className="bg-[#f8f7f2] min-h-screen py-12 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-3xl font-extrabold text-[#1f5c34]">Admin Portal</h1>
          <div className="flex gap-2">
            <button
              onClick={() => setTab("coupons")}
              className={`px-5 py-2 rounded-full text-sm font-bold ${
                tab === "coupons" ? "bg-[#1f5c34] text-white" : "bg-white border border-stone-200 text-stone-700"
              }`}
            >
              Coupons ({coupons.length})
            </button>
            <button
              onClick={() => setTab("inquiries")}
              className={`px-5 py-2 rounded-full text-sm font-bold ${
                tab === "inquiries" ? "bg-[#1f5c34] text-white" : "bg-white border border-stone-200 text-stone-700"
              }`}
            >
              Inquiries ({inquiries.length})
            </button>
          </div>
        </div>

        {tab === "coupons" && (
          <div className="space-y-6">
            <form
              onSubmit={createCoupon}
              className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm space-y-4"
            >
              <h2 className="text-lg font-extrabold text-[#1f5c34]">Create New Coupon</h2>
              <div className="grid sm:grid-cols-4 gap-3">
                <input
                  required
                  placeholder="Code (e.g., LAUNCH20)"
                  value={form.code}
                  onChange={(e) => setForm({ ...form, code: e.target.value })}
                  className="border border-stone-300 rounded-xl px-3 py-2 text-sm uppercase"
                />
                <select
                  value={form.discountType}
                  onChange={(e) =>
                    setForm({ ...form, discountType: e.target.value as "percent" | "flat" })
                  }
                  className="border border-stone-300 rounded-xl px-3 py-2 text-sm bg-white"
                >
                  <option value="percent">Percent (%)</option>
                  <option value="flat">Flat (₹)</option>
                </select>
                <input
                  required
                  type="number"
                  placeholder="Discount Value"
                  value={form.discountValue}
                  onChange={(e) => setForm({ ...form, discountValue: e.target.value })}
                  className="border border-stone-300 rounded-xl px-3 py-2 text-sm"
                />
                <input
                  required
                  type="date"
                  value={form.expiresAt}
                  onChange={(e) => setForm({ ...form, expiresAt: e.target.value })}
                  className="border border-stone-300 rounded-xl px-3 py-2 text-sm"
                />
                <input
                  type="number"
                  placeholder="Min Order (₹)"
                  value={form.minOrderAmount}
                  onChange={(e) => setForm({ ...form, minOrderAmount: e.target.value })}
                  className="border border-stone-300 rounded-xl px-3 py-2 text-sm"
                />
                <input
                  type="number"
                  placeholder="Max Discount (₹, 0=none)"
                  value={form.maxDiscount}
                  onChange={(e) => setForm({ ...form, maxDiscount: e.target.value })}
                  className="border border-stone-300 rounded-xl px-3 py-2 text-sm"
                />
                <input
                  type="number"
                  placeholder="Usage Limit (0=unlimited)"
                  value={form.usageLimit}
                  onChange={(e) => setForm({ ...form, usageLimit: e.target.value })}
                  className="border border-stone-300 rounded-xl px-3 py-2 text-sm"
                />
                <input
                  placeholder="Condition / Description"
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="border border-stone-300 rounded-xl px-3 py-2 text-sm"
                />
              </div>
              <div className="flex items-center gap-4">
                <button
                  type="submit"
                  className="bg-[#1f5c34] hover:bg-[#164426] text-white font-bold px-6 py-2.5 rounded-full text-sm"
                >
                  Save Coupon
                </button>
                {couponMsg && <span className="text-xs font-semibold text-[#1f5c34]">{couponMsg}</span>}
              </div>
            </form>

            <div className="bg-white rounded-3xl border border-stone-200 shadow-sm overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-stone-50 border-b text-xs uppercase text-stone-500">
                  <tr>
                    <th className="p-4">Code</th>
                    <th className="p-4">Discount</th>
                    <th className="p-4">Conditions</th>
                    <th className="p-4">Expires</th>
                    <th className="p-4">Usage</th>
                    <th className="p-4">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {coupons.map((c) => (
                    <tr key={c._id}>
                      <td className="p-4 font-extrabold text-[#1f5c34]">{c.code}</td>
                      <td className="p-4">
                        {c.discountType === "percent" ? `${c.discountValue}%` : `₹${c.discountValue}`}
                        {c.maxDiscount > 0 ? ` (max ₹${c.maxDiscount})` : ""}
                      </td>
                      <td className="p-4 text-xs text-stone-600">
                        Min ₹{c.minOrderAmount || 0} {c.description ? `• ${c.description}` : ""}
                      </td>
                      <td className="p-4 text-xs">
                        {new Date(c.expiresAt).toLocaleDateString("en-IN")}
                      </td>
                      <td className="p-4 text-xs">
                        {c.usedCount} / {c.usageLimit > 0 ? c.usageLimit : "∞"}
                      </td>
                      <td className="p-4">
                        <button
                          onClick={() => deleteCoupon(c._id)}
                          className="text-xs font-bold text-red-600 hover:underline"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === "inquiries" && (
          <div className="bg-white rounded-3xl border border-stone-200 shadow-sm overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-stone-50 border-b text-xs uppercase text-stone-500">
                <tr>
                  <th className="p-4">Organization</th>
                  <th className="p-4">Contact</th>
                  <th className="p-4">Location</th>
                  <th className="p-4">Volume</th>
                  <th className="p-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {inquiries.map((inq) => (
                  <tr key={inq._id}>
                    <td className="p-4 font-semibold">{inq.organizationName}</td>
                    <td className="p-4">
                      <div>{inq.contactName}</div>
                      <div className="text-xs text-stone-500">{inq.phone}</div>
                    </td>
                    <td className="p-4 text-stone-600">{inq.cityLocation || "—"}</td>
                    <td className="p-4 text-stone-600">{inq.estimatedVolume || "—"}</td>
                    <td className="p-4 capitalize">{inq.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}