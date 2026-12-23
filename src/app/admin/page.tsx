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
  notes?: string;
  status: string;
  createdAt: string;
};

const TYPE_LABEL: Record<Inquiry["type"], string> = {
  corporate_lunch: "Corporate Lunch",
  it_park_tieup: "IT Park Tie-Up",
  franchise: "Franchise",
};

export default function AdminPortalPage() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/inquiries")
      .then((r) => (r.ok ? r.json() : []))
      .then((data) => {
        if (Array.isArray(data)) setInquiries(data);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="bg-[#f8f7f2] min-h-screen py-12 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#f08c28]">
              Store Ops • Opens 6:00 AM Daily
            </span>
            <h1 className="text-3xl font-extrabold text-[#1f5c34]">
              Store Ops / Admin Portal
            </h1>
          </div>
          <span className="bg-white border border-stone-200 px-4 py-2 rounded-full text-sm font-bold text-[#1f5c34]">
            Total Inquiries: {inquiries.length}
          </span>
        </div>

        <div className="bg-white rounded-3xl border border-stone-200 shadow-sm overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-stone-50 border-b text-xs uppercase text-stone-500">
              <tr>
                <th className="p-4">Type</th>
                <th className="p-4">Organization</th>
                <th className="p-4">Contact</th>
                <th className="p-4">Location</th>
                <th className="p-4">Volume / Format</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {loading ? (
                <tr>
                  <td colSpan={6} className="p-6 text-center text-stone-500">
                    Loading inquiries...
                  </td>
                </tr>
              ) : inquiries.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-6 text-center text-stone-500">
                    No subscription or tie-up inquiries yet.
                  </td>
                </tr>
              ) : (
                inquiries.map((inq) => (
                  <tr key={inq._id} className="hover:bg-stone-50/70">
                    <td className="p-4 font-bold text-[#1f5c34]">
                      {TYPE_LABEL[inq.type] || inq.type}
                    </td>
                    <td className="p-4 font-semibold text-stone-800">
                      {inq.organizationName}
                    </td>
                    <td className="p-4">
                      <div>{inq.contactName}</div>
                      <div className="text-xs text-stone-500">{inq.phone}</div>
                      <div className="text-xs text-stone-500">{inq.email}</div>
                    </td>
                    <td className="p-4 text-stone-600">{inq.cityLocation || "—"}</td>
                    <td className="p-4 text-stone-600">{inq.estimatedVolume || "—"}</td>
                    <td className="p-4">
                      <span className="inline-block bg-emerald-50 text-[#1f5c34] text-xs font-bold px-2.5 py-1 rounded-full capitalize">
                        {inq.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}