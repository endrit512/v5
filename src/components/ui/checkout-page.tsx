import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Smartphone, 
  ArrowRight, 
  ArrowLeft,
  CreditCard, 
  Lock, 
  Shield,
  Check,
  Globe,
  Wifi,
  Clock,
  Star,
  User,
  Mail,
  Phone,
  MapPin,
  Eye,
  EyeOff,
  Zap,
  Award,
  Crown,
  CheckCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import DynamicNavbar from './dynamic-navbar';
import MobileNav from './mobile-nav';
import Footer from './footer';

interface CheckoutStep {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
}

interface SelectedPlan {
  id: string;
  name: string;
  data: string;
  validity: string;
  region: string;
  price: number;
  originalPrice?: number;
  features: string[];
  popular?: boolean;
}

const CheckoutPage: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);

  // Get selected plan from localStorage or use fallback default
  const [selectedPlan, setSelectedPlan] = useState<SelectedPlan>({
    id: 'global-pro-15gb',
    name: 'Global Pro Elite',
    data: '15GB',
    validity: '30 days',
    region: 'Global',
    price: 45,
    originalPrice: 60,
    features: ['5G+ Ready', 'Instant Activation', 'Global Coverage', 'VIP Support', 'Multi-Device', 'VPN Included'],
    popular: true
  });

  useEffect(() => {
    // Load selected plan from localStorage if available, otherwise keep default
    const storedPlan = localStorage.getItem('selectedPlan');
    if (storedPlan) {
      try {
        const plan = JSON.parse(storedPlan);
        // Ensure the plan has all required properties
        const completePlan = {
          id: plan.id || 'selected-plan',
          name: plan.name || 'Selected Plan',
          data: plan.data || '15GB',
          validity: plan.validity || '30 days',
          region: plan.region || 'Global',
          price: plan.price || 45,
          originalPrice: plan.originalPrice,
          features: plan.features || ['5G+ Ready', 'Instant Activation', 'Global Coverage'],
          popular: plan.popular || false
        };
        setSelectedPlan(completePlan);
      } catch (error) {
        console.error('Error parsing stored plan:', error);
        // Keep the default plan if parsing fails
      }
    }
  }, []);

  const steps: CheckoutStep[] = [
    {
      id: 1,
      title: "Plan Details",
      description: "Review your selected plan",
      icon: <Globe className="w-5 h-5" />
    },
    {
      id: 2,
      title: "Personal Info",
      description: "Enter your details",
      icon: <User className="w-5 h-5" />
    },
    {
      id: 3,
      title: "Payment",
      description: "Secure payment processing",
      icon: <CreditCard className="w-5 h-5" />
    },
    {
      id: 4,
      title: "Complete",
      description: "Order confirmation",
      icon: <CheckCircle className="w-5 h-5" />
    }
  ];


  const handleNextStep = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleProcessPayment = async () => {
    setIsProcessing(true);
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 3000));
    setIsProcessing(false);
    setOrderComplete(true);
    setCurrentStep(4);
  };

  const StepIndicator = () => (
    <div className="flex items-center justify-center space-x-4 mb-8">
      {steps.map((step, index) => (
        <div key={step.id} className="flex items-center">
          <motion.div
            className={`relative flex items-center justify-center w-12 h-12 rounded-full border-2 transition-all duration-300 ${
              currentStep >= step.id
                ? 'bg-gradient-to-r from-emerald-500 to-green-400 border-emerald-400 text-white'
                : 'border-blue-700/50 text-blue-400 bg-slate-900/50'
            }`}
            whileHover={{ scale: 1.1 }}
          >
            {currentStep > step.id ? (
              <Check className="w-6 h-6" />
            ) : (
              step.icon
            )}
            {currentStep === step.id && (
              <motion.div
                className="absolute inset-0 rounded-full border-2 border-emerald-400"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            )}
          </motion.div>
          {index < steps.length - 1 && (
            <div className={`w-16 h-0.5 mx-2 transition-all duration-300 ${
              currentStep > step.id ? 'bg-emerald-400' : 'bg-blue-700/30'
            }`} />
          )}
        </div>
      ))}
    </div>
  );

  const PlanDetailsStep = () => (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      className="space-y-6"
    >
      <div className="bg-gradient-to-br from-slate-900/90 to-blue-900/90 backdrop-blur-sm border border-blue-700/30 rounded-2xl p-8 relative overflow-hidden">
        {selectedPlan.popular && (
          <div className="absolute -top-2 -right-2 z-10">
            <Badge className="bg-gradient-to-r from-emerald-500 to-green-400 text-black font-bold px-3 py-1 rounded-full shadow-lg">
              <Star className="w-3 h-3 mr-1" />
              Most Popular
            </Badge>
          </div>
        )}

        <div className="card-glass rounded-2xl p-8 border-emerald-500/30">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold text-enhanced-strong">{selectedPlan.name}</h3>
            <div className="flex items-center space-x-2">
              <Globe className="w-5 h-5 text-blue-400" />
              <span className="text-blue-300 font-medium">{selectedPlan.region}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 mb-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-cyan-500 rounded-xl flex items-center justify-center">
                <Wifi className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-emerald-400 font-bold text-xl">{selectedPlan.data}</p>
                <p className="text-cyan-200 text-sm">Data</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-sky-500 to-blue-500 rounded-xl flex items-center justify-center">
                <Clock className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-sky-400 font-bold text-xl">{selectedPlan.validity}</p>
                <p className="text-cyan-200 text-sm">Valid for</p>
              </div>
            </div>
          </div>

          <div className="mb-6">
            <h4 className="text-lg font-semibold text-enhanced mb-3">Includes:</h4>
            <div className="grid grid-cols-2 gap-2">
              {selectedPlan.features.map((feature, idx) => (
                <div key={idx} className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span className="text-cyan-200 text-sm">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between p-4 bg-gradient-to-r from-emerald-600/20 to-cyan-600/20 rounded-xl border border-emerald-500/30">
            <div>
              <p className="text-cyan-200 text-sm">Total</p>
              <div className="flex items-center space-x-2">
                <span className="text-3xl font-bold text-enhanced-strong">${selectedPlan.price}</span>
                {selectedPlan.originalPrice && (
                  <span className="text-lg text-gray-400 line-through">${selectedPlan.originalPrice}</span>
                )}
                {selectedPlan.originalPrice && (
                  <Badge className="bg-gradient-to-r from-red-500 to-pink-500 text-white font-bold">
                    Save ${selectedPlan.originalPrice - selectedPlan.price}
                  </Badge>
                )}
              </div>
            </div>
            <div className="text-right">
              <p className="text-emerald-400 font-semibold">Instant Activation</p>
              <p className="text-cyan-200 text-sm">QR via Email</p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );

  const PersonalInfoStep = () => (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      className="space-y-6"
    >
      <div className="bg-gradient-to-br from-slate-900/90 to-blue-900/90 backdrop-blur-sm border border-blue-700/30 rounded-2xl p-8">
        <h3 className="text-2xl font-bold text-enhanced-strong mb-6">Your Details</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-cyan-200 text-sm font-medium mb-2">First Name</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-blue-400" />
              <input
                type="text"
                className="w-full pl-12 pr-4 py-3 bg-slate-800/50 border border-blue-700/30 rounded-xl text-white placeholder-blue-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all"
                placeholder="John"
              />
            </div>
          </div>

          <div>
            <label className="block text-cyan-200 text-sm font-medium mb-2">Last Name</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-blue-400" />
              <input
                type="text"
                className="w-full pl-12 pr-4 py-3 bg-slate-800/50 border border-blue-700/30 rounded-xl text-white placeholder-blue-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all"
                placeholder="Doe"
              />
            </div>
          </div>

          <div className="md:col-span-2">
            <label className="block text-cyan-200 text-sm font-medium mb-2">Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-blue-400" />
              <input
                type="email"
                className="w-full pl-12 pr-4 py-3 bg-slate-800/50 border border-blue-700/30 rounded-xl text-white placeholder-blue-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all"
                placeholder="john.doe@example.com"
              />
            </div>
          </div>

          <div className="md:col-span-2">
            <label className="block text-cyan-200 text-sm font-medium mb-2">Phone</label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-blue-400" />
              <input
                type="tel"
                className="w-full pl-12 pr-4 py-3 bg-slate-800/50 border border-blue-700/30 rounded-xl text-white placeholder-blue-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all"
                placeholder="+1 (555) 123-4567"
              />
            </div>
          </div>
        </div>

        <div className="mt-6 p-4 bg-blue-600/20 rounded-xl border border-blue-500/30">
          <div className="flex items-start space-x-3">
            <Shield className="w-5 h-5 text-blue-400 mt-0.5" />
            <div>
              <p className="text-cyan-200 font-medium">Secure & Private</p>
              <p className="text-blue-300 text-sm">Encrypted data. Never shared.</p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );

  const PaymentStep = () => (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      className="space-y-6"
    >
      <div className="bg-gradient-to-br from-slate-900/90 to-blue-900/90 backdrop-blur-sm border border-blue-700/30 rounded-2xl p-8">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-cyan-500 rounded-xl flex items-center justify-center">
            <Lock className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-enhanced-strong">Secure Payment</h3>
            <p className="text-blue-200">SSL Encrypted</p>
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-cyan-200 text-sm font-medium mb-2">Card</label>
            <div className="relative">
              <CreditCard className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-blue-400" />
              <input
                type="text"
                className="w-full pl-12 pr-4 py-3 bg-slate-800/50 border border-blue-700/30 rounded-xl text-white placeholder-blue-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all"
                placeholder="1234 5678 9012 3456"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-cyan-200 text-sm font-medium mb-2">Expiry</label>
              <input
                type="text"
                className="w-full px-4 py-3 bg-slate-800/50 border border-blue-700/30 rounded-xl text-white placeholder-blue-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all"
                placeholder="MM/YY"
              />
            </div>

            <div>
              <label className="block text-cyan-200 text-sm font-medium mb-2">CVV</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  className="w-full px-4 pr-12 py-3 bg-slate-800/50 border border-blue-700/30 rounded-xl text-white placeholder-blue-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all"
                  placeholder="123"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-blue-400 hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-cyan-200 text-sm font-medium mb-2">Name on Card</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-blue-400" />
              <input
                type="text"
                className="w-full pl-12 pr-4 py-3 bg-slate-800/50 border border-blue-700/30 rounded-xl text-white placeholder-blue-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all"
                placeholder="John Doe"
              />
            </div>
          </div>

          <div>
            <label className="block text-cyan-200 text-sm font-medium mb-2">Address</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-blue-400" />
              <input
                type="text"
                className="w-full pl-12 pr-4 py-3 bg-slate-800/50 border border-blue-700/30 rounded-xl text-white placeholder-blue-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all"
                placeholder="123 Main St, City, Country"
              />
            </div>
          </div>
        </div>

        <div className="mt-6 p-4 bg-emerald-600/20 rounded-xl border border-emerald-500/30">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Shield className="w-6 h-6 text-emerald-400" />
              <div>
                <p className="text-emerald-400 font-semibold">Secure</p>
                <p className="text-cyan-200 text-sm">256-bit SSL</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-enhanced-strong">${selectedPlan.price}</p>
              <p className="text-cyan-200 text-sm">One-time</p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );

  const CompleteStep = () => (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="space-y-6"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center space-y-6"
      >
        <motion.div
          className="w-24 h-24 bg-gradient-to-br from-emerald-500 to-green-400 rounded-full flex items-center justify-center mx-auto"
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        >
          <CheckCircle className="w-12 h-12 text-white" />
        </motion.div>
        <p className="text-lg text-cyan-200">Secure • Fast • Encrypted</p>
      </motion.div>

      <div>
        <h2 className="text-4xl font-bold text-enhanced-strong mb-4">Complete!</h2>
        <p className="text-xl text-cyan-200 mb-6">eSIM ready for activation</p>
      </div>

      <div className="bg-gradient-to-br from-slate-900/90 to-blue-900/90 backdrop-blur-sm border border-emerald-500/30 rounded-2xl p-8">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-enhanced">Order #ESG-2024-001</h3>
          <Badge className="bg-gradient-to-r from-emerald-500 to-green-400 text-black font-bold px-4 py-2">
            <Zap className="w-4 h-4 mr-1" />
            Instant
          </Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-cyan-200">Plan:</span>
              <span className="text-enhanced font-semibold">{selectedPlan.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-cyan-200">Data:</span>
              <span className="text-emerald-400 font-bold">{selectedPlan.data}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-cyan-200">Valid:</span>
              <span className="text-sky-400 font-bold">{selectedPlan.validity}</span>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-cyan-200">Region:</span>
              <span className="text-cyan-400 font-semibold">{selectedPlan.region}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-cyan-200">Paid:</span>
              <span className="text-2xl font-bold text-enhanced-strong">${selectedPlan.price}</span>
            </div>
          </div>
        </div>

        <div className="p-4 bg-gradient-to-r from-emerald-600/20 to-cyan-600/20 rounded-xl border border-emerald-500/30 mb-6">
          <div className="flex items-center space-x-3">
            <Mail className="w-6 h-6 text-emerald-400" />
            <div>
              <p className="text-emerald-400 font-semibold">QR Code Sent</p>
              <p className="text-cyan-200 text-sm">Check email for activation QR</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <Button 
            onClick={() => window.location.hash = ''}
            className="flex-1 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-bold py-3 rounded-xl"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Home
          </Button>
          <Button 
            onClick={() => window.location.hash = 'support'}
            className="flex-1 bg-gradient-to-r from-emerald-500 to-green-400 hover:from-emerald-400 hover:to-green-300 text-black font-bold py-3 rounded-xl"
          >
            Support
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 text-white overflow-hidden relative">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_50%)]" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-3/4 left-1/2 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl animate-pulse delay-500" />
      </div>

      {/* Navbar */}
      <nav className="navbar-glass fixed top-0 left-0 right-0 z-50 px-4 md:px-6 py-3 md:py-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <motion.div 
                className="w-8 h-8 md:w-10 md:h-10 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-lg flex items-center justify-center cursor-pointer"
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
                onClick={() => window.location.hash = ''}
              >
                <img 
                  src="/favicon.svg" 
                  alt="eSIM G Logo" 
                  className="w-6 h-6 md:w-8 md:h-8"
                />
              </motion.div>
              <motion.h1 
                className="brand-text-premium text-xl md:text-2xl font-bold cursor-pointer"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
                onClick={() => window.location.hash = ''}
              >
                eSIM G
              </motion.h1>
            </div>
            {/* Dynamic Navbar for desktop */}
            <div className="hidden md:block">
              <DynamicNavbar currentPage="checkout" />
            </div>

            <MobileNav currentPage="checkout" />
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="relative z-10 pt-32 pb-16 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-8"
          >
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-emerald-500 to-cyan-500 rounded-2xl mb-6">
              <CreditCard className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
              <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent">
                Secure Checkout
              </span>
            </h1>
            <p className="text-xl text-cyan-200 max-w-3xl mx-auto">
              Complete your eSIM purchase with our secure, encrypted checkout process
            </p>
          </motion.div>

          {/* Step Indicator */}
          <StepIndicator />

          {/* Step Content */}
          <AnimatePresence mode="wait">
            {currentStep === 1 && <PlanDetailsStep />}
            {currentStep === 2 && <PersonalInfoStep />}
            {currentStep === 3 && <PaymentStep />}
            {currentStep === 4 && <CompleteStep />}
          </AnimatePresence>

          {/* Navigation Buttons */}
          {!orderComplete && currentStep < 4 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex justify-between mt-8"
            >
              <Button 
                onClick={handlePrevStep}
                disabled={currentStep === 1}
                variant="outline"
                className="border-blue-700/50 text-blue-200 hover:bg-blue-600/30 disabled:opacity-50 disabled:cursor-not-allowed px-8 py-3"
              >
                <ArrowLeft className="w-5 h-5 mr-2" />
                Previous
              </Button>

              <Button
                onClick={currentStep === 3 ? handleProcessPayment : handleNextStep}
                disabled={isProcessing}
                className="animate-neon-glow bg-gradient-to-r from-emerald-500 to-green-400 hover:from-emerald-400 hover:to-green-300 text-black font-bold px-8 py-3 rounded-xl cursor-pointer btn-glow-green"
              >
                {isProcessing ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-5 h-5 border-2 border-black border-t-transparent rounded-full mr-2"
                    />
                    Processing...
                  </>
                ) : currentStep === 3 ? (
                  <>
                    <Lock className="w-5 h-5 mr-2" />
                    Complete Payment
                  </>
                ) : (
                  <>
                    Next Step
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </>
                )}
              </Button>
            </motion.div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default CheckoutPage;