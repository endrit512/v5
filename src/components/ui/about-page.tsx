import React from 'react';
import { motion } from 'framer-motion';
import { 
  Smartphone, 
  ArrowRight, 
  Globe, 
  Users, 
  Award, 
  Shield,
  Zap,
  Target,
  Heart,
  TrendingUp,
  MapPin,
  Clock,
  Star,
  CheckCircle,
  Rocket,
  Building,
  Mail,
  Phone
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import DynamicNavbar from './dynamic-navbar';
import MobileNav from './mobile-nav';
import Footer from './footer';

const AboutPage: React.FC = () => {
  const stats = [
    { number: "2025", label: "Founded", icon: <Building className="w-6 h-6" /> },
    { number: "50+", label: "Countries at Launch", icon: <Globe className="w-6 h-6" /> },
    { number: "Global-Ready", label: "5G+ Network", icon: <TrendingUp className="w-6 h-6" /> },
    { number: "99.9%", label: "Target Uptime", icon: <CheckCircle className="w-6 h-6" /> }
  ];

  const values = [
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Global Connectivity",
      description: "We believe everyone should have access to seamless connectivity wherever they travel."
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Trust & Security",
      description: "We protect your data with enterprise-grade encryption and strict privacy protocols."
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Innovation First",
      description: "We continually push the boundaries of mobile technology to create smarter, faster solutions."
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Customer Focus",
      description: "Every decision is made with our customers in mind, delivering exceptional service and support."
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
              <DynamicNavbar currentPage="about" />
            </div>

            {/* Mobile Navigation */}
            <MobileNav currentPage="about" />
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
              <Building className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                About eSIM G
              </span>
            </h1>
            <p className="text-xl text-premium-cyan max-w-4xl mx-auto leading-relaxed">
              Connecting the world — powered by innovation and automation.
            </p>
            <p className="text-xl text-premium-cyan max-w-4xl mx-auto leading-relaxed mt-4">
              eSIM G is a premium global eSIM provider, delivering seamless mobile connectivity for travelers, businesses, and digital nomads. Founded and led by Endrit Tasholli, eSIM G officially launched in October 2025 after an intensive development phase that began in July 2025.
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

      {/* Launch Story Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-gradient-to-br from-slate-900/90 to-blue-900/90 backdrop-blur-sm border border-blue-700/30 rounded-2xl p-8 md:p-12 mb-16"
          >
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl mb-6">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Our Launch Story</h2>
            </div>
            <div className="max-w-4xl mx-auto text-center">
              <p className="text-xl text-cyan-200 leading-relaxed mb-6">
                The idea for eSIM G was born from a simple but ambitious vision — to make global connectivity effortless, affordable, and lightning-fast. In July 2025, development began in partnership with Saki Automations, the AI Automation Agency also founded by Endrit Tasholli.
              </p>
              <p className="text-lg text-blue-200 leading-relaxed">
                Saki Automations was the driving force behind the creation of eSIM G, designing the systems, automations, integrations, and infrastructure that made a global-scale eSIM platform possible. Just three months later, in October 2025, eSIM G opened its doors to the world.
              </p>
            </div>
          </motion.div>

          {/* Mission Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-gradient-to-br from-slate-900/90 to-blue-900/90 backdrop-blur-sm border border-blue-700/30 rounded-2xl p-8 md:p-12 mb-16"
          >
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl mb-6">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Our Mission</h2>
            </div>
            <div className="max-w-4xl mx-auto text-center">
              <p className="text-xl text-cyan-200 leading-relaxed mb-6">
                At eSIM G, our mission is to eliminate connectivity barriers and empower people to stay connected anywhere on Earth. We aim to build one of the world's most comprehensive eSIM networks, partnering with premium carriers and delivering 5G+ speeds with enterprise-grade reliability.
              </p>
              <p className="text-lg text-blue-200 leading-relaxed">
                We believe staying connected should be simple, cost-effective, and borderless — whether you're traveling for business, exploring new cultures, or working remotely.
              </p>
            </div>
          </motion.div>

          {/* Partnership Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-gradient-to-br from-slate-900/90 to-blue-900/90 backdrop-blur-sm border border-blue-700/30 rounded-2xl p-8 md:p-12 mb-16"
          >
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-sky-500 to-blue-500 rounded-2xl mb-6">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Our Partnership with Saki Automations</h2>
            </div>
            <div className="max-w-4xl mx-auto text-center">
              <p className="text-xl text-cyan-200 leading-relaxed mb-6">
                eSIM G is proud to be built in direct partnership with Saki Automations, a leading AI Automation Agency specializing in cutting-edge business systems and technology solutions.
              </p>
              <p className="text-lg text-blue-200 leading-relaxed">
                From the core platform to the smallest automation, Saki Automations designed the entire foundation that powers eSIM G — proving that the future of telecom is built on automation, AI, and vision.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Our Values</h2>
            <p className="text-xl text-cyan-200 max-w-3xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-gradient-to-br from-slate-900/90 to-blue-900/90 backdrop-blur-sm border border-blue-700/30 rounded-2xl p-8 hover:border-blue-500/50 transition-all duration-300"
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-2xl flex items-center justify-center">
                    {value.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-3">{value.title}</h3>
                    <p className="text-cyan-200 leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Our Roadmap</h2>
            <p className="text-xl text-cyan-200 max-w-3xl mx-auto">
              From vision to reality — our path ahead
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-blue-500 to-emerald-500 rounded-full hidden md:block" />
            
            <div className="space-y-12">
              {[
                {
                  year: "2025",
                  title: "Official Launch",
                  description: "Launch with premium eSIM plans in 50+ countries and initial carrier partnerships."
                },
                {
                  year: "2026",
                  title: "Global Expansion",
                  description: "Expand to 100+ countries and roll out dedicated eSIM G Business for corporate clients."
                },
                {
                  year: "2027",
                  title: "5G Rollout",
                  description: "Achieve 200+ country coverage with 5G+ in all major markets."
                },
                {
                  year: "Beyond",
                  title: "Global Leadership",
                  description: "Establish eSIM G as one of the most trusted and widely used eSIM providers worldwide."
                }
              ].map((milestone, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} flex-col md:space-x-8`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'} text-center md:mb-0 mb-4`}>
                    <div className="bg-gradient-to-br from-slate-900/90 to-blue-900/90 backdrop-blur-sm border border-blue-700/30 rounded-2xl p-6 hover:border-blue-500/50 transition-all duration-300">
                      <Badge className="bg-gradient-to-r from-emerald-500 to-cyan-500 text-black font-bold mb-3">
                        {milestone.year}
                      </Badge>
                      <h3 className="text-xl font-bold text-white mb-3">{milestone.title}</h3>
                      <p className="text-cyan-200">{milestone.description}</p>
                    </div>
                  </div>
                  
                  {/* Timeline Dot */}
                  <div className="relative z-10 w-4 h-4 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-full border-4 border-slate-900 hidden md:block" />
                  
                  <div className="flex-1 hidden md:block" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-gradient-to-br from-slate-900/90 to-blue-900/90 backdrop-blur-sm border border-blue-700/30 rounded-2xl p-8 md:p-12"
          >
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-2xl mb-6">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Leadership & Partnership</h2>
            </div>
            <div className="max-w-4xl mx-auto text-center">
              <p className="text-xl text-cyan-200 leading-relaxed">
                eSIM G is founded and led by Endrit Tasholli, CEO & Founder. The company is built in partnership with Saki Automations, the AI Automation Agency also founded by Endrit Tasholli. Saki Automations played a crucial role in the creation of eSIM G, designing the systems, automations, and infrastructure that power its global operations today.
              </p>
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
              <Rocket className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Join the Journey
            </h2>
            <p className="text-xl text-cyan-200 mb-8 max-w-2xl mx-auto">
              We've just begun. The future of global connectivity is here — and it's powered by eSIM G.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={() => window.location.hash = 'auth'}
                className="bg-gradient-to-r from-emerald-500 to-green-400 hover:from-emerald-400 hover:to-green-300 text-black font-bold px-8 py-4 rounded-xl text-lg"
              >
                <Globe className="w-5 h-5 mr-2" />
                Get Connected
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

export default AboutPage;