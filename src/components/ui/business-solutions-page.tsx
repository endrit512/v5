import React from 'react';
import { motion } from 'framer-motion';
import { 
  Smartphone, 
  ArrowRight, 
  Building, 
  Users, 
  Shield, 
  Globe,
  Zap,
  Target,
  TrendingUp,
  Award,
  CheckCircle,
  Briefcase,
  Mail,
  Phone,
  Settings,
  BarChart3,
  Headphones,
  Clock
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import DynamicNavbar from './dynamic-navbar';
import MobileNav from './mobile-nav';
import Footer from './footer';

const BusinessSolutionsPage: React.FC = () => {
  const stats = [
    { number: "500+", label: "Enterprise Clients", icon: <Building className="w-6 h-6" /> },
    { number: "200+", label: "Countries Covered", icon: <Globe className="w-6 h-6" /> },
    { number: "99.9%", label: "Enterprise SLA", icon: <CheckCircle className="w-6 h-6" /> },
    { number: "24/7", label: "Dedicated Support", icon: <Headphones className="w-6 h-6" /> }
  ];

  const solutions = [
    {
      icon: <Users className="w-8 h-8" />,
      title: "Corporate Travel",
      description: "Streamline business travel with centralized eSIM management, expense tracking, and global coverage for your entire team."
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Remote Workforce",
      description: "Enable your distributed teams with reliable connectivity solutions, perfect for digital nomads and remote employees."
    },
    {
      icon: <Briefcase className="w-8 h-8" />,
      title: "Enterprise IoT",
      description: "Power your IoT deployments with scalable eSIM solutions for connected devices, sensors, and industrial applications."
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Usage Analytics",
      description: "Comprehensive reporting and analytics to track usage, optimize costs, and manage your organization's connectivity needs."
    }
  ];

  const features = [
    "Centralized billing and management",
    "Volume discounts and custom pricing",
    "Dedicated account management",
    "Priority technical support",
    "Custom API integrations",
    "Advanced security features",
    "Compliance and audit support",
    "Flexible contract terms"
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
              <DynamicNavbar currentPage="business" />
            </div>

            <MobileNav currentPage="business" />
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-16 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-2xl mb-6">
              <Building className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                Business Solutions
              </span>
            </h1>
            <p className="text-xl text-cyan-200 max-w-4xl mx-auto leading-relaxed">
              Enterprise-grade eSIM connectivity solutions designed for modern businesses, remote teams, and global operations.
            </p>
            <p className="text-xl text-cyan-200 max-w-4xl mx-auto leading-relaxed mt-4">
              eSIM G Business delivers scalable, secure, and cost-effective connectivity solutions that grow with your organization's needs.
            </p>
          </motion.div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-gradient-to-br from-slate-900/90 to-blue-900/90 backdrop-blur-sm border border-blue-700/30 rounded-2xl p-6 text-center hover:border-blue-500/50 transition-all duration-300"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-emerald-500 to-cyan-500 rounded-xl mb-4">
                  {stat.icon}
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">{stat.number}</h3>
                <p className="text-cyan-200">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Enterprise Solutions</h2>
            <p className="text-xl text-cyan-200 max-w-3xl mx-auto">
              Tailored connectivity solutions for every business need
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {solutions.map((solution, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-gradient-to-br from-slate-900/90 to-blue-900/90 backdrop-blur-sm border border-blue-700/30 rounded-2xl p-8 hover:border-blue-500/50 transition-all duration-300"
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-2xl flex items-center justify-center">
                    {solution.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-3">{solution.title}</h3>
                    <p className="text-cyan-200 leading-relaxed">
                      {solution.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-gradient-to-br from-slate-900/90 to-blue-900/90 backdrop-blur-sm border border-blue-700/30 rounded-2xl p-8 md:p-12"
          >
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-sky-500 to-blue-500 rounded-2xl mb-6">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Enterprise Features</h2>
              <p className="text-xl text-cyan-200 max-w-3xl mx-auto">
                Advanced capabilities designed for business-critical operations
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="flex items-center space-x-3"
                >
                  <CheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                  <span className="text-cyan-200">{feature}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-gradient-to-br from-slate-900/90 to-blue-900/90 backdrop-blur-sm border border-blue-700/30 rounded-2xl p-8 md:p-12"
          >
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl mb-6">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Custom Enterprise Pricing</h2>
            </div>
            <div className="max-w-4xl mx-auto text-center">
              <p className="text-xl text-cyan-200 leading-relaxed mb-6">
                Every business is unique. That's why eSIM G Business offers flexible, custom pricing based on your specific requirements, usage patterns, and scale.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-blue-600/20 rounded-xl p-6 border border-blue-500/30">
                  <TrendingUp className="w-8 h-8 text-blue-400 mx-auto mb-3" />
                  <h3 className="text-lg font-bold text-white mb-2">Volume Discounts</h3>
                  <p className="text-cyan-200 text-sm">Significant savings for high-volume usage</p>
                </div>
                <div className="bg-emerald-600/20 rounded-xl p-6 border border-emerald-500/30">
                  <Settings className="w-8 h-8 text-emerald-400 mx-auto mb-3" />
                  <h3 className="text-lg font-bold text-white mb-2">Flexible Terms</h3>
                  <p className="text-cyan-200 text-sm">Contract terms that work for your business</p>
                </div>
                <div className="bg-blue-600/20 rounded-xl p-6 border border-blue-500/30">
                  <Clock className="w-8 h-8 text-blue-400 mx-auto mb-3" />
                  <h3 className="text-lg font-bold text-white mb-2">Predictable Billing</h3>
                  <p className="text-cyan-200 text-sm">Transparent, predictable monthly costs</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-gradient-to-br from-emerald-600/20 to-cyan-600/20 backdrop-blur-sm border border-emerald-500/30 rounded-2xl p-8 text-center"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-emerald-500 to-cyan-500 rounded-2xl mb-6">
              <Briefcase className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Scale Your Business?
            </h2>
            <p className="text-xl text-cyan-200 mb-8 max-w-2xl mx-auto">
              Let's discuss how eSIM G Business can transform your organization's connectivity strategy.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={() => window.location.hash = 'auth'}
                className="bg-gradient-to-r from-emerald-500 to-green-400 hover:from-emerald-400 hover:to-green-300 text-black font-bold px-8 py-4 rounded-xl text-lg"
              >
                <span className="text-white">Get Connected</span>
              </Button>
              <Button
                onClick={() => window.location.hash = 'auth'}
                className="border border-emerald-500/50 text-emerald-400 hover:bg-emerald-500/10 px-8 py-4 rounded-xl text-lg"
              >
                Login
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BusinessSolutionsPage;