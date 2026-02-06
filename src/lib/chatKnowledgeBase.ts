export interface Plan {
  id: string;
  name: string;
  data: string;
  validity: string;
  region: string;
  price: number;
  originalPrice?: number;
  description: string;
  features: string[];
  category: string;
  networkTier: string;
  speedTier: string;
  supportLevel: string;
}

export interface KnowledgeBase {
  company: {
    name: string;
    tagline: string;
    description: string;
    founded: string;
    founders: string[];
    partnership: string;
    location: string;
    email: string;
    mission: string;
    values: string[];
  };
  plans: Plan[];
  coverage: {
    totalCountries: number;
    networkPartners: number;
    regions: {
      name: string;
      countries: string[];
    }[];
  };
  devices: {
    totalDevices: number;
    brands: string[];
    popularDevices: {
      brand: string;
      models: string[];
    }[];
    requirements: string[];
  };
  setupSteps: {
    step: number;
    title: string;
    description: string;
  }[];
  faqs: {
    question: string;
    answer: string;
    category: string;
  }[];
  businessSolutions: {
    title: string;
    description: string;
  }[];
}

export const knowledgeBase: KnowledgeBase = {
  company: {
    name: "eSIM G",
    tagline: "Global Connectivity, Instantly",
    description: "eSIM G is a premium eSIM provider offering instant global connectivity for travelers, digital nomads, and businesses. We provide seamless international data plans that work in 150+ countries without the need for physical SIM cards.",
    founded: "2025",
    founders: ["Endrit Tasholli"],
    partnership: "Saki Automations",
    location: "Kosovo",
    email: "support@esimg.com",
    mission: "To make global connectivity accessible, affordable, and instant for everyone.",
    values: [
      "Instant activation - get connected in minutes",
      "Premium network partnerships worldwide",
      "Transparent pricing with no hidden fees",
      "24/7 customer support",
      "Eco-friendly - no plastic SIM cards"
    ]
  },
  plans: [
    {
      id: "global-starter-1gb",
      name: "Global Starter",
      data: "1GB",
      validity: "7 days",
      region: "Global",
      price: 9,
      originalPrice: 12,
      description: "Perfect for quick trips with essential connectivity.",
      features: ["5G Ready", "Instant Activation", "Global Coverage", "Premium Networks"],
      category: "starter",
      networkTier: "standard",
      speedTier: "5G",
      supportLevel: "standard"
    },
    {
      id: "global-starter-3gb",
      name: "Global Starter Plus",
      data: "3GB",
      validity: "7 days",
      region: "Global",
      price: 16,
      originalPrice: 20,
      description: "Enhanced starter plan with data rollover and hotspot sharing.",
      features: ["5G Ready", "Instant Activation", "Global Coverage", "Data Rollover", "Hotspot Sharing"],
      category: "starter",
      networkTier: "premium",
      speedTier: "5G",
      supportLevel: "standard"
    },
    {
      id: "global-starter-5gb",
      name: "Global Starter Pro",
      data: "5GB",
      validity: "15 days",
      region: "Global",
      price: 24,
      originalPrice: 30,
      description: "Professional starter with VPN included and multi-device support.",
      features: ["5G+ Ready", "Instant Activation", "Global Coverage", "VPN Included", "Multi-Device"],
      category: "starter",
      networkTier: "premium",
      speedTier: "5G+",
      supportLevel: "priority"
    },
    {
      id: "europe-travel-1gb",
      name: "Europe Essential",
      data: "1GB",
      validity: "7 days",
      region: "Europe",
      price: 5,
      originalPrice: 7,
      description: "Budget-friendly European coverage across 35+ countries.",
      features: ["5G Ready", "Instant Activation", "EU Coverage", "Premium Networks"],
      category: "travel",
      networkTier: "standard",
      speedTier: "5G",
      supportLevel: "standard"
    },
    {
      id: "europe-travel-5gb",
      name: "Europe Explorer",
      data: "5GB",
      validity: "15 days",
      region: "Europe",
      price: 12,
      originalPrice: 16,
      description: "Perfect for European adventures with data rollover.",
      features: ["5G Ready", "Instant Activation", "EU Coverage", "Data Rollover", "Hotspot Sharing"],
      category: "travel",
      networkTier: "premium",
      speedTier: "5G",
      supportLevel: "standard"
    },
    {
      id: "europe-travel-10gb",
      name: "Europe Business",
      data: "10GB",
      validity: "30 days",
      region: "Europe",
      price: 20,
      originalPrice: 28,
      description: "Business-grade European connectivity with VIP support.",
      features: ["5G+ Ready", "Instant Activation", "EU Coverage", "VIP Support", "Multi-Device", "VPN Included"],
      category: "travel",
      networkTier: "premium",
      speedTier: "5G+",
      supportLevel: "vip"
    },
    {
      id: "asia-explorer-3gb",
      name: "Asia Discovery",
      data: "3GB",
      validity: "10 days",
      region: "Asia",
      price: 10,
      originalPrice: 14,
      description: "Comprehensive Asian coverage with premium networks.",
      features: ["5G Ready", "Instant Activation", "Asia Coverage", "Premium Networks"],
      category: "travel",
      networkTier: "premium",
      speedTier: "5G",
      supportLevel: "standard"
    },
    {
      id: "asia-explorer-5gb",
      name: "Asia Adventure",
      data: "5GB",
      validity: "15 days",
      region: "Asia",
      price: 16,
      originalPrice: 22,
      description: "Enhanced Asian travel plan with data rollover.",
      features: ["5G Ready", "Instant Activation", "Asia Coverage", "Data Rollover", "Hotspot Sharing"],
      category: "travel",
      networkTier: "premium",
      speedTier: "5G",
      supportLevel: "priority"
    },
    {
      id: "asia-explorer-10gb",
      name: "Asia Professional",
      data: "10GB",
      validity: "30 days",
      region: "Asia",
      price: 26,
      originalPrice: 35,
      description: "Professional Asian connectivity with VPN and VIP support.",
      features: ["5G+ Ready", "Instant Activation", "Asia Coverage", "VPN Included", "Multi-Device", "VIP Support"],
      category: "travel",
      networkTier: "premium",
      speedTier: "5G+",
      supportLevel: "vip"
    },
    {
      id: "north-america-3gb",
      name: "North America Essential",
      data: "3GB",
      validity: "7 days",
      region: "North America",
      price: 12,
      originalPrice: 16,
      description: "Premium US & Canada coverage with carrier-grade networks.",
      features: ["5G+ Ready", "Instant Activation", "US & Canada", "Carrier Networks"],
      category: "travel",
      networkTier: "premium",
      speedTier: "5G+",
      supportLevel: "standard"
    },
    {
      id: "north-america-5gb",
      name: "North America Plus",
      data: "5GB",
      validity: "15 days",
      region: "North America",
      price: 20,
      originalPrice: 26,
      description: "Enhanced North American plan with data rollover.",
      features: ["5G+ Ready", "Instant Activation", "US & Canada", "Data Rollover", "Hotspot Sharing"],
      category: "travel",
      networkTier: "premium",
      speedTier: "5G+",
      supportLevel: "priority"
    },
    {
      id: "north-america-10gb",
      name: "North America Business",
      data: "10GB",
      validity: "30 days",
      region: "North America",
      price: 30,
      originalPrice: 40,
      description: "Business-grade North American connectivity with all premium features.",
      features: ["5G+ Ready", "Instant Activation", "US & Canada", "VIP Support", "Multi-Device", "VPN Included"],
      category: "travel",
      networkTier: "premium",
      speedTier: "5G+",
      supportLevel: "vip"
    },
    {
      id: "global-pro-15gb",
      name: "Global Pro Elite",
      data: "15GB",
      validity: "30 days",
      region: "Global",
      price: 45,
      originalPrice: 60,
      description: "Elite global connectivity with VIP support and all advanced features.",
      features: ["5G+ Ready", "Instant Activation", "Global Coverage", "VIP Support", "Multi-Device", "VPN Included", "Data Rollover"],
      category: "pro",
      networkTier: "premium",
      speedTier: "5G+",
      supportLevel: "vip"
    },
    {
      id: "global-pro-25gb",
      name: "Global Pro Max",
      data: "25GB",
      validity: "60 days",
      region: "Global",
      price: 70,
      originalPrice: 95,
      description: "Maximum global data with extended validity and enterprise features.",
      features: ["5G+ Ready", "Instant Activation", "Global Coverage", "VIP Support", "Multi-Device", "VPN Included", "Enterprise Features"],
      category: "pro",
      networkTier: "premium",
      speedTier: "5G+",
      supportLevel: "vip"
    },
    {
      id: "global-unlimited",
      name: "Global Unlimited Pro",
      data: "Unlimited",
      validity: "30 days",
      region: "Global",
      price: 65,
      originalPrice: 85,
      description: "Unlimited global data with fair usage policy and premium network access.",
      features: ["5G+ Ready", "Instant Activation", "Global Coverage", "Fair Usage", "VIP Support", "All Premium Features"],
      category: "unlimited",
      networkTier: "premium",
      speedTier: "5G+",
      supportLevel: "vip"
    },
    {
      id: "digital-nomad-25gb",
      name: "Digital Nomad Elite",
      data: "25GB",
      validity: "60 days",
      region: "Global",
      price: 65,
      originalPrice: 85,
      description: "Designed for digital nomads with extended validity and productivity features.",
      features: ["5G+ Ready", "Instant Activation", "Global Coverage", "Nomad Optimized", "VPN Included", "Multi-Device"],
      category: "nomad",
      networkTier: "premium",
      speedTier: "5G+",
      supportLevel: "vip"
    },
    {
      id: "business-enterprise-50gb",
      name: "Enterprise Global",
      data: "50GB",
      validity: "90 days",
      region: "Global",
      price: 120,
      originalPrice: 160,
      description: "Enterprise-grade global connectivity with dedicated support and advanced security.",
      features: ["5G+ Ready", "Instant Activation", "Global Coverage", "Enterprise Support", "Advanced Security", "Multi-Device"],
      category: "business",
      networkTier: "premium",
      speedTier: "5G+",
      supportLevel: "vip"
    }
  ],
  coverage: {
    totalCountries: 150,
    networkPartners: 500,
    regions: [
      {
        name: "Europe",
        countries: ["United Kingdom", "France", "Germany", "Spain", "Italy", "Netherlands", "Belgium", "Switzerland", "Austria", "Portugal", "Greece", "Ireland", "Sweden", "Norway", "Denmark", "Finland", "Poland", "Czech Republic", "Hungary", "Croatia", "Romania", "Bulgaria", "Slovakia", "Slovenia", "Estonia", "Latvia", "Lithuania", "Luxembourg", "Malta", "Cyprus", "Iceland", "Monaco", "Andorra", "San Marino", "Liechtenstein"]
      },
      {
        name: "Asia Pacific",
        countries: ["Japan", "South Korea", "China", "Hong Kong", "Taiwan", "Singapore", "Thailand", "Vietnam", "Malaysia", "Indonesia", "Philippines", "India", "Australia", "New Zealand", "Sri Lanka", "Bangladesh", "Nepal", "Cambodia", "Laos", "Myanmar"]
      },
      {
        name: "Americas",
        countries: ["United States", "Canada", "Mexico", "Brazil", "Argentina", "Chile", "Colombia", "Peru", "Costa Rica", "Panama", "Dominican Republic", "Puerto Rico", "Jamaica", "Bahamas", "Ecuador", "Uruguay", "Paraguay", "Bolivia", "Venezuela"]
      },
      {
        name: "Middle East & Africa",
        countries: ["UAE", "Saudi Arabia", "Qatar", "Kuwait", "Bahrain", "Oman", "Israel", "Turkey", "Egypt", "Morocco", "South Africa", "Kenya", "Nigeria", "Ghana", "Tanzania", "Tunisia", "Jordan", "Lebanon"]
      }
    ]
  },
  devices: {
    totalDevices: 200,
    brands: ["Apple", "Samsung", "Google", "OnePlus", "Xiaomi", "Huawei", "Motorola", "Sony"],
    popularDevices: [
      {
        brand: "Apple",
        models: ["iPhone 15 Pro Max", "iPhone 15 Pro", "iPhone 15 Plus", "iPhone 15", "iPhone 14 Pro Max", "iPhone 14 Pro", "iPhone 14", "iPhone 13 Pro Max", "iPhone 13 Pro", "iPhone 13", "iPhone 12 Pro Max", "iPhone 12 Pro", "iPhone 12", "iPhone SE (3rd gen)", "iPhone 11 Pro Max", "iPhone 11 Pro", "iPhone 11", "iPhone XS Max", "iPhone XS", "iPhone XR"]
      },
      {
        brand: "Samsung",
        models: ["Galaxy S24 Ultra", "Galaxy S24+", "Galaxy S24", "Galaxy S23 Ultra", "Galaxy S23+", "Galaxy S23", "Galaxy S22 Ultra", "Galaxy S22+", "Galaxy S22", "Galaxy S21 Ultra", "Galaxy S21+", "Galaxy S21", "Galaxy Z Fold 5", "Galaxy Z Flip 5", "Galaxy Z Fold 4", "Galaxy Z Flip 4", "Galaxy Note 20 Ultra", "Galaxy Note 20"]
      },
      {
        brand: "Google",
        models: ["Pixel 8 Pro", "Pixel 8", "Pixel 7a", "Pixel 7 Pro", "Pixel 7", "Pixel 6a", "Pixel 6 Pro", "Pixel 6", "Pixel 5", "Pixel 4a", "Pixel 4 XL", "Pixel 4", "Pixel 3a XL", "Pixel 3a", "Pixel 3 XL", "Pixel 3"]
      }
    ],
    requirements: [
      "eSIM hardware support (most flagship phones from 2018 onwards)",
      "Latest software version (iOS, Android)",
      "Carrier unlocked device",
      "Stable internet connection for activation (Wi-Fi or cellular)"
    ]
  },
  setupSteps: [
    {
      step: 1,
      title: "Purchase Your Plan",
      description: "Choose the perfect eSIM plan for your destination and data needs. Complete the secure checkout process."
    },
    {
      step: 2,
      title: "Receive QR Code",
      description: "After purchase, you'll receive a QR code via email instantly. This QR code contains your eSIM profile."
    },
    {
      step: 3,
      title: "Scan & Install",
      description: "Go to your phone settings, find the eSIM or cellular option, and scan the QR code to install your eSIM profile."
    },
    {
      step: 4,
      title: "Activate & Connect",
      description: "Once installed, enable your eSIM data plan and you're ready to connect! Activation is instant in most cases."
    }
  ],
  faqs: [
    {
      question: "What is an eSIM?",
      answer: "An eSIM (embedded SIM) is a digital SIM that allows you to activate a cellular plan without needing a physical SIM card. It's built into your device and can be programmed remotely.",
      category: "general"
    },
    {
      question: "How do I know if my device supports eSIM?",
      answer: "Most flagship phones from 2018 onwards support eSIM. For iPhone, go to Settings > General > About and look for 'Digital SIM'. For Android, go to Settings > Connections > SIM card manager and look for 'Add eSIM' option.",
      category: "device"
    },
    {
      question: "How long does activation take?",
      answer: "eSIM activation is instant in most cases. Once you scan the QR code and install the profile, you can start using data within minutes.",
      category: "activation"
    },
    {
      question: "Can I use my eSIM in multiple countries?",
      answer: "Yes! Our Global and regional plans work across multiple countries. Global plans cover 150+ countries, while regional plans cover specific areas like Europe (35+ countries), Asia (20+ countries), or North America (US & Canada).",
      category: "coverage"
    },
    {
      question: "What happens if I run out of data?",
      answer: "You can purchase additional data or a new plan at any time through our website. Some plans also include data rollover features.",
      category: "data"
    },
    {
      question: "Can I keep my regular phone number?",
      answer: "Yes! Your eSIM is for data only and works alongside your existing SIM card. You can keep using your regular phone number for calls and texts.",
      category: "general"
    },
    {
      question: "Do you offer refunds?",
      answer: "We offer refunds for unused eSIM profiles within 7 days of purchase. Once the eSIM has been activated, refunds are evaluated on a case-by-case basis.",
      category: "billing"
    },
    {
      question: "What's the difference between 5G and 5G+ plans?",
      answer: "5G+ plans offer access to premium carrier networks with higher priority and potentially faster speeds. They're ideal for business users or those who need the most reliable connection.",
      category: "plans"
    },
    {
      question: "How do I contact support?",
      answer: "You can reach our support team via email at support@esimg.com, through this chat, or by visiting our Support page. We offer 24/7 support for VIP plan holders.",
      category: "support"
    },
    {
      question: "Can I share my data with other devices (hotspot)?",
      answer: "Many of our plans include hotspot sharing. Look for 'Hotspot Sharing' in the plan features. This allows you to share your eSIM data with laptops, tablets, and other devices.",
      category: "features"
    },
    {
      question: "What is VIP support?",
      answer: "VIP support is available with our premium plans and includes 24/7 priority assistance, dedicated account managers, and faster response times.",
      category: "support"
    },
    {
      question: "Do I need to be connected to Wi-Fi to install the eSIM?",
      answer: "Yes, you need a stable internet connection (Wi-Fi recommended) to download and install the eSIM profile. After installation, you can use your eSIM data anywhere.",
      category: "activation"
    },
    {
      question: "What is data rollover?",
      answer: "Data rollover means unused data from your current plan carries over to your next plan purchase. This feature is available on select plans.",
      category: "features"
    },
    {
      question: "Are there any hidden fees?",
      answer: "No hidden fees! The price you see is the price you pay. We believe in transparent pricing with no surprises.",
      category: "billing"
    },
    {
      question: "How do I check my remaining data?",
      answer: "You can check your data usage in your phone's settings under Cellular/Mobile Data. We also send usage notifications to help you track your consumption.",
      category: "data"
    }
  ],
  businessSolutions: [
    {
      title: "Corporate Travel",
      description: "Streamline business travel with centralized eSIM management, expense tracking, and global coverage for your entire team."
    },
    {
      title: "Remote Workforce",
      description: "Enable your distributed teams with reliable connectivity solutions, perfect for digital nomads and remote employees."
    },
    {
      title: "Enterprise IoT",
      description: "Power your IoT deployments with scalable eSIM solutions for connected devices, sensors, and industrial applications."
    },
    {
      title: "Usage Analytics",
      description: "Comprehensive reporting and analytics to track usage, optimize costs, and manage your organization's connectivity needs."
    }
  ]
};

export function searchKnowledgeBase(query: string): string[] {
  const results: string[] = [];
  const lowerQuery = query.toLowerCase();

  knowledgeBase.faqs.forEach(faq => {
    if (faq.question.toLowerCase().includes(lowerQuery) ||
        faq.answer.toLowerCase().includes(lowerQuery)) {
      results.push(`Q: ${faq.question}\nA: ${faq.answer}`);
    }
  });

  return results;
}

export function findPlansByRegion(region: string): Plan[] {
  const lowerRegion = region.toLowerCase();
  return knowledgeBase.plans.filter(plan =>
    plan.region.toLowerCase().includes(lowerRegion)
  );
}

export function findPlansByBudget(maxPrice: number): Plan[] {
  return knowledgeBase.plans.filter(plan => plan.price <= maxPrice);
}

export function findPlansByData(minData: string): Plan[] {
  const dataValues: Record<string, number> = {
    '1gb': 1, '3gb': 3, '5gb': 5, '10gb': 10, '15gb': 15, '25gb': 25, '50gb': 50, 'unlimited': 999
  };
  const minDataValue = dataValues[minData.toLowerCase().replace(' ', '')] || 0;

  return knowledgeBase.plans.filter(plan => {
    const planDataValue = dataValues[plan.data.toLowerCase().replace(' ', '')] || 0;
    return planDataValue >= minDataValue;
  });
}

export function checkDeviceCompatibility(deviceName: string): { compatible: boolean; device?: string } {
  const lowerDevice = deviceName.toLowerCase();

  for (const deviceGroup of knowledgeBase.devices.popularDevices) {
    for (const model of deviceGroup.models) {
      if (model.toLowerCase().includes(lowerDevice) || lowerDevice.includes(model.toLowerCase())) {
        return { compatible: true, device: `${deviceGroup.brand} ${model}` };
      }
    }
  }

  return { compatible: false };
}

export function getCountriesByRegion(region: string): string[] {
  const regionData = knowledgeBase.coverage.regions.find(
    r => r.name.toLowerCase().includes(region.toLowerCase())
  );
  return regionData?.countries || [];
}
