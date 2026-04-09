"use client";

import AnimateIn from "./AnimateIn";

const steps = [
  {
    number: "01",
    title: "Discovery",
    description:
      "We begin with deep listening — understanding your family's history, values, aspirations, and the complexities of your wealth structure.",
  },
  {
    number: "02",
    title: "Strategy",
    description:
      "Our team crafts a bespoke advisory framework, drawing on decades of expertise across investments, technology, and philanthropy.",
  },
  {
    number: "03",
    title: "Execution",
    description:
      "We implement with precision and discretion, coordinating across legal, financial, and operational dimensions to bring the strategy to life.",
  },
  {
    number: "04",
    title: "Stewardship",
    description:
      "Our relationship is enduring. We continuously monitor, adapt, and evolve our approach as your family's needs and the world change.",
  },
];

export default function Approach() {
  return (
    <section id="approach" className="py-28 sm:py-36 pattern-bg">
      <div className="max-w-6xl mx-auto px-6">
        <AnimateIn>
          <div className="text-center mb-20">
            <p className="text-gold tracking-[0.3em] uppercase text-xs font-medium mb-4">
              How We Work
            </p>
            <h2 className="text-3xl sm:text-4xl font-serif text-navy">
              Our Approach
            </h2>
            <div className="divider" />
          </div>
        </AnimateIn>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {steps.map((step, i) => (
            <AnimateIn key={step.number} delay={i * 0.12}>
              <div className="relative">
                <p className="text-5xl font-serif text-navy/[0.08] mb-4">
                  {step.number}
                </p>
                <h3 className="text-xl font-serif text-navy -mt-6 ml-2">
                  {step.title}
                </h3>
                <div className="w-8 h-px bg-gold mt-4 mb-4" />
                <p className="text-sm text-slate-light leading-relaxed font-light">
                  {step.description}
                </p>
              </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}
