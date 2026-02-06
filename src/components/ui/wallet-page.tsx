import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Wallet, 
  CreditCard, 
  Plus, 
  ArrowUpRight, 
  ArrowDownLeft,
  DollarSign,
  History,
  RefreshCw,
  AlertCircle,
  CheckCircle,
  Loader2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import DynamicNavbar from './dynamic-navbar';
import MobileNav from './mobile-nav';
import Footer from './footer';
import { useAuth } from '@/hooks/useAuth';

const WalletPage: React.FC = () => {
  const { user, balance, loading, refreshBalance } = useAuth();
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [showAddFunds, setShowAddFunds] = useState(false);

  const formatBalance = (balanceCents: number, currency: string = 'USD'): string => {
    const amount = balanceCents / 100;
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(amount);
  };

  const handleRefreshBalance = async () => {
    setIsRefreshing(true);
    await refreshBalance();
    setTimeout(() => setIsRefreshing(false), 1000);
  };

  // Mock transaction data
  const transactions = [
    {
      id: '1',
      type: 'purchase',
      description: 'Global Pro Elite - 15GB',
      amount: -4500,
      currency: 'USD',
      date: '2024-01-15T10:30:00Z',
      status: 'completed'
    },
    {
      id: '2',
      type: 'deposit',
      description: 'Wallet Top-up',
      amount: 10000,
      currency: 'USD',
      date: '2024-01-14T15:20:00Z',
      status: 'completed'
    },
    {
      id: '3',
      type: 'purchase',
      description: 'Europe Explorer - 5GB',
      amount: -1200,
      currency: 'USD',
      date: '2024-01-12T09:15:00Z',
      status: 'completed'
    }
  ];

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
              <DynamicNavbar currentPage="wallet" />
            </div>

            <MobileNav currentPage="wallet" />
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="pt-32 pb-16 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-emerald-500 to-green-400 rounded-2xl mb-6">
              <Wallet className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
              <span className="bg-gradient-to-r from-emerald-400 via-green-400 to-teal-400 bg-clip-text text-transparent">
                My Wallet
              </span>
            </h1>
            <p className="text-xl text-cyan-200 max-w-3xl mx-auto">
              Manage your balance and view transaction history
            </p>
          </motion.div>

          {/* Wallet Overview */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            {/* Balance Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-2 bg-gradient-to-br from-slate-900/90 to-blue-900/90 backdrop-blur-sm border border-blue-700/30 rounded-2xl p-8"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-white">Current Balance</h2>
                <Button
                  onClick={handleRefreshBalance}
                  disabled={isRefreshing}
                  className="bg-blue-600/20 text-blue-200 hover:bg-blue-600/30 border border-blue-500/30"
                >
                  <RefreshCw className={`w-4 h-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
                  Refresh
                </Button>
              </div>

              <div className="text-center mb-8">
                <div className="text-5xl font-bold text-white mb-2">
                  {balance ? formatBalance(balance.balance_cents, balance.currency) : '$0.00'}
                </div>
                <p className="text-cyan-200">Available Balance</p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  onClick={() => setShowAddFunds(true)}
                  className="flex-1 bg-gradient-to-r from-emerald-500 to-green-400 text-white font-bold py-3 rounded-xl"
                >
                  <Plus className="w-5 h-5 mr-2" />
                  Add Funds
                </Button>
                <Button
                  onClick={() => window.location.hash = 'plans'}
                  className="flex-1 border border-blue-500/50 text-blue-200 hover:bg-blue-600/20 py-3 rounded-xl"
                >
                  <CreditCard className="w-5 h-5 mr-2" />
                  Buy eSIM
                </Button>
              </div>
            </motion.div>

            {/* Quick Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-6"
            >
              <div className="bg-gradient-to-br from-slate-900/90 to-blue-900/90 backdrop-blur-sm border border-blue-700/30 rounded-2xl p-6">
                <h3 className="text-lg font-bold text-white mb-4">This Month</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-cyan-200">Spent</span>
                    <span className="text-red-400 font-semibold">$57.00</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-cyan-200">Added</span>
                    <span className="text-emerald-400 font-semibold">$100.00</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-cyan-200">Transactions</span>
                    <span className="text-white font-semibold">3</span>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-slate-900/90 to-blue-900/90 backdrop-blur-sm border border-blue-700/30 rounded-2xl p-6">
                <h3 className="text-lg font-bold text-white mb-4">Payment Methods</h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3 p-3 bg-slate-800/30 rounded-xl">
                    <CreditCard className="w-5 h-5 text-blue-400" />
                    <div>
                      <p className="text-white text-sm">•••• 4242</p>
                      <p className="text-cyan-200 text-xs">Default</p>
                    </div>
                  </div>
                  <Button
                    className="w-full border border-dashed border-blue-500/50 text-blue-200 hover:bg-blue-600/20"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Payment Method
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Transaction History */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-gradient-to-br from-slate-900/90 to-blue-900/90 backdrop-blur-sm border border-blue-700/30 rounded-2xl p-8"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white flex items-center">
                <History className="w-6 h-6 mr-3" />
                Transaction History
              </h2>
              <Button className="bg-blue-600/20 text-blue-200 hover:bg-blue-600/30 border border-blue-500/30">
                View All
              </Button>
            </div>

            <div className="space-y-4">
              {transactions.map((transaction) => (
                <div
                  key={transaction.id}
                  className="flex items-center justify-between p-4 bg-slate-800/30 rounded-xl hover:bg-slate-800/50 transition-all duration-200"
                >
                  <div className="flex items-center space-x-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      transaction.type === 'purchase' 
                        ? 'bg-red-500/20 text-red-400' 
                        : 'bg-emerald-500/20 text-emerald-400'
                    }`}>
                      {transaction.type === 'purchase' ? (
                        <ArrowUpRight className="w-5 h-5" />
                      ) : (
                        <ArrowDownLeft className="w-5 h-5" />
                      )}
                    </div>
                    <div>
                      <p className="text-white font-semibold">{transaction.description}</p>
                      <p className="text-cyan-200 text-sm">
                        {new Date(transaction.date).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`font-bold ${
                      transaction.amount > 0 ? 'text-emerald-400' : 'text-red-400'
                    }`}>
                      {transaction.amount > 0 ? '+' : ''}
                      {formatBalance(Math.abs(transaction.amount), transaction.currency)}
                    </p>
                    <Badge className={`${
                      transaction.status === 'completed' 
                        ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' 
                        : 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'
                    }`}>
                      {transaction.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Add Funds Modal */}
          {showAddFunds && (
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-slate-900/95 backdrop-blur-xl border border-blue-700/50 rounded-2xl p-8 max-w-md w-full"
              >
                <h3 className="text-2xl font-bold text-white mb-6">Add Funds</h3>
                <div className="space-y-4 mb-6">
                  <div>
                    <label className="block text-cyan-200 text-sm font-medium mb-2">
                      Amount
                    </label>
                    <input
                      type="number"
                      placeholder="0.00"
                      className="w-full px-4 py-3 bg-slate-800/50 border border-blue-700/30 rounded-xl text-white placeholder-blue-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all"
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {[25, 50, 100].map((amount) => (
                      <Button
                        key={amount}
                        className="border border-blue-500/50 text-blue-200 hover:bg-blue-600/20"
                      >
                        ${amount}
                      </Button>
                    ))}
                  </div>
                </div>
                <div className="flex space-x-3">
                  <Button
                    onClick={() => setShowAddFunds(false)}
                    className="flex-1 border border-gray-500 text-gray-300"
                  >
                    Cancel
                  </Button>
                  <Button
                    className="flex-1 bg-gradient-to-r from-emerald-500 to-green-400 text-white"
                  >
                    Add Funds
                  </Button>
                </div>
              </motion.div>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default WalletPage;