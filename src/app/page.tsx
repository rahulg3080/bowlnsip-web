"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Volume2, VolumeX, ChevronLeft, ChevronRight } from "lucide-react";

type SlideItem = {
  type: "video" | "image";
  src: string;
  alt: string;
};

// Video plays FIRST in sequence, followed by your salad bar photos
const HERO_MEDIA: SlideItem[] = [
  { type: "video", src: "/videos/hero-video.mp4", alt: "Bowl & Sip Co. Fresh Salad Bar" },
  { type: "image", src: "/images/hero-spread.jpg", alt: "Bowl & Sip Lunch Spread" },
  { type: "image", src: "/images/hero-1.jpg", alt: "Fresh Salad Bar Counter" },
  { type: "image", src: "/images/hero-2.jpg", alt: "Chilled Ice-Bed Salad Display" },
  { type: "image", src: "/images/hero-3.jpg", alt: "Wooden Board Fresh Ingredients" },
  { type: "image", src: "/images/hero-4.jpg", alt: "Build Your Own Salad Spread" },
];

const pillars = [
  { title: "Veggie Salads", desc: "Broccoli, spinach, cherry tomatoes, paneer, seeds, and vinaigrettes." },
  { title: "Fruit Bowls", desc: "Berries, kiwi, dragon fruit, mangoes, citrus, mint, and honey nuts." },
  { title: "Pressed Juices", desc: "100% natural, sugar-free green detox, ABC, and citrus boosters." },
  { title: "Thick Shakes", desc: "High-protein berry, banana peanut butter, acai, and cocoa blends." },
  { title: "Specialty Milks", desc: "Golden turmeric, chilled matcha, spiced badam, oat, and farm milk." },
];

export default function HomePage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const currentSlide = HERO_MEDIA[activeIndex];

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_MEDIA.length);
  };

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + HERO_MEDIA.length) % HERO_MEDIA.length);
  };

  // Auto-rotate every 2 seconds for images; wait for video to end on the video slide
  useEffect(() => {
    if (currentSlide.type === "video") {
      const video = videoRef.current;
      if (video) {
        video.currentTime = 0;
        video.muted = isMuted;
        const playPromise = video.play();
        if (playPromise !== undefined) {
          playPromise.catch(() => {
            // Browser blocked unmuted autoplay -> fallback to muted so video still plays
            video.muted = true;
            setIsMuted(true);
            video.play().catch(() => {});
          });
        }
      }
      return;
    }

    const timer = setTimeout(() => {
      goNext();
    }, 2000);

    return () => clearTimeout(timer);
  }, [activeIndex, currentSlide.type]);

  const toggleAudio = () => {
    const video = videoRef.current;
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (video) {
      video.muted = nextMuted;
      if (!nextMuted && video.paused) {
        video.play().catch(() => {});
      }
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-[#1f5c34] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 py-20 md:py-28 grid md:grid-cols-2 gap-12 items-center">
          {/* Left Copy */}
          <div className="space-y-6">
            <span className="inline-block bg-[#f08c28] text-white text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full">
              Seed-Oil Free &amp; Locally Sourced
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight tracking-tight">
              This Lunch Spread, Built Fresh Your Way.
            </h1>
            <p className="text-lg text-green-100 max-w-lg">
              Self-pick veggie &amp; fruit bowls starting at <strong>₹100 (100 gm)</strong> and{" "}
              <strong>₹200 (250 gm)</strong>, paired with cold-pressed juices, dairy &amp; hydration bar favorites.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                href="/menu"
                className="bg-white text-[#1f5c34] font-bold px-7 py-3.5 rounded-full hover:bg-stone-100 transition"
              >
                Build Your Bowl
              </Link>
              <Link
                href="/mission"
                className="border border-white/60 text-white font-semibold px-7 py-3.5 rounded-full hover:bg-white/10 transition"
              >
                Our Mission
              </Link>
            </div>
          </div>

          {/* Right Media Carousel (Video First + Auto-Rotating Images every 2s) */}
          <div className="relative h-80 md:h-[420px] rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-[#f08c28] bg-black group">
            {currentSlide.type === "video" ? (
              <video
                ref={videoRef}
                key={currentSlide.src}
                src={currentSlide.src}
                autoPlay
                playsInline
                muted={isMuted}
                onEnded={goNext}
                className="w-full h-full object-cover"
              />
            ) : (
              <Image
                key={currentSlide.src}
                src={currentSlide.src}
                alt={currentSlide.alt}
                fill
                priority
                className="object-cover transition-opacity duration-500"
              />
            )}

            {/* Sound Toggle Button (visible on video slide) */}
            {currentSlide.type === "video" && (
              <button
                onClick={toggleAudio}
                aria-label={isMuted ? "Unmute video" : "Mute video"}
                className="absolute top-4 right-4 z-10 inline-flex items-center gap-1.5 bg-black/60 hover:bg-black/80 text-white text-xs font-semibold px-3 py-1.5 rounded-full backdrop-blur-sm transition"
              >
                {isMuted ? (
                  <>
                    <VolumeX className="w-4 h-4" /> Unmute
                  </>
                ) : (
                  <>
                    <Volume2 className="w-4 h-4" /> Sound On
                  </>
                )}
              </button>
            )}

            {/* Prev / Next Controls on Hover */}
            <button
              onClick={goPrev}
              aria-label="Previous slide"
              className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/45 hover:bg-black/70 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={goNext}
              aria-label="Next slide"
              className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/45 hover:bg-black/70 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Pagination Dots */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-black/40 px-3 py-1.5 rounded-full backdrop-blur-sm">
              {HERO_MEDIA.map((slide, idx) => (
                <button
                  key={slide.src}
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`h-2 rounded-full transition-all ${
                    idx === activeIndex ? "w-6 bg-[#f08c28]" : "w-2 bg-white/60 hover:bg-white"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5 Core Menu Pillars */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-extrabold text-[#1f5c34] text-center mb-12">
          5 Core Menu Pillars
        </h2>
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