export default function Footer() {
  return (
    <footer className="bg-navy text-white/60">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-[2fr,1fr,1fr] gap-12">
          {/* Brand */}
          <div>
            <p className="font-serif text-xl text-white tracking-wide">
              Ashford & Partners
            </p>
            <p className="text-sm mt-3 leading-relaxed max-w-sm">
              Bespoke advisory for ultra-high-net-worth families. Wealth
              management, technology consulting, and philanthropic strategy.
            </p>
          </div>

          {/* Links */}
          <div>
            <p className="text-xs text-white/40 tracking-[0.2em] uppercase mb-4">
              Navigate
            </p>
            <ul className="space-y-2.5 text-sm">
              {["About", "Services", "Approach", "Team", "Contact"].map(
                (item) => (
                  <li key={item}>
                    <a
                      href={`#${item.toLowerCase()}`}
                      className="hover:text-gold transition-colors duration-300"
                    >
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <p className="text-xs text-white/40 tracking-[0.2em] uppercase mb-4">
              Legal
            </p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#" className="hover:text-gold transition-colors duration-300">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gold transition-colors duration-300">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gold transition-colors duration-300">
                  Regulatory Disclosures
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/30">
            &copy; {new Date().getFullYear()} Ashford & Partners Pty Ltd. All
            rights reserved. AFSL 000000.
          </p>
          <p className="text-xs text-white/30">
            This website does not constitute financial advice.
          </p>
        </div>
      </div>
    </footer>
  );
}
