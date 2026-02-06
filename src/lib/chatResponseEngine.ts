import {
  knowledgeBase,
  findPlansByRegion,
  findPlansByBudget,
  checkDeviceCompatibility,
  getCountriesByRegion,
  Plan
} from './chatKnowledgeBase';
import { getTranslations, Language } from './chatTranslations';

interface ResponseContext {
  intent: string;
  entities: Record<string, string>;
  confidence: number;
}

const defaultLanguage: Language = 'en';

function detectIntent(message: string): ResponseContext {
  const lowerMessage = message.toLowerCase();
  const context: ResponseContext = {
    intent: 'unknown',
    entities: {},
    confidence: 0
  };

  if (/^(hi|hello|hey|greetings|good morning|good afternoon|good evening)/.test(lowerMessage)) {
    context.intent = 'greeting';
    context.confidence = 1;
    return context;
  }

  if (/thank|thanks|thx|appreciate/.test(lowerMessage)) {
    context.intent = 'thanks';
    context.confidence = 1;
    return context;
  }

  if (/bye|goodbye|see you|talk later/.test(lowerMessage)) {
    context.intent = 'goodbye';
    context.confidence = 1;
    return context;
  }

  if (/price|cost|how much|pricing|cheap|expensive|budget|afford/.test(lowerMessage)) {
    context.intent = 'pricing';
    context.confidence = 0.9;

    const priceMatch = lowerMessage.match(/(\d+)\s*(dollar|usd|\$)/);
    if (priceMatch) {
      context.entities.maxPrice = priceMatch[1];
    }
    return context;
  }

  if (/plan|package|offer|data plan|esim plan|recommend|suggest|best/.test(lowerMessage)) {
    context.intent = 'plans';
    context.confidence = 0.85;

    if (/europe|european|eu\b/.test(lowerMessage)) context.entities.region = 'Europe';
    else if (/asia|asian/.test(lowerMessage)) context.entities.region = 'Asia';
    else if (/america|usa|us\b|canada|north america/.test(lowerMessage)) context.entities.region = 'North America';
    else if (/global|world|international|everywhere/.test(lowerMessage)) context.entities.region = 'Global';

    const dataMatch = lowerMessage.match(/(\d+)\s*(gb|gigabyte)/);
    if (dataMatch) {
      context.entities.data = dataMatch[1] + 'GB';
    }
    if (/unlimited/.test(lowerMessage)) {
      context.entities.data = 'Unlimited';
    }

    return context;
  }

  if (/cover|country|countries|work in|available in|support.*country|where.*work/.test(lowerMessage)) {
    context.intent = 'coverage';
    context.confidence = 0.9;

    const regions = ['europe', 'asia', 'america', 'middle east', 'africa'];
    for (const region of regions) {
      if (lowerMessage.includes(region)) {
        context.entities.region = region;
        break;
      }
    }
    return context;
  }

  if (/device|phone|compatible|iphone|samsung|pixel|android|ios|support.*device/.test(lowerMessage)) {
    context.intent = 'device';
    context.confidence = 0.9;

    const devicePatterns = [
      /iphone\s*(\d+)?\s*(pro|plus|max|mini)?/i,
      /galaxy\s*(s|z|note)?\s*(\d+)?\s*(ultra|plus|\+)?/i,
      /pixel\s*(\d+)?\s*(pro|a)?/i
    ];

    for (const pattern of devicePatterns) {
      const match = lowerMessage.match(pattern);
      if (match) {
        context.entities.device = match[0];
        break;
      }
    }
    return context;
  }

  if (/setup|install|activate|how to|get started|qr code|scan/.test(lowerMessage)) {
    context.intent = 'setup';
    context.confidence = 0.9;
    return context;
  }

  if (/what is|what's|explain|tell me about|esim\??$/.test(lowerMessage)) {
    context.intent = 'info';
    context.confidence = 0.8;
    return context;
  }

  if (/contact|support|help|email|phone|reach|talk to|human|agent|representative/.test(lowerMessage)) {
    context.intent = 'support';
    context.confidence = 0.9;
    return context;
  }

  if (/business|enterprise|corporate|team|company|organization/.test(lowerMessage)) {
    context.intent = 'business';
    context.confidence = 0.9;
    return context;
  }

  if (/refund|cancel|money back|return/.test(lowerMessage)) {
    context.intent = 'refund';
    context.confidence = 0.9;
    return context;
  }

  if (/hotspot|share|tether|multiple device/.test(lowerMessage)) {
    context.intent = 'hotspot';
    context.confidence = 0.9;
    return context;
  }

  if (/5g|speed|fast|slow|network/.test(lowerMessage)) {
    context.intent = 'network';
    context.confidence = 0.85;
    return context;
  }

  if (/validity|expire|how long|duration|days/.test(lowerMessage)) {
    context.intent = 'validity';
    context.confidence = 0.85;
    return context;
  }

  if (/about|who|company|founder|esim g/.test(lowerMessage)) {
    context.intent = 'about';
    context.confidence = 0.8;
    return context;
  }

  return context;
}

function formatPlanResponse(plans: Plan[], intro: string, language: Language = 'en'): string {
  const t = getTranslations(language);

  if (plans.length === 0) {
    return t.noPlanFound;
  }

  const topPlans = plans.slice(0, 3);
  let response = intro + "\n\n";

  topPlans.forEach((plan, index) => {
    response += `**${index + 1}. ${plan.name}**\n`;
    response += `   - Data: ${plan.data} | Validity: ${plan.validity}\n`;
    response += `   - Price: $${plan.price}`;
    if (plan.originalPrice) {
      response += ` (was $${plan.originalPrice})`;
    }
    response += `\n   - ${plan.description}\n\n`;
  });

  response += t.moreDetails;
  return response;
}

export function generateResponse(userMessage: string, language: Language = defaultLanguage): string {
  const t = getTranslations(language);
  const context = detectIntent(userMessage);

  switch (context.intent) {
    case 'greeting':
      return t.greetings[Math.floor(Math.random() * t.greetings.length)];

    case 'thanks':
      return t.thanks;

    case 'goodbye':
      return t.goodbye;

    case 'pricing': {
      const maxPrice = context.entities.maxPrice ? parseInt(context.entities.maxPrice) : 30;
      const affordablePlans = findPlansByBudget(maxPrice);
      return formatPlanResponse(
        affordablePlans,
        `${t.pricingIntro}${context.entities.maxPrice ? ` under $${context.entities.maxPrice}` : ''}:`,
        language
      );
    }

    case 'plans': {
      let plans = knowledgeBase.plans;

      if (context.entities.region) {
        plans = findPlansByRegion(context.entities.region);
        return formatPlanResponse(plans, `Here are our best ${context.entities.region} plans:`, language);
      }

      const popularPlans = plans.filter(p => p.category === 'pro' || p.category === 'unlimited');
      return formatPlanResponse(popularPlans.slice(0, 3), "Here are our most popular plans:", language);
    }

    case 'coverage': {
      if (context.entities.region) {
        const countries = getCountriesByRegion(context.entities.region);
        if (countries.length > 0) {
          return `Our ${context.entities.region} coverage includes ${countries.length} countries:\n\n${countries.slice(0, 15).join(', ')}${countries.length > 15 ? ', and more!' : ''}\n\nWe partner with premium local carriers in each country to ensure the best connectivity. Would you like to see plans for this region?`;
        }
      }

      return `eSIM G provides coverage in **${knowledgeBase.coverage.totalCountries}+ countries** through our network of **${knowledgeBase.coverage.networkPartners}+ carrier partners**.\n\nOur coverage spans:\n- **Europe**: 35+ countries including UK, France, Germany, Spain, Italy\n- **Asia Pacific**: 20+ countries including Japan, South Korea, Singapore, Thailand\n- **Americas**: US, Canada, Mexico, Brazil, and more\n- **Middle East & Africa**: UAE, Saudi Arabia, South Africa, and more\n\nWhich region are you traveling to? I can show you specific plans and coverage details.`;
    }

    case 'device': {
      if (context.entities.device) {
        const result = checkDeviceCompatibility(context.entities.device);
        if (result.compatible) {
          return `Great news! The **${result.device}** is fully compatible with eSIM G! You can install our eSIM directly through your device settings.\n\nTo check your eSIM settings:\n- **iPhone**: Settings > Cellular > Add eSIM\n- **Android**: Settings > Connections > SIM manager > Add eSIM\n\nWould you like me to recommend a plan for your device?`;
        } else {
          return `I couldn't find exact compatibility info for that device. Most flagship phones from 2018 onwards support eSIM.\n\nTo check if your device supports eSIM:\n- **iPhone**: Settings > General > About, look for "Digital SIM"\n- **Android**: Settings > Connections > SIM card manager, look for "Add eSIM"\n\nIf you need help, our support team can verify your device compatibility.`;
        }
      }

      return `eSIM G supports **${knowledgeBase.devices.totalDevices}+ devices** from major brands including:\n\n- **Apple**: iPhone XR and newer (XS, 11, 12, 13, 14, 15 series)\n- **Samsung**: Galaxy S20 and newer, Z Fold/Flip series\n- **Google**: Pixel 3 and newer\n- **Plus**: OnePlus, Xiaomi, Motorola, and more\n\nRequirements:\n1. Device must have eSIM hardware support\n2. Latest software version installed\n3. Device must be carrier unlocked\n\nWhat device do you have? I can check its compatibility!`;
    }

    case 'setup':
      return `Setting up your eSIM G is quick and easy! Here's how:\n\n**Step 1: Purchase Your Plan**\nChoose a plan that fits your needs and complete checkout.\n\n**Step 2: Receive QR Code**\nYou'll get your eSIM QR code instantly via email.\n\n**Step 3: Scan & Install**\n- **iPhone**: Settings > Cellular > Add eSIM > Use QR Code\n- **Android**: Settings > Connections > SIM manager > Add eSIM\n\n**Step 4: Activate**\nEnable your eSIM data and you're connected!\n\nThe entire process takes just 2-3 minutes. Need help with a specific step?`;

    case 'info':
      return `**What is an eSIM?**\n\nAn eSIM (embedded SIM) is a digital SIM built into your phone that lets you activate a data plan without a physical SIM card.\n\n**Benefits of eSIM G:**\n- Instant activation - no waiting for delivery\n- Works alongside your regular SIM\n- Switch plans easily while traveling\n- Eco-friendly - no plastic waste\n- Premium network partners worldwide\n\nYour existing phone number stays active for calls/texts while your eSIM provides data. It's perfect for travelers!\n\nWould you like to see our available plans?`;

    case 'support':
      return `I'm happy to help! Here are your support options:\n\n**Chat Support**: You're already chatting with me! I can answer most questions instantly.\n\n**Email Support**: support@esimg.com\nWe typically respond within 2-4 hours.\n\n**VIP Support**: Available 24/7 for premium plan holders with priority response.\n\nWhat specific issue can I help you with? Common topics include:\n- Plan recommendations\n- Setup assistance\n- Device compatibility\n- Coverage questions\n- Billing inquiries`;

    case 'business':
      return `**eSIM G Business Solutions**\n\nWe offer enterprise-grade connectivity for organizations:\n\n**Corporate Travel**\nCentralized eSIM management and expense tracking for your entire team.\n\n**Remote Workforce**\nReliable connectivity for distributed teams and digital nomads.\n\n**Enterprise IoT**\nScalable eSIM solutions for connected devices and sensors.\n\n**Features include:**\n- Volume discounts and custom pricing\n- Dedicated account management\n- Priority technical support\n- Custom API integrations\n- 99.9% Enterprise SLA\n\nFor enterprise inquiries, please contact us at support@esimg.com or visit our Business Solutions page.`;

    case 'refund':
      return `**eSIM G Refund Policy**\n\nWe want you to be satisfied with your purchase:\n\n- **Unused eSIMs**: Full refund within 7 days of purchase\n- **Activated eSIMs**: Evaluated case-by-case\n- **Technical issues**: We'll work to resolve or refund\n\nTo request a refund, email support@esimg.com with your order details.\n\nIs there an issue with your eSIM I can help resolve?`;

    case 'hotspot':
      return `**Hotspot/Tethering with eSIM G**\n\nMany of our plans include hotspot sharing, allowing you to share your data with other devices like laptops and tablets.\n\n**Plans with Hotspot Sharing:**\n- Global Starter Plus ($16) - 3GB\n- Europe Explorer ($12) - 5GB\n- All Pro and Business plans\n\nLook for "Hotspot Sharing" in the plan features when browsing.\n\n**Note**: Hotspot usage counts toward your data allowance.\n\nWould you like me to recommend a plan with hotspot support?`;

    case 'network':
      return `**eSIM G Network Quality**\n\nWe partner with premium carriers in each country to deliver the best speeds:\n\n**Speed Tiers:**\n- **5G+**: Premium carrier networks, highest priority\n- **5G**: Standard 5G networks, excellent speeds\n- **4G+/4G**: Reliable LTE coverage\n\nAll our plans include:\n- Access to local premium networks\n- Automatic network selection\n- No throttling on most plans\n\nOur Global Unlimited Pro plan offers 5G+ speeds with fair usage policy for the best experience.\n\nWould you like to see our fastest plans?`;

    case 'validity':
      return `**eSIM G Plan Validity**\n\nOur plans come with different validity periods to match your travel needs:\n\n- **7 days**: Quick trips ($5-$16)\n- **15 days**: Extended stays ($12-$24)\n- **30 days**: Monthly coverage ($20-$65)\n- **60 days**: Long-term travel ($65-$70)\n- **90 days**: Enterprise ($120)\n\nValidity starts when you activate the eSIM, not when you purchase it. Some plans also include data rollover!\n\nHow long is your trip? I can suggest the best plan duration.`;

    case 'about':
      return `**About eSIM G**\n\n${knowledgeBase.company.description}\n\n**Founded**: ${knowledgeBase.company.founded}\n**Location**: ${knowledgeBase.company.location}\n**Partnership**: ${knowledgeBase.company.partnership}\n\n**Our Mission**: ${knowledgeBase.company.mission}\n\n**Why Choose eSIM G?**\n- Coverage in ${knowledgeBase.coverage.totalCountries}+ countries\n- ${knowledgeBase.coverage.networkPartners}+ network partners\n- Instant activation\n- No hidden fees\n- 24/7 support for premium plans\n\nContact us: ${knowledgeBase.company.email}`;

    default:
      return t.fallbackResponses[Math.floor(Math.random() * t.fallbackResponses.length)] +
        `\n\n**Quick Topics:**\n- ${t.viewPlans}\n- ${t.checkCoverage}\n- ${t.deviceCompatibility}\n- ${t.setupGuide}\n- ${t.contactSupport}`;
  }
}

export function getQuickReplies(lastIntent: string, language: Language = defaultLanguage): string[] {
  const t = getTranslations(language);

  switch (lastIntent) {
    case 'greeting':
    case 'unknown':
      return [t.viewPlans, t.checkCoverage, t.deviceCompatibility, t.setupGuide];
    case 'plans':
    case 'pricing':
      return [t.europePlans, t.asiaPlans, t.globalPlans, t.viewAllPlans];
    case 'coverage':
      return [t.europeCoverage, t.asiaCoverage, t.americasCoverage, t.viewPlans];
    case 'device':
      return [t.checkIphone, t.checkSamsung, t.checkPixel, t.viewPlans];
    case 'setup':
      return [t.viewPlans, t.deviceCompatibility, t.contactSupport];
    default:
      return [t.viewPlans, t.checkCoverage, t.setupGuide, t.contactSupport];
  }
}
