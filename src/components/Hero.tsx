"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pattern-bg overflow-hidden"
    >
      {/* Decorative lines */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-px h-full bg-navy/[0.04]" />
        <div className="absolute top-0 left-2/4 w-px h-full bg-navy/[0.04]" />
        <div className="absolute top-0 left-3/4 w-px h-full bg-navy/[0.04]" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <p className="text-gold tracking-[0.35em] uppercase text-xs font-medium mb-8">
            Est. 1987 &middot; Sydney &middot; Singapore
          </p>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="text-5xl sm:text-6xl lg:text-7xl font-serif text-navy leading-[1.1] tracking-tight"
        >
          Ashford &<br />Partners
        </motion.h1>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
          className="w-16 h-px bg-gold mx-auto my-8"
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1, ease: "easeOut" }}
          className="text-lg sm:text-xl text-slate font-light tracking-wide max-w-xl mx-auto"
        >
          Preserving Legacy. Empowering Vision.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.3, ease: "easeOut" }}
          className="text-sm text-slate-light mt-6 max-w-lg mx-auto leading-relaxed"
        >
          Bespoke advisory for ultra-high-net-worth families — spanning wealth
          strategy, technology transformation, and purposeful philanthropy.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.6, ease: "easeOut" }}
          className="mt-12"
        >
          <a
            href="#contact"
            className="inline-block border border-navy text-navy px-8 py-3.5 text-sm tracking-[0.15em] uppercase hover:bg-navy hover:text-white transition-all duration-500"
          >
            Schedule a Private Consultation
          </a>
        </motion.div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-cream to-transparent" />
    </section>
  );
}
