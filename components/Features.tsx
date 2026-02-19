import React from 'react';
import { Radar, Briefcase, Users, Zap, ArrowRight } from 'lucide-react';

const features = [
  {
    icon: <Radar className="w-8 h-8 text-brand-cyan" />,
    title: "Gap Radar",
    desc: "Real-time market opportunity scanner fueled by AI processing of search trends, forum discussions, and funding data.",
    demoText: "Scanning 5TB data..."
  },
  {
    icon: <Briefcase className="w-8 h-8 text-brand-purple" />,
    title: "Startup Forge",
    desc: "No-code MVP builder specialized in landing pages and waitlists. Deploy in minutes, not weeks.",
    demoText: "Deploying MVP..."
  },
  {
    icon: <Users className="w-8 h-8 text-brand-accent" />,
    title: "Validation Lab",
    desc: "Automated customer interviews & surveys. We find the users, you get the insights instantly.",
    demoText: "Interviewing..."
  },
  {
    icon: <Zap className="w-8 h-8 text-yellow-400" />,
    title: "Funding Bridge",
    desc: "Investor matchmaking & pitch deck generator. Connect with VCs looking exactly for what you built.",
    demoText: "Matching VCs..."
  }
];

const Features: React.FC = () => {
  return (
    <section className="py-24 bg-brand-dark relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-brand-purple/10 via-brand-dark to-brand-dark opacity-50"></div>
      
      <div className="container mx-auto px-4 relative">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Everything You Need to <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan to-brand-purple">Win</span></h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {features.map((feature, idx) => (
            <div key={idx} className="group bg-brand-card p-8 rounded-2xl border border-white/5 hover:border-brand-purple/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(139,92,246,0.15)] flex flex-col md:flex-row gap-6">
              <div className="shrink-0">
                <div className="w-16 h-16 rounded-lg bg-white/5 flex items-center justify-center group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-400 mb-6">{feature.desc}</p>
                <div className="flex items-center text-sm font-medium text-brand-cyan group-hover:text-brand-purple transition-colors cursor-pointer">
                  <span>Live Demo: {feature.demoText}</span>
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;