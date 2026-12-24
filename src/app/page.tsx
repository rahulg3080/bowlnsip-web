"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Volume2, VolumeX, ArrowRight } from "lucide-react";

type HeroSlide = {
  id: string;
  type: "video" | "image";
  src: string;
  alt: string;
};

const HERO_SLIDES: HeroSlide[] = [
  {
    id: "hero-video",
    type: "video",
    src: "/videos/hero-video.mp4",
    alt: "Bowl & Sip Co. Fresh Salad Preparation",
  },
  {
    id: "hero-spread",
    type: "image",
    src: "/images/hero-spread.jpg",
    alt: "Bowl & Sip Co. Lunch Spread",
  },
  {
    id: "hero-1",
    type: "image",
    src: "/images/hero-1.jpg",
    alt: "Fresh Salad Bar Counter",
  },
  {
    id: "hero-2",
    type: "image",
    src: "/images/hero-2.jpg",
    alt: "Fresh Salad Bowls",
  },
  {
    id: "hero-3",
    type: "image",
    src: "/images/hero-3.jpg",
    alt: "Healthy Ingredients and Dressings",
  },
  {
    id: "hero-4",
    type: "image",
    src: "/images/hero-4.jpg",
    alt: "Cold-Pressed Juices and Bowls",
  },
];

export default function HomePage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const activeSlide = HERO_SLIDES[currentIndex];

  useEffect(() => {
    if (activeSlide.type === "video") {
      if (videoRef.current) {
        videoRef.current.currentTime = 0;
        videoRef.current.play().catch(() => {});
      }
      return;
    }

    const timer = setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);

    return () => clearTimeout(timer);
  }, [currentIndex, activeSlide.type]);

  const handleVideoEnded = () => {
    setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const toggleMute = () => {
    setIsMuted((prev) => {
      const next = !prev;
      if (videoRef.current) {
        videoRef.current.muted = next;
      }
      return next;
    });
  };

  return (
    <div>
      {/* FULL-WIDTH DEEP GREEN HERO BANNER */}
      <section className="bg-[#164426] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 lg:py-20 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-block bg-[#f08c28] text-white text-xs font-extrabold uppercase tracking-widest px-4 py-1.5 rounded-full shadow-sm">
              Seed-Oil Free &amp; Locally Sourced
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold leading-[1.1] tracking-tight">
              This Lunch Spread,
              <br />
              Built Fresh Your
              <br />
              Way.
            </h1>

            <p className="text-base sm:text-lg text-green-100/90 max-w-xl leading-relaxed">
              Self-pick veggie &amp; fruit bowls starting at{" "}
              <strong className="text-white">₹100 (100 gm)</strong> and{" "}
              <strong className="text-white">₹200 (200 gm)</strong>, paired with
              cold-pressed juices, dairy &amp; hydration bar favorites.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                href="/menu"
                className="inline-flex items-center gap-2 bg-white text-[#164426] hover:bg-stone-100 font-extrabold px-7 py-3.5 rounded-full shadow-sm transition"
              >
                Explore Menu <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/mission"
                className="inline-flex items-center justify-center border border-white/40 hover:border-white hover:bg-white/10 text-white font-bold px-7 py-3.5 rounded-full transition"
              >
                Our Mission
              </Link>
            </div>
          </div>

          {/* Right Media Carousel (1 Video + 5 Images) */}
          <div className="lg:col-span-6">
            <div className="relative rounded-3xl overflow-hidden border-[3px] border-[#f08c28] shadow-2xl bg-[#f3f1eb] aspect-[4/3] sm:aspect-[16/11]">
              {activeSlide.type === "video" ? (
                <>
                  <video
                    ref={videoRef}
                    src={activeSlide.src}
                    autoPlay
                    muted={isMuted}
                    playsInline
                    onEnded={handleVideoEnded}
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={toggleMute}
                    className="absolute top-4 right-4 z-20 inline-flex items-center gap-1.5 bg-black/60 hover:bg-black/80 text-white text-xs font-semibold px-3 py-1.5 rounded-full backdrop-blur-sm transition"
                    aria-label={isMuted ? "Unmute video" : "Mute video"}
                  >
                    {isMuted ? (
                      <>
                        <VolumeX className="w-3.5 h-3.5" /> Unmute
                      </>
                    ) : (
                      <>
                        <Volume2 className="w-3.5 h-3.5" /> Mute
                      </>
                    )}
                  </button>
                </>
              ) : (
                <img
                  src={activeSlide.src}
                  alt={activeSlide.alt}
                  className="w-full h-full object-cover transition-opacity duration-500"
                />
              )}

              {/* Carousel Indicator Dots (Bottom Center) */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 bg-black/45 px-3 py-1.5 rounded-full backdrop-blur-sm">
                {HERO_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    aria-label={`Go to slide ${idx + 1}: ${slide.alt}`}
                    className={`h-2 rounded-full transition-all ${
                      idx === currentIndex
                        ? "w-6 bg-[#f08c28]"
                        : "w-2 bg-white/70 hover:bg-white"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SIGNATURE BOWLS PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#f08c28]">
              Freshly Prepared Daily
            </span>
            <h2 className="text-3xl font-extrabold text-[#1f5c34] mt-1">
              Build your own salad bowl
            </h2>
          </div>
          <Link
            href="/menu"
            className="text-sm font-bold text-[#1f5c34] hover:underline inline-flex items-center gap-1"
          >
            View full menu <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white rounded-3xl border border-stone-200 p-6 shadow-sm space-y-2">
            <h3 className="text-xl font-extrabold text-[#1f5c34]">Small Bowl</h3>
            <p className="text-sm text-stone-600">
              100 gm for <strong>₹100</strong>. Pick up to 3 fresh ingredients.
            </p>
          </div>
          <div className="bg-white rounded-3xl border border-stone-200 p-6 shadow-sm space-y-2">
            <h3 className="text-xl font-extrabold text-[#1f5c34]">Regular Bowl</h3>
            <p className="text-sm text-stone-600">
              200 gm for <strong>₹200</strong>. Pick up to 5 fresh ingredients.
            </p>
          </div>
          <div className="bg-white rounded-3xl border border-stone-200 p-6 shadow-sm space-y-2 sm:col-span-2 lg:col-span-1">
            <h3 className="text-xl font-extrabold text-[#1f5c34]">
              Make it a lunch combo
            </h3>
            <p className="text-sm text-stone-600">
              Pair your bowl with chilled chaas, lassi, or fresh cold-pressed juice.
            </p>
          </div>
        </div>
      </section>

      {/* DELIVERY AREAS */}
      <section
        id="delivery"
        className="max-w-7xl mx-auto px-4 sm:px-6 pb-16 scroll-mt-24"
      >
        <div className="bg-white border border-stone-200 rounded-3xl p-8 sm:p-10 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-[#f08c28]">
              Noida • Delivery Only
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1f5c34]">
              Coming soon to offices near Sector 62, Noida
            </h2>
            <p className="text-sm text-stone-600">
              Planning recurring lunches or bulk orders (more than 10 bowls) for your
              team? Reach out to our team to set up a corporate lunch plan.
            </p>
          </div>
          <Link
            href="/corporate-lunch#enquiry"
            className="bg-[#1f5c34] hover:bg-[#164426] text-white font-bold px-7 py-3.5 rounded-full shadow-sm transition shrink-0"
          >
            Plan a team lunch
          </Link>
        </div>
      </section>
    </div>
  );
}