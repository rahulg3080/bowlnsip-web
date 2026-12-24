import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import "./globals.css";
import Footer from "@/components/Footer";
import Script from "next/script";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.bowlnsip.com"),
  title: {
    default: "Fresh Salad Bowls for Noida Offices – Bowl & Sip Co.",
    template: "%s – Bowl & Sip Co.",
  },
  description:
    "Explore custom salads, fruit bowls and drinks planned for offices near Sector 62, Noida. Preview the menu or enquire about team lunches.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Fresh Salad Bowls for Noida Offices – Bowl & Sip Co.",
    description:
      "Explore custom salads, fruit bowls and drinks planned for offices near Sector 62, Noida. Preview the menu or enquire about team lunches.",
    url: "https://www.bowlnsip.com",
    siteName: "Bowl & Sip Co.",
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-[#f8f7f2] text-stone-900 antialiased flex flex-col min-h-screen">
        {/* Top Announcement Bar (Pre-Launch) */}
        <div className="bg-[#164426] text-white text-center text-xs sm:text-sm py-2 px-4 font-medium">
          Coming soon to offices near Sector 62, Noida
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
                  Noida • Delivery Only
                </div>
              </div>
            </Link>

            {/* Navigation Links ("Build a Bowl" removed) */}
            <nav
              aria-label="Primary Navigation"
              className="hidden md:flex items-center gap-6 text-sm font-bold text-stone-700 tracking-wide"
            >
              <Link href="/menu" className="hover:text-[#1f5c34] transition">
                Menu
              </Link>
              <Link href="/corporate-lunch" className="hover:text-[#1f5c34] transition">
                Team Lunches
              </Link>
              <Link href="/#delivery" className="hover:text-[#1f5c34] transition">
                Delivery Areas
              </Link>
              <Link href="/about" className="hover:text-[#1f5c34] transition">
                About Us
              </Link>
            </nav>

            {/* Primary CTA */}
            <Link
              href="/corporate-lunch#enquiry"
              className="bg-[#1f5c34] hover:bg-[#164426] text-white text-xs sm:text-sm font-bold tracking-wide px-5 sm:px-6 py-2.5 sm:py-3 rounded-full shadow-sm transition shrink-0"
            >
              Plan a team lunch
            </Link>
          </div>
        </header>

        {/* Main Page Content */}
        <main className="flex-1">{children}</main>

        {/* Updated Footer */}
        <Footer />
              <Script
                src="https://checkout.razorpay.com/v1/checkout.js"
                strategy="lazyOnload"
              />
      </body>
    </html>
  );
}