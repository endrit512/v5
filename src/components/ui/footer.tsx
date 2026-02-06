import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  return (
    <footer className="relative z-10 border-t border-white/10 py-8 md:py-12">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-8">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-7 h-7 md:w-8 md:h-8 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">G</span>
              </div>
              <span className="brand-text-premium text-lg md:text-xl font-bold">eSIM G</span>
            </div>
            <p className="text-cyan-200 text-sm md:text-base">
              Connecting the world with premium eSIM solutions.
            </p>
          </div>
          <div>
            <h4 className="text-enhanced font-semibold mb-3 md:mb-4 text-sm md:text-base">Products</h4>
            <ul className="space-y-1 md:space-y-2 text-cyan-200">
              <li><button onClick={() => window.location.hash = 'about'} className="hover:text-white transition-colors text-sm md:text-base text-left">About eSIM G</button></li>
              <li><button onClick={() => window.location.hash = 'plans'} className="hover:text-white transition-colors text-sm md:text-base text-left">Data Plans</button></li>
              <li><button onClick={() => window.location.hash = 'coverage'} className="hover:text-white transition-colors text-sm md:text-base text-left">Coverage</button></li>
              <li><button onClick={() => window.location.hash = 'business-solutions'} className="hover:text-white transition-colors text-sm md:text-base text-left">Business Solutions</button></li>
            </ul>
          </div>
          <div>
            <h4 className="text-enhanced font-semibold mb-3 md:mb-4 text-sm md:text-base">Support</h4>
            <ul className="space-y-1 md:space-y-2 text-cyan-200">
              <li><button onClick={() => window.location.hash = 'support'} className="hover:text-white transition-colors text-sm md:text-base text-left">Help Center</button></li>
              <li><button onClick={() => window.location.hash = 'setup-guide'} className="hover:text-white transition-colors text-sm md:text-base text-left">Setup Guide</button></li>
              <li><button onClick={() => window.location.hash = 'device-compatibility'} className="hover:text-white transition-colors text-sm md:text-base text-left">Device Compatibility</button></li>
            </ul>
          </div>
          <div>
            <h4 className="text-enhanced font-semibold mb-3 md:mb-4 text-sm md:text-base">Legal</h4>
            <ul className="space-y-1 md:space-y-2 text-cyan-200">
              <li><button onClick={() => window.location.hash = 'privacy-policy'} className="hover:text-white transition-colors text-sm md:text-base text-left">Privacy Policy</button></li>
              <li><button onClick={() => window.location.hash = 'terms-of-service'} className="hover:text-white transition-colors text-sm md:text-base text-left">Terms of Service</button></li>
              <li><button onClick={() => window.location.hash = 'cookie-policy'} className="hover:text-white transition-colors text-sm md:text-base text-left">Cookie Policy</button></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 mt-6 md:mt-8 pt-6 md:pt-8 text-center">
          <p className="text-cyan-200 text-xs md:text-sm">&copy; 2025 eSIM G. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;