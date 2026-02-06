import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Wifi,
  Globe,
  Shield,
  Zap,
  Star,
  ArrowRight,
  Check,
  Smartphone,
  Users,
  Award,
  TrendingUp,
  MapPin,
  Clock,
  Phone,
  Mail,
  MessageCircle
} from 'lucide-react';

import MobileNav from './mobile-nav';
import Footer from './footer';
import DynamicNavbar from './dynamic-navbar';

interface ESIMProviderWebsiteProps {
  onNavigate: (page: string) => void;
  onOpenContactModal: () => void;
}

const ESIMProviderWebsite: React.FC<ESIMProviderWebsiteProps> = ({ onNavigate, onOpenContactModal }) => {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const plans = [
    {
      name: "Global Explorer",
      data: "5GB",
      validity: "30 days",
      price: "$29",
      countries: "150+",
      speed: "5G",
      features: ["Global Coverage", "5G Speed", "Instant Activation", "24/7 Support"]
    },
    {
      name: "Regional Pro",
      data: "10GB",
      validity: "30 days",
      price: "$49",
      countries: "50+",
      speed: "5G+",
      features: ["Regional Focus", "Premium Speed", "Priority Network", "Expert Support"],
      popular: true
    },
    {
      name: "Business Elite",
      data: "25GB",
      validity: "30 days",
      price: "$99",
      countries: "200+",
      speed: "5G+",
      features: ["Unlimited Countries", "Enterprise Grade", "Dedicated Support", "Custom Solutions"]
    }
  ];

  const features = [
    {
      icon: Globe,
      title: "Global Coverage",
      description: "Connect in 200+ countries with our extensive network partnerships"
    },
    {
      icon: Zap,
      title: "Instant Activation",
      description: "Get connected in seconds with our QR code activation system"
    },
    {
      icon: Shield,
      title: "Secure Connection",
      description: "Enterprise-grade security with encrypted data transmission"
    },
    {
      icon: Smartphone,
      title: "Easy Setup",
      description: "Simple installation process compatible with all eSIM devices"
    }
  ];

  const stats = [
    { number: "2M+", label: "Happy Customers" },
    { number: "200+", label: "Countries" },
    { number: "99.9%", label: "Uptime" },
    { number: "24/7", label: "Support" }
  ];

  const CardSpotlight = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
    <motion.div
      className={`card-glow bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-2xl p-8 ${className}`}
      whileHover={{ scale: 1.02, borderColor: "rgba(59, 130, 246, 0.5)" }}
      transition={{ duration: 0.3 }}
    >
      {children}
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_50%)]" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-3/4 left-1/2 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl animate-pulse delay-500" />
      </div>

      {/* Navigation */}
      <nav className="navbar-glass fixed top-0 left-0 right-0 z-50 px-4 md:px-6 py-3 md:py-4 flex items-center justify-between">
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
          <motion.div 
            className="flex items-center space-x-3 cursor-pointer"
            onClick={() => onNavigate('home')}
            whileHover={{ scale: 1.05 }}
          >
            <img 
              src="/favicon.svg" 
              alt="eSIM G Logo" 
              className="w-8 h-8 md:w-10 md:h-10"
            />
            <span className="brand-text-premium text-xl md:text-2xl font-bold">eSIM G</span>
          </motion.div>
          
          {/* Dynamic Navbar for desktop - takes full width */}
          <div className="hidden md:block flex-1">
            <DynamicNavbar currentPage="home" />
          </div>
          
          {/* Mobile Navigation */}
          <MobileNav currentPage="home" />
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 pt-24 md:pt-32 pb-16 md:pb-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-enhanced-strong text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              Connect Globally with
              <span className="brand-text-premium block mt-1 md:mt-2">Premium eSIM</span>
            </h1>
            <p className="text-enhanced text-lg md:text-xl text-cyan-200 max-w-3xl mx-auto mb-8 md:mb-12 leading-relaxed">
              Experience seamless connectivity across 200+ countries with our cutting-edge eSIM technology.
              No more roaming charges, no more SIM card hassles.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <motion.button
                onClick={() => window.location.hash = 'auth'}
                className="w-full sm:w-auto bg-gradient-to-r from-blue-500 to-emerald-500 text-white px-6 md:px-8 py-3 md:py-4 rounded-full font-semibold text-base md:text-lg hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Get Connected Now
              </motion.button>
              <motion.button
                onClick={() => window.location.hash = 'plans'}
                className="w-full sm:w-auto border border-white/20 text-white px-6 md:px-8 py-3 md:py-4 rounded-full font-semibold text-base md:text-lg hover:bg-white/10 transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                View All Plans
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative z-10 py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="text-center"
              >
                <h3 className="text-emerald-100 text-2xl md:text-4xl font-bold mb-1 md:mb-2 drop-shadow-lg">{stat.number}</h3>
                <p className="text-emerald-200 text-sm md:text-base drop-shadow-sm">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative z-10 py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12 md:mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6 brand-text-premium">
              Why Choose eSIM G?
            </h2>
            <p className="text-enhanced text-lg md:text-xl text-cyan-200 max-w-3xl mx-auto">
              Experience the future of mobile connectivity with our advanced eSIM solutions
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
              >
                <CardSpotlight className="text-center h-full">
                  <div className="w-12 h-12 md:w-16 md:h-16 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4 md:mb-6">
                    <feature.icon className="w-6 h-6 md:w-8 md:h-8 text-white" />
                  </div>
                  <h3 className="text-lg md:text-xl font-bold mb-3 md:mb-4 text-emerald-100 drop-shadow-sm">{feature.title}</h3>
                  <p className="text-emerald-200 text-sm md:text-base leading-relaxed">{feature.description}</p>
                </CardSpotlight>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Plans Section */}
      <section className="relative z-10 py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12 md:mb-16"
          >
            <h2 className="text-enhanced-strong text-3xl md:text-5xl font-bold mb-4 md:mb-6">Choose Your Perfect Plan</h2>
            <p className="text-enhanced text-lg md:text-xl text-cyan-200 max-w-3xl mx-auto">
              Flexible data plans designed for every type of traveler and business need
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {plans.map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                onHoverStart={() => setHoveredCard(index)}
                onHoverEnd={() => setHoveredCard(null)}
                className="relative"
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-blue-500 to-emerald-500 text-white px-3 py-1 rounded-full text-xs md:text-sm font-semibold z-10">
                    Most Popular
                  </div>
                )}
                <CardSpotlight className={`text-center h-full ${plan.popular ? 'border-blue-500/50' : ''} p-4 md:p-8`}>
                  <h3 className="text-emerald-100 text-xl md:text-2xl font-bold mb-3 md:mb-4 drop-shadow-lg">{plan.name}</h3>
                  <div className="mb-4 md:mb-6">
                    <span className="text-emerald-100 text-3xl md:text-4xl font-bold drop-shadow-lg">{plan.price}</span>
                    <span className="text-emerald-200/80">/{plan.validity}</span>
                  </div>
                  <div className="space-y-2 md:space-y-3 mb-6 md:mb-8">
                    <div className="flex justify-between">
                      <span className="text-emerald-200">Data:</span>
                      <span className="text-emerald-100 font-semibold">{plan.data}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-emerald-200">Countries:</span>
                      <span className="text-emerald-100 font-semibold">{plan.countries}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-emerald-200">Speed:</span>
                      <span className="text-emerald-100 font-semibold">{plan.speed}</span>
                    </div>
                  </div>
                  <ul className="space-y-1 md:space-y-2 mb-6 md:mb-8">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-emerald-200 text-sm md:text-base">
                        <Check className="w-3 h-3 md:w-4 md:h-4 text-emerald-400 mr-2 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <motion.button
                    onClick={() => {
                      // Store selected plan data in localStorage for checkout
                      const selectedPlan = {
                        id: `home-${plan.name.toLowerCase().replace(/\s+/g, '-')}`,
                        name: plan.name,
                        description: `${plan.data} data plan for ${plan.validity} with global coverage`,
                        data: plan.data,
                        validity: plan.validity,
                        region: plan.countries,
                        price: parseInt(plan.price.replace('$', '')),
                        originalPrice: plan.originalPrice ? parseInt(plan.originalPrice.replace('$', '')) : undefined,
                        features: plan.features,
                        popular: plan.popular || false
                      };
                      localStorage.setItem('selectedPlan', JSON.stringify(selectedPlan));
                      window.location.hash = 'checkout';
                    }}
                    className={`w-full py-3 px-6 rounded-xl font-semibold transition-all duration-300 ${
                      plan.popular
                        ? 'bg-gradient-to-r from-blue-500 to-emerald-500 hover:shadow-lg hover:shadow-blue-500/25'
                        : 'border border-white/20 hover:bg-white/10'
                    } text-white`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Select Plan
                  </motion.button>
                </CardSpotlight>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 md:px-6 text-center">
          <CardSpotlight>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="p-4 md:p-8"
            >
              <h2 className="text-enhanced-strong text-2xl md:text-4xl font-bold mb-4 md:mb-6">
                Ready to Connect Globally?
              </h2>
              <p className="text-enhanced text-lg md:text-xl text-cyan-200 mb-6 md:mb-8">
                Join millions of travelers who trust eSIM G for their connectivity needs. 
                Get started in less than 60 seconds.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <motion.button
                  onClick={() => window.location.hash = 'checkout'}
                  className="w-full sm:w-auto bg-gradient-to-r from-blue-500 to-emerald-500 text-white px-6 md:px-8 py-3 md:py-4 rounded-full font-semibold text-base md:text-lg hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="text-white">Start Your Journey</span>
                </motion.button>
                <motion.button
                  onClick={() => window.location.hash = 'support'}
                  className="w-full sm:w-auto border border-white/20 text-white px-6 md:px-8 py-3 md:py-4 rounded-full font-semibold text-base md:text-lg hover:bg-white/10 transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Contact Support
                </motion.button>
              </div>
            </motion.div>
          </CardSpotlight>
        </div>
      </section>

      {/* Contact Support CTA Section */}
      <section className="relative z-10 py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 md:px-6 text-center">
          <CardSpotlight>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="p-4 md:p-8"
            >
              <h2 className="text-premium-white text-2xl md:text-4xl font-bold mb-4 md:mb-6">
                Need Help or Have Questions?
              </h2>
              <p className="text-enhanced text-lg md:text-xl text-premium-cyan mb-6 md:mb-8">
                Our support team is ready to assist you with any questions about eSIM activation, 
                troubleshooting, or our services.
              </p>
              <motion.button
                onClick={() => window.location.hash = 'support'}
                className="w-full sm:w-auto bg-gradient-to-r from-blue-500 to-emerald-500 text-white px-6 md:px-8 py-3 md:py-4 rounded-full font-semibold text-base md:text-lg hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="flex items-center space-x-2 text-white">
                  <MessageCircle className="w-4 h-4 md:w-5 md:h-5" />
                  <span>Contact Support</span>
                </div>
              </motion.button>
            </motion.div>
          </CardSpotlight>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default ESIMProviderWebsite;