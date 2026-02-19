import React from 'react';
import { motion } from 'framer-motion';
import { XCircle, CheckCircle } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const crowdedData = [
  { x: 1, y: 10 }, { x: 2, y: 40 }, { x: 3, y: 45 }, { x: 4, y: 42 }, { x: 5, y: 38 },
];

const gapData = [
  { x: 1, y: 5 }, { x: 2, y: 15 }, { x: 3, y: 35 }, { x: 4, y: 80 }, { x: 5, y: 150 },
];

const ProblemSection: React.FC = () => {
  return (
    <section className="py-24 bg-brand-dark relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">The <span className="text-red-500">Problem</span> vs. The <span className="text-green-500">Opportunity</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            90% of startups fail because they chase crowded markets. We reveal the hidden gaps where demand explodes but supply is zero.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-16">
          {/* The Problem */}
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="bg-brand-card p-8 rounded-2xl border border-red-500/20 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <XCircle className="w-32 h-32 text-red-500" />
            </div>
            <h3 className="text-2xl font-bold text-red-400 mb-2">Crowded Markets</h3>
            <p className="text-gray-400 mb-6">High competition, low margins, expensive CAC.</p>
            
            <div className="h-64 w-full bg-brand-dark/50 rounded-lg p-4 border border-white/5">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={crowdedData}>
                  <defs>
                    <linearGradient id="colorCrowded" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#EF4444" stopOpacity={0.5}/>
                      <stop offset="95%" stopColor="#EF4444" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="x" hide />
                  <YAxis hide />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1F2937', border: 'none', borderRadius: '8px' }}
                    itemStyle={{ color: '#EF4444' }}
                  />
                  <Area type="monotone" dataKey="y" stroke="#EF4444" fill="url(#colorCrowded)" strokeWidth={3} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 text-center text-red-400 text-sm font-semibold">Stagnant Growth</div>
          </motion.div>

          {/* The Solution */}
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="bg-brand-card p-8 rounded-2xl border border-green-500/20 relative overflow-hidden shadow-[0_0_30px_rgba(16,185,129,0.1)]"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <CheckCircle className="w-32 h-32 text-green-500" />
            </div>
            <h3 className="text-2xl font-bold text-green-400 mb-2">The GapForge Way</h3>
            <p className="text-gray-400 mb-6">Untapped niches, zero supply, organic virality.</p>
            
            <div className="h-64 w-full bg-brand-dark/50 rounded-lg p-4 border border-white/5">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={gapData}>
                  <defs>
                    <linearGradient id="colorGap" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10B981" stopOpacity={0.5}/>
                      <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="x" hide />
                  <YAxis hide />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1F2937', border: 'none', borderRadius: '8px' }}
                    itemStyle={{ color: '#10B981' }}
                  />
                  <Area type="monotone" dataKey="y" stroke="#10B981" fill="url(#colorGap)" strokeWidth={3} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
             <div className="mt-4 text-center text-green-400 text-sm font-semibold">Exponential Demand</div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;