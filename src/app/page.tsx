import Link from "next/link";
import Image from "next/image";

const pillars = [
  { title: "Veggie Salads", desc: "Broccoli, spinach, cherry tomatoes, paneer, seeds, and vinaigrettes." },
  { title: "Fruit Bowls", desc: "Berries, kiwi, dragon fruit, mangoes, citrus, mint, and honey nuts." },
  { title: "Pressed Juices", desc: "100% natural, sugar-free green detox, ABC, and citrus boosters." },
  { title: "Thick Shakes", desc: "High-protein berry, banana peanut butter, acai, and cocoa blends." },
  { title: "Specialty Milks", desc: "Golden turmeric, chilled matcha, spiced badam, oat, and farm milk." },
];

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative bg-[#1f5c34] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 py-20 md:py-28 grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="inline-block bg-[#f08c28] text-white text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full">
              Seed-Oil Free &amp; Locally Sourced
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight tracking-tight">
              This Lunch Spread, Built Fresh Your Way.
            </h1>
            <p className="text-lg text-green-100 max-w-lg">
              Self-pick veggie &amp; fruit bowls starting at <strong>₹100 (100 gm)</strong> and <strong>₹200 (250 gm)</strong>, paired with cold-pressed juices, dairy &amp; hydration bar favorites.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link href="/menu" className="bg-white text-[#1f5c34] font-bold px-7 py-3.5 rounded-full hover:bg-stone-100 transition">
                Build Your Bowl
              </Link>
              <Link href="/mission" className="border border-white/60 text-white font-semibold px-7 py-3.5 rounded-full hover:bg-white/10 transition">
                Our Mission
              </Link>
            </div>
          </div>
          <div className="relative h-80 md:h-[420px] rounded-3xl overflow-hidden shadow-2xl">
            <Image src="/images/hero-spread.jpg" alt="Bowl & Sip Lunch Spread" fill className="object-cover" />
          </div>
        </div>
      </section>

      {/* 5 Core Menu Pillars */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-extrabold text-[#1f5c34] text-center mb-12">5 Core Menu Pillars</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {pillars.map((p, i) => (
            <div key={p.title} className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm">
              <span className="text-xs font-bold text-[#f08c28]">0{i + 1}</span>
              <h3 className="font-bold text-lg text-[#1f5c34] mt-2">{p.title}</h3>
              <p className="text-sm text-stone-600 mt-2">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
