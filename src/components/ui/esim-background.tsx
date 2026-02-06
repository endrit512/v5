import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Satellite, Wifi, Globe, Zap, Radio, Signal } from 'lucide-react';

interface Dimensions {
  width: number;
  height: number;
}

function useDimensions(ref: React.RefObject<HTMLElement | SVGElement>): Dimensions {
  const [dimensions, setDimensions] = useState<Dimensions>({ width: 0, height: 0 });

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;

    const updateDimensions = () => {
      if (ref.current) {
        const { width, height } = ref.current.getBoundingClientRect();
        setDimensions({ width, height });
      }
    };

    const debouncedUpdateDimensions = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(updateDimensions, 250);
    };

    updateDimensions();
    window.addEventListener('resize', debouncedUpdateDimensions);

    return () => {
      window.removeEventListener('resize', debouncedUpdateDimensions);
      clearTimeout(timeoutId);
    };
  }, [ref]);

  return dimensions;
}

interface AnimatedGradientProps {
  colors: string[];
  speed?: number;
  blur?: "light" | "medium" | "heavy";
}

const randomInt = (min: number, max: number) => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

// COMPLETELY REWRITTEN - NO CSS ANIMATIONS, ONLY FRAMER MOTION
const AnimatedGradient: React.FC<AnimatedGradientProps> = ({
  colors,
  speed = 5,
  blur = "light",
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const dimensions = useDimensions(containerRef);

  const circleSize = useMemo(
    () => Math.max(dimensions.width, dimensions.height),
    [dimensions.width, dimensions.height]
  );

  const blurClass =
    blur === "light"
      ? "blur-2xl"
      : blur === "medium"
      ? "blur-3xl"
      : "blur-[100px]";

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden">
      <div className={`absolute inset-0 ${blurClass}`}>
        {colors.map((color, index) => {
          // Generate random movement values for each circle
          const randomX1 = (Math.random() - 0.5) * 100;
          const randomY1 = (Math.random() - 0.5) * 100;
          const randomX2 = (Math.random() - 0.5) * 100;
          const randomY2 = (Math.random() - 0.5) * 100;
          const randomX3 = (Math.random() - 0.5) * 100;
          const randomY3 = (Math.random() - 0.5) * 100;
          const randomX4 = (Math.random() - 0.5) * 100;
          const randomY4 = (Math.random() - 0.5) * 100;

          return (
            <motion.div
              key={index}
              className="absolute"
              style={{
                top: `${Math.random() * 50}%`,
                left: `${Math.random() * 50}%`,
                width: circleSize * randomInt(0.5, 1.5),
                height: circleSize * randomInt(0.5, 1.5),
              }}
              animate={{
                x: [0, randomX1, randomX2, randomX3, randomX4, 0],
                y: [0, randomY1, randomY2, randomY3, randomY4, 0],
              }}
              transition={{
                duration: 15 / speed,
                repeat: Infinity,
                ease: [0.445, 0.05, 0.55, 0.95],
                times: [0, 0.2, 0.4, 0.6, 0.8, 1],
              }}
            >
              <div
                className="w-full h-full rounded-full opacity-30 dark:opacity-[0.15]"
                style={{ backgroundColor: color }}
              />
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

interface FloatingElementProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  range?: number;
  className?: string;
}

const FloatingElement: React.FC<FloatingElementProps> = ({
  children,
  delay = 0,
  duration = 4,
  range = 20,
  className = "",
}) => {
  return (
    <motion.div
      className={className}
      animate={{
        y: [-range, range, -range],
        x: [-range/2, range/2, -range/2],
        rotate: [-2, 2, -2],
      }}
      transition={{
        duration,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
    >
      {children}
    </motion.div>
  );
};

interface EnergyWaveProps {
  delay?: number;
  size?: number;
  color?: string;
  opacity?: number;
}

const EnergyWave: React.FC<EnergyWaveProps> = ({
  delay = 0,
  size = 200,
  color = "#0EA5E9",
  opacity = 0.3,
}) => {
  return (
    <motion.div
      className="absolute rounded-full border-2"
      style={{
        width: size,
        height: size,
        borderColor: color,
        opacity: 0,
        left: '50%',
        top: '50%',
        transform: 'translate(-50%, -50%)',
      }}
      animate={{
        scale: [0.5, 2, 3],
        opacity: [opacity, opacity * 0.5, 0],
      }}
      transition={{
        duration: 3,
        repeat: Infinity,
        ease: "easeOut",
        delay,
      }}
    />
  );
};

interface DataBubbleProps {
  size?: number;
  delay?: number;
  x?: string;
  y?: string;
  color?: string;
}

const DataBubble: React.FC<DataBubbleProps> = ({
  size = 60,
  delay = 0,
  x = "50%",
  y = "50%",
  color = "#10B981",
}) => {
  return (
    <motion.div
      className="absolute rounded-full backdrop-blur-md border border-white/20"
      style={{
        width: size,
        height: size,
        left: x,
        top: y,
        background: `linear-gradient(135deg, ${color}20, ${color}40)`,
        transform: "translate(-50%, -50%)",
      }}
      animate={{
        scale: [1, 1.1, 1],
        opacity: [0.6, 0.8, 0.6],
      }}
      transition={{
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
    >
      <div
        className="absolute inset-2 rounded-full"
        style={{
          background: `radial-gradient(circle at 30% 30%, ${color}60, transparent 70%)`,
        }}
      />
    </motion.div>
  );
};

interface SatelliteOrbitProps {
  radius?: number;
  duration?: number;
  delay?: number;
  icon?: React.ReactNode;
}

const SatelliteOrbit: React.FC<SatelliteOrbitProps> = ({
  radius = 150,
  duration = 8,
  delay = 0,
  icon = <Satellite className="w-4 h-4" />,
}) => {
  return (
    <motion.div
      className="absolute"
      style={{
        width: radius * 2,
        height: radius * 2,
        left: "50%",
        top: "50%",
        transform: "translate(-50%, -50%)",
      }}
      animate={{ rotate: 360 }}
      transition={{
        duration,
        repeat: Infinity,
        ease: "linear",
        delay,
      }}
    >
      <div
        className="absolute w-8 h-8 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full flex items-center justify-center text-white shadow-lg"
        style={{
          top: 0,
          left: "50%",
          transform: "translate(-50%, -50%)",
        }}
      >
        {icon}
      </div>
    </motion.div>
  );
};

const ESIMBackground: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  const gradientColors = [
    "#0F172A", // midnight black
    "#1E3A8A", // deep electric blue
    "#0EA5E9", // electric blue
    "#06B6D4", // cyan
    "#10B981", // neon green
    "#6B7280", // metallic silver
  ];

  return (
    <div
      ref={containerRef}
      className="relative w-full h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 overflow-hidden"
    >
      {/* COMPLETELY REWRITTEN - NO CSS ANIMATIONS */}
      <AnimatedGradient colors={gradientColors} speed={0.3} blur="heavy" />
      
      {/* Static grid pattern */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(rgba(14, 165, 233, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(14, 165, 233, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
        }}
      />

      {/* Central energy core */}
      <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2">
        <motion.div
          className="relative w-32 h-32 rounded-full bg-gradient-to-r from-blue-500 via-cyan-400 to-emerald-400"
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 360],
          }}
          transition={{
            scale: { duration: 3, repeat: Infinity, ease: "easeInOut" },
            rotate: { duration: 20, repeat: Infinity, ease: "linear" },
          }}
        >
          <div className="absolute inset-4 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 flex items-center justify-center">
            <Globe className="w-12 h-12 text-white" />
          </div>
        </motion.div>

        {/* Energy waves emanating from center */}
        {[...Array(6)].map((_, i) => (
          <EnergyWave
            key={i}
            delay={i * 0.5}
            size={200 + i * 50}
            color={i % 2 === 0 ? "#0EA5E9" : "#10B981"}
            opacity={0.4 - i * 0.05}
          />
        ))}
      </div>

      {/* Floating data bubbles */}
      {[...Array(12)].map((_, i) => (
        <DataBubble
          key={i}
          size={40 + Math.random() * 40}
          delay={i * 0.3}
          x={`${20 + Math.random() * 60}%`}
          y={`${20 + Math.random() * 60}%`}
          color={gradientColors[i % gradientColors.length]}
        />
      ))}

      {/* Satellite orbits */}
      <SatelliteOrbit radius={200} duration={12} delay={0} icon={<Satellite className="w-4 h-4" />} />
      <SatelliteOrbit radius={280} duration={16} delay={2} icon={<Radio className="w-4 h-4" />} />
      <SatelliteOrbit radius={360} duration={20} delay={4} icon={<Signal className="w-4 h-4" />} />

      {/* Floating connectivity icons */}
      <FloatingElement delay={0} duration={5} range={30} className="absolute top-20 left-20">
        <div className="w-16 h-16 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-full backdrop-blur-md border border-white/10 flex items-center justify-center">
          <Wifi className="w-8 h-8 text-blue-400" />
        </div>
      </FloatingElement>

      <FloatingElement delay={1} duration={6} range={25} className="absolute top-32 right-32">
        <div className="w-12 h-12 bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 rounded-full backdrop-blur-md border border-white/10 flex items-center justify-center">
          <Zap className="w-6 h-6 text-emerald-400" />
        </div>
      </FloatingElement>

      <FloatingElement delay={2} duration={7} range={35} className="absolute bottom-32 left-32">
        <div className="w-14 h-14 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-full backdrop-blur-md border border-white/10 flex items-center justify-center">
          <Globe className="w-7 h-7 text-cyan-400" />
        </div>
      </FloatingElement>

      <FloatingElement delay={3} duration={8} range={20} className="absolute bottom-20 right-20">
        <div className="w-18 h-18 bg-gradient-to-r from-blue-500/20 to-emerald-500/20 rounded-full backdrop-blur-md border border-white/10 flex items-center justify-center p-4">
          <Signal className="w-8 h-8 text-blue-400" />
        </div>
      </FloatingElement>

      {/* Dynamic energy streams */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 bg-gradient-to-t from-transparent via-cyan-400 to-transparent"
          style={{
            height: "100vh",
            left: `${10 + i * 12}%`,
            opacity: 0.1,
          }}
          animate={{
            scaleY: [0.5, 1.5, 0.5],
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: 3 + i * 0.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.2,
          }}
        />
      ))}

      {/* Brand overlay - CLEAR and SHARP at the top */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <motion.div
          className="text-center z-10 relative"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          {/* Glassmorphism backdrop - CLEAR, NO blur */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-slate-900/40 via-blue-900/30 to-slate-800/40 backdrop-blur-xl rounded-3xl border border-white/10 shadow-2xl"
            style={{
              transform: "translate(-10%, -20%)",
              width: "120%",
              height: "140%",
            }}
            animate={{
              background: [
                "linear-gradient(135deg, rgba(15, 23, 42, 0.4), rgba(30, 58, 138, 0.3), rgba(15, 23, 42, 0.4))",
                "linear-gradient(135deg, rgba(30, 58, 138, 0.4), rgba(6, 182, 212, 0.3), rgba(30, 58, 138, 0.4))",
                "linear-gradient(135deg, rgba(15, 23, 42, 0.4), rgba(30, 58, 138, 0.3), rgba(15, 23, 42, 0.4))",
              ],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          
          {/* Main content - CRYSTAL CLEAR */}
          <div className="relative px-12 py-8">
            {/* Logo/Brand name */}
            <motion.div
              className="mb-6"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.8, delay: 0.7 }}
            >
              <motion.h1
                className="text-7xl md:text-9xl font-black tracking-tight mb-2"
                style={{
                  background: "linear-gradient(135deg, #ffffff 0%, #06b6d4 25%, #0ea5e9 50%, #10b981 75%, #ffffff 100%)",
                  backgroundSize: "300% 300%",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  filter: "drop-shadow(0 0 20px rgba(6, 182, 212, 0.3))",
                }}
                animate={{
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "linear",
                }}
              >
                eSIM G
              </motion.h1>
              
              {/* Accent line */}
              <motion.div
                className="h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent mx-auto"
                style={{ width: "60%" }}
                animate={{
                  opacity: [0.5, 1, 0.5],
                  scaleX: [0.8, 1.2, 0.8],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </motion.div>

            {/* Tagline */}
            <motion.div
              className="mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.2 }}
            >
              <h2 className="text-2xl md:text-3xl font-light text-white/90 tracking-wide leading-relaxed">
                Unstoppable Global Connectivity
              </h2>
              <p className="text-lg text-cyan-200/70 mt-2 font-light">
                Next-Generation eSIM Technology
              </p>
            </motion.div>

            {/* Status indicator */}
            <motion.div
              className="flex items-center justify-center gap-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.8 }}
            >
              <motion.div
                className="flex items-center gap-3 px-6 py-3 bg-emerald-500/20 rounded-full border border-emerald-400/30 backdrop-blur-sm"
                animate={{
                  boxShadow: [
                    "0 0 20px rgba(16, 185, 129, 0.2)",
                    "0 0 30px rgba(16, 185, 129, 0.4)",
                    "0 0 20px rgba(16, 185, 129, 0.2)",
                  ],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <motion.div
                  className="w-3 h-3 bg-emerald-400 rounded-full"
                  animate={{
                    scale: [1, 1.3, 1],
                    opacity: [1, 0.7, 1],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
                <span className="text-emerald-300 text-sm font-medium tracking-wider uppercase">
                  Connected Worldwide
                </span>
                <motion.div
                  className="w-3 h-3 bg-emerald-400 rounded-full"
                  animate={{
                    scale: [1, 1.3, 1],
                    opacity: [1, 0.7, 1],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.75,
                  }}
                />
              </motion.div>
            </motion.div>

            {/* Additional tech indicators */}
            <motion.div
              className="flex items-center justify-center gap-8 mt-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 2.2 }}
            >
              {["5G Ready", "Global Coverage", "Instant Activation"].map((feature, index) => (
                <motion.div
                  key={feature}
                  className="text-xs text-white/60 font-medium tracking-wider uppercase"
                  animate={{
                    opacity: [0.6, 1, 0.6],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: index * 0.5,
                  }}
                >
                  {feature}
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Corner accent elements */}
      <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-blue-500/20 to-transparent rounded-br-full" />
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-cyan-500/20 to-transparent rounded-bl-full" />
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-emerald-500/20 to-transparent rounded-tr-full" />
      <div className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-tl from-blue-500/20 to-transparent rounded-tl-full" />
    </div>
  );
};

export default function ESIMBackgroundDemo() {
  return (
    <div className="w-full h-screen">
      <ESIMBackground />
    </div>
  );
}