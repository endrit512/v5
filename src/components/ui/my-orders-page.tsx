import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  ShoppingBag, 
  Calendar, 
  Globe, 
  Wifi, 
  Clock,
  CheckCircle,
  AlertCircle,
  Download,
  RefreshCw,
  Filter,
  Search,
  Eye,
  Loader2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import DynamicNavbar from './dynamic-navbar';
import MobileNav from './mobile-nav';
import Footer from './footer';
import { useAuth } from '@/hooks/useAuth';

const MyOrdersPage: React.FC = () => {
  const { user, loading } = useAuth();
  const [orders, setOrders] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState<any>(null);

  // Mock orders data
  const mockOrders = [
    {
      id: 'ESG-2024-001',
      plan_name: 'Global Pro Elite',
      data_amount: '15GB',
      validity_period: '30 days',
      coverage_region: 'Global',
      total_price_cents: 4500,
      currency: 'USD',
      status: 'completed',
      payment_status: 'completed',
      created_at: '2024-01-15T10:30:00Z',
      completed_at: '2024-01-15T10:31:00Z',
      features: ['5G+ Ready', 'Instant Activation', 'Global Coverage', 'VIP Support', 'Multi-Device', 'VPN Included']
    },
    {
      id: 'ESG-2024-002',
      plan_name: 'Europe Explorer',
      data_amount: '5GB',
      validity_period: '15 days',
      coverage_region: 'Europe',
      total_price_cents: 1200,
      currency: 'USD',
      status: 'completed',
      payment_status: 'completed',
      created_at: '2024-01-12T09:15:00Z',
      completed_at: '2024-01-12T09:16:00Z',
      features: ['5G Ready', 'Instant Activation', 'EU Coverage', 'Data Rollover', 'Hotspot Sharing']
    },
    {
      id: 'ESG-2024-003',
      plan_name: 'Asia Adventure',
      data_amount: '5GB',
      validity_period: '15 days',
      coverage_region: 'Asia',
      total_price_cents: 1600,
      currency: 'USD',
      status: 'processing',
      payment_status: 'completed',
      created_at: '2024-01-20T14:22:00Z',
      features: ['5G Ready', 'Instant Activation', 'Asia Coverage', 'Data Rollover', 'Hotspot Sharing']
    }
  ];

  useEffect(() => {
    // Simulate loading orders
    setTimeout(() => {
      setOrders(mockOrders);
      setIsLoading(false);
    }, 1000);
  }, []);

  const formatPrice = (priceCents: number, currency: string = 'USD'): string => {
    const amount = priceCents / 100;
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(amount);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
      case 'processing':
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'failed':
        return 'bg-red-500/20 text-red-400 border-red-500/30';
      default:
        return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-4 h-4" />;
      case 'processing':
        return <RefreshCw className="w-4 h-4 animate-spin" />;
      case 'failed':
        return <AlertCircle className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  if (loading || isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 flex items-center justify-center">
        <div className="flex items-center space-x-3 text-white">
          <Loader2 className="w-8 h-8 animate-spin" />
          <span className="text-xl">Loading orders...</span>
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
              <DynamicNavbar currentPage="my-orders" />
            </div>

            <MobileNav currentPage="my-orders" />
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
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl mb-6">
              <ShoppingBag className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
              <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                My Orders
              </span>
            </h1>
            <p className="text-xl text-cyan-200 max-w-3xl mx-auto">
              View and manage your eSIM purchases and activations
            </p>
          </motion.div>

          {/* Orders Summary */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-gradient-to-br from-slate-900/90 to-blue-900/90 backdrop-blur-sm border border-blue-700/30 rounded-2xl p-6 text-center"
            >
              <h3 className="text-2xl font-bold text-emerald-400 mb-2">{orders.length}</h3>
              <p className="text-cyan-200">Total Orders</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-gradient-to-br from-slate-900/90 to-blue-900/90 backdrop-blur-sm border border-blue-700/30 rounded-2xl p-6 text-center"
            >
              <h3 className="text-2xl font-bold text-blue-400 mb-2">
                {orders.filter(o => o.status === 'completed').length}
              </h3>
              <p className="text-cyan-200">Completed</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-gradient-to-br from-slate-900/90 to-blue-900/90 backdrop-blur-sm border border-blue-700/30 rounded-2xl p-6 text-center"
            >
              <h3 className="text-2xl font-bold text-cyan-400 mb-2">
                {orders.reduce((sum, order) => sum + order.total_price_cents, 0) / 100}
              </h3>
              <p className="text-cyan-200">Total Spent ($)</p>
            </motion.div>
          </div>

          {/* Orders List */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-gradient-to-br from-slate-900/90 to-blue-900/90 backdrop-blur-sm border border-blue-700/30 rounded-2xl p-8"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white">Order History</h2>
              <div className="flex space-x-3">
                <Button className="bg-blue-600/20 text-blue-200 hover:bg-blue-600/30 border border-blue-500/30">
                  <Filter className="w-4 h-4 mr-2" />
                  Filter
                </Button>
                <Button className="bg-blue-600/20 text-blue-200 hover:bg-blue-600/30 border border-blue-500/30">
                  <Search className="w-4 h-4 mr-2" />
                  Search
                </Button>
              </div>
            </div>

            <div className="space-y-4">
              {orders.map((order, index) => (
                <motion.div
                  key={order.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="bg-slate-800/30 rounded-xl p-6 hover:bg-slate-800/50 transition-all duration-200"
                >
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between space-y-4 lg:space-y-0">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-3">
                        <h3 className="text-xl font-bold text-white">{order.plan_name}</h3>
                        <Badge className={getStatusColor(order.status)}>
                          {getStatusIcon(order.status)}
                          <span className="ml-1 capitalize">{order.status}</span>
                        </Badge>
                      </div>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                        <div className="flex items-center space-x-2">
                          <Wifi className="w-4 h-4 text-blue-400" />
                          <span className="text-cyan-200 text-sm">{order.data_amount}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Clock className="w-4 h-4 text-sky-400" />
                          <span className="text-cyan-200 text-sm">{order.validity_period}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Globe className="w-4 h-4 text-emerald-400" />
                          <span className="text-cyan-200 text-sm">{order.coverage_region}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Calendar className="w-4 h-4 text-yellow-400" />
                          <span className="text-cyan-200 text-sm">
                            {new Date(order.created_at).toLocaleDateString()}
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {order.features.slice(0, 3).map((feature: string, idx: number) => (
                          <Badge key={idx} className="bg-blue-600/20 text-blue-300 border-blue-500/30 text-xs">
                            {feature}
                          </Badge>
                        ))}
                        {order.features.length > 3 && (
                          <Badge className="bg-gray-600/20 text-gray-300 border-gray-500/30 text-xs">
                            +{order.features.length - 3} more
                          </Badge>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-col lg:items-end space-y-3">
                      <div className="text-right">
                        <p className="text-2xl font-bold text-white">
                          {formatPrice(order.total_price_cents, order.currency)}
                        </p>
                        <p className="text-cyan-200 text-sm">Order #{order.id}</p>
                      </div>
                      
                      <div className="flex space-x-2">
                        <Button
                          onClick={() => setSelectedOrder(order)}
                          className="bg-blue-600/20 text-blue-200 hover:bg-blue-600/30 border border-blue-500/30"
                        >
                          <Eye className="w-4 h-4 mr-2" />
                          View
                        </Button>
                        {order.status === 'completed' && (
                          <Button className="bg-emerald-600/20 text-emerald-200 hover:bg-emerald-600/30 border border-emerald-500/30">
                            <Download className="w-4 h-4 mr-2" />
                            QR Code
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {orders.length === 0 && (
              <div className="text-center py-12">
                <ShoppingBag className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">No orders yet</h3>
                <p className="text-cyan-200 mb-6">Start your journey by purchasing your first eSIM plan</p>
                <Button
                  onClick={() => window.location.hash = 'plans'}
                  className="bg-gradient-to-r from-blue-500 to-emerald-500 text-white px-6 py-3 rounded-xl"
                >
                  Browse Plans
                </Button>
              </div>
            )}
          </motion.div>

          {/* Order Detail Modal */}
          {selectedOrder && (
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-slate-900/95 backdrop-blur-xl border border-blue-700/50 rounded-2xl p-8 max-w-2xl w-full max-h-[80vh] overflow-y-auto"
              >
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-bold text-white">Order Details</h3>
                  <Button
                    onClick={() => setSelectedOrder(null)}
                    className="text-gray-400 hover:text-white"
                  >
                    ×
                  </Button>
                </div>

                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-cyan-200 text-sm">Order ID</p>
                      <p className="text-white font-semibold">{selectedOrder.id}</p>
                    </div>
                    <div>
                      <p className="text-cyan-200 text-sm">Status</p>
                      <Badge className={getStatusColor(selectedOrder.status)}>
                        {getStatusIcon(selectedOrder.status)}
                        <span className="ml-1 capitalize">{selectedOrder.status}</span>
                      </Badge>
                    </div>
                  </div>

                  <div>
                    <p className="text-cyan-200 text-sm mb-2">Plan Details</p>
                    <div className="bg-slate-800/30 rounded-xl p-4">
                      <h4 className="text-white font-bold text-lg mb-2">{selectedOrder.plan_name}</h4>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-cyan-200 text-sm">Data</p>
                          <p className="text-white">{selectedOrder.data_amount}</p>
                        </div>
                        <div>
                          <p className="text-cyan-200 text-sm">Validity</p>
                          <p className="text-white">{selectedOrder.validity_period}</p>
                        </div>
                        <div>
                          <p className="text-cyan-200 text-sm">Region</p>
                          <p className="text-white">{selectedOrder.coverage_region}</p>
                        </div>
                        <div>
                          <p className="text-cyan-200 text-sm">Price</p>
                          <p className="text-white font-bold">
                            {formatPrice(selectedOrder.total_price_cents, selectedOrder.currency)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <p className="text-cyan-200 text-sm mb-2">Features</p>
                    <div className="flex flex-wrap gap-2">
                      {selectedOrder.features.map((feature: string, idx: number) => (
                        <Badge key={idx} className="bg-blue-600/20 text-blue-300 border-blue-500/30">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {selectedOrder.status === 'completed' && (
                    <div className="flex space-x-3">
                      <Button className="flex-1 bg-gradient-to-r from-emerald-500 to-green-400 text-white">
                        <Download className="w-4 h-4 mr-2" />
                        Download QR Code
                      </Button>
                      <Button className="flex-1 border border-blue-500/50 text-blue-200 hover:bg-blue-600/20">
                        Contact Support
                      </Button>
                    </div>
                  )}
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

export default MyOrdersPage;