import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#164426] text-stone-100 mt-16">
      <div className="max-w-7xl mx-auto px-6 py-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Column 1: Brand & Operations */}
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <img
              src="/images/logo.png"
              alt="Bowl & Sip Co."
              className="w-10 h-10 rounded-full object-cover bg-white"
            />
            <span className="font-extrabold text-lg tracking-wide uppercase">
              Bowl &amp; Sip Co.
            </span>
          </div>
          <p className="text-sm text-green-100/85 leading-relaxed">
            Seed-oil-free salads, fresh fruit bowls, cold-pressed juices, and hydration bar essentials. Locally sourced and ozone-washed every morning.
          </p>
          <p className="text-xs font-bold text-[#f08c28] pt-1">
            Monday to Saturday Operation: Open from 6:00 AM to 10:00 PM
          </p>
        </div>

        {/* Column 2: Explore ("Build Your Bowl" removed) */}
        <div>
          <h4 className="font-bold text-sm uppercase tracking-wider text-[#f08c28] mb-3">
            Explore
          </h4>
          <ul className="space-y-2.5 text-sm text-green-100/90">
            <li>
              <Link href="/about" className="hover:text-white transition">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/mission" className="hover:text-white transition">
                Mission &amp; Philosophy
              </Link>
            </li>
            <li>
              <Link href="/values" className="hover:text-white transition">
                Our Values
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Partner With Us */}
        <div>
          <h4 className="font-bold text-sm uppercase tracking-wider text-[#f08c28] mb-3">
            Partner With Us
          </h4>
          <ul className="space-y-2.5 text-sm text-green-100/90">
            <li>
              <Link href="/corporate-lunch" className="hover:text-white transition">
                Corporate Lunch Subscriptions
              </Link>
            </li>
            <li>
              <Link href="/it-park-tieups" className="hover:text-white transition">
                IT Park &amp; Co-Working Tie-Ups
              </Link>
            </li>
            <li>
              <Link href="/franchise" className="hover:text-white transition">
                Franchise Opportunities
              </Link>
            </li>
            <li>
              <Link href="/admin" className="hover:text-white transition">
                Store Ops / Admin Portal
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 4: Contact */}
        <div>
          <h4 className="font-bold text-sm uppercase tracking-wider text-[#f08c28] mb-3">
            Contact
          </h4>
          <ul className="space-y-2.5 text-sm text-green-100/90">
            <li>
              Monday to Saturday: 6:00 AM – 10:00 PM
            </li>
            <li>
              <a href="tel:+919599039322" className="hover:text-white transition">
                +91-9599039322
              </a>
            </li>
            <li>
              <a
                href="mailto:rahulg@bowlnsip.com"
                className="hover:text-white transition"
              >
                rahulg@bowlnsip.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 text-center text-xs text-green-100/70">
        © {new Date().getFullYear()} Bowl &amp; Sip Co. Noida. Delivery only.
      </div>
    </footer>
  );
}