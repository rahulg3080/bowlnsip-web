import Image from "next/image";
import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="bg-[#f8f7f2] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-12">
        {/* Our Story Hero Banner */}
        <div className="rounded-3xl overflow-hidden shadow-lg border border-stone-200 bg-[#f5e6d3]">
          <Image
            src="/images/our-story.jpg"
            alt="Our Story — We're in the business of feeding people, and we're out to change what that means"
            width={1600}
            height={720}
            priority
            className="w-full h-auto object-cover"
          />
        </div>

        {/* Editorial Story Content */}
        <div className="max-w-4xl mx-auto space-y-6 text-center md:text-left">
          <p className="text-xs uppercase tracking-[0.25em] text-[#f08c28] font-bold">
            Bowl &amp; Sip Co. • India • Est. 2023
          </p>
          <h1 className="text-3xl md:text-5xl font-extrabold text-[#1f5c34] leading-tight">
            We&apos;re in the business of feeding people, and we&apos;re out to change what that means.
          </h1>
          <p className="text-lg text-stone-700 leading-relaxed">
            Founded in India in 2023, Bowl &amp; Sip Co. was built around a simple belief: fresh, honest food should be abundant, vibrant, and effortless to enjoy every day. Every morning at 5:00 AM, our kitchen receives local greens, seasonal fruits, and farm dairy—prepped with ozone washing and zero seed oils.
          </p>
          <p className="text-lg text-stone-700 leading-relaxed">
            Whether you step up to our self-pick salad counter for a dine-in lunch or grab a cold-pressed juice on the go, every bowl is weighed transparently and served in eco-friendly packaging.
          </p>

          <div className="flex flex-wrap gap-4 pt-4 justify-center md:justify-start">
            <Link
              href="/mission"
              className="bg-[#1f5c34] hover:bg-[#164426] text-white font-bold px-7 py-3 rounded-full transition"
            >
              Read Our Mission
            </Link>
            <Link
              href="/menu"
              className="border border-[#1f5c34] text-[#1f5c34] hover:bg-[#1f5c34]/5 font-bold px-7 py-3 rounded-full transition"
            >
              Order Now
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}