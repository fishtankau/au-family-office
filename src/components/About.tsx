"use client";

import AnimateIn from "./AnimateIn";

const stats = [
  { value: "$2.8B+", label: "Assets Under Advisory" },
  { value: "40+", label: "Family Offices Served" },
  { value: "3", label: "Generations of Trust" },
  { value: "36", label: "Years of Excellence" },
];

export default function About() {
  return (
    <section id="about" className="py-28 sm:py-36">
      <div className="max-w-6xl mx-auto px-6">
        <AnimateIn>
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-gold tracking-[0.3em] uppercase text-xs font-medium mb-4">
              Our Philosophy
            </p>
            <h2 className="text-3xl sm:text-4xl font-serif text-navy leading-snug">
              Built on Discretion,<br />Driven by Purpose
            </h2>
            <div className="divider" />
            <p className="text-slate leading-relaxed mt-6 text-base sm:text-lg font-light">
              For over three decades, Ashford & Partners has served as the
              trusted strategic advisor to families of extraordinary means. We
              believe that enduring wealth is not merely preserved — it is
              purposefully directed. Our approach is deeply personal,
              intellectually rigorous, and anchored in a commitment to
              multi-generational prosperity.
            </p>
            <p className="text-slate-light leading-relaxed mt-4 text-sm">
              Every engagement begins with listening. We understand that each
              family&apos;s legacy is unique — shaped by values, vision, and the
              responsibility that accompanies significant wealth.
            </p>
          </div>
        </AnimateIn>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20">
          {stats.map((stat, i) => (
            <AnimateIn key={stat.label} delay={i * 0.1}>
              <div className="text-center">
                <p className="text-3xl sm:text-4xl font-serif text-navy">
                  {stat.value}
                </p>
                <p className="text-xs text-slate-light tracking-[0.2em] uppercase mt-2">
                  {stat.label}
                </p>
              </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}
