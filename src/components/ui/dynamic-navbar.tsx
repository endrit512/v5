import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User, 
  LogOut, 
  Wallet, 
  Settings, 
  CreditCard,
  Loader2,
  ChevronDown
} from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

interface DynamicNavbarProps {
  currentPage?: string;
  className?: string;
}

const DynamicNavbar: React.FC<DynamicNavbarProps> = ({ currentPage = 'home', className = '' }) => {
  const { user, profile, balance, loading, signOut } = useAuth();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const formatBalance = (balanceCents: number, currency: string = 'USD'): string => {
    const amount = balanceCents / 100;
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(amount);
  };

  const handleLogout = async () => {
    const { error } = await signOut();
    if (error) {
      console.error('Logout error:', error);
      alert('Error logging out. Please try again.');
    } else {
      setIsDropdownOpen(false);
      window.location.hash = '';
    }
  };

  const toggleDropdown = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDropdownOpen(!isDropdownOpen);
  };

  const handleDropdownClick = (e: React.MouseEvent) => {
    e.stopPropagation();
  };

  const handleMenuItemClick = (hash: string) => {
    setIsDropdownOpen(false);
    window.location.hash = hash;
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };

    const handleEscapeKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsDropdownOpen(false);
      }
    };

    if (isDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleEscapeKey);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscapeKey);
    };
  }, [isDropdownOpen]);

  return (
    <div className={`flex items-center w-full ${className}`}>
      {/* Navigation Links */}
      <nav className="flex items-center space-x-8 flex-1 justify-center mx-8">
        <a
          href="#"
          className={`nav-link text-sm font-medium transition-colors duration-200 ${
            currentPage === 'home'
              ? 'text-blue-400'
              : 'text-blue-200 hover:text-white'
          }`}
        >
          Home
        </a>
        <a
          href="#about"
          className={`nav-link text-sm font-medium transition-colors duration-200 ${
            currentPage === 'about' 
              ? 'text-blue-400' 
              : 'text-blue-200 hover:text-white'
          }`}
        >
          About
        </a>
        <a
          href="#plans"
          className={`nav-link text-sm font-medium transition-colors duration-200 ${
            currentPage === 'plans' 
              ? 'text-blue-400' 
              : 'text-blue-200 hover:text-white'
          }`}
        >
          Plans
        </a>
        <a
          href="#coverage"
          className={`nav-link text-sm font-medium transition-colors duration-200 ${
            currentPage === 'coverage' 
              ? 'text-blue-400' 
              : 'text-blue-200 hover:text-white'
          }`}
        >
          Coverage
        </a>
        <a
          href="#support"
          className={`nav-link text-sm font-medium transition-colors duration-200 ${
            currentPage === 'support' 
              ? 'text-blue-400' 
              : 'text-blue-200 hover:text-white'
          }`}
        >
          Support
        </a>
      </nav>

      {/* Auth buttons or User Profile */}
      <div className="flex items-center space-x-3 flex-shrink-0">
        {!user ? (
          // Not logged in - Show auth buttons
          <>
            <motion.button
              onClick={() => window.location.hash = 'auth'}
              className="border border-blue-400/50 text-blue-200 hover:text-white hover:border-blue-300 px-4 py-2 rounded-full font-semibold transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Login
            </motion.button>
            <motion.button
              onClick={() => window.location.hash = 'auth'}
              className="bg-gradient-to-r from-blue-500 to-emerald-500 text-white px-6 py-2 rounded-full font-semibold hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Get Connected
            </motion.button>
          </>
        ) : (
          // Logged in - Show user profile dropdown
          <div className="relative" ref={dropdownRef}>
            <motion.button
              onClick={toggleDropdown}
              className="flex items-center space-x-2 bg-slate-800/50 border border-blue-700/50 rounded-full pl-2 pr-3 py-1.5 text-white transition-all duration-300 hover:border-blue-500/50 hover:bg-slate-700/50"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-full flex items-center justify-center">
                <User className="w-4 h-4 text-white" />
              </div>
              <div className="hidden md:block text-left">
                <div className="text-sm font-semibold">
                  {profile?.full_name || user.email?.split('@')[0] || 'User'}
                </div>
                {balance && (
                  <div className="text-emerald-400 text-xs font-bold">
                    {formatBalance(balance.balance_cents, balance.currency)}
                  </div>
                )}
              </div>
              <ChevronDown 
                className={`w-4 h-4 text-blue-300 transition-transform duration-200 ${
                  isDropdownOpen ? 'rotate-180' : ''
                }`} 
              />
            </motion.button>

            {/* Dropdown Menu */}
            <AnimatePresence>
              {isDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="absolute right-0 mt-2 w-64 bg-slate-900/95 backdrop-blur-xl border border-blue-700/50 rounded-xl shadow-2xl z-50"
                  onClick={handleDropdownClick}
                >
                  <div className="p-3">
                    {/* User Info Header */}
                    <div className="px-3 py-3 text-blue-200 text-sm border-b border-blue-700/30 mb-2">
                      <p className="font-semibold text-white">{profile?.full_name || 'User'}</p>
                      <p className="text-xs text-blue-300 mt-1">{user.email}</p>
                      {balance && (
                        <div className="mt-2 flex items-center justify-between">
                          <span className="text-xs text-blue-300">Balance:</span>
                          <span className="text-emerald-400 text-sm font-bold">
                            {formatBalance(balance.balance_cents, balance.currency)}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Menu Items */}
                    <div className="space-y-1">
                      <button
                        onClick={() => handleMenuItemClick('account-settings')}
                        className="flex items-center w-full px-3 py-2.5 text-sm text-blue-200 hover:bg-blue-800/50 hover:text-white rounded-lg transition-all duration-200"
                      >
                        <Settings className="w-4 h-4 mr-3" />
                        Account Settings
                      </button>
                      
                      <button
                        onClick={() => handleMenuItemClick('my-orders')}
                        className="flex items-center w-full px-3 py-2.5 text-sm text-blue-200 hover:bg-blue-800/50 hover:text-white rounded-lg transition-all duration-200"
                      >
                        <CreditCard className="w-4 h-4 mr-3" />
                        My Orders
                      </button>
                      
                      <button
                        onClick={() => handleMenuItemClick('wallet')}
                        className="flex items-center w-full px-3 py-2.5 text-sm text-blue-200 hover:bg-blue-800/50 hover:text-white rounded-lg transition-all duration-200"
                      >
                        <Wallet className="w-4 h-4 mr-3" />
                        Wallet
                      </button>
                      
                      <div className="border-t border-blue-700/30 my-2"></div>
                      
                      <button
                        onClick={handleLogout}
                        className="flex items-center w-full px-3 py-2.5 text-sm text-red-400 hover:bg-red-800/50 hover:text-red-300 rounded-lg transition-all duration-200"
                      >
                        <LogOut className="w-4 h-4 mr-3" />
                        Logout
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
};

export default DynamicNavbar;