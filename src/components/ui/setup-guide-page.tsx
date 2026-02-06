import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Smartphone, 
  ArrowRight, 
  QrCode, 
  Settings, 
  Wifi,
  CheckCircle,
  AlertCircle,
  Download,
  Camera,
  Globe,
  Zap,
  Shield,
  Play,
  Pause,
  RotateCcw,
  ChevronDown,
  ChevronUp,
  HelpCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import DynamicNavbar from './dynamic-navbar';
import MobileNav from './mobile-nav';
import Footer from './footer';

const SetupGuidePage: React.FC = () => {
  const [activeStep, setActiveStep] = useState(1);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const steps = [
    {
      id: 1,
      title: "Purchase Your eSIM",
      icon: <Globe className="w-8 h-8" />,
      description: "Choose your perfect plan and complete the secure checkout process.",
      details: [
        "Browse our premium eSIM plans",
        "Select your destination and data amount",
        "Complete secure payment",
        "Receive confirmation email instantly"
      ]
    },
    {
      id: 2,
      title: "Receive QR Code",
      icon: <QrCode className="w-8 h-8" />,
      description: "Get your unique eSIM activation QR code via email within minutes.",
      details: [
        "Check your email for the QR code",
        "Save the QR code image to your device",
        "Keep your activation details handy",
        "Note: Each QR code can only be used once"
      ]
    },
    {
      id: 3,
      title: "Scan & Install",
      icon: <Camera className="w-8 h-8" />,
      description: "Use your device's camera to scan the QR code and install your eSIM.",
      details: [
        "Go to Settings > Cellular/Mobile Data",
        "Tap 'Add Cellular Plan' or 'Add eSIM'",
        "Scan the QR code with your camera",
        "Follow the on-screen prompts"
      ]
    },
    {
      id: 4,
      title: "Activate & Connect",
      icon: <Zap className="w-8 h-8" />,
      description: "Label your eSIM and start enjoying global connectivity.",
      details: [
        "Give your eSIM a recognizable name",
        "Set it as your primary or secondary line",
        "Enable data roaming if needed",
        "You're connected and ready to go!"
      ]
    }
  ];

  const deviceGuides = [
    {
      brand: "iPhone",
      models: "iPhone XS and newer",
      icon: "📱",
      steps: [
        "Settings > Cellular > Add Cellular Plan",
        "Scan QR code or enter details manually",
        "Follow setup prompts",
        "Label your new plan"
      ]
    },
    {
      brand: "Samsung",
      models: "Galaxy S20 and newer",
      icon: "📱",
      steps: [
        "Settings > Connections > SIM card manager",
        "Add mobile plan > Scan QR code",
        "Complete activation process",
        "Enable your new eSIM"
      ]
    },
    {
      brand: "Google Pixel",
      models: "Pixel 3 and newer",
      icon: "📱",
      steps: [
        "Settings > Network & internet > Mobile network",
        "Add carrier > Scan QR code",
        "Follow activation steps",
        "Set up your eSIM preferences"
      ]
    }
  ];

  const faqs = [
    {
      question: "What devices support eSIM?",
      answer: "Most modern smartphones support eSIM, including iPhone XS and newer, Google Pixel 3 and newer, Samsung Galaxy S20 and newer, and many other flagship devices. Check your device settings for 'Add Cellular Plan' or 'Add eSIM' options."
    },
    {
      question: "Can I use multiple eSIMs on one device?",
      answer: "Yes! Most eSIM-compatible devices support multiple eSIM profiles. You can store several eSIMs and switch between them as needed. However, typically only one or two can be active simultaneously."
    },
    {
      question: "What if the QR code doesn't scan?",
      answer: "If scanning fails, you can manually enter the eSIM details. Look for 'Enter Details Manually' option in your device settings and input the SM-DP+ address and activation code provided in your email."
    },
    {
      question: "How long does activation take?",
      answer: "eSIM activation is typically instant once you scan the QR code. In rare cases, it may take up to 15 minutes. Make sure you have a stable internet connection during the activation process."
    },
    {
      question: "Can I delete and reinstall my eSIM?",
      answer: "Once an eSIM is deleted from your device, it cannot be reinstalled using the same QR code. Each QR code is single-use only. Contact support if you need a replacement eSIM."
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
              <DynamicNavbar currentPage="setup" />
            </div>

            <MobileNav currentPage="setup" />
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
              <Settings className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                Setup Guide
              </span>
            </h1>
            <p className="text-xl text-cyan-200 max-w-4xl mx-auto leading-relaxed">
              Complete step-by-step instructions to activate your eSIM G connection in minutes.
            </p>
            <p className="text-xl text-cyan-200 max-w-4xl mx-auto leading-relaxed mt-4">
              From purchase to activation, we'll guide you through every step of the process to get you connected quickly and securely.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Step-by-Step Guide */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">4 Simple Steps</h2>
            <p className="text-xl text-cyan-200 max-w-3xl mx-auto">
              Get connected in minutes with our streamlined activation process
            </p>
          </motion.div>

          <div className="space-y-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} flex-col md:space-x-8`}
              >
                <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'} text-center md:mb-0 mb-6`}>
                  <div className="bg-gradient-to-br from-slate-900/90 to-blue-900/90 backdrop-blur-sm border border-blue-700/30 rounded-2xl p-8 hover:border-blue-500/50 transition-all duration-300">
                    <Badge className="bg-gradient-to-r from-emerald-500 to-cyan-500 text-black font-bold mb-4">
                      Step {step.id}
                    </Badge>
                    <h3 className="text-2xl font-bold text-white mb-4">{step.title}</h3>
                    <p className="text-cyan-200 mb-6">{step.description}</p>
                    <ul className="space-y-2">
                      {step.details.map((detail, idx) => (
                        <li key={idx} className="flex items-center space-x-2 text-blue-200">
                          <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                          <span className="text-sm">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                
                {/* Step Icon */}
                <div className="relative z-10 w-20 h-20 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-2xl flex items-center justify-center border-4 border-slate-900 mb-6 md:mb-0">
                  {step.icon}
                </div>
                
                <div className="flex-1 hidden md:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Device-Specific Guides */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Device-Specific Instructions</h2>
            <p className="text-xl text-cyan-200 max-w-3xl mx-auto">
              Detailed setup steps for popular smartphone brands
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {deviceGuides.map((device, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-gradient-to-br from-slate-900/90 to-blue-900/90 backdrop-blur-sm border border-blue-700/30 rounded-2xl p-8 hover:border-blue-500/50 transition-all duration-300"
              >
                <div className="text-center mb-6">
                  <div className="text-4xl mb-3">{device.icon}</div>
                  <h3 className="text-xl font-bold text-white mb-2">{device.brand}</h3>
                  <p className="text-cyan-200 text-sm">{device.models}</p>
                </div>
                
                <ol className="space-y-3">
                  {device.steps.map((step, idx) => (
                    <li key={idx} className="flex items-start space-x-3">
                      <span className="flex-shrink-0 w-6 h-6 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        {idx + 1}
                      </span>
                      <span className="text-cyan-200 text-sm">{step}</span>
                    </li>
                  ))}
                </ol>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Troubleshooting Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-gradient-to-br from-slate-900/90 to-blue-900/90 backdrop-blur-sm border border-blue-700/30 rounded-2xl p-8 md:p-12"
          >
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl mb-6">
                <AlertCircle className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Troubleshooting Tips</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              <div className="bg-blue-600/20 rounded-xl p-6 border border-blue-500/30">
                <Wifi className="w-8 h-8 text-blue-400 mb-3" />
                <h3 className="text-lg font-bold text-white mb-2">Connection Issues</h3>
                <p className="text-cyan-200 text-sm">Ensure you have a stable internet connection during activation. Try restarting your device if the eSIM doesn't appear.</p>
              </div>
              <div className="bg-emerald-600/20 rounded-xl p-6 border border-emerald-500/30">
                <QrCode className="w-8 h-8 text-emerald-400 mb-3" />
                <h3 className="text-lg font-bold text-white mb-2">QR Code Problems</h3>
                <p className="text-cyan-200 text-sm">If scanning fails, use manual entry. Clean your camera lens and ensure good lighting when scanning.</p>
              </div>
              <div className="bg-blue-600/20 rounded-xl p-6 border border-blue-500/30">
                <Settings className="w-8 h-8 text-blue-400 mb-3" />
                <h3 className="text-lg font-bold text-white mb-2">Device Settings</h3>
                <p className="text-cyan-200 text-sm">Make sure your device supports eSIM and that you're running the latest iOS/Android version.</p>
              </div>
              <div className="bg-yellow-600/20 rounded-xl p-6 border border-yellow-500/30">
                <Shield className="w-8 h-8 text-yellow-400 mb-3" />
                <h3 className="text-lg font-bold text-white mb-2">Carrier Lock</h3>
                <p className="text-cyan-200 text-sm">Ensure your device is unlocked and not restricted to a specific carrier network.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Frequently Asked Questions</h2>
            <p className="text-xl text-cyan-200">
              Quick answers to common setup questions
            </p>
          </motion.div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-gradient-to-br from-slate-900/90 to-blue-900/90 backdrop-blur-sm border border-blue-700/30 rounded-2xl overflow-hidden"
              >
                <button
                  onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                  className="w-full p-6 text-left flex items-center justify-between hover:bg-blue-600/10 transition-all duration-300"
                >
                  <h3 className="text-lg font-semibold text-white pr-4">{faq.question}</h3>
                  {expandedFaq === index ? (
                    <ChevronUp className="w-5 h-5 text-blue-400 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-blue-400 flex-shrink-0" />
                  )}
                </button>
                <AnimatePresence>
                  {expandedFaq === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="border-t border-blue-700/30"
                    >
                      <div className="p-6 pt-4">
                        <p className="text-cyan-200 leading-relaxed">{faq.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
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
              <HelpCircle className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Need Additional Help?
            </h2>
            <p className="text-xl text-cyan-200 mb-8 max-w-2xl mx-auto">
              Our support team is ready to assist you with any setup questions or technical issues.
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

export default SetupGuidePage;