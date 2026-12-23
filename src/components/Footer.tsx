import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#164426] text-stone-100 mt-16">
      <div className="max-w-7xl mx-auto px-6 py-14 grid md:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <img
              src="/images/logo.png"
              alt="Bowl & Sip Co."
              className="w-10 h-10 rounded-full object-cover bg-white"
            />
            <span className="font-extrabold text-lg tracking-wide">
              BOWL &amp; SIP CO.
            </span>
          </div>
          <p className="text-xs text-green-100/80 leading-relaxed">
            Seed-oil-free salads, fresh fruit bowls, cold-pressed juices, and hydration bar essentials. Locally sourced and ozone-washed every morning.
          </p>
          <p className="text-xs font-semibold text-[#f08c28]">
            Daily Operations: Open from 6:00 AM
          </p>
        </div>

        {/* Explore */}
        <div>
          <h4 className="font-bold text-sm uppercase tracking-wider text-[#f08c28] mb-3">
            Explore
          </h4>
          <ul className="space-y-2 text-sm text-green-100/90">
            <li><Link href="/menu" className="hover:text-white">Build Your Bowl</Link></li>
            <li><Link href="/about" className="hover:text-white">About Us</Link></li>
            <li><Link href="/mission" className="hover:text-white">Mission &amp; Philosophy</Link></li>
            <li><Link href="/values" className="hover:text-white">Our Values</Link></li>
          </ul>
        </div>

        {/* Business & Partnerships */}
        <div>
          <h4 className="font-bold text-sm uppercase tracking-wider text-[#f08c28] mb-3">
            Partner With Us
          </h4>
          <ul className="space-y-2 text-sm text-green-100/90">
            <li>
              <Link href="/corporate-lunch" className="hover:text-white">
                Corporate Lunch Subscriptions
              </Link>
            </li>
            <li>
              <Link href="/it-park-tieups" className="hover:text-white">
                IT Park &amp; Co-Working Tie-Ups
              </Link>
            </li>
            <li>
              <Link href="/franchise" className="hover:text-white">
                Franchise Opportunities
              </Link>
            </li>
            <li>
              <Link href="/admin" className="hover:text-white">
                Store Ops / Admin Portal
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-bold text-sm uppercase tracking-wider text-[#f08c28] mb-3">
            Contact
          </h4>
          <ul className="space-y-2 text-sm text-green-100/90">
            <li>Store Hours: 6:00 AM – 10:00 PM (Daily)</li>
            <li>
              <a href="tel:+919599039322" className="hover:text-white">
                +91-9599039322
              </a>
            </li>
            <li>
              <a href="mailto:rahulg@bowlnsip.com" className="hover:text-white">
                rahulg@bowlnsip.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 text-center text-xs text-green-100/70">
        © {new Date().getFullYear()} Bowl &amp; Sip Co. All rights reserved.
      </div>
    </footer>
  );
}