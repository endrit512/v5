import React from 'react';
import { motion } from 'framer-motion';
import { 
  Smartphone, 
  ArrowRight, 
  Cookie, 
  Shield, 
  Eye, 
  Settings,
  BarChart3,
  Target,
  Globe,
  Lock,
  CheckCircle,
  AlertTriangle,
  Mail
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import DynamicNavbar from './dynamic-navbar';
import MobileNav from './mobile-nav';
import Footer from './footer';

const CookiePolicyPage: React.FC = () => {
  const cookieTypes = [
    {
      icon: <CheckCircle className="w-6 h-6" />,
      title: "Essential Cookies",
      description: "Required for basic website functionality, security, and user authentication. These cannot be disabled.",
      examples: ["Login sessions", "Security tokens", "Language preferences", "Shopping cart contents"]
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: "Analytics Cookies",
      description: "Help us understand how visitors interact with our website to improve user experience.",
      examples: ["Page views", "User behavior", "Performance metrics", "Error tracking"]
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: "Marketing Cookies",
      description: "Used to deliver relevant advertisements and track marketing campaign effectiveness.",
      examples: ["Ad personalization", "Campaign tracking", "Social media integration", "Retargeting"]
    },
    {
      icon: <Settings className="w-6 h-6" />,
      title: "Functional Cookies",
      description: "Enable enhanced functionality and personalization features on our website.",
      examples: ["User preferences", "Chat widgets", "Video players", "Social sharing"]
    }
  ];

  const thirdPartyServices = [
    {
      name: "Google Analytics",
      purpose: "Website analytics and performance tracking",
      dataCollected: "Page views, user behavior, device information",
      retention: "26 months"
    },
    {
      name: "Stripe",
      purpose: "Payment processing and fraud prevention",
      dataCollected: "Payment information, transaction data",
      retention: "7 years (compliance)"
    },
    {
      name: "Intercom",
      purpose: "Customer support and live chat",
      dataCollected: "Chat messages, user interactions",
      retention: "2 years"
    },
    {
      name: "Facebook Pixel",
      purpose: "Marketing and advertising optimization",
      dataCollected: "Website interactions, conversion tracking",
      retention: "180 days"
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
              <DynamicNavbar currentPage="cookies" />
            </div>

            <MobileNav currentPage="cookies" />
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
              <Cookie className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                Cookie Policy
              </span>
            </h1>
            <p className="text-xl text-cyan-200 max-w-4xl mx-auto leading-relaxed">
              Learn how eSIM G uses cookies and similar technologies to enhance your browsing experience and provide personalized services.
            </p>
            <p className="text-xl text-cyan-200 max-w-4xl mx-auto leading-relaxed mt-4">
              We believe in transparency about how we collect and use data to improve our services and your experience.
            </p>
          </motion.div>
        </div>
      </section>

      {/* What Are Cookies Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-gradient-to-br from-slate-900/90 to-blue-900/90 backdrop-blur-sm border border-blue-700/30 rounded-2xl p-8 md:p-12 mb-16"
          >
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl mb-6">
                <Eye className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">What Are Cookies?</h2>
            </div>
            <div className="max-w-4xl mx-auto text-center">
              <p className="text-xl text-cyan-200 leading-relaxed mb-6">
                Cookies are small text files that are stored on your device when you visit our website. They help us provide you with a better, faster, and more secure experience.
              </p>
              <p className="text-lg text-blue-200 leading-relaxed">
                Cookies contain information about your preferences and activities on our site, allowing us to remember your settings and provide personalized content and features.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Cookie Types Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Types of Cookies We Use</h2>
            <p className="text-xl text-cyan-200 max-w-3xl mx-auto">
              Different types of cookies serve different purposes on our website
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {cookieTypes.map((type, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-gradient-to-br from-slate-900/90 to-blue-900/90 backdrop-blur-sm border border-blue-700/30 rounded-2xl p-8 hover:border-blue-500/50 transition-all duration-300"
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-xl flex items-center justify-center">
                    {type.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white mb-3">{type.title}</h3>
                    <p className="text-cyan-200 leading-relaxed mb-4">{type.description}</p>
                    <div>
                      <h4 className="text-sm font-semibold text-blue-300 mb-2">Examples:</h4>
                      <ul className="space-y-1">
                        {type.examples.map((example, idx) => (
                          <li key={idx} className="text-sm text-cyan-300 flex items-center space-x-2">
                            <div className="w-1 h-1 bg-emerald-400 rounded-full flex-shrink-0" />
                            <span>{example}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Third Party Services Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Third-Party Services</h2>
            <p className="text-xl text-cyan-200 max-w-3xl mx-auto">
              We work with trusted partners to provide enhanced functionality
            </p>
          </motion.div>

          <div className="bg-gradient-to-br from-slate-900/90 to-blue-900/90 backdrop-blur-sm border border-blue-700/30 rounded-2xl overflow-hidden">
            <div className="p-6 border-b border-blue-700/30">
              <h3 className="text-xl font-bold text-white">Third-Party Cookie Usage</h3>
            </div>
            
            <div className="divide-y divide-blue-700/20">
              {thirdPartyServices.map((service, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="p-6 hover:bg-blue-600/10 transition-all duration-200"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between space-y-4 md:space-y-0">
                    <div className="flex-1">
                      <h4 className="text-lg font-semibold text-white mb-2">{service.name}</h4>
                      <p className="text-cyan-200 text-sm mb-2">{service.purpose}</p>
                      <p className="text-blue-300 text-xs">Data: {service.dataCollected}</p>
                    </div>
                    <div className="text-right">
                      <div className="bg-blue-600/20 rounded-lg px-3 py-1 border border-blue-500/30">
                        <span className="text-blue-300 text-sm font-medium">Retention: {service.retention}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Cookie Management Section */}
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
                <Settings className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Managing Your Cookie Preferences</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <div className="bg-blue-600/20 rounded-xl p-6 border border-blue-500/30">
                <Globe className="w-8 h-8 text-blue-400 mb-3" />
                <h3 className="text-lg font-bold text-white mb-2">Browser Settings</h3>
                <p className="text-cyan-200 text-sm">You can control cookies through your browser settings. Most browsers allow you to block or delete cookies.</p>
              </div>
              
              <div className="bg-emerald-600/20 rounded-xl p-6 border border-emerald-500/30">
                <Shield className="w-8 h-8 text-emerald-400 mb-3" />
                <h3 className="text-lg font-bold text-white mb-2">Cookie Banner</h3>
                <p className="text-cyan-200 text-sm">Use our cookie consent banner to customize which types of cookies you want to accept or reject.</p>
              </div>
              
              <div className="bg-blue-600/20 rounded-xl p-6 border border-blue-500/30">
                <Lock className="w-8 h-8 text-blue-400 mb-3" />
                <h3 className="text-lg font-bold text-white mb-2">Opt-Out Links</h3>
                <p className="text-cyan-200 text-sm">Many third-party services provide direct opt-out mechanisms for their tracking cookies.</p>
              </div>
              
              <div className="bg-yellow-600/20 rounded-xl p-6 border border-yellow-500/30">
                <AlertTriangle className="w-8 h-8 text-yellow-400 mb-3" />
                <h3 className="text-lg font-bold text-white mb-2">Impact Notice</h3>
                <p className="text-cyan-200 text-sm">Disabling certain cookies may affect website functionality and your user experience.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Updates Section */}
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
                <CheckCircle className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Policy Updates</h2>
            </div>
            <div className="max-w-4xl mx-auto text-center">
              <p className="text-xl text-cyan-200 leading-relaxed mb-6">
                We may update this Cookie Policy from time to time to reflect changes in our practices or for other operational, legal, or regulatory reasons.
              </p>
              <p className="text-lg text-blue-200 leading-relaxed">
                When we make changes, we will update the "Last Updated" date at the top of this policy and notify you through our website or other appropriate means.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-gradient-to-br from-emerald-600/20 to-cyan-600/20 backdrop-blur-sm border border-emerald-500/30 rounded-2xl p-8 text-center"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-emerald-500 to-cyan-500 rounded-2xl mb-6">
              <Mail className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Questions About Cookies?
            </h2>
            <p className="text-xl text-cyan-200 mb-8 max-w-2xl mx-auto">
              If you have any questions about our use of cookies or this Cookie Policy, please contact us.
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
                <span className="text-emerald-400">Login</span>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CookiePolicyPage;