"use client";

import { useState, FormEvent } from "react";
import AnimateIn from "./AnimateIn";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="contact" className="py-28 sm:py-36 pattern-bg">
      <div className="max-w-6xl mx-auto px-6">
        <AnimateIn>
          <div className="text-center mb-16">
            <p className="text-gold tracking-[0.3em] uppercase text-xs font-medium mb-4">
              Get in Touch
            </p>
            <h2 className="text-3xl sm:text-4xl font-serif text-navy">
              Begin the Conversation
            </h2>
            <div className="divider" />
            <p className="text-slate-light text-sm mt-4 max-w-md mx-auto">
              Our engagements typically begin through referral. For a confidential
              discussion about how we may assist your family, please reach out below.
            </p>
          </div>
        </AnimateIn>

        <div className="grid lg:grid-cols-[1fr,1.2fr] gap-16 max-w-5xl mx-auto">
          {/* Left: offices */}
          <AnimateIn>
            <div className="space-y-10">
              <div>
                <p className="text-xs text-gold tracking-[0.25em] uppercase mb-3">
                  Sydney
                </p>
                <p className="text-sm text-slate leading-relaxed">
                  Level 42, Aurora Place<br />
                  88 Phillip Street<br />
                  Sydney NSW 2000, Australia
                </p>
                <p className="text-sm text-slate-light mt-2">
                  +61 2 8000 0000
                </p>
              </div>
              <div>
                <p className="text-xs text-gold tracking-[0.25em] uppercase mb-3">
                  Singapore
                </p>
                <p className="text-sm text-slate leading-relaxed">
                  Level 38, Marina Bay Financial Centre<br />
                  Tower 1, 8 Marina Boulevard<br />
                  Singapore 018981
                </p>
                <p className="text-sm text-slate-light mt-2">
                  +65 6000 0000
                </p>
              </div>
              <div>
                <p className="text-xs text-gold tracking-[0.25em] uppercase mb-3">
                  Enquiries
                </p>
                <p className="text-sm text-slate">
                  advisory@ashfordpartners.com
                </p>
              </div>
            </div>
          </AnimateIn>

          {/* Right: form */}
          <AnimateIn delay={0.15}>
            {submitted ? (
              <div className="bg-white border border-cream-dark p-12 text-center">
                <p className="font-serif text-xl text-navy mb-2">
                  Thank you
                </p>
                <p className="text-sm text-slate-light">
                  A member of our team will be in touch within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs text-slate-light tracking-[0.15em] uppercase mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full bg-white border border-cream-dark px-4 py-3 text-sm text-navy outline-none focus:border-gold transition-colors"
                      placeholder="James Whitfield"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-light tracking-[0.15em] uppercase mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      className="w-full bg-white border border-cream-dark px-4 py-3 text-sm text-navy outline-none focus:border-gold transition-colors"
                      placeholder="james@family.com"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs text-slate-light tracking-[0.15em] uppercase mb-2">
                    Phone
                  </label>
                  <input
                    type="tel"
                    className="w-full bg-white border border-cream-dark px-4 py-3 text-sm text-navy outline-none focus:border-gold transition-colors"
                    placeholder="+61 400 000 000"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-light tracking-[0.15em] uppercase mb-2">
                    How Can We Help
                  </label>
                  <textarea
                    required
                    rows={5}
                    className="w-full bg-white border border-cream-dark px-4 py-3 text-sm text-navy outline-none focus:border-gold transition-colors resize-none"
                    placeholder="Please share a brief overview of your family's advisory needs..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full border border-navy text-navy px-8 py-3.5 text-sm tracking-[0.15em] uppercase hover:bg-navy hover:text-white transition-all duration-500"
                >
                  Submit Enquiry
                </button>
                <p className="text-xs text-slate-light text-center">
                  All enquiries are treated with the strictest confidence.
                </p>
              </form>
            )}
          </AnimateIn>
        </div>
      </div>
    </section>
  );
}
