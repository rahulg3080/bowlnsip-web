"use client";

import Image from "next/image";
import Link from "next/link";

const VALUES_DATA = [
  {
    title: "Real Ingredients",
    image: "/images/value-real-ingredients.jpg",
    desc: "Fresh veggies, exotic fruits, paneer, nuts, and whole grains—no artificial colours or shortcuts.",
    tag: "100% Whole Foods",
  },
  {
    title: "Food With Integrity",
    image: "/images/value-food-integrity.jpg",
    desc: "Ozone-washed produce, transparent weighing at the counter, and strict cold-chain hygiene.",
    tag: "Certified Standards",
  },
  {
    title: "Locally Sourced",
    image: "/images/value-locally-sourced.jpg",
    desc: "Daily procurement from local farms to cut food miles and support regional agriculture.",
    tag: "Direct Farm to Bowl",
  },
  {
    title: "Eco Responsibility",
    image: "/images/value-eco-responsibility.jpg",
    desc: "Compostable takeaway bowls, reusable glass juice bottles, and minimal single-use plastics.",
    tag: "Earth-Friendly",
  },
];

export default function ValuesPage() {
  return (
    <div className="bg-[#f8f7f2] min-h-screen py-16 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header Section */}
        <div className="space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#f08c28]">
            What Defines Us
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-[#1f5c34]">
            Our Values
          </h1>
          <p className="text-stone-600 max-w-2xl text-sm sm:text-base">
            At Bowl &amp; Sip Co., our principles guide everything from our early morning farm procurement to the way we prep, weigh, and pack your meals.
          </p>
        </div>

        {/* 2x2 Values Card Grid with AI Images */}
        <div className="grid md:grid-cols-2 gap-8">
          {VALUES_DATA.map((val) => (
            <div
              key={val.title}
              className="bg-white rounded-[2rem] border border-stone-200 overflow-hidden shadow-sm hover:shadow-md transition duration-300 flex flex-col h-full group"
            >
              {/* Image Container */}
              <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-stone-100">
                <Image
                  src={val.image}
                  alt={val.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute top-4 left-4 bg-[#1f5c34]/90 backdrop-blur-sm text-white text-xs font-bold px-3 py-1.5 rounded-full">
                  {val.tag}
                </span>
              </div>

              {/* Text Body */}
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <h2 className="text-2xl font-extrabold text-[#1f5c34] group-hover:text-[#f08c28] transition duration-200">
                    {val.title}
                  </h2>
                  <p className="text-stone-600 text-sm sm:text-base mt-2 leading-relaxed">
                    {val.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA Banner */}
        <div className="bg-[#1f5c34] text-white rounded-[2rem] p-8 md:p-12 text-center space-y-6 shadow-lg max-w-4xl mx-auto">
          <span className="inline-block bg-[#f08c28] text-white text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full">
            Taste the Difference
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold max-w-2xl mx-auto leading-tight">
            Ready to Build Your Fresh Bowl Today?
          </h2>
          <p className="text-green-100 text-sm md:text-base max-w-lg mx-auto">
            Choose from fresh bases, vegetables, proteins, crunch, and house dressings, made seed-oil-free.
          </p>
          <div className="flex justify-center gap-4 pt-2">
            <Link
              href="/menu"
              className="bg-white text-[#1f5c34] font-bold px-8 py-3.5 rounded-full hover:bg-stone-100 transition shadow-sm"
            >
              Build Your Bowl
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}