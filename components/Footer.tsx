import React from 'react';
import { ArrowRight, Github, Twitter, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-card border-t border-white/5 pt-20 pb-10">
      <div className="container mx-auto px-4">
        
        {/* CTA Section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-20 bg-gradient-to-r from-brand-purple/20 to-brand-cyan/20 p-8 md:p-12 rounded-2xl border border-white/10">
          <div className="text-center md:text-left">
            <h3 className="text-2xl md:text-3xl font-bold mb-2">Ready to build what the world needs?</h3>
            <p className="text-gray-400">Join 10,000+ founders finding gaps today.</p>
          </div>
          <div className="w-full md:w-auto">
            <form className="flex flex-col sm:flex-row gap-3">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-brand-dark border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-purple min-w-[250px]"
              />
              <button className="bg-white text-brand-dark px-6 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors flex items-center justify-center gap-2">
                Start Free Trial <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-b border-white/5 pb-12 mb-12">
          <div>
            <div className="text-xl font-bold mb-6 flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-brand-purple to-brand-cyan rounded-lg"></div>
              GapForge
            </div>
            <p className="text-gray-500 text-sm">
              Empowering the next generation of unicorn founders through data-driven discovery.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Product</h4>
            <ul className="space-y-2 text-gray-500 text-sm">
              <li><a href="#" className="hover:text-brand-cyan transition-colors">Gap Scanner</a></li>
              <li><a href="#" className="hover:text-brand-cyan transition-colors">Startup Builder</a></li>
              <li><a href="#" className="hover:text-brand-cyan transition-colors">Validation Lab</a></li>
              <li><a href="#" className="hover:text-brand-cyan transition-colors">Pricing</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Resources</h4>
            <ul className="space-y-2 text-gray-500 text-sm">
              <li><a href="#" className="hover:text-brand-cyan transition-colors">Success Stories</a></li>
              <li><a href="#" className="hover:text-brand-cyan transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-brand-cyan transition-colors">Community</a></li>
              <li><a href="#" className="hover:text-brand-cyan transition-colors">Help Center</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Legal</h4>
            <ul className="space-y-2 text-gray-500 text-sm">
              <li><a href="#" className="hover:text-brand-cyan transition-colors">Privacy</a></li>
              <li><a href="#" className="hover:text-brand-cyan transition-colors">Terms</a></li>
              <li><a href="#" className="hover:text-brand-cyan transition-colors">Security</a></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center text-gray-600 text-sm">
          <div>© 2024 GapForge Inc. All rights reserved.</div>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors"><Twitter className="w-5 h-5" /></a>
            <a href="#" className="hover:text-white transition-colors"><Github className="w-5 h-5" /></a>
            <a href="#" className="hover:text-white transition-colors"><Linkedin className="w-5 h-5" /></a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;