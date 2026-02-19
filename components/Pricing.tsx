import React from 'react';
import { Check } from 'lucide-react';

const plans = [
  {
    name: "Free",
    price: "$0",
    desc: "For curious explorers",
    features: ["Daily Gap Scans (3/day)", "Basic Market Data", "Community Access"],
    cta: "Start Free",
    popular: false
  },
  {
    name: "Pro",
    price: "$49",
    period: "/mo",
    desc: "For serious builders",
    features: ["Unlimited Gap Scans", "Full Builder Suite", "Instant Validation (100 users)", "Priority Support"],
    cta: "Get Started",
    popular: true
  },
  {
    name: "Enterprise",
    price: "$199",
    period: "/mo",
    desc: "For scaling teams",
    features: ["Everything in Pro", "Investor Matching", "Pitch Deck Generator", "Dedicated Account Manager", "API Access"],
    cta: "Contact Sales",
    popular: false
  }
];

const Pricing: React.FC = () => {
  return (
    <section className="py-24 bg-brand-dark" id="pricing">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Simple, Transparent <span className="text-brand-purple">Pricing</span></h2>
          <p className="text-gray-400">Invest in your future unicorn.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, idx) => (
            <div key={idx} className={`relative p-8 rounded-2xl flex flex-col h-full border transition-all duration-300 ${plan.popular ? 'bg-brand-card/80 border-brand-purple shadow-[0_0_40px_rgba(139,92,246,0.2)] transform md:-translate-y-4' : 'bg-brand-card/40 border-white/5 hover:border-white/20'}`}>
              
              {plan.popular && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-brand-accent to-brand-purple text-white px-4 py-1 rounded-full text-sm font-bold">
                  Most Popular
                </div>
              )}

              <div className="mb-8">
                <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-white">{plan.price}</span>
                  {plan.period && <span className="text-gray-400">{plan.period}</span>}
                </div>
                <p className="text-gray-400 mt-2 text-sm">{plan.desc}</p>
              </div>

              <ul className="space-y-4 mb-8 flex-1">
                {plan.features.map((feat, fIdx) => (
                  <li key={fIdx} className="flex items-center gap-3 text-gray-300 text-sm">
                    <Check className="w-5 h-5 text-brand-cyan shrink-0" />
                    {feat}
                  </li>
                ))}
              </ul>

              <button className={`w-full py-3 rounded-lg font-bold transition-all ${plan.popular ? 'bg-brand-purple hover:bg-brand-purple/90 text-white' : 'bg-white/10 hover:bg-white/20 text-white'}`}>
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;