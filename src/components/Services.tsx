"use client";

import AnimateIn from "./AnimateIn";

const services = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 0 1-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 0 1 4.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0 1 12 15a9.065 9.065 0 0 0-6.23.693L5 14.5m14.8.8 1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0 1 12 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
      </svg>
    ),
    title: "AI & Technology Consulting",
    subtitle: "Future-proofing family enterprises",
    description:
      "We help family offices harness the transformative power of artificial intelligence and emerging technologies. From portfolio analytics and automated deal flow to operational efficiency and cybersecurity governance, our technology advisory bridges the gap between innovation and the prudence your legacy demands.",
    points: [
      "AI-powered portfolio analytics & risk modelling",
      "Deal flow automation & due diligence tools",
      "Family office technology stack modernisation",
      "Cybersecurity assessment & governance frameworks",
      "Next-generation digital literacy programmes",
    ],
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0 1 15.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 0 1 3 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 0 0-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 0 1-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 0 0 3 15h-.75M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm3 0h.008v.008H18V10.5Zm-12 0h.008v.008H6V10.5Z" />
      </svg>
    ),
    title: "Wealth & Investment Management",
    subtitle: "Stewardship across generations",
    description:
      "Our investment philosophy is built on discipline, diversification, and deep conviction. We construct bespoke multi-asset portfolios tailored to each family's objectives — balancing growth, preservation, and liquidity across public markets, private equity, real assets, and alternative strategies.",
    points: [
      "Custom multi-asset portfolio construction",
      "Direct co-investment & deal origination",
      "Alternative investments & hedge fund allocation",
      "Risk management & scenario planning",
      "Consolidated family wealth reporting",
    ],
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418" />
      </svg>
    ),
    title: "Philanthropy & Impact",
    subtitle: "Giving with intention and rigour",
    description:
      "Meaningful philanthropy requires the same strategic rigour as investing. We guide families in designing and executing giving strategies that create measurable, lasting impact — from establishing foundations and donor-advised funds to integrating ESG principles across the entire portfolio.",
    points: [
      "Private foundation setup & governance",
      "Giving strategy & impact measurement",
      "ESG integration & impact investing",
      "Donor-advised fund management",
      "Next-gen philanthropic engagement",
    ],
  },
];

export default function Services() {
  return (
    <section id="services" className="py-28 sm:py-36 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <AnimateIn>
          <div className="text-center mb-20">
            <p className="text-gold tracking-[0.3em] uppercase text-xs font-medium mb-4">
              What We Do
            </p>
            <h2 className="text-3xl sm:text-4xl font-serif text-navy">
              Our Services
            </h2>
            <div className="divider" />
          </div>
        </AnimateIn>

        <div className="space-y-16">
          {services.map((service, i) => (
            <AnimateIn key={service.title} delay={i * 0.15}>
              <div className="grid lg:grid-cols-[1fr,1.5fr] gap-10 items-start">
                {/* Left: title */}
                <div>
                  <div className="text-gold mb-4">{service.icon}</div>
                  <h3 className="text-2xl font-serif text-navy">
                    {service.title}
                  </h3>
                  <p className="text-gold text-sm tracking-wide mt-1">
                    {service.subtitle}
                  </p>
                </div>

                {/* Right: description */}
                <div>
                  <p className="text-slate leading-relaxed font-light">
                    {service.description}
                  </p>
                  <ul className="mt-6 space-y-2.5">
                    {service.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 text-sm text-slate-light"
                      >
                        <span className="w-1 h-1 rounded-full bg-gold mt-2 shrink-0" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {i < services.length - 1 && (
                <div className="border-b border-cream-dark mt-16" />
              )}
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}
