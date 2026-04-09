"use client";

import AnimateIn from "./AnimateIn";

const team = [
  {
    name: "Jonathan Ashford",
    role: "Managing Partner",
    bio: "Three decades of experience in multi-family office advisory. Former Managing Director at Goldman Sachs Private Wealth Management. Graduate of the University of Sydney and Harvard Business School.",
    initials: "JA",
  },
  {
    name: "Dr. Sarah Chen",
    role: "Partner, Technology & Innovation",
    bio: "Pioneer in AI applications for institutional investors. Former CTO at a leading fintech firm. PhD in Computer Science from MIT. Advises on digital transformation and cybersecurity governance.",
    initials: "SC",
  },
  {
    name: "William Hargreaves",
    role: "Partner, Investments",
    bio: "25 years in global asset management across public and private markets. Former Head of Alternatives at Macquarie Group. CFA Charterholder and graduate of the London School of Economics.",
    initials: "WH",
  },
];

export default function Team() {
  return (
    <section id="team" className="py-28 sm:py-36 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <AnimateIn>
          <div className="text-center mb-20">
            <p className="text-gold tracking-[0.3em] uppercase text-xs font-medium mb-4">
              Leadership
            </p>
            <h2 className="text-3xl sm:text-4xl font-serif text-navy">
              Our Partners
            </h2>
            <div className="divider" />
          </div>
        </AnimateIn>

        <div className="grid md:grid-cols-3 gap-12">
          {team.map((member, i) => (
            <AnimateIn key={member.name} delay={i * 0.12}>
              <div className="text-center">
                {/* Placeholder avatar */}
                <div className="w-28 h-28 mx-auto mb-6 rounded-full bg-cream-dark border border-cream-dark flex items-center justify-center">
                  <span className="text-2xl font-serif text-navy/40">
                    {member.initials}
                  </span>
                </div>

                <h3 className="text-xl font-serif text-navy">{member.name}</h3>
                <p className="text-gold text-sm tracking-wide mt-1">
                  {member.role}
                </p>
                <p className="text-sm text-slate-light leading-relaxed mt-4 font-light">
                  {member.bio}
                </p>
              </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}
