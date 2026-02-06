import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Menu, 
  X, 
  Home, 
  CreditCard, 
  Globe, 
  Headphones, 
  ArrowRight,
  Smartphone,
  Users,
  User,
  Settings,
  Wallet,
  LogOut,
  Loader2
} from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

interface MobileNavProps {
  currentPage?: string;
  onMenuToggle?: (isOpen: boolean) => void;
}

const MobileNav: React.FC<MobileNavProps> = ({ currentPage = 'home', onMenuToggle }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, profile, balance, loading, signOut } = useAuth();

  const menuItems = [
    { name: 'Home', href: '', icon: Home, isActive: currentPage === 'home' },
    { name: 'About', href: '#about', icon: Users, isActive: currentPage === 'about' },
    { name: 'Plans', href: '#plans', icon: CreditCard, isActive: currentPage === 'plans' },
    { name: 'Coverage', href: '#coverage', icon: Globe, isActive: currentPage === 'coverage' },
    { name: 'Support', href: '#support', icon: Headphones, isActive: currentPage === 'support' },
  ];

  const userMenuItems = [
    { name: 'Account Settings', href: '#account-settings', icon: Settings, isActive: currentPage === 'account-settings' },
    { name: 'My Orders', href: '#my-orders', icon: CreditCard, isActive: currentPage === 'my-orders' },
    { name: 'Wallet', href: '#wallet', icon: Wallet, isActive: currentPage === 'wallet' },
  ];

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
      closeMenu();
      window.location.hash = '';
    }
  };

  const toggleMenu = () => {
    const newState = !isOpen;
    setIsOpen(newState);
    onMenuToggle?.(newState);
    // Prevent body scroll when menu is open
    if (newState) {
      document.body.style.overflow = 'hidden';
      document.body.style.position = 'fixed';
      document.body.style.width = '100%';
    } else {
      document.body.style.overflow = 'auto';
      document.body.style.position = 'static';
      document.body.style.width = 'auto';
    }
  };
  
  const closeMenu = () => {
    setIsOpen(false);
    onMenuToggle?.(false);
    // Restore body scroll
    document.body.style.overflow = 'auto';
    document.body.style.position = 'static';
    document.body.style.width = 'auto';
  };

  const handleNavigation = (href: string) => {
    window.location.hash = href;
    closeMenu();
  };

  // Cleanup effect when component unmounts
  React.useEffect(() => {
    return () => {
      onMenuToggle?.(false);
      // Cleanup body styles on unmount
      document.body.style.overflow = 'auto';
      document.body.style.position = 'static';
      document.body.style.width = 'auto';
    };
  }, [onMenuToggle]);

  // Handle touch/click outside to close menu
  React.useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      const target = event.target as Element;
      
      // Check if click/touch is outside the menu area
      if (target && !target.closest('[data-mobile-menu]')) {
        closeMenu();
      }
    };

    // Add event listeners for both mouse and touch events
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);

    // Cleanup listeners when menu closes or component unmounts
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, [isOpen]);
  return (
    <>
      {/* Mobile Menu Button */}
      <motion.button
        onClick={toggleMenu}
        data-mobile-menu="button"
        className="md:hidden w-10 h-10 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center text-white hover:from-blue-600 hover:to-cyan-600 transition-all duration-200 fixed top-3 right-3 z-[100]"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X className="w-5 h-5" />
            </motion.div>
          ) : (
            <motion.div
              key="menu"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Menu className="w-5 h-5" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop - clicking this will close the menu */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-black/30 z-[90] md:hidden cursor-pointer"
              onClick={closeMenu}
            />

            {/* Slide-out Menu */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 h-full w-80 bg-slate-900/98 border-l border-blue-500/40 shadow-2xl z-[95] md:hidden"
              data-mobile-menu="panel"
            >
              {/* Menu Header with single close button */}
              <div className="p-6 border-b border-blue-500/30 bg-slate-800/20 backdrop-blur-sm">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-lg flex items-center justify-center">
                      <Smartphone className="w-6 h-6 text-white" />
                    </div>
                    <span className="brand-text-premium text-xl font-bold">eSIM G</span>
                  </div>
                </div>
              </div>

              {/* Navigation Items */}
              <div className="p-6 space-y-2" data-mobile-menu="nav-items">
                {menuItems.map((item, index) => (
                  <motion.button
                    key={item.name}
                    onClick={() => handleNavigation(item.href)}
                    className={`w-full flex items-center space-x-4 p-4 rounded-xl transition-all duration-200 group ${
                      item.isActive 
                        ? 'bg-gradient-to-r from-blue-600/40 to-cyan-600/40 text-white border border-blue-400/60 shadow-lg' 
                        : 'hover:bg-slate-800/60 text-white hover:text-white'
                    }`}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ x: 4 }}
                  >
                    <div className={`p-2 rounded-lg ${
                      item.isActive 
                        ? 'bg-gradient-to-r from-blue-500 to-cyan-500' 
                        : 'bg-slate-700/60 group-hover:bg-blue-600/40'
                    } transition-all duration-200`}>
                      <item.icon className="w-5 h-5 text-white" />
                    </div>
                    <span className="font-semibold flex-1 text-left text-white">{item.name}</span>
                    <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-cyan-300" />
                  </motion.button>
                ))}

                {/* User-specific menu items when logged in */}
                {user && (
                  <>
                    <div className="border-t border-blue-500/30 my-4"></div>
                    {userMenuItems.map((item, index) => (
                      <motion.button
                        key={item.name}
                        onClick={() => handleNavigation(item.href)}
                        className={`w-full flex items-center space-x-4 p-4 rounded-xl transition-all duration-200 group ${
                          item.isActive
                            ? 'bg-gradient-to-r from-emerald-600/40 to-teal-600/40 text-white border border-emerald-400/60 shadow-lg'
                            : 'hover:bg-slate-800/60 text-white hover:text-white'
                        }`}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: (menuItems.length + index) * 0.1 }}
                        whileHover={{ x: 4 }}
                      >
                        <div className={`p-2 rounded-lg ${
                          item.isActive
                            ? 'bg-gradient-to-r from-emerald-500 to-teal-500'
                            : 'bg-slate-700/60 group-hover:bg-emerald-600/40'
                        } transition-all duration-200`}>
                          <item.icon className="w-5 h-5 text-white" />
                        </div>
                        <span className="font-semibold flex-1 text-left text-white">{item.name}</span>
                        <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-cyan-300" />
                      </motion.button>
                    ))}
                  </>
                )}
              </div>

              {/* User Profile Section or CTA Section */}
              <div className="p-6 mt-auto border-t border-blue-500/30 bg-slate-800/20 backdrop-blur-sm">
                {loading ? (
                  <div className="flex items-center justify-center py-4">
                    <Loader2 className="w-6 h-6 animate-spin text-blue-400" />
                    <span className="ml-2 text-blue-200">Loading...</span>
                  </div>
                ) : user ? (
                  /* User Profile Section */
                  <>
                    {/* User Info Header */}
                    <div className="bg-gradient-to-r from-blue-600/30 to-emerald-600/30 rounded-xl p-4 mb-4 border border-blue-400/40">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-full flex items-center justify-center">
                          <User className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <p className="text-white font-semibold text-sm">
                            {profile?.full_name || user.email?.split('@')[0] || 'User'}
                          </p>
                          <p className="text-blue-200 text-xs">{user.email}</p>
                          {balance && (
                            <p className="text-emerald-400 text-xs font-bold mt-1">
                              {formatBalance(balance.balance_cents, balance.currency)}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Logout Button */}
                    <motion.button
                      onClick={handleLogout}
                      className="w-full border border-red-400/50 text-red-300 hover:text-red-200 hover:border-red-300 font-semibold py-3 rounded-xl transition-all duration-300 mb-3"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <span className="flex items-center justify-center space-x-2">
                        <LogOut className="w-4 h-4" />
                        <span>Logout</span>
                      </span>
                    </motion.button>

                    {/* Quick Action Button */}
                    <motion.button
                      onClick={() => handleNavigation('#plans')}
                      className="w-full bg-gradient-to-r from-emerald-500 to-green-400 hover:from-emerald-400 hover:to-green-300 text-white font-bold py-4 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/25"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <span className="flex items-center justify-center space-x-2">
                        <span>Browse Plans</span>
                        <ArrowRight className="w-5 h-5" />
                      </span>
                    </motion.button>
                  </>
                ) : (
                  /* Login/Signup Section */
                  <>
                    <motion.button
                      onClick={() => handleNavigation('#auth')}
                      className="w-full border border-blue-400/50 text-blue-200 hover:text-white hover:border-blue-300 font-semibold py-3 rounded-xl transition-all duration-300 mb-3"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <span className="flex items-center justify-center space-x-2">
                        <User className="w-4 h-4" />
                        <span>Login / Sign Up</span>
                      </span>
                    </motion.button>
                    <motion.button
                      onClick={() => handleNavigation('#auth')}
                      className="w-full bg-gradient-to-r from-emerald-500 to-green-400 hover:from-emerald-400 hover:to-green-300 text-white font-bold py-4 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/25"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <span className="flex items-center justify-center space-x-2">
                        <span>Get Connected</span>
                        <ArrowRight className="w-5 h-5" />
                      </span>
                    </motion.button>
                  </>
                )}

                {/* Trust indicator - only show when not logged in */}
                {!user && (
                  <div className="mt-4 text-center">
                    <p className="text-xs text-white font-medium">Trusted by 2M+ users worldwide</p>
                    <div className="flex justify-center space-x-1 mt-2">
                      {[...Array(5)].map((_, i) => (
                        <motion.div
                          key={i}
                          className="w-1 h-1 bg-emerald-400 rounded-full"
                          animate={{ opacity: [1, 0.3, 1] }}
                          transition={{ duration: 1, delay: i * 0.2, repeat: Infinity }}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default MobileNav;