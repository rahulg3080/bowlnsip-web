import "./globals.css";
import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title: "Bowl & Sip Co. | Fresh Salads, Juices & Shakes",
  description: "Seed-oil free & locally sourced salad bar in India. Est. 2023.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        {/* Campaign Top Bar */}
        <div className="bg-[#1f5c34] text-white text-center text-xs sm:text-sm py-2 px-4 font-medium tracking-wide">
          Seed-Oil Free &amp; Locally Sourced • Use code <span className="font-bold text-[#f08c28]">FRESH15</span> for 15% OFF orders ₹199+
        </div>

        {/* Sticky Navbar */}
        <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-stone-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              <Image src="/images/logo.png" alt="Bowl & Sip Co." width={56} height={56} className="rounded-full" />
              <div className="leading-tight">
                <span className="block font-extrabold text-xl text-[#1f5c34] tracking-tight">BOWL &amp; SIP CO.</span>
                <span className="block text-[11px] uppercase tracking-widest text-stone-500">India • Est. 2023</span>
              </div>
            </Link>

            <nav className="hidden md:flex items-center gap-8 text-sm font-semibold uppercase tracking-wide text-stone-700">
              <Link href="/menu" className="hover:text-[#1f5c34]">Menu</Link>
              <Link href="/about" className="hover:text-[#1f5c34]">About</Link>
              <Link href="/mission" className="hover:text-[#1f5c34]">Our Mission</Link>
              <Link href="/values" className="hover:text-[#1f5c34]">Our Values</Link>
              <Link href="/admin" className="hover:text-[#1f5c34]">Admin</Link>
            </nav>

            <Link
              href="/menu"
              className="bg-[#1f5c34] hover:bg-[#164426] text-white text-sm font-bold uppercase tracking-wider px-5 py-2.5 rounded-full transition"
            >
              Order Now
            </Link>
          </div>
        </header>

        <main className="flex-1">{children}</main>

        {/* Chipotle-inspired Dark Footer */}
        <footer className="bg-[#19130f] text-stone-200 pt-14 pb-8 px-6">
          <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10 border-b border-stone-700 pb-12">
            <div className="col-span-2 md:col-span-1 space-y-3">
              <div className="flex items-center gap-3">
                <Image src="/images/logo.png" alt="Bowl & Sip Co." width={48} height={48} className="rounded-full bg-white p-0.5" />
                <span className="font-extrabold text-lg text-white">BOWL &amp; SIP CO.</span>
              </div>
              <p className="text-sm text-stone-400">
                Fresh Salads, Juices &amp; Shakes. Seed-oil free &amp; locally sourced daily at 5:00 AM.
              </p>
            </div>
            <div>
              <h4 className="font-bold uppercase text-sm tracking-wider text-white mb-4">Company</h4>
              <ul className="space-y-2.5 text-sm text-stone-400">
                <li><Link href="/about" className="hover:text-white">About Us</Link></li>
                <li><Link href="/mission" className="hover:text-white">Our Mission</Link></li>
                <li><Link href="/values" className="hover:text-white">Our Values</Link></li>
                <li><Link href="/menu" className="hover:text-white">Order Menu</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold uppercase text-sm tracking-wider text-white mb-4">Partner &amp; B2B</h4>
              <ul className="space-y-2.5 text-sm text-stone-400">
                <li>Corporate Lunch Subscriptions</li>
                <li>IT Park &amp; Co-Working Tie-Ups</li>
                <li>Franchise Opportunities</li>
                <li><Link href="/admin" className="hover:text-white">Store Ops / Admin Portal</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold uppercase text-sm tracking-wider text-white mb-4">Contact</h4>
              <ul className="space-y-2.5 text-sm text-stone-400">
                <li>+91-9599039322</li>
                <li>rahulg@bowlnsip.com</li>
                <li>www.bowlnsip.com</li>
                <li>Dine-In • Takeaway • Delivery</li>
              </ul>
            </div>
          </div>
          <div className="max-w-7xl mx-auto pt-6 flex flex-col sm:flex-row justify-between text-xs text-stone-500 gap-2">
            <span>© {new Date().getFullYear()} Bowl &amp; Sip Co. All rights reserved.</span>
            <span>UPI &amp; Card Accepted • Zero-Waste Eco Packaging</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
