import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Shield, 
  Bell, 
  Globe,
  Save,
  Edit3,
  Check,
  X,
  AlertCircle,
  Loader2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import DynamicNavbar from './dynamic-navbar';
import MobileNav from './mobile-nav';
import Footer from './footer';
import { useAuth } from '@/hooks/useAuth';

const AccountSettingsPage: React.FC = () => {
  const { user, profile, loading } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [formData, setFormData] = useState({
    fullName: profile?.full_name || '',
    email: user?.email || '',
    phone: profile?.phone || '',
    country: profile?.country || ''
  });

  const handleSave = async () => {
    setIsSaving(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSaving(false);
    setIsEditing(false);
    // Here you would update the profile via Supabase
  };

  const handleCancel = () => {
    setFormData({
      fullName: profile?.full_name || '',
      email: user?.email || '',
      phone: profile?.phone || '',
      country: profile?.country || ''
    });
    setIsEditing(false);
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
              <DynamicNavbar currentPage="account-settings" />
            </div>

            <MobileNav currentPage="account-settings" />
          </div>
        </div>
      </nav>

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
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-2xl mb-6">
              <User className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
              <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                Account Settings
              </span>
            </h1>
            <p className="text-xl text-cyan-200 max-w-3xl mx-auto">
              Manage your profile information and account preferences
            </p>
          </motion.div>

          {/* Settings Content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Profile Information */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="bg-gradient-to-br from-slate-900/90 to-blue-900/90 backdrop-blur-sm border border-blue-700/30 rounded-2xl p-8"
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-white">Profile Information</h2>
                  {!isEditing ? (
                    <Button
                      onClick={() => setIsEditing(true)}
                      className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-4 py-2 rounded-lg"
                    >
                      <Edit3 className="w-4 h-4 mr-2" />
                      Edit
                    </Button>
                  ) : (
                    <div className="flex space-x-2">
                      <Button
                        onClick={handleSave}
                        disabled={isSaving}
                        className="bg-gradient-to-r from-emerald-500 to-green-400 text-white px-4 py-2 rounded-lg"
                      >
                        {isSaving ? (
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        ) : (
                          <Check className="w-4 h-4 mr-2" />
                        )}
                        Save
                      </Button>
                      <Button
                        onClick={handleCancel}
                        className="border border-gray-500 text-gray-300 px-4 py-2 rounded-lg"
                      >
                        <X className="w-4 h-4 mr-2" />
                        Cancel
                      </Button>
                    </div>
                  )}
                </div>

                <div className="space-y-6">
                  {/* Full Name */}
                  <div>
                    <label className="block text-cyan-200 text-sm font-medium mb-2">
                      Full Name
                    </label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={formData.fullName}
                        onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                        className="w-full px-4 py-3 bg-slate-800/50 border border-blue-700/30 rounded-xl text-white placeholder-blue-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all"
                        placeholder="Enter your full name"
                      />
                    ) : (
                      <div className="flex items-center space-x-3 p-3 bg-slate-800/30 rounded-xl">
                        <User className="w-5 h-5 text-blue-400" />
                        <span className="text-white">{profile?.full_name || 'Not set'}</span>
                      </div>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-cyan-200 text-sm font-medium mb-2">
                      Email Address
                    </label>
                    <div className="flex items-center space-x-3 p-3 bg-slate-800/30 rounded-xl">
                      <Mail className="w-5 h-5 text-blue-400" />
                      <span className="text-white">{user?.email}</span>
                      <span className="text-xs bg-emerald-500/20 text-emerald-400 px-2 py-1 rounded-full">Verified</span>
                    </div>
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-cyan-200 text-sm font-medium mb-2">
                      Phone Number
                    </label>
                    {isEditing ? (
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        className="w-full px-4 py-3 bg-slate-800/50 border border-blue-700/30 rounded-xl text-white placeholder-blue-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all"
                        placeholder="Enter your phone number"
                      />
                    ) : (
                      <div className="flex items-center space-x-3 p-3 bg-slate-800/30 rounded-xl">
                        <Phone className="w-5 h-5 text-blue-400" />
                        <span className="text-white">{profile?.phone || 'Not set'}</span>
                      </div>
                    )}
                  </div>

                  {/* Country */}
                  <div>
                    <label className="block text-cyan-200 text-sm font-medium mb-2">
                      Country
                    </label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={formData.country}
                        onChange={(e) => setFormData({...formData, country: e.target.value})}
                        className="w-full px-4 py-3 bg-slate-800/50 border border-blue-700/30 rounded-xl text-white placeholder-blue-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all"
                        placeholder="Enter your country"
                      />
                    ) : (
                      <div className="flex items-center space-x-3 p-3 bg-slate-800/30 rounded-xl">
                        <MapPin className="w-5 h-5 text-blue-400" />
                        <span className="text-white">{profile?.country || 'Not set'}</span>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Quick Actions */}
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="bg-gradient-to-br from-slate-900/90 to-blue-900/90 backdrop-blur-sm border border-blue-700/30 rounded-2xl p-6"
              >
                <h3 className="text-lg font-bold text-white mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  <Button
                    onClick={() => window.location.hash = 'wallet'}
                    className="w-full justify-start bg-blue-600/20 text-blue-200 hover:bg-blue-600/30 border border-blue-500/30"
                  >
                    <Shield className="w-4 h-4 mr-3" />
                    Manage Wallet
                  </Button>
                  <Button
                    onClick={() => window.location.hash = 'my-orders'}
                    className="w-full justify-start bg-emerald-600/20 text-emerald-200 hover:bg-emerald-600/30 border border-emerald-500/30"
                  >
                    <Globe className="w-4 h-4 mr-3" />
                    View Orders
                  </Button>
                  <Button
                    onClick={() => window.location.hash = 'support'}
                    className="w-full justify-start bg-blue-600/20 text-blue-200 hover:bg-blue-600/30 border border-blue-500/30"
                  >
                    <Bell className="w-4 h-4 mr-3" />
                    Contact Support
                  </Button>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="bg-gradient-to-br from-slate-900/90 to-blue-900/90 backdrop-blur-sm border border-blue-700/30 rounded-2xl p-6"
              >
                <h3 className="text-lg font-bold text-white mb-4">Account Status</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-cyan-200">Account Type</span>
                    <span className="text-emerald-400 font-semibold">Premium</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-cyan-200">Member Since</span>
                    <span className="text-white">{new Date(profile?.created_at || '').toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-cyan-200">Status</span>
                    <span className="text-emerald-400 font-semibold flex items-center">
                      <div className="w-2 h-2 bg-emerald-400 rounded-full mr-2"></div>
                      Active
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default AccountSettingsPage;