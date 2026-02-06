import React from 'react';
import { motion } from 'framer-motion';
import { 
  Smartphone, 
  ArrowRight, 
  MessageCircle, 
  Phone, 
  Mail, 
  Clock, 
  Users, 
  Shield 
} from 'lucide-react';

import Footer from './footer';
import DynamicNavbar from './dynamic-navbar';
import MobileNav from './mobile-nav';

const SupportPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_50%)]" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      {/* Navigation */}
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
              <DynamicNavbar currentPage="support" />
            </div>

            <MobileNav currentPage="support" />
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="relative z-10 pt-32 pb-12 md:pb-16">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12 md:mb-16"
          >
            <h1 className="text-enhanced-strong text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6">
              24/7 Support Center
            </h1>
            <p className="text-enhanced text-lg md:text-xl text-cyan-200 max-w-3xl mx-auto leading-relaxed">
              Get instant help with your eSIM connection. Our expert support team is here to assist you around the clock.
            </p>
          </motion.div>

          {/* Support Options Grid - Mobile Optimized */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-12 md:mb-16">
            {/* AI Live Chat */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="card-glow bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 md:p-8 text-center hover:border-blue-500/50 transition-all duration-300"
            >
              <div className="w-12 h-12 md:w-16 md:h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 md:mb-6">
                <MessageCircle className="w-6 h-6 md:w-8 md:h-8 text-white" />
              </div>
              <h3 className="text-enhanced text-xl md:text-2xl font-bold mb-3 md:mb-4">AI Live Chat</h3>
              <p className="text-cyan-200 text-sm md:text-base mb-4 md:mb-6 leading-relaxed">
                Get instant answers from our AI assistant. Available 24/7 to help with common questions and troubleshooting.
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => window.dispatchEvent(new CustomEvent('open-chat'))}
                className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold py-3 px-6 rounded-xl hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 text-sm md:text-base"
              >
                Chat with AI
              </motion.button>
            </motion.div>

            {/* Email Support */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="card-glow bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 md:p-8 text-center hover:border-blue-500/50 transition-all duration-300"
            >
              <div className="w-12 h-12 md:w-16 md:h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 md:mb-6">
                <Mail className="w-6 h-6 md:w-8 md:h-8 text-white" />
              </div>
              <h3 className="text-enhanced text-xl md:text-2xl font-bold mb-3 md:mb-4">Email Support</h3>
              <p className="text-cyan-200 text-sm md:text-base mb-4 md:mb-6 leading-relaxed">
                Send us detailed questions using the form below. We respond within 24 hours.
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  const formSection = document.getElementById('contact-form');
                  if (formSection) {
                    formSection.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold py-3 px-6 rounded-xl hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 text-sm md:text-base"
              >
                Go to Form
              </motion.button>
            </motion.div>
          </div>

          {/* Support Stats - Mobile Optimized */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-12 md:mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-center"
            >
              <div className="w-10 h-10 md:w-12 md:h-12 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4">
                <Clock className="w-5 h-5 md:w-6 md:h-6 text-blue-400" />
              </div>
              <h3 className="text-enhanced text-2xl md:text-3xl font-bold mb-1 md:mb-2">24/7</h3>
              <p className="text-cyan-200 text-sm md:text-base">Support Available</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-center"
            >
              <div className="w-10 h-10 md:w-12 md:h-12 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4">
                <Users className="w-5 h-5 md:w-6 md:h-6 text-emerald-400" />
              </div>
              <h3 className="text-enhanced text-2xl md:text-3xl font-bold mb-1 md:mb-2">98%</h3>
              <p className="text-cyan-200 text-sm md:text-base">Customer Satisfaction</p>
            </motion.div>
          </div>

          {/* Contact Form Section - Mobile Optimized */}
          <motion.div
            id="contact-form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mb-12 md:mb-16"
          >
            <div className="text-center mb-8 md:mb-12">
              <h2 className="text-enhanced-strong text-3xl md:text-4xl font-bold mb-4 md:mb-6">Send Us a Message</h2>
              <p className="text-enhanced text-lg md:text-xl text-cyan-200">
                Fill out the form below and we'll get back to you within 24 hours
              </p>
            </div>

            {/* Desktop CTA Button */}
            <div className="max-w-2xl mx-auto bg-gradient-to-br from-slate-900/90 to-blue-900/90 backdrop-blur-sm border border-blue-700/30 rounded-2xl p-6 md:p-8">
              <form className="space-y-4 md:space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                  <div>
                    <label className="block text-cyan-200 text-sm font-medium mb-2">Name</label>
                    <input
                      type="text"
                      name="name"
                      required
                      className="w-full px-4 py-3 bg-slate-800/50 border border-white/20 rounded-xl text-white placeholder-white/50 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all text-sm md:text-base"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label className="block text-cyan-200 text-sm font-medium mb-2">Email</label>
                    <input
                      type="email"
                      name="email"
                      required
                      className="w-full px-4 py-3 bg-slate-800/50 border border-white/20 rounded-xl text-white placeholder-white/50 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all text-sm md:text-base"
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-cyan-200 text-sm font-medium mb-2">Reason</label>
                  <select
                    name="reason"
                    required
                    className="w-full px-4 py-3 bg-slate-800/50 border border-white/20 rounded-xl text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all text-sm md:text-base"
                  >
                    <option value="">Select a reason</option>
                    <option value="eSIM Activation Issue">eSIM Activation Issue</option>
                    <option value="Connection Problems">Connection Problems</option>
                    <option value="Billing Question">Billing Question</option>
                    <option value="Technical Support">Technical Support</option>
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-cyan-200 text-sm font-medium mb-2">Message</label>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    className="w-full px-4 py-3 bg-slate-800/50 border border-white/20 rounded-xl text-white placeholder-white/50 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all resize-none text-sm md:text-base"
                    placeholder="Please describe your issue or question in detail..."
                  ></textarea>
                </div>

                <motion.button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-500 to-emerald-500 text-white px-6 md:px-8 py-3 md:py-4 rounded-xl font-semibold text-base md:text-lg hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="flex items-center justify-center space-x-2">
                    <Mail className="w-4 h-4 md:w-5 md:h-5" />
                    <span>Send Message to Support</span>
                  </div>
                </motion.button>
              </form>
            </div>
          </motion.div>

          {/* FAQ Section - Mobile Optimized */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="card-glow bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 md:p-8"
          >
            <h2 className="text-enhanced-strong text-2xl md:text-3xl font-bold mb-6 md:mb-8 text-center">Frequently Asked Questions</h2>
            <div className="space-y-4 md:space-y-6">
              <div className="border-b border-white/10 pb-4 md:pb-6">
                <h3 className="text-enhanced text-lg md:text-xl font-semibold mb-2 md:mb-3">How do I activate my eSIM?</h3>
                <p className="text-cyan-200 text-sm md:text-base leading-relaxed">
                  After purchase, you'll receive a QR code via email. Simply scan it with your device's camera in Settings &gt; Cellular &gt; Add Cellular Plan.
                </p>
              </div>
              <div className="border-b border-white/10 py-4 md:py-6">
                <h3 className="text-enhanced text-lg md:text-xl font-semibold mb-2 md:mb-3">Which devices are compatible?</h3>
                <p className="text-cyan-200 text-sm md:text-base leading-relaxed">
                  Most modern smartphones support eSIM including iPhone XS and newer, Google Pixel 3 and newer, Samsung Galaxy S20 and newer.
                </p>
              </div>
              <div className="py-4 md:py-6">
                <h3 className="text-enhanced text-lg md:text-xl font-semibold mb-2 md:mb-3">What if I need help during setup?</h3>
                <p className="text-cyan-200 text-sm md:text-base leading-relaxed">
                  Our 24/7 support team is always available to help. Use the AI chat or contact form above for immediate assistance.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default SupportPage;