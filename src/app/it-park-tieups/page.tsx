import InquiryForm from "@/components/InquiryForm";

export const metadata = {
  title: "IT Park & Co-Working Tie-Ups",
  description:
    "Bring a self-pick Bowl & Sip Co. counter directly to your tech park, business campus, or co-working hub.",
};

export default function ItParkTieUpsPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      {/* HERO IMAGE */}
      <section className="rounded-3xl overflow-hidden border border-stone-200 shadow-md bg-[#164426]">
        <img
          src="/images/it-park-kiosk.jpg"
          alt="IT Park & Co-Working Tie-Ups — Bowl & Sip Co."
          className="w-full h-auto max-h-[500px] object-cover mx-auto block"
        />
      </section>

      <section className="space-y-3">
        <span className="text-xs font-bold uppercase tracking-widest text-[#f08c28]">
          Campus Kiosks &amp; Cafeterias
        </span>
        <h1 className="text-4xl font-extrabold text-[#1f5c34]">
          IT Park &amp; Co-Working Tie-Ups
        </h1>
        <p className="text-stone-600 text-lg max-w-3xl leading-relaxed">
          Bring a self-pick Bowl &amp; Sip Co. counter directly to your tech
          park, business campus, or co-working hub—operating from 6:00 AM daily
          for morning gym-goers, breakfast bowls, and lunch rushes.
        </p>
      </section>

      <InquiryForm
        type="it_park_tieup"
        title="Partner for an IT Park or Co-Working Counter"
        subtitle="Share your campus, building, and available kiosk space so our team can discuss setting up a Bowl & Sip Co. counter."
        volumePlaceholder='Space / footfall (e.g., "250 sq ft kiosk, 150 meals/day")'
        buttonLabel="Submit Tie-Up Inquiry"
      />
    </div>
  );
}