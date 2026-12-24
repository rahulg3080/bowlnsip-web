import Link from "next/link";
import { CheckCircle2, Store, TrendingUp, ShieldCheck } from "lucide-react";
import InquiryForm from "@/components/InquiryForm";

export const metadata = {
  title: "Franchise Opportunities",
  description:
    "Partner with Bowl & Sip Co. to bring fresh salad bowls, fruit bowls, and cold-pressed juices to your city or IT park.",
};

export default function FranchisePage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-12">
      {/* FULL UNCROPPED STOREFRONT HERO IMAGE */}
      <section className="rounded-3xl overflow-hidden border border-stone-200 shadow-md bg-[#164426]">
        <img
          src="/images/franchise-store.jpg"
          alt="Bowl & Sip Co. Storefront — Fresh Salads, Juices & Shakes"
          className="w-full h-auto max-h-[650px] object-contain mx-auto block"
        />
      </section>

      {/* INTRO */}
      <section className="space-y-4">
        <span className="text-xs font-bold uppercase tracking-widest text-[#f08c28]">
          Grow With Us
        </span>
        <h1 className="text-4xl font-extrabold text-[#1f5c34]">
          Own a Bowl &amp; Sip Co. Franchise
        </h1>
        <p className="text-stone-600 text-lg max-w-3xl leading-relaxed">
          Join India&apos;s fast-growing healthy QSR movement. Serve seed-oil-free salads, fresh fruit bowls, cold-pressed juices, and hydration bar essentials to office hubs, tech parks, and health-conscious neighborhoods.
        </p>
      </section>

      {/* HIGHLIGHTS */}
      <section className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm space-y-3">
          <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-[#1f5c34] flex items-center justify-center">
            <Store className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-extrabold text-[#1f5c34]">
            Compact Cloud &amp; Store Formats
          </h3>
          <p className="text-sm text-stone-600 leading-relaxed">
            Launch as a sleek delivery-first cloud kitchen or a compact walk-in salad bar tailored for IT parks and high-street locations.
          </p>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm space-y-3">
          <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-[#1f5c34] flex items-center justify-center">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-extrabold text-[#1f5c34]">
            Centralized SOPs &amp; Branding
          </h3>
          <p className="text-sm text-stone-600 leading-relaxed">
            Full guidance on ozone-washed prep workflows, supplier sourcing, packaging, store design, and staff training.
          </p>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm space-y-3">
          <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-[#1f5c34] flex items-center justify-center">
            <TrendingUp className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-extrabold text-[#1f5c34]">
            Corporate &amp; Retail Demand
          </h3>
          <p className="text-sm text-stone-600 leading-relaxed">
            Tap into both recurring weekday corporate lunch subscriptions and high-margin individual digital orders.
          </p>
        </div>
      </section>

      {/* WHAT WE PROVIDE */}
      <section className="bg-white rounded-3xl border border-stone-200 p-8 shadow-sm space-y-5">
        <h2 className="text-2xl font-extrabold text-[#1f5c34]">
          What You Get as a Partner
        </h2>
        <div className="grid sm:grid-cols-2 gap-4 text-sm text-stone-700">
          {[
            "Store layout, signage, and Bowl & Sip Co. visual identity",
            "Complete digital ordering portal and admin dashboard",
            "Standardized recipes for bowls, dressings, and cold-pressed juices",
            "Corporate lunch subscription playbook for nearby offices",
            "Launch marketing templates and onboarding support",
            "Ongoing menu innovation and seasonal updates",
          ].map((item) => (
            <div key={item} className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#1f5c34] shrink-0 mt-0.5" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </section>

      {/* FRANCHISE INQUIRY FORM (Saves with type: "franchise") */}
     <InquiryForm
      type="franchise"
      title="Apply for a Bowl & Sip Co. Franchise"
      subtitle="Share your city, preferred store format, and space details so our team can review your application and connect with you."
      volumePlaceholder='Format / space (e.g., "400 sq ft high-street store" or "Cloud kitchen")'
      buttonLabel="Submit Franchise Application"
      showPrivacyNote={false}
    />

      {/* DIRECT CONTACT CTA */}
      <section className="bg-[#164426] text-white rounded-3xl p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <h2 className="text-2xl sm:text-3xl font-extrabold">
            Have questions before applying?
          </h2>
          <p className="text-sm text-green-100/90">
            Reach out directly to discuss franchise requirements, location feasibility, and launch timelines with our team.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <a
            href="tel:+919599039322"
            className="bg-[#f08c28] hover:bg-[#d97719] text-white font-bold px-6 py-3 rounded-full transition text-sm"
          >
            Call +91-9599039322
          </a>
          <Link
            href="mailto:rahulg@bowlnsip.com"
            className="border border-white/40 hover:border-white hover:bg-white/10 text-white font-bold px-6 py-3 rounded-full transition text-sm"
          >
            Email Us
          </Link>
        </div>
      </section>
    </div>
  );
}