import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Smartphone, 
  ArrowRight, 
  Shield, 
  Eye, 
  Users, 
  Cookie,
  Lock,
  UserCheck,
  RefreshCw,
  Mail
} from 'lucide-react';
import { Button } from '@/components/ui/button';

import DynamicNavbar from './dynamic-navbar';
import Footer from './footer';

const PrivacyPolicyPage: React.FC = () => {
  const sections = [
    {
      icon: <Eye className="w-6 h-6" />,
      title: "What We Collect",
      content: "We collect your name, email, payment details, and device information necessary to deliver eSIM services."
    },
    {
      icon: <Smartphone className="w-6 h-6" />,
      title: "How We Use Your Data",
      content: "We use your data to provide and improve our services, process payments, and communicate with you about your orders."
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Third Parties",
      content: "We may share your data with payment processors and telecom partners to deliver our services."
    },
    {
      icon: <Cookie className="w-6 h-6" />,
      title: "Cookies",
      content: "Our website uses cookies to improve your experience and analyze site traffic."
    },
    {
      icon: <Lock className="w-6 h-6" />,
      title: "Data Security",
      content: "We use secure methods to store and transmit your data."
    },
    {
      icon: <UserCheck className="w-6 h-6" />,
      title: "Your Rights",
      content: "You can request to access, modify, or delete your data at any time by contacting info@esim-g.com."
    },
    {
      icon: <RefreshCw className="w-6 h-6" />,
      title: "Changes",
      content: "We may update this policy from time to time. Changes will be posted on this page."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 text-white">
      {/* Navbar */}
      <header className="fixed top-0 left-0 right-0 z-30 p-3">
        <div className="max-w-7xl mx-auto">
          <nav className="navbar-glass rounded-xl px-4 py-2.5 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <motion.div 
                className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 via-cyan-400 to-emerald-400 flex items-center justify-center shadow-lg"
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                <img 
                  src="/favicon.svg" 
                  alt="eSIM G Logo" 
                  className="w-5 h-5"
                />
              </motion.div>
              <motion.h1 
                className="text-xl md:text-2xl font-bold brand-text-premium cursor-pointer"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
                onClick={() => window.location.hash = ''}
              >
                eSIM G
              </motion.h1>
            </div>

            {/* Dynamic Navbar for desktop */}
            <div className="hidden md:block">
              <DynamicNavbar currentPage="privacy" />
            </div>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <div className="pt-32 pb-16 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-emerald-500 to-cyan-500 rounded-2xl mb-6">
              <Shield className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
              <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent">
                Privacy Policy
              </span>
            </h1>
            <p className="text-xl text-blue-200 max-w-3xl mx-auto">
              Your privacy is important to us at eSIM G. This policy explains how we collect and use your personal data.
            </p>
          </motion.div>

          {/* Content Sections */}
          <div className="space-y-8">
            {sections.map((section, index) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-gradient-to-br from-slate-900/90 to-blue-900/90 backdrop-blur-sm border border-blue-700/30 rounded-2xl p-8 hover:border-blue-500/50 transition-all duration-300"
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-emerald-500 to-cyan-500 rounded-xl flex items-center justify-center">
                    {section.icon}
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white mb-3">{section.title}</h2>
                    <p className="text-cyan-100 leading-relaxed">{section.content}</p>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Contact Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="bg-gradient-to-br from-emerald-600/20 to-cyan-600/20 backdrop-blur-sm border border-emerald-500/30 rounded-2xl p-8 text-center"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-emerald-500 to-cyan-500 rounded-2xl mb-6">
                <Mail className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-3">Contact</h2>
              <p className="text-cyan-100 leading-relaxed mb-6">
                For privacy questions, email us at:
              </p>
              <a 
                href="mailto:info@esim-g.com"
               className="inline-flex items-center space-x-2 bg-gradient-to-r from-emerald-500 to-cyan-500 text-black font-bold px-6 py-3 rounded-xl hover:from-emerald-400 hover:to-cyan-400 transition-all duration-300"
              >
                <Mail className="w-5 h-5" />
               <span>info@esim-g.com</span>
              </a>
            </motion.div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default PrivacyPolicyPage;