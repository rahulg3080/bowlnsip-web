import Image from "next/image";
import InquiryForm from "@/components/InquiryForm";

export default function ItParkTieupsPage() {
  return (
    <div className="bg-[#f8f7f2] min-h-screen py-12 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto space-y-10">
        <div className="relative h-72 sm:h-96 rounded-3xl overflow-hidden shadow-lg border border-stone-200">
          <Image
            src="/images/it-park-kiosk.jpg"
            alt="IT Park and Co-Working Space Tie-Ups"
            fill
            priority
            className="object-cover"
          />
        </div>

        <div className="space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#f08c28]">
            Campus Kiosks &amp; Cafeterias
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1f5c34]">
            IT Park &amp; Co-Working Tie-Ups
          </h1>
          <p className="text-stone-600 leading-relaxed">
            Bring a self-pick Bowl &amp; Sip Co. counter directly to your tech park, business campus, or co-working hub—operating from 6:00 AM daily for morning gym-goers, breakfast bowls, and lunch rushes.
          </p>
        </div>

        <InquiryForm
          type="it_park_tieup"
          volumePlaceholder="Available Space / Footfall (e.g., 200 sq ft)"
          submitLabel="Propose a Tie-Up"
        />
      </div>
    </div>
  );
}