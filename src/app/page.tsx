'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { Check, ArrowRight } from 'lucide-react';

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) el.classList.add('visible'); },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.unobserve(el);
  }, []);
  return ref;
}

const plans = [
  {
    name: 'Starter',
    period: '1 month',
    price: '9.99',
    features: ['1 workspace', 'Core platform access', 'Standard CDN', 'Email support'],
  },
  {
    name: 'Growth',
    period: '3 months',
    price: '16.99',
    features: ['2 workspaces', 'Full platform access', 'Priority CDN', 'Email support', 'API access'],
  },
  {
    name: 'Scale',
    period: '6 months',
    price: '29.99',
    features: ['3 workspaces', 'Full platform access', 'Priority CDN', 'Priority support', 'API access', 'Analytics'],
  },
  {
    name: 'Enterprise',
    period: '12 months',
    price: '49.99',
    popular: true,
    features: ['5 workspaces', 'Full platform access', 'Dedicated CDN', '24/7 support', 'API access', 'Analytics', 'Custom integrations'],
  },
];

export default function Home() {
  const r1 = useReveal();
  const r2 = useReveal();
  const r3 = useReveal();
  const r4 = useReveal();
  const r5 = useReveal();

  return (
    <>
      {/* NAV */}
      <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          <a href="/" className="text-[15px] font-semibold tracking-tight">amadigi</a>
          <div className="hidden md:flex items-center gap-8 text-[13px] text-neutral-500">
            <a href="#infrastructure" className="hover:text-white transition-colors">Infrastructure</a>
            <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </div>
          <a href="#pricing" className="text-[13px] text-neutral-400 hover:text-white transition-colors">
            Get Started <span className="ml-1">&rarr;</span>
          </a>
        </div>
      </nav>

      {/* HERO */}
      <section className="pt-32 pb-24 px-6">
        <div ref={r1} className="reveal max-w-6xl mx-auto">
          <p className="text-neutral-500 text-[13px] tracking-wide mb-6">Digital Content Platform</p>
          <h1 className="text-[clamp(2.5rem,6vw,4.5rem)] font-semibold leading-[1.1] tracking-[-0.035em] max-w-3xl">
            Content infrastructure for the modern web.
          </h1>
          <p className="text-neutral-500 text-lg mt-6 max-w-lg leading-relaxed">
            Secure streaming, instant provisioning, global edge delivery. Set up in under two minutes.
          </p>
          <div className="flex items-center gap-4 mt-10">
            <a href="#pricing" className="bg-white text-black text-[13px] font-medium px-6 py-2.5 rounded-full hover:bg-neutral-200 transition-colors">
              Start now
            </a>
            <a href="#infrastructure" className="text-[13px] text-neutral-500 hover:text-white transition-colors flex items-center gap-1.5">
              Learn more <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* HERO IMAGE */}
      <section className="px-6 pb-24">
        <div className="max-w-6xl mx-auto">
          <div className="relative w-full h-[280px] md:h-[440px] rounded-2xl overflow-hidden">
            <Image
              src="/img/hero.jpg"
              alt="Server infrastructure"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="px-6 pb-24">
        <div ref={r2} className="reveal max-w-6xl mx-auto border-t border-white/5 pt-12">
          <div className="grid grid-cols-3 gap-8">
            {[
              ['99.9%', 'Uptime SLA'],
              ['<2 min', 'Setup time'],
              ['50+', 'Edge locations'],
            ].map(([val, label]) => (
              <div key={label} className="text-center">
                <p className="text-3xl md:text-4xl font-semibold tracking-tight">{val}</p>
                <p className="text-neutral-500 text-[13px] mt-2">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INFRASTRUCTURE — image + text blocks */}
      <section id="infrastructure" className="px-6 py-24">
        <div ref={r3} className="reveal max-w-6xl mx-auto">
          <p className="text-neutral-500 text-[13px] tracking-wide mb-4">Infrastructure</p>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-[-0.02em] mb-20 max-w-lg">
            Everything you need. Nothing you don&apos;t.
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Large image card */}
            <div className="relative h-[320px] lg:h-auto lg:row-span-2 rounded-2xl overflow-hidden">
              <Image src="/img/globe.jpg" alt="Global network" fill className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              <div className="absolute bottom-0 left-0 p-8">
                <h3 className="text-xl font-semibold mb-2">Global Edge Network</h3>
                <p className="text-neutral-400 text-sm leading-relaxed max-w-xs">
                  Distributed across 50+ locations. Sub-100ms latency in Europe, Americas, MENA, and APAC.
                </p>
              </div>
            </div>

            {/* Top right */}
            <div className="relative h-[240px] rounded-2xl overflow-hidden">
              <Image src="/img/server.jpg" alt="Secure servers" fill className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              <div className="absolute bottom-0 left-0 p-8">
                <h3 className="text-lg font-semibold mb-1">Encrypted by Default</h3>
                <p className="text-neutral-400 text-sm leading-relaxed max-w-xs">
                  End-to-end encryption on every stream and API call.
                </p>
              </div>
            </div>

            {/* Bottom right */}
            <div className="relative h-[240px] rounded-2xl overflow-hidden">
              <Image src="/img/device.jpg" alt="Multi-device access" fill className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              <div className="absolute bottom-0 left-0 p-8">
                <h3 className="text-lg font-semibold mb-1">Every Screen</h3>
                <p className="text-neutral-400 text-sm leading-relaxed max-w-xs">
                  Smart TV, mobile, tablet, desktop. One subscription.
                </p>
              </div>
            </div>
          </div>

          {/* Text features row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 pt-16 border-t border-white/5">
            {[
              ['Instant provisioning', 'Credentials delivered automatically within minutes of payment. Zero manual steps.'],
              ['Multi-platform sync', 'Seamless handoff between devices. Start on one, continue on another.'],
              ['Human support', 'Real people via email and WhatsApp. Response within the hour, not the week.'],
            ].map(([title, desc]) => (
              <div key={title}>
                <h4 className="text-[15px] font-medium mb-2">{title}</h4>
                <p className="text-neutral-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="px-6 py-24">
        <div ref={r4} className="reveal max-w-6xl mx-auto">
          <p className="text-neutral-500 text-[13px] tracking-wide mb-4">Pricing</p>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-[-0.02em] mb-4">
            Transparent pricing.
          </h2>
          <p className="text-neutral-500 max-w-md mb-16">
            No hidden fees. No contracts. Cancel anytime. All plans include automated provisioning.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/5 rounded-2xl overflow-hidden">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`p-7 flex flex-col ${plan.popular ? 'bg-white text-black' : 'bg-neutral-950'}`}
              >
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className={`font-medium ${plan.popular ? 'text-black' : 'text-white'}`}>{plan.name}</h3>
                    <p className={`text-[12px] mt-0.5 ${plan.popular ? 'text-neutral-500' : 'text-neutral-600'}`}>{plan.period}</p>
                  </div>
                  {plan.popular && (
                    <span className="text-[11px] font-medium bg-black text-white px-2.5 py-0.5 rounded-full">Popular</span>
                  )}
                </div>

                <p className="mb-8">
                  <span className={`text-[12px] ${plan.popular ? 'text-neutral-500' : 'text-neutral-600'}`}>$</span>
                  <span className="text-3xl font-semibold tracking-tight">{plan.price}</span>
                </p>

                <ul className="space-y-2.5 mb-8 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className={`flex items-center gap-2 text-[13px] ${plan.popular ? 'text-neutral-600' : 'text-neutral-500'}`}>
                      <Check className={`w-3.5 h-3.5 flex-shrink-0 ${plan.popular ? 'text-black' : 'text-neutral-400'}`} />
                      {f}
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className={`block text-center text-[13px] font-medium py-2.5 rounded-full transition-colors ${
                    plan.popular
                      ? 'bg-black text-white hover:bg-neutral-800'
                      : 'bg-white/5 text-neutral-300 hover:bg-white/10 border border-white/10'
                  }`}
                >
                  Get {plan.name}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="px-6 py-24">
        <div ref={r5} className="reveal max-w-6xl mx-auto">
          <div className="border border-white/5 rounded-2xl p-12 md:p-20 text-center">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-[-0.02em] mb-4">
              Get started today.
            </h2>
            <p className="text-neutral-500 mb-10 max-w-md mx-auto">
              Choose a plan above or contact us for custom enterprise solutions.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="mailto:support@amadigiconseils.com"
                className="bg-white text-black text-[13px] font-medium px-6 py-2.5 rounded-full hover:bg-neutral-200 transition-colors"
              >
                Contact us
              </a>
              <a
                href="https://wa.me/212699020158"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[13px] text-neutral-500 hover:text-white transition-colors"
              >
                WhatsApp &rarr;
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="px-6 py-8 border-t border-white/5">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-[12px] text-neutral-600">
          <span>amadigi</span>
          <div className="flex gap-6">
            <a href="#" className="hover:text-neutral-400 transition-colors">Terms</a>
            <a href="#" className="hover:text-neutral-400 transition-colors">Privacy</a>
            <a href="mailto:support@amadigiconseils.com" className="hover:text-neutral-400 transition-colors">Support</a>
          </div>
          <span>&copy; 2025 Amadigi Conseils</span>
        </div>
      </footer>
    </>
  );
}
