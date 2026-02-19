import React from 'react';

const stats = [
  { value: "500+", label: "Gaps Discovered" },
  { value: "127", label: "Startups Launched" },
  { value: "$45M", label: "Funded" },
  { value: "4.9/5", label: "Founder Rating" },
];

const Testimonials: React.FC = () => {
  return (
    <section className="py-24 border-y border-white/5 bg-brand-card/30">
      <div className="container mx-auto px-4">
        
        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, idx) => (
            <div key={idx} className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">{stat.value}</div>
              <div className="text-gray-500 uppercase tracking-wider text-sm font-medium">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Testimonial Card */}
        <div className="max-w-4xl mx-auto bg-gradient-to-br from-brand-card to-brand-dark p-10 rounded-3xl border border-white/10 relative shadow-2xl">
          <div className="absolute top-0 left-8 transform -translate-y-1/2 bg-brand-purple text-white px-4 py-1 rounded-full text-sm font-bold uppercase tracking-wide">
            Success Story
          </div>
          <div className="text-center">
            <h3 className="text-2xl md:text-3xl font-medium leading-relaxed mb-8">
              "I spent 2 years failing at ideas nobody wanted. GapForge found a <span className="text-brand-cyan">$2B gap in eldercare tech</span> I didn't even know existed. I built the MVP in a week and raised <span className="text-brand-accent">$1.2M in 45 days</span>."
            </h3>
            <div className="flex items-center justify-center gap-4">
              <div className="w-12 h-12 bg-gray-600 rounded-full overflow-hidden">
                <img src="https://picsum.photos/100/100" alt="Founder" className="w-full h-full object-cover" />
              </div>
              <div className="text-left">
                <div className="font-bold text-white">Alex Chen</div>
                <div className="text-brand-purple text-sm">Founder @ SilverLink</div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Testimonials;