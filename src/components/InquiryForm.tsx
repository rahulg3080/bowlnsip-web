"use client";

import { useState } from "react";
import Link from "next/link";

type InquiryType = "corporate_lunch" | "it_park_tieup" | "franchise";

type InquiryFormProps = {
  type: InquiryType;
  title?: string;
  subtitle?: string;
  volumePlaceholder?: string;
  buttonLabel?: string;
  showPrivacyNote?: boolean;
};

const DEFAULT_COPY: Record<
  InquiryType,
  { title: string; subtitle: string; buttonLabel: string; volumePlaceholder: string }
> = {
  corporate_lunch: {
    title: "Request a Corporate Lunch Proposal",
    subtitle:
      "Tell us about your team size, office location in Noida, and preferred delivery schedule so we can prepare a custom plan.",
    buttonLabel: "Request a lunch proposal",
    volumePlaceholder: 'Estimated meals (e.g., "50 bowls/day, Weekly")',
  },
  it_park_tieup: {
    title: "Partner for an IT Park or Co-Working Counter",
    subtitle:
      "Share your campus, building, and available kiosk space so our team can discuss setting up a Bowl & Sip Co. counter.",
    buttonLabel: "Submit Tie-Up Inquiry",
    volumePlaceholder: 'Space / footfall (e.g., "250 sq ft kiosk, 150 meals/day")',
  },
  franchise: {
    title: "Apply for a Bowl & Sip Co. Franchise",
    subtitle:
      "Share your city, preferred store format, and space details so our team can review your application and connect with you.",
    buttonLabel: "Submit Franchise Application",
    volumePlaceholder: 'Format / space (e.g., "400 sq ft high-street store" or "Cloud kitchen")',
  },
};

export default function InquiryForm({
  type,
  title,
  subtitle,
  volumePlaceholder,
  buttonLabel,
  showPrivacyNote,
}: InquiryFormProps) {
  const defaults = DEFAULT_COPY[type];
  const finalTitle = title ?? defaults.title;
  const finalSubtitle = subtitle ?? defaults.subtitle;
  const finalButtonLabel = buttonLabel ?? defaults.buttonLabel;
  const finalVolumePlaceholder = volumePlaceholder ?? defaults.volumePlaceholder;
  const displayPrivacyNote = showPrivacyNote ?? type !== "franchise";

  const [contactName, setContactName] = useState("");
  const [organizationName, setOrganizationName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [cityLocation, setCityLocation] = useState("");
  const [estimatedVolume, setEstimatedVolume] = useState("");
  const [notes, setNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMsg("");
    setErrorMsg("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type,
          organizationName,
          contactName,
          email,
          phone,
          cityLocation,
          estimatedVolume,
          notes,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Could not submit your inquiry.");
        return;
      }

      setSuccessMsg(
        "Thank you! Your inquiry has been saved. Our Bowl & Sip Co. team will reach out shortly."
      );
      setContactName("");
      setOrganizationName("");
      setEmail("");
      setPhone("");
      setCityLocation("");
      setEstimatedVolume("");
      setNotes("");
    } catch {
      setErrorMsg("Unable to connect to the server. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      id="enquiry"
      className="bg-white rounded-3xl border border-stone-200 p-8 sm:p-10 shadow-sm space-y-6 scroll-mt-24"
    >
      <div className="space-y-1.5">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1f5c34]">
          {finalTitle}
        </h2>
        <p className="text-sm text-stone-600">{finalSubtitle}</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <input
            type="text"
            required
            value={contactName}
            onChange={(e) => setContactName(e.target.value)}
            placeholder="Contact Name *"
            className="w-full border border-stone-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#1f5c34]"
          />
          <input
            type="text"
            required
            value={organizationName}
            onChange={(e) => setOrganizationName(e.target.value)}
            placeholder="Company / Organization *"
            className="w-full border border-stone-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#1f5c34]"
          />
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Work Email *"
            className="w-full border border-stone-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#1f5c34]"
          />
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Phone Number *"
            className="w-full border border-stone-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#1f5c34]"
          />
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <input
            type="text"
            value={cityLocation}
            onChange={(e) => setCityLocation(e.target.value)}
            placeholder="Office building, sector & city"
            className="w-full border border-stone-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#1f5c34]"
          />
          <input
            type="text"
            value={estimatedVolume}
            onChange={(e) => setEstimatedVolume(e.target.value)}
            placeholder={finalVolumePlaceholder}
            className="w-full border border-stone-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#1f5c34]"
          />
        </div>

        <textarea
          rows={4}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Preferred schedule, frequency, or dietary requests (optional)"
          className="w-full border border-stone-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#1f5c34]"
        />

        {displayPrivacyNote && (
          <p className="text-xs text-stone-500">
            We&apos;ll use these details to respond to your enquiry. Read our{" "}
            <Link href="/privacy-policy" className="underline hover:text-[#1f5c34]">
              privacy policy
            </Link>
            .
          </p>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="bg-[#1f5c34] hover:bg-[#164426] disabled:opacity-50 text-white font-bold px-8 py-3.5 rounded-full shadow-sm transition text-sm"
        >
          {submitting ? "Submitting..." : finalButtonLabel}
        </button>

        {successMsg && (
          <p className="text-sm font-semibold text-[#1f5c34] bg-emerald-50 border border-emerald-200 px-4 py-3 rounded-xl">
            {successMsg}
          </p>
        )}
        {errorMsg && (
          <p className="text-sm font-semibold text-red-700 bg-red-50 border border-red-200 px-4 py-3 rounded-xl">
            {errorMsg}
          </p>
        )}
      </form>
    </div>
  );
}