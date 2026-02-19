import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Rocket, Search, ArrowRight, Activity, TrendingUp, Newspaper, AlertCircle } from 'lucide-react';
import { scanMarketGaps, fetchLatestMarketTrends, MarketGap } from '../services/geminiService';
import { ResponsiveContainer, AreaChart, Area, CartesianGrid, XAxis, Tooltip } from 'recharts';

const data = [
  { name: 'Jan', demand: 20, supply: 80 },
  { name: 'Feb', demand: 35, supply: 75 },
  { name: 'Mar', demand: 50, supply: 60 },
  { name: 'Apr', demand: 70, supply: 40 },
  { name: 'May', demand: 85, supply: 30 },
  { name: 'Jun', demand: 95, supply: 15 },
  { name: 'Jul', demand: 100, supply: 10 },
];

const Hero: React.FC = () => {
  const [industry, setIndustry] = useState('');
  const [gaps, setGaps] = useState<MarketGap[]>([]);
  const [loading, setLoading] = useState(false);
  const [scanned, setScanned] = useState(false);
  const [ripples, setRipples] = useState<{ x: number; y: number; id: number; size: number }[]>([]);
  const [error, setError] = useState('');

  const handleScan = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    const trimmedIndustry = industry.trim();
    
    if (!trimmedIndustry) {
      setError('Please enter an industry to scan.');
      return;
    }

    if (trimmedIndustry.length > 50) {
      setError('Industry name is too long (max 50 characters).');
      return;
    }

    setLoading(true);
    setScanned(true);
    const results = await scanMarketGaps(trimmedIndustry);
    setGaps(results);
    setLoading(false);
  };

  const handleFetchNews = async () => {
    setLoading(true);
    setScanned(true);
    setIndustry(''); // Clear input to indicate general fetch
    setError('');
    const results = await fetchLatestMarketTrends();
    setGaps(results);
    setLoading(false);
  };

  const createRipple = (e: React.MouseEvent<HTMLButtonElement>) => {
    const button = e.currentTarget;
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    const id = Date.now();
    
    setRipples((prev) => [...prev, { x, y, size, id }]);
    
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 600);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-20 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-brand-purple/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-brand-cyan/20 rounded-full blur-[120px]" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
      </div>

      <div className="container mx-auto px-4 z-10 grid lg:grid-cols-2 gap-12 items-center">
        {/* Text Content */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center lg:text-left"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-card border border-brand-purple/30 text-brand-purple text-sm font-medium mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-accent"></span>
            </span>
            GapHunter AI v3.0 Live
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight mb-6">
            Find the <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan to-brand-purple neon-text">Gap</span>. <br />
            Build the <span className="text-white">Future</span>. <br />
            Fund the <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-brand-purple">Win</span>.
          </h1>
          
          <p className="text-gray-400 text-lg md:text-xl mb-8 max-w-xl mx-auto lg:mx-0">
            AI-powered market gap discovery → Startup builder → Instant validation → Investor matching. Launch your unicorn in 90 days.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <motion.button
              onClick={createRipple}
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 0 40px rgba(139, 92, 246, 0.8), 0 0 80px rgba(217, 70, 239, 0.4)"
              }}
              whileTap={{ scale: 0.95 }}
              className="relative px-8 py-4 bg-gradient-to-r from-brand-purple to-brand-accent rounded-lg font-bold text-white shadow-[0_0_20px_rgba(139,92,246,0.5)] flex items-center justify-center gap-2 overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
              
              {ripples.map((ripple) => (
                <motion.span
                  key={ripple.id}
                  initial={{ scale: 0, opacity: 0.5 }}
                  animate={{ scale: 2.5, opacity: 0 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className="absolute bg-white/40 rounded-full pointer-events-none"
                  style={{
                    left: ripple.x,
                    top: ripple.y,
                    width: ripple.size,
                    height: ripple.size,
                  }}
                />
              ))}

              <Rocket className="w-5 h-5 z-10" />
              <span className="z-10">Start Gap Hunting Free</span>
            </motion.button>

            <button className="px-8 py-4 bg-brand-card border border-gray-700 rounded-lg font-bold text-gray-300 hover:text-white hover:border-brand-cyan transition-colors flex items-center justify-center gap-2">
              <Activity className="w-5 h-5" />
              View Live Demo
            </button>
          </div>
        </motion.div>

        {/* Visual / Interactive Demo */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          {/* Abstract Data Viz BG */}
          <div className="absolute inset-0 bg-brand-card/50 backdrop-blur-xl rounded-2xl border border-white/5 transform rotate-3 scale-95 z-0" />
          
          <div className="relative bg-brand-card border border-white/10 rounded-2xl p-6 shadow-2xl z-10 overflow-hidden">
             {/* Mini Chart Background */}
             <div className="absolute top-0 right-0 w-full h-32 opacity-20 pointer-events-none">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={data}>
                    <defs>
                      <linearGradient id="colorDemand" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#06B6D4" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#06B6D4" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <Area type="monotone" dataKey="demand" stroke="#06B6D4" fillOpacity={1} fill="url(#colorDemand)" />
                  </AreaChart>
                </ResponsiveContainer>
             </div>

             <div className="relative z-10">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <Search className="w-5 h-5 text-brand-cyan" />
                  Instant Gap Scanner
                </h3>
                
                <form onSubmit={handleScan} className="mb-2 relative">
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      placeholder="Enter industry (e.g., 'Coffee', 'FinTech')" 
                      value={industry}
                      onChange={(e) => {
                        setIndustry(e.target.value);
                        if (error) setError('');
                      }}
                      className={`flex-1 bg-brand-dark border rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-purple transition-colors ${error ? 'border-red-500 bg-red-500/5' : 'border-gray-700'}`}
                    />
                    <button 
                      type="submit" 
                      disabled={loading}
                      className="bg-brand-purple text-white px-4 py-3 rounded-lg font-medium hover:bg-brand-purple/90 transition-colors disabled:opacity-50"
                    >
                      {loading ? '...' : <ArrowRight />}
                    </button>
                  </div>
                  {error && (
                    <motion.div 
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="absolute top-full left-0 mt-2 flex items-center gap-2 text-red-400 text-xs font-medium"
                    >
                      <AlertCircle className="w-3 h-3" />
                      {error}
                    </motion.div>
                  )}
                </form>

                <div className={`text-center mb-3 transition-all ${error ? 'mt-8' : 'mt-0'}`}>
                  <span className="text-[10px] text-gray-500 uppercase font-semibold tracking-wider">or</span>
                </div>

                <button 
                  onClick={handleFetchNews}
                  disabled={loading} 
                  className="w-full mb-6 bg-brand-card hover:bg-white/5 border border-brand-purple/30 border-dashed rounded-lg py-3 text-sm font-medium text-brand-purple hover:text-white transition-all flex items-center justify-center gap-2 group"
                >
                    <Newspaper className="w-4 h-4" />
                    Fetch Latest News
                </button>

                <div className="space-y-3 min-h-[200px]">
                  {!scanned && (
                    <div className="h-full flex flex-col items-center justify-center text-gray-500 py-10">
                      <TrendingUp className="w-12 h-12 mb-3 opacity-20" />
                      <p className="text-center">Enter an industry or fetch news<br/>to detect market gaps.</p>
                    </div>
                  )}

                  {loading && (
                    <div className="space-y-3 animate-pulse">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="h-20 bg-white/5 rounded-lg w-full"></div>
                      ))}
                    </div>
                  )}

                  {!loading && gaps.map((gap, idx) => (
                    <motion.div 
                      key={idx}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="p-4 bg-white/5 rounded-lg border border-white/5 hover:border-brand-cyan/50 transition-colors group cursor-pointer"
                    >
                      <div className="flex justify-between items-start mb-1">
                        <h4 className="font-semibold text-brand-cyan group-hover:text-white transition-colors">{gap.title}</h4>
                        <span className="text-xs px-2 py-0.5 rounded bg-brand-purple/20 text-brand-purple border border-brand-purple/30">
                          {gap.potentialValue}
                        </span>
                      </div>
                      <p className="text-sm text-gray-400 mb-2">{gap.description}</p>
                      <div className="flex items-center gap-2 text-xs text-gray-500">
                        <span className="w-2 h-2 rounded-full bg-green-500"></span>
                        Comp: {gap.competitionLevel}
                      </div>
                    </motion.div>
                  ))}
                </div>
             </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;