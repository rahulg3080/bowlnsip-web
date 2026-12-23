import Image from "next/image";
import InquiryForm from "@/components/InquiryForm";

export default function FranchisePage() {
  return (
    <div className="bg-[#f8f7f2] min-h-screen py-12 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto space-y-10">
        <div className="relative h-72 sm:h-96 rounded-3xl overflow-hidden shadow-lg border border-stone-200">
          <Image
            src="/images/franchise-store.jpg"
            alt="Bowl & Sip Co. Franchise Opportunities"
            fill
            priority
            className="object-cover"
          />
        </div>

        <div className="space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#f08c28]">
            Grow With Us
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1f5c34]">
            Franchise Opportunities
          </h1>
          <p className="text-stone-600 leading-relaxed">
            Partner with Bowl &amp; Sip Co. to launch a modern, clean-eating salad bar and juice counter in your city. We provide store design, supplier SOPs, staff training, and full digital ordering technology.
          </p>
        </div>

        <InquiryForm
          type="franchise"
          volumePlaceholder="Proposed Format (Kiosk / Flagship Store)"
          submitLabel="Apply for Franchise"
        />
      </div>
    </div>
  );
}