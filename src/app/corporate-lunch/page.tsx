import Image from "next/image";
import InquiryForm from "@/components/InquiryForm";

export default function CorporateLunchPage() {
  return (
    <div className="bg-[#f8f7f2] min-h-screen py-12 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto space-y-10">
        <div className="relative h-72 sm:h-96 rounded-3xl overflow-hidden shadow-lg border border-stone-200">
          <Image
            src="/images/corporate-lunch.jpg"
            alt="Corporate Lunch Subscriptions"
            fill
            priority
            className="object-cover"
          />
        </div>

        <div className="space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#f08c28]">
            Daily Operations Start at 6:00 AM
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1f5c34]">
            Corporate Lunch Subscriptions
          </h1>
          <p className="text-stone-600 leading-relaxed">
            Fuel your teams with fresh, seed-oil-free salad bowls, fruit bowls, and cold-pressed juices delivered right to your office pantry—weekly or monthly plans available with zero hassle.
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-4">
          {[
            { title: "Flexible Plans", desc: "Daily, weekly, or monthly schedules for teams of 15 to 500+." },
            { title: "6:00 AM Fresh Prep", desc: "Ozone-washed produce packed every morning before dispatch." },
            { title: "Custom Billing", desc: "Consolidated GST invoicing with dedicated account support." },
          ].map((b) => (
            <div key={b.title} className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm">
              <h2 className="font-bold text-[#1f5c34]">{b.title}</h2>
              <p className="text-sm text-stone-600 mt-1">{b.desc}</p>
            </div>
          ))}
        </div>

        <InquiryForm
          type="corporate_lunch"
          volumePlaceholder="Estimated Bowls / Day (e.g., 50)"
          submitLabel="Request Corporate Plan"
        />
      </div>
    </div>
  );
}