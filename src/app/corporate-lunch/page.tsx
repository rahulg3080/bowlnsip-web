import InquiryForm from "@/components/InquiryForm";

export const metadata = {
  title: "Corporate Lunch Subscriptions",
  description:
    "Fresh, seed-oil-free salad bowls, fruit bowls, and cold-pressed juices delivered to your office pantry in Noida.",
};

export default function CorporateLunchPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      {/* HERO IMAGE */}
      <section className="rounded-3xl overflow-hidden border border-stone-200 shadow-md bg-[#164426]">
        <img
          src="/images/corporate-lunch.jpg"
          alt="Corporate Lunch Subscriptions — Bowl & Sip Co."
          className="w-full h-auto max-h-[500px] object-cover mx-auto block"
        />
      </section>

      <section className="space-y-3">
        <h1 className="text-4xl font-extrabold text-[#1f5c34]">
          Corporate Lunch Subscriptions
        </h1>
        <p className="text-stone-600 text-lg max-w-3xl leading-relaxed">
          Fuel your teams with fresh, seed-oil-free salad bowls, fruit bowls, and
          cold-pressed juices delivered right to your office pantry—weekly or
          monthly plans available with zero hassle.
        </p>
      </section>

      <section className="grid sm:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-sm space-y-2">
          <h3 className="text-lg font-extrabold text-[#1f5c34]">
            Flexible Plans
          </h3>
          <p className="text-sm text-stone-600">
            Daily, weekly, or monthly schedules for teams of 15 to 500+.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-sm space-y-2">
          <h3 className="text-lg font-extrabold text-[#1f5c34]">
            6:00 AM Fresh Prep
          </h3>
          <p className="text-sm text-stone-600">
            Ozone-washed produce packed every morning before dispatch.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-sm space-y-2">
          <h3 className="text-lg font-extrabold text-[#1f5c34]">
            Custom Billing
          </h3>
          <p className="text-sm text-stone-600">
            Consolidated GST invoicing with dedicated account support.
          </p>
        </div>
      </section>

      <InquiryForm
        type="corporate_lunch"
        title="Request a Corporate Lunch Proposal"
        subtitle="Tell us about your team size, office location in Noida, and preferred delivery schedule so we can prepare a custom plan."
        volumePlaceholder='Estimated meals (e.g., "50 bowls/day, Weekly")'
        buttonLabel="Request a lunch proposal"
      />
    </div>
  );
}