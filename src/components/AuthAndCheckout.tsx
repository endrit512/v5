import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail,
  Lock,
  User as UserIcon,
  CreditCard,
  ShoppingCart,
  Eye,
  EyeOff,
  LogOut,
  Check,
  AlertCircle,
  Loader2,
  Phone,
  Globe,
  MailCheck,
  ArrowLeft,
  RefreshCw,
  CheckCircle2,
  ShieldCheck
} from 'lucide-react';
import { supabase } from '../lib/supabaseClient';
import { useAuth } from '../hooks/useAuth';
import type { User } from '@supabase/supabase-js';

interface Plan {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: string;
}

const AuthAndCheckout: React.FC = () => {
  const { freshlyVerified, clearFreshlyVerified, resendConfirmation } = useAuth();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState('');
  const [orderLoading, setOrderLoading] = useState(false);

  const [signupSuccess, setSignupSuccess] = useState(false);
  const [signupEmail, setSignupEmail] = useState('');
  const [resendLoading, setResendLoading] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);

  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [confirmPasswordError, setConfirmPasswordError] = useState('');
  const [fullNameError, setFullNameError] = useState('');
  const [isFormValid, setIsFormValid] = useState(false);

  const plans: Plan[] = [
    {
      id: 'EUROPE_5GB_7D',
      name: 'Europe 5GB - 7 Days',
      description: 'Perfect for European travel',
      price: 1299,
      currency: 'EUR'
    },
    {
      id: 'USA_3GB_7D',
      name: 'USA 3GB - 7 Days',
      description: 'Great for US trips',
      price: 1299,
      currency: 'EUR'
    },
    {
      id: 'GLOBAL_10GB_30D',
      name: 'Global 10GB - 30 Days',
      description: 'Worldwide coverage',
      price: 1299,
      currency: 'EUR'
    },
    {
      id: 'ASIA_7GB_14D',
      name: 'Asia 7GB - 14 Days',
      description: 'Asian countries coverage',
      price: 1299,
      currency: 'EUR'
    }
  ];

  // Email validation function
  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  // Password validation function
  const validatePassword = (password: string): { isValid: boolean; errors: string[] } => {
    const errors: string[] = [];
    
    if (password.length < 8) {
      errors.push('At least 8 characters');
    }
    if (!/[A-Z]/.test(password)) {
      errors.push('One uppercase letter (A-Z)');
    }
    if (!/[a-z]/.test(password)) {
      errors.push('One lowercase letter (a-z)');
    }
    if (!/[0-9]/.test(password)) {
      errors.push('One number (0-9)');
    }
    
    return {
      isValid: errors.length === 0,
      errors
    };
  };

  // Real-time validation effects
  useEffect(() => {
    // Validate email
    if (email && !validateEmail(email)) {
      setEmailError('Please enter a valid email address');
    } else {
      setEmailError('');
    }

    // Validate full name
    if (fullName.trim().length < 2) {
      setFullNameError('Full name must be at least 2 characters');
    } else {
      setFullNameError('');
    }

    // Validate password
    if (password) {
      const passwordValidation = validatePassword(password);
      if (!passwordValidation.isValid) {
        setPasswordError('Password requirements not met');
      } else {
        setPasswordError('');
      }
    } else {
      setPasswordError('');
    }

    // Validate confirm password
    if (authMode === 'signup' && confirmPassword) {
      if (password !== confirmPassword) {
        setConfirmPasswordError('Passwords do not match');
      } else {
        setConfirmPasswordError('');
      }
    } else {
      setConfirmPasswordError('');
    }

    // Check overall form validity
    const isValid = authMode === 'login' 
      ? email && password && validateEmail(email)
      : fullName.trim().length >= 2 && 
        email && 
        password && 
        confirmPassword &&
        password === confirmPassword &&
        validateEmail(email) && 
        validatePassword(password).isValid;
    
    setIsFormValid(!!isValid);
  }, [email, fullName, password, confirmPassword, authMode]);

  useEffect(() => {
    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthLoading(true);

    try {
      if (authMode === 'signup') {
        // Final validation before submission
        if (!isFormValid) {
          alert('Please fix all form errors before submitting');
          setAuthLoading(false);
          return;
        }

        // Prepare user metadata
        const userData: any = {};
        if (fullName.trim()) userData.full_name = fullName.trim();
        if (phone.trim()) userData.phone = phone.trim();
        if (country.trim()) userData.country = country.trim();

        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: userData
          }
        });

        if (error) {
          alert(error.message);
        } else if (data.session) {
          setEmail('');
          setPassword('');
          setFullName('');
          setPhone('');
          setCountry('');
          setConfirmPassword('');
        } else {
          setSignupEmail(email);
          setSignupSuccess(true);
          setEmail('');
          setPassword('');
          setFullName('');
          setPhone('');
          setCountry('');
          setConfirmPassword('');
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) {
          alert(error.message);
        } else {
          setEmail('');
          setPassword('');
        }
      }
    } catch (error) {
      alert('An unexpected error occurred');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      alert(error.message);
    }
  };

  const handlePlaceOrder = async () => {
    if (!selectedPlan) {
      alert('Please select a plan');
      return;
    }

    setOrderLoading(true);

    try {
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      
      if (userError || !user) {
        alert('Please log in to place an order');
        return;
      }

      const selectedPlanData = plans.find(p => p.id === selectedPlan);
      if (!selectedPlanData) {
        alert('Invalid plan selected');
        return;
      }

      const providerPaymentId = `test_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      const priceCents = selectedPlanData.price;

      const { error } = await supabase
        .from('orders')
        .insert({
          user_id: user.id,
          customer_email: user.email,
          subtotal_cents: priceCents,
          tax_cents: 0,
          total_cents: priceCents,
          currency: selectedPlanData.currency,
          payment_provider: 'TEST',
          payment_provider_id: providerPaymentId,
          status: 'completed',
          payment_status: 'completed',
          metadata: { plan_id: selectedPlan, plan_name: selectedPlanData.name }
        });

      if (error) {
        alert(error.message);
      } else {
        alert('Order placed!');
        setSelectedPlan('');
      }
    } catch (error) {
      alert('An unexpected error occurred');
    } finally {
      setOrderLoading(false);
    }
  };

  useEffect(() => {
    if (resendCooldown <= 0) return;
    const timer = setTimeout(() => setResendCooldown(resendCooldown - 1), 1000);
    return () => clearTimeout(timer);
  }, [resendCooldown]);

  const handleResendEmail = async () => {
    if (resendCooldown > 0 || resendLoading) return;
    setResendLoading(true);
    const { error } = await resendConfirmation(signupEmail);
    setResendLoading(false);
    if (!error) {
      setResendCooldown(60);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 flex items-center justify-center">
        <div className="flex items-center space-x-3 text-white">
          <Loader2 className="w-8 h-8 animate-spin" />
          <span className="text-xl">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 py-8 px-4">
      <div className="max-w-md mx-auto">
        <AnimatePresence mode="wait">
          {signupSuccess && !user ? (
            <motion.div
              key="check-email"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-8 shadow-2xl"
            >
              <div className="text-center">
                <motion.div
                  initial={{ scale: 0, rotate: -20 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.2, type: 'spring', stiffness: 200, damping: 15 }}
                  className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-full mb-6 shadow-lg shadow-blue-500/25"
                >
                  <MailCheck className="w-10 h-10 text-white" />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35 }}
                >
                  <h1 className="text-2xl font-bold text-white mb-2">Check Your Inbox</h1>
                  <p className="text-blue-200 mb-6 leading-relaxed">
                    We sent a verification email to
                  </p>
                  <div className="bg-slate-800/60 border border-white/10 rounded-xl px-4 py-3 mb-6 inline-block">
                    <span className="text-emerald-400 font-semibold text-lg">{signupEmail}</span>
                  </div>
                  <p className="text-blue-200/80 text-sm mb-8 leading-relaxed">
                    Click the verification button in the email to activate your account.
                    The link will verify your account instantly.
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="space-y-4"
                >
                  <div className="bg-blue-900/30 border border-blue-500/20 rounded-xl p-4">
                    <div className="flex items-start space-x-3">
                      <AlertCircle className="w-5 h-5 text-blue-400 mt-0.5 flex-shrink-0" />
                      <p className="text-blue-200 text-sm text-left leading-relaxed">
                        Can't find the email? Check your spam or junk folder. The email is sent from Supabase.
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={handleResendEmail}
                    disabled={resendLoading || resendCooldown > 0}
                    className="w-full flex items-center justify-center space-x-2 py-3 px-6 bg-white/5 hover:bg-white/10 border border-white/20 rounded-xl text-white font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {resendLoading ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <RefreshCw className="w-4 h-4" />
                    )}
                    <span>
                      {resendCooldown > 0
                        ? `Resend in ${resendCooldown}s`
                        : 'Resend Verification Email'}
                    </span>
                  </button>

                  <button
                    onClick={() => {
                      setSignupSuccess(false);
                      setAuthMode('login');
                    }}
                    className="w-full flex items-center justify-center space-x-2 py-3 px-6 text-blue-300 hover:text-white font-medium transition-colors duration-200"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back to Login</span>
                  </button>
                </motion.div>
              </div>
            </motion.div>
          ) : !user ? (
            <motion.div
              key="auth"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-8 shadow-2xl"
            >
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-2xl mb-4">
                  <UserIcon className="w-8 h-8 text-white" />
                </div>
                <h1 className="text-2xl font-bold text-white mb-2">
                  {authMode === 'login' ? 'Welcome Back' : 'Create Account'}
                </h1>
                <p className="text-blue-200">
                  {authMode === 'login'
                    ? 'Sign in to your account'
                    : 'Sign up for eSIM G services'
                  }
                </p>
              </div>

              {/* Auth Mode Toggle */}
              <div className="flex bg-slate-800/50 rounded-xl p-1 mb-6">
                <button
                  onClick={() => setAuthMode('login')}
                  className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all duration-200 ${
                    authMode === 'login'
                      ? 'bg-blue-500 text-white shadow-lg'
                      : 'text-blue-200 hover:text-white'
                  }`}
                >
                  Login
                </button>
                <button
                  onClick={() => setAuthMode('signup')}
                  className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all duration-200 ${
                    authMode === 'signup'
                      ? 'bg-blue-500 text-white shadow-lg'
                      : 'text-blue-200 hover:text-white'
                  }`}
                >
                  Sign Up
                </button>
              </div>

              {/* Form */}
              <form onSubmit={handleAuth} className="space-y-6">
                {/* Full Name Input - Only for Signup */}
                {authMode === 'signup' && (
                  <div>
                    <label className="block text-blue-200 text-sm font-medium mb-2">
                      Full Name <span className="text-red-400">*</span>
                    </label>
                    <div className="relative">
                      <UserIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-blue-400" />
                      <input
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        required
                        className={`w-full pl-12 pr-4 py-3 bg-slate-800/50 border rounded-xl text-white placeholder-blue-300 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200 ${
                          fullNameError ? 'border-red-500 focus:border-red-500' : 'border-white/20 focus:border-blue-500'
                        }`}
                        placeholder="John Smith"
                      />
                    </div>
                    {fullNameError && (
                      <p className="text-red-400 text-xs mt-1 flex items-center">
                        <AlertCircle className="w-3 h-3 mr-1" />
                        {fullNameError}
                      </p>
                    )}
                  </div>
                )}

                {/* Email Input */}
                <div>
                  <label className="block text-blue-200 text-sm font-medium mb-2">
                    Email Address <span className="text-red-400">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-blue-400" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className={`w-full pl-12 pr-4 py-3 bg-slate-800/50 border rounded-xl text-white placeholder-blue-300 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200 ${
                        emailError ? 'border-red-500 focus:border-red-500' : 'border-white/20 focus:border-blue-500'
                      }`}
                      placeholder="john.smith@email.com"
                    />
                  </div>
                  {emailError && (
                    <p className="text-red-400 text-xs mt-1 flex items-center">
                      <AlertCircle className="w-3 h-3 mr-1" />
                      {emailError}
                    </p>
                  )}
                </div>

                {/* Password Input */}
                <div>
                  <label className="block text-blue-200 text-sm font-medium mb-2">
                    Password <span className="text-red-400">*</span>
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-blue-400" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      minLength={8}
                      className={`w-full pl-12 pr-12 py-3 bg-slate-800/50 border rounded-xl text-white placeholder-blue-300 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200 ${
                        passwordError ? 'border-red-500 focus:border-red-500' : 'border-white/20 focus:border-blue-500'
                      }`}
                      placeholder="Enter a secure password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-blue-400 hover:text-white transition-colors"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                  
                  {/* Password Requirements - Only show for signup */}
                  {authMode === 'signup' && (
                    <div className="mt-2 p-3 bg-slate-800/30 rounded-lg border border-slate-700/50">
                      <p className="text-blue-200 text-xs font-medium mb-2">Password Requirements:</p>
                      <div className="grid grid-cols-1 gap-1">
                        {(() => {
                          const validation = validatePassword(password);
                          const requirements = [
                            { text: 'At least 8 characters', met: password.length >= 8 },
                            { text: 'One uppercase letter (A-Z)', met: /[A-Z]/.test(password) },
                            { text: 'One lowercase letter (a-z)', met: /[a-z]/.test(password) },
                            { text: 'One number (0-9)', met: /[0-9]/.test(password) }
                          ];
                          
                          return requirements.map((req, idx) => (
                            <div key={idx} className="flex items-center space-x-2">
                              {req.met ? (
                                <Check className="w-3 h-3 text-emerald-400" />
                              ) : (
                                <div className="w-3 h-3 border border-slate-500 rounded-full" />
                              )}
                              <span className={`text-xs ${req.met ? 'text-emerald-400' : 'text-slate-400'}`}>
                                {req.text}
                              </span>
                            </div>
                          ));
                        })()}
                      </div>
                      <p className="text-slate-400 text-xs mt-2">
                        <span className="text-blue-300">Optional:</span> Symbols (!@#$%^&*) for extra security
                      </p>
                    </div>
                  )}
                  
                  {passwordError && authMode === 'signup' && (
                    <p className="text-red-400 text-xs mt-1 flex items-center">
                      <AlertCircle className="w-3 h-3 mr-1" />
                      {passwordError}
                    </p>
                  )}
                </div>

                {/* Confirm Password Input - Only for Signup */}
                {authMode === 'signup' && (
                  <div>
                    <label className="block text-blue-200 text-sm font-medium mb-2">
                      Confirm Password <span className="text-red-400">*</span>
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-blue-400" />
                      <input
                        type={showConfirmPassword ? 'text' : 'password'}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                        className={`w-full pl-12 pr-12 py-3 bg-slate-800/50 border rounded-xl text-white placeholder-blue-300 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200 ${
                          confirmPasswordError ? 'border-red-500 focus:border-red-500' : 'border-white/20 focus:border-blue-500'
                        }`}
                        placeholder="Confirm your password"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-blue-400 hover:text-white transition-colors"
                      >
                        {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                    {confirmPasswordError && (
                      <p className="text-red-400 text-xs mt-1 flex items-center">
                        <AlertCircle className="w-3 h-3 mr-1" />
                        {confirmPasswordError}
                      </p>
                    )}
                  </div>
                )}

                {/* Phone Input - Only for Signup (Optional) */}
                {authMode === 'signup' && (
                  <div>
                    <label className="block text-blue-200 text-sm font-medium mb-2">
                      Phone Number <span className="text-blue-400 text-xs">(optional)</span>
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-blue-400" />
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 bg-slate-800/50 border border-white/20 rounded-xl text-white placeholder-blue-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200"
                        placeholder="+1 (555) 123-4567"
                      />
                    </div>
                  </div>
                )}

                {/* Country Input - Only for Signup (Optional) */}
                {authMode === 'signup' && (
                  <div>
                    <label className="block text-blue-200 text-sm font-medium mb-2">
                      Country <span className="text-blue-400 text-xs">(optional)</span>
                    </label>
                    <div className="relative">
                      <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-blue-400" />
                      <input
                        type="text"
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 bg-slate-800/50 border border-white/20 rounded-xl text-white placeholder-blue-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200"
                        placeholder="United States"
                      />
                    </div>
                  </div>
                )}
                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={authLoading || (authMode === 'signup' && (!fullName.trim() || !email.trim() || !password || !confirmPassword || password !== confirmPassword))}
                  className="w-full bg-gradient-to-r from-blue-500 to-emerald-500 hover:from-blue-600 hover:to-emerald-600 text-white font-bold py-3 px-6 rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                >
                  {authLoading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Processing...</span>
                    </>
                  ) : (
                    <span>{authMode === 'login' ? 'Sign In' : 'Create Account'}</span>
                  )}
                </button>
              </form>

              {/* Footer */}
              <div className="mt-6 text-center">
                <div className="mb-4 p-3 bg-blue-900/20 rounded-lg border border-blue-500/30">
                  <p className="text-blue-200 text-xs">
                    <span className="text-red-400">*</span> Required fields
                    {authMode === 'signup' && (
                      <span className="block mt-1">
                        All requirements must be met to create your account
                      </span>
                    )}
                  </p>
                </div>
                <p className="text-blue-200 text-sm">
                  {authMode === 'login' ? "Don't have an account? " : "Already have an account? "}
                  <button
                    onClick={() => setAuthMode(authMode === 'login' ? 'signup' : 'login')}
                    className="text-blue-400 hover:text-white font-medium transition-colors"
                  >
                    {authMode === 'login' ? 'Sign up' : 'Sign in'}
                  </button>
                </p>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="checkout"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <AnimatePresence>
                {freshlyVerified && (
                  <motion.div
                    initial={{ opacity: 0, y: -20, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -20, scale: 0.95 }}
                    transition={{ duration: 0.4, ease: 'easeOut' }}
                    className="bg-gradient-to-r from-emerald-500/20 to-green-500/20 backdrop-blur-xl border border-emerald-500/30 rounded-2xl p-6 shadow-2xl"
                  >
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-emerald-500 to-green-400 rounded-full flex items-center justify-center shadow-lg shadow-emerald-500/25">
                        <ShieldCheck className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-white font-bold text-lg mb-1">Account Verified</h3>
                        <p className="text-emerald-200 text-sm leading-relaxed">
                          Your email has been confirmed and your account is now fully active. You're all set to start using eSIM G.
                        </p>
                      </div>
                      <button
                        onClick={clearFreshlyVerified}
                        className="text-emerald-300 hover:text-white transition-colors p-1"
                      >
                        <span className="sr-only">Dismiss</span>
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 shadow-2xl">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-green-400 rounded-xl flex items-center justify-center">
                      <UserIcon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h2 className="text-white font-semibold">Welcome back!</h2>
                      <p className="text-blue-200 text-sm">{user.email}</p>
                    </div>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="p-2 text-blue-400 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-200"
                    title="Logout"
                  >
                    <LogOut className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Order Checkout Card */}
              <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-8 shadow-2xl">
                <div className="text-center mb-8">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-2xl mb-4">
                    <ShoppingCart className="w-8 h-8 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-white mb-2">Choose Your Plan</h2>
                  <p className="text-blue-200">Select an eSIM plan for your travels</p>
                </div>

                {/* Plan Selection */}
                <div className="space-y-4 mb-8">
                  <label className="block text-blue-200 text-sm font-medium mb-3">
                    Available Plans
                  </label>
                  <div className="space-y-3">
                    {plans.map((plan) => (
                      <label
                        key={plan.id}
                        className={`block p-4 border-2 rounded-xl cursor-pointer transition-all duration-200 ${
                          selectedPlan === plan.id
                            ? 'border-blue-500 bg-blue-500/20'
                            : 'border-white/20 hover:border-white/40 bg-slate-800/30'
                        }`}
                      >
                        <div className="flex items-center space-x-3">
                          <input
                            type="radio"
                            name="plan"
                            value={plan.id}
                            checked={selectedPlan === plan.id}
                            onChange={(e) => setSelectedPlan(e.target.value)}
                            className="w-4 h-4 text-blue-500 border-white/20 focus:ring-blue-500 focus:ring-2"
                          />
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <h3 className="text-white font-semibold">{plan.name}</h3>
                              <span className="text-emerald-400 font-bold">
                                €{(plan.price / 100).toFixed(2)}
                              </span>
                            </div>
                            <p className="text-blue-200 text-sm mt-1">{plan.description}</p>
                          </div>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Order Summary */}
                {selectedPlan && (
                  <div className="bg-slate-800/50 rounded-xl p-4 mb-6">
                    <h3 className="text-white font-semibold mb-3 flex items-center">
                      <CreditCard className="w-5 h-5 mr-2" />
                      Order Summary
                    </h3>
                    {(() => {
                      const plan = plans.find(p => p.id === selectedPlan);
                      return plan ? (
                        <div className="space-y-2">
                          <div className="flex justify-between text-blue-200">
                            <span>Plan:</span>
                            <span>{plan.name}</span>
                          </div>
                          <div className="flex justify-between text-blue-200">
                            <span>Price:</span>
                            <span>€{(plan.price / 100).toFixed(2)}</span>
                          </div>
                          <div className="border-t border-white/20 pt-2 mt-2">
                            <div className="flex justify-between text-white font-semibold">
                              <span>Total:</span>
                              <span>€{(plan.price / 100).toFixed(2)}</span>
                            </div>
                          </div>
                        </div>
                      ) : null;
                    })()}
                  </div>
                )}

                {/* Place Order Button */}
                <button
                  onClick={handlePlaceOrder}
                  disabled={!selectedPlan || orderLoading}
                  className="w-full bg-gradient-to-r from-emerald-500 to-green-400 hover:from-emerald-600 hover:to-green-500 text-white font-bold py-4 px-6 rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                >
                  {orderLoading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Processing Order...</span>
                    </>
                  ) : (
                    <>
                      <Check className="w-5 h-5" />
                      <span>Place Order</span>
                    </>
                  )}
                </button>

                {/* Security Notice */}
                <div className="mt-6 flex items-start space-x-3 p-4 bg-blue-500/20 rounded-xl border border-blue-500/30">
                  <AlertCircle className="w-5 h-5 text-blue-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-blue-200 text-sm">
                      <strong className="text-white">Test Mode:</strong> This is a demo checkout. 
                      No real payment will be processed.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default AuthAndCheckout;