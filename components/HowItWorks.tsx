import React from 'react';
import { Search, Hammer, CheckSquare, Coins } from 'lucide-react';

const steps = [
  {
    icon: <Search className="w-8 h-8" />,
    title: "Scan Markets",
    desc: "AI analyzes 10M+ data points to spot gaps.",
    color: "text-brand-cyan",
    bg: "bg-brand-cyan/10",
    border: "border-brand-cyan/20"
  },
  {
    icon: <Hammer className="w-8 h-8" />,
    title: "Build Fast",
    desc: "Drag-and-drop startup builder with templates.",
    color: "text-brand-purple",
    bg: "bg-brand-purple/10",
    border: "border-brand-purple/20"
  },
  {
    icon: <CheckSquare className="w-8 h-8" />,
    title: "Validate Now",
    desc: "Run live tests with 1K+ target users in 24hrs.",
    color: "text-brand-accent",
    bg: "bg-brand-accent/10",
    border: "border-brand-accent/20"
  },
  {
    icon: <Coins className="w-8 h-8" />,
    title: "Get Funded",
    desc: "Match with 500+ VCs and angels who love gap plays.",
    color: "text-green-400",
    bg: "bg-green-400/10",
    border: "border-green-400/20"
  }
];

const HowItWorks: React.FC = () => {
  return (
    <section className="py-24 relative overflow-hidden">
        {/* Connecting Line (Horizontal on Desktop, Vertical on Mobile) */}
        <div className="absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gray-700 to-transparent -translate-y-1/2 hidden lg:block" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">How It <span className="text-white">Works</span></h2>
          <p className="text-gray-400">From zero to funded in 4 simple steps.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, idx) => (
            <div key={idx} className="relative group">
              <div className={`p-8 rounded-2xl bg-brand-card border ${step.border} backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_0_20px_rgba(255,255,255,0.05)] h-full flex flex-col items-center text-center`}>
                <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-6 ${step.bg} ${step.color} shadow-lg`}>
                  {step.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 text-white">{step.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
                
                {/* Step Number Badge */}
                <div className="absolute -top-4 -right-4 w-8 h-8 bg-brand-dark border border-gray-700 rounded-full flex items-center justify-center text-gray-500 font-mono text-sm font-bold">
                  {idx + 1}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;