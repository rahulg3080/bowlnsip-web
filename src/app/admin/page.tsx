"use client";
import { useEffect, useState } from "react";

export default function AdminPage() {
  const [inventory, setInventory] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);

  const load = () => {
    fetch("/api/inventory").then((r) => r.json()).then(setInventory);
    fetch("/api/orders").then((r) => r.json()).then(setOrders);
  };

  useEffect(() => { load(); }, []);

  const updateStock = async (id: string, stockQty: number) => {
    await fetch("/api/inventory", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, stockQty }),
    });
    load();
  };

  const updateOrder = async (id: string, patch: any) => {
    await fetch("/api/orders", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, ...patch }),
    });
    load();
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-12">
      <h1 className="text-3xl font-extrabold text-[#1f5c34]">Admin: Inventory, Kitchen &amp; Delivery</h1>

      {/* Kitchen & Delivery */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold">Live Orders</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {orders.map((o) => (
            <div key={o._id} className="bg-white p-5 rounded-2xl border space-y-2 text-sm">
              <div className="flex justify-between font-bold">
                <span>#{o.orderNumber} — {o.customerName}</span>
                <span>₹{o.totalAmount}</span>
              </div>
              <div className="text-stone-500">{o.customerPhone} • {o.deliveryAddress || o.orderType}</div>
              <div className="flex flex-wrap gap-2 pt-2">
                {(["queued", "prepping", "ready", "handed_over"] as const).map((st) => (
                  <button
                    key={st}
                    onClick={() => updateOrder(o._id, { kitchenStatus: st })}
                    className={`px-3 py-1 rounded-full text-xs font-semibold border ${
                      o.kitchenStatus === st ? "bg-[#1f5c34] text-white" : "bg-stone-50"
                    }`}
                  >
                    Kitchen: {st}
                  </button>
                ))}
                {(["assigned", "out_for_delivery", "delivered"] as const).map((st) => (
                  <button
                    key={st}
                    onClick={() => updateOrder(o._id, { deliveryStatus: st })}
                    className={`px-3 py-1 rounded-full text-xs font-semibold border ${
                      o.deliveryStatus === st ? "bg-[#f08c28] text-white" : "bg-stone-50"
                    }`}
                  >
                    Delivery: {st}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Inventory Table */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold">Inventory Stock</h2>
        <div className="bg-white rounded-2xl border overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-stone-50 text-left">
              <tr>
                <th className="p-3">Item</th>
                <th className="p-3">Category</th>
                <th className="p-3">Stock</th>
                <th className="p-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {inventory.map((row) => (
                <tr key={row._id} className="border-t">
                  <td className="p-3 font-medium">{row.itemName}</td>
                  <td className="p-3 text-stone-500">{row.category}</td>
                  <td className={`p-3 font-bold ${row.stockQty <= row.reorderLevel ? "text-red-600" : "text-green-700"}`}>
                    {row.stockQty} {row.unit}
                  </td>
                  <td className="p-3">
                    <button
                      onClick={() => updateStock(row._id, row.stockQty + 500)}
                      className="bg-[#1f5c34] text-white text-xs px-3 py-1 rounded-full"
                    >
                      +500 Restock
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
