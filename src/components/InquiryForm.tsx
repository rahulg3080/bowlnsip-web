"use client";
import { useState } from "react";

type Props = {
  type: "corporate_lunch" | "it_park_tieup" | "franchise";
  volumePlaceholder: string;
  submitLabel: string;
};

export default function InquiryForm({
  type,
  volumePlaceholder,
  submitLabel,
}: Props) {
  const [form, setForm] = useState({
    organizationName: "",
    contactName: "",
    email: "",
    phone: "",
    cityLocation: "",
    estimatedVolume: "",
    notes: "",
  });
  const [status, setStatus] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus("");
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, type }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus(data.error || "Could not submit request.");
      } else {
        setStatus("Thank you! Your inquiry has been saved and our team will contact you shortly.");
        setForm({
          organizationName: "",
          contactName: "",
          email: "",
          phone: "",
          cityLocation: "",
          estimatedVolume: "",
          notes: "",
        });
      }
    } catch {
      setStatus("Network error. Please try again or call +91-9599039322.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 sm:p-8 rounded-3xl border border-stone-200 shadow-sm space-y-4"
    >
      <div className="grid sm:grid-cols-2 gap-4">
        <input
          required
          placeholder="Company / Organization Name *"
          value={form.organizationName}
          onChange={(e) => setForm({ ...form, organizationName: e.target.value })}
          className="border border-stone-300 rounded-xl px-4 py-2.5 text-sm"
        />
        <input
          required
          placeholder="Your Full Name *"
          value={form.contactName}
          onChange={(e) => setForm({ ...form, contactName: e.target.value })}
          className="border border-stone-300 rounded-xl px-4 py-2.5 text-sm"
        />
        <input
          required
          type="email"
          placeholder="Work Email *"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="border border-stone-300 rounded-xl px-4 py-2.5 text-sm"
        />
        <input
          required
          placeholder="Phone Number *"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          className="border border-stone-300 rounded-xl px-4 py-2.5 text-sm"
        />
        <input
          placeholder="City / Location"
          value={form.cityLocation}
          onChange={(e) => setForm({ ...form, cityLocation: e.target.value })}
          className="border border-stone-300 rounded-xl px-4 py-2.5 text-sm"
        />
        <input
          placeholder={volumePlaceholder}
          value={form.estimatedVolume}
          onChange={(e) => setForm({ ...form, estimatedVolume: e.target.value })}
          className="border border-stone-300 rounded-xl px-4 py-2.5 text-sm"
        />
      </div>

      <textarea
        rows={3}
        placeholder="Additional details or preferred start date..."
        value={form.notes}
        onChange={(e) => setForm({ ...form, notes: e.target.value })}
        className="w-full border border-stone-300 rounded-xl px-4 py-2.5 text-sm"
      />

      <button
        type="submit"
        disabled={submitting}
        className="w-full sm:w-auto bg-[#1f5c34] hover:bg-[#164426] disabled:opacity-50 text-white font-bold px-8 py-3 rounded-full transition"
      >
        {submitting ? "Submitting..." : submitLabel}
      </button>

      {status && (
        <p className="text-xs font-semibold text-[#1f5c34] bg-emerald-50 px-4 py-2.5 rounded-xl">
          {status}
        </p>
      )}
    </form>
  );
}