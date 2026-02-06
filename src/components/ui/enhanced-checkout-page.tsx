import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft,
  ArrowRight,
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
  CheckCircle,
  AlertCircle,
  Loader2,
  ShoppingCart,
  Receipt
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import DynamicNavbar from './dynamic-navbar';
import MobileNav from './mobile-nav';
import Footer from './footer';
import { checkoutService, Plan } from '@/lib/checkout';

interface CheckoutStep {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
}

// Move step components outside to prevent recreation on every render
const PlanDetailsStepComponent: React.FC<{ selectedPlan: Plan | null }> = ({ selectedPlan }) => {
  if (!selectedPlan) {
    return (
      <div className="text-center py-12">
        <AlertCircle className="w-16 h-16 text-yellow-400 mx-auto mb-4" />
        <h3 className="text-xl font-bold text-white mb-2">No Plan Selected</h3>
        <p className="text-cyan-200 mb-6">Please select a plan to continue with checkout.</p>
        <Button
          onClick={() => window.location.hash = 'plans'}
          className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-6 py-3 rounded-xl"
        >
          Browse Plans
        </Button>
      </div>
    );
  }

  return (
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

        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-bold text-white">{selectedPlan.name}</h3>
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
          <h4 className="text-lg font-semibold text-white mb-3">Includes:</h4>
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
              <span className="text-3xl font-bold text-white">${selectedPlan.price}</span>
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
    </motion.div>
  );
};

const CustomerInfoStepComponent: React.FC<{
  customerInfo: any;
  onCustomerInfoChange: (field: string, value: string) => void;
}> = ({ customerInfo, onCustomerInfoChange }) => (
  <motion.div
    initial={{ opacity: 0, x: 50 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -50 }}
    className="space-y-6"
  >
    <div className="bg-gradient-to-br from-slate-900/90 to-blue-900/90 backdrop-blur-sm border border-blue-700/30 rounded-2xl p-8">
      <h3 className="text-2xl font-bold text-white mb-6">Customer Information</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-cyan-200 text-sm font-medium mb-2">
            Full Name <span className="text-red-400">*</span>
          </label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-blue-400" />
            <input
              type="text"
              value={customerInfo.name}
              onChange={(e) => onCustomerInfoChange('name', e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-slate-800/50 border border-blue-700/30 rounded-xl text-white placeholder-blue-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all"
              placeholder="John Smith"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-cyan-200 text-sm font-medium mb-2">
            Email Address <span className="text-red-400">*</span>
          </label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-blue-400" />
            <input
              type="email"
              value={customerInfo.email}
              onChange={(e) => onCustomerInfoChange('email', e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-slate-800/50 border border-blue-700/30 rounded-xl text-white placeholder-blue-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all"
              placeholder="john.smith@email.com"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-cyan-200 text-sm font-medium mb-2">
            Phone Number <span className="text-blue-400 text-xs">(optional)</span>
          </label>
          <div className="relative">
            <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-blue-400" />
            <input
              type="tel"
              value={customerInfo.phone}
              onChange={(e) => onCustomerInfoChange('phone', e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-slate-800/50 border border-blue-700/30 rounded-xl text-white placeholder-blue-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all"
              placeholder="+1 (555) 123-4567"
            />
          </div>
        </div>

        <div>
          <label className="block text-cyan-200 text-sm font-medium mb-2">
            Country <span className="text-blue-400 text-xs">(optional)</span>
          </label>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-blue-400" />
            <input
              type="text"
              value={customerInfo.country}
              onChange={(e) => onCustomerInfoChange('country', e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-slate-800/50 border border-blue-700/30 rounded-xl text-white placeholder-blue-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all"
              placeholder="United States"
            />
          </div>
        </div>
      </div>

      <div className="mt-6 p-4 bg-blue-600/20 rounded-xl border border-blue-500/30">
        <div className="flex items-start space-x-3">
          <Shield className="w-5 h-5 text-blue-400 mt-0.5" />
          <div>
            <p className="text-cyan-200 font-medium">Secure & Private</p>
            <p className="text-blue-300 text-sm">Your information is encrypted and never shared with third parties.</p>
          </div>
        </div>
      </div>
    </div>
  </motion.div>
);

const PaymentStepComponent: React.FC<{
  paymentInfo: any;
  onPaymentInfoChange: (field: string, value: string) => void;
  showCvv: boolean;
  setShowCvv: (show: boolean) => void;
  selectedPlan: Plan | null;
  error: string | null;
}> = ({ paymentInfo, onPaymentInfoChange, showCvv, setShowCvv, selectedPlan, error }) => (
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
          <h3 className="text-2xl font-bold text-white">Secure Payment</h3>
          <p className="text-blue-200">256-bit SSL Encrypted</p>
        </div>
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-cyan-200 text-sm font-medium mb-2">
            Card Number <span className="text-red-400">*</span>
          </label>
          <div className="relative">
            <CreditCard className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-blue-400" />
            <input
              type="text"
              value={paymentInfo.cardNumber}
              onChange={(e) => onPaymentInfoChange('cardNumber', e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-slate-800/50 border border-blue-700/30 rounded-xl text-white placeholder-blue-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all"
              placeholder="1234 5678 9012 3456"
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-cyan-200 text-sm font-medium mb-2">
              Expiry Date <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              value={paymentInfo.expiryDate}
              onChange={(e) => onPaymentInfoChange('expiryDate', e.target.value)}
              className="w-full px-4 py-3 bg-slate-800/50 border border-blue-700/30 rounded-xl text-white placeholder-blue-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all"
              placeholder="MM/YY"
              required
            />
          </div>

          <div>
            <label className="block text-cyan-200 text-sm font-medium mb-2">
              CVV <span className="text-red-400">*</span>
            </label>
            <div className="relative">
              <input
                type={showCvv ? "text" : "password"}
                value={paymentInfo.cvv}
                onChange={(e) => onPaymentInfoChange('cvv', e.target.value)}
                className="w-full px-4 pr-12 py-3 bg-slate-800/50 border border-blue-700/30 rounded-xl text-white placeholder-blue-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all"
                placeholder="123"
                required
              />
              <button
                type="button"
                onClick={() => setShowCvv(!showCvv)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-blue-400 hover:text-white transition-colors"
              >
                {showCvv ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        <div>
          <label className="block text-cyan-200 text-sm font-medium mb-2">
            Cardholder Name <span className="text-red-400">*</span>
          </label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-blue-400" />
            <input
              type="text"
              value={paymentInfo.cardholderName}
              onChange={(e) => onPaymentInfoChange('cardholderName', e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-slate-800/50 border border-blue-700/30 rounded-xl text-white placeholder-blue-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all"
              placeholder="John Smith"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-cyan-200 text-sm font-medium mb-2">
            Billing Address <span className="text-red-400">*</span>
          </label>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-blue-400" />
            <input
              type="text"
              value={paymentInfo.billingAddress}
              onChange={(e) => onPaymentInfoChange('billingAddress', e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-slate-800/50 border border-blue-700/30 rounded-xl text-white placeholder-blue-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all"
              placeholder="123 Main St, City, State, ZIP"
              required
            />
          </div>
        </div>
      </div>

      {selectedPlan && (
        <div className="mt-6 p-4 bg-emerald-600/20 rounded-xl border border-emerald-500/30">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Shield className="w-6 h-6 text-emerald-400" />
              <div>
                <p className="text-emerald-400 font-semibold">Secure Payment</p>
                <p className="text-cyan-200 text-sm">256-bit SSL Encryption</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-white">${selectedPlan.price}</p>
              <p className="text-cyan-200 text-sm">One-time payment</p>
            </div>
          </div>
        </div>
      )}

      {error && (
        <div className="mt-4 p-4 bg-red-600/20 rounded-xl border border-red-500/30">
          <div className="flex items-center space-x-3">
            <AlertCircle className="w-5 h-5 text-red-400" />
            <p className="text-red-400 font-medium">{error}</p>
          </div>
        </div>
      )}
    </div>
  </motion.div>
);

const CompleteStepComponent: React.FC<{
  selectedPlan: Plan | null;
  completedOrderId: string | null;
}> = ({ selectedPlan, completedOrderId }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    className="space-y-6"
  >
    <div className="text-center space-y-6">
      <motion.div
        className="w-24 h-24 bg-gradient-to-br from-emerald-500 to-green-400 rounded-full flex items-center justify-center mx-auto"
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
      >
        <CheckCircle className="w-12 h-12 text-white" />
      </motion.div>
      <div>
        <h2 className="text-4xl font-bold text-white mb-4">Order Complete!</h2>
        <p className="text-xl text-cyan-200 mb-6">Your eSIM is ready for activation</p>
      </div>
    </div>

    <div className="bg-gradient-to-br from-slate-900/90 to-blue-900/90 backdrop-blur-sm border border-emerald-500/30 rounded-2xl p-8">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-white">Order Details</h3>
        <Badge className="bg-gradient-to-r from-emerald-500 to-green-400 text-black font-bold px-4 py-2">
          <CheckCircle className="w-4 h-4 mr-1" />
          Completed
        </Badge>
      </div>

      {completedOrderId && (
        <div className="mb-4 p-3 bg-blue-600/20 rounded-lg border border-blue-500/30">
          <p className="text-blue-300 text-sm">Order ID: <span className="font-mono text-white">{completedOrderId}</span></p>
        </div>
      )}

      {selectedPlan && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-cyan-200">Plan:</span>
              <span className="text-white font-semibold">{selectedPlan.name}</span>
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
              <span className="text-cyan-200">Amount Paid:</span>
              <span className="text-2xl font-bold text-white">${selectedPlan.price}</span>
            </div>
          </div>
        </div>
      )}

      <div className="p-4 bg-gradient-to-r from-emerald-600/20 to-cyan-600/20 rounded-xl border border-emerald-500/30 mb-6">
        <div className="flex items-center space-x-3">
          <Receipt className="w-6 h-6 text-emerald-400" />
          <div>
            <p className="text-emerald-400 font-semibold">QR Code Sent</p>
            <p className="text-cyan-200 text-sm">Check your email for activation instructions</p>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <Button 
          onClick={() => window.location.hash = ''}
          className="flex-1 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-bold py-3 rounded-xl"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Home
        </Button>
        <Button 
          onClick={() => window.location.hash = 'support'}
          className="flex-1 bg-gradient-to-r from-emerald-500 to-green-400 hover:from-emerald-400 hover:to-green-300 text-black font-bold py-3 rounded-xl"
        >
          Get Support
          <ArrowRight className="w-5 h-5 ml-2" />
        </Button>
      </div>
    </div>
  </motion.div>
);

const EnhancedCheckoutPage: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [completedOrderId, setCompletedOrderId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Form states
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    email: '',
    phone: '',
    country: ''
  });

  const [paymentInfo, setPaymentInfo] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardholderName: '',
    billingAddress: ''
  });

  const [showCvv, setShowCvv] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);

  const steps: CheckoutStep[] = [
    {
      id: 1,
      title: "Plan Details",
      description: "Review your selected plan",
      icon: <Globe className="w-5 h-5" />
    },
    {
      id: 2,
      title: "Customer Info",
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

  useEffect(() => {
    // Load selected plan from localStorage or checkout service
    const storedPlan = localStorage.getItem('selectedPlan');
    if (storedPlan) {
      try {
        const plan = JSON.parse(storedPlan);
        setSelectedPlan(plan);
        checkoutService.initializeCheckout(plan);
      } catch (error) {
        console.error('Error parsing stored plan:', error);
        // Redirect to plans page if no valid plan
        window.location.hash = 'plans';
      }
    } else {
      // Check if checkout service has a session
      const session = checkoutService.getSession();
      if (session) {
        setSelectedPlan(session.plan);
      } else {
        // Redirect to plans page if no plan selected
        window.location.hash = 'plans';
      }
    }
  }, []);

  const handleNextStep = () => {
    if (currentStep < steps.length && !orderComplete) {
      setCurrentStep(currentStep + 1);
      setError(null);
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 1 && !orderComplete) {
      setCurrentStep(currentStep - 1);
      setError(null);
    }
  };

  const handleCustomerInfoChange = (field: string, value: string) => {
    const newCustomerInfo = { ...customerInfo, [field]: value };
    setCustomerInfo(newCustomerInfo);
  };

  const handlePaymentInfoChange = (field: string, value: string) => {
    const newPaymentInfo = { ...paymentInfo, [field]: value };
    setPaymentInfo(newPaymentInfo);
  };

  const handleProcessPayment = async () => {
    setIsProcessing(true);
    setError(null);

    try {
      // Update checkout service with final data before processing
      checkoutService.updateCustomerInfo(customerInfo);
      checkoutService.updatePaymentInfo(paymentInfo);
      
      const result = await checkoutService.processCheckout();
      
      if (result.success && result.orderId) {
        setCompletedOrderId(result.orderId);
        setOrderComplete(true);
        setCurrentStep(4);
        // Clear localStorage
        localStorage.removeItem('selectedPlan');
      } else {
        setError(result.error || 'Payment processing failed');
      }
    } catch (error) {
      console.error('Payment processing error:', error);
      setError('An unexpected error occurred during payment processing');
    } finally {
      setIsProcessing(false);
    }
  };

  const isStepValid = (step: number): boolean => {
    switch (step) {
      case 1:
        return !!selectedPlan;
      case 2:
        return !!(customerInfo.name.trim() && customerInfo.email.trim());
      case 3:
        return !!(
          paymentInfo.cardNumber.trim() &&
          paymentInfo.expiryDate.trim() &&
          paymentInfo.cvv.trim() &&
          paymentInfo.cardholderName.trim() &&
          paymentInfo.billingAddress.trim()
        );
      default:
        return true;
    }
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

  if (!selectedPlan && currentStep !== 1) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="w-16 h-16 text-yellow-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-4">No Plan Selected</h2>
          <p className="text-cyan-200 mb-6">Please select a plan to continue with checkout.</p>
          <Button
            onClick={() => window.location.hash = 'plans'}
            className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-6 py-3 rounded-xl"
          >
            Browse Plans
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 text-white overflow-hidden relative">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_50%)]" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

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
              <ShoppingCart className="w-10 h-10 text-white" />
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
            {currentStep === 1 && <PlanDetailsStepComponent selectedPlan={selectedPlan} />}
            {currentStep === 2 && (
              <CustomerInfoStepComponent 
                customerInfo={customerInfo}
                onCustomerInfoChange={handleCustomerInfoChange}
              />
            )}
            {currentStep === 3 && (
              <PaymentStepComponent 
                paymentInfo={paymentInfo}
                onPaymentInfoChange={handlePaymentInfoChange}
                showCvv={showCvv}
                setShowCvv={setShowCvv}
                selectedPlan={selectedPlan}
                error={error}
              />
            )}
            {currentStep === 4 && (
              <CompleteStepComponent 
                selectedPlan={selectedPlan}
                completedOrderId={completedOrderId}
              />
            )}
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
                disabled={isProcessing || !isStepValid(currentStep)}
                className="bg-gradient-to-r from-emerald-500 to-green-400 hover:from-emerald-400 hover:to-green-300 text-black font-bold px-8 py-3 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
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

export default EnhancedCheckoutPage;