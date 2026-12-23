import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import "./globals.css";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Bowl & Sip Co. | Fresh Salads, Juices & Shakes",
  description:
    "Seed-oil-free salads, fresh fruit bowls, cold-pressed juices, and hydration bar essentials. Locally sourced and ozone-washed daily from 6:00 AM.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-[#f8f7f2] text-stone-900 antialiased flex flex-col min-h-screen">
        {/* Top Announcement Bar */}
        <div className="bg-[#164426] text-white text-center text-xs sm:text-sm py-2 px-4 font-medium">
          Seed-Oil Free &amp; Locally Sourced • Use code{" "}
          <span className="font-bold text-[#f08c28]">FRESH15</span> for 15% OFF orders ₹199+
        </div>

        {/* Sticky Main Header */}
        <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-stone-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-4">
            {/* Logo & Brand Name */}
            <Link href="/" className="flex items-center gap-3 shrink-0">
              <Image
                src="/images/logo.png"
                alt="Bowl & Sip Co."
                width={48}
                height={48}
                className="w-11 h-11 sm:w-12 sm:h-12 rounded-full object-cover"
              />
              <div className="leading-tight">
                <div className="font-extrabold text-lg sm:text-xl text-[#1f5c34] tracking-tight">
                  BOWL &amp; SIP CO.
                </div>
                <div className="text-[10px] font-semibold tracking-widest text-stone-500 uppercase">
                  India • Est. 2023
                </div>
              </div>
            </Link>

            {/* Navigation Links */}
            <nav className="hidden md:flex items-center gap-7 text-sm font-bold text-stone-700 tracking-wide">
              <Link href="/menu" className="hover:text-[#1f5c34] transition">
                MENU
              </Link>
              <Link href="/about" className="hover:text-[#1f5c34] transition">
                ABOUT
              </Link>
              <Link href="/mission" className="hover:text-[#1f5c34] transition">
                OUR MISSION
              </Link>
              <Link href="/values" className="hover:text-[#1f5c34] transition">
                OUR VALUES
              </Link>
              <Link href="/admin" className="hover:text-[#1f5c34] transition">
                ADMIN
              </Link>
            </nav>

            {/* CTA Button */}
            <Link
              href="/menu"
              className="bg-[#1f5c34] hover:bg-[#164426] text-white text-xs sm:text-sm font-bold uppercase tracking-wider px-5 sm:px-6 py-2.5 sm:py-3 rounded-full shadow-sm transition shrink-0"
            >
              Order Now
            </Link>
          </div>
        </header>

        {/* Main Page Content */}
        <main className="flex-1">{children}</main>

        {/* Updated Footer Component (6:00 AM daily + Working B2B & Admin links) */}
        <Footer />
      </body>
    </html>
  );
}