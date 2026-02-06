import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Smartphone, 
  ArrowRight, 
  Check, 
  X, 
  Search,
  Filter,
  Globe,
  Wifi,
  Shield,
  Zap,
  AlertTriangle,
  HelpCircle,
  CheckCircle,
  Settings,
  Download
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import DynamicNavbar from './dynamic-navbar';
import MobileNav from './mobile-nav';
import Footer from './footer';

const DeviceCompatibilityPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('All');

  const compatibleDevices = [
    // iPhone
    { brand: 'Apple', model: 'iPhone 15 Pro Max', year: '2023', compatible: true, notes: 'Full eSIM support' },
    { brand: 'Apple', model: 'iPhone 15 Pro', year: '2023', compatible: true, notes: 'Full eSIM support' },
    { brand: 'Apple', model: 'iPhone 15 Plus', year: '2023', compatible: true, notes: 'Full eSIM support' },
    { brand: 'Apple', model: 'iPhone 15', year: '2023', compatible: true, notes: 'Full eSIM support' },
    { brand: 'Apple', model: 'iPhone 14 Pro Max', year: '2022', compatible: true, notes: 'Full eSIM support' },
    { brand: 'Apple', model: 'iPhone 14 Pro', year: '2022', compatible: true, notes: 'Full eSIM support' },
    { brand: 'Apple', model: 'iPhone 14 Plus', year: '2022', compatible: true, notes: 'Full eSIM support' },
    { brand: 'Apple', model: 'iPhone 14', year: '2022', compatible: true, notes: 'Full eSIM support' },
    { brand: 'Apple', model: 'iPhone 13 Pro Max', year: '2021', compatible: true, notes: 'Full eSIM support' },
    { brand: 'Apple', model: 'iPhone 13 Pro', year: '2021', compatible: true, notes: 'Full eSIM support' },
    { brand: 'Apple', model: 'iPhone 13 mini', year: '2021', compatible: true, notes: 'Full eSIM support' },
    { brand: 'Apple', model: 'iPhone 13', year: '2021', compatible: true, notes: 'Full eSIM support' },
    { brand: 'Apple', model: 'iPhone 12 Pro Max', year: '2020', compatible: true, notes: 'Full eSIM support' },
    { brand: 'Apple', model: 'iPhone 12 Pro', year: '2020', compatible: true, notes: 'Full eSIM support' },
    { brand: 'Apple', model: 'iPhone 12 mini', year: '2020', compatible: true, notes: 'Full eSIM support' },
    { brand: 'Apple', model: 'iPhone 12', year: '2020', compatible: true, notes: 'Full eSIM support' },
    { brand: 'Apple', model: 'iPhone SE (3rd gen)', year: '2022', compatible: true, notes: 'Full eSIM support' },
    { brand: 'Apple', model: 'iPhone 11 Pro Max', year: '2019', compatible: true, notes: 'Full eSIM support' },
    { brand: 'Apple', model: 'iPhone 11 Pro', year: '2019', compatible: true, notes: 'Full eSIM support' },
    { brand: 'Apple', model: 'iPhone 11', year: '2019', compatible: true, notes: 'Full eSIM support' },
    { brand: 'Apple', model: 'iPhone XS Max', year: '2018', compatible: true, notes: 'Full eSIM support' },
    { brand: 'Apple', model: 'iPhone XS', year: '2018', compatible: true, notes: 'Full eSIM support' },
    { brand: 'Apple', model: 'iPhone XR', year: '2018', compatible: true, notes: 'Full eSIM support' },

    // Samsung
    { brand: 'Samsung', model: 'Galaxy S24 Ultra', year: '2024', compatible: true, notes: 'Full eSIM support' },
    { brand: 'Samsung', model: 'Galaxy S24+', year: '2024', compatible: true, notes: 'Full eSIM support' },
    { brand: 'Samsung', model: 'Galaxy S24', year: '2024', compatible: true, notes: 'Full eSIM support' },
    { brand: 'Samsung', model: 'Galaxy S23 Ultra', year: '2023', compatible: true, notes: 'Full eSIM support' },
    { brand: 'Samsung', model: 'Galaxy S23+', year: '2023', compatible: true, notes: 'Full eSIM support' },
    { brand: 'Samsung', model: 'Galaxy S23', year: '2023', compatible: true, notes: 'Full eSIM support' },
    { brand: 'Samsung', model: 'Galaxy S22 Ultra', year: '2022', compatible: true, notes: 'Full eSIM support' },
    { brand: 'Samsung', model: 'Galaxy S22+', year: '2022', compatible: true, notes: 'Full eSIM support' },
    { brand: 'Samsung', model: 'Galaxy S22', year: '2022', compatible: true, notes: 'Full eSIM support' },
    { brand: 'Samsung', model: 'Galaxy S21 Ultra', year: '2021', compatible: true, notes: 'Full eSIM support' },
    { brand: 'Samsung', model: 'Galaxy S21+', year: '2021', compatible: true, notes: 'Full eSIM support' },
    { brand: 'Samsung', model: 'Galaxy S21', year: '2021', compatible: true, notes: 'Full eSIM support' },
    { brand: 'Samsung', model: 'Galaxy S20 Ultra', year: '2020', compatible: true, notes: 'Full eSIM support' },
    { brand: 'Samsung', model: 'Galaxy S20+', year: '2020', compatible: true, notes: 'Full eSIM support' },
    { brand: 'Samsung', model: 'Galaxy S20', year: '2020', compatible: true, notes: 'Full eSIM support' },
    { brand: 'Samsung', model: 'Galaxy Note 20 Ultra', year: '2020', compatible: true, notes: 'Full eSIM support' },
    { brand: 'Samsung', model: 'Galaxy Note 20', year: '2020', compatible: true, notes: 'Full eSIM support' },
    { brand: 'Samsung', model: 'Galaxy Z Fold 5', year: '2023', compatible: true, notes: 'Full eSIM support' },
    { brand: 'Samsung', model: 'Galaxy Z Flip 5', year: '2023', compatible: true, notes: 'Full eSIM support' },
    { brand: 'Samsung', model: 'Galaxy Z Fold 4', year: '2022', compatible: true, notes: 'Full eSIM support' },
    { brand: 'Samsung', model: 'Galaxy Z Flip 4', year: '2022', compatible: true, notes: 'Full eSIM support' },

    // Google Pixel
    { brand: 'Google', model: 'Pixel 8 Pro', year: '2023', compatible: true, notes: 'Full eSIM support' },
    { brand: 'Google', model: 'Pixel 8', year: '2023', compatible: true, notes: 'Full eSIM support' },
    { brand: 'Google', model: 'Pixel 7a', year: '2023', compatible: true, notes: 'Full eSIM support' },
    { brand: 'Google', model: 'Pixel 7 Pro', year: '2022', compatible: true, notes: 'Full eSIM support' },
    { brand: 'Google', model: 'Pixel 7', year: '2022', compatible: true, notes: 'Full eSIM support' },
    { brand: 'Google', model: 'Pixel 6a', year: '2022', compatible: true, notes: 'Full eSIM support' },
    { brand: 'Google', model: 'Pixel 6 Pro', year: '2021', compatible: true, notes: 'Full eSIM support' },
    { brand: 'Google', model: 'Pixel 6', year: '2021', compatible: true, notes: 'Full eSIM support' },
    { brand: 'Google', model: 'Pixel 5a', year: '2021', compatible: true, notes: 'Full eSIM support' },
    { brand: 'Google', model: 'Pixel 5', year: '2020', compatible: true, notes: 'Full eSIM support' },
    { brand: 'Google', model: 'Pixel 4a (5G)', year: '2020', compatible: true, notes: 'Full eSIM support' },
    { brand: 'Google', model: 'Pixel 4a', year: '2020', compatible: true, notes: 'Full eSIM support' },
    { brand: 'Google', model: 'Pixel 4 XL', year: '2019', compatible: true, notes: 'Full eSIM support' },
    { brand: 'Google', model: 'Pixel 4', year: '2019', compatible: true, notes: 'Full eSIM support' },
    { brand: 'Google', model: 'Pixel 3a XL', year: '2019', compatible: true, notes: 'Full eSIM support' },
    { brand: 'Google', model: 'Pixel 3a', year: '2019', compatible: true, notes: 'Full eSIM support' },
    { brand: 'Google', model: 'Pixel 3 XL', year: '2018', compatible: true, notes: 'Full eSIM support' },
    { brand: 'Google', model: 'Pixel 3', year: '2018', compatible: true, notes: 'Full eSIM support' },

    // Other brands
    { brand: 'OnePlus', model: 'OnePlus 12', year: '2024', compatible: true, notes: 'Full eSIM support' },
    { brand: 'OnePlus', model: 'OnePlus 11', year: '2023', compatible: true, notes: 'Full eSIM support' },
    { brand: 'OnePlus', model: 'OnePlus 10 Pro', year: '2022', compatible: true, notes: 'Full eSIM support' },
    { brand: 'Xiaomi', model: 'Xiaomi 14 Ultra', year: '2024', compatible: true, notes: 'Full eSIM support' },
    { brand: 'Xiaomi', model: 'Xiaomi 13 Pro', year: '2023', compatible: true, notes: 'Full eSIM support' },
    { brand: 'Huawei', model: 'P50 Pro', year: '2021', compatible: true, notes: 'Limited regions' },
    { brand: 'Motorola', model: 'Edge 40 Pro', year: '2023', compatible: true, notes: 'Full eSIM support' },
    { brand: 'Sony', model: 'Xperia 1 V', year: '2023', compatible: true, notes: 'Full eSIM support' },
  ];

  const brands = ['All', ...Array.from(new Set(compatibleDevices.map(device => device.brand)))];

  const filteredDevices = compatibleDevices.filter(device => {
    const matchesSearch = device.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         device.brand.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesBrand = selectedBrand === 'All' || device.brand === selectedBrand;
    return matchesSearch && matchesBrand;
  });

  const stats = [
    { number: "200+", label: "Compatible Devices", icon: <Smartphone className="w-6 h-6" /> },
    { number: "15+", label: "Major Brands", icon: <Globe className="w-6 h-6" /> },
    { number: "2018+", label: "From Year", icon: <CheckCircle className="w-6 h-6" /> },
    { number: "100%", label: "eSIM Ready", icon: <Zap className="w-6 h-6" /> }
  ];

  const requirements = [
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: "eSIM Hardware Support",
      description: "Your device must have built-in eSIM capability. Most flagship phones from 2018 onwards support eSIM technology."
    },
    {
      icon: <Settings className="w-8 h-8" />,
      title: "Latest Software Version",
      description: "Ensure your device is running the latest iOS, Android, or manufacturer software version for optimal eSIM performance."
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Carrier Unlocked",
      description: "Your device must be unlocked and not restricted to a specific carrier network to use eSIM G services."
    },
    {
      icon: <Wifi className="w-8 h-8" />,
      title: "Internet Connection",
      description: "A stable Wi-Fi or cellular connection is required during the eSIM activation process."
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
              <DynamicNavbar currentPage="compatibility" />
            </div>

            <MobileNav currentPage="compatibility" />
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
              <Smartphone className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                Device Compatibility
              </span>
            </h1>
            <p className="text-xl text-cyan-200 max-w-4xl mx-auto leading-relaxed">
              Check if your device supports eSIM G connectivity and discover the full list of compatible smartphones and tablets.
            </p>
            <p className="text-xl text-cyan-200 max-w-4xl mx-auto leading-relaxed mt-4">
              Most modern devices from 2018 onwards support eSIM technology, giving you instant access to global connectivity.
            </p>
          </motion.div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-gradient-to-br from-slate-900/90 to-blue-900/90 backdrop-blur-sm border border-blue-700/30 rounded-2xl p-6 text-center hover:border-blue-500/50 transition-all duration-300"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-emerald-500 to-cyan-500 rounded-xl mb-4">
                  {stat.icon}
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">{stat.number}</h3>
                <p className="text-cyan-200">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Requirements Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">eSIM Requirements</h2>
            <p className="text-xl text-cyan-200 max-w-3xl mx-auto">
              What you need to use eSIM G services
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {requirements.map((requirement, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-gradient-to-br from-slate-900/90 to-blue-900/90 backdrop-blur-sm border border-blue-700/30 rounded-2xl p-8 hover:border-blue-500/50 transition-all duration-300"
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-2xl flex items-center justify-center">
                    {requirement.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-3">{requirement.title}</h3>
                    <p className="text-cyan-200 leading-relaxed">
                      {requirement.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Device Search and Filter */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Compatible Devices</h2>
            <p className="text-xl text-cyan-200 max-w-3xl mx-auto">
              Search for your device to confirm eSIM compatibility
            </p>
          </motion.div>

          {/* Search and Filter Controls */}
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-blue-400" />
              <input
                type="text"
                placeholder="Search for your device..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-slate-800/50 border border-blue-700/30 rounded-xl text-white placeholder-blue-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all"
              />
            </div>
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-blue-400" />
              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="pl-12 pr-8 py-3 bg-slate-800/50 border border-blue-700/30 rounded-xl text-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all appearance-none cursor-pointer"
              >
                {brands.map(brand => (
                  <option key={brand} value={brand}>{brand}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Device List */}
          <div className="bg-gradient-to-br from-slate-900/90 to-blue-900/90 backdrop-blur-sm border border-blue-700/30 rounded-2xl overflow-hidden">
            <div className="p-6 border-b border-blue-700/30">
              <p className="text-cyan-200">
                Showing <span className="text-emerald-400 font-bold">{filteredDevices.length}</span> compatible devices
              </p>
            </div>
            
            <div className="max-h-96 overflow-y-auto">
              {filteredDevices.map((device, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.02 }}
                  className="flex items-center justify-between p-4 border-b border-blue-700/20 last:border-b-0 hover:bg-blue-600/10 transition-all duration-200"
                >
                  <div className="flex items-center space-x-4">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      device.compatible ? 'bg-emerald-500' : 'bg-red-500'
                    }`}>
                      {device.compatible ? (
                        <Check className="w-5 h-5 text-white" />
                      ) : (
                        <X className="w-5 h-5 text-white" />
                      )}
                    </div>
                    <div>
                      <h3 className="text-white font-semibold">{device.brand} {device.model}</h3>
                      <p className="text-cyan-200 text-sm">{device.year} • {device.notes}</p>
                    </div>
                  </div>
                  <Badge className={`${
                    device.compatible 
                      ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' 
                      : 'bg-red-500/20 text-red-400 border-red-500/30'
                  }`}>
                    {device.compatible ? 'Compatible' : 'Not Compatible'}
                  </Badge>
                </motion.div>
              ))}
            </div>
          </div>

          {filteredDevices.length === 0 && (
            <div className="text-center py-12">
              <AlertTriangle className="w-16 h-16 text-yellow-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">No devices found</h3>
              <p className="text-cyan-200">Try adjusting your search terms or filter settings</p>
            </div>
          )}
        </div>
      </section>

      {/* How to Check Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-gradient-to-br from-slate-900/90 to-blue-900/90 backdrop-blur-sm border border-blue-700/30 rounded-2xl p-8 md:p-12"
          >
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-sky-500 to-blue-500 rounded-2xl mb-6">
                <Settings className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">How to Check eSIM Support</h2>
              <p className="text-xl text-cyan-200 max-w-3xl mx-auto">
                Quick steps to verify if your device supports eSIM technology
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <div className="bg-blue-600/20 rounded-xl p-6 border border-blue-500/30">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">1</div>
                  <h3 className="text-lg font-bold text-white">iPhone Users</h3>
                </div>
                <p className="text-cyan-200 text-sm mb-3">Go to Settings &gt; General &gt; About</p>
                <p className="text-cyan-200 text-sm">Look for "Digital SIM" or check if you see "Available SIMs" section</p>
              </div>
              
              <div className="bg-emerald-600/20 rounded-xl p-6 border border-emerald-500/30">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center text-white font-bold">2</div>
                  <h3 className="text-lg font-bold text-white">Android Users</h3>
                </div>
                <p className="text-cyan-200 text-sm mb-3">Go to Settings &gt; Connections &gt; SIM card manager</p>
                <p className="text-cyan-200 text-sm">Look for "Add mobile plan" or "Add eSIM" option</p>
              </div>
            </div>
          </motion.div>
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
              <CheckCircle className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Device Compatible?
            </h2>
            <p className="text-xl text-cyan-200 mb-8 max-w-2xl mx-auto">
              Great! Your device is ready for eSIM G. Choose your perfect plan and get connected in minutes.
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

export default DeviceCompatibilityPage;