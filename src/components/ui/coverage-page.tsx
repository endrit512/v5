import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Smartphone, 
  ArrowRight, 
  Globe, 
  MapPin, 
  Wifi, 
  Zap,
  Users,
  TrendingUp,
  HelpCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import DynamicNavbar from './dynamic-navbar';
import MobileNav from './mobile-nav';
import Footer from './footer';

const CoveragePage: React.FC = () => {
  const regions = [
    {
      name: "North America",
      countries: ["USA", "Canada"],
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      name: "Europe",
      countries: ["UK", "Germany", "France", "Spain", "Italy", "Netherlands", "Switzerland", "Austria"],
      gradient: "from-emerald-500 to-teal-500"
    },
    {
      name: "Asia Pacific",
      countries: ["Japan", "South Korea", "Australia", "Singapore", "Hong Kong", "Taiwan"],
      gradient: "from-sky-500 to-blue-500"
    },
    {
      name: "Middle East",
      countries: ["United Arab Emirates", "Saudi Arabia", "Qatar", "Kuwait"],
      gradient: "from-orange-500 to-red-500"
    }
  ];

  const features = [
    {
      icon: <Users className="w-8 h-8" />,
      title: "Network Partners",
      description: "We connect you to the best local networks in each country to ensure the highest possible data speeds."
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Data Speeds",
      description: "4G LTE and 5G where available. Actual speed depends on local networks and your device."
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Expansion Plans",
      description: "We continuously expand our coverage to serve you better."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 text-white">
      {/* Navbar */}
      <nav className="navbar-glass fixed top-0 left-0 right-0 z-50 px-4 md:px-6 py-3 md:py-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between w-full">
            <motion.div 
              className="flex items-center space-x-3 cursor-pointer"
              onClick={() => window.location.hash = ''}
              whileHover={{ scale: 1.05 }}
            >
              <img 
                src="/favicon.svg" 
                alt="eSIM G Logo" 
                className="w-8 h-8 md:w-10 md:h-10"
              />
              <span className="brand-text-premium text-xl md:text-2xl font-bold">eSIM G</span>
            </motion.div>

            <div className="hidden md:block flex-1">
              <DynamicNavbar currentPage="coverage" />
            </div>

            <MobileNav currentPage="coverage" />
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="pt-32 pb-16 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-8 md:mb-12"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-2xl mb-4 md:mb-6">
              <Globe className="w-8 h-8 md:w-10 md:h-10 text-white" />
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-6xl font-bold text-white mb-3 md:mb-4">
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-emerald-400 bg-clip-text text-transparent">
                Coverage
              </span>
            </h1>
            <p className="text-lg md:text-xl text-cyan-200 max-w-3xl mx-auto leading-relaxed">
              eSIM G provides worldwide coverage through our global telecom partners.
            </p>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-12 md:mb-16"
          >
            <div className="bg-gradient-to-br from-slate-900/90 to-blue-900/90 backdrop-blur-sm border border-blue-700/30 rounded-2xl p-6 md:p-8 text-center">
              <div className="text-3xl md:text-4xl font-bold text-cyan-400 mb-1 md:mb-2">150+</div>
              <div className="text-cyan-200 text-sm md:text-base">Countries Covered</div>
            </div>
            <div className="bg-gradient-to-br from-slate-900/90 to-blue-900/90 backdrop-blur-sm border border-blue-700/30 rounded-2xl p-6 md:p-8 text-center">
              <div className="text-3xl md:text-4xl font-bold text-emerald-400 mb-1 md:mb-2">500+</div>
              <div className="text-cyan-200 text-sm md:text-base">Network Partners</div>
            </div>
            <div className="bg-gradient-to-br from-slate-900/90 to-blue-900/90 backdrop-blur-sm border border-blue-700/30 rounded-2xl p-6 md:p-8 text-center">
              <div className="text-3xl md:text-4xl font-bold text-blue-400 mb-1 md:mb-2">5G</div>
              <div className="text-cyan-200 text-sm md:text-base">Ready Networks</div>
            </div>
          </motion.div>

          {/* Regional Coverage */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mb-12 md:mb-16"
          >
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-6 md:mb-8 text-center">Countries Covered</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              {regions.map((region, index) => (
                <motion.div
                  key={region.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                  className="bg-gradient-to-br from-slate-900/90 to-blue-900/90 backdrop-blur-sm border border-blue-700/30 rounded-2xl p-6 md:p-8 hover:border-blue-500/50 transition-all duration-300"
                >
                  <div className="flex items-center space-x-3 mb-3 md:mb-4">
                    <div className={`w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br ${region.gradient} rounded-xl flex items-center justify-center`}>
                      <MapPin className="w-5 h-5 md:w-6 md:h-6 text-white" />
                    </div>
                    <h3 className="text-lg md:text-xl font-bold text-white">{region.name}</h3>
                  </div>
                  <div className="flex flex-wrap gap-1 md:gap-2">
                    {region.countries.map((country) => (
                      <Badge key={country} className="bg-blue-600/30 text-blue-200 border-blue-500/30 text-xs md:text-sm px-2 py-1">
                        {country}
                      </Badge>
                    ))}
                    {region.countries.length > 6 && (
                      <Badge className="bg-emerald-600/30 text-emerald-200 border-emerald-500/30 text-xs md:text-sm px-2 py-1">
                        +{region.countries.length - 6} more
                      </Badge>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
            
            {/* Additional Countries Note */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="text-center mt-6 md:mt-8"
            >
              <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 backdrop-blur-sm border border-emerald-500/30 rounded-full px-4 md:px-6 py-2 md:py-3">
                <Globe className="w-4 h-4 md:w-5 md:h-5 text-emerald-400" />
                <span className="text-white font-semibold text-sm md:text-base">And 100+ more countries worldwide</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Features */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mb-12 md:mb-16"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.7 + index * 0.1 }}
                  className="bg-gradient-to-br from-slate-900/90 to-blue-900/90 backdrop-blur-sm border border-blue-700/30 rounded-2xl p-6 md:p-8 text-center hover:border-blue-500/50 transition-all duration-300"
                >
                  <div className="inline-flex items-center justify-center w-12 h-12 md:w-16 md:h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl mb-4 md:mb-6">
                    <div className="scale-75 md:scale-100">{feature.icon}</div>
                  </div>
                  <h3 className="text-lg md:text-xl font-bold text-white mb-2 md:mb-3">{feature.title}</h3>
                  <p className="text-cyan-200 text-sm md:text-base leading-relaxed">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="bg-gradient-to-br from-cyan-600/20 to-blue-600/20 backdrop-blur-sm border border-cyan-500/30 rounded-2xl p-6 md:p-8 text-center"
          >
            <div className="inline-flex items-center justify-center w-12 h-12 md:w-16 md:h-16 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-2xl mb-4 md:mb-6">
              <HelpCircle className="w-6 h-6 md:w-8 md:h-8 text-white" />
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-white mb-2 md:mb-3">Questions?</h2>
            <p className="text-cyan-200 text-sm md:text-base leading-relaxed mb-4 md:mb-6">
              Reach out via our Support page if you have questions about specific country coverage.
            </p>
            <Button
              onClick={() => window.location.hash = 'auth'}
              className="w-full sm:w-auto bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white font-bold px-6 md:px-8 py-3 rounded-xl text-sm md:text-base"
            >
              Get Connected
            </Button>
          </motion.div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default CoveragePage;