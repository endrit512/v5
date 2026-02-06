import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Globe, 
  Smartphone, 
  Wifi, 
  Zap, 
  Clock, 
  MapPin, 
  Check,
  ArrowRight,
  Filter,
  ChevronDown,
  Search,
  SlidersHorizontal,
  Star,
  Shield,
  Headphones,
  Users,
  Rocket,
  Crown,
  Award,
  TrendingUp,
  Activity,
  Database,
  Signal
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import DynamicNavbar from './dynamic-navbar';
import MobileNav from './mobile-nav';
import Footer from './footer';

interface Plan {
  id: string;
  name: string;
  data: string;
  validity: string;
  region: string;
  price: number;
  originalPrice?: number;
  description: string;
  features: string[];
  popular?: boolean;
  category: 'starter' | 'travel' | 'pro' | 'unlimited' | 'business' | 'student' | 'backpacker' | 'freelancer' | 'nomad' | 'family' | 'weekend';
  networkTier: 'premium' | 'standard' | 'basic';
  speedTier: '5G+' | '5G' | '4G+' | '4G';
  supportLevel: 'vip' | 'priority' | 'standard';
  activationTime: 'instant' | '5min' | '15min';
  dataRollover?: boolean;
  hotspotSharing?: boolean;
  multiDevice?: boolean;
  vpnIncluded?: boolean;
  roamingFree?: boolean;
  satisfaction?: number;
  userCount?: string;
}

const plans: Plan[] = [
  {
    id: 'global-starter-1gb',
    name: 'Global Starter',
    data: '1GB',
    validity: '7 days',
    region: 'Global',
    price: 9,
    originalPrice: 12,
    description: 'Perfect for quick trips with essential connectivity. Includes premium network access and instant activation.',
    features: ['5G Ready', 'Instant Activation', 'Global Coverage', 'Premium Networks'],
    category: 'starter',
    networkTier: 'standard',
    speedTier: '5G',
    supportLevel: 'standard',
    activationTime: 'instant',
    roamingFree: true,
    satisfaction: 4.2,
    userCount: '12K+'
  },
  {
    id: 'global-starter-3gb',
    name: 'Global Starter Plus',
    data: '3GB',
    validity: '7 days',
    region: 'Global',
    price: 16,
    originalPrice: 20,
    description: 'Enhanced starter plan with data rollover and hotspot sharing for moderate travelers.',
    features: ['5G Ready', 'Instant Activation', 'Global Coverage', 'Data Rollover', 'Hotspot Sharing'],
    category: 'starter',
    networkTier: 'premium',
    speedTier: '5G',
    supportLevel: 'standard',
    activationTime: 'instant',
    dataRollover: true,
    hotspotSharing: true,
    roamingFree: true,
    satisfaction: 4.4,
    userCount: '18K+'
  },
  {
    id: 'global-starter-5gb',
    name: 'Global Starter Pro',
    data: '5GB',
    validity: '15 days',
    region: 'Global',
    price: 24,
    originalPrice: 30,
    description: 'Professional starter with VPN included and multi-device support for extended stays.',
    features: ['5G+ Ready', 'Instant Activation', 'Global Coverage', 'VPN Included', 'Multi-Device'],
    category: 'starter',
    networkTier: 'premium',
    speedTier: '5G+',
    supportLevel: 'priority',
    activationTime: 'instant',
    dataRollover: true,
    hotspotSharing: true,
    multiDevice: true,
    vpnIncluded: true,
    roamingFree: true,
    satisfaction: 4.6,
    userCount: '25K+'
  },
  {
    id: 'europe-travel-1gb',
    name: 'Europe Essential',
    data: '1GB',
    validity: '7 days',
    region: 'Europe',
    price: 5,
    originalPrice: 7,
    description: 'Budget-friendly European coverage with premium network partnerships across 35+ countries.',
    features: ['5G Ready', 'Instant Activation', 'EU Coverage', 'Premium Networks'],
    category: 'travel',
    networkTier: 'standard',
    speedTier: '5G',
    supportLevel: 'standard',
    activationTime: 'instant',
    roamingFree: true,
    satisfaction: 4.3,
    userCount: '45K+'
  },
  {
    id: 'europe-travel-5gb',
    name: 'Europe Explorer',
    data: '5GB',
    validity: '15 days',
    region: 'Europe',
    price: 12,
    originalPrice: 16,
    description: 'Perfect for European adventures with data rollover and comprehensive coverage.',
    features: ['5G Ready', 'Instant Activation', 'EU Coverage', 'Data Rollover', 'Hotspot Sharing'],
    category: 'travel',
    networkTier: 'premium',
    speedTier: '5G',
    supportLevel: 'standard',
    activationTime: 'instant',
    dataRollover: true,
    hotspotSharing: true,
    roamingFree: true,
    satisfaction: 4.5,
    userCount: '67K+'
  },
  {
    id: 'europe-travel-10gb',
    name: 'Europe Business',
    data: '10GB',
    validity: '30 days',
    region: 'Europe',
    price: 20,
    originalPrice: 28,
    description: 'Business-grade European connectivity with VIP support and multi-device access.',
    features: ['5G+ Ready', 'Instant Activation', 'EU Coverage', 'VIP Support', 'Multi-Device', 'VPN Included'],
    category: 'travel',
    networkTier: 'premium',
    speedTier: '5G+',
    supportLevel: 'vip',
    activationTime: 'instant',
    dataRollover: true,
    hotspotSharing: true,
    multiDevice: true,
    vpnIncluded: true,
    roamingFree: true,
    satisfaction: 4.8,
    userCount: '34K+'
  },
  {
    id: 'asia-explorer-3gb',
    name: 'Asia Discovery',
    data: '3GB',
    validity: '10 days',
    region: 'Asia',
    price: 10,
    originalPrice: 14,
    description: 'Comprehensive Asian coverage with premium network partnerships and instant activation.',
    features: ['5G Ready', 'Instant Activation', 'Asia Coverage', 'Premium Networks'],
    category: 'travel',
    networkTier: 'premium',
    speedTier: '5G',
    supportLevel: 'standard',
    activationTime: 'instant',
    roamingFree: true,
    satisfaction: 4.4,
    userCount: '29K+'
  },
  {
    id: 'asia-explorer-5gb',
    name: 'Asia Adventure',
    data: '5GB',
    validity: '15 days',
    region: 'Asia',
    price: 16,
    originalPrice: 22,
    description: 'Enhanced Asian travel plan with data rollover and hotspot capabilities.',
    features: ['5G Ready', 'Instant Activation', 'Asia Coverage', 'Data Rollover', 'Hotspot Sharing'],
    category: 'travel',
    networkTier: 'premium',
    speedTier: '5G',
    supportLevel: 'priority',
    activationTime: 'instant',
    dataRollover: true,
    hotspotSharing: true,
    roamingFree: true,
    satisfaction: 4.6,
    userCount: '41K+'
  },
  {
    id: 'asia-explorer-10gb',
    name: 'Asia Professional',
    data: '10GB',
    validity: '30 days',
    region: 'Asia',
    price: 26,
    originalPrice: 35,
    description: 'Professional Asian connectivity with VPN, multi-device support, and VIP assistance.',
    features: ['5G+ Ready', 'Instant Activation', 'Asia Coverage', 'VPN Included', 'Multi-Device', 'VIP Support'],
    category: 'travel',
    networkTier: 'premium',
    speedTier: '5G+',
    supportLevel: 'vip',
    activationTime: 'instant',
    dataRollover: true,
    hotspotSharing: true,
    multiDevice: true,
    vpnIncluded: true,
    roamingFree: true,
    satisfaction: 4.7,
    userCount: '23K+'
  },
  {
    id: 'north-america-3gb',
    name: 'North America Essential',
    data: '3GB',
    validity: '7 days',
    region: 'North America',
    price: 12,
    originalPrice: 16,
    description: 'Premium US & Canada coverage with carrier-grade networks and instant setup.',
    features: ['5G+ Ready', 'Instant Activation', 'US & Canada', 'Carrier Networks'],
    category: 'travel',
    networkTier: 'premium',
    speedTier: '5G+',
    supportLevel: 'standard',
    activationTime: 'instant',
    roamingFree: true,
    satisfaction: 4.5,
    userCount: '52K+'
  },
  {
    id: 'north-america-5gb',
    name: 'North America Plus',
    data: '5GB',
    validity: '15 days',
    region: 'North America',
    price: 20,
    originalPrice: 26,
    description: 'Enhanced North American plan with data rollover and comprehensive coverage.',
    features: ['5G+ Ready', 'Instant Activation', 'US & Canada', 'Data Rollover', 'Hotspot Sharing'],
    category: 'travel',
    networkTier: 'premium',
    speedTier: '5G+',
    supportLevel: 'priority',
    activationTime: 'instant',
    dataRollover: true,
    hotspotSharing: true,
    roamingFree: true,
    satisfaction: 4.7,
    userCount: '38K+'
  },
  {
    id: 'north-america-10gb',
    name: 'North America Business',
    data: '10GB',
    validity: '30 days',
    region: 'North America',
    price: 30,
    originalPrice: 40,
    description: 'Business-grade North American connectivity with all premium features included.',
    features: ['5G+ Ready', 'Instant Activation', 'US & Canada', 'VIP Support', 'Multi-Device', 'VPN Included'],
    category: 'travel',
    networkTier: 'premium',
    speedTier: '5G+',
    supportLevel: 'vip',
    activationTime: 'instant',
    dataRollover: true,
    hotspotSharing: true,
    multiDevice: true,
    vpnIncluded: true,
    roamingFree: true,
    satisfaction: 4.9,
    userCount: '28K+'
  },
  {
    id: 'global-pro-15gb',
    name: 'Global Pro Elite',
    data: '15GB',
    validity: '30 days',
    region: 'Global',
    price: 45,
    originalPrice: 60,
    description: 'Elite global connectivity with premium networks, VIP support, and all advanced features.',
    features: ['5G+ Ready', 'Instant Activation', 'Global Coverage', 'VIP Support', 'Multi-Device', 'VPN Included', 'Data Rollover'],
    category: 'pro',
    popular: true,
    networkTier: 'premium',
    speedTier: '5G+',
    supportLevel: 'vip',
    activationTime: 'instant',
    dataRollover: true,
    hotspotSharing: true,
    multiDevice: true,
    vpnIncluded: true,
    roamingFree: true,
    satisfaction: 4.8,
    userCount: '89K+'
  },
  {
    id: 'global-pro-25gb',
    name: 'Global Pro Max',
    data: '25GB',
    validity: '60 days',
    region: 'Global',
    price: 70,
    originalPrice: 95,
    description: 'Maximum global data with extended validity and enterprise-grade features.',
    features: ['5G+ Ready', 'Instant Activation', 'Global Coverage', 'VIP Support', 'Multi-Device', 'VPN Included', 'Enterprise Features'],
    category: 'pro',
    networkTier: 'premium',
    speedTier: '5G+',
    supportLevel: 'vip',
    activationTime: 'instant',
    dataRollover: true,
    hotspotSharing: true,
    multiDevice: true,
    vpnIncluded: true,
    roamingFree: true,
    satisfaction: 4.9,
    userCount: '45K+'
  },
  {
    id: 'global-unlimited',
    name: 'Global Unlimited Pro',
    data: 'Unlimited',
    validity: '30 days',
    region: 'Global',
    price: 65,
    originalPrice: 85,
    description: 'Unlimited global data with fair usage policy and premium network access worldwide.',
    features: ['5G+ Ready', 'Instant Activation', 'Global Coverage', 'Fair Usage', 'VIP Support', 'All Premium Features'],
    category: 'unlimited',
    popular: true,
    networkTier: 'premium',
    speedTier: '5G+',
    supportLevel: 'vip',
    activationTime: 'instant',
    dataRollover: true,
    hotspotSharing: true,
    multiDevice: true,
    vpnIncluded: true,
    roamingFree: true,
    satisfaction: 4.9,
    userCount: '156K+'
  },
  {
    id: 'digital-nomad-25gb',
    name: 'Digital Nomad Elite',
    data: '25GB',
    validity: '60 days',
    region: 'Global',
    price: 65,
    originalPrice: 85,
    description: 'Designed for digital nomads with extended validity, VPN, and productivity features.',
    features: ['5G+ Ready', 'Instant Activation', 'Global Coverage', 'Nomad Optimized', 'VPN Included', 'Multi-Device'],
    category: 'nomad',
    networkTier: 'premium',
    speedTier: '5G+',
    supportLevel: 'vip',
    activationTime: 'instant',
    dataRollover: true,
    hotspotSharing: true,
    multiDevice: true,
    vpnIncluded: true,
    roamingFree: true,
    satisfaction: 4.8,
    userCount: '67K+'
  },
  {
    id: 'business-enterprise-50gb',
    name: 'Enterprise Global',
    data: '50GB',
    validity: '90 days',
    region: 'Global',
    price: 120,
    originalPrice: 160,
    description: 'Enterprise-grade global connectivity with dedicated support and advanced security features.',
    features: ['5G+ Ready', 'Instant Activation', 'Global Coverage', 'Enterprise Support', 'Advanced Security', 'Multi-Device'],
    category: 'business',
    networkTier: 'premium',
    speedTier: '5G+',
    supportLevel: 'vip',
    activationTime: 'instant',
    dataRollover: true,
    hotspotSharing: true,
    multiDevice: true,
    vpnIncluded: true,
    roamingFree: true,
    satisfaction: 4.9,
    userCount: '12K+'
  }
];

// Enhanced Filters Component with powerful features
const IntegratedFilters: React.FC<{
  selectedRegion: string;
  selectedData: string;
  selectedValidity: string;
  selectedNetworkTier: string;
  selectedSpeedTier: string;
  sortBy: string;
  onRegionChange: (region: string) => void;
  onDataChange: (data: string) => void;
  onValidityChange: (validity: string) => void;
  onNetworkTierChange: (tier: string) => void;
  onSpeedTierChange: (tier: string) => void;
  onSortChange: (sort: string) => void;
  resultsCount: number;
  totalCount: number;
}> = ({
  selectedRegion,
  selectedData,
  selectedValidity,
  selectedNetworkTier,
  selectedSpeedTier,
  sortBy,
  onRegionChange,
  onDataChange,
  onValidityChange,
  onNetworkTierChange,
  onSpeedTierChange,
  onSortChange,
  resultsCount,
  totalCount
}) => {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const regions = ['All', 'Global', 'Europe', 'Asia', 'North America', 'Middle East', 'Africa', 'Latin America'];
  const dataOptions = ['All', '1GB', '3GB', '5GB', '10GB', '15GB', '25GB', '50GB', 'Unlimited'];
  const validityOptions = ['All', '7 days', '10 days', '15 days', '30 days', '60 days', '90 days'];
  const networkTiers = ['All', 'Premium', 'Standard', 'Basic'];
  const speedTiers = ['All', '5G+', '5G', '4G+', '4G'];
  const sortOptions = [
    { value: 'price', label: 'Price (Low to High)' },
    { value: 'data', label: 'Data Amount' },
    { value: 'validity', label: 'Validity Period' },
    { value: 'satisfaction', label: 'User Rating' },
    { value: 'popular', label: 'Most Popular' }
  ];

  const FilterCard: React.FC<{
    title: string;
    icon: React.ReactNode;
    value: string;
    options: string[] | { value: string; label: string }[];
    onChange: (value: string) => void;
    dropdownKey: string;
    gradient: string;
  }> = ({ title, icon, value, options, onChange, dropdownKey, gradient }) => {
    const isOpen = openDropdown === dropdownKey;
    const displayValue = typeof options.find(opt => 
      typeof opt === 'string' ? opt === value : opt.value === value
    ) === 'object' 
      ? (options.find(opt => typeof opt === 'object' && opt.value === value) as any)?.label 
      : value;
    
    return (
      <div className="relative group">
        <motion.button
          onClick={(e) => {
            e.stopPropagation();
            setOpenDropdown(isOpen ? null : dropdownKey);
          }}
          className={`relative h-14 w-full bg-gradient-to-br from-slate-900/95 to-blue-900/95 backdrop-blur-sm border border-blue-600/40 rounded-xl p-3 cursor-pointer overflow-hidden transition-all duration-300 hover:border-emerald-500/60 hover:shadow-lg hover:shadow-blue-500/20`}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-10`} />
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900/80 to-blue-900/80" />
          
          <div className="relative z-10 h-full flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className={`w-7 h-7 bg-gradient-to-br ${gradient} rounded-lg flex items-center justify-center shadow-sm`}>
                <div className="text-white scale-75">{icon}</div>
              </div>
              <div className="flex flex-col items-start">
                <span className="text-blue-200 text-xs font-medium uppercase tracking-wide">{title}</span>
                <span className="text-white font-bold text-sm">{displayValue}</span>
              </div>
            </div>
            
            <ChevronDown className={cn("w-4 h-4 text-emerald-400 transition-transform", isOpen && "rotate-180")} />
          </div>

          <div className="absolute top-0 right-0 w-8 h-8 bg-white/5 rounded-full -translate-y-4 translate-x-4" />
          <div className="absolute bottom-0 left-0 w-6 h-6 bg-white/10 rounded-full translate-y-3 -translate-x-3" />
        </motion.button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              className="absolute top-full left-0 mt-2 w-full bg-slate-900/98 backdrop-blur-xl border border-blue-600/40 rounded-xl shadow-2xl z-50 max-h-60 overflow-y-auto"
            >
              {(typeof options[0] === 'string' ? options as string[] : (options as { value: string; label: string }[])).map((option) => {
                const optionValue = typeof option === 'string' ? option : option.value;
                const optionLabel = typeof option === 'string' ? option : option.label;
                const isSelected = value === optionValue;
                
                return (
                  <motion.button
                    key={optionValue}
                    onClick={(e) => {
                      e.stopPropagation();
                      onChange(optionValue);
                      setOpenDropdown(null);
                    }}
                    className={cn(
                      "w-full text-left px-4 py-3 text-sm transition-all duration-200 first:rounded-t-xl last:rounded-b-xl",
                      "hover:bg-gradient-to-r hover:from-blue-600/30 hover:to-emerald-600/20 hover:text-white",
                      isSelected 
                        ? "bg-gradient-to-r from-emerald-600/40 to-blue-600/30 text-white font-semibold" 
                        : "text-blue-200"
                    )}
                    whileHover={{ x: 4 }}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{optionLabel}</span>
                      {isSelected && (
                        <motion.div 
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="w-2 h-2 bg-emerald-400 rounded-full shadow-sm" 
                        />
                      )}
                    </div>
                  </motion.button>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (!(e.target as Element).closest('.relative.group')) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-6"
      >
        <h1 className="text-3xl md:text-5xl font-bold text-white mb-3">
          <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
            Premium eSIM Plans
          </span>
        </h1>
        <p className="text-lg text-premium-cyan max-w-3xl mx-auto mb-4">
          Enterprise connectivity • Premium networks • VIP support • Global coverage
        </p>
        
        <motion.div
          className="inline-flex items-center space-x-2 bg-gradient-to-r from-slate-900/90 to-blue-900/90 backdrop-blur-sm border border-blue-700/30 rounded-full px-4 py-2"
          whileHover={{ scale: 1.05 }}
        >
          <Search className="w-4 h-4 text-emerald-400" />
          <span className="text-white font-semibold text-sm">
            {resultsCount} of {totalCount} plans
          </span>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4"
      >
        <FilterCard
          title="Region"
          icon={<Globe className="w-4 h-4" />}
          value={selectedRegion}
          options={regions}
          onChange={onRegionChange}
          dropdownKey="region"
          gradient="from-blue-500 to-cyan-500"
        />

        <FilterCard
          title="Data"
          icon={<Database className="w-4 h-4" />}
          value={selectedData}
          options={dataOptions}
          onChange={onDataChange}
          dropdownKey="data"
          gradient="from-emerald-500 to-teal-500"
        />

        <FilterCard
          title="Validity"
          icon={<Clock className="w-4 h-4" />}
          value={selectedValidity}
          options={validityOptions}
          onChange={onValidityChange}
          dropdownKey="validity"
          gradient="from-sky-500 to-blue-500"
        />

        <FilterCard
          title="Network"
          icon={<Signal className="w-4 h-4" />}
          value={selectedNetworkTier}
          options={networkTiers}
          onChange={onNetworkTierChange}
          dropdownKey="network"
          gradient="from-teal-500 to-cyan-500"
        />

        <FilterCard
          title="Speed"
          icon={<Zap className="w-4 h-4" />}
          value={selectedSpeedTier}
          options={speedTiers}
          onChange={onSpeedTierChange}
          dropdownKey="speed"
          gradient="from-yellow-500 to-orange-500"
        />

        <FilterCard
          title="Sort By"
          icon={<SlidersHorizontal className="w-4 h-4" />}
          value={sortBy}
          options={sortOptions}
          onChange={onSortChange}
          dropdownKey="sort"
          gradient="from-rose-500 to-red-500"
        />
      </motion.div>
    </div>
  );
};

const PlanCard: React.FC<{ plan: Plan; index: number }> = ({ plan, index }) => {
  const getRegionIcon = (region: string) => {
    switch (region.toLowerCase()) {
      case 'global': return <Globe className="w-4 h-4" />;
      case 'europe': return <MapPin className="w-4 h-4" />;
      case 'asia': return <MapPin className="w-4 h-4" />;
      case 'north america': return <MapPin className="w-4 h-4" />;
      default: return <Globe className="w-4 h-4" />;
    }
  };

  const getCategoryColor = (category: string) => {
    const colors = {
      starter: 'from-blue-500 to-cyan-500',
      travel: 'from-emerald-500 to-teal-500',
      pro: 'from-sky-500 to-blue-500',
      unlimited: 'from-orange-500 to-red-500',
      business: 'from-teal-500 to-cyan-500',
      nomad: 'from-amber-500 to-orange-500',
    };
    return colors[category as keyof typeof colors] || 'from-blue-500 to-cyan-500';
  };

  const getNetworkTierBadge = (tier: string) => {
    const badges = {
      premium: { color: 'bg-gradient-to-r from-yellow-500 to-orange-500', icon: <Crown className="w-3 h-3" />, text: 'Premium' },
      standard: { color: 'bg-gradient-to-r from-blue-500 to-cyan-500', icon: <Shield className="w-3 h-3" />, text: 'Standard' },
      basic: { color: 'bg-gradient-to-r from-gray-500 to-gray-600', icon: <Activity className="w-3 h-3" />, text: 'Basic' }
    };
    return badges[tier as keyof typeof badges] || badges.standard;
  };

  const getSupportBadge = (level: string) => {
    const badges = {
      vip: { color: 'bg-gradient-to-r from-amber-500 to-yellow-500', icon: <Crown className="w-3 h-3" />, text: 'VIP' },
      priority: { color: 'bg-gradient-to-r from-emerald-500 to-teal-500', icon: <Headphones className="w-3 h-3" />, text: 'Priority' },
      standard: { color: 'bg-gradient-to-r from-blue-500 to-cyan-500', icon: <Users className="w-3 h-3" />, text: 'Standard' }
    };
    return badges[level as keyof typeof badges] || badges.standard;
  };

  const networkBadge = getNetworkTierBadge(plan.networkTier);
  const supportBadge = getSupportBadge(plan.supportLevel);

  const handlePlanSelection = () => {
    // Store selected plan data in localStorage for checkout
    localStorage.setItem('selectedPlan', JSON.stringify(plan));
    window.location.hash = 'checkout';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      whileHover={{ 
        scale: 1.02, 
        boxShadow: "0 20px 40px rgba(59, 130, 246, 0.2)" 
      }}
      className="group relative cursor-pointer"
      onClick={handlePlanSelection}
    >
      <div className="relative h-full bg-gradient-to-br from-slate-900/90 to-blue-900/90 backdrop-blur-sm border border-blue-700/30 rounded-lg p-3 overflow-hidden transition-all duration-300 hover:border-blue-500/50">
        {/* Popular Badge */}
        {plan.popular && (
          <div className="absolute -top-1 -right-1 z-10">
            <Badge className="bg-gradient-to-r from-emerald-500 to-green-400 text-black font-bold px-1.5 py-0.5 rounded-full shadow-lg text-xs">
              <Star className="w-2 h-2 mr-0.5" />
              Popular
            </Badge>
          </div>
        )}

        {/* Discount Badge */}
        {plan.originalPrice && (
          <div className="absolute -top-1 -left-1 z-10">
            <Badge className="bg-gradient-to-r from-red-500 to-pink-500 text-white font-bold px-1.5 py-0.5 rounded-full shadow-lg text-xs">
              -{Math.round(((plan.originalPrice - plan.price) / plan.originalPrice) * 100)}%
            </Badge>
          </div>
        )}

        {/* Header */}
        <div className="relative z-10 mb-3">
          <div className="flex items-center justify-between mb-1">
            <h3 className="text-lg font-bold text-white group-hover:text-blue-300 transition-colors">
              {plan.name}
            </h3>
            <div className="flex items-center space-x-0.5 text-blue-300 text-xs">
              {getRegionIcon(plan.region)}
              <span className="font-medium text-xs">{plan.region}</span>
            </div>
          </div>
          
          {/* Network & Support Badges */}
          <div className="flex items-center space-x-1 mb-1">
            <div className={`${networkBadge.color} text-white text-xs px-1.5 py-0.5 rounded-full flex items-center space-x-0.5`}>
              {networkBadge.icon}
              <span className="text-xs">{networkBadge.text}</span>
            </div>
            <div className={`${supportBadge.color} text-white text-xs px-1.5 py-0.5 rounded-full flex items-center space-x-0.5`}>
              {supportBadge.icon}
              <span className="text-xs">{supportBadge.text}</span>
            </div>
          </div>
          
          {/* Data and Validity */}
          <div className="flex items-center space-x-2 mb-1">
            <div className="flex items-center space-x-0.5">
              <Database className="w-3 h-3 text-emerald-400" />
              <span className="text-sm font-bold text-emerald-400">{plan.data}</span>
            </div>
            <div className="flex items-center space-x-0.5">
              <Clock className="w-3 h-3 text-cyan-400" />
              <span className="text-xs text-cyan-400">{plan.validity}</span>
            </div>
          </div>

          {/* Price */}
          <div className="mb-2">
            <div className="flex items-center space-x-2">
              <span className="text-xl font-bold text-white">${plan.price}</span>
              {plan.originalPrice && (
                <span className="text-xs text-gray-400 line-through">${plan.originalPrice}</span>
              )}
              <span className="text-blue-300 ml-1 text-xs">USD</span>
            </div>
          </div>

          {/* User Stats */}
          {plan.satisfaction && plan.userCount && (
            <div className="flex items-center justify-between mb-2 p-1.5 bg-blue-900/20 rounded-lg">
              <div className="flex items-center space-x-0.5">
                <Star className="w-3 h-3 text-yellow-400 fill-current" />
                <span className="text-xs text-white font-semibold">{plan.satisfaction}</span>
              </div>
              <div className="flex items-center space-x-0.5">
                <Users className="w-3 h-3 text-blue-400" />
                <span className="text-xs text-blue-200">{plan.userCount}</span>
              </div>
            </div>
          )}

          {/* Description */}
          <p className="text-emerald-200 text-xs leading-tight mb-2 line-clamp-1">
            {plan.description}
          </p>

          {/* Features */}
          <div className="mb-2">
            <div className="grid grid-cols-1 gap-1">
              {plan.features.slice(0, 3).map((feature, idx) => (
                <div key={idx} className="flex items-center space-x-1 text-xs">
                  <Check className="w-2 h-2 text-emerald-400" />
                  <span className="text-emerald-200">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Advanced Features Icons */}
          <div className="flex items-center justify-center space-x-1.5 mb-2 py-1 bg-blue-900/20 rounded-lg">
            {plan.vpnIncluded && (
              <div className="flex items-center space-x-0.5" title="VPN Included">
                <Shield className="w-2.5 h-2.5 text-green-400" />
              </div>
            )}
            {plan.multiDevice && (
              <div className="flex items-center space-x-0.5" title="Multi-Device">
                <Smartphone className="w-2.5 h-2.5 text-blue-400" />
              </div>
            )}
            {plan.dataRollover && (
              <div className="flex items-center space-x-0.5" title="Data Rollover">
                <TrendingUp className="w-2.5 h-2.5 text-cyan-400" />
              </div>
            )}
            {plan.hotspotSharing && (
              <div className="flex items-center space-x-0.5" title="Hotspot Sharing">
                <Wifi className="w-2.5 h-2.5 text-orange-400" />
              </div>
            )}
            <div className="flex items-center space-x-0.5" title="Activation Time">
              <Rocket className="w-2.5 h-2.5 text-yellow-400" />
            </div>
          </div>

          {/* CTA Button */}
          <Button 
            onClick={(e) => {
              e.stopPropagation();
              handlePlanSelection();
            }}
            className="w-full bg-gradient-to-r from-emerald-500 to-green-400 hover:from-emerald-400 hover:to-green-300 text-black font-bold py-1.5 rounded-lg transition-all duration-300 group-hover:shadow-lg group-hover:shadow-emerald-500/25 text-xs"
          >
            <span className="flex items-center justify-center space-x-2">
              <span>Get Connected</span>
              <ArrowRight className="w-2.5 h-2.5 group-hover:translate-x-1 transition-transform" />
            </span>
          </Button>
        </div>
      </div>
    </motion.div>
  );
};

const PlansPage: React.FC = () => {
  const [selectedRegion, setSelectedRegion] = useState<string>('All');
  const [selectedData, setSelectedData] = useState<string>('All');
  const [selectedValidity, setSelectedValidity] = useState<string>('All');
  const [selectedNetworkTier, setSelectedNetworkTier] = useState<string>('All');
  const [selectedSpeedTier, setSelectedSpeedTier] = useState<string>('All');
  const [sortBy, setSortBy] = useState<string>('popular');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [selectedRegion, selectedData, selectedValidity, selectedNetworkTier, selectedSpeedTier, sortBy]);

  const filteredAndSortedPlans = useMemo(() => {
    let filtered = plans.filter(plan => {
      const regionMatch = selectedRegion === 'All' || plan.region === selectedRegion;
      const dataMatch = selectedData === 'All' || plan.data === selectedData;
      const validityMatch = selectedValidity === 'All' || plan.validity === selectedValidity;
      const networkMatch = selectedNetworkTier === 'All' || plan.networkTier.toLowerCase() === selectedNetworkTier.toLowerCase();
      const speedMatch = selectedSpeedTier === 'All' || plan.speedTier === selectedSpeedTier;
      
      return regionMatch && dataMatch && validityMatch && networkMatch && speedMatch;
    });

    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price': return a.price - b.price;
        case 'data':
          const getDataValue = (data: string) => data === 'Unlimited' ? 999 : parseInt(data.replace('GB', ''));
          return getDataValue(a.data) - getDataValue(b.data);
        case 'validity':
          const getValidityValue = (validity: string) => parseInt(validity.split(' ')[0]);
          return getValidityValue(a.validity) - getValidityValue(b.validity);
        case 'satisfaction':
          return (b.satisfaction || 0) - (a.satisfaction || 0);
        case 'popular':
          return (b.popular ? 1 : 0) - (a.popular ? 1 : 0);
        default: return 0;
      }
    });

    return filtered;
  }, [selectedRegion, selectedData, selectedValidity, selectedNetworkTier, selectedSpeedTier, sortBy]);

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
              <DynamicNavbar currentPage="plans" />
            </div>

            <MobileNav currentPage="plans" />
          </div>
        </div>
      </nav>

      <div className="pt-28 pb-12 px-4">
        <IntegratedFilters
          selectedRegion={selectedRegion}
          selectedData={selectedData}
          selectedValidity={selectedValidity}
          selectedNetworkTier={selectedNetworkTier}
          selectedSpeedTier={selectedSpeedTier}
          sortBy={sortBy}
          onRegionChange={setSelectedRegion}
          onDataChange={setSelectedData}
          onValidityChange={setSelectedValidity}
          onNetworkTierChange={setSelectedNetworkTier}
          onSpeedTierChange={setSelectedSpeedTier}
          onSortChange={setSortBy}
          resultsCount={filteredAndSortedPlans.length}
          totalCount={plans.length}
        />

        <div className="max-w-7xl mx-auto px-3 md:px-4 pb-8 md:pb-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${selectedRegion}-${selectedData}-${selectedValidity}-${selectedNetworkTier}-${selectedSpeedTier}-${sortBy}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6 gap-2 md:gap-3"
            >
              {filteredAndSortedPlans.map((plan, index) => (
                <PlanCard key={plan.id} plan={plan} index={index} />
              ))}
            </motion.div>

            {filteredAndSortedPlans.length === 0 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-8 md:py-12 px-4">
                <div className="text-3xl md:text-4xl mb-3">🔍</div>
                <h3 className="text-lg md:text-xl font-bold text-white mb-2">No premium plans found</h3>
                <p className="text-blue-300">Try adjusting your filters to see more enterprise-grade options</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default PlansPage;