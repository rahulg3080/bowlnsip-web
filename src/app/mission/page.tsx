"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

type TabKey = "mission" | "philosophy";

export default function MissionPage() {
  const [activeTab, setActiveTab] = useState<TabKey>("mission");

  return (
    <div className="bg-[#f8f7f2] min-h-screen">
      {/* Top Tab Switcher */}
      <div className="bg-white border-b border-stone-200 sticky top-20 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex justify-center gap-3 py-4">
          <button
            onClick={() => setActiveTab("mission")}
            className={`px-6 py-2.5 rounded-full text-sm font-bold tracking-wide transition ${
              activeTab === "mission"
                ? "bg-[#1f5c34] text-white shadow-sm"
                : "bg-stone-100 text-stone-700 hover:bg-stone-200"
            }`}
          >
            Our Mission
          </button>
          <button
            onClick={() => setActiveTab("philosophy")}
            className={`px-6 py-2.5 rounded-full text-sm font-bold tracking-wide transition ${
              activeTab === "philosophy"
                ? "bg-[#1f5c34] text-white shadow-sm"
                : "bg-stone-100 text-stone-700 hover:bg-stone-200"
            }`}
          >
            Our Food Philosophy
          </button>
        </div>
      </div>

      {/* TAB 1: OUR MISSION */}
      {activeTab === "mission" && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-12">
          {/* 60% width centered image */}
          <div className="w-full md:w-[60%] mx-auto rounded-3xl overflow-hidden shadow-lg border border-stone-200 bg-[#b3cdb5]">
            <Image
              src="/images/mission-hero.jpg"
              alt="Our Mission — Building healthier communities by connecting people to real food"
              width={1200}
              height={540}
              priority
              className="w-full h-auto object-cover"
            />
          </div>

          <div className="max-w-3xl mx-auto text-center space-y-4">
            <h1 className="text-3xl md:text-4xl font-extrabold text-[#1f5c34]">
              Building healthier communities by connecting people to real food
            </h1>
            <p className="text-base md:text-lg text-stone-600 leading-relaxed">
              We partner directly with local Indian farms to shorten the path from harvest to bowl—supporting regional growers while serving clean, seed-oil-free meals that fit your everyday routine.
            </p>
          </div>

          {/* 3 Mission Highlight Cards with Small Pictures */}
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                stat: "6:00 AM",
                img: "/images/hero-1.jpg",
                alt: "Daily operations starting at 6:00 AM",
                desc: "Operations and store open from 6:00 AM daily with direct farm sourcing for peak freshness across greens, fruits, and dairy.",
              },
              {
                stat: "100%",
                img: "/images/actual-bowl.jpg",
                alt: "100% seed-oil-free dressings and juices",
                desc: "Seed-oil-free dressings and preservative-free cold-pressed juices.",
              },
              {
                stat: "Eco-First",
                img: "/images/logo.png",
                alt: "Eco-first compostable packaging",
                desc: "Compostable takeaway bowls, biodegradable cutlery, and recyclable glass bottles.",
              },
            ].map((item) => (
              <div
                key={item.stat}
                className="bg-white p-8 rounded-3xl border border-stone-200 text-center shadow-sm flex flex-col items-center"
              >
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-[#1f5c34]/25 shadow-sm mb-4 bg-stone-50">
                  <img
                    src={item.img}
                    alt={item.alt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="text-3xl font-extrabold text-[#1f5c34]">{item.stat}</div>
                <p className="text-sm text-stone-600 mt-2">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center pt-2">
            <Link
              href="/menu"
              className="inline-block bg-[#1f5c34] hover:bg-[#164426] text-white font-bold px-8 py-3.5 rounded-full transition"
            >
              Build Your Bowl
            </Link>
          </div>
        </section>
      )}

      {/* TAB 2: OUR FOOD PHILOSOPHY */}
      {activeTab === "philosophy" && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-12">
          {/* 60% width centered image */}
          <div className="w-full md:w-[60%] mx-auto rounded-3xl overflow-hidden shadow-lg border border-stone-200 bg-[#d8e8d7]">
            <Image
              src="/images/food-philosophy.jpg"
              alt="Our Food Philosophy — We source ingredients we're proud of"
              width={1200}
              height={540}
              priority
              className="w-full h-auto object-cover"
            />
          </div>

          <div className="max-w-3xl mx-auto text-center space-y-4">
            <h1 className="text-3xl md:text-4xl font-extrabold text-[#1f5c34]">
              Ingredients we&apos;re proud to serve every day
            </h1>
            <p className="text-base md:text-lg text-stone-600 leading-relaxed">
              We source ingredients we&apos;re proud of so you can feel good about each and every choice you make here at Bowl &amp; Sip Co.—from crisp leafy bases and seasonal fruits to clean proteins and house dressings.
            </p>
          </div>

          {/* 3 Food Philosophy Cards with Small Pictures */}
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "Seed-Oil Free",
                img: "/images/hero-spread.jpg",
                alt: "Seed-oil-free fresh salad spread",
                desc: "Every dressing and prep step avoids industrial seed oils so your bowl stays light and nourishing.",
              },
              {
                title: "Ozone-Washed Hygiene",
                img: "/images/hero-2.jpg",
                alt: "Ozone-washed chilled salad display",
                desc: "Fresh vegetables and fruits go through thorough washing and cold-chain prep prior to display.",
              },
              {
                title: "Honest Portions & Pricing",
                img: "/images/actual-bowl.jpg",
                alt: "Honest weight-based salad bowl",
                desc: "Transparent weight-based bowls (100 gm & 250 gm) with zero hidden additives or shortcuts.",
              },
            ].map((pillar) => (
              <div
                key={pillar.title}
                className="bg-white p-8 rounded-3xl border border-stone-200 text-center shadow-sm flex flex-col items-center"
              >
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-[#1f5c34]/25 shadow-sm mb-4 bg-stone-50">
                  <img
                    src={pillar.img}
                    alt={pillar.alt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h2 className="text-xl font-bold text-[#1f5c34]">{pillar.title}</h2>
                <p className="text-sm text-stone-600 mt-2 leading-relaxed">{pillar.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center pt-2">
            <Link
              href="/menu"
              className="inline-block bg-[#f08c28] hover:bg-[#d97719] text-white font-bold px-8 py-3.5 rounded-full transition"
            >
              Explore Our Menu
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}